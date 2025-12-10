import React from 'react';
import ComingSoon from '../components/ComingSoon';
import { Users } from 'lucide-react';

const OurTeam = () => {
  const features = [
    {
      icon: '👥',
      title: 'Meet the Team',
      description: 'Get to know the passionate individuals behind RoadBuddy and their expertise in roadside assistance.'
    },
    {
      icon: '🎯',
      title: 'Our Mission',
      description: 'Learn about our vision to revolutionize roadside assistance and make travel safer for everyone.'
    },
    {
      icon: '🏆',
      title: 'Leadership',
      description: 'Discover the experienced leaders guiding RoadBuddy towards excellence and innovation.'
    },
    {
      icon: '💼',
      title: 'Departments',
      description: 'Explore different teams working together - Tech, Operations, Customer Service, and more.'
    },
    {
      icon: '🌟',
      title: 'Team Culture',
      description: 'Experience our values of collaboration, innovation, and customer-first approach.'
    },
    {
      icon: '📸',
      title: 'Team Gallery',
      description: 'View photos from team events, celebrations, and day-to-day moments at RoadBuddy.'
    }
  ];

  return (
    <ComingSoon
      title="Our Team"
      subtitle="Meet the People Behind RoadBuddy"
      description="We're building an amazing team page to introduce you to the talented individuals who make RoadBuddy possible. From our leadership to our support staff, get ready to meet the faces behind your roadside assistance."
      icon={Users}
      gradientFrom="from-blue-600"
      gradientTo="to-cyan-600"
      features={features}
    />
  );
};

export default OurTeam;
