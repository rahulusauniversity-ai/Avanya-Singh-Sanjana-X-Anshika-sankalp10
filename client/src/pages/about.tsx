import { ArrowRight, Check, Heart, Users, Award, Clock } from "lucide-react";

import therapistImg from "@assets/image_1767950762197.png";
import relaxedWomanImg from "@assets/generated_images/relaxed_happy_woman.png";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-cream py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">About Us</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-6">
              Your Mental Health is
              <br />
              <span className="text-brown italic">Our Priority</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              We're dedicated to providing compassionate, evidence-based therapy to help you navigate life's challenges and achieve lasting well-being.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={therapistImg}
                alt="Dr. Avanya - Lead Therapist"
                className="rounded-2xl w-full shadow-lg"
                data-testid="img-therapist-about"
              />
              <div className="absolute -bottom-6 -right-6 bg-brown text-white p-6 rounded-2xl shadow-lg hidden md:block">
                <p className="font-display text-3xl">15+</p>
                <p className="text-sm text-white/80">Years Experience</p>
              </div>
            </div>
            <div>
              <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">Meet Our Founder</p>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6">
                Dr. Avanya Sharma
              </h2>
              <p className="text-muted-foreground mb-6">
                Dr. Avanya is a licensed clinical psychologist with over 15 years of experience in helping individuals, couples, and families overcome mental health challenges. She holds a Ph.D. in Clinical Psychology from Columbia University.
              </p>
              <p className="text-muted-foreground mb-8">
                Her approach combines cognitive-behavioral therapy, mindfulness practices, and person-centered care to create a warm, supportive environment where clients feel safe to explore their thoughts and emotions.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Ph.D. Clinical Psychology, Columbia University",
                  "Licensed Clinical Psychologist (LCP)",
                  "Certified Trauma Specialist",
                  "Member, American Psychological Association",
                ].map((credential, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-brown/10 flex items-center justify-center">
                      <Check size={12} className="text-brown" />
                    </div>
                    <span className="text-sm">{credential}</span>
                  </div>
                ))}
              </div>
              <a
                href="/book"
                className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2"
                data-testid="link-book-session"
              >
                Book a Session <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-4">
              Our <span className="text-brown">Values</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do at Psychare.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "Compassion", desc: "We approach every client with empathy and understanding." },
              { icon: Users, title: "Inclusivity", desc: "We welcome clients from all backgrounds and identities." },
              { icon: Award, title: "Excellence", desc: "We maintain the highest standards in clinical practice." },
              { icon: Clock, title: "Commitment", desc: "We're dedicated to your long-term mental wellness." },
            ].map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center hover:shadow-md transition-shadow" data-testid={`value-card-${index}`}>
                <div className="w-12 h-12 rounded-full bg-brown/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-brown" />
                </div>
                <h3 className="font-display text-xl mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">Our Story</p>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6">
                A Journey of Healing
              </h2>
              <p className="text-muted-foreground mb-6">
                Psychare was founded in 2010 with a simple mission: to make quality mental health care accessible to everyone. What started as a small private practice has grown into a comprehensive mental wellness center serving thousands of clients.
              </p>
              <p className="text-muted-foreground mb-6">
                We've helped over 5,000 individuals and families navigate their mental health journeys, from managing everyday stress to overcoming trauma and building stronger relationships.
              </p>
              <p className="text-muted-foreground">
                Today, we continue to expand our services and embrace new therapeutic approaches while maintaining the personalized, compassionate care that has always been at the heart of Psychare.
              </p>
            </div>
            <div className="relative">
              <img
                src={relaxedWomanImg}
                alt="Mental wellness journey"
                className="rounded-2xl w-full shadow-lg"
                data-testid="img-story"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#17773c]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6 text-white">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Take the first step towards better mental health. Schedule a free consultation to discuss your needs and learn how we can help.
          </p>
          <a
            href="/book"
            className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2"
            data-testid="link-cta-book"
          >
            Book Free Consultation <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
