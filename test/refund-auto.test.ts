import { RowDataPacket } from "mysql2";
import request from "supertest";
import { afterAll, afterEach, beforeAll, expect, test, vi } from "vitest";
import app from "../src/app";
import db from "../src/config/db";
import { env } from "../src/config/env";
import { createAdmin } from "../src/scripts/create-admin";
import { refundAutomatically } from "../src/services/payout.service";
import { login, placeOrder, prepareCheckout } from "./helpers/merchant";

// Refund otomatis lewat Midtrans (e-wallet/QRIS), notifikasi "dana akan dikembalikan" saat pesanan lunas ditolak, dan
// notifikasi "Dana sudah dikembalikan" saat dana ditandai kembali (otomatis atau oleh admin).
let setup: Awaited<ReturnType<typeof prepareCheckout>>;
let adminToken: string;

const post = (urlPath: string, token: string, body: object) =>
  request(app).post(`/api/v1${urlPath}`).set("Authorization", `Bearer ${token}`).send(body);

// Pesanan lunas lewat Midtrans dengan cara bayar `paymentType` (gopay, qris, bank_transfer, …); mengembalikan kodenya.
async function paidOrder(paymentType: string) {
  const code = await placeOrder(setup.customerToken, setup.menu2);
  await db.query("UPDATE orders SET payment_method = 'online', payment_status = 'paid' WHERE code = ?", [code]);
  await db.query(
    `INSERT INTO payments (order_id, method, provider, amount, status, paid_at, raw_payload)
     SELECT id, 'online', 'midtrans', total, 'paid', UTC_TIMESTAMP(), ? FROM orders WHERE code = ?`,
    [JSON.stringify({ payment_type: paymentType, order_id: code }), code],
  );
  return code;
}

// Pesanan lunas yang dibatalkan langsung di database (tanpa memicu refund otomatis).
async function paidCancelledOrder(paymentType: string) {
  const code = await paidOrder(paymentType);
  await db.query("UPDATE orders SET status = 'cancelled', cancelled_by = 'merchant' WHERE code = ?", [code]);
  await db.query("UPDATE menus SET held_today = 0");
  return code;
}

const paymentOf = async (code: string) => {
  const [[row]] = await db.query<RowDataPacket[]>(
    `SELECT p.status, p.refund_ref, p.refunded_at, o.payment_status FROM payments p JOIN orders o ON o.id = p.order_id
     WHERE o.code = ?`,
    [code],
  );
  return row;
};
const latestNotification = async () => {
  const [[row]] = await db.query<RowDataPacket[]>(
    `SELECT n.type, n.title, n.body, n.data FROM notifications n JOIN users u ON u.id = n.user_id
     WHERE u.email = 'budi@mail.com' ORDER BY n.id DESC LIMIT 1`,
  );
  return row;
};

// Midtrans tiruan: jawaban refund bisa diatur per test; panggilan lain ditolak supaya tidak pernah keluar ke jaringan.
let refundReply: Record<string, unknown> = { status_code: "200", refund_chargeback_id: 4321 };
const fetchMock = vi.fn(async (url: string, _init?: RequestInit) =>
  url.endsWith("/refund") ? new Response(JSON.stringify(refundReply)) : new Response("{}", { status: 404 }),
);
const refundCalls = () => fetchMock.mock.calls.filter(([url]) => String(url).endsWith("/refund"));

beforeAll(async () => {
  setup = await prepareCheckout();
  await createAdmin({ phone: "081300000009", fullName: "Admin Uji", password: "rahasia123" });
  adminToken = await login("081300000009");
  env.MIDTRANS_SERVER_KEY = "SB-Mid-server-uji";
  env.MIDTRANS_IS_PRODUCTION = "false";
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => {
  fetchMock.mockClear();
  refundReply = { status_code: "200", refund_chargeback_id: 4321 };
});
afterAll(() => {
  env.MIDTRANS_SERVER_KEY = undefined;
  vi.unstubAllGlobals();
});

test("penjual menolak pesanan lunas GoPay → notifikasi menyebut dana dikembalikan, lalu refund otomatis", async () => {
  const code = await paidOrder("gopay");
  await post(`/merchant/orders/${code}/reject`, setup.tokenA, { reason: "Stok habis" }).expect(200);

  // Refund jalan setelah commit, tidak ditunggu permintaan penolakan.
  await vi.waitFor(async () => expect((await paymentOf(code)).status).toBe("refunded"));
  expect(await paymentOf(code)).toMatchObject({ refund_ref: "midtrans:4321", payment_status: "refunded" });
  const [url, init] = refundCalls()[0];
  expect(url).toBe(`https://api.sandbox.midtrans.com/v2/${code}/refund`);
  expect(JSON.parse(String((init as RequestInit).body))).toMatchObject({
    refund_key: code,
    amount: expect.any(Number),
  });

  const [notifications] = await db.query<RowDataPacket[]>(
    `SELECT n.title, n.body FROM notifications n WHERE JSON_UNQUOTE(JSON_EXTRACT(n.data, '$.order_code')) = ? ORDER BY n.id`,
    [code],
  );
  expect(notifications.map((row) => row.title)).toEqual(["Pesanan ditolak", "Dana sudah dikembalikan"]);
  expect(notifications[0].body).toMatch(/Alasan: Stok habis Dana akan dikembalikan\.$/);
  expect(await latestNotification()).toMatchObject({
    type: "order_status",
    data: { order_code: code, status: "refunded" },
  });
  await db.query("UPDATE menus SET held_today = 0");
});

test("pesanan belum lunas ditolak → notifikasi tanpa kalimat dana, Midtrans tidak dipanggil", async () => {
  const code = await placeOrder(setup.customerToken, setup.menu2);
  await post(`/merchant/orders/${code}/reject`, setup.tokenA, { reason: "Stok habis" }).expect(200);
  expect((await latestNotification()).body).not.toContain("Dana akan dikembalikan");
  expect(refundCalls()).toHaveLength(0);
  await db.query("UPDATE menus SET held_today = 0");
});

test("VA tidak di-refund otomatis: tetap di antrean admin", async () => {
  const code = await paidCancelledOrder("bank_transfer");
  expect(await refundAutomatically(code)).toBe(false);
  expect(refundCalls()).toHaveLength(0);
  expect((await paymentOf(code)).status).toBe("paid");
  const queue = await request(app).get("/api/v1/admin/refunds").set("Authorization", `Bearer ${adminToken}`);
  expect(queue.body.data.map((row: { code: string }) => row.code)).toContain(code);
});

test("Midtrans menolak atau tidak menjawab → tidak ada yang berubah", async () => {
  const code = await paidCancelledOrder("qris");
  refundReply = { status_code: "412", status_message: "Merchant cannot modify the status of the transaction" };
  expect(await refundAutomatically(code)).toBe(false);
  fetchMock.mockRejectedValueOnce(new Error("putus"));
  expect(await refundAutomatically(code)).toBe(false);
  expect(await paymentOf(code)).toMatchObject({ status: "paid", payment_status: "paid", refunded_at: null });
});

test("refund berhasil sekali saja; pemanggilan berikutnya tidak memanggil Midtrans lagi", async () => {
  const code = await paidCancelledOrder("shopeepay");
  expect(await refundAutomatically(code)).toBe(true);
  expect(await refundAutomatically(code)).toBe(false);
  expect(refundCalls()).toHaveLength(1);
});

test("admin menandai refund manual → pembeli dapat notifikasi Dana sudah dikembalikan", async () => {
  const code = await paidCancelledOrder("bank_transfer");
  await post(`/admin/refunds/${code}`, adminToken, { reference: "RF-9001" }).expect(200);
  const notification = await latestNotification();
  expect(notification).toMatchObject({ type: "order_status", title: "Dana sudah dikembalikan" });
  expect(notification.body).toMatch(new RegExp(`^Dana Rp[\\d.]+ untuk pesanan ${code} sudah dikembalikan\\.$`));
});
