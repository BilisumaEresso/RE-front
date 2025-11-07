import { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });

      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(""), 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Me",
      details: "(555) 123-4567",
      subtitle: "Mon-Fri: 7am-6pm",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Me",
      details: "yourname@email.com",
      subtitle: "Response within 24 hours",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Service Area",
      details: "Your City, State",
      subtitle: "50-mile radius",
      color: "from-orange-500 to-red-600",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Availability",
      details: "Flexible Scheduling",
      subtitle: "Emergency services available",
      color: "from-purple-500 to-pink-600",
    },
  ];

  const services = [
    "Framing",
    "Electrical Work",
    "Plumbing",
    "Drywall Installation",
    "Renovations",
    "Emergency Repair",
    "Consultation",
    "Other",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Let's Build <span className="text-orange-400">Together</span>
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Ready to start your project? Get in touch for a free estimate and
            consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-200 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${item.color} p-6 rounded-2xl text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-white/20 rounded-lg">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                  </div>
                  <p className="text-xl font-bold mb-1">{item.details}</p>
                  <p className="text-white/80 text-sm">{item.subtitle}</p>
                </div>
              ))}
            </div>

            {/* Why Contact Section */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border-1border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-4">
                Why Contact Me?
              </h3>
              <div className="space-y-3">
                {[
                  "Free on-site estimates",
                  "Transparent pricing",
                  "Licensed and insured",
                  "Emergency service available",
                  "Quality workmanship guaranteed",
                  "References available upon request",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 text-blue-200"
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Area Map Placeholder */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border-1border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-4">
                Service Area
              </h3>
              <div className="bg-gray-700 rounded-lg h-48 flex items-center justify-center">
                <div className="text-center text-blue-200">
                  <MapPin className="w-12 h-12 mx-auto mb-2 text-orange-400" />
                  <p>Serving Your City and Surrounding Areas</p>
                  <p className="text-sm mt-1">50-mile radius from downtown</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border-1border-gray-700 transition-all duration-1000 delay-400 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-3xl font-bold text-white mb-2">
              Get Your Free Estimate
            </h2>
            <p className="text-blue-200 mb-8">
              Fill out the form below and I'll get back to you within 24 hours
            </p>

            {/* Submission Status */}
            {submitStatus === "success" && (
              <div className="bg-green-500/20 border-1border-green-500 rounded-lg p-4 mb-6 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <div>
                  <p className="text-green-400 font-semibold">
                    Message Sent Successfully!
                  </p>
                  <p className="text-green-300 text-sm">
                    I'll get back to you within 24 hours.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white mb-2 font-medium">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-700 border-1border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 font-medium">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-700 border-1border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white mb-2 font-medium">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-700 border-1border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 font-medium">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-gray-700 border-1border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-white mb-2 font-medium">
                  Project Details *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full bg-gray-700 border-1border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors resize-none"
                  placeholder="Please describe your project, timeline, and any specific requirements..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 px-6 rounded mb-3 font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                  isSubmitting
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-600 transform hover:scale-105 shadow-lg hover:shadow-xl"
                } text-white`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message & Get Quote
                  </>
                )}
              </button>

              <p className="text-blue-200 text-sm text-center">
                * Required fields. Your information is secure and will never be
                shared.
              </p>
            </form>
          </div>
        </div>

        {/* Emergency Contact Banner */}
        <div
          className={`mt-16 bg-gradient-to-r from-red-500 to-orange-600 rounded-2xl p-8 text-center transition-all duration-1000 delay-600 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                Emergency Service Available
              </h3>
              <p className="text-white/90">
                24/7 emergency construction and repair services
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-full">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white text-sm">Call Now</p>
                <p className="text-white text-2xl font-bold">(555) 123-4567</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
