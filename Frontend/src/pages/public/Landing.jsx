import React, { useEffect } from 'react';
import MainLayout from '../../layout/MainLayout';
import lottie from 'lottie-web';

const Landing = () => {
  useEffect(() => {
    const animation = lottie.loadAnimation({
      container: document.querySelector("#hero-lottie"),
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'https://assets7.lottiefiles.com/private_files/lf30_jtkhraf7.json'
    });

    // Cleanup function to destroy animation on unmount
    return () => {
      animation.destroy();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add form submission logic here
    console.log('Form submitted');
  };

  return (
    <MainLayout>
      <div className="text-gray-900 space-y-0">
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-center md:justify-start text-left px-8 overflow-hidden">
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.08),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.08),transparent_50%)]" />
          </div>
          
          <div id="hero-lottie" className="absolute top-0 left-0 w-full h-full z-0 opacity-10" />
          
          {/* Floating elements */}
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-pulse delay-1000" />

          <div className="relative z-20 max-w-4xl md:ml-20 space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-4 shadow-sm">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              Now available for residential communities
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
              Revolutionize Society Living with <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">EzyGate</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-2xl">
              A smarter, secure and connected way to manage your residential community. From visitor control to notice boards—empowering every resident.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-8">
              <a href="/signup" className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:from-blue-500 hover:to-purple-500">
                <span className="relative z-10">Get Started</span>
              </a>
              <a href="#about" className="group px-8 py-4 border border-gray-300 text-gray-700 font-semibold rounded-xl bg-white/80 backdrop-blur-sm hover:bg-white hover:border-gray-400 transition-all duration-300 transform hover:scale-105 shadow-sm">
                Learn More
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="relative py-24 px-8 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-8">
              About EzyGate
            </div>
            <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              Built for modern communities
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              EzyGate is a cutting-edge community management platform designed to simplify residential life.
              Seamlessly manage visitors, announcements, and complaints with modern digital tools built for trust and convenience.
            </p>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="relative py-24 px-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-8">
                Features
              </div>
              <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
                Everything you need to manage your community
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  title: 'Notice Board', 
                  desc: 'Instantly post and view society-wide notices and announcements with real-time updates.',
                  icon: '📢',
                  gradient: 'from-blue-500 to-cyan-500'
                },
                { 
                  title: 'Visitor Logs', 
                  desc: 'Track every visitor with real-time secure digital logs and automated notifications.',
                  icon: '👥',
                  gradient: 'from-purple-500 to-pink-500'
                },
                { 
                  title: 'Complaint System', 
                  desc: 'Log, track, and resolve complaints with built-in transparency and status updates.',
                  icon: '✅',
                  gradient: 'from-green-500 to-emerald-500'
                }
              ].map((feature, idx) => (
                <div key={idx} className="group relative p-8 bg-white border border-gray-200 rounded-2xl hover:border-gray-300 hover:shadow-lg transition-all duration-500 transform hover:scale-105 shadow-sm">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-2xl mb-6 shadow-sm`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 to-purple-50/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section id="testimonials" className="relative py-24 px-8 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-8">
                Testimonials
              </div>
              <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
                Loved by communities nationwide
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { quote: 'Our society communication has never been this smooth! EzyGate transformed how we manage our community.', name: 'Aditi S.', role: 'Society Secretary' },
                { quote: 'I love how easy it is to post notices and get updates. The interface is intuitive and beautiful.', name: 'Rahul K.', role: 'Resident' },
                { quote: 'Visitor tracking and complaint resolution are a breeze! Everything is so well organized.', name: 'Meena P.', role: 'Treasurer' }
              ].map((t, idx) => (
                <div key={idx} className="group p-8 bg-white border border-gray-200 rounded-2xl hover:border-gray-300 hover:shadow-lg transition-all duration-500 transform hover:scale-105 shadow-sm">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 shadow-sm">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{t.name}</p>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed italic">"{t.quote}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="relative py-24 px-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-8">
              Contact
            </div>
            <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              Ready to get started?
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Have questions or want to schedule a demo? Reach out to us and we'll get back to you within 24 hours.
            </p>
            
            <div className="max-w-2xl mx-auto bg-white border border-gray-200 p-12 rounded-3xl shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Your Name" 
                    required
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-300" 
                  />
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Your Email" 
                    required
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-300" 
                  />
                </div>
                <textarea 
                  name="message"
                  placeholder="Tell us about your community and how we can help..." 
                  rows="4" 
                  required
                  className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-300 resize-none"
                ></textarea>
                <button 
                  type="submit" 
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:from-blue-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="relative py-12 px-8 bg-white border-t border-gray-200">
          <div className="max-w-6xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <span className="text-xl font-bold text-gray-900">EzyGate</span>
            </div>
            <p className="text-gray-500">© 2025 EzyGate. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </MainLayout>
  );
};

export default Landing;