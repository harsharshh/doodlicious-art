import { Navigation } from "@/components/navigation";
import { Palette, Heart, ShoppingCart, Star, Filter, Search } from "lucide-react";

// Mock data for art pieces
const artPieces = [
  {
    id: 1,
    title: "Sunset Dreams",
    artist: "Sarah Chen",
    price: 299,
    image: "/api/placeholder/400/500",
    category: "Painting",
    description: "A vibrant acrylic painting capturing the beauty of a mountain sunset.",
    rating: 4.8,
    reviews: 24,
    isNew: true,
  },
  {
    id: 2,
    title: "Ocean Waves",
    artist: "Michael Torres",
    price: 189,
    image: "/api/placeholder/400/500",
    category: "Sculpture",
    description: "Hand-carved wooden sculpture inspired by ocean waves.",
    rating: 4.9,
    reviews: 18,
    isNew: false,
  },
  {
    id: 3,
    title: "Forest Whispers",
    artist: "Emma Wilson",
    price: 249,
    image: "/api/placeholder/400/500",
    category: "Mixed Media",
    description: "Mixed media artwork combining watercolor and digital elements.",
    rating: 4.7,
    reviews: 31,
    isNew: true,
  },
  {
    id: 4,
    title: "Urban Stories",
    artist: "David Kim",
    price: 199,
    image: "/api/placeholder/400/500",
    category: "Photography",
    description: "Black and white photography capturing city life moments.",
    rating: 4.6,
    reviews: 15,
    isNew: false,
  },
  {
    id: 5,
    title: "Ceramic Harmony",
    artist: "Lisa Rodriguez",
    price: 159,
    image: "/api/placeholder/400/500",
    category: "Ceramics",
    description: "Hand-thrown ceramic vase with intricate glazing patterns.",
    rating: 4.9,
    reviews: 22,
    isNew: true,
  },
  {
    id: 6,
    title: "Abstract Emotions",
    artist: "James Park",
    price: 329,
    image: "/api/placeholder/400/500",
    category: "Painting",
    description: "Bold abstract painting expressing deep emotional landscapes.",
    rating: 4.8,
    reviews: 19,
    isNew: false,
  },
];

const categories = ["All", "Painting", "Sculpture", "Mixed Media", "Photography", "Ceramics"];

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground animate-fade-in-up">
              Art Gallery
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up delay-200">
              Discover unique handcrafted art pieces from talented local artists. 
              Each piece is carefully selected for its beauty and craftsmanship.
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category, index) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 animate-fade-in-up ${
                    category === "All"
                      ? "bg-primary text-primary-foreground hover-glow"
                      : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {category}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-4 animate-fade-in-up delay-300">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search artworks..."
                  className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 hover:scale-105"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-all duration-300 hover:scale-105">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Art Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artPieces.map((art, index) => (
              <div 
                key={art.id} 
                className="group bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-[4/5] bg-muted overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <Palette className="h-16 w-16 text-primary/50 group-hover:text-primary transition-colors duration-300" />
                  </div>
                  {art.isNew && (
                    <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-semibold animate-bounce-in">
                      New
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    <button className="p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-all duration-300 hover:scale-110">
                      <Heart className="h-4 w-4 text-muted-foreground hover:text-red-500 transition-colors duration-300" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors duration-300">
                      {art.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">by {art.artist}</p>
                    <p className="text-sm text-muted-foreground">{art.category}</p>
                  </div>
                  
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {art.description}
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 animate-pulse-slow" />
                      <span className="text-sm font-medium">{art.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">({art.reviews} reviews)</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-card-foreground">
                      ${art.price}
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover-glow">
                      <ShoppingCart className="h-4 w-4" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Load More */}
      <section className="py-12">
        <div className="container mx-auto px-4 text-center">
          <button className="px-8 py-3 border border-border rounded-lg hover:bg-accent transition-all duration-300 hover:scale-105 animate-fade-in-up delay-500">
            Load More Artworks
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold text-foreground animate-fade-in-up">
              Stay Updated with New Artworks
            </h2>
            <p className="text-lg text-muted-foreground animate-fade-in-up delay-200">
              Subscribe to our newsletter and be the first to discover new handcrafted pieces from talented artists.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto animate-fade-in-up delay-300">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 hover:scale-105"
              />
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover-glow">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4 animate-fade-in-up">
              <div className="flex items-center space-x-2">
                <Palette className="h-6 w-6 text-primary animate-wiggle" />
                <span className="text-xl font-bold text-foreground">Doodlicious Art</span>
              </div>
              <p className="text-muted-foreground">
                Connecting art lovers with exceptional handcrafted pieces.
              </p>
            </div>
            
            <div className="space-y-4 animate-fade-in-up delay-200">
              <h3 className="font-semibold text-foreground">Shop</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Gallery</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">New Arrivals</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Best Sellers</a></li>
              </ul>
            </div>
            
            <div className="space-y-4 animate-fade-in-up delay-300">
              <h3 className="font-semibold text-foreground">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Contact Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Shipping Info</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Returns</a></li>
              </ul>
            </div>
            
            <div className="space-y-4 animate-fade-in-up delay-400">
              <h3 className="font-semibold text-foreground">Connect</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Instagram</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Facebook</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Twitter</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground animate-fade-in-up delay-500">
            <p>&copy; 2024 Doodlicious Art. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}