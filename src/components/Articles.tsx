import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const articles = [
  { id: 1, title: "Getting Started with Container Gardening", intro: "Learn the basics of starting your terrace garden.", content: "Container gardening is perfect for urban spaces. Start with quality potting mix, ensure good drainage, and choose containers that match your plant's root depth requirements. Water regularly and feed monthly for best results." },
  { id: 2, title: "Understanding Soil pH", intro: "Why pH matters for plant health.", content: "Soil pH affects nutrient availability. Most vegetables prefer 6.0-7.0 pH. Test your soil regularly and amend with lime to raise pH or sulfur to lower it. Compost naturally balances pH over time." },
  { id: 3, title: "Companion Planting Guide", intro: "Grow plants that help each other thrive.", content: "Tomatoes love basil, carrots love onions, and beans enrich soil for corn. Marigolds repel pests. Plant companions together to maximize space and naturally protect your crops from pests and diseases." },
  { id: 4, title: "Water Management Tips", intro: "Smart watering for healthy plants.", content: "Water deeply but less frequently to encourage deep roots. Morning watering prevents fungal issues. Check soil moisture 2cm below surface. Mulch retains moisture and reduces evaporation in hot weather." },
  { id: 5, title: "Organic Pest Control", intro: "Keep pests away naturally.", content: "Use neem oil spray for aphids and whiteflies. Soap solution works on soft-bodied insects. Encourage beneficial insects like ladybugs. Hand-pick larger pests. Prevention through healthy soil is best." },
  { id: 6, title: "Seasonal Planting Calendar", intro: "What to plant when.", content: "Summer: tomatoes, peppers, cucumbers. Winter: leafy greens, peas, carrots. Monsoon: gourds, okra. Year-round: herbs like mint, basil (in summer), coriander (in winter). Plan succession for continuous harvest." },
  { id: 7, title: "Harvesting & Storage", intro: "Pick and preserve your produce.", content: "Harvest morning when plants are crisp. Cut, don't pull. Leafy greens: pick outer leaves. Tomatoes: harvest when fully colored. Store root vegetables in cool, dark places. Freeze or preserve excess harvest." },
  { id: 8, title: "Building Healthy Soil", intro: "Foundation of successful gardening.", content: "Add compost regularly to build organic matter. Mulch with leaves or straw. Avoid compacting soil. Rotate crops to prevent nutrient depletion. Test soil annually and amend based on results for optimal plant growth." },
];

export const Articles = () => {
  const [selectedArticle, setSelectedArticle] = useState<typeof articles[0] | null>(null);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Articles & Tutorials</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <Card key={article.id}>
            <CardHeader>
              <CardTitle>{article.title}</CardTitle>
              <CardDescription>{article.intro}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setSelectedArticle(article)}>Read Article</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedArticle} onOpenChange={(open) => !open && setSelectedArticle(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedArticle?.title}</DialogTitle>
            <DialogDescription>{selectedArticle?.intro}</DialogDescription>
          </DialogHeader>
          <div className="mt-4 text-foreground leading-relaxed">
            {selectedArticle?.content}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
