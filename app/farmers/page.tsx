"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, ShoppingCart, Shield, Download, ArrowRight } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function FarmersPage() {
  const [farmSize, setFarmSize] = useState("")
  const [cropType, setCropType] = useState("")
  const [location, setLocation] = useState("")

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#F4C430] py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="font-sans font-bold text-4xl md:text-5xl text-[#1A1A1A] mb-6 text-balance">
                Decide When to Sell. Know What to Buy. Maximize Profit.
              </h1>
              <p className="text-lg md:text-xl text-[#4A4A4A] mb-8 leading-relaxed">
                Get personalized insights, real-time pricing, and instant ordering tools designed specifically for your
                farm.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Questionnaire */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">
                Get Your Personalized Dashboard
              </h2>
              <p className="text-lg text-[#6B7280]">Tell us about your farm to unlock customized insights</p>
            </div>

            <Card className="border-2">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="farm-size" className="text-[#1A1A1A] font-medium">
                        Farm Size
                      </Label>
                      <Select value={farmSize} onValueChange={setFarmSize}>
                        <SelectTrigger id="farm-size">
                          <SelectValue placeholder="Select farm size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="small">Small (0-100 acres)</SelectItem>
                          <SelectItem value="medium">Medium (100-500 acres)</SelectItem>
                          <SelectItem value="large">Large (500-1000 acres)</SelectItem>
                          <SelectItem value="xlarge">Extra Large (1000+ acres)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="crop-type" className="text-[#1A1A1A] font-medium">
                        Primary Crop
                      </Label>
                      <Select value={cropType} onValueChange={setCropType}>
                        <SelectTrigger id="crop-type">
                          <SelectValue placeholder="Select crop type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="corn">Corn</SelectItem>
                          <SelectItem value="wheat">Wheat</SelectItem>
                          <SelectItem value="soybeans">Soybeans</SelectItem>
                          <SelectItem value="cotton">Cotton</SelectItem>
                          <SelectItem value="rice">Rice</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-[#1A1A1A] font-medium">
                      Location (State)
                    </Label>
                    <Input
                      id="location"
                      placeholder="e.g., Iowa, Nebraska, Kansas"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>

                  <Button className="w-full bg-[#6B8E23] hover:bg-[#556B2F] text-white" size="lg">
                    Get My Dashboard
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Real-Time Price Ticker */}
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Live Market Prices</h2>
              <p className="text-lg text-[#6B7280]">Real-time commodity pricing updated every 15 minutes</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { commodity: "Corn", price: "₹375", change: "+2.3%", trend: "up" },
                { commodity: "Wheat", price: "₹513", change: "-1.1%", trend: "down" },
                { commodity: "Soybeans", price: "₹1,024", change: "+3.7%", trend: "up" },
                { commodity: "Cotton", price: "₹68", change: "+0.5%", trend: "up" },
              ].map((item, index) => (
                <Card key={index} className="border-2">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-sans font-semibold text-lg text-[#1A1A1A]">{item.commodity}</h3>
                      {item.trend === "up" ? (
                        <TrendingUp className="text-[#10B981]" size={24} />
                      ) : (
                        <TrendingDown className="text-[#EF4444]" size={24} />
                      )}
                    </div>
                    <div className="font-sans font-bold text-3xl text-[#1A1A1A] mb-2">{item.price}</div>
                    <div className={`text-sm font-medium ${item.trend === "up" ? "text-[#10B981]" : "text-[#EF4444]"}`}>
                      {item.change} today
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/charts">
                <Button
                  variant="outline"
                  className="border-2 border-[#6B8E23] text-[#6B8E23] hover:bg-[#6B8E23] hover:text-white bg-transparent"
                >
                  View Detailed Charts
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Instant Ordering */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#6B8E23] text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <ShoppingCart size={16} />
                  Instant Ordering
                </div>
                <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-6">
                  Order Supplies in Seconds
                </h2>
                <p className="text-lg text-[#6B7280] mb-6 leading-relaxed">
                  Browse and purchase seeds, fertilizer, equipment, and more from verified suppliers. Compare prices,
                  read reviews, and get same-day quotes.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Access to 500+ verified agricultural suppliers",
                    "Compare prices across multiple vendors instantly",
                    "Secure payment processing and order tracking",
                    "Volume discounts for bulk purchases",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#6B8E23] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span className="text-[#4A4A4A]">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="bg-[#6B8E23] hover:bg-[#556B2F] text-white" size="lg">
                  Browse Marketplace
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </div>
              <div className="relative">
                <img
                  src="/farmer-browsing-supplies-on-tablet-in-barn.jpg"
                  alt="Farmer ordering supplies"
                  className="rounded-lg shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Insurance Estimator */}
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 relative">
                <img
                  src="/crop-insurance-calculator-interface-on-laptop.jpg"
                  alt="Insurance calculator"
                  className="rounded-lg shadow-2xl w-full"
                />
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 bg-[#F4C430] text-[#1A1A1A] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <Shield size={16} />
                  Insurance Estimator
                </div>
                <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-6">
                  Protect Your Investment
                </h2>
                <p className="text-lg text-[#6B7280] mb-6 leading-relaxed">
                  Get instant crop insurance quotes tailored to your farm. Compare coverage options, understand your
                  risk, and purchase policies online in minutes.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Instant quotes from top insurance providers",
                    "Coverage calculator based on your crop and acreage",
                    "Risk assessment and weather data integration",
                    "Easy claims filing and tracking",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#F4C430] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[#1A1A1A] text-xs">✓</span>
                      </div>
                      <span className="text-[#4A4A4A]">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="bg-[#6B8E23] hover:bg-[#556B2F] text-white" size="lg">
                  Get Insurance Quote
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Farmer Success Stories</h2>
              <p className="text-lg text-[#6B7280]">Real results from farmers like you</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Tom Henderson",
                  location: "Iowa",
                  farm: "850 acres, Corn & Soybeans",
                  result: "Increased profit by ₹37L in first year",
                  quote:
                    "The real-time pricing helped me sell at the perfect moment. I've never had this kind of visibility before.",
                },
                {
                  name: "Maria Garcia",
                  location: "Nebraska",
                  farm: "1,200 acres, Wheat",
                  result: "Saved 12 hours/week on admin tasks",
                  quote:
                    "Everything I need is in one place. From ordering supplies to managing insurance, it's all seamless.",
                },
                {
                  name: "David Chen",
                  location: "Kansas",
                  farm: "600 acres, Cotton",
                  result: "Found 3 new buyers in first month",
                  quote:
                    "The marketplace connected me with buyers I never would have reached. My sales pipeline has tripled.",
                },
              ].map((story, index) => (
                <Card key={index} className="border-2">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-[#6B8E23] rounded-full flex items-center justify-center text-white font-sans font-bold text-2xl">
                        {story.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-sans font-semibold text-lg text-[#1A1A1A]">{story.name}</div>
                        <div className="text-sm text-[#6B7280]">{story.location}</div>
                      </div>
                    </div>
                    <div className="text-sm text-[#6B7280] mb-3">{story.farm}</div>
                    <div className="bg-[#F4C430] text-[#1A1A1A] px-3 py-2 rounded-lg text-sm font-semibold mb-4">
                      {story.result}
                    </div>
                    <p className="text-[#4A4A4A] leading-relaxed italic">"{story.quote}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-[#6B8E23] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-sans font-bold text-3xl md:text-4xl mb-6">Ready to Transform Your Farm?</h2>
            <p className="text-lg mb-8 leading-relaxed opacity-90">
              Join thousands of farmers who are already maximizing their profits with Harvest Data.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#F4C430] hover:bg-[#E5B52F] text-[#1A1A1A] text-lg px-8">
                Create Free Account
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-[#6B8E23] text-lg px-8 bg-transparent"
              >
                <Download className="mr-2" size={20} />
                Download Mobile App
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
