import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Check, ArrowRight } from "lucide-react"

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "₹0", // Updated from $0 to ₹0
      period: "forever",
      description: "Perfect for small farms getting started",
      features: [
        "Access to marketplace listings",
        "Basic price tracking",
        "Up to 5 listings per month",
        "Email support",
        "Mobile app access",
        "Community forum access",
      ],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "₹4,067", // Updated from $49 to ₹4,067
      period: "per month",
      description: "For growing farms that need more tools",
      features: [
        "Everything in Free, plus:",
        "Unlimited marketplace listings",
        "Advanced price analytics & alerts",
        "Priority customer support",
        "Insurance quote comparison",
        "Bulk ordering discounts",
        "API access for integrations",
        "Custom reporting dashboard",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "For large operations and cooperatives",
      features: [
        "Everything in Pro, plus:",
        "Dedicated account manager",
        "Custom integrations & workflows",
        "White-label marketplace option",
        "Advanced team management",
        "SLA guarantees",
        "On-site training",
        "Custom contract terms",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#F4C430] py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-sans font-bold text-4xl md:text-5xl text-[#1A1A1A] mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg md:text-xl text-[#4A4A4A] leading-relaxed">
              Choose the plan that fits your farm. No hidden fees, cancel anytime.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <Card
                  key={index}
                  className={`relative border-2 ${
                    plan.highlighted ? "border-[#6B8E23] shadow-xl scale-105" : "border-gray-200"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#6B8E23] text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  )}
                  <CardHeader className="text-center p-8 pb-6">
                    <h3 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="font-sans font-bold text-4xl text-[#1A1A1A]">{plan.price}</span>
                      {plan.period !== "contact us" && <span className="text-[#6B7280] ml-2">/ {plan.period}</span>}
                    </div>
                    <p className="text-sm text-[#6B7280]">{plan.description}</p>
                  </CardHeader>
                  <CardContent className="p-8 pt-0">
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-[#6B8E23] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check size={14} className="text-white" />
                          </div>
                          <span className="text-sm text-[#4A4A4A]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full ${
                        plan.highlighted
                          ? "bg-[#6B8E23] hover:bg-[#556B2F] text-white"
                          : "bg-transparent border-2 border-[#6B8E23] text-[#6B8E23] hover:bg-[#6B8E23] hover:text-white"
                      }`}
                      size="lg"
                    >
                      {plan.cta}
                      <ArrowRight className="ml-2" size={20} />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Feature Comparison</h2>
              <p className="text-lg text-[#6B7280]">See what's included in each plan</p>
            </div>

            <div className="bg-white rounded-lg border-2 overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F9FAFB]">
                  <tr>
                    <th className="text-left p-4 font-sans font-semibold text-[#1A1A1A]">Feature</th>
                    <th className="text-center p-4 font-sans font-semibold text-[#1A1A1A]">Free</th>
                    <th className="text-center p-4 font-sans font-semibold text-[#1A1A1A]">Pro</th>
                    <th className="text-center p-4 font-sans font-semibold text-[#1A1A1A]">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Marketplace Access", free: true, pro: true, enterprise: true },
                    { feature: "Monthly Listings", free: "5", pro: "Unlimited", enterprise: "Unlimited" },
                    { feature: "Price Tracking", free: "Basic", pro: "Advanced", enterprise: "Advanced" },
                    { feature: "Price Alerts", free: false, pro: true, enterprise: true },
                    { feature: "Insurance Quotes", free: false, pro: true, enterprise: true },
                    { feature: "API Access", free: false, pro: true, enterprise: true },
                    { feature: "Priority Support", free: false, pro: true, enterprise: true },
                    { feature: "Dedicated Manager", free: false, pro: false, enterprise: true },
                    { feature: "Custom Integrations", free: false, pro: false, enterprise: true },
                  ].map((row, index) => (
                    <tr key={index} className="border-t border-gray-200">
                      <td className="p-4 text-[#4A4A4A]">{row.feature}</td>
                      <td className="p-4 text-center">
                        {typeof row.free === "boolean" ? (
                          row.free ? (
                            <Check className="inline text-[#6B8E23]" size={20} />
                          ) : (
                            <span className="text-gray-300">—</span>
                          )
                        ) : (
                          <span className="text-[#4A4A4A]">{row.free}</span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {typeof row.pro === "boolean" ? (
                          row.pro ? (
                            <Check className="inline text-[#6B8E23]" size={20} />
                          ) : (
                            <span className="text-gray-300">—</span>
                          )
                        ) : (
                          <span className="text-[#4A4A4A]">{row.pro}</span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {typeof row.enterprise === "boolean" ? (
                          row.enterprise ? (
                            <Check className="inline text-[#6B8E23]" size={20} />
                          ) : (
                            <span className="text-gray-300">—</span>
                          )
                        ) : (
                          <span className="text-[#4A4A4A]">{row.enterprise}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-6">
              {[
                {
                  question: "Can I switch plans at any time?",
                  answer:
                    "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any charges.",
                },
                {
                  question: "Is there a free trial for Pro?",
                  answer:
                    "Yes, we offer a 14-day free trial of the Pro plan. No credit card required to start your trial.",
                },
                {
                  question: "What payment methods do you accept?",
                  answer:
                    "We accept all major credit cards, ACH transfers, and can arrange invoicing for Enterprise customers.",
                },
                {
                  question: "Do you offer discounts for annual billing?",
                  answer: "Yes! Save 20% when you pay annually. Contact our sales team for Enterprise annual pricing.",
                },
              ].map((faq, index) => (
                <Card key={index} className="border-2">
                  <CardContent className="p-6">
                    <h3 className="font-sans font-semibold text-lg text-[#1A1A1A] mb-2">{faq.question}</h3>
                    <p className="text-[#6B7280] leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-[#6B8E23] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-sans font-bold text-3xl md:text-4xl mb-6">Ready to Get Started?</h2>
            <p className="text-lg mb-8 leading-relaxed opacity-90">
              Join thousands of farmers who trust Harvest Data for their agribusiness needs.
            </p>
            <Button size="lg" className="bg-[#F4C430] hover:bg-[#E5B52F] text-[#1A1A1A] text-lg px-8">
              Start Free Trial
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
