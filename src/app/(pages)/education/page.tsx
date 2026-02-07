import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { articles } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Educational Resources",
};

export default function EducationPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary">Educational Resources</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
          Explore our collection of articles, guides, and research on environmental conservation. Knowledge is the first step towards change.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => {
          const articleImage = PlaceHolderImages.find(p => p.id === article.imageId);
          return (
            <Link href="#" key={article.id} className="group">
              <Card className="h-full flex flex-col overflow-hidden transition-all group-hover:shadow-xl group-hover:-translate-y-1">
                {articleImage && (
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={articleImage.imageUrl}
                      alt={articleImage.description}
                      data-ai-hint={articleImage.imageHint}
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
          );
        })}
      </div>
    </div>
  );
}
