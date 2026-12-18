// A point lookup gates hourly retention. Minute checks must not scan the
// entire sent ledger; queue checks use the status indexes instead.
export async function maintainLedger(db, time) {
  const claimed = await db.prepare('UPDATE reminder_maintenance SET last_at=? WHERE id=1 AND (last_at=0 OR last_at<=?) RETURNING id').bind(time, time - 3600).first();
  if (!claimed) return;
  const cutoff = time - 90 * 86400;
  try {
    await db.batch([
      db.prepare('DELETE FROM reminder_jobs WHERE id IN(SELECT id FROM reminder_deliveries WHERE created_at<?)').bind(cutoff),
      db.prepare('DELETE FROM reminder_deliveries WHERE created_at<?').bind(cutoff),
      db.prepare('DELETE FROM reminder_jobs WHERE id NOT IN(SELECT id FROM reminder_deliveries)'),
      db.prepare('DELETE FROM reminder_task_receipts WHERE last_seen_at<?').bind(cutoff),
      db.prepare('DELETE FROM reminder_urgent_requests WHERE expires_at<?').bind(time - 86400),
      db.prepare('DELETE FROM warehouse_role_deliveries WHERE created_at<?').bind(cutoff)
    ]);
  } catch (error) {
    await db.prepare('UPDATE reminder_maintenance SET last_at=0 WHERE id=1 AND last_at=?').bind(time).run();
    throw error;
  }
}
