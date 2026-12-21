export interface SubmitEnquiryInput {
  enquiryType: string;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  serviceOrProduct?: string;
  message?: string;
  website?: string; // Honeypot field
  additionalFields?: Record<string, string>;
}

export async function submitEnquiry(input: SubmitEnquiryInput): Promise<void> {
  const pageUrl =
    typeof window !== "undefined" ? window.location.href : undefined;

  const response = await fetch("/api/enquiry", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...input,
      pageUrl,
    }),
  });

  let data: { error?: string; message?: string } = {};
  try {
    data = (await response.json()) as { error?: string; message?: string };
  } catch {
    // Ignore JSON parse errors on unexpected responses
  }

  if (!response.ok) {
    throw new Error(
      data.error || "Failed to send enquiry. Please try again later."
    );
  }
}
