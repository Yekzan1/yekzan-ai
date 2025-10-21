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
import { Plus, MessageSquare, Loader2 } from "lucide-react";

export default function Chatbots() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    systemPrompt: "",
    model: "mistral-7b",
  });

  const chatbotsQuery = trpc.chatbot.list.useQuery();
  const createMutation = trpc.chatbot.create.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMutation.mutateAsync(formData);
      setFormData({ name: "", description: "", systemPrompt: "", model: "mistral-7b" });
      setOpen(false);
      chatbotsQuery.refetch();
    } catch (error) {
      console.error("Erreur lors de la création du chatbot:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-6">
          <Link href="/">
            <a className="text-slate-600 hover:text-slate-900 mb-4 inline-block">← Retour</a>
          </Link>
          <h1 className="text-3xl font-bold">Chatbots</h1>
          <p className="text-slate-600">Gérez vos assistants conversationnels alimentés par l'IA</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Mes Chatbots</h2>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Créer un chatbot
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Créer un nouveau chatbot</DialogTitle>
                <DialogDescription>
                  Configurez un nouvel assistant conversationnel pour vos besoins
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nom du chatbot</Label>
                  <Input
                    id="name"
                    placeholder="ex: Support Client"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    placeholder="Décrivez le rôle du chatbot"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="systemPrompt">Instructions système</Label>
                  <Textarea
                    id="systemPrompt"
                    placeholder="Définissez le comportement et les instructions du chatbot"
                    value={formData.systemPrompt}
                    onChange={(e) => setFormData({ ...formData, systemPrompt: e.target.value })}
                    rows={4}
                  />
                </div>
                <div>
                  <Label htmlFor="model">Modèle</Label>
                  <select
                    id="model"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  >
                    <option value="mistral-7b">Mistral 7B</option>
                    <option value="llama-2-7b">Llama 2 7B</option>
                    <option value="phi-3-mini">Phi 3 Mini</option>
                  </select>
                </div>
                <Button type="submit" disabled={createMutation.isPending} className="w-full">
                  {createMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Création en cours...
                    </>
                  ) : (
                    "Créer le chatbot"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {chatbotsQuery.isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
          </div>
        ) : chatbotsQuery.data && chatbotsQuery.data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chatbotsQuery.data.map((chatbot) => (
              <Card key={chatbot.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-blue-500" />
                    {chatbot.name}
                  </CardTitle>
                  <CardDescription>{chatbot.description || "Pas de description"}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-semibold">Modèle:</span> {chatbot.model}
                    </p>
                    <p>
                      <span className="font-semibold">Statut:</span>{" "}
                      {chatbot.isActive === "true" ? (
                        <span className="text-green-600">Actif</span>
                      ) : (
                        <span className="text-red-600">Inactif</span>
                      )}
                    </p>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Gérer
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-12 text-center">
              <MessageSquare className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucun chatbot créé</h3>
              <p className="text-slate-600 mb-6">Commencez par créer votre premier chatbot</p>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Créer un chatbot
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

