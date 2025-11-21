import React from "react";
import { Store, TrendingUp, Shield, Headset, Users, Award, Globe, Zap } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Store,
      title: "Marketplace Excellence",
      description: "Connect with thousands of verified sellers and buyers in a secure, streamlined platform designed for modern commerce."
    },
    {
      icon: TrendingUp,
      title: "Growth Analytics",
      description: "Powerful insights and real-time analytics help you make data-driven decisions to scale your business effectively."
    },
    {
      icon: Shield,
      title: "Secure Transactions",
      description: "Bank-level encryption and fraud protection ensure every transaction is safe, giving you complete peace of mind."
    },
    {
      icon: Headset,
      title: "24/7 Support",
      description: "Our dedicated support team is always available to help you succeed, with live chat and comprehensive resources."
    }
  ];

  const stats = [
    { value: "50K+", label: "Active Sellers", icon: Users },
    { value: "2M+", label: "Transactions", icon: Zap },
    { value: "98%", label: "Satisfaction", icon: Award },
    { value: "150+", label: "Countries", icon: Globe }
  ];

  const values = [
    {
      title: "Innovation First",
      description: "We constantly push boundaries to deliver cutting-edge solutions that keep you ahead of the competition."
    },
    {
      title: "Customer Success",
      description: "Your growth is our mission. We measure our success by the success of our community."
    },
    {
      title: "Trust & Security",
      description: "Building trust through transparency, robust security, and ethical business practices."
    }
  ];

  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            About <span className="text-blue-400">Laxmi Group</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Empowering entrepreneurs and businesses worldwide with cutting-edge tools 
            to succeed in the digital marketplace. Built with React, MUI, and modern web technologies.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 text-center border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20"
              >
                <Icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-400">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mission Section */}
        <div className="mb-20 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl p-8 md:p-12 border border-blue-500/20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">
            Our Mission
          </h2>
          <p className="text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed text-center">
            At SellerPoint, we believe in democratizing e-commerce. Our mission is to provide 
            sellers of all sizes with enterprise-grade tools that were once only available to 
            large corporations. We're committed to innovation, security, and creating a platform 
            where businesses thrive through technology and community.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
            Why Choose <span className="text-blue-400">SellerPoint?</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20"
                >
                  <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-xl bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-blue-400 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Section */}
        <div className="text-center bg-slate-800/30 rounded-2xl p-8 md:p-12 border border-slate-700/50">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Built With Modern Technology
          </h3>
          <p className="text-slate-300 mb-4 text-lg">
            This demo showcases a powerful tech stack: React for dynamic UIs, 
            Material-UI for beautiful components, and Framer Motion for smooth animations.
          </p>
          <p className="text-slate-500 italic">
            Customize this template to add real integrations, forms, APIs, and make it your own!
          </p>
        </div>
      </div>
    </div>
  );
}