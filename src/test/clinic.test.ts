import { describe, expect, it, vi, afterEach } from "vitest";
import { clinic, enquirySchema, whatsappUrl } from "@/data/clinic";
const valid = {
  name: "Test Patient",
  phone: "9872641588",
  date: "2026-11-15",
  message: "I would like to enquire about a visit.",
};
afterEach(() => vi.useRealTimers());
describe("Clinic facts and enquiry rules", () => {
  it("uses the supplied clinic phone for calls and WhatsApp", () => {
    expect(clinic.tel).toBe("tel:+919872641588");
    expect(whatsappUrl()).toContain("https://wa.me/919872641588?");
  });
  it("uses the supplied Google rating and review count", () => {
    expect(clinic.rating).toBe(4.0);
    expect(clinic.reviewCount).toBe(4);
  });
  it("uses the confirmed BAMS qualification for Dr. Sanjay Kapoor", () => {
    expect(clinic.doctor.name).toBe("Dr. Sanjay Kapoor");
    expect(clinic.doctor.qualification).toBe("BAMS");
    expect(clinic.doctor.qualificationFullName).toBe("Bachelor of Ayurvedic Medicine and Surgery");
    expect(clinic.doctor.qualificationStatus).toBe("clinic-confirmed");
  });
  it("keeps Monday to Saturday directory hours explicitly unconfirmed", () => {
    expect(clinic.listedHours.status).toBe("directory-listed-unconfirmed");
    expect(clinic.listedHours.weekdays.days).toBe("Monday–Saturday");
    expect(clinic.listedHours.weekdays.sessions).toEqual([
      "9:00 AM – 2:00 PM",
      "5:00 PM – 9:00 PM",
    ]);
  });
  it("lists only the supplied Sunday morning session", () => {
    expect(clinic.listedHours.sunday.days).toBe("Sunday");
    expect(clinic.listedHours.sunday.sessions).toEqual(["9:00 AM – 2:00 PM"]);
  });
  it("rejects invalid patient names and mobile numbers", () => {
    expect(enquirySchema.safeParse({ ...valid, name: "", phone: "123" }).success).toBe(false);
  });
  it("requires a preferred date and message", () => {
    expect(enquirySchema.safeParse({ ...valid, date: "", message: "" }).success).toBe(false);
  });
  it("accepts a future date and rejects a past date", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-14T12:00:00"));
    expect(enquirySchema.safeParse(valid).success).toBe(true);
    expect(enquirySchema.safeParse({ ...valid, date: "2026-11-13" }).success).toBe(false);
  });
  it("passes an enquiry rather than an appointment confirmation to WhatsApp", () => {
    const text = decodeURIComponent(whatsappUrl(valid));
    expect(text).toContain("Name: Test Patient");
    expect(text).toContain("Preferred date: 2026-11-15");
    expect(text).toContain("Please confirm availability.");
    expect(text).not.toContain("appointment confirmed");
  });
});
