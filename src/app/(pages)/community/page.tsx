'use client';

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PlusCircle, Search } from "lucide-react";
import Link from "next/link";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import type { ForumPost } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function CommunityPage() {
  const firestore = useFirestore();
  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'forum_posts'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: posts, isLoading } = useCollection<ForumPost>(postsQuery);

  return (
    <div className="bg-secondary">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline text-primary">Our Community Forum</h1>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Oya, connect, share, and learn with your brothers and sisters who love the environment.
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Find topics..." className="pl-10" />
                </div>
                 <Button asChild>
                  <Link href="/community/new">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Start New Gist
                  </Link>
                </Button>
            </div>

            <div className="space-y-4">
              {isLoading && (
                <>
                  <Skeleton className="h-28 w-full" />
                  <Skeleton className="h-28 w-full" />
                  <Skeleton className="h-28 w-full" />
                </>
              )}
              {posts?.map((post) => (
                <Card key={post.id} className="hover:border-primary/50 hover:shadow-md transition-all">
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">
                      <Link href={`/community/${post.id}`} className="hover:text-primary transition-colors">{post.title}</Link>
                    </CardTitle>
                    <CardDescription>
                      Post by <span className="font-medium text-foreground">user {post.userId.substring(0,6)}</span> &bull; {post.createdAt ? new Date(post.createdAt.seconds * 1000).toLocaleDateString() : '...'}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>

            <div className="flex justify-center mt-12">
                {/* <Button variant="outline">Load More</Button> */}
            </div>
        </div>
      </div>
    </div>
  );
}
