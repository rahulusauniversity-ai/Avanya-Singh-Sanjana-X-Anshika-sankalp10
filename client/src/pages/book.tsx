import { Calendar, Clock, User, Phone, Mail, Check, ChevronDown, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function BookPage() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const services = [
    "Individual Therapy",
    "Couples Therapy",
    "Family Therapy",
    "Teen Counseling",
    "Anxiety Treatment",
    "Depression Treatment",
    "Trauma Therapy",
    "Stress Management",
  ];

  const sessionTypes = [
    { type: "Individual", price: "$250", duration: "50 min" },
    { type: "Couple", price: "$350", duration: "75 min" },
    { type: "Family", price: "$450", duration: "90 min" },
  ];

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-cream py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">Book Appointment</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-6">
              Schedule Your
              <br />
              <span className="text-brown italic">Session Today</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Take the first step towards better mental health. Book your appointment in just a few clicks.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-center gap-4 mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${
                    step >= s ? "bg-brown text-white" : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {step > s ? <Check size={18} /> : s}
                </div>
                {s < 3 && (
                  <div className={`w-16 h-1 mx-2 ${step > s ? "bg-brown" : "bg-gray-200"}`}></div>
                )}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="bg-cream rounded-2xl p-8 lg:p-12">
              <h2 className="font-display text-2xl md:text-3xl mb-8 text-center">Select Your Service</h2>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {services.map((service, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedService(service)}
                    className={`p-4 rounded-xl text-left transition-all ${
                      selectedService === service
                        ? "bg-brown text-white"
                        : "bg-white hover:bg-brown/5"
                    }`}
                    data-testid={`service-option-${index}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedService === service ? "border-white" : "border-brown"
                      }`}>
                        {selectedService === service && <div className="w-2.5 h-2.5 rounded-full bg-white"></div>}
                      </div>
                      <span className="font-medium">{service}</span>
                    </div>
                  </button>
                ))}
              </div>

              <h3 className="font-display text-xl mb-4">Session Type</h3>
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {sessionTypes.map((session, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedType(session.type)}
                    className={`p-6 rounded-xl text-center transition-all ${
                      selectedType === session.type
                        ? "bg-brown text-white"
                        : "bg-white hover:bg-brown/5"
                    }`}
                    data-testid={`session-type-${index}`}
                  >
                    <p className="font-display text-xl mb-1">{session.type}</p>
                    <p className={`text-2xl font-bold ${selectedType === session.type ? "text-white" : "text-brown"}`}>
                      {session.price}
                    </p>
                    <p className={`text-sm ${selectedType === session.type ? "text-white/70" : "text-muted-foreground"}`}>
                      {session.duration}
                    </p>
                  </button>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={() => setStep(2)}
                  disabled={!selectedService || !selectedType}
                  className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="button-next-step"
                >
                  Continue <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-cream rounded-2xl p-8 lg:p-12">
              <h2 className="font-display text-2xl md:text-3xl mb-8 text-center">Choose Date & Time</h2>
              
              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="font-display text-xl mb-4">Select Date</h3>
                  <div className="bg-white rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <button className="text-brown hover:bg-brown/10 p-2 rounded-full">←</button>
                      <span className="font-medium">January 2024</span>
                      <button className="text-brown hover:bg-brown/10 p-2 rounded-full">→</button>
                    </div>
                    <div className="grid grid-cols-7 gap-2 text-center text-sm">
                      {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                        <div key={day} className="text-muted-foreground py-2">{day}</div>
                      ))}
                      {[...Array(31)].map((_, i) => (
                        <button
                          key={i}
                          className={`py-2 rounded-lg transition-colors ${
                            i === 14
                              ? "bg-brown text-white"
                              : i < 5 || i === 6 || i === 13 || i === 20 || i === 27
                              ? "text-gray-300 cursor-not-allowed"
                              : "hover:bg-brown/10"
                          }`}
                          data-testid={`date-${i + 1}`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl mb-4">Select Time</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {timeSlots.map((slot, index) => (
                      <button
                        key={index}
                        className={`p-3 rounded-xl text-center transition-all ${
                          index === 2
                            ? "bg-brown text-white"
                            : "bg-white hover:bg-brown/5"
                        }`}
                        data-testid={`time-slot-${index}`}
                      >
                        <Clock size={16} className="inline mr-2" />
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="text-brown font-medium px-6 py-3 rounded-full border border-brown hover:bg-brown hover:text-white transition-colors"
                  data-testid="button-back"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2"
                  data-testid="button-next-step-2"
                >
                  Continue <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-cream rounded-2xl p-8 lg:p-12">
              <h2 className="font-display text-2xl md:text-3xl mb-8 text-center">Your Information</h2>
              
              <form className="space-y-6 max-w-lg mx-auto mb-8">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      First Name*
                    </label>
                    <input
                      type="text"
                      placeholder="John"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brown text-sm"
                      data-testid="input-first-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Last Name*
                    </label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brown text-sm"
                      data-testid="input-last-name"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email*
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brown text-sm"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone*
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brown text-sm"
                    data-testid="input-phone"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Any additional information you'd like us to know..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brown text-sm resize-none"
                    data-testid="textarea-notes"
                  ></textarea>
                </div>
              </form>

              <div className="bg-white rounded-xl p-6 max-w-lg mx-auto mb-8">
                <h3 className="font-display text-lg mb-4">Booking Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service:</span>
                    <span className="font-medium">{selectedService || "Individual Therapy"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Session Type:</span>
                    <span className="font-medium">{selectedType || "Individual"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="font-medium">January 15, 2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="font-medium">11:00 AM</span>
                  </div>
                  <div className="border-t pt-3 mt-3 flex justify-between">
                    <span className="font-medium">Total:</span>
                    <span className="font-display text-xl text-brown">$250</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between max-w-lg mx-auto">
                <button
                  onClick={() => setStep(2)}
                  className="text-brown font-medium px-6 py-3 rounded-full border border-brown hover:bg-brown hover:text-white transition-colors"
                  data-testid="button-back-2"
                >
                  Back
                </button>
                <button
                  className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2"
                  data-testid="button-confirm-booking"
                >
                  Confirm Booking <Check size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl leading-tight mb-6">
            Have Questions?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            If you have any questions about booking or our services, feel free to reach out.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brown" />
              <span>+1 921-124-9220</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brown" />
              <span>hi@psychare.com</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
