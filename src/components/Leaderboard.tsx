import { Card } from "@/components/ui/card";

export const Leaderboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Leaderboard</h2>
        <p className="text-muted-foreground mt-1">Rankings will appear here</p>
      </div>

      <Card className="p-6">
        <p className="text-muted-foreground">No leaderboard data available yet.</p>
      </Card>
    </div>
  );
};
