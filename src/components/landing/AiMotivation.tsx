"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getMotivationAction } from '@/app/actions';
import { Loader2, Sparkles } from 'lucide-react';

const motivationFormSchema = z.object({
  userGoals: z.string().min(10, 'Please describe your goals in a bit more detail.'),
  userActivity: z.string().min(10, 'Please describe your recent activity.'),
  motivationType: z.string(),
});

type MotivationFormValues = z.infer<typeof motivationFormSchema>;

export default function AiMotivation() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success?: string; error?: string } | null>(null);

  const form = useForm<MotivationFormValues>({
    resolver: zodResolver(motivationFormSchema),
    defaultValues: {
      userGoals: '',
      userActivity: '',
      motivationType: 'Encouragement',
    },
  });

  const onSubmit = (values: MotivationFormValues) => {
    setResult(null);
    startTransition(async () => {
      const response = await getMotivationAction(values);
      setResult(response);
    });
  };

  return (
    <section className="container py-24 sm:py-32">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold">
          AI-Powered{' '}
          <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
            Motivation
          </span>
        </h2>
        <p className="md:w-3/4 mx-auto mt-4 text-xl text-muted-foreground">
          Feeling stuck? Get a personalized motivation boost from our AI assistant.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Get Your Personal Motivation Prompt</CardTitle>
          <CardDescription>Tell us about your goals and recent work, and we'll generate a message to get you going.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="userGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What are your main goals right now?</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'Finish my final year project on Ghanaian fintech...'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userActivity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What have you been working on recently?</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., 'I coded the authentication flow but I'm stuck on the database schema...'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="motivationType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What kind of motivation do you need?</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a motivation style" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Encouragement">Encouragement</SelectItem>
                        <SelectItem value="Tough Love">Tough Love</SelectItem>
                        <SelectItem value="Strategic Advice">Strategic Advice</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex-col items-stretch gap-4">
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Get Motivated'
                )}
              </Button>
              {result && (
                <Alert variant={result.error ? "destructive" : "default"}>
                  <Sparkles className="h-4 w-4" />
                  <AlertTitle>{result.error ? 'Error' : 'Your Motivation Prompt'}</AlertTitle>
                  <AlertDescription>
                    {result.success || result.error}
                  </AlertDescription>
                </Alert>
              )}
            </CardFooter>
          </form>
        </Form>
      </Card>
    </section>
  );
}
