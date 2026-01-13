import {
  Calendar,
  Clock,
  Phone,
  CheckCircle,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { SEO } from "../components/SEO";

type BookingFormData = {
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  sessionType: string;
  preferredDate: string;
  preferredTime: string;
  additionalInfo: string;
};

export default function BookPage() {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: "",
    phone: "",
    email: "",
    serviceRequired: "",
    sessionType: "",
    preferredDate: "",
    preferredTime: "",
    additionalInfo: "",
  });

  const services = [
    "Individual Therapy",
    "Couples Counseling",
    "Family Therapy",
    "Teen Counseling",
    "Anxiety Treatment",
    "Depression Treatment",
    "Trauma Therapy",
    "Stress Management",
  ];

  const sessionTypes = [
    "Individual Session",
    "Couple Session",
    "Family Session",
    "Online Session",
  ];

  const timeSlots = [
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedDate = formData.preferredDate 
      ? new Date(formData.preferredDate).toLocaleDateString('en-IN', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })
      : 'Not specified';

    const message = `Hi! I would like to book an appointment.

*Appointment Details:*
- Name: ${formData.fullName || 'Not provided'}
- Phone: ${formData.phone || 'Not provided'}
- Email: ${formData.email || 'Not provided'}
- Service: ${formData.serviceRequired || 'Not specified'}
- Session Type: ${formData.sessionType || 'Not specified'}
- Preferred Date: ${formattedDate}
- Preferred Time: ${formData.preferredTime || 'Not specified'}
${formData.additionalInfo ? `- Additional Info: ${formData.additionalInfo}` : ''}

Please confirm my appointment. Thank you!`;

    const phoneNumber = "917024552084";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Book Therapy Appointment | Indore Psychologist"
        description="Secure your counseling slot in Indore near Ring Road. Submit the booking form or call 070245 52084 for personalized support."
      />
      <section className="relative py-12 sm:py-16 lg:py-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-[#17773c]/5"></div>
        <div className="absolute top-10 right-10 sm:top-20 sm:right-20 w-48 sm:w-72 h-48 sm:h-72 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 sm:bottom-20 sm:left-20 w-64 sm:w-96 h-64 sm:h-96 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[#17773c]/10 rounded-full mb-4 sm:mb-6">
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#17773c]" />
              <span className="text-[#17773c] font-medium text-xs sm:text-sm">
                Book Appointment
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-4 sm:mb-6">
              Book Therapy Session
              <br />
              <span className="text-[#17773c] italic">in Indore</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed px-4">
              Take the first step towards better mental health. Book your
              appointment in just a few clicks.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 sm:py-12 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
            <motion.div
              className="lg:col-span-2 order-2 lg:order-1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="font-display text-xl sm:text-2xl md:text-3xl mb-6 sm:mb-8">
                Fill in Your <span className="text-[#17773c]">Details</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] focus:ring-2 focus:ring-[#17773c]/10 text-sm bg-white"
                      data-testid="input-full-name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 9876543210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] focus:ring-2 focus:ring-[#17773c]/10 text-sm bg-white"
                      data-testid="input-phone"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] focus:ring-2 focus:ring-[#17773c]/10 text-sm bg-white"
                    data-testid="input-email"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Service Required <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={formData.serviceRequired}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            serviceRequired: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] focus:ring-2 focus:ring-[#17773c]/10 text-sm bg-white appearance-none cursor-pointer pr-10"
                        data-testid="select-service"
                        required
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Session Type <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={formData.sessionType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            sessionType: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] focus:ring-2 focus:ring-[#17773c]/10 text-sm bg-white appearance-none cursor-pointer pr-10"
                        data-testid="select-session-type"
                        required
                      >
                        <option value="">Select session type</option>
                        {sessionTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Preferred Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          preferredDate: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] focus:ring-2 focus:ring-[#17773c]/10 text-sm bg-white"
                      data-testid="input-date"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Preferred Time (Optional)
                    </label>
                    <div className="relative">
                      <select
                        value={formData.preferredTime}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            preferredTime: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] focus:ring-2 focus:ring-[#17773c]/10 text-sm bg-white appearance-none cursor-pointer pr-10"
                        data-testid="select-time"
                      >
                        <option value="">Select preferred time</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Additional Information (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Briefly describe your concerns or any specific requirements..."
                    value={formData.additionalInfo}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        additionalInfo: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#17773c] focus:ring-2 focus:ring-[#17773c]/10 text-sm bg-white resize-none"
                    data-testid="textarea-info"
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-[#17773c] text-white py-4 rounded-lg font-semibold hover:bg-[#125e30] transition-all"
                  data-testid="button-submit-booking"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Appointment
                </motion.button>
              </form>
            </motion.div>

            <motion.div
              className="lg:col-span-1 order-1 lg:order-2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="font-display text-xl sm:text-2xl md:text-3xl mb-6 sm:mb-8">
                Quick <span className="text-[#17773c]">Contact</span>
              </h2>

              <div className="bg-[#17773c] rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 text-white">
                <h3 className="font-display text-xl mb-2">Prefer to Call?</h3>
                <p className="text-white/80 text-sm mb-4">
                  For immediate assistance or to book your appointment directly,
                  call or WhatsApp us.
                </p>
                <a
                  href="tel:+917024552084"
                  className="flex items-center justify-center gap-3 bg-white text-[#17773c] py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-all"
                  data-testid="link-call"
                >
                  <Phone className="w-5 h-5" />
                  +91 7024552084
                </a>
              </div>

              <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#17773c]" />
                  <h3 className="font-display text-base sm:text-lg">Clinic Hours</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Monday - Friday
                    </span>
                    <span className="font-medium">12:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-medium">12:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-medium">By Appointment</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#17773c]" />
                  <h3 className="font-display text-base sm:text-lg">What to Expect</h3>
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#17773c] flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      Confirmation within 24 hours
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#17773c] flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      Initial session: 60-90 minutes
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#17773c] flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      Completely confidential
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#17773c] flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      Personalized treatment plan
                    </span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
