import {
  ArrowRight,
  Heart,
  Brain,
  Users,
  Sparkles,
  Zap,
  Shield,
  Leaf,
  Sun,
} from "lucide-react";
import { SEO } from "../components/SEO";

import therapyImg from "@assets/image_1767950762197.png";

export default function ServicesPage() {
  const mentalHealthConditions = [
    {
      name: "Depression",
      desc: "Comprehensive treatment for mood disorders and depressive episodes.",
      icon: Heart,
    },
    {
      name: "Anxiety & Overthinking",
      desc: "Techniques to manage worry, panic, and anxious thoughts.",
      icon: Brain,
    },
    {
      name: "Emotional Outbursts",
      desc: "Learn to regulate emotions and respond calmly to triggers.",
      icon: Zap,
    },
    {
      name: "Stress Management",
      desc: "Build resilience and healthy coping mechanisms for daily stress.",
      icon: Shield,
    },
    {
      name: "Trauma & Past Experiences",
      desc: "Process and heal from traumatic events with specialized care.",
      icon: Leaf,
    },
    {
      name: "Relationship Issues",
      desc: "Navigate challenges in romantic, family, and social relationships.",
      icon: Users,
    },
    {
      name: "Postpartum Depression",
      desc: "Support for new parents experiencing mental health challenges.",
      icon: Sun,
    },
    {
      name: "Self-harm Recovery",
      desc: "Safe, compassionate care for those struggling with self-harm.",
      icon: Heart,
    },
  ];

  const counsellingServices = [
    {
      name: "Psychological Counselling",
      desc: "Professional guidance for mental and emotional well-being.",
    },
    {
      name: "Individual Therapy",
      desc: "One-on-one sessions tailored to your unique needs and goals.",
    },
    {
      name: "Emotional Support Therapy",
      desc: "A safe space to express and process difficult emotions.",
    },
    {
      name: "Hypnotherapy",
      desc: "Therapeutic hypnosis for habit change and trauma resolution.",
    },
    {
      name: "Youth & Adult Counselling",
      desc: "Age-appropriate therapy for teens, young adults, and adults.",
    },
    {
      name: "LGBTQ+ Affirmative Therapy",
      desc: "Inclusive, affirming care for the LGBTQ+ community.",
    },
  ];

  const therapyApproaches = [
    {
      icon: Brain,
      title: "Cognitive Behavioral Therapy",
      desc: "Change negative thought patterns through structured techniques.",
      color: "from-violet-500 to-purple-600",
    },
    {
      icon: Heart,
      title: "Mindfulness-Based Therapy",
      desc: "Cultivate present-moment awareness to reduce stress.",
      color: "from-rose-500 to-pink-600",
    },
    {
      icon: Users,
      title: "Family Systems Therapy",
      desc: "Address family dynamics and improve communication.",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: Sparkles,
      title: "EMDR Therapy",
      desc: "Process trauma using eye movement desensitization.",
      color: "from-amber-500 to-orange-600",
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO 
        title="Therapy & Counseling Services | Indore Psychologist"
        description="Explore expert therapy services in Paraspar Nagar, Indore—from anxiety care to couples counseling. Call 070245 52084 to start healing now."
      />
      <section className="relative py-10 sm:py-14 lg:py-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-[#17773c]/5"></div>
        <div className="absolute top-10 right-10 w-48 sm:w-80 h-48 sm:h-80 bg-[#17773c]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-64 sm:w-96 h-64 sm:h-96 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[#17773c]/10 rounded-full mb-1">
              <Sparkles className="w-3.5 h-8 sm:w-4 sm:h-10 text-[#17773c]" />
              <span className="text-[#17773c] font-medium text-base sm:text-lg">
                Our Services
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-4 sm:mb-6">
              Therapy & Counseling Services
              <br />
              <span className="text-transparent bg-clip-text bg-[#17773c] italic">
                in Indore
              </span>
            </h1>
            <p className="text-gray-700 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed px-2">
              We offer a wide range of evidence-based therapeutic services to
              support your mental health journey.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 lg:py-10 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight mb-3 sm:mb-4">
              Mental Health{" "}
              <span className="text-transparent bg-clip-text bg-[#17773c]">
                Conditions We Treat
              </span>
            </h2>
            <p className="text-gray-900 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed px-2">
              Our experienced therapists are trained to help with a wide range
              of mental health challenges.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {mentalHealthConditions.map((condition, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-50 to-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-100 hover:border-[#17773c]/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                data-testid={`condition-card-${index}`}
              >
                <div className="absolute top-0 right-0 w-16 sm:w-24 h-16 sm:h-24 bg-[#17773c]/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-[#17773c] items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg flex items-center justify-center">
                    <condition.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <h3 className="font-display text-base sm:text-lg mb-1 sm:mb-2 group-hover:text-[#17773c] transition-colors">
                    {condition.name}
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    {condition.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-6 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#17773c]/20 to-transparent"></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight mb-3 sm:mb-4">
              Counselling &{" "}
              <span className="text-transparent bg-clip-text bg-[#17773c] to-brown">
                Therapy Services
              </span>
            </h2>
            <p className="text-gray-900 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed px-2">
              Our therapeutic services are designed to meet you where you are in
              your mental health journey.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
            {counsellingServices.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                data-testid={`service-card-${index}`}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#17773c] to-[#0d5a2a] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl mb-1 sm:mb-2 group-hover:text-[#17773c] transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-2 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-2 py-2 bg-[#17773c]/10 rounded-full -mb-4">
                <span className="text-[#17773c] font-medium text-lg">
                  Our Approach
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
                Evidence-Based{" "}
                <span className="text-[#17773c] italic">Methods</span>
              </h2>
              <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
                We use scientifically-proven therapeutic approaches tailored to
                your specific needs and goals.
              </p>
              <div className="space-y-4">
                {therapyApproaches.map((approach, index) => (
                  <div
                    key={index}
                    className="group flex items-start gap-5 p-4 rounded-2xl hover:bg-gray-50 transition-colors cursor-pointer"
                    data-testid={`approach-${index}`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl bg-[#17773c] flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <approach.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg mb-1">
                        {approach.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {approach.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#17773c]/20 to-[#17773c]/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img
                src={therapyImg}
                alt="Therapy session"
                className="rounded-3xl w-full shadow-2xl relative"
                data-testid="img-therapy-approach"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-6 bg-gradient-to-br from-[#17773c] via-[#17773c] to-[#0d5a2a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 border border-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-60 h-60 border border-white rounded-full"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 text-white">
            Not Sure Which Service Is Right?
          </h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
            Schedule a free 30-minute consultation and our team will help you
            find the best approach for your needs.
          </p>
          <a
            href="/book"
            className="group bg-white text-[#17773c] px-10 py-5 rounded-full font-semibold hover:shadow-2xl hover:-translate-y-1 transition-all inline-flex items-center gap-3"
            data-testid="link-cta-consultation"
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
