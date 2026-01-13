import { ArrowRight, Check, Sparkles, Star } from "lucide-react";
import { motion } from "framer-motion";
import { SEO } from "../components/SEO";

export default function PricingPage() {
  const plans = [
    {
      name: "Basic",
      tagline: "Individual Starter",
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
    },
    {
      name: "Standard",
      tagline: "Most Popular",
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
    },
    {
      name: "Premium",
      tagline: "Comprehensive Care",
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
    },
  ];

  const packages = [
    { name: "Couples Therapy", desc: "75-minute session for couples working on their relationship." },
    { name: "Family Therapy", desc: "90-minute session for families addressing dynamics and communication." },
    { name: "Group Therapy", desc: "Per person, 90-minute group sessions on specific topics." },
  ];

  const faqs = [
    { q: "Do you accept insurance?", a: "Yes, we accept most major insurance providers. Please contact us to verify your coverage." },
    { q: "What is your cancellation policy?", a: "We require 24 hours notice for cancellations. Late cancellations may incur a fee." },
    { q: "Can I switch plans?", a: "Absolutely! You can upgrade or downgrade your plan at any time." },
    { q: "Do you offer sliding scale fees?", a: "Yes, we offer sliding scale fees for clients who demonstrate financial need." },
  ];

  return (
    <div className="min-h-screen">
      <SEO 
        title="Therapy Packages & Fees | Indore Counseling Clinic"
        description="Review affordable therapy packages in Indore near Bajaj Mansion. Choose your plan and book a session with Avanya Singh now."
      />
      <section className="relative py-14 lg:py-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-[#17773c]/5"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#17773c]/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-[#17773c]" />
              <span className="text-[#17773c] font-medium text-lg">Our Packages</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-1">
              Therapy Packages in Indore
              <br />
              <span className="text-[#17773c] italic">Transparent Fees</span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              Choose the package that works best for your needs. Contact us for detailed pricing information.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-4 lg:py-14 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                className={`relative rounded-3xl p-8 ${
                  plan.popular 
                    ? `bg-[#17773c] text-white shadow-2xl shadow-[#17773c]/20 scale-105 z-10` 
                    : "bg-white border border-gray-200 hover:border-[#17773c]/30 hover:shadow-xl"
                } transition-all duration-300`}
                data-testid={`pricing-card-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white text-[#17773c] text-sm px-4 py-2 rounded-full shadow-lg font-medium">
                    <Star size={14} className="fill-current" /> Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="font-display text-2xl mb-2">{plan.name}</h3>
                  <p className={`text-sm ${plan.popular ? "text-white/80" : "text-[#17773c] font-medium"}`}>
                    {plan.tagline}
                  </p>
                  <p className={`text-sm mt-4 ${plan.popular ? "text-white/70" : "text-muted-foreground"}`}>
                    {plan.description}
                  </p>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full ${
                        feature.included 
                          ? (plan.popular ? "bg-white/20" : "bg-[#17773c]/10") 
                          : "bg-gray-100"
                      } flex items-center justify-center`}>
                        <Check size={14} className={
                          feature.included 
                            ? (plan.popular ? "text-white" : "text-[#17773c]")
                            : "text-gray-400"
                        } />
                      </div>
                      <span className={`text-sm ${
                        !feature.included 
                          ? "text-gray-400 line-through" 
                          : plan.popular ? "text-white/90" : "text-foreground"
                      }`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <motion.a
                  href="/book"
                  className={`w-full py-4 rounded-full font-medium transition-all block text-center ${
                    plan.popular 
                      ? "bg-white text-[#17773c] hover:bg-white/90" 
                      : "border-2 border-[#17773c] text-[#17773c] hover:bg-[#17773c] hover:text-white"
                  }`}
                  data-testid={`button-plan-${index}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact Us
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#17773c]/20 to-transparent"></div>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#17773c]/10 rounded-full mb-6">
                <span className="text-[#17773c] font-medium text-sm">Special Packages</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-8">
                Couple & Family <span className="text-[#17773c] italic">Packages</span>
              </h2>
              <div className="space-y-4">
                {packages.map((pkg, index) => (
                  <motion.div 
                    key={index} 
                    className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100 hover:border-[#17773c]/20"
                    whileHover={{ y: -4 }}
                  >
                    <h3 className="font-display text-xl group-hover:text-[#17773c] transition-colors mb-2">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm">{pkg.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#17773c]/10 rounded-full mb-6">
                <span className="text-[#17773c] font-medium text-sm">FAQ</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-8">
                Common <span className="text-[#17773c] italic">Questions</span>
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div 
                    key={index} 
                    className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100" 
                    data-testid={`faq-${index}`}
                    whileHover={{ y: -4 }}
                  >
                    <h3 className="font-display text-lg mb-2 group-hover:text-[#17773c] transition-colors">{faq.q}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#17773c] via-[#17773c] to-[#0d5a2a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 border border-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-60 h-60 border border-white rounded-full"></div>
        </div>
        <motion.div 
          className="max-w-4xl mx-auto px-4 text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 text-white">
            Start Your Free Consultation
          </h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
            Not sure which package is right for you? Book a free 30-minute consultation and we'll help you find the perfect fit.
          </p>
          <motion.a
            href="/book"
            className="group bg-white text-[#17773c] px-10 py-5 rounded-full font-semibold hover:shadow-2xl transition-all inline-flex items-center gap-3"
            data-testid="link-cta-book"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Free Consultation <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
}
