import { createFileRoute } from "@tanstack/react-router";
import {
  AboutDoctor,
  Contact,
  Hero,
  PatientFaq,
  PatientGuide,
  Reviews,
  Services,
  WhyChooseUs,
} from "@/components/clinic/sections";
import { clinic, pageHead } from "@/data/clinic";
import { photos } from "@/data/clinic-images";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Personal Healthcare in Shimlapuri",
      "Plan your visit to Kapoor Health Clinic in Shimlapuri, Ludhiana. Patient guidance, real clinic photos, directions, calling and WhatsApp enquiries.",
    ),
    links: [
      {
        rel: "preload",
        as: "image",
        imageSrcSet: photos.exterior.srcSet,
        imageSizes: "(max-width: 700px) calc(100vw - 36px), (max-width: 1200px) 46vw, 590px",
        fetchPriority: "high",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          name: clinic.name,
          telephone: clinic.phone,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Shimlapuri, Ludhiana",
            addressRegion: "Punjab",
            postalCode: "141003",
            addressCountry: "IN",
          },
          hasMap: clinic.maps,
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <AboutDoctor />
      <Services />
      <PatientGuide />
      <WhyChooseUs />
      <Reviews />
      <PatientFaq />
      <Contact />
    </>
  );
}
