import React from 'react';
import { Cookie, Settings, Eye, Shield, CheckCircle2, XCircle } from 'lucide-react';

const CookiePolicy = () => {
  const cookieTypes = [
    {
      name: 'Strictly Necessary Cookies',
      icon: Shield,
      color: 'red',
      required: true,
      description: 'These cookies are essential for the website to function properly. They enable core functionality such as security, network management, and accessibility.',
      examples: [
        'Session management and authentication',
        'Security and fraud prevention',
        'Load balancing and performance',
        'User preference storage'
      ],
      duration: 'Session or up to 1 year',
      canDisable: false
    },
    {
      name: 'Performance Cookies',
      icon: Settings,
      color: 'blue',
      required: false,
      description: 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.',
      examples: [
        'Google Analytics for usage statistics',
        'Page load time measurement',
        'Error tracking and debugging',
        'A/B testing and optimization'
      ],
      duration: 'Up to 2 years',
      canDisable: true
    },
    {
      name: 'Functional Cookies',
      icon: CheckCircle2,
      color: 'green',
      required: false,
      description: 'These cookies enable enhanced functionality and personalization, such as remembering your preferences and settings.',
      examples: [
        'Language preferences',
        'Location settings',
        'Form auto-fill data',
        'User interface customization'
      ],
      duration: 'Up to 1 year',
      canDisable: true
    },
    {
      name: 'Advertising Cookies',
      icon: Eye,
      color: 'purple',
      required: false,
      description: 'These cookies are used to deliver advertisements more relevant to you and your interests. They may also limit the number of times you see an advertisement.',
      examples: [
        'Personalized ad delivery',
        'Ad performance tracking',
        'Retargeting campaigns',
        'Social media integration'
      ],
      duration: 'Up to 2 years',
      canDisable: true
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      red: {
        bg: 'bg-red-100',
        text: 'text-red-600',
        border: 'border-red-500'
      },
      blue: {
        bg: 'bg-blue-100',
        text: 'text-blue-600',
        border: 'border-blue-500'
      },
      green: {
        bg: 'bg-green-100',
        text: 'text-green-600',
        border: 'border-green-500'
      },
      purple: {
        bg: 'bg-purple-100',
        text: 'text-purple-600',
        border: 'border-purple-500'
      }
    };
    return colors[color];
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center text-white">
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-full p-6">
                <Cookie size={48} className="text-white" />
              </div>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Cookie <span className="text-yellow-400">Policy</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-4 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Learn about how we use cookies and similar technologies to enhance your experience
            </p>
            <p className="text-sm opacity-75">
              Last Updated: December 10, 2025
            </p>
          </div>
        </div>
      </section>

      {/* What Are Cookies */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              What Are Cookies?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Cookies are small text files that are placed on your device when you visit a website. They help websites remember your preferences, improve functionality, and provide a better user experience.
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Why We Use Cookies
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Essential Functionality</h4>
                  <p className="text-gray-700">Enable core features like login and security</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Personalization</h4>
                  <p className="text-gray-700">Remember your preferences and settings</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Performance</h4>
                  <p className="text-gray-700">Analyze usage to improve our services</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Relevant Content</h4>
                  <p className="text-gray-700">Show you more relevant information and ads</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Cookies */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Types of Cookies We Use
            </h2>
            <p className="text-xl text-gray-600">
              We use different types of cookies for various purposes
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cookieTypes.map((cookie, index) => {
              const colors = getColorClasses(cookie.color);
              const Icon = cookie.icon;
              
              return (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`${colors.bg} w-12 h-12 rounded-full flex items-center justify-center`}>
                        <Icon className={colors.text} size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {cookie.name}
                      </h3>
                    </div>
                    {cookie.required ? (
                      <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full">
                        Required
                      </span>
                    ) : (
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                        Optional
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 mb-4">
                    {cookie.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Examples:</h4>
                    <ul className="space-y-1">
                      {cookie.examples.map((example, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start">
                          <span className="text-orange-500 mr-2">•</span>
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div>
                      <span className="text-sm text-gray-500">Duration:</span>
                      <p className="text-sm font-semibold text-gray-900">{cookie.duration}</p>
                    </div>
                    <div className="text-right">
                      {cookie.canDisable ? (
                        <div className="flex items-center space-x-2 text-green-600">
                          <CheckCircle2 size={16} />
                          <span className="text-sm font-semibold">Can be disabled</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2 text-red-600">
                          <XCircle size={16} />
                          <span className="text-sm font-semibold">Always active</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Managing Cookies */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Managing Your Cookie Preferences
            </h2>
            <p className="text-xl text-gray-600">
              You have control over which cookies you accept
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                Browser Settings
              </h3>
              <p className="text-blue-800 mb-4">
                Most web browsers allow you to control cookies through their settings. You can:
              </p>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Block all cookies</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Delete existing cookies</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Allow cookies only from specific websites</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Receive notifications when cookies are set</span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-yellow-900 mb-3">
                Important Note
              </h3>
              <p className="text-yellow-800">
                Blocking or deleting cookies may impact your experience on our website. Some features may not work properly without certain cookies enabled.
              </p>
            </div>

            <div className="bg-gray-100 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Browser-Specific Instructions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow">
                  <h4 className="font-bold text-gray-900 mb-1">Google Chrome</h4>
                  <p className="text-sm text-gray-600">Manage cookies in Chrome →</p>
                </a>
                <a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow">
                  <h4 className="font-bold text-gray-900 mb-1">Mozilla Firefox</h4>
                  <p className="text-sm text-gray-600">Manage cookies in Firefox →</p>
                </a>
                <a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow">
                  <h4 className="font-bold text-gray-900 mb-1">Safari</h4>
                  <p className="text-sm text-gray-600">Manage cookies in Safari →</p>
                </a>
                <a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow">
                  <h4 className="font-bold text-gray-900 mb-1">Microsoft Edge</h4>
                  <p className="text-sm text-gray-600">Manage cookies in Edge →</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            Questions About Cookies?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us if you have any questions about our use of cookies
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Contact Us
            </a>
            <a
              href="/privacy-policy"
              className="border-2 border-white text-white hover:bg-white hover:text-orange-700 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              View Privacy Policy
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CookiePolicy;
