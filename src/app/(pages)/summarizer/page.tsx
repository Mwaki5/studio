import { SummarizerForm } from "@/components/summarizer-form";

export const metadata = {
  title: "AI Report Summarizer",
};

export default function SummarizerPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary">AI Report Summarizer</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Paste any environmental report or article below to get a concise, AI-generated summary.
        </p>
      </header>
      <SummarizerForm />
    </div>
  );
}
