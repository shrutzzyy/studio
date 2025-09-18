
'use client';
import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  CreditCard,
  DollarSign,
  FileText,
  Menu,
  Package2,
  Search,
  Stethoscope,
  Users,
  Video,
} from 'lucide-react';
import { useChatbot } from '@/contexts/ChatbotContext';
import { useRef } from 'react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { appointments } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Dashboard() {
  const { setIsOpen } = useChatbot();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const upcomingAppointment = appointments.find(
    (a) => a.status === 'Upcoming'
  );
  
  const getDoctorImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  }

  const handleJoinCall = () => {
    // In a real app, this would open a video call client.
    // For now, it will just log to the console.
    console.log("Joining call...");
    alert("Joining video call...");
  }

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Welcome back!</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Find a Doctor
            </CardTitle>
            <Stethoscope className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Search specialists and book a consultation.
            </p>
            <Button asChild className="mt-2" size="sm">
              <Link href="/doctors">Search Now</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              My Prescriptions
            </CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              View your digital prescriptions.
            </p>
             <Button asChild className="mt-2" size="sm" variant="outline">
              <Link href="/prescriptions">View All</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Symptom Checker
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             <p className="text-xs text-muted-foreground">
              Use our AI chatbot for initial guidance.
            </p>
             <Button className="mt-2" size="sm" onClick={() => setIsOpen(true)}>
              Start Check
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Volunteer Network
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             <p className="text-xs text-muted-foreground">
              Find nearby first-aid volunteers.
            </p>
             <Button asChild className="mt-2" size="sm" variant="outline">
              <Link href="/volunteer-map">View Map</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Upcoming Appointments</CardTitle>
              <CardDescription>
                Your scheduled teleconsultations.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/doctors">
                Book New
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Doctor</TableHead>
                  <TableHead className="hidden xl:table-column">
                    Type
                  </TableHead>
                  <TableHead className="hidden md:table-cell">
                    Date & Time
                  </TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.filter(a => a.status === 'Upcoming').map(appointment => (
                <TableRow key={appointment.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="hidden h-9 w-9 sm:flex">
                        <AvatarImage src={getDoctorImage(appointment.doctor.image)} alt="Avatar" />
                        <AvatarFallback>{appointment.doctor.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{appointment.doctor.name}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                         ({appointment.doctor.specialty})
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden xl:table-column">
                    <Badge className="text-xs" variant={appointment.type === 'Video' ? "default" : "secondary"}>
                      {appointment.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {appointment.date} at {appointment.time}
                  </TableCell>
                  <TableCell className="text-right">
                     <Button size="sm" variant="outline" onClick={handleJoinCall}><Video className="mr-2 h-4 w-4"/>Join Call</Button>
                  </TableCell>
                </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Health Records</CardTitle>
            <CardDescription>
              Quick access to your reports and records.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
              <input type="file" ref={fileInputRef} className="hidden" />
              <Button onClick={handleUploadClick}>Upload a Report</Button>
              <Button variant="outline">View All Records</Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
