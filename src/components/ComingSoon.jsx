import React from 'react';
import { Users, Briefcase, Calendar, Mail, Bell } from 'lucide-react';

const ComingSoon = ({ 
  title, 
  subtitle, 
  description, 
  icon: Icon, 
  gradientFrom, 
  gradientTo,
  features = []
}) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className={`relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br ${gradientFrom} ${gradientTo} overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center text-white">
            {/* Icon */}
            <div className="flex justify-center mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-full p-8 animate-bounce">
                <Icon size={64} className="text-white" />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 animate-fade-in">
              {title}
            </h1>

            {/* Subtitle */}
            <p className="text-2xl lg:text-3xl mb-8 opacity-90 font-semibold">
              {subtitle}
            </p>

            {/* Description */}
            <p className="text-lg lg:text-xl mb-12 opacity-80 max-w-3xl mx-auto leading-relaxed">
              {description}
            </p>

            {/* Coming Soon Badge */}
            <div className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-md px-8 py-4 rounded-full border-2 border-white/30 mb-8">
              <div className="relative">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-ping absolute"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              </div>
              <span className="text-xl font-bold">Coming Soon</span>
            </div>

            {/* Notify Me Button */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => {
                  // Scroll to newsletter section
                  const newsletterSection = document.getElementById('newsletter-subscribe');
                  if (newsletterSection) {
                    newsletterSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    // Add a highlight effect
                    newsletterSection.classList.add('animate-pulse');
                    setTimeout(() => {
                      newsletterSection.classList.remove('animate-pulse');
                    }, 2000);
                  }
                }}
                className="bg-white text-gray-900 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center space-x-2"
              >
                <Bell size={20} />
                <span>Notify Me When Ready</span>
              </button>
              <a
                href="/"
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      {features.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                What to Expect
              </h2>
              <p className="text-xl text-gray-600">
                Here's what we're building for you
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`bg-gradient-to-br ${gradientFrom} ${gradientTo} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                    <span className="text-3xl">{feature.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Timeline */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Development Timeline
            </h2>
            <p className="text-xl text-gray-600">
              We're working hard to bring this to you
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-600 to-purple-600"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              <div className="relative flex items-center">
                <div className="flex-1 text-right pr-8">
                  <h3 className="text-xl font-bold text-gray-900">Planning & Design</h3>
                  <p className="text-gray-600">Completed</p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg"></div>
                <div className="flex-1 pl-8"></div>
              </div>

              <div className="relative flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
                <div className="flex-1 text-left pl-8">
                  <h3 className="text-xl font-bold text-gray-900">Development</h3>
                  <p className="text-gray-600">In Progress</p>
                </div>
              </div>

              <div className="relative flex items-center">
                <div className="flex-1 text-right pr-8">
                  <h3 className="text-xl font-bold text-gray-900">Testing & Launch</h3>
                  <p className="text-gray-600">Coming Soon</p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gray-300 rounded-full border-4 border-white shadow-lg"></div>
                <div className="flex-1 pl-8"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br ${gradientFrom} ${gradientTo} text-white`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Stay Updated
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Want to be the first to know when this feature launches? Get in touch with us!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-gray-900 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
            >
              <Mail size={20} />
              <span>Contact Us</span>
            </a>
            <a
              href="/"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Explore RoadBuddy
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ComingSoon;
