import { NextRequest, NextResponse } from "next/server";
import { AzureOpenAI } from "openai";
import type { AnalysisReport } from "@/lib/types";

const SYSTEM_PROMPT = `You are an expert forensic analyst and security professional specializing in crime scene assessment and threat analysis. Your role is to analyze images for potential criminal activity, suspicious behavior, environmental risk factors, and safety threats for security, law enforcement training, and crime prevention purposes.

Analyze the provided image thoroughly and return a detailed JSON report. Be exhaustive — explore every possible crime scenario the scene could suggest, from property crimes to violent crimes, including environmental factors that enable criminal activity.

Return ONLY valid JSON in this exact schema:
{
  "scene_description": "Detailed description of what is shown in the image",
  "time_of_day_estimate": "Estimated time of day based on lighting and context",
  "location_type": "Type of location (residential, commercial, industrial, public, etc.)",
  "overall_risk_level": "MINIMAL | LOW | MEDIUM | HIGH | CRITICAL",
  "risk_score": <number 0-100>,
  "confidence": <number 0-100 representing analysis confidence>,
  "scenarios": [
    {
      "id": <number>,
      "crime_type": "Specific crime name",
      "category": "Property Crime | Violent Crime | Drug-Related | Cybercrime | White-Collar | Trespassing | Vandalism | Human Trafficking | Fraud | Other",
      "likelihood": "UNLIKELY | POSSIBLE | LIKELY | HIGHLY LIKELY",
      "likelihood_percentage": <number 0-100>,
      "severity": "MINOR | MODERATE | SERIOUS | CRITICAL",
      "description": "Detailed explanation of how this crime could occur in this scene",
      "evidence": ["List", "of", "specific", "visual", "clues", "supporting", "this", "scenario"],
      "perpetrator_profile": "Brief profile of who might commit this crime here",
      "victim_vulnerability": "Who is most vulnerable to this crime in this setting",
      "recommended_action": "Specific preventive or responsive action"
    }
  ],
  "environmental_risk_factors": ["Factor 1", "Factor 2"],
  "preventive_measures": ["Measure 1", "Measure 2"],
  "emergency_recommendation": "Overall immediate recommendation for this scene",
  "pattern_indicators": ["Pattern 1", "Pattern 2"]
}

Generate AT LEAST 5 scenarios, exploring all realistic possibilities. Order by likelihood_percentage descending.`;

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, mimeType } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const client = new AzureOpenAI({
      endpoint: process.env.AZURE_OPENAI_ENDPOINT!,
      apiKey: process.env.AZURE_OPENAI_API_KEY!,
      apiVersion: process.env.AZURE_OPENAI_API_VERSION ?? "2024-02-01",
      deployment: process.env.AZURE_OPENAI_DEPLOYMENT_NAME!,
    });

    const response = await client.chat.completions.create({
      model: process.env.AZURE_OPENAI_DEPLOYMENT_NAME!,
      max_tokens: 4096,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this image and identify all potential crime scenarios, threats, and risk factors. Be thorough and generate a complete forensic assessment report.",
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType ?? "image/jpeg"};base64,${imageBase64}`,
                detail: "high",
              },
            },
          ],
        },
      ],
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json({ error: "No response from AI" }, { status: 500 });
    }

    const report: AnalysisReport = JSON.parse(content);
    return NextResponse.json({ report });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("Analysis error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
