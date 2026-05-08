import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  ArrowRight,
  Palette,
  Code,
  ShoppingCart,
  Search,
  CheckCircle,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our comprehensive web services including web design, development, e-commerce solutions, and SEO & digital marketing.",
}

const services = [
  {
    icon: Palette,
    title: "Website Design",
    description:
      "Create a stunning visual identity that captures your brand essence and engages your target audience from the very first interaction.",
    features: [
      "Custom UI/UX design tailored to your brand",
      "Mobile-first responsive layouts",
      "Interactive prototypes and wireframes",
      "Brand identity and style guide creation",
      "User research and persona development",
      "Accessibility-compliant designs",
    ],
    cta: "Start Your Design Project",
  },
  {
    icon: Code,
    title: "Website Development",
    description:
      "Build powerful, scalable websites using the latest technologies and best practices for optimal performance and security.",
    features: [
      "Custom web application development",
      "Content management system integration",
      "API development and integration",
      "Performance optimization",
      "Security implementation",
      "Cross-browser compatibility",
    ],
    cta: "Build Your Website",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    description:
      "Launch a fully-featured online store with seamless checkout, inventory management, and payment processing capabilities.",
    features: [
      "Custom shopping cart development",
      "Payment gateway integration",
      "Inventory management systems",
      "Order tracking and fulfillment",
      "Product catalog management",
      "Multi-currency support",
    ],
    cta: "Launch Your Store",
  },
  {
    icon: Search,
    title: "SEO & Digital Marketing",
    description:
      "Increase your online visibility and drive qualified traffic to your website with data-driven marketing strategies.",
    features: [
      "Search engine optimization (SEO)",
      "Keyword research and analysis",
      "Content strategy development",
      "Local SEO optimization",
      "Analytics and reporting",
      "Conversion rate optimization",
    ],
    cta: "Boost Your Rankings",
  },
]

const process = [
  {
    step: "01",
    title: "Discovery",
    description: "We learn about your business, goals, and target audience to create a tailored strategy.",
  },
  {
    step: "02",
    title: "Planning",
    description: "We develop a comprehensive project plan with timelines, milestones, and deliverables.",
  },
  {
    step: "03",
    title: "Design",
    description: "Our designers create beautiful, user-focused designs that align with your brand.",
  },
  {
    step: "04",
    title: "Development",
    description: "Our developers bring the designs to life with clean, efficient, and scalable code.",
  },
  {
    step: "05",
    title: "Testing",
    description: "We rigorously test everything to ensure a flawless experience across all devices.",
  },
  {
    step: "06",
    title: "Launch",
    description: "We deploy your website and provide training and ongoing support for your success.",
  },
]

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-muted py-16 md:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Our Services
            </span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Comprehensive Web Solutions for Your Business
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              From design to deployment and beyond, we provide end-to-end web services that help
              your business grow and succeed in the digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid gap-8 lg:grid-cols-2 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <service.icon className="h-7 w-7" />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Button asChild>
                    <Link href="/contact">
                      {service.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>

                <Card
                  className={`border-border bg-card ${index % 2 === 1 ? "lg:col-start-1" : ""}`}
                >
                  <CardContent className="p-6 md:p-8">
                    <h3 className="text-lg font-semibold text-card-foreground mb-4">
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 md:mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              How We Work
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Our Development Process
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              We follow a proven process to ensure every project is delivered on time, on budget,
              and exceeds expectations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step) => (
              <div
                key={step.step}
                className="relative rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-md"
              >
                <div className="text-5xl font-bold text-primary/10 absolute top-4 right-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed relative z-10">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Technologies
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Built With Modern Tech
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              We use the latest technologies and frameworks to build fast, secure, and scalable
              web solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Node.js",
              "Tailwind CSS",
              "PostgreSQL",
            ].map((tech) => (
              <div
                key={tech}
                className="flex items-center justify-center rounded-lg border border-border bg-card p-4 text-sm font-medium text-card-foreground transition-all duration-300 hover:bg-primary/5 hover:border-primary/20"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              Ready to Start Your Project?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80 text-pretty">
              Get in touch today for a free consultation. Let&apos;s discuss how we can help bring
              your vision to life.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" variant="secondary" className="text-base">
                <Link href="/contact">
                  Get a Free Quote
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
