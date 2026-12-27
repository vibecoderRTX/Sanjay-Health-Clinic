import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, PageIntro, type LegalSection } from "@/components/clinic/sections";
import { clinic, pageHead } from "@/data/clinic";

const termsSections: LegalSection[] = [
  {
    title: "Medical disclaimer",
    paragraphs: [
      `Information on this website is published to help patients find ${clinic.name}, understand how enquiries work, and plan a visit in Shimlapuri, Ludhiana.`,
      "Nothing on this website is medical advice, a diagnosis, or a treatment plan, and browsing this website or sending an enquiry does not create a doctor–patient relationship. Always consult a qualified doctor in person for medical advice.",
    ],
  },
  {
    title: "Not for medical emergencies",
    paragraphs: [
      "Phone calls and WhatsApp enquiries prepared on this website are not for emergencies and are not monitored around the clock.",
      "If you or someone with you needs urgent medical attention, contact local emergency services or go to the nearest hospital emergency department immediately.",
    ],
  },
  {
    title: "Enquiries do not confirm an appointment",
    paragraphs: [
      "Completing the Request a visit form opens a message in WhatsApp for you to send. Selecting a preferred date is a request only and does not book or confirm an appointment.",
      "Please wait for the clinic to confirm availability directly by phone or reply before setting out for your visit.",
    ],
  },
  {
    title: "Clinic timings and third-party listings",
    paragraphs: [
      `Directory-listed visiting hours shown on this website (${clinic.listedHours.weekdays.days} and ${clinic.listedHours.sunday.days}) are unconfirmed directory listings and may differ across public sites or on holidays.`,
      `Please call ${clinic.phone} before travelling to confirm current clinic timings and whether the care you need is available.`,
    ],
  },
  {
    title: "External links and updates",
    paragraphs: [
      `Links to Google Maps, WhatsApp, and directory sources are provided only for your convenience. ${clinic.name} is not responsible for the content, availability, or privacy practices of external websites.`,
      `We may update these terms when clinic information changes. Questions can be directed to ${clinic.phone} or in person at ${clinic.address}.`,
    ],
  },
];

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms & Disclaimer",
      "Important medical disclaimer, WhatsApp enquiry rules, and clinic timing information for Kapoor Health Clinic.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro
        label="Terms & Disclaimer"
        title="Important information before you visit."
        text="Clear medical disclaimers, WhatsApp enquiry rules, and clinic timing notes for patients using this website."
      />
      <LegalDocument
        eyebrow="AT A GLANCE"
        summaryTitle="Helpful visit guidance, not online medical care."
        summaryPoints={[
          "Website pages provide general clinic information, not medical advice.",
          "WhatsApp enquiries are requests only and do not confirm appointments.",
          "Never use this website or WhatsApp for urgent or emergency care.",
        ]}
        updatedLabel="Applies to Kapoor Health Clinic website · Updated December 2026"
        sections={termsSections}
      />
    </>
  );
}
