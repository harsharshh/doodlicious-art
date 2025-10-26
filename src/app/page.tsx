import { Navigation } from "@/components/navigation";
import { Palette, Heart, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/20">
        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight animate-fade-in-up">
                  Discover
                  <span className="text-primary block animate-fade-in-up delay-200">Handcrafted</span>
                  <span className="text-primary animate-fade-in-up delay-400">Art</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up delay-300">
                  Explore unique, one-of-a-kind art pieces created by talented local artists. 
                  Each piece tells a story and brings beauty to your space.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-500">
                <Link 
                  href="/gallery"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover-glow"
                >
                  Explore Gallery
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <button className="inline-flex items-center justify-center px-8 py-4 border border-border rounded-lg font-semibold hover:bg-accent transition-all duration-300 hover:scale-105">
                  Learn More
                </button>
              </div>
            </div>
            
            <div className="relative animate-fade-in-right delay-300">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center animate-float">
                <Palette className="h-32 w-32 text-primary animate-pulse-slow" />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full animate-bounce-in delay-700"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-secondary/30 rounded-full animate-bounce-in delay-900"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
              Why Choose Doodlicious Art?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up delay-200">
              We connect art lovers with exceptional handcrafted pieces that bring joy and inspiration to your life.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 animate-fade-in-up delay-300 hover-lift">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto hover-lift">
                <Heart className="h-8 w-8 text-primary animate-pulse-slow" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Handcrafted with Love</h3>
              <p className="text-muted-foreground">
                Every piece is carefully crafted by skilled artists who pour their passion into their work.
              </p>
            </div>
            
            <div className="text-center space-y-4 animate-fade-in-up delay-400 hover-lift">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto hover-lift">
                <Star className="h-8 w-8 text-primary animate-pulse-slow" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Unique & Original</h3>
              <p className="text-muted-foreground">
                Each artwork is one-of-a-kind, ensuring you own something truly special and unique.
              </p>
            </div>
            
            <div className="text-center space-y-4 animate-fade-in-up delay-500 hover-lift">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto hover-lift">
                <Palette className="h-8 w-8 text-primary animate-pulse-slow" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Support Local Artists</h3>
              <p className="text-muted-foreground">
                Your purchase directly supports talented local artists and helps them continue creating beautiful art.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground animate-fade-in-up">
              Ready to Find Your Perfect Art Piece?
            </h2>
            <p className="text-lg text-muted-foreground animate-fade-in-up delay-200">
              Browse our curated collection of handcrafted art and discover pieces that speak to your soul.
            </p>
            <Link 
              href="/gallery"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover-glow animate-fade-in-up delay-300"
            >
              Start Shopping
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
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
                <li><Link href="/gallery" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Gallery</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">New Arrivals</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Best Sellers</Link></li>
              </ul>
            </div>
            
            <div className="space-y-4 animate-fade-in-up delay-300">
              <h3 className="font-semibold text-foreground">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Shipping Info</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Returns</Link></li>
              </ul>
            </div>
            
            <div className="space-y-4 animate-fade-in-up delay-400">
              <h3 className="font-semibold text-foreground">Connect</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Instagram</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Facebook</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors hover:translate-x-1 inline-block">Twitter</Link></li>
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