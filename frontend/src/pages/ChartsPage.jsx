import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { createChart } from 'lightweight-charts';
import { generateChartData, trendingAssets } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  CandlestickChart,
  LineChart,
  Activity,
  Volume2,
  Plus,
  Settings
} from 'lucide-react';
import { cn } from '../lib/utils';

const timeframes = [
  { id: '1m', label: '1M' },
  { id: '5m', label: '5M' },
  { id: '15m', label: '15M' },
  { id: '1h', label: '1H' },
  { id: '4h', label: '4H' },
  { id: '1d', label: '1D' },
  { id: '1w', label: '1W' }
];

const chartTypes = [
  { id: 'candlestick', label: 'Candlestick', icon: CandlestickChart },
  { id: 'line', label: 'Line', icon: LineChart },
  { id: 'bar', label: 'Bar', icon: BarChart3 }
];

const indicators = [
  { id: 'sma', label: 'SMA (20)', color: '#2196F3' },
  { id: 'ema', label: 'EMA (20)', color: '#FF9800' },
  { id: 'rsi', label: 'RSI (14)', color: '#9C27B0' },
  { id: 'macd', label: 'MACD', color: '#4CAF50' }
];

export default function ChartsPage() {
  const [searchParams] = useSearchParams();
  const chartContainerRef = useRef();
  const chartRef = useRef();
  const [selectedSymbol, setSelectedSymbol] = useState(searchParams.get('symbol') || 'BTC/USD');
  const [timeframe, setTimeframe] = useState('1d');
  const [chartType, setChartType] = useState('candlestick');
  const [activeIndicators, setActiveIndicators] = useState([]);

  const currentAsset = trendingAssets.find(asset => asset.symbol === selectedSymbol) || trendingAssets[0];
  const isPositive = currentAsset.changePercent >= 0;

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Create chart
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 500,
      layout: {
        backgroundColor: 'transparent',
        textColor: '#d1d5db',
      },
      grid: {
        vertLines: {
          color: 'rgba(42, 46, 57, 0.5)',
        },
        horzLines: {
          color: 'rgba(42, 46, 57, 0.5)',
        },
      },
      rightPriceScale: {
        borderColor: 'rgba(197, 203, 206, 0.4)',
      },
      timeScale: {
        borderColor: 'rgba(197, 203, 206, 0.4)',
        timeVisible: true,
        secondsVisible: false,
      },
    });

    // Add main series
    let mainSeries;
    if (chartType === 'candlestick') {
      mainSeries = chart.addCandlestickSeries({
        upColor: '#4ade80',
        downColor: '#f87171',
        borderDownColor: '#f87171',
        borderUpColor: '#4ade80',
        wickDownColor: '#f87171',
        wickUpColor: '#4ade80',
      });
    } else if (chartType === 'line') {
      mainSeries = chart.addLineSeries({
        color: '#2563eb',
        lineWidth: 2,
      });
    } else {
      mainSeries = chart.addHistogramSeries({
        color: '#2563eb',
      });
    }

    // Generate and set chart data
    const chartData = generateChartData(currentAsset.price);
    
    if (chartType === 'line') {
      const lineData = chartData.map(item => ({
        time: item.time,
        value: item.close
      }));
      mainSeries.setData(lineData);
    } else {
      mainSeries.setData(chartData);
    }

    // Add indicators
    activeIndicators.forEach(indicatorId => {
      const indicator = indicators.find(ind => ind.id === indicatorId);
      if (indicator) {
        const indicatorSeries = chart.addLineSeries({
          color: indicator.color,
          lineWidth: 1,
          priceScaleId: indicatorId === 'rsi' ? 'right' : 'left'
        });
        
        // Generate indicator data (simplified)
        const indicatorData = chartData.map(item => ({
          time: item.time,
          value: item.close * (0.98 + Math.random() * 0.04) // Mock indicator values
        }));
        
        indicatorSeries.setData(indicatorData);
      }
    });

    chart.timeScale().fitContent();
    chartRef.current = chart;

    // Handle resize
    const handleResize = () => {
      chart.applyOptions({ 
        width: chartContainerRef.current.clientWidth 
      });
    };
    
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [selectedSymbol, timeframe, chartType, activeIndicators, currentAsset]);

  const toggleIndicator = (indicatorId) => {
    setActiveIndicators(prev => 
      prev.includes(indicatorId) 
        ? prev.filter(id => id !== indicatorId)
        : [...prev, indicatorId]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="p-6 border-b border-border bg-background">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
          {/* Symbol Info */}
          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {trendingAssets.map((asset) => (
                  <SelectItem key={asset.symbol} value={asset.symbol}>
                    {asset.symbol}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <div className="flex items-center space-x-2">
              <span className="text-xl sm:text-2xl font-bold font-mono">
                ${currentAsset.price.toLocaleString()}
              </span>
              <div className={cn(
                "flex items-center space-x-1 px-2 py-1 rounded text-sm font-medium",
                isPositive ? "text-green-500 bg-green-50 dark:bg-green-950" : "text-red-500 bg-red-50 dark:bg-red-950"
              )}>
                {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                <span>{isPositive ? '+' : ''}{currentAsset.change.toFixed(2)}</span>
                <span>({isPositive ? '+' : ''}{currentAsset.changePercent.toFixed(2)}%)</span>
              </div>
            </div>
          </div>

          {/* Chart Controls */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
            {/* Timeframes */}
            <div className="flex items-center space-x-1 bg-muted rounded-lg p-1 overflow-x-auto">
              {timeframes.map((tf) => (
                <Button
                  key={tf.id}
                  variant={timeframe === tf.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setTimeframe(tf.id)}
                  className="h-7 px-3 whitespace-nowrap"
                >
                  {tf.label}
                </Button>
              ))}
            </div>

            {/* Chart Types */}
            <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
              {chartTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <Button
                    key={type.id}
                    variant={chartType === type.id ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setChartType(type.id)}
                    className="h-7 px-3"
                  >
                    <Icon className="w-4 h-4" />
                  </Button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Indicators Row */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-border">
          <span className="text-sm text-muted-foreground">Indicators:</span>
          {indicators.map((indicator) => (
            <Button
              key={indicator.id}
              variant={activeIndicators.includes(indicator.id) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleIndicator(indicator.id)}
              className="h-7"
            >
              {indicator.label}
            </Button>
          ))}
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Study
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col xl:flex-row">
        {/* Chart Container */}
        <div className="flex-1 p-6">
          <Card>
            <CardContent className="p-6">
              <div ref={chartContainerRef} className="w-full h-[600px]" />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="xl:w-80 border-t xl:border-t-0 xl:border-l border-border p-6 space-y-6">
          {/* Asset Details */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Market Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Volume</span>
                <span className="font-mono">{currentAsset.volume}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">High (24h)</span>
                <span className="font-mono">${(currentAsset.price * 1.05).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Low (24h)</span>
                <span className="font-mono">${(currentAsset.price * 0.95).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Category</span>
                <Badge variant="secondary">{currentAsset.category}</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Active Indicators */}
          {activeIndicators.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Active Indicators</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {activeIndicators.map(indicatorId => {
                  const indicator = indicators.find(ind => ind.id === indicatorId);
                  return (
                    <div key={indicatorId} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: indicator.color }}
                        />
                        <span>{indicator.label}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleIndicator(indicatorId)}
                        className="h-6 px-2"
                      >
                        ×
                      </Button>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          )}

          {/* Trading Tools */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" size="sm">
                Add to Watchlist
              </Button>
              <Button variant="outline" className="w-full" size="sm">
                Set Price Alert
              </Button>
              <Button variant="outline" className="w-full" size="sm">
                Share Analysis
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}