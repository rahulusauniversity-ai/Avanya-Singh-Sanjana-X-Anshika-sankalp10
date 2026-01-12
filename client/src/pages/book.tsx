import { Calendar, Clock, Check, ArrowRight, Phone, Mail, Sparkles, User, Heart } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";

type BookingFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
};

export default function BookPage() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [formData, setFormData] = useState<BookingFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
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
    { name: "Individual Therapy", icon: "🧠" },
    { name: "Couples Therapy", icon: "💑" },
    { name: "Family Therapy", icon: "👨‍👩‍👧" },
    { name: "Teen Counseling", icon: "🎓" },
    { name: "Anxiety Treatment", icon: "🌿" },
    { name: "Depression Treatment", icon: "☀️" },
    { name: "Trauma Therapy", icon: "🦋" },
    { name: "Stress Management", icon: "🧘" },
  ];

  const sessionTypes = [
    { type: "Individual", price: 250, duration: "50 min", icon: User },
    { type: "Couple", price: 350, duration: "75 min", icon: Heart },
    { type: "Family", price: 450, duration: "90 min", icon: Heart },
  ];

  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedSession = sessionTypes.find(s => s.type === selectedType);
    if (!selectedSession) return;

    const appointmentData = {
      serviceType: selectedService,
      sessionType: selectedType,
      sessionPrice: selectedSession.price,
      appointmentDate: `January ${(selectedDate || 0) + 1}, 2024`,
      appointmentTime: timeSlots[selectedTime || 0],
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      status: "pending",
    };

    createAppointmentMutation.mutate(appointmentData);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-[#17773c]/5">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-xl animate-bounce">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="font-display text-3xl mb-4">Booking Confirmed!</h2>
          <p className="text-muted-foreground mb-6">
            Your appointment has been successfully booked. We'll send you a confirmation email shortly.
          </p>
          <p className="text-sm text-muted-foreground">Redirecting to home page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="relative py-24 lg:py-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-[#17773c]/5"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#17773c]/10 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#17773c]/10 rounded-full mb-6">
              <Calendar className="w-4 h-4 text-[#17773c]" />
              <span className="text-[#17773c] font-medium text-sm">Book Appointment</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-6">
              Schedule Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#17773c] to-[#17773c] italic">Session Today</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
              Take the first step towards better mental health. Book your appointment in just a few clicks.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-center gap-4 mb-16">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-semibold text-lg transition-all duration-300 ${
                  step >= s 
                    ? "bg-gradient-to-br from-[#17773c] to-[#17773c]-dark text-white shadow-lg shadow-[#17773c]/25" 
                    : "bg-gray-100 text-gray-400"
                }`}>
                  {step > s ? <Check size={24} /> : s}
                </div>
                {s < 3 && (
                  <div className={`w-16 lg:w-24 h-1.5 mx-3 rounded-full transition-all duration-500 ${step > s ? "bg-gradient-to-r from-[#17773c] to-[#17773c]" : "bg-gray-200"}`}></div>
                )}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 lg:p-12 shadow-sm border border-gray-100">
              <h2 className="font-display text-2xl md:text-3xl mb-8 text-center">Select Your <span className="text-[#17773c] italic">Service</span></h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {services.map((service, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedService(service.name)}
                    className={`group p-5 rounded-2xl text-center transition-all duration-300 border-2 ${
                      selectedService === service.name
                        ? "bg-gradient-to-br from-[#17773c] to-[#17773c]-dark text-white border-transparent shadow-xl shadow-[#17773c]/20 scale-105"
                        : "bg-white border-gray-100 hover:border-[#17773c]/30 hover:shadow-lg"
                    }`}
                    data-testid={`service-option-${index}`}
                  >
                    <span className="text-3xl mb-3 block">{service.icon}</span>
                    <span className="font-medium text-sm">{service.name}</span>
                  </button>
                ))}
              </div>

              <h3 className="font-display text-xl mb-6">Session <span className="text-[#17773c] italic">Type</span></h3>
              <div className="grid md:grid-cols-3 gap-4 mb-10">
                {sessionTypes.map((session, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedType(session.type)}
                    className={`group p-8 rounded-2xl text-center transition-all duration-300 border-2 ${
                      selectedType === session.type
                        ? "bg-gradient-to-br from-[#17773c] to-[#17773c]-dark text-white border-transparent shadow-xl shadow-[#17773c]/20 scale-105"
                        : "bg-white border-gray-100 hover:border-[#17773c]/30 hover:shadow-lg"
                    }`}
                    data-testid={`session-type-${index}`}
                  >
                    <p className="font-display text-xl mb-2">{session.type}</p>
                    <p className={`text-3xl font-bold mb-1 ${selectedType === session.type ? "text-white" : "text-transparent bg-clip-text bg-gradient-to-r from-[#17773c] to-[#17773c]"}`}>
                      ${session.price}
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
                  className="group bg-gradient-to-r from-[#17773c] to-[#17773c]-dark text-white px-10 py-5 rounded-full font-semibold hover:shadow-xl hover:shadow-[#17773c]/25 hover:-translate-y-1 transition-all inline-flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
                  data-testid="button-next-step"
                >
                  Continue <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 lg:p-12 shadow-sm border border-gray-100">
              <h2 className="font-display text-2xl md:text-3xl mb-10 text-center">Choose Date & <span className="text-[#17773c] italic">Time</span></h2>
              
              <div className="grid lg:grid-cols-2 gap-10 mb-10">
                <div>
                  <h3 className="font-display text-xl mb-6">Select <span className="text-[#17773c] italic">Date</span></h3>
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <button className="w-10 h-10 rounded-xl text-[#17773c] hover:bg-[#17773c]/10 transition-colors flex items-center justify-center">←</button>
                      <span className="font-display text-lg">January 2024</span>
                      <button className="w-10 h-10 rounded-xl text-[#17773c] hover:bg-[#17773c]/10 transition-colors flex items-center justify-center">→</button>
                    </div>
                    <div className="grid grid-cols-7 gap-2 text-center text-sm">
                      {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                        <div key={day} className="text-muted-foreground py-2 font-medium">{day}</div>
                      ))}
                      {[...Array(31)].map((_, i) => {
                        const isDisabled = i < 5 || i === 6 || i === 13 || i === 20 || i === 27;
                        const isSelected = selectedDate === i;
                        return (
                          <button
                            key={i}
                            onClick={() => !isDisabled && setSelectedDate(i)}
                            className={`py-3 rounded-xl transition-all duration-300 font-medium ${
                              isSelected
                                ? "bg-gradient-to-br from-[#17773c] to-[#17773c]-dark text-white shadow-lg"
                                : isDisabled
                                ? "text-gray-300 cursor-not-allowed"
                                : "hover:bg-[#17773c]/10 hover:text-[#17773c]"
                            }`}
                            data-testid={`date-${i + 1}`}
                          >
                            {i + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl mb-6">Select <span className="text-[#17773c] italic">Time</span></h3>
                  <div className="grid grid-cols-2 gap-3">
                    {timeSlots.map((slot, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedTime(index)}
                        className={`p-4 rounded-xl text-center transition-all duration-300 border-2 flex items-center justify-center gap-2 ${
                          selectedTime === index
                            ? "bg-gradient-to-br from-[#17773c] to-[#17773c]-dark text-white border-transparent shadow-lg"
                            : "bg-white border-gray-100 hover:border-[#17773c]/30 hover:shadow-md"
                        }`}
                        data-testid={`time-slot-${index}`}
                      >
                        <Clock size={16} />
                        <span className="font-medium">{slot}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="text-[#17773c] font-medium px-8 py-4 rounded-full border-2 border-[#17773c] hover:bg-[#17773c] hover:text-white transition-all"
                  data-testid="button-back"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={selectedDate === null || selectedTime === null}
                  className="group bg-gradient-to-r from-[#17773c] to-[#17773c]-dark text-white px-10 py-5 rounded-full font-semibold hover:shadow-xl hover:shadow-[#17773c]/25 hover:-translate-y-1 transition-all inline-flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="button-next-step-2"
                >
                  Continue <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 lg:p-12 shadow-sm border border-gray-100">
              <h2 className="font-display text-2xl md:text-3xl mb-10 text-center">Your <span className="text-[#17773c] italic">Information</span></h2>
              
              <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto mb-10">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-foreground mb-2">First Name*</label>
                    <input
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm transition-all"
                      data-testid="input-first-name"
                      required
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-foreground mb-2">Last Name*</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm transition-all"
                      data-testid="input-last-name"
                      required
                    />
                  </div>
                </div>
                <div className="group">
                  <label className="block text-sm font-medium text-foreground mb-2">Email*</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm transition-all"
                    data-testid="input-email"
                    required
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-medium text-foreground mb-2">Phone*</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm transition-all"
                    data-testid="input-phone"
                    required
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-medium text-foreground mb-2">Additional Notes</label>
                  <textarea
                    rows={4}
                    placeholder="Any additional information you'd like us to know..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#17773c] focus:ring-4 focus:ring-[#17773c]/10 text-sm resize-none transition-all"
                    data-testid="textarea-notes"
                  ></textarea>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-display text-lg mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#17773c]" /> Booking Summary
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-muted-foreground">Service:</span>
                      <span className="font-medium">{selectedService || "Individual Therapy"}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-muted-foreground">Session Type:</span>
                      <span className="font-medium">{selectedType || "Individual"}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">January {(selectedDate || 14) + 1}, 2024</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-muted-foreground">Time:</span>
                      <span className="font-medium">{timeSlots[selectedTime || 0]}</span>
                    </div>
                    <div className="flex justify-between pt-4">
                      <span className="font-semibold text-lg">Total:</span>
                      <span className="font-display text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#17773c] to-[#17773c]">
                        ${sessionTypes.find(s => s.type === selectedType)?.price || 250}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-[#17773c] font-medium px-8 py-4 rounded-full border-2 border-[#17773c] hover:bg-[#17773c] hover:text-white transition-all"
                    data-testid="button-back-2"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={createAppointmentMutation.isPending}
                    className="group bg-gradient-to-r from-[#17773c] to-[#17773c]-dark text-white px-10 py-5 rounded-full font-semibold hover:shadow-xl hover:shadow-[#17773c]/25 hover:-translate-y-1 transition-all inline-flex items-center gap-3 disabled:opacity-50"
                    data-testid="button-confirm-booking"
                  >
                    {createAppointmentMutation.isPending ? "Booking..." : "Confirm Booking"} <Check size={20} className="group-hover:scale-110 transition-transform" />
                  </button>
                </div>
                {createAppointmentMutation.isError && (
                  <p className="text-red-500 text-sm text-center">
                    {createAppointmentMutation.error.message}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl leading-tight mb-6">
            Have <span className="text-[#17773c] italic">Questions?</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            If you have any questions about booking or our services, feel free to reach out.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#17773c] to-[#17773c]-dark flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <span className="font-medium">+1 921-124-9220</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#17773c] to-[#0d5a2a] flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span className="font-medium">hi@psychare.com</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
