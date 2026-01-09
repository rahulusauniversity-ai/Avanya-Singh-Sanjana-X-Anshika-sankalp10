import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-cream py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <p className="text-brown font-medium mb-4 tracking-wide uppercase text-sm">Contact Us</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-6">
              We're Here to
              <br />
              <span className="text-brown italic">Help You</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Have questions or ready to start your journey? Reach out to us today.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-8">
                Get in Touch
              </h2>
              <form className="space-y-6">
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
                    Email Address*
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
                    Phone Number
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
                    Subject
                  </label>
                  <select
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brown text-sm bg-white"
                    data-testid="select-subject"
                  >
                    <option>General Inquiry</option>
                    <option>Appointment Request</option>
                    <option>Insurance Questions</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message*
                  </label>
                  <textarea
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brown text-sm resize-none"
                    data-testid="textarea-message"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-brown text-white px-8 py-4 rounded-full font-medium hover:bg-brown-dark transition-all hover:shadow-lg inline-flex items-center gap-2"
                  data-testid="button-send-message"
                >
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>

            <div>
              <h2 className="font-display text-3xl md:text-4xl leading-tight mb-8">
                Contact Information
              </h2>
              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brown/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-brown" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg mb-1">Phone</h3>
                    <p className="text-muted-foreground">+1 921-124-9220</p>
                    <p className="text-muted-foreground">+1 921-124-9221</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brown/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-brown" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg mb-1">Email</h3>
                    <p className="text-muted-foreground">hi@psychare.com</p>
                    <p className="text-muted-foreground">support@psychare.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brown/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-brown" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg mb-1">Location</h3>
                    <p className="text-muted-foreground">1870 Alpaca Way Irvine,</p>
                    <p className="text-muted-foreground">New York, 92614. US</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brown/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-brown" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg mb-1">Office Hours</h3>
                    <p className="text-muted-foreground">Mon – Fri: 9 am to 6 pm</p>
                    <p className="text-muted-foreground">Saturday: 10 am to 5 pm</p>
                    <p className="text-muted-foreground">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="bg-cream rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brown/10 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-brown" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg mb-2">Need Immediate Help?</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      If you're experiencing a mental health crisis, please contact emergency services or a crisis hotline immediately.
                    </p>
                    <p className="text-brown font-medium">Crisis Hotline: 988</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-4">
              Find Us Here
            </h2>
            <p className="text-muted-foreground">
              Visit our office for in-person consultations
            </p>
          </div>
          <div className="bg-gray-200 rounded-2xl h-[400px] flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-brown mx-auto mb-4" />
              <p className="text-muted-foreground">Interactive map would be displayed here</p>
              <p className="text-muted-foreground text-sm">1870 Alpaca Way Irvine, New York, 92614</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
