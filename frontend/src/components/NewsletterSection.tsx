import { useState } from 'react';
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSubscribeNewsletter } from '@/hooks/useQueries';
import { toast } from 'sonner';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const subscribeNewsletter = useSubscribeNewsletter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }

    try {
      const response = await subscribeNewsletter.mutateAsync(email);
      toast.success(response.success, {
        description: response.message,
      });
      setEmail('');
    } catch (error) {
      toast.error('Failed to subscribe', {
        description: 'Please try again later.',
      });
    }
  };

  return (
    <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center space-y-8">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mx-auto">
            <Mail className="h-8 w-8 text-primary" />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Stay Updated
            </h2>
            <p className="text-lg text-muted-foreground">
              Subscribe to our newsletter to receive the latest updates, research findings, 
              and community news directly in your inbox.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Button type="submit" disabled={subscribeNewsletter.isPending}>
              {subscribeNewsletter.isPending ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </form>
          <p className="text-xs text-muted-foreground">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
