import { Section } from "@/components/section"
import { Text } from "@/components/text"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { Lang } from "@/lib/i18n"
import type { Service } from "@/lib/services"

export function Faq({ lang, items }: { lang: Lang; items: Service["faq"] }) {
  return (
    <Section title={lang === "en" ? "Common questions" : "Pertanyaan yang sering muncul"}>
      <Accordion type="single" collapsible>
        {items.map((item) => (
          <AccordionItem key={item.q} value={item.q}>
            <AccordionTrigger><span><Text>{item.q}</Text></span></AccordionTrigger>
            <AccordionContent className="max-w-2xl text-lg text-muted-foreground"><Text>{item.a}</Text></AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  )
}
