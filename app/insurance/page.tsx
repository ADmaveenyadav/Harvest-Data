"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, CheckCircle2, TrendingUp, FileText, ArrowRight } from "lucide-react"
import { useState } from "react"

export default function InsurancePage() {
  const [cropType, setCropType] = useState("")
  const [acreage, setAcreage] = useState("")
  const [location, setLocation] = useState("")
  const [estimatedYield, setEstimatedYield] = useState("")
  const [showQuote, setShowQuote] = useState(false)

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    setShowQuote(true)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#F4C430] py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-[#6B8E23] text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Shield size={16} />
                Crop Insurance
              </div>
              <h1 className="font-sans font-bold text-4xl md:text-5xl text-[#1A1A1A] mb-6 text-balance">
                Protect Your Harvest with Smart Insurance
              </h1>
              <p className="text-lg md:text-xl text-[#4A4A4A] leading-relaxed">
                Get instant quotes, compare coverage options, and secure your crops against weather, pests, and market
                volatility.
              </p>
            </div>
          </div>
        </section>

        {/* Insurance Calculator */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Get Your Instant Quote</h2>
              <p className="text-lg text-[#6B7280]">
                Answer a few questions to see your estimated coverage and premium
              </p>
            </div>

            <Card className="border-2">
              <CardContent className="p-8">
                <form onSubmit={handleCalculate} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="crop-type" className="text-[#1A1A1A] font-medium">
                        Crop Type
                      </Label>
                      <Select value={cropType} onValueChange={setCropType} required>
                        <SelectTrigger id="crop-type">
                          <SelectValue placeholder="Select crop type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="corn">Corn</SelectItem>
                          <SelectItem value="wheat">Wheat</SelectItem>
                          <SelectItem value="soybeans">Soybeans</SelectItem>
                          <SelectItem value="cotton">Cotton</SelectItem>
                          <SelectItem value="rice">Rice</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="acreage" className="text-[#1A1A1A] font-medium">
                        Total Acreage
                      </Label>
                      <Input
                        id="acreage"
                        type="number"
                        placeholder="e.g., 500"
                        value={acreage}
                        onChange={(e) => setAcreage(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-[#1A1A1A] font-medium">
                        Location (State)
                      </Label>
                      <Input
                        id="location"
                        placeholder="e.g., Iowa"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="yield" className="text-[#1A1A1A] font-medium">
                        Estimated Yield (bushels/acre)
                      </Label>
                      <Input
                        id="yield"
                        type="number"
                        placeholder="e.g., 180"
                        value={estimatedYield}
                        onChange={(e) => setEstimatedYield(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="coverage-level" className="text-[#1A1A1A] font-medium">
                      Coverage Level
                    </Label>
                    <Select required>
                      <SelectTrigger id="coverage-level">
                        <SelectValue placeholder="Select coverage level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="50">50% Coverage</SelectItem>
                        <SelectItem value="65">65% Coverage</SelectItem>
                        <SelectItem value="75">75% Coverage (Recommended)</SelectItem>
                        <SelectItem value="85">85% Coverage</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button type="submit" className="w-full bg-[#6B8E23] hover:bg-[#556B2F] text-white" size="lg">
                    Calculate Premium
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </form>

                {showQuote && (
                  <div className="mt-8 p-6 bg-[#F9FAFB] rounded-lg border-2 border-[#6B8E23]">
                    <div className="flex items-center gap-2 text-[#6B8E23] mb-4">
                      <CheckCircle2 size={24} />
                      <h3 className="font-sans font-bold text-xl">Your Estimated Quote</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <div className="text-sm text-[#6B7280] mb-1">Annual Premium</div>
                        <div className="font-sans font-bold text-3xl text-[#1A1A1A]">₹7,01,375</div>
                      </div>
                      <div>
                        <div className="text-sm text-[#6B7280] mb-1">Total Coverage</div>
                        <div className="font-sans font-bold text-3xl text-[#1A1A1A]">₹2.8Cr</div>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-300">
                      <p className="text-sm text-[#6B7280] mb-4">
                        This quote is based on 75% coverage level for {acreage} acres of {cropType} in {location}.
                      </p>
                      <Button className="w-full bg-[#6B8E23] hover:bg-[#556B2F] text-white">
                        Get Detailed Quote
                        <ArrowRight className="ml-2" size={20} />
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Coverage Types */}
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Coverage Options</h2>
              <p className="text-lg text-[#6B7280]">Choose the protection that fits your needs</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Shield,
                  title: "Multi-Peril Crop Insurance",
                  description:
                    "Comprehensive protection against natural disasters, weather events, and unavoidable crop losses.",
                  features: ["Drought protection", "Flood coverage", "Hail & wind damage", "Disease & pest losses"],
                },
                {
                  icon: TrendingUp,
                  title: "Revenue Protection",
                  description:
                    "Safeguard your income by protecting against both yield losses and price declines at harvest.",
                  features: [
                    "Price decline coverage",
                    "Yield loss protection",
                    "Market volatility buffer",
                    "Guaranteed revenue",
                  ],
                },
                {
                  icon: FileText,
                  title: "Whole Farm Coverage",
                  description:
                    "Simplified insurance for diversified operations covering all crops and livestock under one policy.",
                  features: ["All crops included", "Livestock coverage", "Single premium", "Flexible options"],
                },
              ].map((coverage, index) => (
                <Card key={index} className="border-2 hover:border-[#6B8E23] transition-colors">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 bg-[#6B8E23] rounded-lg flex items-center justify-center mb-6">
                      <coverage.icon className="text-white" size={24} />
                    </div>
                    <h3 className="font-sans font-semibold text-xl text-[#1A1A1A] mb-3">{coverage.title}</h3>
                    <p className="text-[#6B7280] leading-relaxed mb-6">{coverage.description}</p>
                    <ul className="space-y-2">
                      {coverage.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2 text-sm text-[#4A4A4A]">
                          <CheckCircle2 size={16} className="text-[#6B8E23] mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Simple Insurance Process</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "1", title: "Get Quote", description: "Use our calculator to get instant estimates" },
                { step: "2", title: "Compare Options", description: "Review coverage levels and providers" },
                { step: "3", title: "Purchase Policy", description: "Complete application online in minutes" },
                { step: "4", title: "File Claims", description: "Easy claims process with fast payouts" },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F4C430] text-[#1A1A1A] rounded-full font-sans font-bold text-2xl mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-sans font-semibold text-lg text-[#1A1A1A] mb-2">{item.title}</h3>
                  <p className="text-[#6B7280]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-[#6B8E23] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-sans font-bold text-3xl md:text-4xl mb-6">Protect Your Investment Today</h2>
            <p className="text-lg mb-8 leading-relaxed opacity-90">
              Don't leave your harvest to chance. Get comprehensive coverage tailored to your farm.
            </p>
            <Button size="lg" className="bg-[#F4C430] hover:bg-[#E5B52F] text-[#1A1A1A] text-lg px-8">
              Get Insurance Quote
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
