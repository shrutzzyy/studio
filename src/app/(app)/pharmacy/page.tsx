
"use client";

import { useState } from "react";
import { Pill, MapPin, Search, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { pharmacies } from "@/lib/data";
import type { Pharmacy } from "@/lib/types";

function PharmacyCard({ pharmacy }: { pharmacy: Pharmacy }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">{pharmacy.name}</CardTitle>
        <CardDescription className="flex items-center gap-2">
          <MapPin className="w-4 h-4" /> {pharmacy.location}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">
            {pharmacy.isOpen247 ? "Open 24/7" : "Standard Hours"}
        </p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="outline">
          <Phone className="mr-2 h-4 w-4" /> Contact Pharmacy
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function PharmacyPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPharmacies = pharmacies.filter((pharmacy) =>
    pharmacy.medicines.some((med) =>
      med.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="flex flex-col h-full">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Pill className="w-8 h-8 text-primary" /> Pharmacy Search
        </h1>
        <p className="text-muted-foreground">
          Find pharmacies that have the medicine you need.
        </p>
      </header>
      <div className="mb-6 bg-card p-4 rounded-lg border">
        <div className="flex gap-4">
          <Input
            placeholder="Search for a medicine (e.g., Paracetamol)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button>
            <Search className="mr-2 h-4 w-4" />
            Search
          </Button>
        </div>
      </div>
      <div className="flex-grow">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {(searchTerm ? filteredPharmacies : pharmacies).map((pharmacy) => (
            <PharmacyCard key={pharmacy.id} pharmacy={pharmacy} />
          ))}
        </div>
         {searchTerm && filteredPharmacies.length === 0 && (
            <div className="text-center col-span-full py-12">
                <p className="text-muted-foreground">No pharmacies found with that medicine.</p>
            </div>
        )}
      </div>
    </div>
  );
}
