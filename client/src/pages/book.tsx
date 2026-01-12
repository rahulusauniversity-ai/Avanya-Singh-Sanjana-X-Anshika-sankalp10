import {
  Calendar,
  Clock,
  Check,
  Phone,
  Mail,
  CheckCircle,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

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
  const [, setLocation] = useLocation();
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
  const [showSuccess, setShowSuccess] = useState(false);

  const createAppointmentMutation = useMutation({
    mutationFn: async (appointmentData: any) => {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appointmentData),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create appointment");
      }
      return response.json();
    },
    onSuccess: () => {
      setShowSuccess(true);
      setTimeout(() => {
        setLocation("/");
      }, 3000);
    },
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

    const appointmentData = {
      serviceType: formData.serviceRequired,
      sessionType: formData.sessionType,
      appointmentDate: formData.preferredDate,
      appointmentTime: formData.preferredTime,
      firstName: formData.fullName.split(" ")[0] || formData.fullName,
      lastName: formData.fullName.split(" ").slice(1).join(" ") || "",
      email: formData.email,
      phone: formData.phone,
      message: formData.additionalInfo,
      status: "pending",
    };

    createAppointmentMutation.mutate(appointmentData);
  };

  const handleWhatsAppBooking = () => {
    const message = `Hi, I would like to book an appointment.\n\nName: ${formData.fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.serviceRequired}\nSession Type: ${formData.sessionType}\nPreferred Date: ${formData.preferredDate}\nPreferred Time: ${formData.preferredTime}\nAdditional Info: ${formData.additionalInfo}`;
    const whatsappUrl = `https://wa.me/917024552084?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-[#17773c]/5">
        <motion.div
          className="max-w-md mx-auto px-4 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-20 h-20 rounded-full bg-[#17773c] flex items-center justify-center mx-auto mb-6 shadow-xl">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="font-display text-3xl mb-4">Booking Confirmed!</h2>
          <p className="text-muted-foreground mb-6">
            Your appointment has been successfully booked. We'll send you a
            confirmation within 24 hours.
          </p>
          <p className="text-sm text-muted-foreground">
            Redirecting to home page...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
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
              Schedule Your
              <br />
              <span className="text-[#17773c] italic">Session Today</span>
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

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    type="submit"
                    disabled={createAppointmentMutation.isPending}
                    className="flex-1 bg-[#17773c] text-white py-4 rounded-lg font-semibold hover:bg-[#125e30] transition-all disabled:opacity-50"
                    data-testid="button-submit-booking"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {createAppointmentMutation.isPending
                      ? "Submitting..."
                      : "Book Appointment"}
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={handleWhatsAppBooking}
                    className="flex-1 bg-[#25D366] text-white py-4 rounded-lg font-semibold hover:bg-[#1fb855] transition-all flex items-center justify-center gap-2"
                    data-testid="button-whatsapp-booking"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-5 h-5"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Book via WhatsApp
                  </motion.button>
                </div>

                {createAppointmentMutation.isError && (
                  <p className="text-red-500 text-sm text-center">
                    {createAppointmentMutation.error.message}
                  </p>
                )}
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
