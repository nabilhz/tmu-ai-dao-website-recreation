import { useState } from 'react';
import { Mail, MessageSquare, Users, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useSubmitContactForm } from '@/hooks/useQueries';
import { toast } from 'sonner';

export default function CommunityPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const submitContactForm = useSubmitContactForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!firstName || !lastName || !email || !message) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const response = await submitContactForm.mutateAsync({
        firstName,
        lastName,
        email,
        message,
      });
      
      toast.success(response.success, {
        description: response.message,
      });
      
      setFirstName('');
      setLastName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      toast.error('Failed to submit form', {
        description: 'Please try again later.',
      });
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mx-auto">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Join Our Community
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Become part of a vibrant community of AI enthusiasts, researchers, and developers 
              working together to shape the future of artificial intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why Join TMU AI DAO?
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover the benefits of being part of our community
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <Users className="h-10 w-10 text-primary mb-4" />
              <CardTitle>Collaborative Network</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Connect with AI professionals, researchers, and enthusiasts from around the world.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <MessageSquare className="h-10 w-10 text-primary mb-4" />
              <CardTitle>Knowledge Sharing</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Access exclusive workshops, webinars, and educational resources to enhance your skills.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CheckCircle2 className="h-10 w-10 text-primary mb-4" />
              <CardTitle>Project Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Participate in cutting-edge AI projects and contribute to meaningful research.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Community Guidelines Section */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight mb-8">Community Guidelines</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Be Respectful</h3>
                  <p className="text-muted-foreground">
                    Treat all community members with respect and kindness. We value diverse perspectives 
                    and encourage constructive dialogue.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Share Knowledge</h3>
                  <p className="text-muted-foreground">
                    Contribute to the community by sharing your knowledge, experiences, and insights. 
                    Help others learn and grow.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Collaborate Openly</h3>
                  <p className="text-muted-foreground">
                    Embrace open collaboration and transparency. Work together to solve problems and 
                    create innovative solutions.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Prioritize Ethics</h3>
                  <p className="text-muted-foreground">
                    Always consider the ethical implications of AI development. Strive to create 
                    technology that benefits humanity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-2xl">
          <div className="text-center space-y-4 mb-12">
            <Mail className="h-12 w-12 text-primary mx-auto" />
            <h2 className="text-3xl font-bold tracking-tight">Get in Touch</h2>
            <p className="text-lg text-muted-foreground">
              Have questions or want to learn more? Send us a message and we'll get back to you soon.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Contact Form</CardTitle>
              <CardDescription>
                Fill out the form below and we'll respond as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john.doe@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your interest in joining TMU AI DAO..."
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full" disabled={submitContactForm.isPending}>
                  {submitContactForm.isPending ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
