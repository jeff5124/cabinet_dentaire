import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Smile, Shield, Heart, Sparkles, Stethoscope, Award, Clock, Users, CheckCircle2 } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground text-balance md:text-5xl lg:text-6xl">
                Votre Sourire, Notre Priorité
              </h1>
              <p className="mb-8 text-lg text-muted-foreground text-pretty leading-relaxed md:text-xl">
                Des soins dentaires de qualité dans un environnement moderne et chaleureux. Notre équipe d'experts est
                là pour prendre soin de votre santé bucco-dentaire.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/contact">Prendre Rendez-vous</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#services">Découvrir nos services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-border/50 bg-card">
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-card-foreground">Expertise Reconnue</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Une équipe de dentistes qualifiés avec plus de 15 ans d'expérience dans tous les domaines de la
                    dentisterie.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-card">
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-card-foreground">Soins Personnalisés</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Chaque patient est unique. Nous adaptons nos traitements à vos besoins spécifiques et votre confort.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-card">
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-card-foreground">Technologie Moderne</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Équipements de pointe pour des diagnostics précis et des traitements efficaces et confortables.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="bg-muted/30 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-foreground text-balance md:text-4xl">Nos Services</h2>
              <p className="mx-auto max-w-2xl text-muted-foreground text-pretty leading-relaxed">
                Une gamme complète de soins dentaires pour toute la famille
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Smile,
                  title: "Dentisterie Générale",
                  description:
                    "Examens, nettoyages, obturations et soins préventifs pour maintenir votre santé bucco-dentaire.",
                },
                {
                  icon: Sparkles,
                  title: "Blanchiment Dentaire",
                  description:
                    "Retrouvez un sourire éclatant avec nos traitements de blanchiment professionnels et sûrs.",
                },
                {
                  icon: Stethoscope,
                  title: "Implants Dentaires",
                  description: "Solutions durables pour remplacer les dents manquantes avec des résultats naturels.",
                },
                {
                  icon: Shield,
                  title: "Orthodontie",
                  description: "Alignement dentaire pour enfants et adultes, avec des options discrètes disponibles.",
                },
                {
                  icon: Award,
                  title: "Dentisterie Esthétique",
                  description: "Facettes, couronnes et autres traitements pour améliorer l'apparence de votre sourire.",
                },
                {
                  icon: Heart,
                  title: "Soins d'Urgence",
                  description:
                    "Disponibles pour les urgences dentaires. Contactez-nous immédiatement en cas de besoin.",
                },
              ].map((service, index) => (
                <Card key={index} className="border-border/50 bg-card transition-shadow hover:shadow-md">
                  <CardContent className="pt-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-card-foreground">{service.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section id="equipe" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-foreground text-balance md:text-4xl">Notre Équipe</h2>
              <p className="mx-auto max-w-2xl text-muted-foreground text-pretty leading-relaxed">
                Des professionnels passionnés et dévoués à votre bien-être
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  name: "Dr. Sophie Martin",
                  role: "Dentiste Généraliste",
                  description: "15 ans d'expérience en dentisterie générale et esthétique",
                },
                {
                  name: "Dr. Pierre Dubois",
                  role: "Orthodontiste",
                  description: "Spécialiste en orthodontie pour enfants et adultes",
                },
                {
                  name: "Dr. Marie Laurent",
                  role: "Chirurgien Dentiste",
                  description: "Experte en implantologie et chirurgie dentaire",
                },
              ].map((member, index) => (
                <Card key={index} className="border-border/50 bg-card">
                  <CardContent className="pt-6">
                    <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                      <Users className="h-12 w-12 text-primary" />
                    </div>
                    <h3 className="mb-1 text-xl font-semibold text-card-foreground">{member.name}</h3>
                    <p className="mb-2 text-sm font-medium text-primary">{member.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-foreground text-balance md:text-4xl">
                Pourquoi Nous Choisir ?
              </h2>
            </div>

            <div className="mx-auto max-w-3xl">
              <div className="grid gap-6 md:grid-cols-2">
                {[
                  "Équipe expérimentée et qualifiée",
                  "Équipements de dernière génération",
                  "Horaires flexibles et adaptés",
                  "Prise en charge des urgences",
                  "Environnement confortable et moderne",
                  "Suivi personnalisé de chaque patient",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <CardContent className="py-12 text-center">
                <Clock className="mx-auto mb-4 h-12 w-12 text-primary" />
                <h2 className="mb-4 text-2xl font-bold text-foreground text-balance md:text-3xl">
                  Prêt à Prendre Soin de Votre Sourire ?
                </h2>
                <p className="mb-8 text-muted-foreground text-pretty leading-relaxed">
                  Prenez rendez-vous dès aujourd'hui ou contactez-nous pour toute question
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Button size="lg" asChild>
                    <Link href="/contact">Prendre Rendez-vous</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/contact">Nous Contacter</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
