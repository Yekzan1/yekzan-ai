import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Link } from "wouter";
import { Plus, BarChart3, Loader2 } from "lucide-react";

export default function Analysis() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    dataUrl: "",
    analysisType: "descriptive" as "descriptive" | "predictive" | "clustering",
  });

  const analysisQuery = trpc.analysis.list.useQuery();
  const createMutation = trpc.analysis.create.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMutation.mutateAsync(formData);
      setFormData({ name: "", description: "", dataUrl: "", analysisType: "descriptive" });
      setOpen(false);
      analysisQuery.refetch();
    } catch (error) {
      console.error("Erreur lors de la création de l'analyse:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-6">
          <Link href="/">
            <a className="text-slate-600 hover:text-slate-900 mb-4 inline-block">← Retour</a>
          </Link>
          <h1 className="text-3xl font-bold">Analyse de Données</h1>
          <p className="text-slate-600">Analysez et prédisez les tendances de vos données métier</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Mes Analyses</h2>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Lancer une analyse
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Lancer une nouvelle analyse</DialogTitle>
                <DialogDescription>
                  Configurez une analyse de données pour vos données métier
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nom de l'analyse</Label>
                  <Input
                    id="name"
                    placeholder="ex: Analyse des ventes Q4"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    placeholder="Décrivez l'objectif de l'analyse"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="dataUrl">URL des données (CSV/JSON)</Label>
                  <Input
                    id="dataUrl"
                    type="url"
                    placeholder="https://example.com/data.csv"
                    value={formData.dataUrl}
                    onChange={(e) => setFormData({ ...formData, dataUrl: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="analysisType">Type d'analyse</Label>
                  <select
                    id="analysisType"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md"
                    value={formData.analysisType}
                    onChange={(e) => setFormData({ ...formData, analysisType: e.target.value as any })}
                  >
                    <option value="descriptive">Descriptive (Résumé statistique)</option>
                    <option value="predictive">Predictive (Prédictions)</option>
                    <option value="clustering">Clustering (Groupement)</option>
                  </select>
                </div>
                <Button type="submit" disabled={createMutation.isPending} className="w-full">
                  {createMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Lancement en cours...
                    </>
                  ) : (
                    "Lancer l'analyse"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {analysisQuery.isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
          </div>
        ) : analysisQuery.data && analysisQuery.data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {analysisQuery.data.map((analysis) => (
              <Card key={analysis.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-green-500" />
                    {analysis.name}
                  </CardTitle>
                  <CardDescription>{analysis.description || "Pas de description"}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-semibold">Type:</span> {analysis.analysisType}
                    </p>
                    <p>
                      <span className="font-semibold">Statut:</span>{" "}
                      <span className={analysis.status === "completed" ? "text-green-600" : "text-yellow-600"}>
                        {analysis.status}
                      </span>
                    </p>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Voir les résultats
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-12 text-center">
              <BarChart3 className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucune analyse lancée</h3>
              <p className="text-slate-600 mb-6">Commencez par lancer votre première analyse</p>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Lancer une analyse
                  </Button>
                </DialogTrigger>
              </Dialog>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}

