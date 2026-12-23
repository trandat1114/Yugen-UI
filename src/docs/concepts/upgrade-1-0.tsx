// lint:classes ignore-file: this page shows the 0.x spacing classes that 1.0 removes.
import type { ReactNode } from "react";
import { MessageBar } from "@/components/ui";
import { DocSection } from "../blocks";
import { CodeBlock } from "../CodeBlock";
import { docsPath } from "../router";

function C({ children }: { children: ReactNode }) {
  return <code className="rounded-small bg-background-4 px-1 font-mono text-caption1">{children}</code>;
}

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    // tabIndex: bảng rộng cuộn ngang được bằng bàn phím (axe scrollable-region-focusable).
    <div tabIndex={0} className="overflow-x-auto rounded-xlarge border border-stroke-2 bg-background-1">
      <table className="w-full border-collapse text-start text-body1">
        <thead>
          <tr className="border-b border-stroke-2 bg-background-3 text-caption1 font-semibold text-foreground-2">
            {head.map((h) => (
              <th key={h} className="px-4 py-2 text-start">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-stroke-3 align-top last:border-b-0">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-foreground-2">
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

const link = "text-link underline hover:text-link-hover";

const RUN_CODE = `npm install yugen-ui@latest
npx @yugen-ui/cli migrate --dry-run   # in diff, không ghi gì
npx @yugen-ui/cli migrate             # in diff, hỏi rồi mới ghi
npx @yugen-ui/cli update              # component đã copy bằng CLI
npx tsc --noEmit`;

const DATES_CODE = `// 0.x
import { Button, DatePicker } from "yugen-ui";

// 1.0
import { Button } from "yugen-ui";
import { DatePicker } from "yugen-ui/dates";`;

export default function Page() {
  return (
    <>
      <DocSection id="before" title="Trước khi bắt đầu">
        <ul className="list-disc space-y-1 ps-5 text-body1 text-foreground-2">
          <li>
            Cập nhật lên bản 0.x mới nhất trước và sửa các cảnh báo deprecated nó in ra khi chạy dev. API nào bị bỏ ở 1.0
            cũng có cảnh báo ở đó.
          </li>
          <li>1.0 cần React 19. CLI cần Node.js 24 trở lên.</li>
          <li>Commit hoặc stash phần đang làm để thay đổi của codemod nằm gọn trong một diff.</li>
        </ul>
      </DocSection>

      <DocSection id="run" title="Chạy codemod" description="Viết lại import, prop và class trong file .ts, .tsx, .js và .jsx.">
        <CodeBlock code={RUN_CODE} />
        <p className="mt-3 text-body1 text-foreground-2">
          Truyền thư mục hoặc file để giới hạn phạm vi (<C>migrate src/app</C>). Chỗ nào không viết lại an toàn được sẽ có comment{" "}
          <C>// TODO(yugen 1.0)</C> trong code, kèm danh sách file và dòng ở cuối lần chạy. Component đã copy bằng CLI được bỏ qua:{" "}
          <C>update</C> đưa chúng lên 1.0 từ registry. Chi tiết ở{" "}
          <a className={link} href={docsPath("/concepts/cli")}>
            trang CLI
          </a>
          .
        </p>
      </DocSection>

      <DocSection id="rewrites" title="Codemod viết lại gì">
        <SimpleTable
          head={["0.x", "1.0"]}
          rows={[
            [<C key="a">buttonMessages</C>, <><C>buttonMessagesVi</C> (mọi object message tiếng Việt có hậu tố <C>Vi</C>)</>],
            [<C key="a">dispatchToast</C>, <C key="b">toast</C>],
            [<C key="a">import {"{ DatePicker }"} from "yugen-ui"</C>, <><C>yugen-ui/dates</C> cho Calendar, DatePicker, DateRangePicker, DateTimePicker và message của chúng</>],
            [<C key="a">p-M gap-S mt-XL</C>, <><C>p-3 gap-2 mt-5</C> (XXS → 0.5, XS → 1, SNudge → 1.5, S → 2, MNudge → 2.5, M → 3, L → 4, XL → 5, XXL → 6, XXXL → 8)</>],
            [<C key="a">{"<Divider vertical />"}</C>, <C key="b">orientation="vertical"</C>],
            [<C key="a">{"<RatingDisplay hideValue />"}</C>, <C key="b">showValue={"{false}"}</C>],
            [<C key="a">toast(…, {"{ hideDismiss: true }"})</C>, <C key="b">dismissible: false</C>],
            [<C key="a">Autocomplete emptyMessage</C>, <C key="b">noResultsText</C>],
            [<C key="a">Carousel circular</C>, <><C>loop</C>; <C>gap="M"</C> → <C>gap="medium"</C></>],
            [<C key="a">CarouselNavContainer autoplay, prevLabel</C>, <><C>showAutoplayToggle</C>, <C>previousLabel</C></>],
            [<C key="a">List variant</C>, <C key="b">appearance</C>],
            [<C key="a">TeachingPopoverFooter layout</C>, <C key="b">orientation</C>],
            [<C key="a">Tree onSelectedChange</C>, <C key="b">onSelectionChange</C>],
            [<C key="a">DatePicker onSelectDate, DateRangePicker onSelectRange</C>, <C key="b">onValueChange</C>],
            [<C key="a">Stat size="hero"</C>, <C key="b">size="extra-large"</C>],
            [<C key="a">TimelineItem intent="danger"</C>, <C key="b">intent="error"</C>],
          ]}
        />
      </DocSection>

      <DocSection id="todos" title="Phần sửa tay" description="Codemod để lại TODO cho các trường hợp này, kèm cách thay trong nội dung.">
        <SimpleTable
          head={["Trường hợp", "Cách làm"]}
          rows={[
            [
              <>Prop của react-day-picker trên Calendar (<C>classNames</C>, <C>components</C>, <C>formatters</C>, <C>onDayClick</C>…)</>,
              <>Tô ngày bằng <C>modifiers</C> + <C>modifiersClassNames</C>, đặt <C>locale</C> cho nhãn và chữ số, dùng <C>onSelect</C> và <C>onMonthChange</C>. Một số prop không có thay thế.</>,
            ],
            [
              <><C>highlightRanges</C>, <C>getOverflowGroups</C>, <C>formatDateVi</C></>,
              <><C>{"<HighlightMatch text query />"}</C>, <C>useIsOverflowGroupVisible(groupId)</C>, <C>Intl.DateTimeFormat</C> hoặc <C>locale</C> của DatePicker.</>,
            ],
            [
              <>Sheet hoặc NotificationCenter <C>breakpoint={"{640}"}</C> theo px</>,
              <>Dùng token: <C>breakpoint="2xl"</C>. Nội dung TODO ghi token gần nhất.</>,
            ],
            [<>YugenProvider <C>withToaster</C></>, <>Render <C>{"<Toaster />"}</C> bên trong provider gốc.</>],
            [<>Giá trị codemod không đọc được (<C>vertical={"{isSide}"}</C> từ biến, prop spread)</>, <>Đổi tay theo bảng ở trên.</>],
          ]}
        />
      </DocSection>

      <DocSection id="other" title="Thay đổi khác ở 1.0">
        <ul className="list-disc space-y-2 ps-5 text-body1 text-foreground-2">
          <li>
            Component ngày tháng nằm ở <C>yugen-ui/dates</C>, và <C>react-day-picker</C> là peer tùy chọn: chỉ cài khi bạn dùng
            chúng.
            <CodeBlock code={DATES_CODE} />
          </li>
          <li>
            <C>react-resizable-panels</C> không còn được cài kèm <C>yugen-ui</C>. Resizable giữ nguyên prop, phím, data attribute và
            layout đã lưu. Nếu app import trực tiếp gói này, hãy tự thêm vào dependencies.
          </li>
          <li>
            Alias khoảng cách viết hoa không còn trong <C>theme.css</C> và <C>cn()</C>. Class mà codemod không thấy, ví dụ class ghép
            chuỗi lúc chạy, sẽ không còn tác dụng.
          </li>
        </ul>
      </DocSection>

      <DocSection id="after" title="Sau khi nâng cấp">
        <ul className="list-disc space-y-1 ps-5 text-body1 text-foreground-2">
          <li>Chạy kiểm tra type và test. Phần sót lại phần lớn hiện ra dưới dạng lỗi type ở prop đã bỏ.</li>
          <li>
            Nếu đã sửa component copy về, chạy <C>npx @yugen-ui/cli diff</C> trước <C>update</C> để xem thay đổi.
          </li>
          <li>Tìm <C>-M</C>, <C>-S</C> và <C>-XL</C> trong class ghép lúc chạy.</li>
        </ul>
        <MessageBar className="mt-4" intent="info" title="Tài liệu 0.x">
          Tài liệu của từng bản minor 0.x vẫn online trong lúc bạn nâng cấp, ví dụ tại <C>/v0.17/</C>.
        </MessageBar>
      </DocSection>
    </>
  );
}
