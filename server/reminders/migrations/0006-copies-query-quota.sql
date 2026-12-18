-- Additive, repeatable upgrade. No credentials, recipients or queued messages
-- are replaced, and no legacy recipient migration is rerun.
CREATE TABLE IF NOT EXISTS reminder_recipient_copies (
  factory_code TEXT NOT NULL, inspector_name TEXT NOT NULL, open_id TEXT NOT NULL,
  PRIMARY KEY(factory_code, inspector_name, open_id)
);
CREATE TABLE IF NOT EXISTS reminder_maintenance (
  id INTEGER PRIMARY KEY CHECK(id=1), last_at INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO reminder_maintenance(id) VALUES(1);
CREATE INDEX IF NOT EXISTS reminder_queue ON reminder_deliveries(status,next_attempt_at,lease_until);
CREATE INDEX IF NOT EXISTS warehouse_role_retention ON warehouse_role_deliveries(created_at);
