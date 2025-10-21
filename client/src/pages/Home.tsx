import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { Link } from "wouter";
import { MessageSquare, BarChart3, Wand2, Zap } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 to-slate-800">
        <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
          <div className="container mx-auto px-4 py-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {APP_LOGO && <img src={APP_LOGO} alt={APP_TITLE} className="h-8 w-8" />}
              <h1 className="text-2xl font-bold text-white">{APP_TITLE}</h1>
            </div>
            <Button asChild>
              <a href={getLoginUrl()}>Se connecter</a>
            </Button>
          </div>
        </header>

        <main className="flex-1 container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">
              Plateforme IA Polyvalente pour les Entreprises
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Combinez l'IA conversationnelle, l'analyse de données, la génération de contenu et l'automatisation de tâches métier en une seule plateforme puissante.
            </p>
            <Button size="lg" asChild>
              <a href={getLoginUrl()}>Commencer maintenant</a>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <MessageSquare className="h-8 w-8 text-blue-400 mb-2" />
                <CardTitle className="text-white">Assistant Conversationnel</CardTitle>
                <CardDescription>Créez des chatbots intelligents pour le service client et le conseil</CardDescription>
              </CardHeader>
              <CardContent className="text-slate-300">
                Gérez des conversations complexes avec des modèles de langage avancés, intégrez facilement avec vos systèmes existants.
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <BarChart3 className="h-8 w-8 text-green-400 mb-2" />
                <CardTitle className="text-white">Analyse de Données</CardTitle>
                <CardDescription>Analysez et prédisez les tendances de votre entreprise</CardDescription>
              </CardHeader>
              <CardContent className="text-slate-300">
                Effectuez des analyses descriptives, des prédictions et du clustering sur vos données métier.
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <Wand2 className="h-8 w-8 text-purple-400 mb-2" />
                <CardTitle className="text-white">Génération de Contenu</CardTitle>
                <CardDescription>Créez du texte, des images et des vidéos automatiquement</CardDescription>
              </CardHeader>
              <CardContent className="text-slate-300">
                Générez du contenu marketing, des descriptions de produits, des visuels et bien plus encore.
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <Zap className="h-8 w-8 text-yellow-400 mb-2" />
                <CardTitle className="text-white">Automatisation</CardTitle>
                <CardDescription>Automatisez vos processus métier complexes</CardDescription>
              </CardHeader>
              <CardContent className="text-slate-300">
                Créez des workflows sans code pour orchestrer vos tâches et intégrations.
              </CardContent>
            </Card>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Prêt à transformer votre entreprise ?</h3>
            <p className="text-slate-300 mb-6">Accédez à une plateforme IA complète et auto-hébergeable, conçue pour les entreprises B2B.</p>
            <Button size="lg" asChild>
              <a href={getLoginUrl()}>Créer un compte</a>
            </Button>
          </div>
        </main>

        <footer className="border-t border-slate-700 bg-slate-900/50 backdrop-blur mt-16">
          <div className="container mx-auto px-4 py-8 text-center text-slate-400">
            <p>&copy; 2025 {APP_TITLE}. Tous droits réservés.</p>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {APP_LOGO && <img src={APP_LOGO} alt={APP_TITLE} className="h-8 w-8" />}
            <h1 className="text-2xl font-bold">{APP_TITLE}</h1>
          </div>
          <div className="text-sm text-slate-600">
            Bienvenue, <span className="font-semibold">{user?.name || "Utilisateur"}</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Tableau de Bord</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Chatbots</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">0</div>
              <p className="text-xs text-slate-500 mt-1">Assistants créés</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Analyses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">0</div>
              <p className="text-xs text-slate-500 mt-1">Tâches lancées</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Contenus Générés</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">0</div>
              <p className="text-xs text-slate-500 mt-1">Créations</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Workflows</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">0</div>
              <p className="text-xs text-slate-500 mt-1">Automatisations</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-500" />
                Chatbots
              </CardTitle>
              <CardDescription>Gérez vos assistants conversationnels</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Créez et configurez des chatbots alimentés par l'IA pour automatiser votre service client.
              </p>
              <Button asChild>
                <Link href="/chatbots">Gérer les chatbots</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-green-500" />
                Analyse de Données
              </CardTitle>
              <CardDescription>Analysez vos données métier</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Lancez des analyses descriptives, des prédictions et du clustering sur vos données.
              </p>
              <Button asChild>
                <Link href="/analysis">Lancer une analyse</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="h-5 w-5 text-purple-500" />
                Génération de Contenu
              </CardTitle>
              <CardDescription>Créez du contenu automatiquement</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Générez du texte, des images et des vidéos avec des modèles d'IA avancés.
              </p>
              <Button asChild>
                <Link href="/content-generation">Générer du contenu</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                Automatisation
              </CardTitle>
              <CardDescription>Automatisez vos processus</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Créez des workflows pour orchestrer vos tâches métier sans écrire de code.
              </p>
              <Button asChild>
                <Link href="/workflows">Gérer les workflows</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

