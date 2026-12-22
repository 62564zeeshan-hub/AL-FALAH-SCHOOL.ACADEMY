import { AdmissionInquiryForm } from '../types';

export function sanitizeWhatsAppNumber(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function formatWhatsAppDisplay(raw: string): string {
  const digits = sanitizeWhatsAppNumber(raw);
  if (!digits) return '';
  if (digits.startsWith('92') && digits.length === 12) {
    return `+${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;
  }
  return `+${digits}`;
}

export function buildWhatsAppUrl(phoneNumber: string, text?: string): string {
  const clean = sanitizeWhatsAppNumber(phoneNumber);
  const base = `https://wa.me/${clean}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function buildAdmissionWhatsAppMessage(
  institutionName: string,
  form: AdmissionInquiryForm
): string {
  const lines = [
    `*Admission Inquiry — ${institutionName}*`,
    '',
    `Student Name: ${form.studentName.trim()}`,
    `Father Name: ${form.fatherName.trim()}`,
    `Contact Phone: ${form.phoneNumber.trim()}`,
    `Portal: AL-FALAH ${form.portal} System`,
    `Desired Class / Program: ${form.desiredClass.trim()}`,
  ];
  if (form.message.trim()) {
    lines.push(`Message: ${form.message.trim()}`);
  }
  lines.push('', 'Sent via the official website Admission Inquiry form.');
  return lines.join('\n');
}
