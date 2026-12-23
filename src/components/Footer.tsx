import { ArrowRight } from "lucide-react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { AppLink } from "./Link";
export function Footer() {
  return (
    <footer className="site-footer m-0! mb-0! rounded-t-[32px]! pt-14! md:rounded-t-[64px]! md:pt-20!">
      <div className="container footer-grid">
        <div>
          <img
            className="footer-logo"
            src="/autobook-logo.webp"
            alt="AutoBook"
          />
          <p>
            All-in-one software powering automobile dealership growth at every
            step.
          </p>
        </div>
        <div>
          <b>Platform</b>
          <AppLink route="platform">Overview</AppLink>
          <AppLink route="customer-360">Customer 360°</AppLink>
          <AppLink route="analytics-ai">Analytics & AI</AppLink>
        </div>
        <div>
          <b>Solutions</b>
          <AppLink route="sales-crm">Sales & CRM</AppLink>
          <AppLink route="workshop">Workshop</AppLink>
          <AppLink route="leadership">Leadership</AppLink>
        </div>
        <div>
          <b>Contact</b>
          <div className="footer-contact">
            <a href="mailto:support@autobook.co.in">
              <Mail size={15} />
              support@autobook.co.in
            </a>
            <a href="tel:+919081540775">
              <Phone size={15} />
              +91 90815 40775
            </a>
            <a
              href="https://wa.me/917069137473"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} />
              70691 37473 (WhatsApp)
            </a>
            <p>
              <MapPin size={15} />
              India
            </p>
          </div>
        </div>
        <div>
          <b>Start today</b>
          <p>See your dealership in one connected view.</p>
          <AppLink route="contact" className="button">
            Book a demo <ArrowRight size={15} />
          </AppLink>
        </div>
      </div>
      <div className="container footer-bottom">
        © 2026 AutoBook. All rights reserved.{" "}
        <span>Privacy Policy · Terms & Conditions</span>
      </div>
    </footer>
  );
}
