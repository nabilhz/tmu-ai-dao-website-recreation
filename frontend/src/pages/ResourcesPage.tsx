import { Book, FileText, HelpCircle, Scale, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function ResourcesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mx-auto">
              <Book className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Resources & Documentation
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Access comprehensive documentation, governance information, and helpful resources 
              to get the most out of your TMU AI DAO membership.
            </p>
          </div>
        </div>
      </section>

      {/* Resource Categories Section */}
      <section className="container py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <FileText className="h-10 w-10 text-primary mb-4" />
              <CardTitle>Documentation</CardTitle>
              <CardDescription>
                Comprehensive guides and technical documentation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    Getting Started Guide <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    API Documentation <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    Best Practices <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    Technical Specifications <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Scale className="h-10 w-10 text-primary mb-4" />
              <CardTitle>Governance</CardTitle>
              <CardDescription>
                Learn about our governance structure and processes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    Governance Framework <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    Voting Procedures <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    Proposal Guidelines <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    Constitution <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Book className="h-10 w-10 text-primary mb-4" />
              <CardTitle>Learning Resources</CardTitle>
              <CardDescription>
                Educational materials and tutorials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    AI Fundamentals <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    Machine Learning Tutorials <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    Research Papers <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-primary hover:underline flex items-center gap-2">
                    Video Courses <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <div className="text-center space-y-4 mb-12">
              <HelpCircle className="h-12 w-12 text-primary mx-auto" />
              <h2 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground">
                Find answers to common questions about TMU AI DAO
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What is TMU AI DAO?</AccordionTrigger>
                <AccordionContent>
                  TMU AI DAO is a decentralized autonomous organization focused on advancing artificial 
                  intelligence research, education, and ethical development through community-driven 
                  governance. We bring together AI enthusiasts, researchers, and developers to collaborate 
                  on innovative projects and shape the future of AI technology.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>How can I join TMU AI DAO?</AccordionTrigger>
                <AccordionContent>
                  Joining TMU AI DAO is easy! Simply fill out the contact form on our Community page 
                  expressing your interest. Our team will review your application and get back to you 
                  with next steps. We welcome members from all backgrounds and skill levels who share 
                  our passion for ethical AI development.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>What are the benefits of membership?</AccordionTrigger>
                <AccordionContent>
                  Members gain access to exclusive workshops, educational resources, networking opportunities, 
                  and the chance to participate in cutting-edge AI research projects. You'll also have voting 
                  rights in our governance processes and can contribute to shaping the direction of the 
                  organization. Additionally, members receive mentorship opportunities and can collaborate 
                  with leading AI professionals.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger>How does governance work in the DAO?</AccordionTrigger>
                <AccordionContent>
                  TMU AI DAO operates on democratic principles where all members have a voice in decision-making. 
                  Members can submit proposals for new projects, initiatives, or changes to the organization. 
                  These proposals are then voted on by the community. We use transparent voting mechanisms 
                  to ensure fair and inclusive governance. Detailed information about our governance framework 
                  can be found in our documentation.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger>Do I need to be an AI expert to join?</AccordionTrigger>
                <AccordionContent>
                  Not at all! We welcome members at all skill levels, from beginners curious about AI to 
                  experienced researchers and developers. Our community is built on the principle of learning 
                  together and supporting each other's growth. We offer educational resources and mentorship 
                  programs to help members develop their AI skills regardless of their starting point.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger>What kind of projects does TMU AI DAO work on?</AccordionTrigger>
                <AccordionContent>
                  Our projects span various areas of AI including machine learning, natural language processing, 
                  computer vision, and ethical AI frameworks. We work on both research initiatives and practical 
                  applications, always with a focus on creating positive impact. Recent projects have included 
                  developing open-source AI tools, conducting research on AI fairness, and creating educational 
                  programs for underserved communities.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7">
                <AccordionTrigger>Is there a membership fee?</AccordionTrigger>
                <AccordionContent>
                  Currently, basic membership in TMU AI DAO is free. We believe in making AI education and 
                  collaboration accessible to everyone. However, we do accept donations and offer premium 
                  membership tiers that provide additional benefits such as priority access to workshops, 
                  one-on-one mentorship, and exclusive networking events. All contributions go directly 
                  toward supporting our mission and community programs.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8">
                <AccordionTrigger>How can I contribute to the DAO?</AccordionTrigger>
                <AccordionContent>
                  There are many ways to contribute! You can participate in research projects, help develop 
                  open-source tools, mentor other members, write documentation, organize events, or contribute 
                  to governance discussions. We value all forms of contribution and believe that everyone has 
                  unique skills and perspectives to offer. The best way to start is by joining our community 
                  and exploring areas that align with your interests and expertise.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Additional Resources Section */}
      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Additional Resources</h2>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Technical Documentation</CardTitle>
                <CardDescription>
                  Detailed technical guides for developers and researchers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Access our comprehensive technical documentation covering API references, 
                  architecture diagrams, and implementation guides for all our projects.
                </p>
                <a href="#" className="text-primary hover:underline inline-flex items-center gap-2">
                  View Documentation <ExternalLink className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Research Publications</CardTitle>
                <CardDescription>
                  Academic papers and research findings from our community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Explore research papers published by TMU AI DAO members covering various 
                  topics in artificial intelligence and machine learning.
                </p>
                <a href="#" className="text-primary hover:underline inline-flex items-center gap-2">
                  Browse Publications <ExternalLink className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Community Forum</CardTitle>
                <CardDescription>
                  Connect with other members and participate in discussions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Join our active community forum to ask questions, share insights, and 
                  collaborate with fellow AI enthusiasts.
                </p>
                <a href="#" className="text-primary hover:underline inline-flex items-center gap-2">
                  Visit Forum <ExternalLink className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
