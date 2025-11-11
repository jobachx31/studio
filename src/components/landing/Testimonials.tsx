import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    name: 'Ekow Mensah',
    role: 'University Student',
    image: PlaceHolderImages.find(img => img.id === 'testimonial-1')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === 'testimonial-1')?.imageHint,
    text: "Motive completely changed how I study. The silent focus rooms are a game-changer, and my tribe keeps me from procrastinating. I've never been more consistent with my coursework.",
  },
  {
    name: 'Abena Osei',
    role: 'Indie Creator',
    image: PlaceHolderImages.find(img => img.id === 'testimonial-2')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === 'testimonial-2')?.imageHint,
    text: "As a solo creator, it's easy to lose motivation. My 'Do It Together Circle' is my daily dose of inspiration. Sharing my progress with video proofs makes it real and keeps me going.",
  },
  {
    name: 'Kwame Ansong',
    role: 'Entrepreneur',
    image: PlaceHolderImages.find(img => img.id === 'testimonial-3')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === 'testimonial-3')?.imageHint,
    text: "The gamification is brilliant. I'm competitive, so climbing the leaderboard and earning badges pushes me to do more every single day. It's productivity that's actually fun.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="container py-24 sm:py-32">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold">
          Loved by{' '}
          <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
            Ghanaians
          </span>
        </h2>
        <p className="md:w-3/4 mx-auto mt-4 text-xl text-muted-foreground">
          Hear from real students, creators, and entrepreneurs who are achieving their goals with Motive.
        </p>
      </div>

      <Carousel
        opts={{ align: "start" }}
        className="w-full max-w-4xl mx-auto"
      >
        <CarouselContent>
          {testimonials.map((testimonial) => (
            <CarouselItem key={testimonial.name} className="md:basis-1/2 lg:basis-1/2">
              <div className="p-1">
                <Card className="h-full flex flex-col">
                  <CardContent className="pt-6 flex-grow">
                    <p className="italic">"{testimonial.text}"</p>
                  </CardContent>
                  <CardHeader className="flex-row items-center gap-4">
                    <Avatar>
                      <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.imageHint || ""}/>
                      <AvatarFallback>{testimonial.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardHeader>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
}
