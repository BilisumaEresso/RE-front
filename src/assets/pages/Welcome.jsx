import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Hammer,
  Clock,
  Award,
  Phone,
  ArrowRight,
  Star,
  CheckCircle,
} from "lucide-react";

const Welcome = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      icon: "🔨",
      name: "Framing",
      description: "Precision framing for residential and commercial projects",
    },
    {
      icon: "⚡",
      name: "Electrical",
      description: "Safe and efficient electrical installations",
    },
    {
      icon: "💧",
      name: "Plumbing",
      description: "Reliable plumbing solutions",
    },
    {
      icon: "🏠",
      name: "Renovations",
      description: "Complete home transformation services",
    },
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "5+", label: "Years Experience" },
    { number: "95%", label: "Client Satisfaction" },
    { number: "24/7", label: "Emergency Service" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>

        <div className="text-center text-white max-w-4xl mx-auto relative z-10">
          {/* Main Heading with Animation */}
          <div
            className={`transition-all duration-1000 transform ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-orange-200 bg-clip-text text-transparent">
              Quality Construction
            </h1>
            <p className="text-xl md:text-2xl text-blue-200 mb-8 max-w-2xl mx-auto">
              Professional subcontractor services with{" "}
              <span className="text-white font-semibold">precision</span> and{" "}
              <span className="text-orange-400 font-semibold">reliability</span>
            </p>
          </div>

          {/* Animated Stats */}
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 transition-all duration-1000 delay-300 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-orange-400 mb-1">
                  {stat.number}
                </div>
                <div className="text-blue-200 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-500 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <button
              onClick={() => navigate("/contact")}
              className="group bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Get Free Estimate
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate("/projects")}
              className="border-2 border-white text-white hover:bg-gray-500 hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              View My Work
            </button>
          </div>

        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">My Services</h2>
            <p className="text-xl text-blue-200">
              Professional subcontractor services tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm border-1border-gray-700 rounded-xl p-6 text-center hover:transform hover:scale-105 hover:border-orange-500 transition-all duration-300 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {service.name}
                </h3>
                <p className="text-blue-200 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-12">
            Why Choose Me?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <Clock className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                ),
                title: "On Time",
                desc: "Always meet project deadlines",
              },
              {
                icon: (
                  <Award className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                ),
                title: "Quality Work",
                desc: "Attention to every detail",
              },
              {
                icon: (
                  <Hammer className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                ),
                title: "Expert Craftsmanship",
                desc: "Years of experience",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border-1border-gray-700 hover:border-orange-500 transition-all duration-300"
              >
                {item.icon}
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-blue-200">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-500 to-red-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Let's discuss your construction needs and bring your vision to life
            with quality workmanship and professional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate("/contact")}
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2 transition-all duration-300 transform hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Call Now: +2519********
            </button>
            <button
              onClick={() => navigate("/about")}
              className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Learn More About Me
            </button>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 text-white/70">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400" />
              <span>5-Star Rated</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-orange-400" />
              <span>Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Welcome;
