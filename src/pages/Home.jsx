import React, { useState, useEffect } from "react";
import { 
  TrendingUp, 
  Package, 
  BarChart3, 
  ShoppingCart, 
  Zap, 
  Shield, 
  Globe, 
  Users,
  CheckCircle2,
  Star,
  ArrowRight,
  Sparkles
} from "lucide-react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setStatsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Multi-Channel Integration",
      description: "Seamlessly connect to Amazon, eBay, Shopify, and 50+ marketplaces. Manage all your sales channels from one unified dashboard.",
      benefits: ["One-click sync", "Real-time updates", "Bulk operations"]
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Smart Inventory Management",
      description: "Never oversell or understock again. AI-powered predictions help you maintain optimal inventory levels across all channels.",
      benefits: ["Auto-replenishment alerts", "Low-stock warnings", "Warehouse integration"]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Advanced Analytics",
      description: "Deep insights into your sales performance, profit margins, and customer behavior with beautiful, actionable reports.",
      benefits: ["Custom dashboards", "Profit tracking", "Trend analysis"]
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "Order Management",
      description: "Process orders faster with automated workflows, bulk shipping label generation, and integrated tracking.",
      benefits: ["Bulk fulfillment", "Auto-tracking updates", "Returns management"]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "E-commerce Manager",
      company: "TechGear Co",
      content: "SellerPoint transformed our operations. We've seen a 60% increase in efficiency and our revenue has grown by 45% in just 6 months.",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      role: "Founder",
      company: "HomeStyle Essentials",
      content: "The multi-channel management is a game-changer. I can now focus on growth instead of juggling multiple platforms.",
      rating: 5
    },
    {
      name: "Emily Watson",
      role: "Operations Director",
      company: "Fashion Forward",
      content: "Best investment we've made. The analytics helped us identify our most profitable products and optimize our inventory.",
      rating: 5
    }
  ];

  const stats = [
    { value: "12K+", label: "Active Sellers", icon: <Users className="w-5 h-5" /> },
    { value: "45%", label: "Avg Revenue Increase", icon: <TrendingUp className="w-5 h-5" /> },
    { value: "24/7", label: "Support Available", icon: <Shield className="w-5 h-5" /> },
    { value: "99.9%", label: "Uptime Guarantee", icon: <Zap className="w-5 h-5" /> }
  ];

  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />
        <div 
          className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div 
          className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fadeInLeft">
            <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-purple-500/30">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">Trusted by 12,000+ sellers worldwide</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Powerful seller plateform to{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                scale your ecommerce{" "}
              </span>
                <span className="bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent">
                with Laxmi Group
              </span>
            </h1>
            
            <p className="text-xl text-slate-300 leading-relaxed">
              All-in-one dashboard, listings, analytics and marketplace integrations — designed to help sellers grow faster and smarter.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="group bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2">
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 rounded-lg font-semibold border border-slate-600 hover:bg-slate-800 transition-all duration-300">
                Watch Demo
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`transform transition-all duration-700 ${
                    statsVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-lg border border-slate-700 hover:border-purple-500 transition-colors">
                    <div className="flex items-center gap-2 text-purple-400 mb-2">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative animate-fadeInRight">
            <div className="relative z-10 bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl p-8 rounded-2xl border border-slate-700 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Live Dashboard</h3>
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse animation-delay-200" />
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse animation-delay-400" />
                </div>
              </div>
              
              <p className="text-slate-400 mb-6">
                Real-time snapshot of sales, orders and performance across all channels.
              </p>
              
              {/* Mock Dashboard */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-4 rounded-lg border border-purple-500/30">
                    <div className="text-sm text-slate-400 mb-1">Today's Sales</div>
                    <div className="text-2xl font-bold">$12,847</div>
                    <div className="text-sm text-green-400 flex items-center gap-1 mt-1">
                      <TrendingUp className="w-4 h-4" />
                      +23%
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-4 rounded-lg border border-blue-500/30">
                    <div className="text-sm text-slate-400 mb-1">Orders</div>
                    <div className="text-2xl font-bold">347</div>
                    <div className="text-sm text-green-400 flex items-center gap-1 mt-1">
                      <TrendingUp className="w-4 h-4" />
                      +15%
                    </div>
                  </div>
                </div>
                
                {/* Chart visualization */}
                <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-slate-400">Revenue Trend</span>
                    <span className="text-xs text-purple-400">Last 7 days</span>
                  </div>
                  <div className="flex items-end justify-between gap-2 h-24">
                    {[40, 60, 45, 70, 55, 85, 75].map((height, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-purple-500 to-pink-500 rounded-t animate-grow" style={{ height: `${height}%`, animationDelay: `${i * 100}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-br from-green-500 to-emerald-500 p-4 rounded-lg shadow-lg animate-float">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-yellow-500 to-orange-500 p-4 rounded-lg shadow-lg animate-float animation-delay-2000">
              <Star className="w-6 h-6" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Features built for <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">ambitious sellers</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Everything you need to manage, grow, and scale your e-commerce business
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="group bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-purple-500 transition-all duration-500 hover:transform hover:scale-105 cursor-pointer animate-fadeInUp"
              style={{ animationDelay: `${i * 150}ms` }}
              onMouseEnter={() => setActiveFeature(i)}
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-6 transition-transform duration-500 ${activeFeature === i ? 'scale-110' : ''}`}>
                <div className="text-purple-400">
                  {feature.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">{feature.description}</p>
              
              <div className="space-y-2">
                {feature.benefits.map((benefit, j) => (
                  <div key={j} className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
              
              <button className="mt-6 text-purple-400 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Loved by <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">sellers worldwide</span>
          </h2>
          <p className="text-xl text-slate-400">See what our customers have to say</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.name}
              className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-purple-500 transition-all duration-500 animate-fadeInUp"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-slate-300 mb-6 leading-relaxed">"{testimonial.content}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-slate-400">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to scale your business?</h2>
            <p className="text-xl mb-8 text-purple-100">Join thousands of sellers who trust SellerPoint</p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:shadow-2xl transition-all duration-300 flex items-center gap-2">
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 rounded-lg font-semibold border-2 border-white hover:bg-white/10 transition-all duration-300">
                Talk to Sales
              </button>
            </div>
            
            <p className="text-sm text-purple-100 mt-6">No credit card required • 14-day free trial • Cancel anytime</p>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes grow {
          from { height: 0; }
          to { height: var(--height); }
        }
        
        .animate-fadeInLeft {
          animation: fadeInLeft 0.8s ease-out;
        }
        
        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease-out;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
          animation-fill-mode: both;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-grow {
          animation: grow 0.8s ease-out forwards;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}