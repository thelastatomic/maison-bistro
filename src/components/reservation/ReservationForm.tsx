"use client";

import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Check, Clock, MessageCircle, Phone, RotateCcw, User, Users } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildReservationMessage, buildWhatsAppUrl, formatReservationDate, maskPhone, type ReservationData } from "@/lib/whatsapp";
import { easeElegant } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { FormField, inputClass } from "./FormField";

type FieldName = keyof ReservationData;
type Errors = Partial<Record<FieldName, string>>;

const initialData: ReservationData = { name: "", phone: "", date: "", time: "", guests: "2", notes: "" };

const lunchSlots = siteConfig.reservationSlots.filter((s) => Number(s.slice(0, 2)) < 17);
const dinnerSlots = siteConfig.reservationSlots.filter((s) => Number(s.slice(0, 2)) >= 17);

function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

/** 0 = domingo … 6 = sábado, sem depender de fuso horário. */
function weekday(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function slotsFor(date: string): readonly string[] {
  if (!date) return siteConfig.reservationSlots;
  const day = weekday(date);
  if (day === 1) return [];
  return day === 0 ? lunchSlots : dinnerSlots;
}

function validate(data: ReservationData, minDate: string): Errors {
  const errors: Errors = {};
  if (data.name.trim().length < 3) errors.name = "Informe seu nome completo.";
  const digits = data.phone.replace(/\D/g, "");
  if (digits.length < 10) errors.phone = "Informe um telefone válido com DDD.";
  if (!data.date) errors.date = "Escolha a data da reserva.";
  else if (data.date < minDate) errors.date = "Escolha uma data a partir de hoje.";
  else if (weekday(data.date) === 1) errors.date = "Estamos fechados às segundas-feiras.";
  if (!data.time) errors.time = "Escolha um horário.";
  else if (data.date && !slotsFor(data.date).includes(data.time)) errors.time = "Horário indisponível para este dia.";
  if (!data.guests) errors.guests = "Informe o número de pessoas.";
  return errors;
}

const fieldOrder: FieldName[] = ["name", "phone", "date", "time", "guests"];

export function ReservationForm() {
  const [data, setData] = useState<ReservationData>(initialData);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [minDate] = useState(todayISO);
  const formRef = useRef<HTMLFormElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const availableSlots = useMemo(() => slotsFor(data.date), [data.date]);
  const message = useMemo(() => buildReservationMessage(data), [data]);

  const update = (field: FieldName) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = field === "phone" ? maskPhone(e.target.value) : e.target.value;
    const next = { ...data, [field]: value };
    // Limpa o horário se ele deixar de existir na nova data.
    if (field === "date" && next.time && !slotsFor(value).includes(next.time)) next.time = "";
    setData(next);
    // Feedback em tempo real depois que o campo já foi visitado.
    if (touched[field] || errors[field]) {
      const fieldErrors = validate(next, minDate);
      setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
    }
  };

  const blur = (field: FieldName) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validate(data, minDate)[field] }));
  };

  const isValid = (field: FieldName) => touched[field] && !errors[field] && Boolean(data[field]);

  const describedBy = (field: FieldName) => (errors[field] ? `${field}-erro` : undefined);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validate(data, minDate);
    setErrors(result);
    setTouched({ name: true, phone: true, date: true, time: true, guests: true });

    const firstInvalid = fieldOrder.find((f) => result[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setStatus("success");
    // Mantém a confirmação visível, já que ela é mais curta que o formulário.
    window.setTimeout(() => wrapperRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 350);
  };

  const reset = () => {
    setData(initialData);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  return (
    <div ref={wrapperRef} className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: easeElegant }}
            className="flex flex-col"
            role="status"
            aria-live="polite"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full border border-gold text-gold">
              <Check className="h-6 w-6" strokeWidth={1.5} />
            </span>
            <h3 className="mt-8 font-serif text-4xl leading-tight font-light text-cream">
              Sua solicitação está pronta.
            </h3>
            <p className="mt-4 leading-relaxed text-mist">
              Abrimos o WhatsApp com os dados da reserva para <strong className="font-medium text-cream">{data.name.split(" ")[0]}</strong>{" "}
              em {formatReservationDate(data.date)}, às {data.time}. Basta enviar a mensagem.
            </p>
            <pre className="mt-8 max-h-56 overflow-auto border border-cream/10 bg-ink/60 p-5 font-sans text-[0.8125rem] leading-relaxed whitespace-pre-wrap text-cream/80">
              {message}
            </pre>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                icon={<MessageCircle className="h-4 w-4" />}
              >
                Abrir WhatsApp novamente
              </ButtonLink>
              <Button variant="light" onClick={reset} icon={<RotateCcw className="h-4 w-4" />}>
                Nova reserva
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: easeElegant }}
            aria-label="Formulário de reserva"
            className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 [&>*]:min-w-0"
          >
            <FormField id="name" label="Nome" icon={<User className="h-4 w-4" />} error={errors.name} valid={isValid("name")} className="sm:col-span-2">
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Como devemos chamá-lo?"
                value={data.name}
                onChange={update("name")}
                onBlur={blur("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={describedBy("name")}
                className={inputClass}
              />
            </FormField>

            <FormField id="phone" label="Telefone" icon={<Phone className="h-4 w-4" />} error={errors.phone} valid={isValid("phone")}>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="(00) 00000-0000"
                value={data.phone}
                onChange={update("phone")}
                onBlur={blur("phone")}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={describedBy("phone")}
                className={inputClass}
              />
            </FormField>

            <FormField id="guests" label="Pessoas" icon={<Users className="h-4 w-4" />} error={errors.guests} valid={isValid("guests")}>
              <select
                id="guests"
                name="guests"
                value={data.guests}
                onChange={update("guests")}
                onBlur={blur("guests")}
                aria-invalid={Boolean(errors.guests)}
                aria-describedby={describedBy("guests")}
                className={`${inputClass} cursor-pointer`}
              >
                {Array.from({ length: siteConfig.maxGuests }, (_, i) => String(i + 1)).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === "1" ? "pessoa" : "pessoas"}
                  </option>
                ))}
                <option value={`Mais de ${siteConfig.maxGuests}`}>Mais de {siteConfig.maxGuests} pessoas</option>
              </select>
            </FormField>

            <FormField id="date" label="Data" icon={<CalendarDays className="h-4 w-4" />} error={errors.date} valid={isValid("date")}>
              <input
                id="date"
                name="date"
                type="date"
                min={minDate}
                value={data.date}
                onChange={update("date")}
                onBlur={blur("date")}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={describedBy("date")}
                className={`${inputClass} min-h-[3.25rem]`}
                suppressHydrationWarning
              />
            </FormField>

            <FormField id="time" label="Horário" icon={<Clock className="h-4 w-4" />} error={errors.time} valid={isValid("time")}>
              <select
                id="time"
                name="time"
                value={data.time}
                onChange={update("time")}
                onBlur={blur("time")}
                disabled={Boolean(data.date) && availableSlots.length === 0}
                aria-invalid={Boolean(errors.time)}
                aria-describedby={describedBy("time")}
                className={`${inputClass} cursor-pointer disabled:cursor-not-allowed disabled:opacity-50`}
              >
                <option value="" disabled>
                  {data.date && availableSlots.length === 0 ? "Fechado neste dia" : "Selecione"}
                </option>
                {availableSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField id="notes" label="Observações" optional className="sm:col-span-2">
              <textarea
                id="notes"
                name="notes"
                rows={2}
                placeholder="Aniversário, restrições alimentares, preferência de mesa…"
                value={data.notes}
                onChange={update("notes")}
                className={`${inputClass} resize-none`}
              />
            </FormField>

            <div className="flex flex-col gap-5 sm:col-span-2">
              <Button type="submit" size="lg" className="w-full" icon={<MessageCircle className="h-4 w-4" />}>
                Solicitar reserva pelo WhatsApp
              </Button>
              <p className="text-center text-xs leading-relaxed text-stone">
                Número demonstrativo: {siteConfig.contact.whatsappDisplay}. Este é um projeto fictício — nenhuma
                reserva real será efetuada.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
