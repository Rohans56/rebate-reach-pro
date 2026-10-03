// Lead capture via Formspree. Replace the ID below with the one from your
// Formspree dashboard (the part after /f/ in the form's endpoint URL).
export const FORMSPREE_FORM_ID = "xeaoyjdd";

export interface LeadInput {
  name: string;
  email: string;
  phone: string;
  streetAddress?: string;
  suburb?: string;
  postcode?: string;
  message?: string;
}

export async function submitLead(lead: LeadInput, source: string): Promise<void> {
  const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      street_address: lead.streetAddress || "",
      suburb: lead.suburb || "",
      postcode: lead.postcode || "",
      message: lead.message || "",
      source,
      page: typeof window !== "undefined" ? window.location.href : "",
      _subject: `New website lead: ${lead.name}${lead.suburb ? ` (${lead.suburb})` : ""}`,
    }),
  });

  if (!res.ok) {
    throw new Error(`Formspree submission failed (${res.status})`);
  }
}
