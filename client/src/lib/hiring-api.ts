/**
 * Careers data comes from the group hiring service (hiring.p91india.com), which serves
 * both P91 India and Just Signs India. This site lists only Just Signs roles.
 * Contract: P91HirringPortal/docs/CAREERS-API.md
 */
export const HIRING_API = ((import.meta.env.VITE_HIRING_API_URL as string | undefined) || "https://hiring.p91india.com").replace(/\/$/, "");
const COMPANY = "justsigns";

export type CareerRole = {
  id: string;
  slug: string;
  title: string;
  designation: string;
  department: string | null;
  location: string | null;
  employmentType: string | null;
  workMode?: string | null;
  experienceMin: number | null;
  experienceMax: number | null;
  summary: string | null;
  jdMarkdown?: string | null;
  /** e.g. "₹25,000 – ₹35,000 / month"; null when not disclosed. */
  salary?: string | null;
  company?: string;
  applyUrl: string;
};

async function json<T>(res: Response): Promise<T> {
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((body as { error?: string }).error ?? `Request failed (${res.status})`);
  return body as T;
}

export const fetchRoles = () => fetch(`${HIRING_API}/api/public/roles?company=${COMPANY}`).then((r) => json<CareerRole[]>(r));

export async function fetchRole(slug: string): Promise<CareerRole> {
  const role = await fetch(`${HIRING_API}/api/public/roles/${encodeURIComponent(slug)}`).then((r) => json<CareerRole>(r));
  if (role.company && role.company !== COMPANY) throw new Error("This role is not open.");
  return role;
}

/** Multipart apply. The resume must be appended last (the server reads fields first). */
export async function submitApplication(form: FormData): Promise<void> {
  const res = await fetch(`${HIRING_API}/api/public/apply`, { method: "POST", body: form });
  if (res.status === 429) throw new Error("Too many attempts. Please try again in a while.");
  await json<{ ok: true }>(res);
}

export function experienceLabel(min: number | null, max: number | null) {
  if (min == null && max == null) return null;
  if (min != null && max != null) return `${min}–${max} yrs`;
  if (min != null) return min > 0 ? `${min}+ yrs` : "Freshers welcome";
  return `Up to ${max} yrs`;
}
