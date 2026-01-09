import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-brown text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brown rounded-full flex items-center justify-center">
                <span className="text-white font-display text-lg">P</span>
              </div>
              <span className="font-display text-2xl text-white">Psychare</span>
            </Link>
            <p className="text-white/70 text-sm mb-6">
              Professional psychological therapy to help you overcome challenges
              and achieve lasting positive change.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brown transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "About Us", href: "/about" },
                { name: "Our Services", href: "/services" },
                { name: "Pricing Plans", href: "/pricing" },
                { name: "Blog", href: "/blog" },
                { name: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 text-sm hover:text-brown transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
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
                    className="text-white/70 text-sm hover:text-brown transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-brown mt-0.5" />
                <div>
                  <p className="text-white/70 text-sm">+1 921-124-9220</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-brown mt-0.5" />
                <div>
                  <p className="text-white/70 text-sm">hi@psychare.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brown mt-0.5" />
                <div>
                  <p className="text-white/70 text-sm">
                    1870 Alpaca Way Irvine,
                    <br />
                    New York, 92614. US
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © 2024 Psychare. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/50 text-sm hover:text-brown transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/50 text-sm hover:text-brown transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
