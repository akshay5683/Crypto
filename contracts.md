# TradingHub Frontend-Backend Integration Contracts

## Overview
This document defines the integration contracts between the TradingHub frontend (React) and backend (FastAPI) components.

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration  
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user profile

### Market Data
- `GET /api/markets` - Get all market categories
- `GET /api/markets/{category}` - Get market data by category (crypto, stocks, forex, etc.)
- `GET /api/assets/{symbol}` - Get specific asset details
- `GET /api/assets/{symbol}/chart` - Get chart data for asset

### Trading Ideas/Blog
- `GET /api/ideas` - Get all trading ideas/posts
- `POST /api/ideas` - Create new trading idea
- `GET /api/ideas/{id}` - Get specific trading idea
- `PUT /api/ideas/{id}` - Update trading idea
- `DELETE /api/ideas/{id}` - Delete trading idea
- `POST /api/ideas/{id}/like` - Like/unlike a trading idea
- `POST /api/ideas/{id}/comment` - Add comment to trading idea

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/watchlist` - Get user's watchlist
- `POST /api/users/watchlist` - Add asset to watchlist
- `DELETE /api/users/watchlist/{symbol}` - Remove from watchlist

### Subscription/Pricing
- `GET /api/plans` - Get subscription plans
- `POST /api/subscriptions/create` - Create subscription
- `POST /api/subscriptions/cancel` - Cancel subscription

## Data Models

### User
```javascript
{
  id: string,
  name: string,
  email: string,
  avatar: string,
  plan: 'free' | 'pro' | 'enterprise',
  createdAt: string,
  updatedAt: string
}
```

### Asset
```javascript
{
  symbol: string,
  name: string,
  price: number,
  change: number,
  changePercent: number,
  volume: string,
  marketCap?: string,
  category: string
}
```

### Trading Idea
```javascript
{
  id: string,
  title: string,
  content: string,
  authorId: string,
  author: {
    name: string,
    avatar: string
  },
  tags: string[],
  likes: number,
  comments: number,
  category: string,
  image?: string,
  createdAt: string,
  updatedAt: string
}
```

### Chart Data
```javascript
{
  symbol: string,
  timeframe: string,
  data: [
    {
      time: number, // Unix timestamp
      open: number,
      high: number,
      low: number,
      close: number,
      volume?: number
    }
  ]
}
```

## Mock Data Migration

The following mock data from `src/data/mockData.js` will be replaced with real API calls:

### Currently Mocked:
1. **Market Data**: `trendingAssets`, `marketData` - Replace with `/api/markets` endpoints
2. **Blog Posts**: `blogPosts` - Replace with `/api/ideas` endpoints  
3. **News**: `newsArticles` - Replace with `/api/news` endpoints
4. **User Data**: `currentUser` - Replace with `/api/auth/me` endpoint
5. **Chart Data**: `generateChartData()` - Replace with `/api/assets/{symbol}/chart`
6. **Watchlist**: `watchlist` - Replace with `/api/users/watchlist`

### Integration Steps:

1. **Authentication Flow**: 
   - Replace mock login in `LoginPage.jsx` with actual API calls
   - Implement JWT token storage and refresh logic
   - Add protected route authentication checks

2. **Market Data**:
   - Replace static data in `HomePage.jsx` and `MarketsPage.jsx` 
   - Implement real-time data fetching with WebSocket or polling
   - Add error handling and loading states

3. **Charts Integration**:
   - Connect `ChartsPage.jsx` to real chart data API
   - Implement timeframe switching functionality
   - Add technical indicators calculation

4. **Blog/Ideas System**:
   - Connect `IdeasPage.jsx` to backend CRUD operations
   - Implement file upload for post images
   - Add rich text editor for post content

5. **User Features**:
   - Implement watchlist management
   - Add user profile management
   - Implement subscription handling

## Error Handling

All API calls should include proper error handling:
- Network errors
- Authentication failures (401)
- Authorization errors (403) 
- Validation errors (400)
- Server errors (500)

## Loading States

Implement loading indicators for:
- Market data fetching
- Chart rendering
- Post creation/editing
- Authentication processes
- Page navigation

## Caching Strategy

- Market data: Cache for 30 seconds
- Chart data: Cache for 1 minute  
- User profile: Cache until update
- Static content: Cache for 24 hours

## Real-time Updates

For live market data:
- WebSocket connection for real-time price updates
- Automatic reconnection on connection loss
- Efficient data streaming to minimize bandwidth

This contract ensures seamless integration between frontend and backend while maintaining the existing user experience.