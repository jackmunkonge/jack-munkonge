import type { ContactMessage } from "./contact";

export const CONTACT_ADDRESS = "contact@jackmunkonge.com";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

/** From and to the site's own address; replying goes to the visitor. */
export function contactEmail({ name, email, message }: ContactMessage) {
  const text = `${message}\n\n— ${name} <${email}>`;
  return {
    to: CONTACT_ADDRESS,
    replyTo: email,
    subject: `Website message from ${name}`,
    text,
    html: `<div style="white-space:pre-wrap">${escapeHtml(text)}</div>`,
  };
}
