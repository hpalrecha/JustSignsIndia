import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import type { InsertContactSubmission } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export type FormFieldDef = {
  name: string;
  label: string;
  required?: boolean;
  wide?: boolean;
  type?: "text" | "email" | "tel" | "textarea" | "choice" | "checks";
  options?: string[];
  placeholder?: string;
  autoComplete?: string;
};

type Values = Record<string, string | string[]>;

/** Stored in their own database columns; every other answer is written into the message. */
const COLUMNS = ["name", "phone", "email", "city", "message"];

function buildSchema(fields: FormFieldDef[]) {
  return z.object(
    Object.fromEntries(
      fields.map((f) => {
        if (f.type === "checks") return [f.name, f.required ? z.array(z.string()).min(1, "Choose at least one") : z.array(z.string())];
        const text = z.string().trim();
        if (!f.required) return [f.name, text];
        if (f.type === "email") return [f.name, text.email("Enter a valid email address")];
        if (f.type === "tel") return [f.name, text.min(7, "Enter your phone number")];
        return [f.name, text.min(1, f.type === "choice" ? "Choose one" : "This is needed")];
      }),
    ),
  );
}

/**
 * Enquiry form used by every page. All enquiries land in the existing contact submissions table and CSV export,
 * with the enquiry type and the page the visitor came from on the first lines of the message.
 */
export function EnquiryForm({ kind, topic, fields, defaults, submitLabel, note }: {
  /** Enquiry type, or the name of the field that holds it. */
  kind: string | { field: string };
  topic?: string;
  fields: FormFieldDef[];
  defaults?: Record<string, string>;
  submitLabel: string;
  note?: string;
}) {
  const schema = useMemo(() => buildSchema(fields), [fields]);
  const initial = useMemo<Values>(() => Object.fromEntries(fields.map((f) => [f.name, f.type === "checks" ? [] : defaults?.[f.name] ?? ""])), [fields, defaults]);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: initial });

  const submit = useMutation({
    mutationFn: (v: Values) => {
      const typeField = typeof kind === "string" ? undefined : kind.field;
      const lines = [`Enquiry type: ${typeField ? v[typeField] : kind}`];
      if (topic) lines.push(`About: ${topic}`);
      for (const f of fields) {
        const value = Array.isArray(v[f.name]) ? (v[f.name] as string[]).join(", ") : (v[f.name] as string);
        if (value && f.name !== typeField && !COLUMNS.includes(f.name)) lines.push(`${f.label}: ${value}`);
      }
      const text = (name: string) => (v[name] as string | undefined) ?? "";
      const body: InsertContactSubmission = {
        name: text("name"),
        phone: text("phone"),
        email: text("email"),
        city: text("city") || "Not asked",
        message: [lines.join("\n"), text("message")].filter(Boolean).join("\n\n"),
      };
      return apiRequest("POST", "/api/contact", body);
    },
    onSuccess: () => reset(initial),
  });

  useEffect(() => reset(initial), [initial, reset]);

  return (
    <form className="js-panel js-form" noValidate onSubmit={handleSubmit((v) => submit.mutate(v))}>
      {topic && <p className="js-topic" data-testid="text-enquiry-topic">Your enquiry is about <strong>{topic}</strong>.</p>}
      {fields.map((f) => {
        const error = errors[f.name]?.message as string | undefined;
        const label = `${f.label}${f.required ? " *" : ""}`;
        const common = {
          ...register(f.name),
          id: f.name,
          placeholder: f.placeholder,
          autoComplete: f.autoComplete,
          "aria-invalid": !!error,
          "aria-describedby": error ? `${f.name}-error` : undefined,
          "data-testid": `input-${f.name}`,
        };
        const message = error && <p className="js-error" id={`${f.name}-error`}>{error}</p>;
        if (f.type === "choice" || f.type === "checks") {
          return (
            <fieldset key={f.name} className="js-field js-field-wide js-options">
              <legend>{label}</legend>
              <div>
                {f.options!.map((o) => (
                  <label key={o}><input type={f.type === "choice" ? "radio" : "checkbox"} value={o} {...register(f.name)} />{o}</label>
                ))}
              </div>
              {message}
            </fieldset>
          );
        }
        return (
          <div key={f.name} className={`js-field${f.wide || f.type === "textarea" ? " js-field-wide" : ""}`}>
            <label htmlFor={f.name}>{label}</label>
            {f.type === "textarea" ? <textarea rows={5} {...common} /> : <input type={f.type ?? "text"} {...common} />}
            {message}
          </div>
        );
      })}
      <div className="js-field-wide">
        {note && <p>{note}</p>}
        <button className="js-btn js-btn-primary" type="submit" disabled={submit.isPending} data-testid="button-submit-enquiry">
          {submit.isPending ? "Sending…" : submitLabel}
        </button>
      </div>
      {submit.isSuccess && <p className="js-status" role="status">Thank you. We have received your details, and our team will get back to you.</p>}
      {submit.isError && <p className="js-status js-status-error" role="alert">This could not be sent. Please try again, or call 080 4336 5954.</p>}
    </form>
  );
}
