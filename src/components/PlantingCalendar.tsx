import { Card } from "@/components/ui/card";

export const PlantingCalendar = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Planting Calendar</h2>
        <p className="text-muted-foreground mt-1">Planting schedule will appear here</p>
      </div>

      <Card className="p-6">
        <p className="text-muted-foreground">No planting calendar data available yet.</p>
      </Card>
    </div>
  );
};
