import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Flame, Star, Trophy } from "lucide-react";

export default function Gamification() {
  return (
    <section id="features" className="container py-24 sm:py-32 space-y-16">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Gamified for{" "}
          <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
            Maximum Motivation
          </span>
        </h2>
        <p className="md:w-3/4 mx-auto mt-4 text-xl text-muted-foreground">
          Our system is designed to make productivity feel like a game you want to win.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Streaks Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Flame className="w-10 h-10 text-accent" />
              <CardTitle>Build Your Streak</CardTitle>
            </div>
            <CardDescription>Consistency is key. Maintain your daily check-ins to build an impressive streak and inspire your tribe.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center p-8 bg-muted/30 rounded-lg">
            <div className="text-center">
              <p className="text-7xl font-bold text-accent">128</p>
              <p className="text-muted-foreground">Day Streak!</p>
            </div>
          </CardContent>
        </Card>

        {/* Badges Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Star className="w-10 h-10 text-accent" />
              <CardTitle>Unlock Badges</CardTitle>
            </div>
            <CardDescription>Celebrate your milestones. Earn unique badges for hitting goals, collaborating, and staying consistent.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-4 p-8 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-center p-4 bg-background rounded-lg"><Trophy className="w-10 h-10 text-accent" /></div>
            <div className="flex items-center justify-center p-4 bg-background rounded-lg"><Badge className="px-4 py-2 text-lg">90-Day Club</Badge></div>
            <div className="flex items-center justify-center p-4 bg-background rounded-lg"><Flame className="w-10 h-10 text-orange-400" /></div>
            <div className="flex items-center justify-center p-4 bg-background rounded-lg"><Badge variant="secondary" className="text-lg">Top 10%</Badge></div>
            <div className="flex items-center justify-center p-4 bg-background rounded-lg"><Trophy className="w-10 h-10 text-slate-400" /></div>
            <div className="flex items-center justify-center p-4 bg-background rounded-lg"><Star className="w-10 h-10 text-yellow-300" /></div>
          </CardContent>
        </Card>

        {/* Leaderboard Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Trophy className="w-10 h-10 text-accent" />
              <CardTitle>Climb Leaderboards</CardTitle>
            </div>
            <CardDescription>Compete with your tribe members. See who has the longest streak and earns the most credibility points.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-8 bg-muted/30 rounded-lg">
            {[
              { rank: 1, name: 'Ama Yeboah', score: '128 days', avatar: 'https://picsum.photos/seed/301/40/40' },
              { rank: 2, name: 'Kofi Mensah', score: '112 days', avatar: 'https://picsum.photos/seed/302/40/40' },
              { rank: 3, name: 'You', score: '95 days', avatar: 'https://picsum.photos/seed/303/40/40' },
              { rank: 4, name: 'Adwoa Agyeman', score: '88 days', avatar: 'https://picsum.photos/seed/304/40/40' },
            ].map((user) => (
              <div key={user.rank} className={`flex items-center gap-4 p-2 rounded-lg ${user.name === 'You' ? 'bg-primary/20' : ''}`}>
                <span className="font-bold text-lg w-6">{user.rank}</span>
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="flex-1 font-medium">{user.name}</span>
                <span className="text-muted-foreground">{user.score}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
