'use client';
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import type { ForumPost } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export function CommunityPreview() {
  const firestore = useFirestore();
  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'forum_posts'), orderBy('createdAt', 'desc'), limit(3));
  }, [firestore]);

  const { data: communityTopics, isLoading: areTopicsLoading } = useCollection<ForumPost>(postsQuery);

  return (
    <section id="community" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Join the Conversation</h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our community forum is a space for discussion, collaboration, and sharing ideas for a sustainable future.
          </p>
        </div>
        <div className="w-full max-w-4xl mx-auto space-y-4">
          {areTopicsLoading && (
            <>
              <Skeleton className="h-[105px] w-full" />
              <Skeleton className="h-[105px] w-full" />
              <Skeleton className="h-[105px] w-full" />
            </>
          )}
          {communityTopics?.map((topic) => (
             <Link href={`/community/${topic.id}`} key={topic.id} className="block">
              <Card className="text-left hover:border-primary/50 hover:shadow-md transition-all">
                <CardHeader>
                  <CardTitle className="font-headline text-lg">{topic.title}</CardTitle>
                  <CardDescription>
                    Posted by user {topic.userId.substring(0, 6)} &bull; {topic.createdAt ? new Date(topic.createdAt.seconds * 1000).toLocaleDateString() : '...'}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
         <div className="flex justify-center">
          <Button asChild>
            <Link href="/community">Visit Community Forum <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
