import * as React from "react";
import { Words } from "@/components/ui/words";
import { Check, PhoneCall } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { DEMO_HREF, BASE_PATH } from "@/lib/site";

// Structure copied from the supplied block. Two things differ, both because
// leaving them would break a rule the rest of the site holds to:
//
//  - The heading is an h2, not the block's h4. Every other section on the page
//    opens at h2, and going straight from h3 to h4 here would skip a level.
//  - The button renders as an anchor via asChild. It navigates — it opens a
//    mail client — so it has to be a link, not a <button>.
//
// The block's imported-but-unused Check icon does the job it was clearly
// imported for: marking the four commitments, which used to sit in their own
// list above the questions and are kept here in full.

const COMMITMENTS: readonly { title: string; body: string }[] = [
  {
    title: "One-click full export, always",
    body: "Your data leaves in a standard format whenever you ask. Written into the agreement, not offered as a favour.",
  },
  {
    title: "Role-based access",
    body: "A teacher sees their own classes. A parent sees their own children. The committee sees committee-level data. Nobody sees everything by default.",
  },
  {
    title: "ICO registration and a signed DPA",
    body: "Registered with the Information Commissioner's Office, with a written data processing agreement for your masjid, before your first invoice.",
  },
  {
    title: "A documented retention policy",
    body: "How long a child's record is kept, and what happens when they leave, stated in advance rather than decided later.",
  },
];

const QUESTIONS: readonly { q: string; a: string }[] = [
  {
    q: "We already have a website and an app. Why change?",
    a: "If the congregation side is all you need, you may well not need us — plenty of platforms do it. The reason to move is that your madrasah runs somewhere else entirely, so the same family exists twice and nothing reconciles. We join the two. That is the only thing we ask you to buy.",
  },
  {
    q: "You are a small company in Bolton. What if you stop?",
    a: "A fair question and the one we get asked most. The answer is contractual: one-click full export of everything, in a standard format, at any time, written into your agreement from day one. You are never holding data you cannot take somewhere else.",
  },
  {
    q: "Our madrasah runs on paper and WhatsApp. Is this too much?",
    a: "No, and migration from paper is usually simpler than migration from an existing system. Setup covers getting the class lists in and the teachers trained. Most madrasahs switch over one weekend, before a new term rather than mid-term.",
  },
  {
    q: "Is there a commission on donations?",
    a: "No. 0%, permanently, in writing. Payment processing fees are charged by the card provider and go to them, not to us — we take nothing from what the congregation gives.",
  },
  {
    q: "Is the madrasah portal built, or is it still coming?",
    a: "Built, and in a masjid now. The roll, the classes and the staff are on it at Taiyabah Masjid in Bolton — every teacher on their own login, with the registers and the fee rates configured. Parent access is built too: the office issues a login against a family, and that parent sees their own child — the register marked this evening, what is owed, and what the teacher heard. We will not pretend it has years of use behind it, because it does not. What we will say is that it is there and it works, rather than that it is coming next September.",
  },
];

/* Brought into the house section system on 1 January 2027. This block
   arrived as supplied shadcn markup and was the only section on the page
   built from raw Tailwind utilities rather than `sect wrap`, which is why
   it read as a third visual language between the arrival section and
   everything else. The opening is now the same eyebrow, drawn rule and
   rising heading as its neighbours; the two-column grid inside it is good
   and is left alone. */
function FAQ() {
  return (
    <div id="trust" className="sect-sub sect--mid">
      <div>
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="flex gap-10 flex-col">
            <div className="flex gap-4 flex-col">
              <p className="eyebrow eyebrow--brass rv">Your data</p>
              <div className="drawrule rv" />
              <div className="flex gap-2 flex-col">
                <h2 className="rv rv--words measure" style={{ "--i": "1" } as React.CSSProperties}>
                  <Words text="This platform will hold attendance records for your *children.*" />
                </h2>
                <p className="rv measure" style={{ "--i": "2" } as React.CSSProperties}>
                  That deserves a straight answer before a signature, not a
                  privacy policy nobody reads. Here is what is committed in
                  writing before a masjid is ever invoiced.
                </p>
              </div>
              <ul className="flex flex-col gap-4 max-w-xl lg:max-w-lg">
                {COMMITMENTS.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <Check aria-hidden="true" className="w-4 h-4 mt-1 shrink-0 text-accent" />
                    <span className="flex flex-col gap-1 text-left">
                      <span className="font-medium">{item.title}</span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {item.body}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="">
                <Button className="gap-4" variant="outline" asChild>
                  <a href={`${BASE_PATH}${DEMO_HREF}`}>
                    Any questions? Reach out <PhoneCall aria-hidden="true" className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
          <div className="w-full">
            {/* Radix mounts no content for a collapsed item, so with JavaScript
                disabled the answers are not hidden — they are absent. This
                plain copy is the fallback; globals.css shows one or the other
                depending on the js class, and never both. */}
            <dl className="faq-nojs w-full">
              {QUESTIONS.map((item) => (
                <div key={item.q} className="border-b py-4">
                  <dt className="font-medium">{item.q}</dt>
                  <dd className="text-sm text-muted-foreground leading-relaxed max-w-2xl mt-2 ml-0">
                    {item.a}
                  </dd>
                </div>
              ))}
            </dl>
          <Accordion type="single" collapsible className="faq-js w-full">
            {QUESTIONS.map((item, index) => (
              <AccordionItem key={item.q} value={"index-" + index}>
                <AccordionTrigger className="text-left gap-4">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed max-w-2xl">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}

export { FAQ };
