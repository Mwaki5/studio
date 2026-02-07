import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { communityTopics } from "@/lib/data";
import { PlusCircle, Search } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Community Forum",
};

export default function CommunityPage() {
  return (
    <div className="bg-secondary">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline text-primary">Community Forum</h1>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Connect, share, and learn with fellow environmental enthusiasts.
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search topics..." className="pl-10" />
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-5 w-5" />
                    New Topic
                </Button>
            </div>

            <div className="space-y-4">
              {communityTopics.map((topic) => (
                <Card key={topic.id} className="hover:border-primary/50 hover:shadow-md transition-all">
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">
                      <Link href="#" className="hover:text-primary transition-colors">{topic.title}</Link>
                    </CardTitle>
                    <CardDescription>
                      Posted by <span className="font-medium text-foreground">{topic.author}</span> &bull; {topic.date}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter>
                     <p className="text-sm text-muted-foreground">{topic.replies} replies</p>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <div className="flex justify-center mt-12">
                <Button variant="outline">Load More</Button>
            </div>
        </div>
      </div>
    </div>
  );
}
