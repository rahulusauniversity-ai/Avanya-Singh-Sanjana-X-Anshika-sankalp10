import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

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
  const [showSuccess, setShowSuccess] = useState(false);

  const createContactMutation = useMutation({
    mutationFn: async (contactData: any) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to send message");
      }
      return response.json();
    },
    onSuccess: () => {
      setShowSuccess(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "General Inquiry",
        message: "",
      });
      setTimeout(() => setShowSuccess(false), 5000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const contactData = {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
      status: "new",
    };

    createContactMutation.mutate(contactData);
  };

  return (
    <div className="min-h-screen">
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
              We're Here to
              <br />
              <span className="text-transparent bg-clip-text bg-[#17773c] italic">
                Help You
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

              {showSuccess && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <p className="text-green-800 font-medium">
                    Thank you! We've received your message and will get back to
                    you soon.
                  </p>
                </div>
              )}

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
                  disabled={createContactMutation.isPending}
                  className="group bg-[#17773c] to-[#17773c]-dark text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-[#17773c]/25 hover:-translate-y-1 transition-all inline-flex items-center gap-3 disabled:opacity-50"
                  data-testid="button-send-message"
                >
                  {createContactMutation.isPending
                    ? "Sending..."
                    : "Send Message"}{" "}
                  <Send
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
                {createContactMutation.isError && (
                  <p className="text-red-500 text-sm">
                    {createContactMutation.error.message}
                  </p>
                )}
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
                    lines: ["info@avanyasingh.com"],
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
                      "Mon – Fri: 9 am to 6 pm",
                      "Saturday: 10 am to 5 pm",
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
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#17773c] to-[#17773c]-dark flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <MapPin className="w-10 h-10 text-white" />
                </div>
                <p className="text-foreground font-display text-xl mb-2">
                  Interactive Map
                </p>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Bajaj Mansion Building, Paraspar Nagar, Ring Rd, Sudama Nagar, Indore 452009
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
