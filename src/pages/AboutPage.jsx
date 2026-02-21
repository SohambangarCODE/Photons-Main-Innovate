import React from "react";
import { href, useNavigate } from "react-router-dom";

const AboutKenko = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: "📱",
      title: "Mobile-First Design",
      description:
        "Access your health data anywhere, anytime with our intuitive mobile application designed for modern healthcare needs.",
    },
    {
      icon: "🔒",
      title: "Secure & Private",
      description:
        "Bank-level encryption and HIPAA compliance ensure your sensitive medical information remains completely secure and confidential.",
    },
    {
      icon: "🏥",
      title: "DICOM Viewer",
      description:
        "Built-in medical imaging viewer that allows you to open and understand MRI, CT scans, and other medical images directly on your device.",
    },
    {
      icon: "💰",
      title: "Price Comparison",
      description:
        "Real-time cost comparisons for lab tests and treatments across different hospitals, helping you make informed, cost-effective healthcare decisions.",
    },
    {
      icon: "🌍",
      title: "Universal Access",
      description:
        "Whether you're in a metropolitan area or remote town, your health data stays portable and always within reach.",
    },
    {
      icon: "📊",
      title: "Comprehensive Records",
      description:
        "Store everything from prescriptions and test results to medical imaging in one centralized, organized location.",
    },
  ];

  const benefits = [
    "Eliminate the need to carry physical medical records",
    "Reduce duplicate tests and procedures",
    "Improve communication with healthcare providers",
    "Make informed decisions about your health",
    "Save time and money on healthcare costs",
    "Maintain complete control over your medical data",
  ];

  const statistics = [
    { number: "10M+", label: "Medical Records Stored" },
    { number: "500+", label: "Hospitals Connected" },
    { number: "99.9%", label: "Uptime Reliability" },
    { number: "24/7", label: "Customer Support" },
  ];

  return (
    <div className="min-h-screen bg-white text-[#05395e]">
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#05395e] to-[#38b6ff] bg-clip-text text-transparent mb-6">
            About Kenko Healthcare
          </h1>
          <p className="text-xl text-[#05395e] max-w-4xl mx-auto leading-relaxed">
            We're revolutionizing how patients access and control their medical
            information. Kenko puts the power of your health data back in your
            hands, making healthcare more accessible, affordable, and
            transparent than ever before.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-4xl font-bold text-[#05395e] mb-8">
              🤔 Why We Exist
            </h2>
            <p className="text-xl text-[#05395e] leading-relaxed max-w-4xl mx-auto">
              We are a team of 19-year-old innovators passionate about
              reimagining healthcare accessibility. At Kenko, we believe
              patients deserve more than scattered files, lost CDs, and
              fragmented care. That’s why we are building a patient-first health
              vault that unifies DICOM scans, prescriptions, and reports into a
              single, secure ecosystem. Unlike generic telemedicine apps, Kenko
              focuses on infrastructure, not transactions. Our AI-powered
              scanner converts paper-based medical records into structured,
              searchable timelines, while our DICOM module makes heavy imaging
              files as easy to share as a link. Beyond storage, Kenko brings
              global specialist consultations and continuous monthly care,
              acting like a digital family physician for patients with long-term
              conditions. We are currently in the MVP stage, refining our
              technology and engaging with doctors, patients, and mentors. Our
              vision is to bring transparency, continuity, and true patient
              ownership into healthcare — creating an ecosystem where medical
              data is not lost, siloed, or ignored, but actively works
              to improve lives.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#05395e] text-center mb-12">
            Why Choose Kenko?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-[#05395e] mb-4">
                  {feature.title}
                </h3>
                <p className="text-[#05395e] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-[#05395e] to-[#38b6ff] rounded-2xl shadow-xl p-12">
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Kenko by the Numbers
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {statistics.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/80 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <h2 className="text-4xl font-bold text-[#05395e] text-center mb-12">
              Benefits for Patients
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="text-[#38b6ff] text-xl mt-1">✓</div>
                  <p className="text-lg text-[#05395e]">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-[#05395e] to-[#38b6ff] rounded-2xl shadow-xl p-12 text-white">
            <h2 className="text-4xl font-bold text-center mb-8">
              Cutting-Edge Technology
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Advanced Security</h3>
                <ul className="space-y-2 text-white/80">
                  <li>• End-to-end encryption</li>
                  <li>• HIPAA compliance</li>
                  <li>• Multi-factor authentication</li>
                  <li>• Regular security audits</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Smart Features</h3>
                <ul className="space-y-2 text-white/80">
                  <li>• AI-powered insights</li>
                  <li>• Automated reminders</li>
                  <li>• Intelligent data organization</li>
                  <li>• Seamless integration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <h2 className="text-4xl font-bold text-[#05395e] text-center mb-12">
              Contact Us
            </h2>
            <p className="text-xl text-[#05395e] text-center mb-12 max-w-3xl mx-auto">
              Get in touch with our team for support, partnerships, or any
              questions about Kenko Healthcare.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {/* Email */}
              <div className="text-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">Email</h3>
                <a
                  className="text-blue-700 font-medium"
                  onClick={() =>
                    (window.location.href =
                      "mailto:kenkoohealth@gmail.com?subject=Hello&body=I%20want%20to%20contact%20you")
                  }
                >
                  kenkoohealth@gmail.com
                </a>
                <p className="text-blue-600 text-sm mt-2">
                  General inquiries & support
                </p>
              </div>

              {/* Phone */}
              <div className="text-center p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
              onClick={()=>(window.location.href="https://wa.me/919356382295")}>
                <div className="text-4xl mb-4">📞</div>
                <h3 className="text-xl font-bold text-green-900 mb-2">Phone</h3>
                <a
                  href="https://wa.me/919356382295"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 font-medium"
                >
                  +91 9356382295
                </a>
                <p className="text-green-600 text-sm mt-2">
                  24/7 customer support
                </p>
              </div>

              {/* Instagram */}
              <div className="text-center p-6 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors">
                <div className="text-4xl mb-4">📸</div>
                <h3 className="text-xl font-bold text-pink-900 mb-2">
                  Instagram
                </h3>
                <p className="text-pink-700 font-medium">@kenkohealthcare</p>
                <p className="text-pink-600 text-sm mt-2">
                  Health tips & updates
                </p>
              </div>

              {/* LinkedIn */}
              <div
                className="text-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                onClick={() =>
                  window.open(
                    "https://www.linkedin.com/in/vedant-borhade-920a8a287/",
                    "_blank"
                  )
                }
              >
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  LinkedIn
                </h3>
                <p className="text-blue-700 font-medium">Kenko Healthcare</p>
                <p className="text-blue-600 text-sm mt-2">
                  Professional network
                </p>
              </div>

              {/* Facebook */}
              <div className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="text-4xl mb-4">🐙</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Facebook</h3>
                <p className="text-gray-700 font-medium">
                  @kenkohealthcare
                </p>
                <p className="text-gray-600 text-sm mt-2">
                  Health tips & updates
                </p>
              </div>

              {/* Office Address */}
              <div className="text-center p-6 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors">
                <div className="text-4xl mb-4">🏢</div>
                <h3 className="text-xl font-bold text-purple-900 mb-2">
                  Office
                </h3>
                <p className="text-purple-700 font-medium">Pune</p>
                <p className="text-purple-600 text-sm mt-2">
                  Maharashtra, India
                </p>
              </div>
            </div>

            {/* Contact Form Placeholder */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Have a Specific Question?
              </h3>
              <p className="text-blue-700 mb-6">
                Our team is here to help you with any questions about Kenko
                Healthcare.
              </p>
              <button
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                onClick={() => navigate("/contact")}
              >
                Send us a Message
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Logo and Description */}
            <div>
              <div className="flex items-center mb-2">
                {/* <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-2">
                  <img src="public/kenkoologo.jpg" alt="" />
                </div> */}
                <span className="text-white text-lg font-bold">Kenko</span>
              </div>
              <p className="text-gray-400 text-sm">
                AI-powered digital health vault for the future of healthcare.
              </p>
            </div>

            {/* Product Links */}
            <div>
              <h3 className="text-white text-base font-semibold mb-2">
                Product
              </h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <a
                    href="/features"
                    className="hover:text-white transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="/security"
                    className="hover:text-white transition-colors"
                  >
                    Security
                  </a>
                </li>
                <li>
                  <a
                    href="/abdm"
                    className="hover:text-white transition-colors"
                  >
                    ABDM Integration
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="text-white text-base font-semibold mb-2">
                Company
              </h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <a
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/careers"
                    className="hover:text-white transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="text-white text-base font-semibold mb-2">Legal</h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <a
                    href="/privacy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="hover:text-white transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="/hipaa"
                    className="hover:text-white transition-colors"
                  >
                    HIPAA Compliance
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-6 pt-4 text-center text-sm">
            <p>
              © 2025 Kenko. All rights reserved. Built for better healthcare.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutKenko;
