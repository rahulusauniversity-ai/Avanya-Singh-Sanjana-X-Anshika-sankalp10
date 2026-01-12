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
      <div className="bg-[#17773c] text-white text-xs sm:text-sm py-1.5 sm:py-2">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 flex justify-between items-center">
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="tel:+917024552084"
              className="flex items-center gap-2 hover:text-white/80 transition-colors min-h-[44px] py-2"
              data-testid="link-phone"
            >
              <Phone size={16} />
              <span className="text-sm">7024552084</span>
            </a>
            <a
              href="mailto:info@avanyasingh.com"
              className="hidden md:flex items-center gap-2 hover:text-white/80 transition-colors"
              data-testid="link-email"
            >
              <Mail size={14} />
              <span>avanyasinghclinic@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center">
            <a
              href="https://www.facebook.com/profile.php?id=61586431262015"
              className="w-11 h-11 flex items-center justify-center hover:text-white/80 transition-colors"
              data-testid="link-facebook"
            >
              <Facebook size={16} />
            </a>
            {/* <a
              href="#"
              className="w-11 h-11 flex items-center justify-center hover:text-white/80 transition-colors"
              data-testid="link-twitter"
            >
              <Twitter size={16} />
            </a> */}
            <a
              href="https://www.instagram.com/avanyasinghpsychologist/"
              className="w-11 h-11 flex items-center justify-center hover:text-white/80 transition-colors"
              data-testid="link-instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/avanya-singh-367391376?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
              className="hidden sm:flex w-11 h-11 items-center justify-center hover:text-white/80 transition-colors"
              data-testid="link-linkedin"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </div>

      <nav className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center" data-testid="link-logo">
            <img
              src={logoImg}
              alt="Avanya Singh Psychologist"
              className="h-8 sm:h-10 md:h-12 w-auto"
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
