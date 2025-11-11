import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Users, Video } from 'lucide-react';

const features = [
  {
    icon: <Users />,
    title: 'Join a Tribe',
    description: 'Find your community. Join circles focused on studying, coding, creating, or anything in between.',
  },
  {
    icon: <Video />,
    title: 'Check In Daily',
    description: 'Share a short video proof of your work. Stay accountable and build a streak of consistency.',
  },
  {
    icon: <Award />,
    title: 'Earn Credibility',
    description: 'Climb leaderboards, earn badges for your milestones, and build your reputation as a doer.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="container text-center py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold ">
        How{' '}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Motive{' '}
        </span>
        Works
      </h2>
      <p className="md:w-3/4 mx-auto mt-4 mb-16 text-xl text-muted-foreground">
        Three simple steps to unlock your potential and achieve your goals with the power of community.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map(({ icon, title, description }) => (
          <Card key={title} className="bg-card/60 backdrop-blur-sm">
            <CardHeader>
              <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-4 mx-auto">
                {React.cloneElement(icon as React.ReactElement, { className: "w-8 h-8"})}
              </div>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>{description}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
