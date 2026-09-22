"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Palette,
  PenTool,
  Image,
  Type,
  Eye,
  Heart,
  ArrowRight,
  CheckCircle,
  Star,
  TrendingUp,
  Lightbulb,
  Target,
  Sparkles,
  Layers,
  MousePointer,
  Code,
  Brush,
  Camera,
  Layout,
  Zap,
  Globe,
  Award,
  Users,
  MessageSquare,
  Shield,
  Zap as Lightning,
} from "lucide-react";
import Link from "@/shims/next-link";
import { useTheme } from "next-themes";

const brandElements = [
  {
    icon: PenTool,
    title: "Logo Design",
    description: "Memorable, scalable logos that capture your brand essence",
    color: "from-blue-500 to-cyan-500",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=center",
  },
  {
    icon: Palette,
    title: "Color Palette",
    description: "Strategic color systems that evoke the right emotions",
    color: "from-purple-500 to-pink-500",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&crop=center",
  },
  {
    icon: Type,
    title: "Typography",
    description: "Font combinations that enhance readability and personality",
    color: "from-orange-500 to-red-500",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&crop=center",
  },
  {
    icon: Image,
    title: "Visual Assets",
    description: "Icons, patterns, and graphics that strengthen your brand",
    color: "from-green-500 to-emerald-500",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop&crop=center",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Brand Discovery",
    description: "Deep dive into your business, values, and target audience",
    icon: Target,
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop&crop=center",
  },
  {
    number: "02",
    title: "Strategy Development",
    description: "Creating a comprehensive brand strategy and positioning",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&crop=center",
  },
  {
    number: "03",
    title: "Visual Identity",
    description: "Designing logos, colors, typography, and visual elements",
    icon: Brush,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop&crop=center",
  },
  {
    number: "04",
    title: "Brand Guidelines",
    description: "Comprehensive style guide for consistent brand application",
    icon: Shield,
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop&crop=center",
  },
];

const testimonials = [
  {
    name: "David Chen",
    role: "Founder, TechFlow",
    content:
      "Our brand identity transformation was incredible. The new logo and guidelines have given us a professional edge that our competitors envy.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  },
  {
    name: "Maria Rodriguez",
    role: "CEO, CreativeStudio",
    content:
      "The brand strategy and visual identity they created perfectly captures our company's innovative spirit. Our clients love the new look!",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
  },
  {
    name: "James Wilson",
    role: "Marketing Director, GrowthCo",
    content:
      "Professional, creative, and strategic. Our brand identity now tells our story perfectly and has significantly improved our market position.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
  },
];

const brandShowcase = [
  {
    title: "Startup Branding",
    description: "Complete brand identity for innovative startups",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop&crop=center",
    category: "Startup",
  },
  {
    title: "Corporate Identity",
    description: "Professional branding for established companies",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop&crop=center",
    category: "Corporate",
  },
  {
    title: "Product Branding",
    description: "Brand identity for products and services",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop&crop=center",
    category: "Product",
  },
  {
    title: "Personal Branding",
    description: "Individual brand identity for professionals",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop&crop=center",
    category: "Personal",
  },
];

export default function BrandIdentityComponent() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <main className="relative overflow-hidden">
      <div
        className={`fixed inset-0 opacity-[0.03] ${
          isDark ? "opacity-[0.07]" : "opacity-[0.03]"
        } pointer-events-none z-[-1]`}
        style={{
          backgroundImage: `linear-gradient(${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px), linear-gradient(90deg, ${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px)`,
          backgroundSize: "10px 10px",
          transition: "background-position 0.1s ease-out",
        }}
      />

      <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none -z-10">
        <div className="col-start-3 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-30 hidden md:block"></div>
        <div className="col-start-11 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-30 hidden md:block"></div>
      </div>

      <section className="relative min-h-screen w-full overflow-hidden pt-32">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20"
            style={{
              background:
                "radial-gradient(ellipse 60% 40% at 25% 40%, #E40B53 0%, transparent 80%)",
              opacity: 0.15,
              mixBlendMode: "screen",
            }}
          />

          <motion.div
            initial={{ opacity: 0, rotate: 0, scale: 0.8 }}
            animate={{ opacity: 0.05, rotate: 15, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute -left-[25vw] top-[20vh] w-[50vw] h-[50vw] border-t-2 border-l-2 opacity-30 border-neutral-300/50 dark:border-neutral-700/50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
            className="absolute right-[10vw] bottom-[10vh] w-[30vw] h-[30vw] rounded-full border border-neutral-400 dark:bg-neutral-600 opacity-20"
          />
        </div>

        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <Badge
                variant="secondary"
                className="px-4 py-2 text-sm font-medium bg-[#E40B53]/10 text-[#E40B53] border-[#E40B53]/20"
              >
                <Globe className="w-4 h-4 mr-2" />
                Brand Identity Services
              </Badge>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
                Build a Brand
                <span className="block text-[#E40B53]">That Matters</span>
              </h1>

              <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed">
                We create powerful brand identities that connect with your
                audience, differentiate you from competitors, and drive business
                growth through strategic design and storytelling.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="px-8 py-3 text-lg bg-[#E40B53] hover:bg-[#E40B53]/90"
                >
                  Start Your Brand
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-3 text-lg border-neutral-300 dark:border-neutral-600"
                >
                  View Portfolio
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <img loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop&crop=center"
                  alt="Brand Identity"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute top-8 left-8 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#E40B53] rounded-lg flex items-center justify-center">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-900">
                        Brand Recognition
                      </div>
                      <div className="text-sm text-neutral-600">
                        Increased by 300%
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#E40B53] rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-900">
                        Customer Trust
                      </div>
                      <div className="text-sm text-neutral-600">
                        Build stronger relationships
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-neutral-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
              The Elements of Great Branding
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              Every successful brand is built on these fundamental elements
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandElements.map((element, index) => (
              <motion.div
                key={element.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`group ${
                  index === 1 || index === 3 ? "lg:translate-y-8" : ""
                }`}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white dark:bg-neutral-900 overflow-hidden group-hover:scale-105">
                  <div className="relative h-48 overflow-hidden">
                    <img loading="lazy" decoding="async"
                      src={element.image}
                      alt={element.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent`}
                    />
                    <div className="absolute top-4 left-4">
                      <div
                        className={`w-12 h-12 bg-gradient-to-r ${element.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <element.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-[#E40B53] transition-colors duration-300">
                      {element.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-neutral-600 dark:text-neutral-300">
                      {element.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-neutral-50 dark:bg-neutral-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
              Our Brand Development Process
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              A proven methodology that transforms your vision into a powerful
              brand identity
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#E40B53] to-transparent hidden lg:block" />

            <div className="grid lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative text-center"
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-neutral-900 overflow-hidden">
                    <div className="relative h-40 overflow-hidden">
                      <img loading="lazy" decoding="async"
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute top-3 right-3">
                        <div className="w-10 h-10 bg-[#E40B53] rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {step.number}
                        </div>
                      </div>
                    </div>
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-[#E40B53]/10 rounded-lg flex items-center justify-center">
                          <step.icon className="w-4 h-4 text-[#E40B53]" />
                        </div>
                        <CardTitle className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                          {step.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-neutral-600 dark:text-neutral-300">
                        {step.description}
                      </CardDescription>
                    </CardContent>
                  </Card>

                  <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#E40B53] rounded-full border-4 border-white dark:border-neutral-900 z-10" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-neutral-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
              Brand Identity Showcase
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              Explore our diverse portfolio of successful brand transformations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {brandShowcase.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white dark:bg-neutral-900 overflow-hidden group-hover:scale-105">
                  <div className="relative h-64 overflow-hidden">
                    <img loading="lazy" decoding="async"
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Badge className="mb-2 bg-[#E40B53] text-white">
                        {item.category}
                      </Badge>
                      <h3 className="text-white font-semibold text-xl">
                        {item.title}
                      </h3>
                      <p className="text-white/80 text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-neutral-50 dark:bg-neutral-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "200+", label: "Brands Created", icon: Award },
              { number: "95%", label: "Client Satisfaction", icon: Heart },
              {
                number: "300%",
                label: "Avg. Brand Recognition",
                icon: TrendingUp,
              },
              { number: "24/7", label: "Brand Support", icon: MessageSquare },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 hover:shadow-lg transition-all duration-300">
                  <stat.icon className="w-12 h-12 mx-auto mb-4 text-[#E40B53] group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-neutral-600 dark:text-neutral-300">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-neutral-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
              What Our Clients Say
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              Hear from the brands we've helped transform and grow
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-neutral-50 dark:bg-neutral-800">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                    <p className="text-neutral-600 dark:text-neutral-300 mb-6 italic">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center">
                      <img loading="lazy" decoding="async"
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                      <div>
                        <div className="font-semibold text-neutral-900 dark:text-neutral-100">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-neutral-500 dark:text-neutral-400">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#E40B53]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Build Your Brand?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Let's create a brand identity that sets you apart and drives your
              business forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="px-8 py-3 text-lg bg-white text-[#E40B53] hover:bg-white/90"
              >
                Start Your Brand
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-3 text-lg border-white text-white hover:bg-white hover:text-[#E40B53]"
              >
                Schedule a Call
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
