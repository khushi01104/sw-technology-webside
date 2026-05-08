import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Target, Eye, Briefcase, Award, Users, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SW Technologies - a passionate team of web developers dedicated to helping businesses succeed online.",
}

const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "30+", label: "Happy Clients" },
  { value: "3+", label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" },
]

const team = [
  {
    name: "David Anderson",
    role: "Founder & CEO",
    initial: "DA",
    bio: "A visionary leader with 10+ years in tech, David founded SW Technologies to help businesses thrive in the digital age.",
  },
  {
    name: "Emily Carter",
    role: "Lead Designer",
    initial: "EC",
    bio: "Emily brings creativity and user-centered design principles to every project, ensuring beautiful and functional interfaces.",
  },
  {
    name: "James Wilson",
    role: "Senior Developer",
    initial: "JW",
    bio: "With expertise in modern frameworks, James builds scalable and performant web applications that exceed expectations.",
  },
]

const values = [
  "Quality craftsmanship in every line of code",
  "Transparent communication throughout projects",
  "Client success drives our decisions",
  "Continuous learning and improvement",
  "On-time delivery without compromise",
  "Long-term partnerships over quick wins",
]

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-muted py-16 md:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              About Us
            </span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Crafting Digital Experiences Since 2021
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              We&apos;re a passionate team of designers, developers, and strategists dedicated to
              helping businesses establish a powerful online presence.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Our Story
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                From Passion to Purpose
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  SW Technologies was founded in 2021 with a simple mission: to help businesses of
                  all sizes succeed in the digital world. What started as a small team of
                  passionate developers has grown into a full-service web development agency.
                </p>
                <p>
                  We believe that every business deserves a website that truly represents their
                  brand and connects with their audience. That&apos;s why we take a personalized
                  approach to every project, working closely with our clients to understand their
                  unique needs and goals.
                </p>
                <p>
                  Today, we&apos;ve helped over 30 businesses establish their online presence,
                  completing more than 50 projects across various industries. Our commitment to
                  quality, innovation, and client satisfaction remains at the heart of everything
                  we do.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card p-6 text-center transition-all duration-300 hover:shadow-md"
                >
                  <div className="text-4xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-border bg-card overflow-hidden">
              <CardContent className="p-8">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower businesses with cutting-edge web solutions that drive growth, enhance
                  brand visibility, and create meaningful connections with their audience. We
                  strive to deliver exceptional value through innovative design, robust
                  development, and strategic thinking.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card overflow-hidden">
              <CardContent className="p-8">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most trusted web development partner for businesses seeking digital
                  transformation. We envision a world where every business, regardless of size,
                  has access to professional, high-quality web solutions that help them compete
                  and succeed in the digital marketplace.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                What We Stand For
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Our Core Values
              </h2>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed text-pretty">
                These principles guide every decision we make and every project we undertake.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 md:mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Meet the Team
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              The People Behind SW Technologies
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Our talented team combines creativity, technical expertise, and a passion for
              delivering exceptional results.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {team.map((member) => (
              <Card
                key={member.name}
                className="group border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl font-bold transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    {member.initial}
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground">{member.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              Ready to Work With Us?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80 text-pretty">
              Let&apos;s collaborate to bring your vision to life. Contact us today for a free
              consultation.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" variant="secondary" className="text-base">
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
