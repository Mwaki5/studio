import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Leaf } from "lucide-react";

export const metadata = {
  title: "Donate",
};

export default function DonatePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Heart className="inline-block h-4 w-4 mr-1" />
            Support Our Cause
          </div>
          <h1 className="text-4xl font-bold font-headline tracking-tight">Your Donation Matters</h1>
          <p className="text-lg text-muted-foreground">
            Every contribution, no matter the size, helps us protect vulnerable ecosystems, advocate for environmental policy, and educate the public. Together, we can create a sustainable future.
          </p>
          <div className="space-y-2 text-muted-foreground">
            <p className="flex items-center"><Leaf className="h-5 w-5 mr-2 text-primary" /> Fund vital reforestation projects.</p>
            <p className="flex items-center"><Leaf className="h-5 w-5 mr-2 text-primary" /> Support wildlife conservation efforts.</p>
            <p className="flex items-center"><Leaf className="h-5 w-5 mr-2 text-primary" /> Power our educational outreach programs.</p>
          </div>
        </div>
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Make a Donation</CardTitle>
            <CardDescription>Choose an amount or enter your own.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup defaultValue="50" className="grid grid-cols-3 gap-4">
              <div>
                <RadioGroupItem value="25" id="r1" className="peer sr-only" />
                <Label htmlFor="r1" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                  $25
                </Label>
              </div>
              <div>
                <RadioGroupItem value="50" id="r2" className="peer sr-only" />
                <Label htmlFor="r2" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                  $50
                </Label>
              </div>
              <div>
                <RadioGroupItem value="100" id="r3" className="peer sr-only" />
                <Label htmlFor="r3" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                  $100
                </Label>
              </div>
            </RadioGroup>
            
            <div className="flex items-center space-x-2">
              <span className="text-muted-foreground">$</span>
              <Input type="number" placeholder="Custom Amount" className="flex-1" />
            </div>

            <Select defaultValue="once">
              <SelectTrigger>
                <SelectValue placeholder="Frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="once">One-Time</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>

            <Button className="w-full" size="lg">
              Donate Now
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
