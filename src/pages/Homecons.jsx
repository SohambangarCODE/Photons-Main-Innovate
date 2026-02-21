import React from "react";

function ConsultancyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-16">
        <div className="max-w-7xl mx-auto">
          {/* Autism Care Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12 flex flex-col md:flex-row">
            <div className="md:w-1/2 pr-0 md:pr-8">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 rounded-full p-1.5 mr-2">
                  <svg
                    className="w-4 h-4 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-blue-600 text-sm font-medium">
                  Continuous Care for Chronic Conditions
                </span>
              </div>

              <h2 className="text-4xl font-bold mb-4 leading-tight">
                <span className="text-gray-900">Your Child's Autism</span>
                <br />
                <span className="text-gray-900">Care </span>
                <span className="text-red-500">Shouldn't Feel</span>
                <br />
                <span className="text-blue-500">This Isolating.</span>
              </h2>

              <p className="text-gray-700 mb-6">
                Kenko Care provides a dedicated team and ongoing access to
                global specialists for continuous support, not just one-off
                chats.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  className="bg-blue-600 text-white px-6 py-2.5 rounded-md font-medium flex items-center"
                //   onClick={() =>
                //     (window.location.href =
                //       "https://kenko-health-3dd97c51.base44.app/Home")
                //   }
                >
                  Kenkoo Consultancy
                  <svg
                    className="w-4 h-4 ml-2"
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
                <button className="border border-gray-300 text-gray-700 px-6 py-2.5 rounded-md font-medium">
                  Speak to Our Team
                </button>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mt-8">
                <p className="text-blue-800 text-sm">
                  "For families managing diabetes, autism, cancer, cardiac
                  conditions, and other long-term health challenges—you deserve
                  more than episodic care."
                </p>
              </div>
            </div>

            <div className="md:w-1/2 mt-8 md:mt-0 flex items-center justify-center">
              <div className="bg-teal-50 rounded-lg p-6 w-full max-w-sm">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center">
                    <div className="bg-teal-100 p-2 rounded-md">
                      <svg
                        className="w-5 h-5 text-teal-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-gray-100 p-2 rounded-md">
                      <svg
                        className="w-5 h-5 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6h16M4 12h16M4 18h16"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center mb-6">
                  <div className="bg-teal-500 rounded-full p-4">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                <h3 className="text-center text-lg font-semibold mb-1">
                  Doctor + Family Consultation
                </h3>
                <p className="text-center text-sm text-gray-600 mb-6">
                  With complete medical history context
                </p>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">
                      Medical History Reviewed
                    </span>
                    <span className="text-green-600 flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Complete
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">
                      Specialist Preparation
                    </span>
                    <span className="text-blue-600 flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Pre-Call Review Done
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Care Coordinator</span>
                    <span className="text-purple-600 flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Standing By
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Standard Healthcare Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-4xl font-bold text-center mb-4">
              <span className="text-gray-900">
                Standard Healthcare is Built for{" "}
              </span>
              <span className="text-red-500">Episodes</span>
              <span className="text-gray-900">, Not </span>
              <span className="text-blue-500">Journeys</span>
              <span className="text-gray-900">.</span>
            </h2>

            <p className="text-gray-700 text-center mb-12 max-w-4xl mx-auto">
              When you're managing a lifelong condition, the 15-minute annual
              checkup isn't enough. The anxiety, the unanswered questions, the
              constant uncertainty—this is the reality between doctor's visits.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="bg-red-50 rounded-lg p-4 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-red-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                  <svg
                    className="w-5 h-5 text-red-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                  The 3 AM Panic
                </h3>
                <p className="text-gray-700 mb-4">
                  "A new symptom appears. Who do you call? The doctor's office
                  is closed."
                </p>
                <p className="text-gray-500 italic text-sm">
                  Anxiety and helplessness when you need help most
                </p>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="bg-red-50 rounded-lg p-4 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-red-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                  <svg
                    className="w-5 h-5 text-red-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Fragmented Advice
                </h3>
                <p className="text-gray-700 mb-4">
                  "Each specialist only sees a piece of the puzzle. No one
                  oversees the complete picture."
                </p>
                <p className="text-gray-500 italic text-sm">
                  Confusion from conflicting medical opinions
                </p>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="bg-red-50 rounded-lg p-4 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-red-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                  <svg
                    className="w-5 h-5 text-red-500 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                  The Unknown Unknowns
                </h3>
                <p className="text-gray-700 mb-4">
                  "Is this treatment the world's best? Or just the best your
                  local hospital offers?"
                </p>
                <p className="text-gray-500 italic text-sm">
                  Doubt about whether you're getting optimal care
                </p>
              </div>
            </div>
          </div>

          {/* Hidden Cost of Fragmented Care Section */}
          <div className="bg-gradient-to-r from-red-50 to-amber-50 rounded-lg p-8 mb-12">
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="bg-red-100 rounded-full p-3">
                  <svg
                    className="w-6 h-6 text-red-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
                The Hidden Cost of Fragmented Care
              </h2>

              <div className="grid md:grid-cols-3 gap-8 mb-10">
                <div className="text-center">
                  <div className="text-4xl font-bold text-red-500 mb-2">
                    73%
                  </div>
                  <p className="text-gray-600 text-sm">
                    of chronic patients report feeling lost between appointments
                  </p>
                </div>

                <div className="text-center">
                  <div className="text-4xl font-bold text-orange-500 mb-2">
                    6 months
                  </div>
                  <p className="text-gray-600 text-sm">
                    average wait time for specialist appointments
                  </p>
                </div>

                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-500 mb-2">
                    4.2
                  </div>
                  <p className="text-gray-600 text-sm">
                    different doctors seen before getting proper diagnosis
                  </p>
                </div>
              </div>

              <p className="text-center text-gray-700 max-w-3xl mx-auto">
                You shouldn't have to navigate your health journey alone,
                wondering if you're getting the best care possible, or feeling
                lost between disconnected appointments.
              </p>
            </div>
          </div>

          {/* A New Standard of Continuous Care Section */}
          <div className="bg-white rounded-lg p-8 mb-12">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-4">
                <span className="text-gray-900">A New Standard of </span>
                <span className="text-blue-500">Continuous </span>
                <span className="text-green-500">Care.</span>
              </h2>

              <p className="text-center text-gray-700 mb-10 max-w-3xl mx-auto">
                Kenko Care is a monthly subscription that provides a dedicated
                health team, ensuring you have expert guidance and support every
                step of the way, powered by your complete health vault.
              </p>

              <div className="grid md:grid-cols-3 gap-8">
                {/* Card 1 - Your Dedicated Health Ally */}
                <div className="bg-gray-50 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="flex justify-between mb-6">
                    <div className="bg-blue-500 rounded-lg p-3 w-12 h-12 flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 005 10a6 6 0 0012 0c0-.352-.035-.696-.1-1.028A5 5 0 0010 11z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    Your Dedicated Health Ally
                  </h3>
                  <p className="text-blue-500 text-sm font-medium mb-4">
                    Your Care Navigator
                  </p>

                  <p className="text-gray-600 mb-6">
                    A single point of contact—a trained professional—who
                    coordinates your care, answers questions, and ensures
                    nothing falls through the cracks.
                  </p>

                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Personal relationship with your care team
                      </span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Proactive follow-ups on your treatment
                      </span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Seamless coordination between specialists
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Card 2 - Access World-Class Expertise */}
                <div className="bg-gray-50 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative">
                  <div className="absolute -top-3 right-6">
                    <div className="bg-green-500 text-white text-xs px-3 py-1 rounded-full font-medium flex items-center">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Hero Feature
                    </div>
                  </div>

                  <div className="flex justify-between mb-6">
                    <div className="bg-green-500 rounded-lg p-3 w-12 h-12 flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    Access World-Class Expertise
                  </h3>
                  <p className="text-green-500 text-sm font-medium mb-4">
                    Global Second Opinions
                  </p>

                  <p className="text-gray-600 mb-6">
                    This is our main feature. Get consultations with top
                    super-specialists from across the globe. They review your
                    entire medical history in your Kenko vault before the call,
                    leading to deeply informed opinions, not just conversations.
                  </p>

                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Pre-reviewed medical history before consultation
                      </span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Access to specialists from top global hospitals
                      </span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Informed treatment recommendations, not guesswork
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Card 3 - Peace of Mind, Day or Night */}
                <div className="bg-gray-50 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="flex justify-between mb-6">
                    <div className="bg-purple-500 rounded-lg p-3 w-12 h-12 flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    Peace of Mind, Day or Night
                  </h3>
                  <p className="text-purple-500 text-sm font-medium mb-4">
                    24/7 Medical Support
                  </p>

                  <p className="text-gray-600 mb-6">
                    Urgent chat support for medication questions, side effects,
                    and triage. Because health questions don't only happen from
                    9 to 5.
                  </p>

                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Immediate response to urgent concerns
                      </span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Medication guidance and side effect support
                      </span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Professional triage when you need it most
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* How a Truly Informed Second Opinion Works Section */}
          <div className="bg-blue-50 py-16">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-4xl font-bold text-center mb-4">
                <span className="text-gray-900">How a Truly Informed </span>
                <span className="text-blue-500">Second Opinion </span>
                <span className="text-green-500">Works.</span>
              </h2>

              <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto">
                This isn't a quick chat with a random doctor. This is a
                comprehensive review of your case by a global specialist who
                understands your complete health journey.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                {/* Step 1 */}
                <div className="bg-white rounded-xl p-6 shadow-lg relative border-t-4 border-blue-500 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                  <div className="flex justify-center mb-6">
                    <div className="bg-gradient-to-br from-blue-500 to-green-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-lg shadow-md transform transition-transform duration-300 hover:rotate-12">
                      1
                    </div>
                  </div>

                  <div className="flex justify-center mb-4">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-lg p-3 w-14 h-14 flex items-center justify-center shadow-md transform transition-all duration-300 hover:rotate-6">
                      <svg
                        className="w-7 h-7 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-center text-gray-900 mb-2 relative">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                      You Share Your Vault
                    </span>
                  </h3>

                  <p className="text-center text-gray-600 mb-4">
                    You grant one-time access to your specialist. They see your
                    MRI scans, lab trends, and full history.
                  </p>

                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-400 transform transition-all duration-300 hover:shadow-md">
                    <p className="text-blue-700 text-sm font-medium">
                      Secure, HIPAA-compliant access to your complete medical
                      records
                    </p>
                  </div>

                  {/* Right arrow for desktop */}
                  <div className="hidden md:block absolute -right-10 top-1/2 transform -translate-y-1/2 z-10">
                    <svg
                      className="w-14 h-14 text-blue-300 animate-pulse"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="bg-white rounded-xl p-6 shadow-lg relative border-t-4 border-blue-500 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                  <div className="flex justify-center mb-6">
                    <div className="bg-gradient-to-br from-blue-500 to-green-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-lg shadow-md transform transition-transform duration-300 hover:rotate-12">
                      2
                    </div>
                  </div>

                  <div className="flex justify-center mb-4">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-lg p-3 w-14 h-14 flex items-center justify-center shadow-md transform transition-all duration-300 hover:rotate-6">
                      <svg
                        className="w-7 h-7 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9 9a2 2 0 114 0 2 2 0 01-4 0z" />
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a4 4 0 00-3.446 6.032l-2.261 2.26a1 1 0 101.414 1.415l2.261-2.261A4 4 0 1011 5z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-center text-gray-900 mb-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                      Pre-Call Review
                    </span>
                  </h3>

                  <p className="text-center text-gray-600 mb-4">
                    The specialist studies your complete file before the video
                    call.
                  </p>

                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-400 transform transition-all duration-300 hover:shadow-md">
                    <p className="text-blue-700 text-sm font-medium">
                      30+ minutes of preparation time studying your case
                      specifically
                    </p>
                  </div>

                  {/* Right arrow for desktop */}
                  <div className="hidden md:block absolute -right-10 top-1/2 transform -translate-y-1/2 z-10">
                    <svg
                      className="w-14 h-14 text-blue-300 animate-pulse"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="bg-white rounded-xl p-6 shadow-lg relative border-t-4 border-blue-500 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                  <div className="flex justify-center mb-6">
                    <div className="bg-gradient-to-br from-blue-500 to-green-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-lg shadow-md transform transition-transform duration-300 hover:rotate-12">
                      3
                    </div>
                  </div>

                  <div className="flex justify-center mb-4">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-lg p-3 w-14 h-14 flex items-center justify-center shadow-md transform transition-all duration-300 hover:rotate-6">
                      <svg
                        className="w-7 h-7 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-center text-gray-900 mb-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                      The Informed Conversation
                    </span>
                  </h3>

                  <p className="text-center text-gray-600 mb-4">
                    The 30-minute call is spent discussing a plan, not just
                    explaining your history.
                  </p>

                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-400 transform transition-all duration-300 hover:shadow-md">
                    <p className="text-blue-700 text-sm font-medium">
                      Focus on solutions and next steps, not wasted time on
                      background
                    </p>
                  </div>

                  {/* Right arrow for desktop */}
                  <div className="hidden md:block absolute -right-10 top-1/2 transform -translate-y-1/2 z-10">
                    <svg
                      className="w-14 h-14 text-blue-300 animate-pulse"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="bg-white rounded-xl p-6 shadow-lg relative border-t-4 border-green-500 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                  <div className="flex justify-center mb-6">
                    <div className="bg-gradient-to-br from-blue-500 to-green-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-lg shadow-md transform transition-transform duration-300 hover:rotate-12">
                      4
                    </div>
                  </div>

                  <div className="flex justify-center mb-4">
                    <div className="bg-gradient-to-r from-green-600 to-green-400 rounded-lg p-3 w-14 h-14 flex items-center justify-center shadow-md transform transition-all duration-300 hover:rotate-6">
                      <svg
                        className="w-7 h-7 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-center text-gray-900 mb-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-400">
                      Written Summary & Next Steps
                    </span>
                  </h3>

                  <p className="text-center text-gray-600 mb-4">
                    You receive a detailed report with recommendations to
                    discuss with your local doctor.
                  </p>

                  <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg border-l-4 border-green-400 transform transition-all duration-300 hover:shadow-md">
                    <p className="text-green-700 text-sm font-medium">
                      Actionable insights you can share with your entire care
                      team
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stop Navigating Alone Section */}
        <div className="bg-gradient-to-br my-12 w-full from-blue-600 via-blue-700 to-green-600 py-16 text-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-6">
              Stop Navigating <span className="text-yellow-300">Alone.</span>
            </h2>

            <p className="text-center mb-12 max-w-3xl mx-auto">
              Join Kenko Care and turn uncertainty into a managed plan. Get the
              continuous support and global expertise your health journey
              deserves.
            </p>

            {/* Testimonial Box */}
            <div className="bg-blue-700/30 backdrop-blur-sm rounded-xl p-8 mb-12 max-w-3xl mx-auto shadow-lg border border-blue-400/20">
              <p className="italic text-white/90 mb-4">
                "For the first time in years, I feel like someone understands my
                complete health picture. My Kenko Care specialist had reviewed
                all my records before our call. It wasn't just another
                appointment—it was a real conversation about getting better."
              </p>
              <p className="font-medium text-right">
                — Sarah M., Managing Type 2 Diabetes
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              <a
                href="#subscribe"
                className="bg-white text-blue-600 hover:bg-blue-50 transition-colors px-6 py-3 rounded-lg font-medium flex items-center gap-2 shadow-lg"
              >
                Subscribe to Kenko Care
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
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
              <a
                href="#learn-more"
                className="border border-white/50 hover:bg-white/10 transition-colors px-6 py-3 rounded-lg font-medium"
              >
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {/* Stat 1 */}
              <div className="flex flex-col items-center">
                <div className="mb-4">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="text-3xl font-bold mb-1">10,000+ patients</div>
                <div className="text-blue-100">trust Kenko Care</div>
              </div>

              {/* Stat 2 */}
              <div className="flex flex-col items-center">
                <div className="mb-4">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="text-3xl font-bold mb-1">500+ specialists</div>
                <div className="text-blue-100">globally connected</div>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col items-center">
                <div className="mb-4">
                  <div className="flex">
                    <svg
                      className="w-6 h-6 text-yellow-300"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <svg
                      className="w-6 h-6 text-yellow-300"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <svg
                      className="w-6 h-6 text-yellow-300"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <svg
                      className="w-6 h-6 text-yellow-300"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <svg
                      className="w-6 h-6 text-yellow-300"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                </div>
                <div className="text-3xl font-bold mb-1">4.9/5 rating</div>
                <div className="text-blue-100">patient satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-4">
              <span className="text-gray-900">Questions About </span>
              <span className="text-blue-500">Continuous </span>
              <span className="text-green-500">Care?</span>
            </h2>

            <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto">
              Understanding how Kenko Care transforms your healthcare experience
            </p>

            <div className="space-y-4 max-w-3xl mx-auto">
              {/* Question 1 */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none"
                  onClick={() => {
                    const content = document.getElementById("faq-1");
                    content.classList.toggle("hidden");
                    document
                      .getElementById("chevron-1")
                      .classList.toggle("rotate-180");
                  }}
                >
                  <div className="flex items-center">
                    <div className="bg-gradient-to-r from-teal-500 to-blue-500 rounded-lg p-2 mr-4">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="font-medium text-gray-800">
                      How is this different from Practo or another telemed app?
                    </span>
                  </div>
                  <svg
                    id="chevron-1"
                    className="w-5 h-5 text-gray-500 transform transition-transform duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <div id="faq-1" className="hidden px-6 pb-4">
                  <p className="text-gray-600">
                    We provide continuous care with a dedicated team and
                    informed second opinions based on your full medical history,
                    not one-off chats with random doctors. Your specialist
                    reviews your complete medical vault—including MRI scans, lab
                    trends, and past records—before every consultation. This
                    means informed conversations about treatment plans, not just
                    symptom descriptions.
                  </p>
                </div>
              </div>

              {/* Question 2 */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none"
                  onClick={() => {
                    const content = document.getElementById("faq-2");
                    content.classList.toggle("hidden");
                    document
                      .getElementById("chevron-2")
                      .classList.toggle("rotate-180");
                  }}
                >
                  <div className="flex items-center">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-2 mr-4">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                      </svg>
                    </div>
                    <span className="font-medium text-gray-800">
                      What kind of specialists can I talk to?
                    </span>
                  </div>
                  <svg
                    id="chevron-2"
                    className="w-5 h-5 text-gray-500 transform transition-transform duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <div id="faq-2" className="hidden px-6 pb-4">
                  <p className="text-gray-600">
                    Our network includes endocrinologists, neurologists,
                    oncologists, cardiologists, psychiatrists, and other
                    super-specialists from top hospitals in India, the US, and
                    Europe. These aren't general practitioners—they're experts
                    in their fields who handle complex cases daily. We match you
                    with specialists specifically qualified for your condition.
                  </p>
                </div>
              </div>

              {/* Question 3 */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none"
                  onClick={() => {
                    const content = document.getElementById("faq-3");
                    content.classList.toggle("hidden");
                    document
                      .getElementById("chevron-3")
                      .classList.toggle("rotate-180");
                  }}
                >
                  <div className="flex items-center">
                    <div className="bg-gradient-to-r from-teal-500 to-green-500 rounded-lg p-2 mr-4">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="font-medium text-gray-800">
                      Is the DICOM storage really free?
                    </span>
                  </div>
                  <svg
                    id="chevron-3"
                    className="w-5 h-5 text-gray-500 transform transition-transform duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <div id="faq-3" className="hidden px-6 pb-4">
                  <p className="text-gray-600">
                    Yes. Unlimited, secure DICOM storage and sharing is included
                    in your Kenko Care subscription. This typically costs
                    ₹15,000+ annually elsewhere. Your medical images are
                    encrypted, HIPAA-compliant, and accessible 24/7. You can
                    share them instantly with any specialist or local doctor.
                  </p>
                </div>
              </div>

              {/* Question 4 */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none"
                  onClick={() => {
                    const content = document.getElementById("faq-4");
                    content.classList.toggle("hidden");
                    document
                      .getElementById("chevron-4")
                      .classList.toggle("rotate-180");
                  }}
                >
                  <div className="flex items-center">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg p-2 mr-4">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="font-medium text-gray-800">
                      How quickly can I get help when I need it?
                    </span>
                  </div>
                  <svg
                    id="chevron-4"
                    className="w-5 h-5 text-gray-500 transform transition-transform duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <div id="faq-4" className="hidden px-6 pb-4">
                  <p className="text-gray-600">
                    For urgent questions: Our 24/7 chat support responds within
                    minutes. For specialist consultations: Priority scheduling
                    typically gets you an appointment within 48 hours. For
                    emergencies: We provide immediate triage support and
                    guidance on whether you need emergency care.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Logo and Description */}
            <div>
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-2">
                  <svg
                    className="w-5 h-5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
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
}

export default ConsultancyPage;
