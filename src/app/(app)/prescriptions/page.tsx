import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { prescriptions } from "@/lib/data";
import type { Prescription } from "@/lib/types";

function PrescriptionCard({ prescription }: { prescription: Prescription }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="font-headline">Prescription</CardTitle>
                <CardDescription>Date: {prescription.date}</CardDescription>
            </div>
            <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Download
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 text-sm mb-4">
            <div>
                <p className="font-semibold">Patient</p>
                <p className="text-muted-foreground">{prescription.patientName}</p>
            </div>
             <div>
                <p className="font-semibold">Prescribing Doctor</p>
                <p className="text-muted-foreground">{prescription.doctorName}</p>
                <p className="text-xs text-muted-foreground">{prescription.doctorSpecialty}</p>
            </div>
        </div>
        <Separator className="my-4" />
        <div>
            <h4 className="font-semibold mb-2">Medications</h4>
            <ul className="space-y-2">
                {prescription.medications.map((med, index) => (
                    <li key={index} className="text-sm border-b pb-2 last:border-b-0">
                        <p className="font-medium text-foreground">{med.name}</p>
                        <div className="flex justify-between text-muted-foreground">
                            <span>Dosage: {med.dosage}</span>
                            <span>Frequency: {med.frequency}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
      </CardContent>
    </Card>
  );
}


export default function PrescriptionsPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline">My Prescriptions</h1>
        <p className="text-muted-foreground">Access and manage your digital health prescriptions.</p>
      </header>
      <div className="space-y-6">
        {prescriptions.map((prescription) => (
          <PrescriptionCard key={prescription.id} prescription={prescription} />
        ))}
      </div>
    </div>
  );
}
