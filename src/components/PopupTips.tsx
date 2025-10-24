import { useEffect, useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Lightbulb } from "lucide-react";

const tips = [
  "💧 Water in the morning for best absorption",
  "🌱 Rotate crops seasonally for healthy soil",
  "♻️ Add kitchen scraps to compost",
  "🪴 Use well-draining soil in containers",
  "🌞 Provide shade during heatwaves",
  "🌿 Harvest herbs regularly to encourage growth",
  "🐛 Encourage beneficial insects to control pests",
];

export const PopupTips = () => {
  const [currentTip, setCurrentTip] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const showTip = () => {
      const randomTip = tips[Math.floor(Math.random() * tips.length)];
      setCurrentTip(randomTip);
      setShow(true);

      setTimeout(() => {
        setShow(false);
      }, 6000);
    };

    const interval = setInterval(showTip, 14000);
    return () => clearInterval(interval);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-24 left-6 z-40 animate-in slide-in-from-left">
      <Alert className="max-w-sm">
        <Lightbulb className="h-4 w-4" />
        <AlertDescription>{currentTip}</AlertDescription>
      </Alert>
    </div>
  );
};
