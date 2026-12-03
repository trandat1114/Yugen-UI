# Evals

`evals.json` holds prompts for common Yugen UI tasks, each with the expected result and a list of expectations that a
reviewer (or a grading model) can check one by one.

## Running them

1. Pick an agent and a model, and an empty React project in the mode the prompt names (package or source).
2. Run each prompt twice: once without the skill, once with it installed
   (`npx skills add trandat1114/Yugen-UI`, or copy `skills/yugen-ui` into the agent's skills folder).
3. Check the static rules on the generated files:

   ```bash
   node skills/yugen-ui/scripts/check-code.mjs src
   ```

4. Mark each expectation as met or not, and compare the two runs. Keep the agent, model and date with the results.

Running the prompts is manual: CI has no model and no API key. CI does test the checker itself
(`src/docs/skills-check-code.test.ts`): it must report the mistakes in its samples and stay quiet on every docs example
and template.

## Adding a prompt

Write the task the way a user would ask for it, name the install mode when it matters, and make each expectation
something you can verify by reading the code. End with "check-code.mjs reports no problems".
