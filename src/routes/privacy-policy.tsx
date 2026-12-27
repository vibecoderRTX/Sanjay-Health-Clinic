import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, PageIntro, type LegalSection } from "@/components/clinic/sections";
import { clinic, pageHead } from "@/data/clinic";

const privacySections: LegalSection[] = [
  {
    title: "Enquiry details stay in your browser",
    paragraphs: [
      "You can browse every page on this website without registering an account or submitting personal details. When you fill in the Request a visit form on the Contact page, we ask only for your name, mobile number, preferred date, and a brief note about your visit.",
      "Those details stay inside your browser to prepare a WhatsApp message for you to review. This website does not save your enquiry to an online clinic database or store appointment records on a server.",
    ],
  },
  {
    title: "Phone calls and WhatsApp messages",
    paragraphs: [
      `If you choose to call ${clinic.phone} or send the prepared WhatsApp message, your contact number and message are received directly by ${clinic.name} so the clinic can respond regarding availability and visit details.`,
      "Messages sent through WhatsApp are also subject to WhatsApp’s own terms and privacy practices. Please avoid sending sensitive medical reports, test files, or urgent requests through the enquiry form.",
    ],
  },
  {
    title: "Third-party maps, fonts, and external links",
    paragraphs: [
      "To display typography and directions to the clinic, this website loads Google Fonts and an embedded Google Map, and includes links to Google Maps and public directory listings.",
      "When your browser loads embedded maps or fonts, or when you follow an external link, those external providers may receive standard technical request data such as your IP address and browser details under their own privacy policies.",
    ],
  },
  {
    title: "Cookies and tracking",
    paragraphs: [
      "This website does not use advertising cookies, marketing trackers, or patient profiling tools. Only standard browser operation required to display pages and prepare your WhatsApp link is used.",
    ],
  },
  {
    title: "In-clinic confidentiality and questions",
    paragraphs: [
      `Health information shared in person with ${clinic.doctor.name} (${clinic.doctor.qualification}) during a clinic consultation is handled with care and patient confidentiality.`,
      `If you have any questions about this Privacy Policy or an enquiry you sent, please call ${clinic.phone} or visit ${clinic.address}.`,
    ],
  },
];

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "How Kapoor Health Clinic handles website visits, browser-only WhatsApp enquiries, phone calls, and patient privacy.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro
        label="Privacy Policy"
        title="Your privacy, explained clearly."
        text="How Kapoor Health Clinic handles website visits, phone calls, and WhatsApp enquiries — written in plain language."
      />
      <LegalDocument
        eyebrow="AT A GLANCE"
        summaryTitle="Simple clinic privacy with no online database."
        summaryPoints={[
          "Enquiry form details stay in your browser until you send them in WhatsApp.",
          "No patient accounts, online payments, or advertising trackers.",
          "Clinic conversations and in-person visits are treated with care.",
        ]}
        updatedLabel="Applies to Kapoor Health Clinic website · Updated December 2026"
        sections={privacySections}
      />
    </>
  );
}
