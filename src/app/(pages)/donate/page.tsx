'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, Leaf, Phone } from "lucide-react";
import { useState } from "react";

export default function DonatePage() {
  const [amount, setAmount] = useState("500");
  const [customAmount, setCustomAmount] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleAmountChange = (value: string) => {
    setAmount(value);
    setCustomAmount("");
  }

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setAmount("");
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Heart className="inline-block h-4 w-4 mr-1" />
            Support Our Work
          </div>
          <h1 className="text-4xl font-bold font-headline tracking-tight">Your Donation Makes an Impact</h1>
          <p className="text-lg text-muted-foreground">
            Your contribution, no matter the size, helps us protect our lands and wildlife, advocate for better environmental policies, and educate our communities. Together, we can build a greener future.
          </p>
          <div className="space-y-2 text-muted-foreground">
            <p className="flex items-center"><Leaf className="h-5 w-5 mr-2 text-primary" /> Reforestation projects.</p>
            <p className="flex items-center"><Leaf className="h-5 w-5 mr-2 text-primary" /> Wildlife conservation efforts.</p>
            <p className="flex items-center"><Leaf className="h-5 w-5 mr-2 text-primary" /> Community education programs.</p>
          </div>
        </div>
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Make a Donation</CardTitle>
            <CardDescription>Choose your preferred payment method.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="mpesa" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="mpesa">M-Pesa (Kenya)</TabsTrigger>
                <TabsTrigger value="card">Card / Other</TabsTrigger>
              </TabsList>
              <TabsContent value="mpesa" className="pt-6">
                <div className="space-y-6">
                    <RadioGroup value={amount} onValueChange={handleAmountChange} className="grid grid-cols-3 gap-4">
                      <div>
                        <RadioGroupItem value="250" id="r1-mpesa" className="peer sr-only" />
                        <Label htmlFor="r1-mpesa" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                          KES 250
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="500" id="r2-mpesa" className="peer sr-only" />
                        <Label htmlFor="r2-mpesa" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                          KES 500
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="1000" id="r3-mpesa" className="peer sr-only" />
                        <Label htmlFor="r3-mpesa" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                          KES 1000
                        </Label>
                      </div>
                    </RadioGroup>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-muted-foreground">KES</span>
                      <Input type="number" placeholder="Custom amount" value={customAmount} onChange={handleCustomAmountChange} className="flex-1" />
                    </div>

                    <div className="space-y-4 rounded-md border border-dashed p-4">
                        <h4 className="font-semibold">How to Pay with M-Pesa</h4>
                        <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                            <li>Go to your M-Pesa menu.</li>
                            <li>Select "Lipa na M-Pesa".</li>
                            <li>Select "Pay Bill".</li>
                            <li>Enter Business No: <strong className="text-foreground">123456</strong></li>
                            <li>Enter Account No: <strong className="text-foreground">EVERGREEN</strong></li>
                            <li>Enter the amount you wish to donate.</li>
                            <li>Enter your M-Pesa PIN and confirm.</li>
                        </ol>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                         <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                         <Input id="phone" type="tel" placeholder="e.g. 0712345678" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="pl-10" />
                      </div>
                       <p className="text-xs text-muted-foreground">We'll send a confirmation receipt to this number.</p>
                    </div>

                    <Button className="w-full" size="lg">
                      Complete Donation
                    </Button>
                </div>
              </TabsContent>
              <TabsContent value="card" className="pt-6">
                 <div className="space-y-6">
                    <RadioGroup defaultValue="50" className="grid grid-cols-3 gap-4">
                      <div>
                        <RadioGroupItem value="25" id="r1-card" className="peer sr-only" />
                        <Label htmlFor="r1-card" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                          $25
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="50" id="r2-card" className="peer sr-only" />
                        <Label htmlFor="r2-card" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                          $50
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="100" id="r3-card" className="peer sr-only" />
                        <Label htmlFor="r3-card" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                          $100
                        </Label>
                      </div>
                    </RadioGroup>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-muted-foreground">$</span>
                      <Input type="number" placeholder="Custom amount" className="flex-1" />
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
                     <p className="text-center text-xs text-muted-foreground">Card payments are for demonstration purposes only.</p>
                  </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
