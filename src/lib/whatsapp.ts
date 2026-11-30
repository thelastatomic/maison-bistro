import { siteConfig } from "@/config/site";

export interface ReservationData {
  name: string;
  phone: string;
  date: string; // AAAA-MM-DD
  time: string;
  guests: string;
  notes?: string;
}

const weekdayFormatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

/** Converte "2026-12-12" para "sábado, 12/12/2026" sem sofrer com fuso horário. */
export function formatReservationDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  return weekdayFormatter.format(new Date(Date.UTC(y, m - 1, d)));
}

export function buildReservationMessage(data: ReservationData): string {
  const guestsLabel = data.guests === "1" ? "1 pessoa" : `${data.guests} pessoas`;
  const lines = [
    `Olá, ${siteConfig.name}! Gostaria de solicitar uma reserva.`,
    "",
    `*Nome:* ${data.name.trim()}`,
    `*Telefone:* ${data.phone.trim()}`,
    `*Data:* ${formatReservationDate(data.date)}`,
    `*Horário:* ${data.time}`,
    `*Pessoas:* ${guestsLabel}`,
  ];

  if (data.notes?.trim()) {
    lines.push(`*Observações:* ${data.notes.trim()}`);
  }

  lines.push("", "_Mensagem gerada pelo site demonstrativo._");
  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Máscara simples para telefones brasileiros: (00) 00000-0000 */
export function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
