'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { ForumPost } from '@/lib/types';
import Link from 'next/link';

function ProfileSkeleton() {
    return (
        <div className="space-y-6">
            <Skeleton className="h-10 w-1/2" />
            <Skeleton className="h-6 w-1/3" />
            <div className="space-y-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </div>
        </div>
    )
}

export default function ProfilePage() {
    const router = useRouter();
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const userPostsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(collection(firestore, 'forum_posts'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
    }, [firestore, user]);

    const { data: posts, isLoading: arePostsLoading } = useCollection<ForumPost>(userPostsQuery);

    useEffect(() => {
        if (!isUserLoading && !user) {
            router.replace('/login');
        }
    }, [user, isUserLoading, router]);

    if (isUserLoading || !user) {
        return (
             <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
                <ProfileSkeleton />
             </div>
        )
    }

    return (
        <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
            <header className="mb-12">
                <h1 className="text-4xl font-bold font-headline">Your Profile, My Brother/Sister</h1>
                <p className="text-lg text-muted-foreground mt-2">
                    Welcome, {user.email}! See your contributions here.
                </p>
            </header>

            <section>
                <h2 className="text-2xl font-bold font-headline mb-4">Your Gists for Forum</h2>
                <div className="space-y-4">
                    {arePostsLoading && (
                        <>
                            <Skeleton className="h-24 w-full" />
                            <Skeleton className="h-24 w-full" />
                        </>
                    )}
                    {posts && posts.length > 0 && posts.map((post) => (
                        <Card key={post.id} className="hover:border-primary/50 hover:shadow-md transition-all">
                            <CardHeader>
                                <CardTitle className="font-headline text-xl">
                                <Link href={`/community/${post.id}`} className="hover:text-primary transition-colors">{post.title}</Link>
                                </CardTitle>
                                <CardDescription>
                                You posted this on {post.createdAt ? new Date(post.createdAt.seconds * 1000).toLocaleDateString() : '...'}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    ))}
                     {posts && posts.length === 0 && !arePostsLoading && (
                        <p className="text-muted-foreground text-center py-8">You never post anything yet, o. Go talk your mind!</p>
                    )}
                </div>
            </section>
        </div>
    )
}
