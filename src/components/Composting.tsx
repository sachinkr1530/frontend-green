import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Layers, RefreshCw, CheckCircle } from "lucide-react";

export const Composting = () => {
  const steps = [
    {
      icon: Leaf,
      title: "Collect",
      desc: "Greens and browns: kitchen scraps and dry leaves.",
    },
    {
      icon: Layers,
      title: "Layer",
      desc: "Alternate layers and keep moist.",
    },
    {
      icon: RefreshCw,
      title: "Maintain",
      desc: "Turn weekly; monitor moisture.",
    },
    {
      icon: CheckCircle,
      title: "Harvest",
      desc: "Ready in 2-3 months.",
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Composting & Organic Fertilizer</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-8">
        {steps.map((step, idx) => (
          <Card key={idx}>
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>{step.title}</CardTitle>
              <CardDescription>{step.desc}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mt-8 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>What to Compost (Greens)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Kitchen scraps, vegetable peels, fruit waste, coffee grounds, tea leaves, 
              fresh grass clippings, and green plant material. These provide nitrogen.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>What to Compost (Browns)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Dry leaves, straw, cardboard, newspaper, sawdust, and dried plant stalks. 
              These provide carbon and help with aeration.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Avoid Composting</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Meat, dairy, oils, pet waste, diseased plants, and treated wood. 
              These can attract pests or introduce harmful pathogens.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
