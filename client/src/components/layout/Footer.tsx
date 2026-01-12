import { Link } from "wouter";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import logoImg from "@assets/Avanya_Singh_Psychologist_logo_updated-removebg-preview_1768200982530.png";

export default function Footer() {
  return (
    <footer className="bg-[#17773c] text-white">
      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center mb-4 sm:mb-6">
              <img
                src={logoImg}
                alt="Avanya Singh Psychologist"
                className="h-10 sm:h-12 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-white/80 text-xs sm:text-sm mb-4 sm:mb-6">
              Professional psychological therapy to help you overcome challenges
              and achieve lasting positive change in your life.
            </p>
            <div className="flex gap-3 sm:gap-4">
              {[
                {
                  Icon: Facebook,
                  url: "https://www.facebook.com/profile.php?id=61586431262015",
                },

                {
                  Icon: Instagram,
                  url: "https://www.instagram.com/avanyasinghpsychologist/",
                },
                {
                  Icon: Linkedin,
                  url: "https://www.linkedin.com/in/avanya-singh-367391376?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
                },
              ].map(({ Icon, url }, index) => (
                <a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-[#17773c] transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-base sm:text-lg mb-4 sm:mb-6">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { name: "About Us", href: "/about" },
                { name: "Our Services", href: "/services" },
                { name: "Packages", href: "/packages" },
                { name: "Blog", href: "/blog" },
                { name: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/80 text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base sm:text-lg mb-4 sm:mb-6">Our Services</h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                "Individual Therapy",
                "Couples Counseling",
                "Family Therapy",
                "Teen Counseling",
                "Anxiety Treatment",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-white/80 text-sm hover:text-white transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="font-display text-base sm:text-lg mb-4 sm:mb-6">Contact Info</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-white mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white/80 text-sm">070245 52084</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-white mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white/80 text-sm">
                    avanyasinghclinic@gmail.com
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-white mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white/80 text-sm">
                    Bajaj Mansion Building, Paraspar Nagar,
                    <br />
                    Ring Rd, Pre Conco Nagar, Sudama Nagar,
                    <br />
                    Indore, Madhya Pradesh 452009
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-sm">
              © 2025 Avanya Singh. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-white/70 text-sm hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-white/70 text-sm hover:text-white transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
