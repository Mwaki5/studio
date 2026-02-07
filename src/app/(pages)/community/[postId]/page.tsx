'use client';

import { useParams } from 'next/navigation';
import { useDoc, useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { doc, collection, query, orderBy, serverTimestamp } from 'firebase/firestore';
import type { ForumPost, ForumReply } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

function PostSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-20 w-full" />
        </div>
    )
}

function ReplySkeleton() {
    return (
        <div className="space-y-4 pt-4">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
        </div>
    )
}


export default function PostPage() {
    const params = useParams();
    const postId = params.postId as string;
    const firestore = useFirestore();
    const { user } = useUser();
    const [replyContent, setReplyContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const postRef = useMemoFirebase(() => {
        if (!firestore || !postId) return null;
        return doc(firestore, 'forum_posts', postId);
    }, [firestore, postId]);

    const { data: post, isLoading: isPostLoading } = useDoc<ForumPost>(postRef);

    const repliesQuery = useMemoFirebase(() => {
        if (!firestore || !postId) return null;
        return query(collection(firestore, 'forum_posts', postId, 'forum_replies'), orderBy('createdAt', 'asc'));
    }, [firestore, postId]);
    
    const { data: replies, isLoading: areRepliesLoading } = useCollection<ForumReply>(repliesQuery);

    const handleReplySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!replyContent.trim() || !user || !firestore || !postId) return;

        setIsSubmitting(true);

        const newReply = {
            userId: user.uid,
            postId: postId,
            content: replyContent,
            createdAt: serverTimestamp(),
        };

        const repliesCollection = collection(firestore, 'forum_posts', postId, 'forum_replies');
        addDocumentNonBlocking(repliesCollection, newReply)
          .then(() => {
            setReplyContent('');
            setIsSubmitting(false);
          })
    };


    return (
        <div className="container mx-auto max-w-3xl px-4 py-12 md:py-20">
            {isPostLoading && <PostSkeleton />}
            {post && (
                 <Card className="mb-8">
                    <CardHeader>
                        <CardTitle className="font-headline text-3xl">{post.title}</CardTitle>
                        <CardDescription>
                            Posted by <span className="font-medium text-foreground">user {post.userId.substring(0,6)}</span> &bull; {post.createdAt ? new Date(post.createdAt.seconds * 1000).toLocaleDateString() : '...'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-wrap">{post.content}</p>
                    </CardContent>
                </Card>
            )}

            <h2 className="text-2xl font-bold font-headline mb-4">Replies</h2>

            <div className="space-y-4 mb-8">
                {areRepliesLoading && <ReplySkeleton />}
                {replies && replies.map((reply) => (
                    <Card key={reply.id} className="bg-secondary">
                        <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground mb-2">
                                <span className="font-medium text-foreground">user {reply.userId.substring(0,6)}</span> &bull; {reply.createdAt ? new Date(reply.createdAt.seconds * 1000).toLocaleDateString() : '...'}
                            </p>
                            <p>{reply.content}</p>
                        </CardContent>
                    </Card>
                ))}
                {replies && replies.length === 0 && !areRepliesLoading && (
                    <p className="text-muted-foreground">Be the first to reply!</p>
                )}
            </div>

            {user && (
                <form onSubmit={handleReplySubmit}>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-xl">Add Your Reply</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Textarea
                                value={replyContent}
                                onChange={(e) => setReplyContent(e.target.value)}
                                placeholder="Write your reply here..."
                                rows={5}
                                required
                            />
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" disabled={isSubmitting || !replyContent.trim()}>
                                {isSubmitting ? 'Posting...' : 'Post Reply'}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            )}
        </div>
    );
}
