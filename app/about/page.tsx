import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, TrendingUp, Users, Shield, Zap } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#F4C430] py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-sans font-bold text-4xl md:text-5xl text-[#1A1A1A] mb-6">
              Transforming Agribusiness Through Data
            </h1>
            <p className="text-lg md:text-xl text-[#4A4A4A] leading-relaxed">
              We're on a mission to empower farmers with the tools and insights they need to thrive in a rapidly
              changing agricultural landscape.
            </p>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Our Journey</h2>
              <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
                From identifying the problem to delivering measurable results
              </p>
            </div>

            <div className="space-y-12">
              {/* Problem */}
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-block bg-[#EF4444] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    The Problem
                  </div>
                  <h3 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-4">Siloed Data & Market Volatility</h3>
                  <p className="text-[#6B7280] leading-relaxed mb-4">
                    Farmers struggled with fragmented information sources, unpredictable grain markets, and complex
                    insurance processes. Critical decisions were made with incomplete data.
                  </p>
                  <ul className="space-y-2">
                    {[
                      "No centralized marketplace for grain trading",
                      "Limited access to real-time pricing data",
                      "Time-consuming insurance quote processes",
                      "High customer acquisition costs for buyers",
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-[#6B7280]">
                        <span className="text-[#EF4444] mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative h-64 md:h-96 bg-[#F9FAFB] rounded-lg flex items-center justify-center">
                  <img
                    src="/frustrated-farmer-looking-at-scattered-papers-and-.jpg"
                    alt="The problem farmers faced"
                    className="rounded-lg object-cover w-full h-full"
                  />
                </div>
              </div>

              {/* Solution */}
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="order-2 md:order-1 relative h-64 md:h-96 bg-[#F9FAFB] rounded-lg flex items-center justify-center">
                  <img
                    src="/modern-farmer-using-tablet-with-data-dashboard-in-.jpg"
                    alt="Our solution"
                    className="rounded-lg object-cover w-full h-full"
                  />
                </div>
                <div className="order-1 md:order-2">
                  <div className="inline-block bg-[#6B8E23] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    The Solution
                  </div>
                  <h3 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-4">Integrated ERP & Mobile Platform</h3>
                  <p className="text-[#6B7280] leading-relaxed mb-4">
                    We built a comprehensive platform that connects farmers, buyers, and insurers in one seamless
                    ecosystem. Real-time data, instant transactions, and intelligent insights.
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Digital marketplace with direct buyer connections",
                      "Live commodity pricing and historical analytics",
                      "Instant insurance quotes and policy management",
                      "Mobile-first design for on-the-go access",
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-[#6B7280]">
                        <CheckCircle2 className="text-[#6B8E23] mt-1 flex-shrink-0" size={20} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Results */}
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-block bg-[#F4C430] text-[#1A1A1A] px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    The Results
                  </div>
                  <h3 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-4">Measurable Impact</h3>
                  <p className="text-[#6B7280] leading-relaxed mb-4">
                    Within three years, Harvest Data has transformed how thousands of farmers do business, delivering
                    significant financial and operational improvements.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: "₹83Cr+", label: "Incremental Sales" },
                      { value: "45%", label: "Lower CAC" },
                      { value: "5,000+", label: "Active Users" },
                      { value: "98%", label: "Satisfaction Rate" },
                    ].map((stat, index) => (
                      <div key={index} className="bg-[#F9FAFB] p-4 rounded-lg">
                        <div className="font-sans font-bold text-2xl text-[#6B8E23] mb-1">{stat.value}</div>
                        <div className="text-sm text-[#6B7280]">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative h-64 md:h-96 bg-[#F9FAFB] rounded-lg flex items-center justify-center">
                  <img
                    src="/happy-farmer-shaking-hands-with-buyer-in-front-of-.jpg"
                    alt="Success stories"
                    className="rounded-lg object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Outcomes Grid */}
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Key Outcomes</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: TrendingUp,
                  title: "Revenue Growth",
                  description: "Farmers see 15-20% higher prices through direct marketplace access",
                },
                {
                  icon: Users,
                  title: "Network Effects",
                  description: "Growing community of 5,000+ farmers and buyers nationwide",
                },
                {
                  icon: Shield,
                  title: "Risk Reduction",
                  description: "Simplified insurance process reduces policy setup time by 80%",
                },
                {
                  icon: Zap,
                  title: "Speed to Market",
                  description: "Transactions close 3x faster with digital documentation",
                },
              ].map((outcome, index) => (
                <Card key={index} className="border-2 hover:border-[#6B8E23] transition-colors">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-[#6B8E23] rounded-lg flex items-center justify-center mb-4">
                      <outcome.icon className="text-white" size={24} />
                    </div>
                    <h3 className="font-sans font-semibold text-lg text-[#1A1A1A] mb-2">{outcome.title}</h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{outcome.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Trusted Partners</h2>
              <p className="text-lg text-[#6B7280]">Working with industry leaders to serve you better</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
              {[
                "USDA Certified",
                "Farm Bureau Partner",
                "AgriTech Alliance",
                "Crop Insurance Council",
                "National Grain Association",
                "Rural Development Fund",
                "Sustainable Farming Initiative",
                "AgData Consortium",
              ].map((partner, index) => (
                <div
                  key={index}
                  className="h-24 bg-[#F9FAFB] rounded-lg flex items-center justify-center p-4 border-2 border-transparent hover:border-[#6B8E23] transition-colors"
                >
                  <span className="font-sans font-semibold text-[#6B7280] text-center text-sm">{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16 md:py-24 bg-[#1A1A1A] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-sans font-bold text-3xl md:text-4xl mb-6">Our Mission</h2>
            <p className="text-xl leading-relaxed opacity-90">
              To empower every farmer with the data, tools, and connections they need to make confident decisions,
              maximize profitability, and build sustainable agricultural businesses for generations to come.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
