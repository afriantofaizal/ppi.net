/** Teks biasa, tetapi "V-SAT" tidak pernah terpotong di tanda hubungnya saat pindah baris. */
export function Text({ children }: { children: string }) {
  return children.split(/(V-SAT)/).map((part, i) =>
    part === "V-SAT" ? <span key={i} className="whitespace-nowrap">{part}</span> : part
  )
}
