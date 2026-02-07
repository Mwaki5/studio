'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useUser, useFirestore } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import type { ForumPost } from '@/lib/types';

export default function NewTopicPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login?redirect=/community/new');
    }
  }, [user, isUserLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !user || !firestore) return;

    setIsLoading(true);

    const newPost: Omit<ForumPost, 'id'> = {
      userId: user.uid,
      title,
      content,
      createdAt: serverTimestamp(),
    };

    const postsCollection = collection(firestore, 'forum_posts');
    addDocumentNonBlocking(postsCollection, newPost)
      .then((docRef) => {
        if (docRef) {
          router.push(`/community/${docRef.id}`);
        } else {
          // Handle case where docRef is not returned, e.g., due to an error handled in addDocumentNonBlocking
          setIsLoading(false);
        }
      });
  };

  if (isUserLoading || !user) {
    return (
        <div className="container mx-auto max-w-2xl px-4 py-12 md:py-20">
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-48" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-36 w-full" />
                    </div>
                    <Skeleton className="h-11 w-32" />
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 md:py-20">
      <Card>
        <CardHeader>
          <CardTitle>Create a New Topic</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What's your topic about?"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your post content here."
                required
                rows={10}
              />
            </div>
            <Button type="submit" disabled={isLoading || !title || !content}>
              {isLoading ? 'Submitting...' : 'Submit Topic'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
