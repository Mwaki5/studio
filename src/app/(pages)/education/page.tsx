'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from 'firebase/firestore';
import type { Article, Image as AppImage } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

export default function EducationPage() {
  const firestore = useFirestore();

  const articlesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'articles'), orderBy('title', 'asc'));
  }, [firestore]);
  const { data: articles, isLoading: areArticlesLoading } = useCollection<Article>(articlesQuery);

  const imagesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'images'));
  }, [firestore]);
  const { data: images, isLoading: areImagesLoading } = useCollection<AppImage>(imagesQuery);

  const articlesWithImages = useMemo(() => {
    if (!articles || !images) return [];
    return articles.map(article => {
      const image = images.find(img => img.id === article.imageId);
      return { ...article, image };
    });
  }, [articles, images]);
  
  const isLoading = areArticlesLoading || areImagesLoading;
  
  return (
     <div className="container mx-auto px-4 py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary">Educational Resources</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
          Explore our collection of articles, guides, and research on environmental conservation. Knowledge is the first step towards change.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {isLoading && Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="p-0">
                <Skeleton className="aspect-video w-full" />
            </CardHeader>
            <CardContent className="pt-6">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-16 w-full" />
            </CardContent>
          </Card>
        ))}
        {articlesWithImages.map((article) => (
          <Link href="#" key={article.id} className="group">
            <Card className="h-full flex flex-col overflow-hidden transition-all group-hover:shadow-xl group-hover:-translate-y-1">
              {article.image && (
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={article.image.imageUrl}
                    alt={article.image.description}
                    data-ai-hint={article.image.imageHint}
                    width={400}
                    height={225}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline group-hover:text-primary transition-colors">{article.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">{article.excerpt}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
        {!isLoading && articlesWithImages.length === 0 && (
            <p className="text-muted-foreground col-span-full text-center">No articles found. Please add some to the 'articles' collection in Firestore.</p>
        )}
      </div>
    </div>
  );
}
