import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const plants = [
  { name: "Tomato", sun: "Full sun", season: "Summer", desc: "Needs staking; prune suckers for better yield." },
  { name: "Spinach", sun: "Partial shade", season: "Winter", desc: "Harvest leaves frequently." },
  { name: "Mint", sun: "Partial shade", season: "Year-round", desc: "Best in pots." },
  { name: "Basil", sun: "Full sun", season: "Summer", desc: "Pinch flowers." },
  { name: "Chili", sun: "Full sun", season: "Summer", desc: "Warm nights help fruiting." },
  { name: "Coriander", sun: "Partial shade", season: "Winter", desc: "Sow in intervals." },
  { name: "Cucumber", sun: "Full sun", season: "Summer", desc: "Need trellis; keep soil moist." },
  { name: "Radish", sun: "Full sun", season: "Winter", desc: "Quick crop." },
  { name: "Carrot", sun: "Full sun", season: "Winter", desc: "Loose soil helps straight roots." },
  { name: "Peas", sun: "Partial sun", season: "Winter", desc: "Nitrogen-fixing legume." },
  { name: "Lettuce", sun: "Partial shade", season: "Winter/Spring", desc: "Pick outer leaves." },
  { name: "Eggplant", sun: "Full sun", season: "Summer", desc: "Needs warm soil." },
  { name: "Fenugreek", sun: "Partial shade", season: "Winter", desc: "Quick leafy green." },
  { name: "Rosemary", sun: "Full sun", season: "Year-round", desc: "Drought-tolerant herb." },
  { name: "Thyme", sun: "Full sun", season: "Year-round", desc: "Low-growing herb." },
  { name: "Sweet Potato", sun: "Full sun", season: "Summer", desc: "Vigorous vine." },
  { name: "Okra", sun: "Full sun", season: "Summer", desc: "Harvest pods young." },
  { name: "Kale", sun: "Partial shade", season: "Winter", desc: "Nutrient-rich leaf." },
  { name: "Bitter Gourd", sun: "Full sun", season: "Monsoon", desc: "Climbing vine." },
  { name: "Lemongrass", sun: "Full sun", season: "Year-round", desc: "Aromatic grass." },
];

export const PlantSuggestions = () => {
  const [search, setSearch] = useState("");
  const [sunFilter, setSunFilter] = useState("Any");
  const [seasonFilter, setSeasonFilter] = useState("Any");

  const filteredPlants = plants.filter((plant) => {
    const matchesSearch = plant.name.toLowerCase().includes(search.toLowerCase());
    const matchesSun = sunFilter === "Any" || plant.sun === sunFilter;
    const matchesSeason = seasonFilter === "Any" || plant.season === seasonFilter;
    return matchesSearch && matchesSun && matchesSeason;
  });

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Plant Suggestions</h1>

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Input
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select value={sunFilter} onValueChange={setSunFilter}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Any">Any Sun</SelectItem>
            <SelectItem value="Full sun">Full sun</SelectItem>
            <SelectItem value="Partial shade">Partial shade</SelectItem>
            <SelectItem value="Partial sun">Partial sun</SelectItem>
          </SelectContent>
        </Select>
        <Select value={seasonFilter} onValueChange={setSeasonFilter}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Any">Any Season</SelectItem>
            <SelectItem value="Summer">Summer</SelectItem>
            <SelectItem value="Winter">Winter</SelectItem>
            <SelectItem value="Year-round">Year-round</SelectItem>
            <SelectItem value="Monsoon">Monsoon</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPlants.map((plant, idx) => (
          <Card key={idx}>
            <CardHeader>
              <div className="mb-2 flex gap-2">
                <Badge variant="secondary">{plant.sun}</Badge>
                <Badge variant="outline">{plant.season}</Badge>
              </div>
              <CardTitle>{plant.name}</CardTitle>
              <CardDescription>{plant.desc}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      {filteredPlants.length === 0 && (
        <p className="text-center text-muted-foreground py-12">
          No plants found. Try adjusting your filters.
        </p>
      )}

      <p className="mt-8 text-sm text-muted-foreground">
        💡 Tip: Use search and filters to find plants for your terrace.
      </p>
    </div>
  );
};
