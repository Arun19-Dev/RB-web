import React from 'react';
import ComingSoon from '../components/ComingSoon';
import { Briefcase } from 'lucide-react';

const Careers = () => {
  const features = [
    {
      icon: '💼',
      title: 'Job Openings',
      description: 'Browse exciting career opportunities across various departments and locations.'
    },
    {
      icon: '🚀',
      title: 'Growth Opportunities',
      description: 'Discover paths for professional development and career advancement at RoadBuddy.'
    },
    {
      icon: '🎓',
      title: 'Learning & Development',
      description: 'Access training programs, workshops, and certifications to enhance your skills.'
    },
    {
      icon: '🏥',
      title: 'Benefits Package',
      description: 'Competitive salary, health insurance, paid time off, and more perks for our team.'
    },
    {
      icon: '🌍',
      title: 'Work Culture',
      description: 'Join a diverse, inclusive workplace that values innovation and collaboration.'
    },
    {
      icon: '📝',
      title: 'Application Process',
      description: 'Simple and transparent hiring process from application to onboarding.'
    }
  ];

  return (
    <ComingSoon
      title="Careers"
      subtitle="Join the RoadBuddy Team"
      description="We're creating a comprehensive careers portal where you can explore exciting opportunities to join our mission of making roads safer. Whether you're a developer, mechanic, driver, or customer service professional - we'll have a place for you!"
      icon={Briefcase}
      gradientFrom="from-purple-600"
      gradientTo="to-pink-600"
      features={features}
    />
  );
};

export default Careers;
