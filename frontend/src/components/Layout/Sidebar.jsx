import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { useNavigationStore } from '../../store/useStore';
import { 
  Home, 
  TrendingUp, 
  BarChart3, 
  PenTool, 
  Calculator, 
  CreditCard, 
  Newspaper,
  Star,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '../ui/button';

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Markets', href: '/markets', icon: TrendingUp },
  { name: 'Charts', href: '/charts', icon: BarChart3 },
  { name: 'Ideas', href: '/ideas', icon: PenTool },
  { name: 'Tools', href: '/tools', icon: Calculator },
  { name: 'Pricing', href: '/pricing', icon: CreditCard },
  { name: 'News', href: '/news', icon: Newspaper },
  { name: 'Watchlist', href: '/watchlist', icon: Star },
];

export default function Sidebar() {
  const location = useLocation();
  const { sidebarOpen, toggleSidebar } = useNavigationStore();

  return (
    <div className={cn(
      'fixed left-0 top-0 z-40 h-full bg-background border-r border-border transition-all duration-300',
      sidebarOpen ? 'w-64' : 'w-16'
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {sidebarOpen && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold">TradingHub</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="shrink-0"
        >
          {sidebarOpen ? (
            <ChevronLeft className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent',
                !sidebarOpen && 'justify-center px-2'
              )}
              title={!sidebarOpen ? item.name : undefined}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {sidebarOpen && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="p-2 border-t border-border">
        <Link
          to="/settings"
          className={cn(
            'flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
            'text-muted-foreground hover:text-foreground hover:bg-accent',
            !sidebarOpen && 'justify-center px-2'
          )}
          title={!sidebarOpen ? 'Settings' : undefined}
        >
          <Settings className="w-5 h-5 shrink-0" />
          {sidebarOpen && <span>Settings</span>}
        </Link>
      </div>
    </div>
  );
}