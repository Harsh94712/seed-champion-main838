import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Dashboard } from "@/components/Dashboard";
import { Challenges } from "@/components/Challenges";
import { Leaderboard } from "@/components/Leaderboard";
import { Community } from "@/components/Community";
import { PlantingCalendar } from "@/components/PlantingCalendar";
import { MarketPrices } from "@/components/MarketPrices";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "challenges":
        return <Challenges />;
      case "leaderboard":
        return <Leaderboard />;
      case "community":
        return <Community />;
      case "calendar":
        return <PlantingCalendar />;
      case "market":
        return <MarketPrices />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default Index;
