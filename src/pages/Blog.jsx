import React from 'react';
import ComingSoon from '../components/ComingSoon';
import { BookOpen } from 'lucide-react';

const Blog = () => {
  const features = [
    {
      icon: '📰',
      title: 'Latest Articles',
      description: 'Read insightful articles about road safety, vehicle maintenance, and travel tips.'
    },
    {
      icon: '🔧',
      title: 'Maintenance Guides',
      description: 'Step-by-step guides for basic vehicle maintenance and troubleshooting.'
    },
    {
      icon: '🚗',
      title: 'Road Trip Stories',
      description: 'Inspiring stories from travelers and their adventures on Indian roads.'
    },
    {
      icon: '💡',
      title: 'Expert Tips',
      description: 'Professional advice from mechanics and experienced drivers.'
    },
    {
      icon: '📊',
      title: 'Industry Insights',
      description: 'Latest trends and updates in the roadside assistance industry.'
    },
    {
      icon: '🎥',
      title: 'Video Tutorials',
      description: 'Watch helpful video content for quick fixes and safety tips.'
    }
  ];

  return (
    <ComingSoon
      title="Blog"
      subtitle="Stories, Tips & Insights"
      description="Our blog is under construction! Soon you'll find valuable content about road safety, vehicle maintenance tips, travel guides, and stories from the road. Stay tuned for expert advice and engaging articles."
      icon={BookOpen}
      gradientFrom="from-green-600"
      gradientTo="to-teal-600"
      features={features}
    />
  );
};

export default Blog;
