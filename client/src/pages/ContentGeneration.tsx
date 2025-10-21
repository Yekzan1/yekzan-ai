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
import { Plus, Wand2, Loader2 } from "lucide-react";

export default function ContentGeneration() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    contentType: "text" as "text" | "image" | "video",
    prompt: "",
  });

  const contentQuery = trpc.contentGeneration.list.useQuery();
  const generateMutation = trpc.contentGeneration.generate.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await generateMutation.mutateAsync(formData);
      setFormData({ contentType: "text", prompt: "" });
      setOpen(false);
      contentQuery.refetch();
    } catch (error) {
      console.error("Erreur lors de la génération de contenu:", error);
    }
  };

  const getContentTypeLabel = (type: string) => {
    switch (type) {
      case "text":
        return "Texte";
      case "image":
        return "Image";
      case "video":
        return "Vidéo";
      default:
        return type;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-6">
          <Link href="/">
            <a className="text-slate-600 hover:text-slate-900 mb-4 inline-block">← Retour</a>
          </Link>
          <h1 className="text-3xl font-bold">Génération de Contenu</h1>
          <p className="text-slate-600">Créez du texte, des images et des vidéos avec l'IA</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Mes Générations</h2>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Générer du contenu
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Générer du nouveau contenu</DialogTitle>
                <DialogDescription>
                  Utilisez l'IA pour créer du texte, des images ou des vidéos
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="contentType">Type de contenu</Label>
                  <select
                    id="contentType"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md"
                    value={formData.contentType}
                    onChange={(e) => setFormData({ ...formData, contentType: e.target.value as any })}
                  >
                    <option value="text">Texte</option>
                    <option value="image">Image</option>
                    <option value="video">Vidéo</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="prompt">Prompt / Description</Label>
                  <Textarea
                    id="prompt"
                    placeholder={
                      formData.contentType === "text"
                        ? "Décrivez le texte que vous voulez générer..."
                        : formData.contentType === "image"
                          ? "Décrivez l'image que vous voulez générer..."
                          : "Décrivez la vidéo que vous voulez générer..."
                    }
                    value={formData.prompt}
                    onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
                    rows={4}
                    required
                  />
                </div>
                <Button type="submit" disabled={generateMutation.isPending} className="w-full">
                  {generateMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Génération en cours...
                    </>
                  ) : (
                    "Générer"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {contentQuery.isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
          </div>
        ) : contentQuery.data && contentQuery.data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contentQuery.data.map((content) => (
              <Card key={content.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wand2 className="h-5 w-5 text-purple-500" />
                    {getContentTypeLabel(content.contentType)}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">{content.prompt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-semibold">Statut:</span>{" "}
                      <span className={content.status === "completed" ? "text-green-600" : "text-yellow-600"}>
                        {content.status}
                      </span>
                    </p>
                    {content.content && (
                      <p>
                        <span className="font-semibold">Contenu:</span>{" "}
                        <a href={content.content} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          Voir
                        </a>
                      </p>
                    )}
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Détails
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-12 text-center">
              <Wand2 className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucun contenu généré</h3>
              <p className="text-slate-600 mb-6">Commencez par générer votre premier contenu</p>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Générer du contenu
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

