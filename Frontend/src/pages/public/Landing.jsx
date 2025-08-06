import { useState, useEffect } from "react";
import MainLayout from "../../layout/MainLayout";

const Landing = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  const clientLogos = [
    "Brigade Gateway",
    "Prestige Lakeside",
    "Sobha Dreams",
    "Godrej Properties",
    "Mantri Developers",
    "Phoenix Mills",
    "Embassy Group",
    "Salarpuria",
  ];

  const testimonials = [
    {
      quote:
        "Our society communication has never been this smooth! EzyGate transformed how we manage our community.",
      name: "Aditi S.",
      role: "Society Secretary",
      company: "Brigade Gateway",
    },
    {
      quote:
        "I love how easy it is to post notices and get updates. The interface is intuitive and beautiful.",
      name: "Rahul K.",
      role: "Resident",
      company: "Prestige Lakeside",
    },
    {
      quote:
        "Visitor tracking and complaint resolution are a breeze! Everything is so well organized.",
      name: "Meena P.",
      role: "Treasurer",
      company: "Sobha Dreams",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <MainLayout>
      <div className="bg-[#072524]">
        {/* HERO SECTION */}
        <section
          className="relative min-h-screen flex items-center justify-center px-6 bg-[#072524]"
          style={{
            backgroundImage: "url(/Hero.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-[#072524]/80"></div>
          <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center px-3 py-1 bg-[#e2f89c]/20 text-[#e2f89c] text-sm font-medium rounded-full">
                <span className="w-2 h-2 bg-[#e2f89c] rounded-full mr-2"></span>
                Community Management Software
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-neutral-100 leading-tight">
                Residential management for communities who hate wasting time
              </h1>

              <p className="text-xl text-neutral-400 leading-relaxed max-w-lg">
                We help residential communities streamline visitor management,
                enhance communication, and optimize operations to save time and
                improve living experiences.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/signup"
                  className="px-8 py-4 bg-[#e2f89c] text-black font-semibold rounded-lg hover:bg-[#d4f08a] transition-colors text-center"
                >
                  Get Started
                </a>
                <a
                  href="#demo"
                  className="px-8 py-4 border border-[#e2f89c]/30 text-neutral-300 font-semibold rounded-lg hover:bg-[#e2f89c]/10 transition-colors text-center"
                >
                  Schedule Demo
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="bg-[#0a2f2e] rounded-2xl p-8 shadow-2xl shadow-[#e2f89c]/10">
                <div className="bg-[#0d3a39] rounded-xl p-6 shadow-sm mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-neutral-100">
                      Notice Board
                    </h3>
                    <span className="text-xs bg-[#e2f89c]/20 text-[#e2f89c] px-2 py-1 rounded-full">
                      Live
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-[#e2f89c] rounded-full flex items-center justify-center text-black text-sm font-bold">
                        A
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-neutral-200">
                          Admin
                        </p>
                        <p className="text-xs text-neutral-400">
                          Pool maintenance scheduled for tomorrow
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center text-black text-sm font-bold">
                        M
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-neutral-200">
                          Management
                        </p>
                        <p className="text-xs text-neutral-400">
                          New visitor policy effective immediately
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#0d3a39] rounded-xl p-6 shadow-sm">
                  <h3 className="font-semibold text-neutral-100 mb-4">
                    Visitor Dashboard
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center py-2 border-b border-[#0a2f2e]">
                      <span className="text-sm text-neutral-300">
                        Active Visitors
                      </span>
                      <span className="font-semibold text-[#e2f89c]">12</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-[#0a2f2e]">
                      <span className="text-sm text-neutral-300">
                        Today's Entries
                      </span>
                      <span className="font-semibold text-[#e2f89c]">47</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-neutral-300">
                        Pending Approvals
                      </span>
                      <span className="font-semibold text-amber-400">3</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CLIENT LOGOS */}
        <section className="py-16 bg-[#072524]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-center text-neutral-400 mb-8">
              Partnering with 50+ residential communities across India
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8">
              {clientLogos.map((logo, idx) => (
                <div
                  key={idx}
                  className="text-neutral-500 font-medium text-sm px-4 py-2 border border-[#0a2f2e] rounded-lg"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROBLEM/SOLUTION SECTION */}
        <section className="my-8 py-24 bg-gradient-to-br from-white to-neutral-100 relative overflow-hidden mx-4 md:mx-16 lg:mx-32 rounded-xl">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-20 left-10 w-32 h-32 bg-lime-100 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-48 h-48 bg-lime-200 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-teal-100 rounded-full blur-2xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left Column - Challenge */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-neutral-200">
                <div className="text-xs font-semibold text-lime-700 mb-3 tracking-widest uppercase">
                  Today's Challenge
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-6 leading-tight">
                  The Pressure Is Real—
                  <br />
                  But So Are the
                  <br />
                  Solutions
                </h1>
                <p className="text-lg text-neutral-600 leading-relaxed">
                  Culinary teams are navigating rising costs, plastic waste, and
                  growing sustainability demands—all while trying to keep
                  operations running smoothly. Topanga's tools help culinary
                  teams overcome these challenges for real impact.
                </p>
              </div>

              {/* Right Column - Problem & Solution */}
              <div className="space-y-8">
                {/* Problem Section */}
                <div className="bg-white/80 backdrop-blur-sm rounded-sm p-6 border border-neutral-200 rounded-sm">
                  <div className="text-xs font-semibold text-neutral-400 mb-3 tracking-widest uppercase">
                    Problem
                  </div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                    What culinary teams are up against
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <span className="mt-1 flex-shrink-0">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="2"
                            width="14"
                            height="14"
                            rx="3"
                            fill="#fca5a5"
                          />
                          <path
                            d="M6 9.5L8 11.5L12 7.5"
                            stroke="#fff"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <p className="text-neutral-600">
                        Rising food costs are unpredictable and hard to control
                      </p>
                    </div>
                    <div className="flex items-start space-x-4">
                      <span className="mt-1 flex-shrink-0">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="2"
                            width="14"
                            height="14"
                            rx="3"
                            fill="#fca5a5"
                          />
                          <path
                            d="M6 9.5L8 11.5L12 7.5"
                            stroke="#fff"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <p className="text-neutral-600">
                        Single-use plastics are everywhere—and avoidable
                      </p>
                    </div>
                    <div className="flex items-start space-x-4">
                      <span className="mt-1 flex-shrink-0">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="2"
                            width="14"
                            height="14"
                            rx="3"
                            fill="#fca5a5"
                          />
                          <path
                            d="M6 9.5L8 11.5L12 7.5"
                            stroke="#fff"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <p className="text-neutral-600">
                        Consumers want sustainability, but not at the cost of
                        convenience
                      </p>
                    </div>
                  </div>
                </div>

                {/* Solution Section */}
                <div className="bg-[#e2f89c] rounded-none p-6 border-1 rounded-sm border-lime-400/30 relative overflow-hidden">
                  <div className="relative">
                    <div className="text-xs font-semibold text-lime-700 mb-3 tracking-widest uppercase">
                      Solution
                    </div>
                    <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                      What smarter culinary teams are doing instead
                    </h2>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <span className="mt-1.5 flex-shrink-0">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="2"
                              width="12"
                              height="12"
                              rx="2"
                              fill="#262626"
                            />
                            <path
                              d="M5 8.5L7 10.5L11 6.5"
                              stroke="#fff"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <p className="text-neutral-800">
                          Cutting costs by acting on StreamLine's robust,
                          accurate production data
                        </p>
                      </div>
                      <div className="flex items-start space-x-4">
                        <span className="mt-1.5 flex-shrink-0">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="2"
                              width="12"
                              height="12"
                              rx="2"
                              fill="#262626"
                            />
                            <path
                              d="M5 8.5L7 10.5L11 6.5"
                              stroke="#fff"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <p className="text-neutral-800">
                          Swapping single-use for a seamless and trackable
                          ReusePass reusables program
                        </p>
                      </div>
                      <div className="flex items-start space-x-4">
                        <span className="mt-1.5 flex-shrink-0">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="2"
                              width="12"
                              height="12"
                              rx="2"
                              fill="#262626"
                            />
                            <path
                              d="M5 8.5L7 10.5L11 6.5"
                              stroke="#fff"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <p className="text-neutral-800">
                          Hitting sustainability goals without sacrificing
                          convenience and ease
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="py-24 bg-[#072524]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-neutral-100 mb-4">
                Smarter Operations, Without the Learning Curve
              </h2>
              <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
                EzyGate's integrated platform makes community management
                effortless—intuitive, seamless solutions that fit right into
                your daily workflow.
              </p>
            </div>

            <div className="space-y-24">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl font-bold text-neutral-100 mb-4">
                    Simple, accurate visitor tracking
                  </h3>
                  <p className="text-lg text-neutral-400 mb-6">
                    Trustworthy visitor data is just a scan—not a logbook—away.
                    Real-time notifications keep residents informed and security
                    tight.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-[#e2f89c]/20 text-[#e2f89c] rounded-full flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <span className="text-neutral-300">
                        QR code-based check-in/check-out
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-[#e2f89c]/20 text-[#e2f89c] rounded-full flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <span className="text-neutral-300">
                        Real-time resident notifications
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-[#e2f89c]/20 text-[#e2f89c] rounded-full flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <span className="text-neutral-300">
                        Digital visitor logs and reports
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#0d3a39] rounded-2xl p-8">
                  <div className="bg-[#0a2f2e] rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-neutral-100">
                        Visitor Check-in
                      </h4>
                      <div className="w-12 h-12 bg-[#e2f89c]/20 rounded-full flex items-center justify-center">
                        <span className="text-[#e2f89c] text-xl">📱</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <input
                        className="w-full p-3 bg-[#072524] border border-[#0a2f2e] rounded-lg text-neutral-200"
                        placeholder="Visitor Name"
                        defaultValue="John Doe"
                        readOnly
                      />
                      <input
                        className="w-full p-3 bg-[#072524] border border-[#0a2f2e] rounded-lg text-neutral-200"
                        placeholder="Visiting"
                        defaultValue="Apt 402 - Sharma"
                        readOnly
                      />
                      <button className="w-full bg-[#e2f89c] text-black py-3 rounded-lg font-medium">
                        Generate Entry Pass
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="md:order-2">
                  <h3 className="text-3xl font-bold text-neutral-100 mb-4">
                    Instant community communication
                  </h3>
                  <p className="text-lg text-neutral-400 mb-6">
                    Keep everyone connected with our digital notice board. Post
                    announcements, share updates, and ensure everyone stays
                    informed.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-[#e2f89c]/20 text-[#e2f89c] rounded-full flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <span className="text-neutral-300">
                        Instant push notifications
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-[#e2f89c]/20 text-[#e2f89c] rounded-full flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <span className="text-neutral-300">
                        Rich media support
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-[#e2f89c]/20 text-[#e2f89c] rounded-full flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <span className="text-neutral-300">
                        Scheduled announcements
                      </span>
                    </div>
                  </div>
                </div>
                <div className="md:order-1 bg-[#0d3a39] rounded-2xl p-8">
                  <div className="bg-[#0a2f2e] rounded-xl p-6 shadow-sm">
                    <h4 className="font-semibold text-neutral-100 mb-4">
                      Community Updates
                    </h4>
                    <div className="space-y-4">
                      <div className="p-3 bg-sky-900/20 border-l-4 border-sky-500 rounded">
                        <p className="text-sm font-medium text-sky-200">
                          Pool Maintenance
                        </p>
                        <p className="text-xs text-sky-400">
                          Tomorrow 10 AM - 2 PM
                        </p>
                      </div>
                      <div className="p-3 bg-[#e2f89c]/10 border-l-4 border-[#e2f89c] rounded">
                        <p className="text-sm font-medium text-[#e2f89c]">
                          Society Meeting
                        </p>
                        <p className="text-xs text-[#e2f89c]/70">
                          Sunday 6 PM - Clubhouse
                        </p>
                      </div>
                      <div className="p-3 bg-amber-900/20 border-l-4 border-amber-500 rounded">
                        <p className="text-sm font-medium text-amber-200">
                          Power Outage
                        </p>
                        <p className="text-xs text-amber-400">
                          Saturday 9 AM - 11 AM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl font-bold text-neutral-100 mb-4">
                    Streamlined complaint resolution
                  </h3>
                  <p className="text-lg text-neutral-400 mb-6">
                    Track and resolve complaints efficiently with our built-in
                    management system. Complete transparency from submission to
                    resolution.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-[#e2f89c]/20 text-[#e2f89c] rounded-full flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <span className="text-neutral-300">
                        Priority-based ticketing
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-[#e2f89c]/20 text-[#e2f89c] rounded-full flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <span className="text-neutral-300">Status tracking</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-[#e2f89c]/20 text-[#e2f89c] rounded-full flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <span className="text-neutral-300">
                        Automated updates
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#0d3a39] rounded-2xl p-8">
                  <div className="bg-[#0a2f2e] rounded-xl p-6 shadow-sm">
                    <h4 className="font-semibold text-neutral-100 mb-4">
                      Complaint Dashboard
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-red-900/20 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-red-200">
                            Elevator Issue - B Block
                          </p>
                          <p className="text-xs text-neutral-400">
                            #EG-2024-001
                          </p>
                        </div>
                        <span className="text-xs bg-red-500/30 text-red-300 px-2 py-1 rounded-full">
                          High
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-900/20 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-yellow-200">
                            Water Pressure - A-402
                          </p>
                          <p className="text-xs text-neutral-400">
                            #EG-2024-002
                          </p>
                        </div>
                        <span className="text-xs bg-yellow-500/30 text-yellow-300 px-2 py-1 rounded-full">
                          Medium
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-[#e2f89c]/10 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-[#e2f89c]">
                            Parking Issue - C Block
                          </p>
                          <p className="text-xs text-neutral-400">
                            #EG-2024-003
                          </p>
                        </div>
                        <span className="text-xs bg-[#e2f89c]/30 text-[#e2f89c] px-2 py-1 rounded-full">
                          Resolved
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 bg-[#0a2f2e]">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-neutral-100 mb-4">
                What our communities say
              </h2>
              <p className="text-xl text-neutral-400">
                Industry-leading results and insights from actual users.
              </p>
            </div>

            <div className="bg-[#0d3a39] rounded-2xl p-12 shadow-sm text-center">
              <div className="mb-8">
                <div className="w-16 h-16 bg-[#e2f89c] rounded-full flex items-center justify-center text-black text-2xl font-bold mx-auto mb-4">
                  {testimonials[currentTestimonial].name.charAt(0)}
                </div>
                <h4 className="font-semibold text-neutral-100">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-neutral-400">
                  {testimonials[currentTestimonial].role},{" "}
                  {testimonials[currentTestimonial].company}
                </p>
              </div>

              <blockquote className="text-xl text-neutral-300 italic mb-8 max-w-2xl mx-auto">
                "{testimonials[currentTestimonial].quote}"
              </blockquote>

              <div className="flex justify-center space-x-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentTestimonial(idx)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      idx === currentTestimonial
                        ? "bg-[#e2f89c]"
                        : "bg-[#0a2f2e]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-24 bg-[#072524]">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-neutral-100 mb-4">
              Schedule a demo to see how much time you could save
            </h2>
            <p className="text-xl text-neutral-400 mb-12">
              We're proud to have earned the trust of leading residential
              communities while also supporting smaller housing societies.
            </p>

            <div className="max-w-2xl mx-auto bg-[#0d3a39] p-12 rounded-2xl">
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full p-4 bg-[#072524] text-neutral-200 border border-[#0a2f2e] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e2f89c] focus:border-transparent"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-4 bg-[#072524] text-neutral-200 border border-[#0a2f2e] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e2f89c] focus:border-transparent"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Society/Community Name"
                  className="w-full p-4 bg-[#072524] text-neutral-200 border border-[#0a2f2e] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e2f89c] focus:border-transparent"
                />
                <textarea
                  placeholder="Tell us about your community management challenges..."
                  rows={4}
                  className="w-full p-4 bg-[#072524] text-neutral-200 border border-[#0a2f2e] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e2f89c] focus:border-transparent resize-none"
                />
                <button
                  onClick={handleSubmit}
                  className="w-full px-8 py-4 bg-[#e2f89c] text-black font-semibold rounded-lg hover:bg-[#d4f08a] transition-colors"
                >
                  Schedule Demo
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-12 bg-[#072524]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-xl font-bold text-neutral-100 mb-4">
                  EzyGate
                </h3>
                <p className="text-neutral-400">
                  Making residential community management effortless and secure.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-200 mb-4">Product</h4>
                <div className="space-y-2 text-neutral-400">
                  <p>Visitor Management</p>
                  <p>Notice Board</p>
                  <p>Complaint System</p>
                  <p>Mobile App</p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-200 mb-4">Company</h4>
                <div className="space-y-2 text-neutral-400">
                  <p>About Us</p>
                  <p>Careers</p>
                  <p>Contact</p>
                  <p>Support</p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-200 mb-4">Legal</h4>
                <div className="space-y-2 text-neutral-400">
                  <p>Privacy Policy</p>
                  <p>Terms of Service</p>
                  <p>Security</p>
                </div>
              </div>
            </div>
            <div className="border-t border-[#0a2f2e] mt-12 pt-8 text-center text-neutral-400">
              <p>© 2025 EzyGate. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </MainLayout>
  );
};

export default Landing;
