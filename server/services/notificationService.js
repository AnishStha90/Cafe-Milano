/**
 * Notification integration point.
 *
 * Submissions are stored in MongoDB and are always visible in the admin dashboard.
 * To also send email alerts, plug a provider (e.g. SMTP via Nodemailer, Resend, SES)
 * into `notifyTeam` below. Configure it with environment variables; never hard-code keys.
 */
export async function notifyTeam(type, record) {
  if (process.env.NODE_ENV === 'test') return;
  console.info(`[notify] New ${type} received (${record.id || record._id})`);
}
