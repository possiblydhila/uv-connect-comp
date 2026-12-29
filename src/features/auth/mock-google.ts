import type { Persona } from "@/lib/persona";

export type MockGoogleAccount = {
  email: string;
  name: string;
  initials: string;
  /** Persona the backend would resolve for this employee. Undefined = not an employee. */
  persona?: Persona;
  label: string;
};

/** Fake "Choose an account" list. Replaced by Google's real account chooser with SSO. */
export const MOCK_ACCOUNTS: readonly MockGoogleAccount[] = [
  {
    email: "rina.nugraha@ultraloyalty.id",
    name: "Rina Nugraha",
    initials: "RN",
    persona: "existing",
    label: "Existing employee",
  },
  {
    email: "rina.new@ultraloyalty.id",
    name: "Rina Nugraha",
    initials: "RN",
    persona: "onboard",
    label: "New joiner",
  },
  {
    email: "dina.p@gmail.com",
    name: "Dina P.",
    initials: "DP",
    label: "Not allowed",
  },
];
