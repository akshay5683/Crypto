import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { marketCategories, marketData } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  Search,
  Star,
  BarChart3,
  Eye
} from 'lucide-react';
import { cn } from '../lib/utils';

function MarketTable({ data, category }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredData = data.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getExtraColumn = (item, category) => {
    switch (category) {
      case 'crypto':
        return { label: 'Market Cap', value: item.marketCap };
      case 'stocks':
        return { label: 'Market Cap', value: item.marketCap };
      case 'forex':
        return { label: 'Spread', value: item.spread };
      case 'indices':
        return { label: 'Points', value: item.points };
      case 'etfs':
        return { label: 'AUM', value: item.aum };
      case 'commodities':
        return { label: 'Unit', value: item.unit };
      default:
        return { label: 'Volume', value: item.volume };
    }
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
          placeholder="Search symbols..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 font-medium">Symbol</th>
                <th className="text-left p-4 font-medium">Price</th>
                <th className="text-left p-4 font-medium">Change</th>
                <th className="text-left p-4 font-medium">Volume</th>
                <th className="text-left p-4 font-medium">
                  {getExtraColumn(filteredData[0] || {}, category).label}
                </th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => {
                const isPositive = item.change >= 0;
                const extraColumn = getExtraColumn(item, category);
                
                return (
                  <tr 
                    key={item.symbol}
                    className="border-t border-border hover:bg-muted/30 transition-colors"
                  >
                    <td className="p-4">
                      <div>
                        <div className="font-medium">{item.symbol}</div>
                        <div className="text-sm text-muted-foreground">{item.name}</div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-mono font-medium">
                        ${item.price.toLocaleString()}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className={cn(
                        "flex items-center space-x-1",
                        isPositive ? "text-green-500" : "text-red-500"
                      )}>
                        {isPositive ? 
                          <TrendingUp className="w-3 h-3" /> : 
                          <TrendingDown className="w-3 h-3" />
                        }
                        <span className="font-medium">
                          {isPositive ? '+' : ''}{item.change.toFixed(2)}%
                        </span>
                      </div>
                    </td>
                    <td className="p-4 font-mono text-sm">
                      {item.volume}
                    </td>
                    <td className="p-4 font-mono text-sm">
                      {extraColumn.value}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                        >
                          <Star className="w-4 h-4" />
                        </Button>
                        <Link to={`/charts?symbol=${item.symbol}`}>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <BarChart3 className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function MarketsPage() {
  const [activeCategory, setActiveCategory] = useState('crypto');

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Markets</h1>
        <p className="text-muted-foreground">
          Real-time market data across all major asset classes
        </p>
      </div>

      {/* Market Categories */}
      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList className="grid w-full grid-cols-6 mb-8">
          {marketCategories.map((category) => (
            <TabsTrigger 
              key={category.id} 
              value={category.id}
              className="flex items-center space-x-2"
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {marketCategories.map((category) => (
          <TabsContent key={category.id} value={category.id}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span>{category.icon}</span>
                  <span>{category.name}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <MarketTable 
                  data={marketData[category.id] || []} 
                  category={category.id}
                />
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Market Cap</p>
                <p className="text-2xl font-bold">$2.47T</p>
                <p className="text-sm text-green-500 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +2.34% (24h)
                </p>
              </div>
              <div className="text-3xl">🌍</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">24h Volume</p>
                <p className="text-2xl font-bold">$89.5B</p>
                <p className="text-sm text-red-500 flex items-center mt-1">
                  <TrendingDown className="w-3 h-3 mr-1" />
                  -1.23% (24h)
                </p>
              </div>
              <div className="text-3xl">📊</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Traders</p>
                <p className="text-2xl font-bold">45.2K</p>
                <p className="text-sm text-green-500 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +5.67% (24h)
                </p>
              </div>
              <div className="text-3xl">👥</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}