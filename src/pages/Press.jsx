import React from 'react';
import ComingSoon from '../components/ComingSoon';
import { Newspaper } from 'lucide-react';

const Press = () => {
  const features = [
    {
      icon: '📰',
      title: 'Press Releases',
      description: 'Official announcements about RoadBuddy milestones, partnerships, and updates.'
    },
    {
      icon: '📸',
      title: 'Media Kit',
      description: 'Download logos, brand assets, and high-resolution images for media use.'
    },
    {
      icon: '🎤',
      title: 'Media Coverage',
      description: 'See where RoadBuddy has been featured in news outlets and publications.'
    },
    {
      icon: '📧',
      title: 'Press Contact',
      description: 'Get in touch with our PR team for interviews and media inquiries.'
    },
    {
      icon: '🏆',
      title: 'Awards & Recognition',
      description: 'Learn about accolades and recognition RoadBuddy has received.'
    },
    {
      icon: '📊',
      title: 'Company Facts',
      description: 'Access key statistics, milestones, and company information.'
    }
  ];

  return (
    <ComingSoon
      title="Press"
      subtitle="Media & Press Resources"
      description="We're building a comprehensive press center with media kits, press releases, and company information. Journalists and media professionals will soon find everything they need to cover RoadBuddy's story."
      icon={Newspaper}
      gradientFrom="from-orange-600"
      gradientTo="to-red-600"
      features={features}
    />
  );
};

export default Press;
