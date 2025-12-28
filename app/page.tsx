import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PiggyBank, TrendingUp, LineChart, Bitcoin, ArrowRight } from 'lucide-react';

const assetTypes = [
  {
    name: 'Savings Account',
    href: '/savings',
    icon: PiggyBank,
    description: 'Low risk, stable returns. Perfect for emergency funds.',
    color: 'emerald',
    risk: 'Low',
  },
  {
    name: 'Bonds',
    href: '/bonds',
    icon: TrendingUp,
    description: 'Fixed income with predictable returns.',
    color: 'blue',
    risk: 'Low',
  },
  {
    name: 'Index Funds',
    href: '/index-funds',
    icon: LineChart,
    description: 'Diversified equity investments with moderate risk.',
    color: 'violet',
    risk: 'Medium',
  },
  {
    name: 'Cryptocurrency',
    href: '/crypto',
    icon: Bitcoin,
    description: 'High risk, high potential returns.',
    color: 'orange',
    risk: 'Very High',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            Personal Finance Risk Dashboard
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Analyze and compare investment returns across different asset types.
            Enter your savings amount and see real-time projections based on historical data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {assetTypes.map((asset, index) => {
            const Icon = asset.icon;
            return (
              <Link
                key={asset.name}
                href={asset.href}
                className="group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="h-full transition-all hover:shadow-xl hover:scale-105 cursor-pointer animate-slide-up">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Icon className={`h-10 w-10 text-${asset.color}-600 dark:text-${asset.color}-400`} />
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-${asset.color}-100 dark:bg-${asset.color}-950/30 text-${asset.color}-700 dark:text-${asset.color}-300`}>
                        {asset.risk} Risk
                      </span>
                    </div>
                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                      {asset.name}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {asset.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                      View Dashboard
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">1</div>
                <h3 className="font-semibold text-lg">Enter Your Savings</h3>
                <p className="text-sm text-muted-foreground">
                  Input the amount you want to invest in the asset type of your choice.
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">2</div>
                <h3 className="font-semibold text-lg">Adjust Time Horizon</h3>
                <p className="text-sm text-muted-foreground">
                  Use the slider to set your investment period from 1 to 30 years.
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">3</div>
                <h3 className="font-semibold text-lg">View Projections</h3>
                <p className="text-sm text-muted-foreground">
                  See real-time calculations with optimistic, realistic, and pessimistic scenarios.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
