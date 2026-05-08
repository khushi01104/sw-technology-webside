import type { Metadata } from "next"
import { ContactForm } from "@/components/contact-form"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with SW Technologies. Contact us for a free consultation about your web development project.",
}

const contactInfo = [
  {
    icon: MapPin,
    title: "Our Address",
    details: ["123 Tech Street", "Silicon Valley, CA 94025", "United States"],
  },
  {
    icon: Phone,
    title: "Phone Number",
    details: ["+1 (234) 567-890", "+1 (234) 567-891"],
    links: ["tel:+1234567890", "tel:+1234567891"],
  },
  {
    icon: Mail,
    title: "Email Address",
    details: ["info@swtech.com", "support@swtech.com"],
    links: ["mailto:info@swtech.com", "mailto:support@swtech.com"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM", "Sunday: Closed"],
  },
]

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-muted py-16 md:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Contact Us
            </span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Let&apos;s Start a Conversation
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              Have a project in mind? We&apos;d love to hear from you. Fill out the form below or
              reach out using our contact information.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Contact Information</h2>
              <p className="text-muted-foreground mb-8">
                Reach out to us through any of the following channels.
              </p>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {contactInfo.map((info) => (
                  <div
                    key={info.title}
                    className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-md"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <info.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-card-foreground mb-2">{info.title}</h3>
                    <div className="space-y-1">
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-sm text-muted-foreground">
                          {info.links?.[i] ? (
                            <a
                              href={info.links[i]}
                              className="transition-colors hover:text-primary"
                            >
                              {detail}
                            </a>
                          ) : (
                            detail
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 md:py-16 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">Find Us</h2>
            <p className="text-muted-foreground">
              Visit our office or schedule a meeting with our team.
            </p>
          </div>

          <div className="aspect-video w-full max-w-5xl mx-auto overflow-hidden rounded-xl border border-border shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101268.39813858941!2d-122.11422189816903!3d37.41383339999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb7495bec0189%3A0x7c17d44a466baf9b!2sMountain%20View%2C%20CA!5e0!3m2!1sen!2sus!4v1716000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SW Technologies Location"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              FAQ
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mx-auto max-w-3xl space-y-4">
            {[
              {
                q: "How long does it take to build a website?",
                a: "Project timelines vary based on complexity. A simple website typically takes 2-4 weeks, while more complex projects like e-commerce platforms may take 6-12 weeks.",
              },
              {
                q: "What is your pricing structure?",
                a: "We offer competitive project-based pricing tailored to your specific requirements. Contact us for a free quote and we'll provide a detailed breakdown.",
              },
              {
                q: "Do you offer ongoing support?",
                a: "Yes! We provide ongoing maintenance and support packages to keep your website secure, updated, and running smoothly.",
              },
              {
                q: "Can you redesign my existing website?",
                a: "Absolutely! We specialize in website redesigns that modernize your online presence while preserving your brand identity and improving user experience.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-md"
              >
                <h3 className="font-semibold text-card-foreground mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
