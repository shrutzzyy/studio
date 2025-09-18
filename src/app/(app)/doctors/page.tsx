
"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Video, Phone, Calendar, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { doctors } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Doctor } from "@/lib/types";

const specialties = [...new Set(doctors.map((d) => d.specialty))];
const locations = [...new Set(doctors.map((d) => d.location))];

function DoctorCard({ doctor, onBook }: { doctor: Doctor, onBook: (doctor: Doctor) => void }) {
  const imageUrl = PlaceHolderImages.find(img => img.id === doctor.image)?.imageUrl || "";

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row gap-4 items-start">
        <Image
          src={imageUrl}
          alt={`Portrait of ${doctor.name}`}
          width={80}
          height={80}
          className="rounded-full border"
          data-ai-hint="doctor portrait"
        />
        <div className="grid gap-1">
          <CardTitle className="font-headline">{doctor.name}</CardTitle>
          <CardDescription>{doctor.specialty}</CardDescription>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{doctor.rating} ({doctor.reviews} reviews)</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">{doctor.location}</p>
        <div className="mt-2 flex gap-2">
            <Badge variant="secondary"><Video className="w-3 h-3 mr-1"/> Video</Badge>
            <Badge variant="secondary"><Phone className="w-3 h-3 mr-1"/> Audio</Badge>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={() => onBook(doctor)}>
          <Calendar className="mr-2 h-4 w-4" /> Book Appointment
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function DoctorsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleBookClick = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
    setSelectedTime(null);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Find a Doctor</h1>
        <p className="text-muted-foreground">Search for specialists and book your consultation.</p>
      </header>
      <div className="mb-6 bg-card p-4 rounded-lg border">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input placeholder="Search by name..." className="lg:col-span-2" />
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Specialty" />
            </SelectTrigger>
            <SelectContent>
              {specialties.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex-grow">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} onBook={handleBookClick} />
          ))}
        </div>
      </div>

      {selectedDoctor && (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Book Appointment with {selectedDoctor.name}</DialogTitle>
              <DialogDescription>Select an available time slot for your consultation.</DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <h4 className="font-semibold mb-3">Available Slots</h4>
              <div className="grid grid-cols-3 gap-2">
                {selectedDoctor.availability.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button disabled={!selectedTime}>Confirm Booking</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
