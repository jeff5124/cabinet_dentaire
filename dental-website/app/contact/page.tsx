import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground text-balance md:text-5xl">
                Contactez-Nous
              </h1>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                Notre équipe est à votre écoute. N'hésitez pas à nous contacter pour prendre rendez-vous ou pour toute
                question.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info & Form Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Contact Information */}
              <div className="space-y-6">
                <div>
                  <h2 className="mb-6 text-2xl font-bold text-foreground">Informations de Contact</h2>
                  <div className="space-y-4">
                    <Card className="border-border/50 bg-card">
                      <CardContent className="flex items-start gap-4 pt-6">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="mb-1 font-semibold text-card-foreground">Adresse</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            123 Avenue de la Santé
                            <br />
                            75000 Paris, France
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-card">
                      <CardContent className="flex items-start gap-4 pt-6">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Phone className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="mb-1 font-semibold text-card-foreground">Téléphone</h3>
                          <p className="text-sm text-muted-foreground">01 23 45 67 89</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-card">
                      <CardContent className="flex items-start gap-4 pt-6">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Mail className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="mb-1 font-semibold text-card-foreground">Email</h3>
                          <p className="text-sm text-muted-foreground">contact@cabinet-dentaire.fr</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-card">
                      <CardContent className="flex items-start gap-4 pt-6">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Clock className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="mb-1 font-semibold text-card-foreground">Horaires d'Ouverture</h3>
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <p>Lundi - Vendredi: 9h00 - 19h00</p>
                            <p>Samedi: 9h00 - 13h00</p>
                            <p>Dimanche: Fermé</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
                  <CardContent className="pt-6">
                    <h3 className="mb-2 font-semibold text-card-foreground">Urgences Dentaires</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      En cas d'urgence dentaire en dehors de nos horaires d'ouverture, veuillez contacter le service
                      d'urgence dentaire au <span className="font-semibold text-primary">01 23 45 67 90</span>
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <div>
                <Card className="border-border/50 bg-card">
                  <CardContent className="pt-6">
                    <h2 className="mb-6 text-2xl font-bold text-card-foreground">Envoyez-nous un Message</h2>
                    <ContactForm />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-6 text-center text-2xl font-bold text-foreground">Comment Nous Trouver</h2>
              <div className="overflow-hidden rounded-lg border border-border/50">
                <div className="aspect-video w-full bg-muted/50">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.292292615674398!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fec70fb1d8f%3A0x40b82c3688c9460!2sEiffel%20Tower!5e0!3m2!1sen!2sfr!4v1234567890123!5m2!1sen!2sfr"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Cabinet Dentaire Location"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
