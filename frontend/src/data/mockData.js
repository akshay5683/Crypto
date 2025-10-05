// Mock data for TradingView clone

// Market categories
export const marketCategories = [
  { id: 'crypto', name: 'Cryptocurrency', icon: '₿' },
  { id: 'stocks', name: 'Stocks', icon: '📈' },
  { id: 'forex', name: 'Forex', icon: '💱' },
  { id: 'indices', name: 'Indices', icon: '📊' },
  { id: 'etfs', name: 'ETFs', icon: '🏪' },
  { id: 'commodities', name: 'Commodities', icon: '🥇' }
];

// Trending assets for homepage
export const trendingAssets = [
  {
    symbol: 'BTC/USD',
    name: 'Bitcoin',
    price: 43567.89,
    change: 1234.56,
    changePercent: 2.92,
    volume: '24.8B',
    category: 'crypto'
  },
  {
    symbol: 'ETH/USD', 
    name: 'Ethereum',
    price: 2678.45,
    change: -45.23,
    changePercent: -1.66,
    volume: '12.4B',
    category: 'crypto'
  },
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 189.25,
    change: 3.47,
    changePercent: 1.87,
    volume: '45.2M',
    category: 'stocks'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 234.56,
    change: -8.90,
    changePercent: -3.65,
    volume: '52.1M',
    category: 'stocks'
  },
  {
    symbol: 'EUR/USD',
    name: 'Euro / US Dollar',
    price: 1.0876,
    change: 0.0023,
    changePercent: 0.21,
    volume: '187B',
    category: 'forex'
  }
];

// Market data by category
export const marketData = {
  crypto: [
    { symbol: 'BTC/USD', name: 'Bitcoin', price: 43567.89, change: 2.92, volume: '24.8B', marketCap: '852B' },
    { symbol: 'ETH/USD', name: 'Ethereum', price: 2678.45, change: -1.66, volume: '12.4B', marketCap: '322B' },
    { symbol: 'ADA/USD', name: 'Cardano', price: 0.487, change: 4.23, volume: '1.2B', marketCap: '17.2B' },
    { symbol: 'SOL/USD', name: 'Solana', price: 98.76, change: -2.15, volume: '2.8B', marketCap: '42.1B' },
    { symbol: 'DOT/USD', name: 'Polkadot', price: 6.34, change: 1.87, volume: '456M', marketCap: '8.9B' },
    { symbol: 'AVAX/USD', name: 'Avalanche', price: 23.45, change: 3.12, volume: '789M', marketCap: '9.8B' }
  ],
  stocks: [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 189.25, change: 1.87, volume: '45.2M', marketCap: '2.98T' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.90, change: -0.45, volume: '23.1M', marketCap: '2.81T' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 134.56, change: 2.34, volume: '28.7M', marketCap: '1.67T' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 143.21, change: -1.23, volume: '34.5M', marketCap: '1.49T' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 234.56, change: -3.65, volume: '52.1M', marketCap: '745B' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 498.76, change: 4.56, volume: '41.2M', marketCap: '1.23T' }
  ],
  forex: [
    { symbol: 'EUR/USD', name: 'Euro / US Dollar', price: 1.0876, change: 0.21, volume: '187B', spread: '0.1' },
    { symbol: 'GBP/USD', name: 'British Pound / USD', price: 1.2634, change: -0.15, volume: '134B', spread: '0.2' },
    { symbol: 'USD/JPY', name: 'US Dollar / Japanese Yen', price: 149.87, change: 0.34, volume: '156B', spread: '0.1' },
    { symbol: 'AUD/USD', name: 'Australian Dollar / USD', price: 0.6523, change: 0.67, volume: '89B', spread: '0.2' },
    { symbol: 'USD/CAD', name: 'US Dollar / Canadian Dollar', price: 1.3456, change: -0.23, volume: '67B', spread: '0.2' },
    { symbol: 'USD/CHF', name: 'US Dollar / Swiss Franc', price: 0.8987, change: 0.12, volume: '45B', spread: '0.2' }
  ],
  indices: [
    { symbol: 'SPX', name: 'S&P 500', price: 4567.89, change: 1.23, volume: '3.2B', points: '+56.78' },
    { symbol: 'DJI', name: 'Dow Jones', price: 35678.90, change: 0.87, volume: '2.1B', points: '+310.45' },
    { symbol: 'IXIC', name: 'NASDAQ', price: 14234.56, change: -0.45, volume: '4.5B', points: '-64.23' },
    { symbol: 'RUT', name: 'Russell 2000', price: 1987.65, change: 2.15, volume: '1.8B', points: '+42.78' },
    { symbol: 'VIX', name: 'Volatility Index', price: 16.34, change: -5.67, volume: '890M', points: '-0.98' },
    { symbol: 'DXY', name: 'US Dollar Index', price: 103.45, change: 0.34, volume: '567M', points: '+0.35' }
  ],
  etfs: [
    { symbol: 'SPY', name: 'SPDR S&P 500 ETF', price: 456.78, change: 1.23, volume: '45.6M', aum: '389B' },
    { symbol: 'QQQ', name: 'Invesco QQQ Trust', price: 378.90, change: -0.67, volume: '32.1M', aum: '198B' },
    { symbol: 'VTI', name: 'Vanguard Total Stock Market', price: 234.56, change: 0.98, volume: '12.3M', aum: '1.3T' },
    { symbol: 'IWM', name: 'iShares Russell 2000', price: 198.76, change: 2.15, volume: '18.7M', aum: '67B' },
    { symbol: 'EFA', name: 'iShares MSCI EAFE', price: 76.54, change: -0.23, volume: '8.9M', aum: '89B' },
    { symbol: 'GLD', name: 'SPDR Gold Shares', price: 189.23, change: 0.45, volume: '6.7M', aum: '56B' }
  ],
  commodities: [
    { symbol: 'GOLD', name: 'Gold', price: 2034.56, change: 0.67, volume: '234M', unit: '/oz' },
    { symbol: 'SILVER', name: 'Silver', price: 24.78, change: 1.23, volume: '189M', unit: '/oz' },
    { symbol: 'WTI', name: 'Crude Oil WTI', price: 78.90, change: -2.15, volume: '567M', unit: '/bbl' },
    { symbol: 'BRENT', name: 'Brent Crude', price: 82.34, change: -1.87, volume: '445M', unit: '/bbl' },
    { symbol: 'NATGAS', name: 'Natural Gas', price: 3.45, change: 3.12, volume: '234M', unit: '/MMBtu' },
    { symbol: 'COPPER', name: 'Copper', price: 3.87, change: 0.78, volume: '123M', unit: '/lb' }
  ]
};

// Blog posts / trading ideas
export const blogPosts = [
  {
    id: 1,
    title: 'Bitcoin Bull Run: Technical Analysis Suggests $50K Target',
    author: 'CryptoAnalyst',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=crypto',
    content: 'Bitcoin has broken above key resistance levels, showing strong momentum...',
    tags: ['BTC', 'Technical Analysis', 'Bullish'],
    likes: 234,
    comments: 45,
    createdAt: '2024-01-15T10:30:00Z',
    image: 'https://images.unsplash.com/photo-1605792657660-596af9009e82?w=400',
    category: 'crypto'
  },
  {
    id: 2,
    title: 'Apple Stock: Earnings Beat Expected, Price Target Raised',
    author: 'StockTrader',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=stock',
    content: 'Apple reported better than expected Q4 earnings with strong iPhone sales...',
    tags: ['AAPL', 'Earnings', 'Technology'],
    likes: 189,
    comments: 32,
    createdAt: '2024-01-14T15:45:00Z',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400',
    category: 'stocks'
  },
  {
    id: 3,
    title: 'EUR/USD: Fed Policy Shift Could Drive Pair Higher',
    author: 'ForexMaster',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=forex',
    content: 'The Federal Reserve signals a potential pause in rate hikes...',
    tags: ['EUR/USD', 'Fed Policy', 'Forex'],
    likes: 156,
    comments: 28,
    createdAt: '2024-01-13T09:15:00Z',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400',
    category: 'forex'
  },
  {
    id: 4,
    title: 'Gold Shines: Inflation Concerns Drive Safe Haven Demand',
    author: 'GoldBug',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=gold',
    content: 'Rising inflation expectations boost gold prices to new highs...',
    tags: ['Gold', 'Inflation', 'Commodities'],
    likes: 203,
    comments: 38,
    createdAt: '2024-01-12T14:20:00Z',
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400',
    category: 'commodities'
  }
];

// News articles
export const newsArticles = [
  {
    id: 1,
    headline: 'Federal Reserve Signals Potential Rate Cuts in 2024',
    source: 'Financial Times',
    url: '#',
    publishedAt: '2024-01-15T12:00:00Z',
    category: 'economics',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=300'
  },
  {
    id: 2,
    headline: 'Bitcoin ETF Approval Drives Cryptocurrency Rally',
    source: 'CryptoNews',
    url: '#',
    publishedAt: '2024-01-15T10:30:00Z',
    category: 'crypto',
    image: 'https://images.unsplash.com/photo-1605792657660-596af9009e82?w=300'
  },
  {
    id: 3,
    headline: 'Tech Stocks Surge on AI Optimism',
    source: 'Tech Daily',
    url: '#',
    publishedAt: '2024-01-14T16:45:00Z',
    category: 'technology',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300'
  }
];

// Chart data for lightweight-charts
export const generateChartData = (basePrice, days = 30) => {
  const data = [];
  let price = basePrice;
  const now = new Date();
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Generate realistic price movement
    const change = (Math.random() - 0.5) * 0.05 * price;
    price += change;
    
    const high = price + Math.random() * 0.02 * price;
    const low = price - Math.random() * 0.02 * price;
    const open = i === days ? basePrice : data[data.length - 1]?.close || price;
    
    data.push({
      time: date.getTime() / 1000,
      open: open,
      high: Math.max(open, high, price),
      low: Math.min(open, low, price),
      close: price
    });
  }
  
  return data;
};

// User data
export const currentUser = {
  id: 1,
  name: 'John Trader',
  email: 'john@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
  plan: 'pro',
  joinDate: '2023-06-15T10:00:00Z'
};

// Subscription plans
export const pricingPlans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'month',
    features: [
      'Basic market data',
      'Limited chart tools',
      'Community access',
      'Basic portfolio tracking'
    ],
    popular: false
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29,
    period: 'month',
    features: [
      'Real-time market data',
      'Advanced charting tools',
      'Technical indicators',
      'Portfolio analytics',
      'Price alerts',
      'Priority support'
    ],
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    period: 'month',
    features: [
      'Everything in Pro',
      'API access',
      'Custom indicators',
      'Advanced analytics',
      'Team collaboration',
      'Dedicated support'
    ],
    popular: false
  }
];

// Watchlist
export const watchlist = [
  { symbol: 'BTC/USD', price: 43567.89, change: 2.92 },
  { symbol: 'AAPL', price: 189.25, change: 1.87 },
  { symbol: 'EUR/USD', price: 1.0876, change: 0.21 },
  { symbol: 'GOLD', price: 2034.56, change: 0.67 }
];