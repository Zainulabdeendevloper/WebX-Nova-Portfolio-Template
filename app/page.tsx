import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  TrendingUpIcon,
  PenToolIcon,
  MegaphoneIcon,
  TargetIcon,
  BarChartIcon,
  PaletteIcon,
  HeadphonesIcon,
  CheckIcon,
  ZapIcon,
  SmartphoneIcon,
  ShieldCheckIcon,
  MessageCircleIcon,
  PhoneIcon,
  MailIcon,
  Youtube,
  Linkedin,
  Github,
  ChevronDownIcon,
} from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">WebX Nova</div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-gray-600">
              Home
            </a>
            <a href="#" className="text-sm font-medium hover:text-gray-600">
              About
            </a>
            <a href="#" className="text-sm font-medium hover:text-gray-600">
              Work
            </a>
            <a href="#" className="text-sm font-medium hover:text-gray-600">
              Pricing
            </a>
            <a href="#" className="text-sm font-medium hover:text-gray-600">
              Blog
            </a>
            <a href="#" className="text-sm font-medium hover:text-gray-600">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <div className="fixed bottom-8 right-8 z-50">
        <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-6 rounded-full shadow-2xl text-lg">
          Let's Talk
        </Button>
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-yellow-400 text-black px-4 py-2 rounded-md text-sm font-semibold mb-6">
              Business Solution
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-balance">
              We Help You Build the Product
            </h1>
            <p className="text-gray-600 text-lg mb-8">Business & Digital Solutions That Work</p>

            <div className="flex flex-wrap gap-4 mb-4">
              <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-6 text-lg">
                Book a Meeting
              </Button>
              <Button
                variant="outline"
                className="border-2 border-black hover:bg-gray-100 px-8 py-6 text-lg font-semibold bg-transparent"
              >
                View Our Work
              </Button>
            </div>
            <p className="text-sm text-gray-600 italic">Free 15-Minute Consultation Available</p>
          </div>
          <div className="relative">
            <img
              src="/modern-laptop-on-desk-with-blurred-office.jpg"
              alt="Workspace"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 border-y">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Why Businesses Choose WebX Nova</h2>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-yellow-400 flex items-center justify-center">
                <ZapIcon className="w-10 h-10 text-black" />
              </div>
              <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Quick turnaround times without compromising quality</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-yellow-400 flex items-center justify-center">
                <TargetIcon className="w-10 h-10 text-black" />
              </div>
              <h3 className="font-bold text-lg mb-2">Business-Focused Design</h3>
              <p className="text-sm text-gray-600">Designs that drive real business results</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-yellow-400 flex items-center justify-center">
                <SmartphoneIcon className="w-10 h-10 text-black" />
              </div>
              <h3 className="font-bold text-lg mb-2">Mobile-Friendly Websites</h3>
              <p className="text-sm text-gray-600">Responsive designs that work on all devices</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-yellow-400 flex items-center justify-center">
                <ShieldCheckIcon className="w-10 h-10 text-black" />
              </div>
              <h3 className="font-bold text-lg mb-2">Reliable Support</h3>
              <p className="text-sm text-gray-600">Ongoing support whenever you need it</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-4">
              Start a Conversation
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">What We Can Do For You</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center">
                  <TrendingUpIcon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Market Research</h3>
                  <p className="text-gray-600 text-sm">Comprehensive market analysis and insights</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center">
                  <PenToolIcon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Product Design</h3>
                  <p className="text-gray-600 text-sm">Beautiful and functional product design</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center">
                  <MegaphoneIcon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Online Marketing</h3>
                  <p className="text-gray-600 text-sm">Strategic digital marketing campaigns</p>
                </div>
              </div>
            </div>
            <div>
              <img src="/modern-office-team.png" alt="Team working" className="w-full h-auto rounded-lg shadow-lg" />
            </div>
          </div>

          {/* Feature Icons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-400 flex items-center justify-center">
                <TargetIcon className="w-8 h-8 text-black" />
              </div>
              <h4 className="font-bold mb-2">Business Strategy</h4>
              <p className="text-sm text-gray-600">Strategic planning and execution for growth</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-400 flex items-center justify-center">
                <BarChartIcon className="w-8 h-8 text-black" />
              </div>
              <h4 className="font-bold mb-2">Data Analysis</h4>
              <p className="text-sm text-gray-600">Data-driven insights for better decisions</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-400 flex items-center justify-center">
                <PaletteIcon className="w-8 h-8 text-black" />
              </div>
              <h4 className="font-bold mb-2">Graphic Design</h4>
              <p className="text-sm text-gray-600">Creative visual design solutions</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-400 flex items-center justify-center">
                <HeadphonesIcon className="w-8 h-8 text-black" />
              </div>
              <h4 className="font-bold mb-2">24/7 Support</h4>
              <p className="text-sm text-gray-600">Round-the-clock customer support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interesting Facts */}
      <section className="relative py-20">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url(/placeholder.svg?height=400&width=1200&query=office background)" }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl font-bold text-center text-white mb-8">Interesting Facts</h2>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Recent Projects</h2>
          <div className="w-20 h-1 bg-yellow-400 mx-auto mb-16"></div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group">
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow mb-4">
                <img
                  src="/design-project-sketch.jpg"
                  alt="E-commerce Website"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-bold text-lg mb-1">E-commerce Website for Retail Brand</h3>
              <p className="text-sm text-gray-600">Complete online store with payment integration</p>
            </div>

            <div className="group">
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow mb-4">
                <img
                  src="/website-mockup-on-screen.jpg"
                  alt="Business Website"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-bold text-lg mb-1">Business Website for Service Company</h3>
              <p className="text-sm text-gray-600">Professional corporate presence online</p>
            </div>

            <div className="group">
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow mb-4">
                <img
                  src="/digital-tablet-design.jpg"
                  alt="Portfolio Website"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-bold text-lg mb-1">Portfolio Website for Professional</h3>
              <p className="text-sm text-gray-600">Showcase work with stunning visuals</p>
            </div>

            <div className="group">
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow mb-4">
                <img
                  src="/japanese-design-board.jpg"
                  alt="Agency Website"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-bold text-lg mb-1">Agency Website Template</h3>
              <p className="text-sm text-gray-600">Modern and creative agency design</p>
            </div>

            <div className="group">
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow mb-4">
                <img
                  src="/laptop-with-coffee.jpg"
                  alt="Online Store"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-bold text-lg mb-1">Online Store Design</h3>
              <p className="text-sm text-gray-600">Beautiful product displays and checkout</p>
            </div>

            <div className="group">
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow mb-4">
                <img
                  src="/mobile-app-interface.png"
                  alt="Company Website"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-bold text-lg mb-1">Company Web Presence</h3>
              <p className="text-sm text-gray-600">Comprehensive digital transformation</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button className="bg-black hover:bg-gray-800 text-white font-semibold px-8 py-4">See More Work</Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">What Our Happy Clients Say</h2>
          <p className="text-center text-gray-600 mb-16">Real feedback from satisfied customers</p>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center text-2xl font-bold">
                    JS
                  </div>
                  <div>
                    <h4 className="font-bold">John Smith</h4>
                    <p className="text-sm text-gray-600">Business Owner</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  "Amazing support and fast delivery! The team went above and beyond our expectations."
                </p>
              </div>
            </Card>

            <Card className="p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center text-2xl font-bold">
                    SJ
                  </div>
                  <div>
                    <h4 className="font-bold">Sarah Johnson</h4>
                    <p className="text-sm text-gray-600">Startup Founder</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  "Our website brought more customers. Couldn't be happier with the results and ROI."
                </p>
              </div>
            </Card>

            <Card className="p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center text-2xl font-bold">
                    MC
                  </div>
                  <div>
                    <h4 className="font-bold">Michael Chen</h4>
                    <p className="text-sm text-gray-600">CEO</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  "Professional design and smooth experience from start to finish. Highly recommended!"
                </p>
              </div>
            </Card>

            <Card className="p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center text-2xl font-bold">
                    EP
                  </div>
                  <div>
                    <h4 className="font-bold">Emily Parker</h4>
                    <p className="text-sm text-gray-600">Store Manager</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  "Highly recommended digital solutions. They understand business needs perfectly."
                </p>
              </div>
            </Card>

            <Card className="p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center text-2xl font-bold">
                    DW
                  </div>
                  <div>
                    <h4 className="font-bold">David Wilson</h4>
                    <p className="text-sm text-gray-600">Marketing Manager</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  "Websites built for real business growth. Our traffic and conversions increased significantly."
                </p>
              </div>
            </Card>

            <Card className="p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center text-2xl font-bold">
                    LA
                  </div>
                  <div>
                    <h4 className="font-bold">Lisa Anderson</h4>
                    <p className="text-sm text-gray-600">Creative Director</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  "Outstanding creative work! They transformed our vision into reality beautifully."
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 text-black">Schedule a Call With Us</h2>
          <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
            Discuss your idea with our team in a quick strategy call. Let's turn your vision into reality.
          </p>
          <Button className="bg-black hover:bg-gray-800 text-white font-bold px-12 py-6 text-lg">
            Book a Free Call
          </Button>
          <p className="text-sm text-black/70 mt-4">Have an idea? Let's build it.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">Reach Us Instantly</h2>
            <p className="text-center text-gray-600 mb-12">Pick a way to contact us right now.</p>

            <div className="grid md:grid-cols-4 gap-4">
              <Button
                variant="outline"
                className="h-24 flex-col gap-2 border-2 hover:border-yellow-400 hover:bg-yellow-50 bg-transparent"
              >
                <PhoneIcon className="w-6 h-6" />
                <span className="font-semibold">Call Us</span>
              </Button>

              <Button
                variant="outline"
                className="h-24 flex-col gap-2 border-2 hover:border-yellow-400 hover:bg-yellow-50 bg-transparent"
              >
                <MailIcon className="w-6 h-6" />
                <span className="font-semibold">Email Us</span>
              </Button>

              <Button className="h-24 flex-col gap-2 bg-green-500 hover:bg-green-600 text-white border-2 border-green-500">
                <MessageCircleIcon className="w-6 h-6" />
                <span className="font-semibold">WhatsApp Chat</span>
              </Button>

              <Button
                variant="outline"
                className="h-24 flex-col gap-2 border-2 hover:border-yellow-400 hover:bg-yellow-50 bg-transparent"
              >
                <PenToolIcon className="w-6 h-6" />
                <span className="font-semibold">Get a Quote</span>
              </Button>
            </div>

            <p className="text-center text-gray-600 mt-6 italic">Need help? Message us anytime.</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>

          <div className="max-w-3xl mx-auto space-y-6">
            <Card className="p-6 shadow-md">
              <h3 className="font-bold text-lg mb-2 flex items-center justify-between">
                How long does delivery take?
                <ChevronDownIcon className="w-5 h-5 text-gray-400" />
              </h3>
              <p className="text-gray-600">
                Typical projects are delivered within 2-4 weeks depending on complexity. We always provide a clear
                timeline upfront.
              </p>
            </Card>

            <Card className="p-6 shadow-md">
              <h3 className="font-bold text-lg mb-2 flex items-center justify-between">
                Do you provide support after completion?
                <ChevronDownIcon className="w-5 h-5 text-gray-400" />
              </h3>
              <p className="text-gray-600">
                Yes! All projects include 30 days of free support. We also offer ongoing maintenance packages for
                long-term partnerships.
              </p>
            </Card>

            <Card className="p-6 shadow-md">
              <h3 className="font-bold text-lg mb-2 flex items-center justify-between">
                Can you customize designs like this?
                <ChevronDownIcon className="w-5 h-5 text-gray-400" />
              </h3>
              <p className="text-gray-600">
                Every project is customized to match your brand, goals, and target audience. This template is just a
                starting point.
              </p>
            </Card>

            <Card className="p-6 shadow-md">
              <h3 className="font-bold text-lg mb-2 flex items-center justify-between">
                How can we start working with you?
                <ChevronDownIcon className="w-5 h-5 text-gray-400" />
              </h3>
              <p className="text-gray-600">
                Simply book a free consultation call or send us a message. We'll discuss your needs and provide a custom
                proposal within 24 hours.
              </p>
            </Card>

            <Card className="p-6 shadow-md">
              <h3 className="font-bold text-lg mb-2 flex items-center justify-between">
                Is the website mobile friendly?
                <ChevronDownIcon className="w-5 h-5 text-gray-400" />
              </h3>
              <p className="text-gray-600">
                Yes! All our websites are fully responsive and optimized for mobile, tablet, and desktop devices.
                Mobile-first design is our standard.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Case Study</h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            Explore our successful projects and see how we've helped businesses achieve their goals
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src={`/case-study-project-.jpg?height=200&width=400&query=case study project ${i}`}
                  alt={`Case Study ${i}`}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <p className="text-sm text-gray-600">
                    Learn how we successfully thinking the my completed about the return ideas
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-600 mb-4 text-lg">Simple pricing for growing businesses.</p>
          <h2 className="text-4xl font-bold text-center mb-16">Our Best Pricing</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Business", price: "$250.00" },
              { name: "School", price: "$180.00" },
              { name: "Gym", price: "$150.00" },
            ].map((plan, i) => (
              <Card key={i} className="p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <div className="text-4xl font-bold mb-6">
                  {plan.price}
                  <span className="text-sm text-gray-600">/month</span>
                </div>
                <ul className="space-y-3 mb-8 text-sm text-left">
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-green-600" /> Unlimited access
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-green-600" /> Customer support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-green-600" /> Free updates
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-green-600" /> Premium features
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-green-600" /> Team collaboration
                  </li>
                </ul>
                <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold mb-3">
                  Get Started
                </Button>
                <Button variant="outline" className="w-full border-2 bg-transparent">
                  Request Quote
                </Button>
              </Card>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-12 max-w-3xl mx-auto text-sm">
            Pay only if the product works and delivers the results you need. All plans include a 30-day money-back
            guarantee.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-yellow-400">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-black">My satisfied customer says</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="p-6 bg-yellow-400 border-2 border-yellow-500 shadow-lg">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-white mb-4 overflow-hidden">
                    <img
                      src={`/professional-headshot.png?height=80&width=80&query=professional headshot ${i}`}
                      alt={`Customer ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-bold mb-2 text-black">Gareth Smith</h4>
                  <p className="text-sm text-black/80 mb-2">Creative Director</p>
                  <p className="text-sm text-black/70">
                    "Excellent service and outstanding results. The team exceeded our expectations in every way."
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="container mx-auto px-4 text-center mb-12 pb-12 border-b border-gray-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Build Something Great Together</h2>
          <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-4">Talk to Us</Button>
        </div>

        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-xl font-bold mb-4">WebX Nova</h3>
              <p className="text-gray-400 text-sm">
                We build digital products that help businesses grow and succeed in the modern world.
              </p>
              <div className="flex gap-4 mt-6">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-yellow-400 flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-yellow-400 flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-yellow-400 flex items-center justify-center transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Our Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Web Design
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Development
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Marketing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Consulting
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Get In Touch</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>📍 123 Business Street, NY 10001</li>
                <li>📧 hello@webxnova.com</li>
                <li>📞 +1 (555) 123-4567</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 WebX Nova. All rights reserved. Created with v0</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
