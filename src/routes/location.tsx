import { createFileRoute } from "@tanstack/react-router";
import { Contact, PageIntro } from "@/components/clinic/sections";
import { pageHead } from "@/data/clinic";
export const Route = createFileRoute("/location")({
  head: () =>
    pageHead(
      "Location",
      "Visit Kapoor Health Clinic in Shimlapuri, Ludhiana, Punjab 141003. Call to confirm timings before your visit.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"Location"}
        title={"Find us in Shimlapuri."}
        text={
          "Visit Kapoor Health Clinic in Shimlapuri, Ludhiana, Punjab 141003. Call to confirm timings before your visit."
        }
      />
      <Contact withForm={false} />
    </>
  );
}
