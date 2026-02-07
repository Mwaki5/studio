"use server";
import { summarizeReport } from "@/ai/flows/summarize-environmental-reports";
import { z } from "zod";

const SummarizeSchema = z.object({
  reportText: z.string().min(100, {
    message: "Report must be at least 100 characters long.",
  }).max(50000, {
    message: "Report must be no more than 50,000 characters.",
  }),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  summary?: string;
};

export async function getSummary(
  prevState: FormState,
  data: FormData
): Promise<FormState> {
  const formData = Object.fromEntries(data);
  const parsed = SummarizeSchema.safeParse(formData);

  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const key of Object.keys(formData)) {
      fields[key] = formData[key].toString();
    }
    return {
      message: "Invalid data",
      fields,
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }
  
  try {
    const { summary } = await summarizeReport({ reportText: parsed.data.reportText });
    return { message: "Summary generated successfully.", summary };
  } catch (e) {
    return {
      message: "Failed to generate summary. Please try again later.",
      fields: parsed.data,
    };
  }
}
