import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ForCreators() {
  const image = PlaceHolderImages.find(img => img.id === 'for-creators-image');

  return (
    <section className="container grid lg:grid-cols-2 gap-12 place-items-center py-24">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold">
          For Creators &{' '}
          <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
            Teams
          </span>
        </h2>
        <p className="mt-4 mb-8 text-xl text-muted-foreground">
          Take your community to the next level. Motive offers powerful tools for coaches, creators, and teams to run private accountability groups and challenges.
        </p>
        <ul className="space-y-4 text-muted-foreground mb-8">
          <li className="flex items-center"><span className="text-primary mr-2">✔</span> Private, invite-only tribes</li>
          <li className="flex items-center"><span className="text-primary mr-2">✔</span> Custom challenges & leaderboards</li>
          <li className="flex items-center"><span className="text-primary mr-2">✔</span> Monetization options for your group</li>
          <li className="flex items-center"><span className="text-primary mr-2">✔</span> Advanced analytics and member management</li>
        </ul>
        <Button size="lg">Explore Premium</Button>
      </div>
      {image && (
        <Image
          src={image.imageUrl}
          alt={image.description}
          data-ai-hint={image.imageHint}
          width={800}
          height={600}
          className="rounded-lg shadow-lg object-cover w-full h-full max-h-[400px]"
        />
      )}
    </section>
  );
}
