# Vault AI — Universal Document Agent

## Project overview

Vault AI is a privacy-focused document intelligence application
developed by Team Accelerators during the TAG AI Engineering Bootcamp.

The team placed second in Project 1.

Alternative names: Vault AI, Universal Document Agent, document
assistant, document intelligence, local RAG assistant.

GitHub:
https://github.com/tag-ecosystemai/c1-accelerators-project-1

## Problem

Working with lengthy documents can involve repeatedly searching for
information, comparing sections, and locating supporting passages.

Sending sensitive documents to external AI services can also raise
privacy concerns.

Vault AI explores a local-first approach to document question answering
and retrieval.

## Purpose and workflow

Vault AI allows users to work with supported documents and ask
questions about their contents.

The documented workflow covers:

1. Loading supported documents.
2. Processing document content for retrieval.
3. Retrieving passages relevant to a question.
4. Using a language model to generate an answer.
5. Providing source citations so users can trace the answer to
   document content.
6. Supporting comparison across multiple documents.

Supported formats in the project scope:

- PDF.
- PowerPoint (PPTX).
- Plain text (TXT).

## AI and retrieval architecture

- Local language-model inference through Ollama.
- Llama 3.2:3b as the local language model.
- Chroma for vector retrieval.
- Retrieval of relevant document passages.
- Reranking to improve the ordering of retrieved passages.
- Source-grounded question answering with citations.

The documented retrieval workflow uses an initial top-eight candidate
set followed by reranking to select the final top-k passages.

## Application architecture

- Python backend.
- FastAPI.
- React frontend.
- Ollama local model runtime.
- Llama 3.2:3b.
- Chroma vector database.

## Engineering design

### Local inference

Ollama runs the language model locally, supporting the project's
local-first design and reducing reliance on external model APIs
for inference.

### Retrieval-augmented generation

The retrieval layer identifies document passages relevant to a
user's question. Those passages provide context for the language
model's response.

### Reranking

The documented pipeline reranks retrieved candidates to improve
which passages are selected for answer generation.

### Source citations

Answers are designed to include references to relevant document
content so users can inspect the supporting material.

## Team and personal contribution

Vault AI was developed by Team Accelerators during the TAG AI
Engineering Bootcamp.

Achesomie served as backend and architecture lead.

The team placed second in TAG AI Engineering Bootcamp Project 1.

## Design priorities

- Local-first document processing and inference.
- Retrieval grounded in uploaded document content.
- Source citations for traceability.
- Support for multiple document formats.
- Comparison across documents.
- A practical interface for document question answering.

## Limitations

Local inference does not automatically guarantee complete privacy
or production-grade security. Model answers can still be incorrect,
and retrieval may fail to identify relevant passages.

Users should verify important answers against the original documents.

## Chatbot guidance

When discussing Vault AI, explain its document-question-answering
purpose, local-first architecture, Ollama and Llama 3.2:3b inference,
Chroma retrieval, reranking, source citations, and Achesomie's
backend and architecture leadership.

Do not claim perfect accuracy, guaranteed privacy, or production-grade
security.
