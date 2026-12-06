import { createFileRoute } from "@tanstack/react-router";
import { Contact, PageIntro } from "@/components/clinic/sections";
import { pageHead } from "@/data/clinic";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Us",
      "Call +91 98726 41588 or send a WhatsApp enquiry to Kapoor Health Clinic. The clinic will confirm availability directly.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"Contact Us"}
        title={"Let’s talk about your health."}
        text={
          "Call +91 98726 41588 or send a WhatsApp enquiry to Kapoor Health Clinic. The clinic will confirm availability directly."
        }
      />
      <Contact />
    </>
  );
}
