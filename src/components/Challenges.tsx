import { Card } from "@/components/ui/card";

export const Challenges = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Challenges</h2>
        <p className="text-muted-foreground mt-1">Farming challenges will appear here</p>
      </div>

      <Card className="p-6">
        <p className="text-muted-foreground">No challenges available yet.</p>
      </Card>
    </div>
  );
};
