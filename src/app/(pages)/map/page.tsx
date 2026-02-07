'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query } from 'firebase/firestore';
import type { Project, Image as AppImage } from "@/lib/types";
import { MapPin } from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function MapPage() {
  const firestore = useFirestore();

  const projectsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'projects'));
  }, [firestore]);
  const { data: projects, isLoading: areProjectsLoading } = useCollection<Project>(projectsQuery);

  const imagesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'images'));
  }, [firestore]);
  const { data: images, isLoading: areImagesLoading } = useCollection<AppImage>(imagesQuery);

  const mapImage = useMemo(() => {
      if (!images) return null;
      return images.find(p => p.id === 'map-placeholder');
  }, [images]);

  const isLoading = areProjectsLoading || areImagesLoading;

  return (
    <div>
      <div className="relative h-[50vh] bg-secondary flex items-center justify-center">
         {isLoading && <Skeleton className="absolute inset-0" />}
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
          {isLoading && Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}><CardHeader><Skeleton className="h-6 w-3/4"/></CardHeader><CardContent><Skeleton className="h-12 w-full"/></CardContent></Card>
          ))}
          {projects?.map((project) => (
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
           {!isLoading && projects?.length === 0 && <p className="text-muted-foreground col-span-full text-center">No projects found. Please add some to the 'projects' collection in Firestore.</p>}
        </div>
      </div>
    </div>
  );
}
