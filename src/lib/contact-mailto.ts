export function contactMailto(recipient: string, subject: string, emailLabel: string, values: FormData) {
  const body = `${emailLabel}: ${values.get("email")}\n\n${values.get("message")}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
