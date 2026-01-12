import {
  ArrowRight,
  Check,
  Heart,
  Users,
  Award,
  Clock,
  Quote,
  Sparkles,
} from "lucide-react";

import therapistImg from "@assets/avanya.about.jpg";
import relaxedWomanImg from "@assets/generated_images/relaxed_happy_woman.png";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="relative py-14 lg:py-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-[#17773c]/5"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4  bg-[#17773c]/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-[#17773c]" />
              <span className="text-[#17773c] font-medium text-lg">
                About Us
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-2">
              Your Mental Health is
              <br />
              <span className="text-transparent bg-clip-text bg-[#17773c] italic">
                Our Priority
              </span>
            </h1>
            <p className="text-gray-900 max-w-2xl mx-auto text-lg leading-relaxed">
              We're dedicated to providing compassionate, evidence-based therapy
              to help you navigate life's challenges and achieve lasting
              well-being.
            </p>
          </div>
        </div>
      </section>

      <section className="py-4 lg:py-4 bg-white relative overflow-hidden">
        <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-[#17773c]/5 to-transparent rounded-full"></div>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#17773c]/20 to-[#17773c]/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <img
                  src={therapistImg}
                  alt="Dr. Avanya - Lead Therapist"
                  className="rounded-3xl w-140 h-150 shadow-2xl"
                  data-testid="img-therapist-about"
                />
                <div className="absolute -bottom-14 -right-8 bg-[#17773c] text-white p-8 rounded-3xl shadow-xl hidden md:block">
                  <p className="font-display text-4xl">6+</p>
                  <p className="text-sm text-white/80">Years Experience</p>
                </div>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#17773c]/10 rounded-full mb-1">
                <span className="text-[#17773c] font-medium text-lg">
                  Meet Our Founder
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
                Avanya Singh
              </h2>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                Avanya Singh is a licensed clinical psychologist with over 6
                years of experience in helping individuals, couples, and
                families overcome mental health challenges in Indore.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Her approach combines cognitive-behavioral therapy, mindfulness
                practices, and person-centered care to create a warm, supportive
                environment where clients feel safe to explore their thoughts
                and emotions.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  "Ph.D. Clinical Psychology",
                  "Licensed Psychologist",
                  "Certified Trauma Specialist",
                  "APA Member",
                ].map((credential, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl group hover:bg-[#17773c]/10 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#17773c] to-[#17773c]-dark flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-white" />
                    </div>
                    <span className="text-sm font-medium">{credential}</span>
                  </div>
                ))}
              </div>
              <a
                href="/book"
                className="group bg-gradient-to-r from-[#17773c] to-[#17773c]-dark text-white px-8 py-4 rounded-full font-medium hover:shadow-xl hover:shadow-[#17773c]/25 hover:-translate-y-1 transition-all inline-flex items-center gap-2"
                data-testid="link-book-session"
              >
                Book a Session{" "}
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#17773c]/20 to-transparent"></div>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-[#17773c]">
                Values
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              These core values guide everything we do at Psychare.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Heart,
                title: "Compassion",
                desc: "We approach every client with empathy and understanding.",
                color: "from-emerald-500 to-teal-600",
              },
              {
                icon: Users,
                title: "Inclusivity",
                desc: "We welcome clients from all backgrounds and identities.",
                color: "from-emerald-500 to-teal-600",
              },
              {
                icon: Award,
                title: "Excellence",
                desc: "We maintain the highest standards in clinical practice.",
                color: "from-emerald-500 to-teal-600",
              },
              {
                icon: Clock,
                title: "Commitment",
                desc: "We're dedicated to your long-term mental wellness.",
                color: "from-emerald-500 to-teal-600",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                data-testid={`value-card-${index}`}
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display text-xl mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-4 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#17773c]/10 rounded-full mb-6">
                <span className="text-[#17773c] font-medium text-sm">
                  Our Story
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
                A Journey of{" "}
                <span className="text-[#17773c] italic">Healing</span>
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Psychare was founded in 2010 with a simple mission: to make
                  quality mental health care accessible to everyone.
                </p>
                <p>
                  What started as a small private practice has grown into a
                  comprehensive mental wellness center serving thousands of
                  clients across the globe.
                </p>
                <div className="bg-gray-50 rounded-2xl p-6 border-l-4 border-[#17773c]">
                  <Quote className="w-8 h-8 text-[#17773c]/30 mb-3" />
                  <p className="font-display text-xl text-foreground italic">
                    "We've helped over 5,000 individuals and families navigate
                    their mental health journeys."
                  </p>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#17773c]/20 to-[#17773c]/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img
                src={relaxedWomanImg}
                alt="Mental wellness journey"
                className="rounded-3xl w-full shadow-2xl relative"
                data-testid="img-story"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#17773c] via-[#17773c] to-[#0d5a2a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 border border-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-60 h-60 border border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white rounded-full"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 text-white">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
            Take the first step towards better mental health. Schedule a free
            consultation to discuss your needs and learn how we can help.
          </p>
          <a
            href="/book"
            className="group bg-white text-[#17773c] px-10 py-5 rounded-full font-semibold hover:shadow-2xl hover:-translate-y-1 transition-all inline-flex items-center gap-3"
            data-testid="link-cta-book"
          >
            Book Free Consultation{" "}
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>
      </section>
    </div>
  );
}
