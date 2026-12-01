import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-identity">
          <div className="footer-brand">LEGAL HELP OFFICE<span> / ADVOCATE HIMANSHU SAMPAT</span></div>
          <p>Legal Clarity. Strategic Counsel.<br/>Principled Advocacy.</p>
          <div className="footer-social" aria-label="Legal Help Office social media">
            <a className="footer-social-link" href="https://www.instagram.com/legal.helpoffice?gwpx=c3BzM2Vmc25waGlt" target="_blank" rel="noopener noreferrer" aria-label="Legal Help Office on Instagram">
              <Instagram aria-hidden="true" strokeWidth={1.8}/><span>Instagram</span>
            </a>
            <a className="footer-social-link" href="https://www.linkedin.com/company/legal-help-office/" target="_blank" rel="noopener noreferrer" aria-label="Legal Help Office on LinkedIn">
              <Linkedin aria-hidden="true" strokeWidth={1.8}/><span>LinkedIn</span>
            </a>
          </div>
        </div>
        <div className="footer-links"><Link href="/about">About</Link><Link href="/practice">Practice areas</Link><Link href="/approach">Our approach</Link><Link href="/knowledge">Knowledge centre</Link><Link href="/blog">Blog & articles</Link><Link href="/contact">Contact</Link><Link href="/disclaimer">Disclaimer</Link></div>
        <div className="footer-address">Ahmedabad, Gujarat, India<br/><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp +91 88664 44222 ↗</a><br/><a href="https://legalhelpoffice.in">legalhelpoffice.in</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Legal Help Office. All rights reserved.</span><span>Information only. No legal advice or engagement is created by this website.</span></div>
    </footer>
  );
}
