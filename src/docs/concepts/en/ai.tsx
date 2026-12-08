import type { ReactNode } from "react";
import { PackageManagerTabs } from "@/components/ui";
import { DocSection } from "../../blocks";
import { CodeBlock } from "../../CodeBlock";
import { REGISTRY_URL } from "../../install";
import { SITE } from "../../site";
import { CHECK_CODE, CLI_DOCS, CLI_INFO, NAMESPACE, SHADCN_MCP, SKILLS_ADD } from "../_snippets";
import { docsPath } from "../../router";

function P({ children }: { children: ReactNode }) {
  return <p className="max-w-3xl text-body2 text-foreground-2">{children}</p>;
}

function C({ children }: { children: ReactNode }) {
  return <code className="rounded-small bg-background-4 px-1 font-mono text-caption1">{children}</code>;
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-link underline hover:text-link-hover" href={href}>
      {children}
    </a>
  );
}

const SKILL_TREE = `skills/yugen-ui/
  SKILL.md                  # when to load it, install modes, principles, common mistakes
  rules/                    # setup, styling, composition, forms, i18n: incorrect / correct pairs
  references/components.md  # every component, by category
  references/components/    # one page per component: imports, props, examples (generated from these docs)
  scripts/check-code.mjs    # checks generated code
  evals/                    # prompts to compare an agent with and without the skill`;

export default function Page() {
  return (
    <>
      <DocSection id="skill" title="Agent skill" description="Instructions an agent loads when it works on a Yugen UI project.">
        <div className="flex flex-col gap-4">
          <P>
            Coding agents write Yugen UI from memory, and most of the library is newer than what they learned. They also mix it up with
            shadcn/ui and Fluent UI React. The skill, in the Agent Skills format (<C>SKILL.md</C>), tells them how to tell the install
            modes apart, which component to use, and the props and tokens that exist. Claude Code, Codex, Cursor, GitHub Copilot and
            other agents that read <C>SKILL.md</C> can use it.
          </P>
          <PackageManagerTabs packages={SKILLS_ADD} command="dlx" />
          <P>
            The command asks which agents to install it for. You can also copy the <C>skills/yugen-ui</C> folder of the repository into
            the agent&apos;s skills folder, for example <C>.claude/skills/</C>.
          </P>
          <CodeBlock code={SKILL_TREE} />
          <P>The component pages in the skill are generated from this site and checked in CI, so they match the components.</P>
        </div>
      </DocSection>

      <DocSection id="llms" title="llms.txt and Markdown pages" description="For agents that read URLs instead of skills.">
        <div className="flex flex-col gap-4">
          <P>
            <A href={`${SITE.url}llms.txt`}>llms.txt</A> lists the guides and every component with a one-line summary.{" "}
            <A href={`${SITE.url}llms-full.txt`}>llms-full.txt</A> holds the whole component reference in one file, and each component
            page has a Markdown version: add <C>.md</C> to its address, for example{" "}
            <A href={`${SITE.url}components/button.md`}>components/button.md</A>.
          </P>
          <P>Give the agent the llms.txt address in your prompt, or add it as a docs source if your editor has one.</P>
        </div>
      </DocSection>

      <DocSection id="cli" title="Project context from the CLI" description="Facts about the project instead of guesses.">
        <div className="flex flex-col gap-4">
          <P>
            <C>info</C> prints the install mode, the versions of yugen-ui, React and Tailwind CSS, the CSS entry, the file that renders{" "}
            <C>YugenProvider</C> and the copied components. It reads only the project.
          </P>
          <PackageManagerTabs packages={CLI_INFO} command="dlx" />
          <P>
            <C>docs</C> prints the Markdown page of one component. Both commands need{" "}
            <A href={docsPath("/concepts/cli")}>@yugen-ui/cli</A> 0.10 or later.
          </P>
          <PackageManagerTabs packages={CLI_DOCS} command="dlx" />
        </div>
      </DocSection>

      <DocSection id="check" title="Check generated code" description="The mistakes agents make most often, found without a model.">
        <div className="flex flex-col gap-4">
          <P>
            The skill ships a checker that needs only Node. It reports Tailwind colors and scales that Yugen replaces with tokens,{" "}
            <C>dark:</C> color overrides, shadcn/ui props such as <C>variant=&quot;destructive&quot;</C>, names Yugen does not export,
            mixed install modes, dialogs without a title and icon-only buttons without a label. The path depends on where the skill is
            installed:
          </P>
          <CodeBlock code={CHECK_CODE} />
        </div>
      </DocSection>

      <DocSection id="mcp" title="shadcn MCP server" description="Browse and add Yugen components from the agent.">
        <div className="flex flex-col gap-4">
          <P>
            The shadcn MCP server reads the registries listed in <C>components.json</C>. Add the <C>@yugen</C> registry, then set up the
            server for your client (<C>claude</C>, <C>cursor</C>, <C>vscode</C> or <C>codex</C>):
          </P>
          <CodeBlock code={NAMESPACE} />
          <PackageManagerTabs packages={SHADCN_MCP} command="dlx" />
          <P>
            The agent can then search the registry and add components such as <C>@yugen/button</C>. Items come from{" "}
            <C>{REGISTRY_URL}</C>; see <A href={docsPath("/concepts/shadcn-registry")}>Install with the shadcn CLI</A>.
          </P>
        </div>
      </DocSection>

      <DocSection id="templates" title="Templates" description="Every template tells agents how it is set up.">
        <P>
          Apps created with <C>create-yugen-ui</C> or <C>yugen create</C> have an <C>AGENTS.md</C> at the root: package mode, imports,
          tokens, the generated CSS file, and where the skill and llms.txt are.
        </P>
      </DocSection>
    </>
  );
}
