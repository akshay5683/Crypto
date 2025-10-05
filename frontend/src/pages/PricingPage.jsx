import React, { useState } from 'react';
import { pricingPlans } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { 
  Check, 
  Star, 
  ArrowRight,
  Zap,
  Shield,
  Users,
  BarChart3,
  Clock,
  Headphones
} from 'lucide-react';
import { cn } from '../lib/utils';

const features = [
  {
    icon: BarChart3,
    title: 'Real-time Market Data',
    description: 'Live prices and charts for all major markets'
  },
  {
    icon: Zap,
    title: 'Advanced Analytics',
    description: 'Powerful tools for technical and fundamental analysis'
  },
  {
    icon: Shield,
    title: 'Secure Platform',
    description: 'Bank-level security for all your data'
  },
  {
    icon: Users,
    title: 'Community Insights',
    description: 'Learn from top traders and analysts'
  },
  {
    icon: Clock,
    title: '24/7 Monitoring',
    description: 'Never miss market opportunities'
  },
  {
    icon: Headphones,
    title: 'Expert Support',
    description: 'Get help when you need it most'
  }
];

function PricingCard({ plan, isAnnual }) {
  const price = isAnnual ? plan.price * 10 : plan.price; // 2 months free for annual
  const savings = isAnnual ? plan.price * 2 : 0;

  return (
    <Card className={cn(
      "relative transition-all duration-200",
      plan.popular 
        ? "border-primary shadow-lg scale-105 bg-gradient-to-b from-primary/5 to-transparent" 
        : "hover:shadow-md"
    )}>
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground px-4 py-1">
            <Star className="w-3 h-3 mr-1" />
            Most Popular
          </Badge>
        </div>
      )}
      
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
        <div className="mt-4">
          <div className="flex items-baseline justify-center">
            <span className="text-4xl font-bold">
              ${price}
            </span>
            <span className="text-muted-foreground ml-1">
              /{isAnnual ? 'year' : 'month'}
            </span>
          </div>
          {isAnnual && savings > 0 && (
            <div className="text-sm text-green-500 font-medium mt-1">
              Save ${savings}/year
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Features */}
        <div className="space-y-3">
          {plan.features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="flex-shrink-0 w-5 h-5 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>
        
        {/* CTA Button */}
        <Button 
          className={cn(
            "w-full",
            plan.popular && "bg-primary hover:bg-primary/90"
          )}
          variant={plan.popular ? "default" : "outline"}
        >
          {plan.id === 'free' ? 'Get Started Free' : 'Start Free Trial'}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
        
        {plan.id !== 'free' && (
          <p className="text-xs text-center text-muted-foreground">
            14-day free trial • No credit card required
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function FeatureCard({ feature }) {
  const Icon = feature.icon;
  
  return (
    <Card className="text-center p-6 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="font-semibold mb-2">{feature.title}</h3>
      <p className="text-sm text-muted-foreground">{feature.description}</p>
    </Card>
  );
}

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <div className="p-6">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold mb-4">
          Choose Your Trading Plan
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Get access to professional trading tools and real-time market data. 
          Start with a free account or upgrade for advanced features.
        </p>
        
        {/* Billing Toggle */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          <span className={cn("text-sm", !isAnnual && "font-medium")}>
            Monthly
          </span>
          <Switch
            checked={isAnnual}
            onCheckedChange={setIsAnnual}
          />
          <span className={cn("text-sm", isAnnual && "font-medium")}>
            Annual
          </span>
          <Badge variant="secondary" className="ml-2">
            Save 20%
          </Badge>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
        {pricingPlans.map((plan) => (
          <PricingCard 
            key={plan.id} 
            plan={plan} 
            isAnnual={isAnnual}
          />
        ))}
      </div>

      {/* Features Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Everything You Need to Trade</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our platform provides all the tools and data you need to make informed trading decisions
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Can I switch plans anytime?</h3>
              <p className="text-muted-foreground">
                Yes, you can upgrade, downgrade, or cancel your subscription at any time. 
                Changes take effect immediately and your billing is prorated accordingly.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Is there a free trial?</h3>
              <p className="text-muted-foreground">
                We offer a 14-day free trial for all paid plans. No credit card required to start. 
                You can explore all premium features during your trial period.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
              <p className="text-muted-foreground">
                We accept all major credit cards, PayPal, and bank transfers for annual plans. 
                All payments are processed securely through our payment partners.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Can I cancel anytime?</h3>
              <p className="text-muted-foreground">
                Absolutely. There are no long-term contracts or cancellation fees. 
                You can cancel your subscription at any time from your account settings.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <div className="text-center p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl border border-primary/20">
        <h3 className="text-2xl font-bold mb-4">Ready to Start Trading?</h3>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Join thousands of traders who trust our platform for their market analysis and trading decisions.
        </p>
        <div className="flex justify-center space-x-4">
          <Button size="lg">
            Start Free Trial
          </Button>
          <Button variant="outline" size="lg">
            Contact Sales
          </Button>
        </div>
      </div>
    </div>
  );
}