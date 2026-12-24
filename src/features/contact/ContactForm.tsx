"use client";

import { useActionState, type ReactNode } from "react";
import { RiArrowRightUpLine } from "react-icons/ri";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { site } from "@/content/site";
import { contactLimits, contactReasons, initialContactValues, type ContactState, type ContactValues } from "./contact-fields";
import { sendContact } from "./send-contact";

const initialState: ContactState = { attempt: 0, status: "idle", values: initialContactValues };
const fieldHints: Partial<Record<keyof ContactValues, string>> = {
  message: `Up to ${contactLimits.message} characters.`,
};

function Field({ name, label, error, children }: {
  name: keyof ContactValues;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-w-0 gap-2">
      <Label htmlFor={`contact-${name}`}>{label}</Label>
      {children}
      {fieldHints[name] && <p id={`contact-${name}-hint`} className="text-editorial-caption text-muted-foreground">{fieldHints[name]}</p>}
      {error && <p id={`contact-${name}-error`} className="text-editorial-small text-destructive">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(async (previous: ContactState, formData: FormData) => ({
    ...await sendContact(formData),
    attempt: previous.attempt + 1,
  }), initialState);
  const { errors, values } = state;
  const { name: reasonName, required: reasonRequired, defaultValue: defaultReason, ...reasonTrigger } = control("reason");

  function control(name: keyof typeof values) {
    const description = [
      fieldHints[name] && `contact-${name}-hint`,
      errors?.[name] && `contact-${name}-error`,
    ].filter(Boolean).join(" ");
    return {
      id: `contact-${name}`,
      name,
      defaultValue: values[name],
      required: true,
      "aria-invalid": errors?.[name] ? true : undefined,
      "aria-describedby": description || undefined,
    };
  }

  return (
    <TooltipProvider delayDuration={350}>
      <form action={action} aria-busy={pending} className="surface-sky grid gap-5 rounded-panel p-panel-inset">
        <fieldset key={state.attempt} disabled={pending} className="grid min-w-0 items-start gap-5 sm:grid-cols-2">
          <Field name="name" label="Name" error={errors?.name}>
            <Input {...control("name")} autoComplete="name" maxLength={contactLimits.name} />
          </Field>
          <Field name="mobile" label="Mobile" error={errors?.mobile}>
            <Input {...control("mobile")} type="tel" autoComplete="tel" maxLength={contactLimits.mobile}
              pattern={String.raw`\+[1-9][0-9 .\(\)\-]{6,28}`} />
          </Field>
          <Field name="reason" label="Reason" error={errors?.reason}>
            <Select name={reasonName} required={reasonRequired} defaultValue={errors?.reason ? "" : defaultReason} disabled={pending}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <SelectTrigger {...reasonTrigger}><SelectValue placeholder="Select a reason" /></SelectTrigger>
                </TooltipTrigger>
                <TooltipContent side="top">Choose the topic that best fits your message.</TooltipContent>
              </Tooltip>
              <SelectContent className="border-border bg-background text-sky-ink">
                {contactReasons.map((reason) => (
                  <SelectItem key={reason} value={reason} className="data-highlighted:bg-primary/10 data-highlighted:text-sky-ink">
                    {reason}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field name="email" label="Email" error={errors?.email}>
            <Input {...control("email")} type="email" autoComplete="email" maxLength={contactLimits.email} />
          </Field>
          <div className="sm:col-span-2">
            <Field name="message" label="Message" error={errors?.message}>
              <Textarea {...control("message")} rows={5} maxLength={contactLimits.message} />
            </Field>
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button type="submit" effect="dither" disabled={pending} className="justify-self-start rounded-full sm:col-span-2">
                {pending ? "Sending…" : "Send message"}
                <RiArrowRightUpLine aria-hidden="true" className="action-icon" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">Send your inquiry.</TooltipContent>
          </Tooltip>
          <Input type="text" name="website" hidden tabIndex={-1} autoComplete="off" />
        </fieldset>
        {state.status === "sent" && <Alert role="status">Message submitted. Thanks for getting in touch.</Alert>}
        {state.status === "invalid" && <Alert variant="destructive">Check the highlighted fields and try again.</Alert>}
        {(state.status === "error" || state.status === "unavailable") && (
          <Alert variant="destructive">
            {state.status === "unavailable" ? "The form is temporarily unavailable." : "Your message couldn’t be sent."}{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-2">Email me directly</a>.
          </Alert>
        )}
      </form>
    </TooltipProvider>
  );
}
