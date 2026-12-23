import type { ReactNode } from "react";
import { MessageBar, PackageManagerTabs } from "@/components/ui";
import { DocSection } from "../../blocks";
import { CodeBlock } from "../../CodeBlock";
import { REGISTRY_URL } from "../../install";
import {
  CLI_ADD,
  CLI_CONFIG,
  CLI_CREATE,
  CLI_DOCTOR,
  CLI_MIGRATE,
  CLI_DOCTOR_OUTPUT,
  CLI_INIT,
  CLI_INIT_SOURCE,
} from "../_snippets";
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

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xlarge border border-stroke-2 bg-background-1">
      <table className="w-full border-collapse text-start text-body1">
        <thead>
          <tr className="border-b border-stroke-2 bg-background-3 text-caption1 font-semibold text-foreground-2">
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-2 text-start">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-stroke-3 align-top last:border-b-0">
              {row.map((cell, j) => (
                <td key={j} className={j === 0 ? "whitespace-nowrap px-4 py-3 font-mono text-body1 text-foreground-1" : "px-4 py-3 text-foreground-2"}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const SOURCE_RESULT = `yugen.json
src/
  index.css                           # gains @import "./yugen.css"; after @import "tailwindcss";
  yugen.css                           # theme
  lib/cn.ts
  lib/cvx.ts                          # with yugen add button (variant classes)
  components/ui/YugenProvider/…       # plus the Toast and Tooltip it uses
  components/ui/Button/Button.tsx     # from yugen add`;

const ADD_MORE = `npx @yugen-ui/cli add select --dry-run    # list the files it would write, write nothing
npx @yugen-ui/cli add --all               # every component
npx @yugen-ui/cli add button --overwrite  # also replace files you have edited
npx @yugen-ui/cli list grid               # search the registry, ✓ means already in the project`;

const ADD_BLOCK = `npx @yugen-ui/cli add block-login         # writes src/components/blocks/login.tsx
npx @yugen-ui/cli list --blocks           # every block, ✓ means already in the project`;

const UPDATE = `npx @yugen-ui/cli diff                   # every copied component: print the diff against the registry
npx @yugen-ui/cli update button --dry-run # show the diff, write nothing
npx @yugen-ui/cli update                  # apply the registry version (asks before writing)
npx @yugen-ui/cli remove data-grid        # delete the files nothing else imports`;

const CSS = `npx @yugen-ui/cli css                       # write src/yugen-ui.css, import it in src/index.css
npx @yugen-ui/cli css --check               # CI: exit with 1 when the file is out of date, write nothing
npx @yugen-ui/cli css --src app --src lib   # read only these folders (default: the whole project)
npx @yugen-ui/cli css --precompile          # apps without Tailwind: compiled CSS that replaces styles.css
npx @yugen-ui/cli css --watch               # regenerate when component imports change

// vite.config.ts
import { yugenCss } from "@yugen-ui/cli/vite";
plugins: [yugenCss()]`;

const CSS_RESULT = `/* src/yugen-ui.css */
@import "yugen-ui/theme-core.css";
@import "yugen-ui/sources/Button.css";
@import "yugen-ui/sources/Dialog.css";
@import "yugen-ui/sources/YugenProvider.css";`;

const THEME = `npx @yugen-ui/cli theme --brand #0f6cbd --name acme
# → src/yugen-brand.css: [data-brand="acme"] { --brand-10 … --brand-160 }, imported from src/index.css
# <YugenProvider applyToDocument brand="acme"><Toaster />…</YugenProvider>`;

const CI = `npx @yugen-ui/cli@latest create app -t starter -y --no-git
npx @yugen-ui/cli@latest add button dialog -y --no-install`;

export default function Page() {
  return (
    <>
      <DocSection id="commands" title="Commands">
        <div className="flex flex-col gap-4">
          <Table
            head={["Command", "What it does"]}
            rows={[
              ["create [dir]", "New app from a template: starter, saas, blog, dashboard, ai-chat, glass, landing, admin, next-starter, docs, store. --ref <branch|tag> takes the templates from the repo."],
              ["init", "Set up an existing React project with the npm package or with copied source. Writes yugen.json and wraps the app in YugenProvider."],
              ["add <names…>", "Copy components and the components they depend on, or a block (block-login); install missing npm packages."],
              ["diff [names…]", "Compare copied source with the registry and print the diff. Changes nothing."],
              ["update [names…]", "Apply the registry version to copied source: shows the diff, asks, then writes."],
              ["remove <names…>", "Delete a component's files that nothing else imports."],
              ["migrate [paths…]", "Rewrite app code off the APIs 0.x deprecated and 1.0 removes. Shows the diff and asks; --dry-run to preview."],
              ["css", "Write yugen-ui.css: only the CSS of the components your code imports (package mode)."],
              ["theme --brand <hex>", "Generate a 16-step brand ramp into yugen-brand.css, with the Theme Designer's algorithm."],
              ["list [query]", "Components in the registry; --blocks for the blocks."],
              ["doctor", "Check React, Tailwind CSS v4, the theme import, yugen-ui.css, the yugen-ui version and YugenProvider."],
              ["info [--json]", "Print the install mode, the versions, the CSS entry, the provider file and the copied components. Read-only, offline; --json for agents."],
              ["docs <component>", "Print the Markdown reference of a component (imports, props, examples) from the docs site. --json for agents."],
            ]}
          />
          <P>
            Nothing to install first: run it with <C>npx @yugen-ui/cli@latest</C> (or <C>pnpm dlx</C>, <C>yarn dlx</C>, <C>bunx</C>). Requires Node.js 24
            or later.
          </P>
        </div>
      </DocSection>

      <DocSection id="create" title="Create an app" description="Asks for a directory and a template, copies the files, installs dependencies and runs git init.">
        <div className="flex flex-col gap-4">
          <PackageManagerTabs packages={CLI_CREATE} command="dlx" />
          <P>
            Options: <C>-t, --template</C>, <C>--lang en|vi</C> (language of the app's text, for templates that have both; English by default), <C>--pm npm|pnpm|yarn|bun</C>, <C>--no-install</C>, <C>--no-git</C>, <C>--force</C> (write into a
            non-empty directory). <C>npx create-yugen-ui@latest</C> is a shorter way to run the same command. Templates ship inside the
            package, so this works offline, except for Glass: its 38 photos (2 MB) are downloaded from the repository at the CLI's release tag and checked against their SHA-256. Preview them on <A href={docsPath("/templates")}>Templates</A>.
          </P>
        </div>
      </DocSection>

      <DocSection
        id="init"
        title="Set up an existing project"
        description="Detects Vite, Next.js, React Router or TanStack Start, the package manager and the main CSS file, then asks how you want to use Yugen UI."
      >
        <div className="flex flex-col gap-4">
          <PackageManagerTabs packages={CLI_INIT} command="dlx" />
          <Table
            head={["Mode", "What the CLI does"]}
            rows={[
              [
                "package",
                <>
                  Installs <C>yugen-ui</C>, writes <C>yugen-ui.css</C> with <A href={docsPath("/concepts/cli#css")}>yugen css</A> and adds{" "}
                  <C>@import &quot;./yugen-ui.css&quot;;</C> right after <C>@import &quot;tailwindcss&quot;;</C>. A CSS file that already imports{" "}
                  <C>yugen-ui/theme.css</C> is left as it is. Without Tailwind CSS v4 it adds{" "}
                  <C>import &quot;yugen-ui/styles.css&quot;;</C> to your entry file (main.tsx, app/layout.tsx).
                </>,
              ],
              [
                "source",
                <>
                  Needs Tailwind CSS v4. Writes the theme as <C>yugen.css</C> next to your main CSS file and imports it, then copies{" "}
                  <C>cn()</C> and <C>YugenProvider</C> into the project.
                </>,
              ],
            ]}
          />
          <PackageManagerTabs packages={CLI_INIT_SOURCE} command="dlx" />
          <P>Result in source mode for a Vite project with an @/ alias:</P>
          <CodeBlock code={SOURCE_RESULT} />
          <P>
            Imports in the copied code use your tsconfig alias (<C>@/*</C>, <C>~/*</C>) when there is one and relative paths otherwise, so
            vite.config needs no changes. <C>&quot;use client&quot;</C> is kept for Next.js only. At the end the CLI prints the{" "}
            <C>{"<YugenProvider applyToDocument>"}</C> with <C>{"<Toaster />"}</C> and the wrapper file to put it in.
          </P>
        </div>
      </DocSection>

      <DocSection id="add" title="Add components" description="Source mode. Names can be written either way: data-grid, DataGrid.">
        <div className="flex flex-col gap-4">
          <PackageManagerTabs packages={CLI_ADD} command="dlx" />
          <CodeBlock code={ADD_MORE} />
          <P>
            Existing files that differ from the registry (usually because you edited them) are left alone. The CLI lists them so you can
            re-run with <C>--overwrite</C> when you want the update. Commit first and use git&apos;s diff to keep your changes.
          </P>
          <MessageBar intent="info" title="In package mode" className="max-w-3xl">
            The components are already in the <C>yugen-ui</C> package. <C>add</C> prints the matching import and adds the component to{" "}
            <C>yugen-ui.css</C> when the app has one.
          </MessageBar>
        </div>
      </DocSection>

      <DocSection id="blocks" title="Add blocks" description="Both modes. A block from the Blocks page is one file you own: a sign-in form, a newsletter sign-up.">
        <div className="flex flex-col gap-4">
          <CodeBlock code={ADD_BLOCK} />
          <P>
            The file goes to <C>components/blocks/</C> next to <C>components/ui/</C> and exports the block as default. In package mode it
            imports from <C>yugen-ui</C>; in source mode it imports the copied components, and <C>add</C> copies the ones it needs. Once
            added, the block is your code: <C>diff</C> and <C>update</C> leave it alone, and <C>add block-login --overwrite</C> starts over
            from the registry. The shadcn CLI installs the same items: <C>npx shadcn@latest add trandat1114/Yugen-UI/block-login</C>.
          </P>
        </div>
      </DocSection>

      <DocSection
        id="update"
        title="Update and remove components"
        description="Source mode. Without names, the CLI looks at every Yugen component in the project."
      >
        <div className="flex flex-col gap-4">
          <CodeBlock code={UPDATE} />
          <P>
            <C>update</C> prints the diff of every file it would change, lists new files (for example a dependency the registry added),
            then asks before writing. Your edits in those files are replaced, so commit first. <C>remove</C> scans the project&apos;s imports
            (relative paths and aliases) and keeps files that are still used, for example Spinner while Button imports it. npm packages are
            not uninstalled.
          </P>
        </div>
      </DocSection>

      <DocSection
        id="css"
        title="Only the CSS you use"
        description="Package mode. theme.css makes Tailwind scan every component in the package; yugen-ui.css lists only the components your code imports."
      >
        <div className="flex flex-col gap-4">
          <CodeBlock code={CSS} />
          <CodeBlock code={CSS_RESULT} />
          <P>
            The command reads the imports from <C>yugen-ui</C> in your code, subpaths such as <C>yugen-ui/Dialog</C> included. Type imports
            and examples written inside strings or comments don&apos;t count. Each name is looked up in{" "}
            <C>yugen-ui/sources/index.json</C> and each component folder becomes one line. The first run replaces{" "}
            <C>@import &quot;yugen-ui/theme.css&quot;</C> in your main CSS file with <C>@import &quot;./yugen-ui.css&quot;</C>. On the
            templates, the gzipped CSS goes from about 26 kB to 12–20 kB (table on{" "}
            <A href={docsPath("/concepts/styling#lean-css")}>Styling</A>).
          </P>
          <P>
            Run it again after you import another component; in package mode <C>yugen add &lt;name&gt;</C> does it for you. To keep it in
            sync, install the CLI as a dev dependency and add <C>&quot;predev&quot;: &quot;yugen css&quot;</C> and{" "}
            <C>&quot;prebuild&quot;: &quot;yugen css&quot;</C> to package.json. The file starts with the command that wrote it (
            <C>--src</C> and <C>--out</C> included), so the next run is just <C>yugen css</C>.
          </P>
          <P>
            <C>import * as Yugen from &quot;yugen-ui&quot;</C>, <C>export * from &quot;yugen-ui&quot;</C> and{" "}
            <C>import(&quot;yugen-ui&quot;)</C> can reach any component, so the file falls back to theme.css and names the file that caused
            it. Components imported in another package of a monorepo are not seen: add that folder with <C>--src</C>.
          </P>
          <P>
            <C>--precompile</C> is for apps without Tailwind: the same list is compiled into plain CSS with your project&apos;s own{" "}
            <C>tailwindcss</C>, <C>@tailwindcss/node</C> and <C>@tailwindcss/oxide</C> (install them as dev dependencies; the CLI does not
            bundle Tailwind), and replaces <C>import &quot;yugen-ui/styles.css&quot;</C> in your entry file. On the templates: 26.8 kB down
            to 12.8–21.1 kB gzipped.
          </P>
        </div>
      </DocSection>

      <DocSection id="theme" title="Brand color" description="Works in package and source mode, with the same algorithm as the Theme Designer.">
        <div className="flex flex-col gap-4">
          <CodeBlock code={THEME} />
          <P>
            <C>--vibrancy</C> (50–150) and <C>--torsion</C> (−30…30) match the Theme Designer&apos;s two sliders. When white text on the
            primary button is under 4.5:1, the CLI warns and suggests a darker key that passes. For radius, density, fonts and the rest, use
            the <A href={docsPath("/theme-designer")}>Theme Designer</A>.
          </P>
        </div>
      </DocSection>

      <DocSection id="doctor" title="Check the setup" description="Read-only. Exits with code 1 when something is wrong, so it can run in CI.">
        <div className="flex flex-col gap-4">
          <PackageManagerTabs packages={CLI_DOCTOR} command="dlx" />
          <CodeBlock code={CLI_DOCTOR_OUTPUT} />
          <P>
            It checks for React 19 or later, Tailwind CSS v4 when the theme is used, a single theme import placed after{" "}
            <C>@import &quot;tailwindcss&quot;</C>, a <C>yugen-ui.css</C> that is imported and matches your code (a warning when it is out of
            date), components imported without their sources file when you write the <C>theme-core.css</C> lines by hand, the installed{" "}
            <C>yugen-ui</C> against the latest on npm, the component folder and <C>cn.ts</C> in source mode, and a <C>YugenProvider</C>.
          </P>
        </div>
      </DocSection>

      <DocSection id="migrate" title="Move off deprecated APIs" description="Rewrites app code before 1.0 removes what 0.x deprecated.">
        <div className="flex flex-col gap-4">
          <PackageManagerTabs packages={CLI_MIGRATE} command="dlx" />
          <P>
            Without paths it reads <C>src</C>, <C>app</C> and <C>pages</C>; copied components are left to <C>update</C>. It prints the diff and
            asks before writing; <C>--dry-run</C> stops after the diff. What it cannot rewrite safely gets a{" "}
            <C>// TODO(yugen 1.0)</C> comment, listed at the end. Running it twice changes nothing.
          </P>
          <Table
            head={["Change", "What it does"]}
            rows={[
              ["messages-vi", "dialogMessages and the other 0.x message exports become dialogMessagesVi… (same Vietnamese strings)."],
              ["dispatch-toast", "dispatchToast becomes toast."],
              ["dates-entry", "DatePicker, DateRangePicker, Calendar and their messages move from the root import to /dates."],
              ["props", "Renamed props: emptyMessage, circular, autoplay / prevLabel (CarouselNavContainer), variant (List), layout (TeachingPopover), onSelectedChange, onSelectDate / onSelectRange, Divider vertical, Rating hideValue."],
              ["values", "Old values: Carousel gap XS…XL, Stat size \"hero\", TimelineItem intent \"danger\"."],
              ["provider-toaster", "YugenProvider withToaster becomes a <Toaster /> child."],
              ["toast-options", "hideDismiss: true becomes dismissible: false."],
              ["spacing", "Upper-case spacing classes (p-M, gap-XS…) in className and cn() / cva() become the numeric scale (p-3, gap-1…)."],
              ["TODO", "Removed Calendar props from react-day-picker, internal helpers, dynamic old values, spacing aliases in other strings."],
            ]}
          />
        </div>
      </DocSection>

      <DocSection id="config" title="yugen.json and the registry">
        <div className="flex flex-col gap-4">
          <P>
            <C>init</C> writes this file at the project root; <C>add</C>, <C>list</C> and <C>doctor</C> read it. You can edit it, for example
            to change <C>paths.ui</C> and keep components somewhere else. Without it, a project that has <C>yugen-ui</C> installed (an app
            made by <C>create</C>, for example) is treated as package mode.
          </P>
          <CodeBlock code={CLI_CONFIG} />
          <P>
            Components come from the registry at <C>{REGISTRY_URL}</C>, the same source as the{" "}
            <A href={docsPath("/concepts/shadcn-registry")}>shadcn CLI</A>. Projects that ran <C>shadcn init</C> with the Yugen registry can use{" "}
            <C>yugen add</C> straight away because the CLI reads <C>components.json</C>. Point <C>--registry</C>, or <C>registry</C> in
            yugen.json, at another URL or a local folder (<C>public/r</C> after <C>npm run registry</C> when working on Yugen).
          </P>
        </div>
      </DocSection>

      <DocSection id="network" title="Network, files and checksums">
        <div className="flex flex-col gap-4">
          <P>
            Each release of <C>@yugen-ui/cli</C> ships the sha256 of every registry item of the <C>yugen-ui</C> version its templates use, and
            reads those items from <C>{`${REGISTRY_URL}/<version>/`}</C>, a copy that later deploys of the docs don&apos;t change. <C>add</C>,{" "}
            <C>init</C>, <C>update</C> and <C>diff</C> stop before writing anything when an item doesn&apos;t match. With <C>--registry</C>, or a
            registry from yugen.json or components.json, items are used as they are and the CLI says so in one line.
          </P>
          <Table
            head={["Host", "When"]}
            rows={[
              [<C key="h">trandat1114.github.io</C>, "init, add, update, diff, list, remove (registry items)"],
              [<C key="h">registry.npmjs.org</C>, "doctor (latest yugen-ui version, 3 s timeout); installs run by your package manager"],
              [<C key="h">api.github.com, raw.githubusercontent.com</C>, "create --ref (2 unauthenticated API calls, then the template files); create -t glass (its photos, raw.githubusercontent.com only)"],
            ]}
          />
          <P>
            The CLI writes only inside the project: component and theme files, <C>yugen.json</C>, <C>yugen-ui.css</C>, the CSS and entry files
            it adds an import to, and <C>package.json</C> through your package manager. It reads no tokens or credentials; the environment
            variables it uses are <C>CI</C>, <C>npm_config_user_agent</C> and <C>npm_execpath</C> (to pick the package manager and run it
            without a shell), and <C>NO_COLOR</C> / <C>FORCE_COLOR</C>.
          </P>
        </div>
      </DocSection>

      <DocSection id="options" title="Common options">
        <div className="flex flex-col gap-4">
          <Table
            head={["Option", "Meaning"]}
            rows={[
              ["-y, --yes", "Never prompt, use the defaults. On automatically in CI or without a terminal."],
              ["--cwd <dir>", "Run in another directory."],
              ["--no-install", "Print the install command instead of running it (init, add, create)."],
              ["--registry <url|dir>", "Use another registry (init, add, list)."],
              ["-h, --help", "Help for each command."],
            ]}
          />
          <CodeBlock code={CI} />
        </div>
      </DocSection>
    </>
  );
}
