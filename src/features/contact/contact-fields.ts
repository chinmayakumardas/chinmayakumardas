export const contactReasons = ["Project inquiry", "Job opportunity", "Collaboration", "Other"] as const;

export const contactLimits = { name: 100, mobile: 30, email: 254, message: 500 } as const;

export type ContactValues = {
  name: string;
  mobile: string;
  email: string;
  reason: string;
  message: string;
};

export type ContactState = {
  attempt: number;
  status: "idle" | "invalid" | "unavailable" | "error" | "sent";
  values: ContactValues;
  errors?: Partial<Record<keyof ContactValues, string>>;
};

export const initialContactValues: ContactValues = { name: "", mobile: "+91", email: "", reason: "", message: "" };
