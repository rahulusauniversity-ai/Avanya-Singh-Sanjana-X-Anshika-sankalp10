import { useState } from "react";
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
import psychologistImg from "@assets/generated_images/female_psychologist_portrait.png";
import therapySessionImg from "@assets/generated_images/therapy_session_scene.png";
import heroBgImg from "@assets/generated_images/avanaya_updatedhero.png";
import relaxedWomanImg from "@assets/generated_images/relaxed_happy_woman.png";
import supportiveTherapyImg from "@assets/generated_images/supportive_therapy_moment.png";
import motherDaughterImg from "@assets/generated_images/mother_daughter_happiness.png";
import womanWorkingImg from "@assets/generated_images/woman_working_happily.png";
import happyCoupleImg from "@assets/generated_images/happy_couple_embracing.png";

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
              <span>+91 70245 52084</span>
            </a>
            <a
              href="mailto:info@psychare.com"
              className="hidden sm:flex items-center gap-2 hover:text-white transition-colors"
              data-testid="link-email"
            >
              <Mail size={14} />
              <span>info@psychare.com</span>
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
            <div className="w-10 h-10 bg-brown rounded-full flex items-center justify-center">
              <span className="text-white font-display text-xl">A</span>
            </div>
            <span className="font-display text-2xl text-foreground">
              Avanya Singh
            </span>
          </a>
          <div className="hidden lg:flex items-center gap-8">
            <a
              href="#"
              className="text-foreground hover:text-brown transition-colors font-medium"
              data-testid="link-home"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-foreground hover:text-brown transition-colors font-medium"
              data-testid="link-about"
            >
              About
            </a>
            <a
              href="#services"
              className="text-foreground hover:text-brown transition-colors font-medium"
              data-testid="link-services"
            >
              Services
            </a>
            <a
              href="#pricing"
              className="text-foreground hover:text-brown transition-colors font-medium"
              data-testid="link-pricing"
            >
              Pricing
            </a>
            <a
              href="#blog"
              className="text-foreground hover:text-brown transition-colors font-medium"
              data-testid="link-blog"
            >
              Blog
            </a>
            <a
              href="#contact"
              className="text-foreground hover:text-brown transition-colors font-medium"
              data-testid="link-contact"
            >
              Contact
            </a>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <button
              className="bg-brown text-white px-6 py-3 rounded-full font-medium hover:bg-brown-dark transition-colors"
              data-testid="button-appointment"
            >
              Book Appointment
            </button>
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
                href="#"
                className="text-foreground hover:text-brown transition-colors font-medium py-2"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-foreground hover:text-brown transition-colors font-medium py-2"
              >
                About
              </a>
              <a
                href="#services"
                className="text-foreground hover:text-brown transition-colors font-medium py-2"
              >
                Services
              </a>
              <a
                href="#pricing"
                className="text-foreground hover:text-brown transition-colors font-medium py-2"
              >
                Pricing
              </a>
              <a
                href="#blog"
                className="text-foreground hover:text-brown transition-colors font-medium py-2"
              >
                Blog
              </a>
              <a
                href="#contact"
                className="text-foreground hover:text-brown transition-colors font-medium py-2"
              >
                Contact
              </a>
              <button className="bg-brown text-white px-6 py-3 rounded-full font-medium hover:bg-brown-dark transition-colors mt-2">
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
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBgImg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <button
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        onClick={() => setCurrentSlide((prev) => (prev === 0 ? 2 : prev - 1))}
        data-testid="button-hero-prev"
      >
        <ChevronRight size={20} className="rotate-180" />
      </button>
      <button
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        onClick={() => setCurrentSlide((prev) => (prev === 2 ? 0 : prev + 1))}
        data-testid="button-hero-next"
      >
        <ChevronRight size={20} />
      </button>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-32 lg:py-40 w-full">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-brown"></div>
            <div className="w-12 h-[2px] bg-white/50"></div>
            <p className="text-white/80 font-medium tracking-wide uppercase text-sm">
              Best Psychologist in NYC
            </p>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6 text-white">
            Transform your
            <br />
            <span className="italic text-white">Mindset & Achieve</span>
            <br />
            your Goals.
          </h1>
          <p className="text-white/70 text-lg mb-10 max-w-md">
            Amazing therapies and advice to help you achieve your goals and
            taking important decisions of your life.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              className="bg-brown text-white px-8 py-4 rounded-sm font-medium hover:bg-brown-dark transition-all hover:shadow-lg uppercase tracking-wide text-sm"
              data-testid="button-book-session-hero"
            >
              Book Session
            </button>
            <button
              className="border border-white text-white px-8 py-4 rounded-sm font-medium hover:bg-white hover:text-foreground transition-all uppercase tracking-wide text-sm"
              data-testid="button-about-me"
            >
              About Me
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-4 lg:left-auto flex items-center gap-3">
          <button
            className={`w-3 h-3 rounded-full transition-colors ${currentSlide === 0 ? "bg-white" : "bg-white/30"}`}
            onClick={() => setCurrentSlide(0)}
          ></button>
          <button
            className={`w-3 h-3 rounded-full transition-colors ${currentSlide === 1 ? "bg-white" : "bg-white/30"}`}
            onClick={() => setCurrentSlide(1)}
          ></button>
          <button
            className={`w-3 h-3 rounded-full transition-colors ${currentSlide === 2 ? "bg-white" : "bg-white/30"}`}
            onClick={() => setCurrentSlide(2)}
          ></button>
        </div>
      </div>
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
    <section className="bg-cream py-12 lg:py-16 relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-32 opacity-10">
        <svg viewBox="0 0 100 200" className="w-full h-full text-brown">
          <path
            d="M-20,100 Q30,50 20,0 Q60,50 40,100 Q60,150 20,200 Q30,150 -20,100"
            fill="currentColor"
          />
        </svg>
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-32 opacity-10">
        <svg
          viewBox="0 0 100 200"
          className="w-full h-full text-brown transform rotate-180"
        >
          <path
            d="M-20,100 Q30,50 20,0 Q60,50 40,100 Q60,150 20,200 Q30,150 -20,100"
            fill="currentColor"
          />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`flex items-center gap-4 lg:gap-6 py-4 lg:py-0 ${index < stats.length - 1 ? "lg:border-r lg:border-brown/20" : ""} ${index < 2 ? "border-b lg:border-b-0 border-brown/20" : ""} lg:px-8 first:lg:pl-0 last:lg:pr-0`}
              data-testid={`stat-${index}`}
            >
              <div className="text-brown flex-shrink-0">{stat.icon}</div>
              <div className="relative">
                {index > 0 && (
                  <div className="hidden lg:block absolute -left-8 top-0 w-1.5 h-1.5 rounded-full bg-brown"></div>
                )}
                <p className="font-display text-3xl lg:text-4xl xl:text-5xl text-brown">
                  {stat.number}
                </p>
                <p className="text-brown/70 uppercase tracking-wider text-xs lg:text-sm">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src={therapySessionImg}
              alt="Therapy session"
              className="rounded-2xl w-full h-auto shadow-lg"
              data-testid="img-about"
            />
            <div className="absolute -bottom-6 -right-6 bg-brown text-white p-6 rounded-2xl max-w-[200px]">
              <p className="font-display text-3xl mb-1">6+</p>
              <p className="text-sm text-white/80">Years of Experience</p>
            </div>
          </div>
          <div>
            <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">
              About Us
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 text-foreground">
              I'm Avanya Singh –<br />
              <span className="text-brown">Expert Psychologist</span> from
              <br />
              Indore.
            </h2>
            <div className="relative pl-6 border-l-2 border-brown mb-8">
              <p className="text-muted-foreground text-lg italic">
                "Helping individuals and families overcome challenges and
                achieve emotional wellness through compassionate, evidence-based
                therapy."
              </p>
            </div>
            <p className="text-muted-foreground mb-6">
              With over 6 years of experience in clinical psychology, I
              specialize in helping individuals, couples, and families navigate
              life's challenges. My approach combines cognitive-behavioral
              therapy with mindfulness techniques to create lasting positive
              change.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-brown/10 flex items-center justify-center">
                  <Check size={14} className="text-brown" />
                </div>
                <span className="text-sm">Licensed Psychologist</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-brown/10 flex items-center justify-center">
                  <Check size={14} className="text-brown" />
                </div>
                <span className="text-sm">Evidence-Based Therapy</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-brown/10 flex items-center justify-center">
                  <Check size={14} className="text-brown" />
                </div>
                <span className="text-sm">Confidential Sessions</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-brown/10 flex items-center justify-center">
                  <Check size={14} className="text-brown" />
                </div>
                <span className="text-sm">Online & In-Person</span>
              </div>
            </div>
            <button
              className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2"
              data-testid="button-learn-more"
            >
              Learn More <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      title: "Personal & Individual therapy sessions.",
      description:
        "One-on-one therapy sessions tailored to your unique needs and goals.",
      image: relaxedWomanImg,
    },
    {
      title: "Get 30 Minutes Complimentary Consultation.",
      description:
        "Start your journey with a free consultation to discuss your needs.",
      image: supportiveTherapyImg,
    },
  ];

  return (
    <section id="services" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              data-testid={`service-card-${index}`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="font-display text-2xl mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">
                  {service.description}
                </p>
                <a
                  href="#"
                  className="text-brown font-medium inline-flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Read More <ChevronRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inspiration() {
  const lessons = [
    {
      icon: "🧠",
      title: "Cognitive Therapy",
      description: "Change negative thought patterns for better mental health.",
    },
    {
      icon: "💬",
      title: "Talk Therapy",
      description: "Express yourself in a safe, non-judgmental environment.",
    },
    {
      icon: "🤝",
      title: "Couples Counseling",
      description: "Strengthen your relationship through better communication.",
    },
    {
      icon: "👨‍👩‍👧",
      title: "Family Therapy",
      description: "Build healthier family dynamics and resolve conflicts.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">
            Our Approach
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
            Magical & Inspirational lessons
            <br />
            <span className="text-brown">for people seeking help.</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {lessons.map((lesson, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl bg-cream hover:bg-cream-dark transition-colors group"
              data-testid={`lesson-card-${index}`}
            >
              <div className="text-4xl mb-4">{lesson.icon}</div>
              <h3 className="font-display text-xl mb-3">{lesson.title}</h3>
              <p className="text-muted-foreground text-sm">
                {lesson.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Appointment() {
  return (
    <section className="py-10 bg-[#17773c]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <p className="text-white font-medium mb-4 tracking-wide uppercase text-sm">
              Open for Appointments
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
              Benefits of psychological
              <br />
              therapy by an expert.
            </h2>
            <p className="text-white/70 mb-8">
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
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-brown flex items-center justify-center">
                    <Check size={14} className="text-white" />
                  </div>
                  <span className="text-white/90">{benefit}</span>
                </div>
              ))}
            </div>
            <button
              className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2"
              data-testid="button-book-session"
            >
              Book a Session <ArrowRight size={18} />
            </button>
          </div>
          <div className="relative">
            <img
              src={motherDaughterImg}
              alt="Happy family"
              className="rounded-2xl w-full h-auto shadow-lg"
              data-testid="img-appointment"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "₹1,500",
      period: "per session",
      description: "Perfect for individuals starting their journey.",
      features: [
        "50 minute session",
        "Initial assessment",
        "Personalized treatment plan",
        "Email support",
      ],
      popular: false,
    },
    {
      name: "Standard",
      price: "₹200",
      period: "per session",
      description: "Our most popular option for comprehensive care.",
      features: [
        "60 minute session",
        "Initial assessment",
        "Personalized treatment plan",
        "Priority scheduling",
        "Between-session support",
      ],
      popular: true,
    },
    {
      name: "Premium",
      price: "₹500",
      period: "monthly",
      description: "All-inclusive care for those needing intensive support.",
      features: [
        "4 sessions per month",
        "Unlimited messaging",
        "Crisis support",
        "Family session included",
        "Progress reports",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">
            Pricing Plans
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
            Simple prices, flexible options,
            <br />
            <span className="text-brown">a working budget.</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-3xl p-8 ${plan.popular ? "bg-dark-brown text-white" : "bg-white"} relative overflow-hidden transition-transform hover:-translate-y-2`}
              data-testid={`pricing-card-${index}`}
            >
              {plan.popular && (
                <div className="absolute top-4 right-4 bg-brown text-white text-xs px-3 py-1 rounded-full">
                  Popular
                </div>
              )}
              <h3 className="font-display text-2xl mb-2">{plan.name}</h3>
              <p
                className={`text-sm mb-6 ${plan.popular ? "text-white/70" : "text-muted-foreground"}`}
              >
                {plan.description}
              </p>
              <div className="mb-6">
                <span className="font-display text-5xl">{plan.price}</span>
                <span
                  className={`text-sm ${plan.popular ? "text-white/70" : "text-muted-foreground"}`}
                >
                  /{plan.period}
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full ${plan.popular ? "bg-brown" : "bg-brown/10"} flex items-center justify-center`}
                    >
                      <Check
                        size={12}
                        className={plan.popular ? "text-white" : "text-brown"}
                      />
                    </div>
                    <span
                      className={`text-sm ${plan.popular ? "text-white/90" : "text-foreground"}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-4 rounded-full font-medium transition-all ${plan.popular ? "bg-brown text-white hover:bg-brown-dark" : "border-2 border-brown text-brown hover:bg-brown hover:text-white"}`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-cream rounded-3xl p-8 lg:p-12">
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="font-display text-2xl lg:text-3xl mb-8 leading-relaxed">
                "Avanya is a life changer - having
                <br />
                magical skills for helping people
                <br />
                with their problems."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-brown/20"></div>
                <div>
                  <p className="font-semibold">Sarah Khan</p>
                  <p className="text-muted-foreground text-sm">
                    Marketing Executive
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">
              Testimonials
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 text-foreground">
              An amazing tagline for
              <br />
              <span className="text-brown">your greatness.</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Hear from our clients who have experienced transformation through
              our therapy services. Their stories inspire us to continue our
              mission of helping others.
            </p>
            <button
              className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2"
              data-testid="button-view-testimonials"
            >
              View All Testimonials <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Blog() {
  const posts = [
    {
      title: "How to Handle Stress in Daily Life",
      excerpt:
        "Learn practical techniques to manage stress and maintain balance.",
      date: "Jan 15, 2024",
      image: relaxedWomanImg,
    },
    {
      title: "Building Stronger Relationships",
      excerpt: "Tips for improving communication with your loved ones.",
      date: "Jan 10, 2024",
      image: motherDaughterImg,
    },
    {
      title: "The Power of Mindfulness",
      excerpt: "Discover how mindfulness can transform your mental health.",
      date: "Jan 5, 2024",
      image: womanWorkingImg,
    },
  ];

  return (
    <section id="blog" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">
            Our Blog
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
            Stay Motivated, read the
            <br />
            <span className="text-brown">weekly blog articles.</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
              data-testid={`blog-card-${index}`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-brown text-sm mb-2">{post.date}</p>
                <h3 className="font-display text-xl mb-3">{post.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {post.excerpt}
                </p>
                <a
                  href="#"
                  className="text-brown font-medium inline-flex items-center gap-2 hover:gap-3 transition-all text-sm"
                >
                  Read More <ChevronRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section className="bg-white">
      <div className="grid lg:grid-cols-2">
        {/* <div className="relative">
          <img 
            src={happyCoupleImg} 
            alt="Happy couple" 
            className="w-full h-full object-cover min-h-[300px] lg:min-h-[380px]"
            data-testid="img-booking"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="w-12 h-12 rounded-full bg-brown/80 flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <h3 className="font-display text-xl lg:text-2xl leading-tight">
              Submit your details to<br />
              book yourself an online<br />
              <span className="italic text-brown">consultation now.</span>
            </h3>
          </div>
        </div> */}

        <div className="bg-gradient-to-br from-white via-cream/30 to-white p-6 sm:p-8 lg:p-10 rounded-2xl shadow-xl border border-gray-100/50 mx-4 sm:mx-8 lg:mx-auto max-w-2xl my-12 lg:my-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brown/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-brown/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="text-center mb-8 relative z-10">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-brown/10 rounded-full mb-4">
              <Calendar className="w-7 h-7 text-brown" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl mb-2">Book Your Session</h3>
            <p className="text-muted-foreground text-sm">Fill in the details below to schedule your consultation</p>
          </div>
          
          <form className="space-y-5 relative z-10">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="group">
                <label className="block text-xs font-semibold text-foreground/80 mb-2 uppercase tracking-wider">
                  Full Name*
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brown transition-colors" />
                  <input
                    type="text"
                    placeholder="Enter Full Name"
                    className="w-full pl-11 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-brown focus:ring-4 focus:ring-brown/10 text-sm transition-all bg-white/80 hover:border-gray-300"
                    data-testid="input-booking-name"
                  />
                </div>
              </div>
              <div className="group">
                <label className="block text-xs font-semibold text-foreground/80 mb-2 uppercase tracking-wider">
                  Phone Number*
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brown transition-colors" />
                  <input
                    type="tel"
                    placeholder="+1 (___) - ____"
                    className="w-full pl-11 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-brown focus:ring-4 focus:ring-brown/10 text-sm transition-all bg-white/80 hover:border-gray-300"
                    data-testid="input-booking-phone"
                  />
                </div>
              </div>
            </div>
            
            <div className="group">
              <label className="block text-xs font-semibold text-foreground/80 mb-2 uppercase tracking-wider">
                Pick a Program
              </label>
              <div className="relative">
                <Heart className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brown transition-colors" />
                <select
                  className="w-full pl-11 pr-10 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-brown focus:ring-4 focus:ring-brown/10 bg-white/80 text-sm appearance-none cursor-pointer transition-all hover:border-gray-300"
                  data-testid="select-booking-program"
                >
                  <option>Dating & Relationships</option>
                  <option>Anxiety & Stress</option>
                  <option>Family Therapy</option>
                  <option>Personal Growth</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="group">
                <label className="block text-xs font-semibold text-foreground/80 mb-2 uppercase tracking-wider">
                  Booking For
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brown transition-colors" />
                  <select
                    className="w-full pl-11 pr-10 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-brown focus:ring-4 focus:ring-brown/10 bg-white/80 text-sm appearance-none cursor-pointer transition-all hover:border-gray-300"
                    data-testid="select-booking-type"
                  >
                    <option>Individual - $250</option>
                    <option>Couple - $350</option>
                    <option>Family - $450</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="group">
                <label className="block text-xs font-semibold text-foreground/80 mb-2 uppercase tracking-wider">
                  Pick a Date*
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brown transition-colors" />
                  <input
                    type="date"
                    className="w-full pl-11 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-brown focus:ring-4 focus:ring-brown/10 text-sm transition-all bg-white/80 hover:border-gray-300"
                    data-testid="input-booking-date"
                  />
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-brown to-brown-dark text-white py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-brown/25 hover:-translate-y-0.5 transition-all uppercase tracking-wider text-sm flex items-center justify-center gap-2 group"
              data-testid="button-book-online"
            >
              <span>Book Online Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <p className="text-center text-xs text-muted-foreground mt-4">
              By booking, you agree to our <a href="#" className="text-brown hover:underline">Terms</a> & <a href="#" className="text-brown hover:underline">Privacy Policy</a>
            </p>
          </form>
        </div>
      </div>

      <div className="bg-cream py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-32 opacity-10">
          <svg
            viewBox="0 0 100 200"
            className="w-full h-full text-brown transform rotate-180"
          >
            <path
              d="M-20,100 Q30,50 20,0 Q60,50 40,100 Q60,150 20,200 Q30,150 -20,100"
              fill="currentColor"
            />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <div className="flex items-start gap-4">
              <div className="text-brown flex-shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-12 h-12"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div className="relative">
                <div className="hidden md:block absolute -left-6 top-0 w-1.5 h-1.5 rounded-full bg-brown"></div>
                <h4 className="font-display text-xl mb-2">Let's Talk</h4>
                <p className="text-muted-foreground text-sm mb-1">
                  <span className="font-medium">Phone:</span> +1 921-124-9220
                </p>
                <p className="text-muted-foreground text-sm mb-3">
                  <span className="font-medium">Email:</span> hi@psychare.com
                </p>
                <a
                  href="#"
                  className="text-brown font-medium text-sm underline hover:no-underline"
                >
                  Request Quote
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-brown flex-shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-12 h-12"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="relative">
                <div className="hidden md:block absolute -left-6 top-0 w-1.5 h-1.5 rounded-full bg-brown"></div>
                <h4 className="font-display text-xl mb-2">Visiting here?</h4>
                <p className="text-muted-foreground text-sm mb-3">
                  1870 Alpaca Way Irvine,
                  <br />
                  New York, 92614. US
                </p>
                <a
                  href="#"
                  className="text-brown font-medium text-sm underline hover:no-underline"
                >
                  Get Direction
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-brown flex-shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-12 h-12"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div>
                <h4 className="font-display text-xl mb-2">My Timings</h4>
                <p className="text-muted-foreground text-sm">
                  <span className="font-medium">Mon – Fri:</span> (9 am to 6 pm)
                </p>
                <p className="text-muted-foreground text-sm">
                  <span className="font-medium">Sat:</span> (10 am to 5 pm)
                </p>
                <p className="text-muted-foreground text-sm">
                  <span className="font-medium">Sunday:</span> (Closed)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="py-20 bg-dark-brown">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">
              Newsletter
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-white leading-tight">
              Get a daily dose of motivation,
              <br />
              straight to your inbox.
            </h2>
          </div>
          <div>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-brown"
                data-testid="input-email-newsletter"
              />
              <button
                type="submit"
                className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all whitespace-nowrap"
                data-testid="button-subscribe"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-dark pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brown rounded-full flex items-center justify-center">
                <span className="text-white font-display text-xl">A</span>
              </div>
              <span className="font-display text-2xl text-white">
                Avanya Singh
              </span>
            </div>
            <p className="text-white/60 mb-6">
              Professional psychological services to help you achieve emotional
              well-being and personal growth.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brown transition-colors"
                data-testid="footer-link-facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brown transition-colors"
                data-testid="footer-link-twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brown transition-colors"
                data-testid="footer-link-instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brown transition-colors"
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
                "Pricing",
                "Blog",
                "Contact",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 hover:text-brown transition-colors"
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
                    className="text-white/60 hover:text-brown transition-colors"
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
                <MapPin size={20} className="text-brown mt-1 flex-shrink-0" />
                <span className="text-white/60">
                  Bajaj Mansion Building, Paraspar Nagar, Ring Road, Pre Conco
                  Nagar, Sudama Nagar, Indore, Madhya Pradesh – 452009, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-brown flex-shrink-0" />
                <span className="text-white/60">+91 70245 52084</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-brown flex-shrink-0" />
                <span className="text-white/60">info@psychare.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={20} className="text-brown flex-shrink-0" />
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
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Inspiration />
        <Appointment />
        <Pricing />
        <Testimonial />
        <Blog />
        <BookingSection />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
