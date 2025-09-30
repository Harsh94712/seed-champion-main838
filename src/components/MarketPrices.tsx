import { Card } from "@/components/ui/card";

export const MarketPrices = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Market Prices</h2>
        <p className="text-muted-foreground mt-1">Market data will appear here</p>
      </div>

      <Card className="p-6">
        <p className="text-muted-foreground">No market price data available yet.</p>
      </Card>
    </div>
  );
};
