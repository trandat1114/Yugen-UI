# Questionnaire

Questionnaire builds surveys or multi-step forms from a config array, one question per screen or everything on one page.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/questionnaire

Supports single, multiple, rating (uses Rating), scale (NPS 0–10), text, longText and yesNo questions, with required and custom validate. It has a progress bar, Back / Next, Enter to continue, number keys (0–9) to choose, a slide transition (off with reduced motion), a review step and a completion screen. Controlled value / onChange is supported.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Questionnaire, type Question } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Questionnaire, type Question } from "@/components/ui";
```

## Do

- Keep one idea per question; add a short description only when something needs explaining.
- Mark a question required only when it really is. Optional questions let people move faster.
- Turn on the review step for long surveys or when answers are hard to change after sending.

## Don't

- Don't use the stepper for a simple form of 2–3 fields. Use mode="list" or plain Fields.
- Don't put more than 9 options in one question (number keys only go up to 9, and long lists are hard to read).
- Don't use validate to block an empty optional question. validate only runs once there is an answer.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `questions` | `Question[]` | — | Question config: { id, type, title, description?, required?, validate?, …per type }. |
| `mode` | `"stepper" \| "list"` | `"stepper"` | One question per screen, or all on one page. |
| `value / defaultValue` | `QuestionnaireAnswers` | — | Record<id, string \| string[] \| number \| boolean>. |
| `onChange` | `(answers, questionId) => void` | — | Called whenever an answer changes. |
| `onSubmit` | `(answers) => void \| Promise<void>` | — | Called when every question is valid; with a Promise the Submit button shows “Submitting…”, and an error shows a retry message. |
| `review` | `boolean` | `true` | Adds a review step before submitting. |
| `completion` | `ReactNode \| (answers, restart) => ReactNode` | — | Replaces the default completion screen. |
| `title / description / submitLabel` | `ReactNode / ReactNode / string` | `— / — / "Submit"` | Header and submit button label. |
| `appearance` | `"outline" \| "subtle"` | `"outline"` | With a frame (Card) or without. |
| `SingleQuestion / MultipleQuestion` | `{ options, min?, max? }` | — | Option cards; multiple is limited by min / max. |
| `RatingQuestion / ScaleQuestion` | `{ max? } / { min?, max?, minLabel?, maxLabel? }` | — | Stars (Rating) or a segmented scale (0–10 by default). |
| `TextQuestion / LongTextQuestion` | `{ placeholder?, inputType?, maxLength?, rows? }` | — | Single-line Input / Textarea with a counter (when maxLength is set). |
| `YesNoQuestion` | `{ yesLabel?, noLabel? }` | — | Yes / No, labeled “Yes” / “No” by default; keys Y, N (or C, K). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Questionnaire

```tsx
const SURVEY: Question[] = [
  {
    id: "use",
    type: "single",
    title: "What do you use Yugen UI for?",
    required: true,
    options: [
      { value: "product", label: "A commercial product" },
      { value: "internal", label: "Internal tools" },
      { value: "learning", label: "Learning and side projects" },
    ],
  },
  {
    id: "parts",
    type: "multiple",
    title: "Which parts do you use most?",
    description: "Pick up to 3.",
    max: 3,
    options: [
      { value: "forms", label: "Forms and inputs" },
      { value: "overlay", label: "Dialog, Drawer, Popover" },
      { value: "data", label: "Tables and data" },
      { value: "labs", label: "Yugen Labs" },
    ],
  },
  { id: "docs", type: "rating", title: "How would you rate the docs?", required: true },
  {
    id: "nps",
    type: "scale",
    title: "How likely are you to recommend Yugen UI to a colleague?",
    minLabel: "Not at all likely",
    maxLabel: "Extremely likely",
    required: true,
  },
  { id: "rtl", type: "yesNo", title: "Does your product need RTL support?" },
  {
    id: "idea",
    type: "longText",
    title: "Which component should we build next?",
    placeholder: "For example: TimePicker, ColorPicker…",
    maxLength: 300,
  },
];

function SurveyDemo() {
  return (
    <Questionnaire
      className="w-full max-w-xl"
      title="Quick survey"
      description="6 questions · about 1 minute"
      questions={SURVEY}
      onSubmit={() => new Promise<void>((resolve) => window.setTimeout(resolve, 800))}
    />
  );
}
```

### List mode + validate

mode="list": all questions on one page, each wrapped in a Field; the email is checked with validate.

```tsx
const SIGNUP: Question[] = [
  { id: "name", type: "text", title: "Full name", required: true, placeholder: "Alex Chen" },
  {
    id: "email",
    type: "text",
    inputType: "email",
    title: "Work email",
    required: true,
    validate: (value) => (/^\S+@\S+\.\S+$/.test(value) ? null : "Enter a valid email address."),
  },
  {
    id: "team",
    type: "single",
    title: "Team size",
    options: [
      { value: "s", label: "1–5 people" },
      { value: "m", label: "6–20 people" },
      { value: "l", label: "More than 20" },
    ],
  },
  { id: "beta", type: "yesNo", title: "Join the Yugen Labs beta?" },
];

function SignupDemo() {
  return <Questionnaire mode="list" review={false} className="w-full" questions={SIGNUP} submitLabel="Sign up" />;
}
```

### Controlled & completion screen

value / onChange keep it in sync with outside state; completion is a render prop that receives answers and restart.

```tsx
function MoodDemo() {
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({});
  const answered = Object.values(answers).filter((v) => v !== undefined && v !== "").length;

  return (
    <div className="flex w-full flex-col gap-2">
      <p className="text-caption1 text-foreground-3">Answered {answered} of 2</p>
      <Questionnaire
        appearance="subtle"
        review={false}
        questions={[
          { id: "mood", type: "rating", title: "How was your day?", required: true },
          { id: "word", type: "text", title: "Describe today in one word" },
        ]}
        value={answers}
        onChange={setAnswers}
        completion={(result, restart) => (
          <div className="flex flex-col items-start gap-2">
            <p className="text-body1">Thanks! You gave it {String(result.mood)} stars.</p>
            <Button size="small" onClick={restart}>
              Start over
            </Button>
          </div>
        )}
      />
    </div>
  );
}
```
