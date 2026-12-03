import fs from "node:fs";
import path from "node:path";
import { test, expect, type Page } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { CONTRIBUTORS_LIVE, docsUrl, FREEZE_MOTION_CSS, openDocs, waitForDocsReady } from "./utils";

/** Các luồng chính của site docs (#39): bảng lệnh, ngôn ngữ và giao diện còn giữ sau khi tải lại, nút copy lệnh. */

test("Ctrl K mở bảng lệnh, gõ để tìm, Enter chuyển trang", async ({ page }) => {
  await openDocs(page, "/");
  await page.keyboard.press("Control+K");
  const search = page.getByPlaceholder("Tìm trang, component, khái niệm hoặc lệnh…");
  await expect(search).toBeFocused();
  await search.fill("Combobox");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/components\/combobox$/);
  await expect(page.getByRole("heading", { level: 1, name: "Combobox" })).toBeVisible();
});

test("ngôn ngữ và chế độ tối còn giữ sau khi tải lại", async ({ page }) => {
  await openDocs(page, "/", { lang: "en" });
  await page.getByRole("button", { name: /Tiếng Việt/ }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "vi");

  await page.getByRole("button", { name: "Giao diện" }).click();
  await page.getByRole("radio", { name: "Tối" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  // Tải lại không kèm ?theme / ?lang: giá trị lấy từ localStorage, trang tiếng Anh ở gốc chuyển sang /vi/.
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForDocsReady(page);
  await expect(page).toHaveURL(/\/vi\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "vi");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("nút copy chép đúng lệnh, chạy được trên PowerShell (không && hay -- --template)", async ({ page }) => {
  // Ghi lại chuỗi trang gửi vào clipboard thay vì đọc clipboard thật: Firefox và WebKit không cấp quyền clipboard-read
  // cho Playwright (#40), còn clipboard của Windows đổi \n thành \r\n.
  await page.addInitScript(() => {
    const w = window as unknown as { __copied: string };
    w.__copied = "";
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (text: string) => void (w.__copied = text), readText: async () => w.__copied },
    });
  });
  const clipboard = () => page.evaluate(() => (window as unknown as { __copied: string }).__copied);

  await openDocs(page, "/");
  const create = page.locator("section").filter({ has: page.getByRole("heading", { name: "Tạo dự án nhanh" }) });
  await create.getByRole("button", { name: "Copy" }).click();
  expect(await clipboard()).toBe("npx create-yugen-ui@latest my-app --template starter");

  await openDocs(page, "/concepts/quick-start");
  const block = page.locator("#template").locator("[class~='group/code']").first();
  await block.hover();
  await block.getByRole("button", { name: "Copy" }).click();
  const text = await clipboard();
  expect(text.split("\n")).toEqual(["npx create-yugen-ui@latest my-app --template starter", "cd my-app", "npm run dev"]);
  expect(text).not.toContain("&&");
  expect(text).not.toContain("-- --");
});

test.describe("Sidebar kéo được độ rộng, thu về rail (#46)", () => {
  const aside = (page: Page) => page.locator("#docs-sidebar");
  const width = (page: Page) => aside(page).evaluate((el) => Math.round(el.getBoundingClientRect().width));
  /** Lề đầu của khối nội dung (cột bên phải sidebar) phải theo đúng độ rộng sidebar. */
  const contentOffset = (page: Page) =>
    page.evaluate(() => parseFloat(getComputedStyle(document.querySelector("main")!.parentElement!).paddingInlineStart));
  const separator = (page: Page) => page.getByRole("separator", { name: "Độ rộng thanh bên" });

  async function dragBy(page: Page, dx: number) {
    const box = (await separator(page).boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y, { steps: 6 });
    await page.mouse.up();
  }

  test("kéo mép đổi độ rộng trong giới hạn, giữ sau khi tải lại, nhấp đúp về mặc định", async ({ page }) => {
    await openDocs(page, "/components/button");
    expect(await width(page)).toBe(320);
    await dragBy(page, 60);
    await expect.poll(() => width(page)).toBe(380);
    expect(await contentOffset(page)).toBe(380);
    await dragBy(page, 200);
    await expect.poll(() => width(page)).toBe(400);

    await page.reload({ waitUntil: "domcontentloaded" });
    await waitForDocsReady(page);
    expect(await width(page)).toBe(400);
    await expect(separator(page)).toHaveAttribute("aria-valuenow", "400");

    await separator(page).dblclick();
    await expect.poll(() => width(page)).toBe(320);
  });

  test("bàn phím: mũi tên ±16px, Home / End, Enter thu về rail, nút mở rộng trả lại độ rộng cũ", async ({ page }) => {
    await openDocs(page, "/");
    const handle = separator(page);
    await handle.focus();
    await page.keyboard.press("ArrowRight");
    await expect(handle).toHaveAttribute("aria-valuenow", "336");
    await page.keyboard.press("Home");
    await expect(handle).toHaveAttribute("aria-valuenow", "240");
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowLeft");
    await expect(handle).toHaveAttribute("aria-valuenow", "384");

    await page.keyboard.press("Enter");
    await expect.poll(() => width(page)).toBe(56);
    const expand = aside(page).getByRole("button", { name: "Mở rộng thanh bên" });
    await expect(expand).toBeFocused();
    await expect(expand).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("Enter");
    await expect.poll(() => width(page)).toBe(384);
    await expect(aside(page).getByRole("button", { name: "Thu gọn thanh bên" })).toBeFocused();
  });

  test("nút thu gọn nằm đúng một chỗ ở dạng mở rộng và rail: bấm hai lần không cần di chuột (#482)", async ({ page }) => {
    await openDocs(page, "/");
    const before = (await aside(page).getByRole("button", { name: "Thu gọn thanh bên" }).boundingBox())!;
    const x = before.x + before.width / 2;
    const y = before.y + before.height / 2;
    await page.mouse.click(x, y);
    await expect.poll(() => width(page)).toBe(56);
    const after = (await aside(page).getByRole("button", { name: "Mở rộng thanh bên" }).boundingBox())!;
    expect(Math.abs(after.x - before.x)).toBeLessThan(1);
    expect(Math.abs(after.y - before.y)).toBeLessThan(1);
    await page.mouse.click(x, y);
    await expect.poll(() => width(page)).toBeGreaterThan(56);
  });

  test("rail: flyout mở bằng bàn phím và dẫn tới trang; dạng rail có sẵn trước khi app chạy", async ({ page }) => {
    await openDocs(page, "/");
    await aside(page).getByRole("button", { name: "Thu gọn thanh bên" }).click();
    await expect.poll(() => width(page)).toBe(56);
    expect(await contentOffset(page)).toBe(56);

    const components = aside(page).getByRole("button", { name: "Component", exact: true });
    await components.focus();
    await page.keyboard.press("Enter");
    const flyout = page.getByRole("dialog", { name: "Component" });
    await expect(flyout).toBeVisible();
    const scan = await new AxeBuilder({ page })
      .include("#docs-sidebar")
      .include("[role=dialog]")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(scan.violations.map((v) => v.id)).toEqual([]);
    await flyout.getByRole("link", { name: "Combobox", exact: true }).click();
    await expect(page).toHaveURL(/\/components\/combobox$/);
    await expect(flyout).toBeHidden();
    await expect(components).toHaveClass(/text-brand-foreground-2/);

    // Script trong index.html đặt độ rộng rail trước khi bundle chạy: chặn JS của app, CSS var vẫn đúng.
    await page.route(/\/(assets\/[^/]+\.js|src\/main\.tsx)(\?.*)?$/, (route) => route.abort());
    await page.goto(docsUrl("/"), { waitUntil: "domcontentloaded" });
    const root = page.locator("html");
    await expect(root).toHaveAttribute("data-docs-sidebar", "rail");
    expect(await root.evaluate((el) => el.style.getPropertyValue("--docs-sidebar-width"))).toBe("56px");
  });
});

test.describe("trình duyệt tiếng Việt trên bản tiếng Anh: gợi ý một lần (#277)", () => {
  test.use({ locale: "vi-VN" });

  test("bấm gợi ý sang bản tiếng Việt và nhớ lựa chọn", async ({ page }) => {
    await openDocs(page, "/components/button", { lang: "en" }, { suggest: true });
    const suggestion = page.getByText("Trang này có bản tiếng Việt.");
    await expect(suggestion).toBeVisible();
    await page.getByRole("button", { name: "Xem bằng tiếng Việt" }).click();
    await expect(page).toHaveURL(/\/vi\/components\/button\?/);
    await expect(suggestion).toHaveCount(0);
    await page.goto("/concepts/cli", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/vi\/concepts\/cli$/);
  });

  test("Giữ tiếng Anh: không gợi ý lại", async ({ page }) => {
    await openDocs(page, "/", { lang: "en" }, { suggest: true });
    await page.getByRole("button", { name: "Giữ tiếng Anh" }).click();
    await expect(page.getByText("Trang này có bản tiếng Việt.")).toHaveCount(0);
    await page.reload();
    await waitForDocsReady(page);
    expect(new URL(page.url()).pathname).toBe("/");
    await expect(page.getByText("Trang này có bản tiếng Việt.")).toHaveCount(0);
  });
});

test.describe("trình duyệt tiếng Anh", () => {
  test.use({ locale: "en-US" });

  test("không có gợi ý tiếng Việt", async ({ page }) => {
    await openDocs(page, "/", { lang: "en" }, { suggest: true });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("Trang này có bản tiếng Việt.")).toHaveCount(0);
  });
});

test.describe("URL theo đường dẫn (#113)", () => {
  test("link #/… cũ chuyển sang đường dẫn, ?lang= sang đúng bản (#277)", async ({ page }) => {
    await page.goto("/?theme=dark&lang=en#/components/combobox", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/components\/combobox\?theme=dark$/);
    expect(new URL(page.url()).pathname).toBe("/components/combobox");
    await expect(page.getByRole("heading", { level: 1, name: "Combobox" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await page.goto("/?lang=vi#/components/combobox", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/vi\/components\/combobox$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "vi");
  });

  test("URL /en/… của docs ≤ 0.13 mở đúng trang tiếng Anh ở URL mới (#277)", async ({ page }) => {
    await page.goto("/en/components/button?theme=dark#props", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/components\/button\?theme=dark#props$/);
    expect(new URL(page.url()).pathname).toBe("/components/button");
    await expect(page.getByRole("heading", { level: 1, name: "Button" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("đổi ngôn ngữ sang URL /vi/, link nội bộ giữ ngôn ngữ, lựa chọn được nhớ (#123, #277)", async ({ page }) => {
    await openDocs(page, "/components/button", { lang: "en" });
    await page.getByRole("button", { name: /Tiếng Việt/ }).click();
    await expect(page).toHaveURL(/\/vi\/components\/button\?/);
    await expect(page.locator('main a[href="/vi/"]').first()).toBeVisible();
    // Mở link tiếng Anh (không tiền tố) khi đã chọn tiếng Việt → sang bản /vi/.
    await page.goto("/concepts/cli", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/vi\/concepts\/cli$/);
    await expect(page.getByRole("heading", { level: 1, name: "@yugen-ui/cli" })).toBeVisible();
    // Chọn lại tiếng Anh: URL không tiền tố.
    await page.getByRole("button", { name: /English/ }).click();
    await expect(page).toHaveURL(/\/concepts\/cli$/);
    expect(new URL(page.url()).pathname).toBe("/concepts/cli");
  });

  test("trang prerender hai ngôn ngữ có canonical riêng và hreflang; /en/… cũ chuyển hướng không cần JS của app (#277)", async ({ page }) => {
    test.skip(process.env.YUGEN_E2E_DEV === "1", "dev server không prerender");
    await page.route(/\/assets\/[^/]+\.js(\?.*)?$/, (route) => route.abort());
    const site = "https://trandat1114.github.io/Yugen-UI/";
    await page.goto("/vi/concepts/cli", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("lang", "vi");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${site}vi/concepts/cli`);
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", `${site}concepts/cli`);
    await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute("href", `${site}concepts/cli`);
    // Foundations song ngữ (#138): canonical riêng, có hreflang.
    await page.goto("/foundations/color", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${site}foundations/color`);
    await expect(page.locator('link[hreflang="vi"]')).toHaveAttribute("href", `${site}vi/foundations/color`);
    // URL cũ: trang chuyển hướng tĩnh (noindex, canonical về URL mới), giữ ?query và #mục.
    const response = await page.request.get("/en/components/button");
    const stub = await response.text();
    expect(stub).toContain('<meta name="robots" content="noindex" />');
    expect(stub).toContain(`<link rel="canonical" href="${site}components/button" />`);
    await page.goto("/en/components/button?theme=dark#props", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/components\/button\?theme=dark#props$/);
    expect(new URL(page.url()).pathname).toBe("/components/button");
  });

  test("bấm link nội bộ đổi trang không tải lại, Back quay về", async ({ page }) => {
    await openDocs(page, "/components/button");
    await page.evaluate(() => ((window as unknown as { marker: number }).marker = 1));
    await page.locator('main a[href="/vi/"]').first().click();
    await expect(page.getByRole("heading", { level: 1, name: "Yugen UI" })).toBeVisible();
    expect(new URL(page.url()).pathname).toBe("/vi/");
    expect(await page.evaluate(() => (window as unknown as { marker?: number }).marker)).toBe(1);
    await page.goBack();
    await expect(page.getByRole("heading", { level: 1, name: "Button" })).toBeVisible();
  });

  test("đường dẫn lạ hiện trang 404 theo ngôn ngữ của URL, noindex, gợi ý trang gần giống (#238)", async ({ page }) => {
    await openDocs(page, "/components/buton", { lang: "en" });
    const heading = page.getByRole("heading", { level: 1, name: "Page not found" });
    await expect(heading).toBeVisible();
    await expect(heading).toBeFocused();
    await expect(page).toHaveTitle("Page not found · Yugen UI");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    await page.getByRole("navigation", { name: "You might be looking for" }).getByRole("link", { name: "Button" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Button" })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);

    await openDocs(page, "/vi/khong-co-trang-nay");
    await expect(page.getByRole("heading", { level: 1, name: "Không tìm thấy trang" })).toBeVisible();
    await expect(page.getByText("Lỗi 404")).toBeVisible();
  });

  test("404.html dựng sẵn trang 404 (noindex) cho GitHub Pages (#238)", async ({ request }) => {
    test.skip(process.env.YUGEN_E2E_DEV === "1", "dev server không prerender");
    const html = await (await request.get("/404.html")).text();
    expect(html).toContain('<meta name="robots" content="noindex" />');
    expect(html).toContain("data-not-found");
    expect(html).toContain("<title>Page not found · Yugen UI</title>");
    expect(html).toContain("Page not found</h1>");
  });

  test("trang prerender có nội dung và head riêng khi chưa chạy JS", async ({ page }) => {
    test.skip(process.env.YUGEN_E2E_DEV === "1", "dev server không prerender");
    await page.route(/\/assets\/[^/]+\.js(\?.*)?$/, (route) => route.abort());
    await page.goto("/components/button", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1, name: "Button" })).toBeVisible();
    await expect(page).toHaveTitle("Button · Yugen UI");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://trandat1114.github.io/Yugen-UI/components/button");
  });

  test("sitemap.xml liệt kê mọi trang kèm lastmod (#114)", async ({ request }) => {
    test.skip(process.env.YUGEN_E2E_DEV === "1", "dev server không prerender");
    const xml = await (await request.get("/sitemap.xml")).text();
    expect(xml).toContain("<loc>https://trandat1114.github.io/Yugen-UI/components/button</loc>");
    expect(xml).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    expect(xml.match(/<url>/g)?.length).toBeGreaterThan(140);
  });

  test("llms.txt, llms-full.txt and a Markdown version of each component page (#496)", async ({ request, page }) => {
    test.skip(process.env.YUGEN_E2E_DEV === "1", "the dev server does not run build-llms");
    const llms = await (await request.get("/llms.txt")).text();
    expect(llms.startsWith("# Yugen UI\n\n> ")).toBe(true);
    expect(llms).toMatch(/\]\(https:\/\/[^)]+\/components\/button\.md\): /);
    const markdown = await request.get("/components/button.md");
    expect(markdown.ok()).toBe(true);
    expect(await markdown.text()).toContain("# Button");
    expect((await (await request.get("/llms-full.txt")).text()).split("\n---\n").length).toBeGreaterThan(140);
    await page.goto("/components/button", { waitUntil: "domcontentloaded" });
    await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute("href", /\/components\/button\.md$/);
  });
});

test("form react-hook-form + zod: lỗi theo schema, focus vào ô lỗi đầu tiên", async ({ page }) => {
  await openDocs(page, "/components/formvalidation");
  const form = page.locator("form").first();
  await form.getByRole("button", { name: "Tạo tài khoản" }).click();
  await expect(form.getByText("Họ tên cần ít nhất 2 ký tự.")).toBeVisible();
  await expect(form.getByText("Vui lòng nhập email.")).toBeVisible();
  await expect(form.getByText("Vui lòng chọn ngày sinh.")).toBeVisible();
  await expect(form.getByRole("textbox", { name: /Họ và tên/ })).toBeFocused();

  const email = form.getByRole("textbox", { name: /^Email/ });
  await email.fill("not-an-email");
  await email.blur();
  await expect(form.getByText("Email chưa đúng định dạng.")).toBeVisible();
  await email.fill("name@company.com");
  await expect(form.getByText("Email chưa đúng định dạng.")).toBeHidden();
});

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`/templates kết thúc ở footer, không có khoảng trống phía dưới (${viewport.width}px, #223)`, async ({ page }) => {
    await page.setViewportSize(viewport);
    // Form đăng ký của preview Landing có Checkbox: input ẩn của nó từng thoát khỏi khung preview và kéo dài trang.
    await openTemplates(page, "", "#vite-landing");
    await expect(page.locator('input[name="consent"]')).toHaveCount(1, { timeout: 30_000 });
    const gap = await page.evaluate(() => {
      const root = document.getElementById("root")!;
      return document.documentElement.scrollHeight - (root.getBoundingClientRect().bottom + window.scrollY);
    });
    expect(gap).toBeLessThanOrEqual(1);
  });
}

/** /templates kèm ?query hoặc #mục: docsUrl() nối ?theme… vào cuối, nên tự ghép URL. */
async function openTemplates(page: Page, query = "", hash = "") {
  await page.goto(`/vi/templates?theme=light&brand=sakura&dir=ltr${query}${hash}`, { waitUntil: "domcontentloaded" });
  await waitForDocsReady(page);
  await page.addStyleTag({ content: FREEZE_MOTION_CSS });
}

test("/templates: bộ chọn chạy một template, #<dir> chọn template, phóng to mở toàn màn hình (#224)", async ({ page }) => {
  await openTemplates(page, "", "#vite-admin");
  const more = page.locator("#more");
  await expect(more.getByRole("tab", { name: "Admin" })).toHaveAttribute("aria-selected", "true");
  // Chỉ template đang chọn chạy preview: khung của template khác không có nội dung.
  await expect(more.getByRole("tabpanel")).toHaveCount(1);
  await expect(more.getByRole("region", { name: "Xem trước template Admin" }).getByRole("heading", { name: "Khách hàng" })).toBeVisible({
    timeout: 30_000,
  });

  await more.getByRole("tab", { name: "Store" }).click();
  await expect(page).toHaveURL(/#vite-store$/);
  const expand = more.getByRole("button", { name: "Xem Store toàn màn hình" });
  await expand.click();
  await expect(page).toHaveURL(/[?&]preview=vite-store/);
  const dialog = page.getByRole("dialog", { name: "Store" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Đóng" })).toBeFocused();
  // Khung trên trang không chạy bản thứ hai khi đang xem toàn màn hình.
  await expect(more.getByText("Đang mở toàn màn hình.")).toBeVisible();
  const scan = await new AxeBuilder({ page }).include("[role=dialog]").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(scan.violations.map((v) => v.id)).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/#vite-store$/);
  expect(new URL(page.url()).searchParams.has("preview")).toBe(false);
  await expect(expand).toBeFocused();
});

test("/templates?preview=<dir> mở thẳng toàn màn hình; Đóng bỏ ?preview (#224)", async ({ page }) => {
  await openTemplates(page, "&preview=vite-saas");
  const dialog = page.getByRole("dialog", { name: "SaaS" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Đóng" }).click();
  await expect(dialog).toBeHidden();
  expect(new URL(page.url()).searchParams.has("preview")).toBe(false);
});

test("Cộng đồng → Người đóng góp: mỗi người một bông hoa, trỏ hoặc focus vào thẻ làm bông đó nở to (#248)", async ({ page }) => {
  await openDocs(page, "/community");
  await page.getByRole("link", { name: "Xem người đóng góp" }).click();
  await expect(page).toHaveURL(/\/contributors$/);
  await expect(page.getByRole("heading", { level: 1, name: "Người đóng góp" })).toBeVisible();
  const flowers = page.locator(".cb-flower");
  const logins = await flowers.evaluateAll((els) => els.map((el) => el.getAttribute("data-login")!));
  expect(logins.length).toBeGreaterThan(0);
  // Hai mục (code, ý tưởng và thảo luận): mỗi người có thẻ ở ít nhất một mục, mỗi mục kết thúc bằng một ô mời.
  const cards = page.locator("#code ul.grid > li:has(.cb-mark), #ideas ul.grid > li:has(.cb-mark)");
  const profiles = await cards.evaluateAll((els) => els.map((el) => el.querySelector("a")!.getAttribute("href")!.split("/").pop()));
  expect(new Set(profiles)).toEqual(new Set(logins));
  for (const id of ["code", "ideas"]) await expect(page.locator(`#${id} ul.grid > li:not(:has(.cb-mark))`)).toHaveCount(1);

  await cards.first().hover();
  await expect(flowers.first()).toHaveAttribute("data-active", "");
  await expect(page.locator(".cb-art[data-dim]")).toHaveCount(1);
  await page.mouse.move(0, 0);
  await expect(page.locator(".cb-art[data-dim]")).toHaveCount(0);

  const last = logins.at(-1)!;
  await page.locator(`#code, #ideas`).locator(`a[href$="/${last}"]`).first().focus();
  await expect(flowers.last()).toHaveAttribute("data-active", "");

  // Hàng số đếm mở Popover đóng góp gần đây (maintainer không có danh sách nên không có nút).
  const counts = cards.locator("button[aria-haspopup]").first();
  await counts.click();
  const recent = page.getByRole("dialog");
  await expect(recent).toContainText("Đóng góp gần đây của");
  await expect(recent.getByRole("link").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(recent).toBeHidden();
  await expect(counts).toBeFocused();

  // Trang không cuộn ngang trên điện thoại (cành dùng preserveAspectRatio slice).
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("Người đóng góp: bản mới trên nhánh contributors-data thay snapshot, lỗi thì giữ snapshot (#272)", async ({ page }) => {
  const snapshot = JSON.parse(fs.readFileSync(path.resolve("src/docs/contributors.json"), "utf8")) as { people: unknown[] };
  const newcomer = {
    login: "e2e-newcomer",
    name: "E2E Newcomer",
    avatar: "https://avatars.githubusercontent.com/u/1?v=4",
    first: "2099-01-01",
    counts: { discussion: 1 },
    items: [{ types: ["discussion"], number: 1, title: "Góp ý", date: "2099-01-01", url: "https://github.com/trandat1114/Yugen-UI/issues/1" }],
  };
  let status = 200;
  await page.route(CONTRIBUTORS_LIVE, (route) =>
    status === 200 ? route.fulfill({ json: { updated: "2099-01-01", people: [...snapshot.people, newcomer] } }) : route.fulfill({ status }),
  );

  await openDocs(page, "/contributors", {}, { live: true });
  const flowers = page.locator(".cb-flower");
  await expect(flowers).toHaveCount(snapshot.people.length + 1);
  await expect(page.locator('#ideas a[href="https://github.com/e2e-newcomer"]')).toBeVisible();
  await expect(page.locator("#how")).toContainText("2099");

  status = 500;
  const failed = page.waitForResponse(CONTRIBUTORS_LIVE);
  await page.reload();
  await failed;
  await expect(page.locator("main h1")).toBeVisible();
  await expect(page.locator('#ideas a[href="https://github.com/e2e-newcomer"]')).toHaveCount(0);
  await expect(flowers).toHaveCount(snapshot.people.length);
});

test("ví dụ: mở code thì ô chiếm cả hàng của lưới, đóng lại về một cột (#259)", async ({ page }) => {
  await openDocs(page, "/components/button");
  const grid = page.locator("#variants > div > div.grid");
  // Ô thứ hai nằm ở cột phải: khi giãn nó xuống hàng mới, nút vừa bấm vẫn phải còn trong khung nhìn.
  const tile = grid.locator("> div").nth(1);
  const toggle = tile.locator("button[aria-expanded]");
  const gridWidth = (await grid.boundingBox())!.width;
  const tileWidth = async () => (await tile.boundingBox())!.width;

  expect(await tileWidth()).toBeLessThan(gridWidth * 0.6);
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(tile.locator("pre")).toBeVisible();
  expect(await tileWidth()).toBeGreaterThan(gridWidth * 0.98);
  await expect(toggle).toBeInViewport();

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(await tileWidth()).toBeLessThan(gridWidth * 0.6);
  await expect(toggle).toBeInViewport();
});

test("ví dụ: z-index trong demo (header sticky của AppShell) không phủ lên nút Copy", async ({ page }) => {
  await openDocs(page, "/components/appshell");
  const tiles = page.locator("#variants > div > div.grid > div > div.relative");
  await expect(tiles.first()).toBeVisible();
  for (let i = 0; i < (await tiles.count()); i++) {
    const tile = tiles.nth(i);
    await tile.hover();
    const covered = await tile.evaluate((el) => {
      const button = el.querySelector(":scope > button")!;
      const box = button.getBoundingClientRect();
      return [
        [box.left + 4, box.bottom - 4],
        [box.right - 4, box.bottom - 4],
      ].some(([x, y]) => !button.contains(document.elementFromPoint(x, y)));
    });
    expect(covered, `ô ${i + 1}`).toBe(false);
  }
});

test("AppShell: nút thu gọn ở cuối sidebar không đổi chỗ khi bấm, nút ở thanh trên ẩn trên khung rộng (#482)", async ({ page }) => {
  await openDocs(page, "/components/appshell");
  for (const mode of ["icon", "offcanvas"] as const) {
    const shell = page.locator("[data-app-shell]").filter({ has: page.locator(`[data-collapsible="${mode}"]`) }).first();
    const sidebar = shell.locator(`[data-collapsible="${mode}"]`);
    const toggle = shell.locator("[data-sidebar-toggle]");
    // Ô ví dụ dùng content-visibility: WebKit cuộn lệch khi kích thước ô chưa tính; cuộn vào giữa tới khi nút thật sự
    // nằm trong màn hình.
    await expect(async () => {
      await toggle.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await expect(toggle).toBeInViewport({ timeout: 500 });
    }).toPass({ timeout: 10_000 });
    // Thanh trên cùng chỉ còn nút mở Drawer cho khung hẹp: không có hai nút thu gọn.
    await expect(shell.locator("header button[aria-controls], header button[aria-expanded]").first(), mode).toBeHidden();
    // WebKit có thể còn cuộn sau scrollIntoView: chờ hộp đứng yên rồi mới đo.
    let before = (await toggle.boundingBox())!;
    await expect
      .poll(async () => {
        const box = (await toggle.boundingBox())!;
        const still = box.y === before.y;
        before = box;
        return still;
      }, { message: mode })
      .toBe(true);
    await toggle.click();
    await expect(sidebar, mode).toHaveAttribute("data-state", "collapsed");
    await expect(toggle, mode).toBeVisible();
    const after = (await toggle.boundingBox())!;
    expect(Math.abs(after.x - before.x), mode).toBeLessThan(1);
    expect(Math.abs(after.y - before.y), mode).toBeLessThan(1);
    // Lần bấm thứ hai đúng chỗ cũ, không di chuột tới nút.
    await page.mouse.click(before.x + before.width / 2, before.y + before.height / 2);
    await expect(sidebar, mode).toHaveAttribute("data-state", "expanded");
  }
});

test("no analytics beacon in test builds (#190)", async ({ page }) => {
  // The build under test has no VITE_ANALYTICS_URL: neither page views nor [data-analytics] clicks may call sendBeacon.
  await page.addInitScript(() => {
    const w = window as unknown as { __beacons: number };
    w.__beacons = 0;
    navigator.sendBeacon = () => {
      w.__beacons++;
      return true;
    };
  });
  const pings: string[] = [];
  page.on("request", (r) => {
    if (r.resourceType() === "ping" || (r.method() === "POST" && !r.url().startsWith(new URL(page.url() || "http://x").origin))) pings.push(r.url());
  });
  await openDocs(page, "/");
  await openDocs(page, "/components/button");
  // The copy button (not StackBlitz, which posts a form to stackblitz.com). Clipboard stubbed as in the copy test above.
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => {} } }));
  await page.locator('[data-analytics="copy"]').first().dispatchEvent("click");
  expect(await page.evaluate(() => (window as unknown as { __beacons: number }).__beacons)).toBe(0);
  expect(pings).toEqual([]);
});
