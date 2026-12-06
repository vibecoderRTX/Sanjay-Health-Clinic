import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, MapPin, Menu, Phone, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clinic, whatsappUrl } from "@/data/clinic";

const links = [
  { label: "Home", to: "/" },
  { label: "About Doctor", to: "/about-doctor" },
  { label: "Services", to: "/services" },
  { label: "Why Choose Us", to: "/why-choose-us" },
  { label: "Reviews", to: "/reviews" },
  { label: "Location", to: "/location" },
] as const;

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Kapoor Health Clinic home">
      <span className="brand-mark">
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M15 5h10v10h10v10H25v10H15V25H5V15h10V5Z" fill="currentColor" />
          <path
            d="M8 20h7l3-6 4 12 3-6h7"
            className="brand-pulse"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>
        <strong>{clinic.name}</strong>
        <span lang="pa">{clinic.punjabi}</span>
      </span>
    </Link>
  );
}

export function ClinicHeader() {
  const [open, setOpen] = useState(false);
  const [progressState, setProgressState] = useState<"idle" | "loading" | "finishing">("idle");
  const wasNavigatingRef = useRef(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isNavigating = useRouterState({
    select: (state) => state.isLoading || state.status === "pending",
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isNavigating) {
      wasNavigatingRef.current = true;
      setProgressState("loading");
      return;
    }
    if (!wasNavigatingRef.current) return;
    wasNavigatingRef.current = false;
    setProgressState("finishing");
    const timer = window.setTimeout(() => {
      setProgressState("idle");
    }, 320);
    return () => window.clearTimeout(timer);
  }, [isNavigating]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <div
          className="nav-progress"
          data-state={progressState}
          role="progressbar"
          aria-hidden={progressState === "idle"}
          aria-label="Page loading"
          aria-busy={progressState === "loading"}
        >
          <span className="nav-progress-bar" />
        </div>
        <div className="utility-bar">
          <div className="site-width utility-inner">
            <span>
              <MapPin size={13} />
              Shimlapuri, Ludhiana, Punjab
            </span>
            <a href={clinic.tel}>
              <Phone size={13} />
              {clinic.phone}
            </a>
          </div>
        </div>
        <div className="site-width navbar">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={pathname === link.to ? "page" : undefined}
                className={pathname === link.to ? "nav-link active" : "nav-link"}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <Button asChild className="contact-nav">
              <Link to="/contact" onClick={() => setOpen(false)}>
                <Phone />
                <span>Contact Us</span>
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="menu-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-controls="clinic-mobile-nav"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav
            id="clinic-mobile-nav"
            className="mobile-nav site-width"
            aria-label="Mobile navigation"
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.to ? "page" : undefined}
                className={pathname === link.to ? "nav-link active" : "nav-link"}
              >
                {link.label}
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}

export function SectionMotion() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          const element = entry.target as HTMLElement;
          const index = Array.from(element.parentElement?.children ?? []).indexOf(element);
          const delay = element.classList.contains("service-card") ? index * 70 : 0;
          const animation = element.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 650, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );
    const elements = document.querySelectorAll(
      "main .section-title, main .about-photo, main .service-card, main .visit-steps, main .visit-checklist, main .clinic-gallery, main .review-summary, main .faq-list, main .contact-details, main .enquiry-form",
    );
    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [pathname]);
  return null;
}

export function ClinicFooter() {
  return (
    <footer className="clinic-footer">
      <div className="site-width footer-grid">
        <div>
          <Brand />
          <p>
            Personal care. A familiar face.
            <br />
            Practical information for our community in Ludhiana.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <div className="footer-links">
            {links.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h3>Get in touch</h3>
          <a href={clinic.tel}>
            <Phone size={16} />
            {clinic.phone}
          </a>
          <a href={clinic.maps} target="_blank" rel="noreferrer">
            <MapPin size={16} />
            <span>{clinic.address}</span>
          </a>
          <span className="footer-hours">
            <Clock3 size={16} />
            Closes at {clinic.closingTime} · call before visiting
          </span>
        </div>
      </div>
      <div className="site-width footer-bottom">
        <span>© {new Date().getFullYear()} Kapoor Health Clinic. All rights reserved.</span>
        <span>Clear information. Personal care.</span>
      </div>
    </footer>
  );
}

export function WhatsAppLink() {
  return (
    <Button asChild size="icon" className="whatsapp-float">
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Prepare a clinic enquiry in WhatsApp"
      >
        <MessageCircle size={22} />
        <span>WhatsApp</span>
      </a>
    </Button>
  );
}
