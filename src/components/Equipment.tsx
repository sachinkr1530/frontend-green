import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const equipment = [
  { name: "Trowel", desc: "Essential for digging and transplanting" },
  { name: "Pruners", desc: "Trimming and harvesting tool" },
  { name: "Watering Can", desc: "Gentle watering for containers" },
  { name: "Potting Mix", desc: "Quality soil blend for containers" },
  { name: "Scoop", desc: "Measure fertilizers and amendments" },
  { name: "Gloves", desc: "Hand protection while gardening" },
  { name: "Trellis", desc: "Support for climbing plants" },
  { name: "pH Meter", desc: "Test soil acidity levels" },
  { name: "Spray Bottle", desc: "Foliar spray and pest control" },
  { name: "Compost Bin", desc: "Make your own organic compost" },
];

export const Equipment = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Equipment Guide</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {equipment.map((item, idx) => (
          <Card key={idx}>
            <CardHeader>
              <CardTitle>{item.name}</CardTitle>
              <CardDescription>{item.desc}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mt-8 p-6 bg-accent/50 rounded-lg">
        <h3 className="font-semibold mb-2">💡 Getting Started Kit</h3>
        <p className="text-sm text-muted-foreground">
          Essential items for beginners: Trowel, pruners, watering can, potting mix, and gloves. 
          These five tools will cover most of your basic gardening needs.
        </p>
      </div>
    </div>
  );
};
