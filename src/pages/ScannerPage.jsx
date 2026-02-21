import React from "react";
import { Link } from "react-router-dom";

function ScannerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-5 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Column - Text Content */}
              <div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#38b6ff]/10 text-[#05395e] text-sm font-medium mb-6">
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Kenkoo AI-Powered Medical Document Scanner
                </div>

                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#0F172A] ">
                  Don't Just <br />
                  <span className="text-[#3C53E8]">Scan.</span>
                  <br />
                  <span className="text-[#3C53E8]">Understand.</span>
                </h1>

                <p className="text-gray-600 text-lg mb-8">
                  Kenko's AI-powered scanner transforms messy medical documents
                  into structured, searchable health data.
                </p>

                <div className="flex flex-wrap gap-4">
                  <button
                    className="px-6 py-3 rounded-xl text-white font-medium bg-blue-600 transition-colors flex items-center border-t-2 border-l-2 border-b-4 border-r-4 border-slate-900
         shadow-md
         hover:bg-blue-700
         active:scale-95
         hover:-translate-y-0.5"
                    onClick={() => {
                      document
                        .getElementById("features")
                        .scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {/* // onClick={() => window.location.href = "https://kenko-health-3d31ad48.base44.app"} */}
                    Kenko Scanner
                    <svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </button>
                  <button
                    className="px-6 py-3relative z-[5] text-[#3C53E8]  sm:px-6 md:px-8 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg hover:bg-[#38b6ff]/20  w-full sm:w-auto
                    flex items-center justify-center gap-2 
           font-semibold
          py-3
         rounded-xl
       border-t-2 border-l-2 border-b-4 border-r-4 border-slate-900
         shadow-md
         active:scale-95
         hover:-translate-y-0.5
         transition-all duration-200"
                  >
                    Learn More
                  </button>
                </div>
              </div>

              {/* Right Column - Medical Report Visualization */}
              {/* <div className="relative">
                <div className="bg-white rounded-lg shadow-xl p-6 transform rotate-1 transition-transform duration-300 hover:rotate-[-1deg]">
                  <div className="bg-green-50 rounded-md p-3 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-green-800">
                        HbA1c Level
                      </span>
                      <span className="text-green-600 font-bold">8.5%</span>
                    </div>
                    <div className="w-full bg-green-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: "85%" }}
                      ></div>
                    </div>
                  </div> */}
              {/* 
                  <div className="bg-blue-50 rounded-md p-3 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-blue-800">
                        Cholesterol
                      </span>
                      <span className="text-blue-600 font-bold">200 mg/dL</span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: "65%" }}
                      ></div>
                    </div>
                  </div> */}

              {/* <div className="bg-purple-50 rounded-md p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-purple-800">
                        Blood Pressure
                      </span>
                      <span className="text-purple-600 font-bold">120/80</span>
                    </div>
                    <div className="w-full bg-purple-200 rounded-full h-2">
                      <div
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: "50%" }}
                      ></div>
                    </div>
                  </div>
                </div> */}
              {/* Decorative elements
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#38b6ff] rounded-full flex items-center justify-center text-white">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4"
                    />
                  </svg> */}
              {/* </div> */}
              {/* </div> */}

              {/* Scanner image  */}
              <div className="w-full md:w-80 flex justify-center md:block overflow-visible md:overflow-hidden scale-100 md:scale-130 translate-x-0 md:translate-x-20 lg:translate-x-50 -translate-y-2 mt-10 md:mt-0">
                <img
                  className="rounded-2xl max-w-[80%] md:max-w-full"
                  src="/skeletonred2-removebg-preview.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Records Pain Points Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center mb-12">
            <h2 className="text-4xl font-bold text-[#3C53E8] mb-2">
              Health Records
            </h2>
            <h3 className="text-4xl font-bold text-[#0F172A] mb-6">
              Shouldn't Be This Hard.
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Managing your medical documents is frustrating, time-consuming,
              and often impossible when you need them most.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {/* Card 1 - Paper Reports */}
            <div
              className="bg-white p-6 rounded-lg border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md
active:scale-95
 hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-[#b4b4b4]"
                  fill="none"
                  stroke="#05395e"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-[#0F172A]">
                Paper reports and unsearchable PDFs
              </h3>
              <p className="text-gray-600">
                Important health information locked away in formats you can't
                easily search or organize.
              </p>
            </div>

            {/* Card 2 - Expiring Links */}
            <div
              className="bg-white p-6 rounded-lg border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md
active:scale-95
 hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-[#b4b4b4]"
                  fill="none"
                  stroke="#05395e"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-[#0F172A]">
                Expiring links for crucial scans
              </h3>
              <p className="text-gray-600">
                DICOM files and medical images that disappear after 30 days,
                leaving gaps in your health history.
              </p>
            </div>

            {/* Card 3 - Illegible Handwriting */}
            <div
              className="bg-white p-6 rounded-lg  border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md
active:scale-95
 hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-[#0F172A]"
                  fill="none"
                  stroke="#05395e"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-[#0F172A]">
                Illegible doctor handwriting
              </h3>
              <p className="text-gray-600">
                Critical information you can't read or understand, making it
                impossible to track your health.
              </p>
            </div>

            {/* Card 4 - Scattered Records */}
            <div
              className="bg-white p-6 rounded-lg shadow-md border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
active:scale-95
 hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4 ">
                <svg
                  className="w-8 h-8 text-[#b4b4b4]"
                  fill="none"
                  stroke="#05395e"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-[#0F172A]">
                Records scattered everywhere
              </h3>
              <p className="text-gray-600">
                Health data spread across different apps, portals, and physical
                files with no central organization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience the Magic Yourself Section */}
      <section id="features" className="py-16 bg-white">
        <div className="container mx-auto px-4 ">
          <div className="max-w-6xl mx-auto text-center mb-10 ">
            <h2 className="text-4xl font-bold text-[#0F172A] mb-2">
              Experience the
            </h2>
            <h3 className="text-4xl font-bold text-[#3C53E8] mb-6">
              Magic Yourself.
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Upload a medical document (personal info blurred) or try our
              sample to see Kenko's AI in action.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Card 1 - Upload Document */}
            <div
              className="bg-white shadow-md border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900 p-8 rounded-lg border hover:shadow-md hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
              onClick={() => {
                // Create a file input element
                const fileInput = document.createElement("input");
                fileInput.type = "file";
                fileInput.accept = ".pdf,.png,.jpg,.jpeg";
                fileInput.style.display = "none";

                // Add event listener for when a file is selected
                fileInput.addEventListener("change", (e) => {
                  if (e.target.files.length > 0) {
                    const file = e.target.files[0];
                    alert(
                      `File "${file.name}" selected! In a real app, this would be processed by Kenko's AI.`,
                    );
                    // Here you would handle the file upload to your backend
                  }
                });

                // Append to body, click it, and remove it
                document.body.appendChild(fileInput);
                fileInput.click();
                document.body.removeChild(fileInput);
              }}
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-[#38b6ff]/10 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[#38b6ff]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">
                Upload Your Document
              </h3>
              <p className="text-gray-600 text-center mb-4">
                Drop your file or click to browse
              </p>
              <p className="text-gray-500 text-sm text-center">
                Supports PDF, PNG, JPG
              </p>
            </div>

            {/* Card 2 - Try Sample Report */}
            <div
              className="bg-white shadow-md border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900 p-8 rounded-lg border hover:shadow-md hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
              onClick={() => {
                alert(
                  "Loading sample lab report... In a real app, this would load a pre-configured sample medical document for demonstration.",
                );
                // Here you would load a sample document from your backend
              }}
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-[#38b6ff]/10 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[#38b6ff]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">
                Try Sample Report
              </h3>
              <p className="text-gray-600 text-center mb-4">
                See how Kenko processes a lab report
              </p>
              <p className="text-gray-500 text-sm text-center">
                Demo with sample data
              </p>
            </div>

            {/* Card 3 - Scan with Camera */}
            <div
              className="bg-white shadow-md border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900 p-8 rounded-lg border hover:shadow-md hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
              onClick={() => {
                // Check if the browser supports getUserMedia
                if (
                  navigator.mediaDevices &&
                  navigator.mediaDevices.getUserMedia
                ) {
                  alert(
                    "Camera access requested. In a real app, this would open your camera for scanning medical documents.",
                  );

                  // Here you would implement the camera functionality
                  // navigator.mediaDevices.getUserMedia({ video: true })
                  //   .then(stream => {
                  //     // Handle the camera stream
                  //   })
                  //   .catch(err => {
                  //     console.error("Error accessing camera:", err);
                  //     alert("Could not access camera. Please check permissions.");
                  //   });
                } else {
                  alert(
                    "Your browser doesn't support camera access. Please try a different browser.",
                  );
                }
              }}
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-[#38b6ff]/10 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[#38b6ff]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">
                Scan with Camera
              </h3>
              <p className="text-gray-600 text-center mb-4">
                Use your device's camera for a live demo
              </p>
              <p className="text-gray-500 text-sm text-center">
                Real-time detection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Kenko Works For You Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center mb-10">
            <h2 className="text-4xl font-bold text-[#0F172A] mb-2">
              How Kenko
            </h2>
            <h3 className="text-4xl font-bold text-[#3C53E8] mb-6">
              Works For You.
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Three powerful features that transform how you manage your medical
              documents forever.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-16 max-w-6xl mx-auto">
            {/* Feature 1 - AI-Powered Scanning */}
            <div className="relative hover:-translate-y-3 transition-transform duration-300">
              <div className="absolute -z-10 w-32 h-32 bg-[#38b6ff]/10 rounded-full opacity-50 -top-10 -left-10"></div>
              <div className="mb-4 p-3 bg-[#38b6ff]/10 inline-block rounded-lg">
                <svg
                  className="w-6 h-6 text-[#38b6ff]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                  />
                </svg>
              </div>
              <h4 className="text-sm font-semibold text-[#38b6ff] uppercase mb-2">
                AI-POWERED SCANNING
              </h4>
              <h3 className="text-xl font-bold mb-3 text-[#05395e]">
                Intelligent Capture
              </h3>
              <p className="text-gray-600">
                Our scanner is specifically tuned for medical documents. It
                automatically detects edges, corrects perspective, enhances
                readability, and identifies document types.
              </p>
            </div>

            {/* Feature 2 - Automatic Organization */}
            <div className="relative hover:-translate-y-3 transition-transform duration-300">
              <div className="absolute -z-10 w-32 h-32 bg-[#38b6ff]/10 rounded-full opacity-50 -top-10 -left-10"></div>
              <div className="mb-4 p-3 bg-[#38b6ff]/10 inline-block rounded-lg">
                <svg
                  className="w-6 h-6 text-[#38b6ff]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h4 className="text-sm font-semibold text-[#38b6ff] uppercase mb-2">
                AUTOMATIC ORGANIZATION
              </h4>
              <h3 className="text-xl font-bold mb-3 text-[#05395e]">
                Instant Structure
              </h3>
              <p className="text-gray-600">
                Kenko automatically tags and categorizes your documents—like
                'Lab Report,' 'Prescription,' or 'Discharge Summary'—and saves
                them to your secure, encrypted vault.
              </p>
            </div>

            {/* Feature 3 - Actionable Data */}
            <div className="relative hover:-translate-y-3 transition-transform duration-300">
              <div className="absolute -z-10 w-32 h-32 bg-[#38b6ff]/10 rounded-full opacity-50 -top-10 -left-10"></div>
              <div className="mb-4 p-3 bg-[#38b6ff]/10 inline-block rounded-lg">
                <svg
                  className="w-6 h-6 text-[#38b6ff]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                  />
                </svg>
              </div>
              <h4 className="text-sm font-semibold text-[#38b6ff] uppercase mb-2">
                ACTIONABLE DATA
              </h4>
              <h3 className="text-xl font-bold mb-3 text-[#05395e]">
                From Paper to Insights
              </h3>
              <p className="text-gray-600">
                We don't just create PDFs. We extract key data—like test results
                and medications—so you can track trends and share structured
                information with doctors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1b236e] via-[#3C53E8] to-[#4f46e5] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-5xl font-bold mb-6">
                Be part of the future of
                <span className="block text-[#38b6ff]/90">
                  healthcare records
                </span>
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                Join thousands of patients who are revolutionizing their
                healthcare journey with AI-powered insights, seamless sharing,
                and global medical expertise.
              </p>
            </div>

            <div className="bg-[#38b6ff]/20 backdrop-blur-sm rounded-xl p-8 mb-10">
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email for early access"
                  className="flex-grow bg-[#38b6ff]/20 backdrop-blur-sm text-white placeholder-white/70 px-6 py-4 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button className="bg-white text-[#05395e] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/90 transition-colors flex items-center justify-center">
                  Get Early Access
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-8 mb-12">
              <div className="flex items-center">
                <svg
                  className="w-6 h-6 mr-2 text-teal-100"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span className="text-teal-100 font-medium">
                  HIPAA Compliant
                </span>
              </div>
              <div className="flex items-center">
                <svg
                  className="w-6 h-6 mr-2 text-teal-100"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <span className="text-teal-100 font-medium">AI-Powered</span>
              </div>
              <div className="flex items-center">
                <svg
                  className="w-6 h-6 mr-2 text-teal-100"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span className="text-teal-100 font-medium">Patient-First</span>
              </div>
            </div>

            <div className="bg-blue-400/20 backdrop-blur-sm rounded-xl p-6 max-w-3xl mx-auto">
              <p className="text-lg italic text-center mb-4">
                "Finally, a health platform built for patients, not hospitals.
                The AI insights are incredible."
              </p>
              <div className="flex items-center justify-center">
                <div className="bg-teal-500 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                  <span className="font-bold text-white">RS</span>
                </div>
                <div>
                  <h4 className="font-medium">Dr. Rajesh Sharma</h4>
                  <p className="text-sm text-blue-100">Early Beta Tester</p>
                </div>
              </div>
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
                <span className="text-white text-lg font-bold">Kenkoo</span>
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
}

export default ScannerPage;

// Scanner.jsx
// import React from "react";

// const Scanner = () => {
//   return (
//     <div style={{ width: "100%", height: "100vh" }}>
//       <iframe
//         src="https://kenko-health-3d31ad48.base44.app"
//         title="Scanner"
//         width="100%"
//         height="100%"
//         style={{ border: "none" }}
//       ></iframe>
//     </div>
//   );
// };

// export default Scanner;
