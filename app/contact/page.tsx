"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#F4C430] py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-sans font-bold text-4xl md:text-5xl text-[#1A1A1A] mb-6">Get in Touch</h1>
            <p className="text-lg md:text-xl text-[#4A4A4A] leading-relaxed">
              Have questions? We're here to help. Reach out to our team and we'll get back to you within 24 hours.
            </p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="border-2">
                  <CardContent className="p-8">
                    <h2 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-6">Send Us a Message</h2>

                    {formSubmitted ? (
                      <div className="text-center py-12">
                        <div className="w-16 h-16 bg-[#6B8E23] rounded-full flex items-center justify-center mx-auto mb-4">
                          <Send className="text-white" size={32} />
                        </div>
                        <h3 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-2">Message Sent!</h3>
                        <p className="text-[#6B7280] mb-6">
                          Thank you for contacting us. We'll get back to you within 24 hours.
                        </p>
                        <Button
                          onClick={() => setFormSubmitted(false)}
                          className="bg-[#6B8E23] hover:bg-[#556B2F] text-white"
                        >
                          Send Another Message
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="first-name" className="text-[#1A1A1A] font-medium">
                              First Name
                            </Label>
                            <Input id="first-name" placeholder="John" required />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="last-name" className="text-[#1A1A1A] font-medium">
                              Last Name
                            </Label>
                            <Input id="last-name" placeholder="Doe" required />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="email" className="text-[#1A1A1A] font-medium">
                              Email
                            </Label>
                            <Input id="email" type="email" placeholder="john@example.com" required />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="phone" className="text-[#1A1A1A] font-medium">
                              Phone Number
                            </Label>
                            <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="subject" className="text-[#1A1A1A] font-medium">
                            Subject
                          </Label>
                          <Select required>
                            <SelectTrigger id="subject">
                              <SelectValue placeholder="Select a subject" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="general">General Inquiry</SelectItem>
                              <SelectItem value="support">Technical Support</SelectItem>
                              <SelectItem value="sales">Sales Question</SelectItem>
                              <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                              <SelectItem value="feedback">Feedback</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message" className="text-[#1A1A1A] font-medium">
                            Message
                          </Label>
                          <Textarea id="message" placeholder="Tell us how we can help you..." rows={6} required />
                        </div>

                        <Button type="submit" className="w-full bg-[#6B8E23] hover:bg-[#556B2F] text-white" size="lg">
                          Send Message
                          <Send className="ml-2" size={20} />
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                <Card className="border-2">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#6B8E23] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="font-sans font-semibold text-lg text-[#1A1A1A] mb-1">Email Us</h3>
                        <p className="text-[#6B7280] text-sm mb-2">Our team is here to help</p>
                        <a href="mailto:support@harvestdata.com" className="text-[#6B8E23] hover:underline">
                          support@harvestdata.com
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#F4C430] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="text-[#1A1A1A]" size={24} />
                      </div>
                      <div>
                        <h3 className="font-sans font-semibold text-lg text-[#1A1A1A] mb-1">Call Us</h3>
                        <p className="text-[#6B7280] text-sm mb-2">Mon-Fri, 8am-6pm CST</p>
                        <a href="tel:+18005551234" className="text-[#6B8E23] hover:underline">
                          (800) 555-1234
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#6B8E23] rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="font-sans font-semibold text-lg text-[#1A1A1A] mb-1">Visit Us</h3>
                        <p className="text-[#6B7280] text-sm">
                          123 Agriculture Way
                          <br />
                          Des Moines, IA 50309
                          <br />
                          United States
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#F4C430] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="text-[#1A1A1A]" size={24} />
                      </div>
                      <div>
                        <h3 className="font-sans font-semibold text-lg text-[#1A1A1A] mb-1">Business Hours</h3>
                        <div className="text-[#6B7280] text-sm space-y-1">
                          <p>Monday - Friday: 8am - 6pm</p>
                          <p>Saturday: 9am - 3pm</p>
                          <p>Sunday: Closed</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-[#6B7280]">Quick answers to common questions</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  question: "How quickly will I receive a response?",
                  answer:
                    "We aim to respond to all inquiries within 24 hours during business days. For urgent technical support, Pro and Enterprise customers have access to priority support channels.",
                },
                {
                  question: "Do you offer phone support?",
                  answer:
                    "Yes! Phone support is available Monday-Friday, 8am-6pm CST. Pro and Enterprise customers receive priority phone support with shorter wait times.",
                },
                {
                  question: "Can I schedule a demo?",
                  answer:
                    "Select 'Sales Question' in the contact form above and mention you'd like to schedule a demo. Our sales team will reach out to arrange a convenient time.",
                },
                {
                  question: "Where can I find technical documentation?",
                  answer:
                    "Visit our Help Center at help.harvestdata.com for comprehensive guides, API documentation, and video tutorials. You can also access resources from your account dashboard.",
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
      </main>

      <Footer />
    </div>
  )
}
