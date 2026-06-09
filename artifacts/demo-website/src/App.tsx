import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  Menu,
  Shield,
  Tag,
  Zap,
  Lock,
  Smartphone,
  Cpu,
  Headphones,
  X
} from "lucide-react";
import { SiWhatsapp, SiApple, SiSamsung } from "react-icons/si";
import { Button } from "@/components/ui/button";

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const addToCart = () => setCartCount((prev) => prev + 1);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 glass-card border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-white text-glow">
              Demo Website
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#hero" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Home</a>
            <a href="#products" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Products</a>
            <a href="#categories" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Categories</a>
            <a href="#footer" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Button variant="ghost" size="icon" className="relative hover:bg-white/10 rounded-full">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-primary text-white text-xs font-bold flex items-center justify-center rounded-full transform translate-x-1/4 -translate-y-1/4">
                    {cartCount}
                  </span>
                )}
              </Button>
            </div>
            <Button variant="ghost" size="icon" className="md:hidden hover:bg-white/10" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden">
          <Button variant="ghost" size="icon" className="absolute top-6 right-6 hover:bg-white/10" onClick={() => setMobileMenuOpen(false)}>
            <X className="w-8 h-8" />
          </Button>
          <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-medium text-white/70 hover:text-white transition-colors">Home</a>
          <a href="#products" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-medium text-white/70 hover:text-white transition-colors">Products</a>
          <a href="#categories" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-medium text-white/70 hover:text-white transition-colors">Categories</a>
          <a href="#footer" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-medium text-white/70 hover:text-white transition-colors">Contact</a>
        </div>
      )}

      {/* HERO SECTION */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, staggerChildren: 0.2 }}
            className="flex flex-col gap-6"
          >
            <motion.h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tighter">
              Premium Phones. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Trusted Quality.</span>
            </motion.h1>
            <motion.p className="text-lg md:text-xl text-muted-foreground max-w-lg">
              Get the latest phones and gadgets at the best prices. Genuine products, fast delivery, 100% trusted.
            </motion.p>
            <motion.div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 rounded-full text-base font-semibold neon-glow transition-all">
                Shop Now
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5 rounded-full px-8 py-6 text-base font-semibold transition-all">
                <SiWhatsapp className="w-5 h-5 mr-2" />
                Chat on WhatsApp
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex justify-center items-center h-[500px]"
          >
            <div className="absolute bottom-10 w-64 h-20 bg-primary blur-[60px] opacity-60 rounded-full" />
            <div className="relative w-72 h-[500px] rounded-[3rem] border-8 border-white/10 glass-card flex flex-col p-2 overflow-hidden hover-neon shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent" />
              <div className="w-full h-full rounded-[2.5rem] bg-black border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-7 flex justify-center">
                  <div className="w-24 h-full bg-black rounded-b-3xl" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border border-primary/30 flex items-center justify-center relative neon-glow">
                    <div className="absolute inset-0 border border-primary/50 rounded-full animate-ping opacity-20" />
                    <SiApple className="w-12 h-12 text-white/80" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 relative border-y border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "100% Original" },
              { icon: Tag, title: "Best Price" },
              { icon: Zap, title: "Fast Delivery" },
              { icon: Lock, title: "Secure Payment" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 flex flex-col items-center text-center gap-4 hover-neon group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="font-semibold text-white/90">{feature.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section id="categories" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Browse Categories</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { name: "iPhones", icon: SiApple },
              { name: "Samsung", icon: SiSamsung },
              { name: "Tecno", icon: Smartphone },
              { name: "Infinix", icon: Cpu },
              { name: "Accessories", icon: Headphones },
            ].map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center gap-4 hover-neon cursor-pointer group aspect-square"
              >
                <cat.icon className="w-10 h-10 text-white/70 group-hover:text-primary transition-colors" />
                <span className="font-semibold text-white/90">{cat.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="py-24 relative bg-black/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Featured Products</h2>
            <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10">View All</Button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                id: 1,
                name: "iPhone 17 Pro Max",
                storage: "256GB",
                price: "1,850,000",
                shape: "rounded-[2.5rem]",
              },
              {
                id: 2,
                name: "Samsung Galaxy S24 Ultra",
                storage: "512GB",
                price: "1,420,000",
                shape: "rounded-lg",
              },
              {
                id: 3,
                name: "Tecno Phantom V Fold2",
                storage: "512GB",
                price: "680,000",
                shape: "rounded-xl border-r-2 border-dashed border-white/20",
              },
            ].map((product, i) => (
              <motion.div
                key={product.id}
                data-testid={`card-product-${product.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-card rounded-3xl overflow-hidden hover-neon flex flex-col"
              >
                <div className="h-64 bg-gradient-to-br from-primary/10 to-black p-8 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15),transparent_70%)]" />
                  <div className={`w-32 h-48 border-4 border-white/10 bg-black/50 shadow-2xl relative ${product.shape}`}>
                    <div className="absolute top-4 left-4 w-4 h-4 rounded-full border border-white/20" />
                    <div className="absolute top-10 left-4 w-4 h-4 rounded-full border border-white/20" />
                    <div className="absolute top-16 left-4 w-4 h-4 rounded-full border border-white/20" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1 gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.storage}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">₦{product.price}</span>
                    <Button 
                      onClick={addToCart}
                      className="bg-white/10 hover:bg-primary text-white rounded-full px-6 transition-colors"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-primary/20 blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-6">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            Ready to upgrade your phone experience?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Join thousands of satisfied customers who trust Demo Website for their premium tech needs.
          </p>
          <Button size="lg" className="mt-4 bg-primary hover:bg-primary/90 text-white px-10 py-6 rounded-full text-lg font-bold neon-glow">
            Shop Now
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="bg-black border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <span className="text-2xl font-bold tracking-tight text-white mb-4 block">Demo Website</span>
              <p className="text-muted-foreground max-w-sm mb-6">
                Premium phones and gadgets at unbeatable prices. Fast delivery and 100% authentic products guaranteed.
              </p>
              <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" className="rounded-full bg-white/5 border-white/10 hover:bg-primary hover:border-primary hover:text-white transition-colors">
                  <SiWhatsapp className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full bg-white/5 border-white/10 hover:bg-primary hover:border-primary hover:text-white transition-colors">
                  <SiApple className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full bg-white/5 border-white/10 hover:bg-primary hover:border-primary hover:text-white transition-colors">
                  <SiSamsung className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#hero" className="text-muted-foreground hover:text-primary transition-colors">Home</a></li>
                <li><a href="#products" className="text-muted-foreground hover:text-primary transition-colors">Products</a></li>
                <li><a href="#categories" className="text-muted-foreground hover:text-primary transition-colors">Categories</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <ul className="space-y-3">
                <li className="text-muted-foreground">Lagos, Nigeria</li>
                <li>
                  <a href="https://wa.me/message/NBEZSE7HP5UBH1" target="_blank" rel="noreferrer" className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2">
                    <SiWhatsapp /> Message on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center md:text-left text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2025 Demo Website. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
