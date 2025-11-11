import * as React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Code, BookOpen, Brush } from 'lucide-react';

const tribes = [
  {
    name: 'Coders Assembly',
    description: 'For developers grinding on projects, learning new languages, and shipping products.',
    members: 128,
    icon: <Code />,
    tags: ['Development', 'React', 'AI'],
  },
  {
    name: 'Writers Bloc',
    description: 'A tribe for authors, bloggers, and content creators to build a daily writing habit.',
    members: 74,
    icon: <BookOpen />,
    tags: ['Writing', 'Content', 'Blog'],
  },
  {
    name: 'Design Den',
    description: 'UI/UX designers, illustrators, and graphic artists sharing their work and feedback.',
    members: 203,
    icon: <Brush />,
    tags: ['UI/UX', 'Figma', 'Art'],
  },
];

export default function Tribes() {
  return (
    <section id="tribes" className="container py-24 sm:py-32">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold">
          Find Your{' '}
          <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
            Tribe
          </span>
        </h2>
        <p className="md:w-3/4 mx-auto mt-4 text-xl text-muted-foreground">
          Join mini focus rooms and accountability circles to get things done, together.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tribes.map((tribe) => (
          <Card key={tribe.name} className="flex flex-col transform transition-transform duration-300 hover:scale-105 hover:shadow-primary/20 hover:shadow-lg">
            <CardHeader className="flex-row items-center gap-4 pb-4">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-lg flex items-center justify-center">
                {React.cloneElement(tribe.icon as React.ReactElement, { className: "w-6 h-6" })}
              </div>
              <div>
                <CardTitle>{tribe.name}</CardTitle>
                <CardDescription>{tribe.members} members</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{tribe.description}</p>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
              <div className="flex flex-wrap gap-2">
                {tribe.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
              <Button className="w-full bg-primary/90 hover:bg-primary">Join Tribe</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
