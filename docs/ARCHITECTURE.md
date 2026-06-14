# Architecture

## System Overview

CrimeVision Analyzer follows a simple two-tier architecture:

- Frontend web client (Next.js App Router)
- Backend API route that calls Azure OpenAI vision capabilities

```mermaid
flowchart TB
  subgraph Client[Client Layer]
    A[app/page.tsx]
    B[components/ImageUploader.tsx]
    C[components/ReportDisplay.tsx]
  end

  subgraph Server[Server Layer]
    D[app/api/analyze/route.ts]
    E[Prompt + Response Parsing]
  end

  subgraph AI[AI Service]
    F[Azure OpenAI GPT-4o Vision Deployment]
  end

  G[lib/types.ts]

  A --> B
  A --> C
  A --> D
  D --> E
  E --> F
  F --> E
  E --> D
  D --> A
  G -. shared schema .- A
  G -. shared schema .- D
  G -. shared schema .- C
```

## Request Lifecycle

1. User uploads an image in the client UI.
2. Image is converted to Base64 and previewed.
3. Client sends POST request to /api/analyze with imageBase64 and mimeType.
4. API route sends a structured forensic-analysis prompt and image payload to Azure OpenAI.
5. Model returns JSON object constrained by expected schema.
6. API parses JSON and returns report to client.
7. Client renders report and supports JSON export.

## Core Modules

### app/page.tsx

- Manages application state transitions:
  - idle
  - ready
  - analyzing
  - done
  - error
- Coordinates upload, analysis trigger, and report download.

### components/ImageUploader.tsx

- Handles drag-and-drop and file input selection.
- Validates image MIME type.
- Converts selected file to Data URL and Base64 payload.

### app/api/analyze/route.ts

- Validates request payload.
- Initializes AzureOpenAI client from environment variables.
- Sends chat completion request with image and instruction prompt.
- Returns structured report or error response.

### components/ReportDisplay.tsx

- Renders risk score, metadata, scenario cards, and recommendations.
- Displays conditionally styled severity/risk states.

### lib/types.ts

Defines strongly typed contracts:

- Risk levels and severity enums
- Scenario schema
- Top-level analysis report schema

## Data Contract

The analysis response includes:

- scene_description
- time_of_day_estimate
- location_type
- overall_risk_level
- risk_score
- confidence
- scenarios[]
- environmental_risk_factors[]
- preventive_measures[]
- emergency_recommendation
- pattern_indicators[]

## Configuration

Environment variables:

- AZURE_OPENAI_ENDPOINT
- AZURE_OPENAI_API_KEY
- AZURE_OPENAI_DEPLOYMENT_NAME
- AZURE_OPENAI_API_VERSION

Template file: .env.local.example.

## Reliability and Risks

- Output is model-generated and should be human-reviewed.
- Invalid JSON is handled via parsing error path.
- Missing credentials fail early through API request path.

## Extension Points

- Persist report history (database/object storage)
- Add authentication and role-based access
- Add confidence thresholds and policy alerts
- Add observability (latency, error rates, model usage)
