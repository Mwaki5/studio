"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getSummary, type FormState } from "@/app/actions";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, LoaderCircle, Terminal } from "lucide-react";
import { useEffect, useRef } from "react";

const initialState: FormState = {
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          Summarizing...
        </>
      ) : (
        <>
          <Lightbulb className="mr-2 h-4 w-4" />
          Generate Summary
        </>
      )}
    </Button>
  );
}

export function SummarizerForm() {
  const [state, formAction] = useFormState(getSummary, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if(state.message === "Summary generated successfully.") {
        formRef.current?.reset();
    }
    if (state.summary) {
        summaryRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state])

  return (
    <div className="space-y-8">
      <form ref={formRef} action={formAction} className="space-y-4">
        <Textarea
          name="reportText"
          placeholder="Paste your report here (must be at least 100 characters)."
          rows={15}
          className="min-h-[200px]"
          defaultValue={state.fields?.reportText}
        />
        {state.issues && (
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
                {state.issues.map((issue, i) => <p key={i}>{issue}</p>)}
            </AlertDescription>
          </Alert>
        )}
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      {state.summary && (
        <div ref={summaryRef}>
        <Card className="bg-secondary">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary">Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-lg max-w-none text-foreground/90 whitespace-pre-wrap">
                {state.summary}
            </div>
          </CardContent>
        </Card>
        </div>
      )}
    </div>
  );
}
