
"use client";

import { useState } from "react";
import { Droplets, MapPin, Search, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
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
import { bloodBanks } from "@/lib/data";
import type { BloodBank } from "@/lib/types";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const locations = [...new Set(bloodBanks.map((b) => b.location))];

function BloodBankCard({ bank }: { bank: BloodBank }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">{bank.name}</CardTitle>
        <CardDescription className="flex items-center gap-2">
            <MapPin className="w-4 h-4"/> {bank.location}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm font-semibold mb-2">Available Blood Groups:</p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(bank.availability).map(([group, units]) => (
             units > 0 && <Badge key={group} variant="secondary">{group}: {units} units</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="outline">
          <Phone className="mr-2 h-4 w-4" /> Contact Bank
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function BloodAvailabilityPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Droplets className="w-8 h-8 text-primary" /> Blood Availability
        </h1>
        <p className="text-muted-foreground">
          Find available blood units in your city.
        </p>
      </header>
      <div className="mb-6 bg-card p-4 rounded-lg border">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select Blood Group" />
            </SelectTrigger>
            <SelectContent>
              {bloodGroups.map((group) => (
                <SelectItem key={group} value={group}>
                  {group}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select Location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((l) => (
                <SelectItem key={l} value={l}>
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
           <Button>
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
        </div>
      </div>
      <div className="flex-grow">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bloodBanks.map((bank) => (
            <BloodBankCard key={bank.id} bank={bank} />
          ))}
        </div>
      </div>
    </div>
  );
}
