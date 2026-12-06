import { createFileRoute } from "@tanstack/react-router";
import { AboutDoctor, PageIntro } from "@/components/clinic/sections";
import { pageHead } from "@/data/clinic";
export const Route = createFileRoute("/about-doctor")({
  head: () =>
    pageHead(
      "Dr. Sanjay Kapoor, BAMS",
      "Meet Dr. Sanjay Kapoor, BAMS (Bachelor of Ayurvedic Medicine and Surgery), at Kapoor Health Clinic in Shimlapuri, Ludhiana.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"About Doctor"}
        title={"Dr. Sanjay Kapoor"}
        text={
          "BAMS — Bachelor of Ayurvedic Medicine and Surgery. Kapoor Health Clinic, Shimlapuri, Ludhiana. Contact the clinic for available care and visit details."
        }
      />
      <AboutDoctor full />
    </>
  );
}
