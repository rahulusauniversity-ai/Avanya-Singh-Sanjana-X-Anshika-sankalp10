import { ArrowRight, Heart, Brain, Users, Sparkles } from "lucide-react";

import therapyImg from "@assets/image_1767950762197.png";

export default function ServicesPage() {
  const mentalHealthConditions = [
    { name: "Depression", desc: "Comprehensive treatment for mood disorders and depressive episodes." },
    { name: "Anxiety & Overthinking", desc: "Techniques to manage worry, panic, and anxious thoughts." },
    { name: "Emotional Outbursts", desc: "Learn to regulate emotions and respond calmly to triggers." },
    { name: "Stress Management", desc: "Build resilience and healthy coping mechanisms for daily stress." },
    { name: "Trauma & Past Experiences", desc: "Process and heal from traumatic events with specialized care." },
    { name: "Relationship Issues", desc: "Navigate challenges in romantic, family, and social relationships." },
    { name: "Postpartum Depression & Psychosis", desc: "Support for new parents experiencing mental health challenges." },
    { name: "Self-harm Recovery Support", desc: "Safe, compassionate care for those struggling with self-harm." },
  ];

  const counsellingServices = [
    { name: "Psychological Counselling", desc: "Professional guidance for mental and emotional well-being." },
    { name: "Psychology Counselling", desc: "Evidence-based approaches to understand and improve mental health." },
    { name: "Individual Therapy", desc: "One-on-one sessions tailored to your unique needs and goals." },
    { name: "Emotional Support Therapy", desc: "A safe space to express and process difficult emotions." },
    { name: "Hypnotherapy", desc: "Therapeutic hypnosis for habit change and trauma resolution." },
    { name: "Youth & Adult Counselling", desc: "Age-appropriate therapy for teens, young adults, and adults." },
    { name: "LGBTQ+ Affirmative Therapy", desc: "Inclusive, affirming care for the LGBTQ+ community." },
  ];

  const therapyApproaches = [
    { icon: Brain, title: "Cognitive Behavioral Therapy (CBT)", desc: "Change negative thought patterns and behaviors through structured techniques." },
    { icon: Heart, title: "Mindfulness-Based Therapy", desc: "Cultivate present-moment awareness to reduce stress and anxiety." },
    { icon: Users, title: "Family Systems Therapy", desc: "Address family dynamics and improve communication patterns." },
    { icon: Sparkles, title: "EMDR Therapy", desc: "Process and heal from trauma using eye movement desensitization." },
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-cream py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">Our Services</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-6">
              Comprehensive Mental
              <br />
              <span className="text-brown italic">Health Care</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              We offer a wide range of evidence-based therapeutic services to support your mental health journey.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-4">
              Mental Health <span className="text-brown">Conditions We Treat</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our experienced therapists are trained to help with a wide range of mental health challenges.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mentalHealthConditions.map((condition, index) => (
              <div
                key={index}
                className="bg-cream rounded-xl p-5 hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer group"
                data-testid={`condition-card-${index}`}
              >
                <div className="w-10 h-10 rounded-full bg-brown/10 flex items-center justify-center mb-4 group-hover:bg-brown group-hover:text-white transition-colors">
                  <Heart className="w-5 h-5 text-brown group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display text-lg mb-2">{condition.name}</h3>
                <p className="text-muted-foreground text-sm">{condition.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-4">
              Counselling & <span className="text-brown">Therapy Services</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our therapeutic services are designed to meet you where you are in your mental health journey.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {counsellingServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer group"
                data-testid={`service-card-${index}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brown/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brown transition-colors">
                    <Users className="w-5 h-5 text-brown group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg mb-2">{service.name}</h3>
                    <p className="text-muted-foreground text-sm">{service.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">Our Approach</p>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6">
                Evidence-Based Therapeutic Methods
              </h2>
              <p className="text-muted-foreground mb-8">
                We use scientifically-proven therapeutic approaches tailored to your specific needs and goals. Our therapists are trained in multiple modalities to provide the most effective care.
              </p>
              <div className="space-y-6">
                {therapyApproaches.map((approach, index) => (
                  <div key={index} className="flex items-start gap-4" data-testid={`approach-${index}`}>
                    <div className="w-12 h-12 rounded-full bg-brown/10 flex items-center justify-center flex-shrink-0">
                      <approach.icon className="w-6 h-6 text-brown" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg mb-1">{approach.title}</h3>
                      <p className="text-muted-foreground text-sm">{approach.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src={therapyImg}
                alt="Therapy session"
                className="rounded-2xl w-full shadow-lg"
                data-testid="img-therapy-approach"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#17773c]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6 text-white">
            Not Sure Which Service Is Right for You?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Schedule a free 30-minute consultation and our team will help you find the best approach for your needs.
          </p>
          <a
            href="/book"
            className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2"
            data-testid="link-cta-consultation"
          >
            Book Free Consultation <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
