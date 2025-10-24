import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Leaf, Cloud, Calendar, BookOpen, HelpCircle, Wrench, Recycle, ArrowLeft, LogOut } from "lucide-react";
import { PlantSuggestions } from "@/components/PlantSuggestions";
import { Weather } from "@/components/Weather";
import { CropSchedule } from "@/components/CropSchedule";
import { Articles } from "@/components/Articles";
import { FAQ } from "@/components/FAQ";
import { Equipment } from "@/components/Equipment";
import { Composting } from "@/components/Composting";
import { Auth } from "@/components/Auth";
import { Chatbot } from "@/components/Chatbot";
import { PopupTips } from "@/components/PopupTips";
import { authAPI } from "@/lib/api";

type Section = "dashboard" | "plants" | "weather" | "schedule" | "articles" | "faq" | "equipment" | "compost";

const Index = () => {
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>(null);
  const [currentSection, setCurrentSection] = useState<Section>("dashboard");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated
    const checkAuth = async () => {
      const token = localStorage.getItem("auth_token");
      const storedUser = localStorage.getItem("hg_user");

      if (token && storedUser) {
        try {
          // Verify token is still valid
          await authAPI.verifyToken();
          setUser(JSON.parse(storedUser));
        } catch (error) {
          // Token invalid, clear storage
          localStorage.removeItem("auth_token");
          localStorage.removeItem("hg_user");
          setUser(null);
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const handleAuthSuccess = (userData: { id: string; name: string; email: string }, token: string) => {
    localStorage.setItem("auth_token", token);
    localStorage.setItem("hg_user", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      setUser(null);
      setCurrentSection("dashboard");
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error("Logout failed. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Leaf className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  const modules = [
    { id: "plants" as Section, icon: Leaf, title: "Plant Suggestions", desc: "Explore recommended plants for containers" },
    { id: "weather" as Section, icon: Cloud, title: "Weather", desc: "Seasonal care & tips" },
    { id: "schedule" as Section, icon: Calendar, title: "Crop Schedule", desc: "Plan and export/import your crop schedule" },
    { id: "articles" as Section, icon: BookOpen, title: "Articles", desc: "Tutorials and guides" },
    { id: "faq" as Section, icon: HelpCircle, title: "FAQ", desc: "Common terrace gardening questions" },
    { id: "equipment" as Section, icon: Wrench, title: "Equipment", desc: "Tools and how to use them" },
    { id: "compost" as Section, icon: Recycle, title: "Composting", desc: "Make compost at home" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PopupTips />
      <Chatbot />
      
      <header className="sticky top-0 z-40 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">HOME GROW</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome, {user.name}</span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {currentSection !== "dashboard" && (
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => setCurrentSection("dashboard")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        )}

        {currentSection === "dashboard" && (
          <>
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">Welcome! Choose a module below to continue.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {modules.map((module) => (
                <Card key={module.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setCurrentSection(module.id)}>
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <module.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{module.title}</CardTitle>
                    <CardDescription>{module.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Open</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {currentSection === "plants" && <PlantSuggestions />}
        {currentSection === "weather" && <Weather />}
        {currentSection === "schedule" && <CropSchedule />}
        {currentSection === "articles" && <Articles />}
        {currentSection === "faq" && <FAQ />}
        {currentSection === "equipment" && <Equipment />}
        {currentSection === "compost" && <Composting />}
      </main>

      <footer className="border-t py-6 mt-12">
        <div className="container text-center text-sm text-muted-foreground">
          &copy; HOME GROW 2025
        </div>
      </footer>
    </div>
  );
};

export default Index;
