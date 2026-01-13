import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { useState } from "react";
import { SEO } from "../components/SEO";

type ContactFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `Hi! I would like to get in touch.

*Contact Details:*
- Name: ${formData.firstName} ${formData.lastName}
- Email: ${formData.email || 'Not provided'}
- Phone: ${formData.phone || 'Not provided'}
- Subject: ${formData.subject}
- Message: ${formData.message || 'No message provided'}

Looking forward to hearing from you. Thank you!`;

    const phoneNumber = "917024552084";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <div className="min-h-screen">
      <SEO 
        title="Contact Avanya Singh Clinic | Psychologist in Indore"
        description="Visit Bajaj Mansion Building, Indore or call 070245 52084 for appointments. Message us to start your healing journey today."
      />
      <section className="relative py-10 sm:py-14 lg:py-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-[#17773c]/5"></div>
        <div className="absolute top-10 right-10 sm:top-20 sm:right-20 w-48 sm:w-72 h-48 sm:h-72 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 sm:bottom-20 sm:left-20 w-64 sm:w-96 h-64 sm:h-96 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[#17773c]/10 rounded-full mb-4 sm:mb-6">
              <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#17773c]" />
              <span className="text-[#17773c] font-medium text-base sm:text-lg">Contact Us</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-1">
              Contact Avanya Singh Clinic
              <br />
              <span className="text-transparent bg-clip-text bg-[#17773c] italic">
                Psychologist in Indore
              </span>
            </h1>
            <p className="text-gray-700 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed px-2">
              Have questions or ready to start your journey? Reach out to us
              today.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 lg:py-4 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl leading-tight mb-6 sm:mb-8">
                Get in <span className="text-[#17773c] italic">Touch</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      First Name*
                    </label>
                    <input
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm transition-all group-hover:border-gray-300"
                      data-testid="input-first-name"
                      required
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Last Name*
                    </label>
                    <input
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm transition-all group-hover:border-gray-300"
                      data-testid="input-last-name"
                      required
                    />
                  </div>
                </div>
                <div className="group">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address*
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm transition-all group-hover:border-gray-300"
                    data-testid="input-email"
                    required
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm transition-all group-hover:border-gray-300"
                    data-testid="input-phone"
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Subject*
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm bg-white transition-all group-hover:border-gray-300"
                    data-testid="select-subject"
                    required
                  >
                    <option>General Inquiry</option>
                    <option>Appointment Request</option>
                    <option>Insurance Questions</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="group">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message*
                  </label>
                  <textarea
                    rows={5}
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm resize-none transition-all group-hover:border-gray-300"
                    data-testid="textarea-message"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="group bg-[#17773c] to-[#17773c]-dark text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-[#17773c]/25 hover:-translate-y-1 transition-all inline-flex items-center gap-3"
                  data-testid="button-send-message"
                >
                  Send Message{" "}
                  <Send
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </form>
            </div>

            <div>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-8">
                Contact <span className="text-[#17773c] italic">Information</span>
              </h2>
              <div className="space-y-6 mb-12">
                {[
                  {
                    icon: Phone,
                    title: "Phone",
                    lines: ["070245 52084"],
                    color: "from-emerald-500 to-teal-600",
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    lines: ["avanyasinghclinic@gmail.com"],
                    color: "from-emerald-500 to-teal-600",
                  },
                  {
                    icon: MapPin,
                    title: "Location",
                    lines: ["Bajaj Mansion Building, Paraspar Nagar,", "Ring Rd, Pre Conco Nagar, Sudama Nagar,", "Indore, Madhya Pradesh 452009"],
                    color: "from-emerald-500 to-teal-600",
                  },
                  {
                    icon: Clock,
                    title: "Office Hours",
                    lines: [
                      "Mon – Fri: 12 am to 8 pm",
                      "Saturday: 12 am to 8 pm",
                      "Sunday: Closed",
                    ],
                    color: "from-emerald-500 to-teal-600",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="group flex items-start gap-5 p-4 rounded-2xl hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg mb-1">
                        {item.title}
                      </h3>
                      {item.lines.map((line, i) => (
                        <p key={i} className="text-muted-foreground text-sm">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg mb-2 text-red-900">
                      Need Immediate Help?
                    </h3>
                    <p className="text-red-800/70 text-sm mb-4">
                      If you're experiencing a mental health crisis, please
                      contact emergency services or a crisis hotline
                      immediately.
                    </p>
                    <p className="font-bold text-red-700 text-lg">
                      Crisis Hotline: 988
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#17773c]/20 to-transparent"></div>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-4">
              Find Us <span className="text-[#17773c] italic">Here</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Visit our office for in-person consultations
            </p>
          </div>
          <div className="relative rounded-3xl overflow-hidden h-[400px] shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.6089044066726!2d75.86548507596!3d22.69399427941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd0c8a3b3e7b%3A0x3c8b5a0f9b8e1f3c!2sBajaj%20Mansion%2C%20Paraspar%20Nagar%2C%20Ring%20Rd%2C%20Sudama%20Nagar%2C%20Indore%2C%20Madhya%20Pradesh%20452009!5e0!3m2!1sen!2sin!4v1705000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Avanya Singh - Office Location"
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
