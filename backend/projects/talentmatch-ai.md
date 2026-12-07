# TalentMatch AI — Explainable Resume-to-Job Matching

## Project overview

TalentMatch AI is a recruitment-matching application developed by
Team Accelerators during the TAG AI Engineering Bootcamp Project 2.

It is designed to compare candidate resumes with job requirements
and make the matching criteria more understandable to recruiters.

Alternative names: TalentMatch, TalentMatch AI, resume matching,
CV-to-job matching, candidate-job matching, recruitment matching.

GitHub:
https://github.com/tag-ecosystemai/c1-accelerators-project-2

## Problem

Recruiters may need to review many resumes against different job
requirements. Manual review can be time-consuming, while a single
unexplained matching score may not communicate why a candidate
matches a role.

TalentMatch AI explores structured resume-to-job comparison using
weighted criteria.

## Purpose and workflow

The application is designed around a candidate-job matching workflow:

1. Candidate information is obtained from a resume.
2. Job requirements provide the comparison criteria.
3. Candidate information is evaluated against those criteria.
4. Weighted matching components contribute to an overall match result.
5. The matching breakdown helps explain the result.

## Weighted matching framework

The project's specified criteria are:

| Criterion | Weight |
|---|---:|
| Skills match | 40% |
| Experience match | 25% |
| Responsibilities match | 15% |
| Education match | 10% |
| Preferred criteria match | 10% |
| **Total** | **100%** |

Skills receive the largest weight, followed by experience,
responsibilities, education, and preferred criteria.

The weights describe the project's matching framework. They do not
prove a candidate's real-world suitability or predict job performance.

## Technical architecture

The documented project stack includes:

- Python.
- FastAPI.
- React.
- TypeScript.
- Vite.
- SQLAlchemy.
- PostgreSQL.

The architecture connects backend matching workflows with a
recruiter-facing frontend.

## Explainability and responsible matching

The weighted framework is intended to make the matching process
more understandable than an unexplained overall score.

A match result depends on the quality and completeness of the resume,
the job description, and the assumptions built into the matching
criteria.

The result should support human review rather than replace hiring
judgment.

## Team and project context

TalentMatch AI was developed by Team Accelerators during the TAG AI
Engineering Bootcamp Project 2.

The project focused on resume-to-job matching and full-stack
application development.

Do not attribute a specific individual implementation role to
Achesomie unless it is documented separately.

## Limitations

- Resume information may be incomplete or inaccurate.
- Job descriptions may omit important requirements.
- Weighted criteria reflect design choices and assumptions.
- A high match score does not guarantee interview selection,
  job performance, or employment.
- Matching results should not be used as the sole basis for
  recruitment decisions.

## Chatbot guidance

When discussing TalentMatch AI, explain the recruitment problem,
resume-to-job comparison, five weighted criteria, technical stack,
and explainability goals.

Do not describe the matching score as an objective measure of
a person's value or guaranteed job performance.
