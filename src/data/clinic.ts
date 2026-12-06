import { z } from "zod";

export const clinic = {
  name: "Kapoor Health Clinic",
  punjabi: "ਕਪੂਰ ਹੈਲਥ ਕਲੀਨਿਕ",
  phone: "+91 98726 41588",
  tel: "tel:+919872641588",
  address: "Shimlapuri, Ludhiana, Punjab 141003, India",
  maps: "https://www.google.com/maps/place/Kapoor+Health+Clinic/@30.8727961,75.7145384,12z/",
  rating: 4.0,
  reviewCount: 4,
  closingTime: "9 PM",
  doctor: {
    name: "Dr. Sanjay Kapoor",
    qualification: "BAMS",
    qualificationFullName: "Bachelor of Ayurvedic Medicine and Surgery",
    qualificationStatus: "clinic-confirmed",
  },
  listedHours: {
    status: "directory-listed-unconfirmed",
    weekdays: { days: "Monday–Saturday", sessions: ["9:00 AM – 2:00 PM", "5:00 PM – 9:00 PM"] },
    sunday: { days: "Sunday", sessions: ["9:00 AM – 2:00 PM"] },
    source: "https://www.timesmed.com/Hospital/Ludhiana/kapoor-health-clinic-70155",
  },
};
export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Please use fewer than 100 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+91[ -]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  date: z
    .string()
    .min(1, "Please choose a preferred date.")
    .refine(
      (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= localDate(),
      "Please choose today or a future date.",
    ),
  message: z
    .string()
    .trim()
    .min(5, "Please add a short message (at least 5 characters).")
    .max(1000, "Please use fewer than 1,000 characters."),
});
export type Enquiry = z.infer<typeof enquirySchema>;
export function localDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
export function whatsappUrl(data?: Enquiry) {
  const text = data
    ? `Hello Kapoor Health Clinic, I would like to enquire about a visit.\nName: ${data.name}\nPhone: ${data.phone}\nPreferred date: ${data.date}\nMessage: ${data.message}\nPlease confirm availability.`
    : "Hello Kapoor Health Clinic, I would like to enquire about a visit.";
  return `https://wa.me/919872641588?text=${encodeURIComponent(text)}`;
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Kapoor Health Clinic, Ludhiana` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Kapoor Health Clinic` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
