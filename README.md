# CrimeVision Analyzer

CrimeVision Analyzer is a web application that analyzes uploaded scene images and generates a structured threat assessment report with risk scoring, potential crime scenarios, and preventive recommendations.

## Executive Summary

CrimeVision Analyzer helps security teams, training programs, and safety planners transform raw scene imagery into actionable intelligence. Users upload an image, trigger analysis, and receive a normalized JSON report with:

- Scene context and environment interpretation
- Overall risk level and numeric risk score
- Ranked potential incident scenarios with likelihood and severity
- Preventive measures and emergency recommendations

The project is designed for rapid assessment workflows and can be integrated into downstream reporting, dashboards, and simulation pipelines.

## Purpose

The primary purpose of this project is to provide a practical, easy-to-use interface for AI-assisted visual risk analysis. It is intended to:

- Improve consistency in scene-based threat evaluation
- Reduce manual effort in first-pass incident analysis
- Support security training and preparedness exercises
- Produce machine-readable outputs for automation

## Core Features

- Image upload via drag-and-drop or file picker
- Vision-based analysis through Azure OpenAI
- Structured response schema for predictable outputs
- Scenario-level details (likelihood, severity, evidence, actions)
- Downloadable JSON report
- Responsive UI with analysis states (idle, analyzing, done, error)

## Technology Stack

- Framework: Next.js 14 (App Router)
- Language: TypeScript
- UI: React 18, Tailwind CSS, Lucide icons, Framer Motion
- AI SDK: OpenAI Node SDK with AzureOpenAI client
- Runtime: Node.js
- API style: Next.js Route Handler at app/api/analyze/route.ts

## High-Level Architecture

```mermaid
flowchart LR
  U[User] --> UI[Next.js Client UI]
  UI --> API[/POST /api/analyze/]
  API --> AOAI[Azure OpenAI GPT-4o Vision]
  AOAI --> API
  API --> UI
  UI --> R[Rendered Report + JSON Export]
```

Detailed architecture: see docs/ARCHITECTURE.md.

## Project Structure

- app/page.tsx: main UI flow and state management
- app/api/analyze/route.ts: image analysis API endpoint
- components/ImageUploader.tsx: file upload and preview interactions
- components/ReportDisplay.tsx: report rendering and visualization
- lib/types.ts: shared report schema and TypeScript types

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

- Copy .env.local.example to .env.local
- Fill in Azure OpenAI credentials

3. Start development server:

```bash
npm run dev
```

4. Open http://localhost:3000

## Environment Variables

- AZURE_OPENAI_ENDPOINT
- AZURE_OPENAI_API_KEY
- AZURE_OPENAI_DEPLOYMENT_NAME
- AZURE_OPENAI_API_VERSION

See .env.local.example for the template.

## Security and Responsible Use

This tool is intended for legitimate security analysis, training, and safety planning workflows. Human review is required before making operational decisions.

## Additional Publishing Docs

- docs/EXECUTIVE_SUMMARY.md
- docs/ARCHITECTURE.md
- docs/GITHUB_METADATA.md
