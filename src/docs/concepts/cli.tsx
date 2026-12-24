import type { ReactNode } from "react";
import { MessageBar, PackageManagerTabs } from "@/components/ui";
import { DocSection } from "../blocks";
import { CodeBlock } from "../CodeBlock";
import { REGISTRY_URL } from "../install";
import {
  CLI_ADD,
  CLI_CONFIG,
  CLI_CREATE,
  CLI_DOCTOR,
  CLI_MIGRATE,
  CLI_DOCTOR_OUTPUT,
  CLI_INIT,
  CLI_INIT_SOURCE,
} from "./_snippets";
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
  index.css                           # thêm @import "./yugen.css"; sau @import "tailwindcss";
  yugen.css                           # theme
  lib/cn.ts
  lib/cvx.ts                          # cùng yugen add button (class theo biến thể)
  components/ui/YugenProvider/…       # cùng Toast, Tooltip mà provider dùng
  components/ui/Button/Button.tsx     # từ yugen add`;

const ADD_MORE = `npx @yugen-ui/cli add select --dry-run    # in danh sách file sẽ ghi, không ghi gì
npx @yugen-ui/cli add --all               # mọi component
npx @yugen-ui/cli add button --overwrite  # ghi đè cả file bạn đã sửa
npx @yugen-ui/cli list grid               # tìm trong registry, ✓ là đã có trong dự án`;

const ADD_BLOCK = `npx @yugen-ui/cli add block-login         # ghi src/components/blocks/login.tsx
npx @yugen-ui/cli list --blocks           # mọi block, ✓ là đã có trong dự án`;

const UPDATE = `npx @yugen-ui/cli diff                   # mọi component đã chép: in diff so với registry
npx @yugen-ui/cli update button --dry-run # xem diff, không ghi
npx @yugen-ui/cli update                  # áp bản registry (hỏi lại trước khi ghi)
npx @yugen-ui/cli remove data-grid        # xoá file không còn được import ở đâu`;

const CSS = `npx @yugen-ui/cli css                       # ghi src/yugen-ui.css, import trong src/index.css
npx @yugen-ui/cli css --check               # CI: thoát với mã 1 khi file đã cũ, không ghi gì
npx @yugen-ui/cli css --src app --src lib   # chỉ đọc các thư mục này (mặc định: cả dự án)
npx @yugen-ui/cli css --precompile          # app không dùng Tailwind: CSS đã biên dịch, thay styles.css
npx @yugen-ui/cli css --watch               # tự ghi lại khi import component thay đổi

// vite.config.ts
import { yugenCss } from "@yugen-ui/cli/vite";
plugins: [yugenCss()]`;

const CSS_RESULT = `/* src/yugen-ui.css */
@import "yugen-ui/theme-core.css";
@import "yugen-ui/sources/Button.css";
@import "yugen-ui/sources/Dialog.css";
@import "yugen-ui/sources/YugenProvider.css";`;

const THEME = `npx @yugen-ui/cli theme --brand #0f6cbd --name acme
# → src/yugen-brand.css: [data-brand="acme"] { --brand-10 … --brand-160 }, import trong src/index.css
# <YugenProvider applyToDocument brand="acme"><Toaster />…</YugenProvider>`;

const CI = `npx @yugen-ui/cli@latest create app -t starter -y --no-git
npx @yugen-ui/cli@latest add button dialog -y --no-install`;

export default function Page() {
  return (
    <>
      <DocSection id="commands" title="Các lệnh">
        <div className="flex flex-col gap-4">
          <Table
            head={["Lệnh", "Việc làm"]}
            rows={[
              ["create [dir]", "Tạo app từ template: starter, saas, blog, dashboard, ai-chat, glass, landing, admin, next-starter, docs, store. --ref <nhánh|tag> lấy template từ repo."],
              ["init", "Thiết lập dự án React có sẵn, dùng gói npm hoặc chép mã nguồn. Ghi yugen.json, bọc app trong YugenProvider."],
              ["add <tên…>", "Chép component cùng các component phụ thuộc, hoặc một block (block-login); cài gói npm còn thiếu."],
              ["diff [tên…]", "So mã đã chép với registry và in diff; không sửa gì."],
              ["update [tên…]", "Áp bản registry cho mã đã chép: xem diff, hỏi lại rồi ghi."],
              ["remove <tên…>", "Xoá file của component mà không file nào khác còn import."],
              ["migrate [đường dẫn…]", "Sửa code của app khỏi các API 0.x đã deprecate và 1.0 gỡ bỏ. In diff rồi hỏi; --dry-run để xem trước."],
              ["css", "Ghi yugen-ui.css: chỉ CSS của các component mà mã của app import (chế độ package)."],
              ["theme --brand <hex>", "Sinh brand ramp 16 bậc vào yugen-brand.css, cùng thuật toán với Theme Designer."],
              ["list [từ khoá]", "Danh sách component trong registry; --blocks cho các block."],
              ["doctor", "Kiểm tra React, Tailwind CSS v4, import theme, yugen-ui.css, phiên bản yugen-ui và YugenProvider."],
              ["info [--json]", "In chế độ cài, các phiên bản, file CSS chính, file có provider và các component đã chép. Chỉ đọc, không cần mạng; --json cho agent."],
              ["docs <component>", "In tài liệu Markdown của một component (import, props, ví dụ) từ trang docs. --json cho agent."],
            ]}
          />
          <P>
            Không cần cài trước: chạy bằng <C>npx @yugen-ui/cli@latest</C> (hoặc <C>pnpm dlx</C>, <C>yarn dlx</C>, <C>bunx</C>). Cần Node.js 24 trở lên.
          </P>
        </div>
      </DocSection>

      <DocSection id="create" title="Tạo app mới" description="Hỏi tên thư mục và template, chép file, cài phụ thuộc rồi chạy git init.">
        <div className="flex flex-col gap-4">
          <PackageManagerTabs packages={CLI_CREATE} command="dlx" />
          <P>
            Tuỳ chọn: <C>-t, --template</C>, <C>--lang en|vi</C> (ngôn ngữ chữ trong app, với template có cả hai; mặc định tiếng Anh), <C>--pm npm|pnpm|yarn|bun</C>, <C>--no-install</C>, <C>--no-git</C>, <C>--force</C> (ghi vào thư
            mục không trống). <C>npx create-yugen-ui@latest</C> là cách gọi ngắn của lệnh này. Template nằm sẵn trong gói nên không cần
            mạng, trừ Glass: 38 ảnh (2 MB) của nó được tải từ repo theo tag phát hành của CLI và đối chiếu SHA-256. Xem trước ở <A href={docsPath("/templates")}>Templates</A>.
          </P>
        </div>
      </DocSection>

      <DocSection
        id="init"
        title="Thiết lập dự án có sẵn"
        description="Nhận diện Vite, Next.js, React Router hoặc TanStack Start, trình quản lý gói và file CSS chính, rồi hỏi cách dùng."
      >
        <div className="flex flex-col gap-4">
          <PackageManagerTabs packages={CLI_INIT} command="dlx" />
          <Table
            head={["Chế độ", "CLI làm gì"]}
            rows={[
              [
                "package",
                <>
                  Cài <C>yugen-ui</C>, ghi <C>yugen-ui.css</C> bằng <A href={docsPath("/concepts/cli#css")}>yugen css</A> và thêm{" "}
                  <C>@import &quot;./yugen-ui.css&quot;;</C> ngay sau <C>@import &quot;tailwindcss&quot;;</C>. File CSS đã import{" "}
                  <C>yugen-ui/theme.css</C> thì giữ nguyên. Không có Tailwind CSS v4 thì thêm{" "}
                  <C>import &quot;yugen-ui/styles.css&quot;;</C> vào file gốc (main.tsx, app/layout.tsx).
                </>,
              ],
              [
                "source",
                <>
                  Cần Tailwind CSS v4. Ghi theme thành <C>yugen.css</C> cạnh file CSS chính và import nó, chép <C>cn()</C> và{" "}
                  <C>YugenProvider</C> vào dự án.
                </>,
              ],
            ]}
          />
          <PackageManagerTabs packages={CLI_INIT_SOURCE} command="dlx" />
          <P>Kết quả ở chế độ source với dự án Vite có alias @/:</P>
          <CodeBlock code={SOURCE_RESULT} />
          <P>
            Import trong mã chép vào dùng alias của tsconfig (<C>@/*</C>, <C>~/*</C>) nếu có, không thì dùng đường dẫn tương đối, nên không phải
            sửa vite.config. Dòng <C>&quot;use client&quot;</C> chỉ được giữ với Next.js. Cuối cùng CLI hỏi để bọc app trong{" "}
            <C>{"<YugenProvider applyToDocument>"}</C> với <C>{"<Toaster />"}</C> và <C>{"<App />"}</C> trong main.tsx (Vite) hoặc <C>{"{children}"}</C>{" "}
            trong <C>{"<body>"}</C> của app/layout.tsx (Next.js). Cấu trúc khác, hoặc chạy với <C>--no-provider</C>, thì CLI in đoạn cần thêm
            kèm tên file.
          </P>
        </div>
      </DocSection>

      <DocSection id="add" title="Thêm component" description="Chế độ source. Tên viết kiểu nào cũng được: data-grid, DataGrid.">
        <div className="flex flex-col gap-4">
          <PackageManagerTabs packages={CLI_ADD} command="dlx" />
          <CodeBlock code={ADD_MORE} />
          <P>
            File đã có và khác registry (thường là bạn đã sửa) được giữ nguyên, CLI liệt kê chúng. Xem khác ở đâu bằng <C>yugen diff</C>,
            nhận bản mới bằng <C>yugen update</C> (phần bên dưới).
          </P>
          <MessageBar intent="info" title="Ở chế độ package" className="max-w-3xl">
            Component đã có sẵn trong gói <C>yugen-ui</C>. Lệnh <C>add</C> in dòng import tương ứng và thêm component vào{" "}
            <C>yugen-ui.css</C> nếu app có file này.
          </MessageBar>
        </div>
      </DocSection>

      <DocSection id="blocks" title="Thêm block" description="Cả hai chế độ. Block của trang Blocks là một file thuộc về bạn: form đăng nhập, ô đăng ký bản tin.">
        <div className="flex flex-col gap-4">
          <CodeBlock code={ADD_BLOCK} />
          <P>
            File nằm trong <C>components/blocks/</C>, cạnh <C>components/ui/</C>, và export block làm default. Ở chế độ package nó import từ{" "}
            <C>yugen-ui</C>; ở chế độ source nó import các component đã chép, và <C>add</C> chép thêm những component nó cần. Đã thêm rồi thì
            block là mã của bạn: <C>diff</C> và <C>update</C> không đụng tới, còn <C>add block-login --overwrite</C> lấy lại bản trong
            registry. shadcn CLI cài cùng các item này: <C>npx shadcn@latest add trandat1114/Yugen-UI/block-login</C>.
          </P>
        </div>
      </DocSection>

      <DocSection
        id="update"
        title="Cập nhật và gỡ component"
        description="Chế độ source. Không ghi tên component thì CLI xét mọi component Yugen có trong dự án."
      >
        <div className="flex flex-col gap-4">
          <CodeBlock code={UPDATE} />
          <P>
            <C>update</C> in diff của từng file sẽ đổi, báo file mới (ví dụ phụ thuộc vừa thêm vào registry) rồi hỏi lại trước khi ghi;
            phần bạn đã sửa trong các file đó bị thay. Commit trước để giữ được phần tuỳ biến. <C>remove</C> quét import trong dự án
            (đường dẫn tương đối và alias) và giữ lại file còn được dùng, ví dụ Spinner khi Button vẫn import nó. Gói npm không bị gỡ.
          </P>
        </div>
      </DocSection>

      <DocSection
        id="css"
        title="Chỉ CSS của component bạn dùng"
        description="Chế độ package. theme.css cho Tailwind quét mọi component của gói; yugen-ui.css chỉ gồm các component mà mã của app import."
      >
        <div className="flex flex-col gap-4">
          <CodeBlock code={CSS} />
          <CodeBlock code={CSS_RESULT} />
          <P>
            Lệnh đọc import từ <C>yugen-ui</C> trong mã của app, cả đường dẫn con như <C>yugen-ui/Dialog</C>. Import kiểu và ví dụ viết
            trong chuỗi hay chú thích không được tính. Mỗi tên được tra thư mục trong <C>yugen-ui/sources/index.json</C>, mỗi thư mục là
            một dòng. Lần chạy đầu thay <C>@import &quot;yugen-ui/theme.css&quot;</C> trong file CSS chính bằng{" "}
            <C>@import &quot;./yugen-ui.css&quot;</C>. Với các template, CSS gzip giảm từ khoảng 26 kB xuống 12–20 kB (bảng ở{" "}
            <A href={docsPath("/concepts/styling#lean-css")}>Tuỳ biến style</A>).
          </P>
          <P>
            Import thêm component thì chạy lại lệnh; ở chế độ package <C>yugen add &lt;tên&gt;</C> tự làm. Muốn luôn khớp thì cài CLI làm
            dev dependency và thêm <C>&quot;predev&quot;: &quot;yugen css&quot;</C>, <C>&quot;prebuild&quot;: &quot;yugen css&quot;</C> vào
            package.json. Đầu file ghi lệnh đã tạo ra nó (kể cả <C>--src</C>, <C>--out</C>), nên lần sau chỉ cần <C>yugen css</C>.
          </P>
          <P>
            <C>import * as Yugen from &quot;yugen-ui&quot;</C>, <C>export * from &quot;yugen-ui&quot;</C> hay{" "}
            <C>import(&quot;yugen-ui&quot;)</C> có thể dùng mọi component, nên file quay về theme.css và ghi rõ file nào gây ra. Component được
            import trong một gói khác của monorepo thì lệnh không thấy: thêm thư mục đó bằng <C>--src</C>.
          </P>
          <P>
            <C>--precompile</C> dành cho app không dùng Tailwind: cùng danh sách đó được biên dịch thành CSS thường bằng{" "}
            <C>tailwindcss</C>, <C>@tailwindcss/node</C> và <C>@tailwindcss/oxide</C> của chính dự án (cài làm dev dependency, CLI không
            mang theo Tailwind), rồi thay <C>import &quot;yugen-ui/styles.css&quot;</C> trong file gốc. Với các template: 26.8 kB còn
            12.8–21.1 kB gzip.
          </P>
        </div>
      </DocSection>

      <DocSection
        id="theme"
        title="Màu thương hiệu"
        description="Dùng được ở cả chế độ package và source. Cùng thuật toán với Theme Designer."
      >
        <div className="flex flex-col gap-4">
          <CodeBlock code={THEME} />
          <P>
            Tuỳ chọn <C>--vibrancy</C> (50–150) và <C>--torsion</C> (−30…30) như hai thanh trượt của Theme Designer. Chữ trắng trên nút
            primary dưới 4.5:1 thì CLI cảnh báo và gợi ý một màu key tối hơn đạt chuẩn. Muốn chỉnh thêm bo góc, mật độ, font… thì dùng{" "}
            <A href={docsPath("/theme-designer")}>Theme Designer</A>.
          </P>
        </div>
      </DocSection>

      <DocSection id="doctor" title="Kiểm tra cấu hình" description="Chỉ đọc, không sửa file. Thoát với mã 1 khi có lỗi, dùng được trong CI.">
        <div className="flex flex-col gap-4">
          <PackageManagerTabs packages={CLI_DOCTOR} command="dlx" />
          <CodeBlock code={CLI_DOCTOR_OUTPUT} />
          <P>
            Các mục kiểm tra: React 19 trở lên, Tailwind CSS v4 khi dùng theme, theme được import đúng một lần và đứng sau{" "}
            <C>@import &quot;tailwindcss&quot;</C>, <C>yugen-ui.css</C> đã được import và còn khớp với mã (cảnh báo khi đã cũ), component
            được import mà thiếu file sources khi bạn tự viết các dòng <C>theme-core.css</C>, bản <C>yugen-ui</C> đã cài so với bản mới
            nhất trên npm, thư mục component và <C>cn.ts</C> ở chế độ source, có dùng <C>YugenProvider</C>.
          </P>
        </div>
      </DocSection>

      <DocSection id="migrate" title="Bỏ các API đã deprecate" description="Sửa code của app trước khi 1.0 gỡ những gì 0.x đã deprecate.">
        <div className="flex flex-col gap-4">
          <PackageManagerTabs packages={CLI_MIGRATE} command="dlx" />
          <P>
            Không truyền đường dẫn thì lệnh đọc <C>src</C>, <C>app</C> và <C>pages</C>; component đã chép để <C>update</C> lo. Lệnh in diff và
            hỏi trước khi ghi; <C>--dry-run</C> dừng sau khi in diff. Chỗ nào không sửa an toàn được thì có chú thích{" "}
            <C>// TODO(yugen 1.0)</C>, liệt kê ở cuối. Chạy lần hai không đổi gì.
          </P>
          <Table
            head={["Thay đổi", "Làm gì"]}
            rows={[
              ["messages-vi", "dialogMessages và các export messages khác của 0.x thành dialogMessagesVi… (cùng chuỗi tiếng Việt)."],
              ["dispatch-toast", "dispatchToast thành toast."],
              ["dates-entry", "DatePicker, DateRangePicker, Calendar và messages của chúng chuyển từ import gốc sang /dates."],
              ["props", "Props đổi tên: emptyMessage, circular, autoplay / prevLabel (CarouselNavContainer), variant (List), layout (TeachingPopover), onSelectedChange, onSelectDate / onSelectRange, vertical của Divider, hideValue của Rating."],
              ["values", "Giá trị cũ: gap XS…XL của Carousel, size \"hero\" của Stat, intent \"danger\" của TimelineItem."],
              ["provider-toaster", "withToaster của YugenProvider thành con <Toaster />."],
              ["toast-options", "hideDismiss: true thành dismissible: false."],
              ["spacing", "Class spacing viết hoa (p-M, gap-XS…) trong className và cn() / cva() thành thang số (p-3, gap-1…)."],
              ["TODO", "Props của react-day-picker mà Calendar gỡ, helper nội bộ, giá trị cũ dạng biểu thức, alias spacing trong chuỗi khác."],
            ]}
          />
        </div>
      </DocSection>

      <DocSection id="config" title="yugen.json và registry">
        <div className="flex flex-col gap-4">
          <P>
            <C>init</C> ghi file này ở gốc dự án; <C>add</C>, <C>list</C> và <C>doctor</C> đọc nó. Có thể sửa tay, ví dụ đổi{" "}
            <C>paths.ui</C> để đặt component ở thư mục khác. Không có file này mà dự án đã cài <C>yugen-ui</C> (vd. app tạo bằng{" "}
            <C>create</C>) thì CLI coi là mode package.
          </P>
          <CodeBlock code={CLI_CONFIG} />
          <P>
            Component lấy từ registry <C>{REGISTRY_URL}</C>, cùng nguồn với <A href={docsPath("/concepts/shadcn-registry")}>shadcn CLI</A>. Dự án đã
            chạy <C>shadcn init</C> với registry Yugen dùng được <C>yugen add</C> ngay vì CLI đọc <C>components.json</C>. Dùng registry khác
            hoặc thư mục local (<C>public/r</C> sau <C>npm run registry</C> khi phát triển Yugen) bằng <C>--registry</C> hoặc trường{" "}
            <C>registry</C> trong yugen.json.
          </P>
        </div>
      </DocSection>

      <DocSection id="network" title="Mạng, file và checksum">
        <div className="flex flex-col gap-4">
          <P>
            Mỗi bản <C>@yugen-ui/cli</C> mang theo sha256 của mọi item registry thuộc phiên bản <C>yugen-ui</C> mà template của nó dùng, và đọc
            các item đó từ <C>{`${REGISTRY_URL}/<version>/`}</C>, bản sao không đổi khi site docs deploy lại. <C>add</C>, <C>init</C>,{" "}
            <C>update</C> và <C>diff</C> dừng trước khi ghi file nếu một item không khớp. Với <C>--registry</C>, hoặc registry trong yugen.json
            hay components.json, item được dùng nguyên trạng và CLI báo một dòng.
          </P>
          <Table
            head={["Host", "Khi nào"]}
            rows={[
              [<C key="h">trandat1114.github.io</C>, "init, add, update, diff, list, remove (item registry)"],
              [<C key="h">registry.npmjs.org</C>, "doctor (phiên bản yugen-ui mới nhất, timeout 3 giây); lệnh cài do package manager chạy"],
              [<C key="h">api.github.com, raw.githubusercontent.com</C>, "create --ref (2 lệnh gọi API không xác thực, rồi tải file template); create -t glass (ảnh của nó, chỉ raw.githubusercontent.com)"],
            ]}
          />
          <P>
            CLI chỉ ghi trong dự án: file component và theme, <C>yugen.json</C>, <C>yugen-ui.css</C>, file CSS và file entry được thêm import,
            và <C>package.json</C> qua package manager. CLI không đọc token hay thông tin đăng nhập; biến môi trường nó dùng là <C>CI</C>,{" "}
            <C>npm_config_user_agent</C> và <C>npm_execpath</C> (chọn package manager và chạy không qua shell), cùng <C>NO_COLOR</C> /{" "}
            <C>FORCE_COLOR</C>.
          </P>
        </div>
      </DocSection>

      <DocSection id="options" title="Tuỳ chọn chung">
        <div className="flex flex-col gap-4">
          <Table
            head={["Tuỳ chọn", "Ý nghĩa"]}
            rows={[
              ["-y, --yes", "Không hỏi, dùng giá trị mặc định. Tự bật khi chạy trong CI hoặc không có terminal."],
              ["--cwd <dir>", "Chạy trong thư mục khác."],
              ["--no-install", "In lệnh cài gói thay vì chạy (init, add, create)."],
              ["--registry <url|dir>", "Registry khác mặc định (init, add, list)."],
              ["-h, --help", "Trợ giúp của từng lệnh."],
            ]}
          />
          <CodeBlock code={CI} />
        </div>
      </DocSection>
    </>
  );
}
