import { SITE } from "@/content";

export type FormPayload = {
  name: string;
  contact: string;
  projectType: string;
  message: string;
  subject: string;
  budget?: string;
  timeline?: string;
  botcheck?: string;
};

export type FormResult =
  | { ok: true }
  | { ok: false; missingKey?: boolean; error: string };

/**
 * Shared Web3Forms submit helper posting to studio.nexivo@gmail.com.
 * Requires NEXT_PUBLIC_WEB3FORMS_KEY in .env.local (TODO).
 */
export async function submitWeb3Form(payload: FormPayload): Promise<FormResult> {
  if (payload.botcheck) {
    return { ok: true };
  }

  const key = SITE.web3FormsKey;
  if (!key) {
    return {
      ok: false,
      missingKey: true,
      error:
        "Form key isn't connected yet. Please tap WhatsApp or email studio.nexivo@gmail.com directly.",
    };
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: key,
        subject: payload.subject,
        from_name: `${SITE.name} Website`,
        name: payload.name,
        contact: payload.contact,
        project_type: payload.projectType,
        ...(payload.budget ? { budget: payload.budget } : {}),
        ...(payload.timeline ? { timeline: payload.timeline } : {}),
        message: payload.message,
        botcheck: "",
      }),
    });

    const data = (await res.json()) as { success?: boolean; message?: string };
    if (!res.ok || !data.success) {
      return {
        ok: false,
        error: data.message || "Could not send right now. Please try WhatsApp instead.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error sending message. Please reach us directly on WhatsApp.",
    };
  }
}
