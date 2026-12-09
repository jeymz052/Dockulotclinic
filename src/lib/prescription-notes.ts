/**
 * Strip Subjective/Objective SOAP sections from prescription instructions so
 * clinical chart notes are not shown on patient prescriptions.
 */
export function stripSoapFromPrescriptionInstructions(text?: string | null): string {
  if (!text) return "";
  return text
    .replace(/(?:^|\n)Subjective:\s*[\s\S]*?(?=(?:\n(?:Objective|Assessment|Plan|Instructions):)|$)/gi, "")
    .replace(/(?:^|\n)Objective:\s*[\s\S]*?(?=(?:\n(?:Subjective|Assessment|Plan|Instructions):)|$)/gi, "")
    .trim();
}
