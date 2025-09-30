"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { TrendingUp, TrendingDown, Search, Filter, Plus, MapPin, Calendar } from "lucide-react"
import { useState } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const priceHistoryData = [
  { date: "Jan", corn: 4.2, wheat: 5.8, soybeans: 11.5 },
  { date: "Feb", corn: 4.3, wheat: 5.9, soybeans: 11.8 },
  { date: "Mar", corn: 4.1, wheat: 6.0, soybeans: 11.6 },
  { date: "Apr", corn: 4.4, wheat: 6.2, soybeans: 12.0 },
  { date: "May", corn: 4.5, wheat: 6.1, soybeans: 12.2 },
  { date: "Jun", corn: 4.52, wheat: 6.18, soybeans: 12.34 },
]

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [cropFilter, setCropFilter] = useState("all")
  const [locationFilter, setLocationFilter] = useState("all")
  const [createListingOpen, setCreateListingOpen] = useState(false)

  const listings = [
    {
      id: 1,
      crop: "Corn",
      quantity: "5,000 bushels",
      price: "₹373/bushel",
      location: "Iowa",
      seller: "Henderson Farms",
      date: "2 days ago",
    },
    {
      id: 2,
      crop: "Wheat",
      quantity: "3,200 bushels",
      price: "₹510/bushel",
      location: "Nebraska",
      seller: "Prairie Grain Co.",
      date: "1 day ago",
    },
    {
      id: 3,
      crop: "Soybeans",
      quantity: "8,000 bushels",
      price: "₹1,021/bushel",
      location: "Kansas",
      seller: "Midwest Harvest",
      date: "3 hours ago",
    },
    {
      id: 4,
      crop: "Corn",
      quantity: "10,000 bushels",
      price: "₹372/bushel",
      location: "Illinois",
      seller: "Green Valley Farms",
      date: "5 days ago",
    },
    {
      id: 5,
      crop: "Cotton",
      quantity: "2,500 bales",
      price: "₹67/lb",
      location: "Texas",
      seller: "Southern Cotton Co.",
      date: "1 week ago",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#F4C430] py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Grain Marketplace</h1>
            <p className="text-lg text-[#4A4A4A]">
              Connect with buyers and sellers nationwide. Real-time listings and transparent pricing.
            </p>
          </div>
        </section>

        {/* Live Price Ticker */}
        <section className="bg-[#1A1A1A] text-white py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-8 overflow-x-auto">
              <span className="text-sm font-semibold whitespace-nowrap">LIVE PRICES:</span>
              {[
                { commodity: "Corn", price: "₹375", change: "+2.3%", trend: "up" },
                { commodity: "Wheat", price: "₹513", change: "-1.1%", trend: "down" },
                { commodity: "Soybeans", price: "₹1,024", change: "+3.7%", trend: "up" },
                { commodity: "Cotton", price: "₹68", change: "+0.5%", trend: "up" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2 whitespace-nowrap">
                  <span className="text-sm font-medium">{item.commodity}</span>
                  <span className="text-sm font-bold">{item.price}</span>
                  <span className={`text-xs ${item.trend === "up" ? "text-[#10B981]" : "text-[#EF4444]"}`}>
                    {item.change}
                  </span>
                  {item.trend === "up" ? (
                    <TrendingUp size={14} className="text-[#10B981]" />
                  ) : (
                    <TrendingDown size={14} className="text-[#EF4444]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Price History Chart */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="font-sans font-bold text-2xl md:text-3xl text-[#1A1A1A] mb-2">Price History</h2>
              <p className="text-[#6B7280]">6-month commodity price trends</p>
            </div>

            <Card className="border-2">
              <CardContent className="p-6">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={priceHistoryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="date" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1A1A1A",
                        border: "none",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Line type="monotone" dataKey="corn" stroke="#6B8E23" strokeWidth={2} name="Corn" />
                    <Line type="monotone" dataKey="wheat" stroke="#F4C430" strokeWidth={2} name="Wheat" />
                    <Line type="monotone" dataKey="soybeans" stroke="#10B981" strokeWidth={2} name="Soybeans" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Marketplace Listings */}
        <section className="py-12 md:py-16 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-sans font-bold text-2xl md:text-3xl text-[#1A1A1A] mb-2">Active Listings</h2>
                <p className="text-[#6B7280]">{listings.length} listings available</p>
              </div>

              <Dialog open={createListingOpen} onOpenChange={setCreateListingOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-[#6B8E23] hover:bg-[#556B2F] text-white">
                    <Plus className="mr-2" size={20} />
                    Create Listing
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="font-sans text-2xl">Create New Listing</DialogTitle>
                    <DialogDescription>List your grain for sale in the marketplace</DialogDescription>
                  </DialogHeader>

                  <form className="space-y-6 mt-4">
                    {/* Step 1: Crop Details */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#6B8E23]">
                        <div className="w-6 h-6 bg-[#6B8E23] text-white rounded-full flex items-center justify-center text-xs">
                          1
                        </div>
                        Crop Details
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="crop-type">Crop Type</Label>
                          <Select>
                            <SelectTrigger id="crop-type">
                              <SelectValue placeholder="Select crop" />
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
                          <Label htmlFor="quantity">Quantity</Label>
                          <Input id="quantity" placeholder="e.g., 5000 bushels" />
                        </div>
                      </div>
                    </div>

                    {/* Step 2: Pricing */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#6B8E23]">
                        <div className="w-6 h-6 bg-[#6B8E23] text-white rounded-full flex items-center justify-center text-xs">
                          2
                        </div>
                        Pricing
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="price-type">Price Type</Label>
                          <Select>
                            <SelectTrigger id="price-type">
                              <SelectValue placeholder="Select price type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="fixed">Fixed Price</SelectItem>
                              <SelectItem value="negotiable">Negotiable</SelectItem>
                              <SelectItem value="market">Market Price</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="price">Price per Unit</Label>
                          <Input id="price" placeholder="e.g., ₹373" />
                        </div>
                      </div>
                    </div>

                    {/* Step 3: Location & Details */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#6B8E23]">
                        <div className="w-6 h-6 bg-[#6B8E23] text-white rounded-full flex items-center justify-center text-xs">
                          3
                        </div>
                        Location & Details
                      </div>

                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="location">Location</Label>
                          <Input id="location" placeholder="City, State" />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            placeholder="Provide details about your grain quality, storage conditions, etc."
                            rows={4}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Step 4: Documentation */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#6B8E23]">
                        <div className="w-6 h-6 bg-[#6B8E23] text-white rounded-full flex items-center justify-center text-xs">
                          4
                        </div>
                        Documentation (Optional)
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="documents">Upload Quality Reports, Certificates</Label>
                        <Input id="documents" type="file" multiple />
                      </div>
                    </div>

                    {/* Step 5: Review */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#6B8E23]">
                        <div className="w-6 h-6 bg-[#6B8E23] text-white rounded-full flex items-center justify-center text-xs">
                          5
                        </div>
                        Review & Publish
                      </div>

                      <div className="bg-[#F9FAFB] p-4 rounded-lg">
                        <p className="text-sm text-[#6B7280]">
                          Review your listing details above. Once published, buyers will be able to see and make offers
                          on your grain.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() => setCreateListingOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" className="flex-1 bg-[#6B8E23] hover:bg-[#556B2F] text-white">
                        Publish Listing
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Search and Filter */}
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" size={20} />
                <Input
                  placeholder="Search listings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={cropFilter} onValueChange={setCropFilter}>
                <SelectTrigger>
                  <Filter size={16} className="mr-2" />
                  <SelectValue placeholder="Crop Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Crops</SelectItem>
                  <SelectItem value="corn">Corn</SelectItem>
                  <SelectItem value="wheat">Wheat</SelectItem>
                  <SelectItem value="soybeans">Soybeans</SelectItem>
                  <SelectItem value="cotton">Cotton</SelectItem>
                </SelectContent>
              </Select>

              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger>
                  <MapPin size={16} className="mr-2" />
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="iowa">Iowa</SelectItem>
                  <SelectItem value="nebraska">Nebraska</SelectItem>
                  <SelectItem value="kansas">Kansas</SelectItem>
                  <SelectItem value="illinois">Illinois</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Listings Table */}
            <div className="space-y-4">
              {listings.map((listing) => (
                <Card key={listing.id} className="border-2 hover:border-[#6B8E23] transition-colors">
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-6 gap-4 items-center">
                      <div>
                        <div className="font-sans font-semibold text-lg text-[#1A1A1A]">{listing.crop}</div>
                        <div className="text-sm text-[#6B7280]">{listing.quantity}</div>
                      </div>

                      <div>
                        <div className="text-sm text-[#6B7280] mb-1">Price</div>
                        <div className="font-sans font-bold text-lg text-[#6B8E23]">{listing.price}</div>
                      </div>

                      <div>
                        <div className="text-sm text-[#6B7280] mb-1">Location</div>
                        <div className="flex items-center gap-1 text-sm text-[#1A1A1A]">
                          <MapPin size={14} />
                          {listing.location}
                        </div>
                      </div>

                      <div>
                        <div className="text-sm text-[#6B7280] mb-1">Seller</div>
                        <div className="text-sm text-[#1A1A1A]">{listing.seller}</div>
                      </div>

                      <div>
                        <div className="text-sm text-[#6B7280] mb-1">Posted</div>
                        <div className="flex items-center gap-1 text-sm text-[#1A1A1A]">
                          <Calendar size={14} />
                          {listing.date}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button className="flex-1 bg-[#6B8E23] hover:bg-[#556B2F] text-white">Make Offer</Button>
                      </div>
                    </div>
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
