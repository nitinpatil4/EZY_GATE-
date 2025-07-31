import React, { useEffect } from 'react';
import MainLayout from '../../layout/MainLayout';
import lottie from "lottie-web";

const Landing = () => {
  useEffect(() => {
    lottie.loadAnimation({
      container: document.querySelector("#hero-lottie"),
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'https://assets7.lottiefiles.com/private_files/lf30_jtkhraf7.json'
    });
  }, []);

  return (
    <MainLayout>
      <div className="text-gray-100 space-y-24">
        {/* HERO SECTION */}
        <section
          className="relative min-h-screen flex flex-col md:flex-row items-center justify-center md:justify-start text-left px-8 overflow-hidden animate-fade-in"
          style={{
            backgroundImage: "url('src/images/spp.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div id="hero-lottie" className="absolute top-0 left-0 w-full h-full z-0 opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-10 mix-blend-overlay" />

          <div className="relative z-20 max-w-3xl md:ml-20 space-y-8 animate-slide-in">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-xl">
              Revolutionize Society Living with <span className="text-purple-400">EzyGate</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300">
              A smarter, secure and connected way to manage your residential community. From visitor control to notice boards—empowering every resident.
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              <a href="/signup" className="bg-purple-600 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-purple-700 transition">
                Get Started
              </a>
              <a href="#about" className="border border-gray-300 text-gray-100 px-6 py-3 rounded-full hover:bg-white hover:text-gray-900 transition">
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="max-w-5xl mx-auto px-4 text-center animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4 text-purple-400">About Us</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            EzyGate is a cutting-edge community management platform designed to simplify residential life.
            Seamlessly manage visitors, announcements, and complaints with modern digital tools built for trust and convenience.
          </p>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="bg-gray-800 py-16 px-4 text-center animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-10 text-purple-400">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: 'Notice Board', desc: 'Instantly post and view society-wide notices and announcements.' },
              { title: 'Visitor Logs', desc: 'Track every visitor with real-time secure digital logs.' },
              { title: 'Complaint System', desc: 'Log, track, and resolve complaints with built-in transparency.' }
            ].map((feature, idx) => (
              <div key={idx} className={`p-6 bg-gray-700 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 animate-fade-in-up`} style={{ animationDelay: `${idx * 200}ms`, animationFillMode: 'both' }}>
                <h3 className="text-xl font-bold mb-2 text-purple-300">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section id="testimonials" className="max-w-6xl mx-auto px-4 text-center animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-10 text-purple-400">What Residents Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { quote: 'Our society communication has never been this smooth!', name: 'Aditi S., Secretary' },
              { quote: 'I love how easy it is to post notices and get updates.', name: 'Rahul K., Resident' },
              { quote: 'Visitor tracking and complaint resolution are a breeze!', name: 'Meena P., Treasurer' }
            ].map((t, idx) => (
              <div key={idx} className={`bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300 animate-fade-in-up`} style={{ animationDelay: `${idx * 200}ms`, animationFillMode: 'both' }}>
                <p className="italic text-gray-300">“{t.quote}”</p>
                <p className="mt-3 font-semibold text-gray-200">– {t.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="bg-gray-800 py-16 px-4 text-center animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-6 text-purple-400">Contact Us</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Have questions or want to schedule a demo? Reach out to us!
          </p>
          <div className="max-w-md mx-auto bg-gray-900 p-8 rounded-2xl shadow-xl animate-fade-in-up">
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400" />
              <input type="email" placeholder="Your Email" className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400" />
              <textarea placeholder="Your Message" rows="4" className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400"></textarea>
              <button type="submit" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition">
                Send Message
              </button>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="text-center text-gray-500 py-8 animate-fade-in">
          © 2025 EzyGate. All rights reserved.
        </footer>
      </div>
    </MainLayout>
  );
};

export default Landing;