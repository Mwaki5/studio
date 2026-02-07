'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useUser, useFirestore } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import { Label } from '@/components/ui/label';

export default function NewTopicPage() {
  const router = useRouter();
  const { user } = useUser();
  const firestore = useFirestore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !user || !firestore) return;

    setIsLoading(true);

    const newPost = {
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
          setIsLoading(false);
        }
      });
  };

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
