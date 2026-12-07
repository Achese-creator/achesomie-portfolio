# SentinelAI — Supply-Chain Disruption Intelligence

## Project overview

SentinelAI is a supply-chain disruption intelligence project
developed by Team Accelerators during the TAG AI Engineering
Bootcamp Project 3.

The project explores shipment-level risk investigation using
supply-chain data, AI-assisted analysis, and supporting evidence.

GitHub:
https://github.com/tag-ecosystemai/c1-accelerators-project-3

## Problem

Supply-chain teams need to identify and investigate shipment risks
and potential disruptions.

Shipment records can contain useful operational information, but
the underlying reasons for a potential risk may require further
analysis and supporting evidence.

SentinelAI explores how data analysis and AI-assisted investigation
can help users examine shipment-level risks.

## Project workflow

The documented project direction includes:

1. Upload shipment data in CSV or Excel format.
2. Parse, map, validate, and normalize shipment records.
3. Represent shipment information in a canonical schema.
4. Review shipment records in a workspace or dashboard.
5. Select a shipment for further investigation.
6. Use AI-assisted workflows and relevant evidence to support
   the investigation.

These describe the documented project direction. Do not assume
every step is fully implemented or deployed without checking
the actual repository and demonstration.

## Data

The project work included the DataCo Supply Chain dataset,
containing approximately 180,519 records and 53 columns.

The dataset was explored for supply-chain, order, and delivery-risk
analysis.

Dataset exploration alone does not establish the accuracy of a
prediction model or the reliability of a real-time shipment-risk score.

## AI engineering direction

SentinelAI focuses on AI-agent-assisted investigation and
evidence-based risk analysis.

Relevant technical areas include:

- Python.
- FastAPI.
- Pandas for data processing.
- SQLAlchemy and database-backed persistence.
- LLM-agent workflows.
- Retrieval-augmented generation for supporting evidence.
- Shipment data ingestion and normalization.

These technologies describe the project's technical work and
architecture direction. They should not be interpreted as proof
that every planned component is fully implemented.

## Team and personal contribution

SentinelAI was developed by Team Accelerators during the TAG AI
Engineering Bootcamp Project 3.

Achesomie served as AI/agent lead and ML lead, with involvement
in the project's AI and machine-learning direction.

## Design priorities

- Investigate risk at the shipment level.
- Work with structured shipment data.
- Make findings explainable and evidence-aware.
- Support investigation rather than unsupported prediction.
- Build toward a practical supply-chain intelligence workflow.

## Limitations and responsible interpretation

AI-generated findings should not be treated as confirmed disruptions
without supporting evidence.

Historical dataset patterns do not automatically generalize to
current real-world shipments. Avoid presenting exploratory analysis
as a validated production prediction system.

## Chatbot guidance

When discussing SentinelAI, explain the supply-chain problem,
DataCo dataset, shipment-level investigation direction, AI-agent
approach, and Achesomie's AI/agent and ML leadership role.

Clearly distinguish documented project direction from verified
implementation. Do not invent model metrics, completed features,
or deployment claims.
