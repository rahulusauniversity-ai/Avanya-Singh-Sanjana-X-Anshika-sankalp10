import { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  ChevronDown,
  Play,
  Check,
  Star,
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Menu,
  X,
  Calendar,
  User,
  Heart,
  Users,
} from "lucide-react";
import { SEO } from "../components/SEO";
import psychologistImg from "@assets/generated_images/female_psychologist_portrait.png";
import therapySessionImg from "@assets/ananya_1768216570363.jpeg";
import heroBgImg from "@assets/Gemini_Generated_Image_ae45k2ae45k2ae45.png";
import relaxedWomanImg from "@assets/generated_images/ChatGPT Image Jan 9, 2026, 03_10_00 PM.png";
import supportiveTherapyImg from "@assets/generated_images/avanaya2.png";
import motherDaughterImg from "@assets/generated_images/mother_daughter_happiness.png";
import womanWorkingImg from "@assets/generated_images/woman_working_happily.png";
import happyCoupleImg from "@assets/generated_images/happy_couple_embracing.png";
import { motion } from "framer-motion";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="bg-dark-brown text-white/80 text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a
              href="tel:+917024552084"
              className="flex items-center gap-2 hover:text-white transition-colors"
              data-testid="link-phone"
            >
              <Phone size={14} />
              <span>070245 52084</span>
            </a>
            <a
              href="mailto:info@avanyasingh.com"
              className="hidden sm:flex items-center gap-2 hover:text-white transition-colors"
              data-testid="link-email"
            >
              <Mail size={14} />
              <span>info@avanyasingh.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="hover:text-white transition-colors"
              data-testid="link-facebook"
            >
              <Facebook size={14} />
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors"
              data-testid="link-twitter"
            >
              <Twitter size={14} />
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors"
              data-testid="link-instagram"
            >
              <Instagram size={14} />
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors"
              data-testid="link-linkedin"
            >
              <Linkedin size={14} />
            </a>
          </div>
        </div>
      </div>
      <nav className="bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <a
            href="/"
            className="flex items-center gap-2"
            data-testid="link-logo"
          >
            <div className="w-10 h-10 bg-[#17773c] rounded-full flex items-center justify-center">
              <span className="text-white font-display text-xl">A</span>
            </div>
            <span className="font-display text-2xl text-foreground">
              Avanya Singh
            </span>
          </a>
          <div className="hidden lg:flex items-center gap-8">
            <a
              href="/"
              className="text-foreground hover:text-[#17773c] transition-colors font-medium"
              data-testid="link-home"
            >
              Home
            </a>
            <a
              href="/about"
              className="text-foreground hover:text-[#17773c] transition-colors font-medium"
              data-testid="link-about"
            >
              About
            </a>
            <a
              href="/services"
              className="text-foreground hover:text-[#17773c] transition-colors font-medium"
              data-testid="link-services"
            >
              Services
            </a>
            <a
              href="/packages"
              className="text-foreground hover:text-[#17773c] transition-colors font-medium"
              data-testid="link-pricing"
            >
              Packages
            </a>
            <a
              href="/blog"
              className="text-foreground hover:text-[#17773c] transition-colors font-medium"
              data-testid="link-blog"
            >
              Blog
            </a>
            <a
              href="/contact"
              className="text-foreground hover:text-[#17773c] transition-colors font-medium"
              data-testid="link-contact"
            >
              Contact
            </a>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <motion.button
              className="bg-[#17773c] text-white px-6 py-3 rounded-full font-medium hover:bg-[#125e30] transition-all hover:shadow-lg"
              data-testid="button-appointment"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Appointment
            </motion.button>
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
          <div className="lg:hidden bg-white border-t py-4 px-4">
            <div className="flex flex-col gap-4">
              <a
                href="/"
                className="text-foreground hover:text-[#17773c] transition-colors font-medium py-2"
              >
                Home
              </a>
              <a
                href="/about"
                className="text-foreground hover:text-[#17773c] transition-colors font-medium py-2"
              >
                About
              </a>
              <a
                href="/services"
                className="text-foreground hover:text-[#17773c] transition-colors font-medium py-2"
              >
                Services
              </a>
              <a
                href="/packages"
                className="text-foreground hover:text-[#17773c] transition-colors font-medium py-2"
              >
                Packages
              </a>
              <a
                href="/blog"
                className="text-foreground hover:text-[#17773c] transition-colors font-medium py-2"
              >
                Blog
              </a>
              <a
                href="/contact"
                className="text-foreground hover:text-[#17773c] transition-colors font-medium py-2"
              >
                Contact
              </a>
              <button className="bg-[#17773c] text-white px-6 py-3 rounded-full font-medium hover:bg-[#125e30] transition-colors mt-2">
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700"
        style={{ backgroundImage: `url(${heroBgImg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-3 h-3 rounded-full bg-[#17773c] animate-pulse"></div>
            <div className="w-16 h-[2px] bg-[#17773c]"></div>
            <p className="text-[#17773c] font-semibold tracking-wide uppercase text-sm">
              Best Psychologist in Indore
            </p>
          </motion.div>
          <motion.h1
            className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6 text-white drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Best Psychologist in Indore
            <br />
            <span className="italic text-[#17773c]">Transform Your Mind</span>
            <br />
            Achieve Your Goals
          </motion.h1>
          <motion.p
            className="text-white/90 text-lg md:text-xl mb-10 max-w-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Expert therapy and guidance to help you overcome challenges, build
            resilience, and live your best life.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.button
              className="bg-[#17773c] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#125e30] transition-all hover:shadow-xl hover:-translate-y-1 uppercase tracking-wide text-sm"
              data-testid="button-book-session-hero"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                window.open(
                  "https://wa.me/917024552084?text=Hello%20Avanaya%20Singh %20I%20would%20like%20to%20book%20a%20session",
                  "_blank",
                )
              }
            >
              Book Session
            </motion.button>

            <motion.button
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#17773c] transition-all uppercase tracking-wide text-sm"
              data-testid="button-about-me"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => (window.location.href = "/services")}
            >
              Learn More
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </motion.div>
      </motion.div> */}
    </section>
  );
}

function Stats() {
  const stats = [
    {
      number: "960",
      label: "Sessions Per Year",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="w-10 h-10"
        >
          <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17a1 1 0 001 1h6a1 1 0 001-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z" />
          <path d="M9 21h6M10 17v4M14 17v4" />
        </svg>
      ),
    },
    {
      number: "6",
      label: "Years of Experience",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="w-10 h-10"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ),
    },
    {
      number: "131",
      label: "Business Sessions",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="w-10 h-10"
        >
          <path d="M7 11v6a2 2 0 002 2h6a2 2 0 002-2v-6" />
          <path d="M9 9V5a2 2 0 012-2h2a2 2 0 012 2v4" />
          <path d="M12 12v4" />
          <path d="M3 11h18" />
        </svg>
      ),
    },
    {
      number: "19+",
      label: "Global Awards Won",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="w-10 h-10"
        >
          <path d="M8 21h8M12 17v4" />
          <path d="M7 4h10v5a5 5 0 01-10 0V4z" />
          <path d="M5 4h2M17 4h2" />
          <path d="M5 4v3a2 2 0 002 2M19 4v3a2 2 0 01-2 2" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-gray-50 py-12 lg:py-16 relative overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className={`flex items-center gap-4 lg:gap-6 py-4 lg:py-0 ${index < stats.length - 1 ? "lg:border-r lg:border-gray-200" : ""} ${index < 2 ? "border-b lg:border-b-0 border-gray-200" : ""} lg:px-8 first:lg:pl-0 last:lg:pr-0`}
              data-testid={`stat-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-[#17773c] flex-shrink-0">{stat.icon}</div>
              <div className="relative">
                <p className="font-display text-3xl lg:text-4xl xl:text-5xl text-[#17773c]">
                  {stat.number}
                </p>
                <p className="text-gray-600 uppercase tracking-wider text-xs lg:text-sm">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src={therapySessionImg}
              alt="Therapy session"
              className="rounded-2xl w-full h-full shadow-xl"
              data-testid="img-about"
            />
            <motion.div
              className="absolute -bottom-6 -right-6 bg-[#17773c] text-white p-6 rounded-2xl max-w-[200px] shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <p className="font-display text-3xl mb-1">6+</p>
              <p className="text-sm text-white/90">Years of Experience</p>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-[#17773c] font-semibold mb-4 tracking-wide uppercase text-sm">
              About Us
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 text-foreground">
              I'm Avanya Singh –<br />
              <span className="text-[#17773c]">Expert Psychologist</span> from
              <br />
              Indore.
            </h2>
            <div className="relative pl-6 border-l-4 border-[#17773c] mb-8">
              <p className="text-muted-foreground text-lg italic">
                "Helping individuals and families overcome challenges and
                achieve emotional wellness through compassionate, evidence-based
                therapy."
              </p>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              With over 6 years of experience in clinical psychology, I
              specialize in helping individuals, couples, and families navigate
              life's challenges. My approach combines cognitive-behavioral
              therapy with mindfulness techniques to create lasting positive
              change.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                "Licensed Psychologist",
                "Evidence-Based Therapy",
                "Confidential Sessions",
                "Online & In-Person",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-6 h-6 rounded-full bg-[#17773c]/10 flex items-center justify-center">
                    <Check size={14} className="text-[#17773c]" />
                  </div>
                  <span className="text-sm text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
            {/* <motion.button
              className="bg-[#17773c] text-white px-8 py-4 rounded-full font-medium hover:bg-[#125e30] transition-all hover:shadow-xl inline-flex items-center gap-2"
              data-testid="button-learn-more"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More <ArrowRight size={18} />
            </motion.button> */}

            <motion.button
              className="bg-[#17773c] text-white px-8 py-4 rounded-full font-medium hover:bg-[#125e30] transition-all hover:shadow-xl inline-flex items-center gap-2"
              data-testid="button-about-me"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => (window.location.href = "/about")}
            >
              Learn More <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      id: "depression",
      name: "Depression Therapy",
      description:
        "Comprehensive treatment for mood disorders and depressive episodes with personalized care.",
      icon: Heart,
    },
    {
      id: "anxiety",
      name: "Anxiety & Stress",
      description:
        "Techniques to manage worry, panic, and anxious thoughts effectively.",
      icon: Heart,
    },
    {
      id: "trauma",
      name: "Trauma Recovery",
      description:
        "Process and heal from traumatic events with specialized care and support.",
      icon: Heart,
    },
    {
      id: "relationship",
      name: "Relationship Counseling",
      description:
        "Build stronger connections and resolve conflicts in relationships.",
      icon: Users,
    },
    {
      id: "individual",
      name: "Individual Therapy",
      description:
        "One-on-one sessions tailored to your unique needs and personal goals.",
      icon: User,
    },
    {
      id: "family",
      name: "Family Therapy",
      description:
        "Build healthier family dynamics and improve communication together.",
      icon: Users,
    },
  ];

  return (
    <section id="services" className="py-16 lg:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-[#17773c] font-semibold mb-4 tracking-wide uppercase text-sm">
            Our Services
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
            Expert Care for Your
            <br />
            <span className="text-[#17773c]">Mental Wellness</span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.a
              key={service.id}
              href={`/services/${service.id}`}
              className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#17773c]/30 hover:shadow-xl transition-all duration-300 block"
              data-testid={`service-card-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <div className="w-14 h-14 rounded-xl bg-[#17773c] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display text-xl mb-3 group-hover:text-[#17773c] transition-colors">
                {service.name}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <div className="flex items-center gap-2 text-[#17773c] font-medium text-sm group-hover:gap-3 transition-all">
                Learn More <ArrowRight size={16} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inspiration() {
  const lessons = [
    {
      icon: Heart,
      title: "Cognitive Therapy",
      description: "Change negative thought patterns for better mental health.",
    },
    {
      icon: Users,
      title: "Talk Therapy",
      description: "Express yourself in a safe, non-judgmental environment.",
    },
    {
      icon: Heart,
      title: "Couples Counseling",
      description: "Strengthen your relationship through better communication.",
    },
    {
      icon: Users,
      title: "Family Therapy",
      description: "Build healthier family dynamics and resolve conflicts.",
    },
  ];

  return (
    <section className="py-16 lg:py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-[#17773c] font-semibold mb-4 tracking-wide uppercase text-sm">
            Our Approach
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
            Therapeutic Methods
            <br />
            <span className="text-[#17773c]">For Lasting Change</span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {lessons.map((lesson, index) => (
            <motion.div
              key={index}
              className="text-center p-6 rounded-2xl bg-white hover:shadow-xl transition-all group border border-gray-100"
              data-testid={`lesson-card-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#17773c]/10 flex items-center justify-center group-hover:bg-[#17773c] transition-colors">
                <lesson.icon className="w-8 h-8 text-[#17773c] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display text-xl mb-3 group-hover:text-[#17773c] transition-colors">
                {lesson.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {lesson.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Appointment() {
  return (
    <section className="py-14 lg:py-14 bg-[#17773c] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 border border-white rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 border border-white rounded-full"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="text-white"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-white/80 font-semibold mb-4 tracking-wide uppercase text-sm">
              Open for Appointments
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
              Benefits of Psychological
              <br />
              Therapy by an Expert
            </h2>
            <p className="text-white/80 mb-8 leading-relaxed">
              Professional psychological therapy can help you overcome
              challenges, improve relationships, and achieve a more fulfilling
              life. Our evidence-based approach ensures lasting positive change.
            </p>
            <div className="space-y-4 mb-8">
              {[
                "Reduce anxiety and depression symptoms",
                "Improve communication skills",
                "Build healthy coping mechanisms",
                "Enhance self-awareness and personal growth",
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                    <Check size={14} className="text-[#17773c]" />
                  </div>
                  <span className="text-white/90">{benefit}</span>
                </motion.div>
              ))}
            </div>
            <motion.button
              className="bg-white text-[#17773c] px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-all hover:shadow-xl inline-flex items-center gap-2"
              data-testid="button-book-session"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                window.open(
                  "https://wa.me/917024552084?text=Hello%20I%20would%20like%20to%20book%20a%20session",
                  "_blank",
                )
              }
            >
              Book a Session <ArrowRight size={18} />
            </motion.button>
          </motion.div>
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src={motherDaughterImg}
              alt="Happy family"
              className="rounded-2xl w-full h-auto shadow-2xl"
              data-testid="img-appointment"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Packages() {
  const packages = [
    {
      name: "Individual Sessions",
      description:
        "Perfect for individuals starting their mental health journey.",
      features: [
        "50-60 minute sessions",
        "Initial assessment included",
        "Personalized treatment plan",
        "Email support between sessions",
        "Flexible scheduling options",
      ],
      popular: false,
    },
    {
      name: "Comprehensive Care",
      description: "Our most popular option for ongoing comprehensive support.",
      features: [
        "Extended 60 minute sessions",
        "Complete initial assessment",
        "Personalized treatment plan",
        "Priority scheduling",
        "Between-session support",
        "Progress tracking",
      ],
      popular: true,
    },
    {
      name: "Intensive Support",
      description: "All-inclusive care for those needing intensive support.",
      features: [
        "Multiple sessions per month",
        "Unlimited messaging support",
        "Crisis support access",
        "Family session included",
        "Detailed progress reports",
        "Resource library access",
      ],
      popular: false,
    },
  ];

  return (
    <section id="packages" className="py-12 sm:py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-[#17773c] font-semibold mb-3 sm:mb-4 tracking-wide uppercase text-xs sm:text-sm">
            Our Packages
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
            Choose the Right Plan
            <br />
            <span className="text-[#17773c]">For Your Needs</span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              className={`rounded-2xl sm:rounded-3xl p-6 sm:p-8 ${pkg.popular ? "bg-[#17773c] text-white shadow-2xl md:scale-105 z-10" : "bg-white border border-gray-200"} relative overflow-hidden`}
              data-testid={`package-card-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-[#17773c] text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg font-semibold flex items-center gap-1 sm:gap-2 mt-6">
                  <Star size={12} className="fill-current sm:w-3.5 sm:h-3.5" />{" "}
                  Recommended
                </div>
              )}
              <h3 className="font-display text-xl sm:text-2xl mb-2 sm:mb-3 mt-4">
                {pkg.name}
              </h3>
              <p
                className={`text-xs sm:text-sm mb-4 sm:mb-6 ${pkg.popular ? "text-white/80" : "text-muted-foreground"}`}
              >
                {pkg.description}
              </p>
              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full ${pkg.popular ? "bg-white/20" : "bg-[#17773c]/10"} flex items-center justify-center`}
                    >
                      <Check
                        size={12}
                        className={
                          pkg.popular ? "text-white" : "text-[#17773c]"
                        }
                      />
                    </div>
                    <span
                      className={`text-sm ${pkg.popular ? "text-white/90" : "text-foreground"}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <motion.a
                href="/book"
                className={`w-full py-4 rounded-full font-medium transition-all block text-center ${pkg.popular ? "bg-white text-[#17773c] hover:bg-white/90" : "border-2 border-[#17773c] text-[#17773c] hover:bg-[#17773c] hover:text-white"}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Started
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "Avanya is a life changer - having magical skills for helping people with their problems. Her compassionate approach made all the difference.",
      name: "Sarah Khan",
      role: "Marketing Executive",
    },
    {
      quote:
        "The therapy sessions have been transformative. I've learned to manage my anxiety and live a more fulfilling life. Highly recommended!",
      name: "Rahul Sharma",
      role: "Software Engineer",
    },
    {
      quote:
        "I was skeptical at first, but after just a few sessions, I noticed significant improvements in my mental health and relationships.",
      name: "Priya Patel",
      role: "Business Owner",
    },
    {
      quote:
        "Avanya's professional yet warm approach helped me work through trauma I'd been carrying for years. Forever grateful.",
      name: "Amit Joshi",
      role: "Teacher",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-[#17773c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-white/80 font-semibold mb-3 sm:mb-4 tracking-wide uppercase text-xs sm:text-sm">
            Testimonials
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-white">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 shadow-xl"
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-1 mb-4 sm:mb-6 justify-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="fill-[#17773c] text-[#17773c] sm:w-6 sm:h-6"
                />
              ))}
            </div>
            <p className="font-display text-lg sm:text-xl lg:text-2xl mb-6 sm:mb-8 leading-relaxed text-center text-foreground">
              "{testimonials[currentIndex].quote}"
            </p>
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#17773c]/10 flex items-center justify-center">
                <User className="w-5 h-5 sm:w-6 sm:h-6 text-[#17773c]" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground text-sm sm:text-base">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </div>
          </motion.div>

          <div className="flex justify-center items-center gap-3 sm:gap-4 mt-6 sm:mt-8">
            <motion.button
              onClick={prevSlide}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              data-testid="button-testimonial-prev"
            >
              <ChevronRight size={24} className="rotate-180" />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-white w-8"
                      : "bg-white/40 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              data-testid="button-testimonial-next"
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Blog() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const posts = [
    {
      title: "How to Handle Stress in Daily Life",
      excerpt:
        "Learn practical techniques to manage stress and maintain balance.",
      date: "Jan 15, 2024",
      image: relaxedWomanImg,
      slug: "how-to-handle-stress-in-daily-life",
      category: "Stress Management",
    },
    {
      title: "Building Stronger Relationships",
      excerpt: "Tips for improving communication with your loved ones.",
      date: "Jan 10, 2024",
      image: motherDaughterImg,
      slug: "building-stronger-relationships",
      category: "Relationships",
    },
    {
      title: "The Power of Mindfulness",
      excerpt: "Discover how mindfulness can transform your mental health.",
      date: "Jan 5, 2024",
      image: womanWorkingImg,
      slug: "the-power-of-mindfulness",
      category: "Mindfulness",
    },
    {
      title: "Overcoming Depression: First Steps",
      excerpt:
        "A compassionate guide to understanding and taking the first steps.",
      date: "Dec 28, 2023",
      image: happyCoupleImg,
      slug: "overcoming-depression-first-steps",
      category: "Depression",
    },
    {
      title: "Self-Care Isn't Selfish",
      excerpt:
        "Why prioritizing self-care is essential for your mental health.",
      date: "Dec 20, 2023",
      image: relaxedWomanImg,
      slug: "self-care-isnt-selfish",
      category: "Self-Care",
    },
    {
      title: "Navigating Work-Life Balance",
      excerpt:
        "Practical strategies for maintaining boundaries and preventing burnout.",
      date: "Dec 15, 2023",
      image: motherDaughterImg,
      slug: "navigating-work-life-balance",
      category: "Work-Life",
    },
    {
      title: "Understanding Anxiety: A Complete Guide",
      excerpt:
        "Learn about the causes, symptoms, and effective strategies for managing anxiety.",
      date: "Dec 10, 2023",
      image: womanWorkingImg,
      slug: "understanding-anxiety",
      category: "Mental Health",
    },
    {
      title: "Healing from Trauma: A Journey of Recovery",
      excerpt:
        "Understanding trauma and finding pathways to healing and resilience.",
      date: "Dec 5, 2023",
      image: happyCoupleImg,
      slug: "healing-from-trauma",
      category: "Trauma",
    },
  ];

  const postsPerSlide = 3;
  const totalSlides = Math.ceil(posts.length / postsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  const visiblePosts = posts.slice(
    currentSlide * postsPerSlide,
    currentSlide * postsPerSlide + postsPerSlide,
  );

  const handleShare = (platform: string, post: (typeof posts)[0]) => {
    const shareUrl = `${window.location.origin}/blog/${post.slug}`;
    const shareText = `${post.title} - Avanya Singh Psychologist`;
    let url = "";
    switch (platform) {
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case "twitter":
        url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
        break;
      case "linkedin":
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
      case "whatsapp":
        url = `https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`;
        break;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="blog" className="py-12 sm:py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-[#17773c] font-semibold mb-3 sm:mb-4 tracking-wide uppercase text-xs sm:text-sm">
            Our Blog
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
            Stay Motivated, Read the
            <br />
            <span className="text-[#17773c]">Weekly Blog Articles</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {visiblePosts.map((post, index) => (
              <motion.article
                key={`${currentSlide}-${index}`}
                className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
                data-testid={`blog-card-${index}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <a href={`/blog/${post.slug}`}>
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 sm:top-3 sm:left-3 text-xs font-semibold px-2 sm:px-3 py-0.5 sm:py-1 bg-[#17773c] text-white rounded-full">
                      {post.category}
                    </span>
                  </div>
                </a>
                <div className="p-4 sm:p-6">
                  <p className="text-[#17773c] text-xs sm:text-sm font-medium mb-1 sm:mb-2">
                    {post.date}
                  </p>
                  <a href={`/blog/${post.slug}`}>
                    <h3 className="font-display text-lg sm:text-xl mb-2 sm:mb-3 group-hover:text-[#17773c] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </a>
                  <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <a
                      href={`/blog/${post.slug}`}
                      className="text-[#17773c] font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all text-sm"
                    >
                      Read More <ChevronRight size={16} />
                    </a>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleShare("facebook", post);
                        }}
                        className="w-8 h-8 rounded-full bg-[#1877f2]/10 text-[#1877f2] flex items-center justify-center hover:bg-[#1877f2] hover:text-white transition-all"
                        data-testid={`share-facebook-${index}`}
                      >
                        <Facebook size={14} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleShare("twitter", post);
                        }}
                        className="w-8 h-8 rounded-full bg-[#1da1f2]/10 text-[#1da1f2] flex items-center justify-center hover:bg-[#1da1f2] hover:text-white transition-all"
                        data-testid={`share-twitter-${index}`}
                      >
                        <Twitter size={14} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleShare("linkedin", post);
                        }}
                        className="w-8 h-8 rounded-full bg-[#0077b5]/10 text-[#0077b5] flex items-center justify-center hover:bg-[#0077b5] hover:text-white transition-all"
                        data-testid={`share-linkedin-${index}`}
                      >
                        <Linkedin size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {totalSlides > 1 && (
            <div className="flex justify-center items-center gap-4 mt-10">
              <motion.button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full bg-[#17773c] hover:bg-[#125e30] flex items-center justify-center text-white transition-colors shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                data-testid="button-blog-prev"
              >
                <ChevronRight size={24} className="rotate-180" />
              </motion.button>

              <div className="flex gap-2">
                {Array.from({ length: totalSlides }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentSlide
                        ? "bg-[#17773c] w-8"
                        : "bg-[#17773c]/30 hover:bg-[#17773c]/50"
                    }`}
                    data-testid={`blog-dot-${index}`}
                  />
                ))}
              </div>

              <motion.button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full bg-[#17773c] hover:bg-[#125e30] flex items-center justify-center text-white transition-colors shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                data-testid="button-blog-next"
              >
                <ChevronRight size={24} />
              </motion.button>
            </div>
          )}
        </div>

        <div className="text-center mt-10">
          <a
            href="/blog"
            className="inline-flex items-center gap-2 bg-[#17773c] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#125e30] transition-all hover:shadow-xl"
          >
            View All Articles <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section className="bg-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[350px] lg:min-h-[450px]">
          <img
            src={happyCoupleImg}
            alt="Happy couple"
            className="w-full h-full object-cover absolute inset-0"
            data-testid="img-booking"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17773c]/90 via-[#17773c]/60 to-[#17773c]/30"></div>
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-6">
              <Calendar className="w-6 h-6 text-[#17773c]" />
            </div>
            <h3 className="font-display text-2xl lg:text-[28px] leading-snug">
              Submit your details to
              <br />
              book yourself an online
              <br />
              <span className="italic text-white/90">consultation now.</span>
            </h3>
          </div>
        </div>

        <div className="bg-white p-8 lg:p-12 flex flex-col justify-center">
          {/* <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Full Name*
                </label>
                <input
                  type="text"
                  placeholder="Enter Full Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] text-sm bg-white"
                  data-testid="input-booking-name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone Number*
                </label>
                <input
                  type="tel"
                  placeholder="+64 ( __ ) ____ - ____"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] text-sm bg-white"
                  data-testid="input-booking-phone"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Pick a program
              </label>
              <div className="relative">
                <select
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] bg-white text-sm appearance-none cursor-pointer pr-10"
                  data-testid="select-booking-program"
                >
                  <option>Dating & Relationships</option>
                  <option>Anxiety & Stress</option>
                  <option>Family Therapy</option>
                  <option>Personal Growth</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Booking For
                </label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] bg-white text-sm appearance-none cursor-pointer pr-10"
                    data-testid="select-booking-type"
                  >
                    <option>Individual Session</option>
                    <option>Couple Session</option>
                    <option>Family Session</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Pick a Date*
                </label>
                <input
                  type="date"
                  placeholder="mm/dd/yyyy"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] text-sm bg-white"
                  data-testid="input-booking-date"
                />
              </div>
            </div>

            <motion.button
              type="submit"
              className="w-full bg-[#17773c] text-white py-4 rounded-lg font-medium hover:bg-[#125e30] transition-all uppercase tracking-widest text-sm"
              data-testid="button-book-online"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Book Online Now
            </motion.button>
          </form> */}

          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();

              const form = e.target;

              const name = form.name.value;
              const phone = form.phone.value;
              const program = form.program.value;
              const bookingType = form.bookingType.value;
              const date = form.date.value;

              const message = `
          Hello 👋,

          I would like to book an appointment with the following details:

          👤 Name: ${name}
          📞 Phone: ${phone}
          🧠 Program: ${program}
          👥 Booking For: ${bookingType}
          📅 Preferred Date: ${date}

          Please let me know the next steps.

          Thank you.
              `;

              const whatsappURL = `https://wa.me/917024552084?text=${encodeURIComponent(
                message,
              )}`;

              window.open(whatsappURL, "_blank");
            }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Full Name*
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter Full Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] text-sm bg-white"
                  data-testid="input-booking-name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone Number*
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] text-sm bg-white"
                  data-testid="input-booking-phone"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Pick a program
              </label>
              <div className="relative">
                <select
                  name="program"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] bg-white text-sm appearance-none cursor-pointer pr-10"
                  data-testid="select-booking-program"
                >
                  <option>Dating & Relationships</option>
                  <option>Anxiety & Stress</option>
                  <option>Family Therapy</option>
                  <option>Personal Growth</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Booking For
                </label>
                <div className="relative">
                  <select
                    name="bookingType"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] bg-white text-sm appearance-none cursor-pointer pr-10"
                    data-testid="select-booking-type"
                  >
                    <option>Individual Session</option>
                    <option>Couple Session</option>
                    <option>Family Session</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Pick a Date*
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] text-sm bg-white"
                  data-testid="input-booking-date"
                />
              </div>
            </div>

            <motion.button
              type="submit"
              className="w-full bg-[#17773c] text-white py-4 rounded-lg font-medium hover:bg-[#125e30] transition-all uppercase tracking-widest text-sm"
              data-testid="button-book-online"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Book Online Now
            </motion.button>
          </form>
        </div>
      </div>

      <div className="bg-gray-50 py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
            <div className="flex items-start gap-5">
              <div className="text-[#17773c] flex-shrink-0">
                <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
                  <rect
                    x="8"
                    y="8"
                    width="32"
                    height="24"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <path
                    d="M8 12L24 24L40 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <circle
                    cx="24"
                    cy="20"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-display text-xl mb-3">Let's Talk</h4>
                <p className="text-muted-foreground text-sm mb-1">
                  <span className="font-medium text-foreground">Phone:</span>
                  +91 7024552084
                </p>
                <p className="text-muted-foreground text-sm mb-4">
                  <span className="font-medium text-foreground">Email:</span>{" "}
                  avanyasinghclinic@gmail.com
                </p>
                {/* <a
                  href="#"
                  className="text-[#17773c] font-medium text-sm underline underline-offset-4 hover:no-underline"
                >
                  Request Quote
                </a> */}
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="text-[#17773c] flex-shrink-0">
                <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
                  <circle
                    cx="24"
                    cy="24"
                    r="16"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <ellipse
                    cx="24"
                    cy="24"
                    rx="6"
                    ry="16"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <line
                    x1="8"
                    y1="24"
                    x2="40"
                    y2="24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="24"
                    y1="8"
                    x2="24"
                    y2="40"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-display text-xl mb-3">Visiting here?</h4>
                <p className="text-muted-foreground text-sm mb-4">
                  Bajaj Mansion Building, Paraspar Nagar, Ring Road, Pre Conco
                  Nagar, Sudama Nagar
                  <br />
                  Indore, Madhya Pradesh – 452009, India
                </p>
                {/* <a
                  href="#"
                  className="text-[#17773c] font-medium text-sm underline underline-offset-4 hover:no-underline"
                >
                  Get Direction
                </a> */}
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="text-[#17773c] flex-shrink-0">
                <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
                  <circle
                    cx="24"
                    cy="24"
                    r="16"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <polyline
                    points="24,14 24,24 32,28"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-display text-xl mb-3">My Timings</h4>
                <p className="text-muted-foreground text-sm">
                  <span className="font-medium text-foreground">
                    Mon – Sat:
                  </span>{" "}
                  (12 pm to 8 pm)
                </p>

                <p className="text-muted-foreground text-sm">
                  <span className="font-medium text-foreground">Sunday:</span>{" "}
                  (Closed)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// function Newsletter() {
//   return (
//     <section className="py-20 bg-[#17773c]">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//           >
//             <p className="text-white/80 font-medium mb-4 tracking-wide uppercase text-sm">
//               Newsletter
//             </p>
//             <h2 className="font-display text-3xl md:text-4xl text-white leading-tight">
//               Get a daily dose of motivation,
//               <br />
//               straight to your inbox.
//             </h2>
//           </motion.div>
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//           >
//             <form className="flex flex-col sm:flex-row gap-4">
//               <input
//                 type="email"
//                 placeholder="Enter your email address"
//                 className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white"
//                 data-testid="input-email-newsletter"
//               />
//               <motion.button
//                 type="submit"
//                 className="bg-white text-[#17773c] px-8 py-4 rounded-full font-medium hover:bg-white/90 transition-all whitespace-nowrap"
//                 data-testid="button-subscribe"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 Subscribe
//               </motion.button>
//             </form>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

function Footer() {
  return (
    <footer id="contact" className="bg-[#0d5a2a] pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#17773c] font-display text-xl">A</span>
              </div>
              <span className="font-display text-2xl text-white">
                Avanya Singh
              </span>
            </div>
            <p className="text-white/70 mb-6">
              Professional psychological services to help you achieve emotional
              well-being and personal growth.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#17773c] transition-colors"
                data-testid="footer-link-facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#17773c] transition-colors"
                data-testid="footer-link-twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#17773c] transition-colors"
                data-testid="footer-link-instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/avanya-singh-367391376?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#17773c] transition-colors"
                data-testid="footer-link-linkedin"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-display text-xl text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                "Home",
                "About Us",
                "Services",
                "Packages",
                "Blog",
                "Contact",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-xl text-white mb-6">
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                "Individual Therapy",
                "Couples Counseling",
                "Family Therapy",
                "Group Sessions",
                "Online Therapy",
                "Crisis Support",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-xl text-white mb-6">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-white mt-1 flex-shrink-0" />
                <span className="text-white/60">
                  Bajaj Mansion Building, Paraspar Nagar, Ring Road, Pre Conco
                  Nagar, Sudama Nagar, Indore, Madhya Pradesh – 452009, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-white flex-shrink-0" />
                <span className="text-white/60">070245 52084</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-white flex-shrink-0" />
                <span className="text-white/60">info@avanyasingh.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={20} className="text-white flex-shrink-0" />
                <span className="text-white/60">Mon - Fri: 9AM - 6PM</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © 2024 Avanya. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-white/40 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/40 hover:text-white text-sm transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div>
      <SEO
        title="Best Psychologist in Indore | Avanya Singh Clinic"
        description="Top-rated psychologist in Indore near Bajaj Mansion. Expert therapy for depression, anxiety & trauma. Book your appointment with Avanya Singh today!"
      />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Inspiration />
      <Appointment />
      <Packages />
      <Testimonial />
      <Blog />
      <BookingSection />
    </div>
  );
}
