import { useParams } from "wouter";
import { ArrowRight, Check, Heart, Users, User, ArrowLeft, Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { SEO } from "../components/SEO";

const WHATSAPP_NUMBER = "917024552084";

const whatsappMessages: Record<string, string> = {
  depression: "Hi! I'm interested in Depression Therapy services. Could you please provide more information about your approach and availability?",
  anxiety: "Hi! I'm struggling with anxiety and would like to learn more about your Anxiety Treatment services. Can we schedule a consultation?",
  trauma: "Hi! I'm looking for help with trauma and PTSD. Could you tell me more about your trauma therapy approach?",
  relationship: "Hi! I'm interested in Relationship Counseling. Could you share details about couples/relationship therapy sessions?",
  individual: "Hi! I'd like to book an Individual Therapy session. Please share your availability and session details.",
  family: "Hi! I'm interested in Family Therapy services. Could you provide information about family counseling sessions?",
};

const serviceData: Record<string, {
  name: string;
  description: string;
  longDescription: string;
  benefits: string[];
  approach: string[];
  icon: typeof Heart;
}> = {
  depression: {
    name: "Depression Therapy",
    description: "Comprehensive treatment for mood disorders and depressive episodes with personalized care.",
    longDescription: "Depression is more than just feeling sad. It's a complex mental health condition that affects how you think, feel, and handle daily activities. Our depression therapy provides a safe, supportive environment where you can explore your feelings, understand the root causes of your depression, and develop effective coping strategies.",
    benefits: [
      "Reduced symptoms of sadness and hopelessness",
      "Improved sleep patterns and energy levels",
      "Better concentration and decision-making abilities",
      "Enhanced relationships and social connections",
      "Developed healthy coping mechanisms",
      "Restored sense of purpose and enjoyment"
    ],
    approach: [
      "Cognitive Behavioral Therapy (CBT) to identify and change negative thought patterns",
      "Mindfulness-based techniques for emotional regulation",
      "Behavioral activation to increase positive activities",
      "Interpersonal therapy to improve relationships",
      "Goal-setting and progress monitoring"
    ],
    icon: Heart,
  },
  anxiety: {
    name: "Anxiety & Stress Therapy",
    description: "Techniques to manage worry, panic, and anxious thoughts effectively.",
    longDescription: "Anxiety can feel overwhelming, but you don't have to face it alone. Our anxiety therapy helps you understand the triggers and patterns of your anxiety, teaching you practical techniques to manage symptoms and regain control of your life.",
    benefits: [
      "Reduced frequency and intensity of panic attacks",
      "Better stress management skills",
      "Improved sleep quality",
      "Enhanced ability to handle uncertainty",
      "Decreased avoidance behaviors",
      "Greater confidence in challenging situations"
    ],
    approach: [
      "Exposure therapy for specific fears and phobias",
      "Relaxation and breathing techniques",
      "Cognitive restructuring for anxious thoughts",
      "Stress inoculation training",
      "Mindfulness and grounding exercises"
    ],
    icon: Heart,
  },
  trauma: {
    name: "Trauma Recovery",
    description: "Process and heal from traumatic events with specialized care and support.",
    longDescription: "Trauma can have a lasting impact on your mental, emotional, and physical well-being. Our trauma recovery therapy provides a safe space to process difficult experiences, helping you work through pain and build resilience for the future.",
    benefits: [
      "Reduced intrusive memories and flashbacks",
      "Decreased anxiety and hypervigilance",
      "Improved emotional regulation",
      "Restored sense of safety and trust",
      "Better sleep and reduced nightmares",
      "Reconnection with yourself and others"
    ],
    approach: [
      "Trauma-focused cognitive behavioral therapy",
      "EMDR (Eye Movement Desensitization and Reprocessing)",
      "Somatic experiencing techniques",
      "Narrative therapy to reframe your story",
      "Building safety and stabilization skills"
    ],
    icon: Heart,
  },
  relationship: {
    name: "Relationship Counseling",
    description: "Build stronger connections and resolve conflicts in relationships.",
    longDescription: "Healthy relationships are essential for our well-being, but they require effort and understanding. Our relationship counseling helps couples and individuals improve communication, resolve conflicts, and build deeper, more fulfilling connections.",
    benefits: [
      "Improved communication skills",
      "Better conflict resolution abilities",
      "Deeper emotional intimacy",
      "Restored trust and connection",
      "Healthier relationship patterns",
      "Enhanced understanding of each other's needs"
    ],
    approach: [
      "Emotionally focused therapy (EFT)",
      "Communication skills training",
      "Attachment-based interventions",
      "Conflict resolution techniques",
      "Rebuilding trust exercises"
    ],
    icon: Users,
  },
  individual: {
    name: "Individual Therapy",
    description: "One-on-one sessions tailored to your unique needs and personal goals.",
    longDescription: "Individual therapy provides a confidential space for self-exploration and personal growth. Whether you're dealing with specific challenges or seeking overall self-improvement, our personalized approach helps you understand yourself better and make positive changes.",
    benefits: [
      "Increased self-awareness and insight",
      "Better emotional regulation",
      "Improved self-esteem and confidence",
      "Healthier coping strategies",
      "Clearer life direction and goals",
      "Enhanced overall well-being"
    ],
    approach: [
      "Person-centered therapy tailored to your needs",
      "Evidence-based techniques including CBT",
      "Exploration of thoughts, feelings, and behaviors",
      "Goal-setting and action planning",
      "Regular progress evaluation"
    ],
    icon: User,
  },
  family: {
    name: "Family Therapy",
    description: "Build healthier family dynamics and improve communication together.",
    longDescription: "Family relationships can be complex, with dynamics that have developed over years or even generations. Our family therapy helps all members understand each other better, improve communication, and work together toward a healthier, happier family unit.",
    benefits: [
      "Improved family communication",
      "Better understanding of family dynamics",
      "Resolved long-standing conflicts",
      "Stronger family bonds",
      "Healthier boundaries",
      "Enhanced support for all family members"
    ],
    approach: [
      "Structural family therapy",
      "Systemic interventions",
      "Communication skills training",
      "Boundary setting exercises",
      "Inter-generational pattern exploration"
    ],
    icon: Users,
  },
};

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const service = id ? serviceData[id] : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl mb-4">Service Not Found</h1>
          <p className="text-muted-foreground mb-8">The service you're looking for doesn't exist.</p>
          <a href="/" className="bg-[#17773c] text-white px-6 py-3 rounded-full inline-flex items-center gap-2">
            <ArrowLeft size={18} /> Back to Home
          </a>
        </div>
      </div>
    );
  }

  const IconComponent = service.icon;

  const seoTitles: Record<string, string> = {
    depression: "Depression Therapy in Indore | Avanya Singh Psychologist",
    anxiety: "Anxiety Treatment in Indore | Expert Therapist",
    trauma: "Trauma Therapy in Indore | PTSD Counseling Specialist",
    relationship: "Relationship Counseling in Indore | Couples Therapy",
    individual: "Individual Therapy in Indore | Personal Counseling",
    family: "Family Therapy in Indore | Family Counseling Services",
  };

  const seoDescriptions: Record<string, string> = {
    depression: "Get compassionate depression therapy in Indore with psychologist Avanya Singh. Evidence-based treatment near Bajaj Mansion. Book today!",
    anxiety: "Expert anxiety treatment in Indore. Learn to manage stress and panic with proven techniques. Call 070245 52084 for a session.",
    trauma: "Specialized trauma therapy and PTSD counseling in Indore. Safe, supportive healing with Avanya Singh near Ring Road.",
    relationship: "Strengthen your relationship with expert couples counseling in Indore. Improve communication and resolve conflicts. Book now!",
    individual: "Personalized individual therapy in Indore for personal growth and mental wellness. Schedule with Avanya Singh today.",
    family: "Professional family therapy in Indore to improve dynamics and communication. Expert family counseling near Paraspar Nagar.",
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title={id ? seoTitles[id] || `${service.name} in Indore | Avanya Singh` : "Therapy Services in Indore"}
        description={id ? seoDescriptions[id] || service.description : "Expert therapy services in Indore with Avanya Singh."}
      />
      <section className="relative py-32 lg:py-40 bg-[#17773c] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 border border-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 border border-white rounded-full"></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <a 
              href="/" 
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft size={18} /> Back to Home
            </a>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                <IconComponent className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              {service.name} <span className="text-white/90">in Indore</span>
            </h1>
            <p className="text-white/90 text-xl max-w-2xl leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl mb-6 text-foreground">
                About This Service
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                {service.longDescription}
              </p>
              <motion.a
                href="/book"
                className="bg-[#17773c] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#125e30] transition-all hover:shadow-xl inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book a Session <ArrowRight size={18} />
              </motion.a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display text-2xl mb-6 text-foreground">
                Benefits You'll Experience
              </h3>
              <div className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-6 h-6 rounded-full bg-[#17773c]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={14} className="text-[#17773c]" />
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl mb-4 text-foreground">
              Our <span className="text-[#17773c]">Approach</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We use evidence-based techniques tailored to your unique needs and goals.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.approach.map((item, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#17773c] flex items-center justify-center mb-4 text-white font-bold">
                  {index + 1}
                </div>
                <p className="text-foreground leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#17773c]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Take the first step toward better mental health. Book a session today and let us help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
              <motion.a
                href="/book"
                className="bg-white text-[#17773c] px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-all hover:shadow-xl inline-flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book a Session <ArrowRight size={18} />
              </motion.a>
              <motion.a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(id ? whatsappMessages[id] || whatsappMessages.individual : whatsappMessages.individual)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#20bd5a] transition-all hover:shadow-xl inline-flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle size={18} /> WhatsApp Us
              </motion.a>
              <motion.a
                href="tel:+917024552084"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#17773c] transition-all inline-flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone size={18} /> Call Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
