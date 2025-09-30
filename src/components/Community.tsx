import { Card } from "@/components/ui/card";

export const Community = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Community</h2>
        <p className="text-muted-foreground mt-1">Community discussions will appear here</p>
      </div>

      <Card className="p-6">
        <p className="text-muted-foreground">No community posts available yet.</p>
      </Card>
    </div>
  );
};
