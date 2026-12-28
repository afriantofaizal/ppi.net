"use client"

import { useEffect, useId, useRef, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Call02Icon, Copy01Icon, Tick02Icon, WhatsappIcon } from "@hugeicons/core-free-icons"

import { LinkArrow } from "@/components/link-arrow"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { Lang } from "@/lib/i18n"
import { catalog, fullName } from "@/lib/services"
import { canMessage, site, whatsappUrl } from "@/lib/site"

const UNSURE = "belum-tahu"

const texts = {
  id: {
    lokasi: "Isi alamat atau nama daerahnya, contoh: Palu.",
    catatan: "Ceritakan sedikit kondisinya, minimal 10 huruf.",
    nama: "Isi nama Anda supaya kami tahu harus menyapa siapa.",
    telepon: "Isi nomor telepon lengkap, minimal 9 angka.",
    summary: (count: number) => `Ada ${count} isian yang perlu diperbaiki`,
    /** Tulisan di pesan atau ringkasan yang disusun. */
    lines: { service: "Layanan", location: "Lokasi", need: "Kebutuhan", name: "Nama", company: "Perusahaan", phone: "Telepon" },
    unsureLine: "Belum tahu, mohon saran",
    greeting: (topic = "cek ketersediaan internet") => `Halo ${site.name}, saya ingin ${topic}.`,
    service: "Layanan",
    unsure: "Saya belum tahu",
    address: "Alamat, nama daerah, atau link peta",
    addressOptional: "Alamat atau nama daerah (tidak wajib)",
    addressExample: "Contoh: Gading Serpong",
    need: "Kebutuhan Anda (tidak wajib)",
    needExample: "Contoh: 40 orang, sering rapat video, butuh jalur cadangan",
    name: "Nama",
    company: "Perusahaan (tidak wajib)",
    phone: "Nomor telepon atau WhatsApp",
    how: canMessage
      ? "Pesannya terbuka di WhatsApp, dan Anda yang menekan kirim di sana."
      : "Formulir ini tidak mengirim pesan. Hasilnya ringkasan untuk Anda sampaikan saat menelepon kami.",
    submit: canMessage ? "Lanjut ke WhatsApp" : "Susun ringkasan",
    sentTitle: "Lanjutkan di WhatsApp",
    sentText: "Pesannya sudah kami siapkan di tab baru. Tekan kirim di sana supaya sampai ke kami.",
    sentAgain: "Buka WhatsApp lagi",
    readyTitle: "Ringkasan siap, sekarang telepon kami",
    readyText: "Permintaan ini belum terkirim. Sampaikan ringkasan berikut saat menelepon.",
    copy: "Salin ringkasan",
    copied: "Tersalin",
    copyFailed: "Teksnya tidak bisa disalin otomatis. Pilih teks di atas, lalu salin sendiri.",
  },
  en: {
    lokasi: "Enter the address or the name of the area, for example: Palu.",
    catatan: "Tell us a little about your situation, at least 10 characters.",
    nama: "Enter your name so we know who we are talking to.",
    telepon: "Enter your full phone number, at least 9 digits.",
    summary: (count: number) => `${count} fields need to be fixed`,
    lines: { service: "Service", location: "Location", need: "Needs", name: "Name", company: "Company", phone: "Phone" },
    unsureLine: "Not sure yet, please advise",
    greeting: (topic = "to check internet availability") => `Hello ${site.name}, I would like ${topic}.`,
    service: "Service",
    unsure: "I am not sure yet",
    address: "Address, area name, or map link",
    addressOptional: "Address or area name (optional)",
    addressExample: "Example: Gading Serpong",
    need: "What you need (optional)",
    needExample: "Example: 40 people, frequent video meetings, need a backup",
    name: "Name",
    company: "Company (optional)",
    phone: "Phone or WhatsApp number",
    how: canMessage
      ? "Your message opens in WhatsApp, and you press send there."
      : "This form does not send a message. It gives you a summary to read out when you call us.",
    submit: canMessage ? "Continue to WhatsApp" : "Create summary",
    sentTitle: "Continue in WhatsApp",
    sentText: "Your message is ready in a new tab. Press send there so that it reaches us.",
    sentAgain: "Open WhatsApp again",
    readyTitle: "Your summary is ready, now give us a call",
    readyText: "This request has not been sent. Read out this summary when you call.",
    copy: "Copy summary",
    copied: "Copied",
    copyFailed: "The text could not be copied automatically. Select the text above and copy it yourself.",
  },
} satisfies Record<Lang, unknown>

/** Pemeriksaan tiap kolom. Bernilai `true` kalau isinya sudah benar. */
const valid = {
  // Tiga huruf atau angka sudah cukup: banyak nama daerah pendek, seperti Palu, Solo, dan Bima.
  lokasi: (value: string) => value.replace(/[^\p{L}\p{N}]/gu, "").length >= 3,
  catatan: (value: string) => value.length >= 10,
  nama: (value: string) => value.length > 0,
  telepon: (value: string) => value.replace(/\D/g, "").length >= 9,
}
type Name = keyof typeof valid
type Errors = Partial<Record<Name, string>>

/**
 * Formulir ini menyusun pesan lalu membukanya di WhatsApp, jadi tidak perlu server.
 * Sebelum nomor WhatsApp diisi, formulir hanya menyusun ringkasan untuk ditelepon.
 * Itu tertulis sebelum tombolnya ditekan, dan nama serta nomor pengunjung tidak
 * diminta karena tidak akan sampai ke siapa pun.
 *
 * Isiannya mengikuti layanan yang dipilih. Koneksi ditentukan oleh lokasi, sedangkan
 * perangkat dan keamanan ditentukan oleh kebutuhan. Karena itu pilihan layanan ada di
 * paling atas, supaya yang berubah hanya kolom di bawahnya.
 */
export function AvailabilityForm({ lang, full = false, service }: { lang: Lang; full?: boolean; service?: string }) {
  const c = texts[lang]
  const { services } = catalog[lang]
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const [choice, setChoice] = useState(service ?? UNSURE)
  const [errors, setErrors] = useState<Errors>({})
  /** Kesalahan saat terakhir dikirim. Tidak menyusut saat mengetik, supaya kolomnya tidak bergeser. */
  const [summary, setSummary] = useState<[Name, string][]>([])
  const [message, setMessage] = useState<string | null>(null)
  const [copy, setCopy] = useState<"idle" | "done" | "failed">("idle")

  useEffect(() => {
    if (summary.length) summaryRef.current?.focus()
  }, [summary])

  useEffect(() => {
    if (message) resultRef.current?.scrollIntoView({ block: "nearest" })
  }, [message])

  const picked = services.find((item) => item.slug === choice)
  const need = picked?.request.need
  /** Kolom wajib untuk layanan yang dipilih, dalam urutan tampil. */
  const required: Name[] = [need ? "catatan" : "lokasi", ...(full && canMessage ? (["nama", "telepon"] as const) : [])]

  /** Pesan kesalahan kolom ini, atau kosong kalau isinya sudah benar. */
  const check = (name: Name, value: string) => (valid[name](value) ? undefined : c[name])

  function focusField(name: Name) {
    formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus()
  }

  const isChecked = (name: string): name is Name => required.includes(name as Name)

  /** Periksa saat kolom ditinggalkan, tapi jangan menegur kolom yang belum diisi. */
  function handleBlur(event: React.FocusEvent<HTMLFormElement>) {
    const { name, value } = event.target as unknown as HTMLInputElement
    if (name && isChecked(name) && value.trim()) setErrors((now) => ({ ...now, [name]: check(name, value.trim()) }))
  }

  /** Kesalahan hilang begitu isinya benar. Ringkasan lama juga dibuang karena sudah tidak cocok. */
  function handleChange(event: React.FormEvent<HTMLFormElement>) {
    const { name, value } = event.target as HTMLInputElement
    if (name && isChecked(name)) {
      setErrors((now) => (now[name] ? { ...now, [name]: check(name, value.trim()) } : now))
    }
    setMessage(null)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? "").trim()

    const found = required.flatMap((name): [Name, string][] => {
      const problem = check(name, value(name))
      return problem ? [[name, problem]] : []
    })
    setErrors(Object.fromEntries(found))
    setSummary(found.length > 1 ? found : [])
    if (found.length) {
      setMessage(null)
      if (found.length === 1) focusField(found[0][0])
      return
    }

    const details = [
      [c.lines.service, picked ? fullName(picked) : c.unsureLine],
      [c.lines.location, value("lokasi")],
      [c.lines.need, value("catatan")],
      [c.lines.name, value("nama")],
      [c.lines.company, value("perusahaan")],
      [c.lines.phone, value("telepon")],
    ]
    const text = [
      ...(canMessage ? [c.greeting(need?.topic), ""] : []),
      ...details.filter(([, answer]) => answer).map(([label, answer]) => `${label}: ${answer}`),
    ].join("\n")
    setCopy("idle")
    setMessage(text)

    const url = whatsappUrl(text)
    if (url) window.open(url, "_blank", "noopener,noreferrer")
  }

  async function copyMessage() {
    if (!message) return
    try {
      await navigator.clipboard.writeText(message)
      setCopy("done")
    } catch {
      setCopy("failed")
    }
  }

  // Kalau ringkasan kesalahan tampil, pembaca layar cukup membacanya dari sana.
  const errorRole = summary.length ? undefined : "alert"

  const locationField = (
    <Field key="lokasi" data-invalid={!!errors.lokasi}>
      <FieldLabel htmlFor={`${id}-lokasi`} className="text-base">
        {need ? c.addressOptional : c.address}
      </FieldLabel>
      <Input
        id={`${id}-lokasi`}
        name="lokasi"
        placeholder={c.addressExample}
        autoComplete="address-line1"
        aria-invalid={!!errors.lokasi}
        aria-describedby={errors.lokasi ? `${id}-lokasi-error` : undefined}
      />
      <FieldError role={errorRole} id={`${id}-lokasi-error`} className="text-base">{errors.lokasi}</FieldError>
    </Field>
  )
  const needField = (need || full) && (
    <Field key="catatan" data-invalid={!!errors.catatan}>
      <FieldLabel htmlFor={`${id}-catatan`} className="text-base">{need?.label ?? c.need}</FieldLabel>
      <Textarea
        id={`${id}-catatan`}
        name="catatan"
        placeholder={need?.placeholder ?? c.needExample}
        aria-invalid={!!errors.catatan}
        aria-describedby={errors.catatan ? `${id}-catatan-error` : undefined}
      />
      <FieldError role={errorRole} id={`${id}-catatan-error`} className="text-base">{errors.catatan}</FieldError>
    </Field>
  )

  return (
    <div>
      <form ref={formRef} noValidate onSubmit={handleSubmit} onBlur={handleBlur} onChange={handleChange}>
        {summary.length > 0 && (
          <div
            ref={summaryRef}
            tabIndex={-1}
            role="group"
            aria-labelledby={`${id}-ringkasan`}
            className="mb-6 rounded-2xl border-2 border-destructive p-4 outline-none"
          >
            <p id={`${id}-ringkasan`} className="font-semibold">{c.summary(summary.length)}</p>
            <ul className="mt-1 text-base">
              {summary.map(([name, problem]) => (
                <li key={name}>
                  <a
                    href={`#${id}-${name}`}
                    onClick={(event) => {
                      event.preventDefault()
                      focusField(name)
                    }}
                    className="group flex min-h-11 items-center gap-2 py-1.5 leading-snug text-destructive"
                  >
                    {problem}
                    <LinkArrow className="[--arrow-active:var(--destructive)] [--arrow:color-mix(in_srgb,var(--destructive)_60%,white)]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-layanan`} className="text-base">{c.service}</FieldLabel>
            <Select
              value={choice}
              onValueChange={(next) => {
                setChoice(next)
                // Kolom wajibnya bisa berganti, jadi kesalahan lama tidak berlaku lagi.
                setErrors({})
                setSummary([])
                setMessage(null)
              }}
            >
              <SelectTrigger id={`${id}-layanan`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectItem value={UNSURE}>{c.unsure}</SelectItem>
                {services.map((item) => (
                  <SelectItem key={item.slug} value={item.slug}>{item.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          {need ? [needField, locationField] : [locationField, needField]}

          {full && canMessage && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field data-invalid={!!errors.nama}>
                  <FieldLabel htmlFor={`${id}-nama`} className="text-base">{c.name}</FieldLabel>
                  <Input
                    id={`${id}-nama`}
                    name="nama"
                    autoComplete="name"
                    aria-invalid={!!errors.nama}
                    aria-describedby={errors.nama ? `${id}-nama-error` : undefined}
                  />
                  <FieldError role={errorRole} id={`${id}-nama-error`} className="text-base">{errors.nama}</FieldError>
                </Field>
                <Field>
                  <FieldLabel htmlFor={`${id}-perusahaan`} className="text-base">{c.company}</FieldLabel>
                  <Input id={`${id}-perusahaan`} name="perusahaan" autoComplete="organization" />
                </Field>
              </div>
              <Field data-invalid={!!errors.telepon}>
                <FieldLabel htmlFor={`${id}-telepon`} className="text-base">{c.phone}</FieldLabel>
                <Input
                  id={`${id}-telepon`}
                  name="telepon"
                  type="tel"
                  autoComplete="tel"
                  aria-invalid={!!errors.telepon}
                  aria-describedby={errors.telepon ? `${id}-telepon-error` : undefined}
                />
                <FieldError role={errorRole} id={`${id}-telepon-error`} className="text-base">{errors.telepon}</FieldError>
              </Field>
            </>
          )}

          <div className="flex flex-col gap-4">
            <p id={`${id}-cara`} className="text-base leading-normal text-muted-foreground">
              {c.how}
            </p>
            {/* Tanpa preventDefault, pesan kesalahan yang muncul saat kolom ditinggalkan menggeser tombol sebelum klik selesai. */}
            <Button
              type="submit"
              variant="action"
              size="lg"
              aria-describedby={`${id}-cara`}
              onMouseDown={(event) => event.preventDefault()}
            >
              {c.submit}
            </Button>
          </div>
        </FieldGroup>
      </form>

      <div aria-live="polite">
        {message && (
          <div ref={resultRef} className="mt-6 flex scroll-mb-6 flex-col gap-4 border-t border-(--field-border) pt-6 text-foreground">
            {site.whatsapp ? (
              <>
                <p className="heading text-lg">{c.sentTitle}</p>
                <p>{c.sentText}</p>
                <Button asChild variant="outline" size="lg">
                  <a href={whatsappUrl(message)!} target="_blank" rel="noopener noreferrer">
                    <HugeiconsIcon icon={WhatsappIcon} strokeWidth={2} aria-hidden="true" />
                    {c.sentAgain}
                  </a>
                </Button>
              </>
            ) : (
              <>
                <p className="heading text-lg">{c.readyTitle}</p>
                <p>{c.readyText}</p>
                {/* Link peta tidak punya spasi, jadi harus boleh dipatahkan di mana saja. */}
                <pre className="rounded-2xl border bg-background p-4 font-sans text-base [overflow-wrap:anywhere] whitespace-pre-wrap">{message}</pre>
                <div className="grid gap-3">
                  <Button asChild size="lg" className="px-4">
                    <a href={site.phone.href}>
                      <HugeiconsIcon icon={Call02Icon} strokeWidth={2} aria-hidden="true" />
                      {site.phone.label}
                    </a>
                  </Button>
                  <Button type="button" variant="outline" size="lg" className="px-4" onClick={copyMessage}>
                    <HugeiconsIcon icon={copy === "done" ? Tick02Icon : Copy01Icon} strokeWidth={2} aria-hidden="true" />
                    {copy === "done" ? c.copied : c.copy}
                  </Button>
                </div>
                {copy === "failed" && <p>{c.copyFailed}</p>}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
