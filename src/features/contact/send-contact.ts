"use server";

import { site } from "@/content/site";
import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import { z } from "zod";
import { contactLimits, contactReasons, initialContactValues, type ContactState, type ContactValues } from "./contact-fields";

const mobileError = "Enter a complete mobile number with its country code, starting with +.";
const messageError = `Enter a message of up to ${contactLimits.message} characters.`;

const contactSchema = z.object({
  name: z.string().min(1, "Enter your name.").max(contactLimits.name, "Use 100 characters or fewer."),
  mobile: z.string().max(contactLimits.mobile, mobileError).regex(/^\+[1-9][\d(). -]+$/, mobileError)
    .refine((value) => parsePhoneNumberFromString(value, { extract: false })?.isValid() === true, mobileError),
  email: z.string().max(contactLimits.email, "Enter a valid email address.")
    .pipe(z.email({ error: "Enter a valid email address." })),
  reason: z.enum(contactReasons, { error: "Choose a reason for getting in touch." }),
  message: z.string().min(1, messageError).max(contactLimits.message, messageError),
});

export async function sendContact(formData: FormData): Promise<Omit<ContactState, "attempt">> {
  if (formData.get("website")) return { status: "sent", values: initialContactValues };

  const read = (name: keyof ContactValues, limit: number) => {
    const value = formData.get(name);
    if (typeof value !== "string") return "";
    const cleaned = value.normalize("NFC").replace(/\r\n?/g, "\n")
      .replace(/\p{Cc}/gu, (character) => character === "\n" || character === "\t" ? character : "");
    return (name === "message" ? cleaned : cleaned.replace(/[\n\t]+/g, " ")).trim().slice(0, limit + 1);
  };
  const values = {
    name: read("name", contactLimits.name),
    mobile: read("mobile", contactLimits.mobile),
    email: read("email", contactLimits.email),
    reason: read("reason", 40),
    message: read("message", contactLimits.message),
  };
  const result = contactSchema.safeParse(values);
  if (!result.success) {
    const errors = Object.fromEntries(Object.entries(z.flattenError(result.error).fieldErrors)
      .map(([field, messages]) => [field, messages[0]]));
    return { status: "invalid", values, errors };
  }

  const failure = { status: "error", values } as const;
  const { name, mobile, email, reason, message } = result.data;
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    console.warn(`Contact email unavailable: missing ${!apiKey ? "RESEND_API_KEY" : "RESEND_FROM_EMAIL"}`);
    return { status: "unavailable", values };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from,
        to: [site.email],
        reply_to: email,
        subject: `Portfolio inquiry: ${reason}`,
        text: `Name: ${name}\nEmail: ${email}\nMobile: ${mobile}\nReason: ${reason}\n\n${message}`,
      }),
    });
    if (response.ok) return { status: "sent", values };
    console.error("Contact email rejected by Resend", response.status);
  } catch {
    console.error("Contact email request failed");
  }
  return failure;
}
