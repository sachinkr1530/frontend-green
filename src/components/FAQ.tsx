import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How often should I water my plants?", a: "Water when the top 2cm of soil feels dry. Most plants need daily watering in summer, less in winter. Check each plant's specific needs and adjust based on weather conditions." },
  { q: "What's the best time to plant vegetables?", a: "Summer vegetables: March-April. Winter vegetables: September-October. Monsoon crops: June-July. Check your local climate and frost dates for best results." },
  { q: "How do I prevent pests naturally?", a: "Use neem oil spray, maintain plant health, encourage beneficial insects, practice crop rotation, and use companion planting. Healthy soil creates resilient plants." },
  { q: "What container size do I need?", a: "Leafy greens: 6-8 inches. Tomatoes/peppers: 12-18 inches. Root vegetables: 12+ inches deep. Herbs: 6-10 inches. Ensure drainage holes in all containers." },
  { q: "How much sunlight do plants need?", a: "Full sun plants: 6+ hours direct sun. Partial shade: 3-6 hours. Most vegetables prefer full sun. Observe your terrace and choose plants accordingly." },
  { q: "When should I fertilize my plants?", a: "Feed every 2-4 weeks during growing season with compost tea or organic fertilizer. Reduce feeding in winter. Heavy feeders like tomatoes need more frequent feeding." },
  { q: "How do I make my own compost?", a: "Layer kitchen scraps (greens) with dry leaves (browns) in a bin. Keep moist, turn weekly, and harvest in 2-3 months. Avoid meat, dairy, and oils in compost." },
  { q: "Can I grow vegetables year-round?", a: "Yes! Choose season-appropriate crops. Summer: tomatoes, peppers. Winter: greens, peas. Plan succession planting for continuous harvest throughout the year." },
  { q: "What soil mix is best for containers?", a: "Use 40% compost, 30% cocopeat, 30% garden soil. Add perlite for drainage. Quality potting mix retains moisture while draining excess water effectively." },
  { q: "How do I deal with hot summers?", a: "Use shade nets during peak heat (12-4 PM), mulch soil surface, water early morning, choose heat-tolerant varieties, and increase watering frequency as needed." },
  { q: "Why are my plant leaves turning yellow?", a: "Common causes: overwatering, nutrient deficiency, or pests. Check soil moisture, inspect for pests, and feed with balanced fertilizer. Adjust care accordingly." },
  { q: "How do I start seeds indoors?", a: "Use seed trays with quality seed starting mix, keep moist but not soggy, provide warmth and light. Transplant seedlings when they have 2-3 true leaves." },
];

export const FAQ = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Frequently Asked Questions</h1>

      <Accordion type="single" collapsible className="space-y-4">
        {faqs.map((faq, idx) => (
          <AccordionItem key={idx} value={`item-${idx}`} className="border rounded-lg px-4">
            <AccordionTrigger className="text-left hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};
