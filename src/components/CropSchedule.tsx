import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Download, Upload, Trash2 } from "lucide-react";

interface Schedule {
  crop: string;
  start: string;
  end: string;
  notes: string;
}

export const CropSchedule = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [crop, setCrop] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("hg_schedule");
    if (stored) {
      setSchedules(JSON.parse(stored));
    }
  }, []);

  const saveSchedules = (data: Schedule[]) => {
    localStorage.setItem("hg_schedule", JSON.stringify(data));
    setSchedules(data);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crop.trim()) {
      toast.error("Please enter a crop name");
      return;
    }
    const newSchedule = { crop: crop.trim(), start, end, notes };
    const updated = [...schedules, newSchedule];
    saveSchedules(updated);
    toast.success("Schedule added!");
    setCrop("");
    setStart("");
    setEnd("");
    setNotes("");
  };

  const handleDelete = (idx: number) => {
    const updated = schedules.filter((_, i) => i !== idx);
    saveSchedules(updated);
    toast.success("Schedule deleted");
  };

  const handleExport = () => {
    let csv = "Crop,Start,End,Notes\n";
    schedules.forEach((s) => {
      csv += `"${s.crop}","${s.start}","${s.end}","${s.notes}"\n`;
    });
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "homegrow_schedule.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast.success("CSV exported!");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const lines = text.split(/\r?\n/).slice(1).filter(Boolean);
      const imported = lines.map((line) => {
        const parts = line.split(",");
        return {
          crop: parts[0]?.replace(/^"|"$/g, "") || "",
          start: parts[1]?.replace(/^"|"$/g, "") || "",
          end: parts[2]?.replace(/^"|"$/g, "") || "",
          notes: parts[3]?.replace(/^"|"$/g, "") || "",
        };
      });
      saveSchedules(imported);
      toast.success("CSV imported!");
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Crop Rotation & Scheduling</h1>

      <form onSubmit={handleAdd} className="grid gap-4 md:grid-cols-5 mb-6">
        <Input placeholder="Crop name" value={crop} onChange={(e) => setCrop(e.target.value)} required />
        <Input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
        <Input type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
        <Input placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
        <Button type="submit">Add to Schedule</Button>
      </form>

      <div className="flex gap-2 mb-6">
        <Button variant="outline" onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
        <Button variant="outline" asChild>
          <label className="cursor-pointer">
            <Upload className="mr-2 h-4 w-4" />
            Import CSV
            <input type="file" accept=".csv" onChange={handleImport} className="hidden" />
          </label>
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Crop</TableHead>
              <TableHead>Start</TableHead>
              <TableHead>End</TableHead>
              <TableHead>Notes</TableHead>
              <TableHead className="w-24"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {schedules.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground">
                  No schedules yet. Add your first crop above.
                </TableCell>
              </TableRow>
            ) : (
              schedules.map((schedule, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-medium">{schedule.crop}</TableCell>
                  <TableCell>{schedule.start}</TableCell>
                  <TableCell>{schedule.end}</TableCell>
                  <TableCell>{schedule.notes}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(idx)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        💡 Tip: Export your schedule to keep a backup or share with others.
      </p>
    </div>
  );
};
