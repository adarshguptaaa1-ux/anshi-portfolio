/**
 * Legacy email inquiry stub. Keep failing explicitly until secure delivery is configured.
 */
export async function sendInquiry() {
  return { success: false, message: 'Email service not yet configured.' }
}
