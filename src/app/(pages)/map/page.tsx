import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { conservationProjects } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MapPin } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Projects Map",
};

export default function MapPage() {
  const mapImage = PlaceHolderImages.find(p => p.id === 'map-placeholder');

  return (
    <div>
      <div className="relative h-[50vh] bg-secondary flex items-center justify-center">
         {mapImage && (
            <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                data-ai-hint={mapImage.imageHint}
                fill
                className="object-cover"
            />
         )}
         <div className="absolute inset-0 bg-black/50"></div>
         <div className="relative text-center text-white p-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline">Our Work Across the World</h1>
            <p className="text-lg md:text-xl mt-2 max-w-3xl mx-auto">
              Discover our conservation projects around the world. This map will be interactive with a Google Maps API key.
            </p>
         </div>
      </div>
      <div className="container mx-auto px-4 py-12 md:py-20">
        <h2 className="text-3xl font-bold font-headline text-center mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {conservationProjects.map((project) => (
            <Card key={project.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-primary" />
                    {project.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
