import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Calculator, 
  PieChart, 
  TrendingUp,
  DollarSign,
  Percent,
  Target,
  AlertTriangle,
  BarChart3,
  Zap
} from 'lucide-react';

function ROICalculator() {
  const [investment, setInvestment] = useState('');
  const [finalValue, setFinalValue] = useState('');
  const [result, setResult] = useState(null);

  const calculateROI = () => {
    const initial = parseFloat(investment);
    const final = parseFloat(finalValue);
    
    if (initial && final) {
      const roi = ((final - initial) / initial) * 100;
      const profit = final - initial;
      
      setResult({
        roi: roi.toFixed(2),
        profit: profit.toFixed(2),
        isPositive: profit >= 0
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Percent className="w-5 h-5 text-primary" />
          <span>ROI Calculator</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="investment">Initial Investment ($)</Label>
            <Input
              id="investment"
              type="number"
              placeholder="10000"
              value={investment}
              onChange={(e) => setInvestment(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="finalValue">Final Value ($)</Label>
            <Input
              id="finalValue"
              type="number"
              placeholder="12000"
              value={finalValue}
              onChange={(e) => setFinalValue(e.target.value)}
            />
          </div>
        </div>
        
        <Button onClick={calculateROI} className="w-full">
          Calculate ROI
        </Button>
        
        {result && (
          <div className="p-4 rounded-lg bg-muted space-y-2">
            <div className="flex justify-between">
              <span>ROI:</span>
              <Badge variant={result.isPositive ? "default" : "destructive"}>
                {result.isPositive ? '+' : ''}{result.roi}%
              </Badge>
            </div>
            <div className="flex justify-between">
              <span>Profit/Loss:</span>
              <span className={result.isPositive ? "text-green-500" : "text-red-500"}>
                ${result.isPositive ? '+' : ''}{result.profit}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PositionSizeCalculator() {
  const [accountSize, setAccountSize] = useState('');
  const [riskPercent, setRiskPercent] = useState('2');
  const [entryPrice, setEntryPrice] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [result, setResult] = useState(null);

  const calculatePosition = () => {
    const account = parseFloat(accountSize);
    const risk = parseFloat(riskPercent);
    const entry = parseFloat(entryPrice);
    const stop = parseFloat(stopLoss);
    
    if (account && risk && entry && stop) {
      const riskAmount = (account * risk) / 100;
      const riskPerShare = Math.abs(entry - stop);
      const shares = riskAmount / riskPerShare;
      const positionValue = shares * entry;
      
      setResult({
        riskAmount: riskAmount.toFixed(2),
        shares: Math.floor(shares),
        positionValue: positionValue.toFixed(2),
        riskPerShare: riskPerShare.toFixed(2)
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Target className="w-5 h-5 text-primary" />
          <span>Position Size Calculator</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="accountSize">Account Size ($)</Label>
            <Input
              id="accountSize"
              type="number"
              placeholder="10000"
              value={accountSize}
              onChange={(e) => setAccountSize(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="riskPercent">Risk Per Trade (%)</Label>
            <Select value={riskPercent} onValueChange={setRiskPercent}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1%</SelectItem>
                <SelectItem value="2">2%</SelectItem>
                <SelectItem value="3">3%</SelectItem>
                <SelectItem value="5">5%</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="entryPrice">Entry Price ($)</Label>
            <Input
              id="entryPrice"
              type="number"
              placeholder="100"
              value={entryPrice}
              onChange={(e) => setEntryPrice(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="stopLoss">Stop Loss ($)</Label>
            <Input
              id="stopLoss"
              type="number"
              placeholder="95"
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
            />
          </div>
        </div>
        
        <Button onClick={calculatePosition} className="w-full">
          Calculate Position Size
        </Button>
        
        {result && (
          <div className="p-4 rounded-lg bg-muted space-y-2">
            <div className="flex justify-between">
              <span>Risk Amount:</span>
              <span className="font-mono">${result.riskAmount}</span>
            </div>
            <div className="flex justify-between">
              <span>Shares to Buy:</span>
              <span className="font-mono">{result.shares}</span>
            </div>
            <div className="flex justify-between">
              <span>Position Value:</span>
              <span className="font-mono">${result.positionValue}</span>
            </div>
            <div className="flex justify-between">
              <span>Risk per Share:</span>
              <span className="font-mono">${result.riskPerShare}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [time, setTime] = useState('');
  const [compound, setCompound] = useState('12');
  const [result, setResult] = useState(null);

  const calculateCompound = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(time);
    const n = parseFloat(compound);
    
    if (p && r && t && n) {
      const amount = p * Math.pow((1 + r / n), n * t);
      const interest = amount - p;
      
      setResult({
        finalAmount: amount.toFixed(2),
        totalInterest: interest.toFixed(2)
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          <span>Compound Interest Calculator</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="principal">Principal Amount ($)</Label>
            <Input
              id="principal"
              type="number"
              placeholder="1000"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rate">Annual Interest Rate (%)</Label>
            <Input
              id="rate"
              type="number"
              placeholder="7"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="time">Time Period (Years)</Label>
            <Input
              id="time"
              type="number"
              placeholder="5"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="compound">Compound Frequency</Label>
            <Select value={compound} onValueChange={setCompound}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Annually</SelectItem>
                <SelectItem value="4">Quarterly</SelectItem>
                <SelectItem value="12">Monthly</SelectItem>
                <SelectItem value="365">Daily</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Button onClick={calculateCompound} className="w-full">
          Calculate Compound Interest
        </Button>
        
        {result && (
          <div className="p-4 rounded-lg bg-muted space-y-2">
            <div className="flex justify-between">
              <span>Final Amount:</span>
              <span className="font-mono font-bold">${result.finalAmount}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Interest:</span>
              <span className="font-mono text-green-500">${result.totalInterest}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PipCalculator() {
  const [accountCurrency, setAccountCurrency] = useState('USD');
  const [tradePair, setTradePair] = useState('EUR/USD');
  const [positionSize, setPositionSize] = useState('');
  const [pipMovement, setPipMovement] = useState('');
  const [result, setResult] = useState(null);

  const calculatePipValue = () => {
    const size = parseFloat(positionSize);
    const pips = parseFloat(pipMovement);
    
    if (size && pips) {
      // Simplified pip calculation (assuming standard lot = 100,000 units)
      const pipValue = (0.0001 * size * 10); // Standard pip value calculation
      const profit = pipValue * pips;
      
      setResult({
        pipValue: pipValue.toFixed(2),
        profit: profit.toFixed(2),
        isPositive: profit >= 0
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <DollarSign className="w-5 h-5 text-primary" />
          <span>Pip Calculator</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="tradePair">Currency Pair</Label>
            <Select value={tradePair} onValueChange={setTradePair}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="EUR/USD">EUR/USD</SelectItem>
                <SelectItem value="GBP/USD">GBP/USD</SelectItem>
                <SelectItem value="USD/JPY">USD/JPY</SelectItem>
                <SelectItem value="AUD/USD">AUD/USD</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="accountCurrency">Account Currency</Label>
            <Select value={accountCurrency} onValueChange={setAccountCurrency}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="EUR">EUR</SelectItem>
                <SelectItem value="GBP">GBP</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="positionSize">Position Size (Lots)</Label>
            <Input
              id="positionSize"
              type="number"
              placeholder="1"
              value={positionSize}
              onChange={(e) => setPositionSize(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pipMovement">Pip Movement</Label>
            <Input
              id="pipMovement"
              type="number"
              placeholder="10"
              value={pipMovement}
              onChange={(e) => setPipMovement(e.target.value)}
            />
          </div>
        </div>
        
        <Button onClick={calculatePipValue} className="w-full">
          Calculate Pip Value
        </Button>
        
        {result && (
          <div className="p-4 rounded-lg bg-muted space-y-2">
            <div className="flex justify-between">
              <span>Pip Value:</span>
              <span className="font-mono">${result.pipValue}</span>
            </div>
            <div className="flex justify-between">
              <span>Profit/Loss:</span>
              <span className={`font-mono ${result.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                ${result.isPositive ? '+' : ''}{result.profit}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function ToolsPage() {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Trading Tools</h1>
        <p className="text-muted-foreground">
          Professional calculators and tools to help you make better trading decisions
        </p>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ROICalculator />
        <PositionSizeCalculator />
        <CompoundInterestCalculator />
        <PipCalculator />
      </div>

      {/* Additional Tools */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6 text-center">
            <BarChart3 className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Technical Analysis</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Advanced charting tools and indicators
            </p>
            <Badge variant="secondary">Coming Soon</Badge>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Risk Assessment</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Portfolio risk analysis tools
            </p>
            <Badge variant="secondary">Coming Soon</Badge>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6 text-center">
            <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Auto Trading</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Automated trading strategies
            </p>
            <Badge variant="secondary">Pro Plan</Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}