import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, Clock, ArrowRight, Search } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  const featuredPost = {
    title: "How Real-Time Pricing Data Increased Farm Profits by 15%",
    excerpt:
      "Discover how farmers are using market analytics to make smarter selling decisions and maximize their harvest value.",
    category: "Market Insights",
    date: "March 15, 2025",
    readTime: "8 min read",
    image: "/blog-featured-farmer-analyzing-market-data.jpg",
    slug: "real-time-pricing-data-farm-profits",
  }

  const posts = [
    {
      title: "5 Essential Tips for First-Time Crop Insurance Buyers",
      excerpt: "Navigate the complex world of crop insurance with our beginner-friendly guide to coverage options.",
      category: "Insurance",
      date: "March 12, 2025",
      readTime: "6 min read",
      image: "/blog-crop-insurance-guide.jpg",
      slug: "crop-insurance-tips",
    },
    {
      title: "The Future of Digital Agriculture: Trends to Watch in 2025",
      excerpt: "From AI-powered analytics to blockchain supply chains, explore the technologies reshaping farming.",
      category: "Technology",
      date: "March 10, 2025",
      readTime: "10 min read",
      image: "/blog-digital-agriculture-trends.jpg",
      slug: "digital-agriculture-trends-2025",
    },
    {
      title: "Maximizing Marketplace Success: A Seller's Guide",
      excerpt: "Learn proven strategies to create compelling listings and connect with the right buyers.",
      category: "Marketplace",
      date: "March 8, 2025",
      readTime: "7 min read",
      image: "/blog-marketplace-success-guide.jpg",
      slug: "marketplace-success-guide",
    },
    {
      title: "Understanding Commodity Price Volatility",
      excerpt: "What drives grain prices and how to protect your farm from market fluctuations.",
      category: "Market Insights",
      date: "March 5, 2025",
      readTime: "9 min read",
      image: "/blog-commodity-price-volatility.jpg",
      slug: "commodity-price-volatility",
    },
    {
      title: "Case Study: How Midwest Farms Reduced Costs by 30%",
      excerpt: "Real stories from farmers who transformed their operations with data-driven decision making.",
      category: "Case Studies",
      date: "March 1, 2025",
      readTime: "12 min read",
      image: "/blog-midwest-farms-case-study.jpg",
      slug: "midwest-farms-case-study",
    },
    {
      title: "Weather Patterns and Your Insurance Coverage",
      excerpt: "How climate trends affect your crop insurance needs and what coverage to consider.",
      category: "Insurance",
      date: "February 28, 2025",
      readTime: "8 min read",
      image: "/blog-weather-insurance-coverage.jpg",
      slug: "weather-insurance-coverage",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#F4C430] py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="font-sans font-bold text-4xl md:text-5xl text-[#1A1A1A] mb-6">Insights & Resources</h1>
              <p className="text-lg md:text-xl text-[#4A4A4A] leading-relaxed mb-8">
                Expert advice, market analysis, and success stories to help you grow your agribusiness.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" size={20} />
                <Input placeholder="Search articles..." className="pl-12 h-12 bg-white" />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="inline-block bg-[#6B8E23] text-white px-3 py-1 rounded-full text-sm font-semibold">
                Featured Article
              </span>
            </div>

            <Link href={`/blog/${featuredPost.slug}`}>
              <Card className="border-2 hover:border-[#6B8E23] transition-colors overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-auto">
                    <img
                      src={featuredPost.image || "/placeholder.svg"}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="inline-block bg-[#F4C430] text-[#1A1A1A] px-3 py-1 rounded-full text-sm font-semibold mb-4 w-fit">
                      {featuredPost.category}
                    </div>
                    <h2 className="font-sans font-bold text-2xl md:text-3xl text-[#1A1A1A] mb-4">
                      {featuredPost.title}
                    </h2>
                    <p className="text-[#6B7280] leading-relaxed mb-6">{featuredPost.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-[#6B7280] mb-6">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        {featuredPost.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        {featuredPost.readTime}
                      </div>
                    </div>
                    <Button className="bg-[#6B8E23] hover:bg-[#556B2F] text-white w-fit">
                      Read Article
                      <ArrowRight className="ml-2" size={20} />
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </Link>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-16 md:py-24 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#1A1A1A] mb-4">Latest Articles</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <Link key={index} href={`/blog/${post.slug}`}>
                  <Card className="border-2 hover:border-[#6B8E23] transition-colors h-full overflow-hidden">
                    <div className="relative h-48">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="inline-block bg-[#F4C430] text-[#1A1A1A] px-3 py-1 rounded-full text-xs font-semibold mb-3">
                        {post.category}
                      </div>
                      <h3 className="font-sans font-semibold text-xl text-[#1A1A1A] mb-3 line-clamp-2">{post.title}</h3>
                      <p className="text-[#6B7280] leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                      <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          {post.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          {post.readTime}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                variant="outline"
                className="border-2 border-[#6B8E23] text-[#6B8E23] hover:bg-[#6B8E23] hover:text-white bg-transparent"
              >
                Load More Articles
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 md:py-24 bg-[#6B8E23] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-sans font-bold text-3xl md:text-4xl mb-6">Stay Informed</h2>
            <p className="text-lg mb-8 leading-relaxed opacity-90">
              Get the latest market insights, farming tips, and industry news delivered to your inbox weekly.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <Input type="email" placeholder="Your email address" className="flex-1 h-12 bg-white text-[#1A1A1A]" />
              <Button className="bg-[#F4C430] hover:bg-[#E5B52F] text-[#1A1A1A] h-12 px-8">Subscribe</Button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
