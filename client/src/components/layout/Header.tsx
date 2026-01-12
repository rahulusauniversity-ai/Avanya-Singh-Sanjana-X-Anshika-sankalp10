import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Menu,
  X,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import logoImg from "@assets/Avanya_Singh_Psychologist_logo_updated-removebg-preview_1768200982530.png";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Packages", href: "/packages" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#17773c] text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a
              href="tel:+917024552084"
              className="flex items-center gap-2 hover:text-white/80 transition-colors"
              data-testid="link-phone"
            >
              <Phone size={14} />
              <span>+917024552084</span>
            </a>
            <a
              href="mailto:info@avanyasingh.com"
              className="hidden sm:flex items-center gap-2 hover:text-white/80 transition-colors"
              data-testid="link-email"
            >
              <Mail size={14} />
              <span>avanyasinghclinic@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="hover:text-white/80 transition-colors"
              data-testid="link-facebook"
            >
              <Facebook size={14} />
            </a>
            <a
              href="#"
              className="hover:text-white/80 transition-colors"
              data-testid="link-twitter"
            >
              <Twitter size={14} />
            </a>
            <a
              href="#"
              className="hover:text-white/80 transition-colors"
              data-testid="link-instagram"
            >
              <Instagram size={14} />
            </a>
            <a
              href="#"
              className="hover:text-white/80 transition-colors"
              data-testid="link-linkedin"
            >
              <Linkedin size={14} />
            </a>
          </div>
        </div>
      </div>

      <nav className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center" data-testid="link-logo">
            <img
              src={logoImg}
              alt="Avanya Singh Psychologist"
              className="h-10 sm:h-12 w-auto"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-8 pl-14">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-md font-medium transition-colors hover:text-[#17773c] ${
                  location === link.href ? "text-[#17773c]" : "text-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:block">
            <Link
              href="/book"
              className="bg-[#17773c] text-white px-6 py-2.5 rounded-md text-sm font-medium hover:bg-[#145f30] transition-colors"
              data-testid="link-book-appointment"
            >
              Book Appointment
            </Link>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden pb-6 px-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-[#17773c] ${
                    location === link.href
                      ? "text-[#17773c]"
                      : "text-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/book"
                className="bg-[#17773c] text-white px-6 py-2.5 rounded-md text-sm font-medium text-center hover:bg-[#145f30] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Appointment
              </Link>
            </nav>
          </div>
        )}
      </nav>
    </header>
  );
}
