import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

function DicomPage() {
  const [activeTab, setActiveTab] = useState("upload"); // 'upload' or 'link'
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [studyLink, setStudyLink] = useState("");
  const fileInputRef = useRef(null);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    const newFiles = Array.from(files);
    setSelectedFiles([...selectedFiles, ...newFiles]);
    // Here you would typically upload the files to your server
    console.log("Files selected:", newFiles);
  };

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleLinkChange = (e) => {
    setStudyLink(e.target.value);
  };

  const handleLoadStudy = () => {
    if (studyLink) {
      // Here you would typically process the link
      console.log("Loading study from link:", studyLink);
      // Implement your link processing logic here
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-white py-10 mb-5">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Left Column - Text Content */}
              <div className="lg:w-1/2 space-y-6">
                {/* HIPAA Badge */}
                <div className="inline-flex items-center bg-[#38b6ff]/10 rounded-full px-4 py-1 mb-4">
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
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <span className="text-sm font-medium text-[#05395e]">
                    HIPAA & ABDM Compliant
                  </span>
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] leading-tight">
                  Your Medical
                  <br />
                  <span className="text-[#3C53E8]">Imaging</span>
                  <br />
                  <span className="text-[#0F172A]">Simplified.</span>
                </h1>

                {/* Description */}
                <p className="text-lg text-[#05395e]/80">
                  View, store, and share MRI, CT, and X-Ray scans—
                  <br />
                  anywhere, anytime. No more CDs or expiring links.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <button
                    className="flex items-center rounded-xl
         border-t-2 border-l-2 border-b-4 border-r-4 border-slate-900
         shadow-md
         hover:bg-blue-700
         active:scale-95
         hover:-translate-y-0.5
         transition-all duration-200 bg-[#3C53E8] text-white px-6 py-3"
                    onClick={() => {
                      document
                        .getElementById("features")
                        .scrollIntoView({ behavior: "smooth" });
                    }}
                    // onClick={() => window.location.href = "https://kenko-dicom-vault-ca4395c6.base44.app/Dashboard"}
                  >
                    <svg
                      className="w-5 h-5 mr-2"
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
                    Upload DICOM
                  </button>
                  <button
                    className="relative z-[5] text-[#3C53E8]  sm:px-6 md:px-8 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg hover:bg-[#38b6ff]/20  w-full sm:w-auto
                    flex items-center justify-center gap-2 
           font-semibold
         px-10 py-3
         rounded-xl
       border-t-2 border-l-2 border-b-4 border-r-4 border-slate-900
         shadow-md
         active:scale-95
         hover:-translate-y-0.5
         transition-all duration-200"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Try Demo
                  </button>
                </div>

                {/* Feature Icons */}
                <div className="flex gap-6 pt-6">
                  <div className="flex items-center">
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
                    <span className="text-sm text-[#05395e]/80">
                      Instant Access
                    </span>
                  </div>
                  <div className="flex items-center">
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
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    <span className="text-sm text-[#05395e]/80">
                      Secure Storage
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column - DICOM Viewer Mockup */}
              <div className="lg:w-1/2 w-full">
                <div className="relative max-w-md mx-auto lg:mx-0">
                  <div className="bg-white rounded-lg shadow-xl overflow-hidden transition-transform duration-300 scale-100 md:scale-110 lg:scale-125 translate-x-0 md:translate-x-10 lg:translate-x-20 translate-y-5">
                    {/* Browser-like header */}
                    <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-4 py-2 flex items-center">
                      <div className="flex space-x-2 mr-4">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <span className="text-[#3C53E8] text-sm">
                        Kenkoo DICOM Viewer
                      </span>
                    </div>

                    {/* Patient info bar */}
                    <div className="bg-white px-4 py-2 border-b flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        Patient: Rahul Sharma
                      </span>
                      <span className="text-sm text-gray-600">
                        Study: CT Abdomen
                      </span>
                    </div>

                    {/* DICOM viewer grid */}
                    {/* <div className="grid grid-cols-2 gap-px bg-gray-800">
                      <div className="aspect-square bg-gray-900 p-2">
                        <div className="text-xs text-[#38b6ff] mb-1">
                          Slice 45/128
                        </div>
                        <div className="w-full h-[calc(100%-20px)] bg-black"></div>
                      </div>
                      <div className="aspect-square bg-gray-900 p-2">
                        <div className="text-xs text-right text-[#38b6ff] mb-1">
                          WW: 350 WL: 50
                        </div>
                        <div className="w-full h-[calc(100%-20px)] bg-black"></div>
                      </div>
                      <div className="aspect-square bg-gray-900 p-2">
                        <div className="w-full h-[calc(100%-0px)] bg-black"></div>
                      </div>
                      <div className="aspect-square bg-gray-900 p-2">
                        <div className="w-full h-[calc(100%-0px)] bg-black"></div>
                      </div>
                    </div> */}

                    {/* Dicom Image */}
                    {/* Scan Viewer with REAL Image */}
                    <div className="relative h-72 bg-slate-900  overflow-hidden border-2 border-slate-200 group shadow-inner">
                      {/* MRI Image */}
                      <img
                        src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1200"
                        alt="Brain MRI Scan"
                        className="opacity-80 w-full h-full object-cover mix-blend-overlay"
                      />

                      {/* Overlay Grids */}
                      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(59,130,246,.1)_25%,rgba(59,130,246,.1)_26%,transparent_27%,transparent_74%,rgba(59,130,246,.1)_75%,rgba(59,130,246,.1)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(59,130,246,.1)_25%,rgba(59,130,246,.1)_26%,transparent_27%,transparent_74%,rgba(59,130,246,.1)_75%,rgba(59,130,246,.1)_76%,transparent_77%,transparent)] bg-[length:30px_30px] z-10 pointer-events-none"></div>

                      {/* Animated Scanning Beam */}
                      <div className="absolute w-full h-1 bg-medical-500/80 shadow-[0_0_20px_rgba(59,130,246,1)] animate-scan z-20"></div>

                      {/* UI Overlays */}
                      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
                        <div className="bg-black/50 backdrop-blur text-white text-[10px] px-2 py-1 rounded border border-white/20 font-mono">
                          Zoom: 120%
                        </div>
                        <div className="bg-black/50 backdrop-blur text-white text-[10px] px-2 py-1 rounded border border-white/20 font-mono">
                          Contrast: +15
                        </div>
                      </div>

                      <div className="absolute bottom-4 left-4 z-20">
                        <div className="text-xs text-medical-200 font-mono bg-black/60 px-2 py-1 rounded">
                          Series: T2_FLAIR_AXIAL
                        </div>
                      </div>
                    </div>

                    {/* Controls bar */}
                    <div className="bg-white px-4 py-2 flex justify-center space-x-4">
                      <button className="px-3 py-1 bg-[#38b6ff]/10 text-[#05395e] rounded-md text-sm">
                        Zoom
                      </button>
                      <button className="px-3 py-1 bg-[#b4b4b4]/10 text-[#05395e] rounded-md text-sm">
                        Pan
                      </button>
                      <button className="px-3 py-1 bg-[#b4b4b4]/10 text-[#05395e] rounded-md text-sm">
                        Measure
                      </button>
                      <button className="px-3 py-1 bg-[#b4b4b4]/10 text-[#05395e] rounded-md text-sm">
                        WW/WL
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Bring Your Scans to Kenko Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#0F172A] mb-3">
                How to Bring Your Scans to{" "}
                <span className="text-[#3C53E8]">Kenko</span>
              </h2>
              <p className="text-lg text-[#05395e]/80">
                Three simple steps to access your medical imaging anywhere,
                anytime
              </p>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start mt-16 relative">
              {/* Connecting Line */}
              <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-0.5 bg-gray-200"></div>

              {/* Step 1 */}
              <div className="flex flex-col items-center text-center mb-12 md:mb-0 md:w-1/3">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#38b6ff]/10 flex items-center justify-center text-2xl font-bold text-[#38b6ff] absolute -left-7 -top-7">
                    1
                  </div>
                  <div className="w-16 h-16 rounded-full bg-[#05395e] flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-white"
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
                <h3 className="text-xl font-bold text-[#05395e] mb-3">
                  Upload Directly or Paste a Link
                </h3>
                <p className="text-[#05395e]/80 px-4">
                  Drag-and-drop your DICOM files or paste the link provided by
                  your lab.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center mb-12 md:mb-0 md:w-1/3">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#38b6ff]/10 flex items-center justify-center text-2xl font-bold text-[#38b6ff] absolute -left-7 -top-7">
                    2
                  </div>
                  <div className="w-16 h-16 rounded-full bg-[#05395e] flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#05395e] mb-3">
                  Use Our Web-Based DICOM Viewer
                </h3>
                <p className="text-[#05395e]/80 px-4">
                  Scroll through slices, adjust contrast, zoom, pan, and
                  measure—all in your browser.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center md:w-1/3">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#38b6ff]/10 flex items-center justify-center text-2xl font-bold text-[#38b6ff] absolute -left-7 -top-7">
                    3
                  </div>
                  <div className="w-16 h-16 rounded-full bg-[#05395e] flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-white"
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
                <h3 className="text-xl font-bold text-[#05395e] mb-3">
                  Share with Doctors. No Expiry.
                </h3>
                <p className="text-[#05395e]/80 px-4">
                  Generate a secure link to send to your physician. No downloads
                  required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DICOM Studies Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#0F172A] mb-3">
                Your <span className="text-[#3C53E8]">DICOM Studies</span>{" "}
                Library
              </h2>
              <p className="text-lg text-[#0F172A]/80">
                All your medical imaging in one secure place, organized and
                accessible
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="border-b border-gray-200">
                <div className="flex p-4">
                  <div className="w-1/2 font-medium text-gray-700">Study</div>
                  <div className="hidden sm:block w-1/4 font-medium text-gray-700">
                    Date
                  </div>
                  <div className="w-1/2 sm:w-1/4 font-medium text-gray-700 text-right sm:text-left">
                    Actions
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                <div className="flex items-center p-4 hover:bg-gray-50 transition-colors">
                  <div className="w-1/2">
                    <div className="font-medium">Brain MRI</div>
                    <div className="text-sm text-gray-500">
                      128 images • 24MB
                    </div>
                  </div>
                  <div className="hidden sm:block w-1/4 text-gray-600">
                    May 12, 2023
                  </div>
                  <div className="w-1/2 sm:w-1/4 flex space-x-2 justify-end sm:justify-start">
                    <button className="p-2 text-[#38b6ff] hover:bg-[#38b6ff]/10 rounded-full">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    </button>
                    <button className="p-2 text-[#38b6ff] hover:bg-[#38b6ff]/10 rounded-full">
                      <svg
                        className="w-5 h-5"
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
                    <button className="p-2 text-[#38b6ff] hover:bg-[#38b6ff]/10 rounded-full">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="flex items-center p-4 hover:bg-gray-50 transition-colors">
                  <div className="w-1/2">
                    <div className="font-medium">Chest X-Ray</div>
                    <div className="text-sm text-gray-500">2 images • 8MB</div>
                  </div>
                  <div className="hidden sm:block w-1/4 text-gray-600">
                    Apr 3, 2023
                  </div>
                  <div className="w-1/2 sm:w-1/4 flex space-x-2 justify-end sm:justify-start">
                    <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    </button>
                    <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full">
                      <svg
                        className="w-5 h-5"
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
                    <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="flex items-center p-4 hover:bg-gray-50 transition-colors">
                  <div className="w-1/2">
                    <div className="font-medium">Abdominal CT</div>
                    <div className="text-sm text-gray-500">
                      256 images • 48MB
                    </div>
                  </div>
                  <div className="hidden sm:block w-1/4 text-gray-600">
                    Feb 18, 2023
                  </div>
                  <div className="w-1/2 sm:w-1/4 flex space-x-2 justify-end sm:justify-start">
                    <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    </button>
                    <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full">
                      <svg
                        className="w-5 h-5"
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
                    <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-200">
                <button className="w-full py-2 bg-[#38b6ff]/10 text-[#05395e] rounded-md hover:bg-[#38b6ff]/20 transition-colors flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-2"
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
                  Upload New Study
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Try the Kenko DICOM Viewer Section */}
      <section id="features" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-[#0F172A]mb-3">
                Try the Kenko{" "}
                <span className="text-[#3C53E8]">DICOM Viewer</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                See how easy it is to work with your medical imaging. Upload
                files or use our demo scan.
              </p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center mb-6">
              <div className="grid grid-cols-2 w-full max-w-md">
                <button
                  onClick={() => handleTabChange("upload")}
                  className={`flex items-center justify-center py-3 px-6 border-b-2 ${
                    activeTab === "upload"
                      ? "border-[#38b6ff] text-[#38b6ff]"
                      : "border-gray-200 text-gray-500 hover:text-gray-700"
                  } font-medium`}
                >
                  <svg
                    className="w-5 h-5 mr-2"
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
                  Upload Files
                </button>
                <button
                  onClick={() => handleTabChange("link")}
                  className={`flex items-center justify-center py-3 px-6 border-b-2 ${
                    activeTab === "link"
                      ? "border-[#38b6ff] text-[#38b6ff]"
                      : "border-gray-200 text-gray-500 hover:text-gray-700"
                  } font-medium`}
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                    />
                  </svg>
                  Paste Link
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {activeTab === "upload" ? (
                <div className="p-8">
                  <div
                    className={`border-2 border-dashed ${
                      isDragging
                        ? "border-[#38b6ff] bg-[#38b6ff]/10"
                        : "border-[#38b6ff]/20 bg-[#38b6ff]/5"
                    } rounded-lg p-8 flex flex-col items-center justify-center`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <div className="w-20 h-20 bg-[#38b6ff]/10 rounded-full flex items-center justify-center mb-4">
                      <svg
                        className="w-10 h-10 text-[#38b6ff]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Drag & Drop DICOM files here
                    </h3>
                    <p className="text-gray-600 mb-6">
                      or click to browse your files
                    </p>
                    <button
                      className="bg-[#3C53E8] hover:bg-[#3C53E8]/90 text-white py-2 px-6 rounded-md transition-all duration-300"
                      onClick={handleBrowseClick}
                    >
                      Browse Files
                    </button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      multiple
                      accept=".dcm,.dicom"
                      onChange={handleFileInputChange}
                    />
                    <p className="text-xs text-gray-500 mt-6">
                      Supported formats: .dcm, .dicom (max 100MB per file)
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-8">
                  <div className="flex flex-col items-center">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                      Paste DICOM Study Link
                    </h3>
                    <p className="text-gray-600 mb-8 text-center">
                      Enter the link provided by your hospital or imaging center
                    </p>
                    <div className="w-full max-w-lg mb-6">
                      <input
                        type="text"
                        value={studyLink}
                        onChange={handleLinkChange}
                        placeholder="https://example-hospital.com/study/..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <button
                      className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-8 rounded-lg font-medium transition-all duration-300 flex items-center"
                      onClick={handleLoadStudy}
                    >
                      <svg
                        className="w-5 h-5 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                        />
                      </svg>
                      Load Study
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Store Your Scans in Kenko? Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#0F172A] mb-3">
                Why Store Your Scans in{" "}
                <span className="text-[#3C53E8]">Kenkoo</span>?
              </h2>
              <p className="text-lg text-gray-600">
                Professional-grade medical imaging tools designed for patients
                and healthcare providers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-300 p-3 rounded-full mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Web-Based DICOM Viewer
                </h3>
                <p className="text-gray-600 text-center">
                  No software installs required
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-300 p-3 rounded-full mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Permanent Storage
                </h3>
                <p className="text-gray-600 text-center">
                  No expired links or lost files
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-300 p-3 rounded-full mb-4">
                  <svg
                    className="w-8 h-8 text-white"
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
                <h3 className="text-xl font-semibold mb-2">
                  HIPAA & ABDM Compliant
                </h3>
                <p className="text-gray-600 text-center">
                  Your medical data is secure
                </p>
              </div>

              {/* Card 4 */}
              <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-300 p-3 rounded-full mb-4">
                  <svg
                    className="w-8 h-8 text-white"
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
                <h3 className="text-xl font-semibold mb-2">
                  Share with One Click
                </h3>
                <p className="text-gray-600 text-center">
                  Securely share with healthcare providers
                </p>
              </div>

              {/* Card 5 */}
              <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-300 p-3 rounded-full mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Works on Phone & Desktop
                </h3>
                <p className="text-gray-600 text-center">
                  Responsive design for any device
                </p>
              </div>

              {/* Card 6 */}
              <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-300 p-3 rounded-full mb-4">
                  <svg
                    className="w-8 h-8 text-white"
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
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Instant Processing
                </h3>
                <p className="text-gray-600 text-center">
                  Upload and view immediately
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is This For? Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">
                Who Is This For?
              </h2>
              <p className="text-lg text-gray-600">
                Kenko serves everyone in the healthcare ecosystem with secure,
                accessible medical imaging
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* For Patients Card */}
              <div className="bg-white rounded-xl shadow-md p-8 transition-all duration-300 hover:shadow-lg">
                <div className="flex flex-col items-center mb-6">
                  <div className="bg-teal-500 rounded-full p-4 mb-4">
                    <svg
                      className="w-10 h-10 text-white"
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
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    For Patients
                  </h3>
                </div>
                <p className="text-gray-600 text-center mb-6">
                  Tired of carrying CDs and dealing with expired links
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-teal-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-teal-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Access your scans anywhere, anytime
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-teal-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-teal-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Never lose your medical imaging again
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-teal-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-teal-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Share easily with any healthcare provider
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-teal-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-teal-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Keep your complete medical history in one place
                    </span>
                  </li>
                </ul>
              </div>

              {/* For Doctors Card */}
              <div className="bg-white rounded-xl shadow-md p-8 transition-all duration-300 hover:shadow-lg">
                <div className="flex flex-col items-center mb-6">
                  <div className="bg-blue-500 rounded-full p-4 mb-4">
                    <svg
                      className="w-10 h-10 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    For Doctors
                  </h3>
                </div>
                <p className="text-gray-600 text-center mb-6">
                  Healthcare providers who need reliable access to patient
                  imaging
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-blue-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Instant access to patient studies
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-blue-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Professional-grade viewing tools
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-blue-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Secure sharing between colleagues
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-blue-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                    </div>
                    <span className="text-gray-600">
                      No software installation required
                    </span>
                  </li>
                </ul>
              </div>

              {/* For Clinics Card */}
              <div className="bg-white rounded-xl shadow-md p-8 transition-all duration-300 hover:shadow-lg">
                <div className="flex flex-col items-center mb-6">
                  <div className="bg-purple-500 rounded-full p-4 mb-4">
                    <svg
                      className="w-10 h-10 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    For Clinics
                  </h3>
                </div>
                <p className="text-gray-600 text-center mb-6">
                  Medical facilities looking for lightweight PACS alternatives
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-purple-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Cost-effective storage solution
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-purple-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Quick patient onboarding
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-purple-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Seamless integration workflow
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-purple-100 flex items-center justify-center mr-3 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                    </div>
                    <span className="text-gray-600">
                      Reduce IT infrastructure needs
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Organize Your Medical Images Section */}
      <section className="py-16 bg-gradient-to-br from-gray-800 via-gray-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-5xl font-bold mb-4">
              Ready to Organize Your <br />
              <span className="text-cyan-400">Medical Images?</span>
            </h2>
            <p className="text-lg mb-12">
              Join thousands of users who trust Kenko with their health data
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Stats Item 1 */}
              <div className="flex flex-col items-center">
                <div className="mb-4">
                  <svg
                    className="w-12 h-12 text-cyan-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold mb-1">10,000+</h3>
                <p className="text-gray-400">Healthcare Professionals</p>
              </div>

              {/* Stats Item 2 */}
              <div className="flex flex-col items-center">
                <div className="mb-4">
                  <svg
                    className="w-12 h-12 text-cyan-400"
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
                <h3 className="text-3xl font-bold mb-1">99.9%</h3>
                <p className="text-gray-400">Uptime Guarantee</p>
              </div>

              {/* Stats Item 3 */}
              <div className="flex flex-col items-center">
                <div className="mb-4">
                  <svg
                    className="w-12 h-12 text-cyan-400"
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
                </div>
                <h3 className="text-3xl font-bold mb-1">&lt;3s</h3>
                <p className="text-gray-400">Average Load Time</p>
              </div>
            </div>

            {/* Email Signup Form */}
            <div className="max-w-xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-grow px-4 py-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
                <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-md transition-all duration-300 flex items-center justify-center">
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
              <p className="text-sm text-gray-400 mt-3">
                Free during beta • No credit card required • Cancel anytime
              </p>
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

export default DicomPage;

// DicomViewer.jsx
// import React from "react";

// const DicomViewer = () => {
//   return (
//     <div style={{ width: "100%", height: "100vh" }}>
//       <iframe
//         src="https://kenko-dicom-vault-ca4395c6.base44.app/"
//         title="DICOM Viewer"
//         width="100%"
//         height="100%"
//         style={{ border: "none" }}
//       ></iframe>
//     </div>
//   );
// };

// export default DicomViewer;
