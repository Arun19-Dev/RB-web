import React from 'react';
import { Shield, Lock, Eye, Database, UserCheck, AlertCircle } from 'lucide-react';

const PrivacyPolicy = () => {
  // Helper function to parse markdown bold syntax
  const parseMarkdown = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const renderContent = (content) => {
    return content.split('\n').map((line, index) => (
      <div key={index} className="mb-2">
        {parseMarkdown(line)}
      </div>
    ));
  };
  const sections = [
    {
      title: '1. Information We Collect',
      content: `We collect information that you provide directly to us, including:

**Personal Information:**
• Name, email address, and phone number
• Aadhar number and PAN card details (for service providers)
• Driving license information (for drivers)
• Business registration details (for mechanics)
• Payment and banking information
• Profile photos and identification documents

**Automatically Collected Information:**
• Device information and IP address
• Browser type and operating system
• Usage data and interaction patterns
• Location data (with your permission)
• Cookies and similar tracking technologies`
    },
    {
      title: '2. How We Use Your Information',
      content: `We use the collected information for:

• **Service Delivery:** Connecting users with mechanics and drivers
• **Account Management:** Creating and maintaining your account
• **Communication:** Sending service updates, notifications, and support messages
• **Payment Processing:** Facilitating secure transactions
• **Safety & Security:** Verifying identities and preventing fraud
• **Service Improvement:** Analyzing usage patterns to enhance our platform
• **Legal Compliance:** Meeting regulatory and legal requirements
• **Marketing:** Sending promotional content (with your consent)`
    },
    {
      title: '3. Information Sharing',
      content: `We share your information only in the following circumstances:

**With Service Providers:**
• Mechanics and drivers receive necessary information to provide services
• Limited to contact details and service-related information

**With Third Parties:**
• Payment processors for transaction handling
• Cloud storage providers for data hosting
• Analytics services for platform improvement
• Background verification services (for service providers)

**Legal Requirements:**
• When required by law or legal process
• To protect rights, property, or safety
• In connection with business transfers or mergers

We do NOT sell your personal information to third parties.`
    },
    {
      title: '4. Data Security',
      content: `We implement industry-standard security measures:

• **Encryption:** SSL/TLS encryption for data transmission
• **Secure Storage:** Encrypted databases and secure servers
• **Access Controls:** Limited employee access to personal data
• **Regular Audits:** Security assessments and vulnerability testing
• **Antivirus Scanning:** File uploads scanned for malware
• **Two-Factor Authentication:** Available for account protection

While we strive to protect your data, no method of transmission over the internet is 100% secure.`
    },
    {
      title: '5. Your Rights and Choices',
      content: `You have the right to:

• **Access:** Request a copy of your personal data
• **Correction:** Update or correct inaccurate information
• **Deletion:** Request deletion of your account and data
• **Opt-Out:** Unsubscribe from marketing communications
• **Data Portability:** Receive your data in a structured format
• **Withdraw Consent:** Revoke previously given permissions
• **Object:** Object to certain data processing activities

To exercise these rights, contact us at help@roadbuddy.com`
    },
    {
      title: '6. Cookies and Tracking',
      content: `We use cookies and similar technologies for:

• **Essential Cookies:** Required for platform functionality
• **Performance Cookies:** Analytics and usage tracking
• **Functional Cookies:** Remember your preferences
• **Advertising Cookies:** Personalized marketing (with consent)

You can control cookies through your browser settings. See our Cookie Policy for detailed information.`
    },
    {
      title: '7. Children\'s Privacy',
      content: `RoadBuddy is not intended for users under 18 years of age. We do not knowingly collect information from children. If we discover that we have collected information from a child, we will delete it immediately.`
    },
    {
      title: '8. Data Retention',
      content: `We retain your information for as long as:

• Your account is active
• Needed to provide services
• Required by law or regulation
• Necessary for legitimate business purposes

After account deletion, we may retain certain information for legal compliance, dispute resolution, and fraud prevention.`
    },
    {
      title: '9. International Data Transfers',
      content: `Your information may be transferred to and processed in countries other than India. We ensure appropriate safeguards are in place to protect your data in accordance with this Privacy Policy.`
    },
    {
      title: '10. Changes to This Policy',
      content: `We may update this Privacy Policy periodically. We will notify you of significant changes via:

• Email notification
• In-app notifications
• Website banner announcements

Continued use of our services after changes constitutes acceptance of the updated policy.`
    },
    {
      title: '11. Contact Us',
      content: `For privacy-related questions or concerns:

**Email:** help@roadbuddy.com
**Phone:** +91 877 862 8539
**Address:** 9/336, Pasumpon Nagar, Vadugapalayam, Pollachi, Coimbatore - 642005

**Data Protection Officer:** Available upon request`
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center text-white">
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-full p-6">
                <Shield size={48} className="text-white" />
              </div>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Privacy <span className="text-yellow-400">Policy</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-4 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Your privacy is important to us. Learn how we collect, use, and protect your personal information.
            </p>
            <p className="text-sm opacity-75">
              Last Updated: December 10, 2025
            </p>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="text-purple-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Secure & Encrypted</h3>
              <p className="text-gray-600 text-sm">Your data is protected with industry-standard encryption</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="text-blue-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Transparent</h3>
              <p className="text-gray-600 text-sm">Clear information about data collection and usage</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserCheck className="text-green-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Your Control</h3>
              <p className="text-gray-600 text-sm">Access, update, or delete your data anytime</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <div className="flex items-start space-x-4">
              <AlertCircle className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-lg font-bold text-blue-900 mb-2">
                  Privacy Commitment
                </h3>
                <p className="text-blue-800">
                  At RoadBuddy, we are committed to protecting your privacy and ensuring the security of your personal information. This policy explains our practices regarding data collection, use, and protection.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {sections.map((section, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 md:p-8 hover:shadow-lg transition-shadow duration-300">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3">
                    {index + 1}
                  </span>
                  {section.title.replace(/^\d+\.\s/, '')}
                </h2>
                <div className="text-gray-700 leading-relaxed pl-11">
                  {renderContent(section.content)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Protection Highlights */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Database className="mx-auto mb-4" size={48} />
            <h2 className="text-3xl font-bold mb-4">
              How We Protect Your Data
            </h2>
            <p className="text-gray-300 text-lg">
              Multiple layers of security to keep your information safe
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-yellow-400">Technical Measures</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>SSL/TLS encryption for all data transmission</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>Encrypted database storage</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>Regular security audits and penetration testing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>Firewall protection and intrusion detection</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-yellow-400">Organizational Measures</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>Limited employee access to personal data</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>Confidentiality agreements with staff</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>Regular privacy training for employees</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>Incident response and breach notification procedures</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            Questions About Your Privacy?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            We're here to help. Contact our privacy team for any concerns or questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Contact Us
            </a>
            <a
              href="/report-issue"
              className="border-2 border-white text-white hover:bg-white hover:text-purple-700 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Report Privacy Concern
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
