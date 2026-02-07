'use client';
import { ArrowRight, Globe, Leaf, Trees } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CommunityPreview } from "@/components/community-preview";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import type { Article, Image as AppImage } from "@/lib/types";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const firestore = useFirestore();

  const articlesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'articles'), orderBy('title', 'asc'), limit(3));
  }, [firestore]);
  const { data: articles, isLoading: areArticlesLoading } = useCollection<Article>(articlesQuery);

  const imagesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'images'));
  }, [firestore]);
  const { data: images, isLoading: areImagesLoading } = useCollection<AppImage>(imagesQuery);

  const isLoading = areArticlesLoading || areImagesLoading;

  const articlesWithImages = useMemo(() => {
    if (!articles || !images) return [];
    return articles.map(article => {
      const image = images.find(img => img.id === article.imageId);
      return { ...article, image };
    });
  }, [articles, images]);

  const heroImage = useMemo(() => images?.find(p => p.id === 'hero-background'), [images]);
  const mapImage = useMemo(() => images?.find(p => p.id === 'map-placeholder'), [images]);
  const missionImage1 = useMemo(() => images?.find(p => p.id === 'mission-1'), [images]);
  const missionImage2 = useMemo(() => images?.find(p => p.id === 'mission-2'), [images]);
  const visionImage1 = useMemo(() => images?.find(p => p.id === 'vision-1'), [images]);
  const visionImage2 = useMemo(() => images?.find(p => p.id === 'vision-2'), [images]);


  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        <section className="relative w-full pt-24 pb-12 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32">
          {isLoading && <Skeleton className="absolute inset-0" />}
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              fill
              className="object-cover object-center -z-10"
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/50 -z-10"></div>
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center text-primary-foreground">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
                  For a Greener Tomorrow, O!
                </h1>
                <p className="mx-auto max-w-[700px] text-lg md:text-xl">
                  Evergreen Futures, we are serious about keeping our planet safe for our children's children. Abeg, come and join us to make a difference, ehn?
                </p>
              </div>
              <div className="space-x-4">
                <Button asChild size="lg">
                  <Link href="/donate">Come, Join Us</Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/education">Learn More, O</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="mission" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                    <div className="flex flex-col justify-center space-y-6">
                        <div className="space-y-2">
                            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Mission & Vision</div>
                            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">For Our Land, For Our Future</h2>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-xl font-bold font-headline text-primary">Our Mission</h3>
                                <p className="text-muted-foreground md:text-lg/relaxed">
                                    We are committed to making real change, by teaching our people, by doing the work, and by coming together. We want everyone, all over the world, to join hands and take care of our environment.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold font-headline text-primary">Our Vision</h3>
                                <p className="text-muted-foreground md:text-lg/relaxed">
                                    Our vision is for a beautiful green Africa, where people and nature live together in peace. We see a future where our forests are full, our rivers are clean, and our children can enjoy the blessings of this land.
                                </p>
                            </div>
                        </div>
                        <ul className="grid gap-2 py-4">
                        <li>
                            <Leaf className="mr-2 inline-block h-4 w-4 text-primary" />
                            We are promoting better ways to live with nature.
                        </li>
                        <li>
                            <Trees className="mr-2 inline-block h-4 w-4 text-primary" />
                            Planting trees to bring back our forests.
                        </li>
                        <li>
                            <Globe className="mr-2 inline-block h-4 w-4 text-primary" />
                            Speaking to the big people to make laws that protect our land.
                        </li>
                        </ul>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {isLoading ? (
                            <>
                                <Skeleton className="aspect-[4/5] w-full rounded-xl"/>
                                <Skeleton className="aspect-[4/5] w-full rounded-xl"/>
                                <Skeleton className="aspect-[4/5] w-full rounded-xl"/>
                                <Skeleton className="aspect-[4/5] w-full rounded-xl"/>
                            </>
                        ) : (
                        <>
                            {missionImage1 && <Image
                            src={missionImage1.imageUrl}
                            alt={missionImage1.description}
                            data-ai-hint={missionImage1.imageHint}
                            width={400}
                            height={500}
                            className="mx-auto aspect-[4/5] overflow-hidden rounded-xl object-cover"
                            />}
                            {missionImage2 && <Image
                            src={missionImage2.imageUrl}
                            alt={missionImage2.description}
                            data-ai-hint={missionImage2.imageHint}
                            width={400}
                            height={500}
                            className="mx-auto aspect-[4/5] overflow-hidden rounded-xl object-cover"
                            />}
                            {visionImage1 && <Image
                            src={visionImage1.imageUrl}
                            alt={visionImage1.description}
                            data-ai-hint={visionImage1.imageHint}
                            width={400}
                            height={500}
                            className="mx-auto aspect-[4/5] overflow-hidden rounded-xl object-cover"
                            />}
                            {visionImage2 && <Image
                            src={visionImage2.imageUrl}
                            alt={visionImage2.description}
                            data-ai-hint={visionImage2.imageHint}
                            width={400}
                            height={500}
                            className="mx-auto aspect-[4/5] overflow-hidden rounded-xl object-cover"
                            />}
                        </>
                        )}
                    </div>
                </div>
            </div>
        </section>

        <section id="education" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Come and Learn</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  To make a change, you must first have knowledge, ehn? Come and read our articles to understand the problems our environment is facing and how we can solve them together.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-8">
              {isLoading && Array.from({length:3}).map((_,i) => 
                <Card key={i}>
                    <CardHeader>
                        <Skeleton className="w-full h-40 mb-4 rounded-lg"/>
                        <Skeleton className="h-6 w-3/4"/>
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-12 w-full"/>
                    </CardContent>
                </Card>
              )}
              {articlesWithImages.map((article) => {
                return (
                  <Card key={article.id} className="h-full flex flex-col">
                    <CardHeader>
                      {article.image && (
                        <Image
                          src={article.image.imageUrl}
                          alt={article.image.description}
                          data-ai-hint={article.image.imageHint}
                          width={400}
                          height={225}
                          className="mb-4 rounded-lg object-cover"
                        />
                      )}
                      <CardTitle className="font-headline">{article.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="text-sm text-muted-foreground">{article.excerpt}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
            <div className="flex justify-center">
              <Button asChild>
                <Link href="/education">See All Articles <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="map" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Our Work Across the World</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Come and see the work we are doing all over the world. See where we are making a change.
              </p>
            </div>
            <div className="w-full max-w-4xl mx-auto rounded-xl overflow-hidden border shadow-lg">
              {isLoading && <Skeleton className="aspect-[2/1] w-full" />}
              {mapImage && (
                <Link href="/map">
                  <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    data-ai-hint={mapImage.imageHint}
                    width={1200}
                    height={600}
                    className="aspect-[2/1] w-full object-cover"
                  />
                </Link>
              )}
            </div>
             <div className="flex justify-center">
              <Button asChild>
                <Link href="/map">See the Map <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        <CommunityPreview />
      </main>
    </div>
  );
}
