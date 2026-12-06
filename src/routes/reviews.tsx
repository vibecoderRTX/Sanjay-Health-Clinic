import { createFileRoute } from "@tanstack/react-router";
import { Reviews, PageIntro } from "@/components/clinic/sections";
import { pageHead } from "@/data/clinic";
export const Route = createFileRoute("/reviews")({
  head: () =>
    pageHead(
      "Patient Reviews",
      "Kapoor Health Clinic has a supplied Google rating of 4.0 out of 5, based on 4 reviews. Read feedback on Google.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"Patient Reviews"}
        title={"Our community’s perspective."}
        text={
          "Kapoor Health Clinic has a supplied Google rating of 4.0 out of 5, based on 4 reviews. Read feedback on Google."
        }
      />
      <Reviews />
    </>
  );
}
