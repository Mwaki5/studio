'use client';

import { useParams, useRouter } from 'next/navigation';
import { useDoc, useCollection, useFirestore, useUser, useMemoFirebase, deleteDocumentNonBlocking } from '@/firebase';
import { doc, collection, query, orderBy, serverTimestamp } from 'firebase/firestore';
import type { ForumPost, ForumReply } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Trash2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import Link from 'next/link';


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
    const router = useRouter();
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

        const newReply: Omit<ForumReply, 'id'> = {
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

    const handleDeletePost = () => {
        if (!postRef) return;
        deleteDocumentNonBlocking(postRef);
        router.push('/community');
    }

    const handleDeleteReply = (replyId: string) => {
        if(!firestore || !postId) return;
        const replyRef = doc(firestore, 'forum_posts', postId, 'forum_replies', replyId);
        deleteDocumentNonBlocking(replyRef);
    }


    return (
        <div className="container mx-auto max-w-3xl px-4 py-12 md:py-20">
            {isPostLoading && <PostSkeleton />}
            {post && (
                 <Card className="mb-8">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="font-headline text-3xl">{post.title}</CardTitle>
                                <CardDescription>
                                    Posted by <span className="font-medium text-foreground">user {post.userId.substring(0,6)}</span> &bull; {post.createdAt ? new Date(post.createdAt.seconds * 1000).toLocaleDateString() : '...'}
                                </CardDescription>
                            </div>
                            {user && user.uid === post.userId && (
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                        <AlertDialogTitle>You sure say you want do this?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            If you delete this, e don go forever. Your post will commot permanently.
                                        </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={handleDeletePost}>Delete am</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-wrap">{post.content}</p>
                    </CardContent>
                </Card>
            )}
             {!post && !isPostLoading && <p className="text-center text-muted-foreground">We no see this post, o.</p>}

            <h2 className="text-2xl font-bold font-headline mb-4">Replies to this Gist</h2>

            <div className="space-y-4 mb-8">
                {areRepliesLoading && <ReplySkeleton />}
                {replies && replies.map((reply) => (
                    <Card key={reply.id} className="bg-secondary">
                        <CardContent className="pt-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-2">
                                        <span className="font-medium text-foreground">user {reply.userId.substring(0,6)}</span> &bull; {reply.createdAt ? new Date(reply.createdAt.seconds * 1000).toLocaleDateString() : '...'}
                                    </p>
                                    <p>{reply.content}</p>
                                </div>
                                 {user && user.uid === reply.userId && (
                                     <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                            <AlertDialogTitle>You sure say you want do this?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                If you delete this, e don go forever. Your reply will commot permanently.
                                            </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => handleDeleteReply(reply.id)}>Delete am</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {replies && replies.length === 0 && !areRepliesLoading && (
                    <p className="text-muted-foreground">Be the first person to talk here!</p>
                )}
            </div>

            {user && (
                <form onSubmit={handleReplySubmit}>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-xl">Drop Your Own Reply</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Textarea
                                value={replyContent}
                                onChange={(e) => setReplyContent(e.target.value)}
                                placeholder="Write your reply here, my friend..."
                                rows={5}
                                required
                            />
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" disabled={isSubmitting || !replyContent.trim()}>
                                {isSubmitting ? 'We de post am...' : 'Post Your Reply'}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            )}
            {!user && !isPostLoading && (
                <Card className="text-center p-8">
                    <CardTitle>Come join the talk</CardTitle>
                    <CardDescription className="mt-2 mb-4">You must enter inside before you can reply to post, ehn.</CardDescription>
                    <Button asChild>
                        <Link href="/login">Enter</Link>
                    </Button>
                </Card>
            )}
        </div>
    );
}
