"use server";

import { clientKey } from "@/lib/client-key";
import { CONTACT_LIMIT, handleContact, type ContactState } from "@/lib/contact";
import { contactEmail } from "@/lib/contact-email";
import { getEnv } from "@/lib/env";
import { getPayloadClient } from "@/lib/payload";
import { takeAttempt } from "@/lib/rate-limit";
import { payloadAttemptStore } from "@/lib/rate-limit-store";

export async function sendContactMessage(_previous: ContactState, form: FormData): Promise<ContactState> {
  const payload = await getPayloadClient();
  const key = await clientKey();

  return handleContact(form, {
    allow: () => takeAttempt(payloadAttemptStore(payload), key, CONTACT_LIMIT),
    save: async (message) => (await payload.create({ collection: "contactMessages", data: { ...message, deliveryStatus: "pending" } })).id,
    send: async (message) => {
      // Without a key Payload only prints the email, which is fine in development but a silent loss live.
      if (!getEnv().RESEND_API_KEY && process.env.NODE_ENV === "production") {
        throw new Error("RESEND_API_KEY is not set");
      }
      await payload.sendEmail(contactEmail(message));
    },
    mark: async (id, deliveryStatus) => {
      await payload.update({ collection: "contactMessages", id, data: { deliveryStatus } });
    },
    report: (error) => payload.logger.error({ err: error, msg: "Contact form failed" }),
  });
}
