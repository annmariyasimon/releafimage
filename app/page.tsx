'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AnimatedCounter } from '@/components/animated-counter';
import { ScrollReveal } from '@/components/scroll-reveal';
import { HoverCardProduct } from '@/components/hover-card-product';
import {
  Droplet,
  Leaf,
  Shield,
  Zap,
  Users,
  Award,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-banner.png" alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary/20 rounded-full">
                <span className="text-primary text-sm font-semibold">🌱 Sustainable Solutions</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Re-think the Future
              </h1>
              <p className="text-xl text-white/90 leading-relaxed max-w-lg">
                Eco-friendly portable sanitation solutions that combine sustainability, quality, and innovation
                for a cleaner tomorrow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                  Get Started <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-8 py-3 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition-all">
                  Learn More
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur p-6 rounded-lg border border-white/20">
                <div className="text-3xl font-bold text-white mb-2">500+</div>
                <p className="text-white/80 text-sm">Toilets Deployed</p>
              </div>
              <div className="bg-white/10 backdrop-blur p-6 rounded-lg border border-white/20">
                <div className="text-3xl font-bold text-white mb-2">10M+</div>
                <p className="text-white/80 text-sm">Liters Water Saved</p>
              </div>
              <div className="bg-white/10 backdrop-blur p-6 rounded-lg border border-white/20">
                <div className="text-3xl font-bold text-white mb-2">50+</div>
                <p className="text-white/80 text-sm">Happy Clients</p>
              </div>
              <div className="bg-white/10 backdrop-blur p-6 rounded-lg border border-white/20">
                <div className="text-3xl font-bold text-white mb-2">24/7</div>
                <p className="text-white/80 text-sm">Support Available</p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span className="text-white/60 text-sm">Scroll down</span>
            <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-white/60 rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Choose Re-Leaf?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We're committed to providing world-class sanitation solutions that protect both people and the
                environment.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <ScrollReveal delay={100}>
              <img src="/images/about-background.png" alt="About" className="rounded-lg shadow-xl" />
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="space-y-6">
                {[
                  {
                    icon: <Leaf className="w-6 h-6" />,
                    title: 'Sustainable',
                    desc: 'Eco-friendly materials and processes that minimize environmental impact',
                  },
                  {
                    icon: <Shield className="w-6 h-6" />,
                    title: 'Reliable',
                    desc: 'Trusted by leading organizations and government institutions',
                  },
                  {
                    icon: <Zap className="w-6 h-6" />,
                    title: 'Innovative',
                    desc: 'Cutting-edge technology for superior performance and efficiency',
                  },
                  {
                    icon: <Users className="w-6 h-6" />,
                    title: 'Customer First',
                    desc: '24/7 support and dedicated service for all your needs',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg hover:bg-secondary/50 transition-colors group">
                    <div className="text-primary flex-shrink-0 text-2xl group-hover:scale-125 transition-transform">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Impact</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Making a real difference in sanitation and environmental sustainability
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ScrollReveal delay={0}>
              <AnimatedCounter end={500} label="Toilets Deployed" suffix="+" />
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <AnimatedCounter end={10} label="Million Liters Water Saved" suffix="M+" />
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <AnimatedCounter end={1000} label="Happy Users" suffix="+" />
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <AnimatedCounter end={15} label="Years of Excellence" suffix="+" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Products</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Industry-leading sanitation solutions for every need</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ScrollReveal delay={0}>
              <HoverCardProduct
                icon={<Droplet />}
                title="Bio-Tanks"
                description="Advanced biological treatment systems for efficient waste management"
                image="/images/bio-tank.png"
                features={['Capacity: Up to 500L', 'Eco-friendly design', 'Easy maintenance', 'Long-lasting durability']}
              />
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <HoverCardProduct
                icon={<Shield />}
                title="Portable Toilets"
                description="Premium portable sanitation units for events and construction"
                image="/images/event-setup.png"
                features={['Weather-resistant', 'Hygienic design', 'Fast installation', 'Professional finish']}
              />
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <HoverCardProduct
                icon={<Leaf />}
                title="Recycling Systems"
                description="Complete waste recycling and treatment infrastructure"
                image="/images/recycling-process.png"
                features={['Water reclamation', 'Waste processing', 'Zero emissions', 'Certifications met']}
              />
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <HoverCardProduct
                icon={<Zap />}
                title="Treatment Plants"
                description="Industrial-grade wastewater treatment solutions"
                image="/images/construction-site.png"
                features={['High capacity', 'Advanced filtration', 'Reliable performance', 'Cost-effective']}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive solutions tailored to your specific requirements
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="w-12 h-12" />,
                title: 'Premium Rentals',
                desc: 'Short-term and long-term rental solutions for events, construction projects, and emergencies.',
              },
              {
                icon: <CheckCircle className="w-12 h-12" />,
                title: 'Maintenance Support',
                desc: 'Regular maintenance, cleaning, and support services to keep systems running smoothly.',
              },
              {
                icon: <Zap className="w-12 h-12" />,
                title: 'Installation',
                desc: 'Professional installation services with expert guidance and ongoing technical support.',
              },
              {
                icon: <Shield className="w-12 h-12" />,
                title: 'Compliance',
                desc: 'Full compliance with environmental and health regulations and standards.',
              },
              {
                icon: <Users className="w-12 h-12" />,
                title: 'Training',
                desc: 'Comprehensive training programs for efficient operation and maintenance.',
              },
              {
                icon: <Phone className="w-12 h-12" />,
                title: '24/7 Support',
                desc: 'Round-the-clock customer support and emergency response services.',
              },
            ].map((service, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="group p-8 bg-card rounded-lg border border-border/40 hover:border-primary/40 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <div className="text-primary mb-4 group-hover:scale-125 transition-transform group-hover:rotate-6">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">What Our Clients Say</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Trusted by leading organizations across India</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Ramesh Kumar',
                org: 'Kerala Tourism Board',
                quote: 'Re-Leaf solutions have transformed our event management. Their portable toilets are reliable, clean, and eco-friendly.',
              },
              {
                name: 'Priya Singh',
                org: 'Tata Projects Ltd',
                quote: 'Working with Re-Leaf has been seamless. Their professionalism and commitment to quality is unmatched in the industry.',
              },
              {
                name: 'Arun Nair',
                org: 'HAL Construction',
                quote: 'Best investment we made for our construction sites. Customer support is exceptional and products are durable.',
              },
            ].map((testimonial, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="p-8 bg-card rounded-lg border border-border/40 hover:border-primary/40 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="text-primary text-xl">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-primary font-medium">{testimonial.org}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Get In Touch</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Let us know how we can help. We're here to answer any questions.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <ScrollReveal delay={0}>
              <div className="p-8 bg-card rounded-lg border border-border/40 text-center hover:shadow-lg transition-all">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className="font-bold text-foreground mb-2">Phone</h3>
                <p className="text-muted-foreground">+91 XXXXX XXXXX</p>
                <p className="text-xs text-muted-foreground mt-1">Available 24/7</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="p-8 bg-card rounded-lg border border-border/40 text-center hover:shadow-lg transition-all">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className="font-bold text-foreground mb-2">Email</h3>
                <p className="text-muted-foreground">info@releaf.in</p>
                <p className="text-xs text-muted-foreground mt-1">Response within 24 hours</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="p-8 bg-card rounded-lg border border-border/40 text-center hover:shadow-lg transition-all">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className="font-bold text-foreground mb-2">Location</h3>
                <p className="text-muted-foreground">Kerala, India</p>
                <p className="text-xs text-muted-foreground mt-1">Multiple offices across India</p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal>
            <div className="max-w-2xl mx-auto">
              <form className="space-y-6 p-8 bg-card rounded-lg border border-border/40 shadow-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="px-4 py-3 rounded-lg border border-border/40 bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="px-4 py-3 rounded-lg border border-border/40 bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full px-4 py-3 rounded-lg border border-border/40 bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-border/40 bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                />
                <button className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
                  Send Message
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <ScrollReveal>
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Sanitation?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who trust Re-Leaf for their sanitation needs. Get started today!
            </p>
            <button className="px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2">
              Contact Us Now <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
}
