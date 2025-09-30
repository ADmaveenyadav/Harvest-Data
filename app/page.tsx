import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, TrendingUp, Shield, ShoppingCart } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#F4C430] py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-[#1A1A1A] mb-6 text-balance">
                  Empower Your Harvest — Sell Smarter, Buy Smarter, Insure Easier
                </h1>
                <p className="text-lg md:text-xl text-[#4A4A4A] mb-8 leading-relaxed">
                  Connect directly with buyers, access real-time market pricing, and protect your crops with intelligent
                  insurance solutions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-[#6B8E23] hover:bg-[#556B2F] text-white text-lg px-8">
                    Get Started
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white text-lg px-8 bg-transparent"
                  >
                    Request Demo
                  </Button>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/farmer-using-smartphone-in-wheat-field-at-sunset.jpg"
                  alt="Farmer using Harvest Data app in field"
                  className="rounded-lg shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">
                Everything You Need to Succeed
              </h2>
              <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
                Powerful tools designed specifically for modern farmers and agribusiness professionals.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-2 hover:border-[#6B8E23] transition-colors">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-[#6B8E23] rounded-lg flex items-center justify-center mb-6">
                    <ShoppingCart className="text-white" size={24} />
                  </div>
                  <h3 className="font-sans font-semibold text-xl text-[#1A1A1A] mb-3">Digital Marketplace</h3>
                  <p className="text-[#6B7280] leading-relaxed">
                    Connect directly with buyers and sellers. List your grain, browse available inventory, and close
                    deals faster.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-[#6B8E23] transition-colors">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-[#F4C430] rounded-lg flex items-center justify-center mb-6">
                    <TrendingUp className="text-[#1A1A1A]" size={24} />
                  </div>
                  <h3 className="font-sans font-semibold text-xl text-[#1A1A1A] mb-3">Real-Time Pricing</h3>
                  <p className="text-[#6B7280] leading-relaxed">
                    Access live commodity prices, historical trends, and market analytics to make informed decisions.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-[#6B8E23] transition-colors">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-[#6B8E23] rounded-lg flex items-center justify-center mb-6">
                    <Shield className="text-white" size={24} />
                  </div>
                  <h3 className="font-sans font-semibold text-xl text-[#1A1A1A] mb-3">Crop Insurance</h3>
                  <p className="text-[#6B7280] leading-relaxed">
                    Protect your investment with smart insurance solutions. Get instant quotes and manage policies
                    online.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">How It Works</h2>
              <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">Get started in three simple steps</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Create Your Account",
                  description: "Sign up in minutes and tell us about your farm and crops.",
                },
                {
                  step: "02",
                  title: "Connect & Explore",
                  description: "Browse the marketplace, check real-time prices, and explore insurance options.",
                },
                {
                  step: "03",
                  title: "Transact & Grow",
                  description: "Buy, sell, and insure with confidence. Track everything in one place.",
                },
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[#6B8E23] text-white rounded-full font-sans font-bold text-2xl mb-6">
                      {item.step}
                    </div>
                    <h3 className="font-sans font-semibold text-xl text-[#1A1A1A] mb-3">{item.title}</h3>
                    <p className="text-[#6B7280] leading-relaxed">{item.description}</p>
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-[#E5E7EB]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 md:py-24 bg-[#1A1A1A] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="font-sans font-bold text-4xl md:text-5xl text-[#F4C430] mb-2">₹83Cr+</div>
                <p className="text-lg text-gray-300">Incremental Sales in 3 Years</p>
              </div>
              <div>
                <div className="font-sans font-bold text-4xl md:text-5xl text-[#F4C430] mb-2">45%</div>
                <p className="text-lg text-gray-300">Lower Customer Acquisition Cost</p>
              </div>
              <div>
                <div className="font-sans font-bold text-4xl md:text-5xl text-[#F4C430] mb-2">5,000+</div>
                <p className="text-lg text-gray-300">Active Farmers & Buyers</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">What Farmers Are Saying</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "John Mitchell",
                  location: "Iowa",
                  quote:
                    "Harvest Data helped me get 15% better prices for my corn. The real-time market data is invaluable.",
                },
                {
                  name: "Sarah Thompson",
                  location: "Nebraska",
                  quote:
                    "The insurance calculator saved me hours of work. I got the perfect coverage for my wheat fields in minutes.",
                },
                {
                  name: "Mike Rodriguez",
                  location: "Kansas",
                  quote:
                    "Finally, a platform that understands farmers. The marketplace connected me with buyers I never would have found.",
                },
              ].map((testimonial, index) => (
                <Card key={index} className="border-2">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-[#6B8E23] rounded-full flex items-center justify-center text-white font-sans font-bold text-lg">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-sans font-semibold text-[#1A1A1A]">{testimonial.name}</div>
                        <div className="text-sm text-[#6B7280]">{testimonial.location}</div>
                      </div>
                    </div>
                    <p className="text-[#4A4A4A] leading-relaxed italic">"{testimonial.quote}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-[#6B8E23] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-sans font-bold text-3xl md:text-4xl mb-6">Ready to Transform Your Farm Business?</h2>
            <p className="text-lg mb-8 leading-relaxed opacity-90">
              Join thousands of farmers who are already selling smarter, buying better, and protecting their crops with
              Harvest Data.
            </p>
            <Button size="lg" className="bg-[#F4C430] hover:bg-[#E5B52F] text-[#1A1A1A] text-lg px-8">
              Get Started Free
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
