import { ArrowRight, Globe, Leaf, Trees } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { articles, communityTopics } from "@/lib/data";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  const mapImage = PlaceHolderImages.find(p => p.id === 'map-placeholder');

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        <section className="relative w-full pt-24 pb-12 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32">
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
                  For a Greener Tomorrow
                </h1>
                <p className="mx-auto max-w-[700px] text-lg md:text-xl">
                  Evergreen Futures is dedicated to preserving our planet for future generations. Join us in making a difference.
                </p>
              </div>
              <div className="space-x-4">
                <Button asChild size="lg">
                  <Link href="/donate">Get Involved</Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/education">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="mission" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Mission</div>
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Protecting Our Natural World</h2>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    We are committed to driving meaningful change through education, direct action, and community engagement. Our goal is to foster a global movement of environmental stewardship.
                  </p>
                </div>
                <ul className="grid gap-2 py-4">
                  <li>
                    <Leaf className="mr-2 inline-block h-4 w-4 text-primary" />
                    Promoting sustainable practices and biodiversity.
                  </li>
                  <li>
                    <Trees className="mr-2 inline-block h-4 w-4 text-primary" />
                    Restoring ecosystems through reforestation projects.
                  </li>
                  <li>
                    <Globe className="mr-2 inline-block h-4 w-4 text-primary" />
                    Advocating for policies that protect our environment.
                  </li>
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Image
                  src={PlaceHolderImages.find(p => p.id === 'mission-1')?.imageUrl || ''}
                  alt={PlaceHolderImages.find(p => p.id === 'mission-1')?.description || ''}
                  data-ai-hint={PlaceHolderImages.find(p => p.id === 'mission-1')?.imageHint}
                  width={400}
                  height={500}
                  className="mx-auto aspect-[4/5] overflow-hidden rounded-xl object-cover"
                />
                 <Image
                  src={PlaceHolderImages.find(p => p.id === 'mission-2')?.imageUrl || ''}
                  alt={PlaceHolderImages.find(p => p.id === 'mission-2')?.description || ''}
                  data-ai-hint={PlaceHolderImages.find(p => p.id === 'mission-2')?.imageHint}
                  width={400}
                  height={500}
                  className="mx-auto aspect-[4/5] overflow-hidden rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Educational Insights</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Knowledge is the first step towards change. Explore our articles to understand the environmental challenges we face and how we can solve them.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-8">
              {articles.slice(0,3).map((article) => {
                const articleImage = PlaceHolderImages.find(p => p.id === article.imageId);
                return (
                  <Card key={article.id} className="h-full flex flex-col">
                    <CardHeader>
                      {articleImage && (
                        <Image
                          src={articleImage.imageUrl}
                          alt={articleImage.description}
                          data-ai-hint={articleImage.imageHint}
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
                <Link href="/education">Explore All Articles <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="map" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Our Global Impact</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Discover our conservation projects around the world. See where we're making a difference.
              </p>
            </div>
            <div className="w-full max-w-4xl mx-auto rounded-xl overflow-hidden border shadow-lg">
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
                <Link href="/map">View Interactive Map <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="community" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Join the Conversation</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our community forum is a space for discussion, collaboration, and sharing ideas for a sustainable future.
              </p>
            </div>
            <div className="w-full max-w-4xl mx-auto space-y-4">
              {communityTopics.slice(0,3).map((topic) => (
                <Card key={topic.id} className="text-left">
                  <CardHeader>
                    <CardTitle className="font-headline text-lg">{topic.title}</CardTitle>
                    <CardDescription>
                      Posted by {topic.author} on {topic.date} &bull; {topic.replies} replies
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
             <div className="flex justify-center">
              <Button asChild>
                <Link href="/community">Visit Community Forum <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>
        
        <section id="summarizer" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 items-center">
              <div className="flex flex-col justify-center space-y-4 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">AI-Powered Insights</h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                  Use our cutting-edge AI tool to get concise summaries of long environmental reports and articles instantly. Stay informed, save time.
                </p>
                <Button asChild className="mx-auto">
                  <Link href="/summarizer">
                    Try the Summarizer
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
