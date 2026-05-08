import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  ArrowRight,
  Palette,
  Code,
  ShoppingCart,
  Search,
  Zap,
  Shield,
  Users,
  Clock,
  Star,
  Quote,
} from "lucide-react"

const services = [
  {
    icon: Palette,
    title: "Web Design",
    description:
      "Beautiful, user-centric designs that capture your brand identity and engage visitors from the first click.",
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Custom-built websites using modern technologies, optimized for performance, security, and scalability.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce",
    description:
      "Powerful online stores with seamless checkout, inventory management, and payment gateway integration.",
  },
  {
    icon: Search,
    title: "SEO & Marketing",
    description:
      "Data-driven strategies to improve your search rankings and drive qualified traffic to your website.",
  },
]

const strengths = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description:
      "We deliver projects on time without compromising quality, using agile methodologies.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description:
      "Your website is built with the latest security standards and hosted on reliable infrastructure.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description:
      "Our team provides ongoing support and maintenance to keep your website running smoothly.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "We&apos;re always available to answer questions and address any concerns you may have.",
  },
]

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CEO, StartupX",
    content:
      "SW Technologies transformed our online presence completely. Their team understood our vision and delivered a website that exceeded our expectations. The attention to detail and professionalism was outstanding.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder, TechGrow",
    content:
      "Working with SW Technologies was a game-changer for our business. They built us a fast, responsive e-commerce platform that increased our sales by 150%. Highly recommend their services!",
    rating: 5,
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-muted py-20 md:py-28 lg:py-36">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Zap className="h-4 w-4" />
              Trusted by 30+ businesses worldwide
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl text-balance">
              We Build Websites That{" "}
              <span className="text-primary">Drive Results</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl max-w-2xl mx-auto text-pretty">
              SW Technologies helps businesses, startups, and entrepreneurs establish a strong
              online presence with fast, modern, and responsive websites tailored to your needs.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="text-base">
                <Link href="/contact">
                  Get a Free Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link href="/services">View Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 md:mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              What We Offer
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Comprehensive Web Solutions
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              From design to deployment, we provide end-to-end web services to help your business
              thrive online.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card
                key={service.title}
                className="group relative overflow-hidden border-border bg-card transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline">
              <Link href="/services">
                Explore All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Why Choose Us
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Your Success Is Our Priority
              </h2>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed text-pretty">
                We combine technical expertise with creative excellence to deliver websites that not
                only look great but also perform exceptionally. Our client-first approach ensures
                your vision becomes reality.
              </p>
              <div className="mt-8">
                <Button asChild>
                  <Link href="/about">
                    Learn More About Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {strengths.map((strength) => (
                <div
                  key={strength.title}
                  className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-md"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <strength.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-1 font-semibold text-card-foreground">{strength.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {strength.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 md:mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Testimonials
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Don&apos;t just take our word for it. Here&apos;s what our clients have to say about
              working with us.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                className="border-border bg-card overflow-hidden"
              >
                <CardContent className="p-8">
                  <Quote className="h-8 w-8 text-primary/20 mb-4" />
                  <p className="text-card-foreground leading-relaxed mb-6">
                    {testimonial.content}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-card-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                    <div className="ml-auto flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-primary text-primary"
                        />
                      ))}
                    </div>
                  </div>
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
              Ready to Transform Your Online Presence?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80 text-pretty">
              Let&apos;s discuss your project and create something amazing together. Get a free
              consultation today.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" variant="secondary" className="text-base">
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-base border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
