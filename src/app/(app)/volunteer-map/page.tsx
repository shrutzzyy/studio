import Image from "next/image";
import { MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { volunteers } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

// These are arbitrary scaling factors for projecting lat/lng onto a flat image.
// In a real app, you would use a map library's projection functions.
const MAP_ORIGIN = { lat: 28.64, lng: 77.18 };
const MAP_SCALE = { lat: 5000, lng: 2500 };

export default function VolunteerMapPage() {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-background');

  return (
    <div className="flex flex-col h-full">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Volunteer & Paramedic Network</h1>
        <p className="text-muted-foreground">Find first-aid support and volunteers in your vicinity.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Live Map</CardTitle>
          <CardDescription>Hover over a pin to see volunteer details.</CardDescription>
        </CardHeader>
        <CardContent>
          <TooltipProvider>
            <div className="relative w-full h-[400px] md:h-[600px] rounded-lg overflow-hidden border">
              {mapImage ? (
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={mapImage.imageHint}
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                    <p>Map loading...</p>
                </div>
              )}
              {volunteers.map(volunteer => {
                const top = (MAP_ORIGIN.lat - volunteer.location.lat) * MAP_SCALE.lat;
                const left = (volunteer.location.lng - MAP_ORIGIN.lng) * MAP_SCALE.lng;
                
                return (
                  <Tooltip key={volunteer.id}>
                    <TooltipTrigger asChild>
                      <div
                        className="absolute transform -translate-x-1/2 -translate-y-1/2"
                        style={{ top: `${top}%`, left: `${left}%` }}
                      >
                        <MapPin
                          className={`h-8 w-8 drop-shadow-lg ${
                            volunteer.type === 'Paramedic'
                              ? 'text-red-500 fill-red-200'
                              : 'text-blue-500 fill-blue-200'
                          }`}
                        />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <div className="p-2 text-center">
                        <p className="font-bold">{volunteer.name}</p>
                        <Badge
                          variant={volunteer.type === 'Paramedic' ? 'destructive' : 'default'}
                          className="mt-1"
                        >
                          {volunteer.type}
                        </Badge>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </TooltipProvider>
        </CardContent>
      </Card>
    </div>
  );
}
