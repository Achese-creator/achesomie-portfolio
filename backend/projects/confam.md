# CONFAM — AI-Assisted Medicine Verification

## Project overview

CONFAM is an independent AI-assisted medicine-package and regulatory
evidence checker for Nigeria. Achesomie developed it as a solo capstone.

Tagline: "NAFDAC verifies the number. CONFAM verifies the product."

GitHub: https://github.com/Achese-creator/Confam
Live demo: https://confam-vb2a.vercel.app

CONFAM is not a NAFDAC product, official service, or endorsed system.

## Problem

A medicine package may display a registration number that exists in a
regulatory record but belongs to a different product.

Checking whether a registration number exists is therefore insufficient.
The product name, strength, dosage form, manufacturer, and other package
claims also need to be compared with available registration evidence.

CONFAM addresses this problem by extracting medicine-package
information and checking it against available Nigerian registration
records and safety evidence.

## User workflow

1. The user submits photographs of a medicine package.
2. The AI extraction workflow identifies relevant package information.
3. Extracted information is returned in a structured format.
4. Pydantic schemas validate the extracted structure.
5. The user can review the extracted information.
6. Backend verification logic compares relevant claims with available
   registration records and safety evidence.
7. The application presents findings and supporting evidence.

The multi-image extraction workflow supports up to six images in one
request.

## Information extracted and examined

Depending on image quality and available records, CONFAM can examine:

- Product name and identity.
- NAFDAC Registration Number (NRN).
- Product strength.
- Dosage form.
- Route of administration.
- Manufacturer or regulatory holder/marketer.
- Relevant registration and safety-alert evidence.

## Example verification scenario

A demonstration involving a BETACLOX package identified a registration
number associated with a Mebendazole 500mg record.

This demonstrates why registration-number existence alone is not
enough: the number must correspond to the product described on the
package.

The example represents a product-record mismatch. It is not a
general conclusion about every product carrying that name.

## Technical architecture

- Python backend.
- FastAPI REST API.
- React frontend.
- Gemini-powered image and information extraction.
- Pydantic schemas and structured validation.
- User review of extracted package information.
- Deterministic backend comparison logic.
- Live registry lookup with curated local-data fallback.
- Agent-based tool calling.
- SQLite demo data layer.
- Telegram bot interface.

## AI engineering approach

CONFAM separates probabilistic extraction from deterministic
verification.

The AI model interprets package photographs and extracts claims into
structured fields. Pydantic validates the output structure. Backend
verification logic then compares the extracted claims against available
records.

An AI-generated extraction is not proof that a medicine is registered
or authentic. The verification stage is responsible for comparing
claims with available evidence.

## Main capabilities

- Multi-image medicine-package extraction.
- Structured LLM outputs.
- Schema validation.
- User review of extracted information.
- Registration-number and product-detail comparison.
- Evidence-aware verification results.
- Registry lookup and curated local-data fallback.
- Agent-based tool calling.
- Telegram bot access.

## Developer contribution

CONFAM is Achesomie's solo project. He developed the AI extraction
workflow, backend verification logic, API, frontend integration,
and Telegram interface.

The project demonstrates multimodal information extraction,
structured LLM integration, backend engineering, tool calling,
and evidence-grounded application design.

## Limitations and responsible use

- CONFAM is independent and is not affiliated with or endorsed by NAFDAC.
- Available registry evidence may not represent complete or current
  official registry coverage.
- Curated local records are used as a fallback where applicable.
- A mismatch is a reason for further investigation, not proof that a
  medicine is counterfeit.
- A clean result does not prove that a medicine is genuine, safe, or
  approved.
- Not every batch number, expiry date, or package detail is independently
  verified against official records.
- Image quality and extraction errors can affect results.
- Users should consult authoritative sources and qualified professionals
  when making medicine-safety decisions.

## Chatbot guidance

When discussing CONFAM, explain the package-image workflow,
structured extraction, Pydantic validation, user review, deterministic
comparison, evidence reporting, registry lookup, and Telegram access.

Always distinguish extracted package claims from verified registry
evidence. Never describe CONFAM as an official NAFDAC service or claim
that it guarantees medicine authenticity or safety.
