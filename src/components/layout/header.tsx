'use client';

import Link from 'next/link';
import { Leaf, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { useUser } from '@/firebase';
import { UserNav } from '@/components/user-nav';

const navLinks = [
  { href: '/education', label: 'Education' },
  { href: '/map', label: 'Projects Map' },
  { href: '/community', label: 'Community' },
];

export function Header() {
  const { user, isUserLoading } = useUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              Evergreen Futures
            </span>
          </Link>
        </div>
        <nav className="hidden flex-1 items-center space-x-6 text-sm font-medium md:flex">
          {navLinks.map(({ href, label }) => (
            <Link key={label} href={href} className="text-foreground/60 transition-colors hover:text-foreground/80">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          {isUserLoading ? (
            <div className="h-10 w-20 animate-pulse rounded-md bg-muted" />
          ) : user ? (
            <UserNav />
          ) : (
            <div className="hidden sm:flex items-center space-x-2">
              <Button variant="ghost" asChild>
                <Link href="/login">Enter</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Join Us</Link>
              </Button>
            </div>
          )}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col space-y-4 pt-6">
                  {navLinks.map(({ href, label }) => (
                    <SheetClose asChild key={label}>
                      <Link href={href} className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground">
                        {label}
                      </Link>
                    </SheetClose>
                  ))}
                  <hr/>
                   {user ? (
                      <>
                        <SheetClose asChild>
                          <Link href="/profile" className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground">
                            Profile
                          </Link>
                        </SheetClose>
                         <SheetClose asChild>
                            <Button asChild>
                                <Link href="/donate">Donate Now, O!</Link>
                            </Button>
                        </SheetClose>
                      </>
                   ) : (
                    <>
                     <SheetClose asChild>
                          <Link href="/login" className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground">
                            Enter
                          </Link>
                        </SheetClose>
                        <SheetClose asChild>
                          <Link href="/signup" className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground">
                           Join Us
                          </Link>
                        </SheetClose>
                    </>
                   )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
