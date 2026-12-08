import type { ReactNode } from "react";
import { PackageManagerTabs } from "@/components/ui";
import { DocSection } from "../blocks";
import { CodeBlock } from "../CodeBlock";
import { REGISTRY_URL } from "../install";
import { SITE } from "../site";
import { CHECK_CODE, CLI_DOCS, CLI_INFO, NAMESPACE, SHADCN_MCP, SKILLS_ADD } from "./_snippets";
import { docsPath } from "../router";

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
  SKILL.md                  # khi nào nạp, hai chế độ cài, nguyên tắc, lỗi hay gặp
  rules/                    # setup, styling, composition, forms, i18n: từng cặp sai / đúng
  references/components.md  # mọi component, theo nhóm
  references/components/    # mỗi component một trang: import, props, ví dụ (sinh từ trang docs này)
  scripts/check-code.mjs    # kiểm tra code đã viết
  evals/                    # prompt để so sánh agent có và không có skill`;

export default function Page() {
  return (
    <>
      <DocSection id="skill" title="Agent skill" description="Hướng dẫn mà agent nạp khi làm việc trong dự án dùng Yugen UI.">
        <div className="flex flex-col gap-4">
          <P>
            Agent viết code dùng Yugen UI theo trí nhớ, mà phần lớn thư viện mới hơn những gì chúng đã học. Chúng còn hay nhầm với
            shadcn/ui và Fluent UI React. Skill, theo định dạng Agent Skills (<C>SKILL.md</C>), chỉ cho agent cách nhận ra chế độ cài,
            nên dùng component nào, và những props, token thật sự có. Claude Code, Codex, Cursor, GitHub Copilot và các agent khác đọc
            được <C>SKILL.md</C> đều dùng được.
          </P>
          <PackageManagerTabs packages={SKILLS_ADD} command="dlx" />
          <P>
            Lệnh sẽ hỏi cài cho agent nào. Bạn cũng có thể chép thư mục <C>skills/yugen-ui</C> của repo vào thư mục skill của agent, ví
            dụ <C>.claude/skills/</C>.
          </P>
          <CodeBlock code={SKILL_TREE} />
          <P>Các trang component trong skill được sinh từ trang docs này và được CI kiểm tra, nên luôn khớp với component.</P>
        </div>
      </DocSection>

      <DocSection id="llms" title="llms.txt và trang Markdown" description="Cho agent đọc URL thay vì skill.">
        <div className="flex flex-col gap-4">
          <P>
            <A href={`${SITE.url}llms.txt`}>llms.txt</A> liệt kê các hướng dẫn và mọi component, mỗi cái một dòng tóm tắt.{" "}
            <A href={`${SITE.url}llms-full.txt`}>llms-full.txt</A> gom toàn bộ tài liệu component vào một file, và mỗi trang component
            có bản Markdown: thêm <C>.md</C> vào cuối địa chỉ, ví dụ <A href={`${SITE.url}components/button.md`}>components/button.md</A>.
          </P>
          <P>Đưa địa chỉ llms.txt cho agent trong prompt, hoặc thêm nó làm nguồn tài liệu nếu editor của bạn có chức năng đó.</P>
        </div>
      </DocSection>

      <DocSection id="cli" title="Thông tin dự án từ CLI" description="Dữ kiện về dự án thay vì đoán.">
        <div className="flex flex-col gap-4">
          <P>
            <C>info</C> in chế độ cài, phiên bản yugen-ui, React và Tailwind CSS, file CSS chính, file render <C>YugenProvider</C> và các
            component đã chép. Lệnh chỉ đọc dự án.
          </P>
          <PackageManagerTabs packages={CLI_INFO} command="dlx" />
          <P>
            <C>docs</C> in trang Markdown của một component. Cả hai lệnh cần <A href={docsPath("/concepts/cli")}>@yugen-ui/cli</A> 0.10
            trở lên.
          </P>
          <PackageManagerTabs packages={CLI_DOCS} command="dlx" />
        </div>
      </DocSection>

      <DocSection id="check" title="Kiểm tra code đã viết" description="Những lỗi agent hay mắc nhất, tìm ra mà không cần model.">
        <div className="flex flex-col gap-4">
          <P>
            Skill kèm một công cụ kiểm tra chỉ cần Node. Nó báo các màu và thang của Tailwind mà Yugen đã thay bằng token, các class{" "}
            <C>dark:</C> đổi màu, props của shadcn/ui như <C>variant=&quot;destructive&quot;</C>, tên mà Yugen không export, việc trộn
            hai chế độ cài, dialog không có tiêu đề và nút chỉ có icon mà thiếu nhãn. Đường dẫn tuỳ nơi skill được cài:
          </P>
          <CodeBlock code={CHECK_CODE} />
        </div>
      </DocSection>

      <DocSection id="mcp" title="MCP server của shadcn" description="Tìm và thêm component Yugen ngay trong agent.">
        <div className="flex flex-col gap-4">
          <P>
            MCP server của shadcn đọc các registry khai báo trong <C>components.json</C>. Thêm registry <C>@yugen</C>, rồi cài server cho
            client của bạn (<C>claude</C>, <C>cursor</C>, <C>vscode</C> hoặc <C>codex</C>):
          </P>
          <CodeBlock code={NAMESPACE} />
          <PackageManagerTabs packages={SHADCN_MCP} command="dlx" />
          <P>
            Sau đó agent tìm được trong registry và thêm component như <C>@yugen/button</C>. Các item lấy từ <C>{REGISTRY_URL}</C>; xem{" "}
            <A href={docsPath("/concepts/shadcn-registry")}>Cài bằng shadcn CLI</A>.
          </P>
        </div>
      </DocSection>

      <DocSection id="templates" title="Template" description="Template nào cũng cho agent biết nó được thiết lập ra sao.">
        <P>
          App tạo bằng <C>create-yugen-ui</C> hoặc <C>yugen create</C> có file <C>AGENTS.md</C> ở thư mục gốc: chế độ package, cách
          import, token, file CSS được sinh, và nơi có skill và llms.txt.
        </P>
      </DocSection>
    </>
  );
}
