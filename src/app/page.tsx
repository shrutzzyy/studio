import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, HeartPulse, MapPin, Stethoscope, Users, FileText } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image-1');

  const features = [
    {
      icon: <Stethoscope className="w-10 h-10 text-primary" />,
      title: "Nationwide Doctor Search",
      description: "Find certified doctors across various specialties and locations in India.",
    },
    {
      icon: <HeartPulse className="w-10 h-10 text-primary" />,
      title: "AI Triage Chatbot",
      description: "Get instant guidance on your symptoms with our intelligent AI-powered chatbot.",
    },
    {
      icon: <Users className="w-10 h-10 text-primary" />,
      title: "Volunteer Network",
      description: "Connect with nearby volunteers and paramedics for first-aid and support.",
    },
    {
      icon: <FileText className="w-10 h-10 text-primary" />,
      title: "Digital Prescriptions",
      description: "Receive secure, digitally signed prescriptions you can use anywhere.",
    },
  ];

  const howItWorks = [
    {
      title: "Register & Create Profile",
      description: "Sign up in English, Hindi, or Punjabi to start your healthcare journey.",
    },
    {
      title: "Find Your Doctor",
      description: "Search for specialists and book a video or audio consultation.",
    },
    {
      title: "Get Healthcare",
      description: "Consult with your doctor, get prescriptions, and coordinate care seamlessly.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="relative w-full py-20 md:py-32 bg-card">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tight text-foreground">
                Life<span className="text-primary">सेतु</span>: Your Bridge to Better Health
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                All-in-one telemedicine and healthcare coordination. Access doctors, volunteers, and pharmacies from anywhere in India.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/dashboard">Access Portal</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-auto">
                {heroImage && (
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        fill
                        className="object-cover rounded-lg shadow-2xl"
                        data-ai-hint={heroImage.imageHint}
                        priority
                    />
                )}
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-20 md:py-28">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Comprehensive Healthcare at Your Fingertips</h2>
              <p className="max-w-3xl mx-auto text-muted-foreground md:text-lg">
                LifeBridge integrates every aspect of your healthcare needs into a single, easy-to-use platform.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="items-center">
                    <div className="p-4 bg-primary/10 rounded-full">{feature.icon}</div>
                    <CardTitle className="mt-4 font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="w-full py-20 md:py-28 bg-card">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">How LifeBridge Works</h2>
              <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">
                A simple, three-step process to manage your health.
              </p>
            </div>
            <div className="relative grid gap-12 md:grid-cols-3">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border hidden md:block" />
                {howItWorks.map((step, index) => (
                    <div key={step.title} className="relative flex flex-col items-center text-center">
                        <div className="mb-4 z-10 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                            {index + 1}
                        </div>
                        <h3 className="text-xl font-headline font-semibold mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                    </div>
                ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
