"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, Download, Calendar } from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { useState } from "react"

// Historical price data for different commodities
const cornData = [
  { month: "Jan", price: 358 },
  { month: "Feb", price: 362 },
  { month: "Mar", price: 355 },
  { month: "Apr", price: 368 },
  { month: "May", price: 371 },
  { month: "Jun", price: 375 },
]

const wheatData = [
  { month: "Jan", price: 525 },
  { month: "Feb", price: 520 },
  { month: "Mar", price: 518 },
  { month: "Apr", price: 515 },
  { month: "May", price: 512 },
  { month: "Jun", price: 513 },
]

const soybeansData = [
  { month: "Jan", price: 980 },
  { month: "Feb", price: 995 },
  { month: "Mar", price: 1005 },
  { month: "Apr", price: 1010 },
  { month: "May", price: 1018 },
  { month: "Jun", price: 1024 },
]

const cottonData = [
  { month: "Jan", price: 65 },
  { month: "Feb", price: 66 },
  { month: "Mar", price: 67 },
  { month: "Apr", price: 67 },
  { month: "May", price: 68 },
  { month: "Jun", price: 68 },
]

const riceData = [
  { month: "Jan", price: 1450 },
  { month: "Feb", price: 1465 },
  { month: "Mar", price: 1480 },
  { month: "Apr", price: 1490 },
  { month: "May", price: 1505 },
  { month: "Jun", price: 1520 },
]

const barleyData = [
  { month: "Jan", price: 285 },
  { month: "Feb", price: 288 },
  { month: "Mar", price: 290 },
  { month: "Apr", price: 292 },
  { month: "May", price: 295 },
  { month: "Jun", price: 298 },
]

const oatsData = [
  { month: "Jan", price: 245 },
  { month: "Feb", price: 248 },
  { month: "Mar", price: 252 },
  { month: "Apr", price: 255 },
  { month: "May", price: 258 },
  { month: "Jun", price: 262 },
]

const sorghumData = [
  { month: "Jan", price: 320 },
  { month: "Feb", price: 325 },
  { month: "Mar", price: 328 },
  { month: "Apr", price: 332 },
  { month: "May", price: 335 },
  { month: "Jun", price: 340 },
]

// Comparison data for all commodities
const comparisonData = [
  { month: "Jan", corn: 358, wheat: 525, soybeans: 980, cotton: 65, rice: 1450 },
  { month: "Feb", corn: 362, wheat: 520, soybeans: 995, cotton: 66, rice: 1465 },
  { month: "Mar", corn: 355, wheat: 518, soybeans: 1005, cotton: 67, rice: 1480 },
  { month: "Apr", corn: 368, wheat: 515, soybeans: 1010, cotton: 67, rice: 1490 },
  { month: "May", corn: 371, wheat: 512, soybeans: 1018, cotton: 68, rice: 1505 },
  { month: "Jun", corn: 375, wheat: 513, soybeans: 1024, cotton: 68, rice: 1520 },
]

const commodities = [
  { name: "Corn", currentPrice: "₹375", change: "+2.3%", trend: "up", data: cornData, unit: "/bushel" },
  { name: "Wheat", currentPrice: "₹513", change: "-1.1%", trend: "down", data: wheatData, unit: "/bushel" },
  { name: "Soybeans", currentPrice: "₹1,024", change: "+3.7%", trend: "up", data: soybeansData, unit: "/bushel" },
  { name: "Cotton", currentPrice: "₹68", change: "+0.5%", trend: "up", data: cottonData, unit: "/lb" },
  { name: "Rice", currentPrice: "₹1,520", change: "+4.8%", trend: "up", data: riceData, unit: "/cwt" },
  { name: "Barley", currentPrice: "₹298", change: "+1.7%", trend: "up", data: barleyData, unit: "/bushel" },
  { name: "Oats", currentPrice: "₹262", change: "+2.8%", trend: "up", data: oatsData, unit: "/bushel" },
  { name: "Sorghum", currentPrice: "₹340", change: "+3.1%", trend: "up", data: sorghumData, unit: "/cwt" },
]

export default function ChartsPage() {
  const [timeRange, setTimeRange] = useState("6m")

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#F4C430] py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h1 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-3 text-balance">
                  Detailed Market Charts
                </h1>
                <p className="text-lg text-[#4A4A4A]">
                  Comprehensive price analysis and historical trends for all major commodities
                </p>
              </div>
              <div className="flex gap-3">
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-[140px] bg-white">
                    <Calendar className="mr-2" size={16} />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1m">1 Month</SelectItem>
                    <SelectItem value="3m">3 Months</SelectItem>
                    <SelectItem value="6m">6 Months</SelectItem>
                    <SelectItem value="1y">1 Year</SelectItem>
                    <SelectItem value="5y">5 Years</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-[#6B8E23] hover:bg-[#556B2F] text-white">
                  <Download className="mr-2" size={16} />
                  Export Data
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Current Prices Grid */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-6">Current Market Prices</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {commodities.map((commodity, index) => (
                <Card key={index} className="border-2">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-sans font-semibold text-base text-[#1A1A1A]">{commodity.name}</h3>
                        <p className="text-xs text-[#6B7280]">{commodity.unit}</p>
                      </div>
                      {commodity.trend === "up" ? (
                        <TrendingUp className="text-[#10B981]" size={20} />
                      ) : (
                        <TrendingDown className="text-[#EF4444]" size={20} />
                      )}
                    </div>
                    <div className="font-sans font-bold text-2xl text-[#1A1A1A] mb-1">{commodity.currentPrice}</div>
                    <div
                      className={`text-sm font-medium ${commodity.trend === "up" ? "text-[#10B981]" : "text-[#EF4444]"}`}
                    >
                      {commodity.change} today
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Individual Commodity Charts */}
        <section className="py-12 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-6">Price Trends by Commodity</h2>
            <Tabs defaultValue="corn" className="w-full">
              <TabsList className="grid grid-cols-4 lg:grid-cols-8 w-full mb-6">
                {commodities.map((commodity) => (
                  <TabsTrigger key={commodity.name.toLowerCase()} value={commodity.name.toLowerCase()}>
                    {commodity.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {commodities.map((commodity) => (
                <TabsContent key={commodity.name.toLowerCase()} value={commodity.name.toLowerCase()}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>
                          {commodity.name} Price History ({timeRange})
                        </span>
                        <span className="text-2xl font-bold text-[#6B8E23]">{commodity.currentPrice}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={400}>
                        <LineChart data={commodity.data}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip
                            formatter={(value) => [`₹${value}`, "Price"]}
                            contentStyle={{ backgroundColor: "white", border: "1px solid #E5E7EB" }}
                          />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="price"
                            stroke="#6B8E23"
                            strokeWidth={3}
                            dot={{ fill: "#6B8E23", r: 5 }}
                            activeDot={{ r: 7 }}
                            name={`${commodity.name} Price (₹)`}
                          />
                        </LineChart>
                      </ResponsiveContainer>

                      {/* Price Statistics */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                        <div className="bg-[#F9FAFB] p-4 rounded-lg">
                          <p className="text-sm text-[#6B7280] mb-1">Current</p>
                          <p className="font-sans font-bold text-xl text-[#1A1A1A]">{commodity.currentPrice}</p>
                        </div>
                        <div className="bg-[#F9FAFB] p-4 rounded-lg">
                          <p className="text-sm text-[#6B7280] mb-1">6M High</p>
                          <p className="font-sans font-bold text-xl text-[#1A1A1A]">
                            ₹{Math.max(...commodity.data.map((d) => d.price))}
                          </p>
                        </div>
                        <div className="bg-[#F9FAFB] p-4 rounded-lg">
                          <p className="text-sm text-[#6B7280] mb-1">6M Low</p>
                          <p className="font-sans font-bold text-xl text-[#1A1A1A]">
                            ₹{Math.min(...commodity.data.map((d) => d.price))}
                          </p>
                        </div>
                        <div className="bg-[#F9FAFB] p-4 rounded-lg">
                          <p className="text-sm text-[#6B7280] mb-1">6M Avg</p>
                          <p className="font-sans font-bold text-xl text-[#1A1A1A]">
                            ₹{Math.round(commodity.data.reduce((sum, d) => sum + d.price, 0) / commodity.data.length)}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Comparison Chart */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-6">Commodity Price Comparison</h2>
            <Card>
              <CardHeader>
                <CardTitle>All Commodities - 6 Month Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={500}>
                  <LineChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip contentStyle={{ backgroundColor: "white", border: "1px solid #E5E7EB" }} />
                    <Legend />
                    <Line type="monotone" dataKey="corn" stroke="#6B8E23" strokeWidth={2} name="Corn (₹)" />
                    <Line type="monotone" dataKey="wheat" stroke="#F4C430" strokeWidth={2} name="Wheat (₹)" />
                    <Line type="monotone" dataKey="soybeans" stroke="#10B981" strokeWidth={2} name="Soybeans (₹)" />
                    <Line type="monotone" dataKey="cotton" stroke="#3B82F6" strokeWidth={2} name="Cotton (₹)" />
                    <Line type="monotone" dataKey="rice" stroke="#8B5CF6" strokeWidth={2} name="Rice (₹)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Volume Analysis */}
        <section className="py-12 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-6">Trading Volume Analysis</h2>
            <Card>
              <CardHeader>
                <CardTitle>Monthly Trading Volume by Commodity</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip contentStyle={{ backgroundColor: "white", border: "1px solid #E5E7EB" }} />
                    <Legend />
                    <Bar dataKey="corn" fill="#6B8E23" name="Corn" />
                    <Bar dataKey="wheat" fill="#F4C430" name="Wheat" />
                    <Bar dataKey="soybeans" fill="#10B981" name="Soybeans" />
                    <Bar dataKey="cotton" fill="#3B82F6" name="Cotton" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Market Insights */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-sans font-bold text-2xl text-[#1A1A1A] mb-6">Market Insights</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 border-[#6B8E23]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="text-[#10B981]" size={24} />
                    Top Gainers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Rice", change: "+4.8%", price: "₹1,520" },
                      { name: "Soybeans", change: "+3.7%", price: "₹1,024" },
                      { name: "Sorghum", change: "+3.1%", price: "₹340" },
                      { name: "Oats", change: "+2.8%", price: "₹262" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                        <div>
                          <p className="font-semibold text-[#1A1A1A]">{item.name}</p>
                          <p className="text-sm text-[#6B7280]">{item.price}</p>
                        </div>
                        <span className="text-[#10B981] font-bold">{item.change}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-[#EF4444]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingDown className="text-[#EF4444]" size={24} />
                    Market Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { commodity: "Wheat", alert: "Price dropped 1.1% - Consider buying opportunity" },
                      { commodity: "Corn", alert: "High volatility expected due to weather forecasts" },
                      { commodity: "Cotton", alert: "Demand increasing - Prices may rise next week" },
                      { commodity: "Soybeans", alert: "Export demand strong - Upward trend continues" },
                    ].map((item, index) => (
                      <div key={index} className="p-3 bg-[#FEF2F2] rounded-lg border border-[#FEE2E2]">
                        <p className="font-semibold text-[#1A1A1A] mb-1">{item.commodity}</p>
                        <p className="text-sm text-[#6B7280]">{item.alert}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-[#6B8E23] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-sans font-bold text-3xl md:text-4xl mb-4">Get Real-Time Price Alerts</h2>
            <p className="text-lg mb-8 opacity-90">
              Never miss a market opportunity. Set up custom alerts for your commodities.
            </p>
            <Button size="lg" className="bg-[#F4C430] hover:bg-[#E5B52F] text-[#1A1A1A] text-lg px-8">
              Create Free Account
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
