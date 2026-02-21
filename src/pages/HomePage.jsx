import React from "react";
import { useEffect, useRef, useState } from "react";
import GeminiChatbot from "../GeminiChatbot"; // Adjust path if needed
import Particles from "../particles"; // Adjust path if needed
import AnimatedContent from "../AnimatedContent"; // Adjust path if needed

function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[url('/gridwhitebg.jpg')] bg-cover bg-center py-12 sm:py-16 md:py-12 relative overflow-hidden">
        {/* Particles background */}
        <div className="absolute inset-0 z-0">
          {/* <Particles
            particleColors={["#05395e", "#38b6ff", "#b4b4b4"]}
            particleCount={500}
            particleSpread={20}
            speed={1}
            particleBaseSize={80}
            moveParticlesOnHover={true}
            alphaParticles={true}
            disableRotation={false}
          /> */}
        </div>
        <div className="container mx-auto px-3 sm:px-4 z-10 pt-3 sm:pt-6 md:pt-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
              <div>
                <h1 className="text-4xl xs:text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mx-2 sm:mx-8 md:ml-2 mb-3 sm:mb-6 md:mb-4 leading-tight tracking-tight">
                  The simplest way to
                  <span className="block">
                    <span className="text-[#3C53E8] bg-clip-text">
                      store, share, and understand{" "}
                    </span>
                    your
                  </span>
                  medical data
                </h1>
                {/* <AnimatedContent
                  distance={100}
                  direction="vertical"
                  reverse={false}
                  duration={1.2}
                  ease="ease.in"
                  initialOpacity={0.2}
                  animateOpacity
                  scale={1.1}
                  threshold={0.2}
                  delay={0.3}
                >
                </AnimatedContent> */}
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#0F172A] mb-4 sm:mb-6 md:mb-8 leading-relaxed mx-2 sm:mx-8 md:ml-1.5">
                  We are revolutionising how clinicians remotely monitor and
                  consult with their patients through our AI-powered RPM
                  platform.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mx-2 sm:mx-8 md:mx-0 mb-6 sm:mb-8">
                  <button
                    className="relative z-[5] sm:px-6 md:px-8 sm:py-3 md:py-4  text-sm sm:text-base md:text-lg  w-full sm:w-auto
                    flex items-center justify-center gap-2 
         bg-blue-600 text-white font-semibold
         px-10 py-3
         rounded-xl
         border-t-2 border-l-2 border-b-4 border-r-4 border-slate-900
         shadow-md
         hover:bg-blue-700
         active:scale-95
         hover:-translate-y-0.5
         transition-all duration-200
                    
                    
                    "
                    // onClick={() => {
                    //   // document
                    //   //   .getElementById("features")
                    //   //   .scrollIntoView({ behavior: "smooth" });
                    //   window.location.href = "https://kenkoo-frontend.onrender.com/";
                    // }}
                    onClick={() => {
                      window.open(
                        "https://kenkoo-frontend.onrender.com/",
                        "_blank",
                        "noopener,noreferrer",
                      );
                    }}
                  >
                    Start Today
                  </button>
                  <button
                    type="button"
                    className="relative z-[5] text-[#3C53E8]  sm:px-6 md:px-8 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg hover:bg-[#38b6ff]/20  w-full sm:w-auto
                    flex items-center justify-center gap-2 
           font-semibold
         px-10 py-3
         rounded-xl
       border-t-2 border-l-2 border-b-4 border-r-4 border-slate-900
         shadow-md
         active:scale-95
         hover:-translate-y-0.5
         transition-all duration-200
                    
                    "
                    onClick={() => {
                      // navigate to about page
                      window.location.href = "/about";
                    }}
                  >
                    Learn More
                  </button>
                </div>
              </div>
              <div className="relative mt-4 sm:mt-0">
                <div className="border-t-1 border-l-1 border-b-4 border-r-4 border-[#38b6ff] shadow-[5px_5px_10px_#38b6ff] rounded-2xl p-4 sm:p-6 md:p-6">
                  <div className="flex items-center mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#38b6ff] rounded-lg flex items-center justify-center mr-3 sm:mr-4">
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6 text-white"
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
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#38b6ff]">
                        Health Vault
                      </h3>
                      <p className="text-[#38b6ff]">All records in one place</p>
                    </div>
                    <div className="ml-auto">
                      <svg
                        className="w-6 h-6 text-black"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mb-3">
                        <svg
                          className="w-5 h-5 text-red-500"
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
                      <h4 className="font-medium text-[#05395e]">Blood Test</h4>
                      <p className="text-sm text-[#05395e]">Mar 2024</p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="w-10 h-10 bg-[#38b6ff]/10 rounded-lg flex items-center justify-center mb-3">
                        <svg
                          className="w-5 h-5 text-[#38b6ff]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"
                          />
                        </svg>
                        -
                      </div>
                      <h4 className="font-medium text-[#05395e]">MRI Scan</h4>
                      <p className="text-sm text-[#05395e]/80">Feb 2024</p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="w-10 h-10 bg-[#38b6ff]/10 rounded-lg flex items-center justify-center mb-3">
                        <svg
                          className="w-5 h-5 text-[#38b6ff]"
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
                      </div>
                      <h4 className="font-medium text-[#05395e]">
                        Prescription
                      </h4>
                      <p className="text-sm text-[#05395e]/80">Jan 2024</p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="w-10 h-10 bg-[#b4b4b4]/20 rounded-lg flex items-center justify-center mb-3">
                        <svg
                          className="w-5 h-5 text-[#05395e]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          />
                        </svg>
                      </div>
                      <h4 className="font-medium text-[#05395e]">
                        Add more...
                      </h4>
                    </div>
                  </div>

                  <div className="bg-[#38b6ff]/10 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <svg
                        className="w-5 h-5 text-[#38b6ff] mr-2"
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
                      <h4 className="font-medium text-[#38b6ff]">AI Insight</h4>
                    </div>
                    <p className="text-sm text-[#0F172A]">
                      Your vitamin D levels show improvement since last test.
                      Consider outdoor activities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Features Section */}
      <section id="features" className="py-10 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-4xl font-bold mb-4">
                The three pillars redefining{" "}
                <span className="bg-gradient-to-r from-[#05395e] to-[#38b6ff] bg-clip-text text-transparent">
                  how you manage your health.
                </span>
              </h2>
              <p className="text-lg text-black max-w-3xl mx-auto">
                Kenko transforms how you manage, share, and leverage your health
                data with AI-powered tools designed for modern healthcare needs.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1: DICOM Sharing */}
              <div
                className="bg-gradient-to-br from-blue-400 to-blue-100 border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md
active:scale-95
 hover:-translate-y-2 rounded-xl p-8 transition-all hover:shadow-lg hover:shadow-blue-200/50 hover:from-blue-100 hover:to-blue-200 transform duration-300 cursor-pointer"
              >
                <div className="mb-6">
                  <div className="bg-[#38b6ff]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-md shadow-[#38b6ff]/20 border-2 border-white">
                    <svg
                      className="w-6 h-6 text-[#3C53E8]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[#0F172A]">
                    Effortless DICOM Sharing
                  </h3>
                  <p className="text-[#05395e]/80 mb-4">
                    View, annotate, and securely share radiology scans with any
                    doctor worldwide in seconds.
                  </p>
                  <a
                    onClick={() => (window.location.href = "/dicom")}
                    className="inline-flex items-center text-[#3C53E8] font-medium hover:text-[#3C53E8]/80"
                  >
                    Explore DICOM Sharing
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                </div>

                <div
                  className="bg-white rounded-lg p-4 shadow-sm cursor-pointer"
                  onClick={() => (window.location.href = "/dicom")}
                >
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center mr-2">
                      <svg
                        className="w-4 h-4 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">Brain MRI Scan</h4>
                      <p className="text-xs text-gray-500">DICOM • 452 MB</p>
                    </div>
                    <button className="ml-auto">
                      <svg
                        className="w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                        />
                      </svg>
                    </button>
                  </div>

                  <div className="bg-gray-100 rounded h-24 flex items-center justify-center mb-3">
                    <svg
                      className="w-10 h-10 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"
                      />
                    </svg>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex space-x-1">
                      <div className="w-6 h-2 bg-blue-200 rounded-full"></div>
                      <div className="w-6 h-2 bg-gray-200 rounded-full"></div>
                      <div className="w-6 h-2 bg-gray-200 rounded-full"></div>
                    </div>
                    <button className="bg-blue-600 text-white text-xs py-2 px-4 rounded-md font-medium">
                      Share with Dr. Smith
                    </button>
                  </div>
                </div>
              </div>

              {/* Feature 2: AI Medical Scanner */}
              <div
                className="bg-gradient-to-br from-blue-400 to-blue-100 border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md
active:scale-95
 hover:-translate-y-2 rounded-xl p-8 transition-all hover:shadow-lg hover:shadow-blue-200/50 hover:from-blue-100 hover:to-blue-200 transform duration-300 cursor-pointer"
              >
                <div className="mb-6">
                  <div className="bg-[#05395e]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-md shadow-[#05395e]/10 border-2 border-white">
                    <svg
                      className="w-6 h-6 text-[#3C53E8]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[#0F172A]">
                    AI Medical Scanner
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Simply take a photo of prescriptions, lab reports, or
                    documents. Our AI instantly structures the data.
                  </p>
                  <a
                    onClick={() => (window.location.href = "/scanner")}
                    className="inline-flex items-center text-[#3C53E8] font-medium hover:text-[#3C53E8]/80"
                  >
                    Explore Kenkoo's Scanner
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                </div>

                <div
                  className="bg-white rounded-lg p-4 shadow-sm cursor-pointer"
                  onClick={() => (window.location.href = "/scanner")}
                >
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center mr-2">
                      <svg
                        className="w-4 h-4 text-[#38b6ff]"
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
                    <div>
                      <h4 className="font-medium text-sm">
                        Point Camera at Document
                      </h4>
                    </div>
                  </div>

                  <div className="bg-gray-100 rounded h-24 flex flex-col items-center justify-center mb-3">
                    <svg
                      className="w-10 h-10 text-gray-400 mb-1"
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
                    <p className="text-xs text-gray-500">
                      Point camera at document
                    </p>
                  </div>

                  <div className="flex items-center text-xs text-gray-600">
                    <div className="flex items-center mr-4">
                      <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mr-1">
                        <svg
                          className="w-3 h-3 text-[#38b6ff]"
                          fill="none"
                          stroke="blue"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span>AI Processing...</span>
                    </div>
                    <div className="ml-auto">
                      <svg
                        className="w-5 h-5 text-[#38b6ff]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature 3: Global Specialists */}
              <div
                className="bg-gradient-to-br from-blue-400 to-blue-100 border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md
active:scale-95
 hover:-translate-y-1 transition-all rounded-xl p-8 hover:shadow-lg hover:shadow-blue-200/50 hover:from-blue-100 hover:to-blue-200 transform  duration-300 cursor-pointer"
              >
                <div className="mb-6">
                  <div className="bg-[#05395e]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-md shadow-purple-300/40 border-2 border-white">
                    <svg
                      className="w-6 h-6 text-[#3C53E8]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[#0F172A]">
                    Global Specialists & Monthly Support
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Connect with world-class specialists for second opinions,
                    plus monthly health check-ins with your care team.
                  </p>
                  <a
                    onClick={() => (window.location.href = "/consultancy")}
                    className="inline-flex items-center text-[#3C53E8] font-medium hover:text-[#3C53E8]/80"
                  >
                    Explore Kenkoo's Specialists
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                </div>

                <div
                  className="bg-white rounded-lg p-4 shadow-sm cursor-pointer border border-[#b4b4b4]/20"
                  onClick={() => (window.location.href = "/consultancy")}
                >
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#38b6ff]/10 rounded-md flex items-center justify-center mr-2">
                      <svg
                        className="w-4 h-4 text-[#38b6ff]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-[#05395e]">
                        Video Consultation
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3 relative">
                      <span className="text-xs font-medium">DS</span>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">Dr. Sarah Chen</h4>
                      <p className="text-xs text-gray-500">
                        Cardiologist • Singapore
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#38b6ff]/10 rounded-md py-2 px-3 text-xs text-[#05395e] mb-3 text-center">
                    Available for consultation
                  </div>

                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md font-medium text-sm hover:bg-purple-700 transition-colors">
                    Schedule Monthly Check-In
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Kenko is Different Section */}
      <section className="py-20 bg-white border-t border-[#b4b4b4]/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-6 text-[#05395e]">
                Why Kenko is{" "}
                <span className="bg-gradient-to-r from-[#05395e] to-[#38b6ff] bg-clip-text text-transparent">
                  Different
                </span>
              </h2>
              <p className="text-lg text-black max-w-4xl mx-auto">
                While traditional health apps focus on appointments and basic
                records, Kenko reimagines healthcare data with AI, global
                connectivity, and patient empowerment.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 mt-16 ">
              {/* Patient-First AI */}
              <div
                className="border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md
active:scale-95
hover:over:translate-y-0.5 text-center p-6 rounded-xl bg-gradient-to-br from-white to-gray-50 hover:from-gray-50 hover:to-gray-100 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg shadow-[#05395e]/10 cursor-pointer border"
              >
                <div className="bg-[#38b6ff]/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-md shadow-[#38b6ff]/20">
                  <svg
                    className="w-12 h-12 text-[#38b6ff]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313-12.454z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17.5 11a5.5 5.5 0 1 0 0 11a5.5 5.5 0 0 0 0-11z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15.5 13.5l4 4"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15.5 17.5l4-4"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#05395e]">
                  Patient-First AI
                </h3>
                <p className="text-black">
                  Advanced AI that works for you, not healthcare systems. Get
                  personalized insights and recommendations.
                </p>
              </div>

              {/* ABDM-Ready */}
              <div
                className="border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md
active:scale-95
hover:over:translate-y-0.5 text-center p-6 rounded-xl bg-gradient-to-br from-white to-gray-50 hover:from-gray-50 hover:to-gray-100 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg shadow-[#05395e]/10 cursor-pointer border"
              >
                <div className="bg-[#38b6ff]/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-md shadow-[#38b6ff]/20">
                  <svg
                    className="w-12 h-12 text-[#38b6ff]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#05395e]">
                  ABDM-Ready
                </h3>
                <p className="text-black">
                  Built for India's digital health ecosystem. Seamlessly
                  integrate with government health initiatives.
                </p>
              </div>

              {/* Global Network */}
              <div
                className="border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md
active:scale-95
hover:over:translate-y-0.5 text-center p-6 rounded-xl bg-gradient-to-br from-white to-gray-50 hover:from-gray-50 hover:to-gray-100 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg shadow-[#05395e]/10 cursor-pointer"
              >
                <div className="bg-[#38b6ff]/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-md shadow-[#38b6ff]/20">
                  <svg
                    className="w-12 h-12 text-[#38b6ff]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#05395e]">
                  Global Network
                </h3>
                <p className="text-black">
                  Access specialists worldwide. Break down geographical barriers
                  to quality healthcare.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#05395e] mb-6">
                Kenkoo means health™
              </h2>
              <p className="text-xl text-black max-w-3xl mx-auto">
                When organisations use Kenkoo, everyone benefits
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md"
              >
                <div className="w-16 h-16 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 ">
                  <svg
                    className="w-8 h-8 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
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
                <p className="text-gray-600 leading-relaxed mb-4">
                  Reduces in-person routine checkups & commutes.
                </p>
                <h3 className="text-xl font-semibold text-indigo-600">
                  Save Time
                </h3>
              </div>

              <div
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Patients can stay at home; no need for travel or long stays.
                </p>
                <h3 className="text-xl font-semibold text-emerald-600">
                  Lower Costs
                </h3>
              </div>

              <div
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md"
              >
                <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Reduces burnout and frustration for both clinicians &
                  patients.
                </p>
                <h3 className="text-xl font-semibold text-[#05395e]">
                  Happier
                </h3>
              </div>

              <div
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow border-t-1 border-l-1 border-b-4 border-r-4 border-slate-900
shadow-md"
              >
                <div className="w-16 h-16 bg-[#38b6ff]/10 rounded-xl flex items-center justify-center mb-6">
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
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <p className="text-black leading-relaxed mb-4">
                  Faster and clearer comms; keeps both parties aligned.
                </p>
                <h3 className="text-xl font-semibold text-[#05395e]">
                  Connected
                </h3>
              </div>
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

            <div className="bg-[#38b6ff]/10 backdrop-blur-sm rounded-xl p-8 mb-10">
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

      {/* Footer */}
      <footer className="bg-gray-900 text-[#b4b4b4] py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Logo and Description */}
            <div>
              <div className="flex items-center mb-2">
                {/* <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mr-2">
                  <img src="/public/kenkoologo.jpg" alt="" />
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

export default HomePage;
