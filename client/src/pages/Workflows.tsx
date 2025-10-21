import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Link } from "wouter";
import { Plus, Zap, Loader2, Play } from "lucide-react";

export default function Workflows() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    definition: "{}",
  });

  const workflowsQuery = trpc.workflow.list.useQuery();
  const createMutation = trpc.workflow.create.useMutation();
  const executeMutation = trpc.workflow.execute.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMutation.mutateAsync(formData);
      setFormData({ name: "", description: "", definition: "{}" });
      setOpen(false);
      workflowsQuery.refetch();
    } catch (error) {
      console.error("Erreur lors de la création du workflow:", error);
    }
  };

  const handleExecute = async (workflowId: string) => {
    try {
      await executeMutation.mutateAsync({ workflowId });
      workflowsQuery.refetch();
    } catch (error) {
      console.error("Erreur lors de l'exécution du workflow:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-6">
          <Link href="/">
            <a className="text-slate-600 hover:text-slate-900 mb-4 inline-block">← Retour</a>
          </Link>
          <h1 className="text-3xl font-bold">Automatisation</h1>
          <p className="text-slate-600">Créez et gérez vos workflows d'automatisation</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Mes Workflows</h2>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Créer un workflow
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Créer un nouveau workflow</DialogTitle>
                <DialogDescription>
                  Configurez une automatisation pour orchestrer vos tâches métier
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nom du workflow</Label>
                  <Input
                    id="name"
                    placeholder="ex: Synchronisation des données"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    placeholder="Décrivez l'objectif du workflow"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="definition">Définition du workflow (JSON)</Label>
                  <Textarea
                    id="definition"
                    placeholder='{"steps": [{"type": "trigger", "event": "webhook"}]}'
                    value={formData.definition}
                    onChange={(e) => setFormData({ ...formData, definition: e.target.value })}
                    rows={4}
                    required
                  />
                </div>
                <Button type="submit" disabled={createMutation.isPending} className="w-full">
                  {createMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Création en cours...
                    </>
                  ) : (
                    "Créer le workflow"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {workflowsQuery.isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
          </div>
        ) : workflowsQuery.data && workflowsQuery.data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflowsQuery.data.map((workflow) => (
              <Card key={workflow.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    {workflow.name}
                  </CardTitle>
                  <CardDescription>{workflow.description || "Pas de description"}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm mb-4">
                    <p>
                      <span className="font-semibold">Statut:</span>{" "}
                      {workflow.isActive === "true" ? (
                        <span className="text-green-600">Actif</span>
                      ) : (
                        <span className="text-red-600">Inactif</span>
                      )}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      className="flex-1"
                      variant="outline"
                      size="sm"
                      onClick={() => handleExecute(workflow.id)}
                      disabled={executeMutation.isPending}
                    >
                      <Play className="h-4 w-4 mr-1" />
                      Exécuter
                    </Button>
                    <Button className="flex-1" variant="outline" size="sm">
                      Éditer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-12 text-center">
              <Zap className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucun workflow créé</h3>
              <p className="text-slate-600 mb-6">Commencez par créer votre premier workflow</p>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Créer un workflow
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

