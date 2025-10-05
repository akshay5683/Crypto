import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/mockData';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { 
  Search,
  Heart,
  MessageCircle,
  Eye,
  Plus,
  TrendingUp,
  Clock,
  Star,
  Filter
} from 'lucide-react';
import { cn } from '../lib/utils';

function IdeaCard({ post, featured = false }) {
  return (
    <Card className={cn(
      "hover:shadow-md transition-all cursor-pointer",
      featured && "border-primary/50 shadow-sm"
    )}>
      <div className={cn(
        "aspect-video relative overflow-hidden rounded-t-lg",
        featured ? "aspect-[2/1]" : "aspect-video"
      )}>
        <img 
          src={post.image} 
          alt={post.title}
          className="object-cover w-full h-full"
        />
        {featured && (
          <div className="absolute top-2 left-2">
            <Badge className="bg-primary text-primary-foreground">
              <Star className="w-3 h-3 mr-1" />
              Featured
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="p-4 space-y-4">
        {/* Author Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Avatar className="w-8 h-8">
              <AvatarImage src={post.avatar} />
              <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="text-sm font-medium">{post.author}</div>
              <div className="text-xs text-muted-foreground flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {new Date(post.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs">
            {post.category}
          </Badge>
        </div>

        {/* Title & Content */}
        <div>
          <h3 className={cn(
            "font-semibold mb-2 line-clamp-2",
            featured ? "text-lg" : "text-base"
          )}>
            {post.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {post.content}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Engagement Stats */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1 hover:text-red-500 transition-colors">
              <Heart className="w-4 h-4" />
              <span>{post.likes}</span>
            </div>
            <div className="flex items-center space-x-1 hover:text-primary transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span>{post.comments}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{Math.floor(Math.random() * 1000 + 500)}</span>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            Read More
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function IdeasPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = ['all', 'crypto', 'stocks', 'forex', 'commodities'];
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || post.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.likes - a.likes;
      case 'trending':
        return (b.likes + b.comments) - (a.likes + a.comments);
      case 'recent':
      default:
        return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  const featuredPost = blogPosts[0];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Trading Ideas</h1>
          <p className="text-muted-foreground">
            Share and discover trading insights from the community
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Share Idea
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="text"
            placeholder="Search ideas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Most Recent</SelectItem>
            <SelectItem value="popular">Most Liked</SelectItem>
            <SelectItem value="trending">Trending</SelectItem>
          </SelectContent>
        </Select>

        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="crypto">Crypto</SelectItem>
            <SelectItem value="stocks">Stocks</SelectItem>
            <SelectItem value="forex">Forex</SelectItem>
            <SelectItem value="commodities">Commodities</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Content */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Ideas</TabsTrigger>
          <TabsTrigger value="following">Following</TabsTrigger>
          <TabsTrigger value="trending">
            <TrendingUp className="w-4 h-4 mr-2" />
            Trending
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-8">
          {/* Featured Idea */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Featured Idea</h2>
            <div className="max-w-2xl">
              <Link to={`/ideas/${featuredPost.id}`}>
                <IdeaCard post={featuredPost} featured={true} />
              </Link>
            </div>
          </section>

          {/* All Ideas Grid */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Latest Ideas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedPosts.slice(1).map((post) => (
                <Link key={post.id} to={`/ideas/${post.id}`}>
                  <IdeaCard post={post} />
                </Link>
              ))}
            </div>
          </section>
        </TabsContent>

        <TabsContent value="following">
          <div className="text-center py-12">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-lg font-semibold mb-2">Follow traders to see their ideas</h3>
            <p className="text-muted-foreground mb-4">
              Discover and follow top traders to get their latest market insights
            </p>
            <Button>Explore Traders</Button>
          </div>
        </TabsContent>

        <TabsContent value="trending">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts
              .sort((a, b) => (b.likes + b.comments) - (a.likes + a.comments))
              .map((post) => (
                <Link key={post.id} to={`/ideas/${post.id}`}>
                  <IdeaCard post={post} />
                </Link>
              ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Call to Action */}
      <div className="mt-16 text-center p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl border border-primary/20">
        <h3 className="text-2xl font-semibold mb-4">Share Your Trading Insights</h3>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Join thousands of traders sharing their market analysis, chart setups, and trading strategies. 
          Build your reputation and help others make better trading decisions.
        </p>
        <div className="flex justify-center space-x-4">
          <Button size="lg">
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Idea
          </Button>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
}