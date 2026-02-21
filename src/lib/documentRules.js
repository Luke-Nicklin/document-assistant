/**
 * Simulated document Q&A: for each question pattern we return
 * a natural language answer and a Mermaid snippet for the right-hand panel.
 * In production this would be replaced by an API that processes the uploaded PDF.
 */

export const DOCUMENT_RULES = [
  {
    triggers: [/eligibility|who qualifies|who can apply|eligible/i],
    answer:
      'Under the document, eligibility is determined by three criteria: the applicant must be over 18, resident in the UK for at least 5 years, and not subject to any unspent disqualification. If any criterion fails, the application is rejected; otherwise it proceeds to assessment.',
    mermaid: `flowchart TD
  A[Application received] --> B{Age 18+?}
  B -->|No| C[Reject]
  B -->|Yes| D{UK resident 5+ years?}
  D -->|No| C
  D -->|Yes| E{No unspent disqualification?}
  E -->|No| C
  E -->|Yes| F[Proceed to assessment]`,
  },
  {
    triggers: [/appeal|challenge decision|dispute/i],
    answer:
      'The document states that if an application is refused, the applicant may appeal within 28 days. The appeal is reviewed by an independent panel; if upheld, the case is sent back for reassessment. If the appeal is rejected, the original decision stands.',
    mermaid: `flowchart TD
  A[Refusal issued] --> B[Applicant has 28 days to appeal]
  B --> C{Appeal lodged?}
  C -->|No| D[Decision final]
  C -->|Yes| E[Independent panel review]
  E --> F{Appeal upheld?}
  F -->|Yes| G[Case sent for reassessment]
  F -->|No| D`,
  },
  {
    triggers: [/deadline|time limit|how long|when to submit/i],
    answer:
      'The document specifies that supporting evidence must be submitted within 14 days of the initial application. Late evidence may be accepted at the case officer’s discretion if there are exceptional circumstances; otherwise the application is decided on the information already held.',
    mermaid: `flowchart LR
  A[Application submitted] --> B[14-day evidence window]
  B --> C{Evidence received in time?}
  C -->|Yes| D[Full assessment]
  C -->|No| E{Exceptional circumstances?}
  E -->|Yes| F[Case officer discretion]
  E -->|No| G[Decide on existing information]
  F --> D`,
  },
  {
    triggers: [/assessment|how is it assessed|decision process/i],
    answer:
      'Assessment is done in two stages: first a case officer checks completeness and eligibility, then a senior officer reviews the evidence and makes a recommendation. The final decision is either approval, refusal, or a request for more information.',
    mermaid: `flowchart TD
  A[Case officer check] --> B{Complete & eligible?}
  B -->|No| C[Return or reject]
  B -->|Yes| D[Senior officer review]
  D --> E[Recommendation]
  E --> F{Decision}
  F -->|Approve| G[Approval]
  F -->|Refuse| H[Refusal]
  F -->|More info| I[Request further evidence]`,
  },
  {
    triggers: [/document|rule|what does it say|explain/i],
    answer:
      'The document sets out the end-to-end process: from application and eligibility checks, through evidence submission and assessment, to decision and any appeal. Key rules include 18+ age, 5 years UK residence, 14-day evidence deadline, and a 28-day appeal window after refusal.',
    mermaid: `flowchart LR
  subgraph Input
    A[Application]
    B[Evidence]
  end
  subgraph Process
    C[Eligibility check]
    D[Assessment]
    E[Decision]
  end
  subgraph Outcome
    F[Approval]
    G[Refusal]
    H[Appeal]
  end
  A --> C
  B --> C
  C --> D --> E
  E --> F
  E --> G
  G --> H`,
  },
]

const DEFAULT_ANSWER =
  'I can answer questions about eligibility, appeals, deadlines, and the assessment process. Try asking e.g. "Who is eligible?", "What is the appeal process?", or "What are the deadlines?"'
const DEFAULT_MERMAID = `flowchart LR
  A[Start] --> B{Decision}
  B -->|Yes| C[Action 1]
  B -->|No| D[Action 2]
  C --> E[End]
  D --> E`

/**
 * Simulate an AI response based on the user question and (conceptually) the uploaded document.
 * Returns { answer, mermaid }.
 */
export function getResponseForQuestion(question) {
  const trimmed = question.trim()
  if (!trimmed) return { answer: DEFAULT_ANSWER, mermaid: DEFAULT_MERMAID }

  const rule = DOCUMENT_RULES.find((r) => r.triggers.some((t) => t.test(trimmed)))
  if (rule) return { answer: rule.answer, mermaid: rule.mermaid }

  return { answer: DEFAULT_ANSWER, mermaid: DEFAULT_MERMAID }
}
