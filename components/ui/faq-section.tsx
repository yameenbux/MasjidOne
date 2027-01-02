import * as React from "react";
import { Words } from "@/components/ui/words";
import { Check, Mail } from "lucide-react";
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
    // "Whenever you ask" understated what is actually built. The export
    // functions are verified_admin-gated and SECURITY DEFINER: the masjid's
    // own admin runs them from inside the portal behind their second factor.
    // There is nobody to ask, which is a materially stronger promise and is
    // the one a committee can test on the day they sign.
    title: "Full export, run by you, not requested from us",
    body: "Your own admin exports the roll, the families and the congregation from inside the portal, in a standard format, whenever you like. Written into the agreement rather than offered as a favour.",
  },
  {
    title: "Ninety days and a hand-off if we ever stop",
    body: "If we decided to stop trading you would get ninety days' notice, a final export, help moving to whoever you chose, and a refund of anything prepaid beyond the closing date. The screens keep their timetable on the television either way, so the board does not go blank.",
  },
  {
    title: "Role-based access",
    body: "A teacher sees their own classes. A parent sees their own children. The committee sees committee-level data. Nobody sees everything by default.",
  },
  {
    // SPLIT FROM THE DPA ON 1 JANUARY 2027, when the registration was
    // confirmed. Content rule 7 keeps compliance in the future tense until
    // it is actually done; this one is done, so it is in the present tense
    // and the DPA -- which is signed per masjid and so is still a promise to
    // any given committee -- is now its own tile rather than riding along in
    // the same sentence.
    title: "Registered with the ICO",
    body: "YSB Ventures Ltd is registered with the Information Commissioner's Office as a data controller. The register is public, so you can check it rather than take our word for it.",
  },
  {
    title: "A signed DPA before your first invoice",
    body: "A written data processing agreement for your masjid, setting out what we hold, why, and on whose instruction — in place before a bill is raised, not after.",
  },
  {
    // The first question a safeguarding lead asks is about the person, not
    // the software. The site sold DBS *tracking* as a feature 23 times over
    // and said nothing about its own, which is the gap a committee notices.
    title: "The person behind it is DBS checked",
    body: "MasjidOne is built and run by one person, and that person holds a current DBS check. You are entitled to see it before you hand over a roll, and you should ask — of us and of anyone else who wants your children's records.",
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
    // BOLTON CAME OUT HERE ON 1 JANUARY 2027 and this was the last place on
    // the rendered home page still saying it. The site stopped describing
    // ITSELF as Bolton that day; Taiyabah and Masjid-e-Salaam keep their own
    // town, because that is theirs. The sweep missed this one and a check
    // that counted occurrences read the single hit as the permitted Taiyabah
    // mention — which is in a collapsed accordion and therefore not in the
    // rendered text at all. Count plus assumption is not a check.
    //
    // THE NINETY-DAY CLAUSE IS A COMMITMENT, NOT A FACT, and it went up
    // in the SAME commit as the "If MasjidOne stops" clause in
    // app/terms/page.tsx, on the founder's decision of 1 January 2027.
    // Before that the terms covered the masjid leaving us and said nothing
    // about us leaving the masjid, so the promise had nothing behind it.
    // Keep the two in step: change the notice period here and the terms
    // change with it, or the page promises what the agreement does not.
    // The export and the screens, by contrast, are facts — verified
    // against the live database and the built screens repo.
    //
    // THE ANSWER WAS ALSO TOO NARROW. It offered export and nothing else,
    // which answers "can I get my records out" — a question no committee is
    // actually asking. What they fear is the masjid's website going dark and
    // the board in the prayer hall going blank. Export does not speak to
    // either. The three mechanisms below are in descending order of how
    // easily a committee can verify them, which is the order that persuades.
    q: "You are a small company. What happens to us if you stop?",
    a: "The fairest question on this page, and it deserves mechanisms rather than reassurance. Your data is yours and you take it yourself — a full export of the roll, the families and the congregation, run by your own admin from inside the portal whenever you like, not a request you send us and wait on. The hall screens hold their own timetable on the television, so they keep showing the right prayer times with no network and nobody maintaining them. And if we decided to stop trading, your agreement gives you ninety days' notice, a final export and help moving to whoever you chose. What you would lose is the person maintaining it. What you would not lose is your records, your website's content or your prayer times.",
  },
  {
    q: "Our madrasah runs on paper and WhatsApp. Is this too much?",
    a: "No, and migration from paper is usually simpler than migration from an existing system. Building your site, screens and madrasah portal takes about three weeks; setup covers getting the class lists in and the teachers trained. The switchover itself is one weekend, before a new term rather than mid-term. The congregation app goes in whenever Apple and Google finish reviewing it.",
  },
  {
    /* LANGUAGE, ADDED 2 January 2027. The site named the audience and then
       said nothing about serving it: /martyns-law/ tells a committee to reach
       "the ones who do not speak English as a first language", while the word
       Urdu appeared nowhere across nineteen pages. Silence loses this one
       twice over - a committee either assumes the worst, or asks late and
       feels misled.
       THE ANSWER IS NO, AND IT HAS TO STAY NO. Checked against the live
       platform on 2 January 2027: there is not one locale or language column
       in the whole database, so a translated interface is not built and
       content rule 1 forbids implying it is. What IS true is that every field
       the masjid types into is ordinary text and comes back as typed, which is
       a smaller claim and a real one. Do not upgrade this answer without a
       schema that justifies it. */
    q: "Will this work for parents who do not read English?",
    a: "Partly, and we would rather say so now than let you discover it later. The interface — the buttons, the labels, the register — is English only. There is no Urdu, Gujarati or Bengali version of it, and we are not going to promise one to win a meeting. What does carry your language is everything the masjid writes: notices, the pages of your website, the name of a fee, a message to a class. Those are stored and shown exactly as you type them. And the part a parent actually looks at is usually a number and a date — what is owed, whether the register was marked tonight — which read the same in any language. If a translated interface is the thing that decides this for you, say so at the demo and we will tell you plainly where it stands rather than guess.",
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
                    Any questions? Reach out <Mail aria-hidden="true" className="w-4 h-4" />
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
