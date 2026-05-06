import { useGetAllMembers } from '@/hooks/useQueries';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { SiLinkedin } from 'react-icons/si';
import { Users } from 'lucide-react';

export default function TeamPage() {
  const { data: members, isLoading } = useGetAllMembers();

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
              Meet Our Team
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              The passionate individuals driving innovation and building the future of AI together.
            </p>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="container py-16 md:py-24">
        {isLoading ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="w-full aspect-square rounded-lg mb-4" />
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-4" />
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : members && members.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {members.map((member) => (
              <Card key={member.id.toString()} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="aspect-square overflow-hidden bg-muted">
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div>
                      <h3 className="text-xl font-semibold">{member.name}</h3>
                      <p className="text-sm text-primary">{member.role}</p>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {member.bio}
                    </p>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                      >
                        <SiLinkedin className="h-4 w-4" />
                        Connect on LinkedIn
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No team members found.</p>
          </div>
        )}
      </section>

      {/* Default Team Members (if backend is empty) */}
      {!isLoading && (!members || members.length === 0) && (
        <section className="container pb-16 md:pb-24">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[
              {
                name: 'Dr. Sarah Chen',
                role: 'Founder & Lead Researcher',
                bio: 'AI researcher with 10+ years of experience in machine learning and neural networks. Passionate about ethical AI development.',
                photo: '/assets/generated/team-member-1.dim_300x300.jpg',
                linkedin: '#',
              },
              {
                name: 'Michael Rodriguez',
                role: 'Technical Lead',
                bio: 'Full-stack developer specializing in AI infrastructure and distributed systems. Open-source enthusiast.',
                photo: '/assets/generated/team-member-2.dim_300x300.jpg',
                linkedin: '#',
              },
              {
                name: 'Dr. Aisha Patel',
                role: 'Research Director',
                bio: 'PhD in Computer Science with focus on natural language processing and computer vision. Published author.',
                photo: '/assets/generated/team-member-3.dim_300x300.jpg',
                linkedin: '#',
              },
              {
                name: 'James Wilson',
                role: 'Community Manager',
                bio: 'Building and nurturing tech communities for over 8 years. Dedicated to fostering inclusive environments.',
                photo: '/assets/generated/team-member-4.dim_300x300.jpg',
                linkedin: '#',
              },
            ].map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="aspect-square overflow-hidden bg-muted">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div>
                      <h3 className="text-xl font-semibold">{member.name}</h3>
                      <p className="text-sm text-primary">{member.role}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {member.bio}
                    </p>
                    <a
                      href={member.linkedin}
                      className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      <SiLinkedin className="h-4 w-4" />
                      Connect on LinkedIn
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
