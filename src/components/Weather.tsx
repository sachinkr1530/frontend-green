import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sun, Cloud, Snowflake } from "lucide-react";

export const Weather = () => {
  const seasons = [
    {
      title: "Summer",
      icon: Sun,
      desc: "Mulch soil, water morning, use shade nets.",
    },
    {
      title: "Monsoon",
      icon: Cloud,
      desc: "Ensure drainage and avoid waterlogging.",
    },
    {
      title: "Winter",
      icon: Snowflake,
      desc: "Protect tender plants at night.",
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Weather & Seasonal Care</h1>

      <div className="grid gap-6 md:grid-cols-3 mt-8">
        {seasons.map((season, idx) => (
          <Card key={idx}>
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <season.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>{season.title}</CardTitle>
              <CardDescription>{season.desc}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};
