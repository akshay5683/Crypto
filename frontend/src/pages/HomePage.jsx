import React from 'react';
import { Link } from 'react-router-dom';
import { trendingAssets, blogPosts, newsArticles } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  Eye, 
  MessageCircle,
  Heart,
  Clock
} from 'lucide-react';
import { cn } from '../lib/utils';

function PriceCard({ asset }) {
  const isPositive = asset.changePercent >= 0;
  
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h3 className="font-semibold text-sm">{asset.symbol}</h3>
            <p className="text-xs text-muted-foreground">{asset.name}</p>
          </div>
          <div className={cn(
            "flex items-center p-1 rounded",
            isPositive ? "text-green-500 bg-green-50 dark:bg-green-950" : "text-red-500 bg-red-50 dark:bg-red-950"
          )}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="text-lg font-bold">
            ${asset.price.toLocaleString()}
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <span className={cn(
              "font-medium",
              isPositive ? "text-green-500" : "text-red-500"
            )}>
              {isPositive ? '+' : ''}{asset.change.toFixed(2)}
            </span>
            <span className={cn(
              "font-medium",
              isPositive ? "text-green-500" : "text-red-500"
            )}>
              ({isPositive ? '+' : ''}{asset.changePercent.toFixed(2)}%)
            </span>
          </div>
          <div className="text-xs text-muted-foreground">
            Vol: {asset.volume}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function BlogCard({ post }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="aspect-video relative overflow-hidden rounded-t-lg">
        <img 
          src={post.image} 
          alt={post.title}
          className="object-cover w-full h-full"
        />
      </div>
      <CardContent className="p-4">
        <div className="flex items-center space-x-2 mb-2">
          <Avatar className="w-6 h-6">
            <AvatarImage src={post.avatar} />
            <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">{post.author}</span>
          <span className="text-xs text-muted-foreground">•</span>
          <span className="text-xs text-muted-foreground">
            {new Date(post.createdAt).toLocaleDateString()}
          </span>
        </div>
        
        <h3 className="font-semibold text-sm mb-2 line-clamp-2">{post.title}</h3>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{post.content}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Heart className="w-3 h-3" />
              <span>{post.likes}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle className="w-3 h-3" />
              <span>{post.comments}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1">
            {post.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function NewsCard({ article }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex space-x-3">
          <img 
            src={article.image} 
            alt={article.headline}
            className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm mb-1 line-clamp-2">{article.headline}</h3>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <span>{article.source}</span>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  return (
    <div className="p-6 space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-border">
        <div className="p-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">
              Trade Smarter with 
              <span className="text-primary"> Real-Time Insights</span>
            </h1>
            <p className="text-muted-foreground text-lg mb-6">
              Access live market data, share trading ideas, and use powerful tools to make informed investment decisions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/markets">
                <Button size="lg">
                  Explore Markets
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/charts">
                <Button variant="outline" size="lg">
                  View Charts
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Assets */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Trending Now</h2>
            <p className="text-muted-foreground">Most active markets today</p>
          </div>
          <Link to="/markets">
            <Button variant="outline">
              View All Markets
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {trendingAssets.map((asset) => (
            <Link key={asset.symbol} to={`/charts?symbol=${asset.symbol}`}>
              <PriceCard asset={asset} />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Ideas */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Featured Ideas</h2>
            <p className="text-muted-foreground">Top trading insights from the community</p>
          </div>
          <Link to="/ideas">
            <Button variant="outline">
              View All Ideas
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {blogPosts.slice(0, 4).map((post) => (
            <Link key={post.id} to={`/ideas/${post.id}`}>
              <BlogCard post={post} />
            </Link>
          ))}
        </div>
      </section>

      {/* Market News */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Market News</h2>
            <p className="text-muted-foreground">Latest financial news and updates</p>
          </div>
          <Link to="/news">
            <Button variant="outline">
              View All News
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {newsArticles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 to-primary/20 border border-border">
        <div className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Trading?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of traders using our platform to make smarter investment decisions with real-time data and powerful analytics.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/register">
              <Button size="lg">
                Get Started Free
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="outline" size="lg">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}