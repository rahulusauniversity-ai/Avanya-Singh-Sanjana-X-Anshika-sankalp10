import { ArrowRight, Check, X, Sparkles, Star } from "lucide-react";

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
      gradient: "from-gray-50 to-white",
      buttonStyle: "border-2 border-brown text-brown hover:bg-brown hover:text-white",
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
      gradient: "from-brown via-brown-dark to-[#17773c]",
      buttonStyle: "bg-white text-brown hover:bg-cream",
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
      gradient: "from-gray-50 to-white",
      buttonStyle: "border-2 border-brown text-brown hover:bg-brown hover:text-white",
    },
  ];

  const faqs = [
    { q: "Do you accept insurance?", a: "Yes, we accept most major insurance providers. Please contact us to verify your coverage." },
    { q: "What is your cancellation policy?", a: "We require 24 hours notice for cancellations. Late cancellations may incur a fee." },
    { q: "Can I switch plans?", a: "Absolutely! You can upgrade or downgrade your plan at any time." },
    { q: "Do you offer sliding scale fees?", a: "Yes, we offer sliding scale fees for clients who demonstrate financial need." },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-brown/5"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-brown/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brown/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-brown" />
              <span className="text-brown font-medium text-sm">Pricing Plans</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-6">
              Simple Prices, Flexible
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brown to-[#17773c] italic">Options</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
              Transparent pricing with no hidden fees. Choose the plan that works best for your needs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-3xl p-8 ${
                  plan.popular 
                    ? `bg-gradient-to-br ${plan.gradient} text-white shadow-2xl shadow-brown/20 scale-105 z-10` 
                    : "bg-white border border-gray-200 hover:border-brown/30 hover:shadow-xl"
                } transition-all duration-300 hover:-translate-y-2`}
                data-testid={`pricing-card-${index}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white text-brown text-sm px-4 py-2 rounded-full shadow-lg font-medium">
                    <Star size={14} className="fill-current" /> Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="font-display text-2xl mb-2">{plan.name}</h3>
                  <p className={`text-sm mb-6 ${plan.popular ? "text-white/70" : "text-muted-foreground"}`}>
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-5xl">{plan.price}</span>
                    <span className={`text-sm ${plan.popular ? "text-white/70" : "text-muted-foreground"}`}>
                      /{plan.period}
                    </span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      {feature.included ? (
                        <div className={`w-6 h-6 rounded-full ${plan.popular ? "bg-white/20" : "bg-brown/10"} flex items-center justify-center`}>
                          <Check size={14} className={plan.popular ? "text-white" : "text-brown"} />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                          <X size={14} className="text-gray-400" />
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
                  className={`w-full py-4 rounded-full font-medium transition-all block text-center ${plan.buttonStyle}`}
                  data-testid={`button-plan-${index}`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-b from-cream to-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brown/20 to-transparent"></div>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-brown/10 rounded-full mb-6">
                <span className="text-brown font-medium text-sm">Special Packages</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-8">
                Couple & Family <span className="text-brown italic">Packages</span>
              </h2>
              <div className="space-y-4">
                {[
                  { name: "Couples Therapy", price: "₹3,500", desc: "75-minute session for couples working on their relationship." },
                  { name: "Family Therapy", price: "₹4,500", desc: "90-minute session for families addressing dynamics and communication." },
                  { name: "Group Therapy", price: "₹800", desc: "Per person, 90-minute group sessions on specific topics." },
                ].map((pkg, index) => (
                  <div key={index} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100 hover:border-brown/20">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-display text-xl group-hover:text-brown transition-colors">{pkg.name}</h3>
                      <span className="font-display text-2xl text-transparent bg-clip-text bg-gradient-to-r from-brown to-[#17773c]">{pkg.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">{pkg.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-brown/10 rounded-full mb-6">
                <span className="text-brown font-medium text-sm">FAQ</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-8">
                Common <span className="text-brown italic">Questions</span>
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100" data-testid={`faq-${index}`}>
                    <h3 className="font-display text-lg mb-2 group-hover:text-brown transition-colors">{faq.q}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#17773c] via-[#17773c] to-[#0d5a2a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 border border-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-60 h-60 border border-white rounded-full"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 text-white">
            Start Your Free Consultation
          </h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
            Not sure which plan is right for you? Book a free 30-minute consultation and we'll help you find the perfect fit.
          </p>
          <a
            href="/book"
            className="group bg-white text-[#17773c] px-10 py-5 rounded-full font-semibold hover:shadow-2xl hover:-translate-y-1 transition-all inline-flex items-center gap-3"
            data-testid="link-cta-book"
          >
            Book Free Consultation <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>
    </div>
  );
}
