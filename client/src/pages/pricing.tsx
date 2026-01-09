import { ArrowRight, Check, X } from "lucide-react";

export default function PricingPage() {
  const plans = [
    {
      name: "Basic",
      price: "₹1,500",
      period: "per session",
      description: "Perfect for individuals starting their mental health journey.",
      features: [
        { text: "50 minute session", included: true },
        { text: "Initial assessment", included: true },
        { text: "Personalized treatment plan", included: true },
        { text: "Email support", included: true },
        { text: "Between-session support", included: false },
        { text: "Priority scheduling", included: false },
      ],
      popular: false,
      cta: "Get Started",
    },
    {
      name: "Standard",
      price: "₹2,500",
      period: "per session",
      description: "Our most popular option for comprehensive care.",
      features: [
        { text: "60 minute session", included: true },
        { text: "Initial assessment", included: true },
        { text: "Personalized treatment plan", included: true },
        { text: "Email & phone support", included: true },
        { text: "Between-session support", included: true },
        { text: "Priority scheduling", included: true },
      ],
      popular: true,
      cta: "Get Started",
    },
    {
      name: "Premium",
      price: "₹8,000",
      period: "monthly",
      description: "All-inclusive care for those needing intensive support.",
      features: [
        { text: "4 sessions per month", included: true },
        { text: "Unlimited messaging", included: true },
        { text: "Crisis support 24/7", included: true },
        { text: "Family session included", included: true },
        { text: "Progress reports", included: true },
        { text: "Therapy resources library", included: true },
      ],
      popular: false,
      cta: "Get Started",
    },
  ];

  const faqs = [
    {
      q: "Do you accept insurance?",
      a: "Yes, we accept most major insurance providers. Please contact us to verify your coverage before your first appointment.",
    },
    {
      q: "What is your cancellation policy?",
      a: "We require 24 hours notice for cancellations. Late cancellations or no-shows may be charged a fee.",
    },
    {
      q: "Can I switch plans?",
      a: "Absolutely! You can upgrade or downgrade your plan at any time. Just let us know your preferences.",
    },
    {
      q: "Do you offer sliding scale fees?",
      a: "Yes, we offer sliding scale fees for clients who demonstrate financial need. Please inquire during your consultation.",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-cream py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">Pricing</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-6">
              Simple Prices, Flexible
              <br />
              <span className="text-brown italic">Options</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Transparent pricing with no hidden fees. Choose the plan that works best for your needs and budget.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-8 ${plan.popular ? "bg-dark-brown text-white ring-4 ring-brown/20 scale-105" : "bg-cream"} relative overflow-hidden transition-transform hover:-translate-y-2`}
                data-testid={`pricing-card-${index}`}
              >
                {plan.popular && (
                  <div className="absolute top-4 right-4 bg-brown text-white text-xs px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="font-display text-2xl mb-2">{plan.name}</h3>
                <p className={`text-sm mb-6 ${plan.popular ? "text-white/70" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
                <div className="mb-8">
                  <span className="font-display text-5xl">{plan.price}</span>
                  <span className={`text-sm ${plan.popular ? "text-white/70" : "text-muted-foreground"}`}>
                    /{plan.period}
                  </span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      {feature.included ? (
                        <div className={`w-5 h-5 rounded-full ${plan.popular ? "bg-brown" : "bg-brown/10"} flex items-center justify-center`}>
                          <Check size={12} className={plan.popular ? "text-white" : "text-brown"} />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center">
                          <X size={12} className="text-gray-400" />
                        </div>
                      )}
                      <span className={`text-sm ${!feature.included ? "text-gray-400 line-through" : plan.popular ? "text-white/90" : "text-foreground"}`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="/book"
                  className={`w-full py-4 rounded-full font-medium transition-all block text-center ${
                    plan.popular
                      ? "bg-brown text-white hover:bg-brown-dark"
                      : "border-2 border-brown text-brown hover:bg-brown hover:text-white"
                  }`}
                  data-testid={`button-plan-${index}`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">Special Packages</p>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6">
                Couple & Family Packages
              </h2>
              <p className="text-muted-foreground mb-8">
                We offer special pricing for couples and families who want to work on their relationships together.
              </p>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-display text-xl">Couples Therapy</h3>
                    <span className="font-display text-xl text-brown">₹3,500</span>
                  </div>
                  <p className="text-muted-foreground text-sm">75-minute session for couples working on their relationship.</p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-display text-xl">Family Therapy</h3>
                    <span className="font-display text-xl text-brown">₹4,500</span>
                  </div>
                  <p className="text-muted-foreground text-sm">90-minute session for families addressing dynamics and communication.</p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-display text-xl">Group Therapy</h3>
                    <span className="font-display text-xl text-brown">₹800</span>
                  </div>
                  <p className="text-muted-foreground text-sm">Per person, 90-minute group sessions on specific topics.</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">FAQ</p>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6">
                Common Questions
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-white rounded-xl p-6" data-testid={`faq-${index}`}>
                    <h3 className="font-display text-lg mb-2">{faq.q}</h3>
                    <p className="text-muted-foreground text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#17773c]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6 text-white">
            Start Your Free Consultation
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Not sure which plan is right for you? Book a free 30-minute consultation and we'll help you find the perfect fit.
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
