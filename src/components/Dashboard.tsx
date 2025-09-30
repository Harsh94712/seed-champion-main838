import { Card } from "@/components/ui/card";

export const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome to Agronova</p>
      </div>

      <Card className="p-6">
        <p className="text-muted-foreground">Your farming dashboard will appear here.</p>
      </Card>
    </div>
  );
};
