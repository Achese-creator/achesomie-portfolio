# OpportunityKit — AI-Powered Opportunity Intelligence

## Project overview

OpportunityKit is an AI-powered application developed by Achesomie
during the Santai Hackathon.

It helps students and early-career professionals understand
opportunities, review important requirements, and assess whether they
meet the eligibility criteria stated in an announcement.

The application transforms a pasted opportunity announcement into a
structured, shareable opportunity brief.

Live application:
https://puritan-ellipse-computer-carrot.artifacts.sant.ai

## Problem

Opportunity announcements are often lengthy and distributed across
different platforms. Applicants may struggle to identify eligibility
requirements, application details, important dates, and information
that has not been provided.

OpportunityKit organises announcement information and provides a
structured way to review eligibility.

## Main user workflow

1. A user pastes an opportunity announcement.
2. The application processes the announcement using AI.
3. Relevant information is organised into a structured brief.
4. The brief can be shared through a public opportunity link.
5. A reader can review the opportunity and use the eligibility
   assessment workflow.
6. The application presents evidence from the announcement to support
   the assessment.

## Main capabilities

- Convert pasted announcements into structured opportunity briefs.
- Extract and organise opportunity information.
- Publish shareable public opportunity pages.
- Assess eligibility through a "Can I apply?" workflow.
- Display supporting evidence from the original announcement.
- Distinguish explicit requirements from missing or ambiguous information.
- Support all-of and any-of eligibility requirement groups.
- Generate organiser questions when clarification is needed.
- Create WhatsApp-friendly sharing cards.
- Organise opportunities through boards.
- Save and organise opportunities in a library.
- Apply daily usage limits to public access.

## Evidence-grounded eligibility

OpportunityKit is designed to avoid unsupported eligibility conclusions.

Its assessment distinguishes between:

- **Meets stated requirements:** the supplied answers satisfy the
  requirements expressed in the announcement.
- **Not eligible:** the supplied answers conflict with a stated
  requirement.
- **Need to confirm:** relevant information is missing, ambiguous,
  or cannot be verified from the announcement.

The system uses evidence from the original announcement to support
its conclusions. It does not treat missing information as proof of
eligibility.

The eligibility logic supports requirement groups where all conditions
must be satisfied and groups where satisfying any one condition is
sufficient.

User responses are not stored or sent as part of the eligibility
assessment workflow.

## Product features

### Opportunity briefs

The application converts announcement text into a structured brief
so readers can review important opportunity information without
re-reading the entire announcement.

### Public sharing

Published briefs can be shared through public links, allowing other
people to review the opportunity.

### WhatsApp sharing

WhatsApp-friendly cards make it easier to share opportunity information
with people who may benefit from it.

### Organiser questions

When an announcement leaves important details unclear, the application
can surface questions that readers may need to ask the organiser.

### Boards and library

Boards and the library provide ways to organise and revisit opportunities.

## Technical architecture

- Bun runtime.
- Santai AI integration.
- SQLite persistence.
- AI-assisted announcement processing.
- Structured opportunity information.
- Publicly shareable opportunity pages.
- Eligibility assessment workflows.

## Developer contribution

Achesomie developed OpportunityKit as a solo hackathon project.

His work covered application workflows, AI integration, structured
announcement processing, data persistence, eligibility assessment,
public sharing, organisation features, and user-interface development.

## Engineering priorities

- Ground eligibility conclusions in announcement evidence.
- Make uncertainty visible instead of guessing.
- Separate stated requirements from missing information.
- Keep eligibility responses private.
- Make opportunity information easier to understand and share.
- Provide useful organisation and discovery workflows.

## Chatbot guidance

When discussing OpportunityKit, explain the announcement-to-brief
workflow, evidence-backed eligibility assessment, all-of/any-of
requirement logic, uncertainty handling, organiser questions,
WhatsApp sharing, boards, and library.

Do not claim that an applicant is guaranteed acceptance or that
the application independently verifies every opportunity.

A result indicating that someone meets stated requirements is not
a guarantee that the organiser will accept their application.
