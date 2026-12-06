import { createFileRoute } from "@tanstack/react-router";
import { Services, PageIntro } from "@/components/clinic/sections";
import { pageHead } from "@/data/clinic";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Services",
      "Contact Kapoor Health Clinic to confirm available services and discuss your needs.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"Services"}
        title={"Care for your wellbeing."}
        text={"Contact Kapoor Health Clinic to confirm available services and discuss your needs."}
      />
      <Services />
    </>
  );
}
