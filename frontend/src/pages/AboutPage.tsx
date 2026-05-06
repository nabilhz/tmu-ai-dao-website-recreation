import { Target, Eye, Heart, Shield, Users, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              About TMU AI DAO
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Building the future of artificial intelligence through decentralized collaboration, 
              ethical innovation, and community-driven governance.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="container py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              TMU AI DAO is dedicated to democratizing artificial intelligence development by creating 
              an inclusive, transparent, and collaborative ecosystem. We empower researchers, developers, 
              and enthusiasts to work together on cutting-edge AI projects while maintaining the highest 
              ethical standards.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Through decentralized governance, we ensure that every member has a voice in shaping the 
              future of AI technology. Our mission is to make AI accessible, understandable, and beneficial 
              for all of humanity.
            </p>
          </div>

          <div className="space-y-6">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
              <Eye className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Our Vision</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We envision a world where AI development is transparent, ethical, and governed by the 
              community it serves. A future where artificial intelligence amplifies human potential 
              rather than replacing it, and where technological advancement goes hand-in-hand with 
              social responsibility.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              By fostering a global community of AI practitioners, we aim to create solutions that 
              address real-world challenges while ensuring fairness, accountability, and inclusivity 
              in every aspect of AI development.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Core Values</h2>
            <p className="text-lg text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Ethical AI</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We prioritize ethical considerations in all AI development, ensuring fairness, 
                  transparency, and accountability in our work.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Inclusivity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We welcome diverse perspectives and backgrounds, believing that innovation thrives 
                  in inclusive environments.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Zap className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We encourage experimentation and creative problem-solving to push the boundaries 
                  of what's possible with AI.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Heart className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Community First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our community is at the heart of everything we do. We support, mentor, and 
                  collaborate with each other.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Target className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Transparency</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We operate openly, sharing our processes, decisions, and research with the 
                  broader community.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Eye className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Long-term Thinking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We consider the long-term implications of AI development, working towards 
                  sustainable and beneficial outcomes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Goals</h2>
          <p className="text-lg text-muted-foreground">
            What we're working towards as a community
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              1
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Advance AI Research</h3>
              <p className="text-muted-foreground">
                Conduct and support cutting-edge research in artificial intelligence, machine learning, 
                and related fields, making findings accessible to the global community.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              2
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Foster Education</h3>
              <p className="text-muted-foreground">
                Provide educational resources, workshops, and mentorship programs to help individuals 
                at all skill levels learn about and contribute to AI development.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              3
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Build Ethical Frameworks</h3>
              <p className="text-muted-foreground">
                Develop and promote ethical guidelines for AI development that prioritize human welfare, 
                fairness, and transparency.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              4
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Create Open-Source Tools</h3>
              <p className="text-muted-foreground">
                Develop and maintain open-source AI tools and frameworks that empower developers 
                worldwide to build innovative solutions.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              5
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Strengthen Community</h3>
              <p className="text-muted-foreground">
                Build a vibrant, supportive community where members can collaborate, share knowledge, 
                and grow together in their AI journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight mb-8">Our Story</h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                TMU AI DAO was founded by a group of passionate AI researchers and developers who 
                recognized the need for a more democratic and inclusive approach to artificial 
                intelligence development. What started as informal meetups and discussions evolved 
                into a structured organization committed to advancing AI for the benefit of all.
              </p>
              <p>
                Since our inception, we've grown into a thriving community of hundreds of members 
                from diverse backgrounds and expertise levels. Together, we've launched numerous 
                research projects, published papers, developed open-source tools, and created 
                educational programs that have impacted thousands of learners worldwide.
              </p>
              <p>
                As we continue to grow, our commitment to ethical AI development, community 
                collaboration, and transparent governance remains unwavering. We're excited about 
                the future and invite you to join us in shaping the next chapter of AI innovation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
