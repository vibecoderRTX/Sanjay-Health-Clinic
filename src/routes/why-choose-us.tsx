import { createFileRoute } from "@tanstack/react-router";
import { WhyChooseUs, PageIntro } from "@/components/clinic/sections";
import { pageHead } from "@/data/clinic";
export const Route = createFileRoute("/why-choose-us")({
  head: () =>
    pageHead(
      "Why Choose Us",
      "A patient-focused approach in a professional neighbourhood clinic in Shimlapuri, Ludhiana.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"Why Choose Us"}
        title={"Personal care, close to home."}
        text={
          "A patient-focused approach in a professional neighbourhood clinic in Shimlapuri, Ludhiana."
        }
      />
      <WhyChooseUs />
    </>
  );
}
