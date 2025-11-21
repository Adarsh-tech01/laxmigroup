import React, { useState } from "react";
import { Check, X, Sparkles, Rocket, Crown, ChevronDown } from "lucide-react";

export default function Services() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [openFaq, setOpenFaq] = useState(null);

  const plans = [
    {
      name: 'Starter',
      icon: Sparkles,
      description: 'Perfect for small businesses getting started',
      monthlyPrice: 19,
      yearlyPrice: 15,
      popular: false,
      perks: [
        'Up to 500 listings',
        'Email support (24hr response)',
        'Basic analytics dashboard',
        'Mobile app access',
        'Standard payment processing'
      ],
      limitations: [
        'No priority support',
        'Limited integrations',
        'Standard features only'
      ]
    },
    {
      name: 'Growth',
      icon: Rocket,
      description: 'Ideal for growing businesses scaling up',
      monthlyPrice: 49,
      yearlyPrice: 39,
      popular: true,
      perks: [
        'Unlimited listings',
        'Priority support (4hr response)',
        'Advanced analytics & insights',
        'Premium integrations (10+)',
        'Custom branding options',
        'Multi-channel selling',
        'Automated inventory sync',
        'API access'
      ],
      limitations: [
        'No dedicated manager',
        'Standard SLA'
      ]
    },
    {
      name: 'Pro',
      icon: Crown,
      description: 'Enterprise solution for serious sellers',
      monthlyPrice: 99,
      yearlyPrice: 79,
      popular: false,
      perks: [
        'Everything in Growth',
        'Dedicated account manager',
        'Custom integrations',
        '99.9% uptime SLA',
        'White-label solutions',
        'Advanced security features',
        'Priority feature requests',
        'Quarterly business reviews',
        'Custom reporting',
        '24/7 phone support'
      ],
      limitations: []
    }
  ];

  const services = [
    {
      title: 'Marketplace Management',
      description: 'Complete solution for managing your online presence across multiple platforms.',
      features: ['Multi-channel sync', 'Inventory management', 'Order processing', 'Performance tracking']
    },
    {
      title: 'Analytics & Insights',
      description: 'Data-driven insights to help you make smarter business decisions.',
      features: ['Sales analytics', 'Customer behavior', 'Trend forecasting', 'Competitor analysis']
    },
    {
      title: 'Marketing Tools',
      description: 'Built-in tools to help you reach more customers and boost sales.',
      features: ['Email campaigns', 'Social media integration', 'SEO optimization', 'Ad management']
    },
    {
      title: 'Payment Processing',
      description: 'Secure, fast payment processing with competitive rates.',
      features: ['Multiple payment methods', 'Fraud protection', 'Instant payouts', 'Global currencies']
    }
  ];

  const faqs = [
    {
      question: 'Can I change my plan at any time?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any charges.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and bank transfers for annual plans. All payments are processed securely.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes, we offer a 14-day free trial on all plans. No credit card required to start your trial.'
    },
    {
      question: 'What happens if I exceed my listing limit?',
      answer: 'On the Starter plan, you\'ll be notified when approaching the limit and can upgrade anytime. Growth and Pro plans have unlimited listings.'
    }
  ];

  const getPrice = (plan) => {
    return billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
  };

  const getSavings = (plan) => {
    return ((plan.monthlyPrice - plan.yearlyPrice) * 12).toFixed(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Choose Your Perfect Plan
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
            Flexible pricing for businesses of all sizes. Start free, scale as you grow.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-slate-800/50 rounded-lg p-1 border border-slate-700">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-md transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-md transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 hover:transform hover:-translate-y-2 ${
                  plan.popular
                    ? 'border-blue-500 shadow-xl shadow-blue-500/20 scale-105'
                    : 'border-slate-700/50 hover:border-blue-500/50'
                }`}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className={`inline-flex p-3 rounded-lg mb-4 ${
                    plan.popular ? 'bg-blue-500' : 'bg-slate-700'
                  }`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-slate-400 text-sm">{plan.description}</p>
                </div>

                <div className="text-center mb-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-white">
                      ${getPrice(plan)}
                    </span>
                    <span className="text-slate-400 ml-2">/month</span>
                  </div>
                  {billingCycle === 'yearly' && (
                    <p className="text-green-400 text-sm mt-2">
                      Save ${getSavings(plan)}/year
                    </p>
                  )}
                </div>

                <button className={`w-full py-3 rounded-lg font-semibold transition-all mb-6 ${
                  plan.popular
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}>
                  Choose {plan.name}
                </button>

                <div className="space-y-3 mb-6">
                  {plan.perks.map((perk) => (
                    <div key={perk} className="flex items-start">
                      <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-sm">{perk}</span>
                    </div>
                  ))}
                </div>

                {plan.limitations.length > 0 && (
                  <div className="pt-6 border-t border-slate-700">
                    {plan.limitations.map((limit) => (
                      <div key={limit} className="flex items-start mb-2">
                        <X className="w-5 h-5 text-slate-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-500 text-sm">{limit}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Services Section */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center">
            Included Services
          </h2>
          <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
            All plans include access to our core features and services
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <h3 className="text-xl font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-400 mb-4">{service.description}</p>
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center">
                      <Check className="w-4 h-4 text-blue-400 mr-2" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-slate-700/30 transition-colors"
                >
                  <span className="text-white font-semibold pr-8">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-blue-400 flex-shrink-0 transition-transform ${
                      openFaq === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-slate-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-12 border border-blue-500/30">
          <h2 className="text-3xl font-bold text-white mb-4">
            Still have questions?
          </h2>
          <p className="text-slate-300 mb-6">
            Our team is here to help you find the perfect plan for your business.
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Contact Sales
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}