import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardList,
  Clock3,
  FileText,
  Heart,
  HelpCircle,
  ListChecks,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Phone,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ClinicImage } from "@/components/clinic/clinic-image";
import { clinic, enquirySchema, localDate, whatsappUrl, type Enquiry } from "@/data/clinic";
import { photos } from "@/data/clinic-images";

export function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-title">
      <span className="eyebrow">
        <span />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="site-width hero-grid">
          <div className="hero-copy">
            <span className="hero-badge">
              <Heart size={15} />
              Your Health, Our Priority
            </span>
            <p className="hero-clinic">PERSONAL HEALTHCARE · SHIMLAPURI, LUDHIANA</p>
            <h1 id="home-title">
              Kapoor
              <br />
              <span>Health Clinic</span>
            </h1>
            <p className="hero-description">
              A personal approach to your health, right here in Ludhiana. Welcome to Kapoor Health
              Clinic — where every conversation starts with you. Discuss your concerns, ask
              questions, and plan your visit directly with the clinic.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg">
                <Link to="/contact">
                  Contact Us
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={clinic.maps} target="_blank" rel="noreferrer">
                  <MapPin />
                  Get Directions
                </a>
              </Button>
            </div>
            <div className="hero-contact">
              <span>
                <MapPin size={16} />
                Shimlapuri, Ludhiana
              </span>
              <a href={clinic.tel}>
                <Phone size={16} />
                {clinic.phone}
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <ClinicImage
              photo={photos.exterior}
              alt="Full exterior and entrance of Kapoor Health Clinic in Shimlapuri, Ludhiana"
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 700px) calc(100vw - 36px), (max-width: 1200px) 46vw, 590px"
            />
          </div>
        </div>
      </section>
      <div className="trust-strip site-width" aria-label="Clinic highlights">
        <div>
          <MessagesSquare />
          <span>Clear patient guidance</span>
        </div>
        <div>
          <Phone />
          <span>Direct clinic contact</span>
        </div>
        <div>
          <MapPin />
          <span>Convenient location</span>
        </div>
        <div className="trust-rating">
          <Star />
          <span>
            <strong>{clinic.rating.toFixed(1)}</strong> on Google{" "}
            <small>· {clinic.reviewCount} reviews</small>
          </span>
        </div>
      </div>
    </>
  );
}

const conversationPoints = [
  {
    title: "Start with your concerns",
    text: "Explain what you are experiencing and what you would like to discuss in your own words.",
  },
  {
    title: "Ask questions",
    text: "Use your conversation to better understand the clinic’s advice and the next steps suggested to you.",
  },
  {
    title: "Confirm before you travel",
    text: "Check availability, clinic timings and your visit details directly with the clinic before setting out.",
  },
];

export function AboutDoctor({ full = false }: { full?: boolean }) {
  return (
    <section className="section-pad site-width about-grid">
      <div className="about-photo">
        <ClinicImage
          photo={photos.doctor}
          alt="Dr. Sanjay Kapoor seated in the Kapoor Health Clinic consultation room"
        />
        <div className="doctor-profile">
          <span className="eyebrow">DOCTOR PROFILE</span>
          <h3>{clinic.doctor.name}</h3>
          <p>
            <strong>{clinic.doctor.qualification}</strong> — {clinic.doctor.qualificationFullName}
          </p>
        </div>
      </div>
      <div>
        <SectionTitle
          eyebrow="MEET YOUR DOCTOR"
          title="Good care begins with a good conversation."
          description="At Kapoor Health Clinic, personal attention is at the heart of the patient experience. It is a place to talk about your concerns, ask questions and understand the next steps before your visit."
        />
        <div className="conversation-list">
          {conversationPoints.map((point) => (
            <div key={point.title}>
              <Check size={17} />
              <p>
                <strong>{point.title}</strong>
                <span>{point.text}</span>
              </p>
            </div>
          ))}
        </div>
        {!full && (
          <Button asChild variant="outline" className="about-cta">
            <Link to="/about-doctor">
              About the doctor
              <ArrowRight />
            </Link>
          </Button>
        )}
      </div>
    </section>
  );
}

const serviceSteps = [
  {
    icon: MessageCircle,
    label: "Discuss your concern",
    text: "Tell the clinic why you would like to visit. A short, clear description is enough for your first enquiry.",
  },
  {
    icon: ClipboardList,
    label: "Confirm the right service",
    text: "The clinic can tell you whether the care you need is available and answer your practical questions.",
  },
  {
    icon: CalendarDays,
    label: "Arrange your visit",
    text: "Share your preferred date, and wait for the clinic to confirm availability before planning your visit.",
  },
];

export function Services() {
  return (
    <section className="services-band section-pad">
      <div className="site-width">
        <div className="section-heading-row">
          <SectionTitle
            eyebrow="HOW TO ENQUIRE"
            title="Start with a conversation about your needs."
            description="If you are unsure whether the clinic can help, call or send a WhatsApp enquiry before visiting. You can explain your concern without using medical terminology."
          />
          <Button asChild variant="outline">
            <Link to="/contact">
              Enquire about care
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="services-grid">
          {serviceSteps.map(({ icon: Icon, label, text }, i) => (
            <article className="service-card" key={label}>
              <div className="service-top">
                <span className="service-icon">
                  <Icon size={25} />
                </span>
                <span className="service-number">0{i + 1}</span>
              </div>
              <h3>{label}</h3>
              <p>{text}</p>
              <span className="pending-label">
                <Check size={14} />
                Simple, direct guidance
              </span>
            </article>
          ))}
        </div>
        <p className="service-note">
          <AlertCircle size={17} />
          Please call the clinic to confirm that the care you need is available before planning your
          visit.
        </p>
      </div>
    </section>
  );
}

const visitSteps = [
  {
    title: "Choose how to contact us",
    text: "Call the clinic for practical information, or use the enquiry form to prepare a WhatsApp message.",
  },
  {
    title: "Share the essentials",
    text: "Include your name, phone number, preferred date and a short reason for your visit.",
  },
  {
    title: "Wait for direct confirmation",
    text: "The clinic will respond about availability. A WhatsApp message alone does not confirm an appointment.",
  },
];

export function PatientGuide() {
  return (
    <section className="visit-guide section-pad">
      <div className="site-width visit-guide-grid">
        <div>
          <SectionTitle
            eyebrow="PLANNING YOUR VISIT"
            title="Three simple steps to a clearer visit."
            description="Knowing what happens next can make contacting a clinic feel easier. Here is how the online enquiry process works."
          />
          <ol className="visit-steps">
            {visitSteps.map((step, index) => (
              <li key={step.title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className="visit-checklist" aria-labelledby="visit-checklist-title">
          <span className="checklist-icon">
            <ListChecks size={26} />
          </span>
          <p className="eyebrow">HELPFUL TO HAVE READY</p>
          <h3 id="visit-checklist-title">A little preparation can help your conversation.</h3>
          <ul>
            <li>
              <FileText size={18} />
              <span>Relevant prescriptions, reports or previous records, if available.</span>
            </li>
            <li>
              <ClipboardList size={18} />
              <span>A list of medicines you currently take.</span>
            </li>
            <li>
              <HelpCircle size={18} />
              <span>Questions you would like to remember to ask.</span>
            </li>
          </ul>
          <p className="emergency-note">
            <AlertCircle size={18} />
            <span>
              <strong>Need urgent help?</strong> WhatsApp enquiries are not for emergencies. Contact
              local emergency services or go to the nearest emergency department.
            </span>
          </p>
        </aside>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Heart,
      title: "Personal attention",
      text: "A patient-first approach that makes room for your concerns and questions.",
    },
    {
      icon: ShieldCheck,
      title: "Clear information",
      text: "Practical guidance about enquiries, availability and what to expect before your visit.",
    },
    {
      icon: Users,
      title: "Respectful conversations",
      text: "A welcoming clinic environment where your wellbeing is the reason for the conversation.",
    },
    {
      icon: MapPin,
      title: "Close to home",
      text: "A real neighbourhood clinic with a convenient location in Shimlapuri, Ludhiana.",
    },
  ];
  return (
    <section className="site-width section-pad why-grid">
      <div>
        <SectionTitle
          eyebrow="WHY KAPOOR HEALTH CLINIC"
          title="Personal care. A place you know."
          description="Healthcare should feel human. Kapoor Health Clinic combines a personal approach with clear visit information and a convenient neighbourhood location in Shimlapuri."
        />
        <div className="reasons-grid">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div className="reason" key={title}>
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="clinic-gallery">
        <ClinicImage
          className="gallery-main"
          photo={photos.exterior}
          alt="Full exterior and signboard of Kapoor Health Clinic in Ludhiana"
        />
        <div className="gallery-pair">
          <ClinicImage
            photo={photos.interior}
            alt="Interior of Kapoor Health Clinic with medicine cabinets"
            sizes="(max-width: 900px) 50vw, 25vw"
          />
          <ClinicImage
            photo={photos.room}
            alt="Consultation room at Kapoor Health Clinic"
            sizes="(max-width: 900px) 50vw, 25vw"
          />
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="reviews-band section-pad">
      <div className="site-width reviews-grid">
        <SectionTitle
          eyebrow="PATIENT REVIEWS"
          title="Our community’s perspective."
          description="Read feedback from patients directly on Google. Original reviews remain linked to their source so you can make your own judgement."
        />
        <div className="review-summary">
          <div className="review-rating">
            <strong>{clinic.rating.toFixed(1)}</strong>
            <span>/ 5.0</span>
            <div>
              <div className="stars" aria-label="4 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={20} className={i < 4 ? "filled-star" : ""} />
                ))}
              </div>
              <p>Based on {clinic.reviewCount} Google reviews</p>
            </div>
          </div>
          <div className="review-bottom">
            <span className="google-label">
              <span className="google-g">G</span> Google Reviews
            </span>
            <Button asChild variant="outline">
              <a href={clinic.maps} target="_blank" rel="noreferrer">
                Read original reviews
                <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    question: "How can I request a visit?",
    answer:
      "Call the clinic directly, or complete the enquiry form to prepare a WhatsApp message. Choose whichever is easier for you.",
  },
  {
    question: "Does the website confirm my appointment?",
    answer:
      "No. Your preferred date is a request only. The clinic will contact you directly to confirm availability and the visit details.",
  },
  {
    question: "What are the clinic timings?",
    answer: `Directory-listed hours are ${clinic.listedHours.weekdays.days}: ${clinic.listedHours.weekdays.sessions.join(" and ")}; ${clinic.listedHours.sunday.days}: ${clinic.listedHours.sunday.sessions.join(" and ")}. These hours are not confirmed by the clinic and other listings differ. Please call before travelling.`,
  },
  {
    question: "What should I include in my enquiry?",
    answer:
      "Add your name, phone number, preferred date and a short description of why you would like to visit. You do not need to diagnose your own condition.",
  },
  {
    question: "Where is Kapoor Health Clinic?",
    answer:
      "The clinic is in Shimlapuri, Ludhiana, Punjab 141003. Use the directions link on this page to open the location in Google Maps.",
  },
];

export function PatientFaq() {
  return (
    <section className="faq-section site-width section-pad">
      <SectionTitle
        eyebrow="PATIENT QUESTIONS"
        title="Useful answers before you get in touch."
        description="Straightforward information about contacting the clinic and planning your visit."
      />
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <details key={faq.question} open={index === 0}>
            <summary>
              <span>{faq.question}</span>
              <ChevronDown size={20} />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ContactForm() {
  const [readyUrl, setReadyUrl] = useState<string>();
  const [minDate, setMinDate] = useState<string>();
  useEffect(() => {
    setMinDate(localDate());
  }, []);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", phone: "", date: "", message: "" },
  });
  const submit = (data: Enquiry) => {
    const url = whatsappUrl(data);
    setReadyUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <form className="enquiry-form" onSubmit={handleSubmit(submit)} noValidate>
      <span className="form-kicker">
        <MessageCircle size={16} />
        WHATSAPP ENQUIRY
      </span>
      <h3>Request a visit</h3>
      <p>
        Fill in your details and we will prepare a message for you to review and send in WhatsApp.
      </p>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="patient-name">
            Patient name <span>*</span>
          </label>
          <input
            id="patient-name"
            autoComplete="name"
            placeholder="Your full name"
            {...register("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <span id="name-error" role="alert" className="field-error">
              {errors.name.message}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="phone">
            Phone number <span>*</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            {...register("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <span id="phone-error" role="alert" className="field-error">
              {errors.phone.message}
            </span>
          )}
        </div>
        <div className="field full-field">
          <label htmlFor="date">
            Preferred date <span>*</span>
          </label>
          <input
            id="date"
            type="date"
            min={minDate}
            {...register("date")}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {errors.date && (
            <span id="date-error" role="alert" className="field-error">
              {errors.date.message}
            </span>
          )}
        </div>
        <div className="field full-field">
          <label htmlFor="message">
            How can we help? <span>*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Briefly tell the clinic why you would like to visit…"
            {...register("message")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <span id="message-error" role="alert" className="field-error">
              {errors.message.message}
            </span>
          )}
        </div>
      </div>
      <Button size="lg" type="submit" className="enquiry-submit">
        <MessageCircle />
        Continue to WhatsApp
        <ArrowUpRight />
      </Button>
      <p className="form-disclaimer">
        Your details stay in your browser until you choose to send the prepared message in WhatsApp.
        This is an enquiry, not a confirmed appointment.
      </p>
      {readyUrl && (
        <div className="enquiry-ready" role="status">
          <Check size={18} />
          <span>
            Your message is ready.{" "}
            <a href={readyUrl} target="_blank" rel="noreferrer">
              Continue in WhatsApp
            </a>{" "}
            and tap send. The clinic will confirm availability directly.
          </span>
        </div>
      )}
    </form>
  );
}

export function Contact({ withForm = true }: { withForm?: boolean }) {
  return (
    <section className="contact-section site-width section-pad">
      <div className="contact-grid">
        <div>
          <SectionTitle
            eyebrow="CONTACT & LOCATION"
            title="Take the next step, in the way that suits you."
            description="Call for practical information, prepare a WhatsApp enquiry, or open directions to plan your journey to the clinic."
          />
          <div className="contact-details">
            <div>
              <span className="detail-icon">
                <MapPin />
              </span>
              <div>
                <h3>Visit the clinic</h3>
                <p>{clinic.address}</p>
                <a className="text-link" href={clinic.maps} target="_blank" rel="noreferrer">
                  Get directions
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <div>
              <span className="detail-icon">
                <Phone />
              </span>
              <div>
                <h3>Speak with the clinic</h3>
                <a className="contact-phone" href={clinic.tel}>
                  {clinic.phone}
                </a>
                <span className="small-note">For services, availability and visit questions.</span>
              </div>
            </div>
            <div>
              <span className="detail-icon">
                <Clock3 />
              </span>
              <div>
                <h3>Listed visiting hours</h3>
                <p>
                  <strong>{clinic.listedHours.weekdays.days}</strong>
                  <br />
                  {clinic.listedHours.weekdays.sessions.join(" · ")}
                </p>
                <p>
                  <strong>{clinic.listedHours.sunday.days}</strong>
                  <br />
                  {clinic.listedHours.sunday.sessions.join(" · ")}
                </p>
                <span className="small-note">
                  Directory-listed, not clinic-confirmed. Listings differ; please call before your
                  visit.
                </span>
                <a
                  className="text-link"
                  href={clinic.listedHours.source}
                  target="_blank"
                  rel="noreferrer"
                >
                  View hours source
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
          {!withForm && (
            <Button asChild size="lg">
              <Link to="/contact">
                <CalendarDays />
                Enquire about a visit
                <ArrowUpRight />
              </Link>
            </Button>
          )}
        </div>
        {withForm ? (
          <ContactForm />
        ) : (
          <ClinicImage
            className="location-photo"
            photo={photos.exterior}
            alt="Kapoor Health Clinic entrance in Shimlapuri"
          />
        )}
      </div>
      <div className="map-frame">
        <iframe
          title="Kapoor Health Clinic on Google Maps"
          src="https://maps.google.com/maps?q=Kapoor%20Health%20Clinic%20Shimlapuri%20Ludhiana&t=&z=15&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <a href={clinic.maps} target="_blank" rel="noreferrer">
          Open in Google Maps
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

export function PageIntro({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <section className="page-intro">
      <div className="site-width">
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{label}</span>
        </div>
        <span className="eyebrow">KAPOOR HEALTH CLINIC</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

export interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocumentProps {
  eyebrow: string;
  summaryTitle: string;
  summaryPoints: string[];
  updatedLabel: string;
  sections: LegalSection[];
}

export function LegalDocument({
  eyebrow,
  summaryTitle,
  summaryPoints,
  updatedLabel,
  sections,
}: LegalDocumentProps) {
  return (
    <section className="section-pad site-width legal-layout">
      <aside className="legal-summary" aria-labelledby="legal-summary-title">
        <span className="eyebrow">
          <span />
          {eyebrow}
        </span>
        <h2 id="legal-summary-title">{summaryTitle}</h2>
        <ul className="legal-summary-list">
          {summaryPoints.map((point) => (
            <li key={point}>
              <Check size={16} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="legal-contact-box">
          <p>
            <strong>{clinic.name}</strong>
            <span>{clinic.address}</span>
            <a href={clinic.tel}>
              <Phone size={15} />
              {clinic.phone}
            </a>
          </p>
          <Button asChild variant="outline" size="sm">
            <Link to="/contact">
              Contact the clinic
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <p className="legal-updated">{updatedLabel}</p>
      </aside>
      <div className="legal-sections">
        {sections.map((section, index) => (
          <article className="legal-section" key={section.title}>
            <span className="legal-index">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul>
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
