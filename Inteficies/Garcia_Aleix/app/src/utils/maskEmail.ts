// "marta.lopez@example.com" -> "m****@example.com"
export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  return `${local.charAt(0)}****@${domain}`;
}
