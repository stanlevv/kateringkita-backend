-- Penyelesaian laporan chat oleh admin. resolved_at terisi saat admin menandai laporan selesai, resolved_by = admin
-- yang menyelesaikan, resolution_note = catatan yang juga dikirim ke pelapor. NULL berarti belum diselesaikan.
ALTER TABLE order_chat_reports ADD COLUMN resolved_at DATETIME NULL;
ALTER TABLE order_chat_reports ADD COLUMN resolved_by INT NULL;
ALTER TABLE order_chat_reports ADD COLUMN resolution_note VARCHAR(500) NULL;
