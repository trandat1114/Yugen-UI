import { Add20Regular, ArrowUpload20Regular, CalendarLtr20Regular, FolderAdd24Regular, Megaphone20Regular, Rocket20Regular } from "@fluentui/react-icons";
import { Button, Card, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui";

export const meta = {
  title: "Empty projects",
  description: "First-run Empty state with two actions and a few templates to start from",
  order: 38,
  category: "app",
};

const TEMPLATES = [
  { id: "launch", icon: Rocket20Regular, title: "Product launch", body: "Tasks from beta to release day." },
  { id: "sprint", icon: CalendarLtr20Regular, title: "Sprint plan", body: "Two-week board with a review column." },
  { id: "content", icon: Megaphone20Regular, title: "Content calendar", body: "Posts and newsletters by week." },
];

export default function EmptyProjectsBlock() {
  return (
    <Card size="large" className="w-full gap-5 rounded-xlarge p-5">
      <Empty>
        <EmptyHeader>
          <EmptyMedia>
            <FolderAdd24Regular />
          </EmptyMedia>
          <EmptyTitle>No projects yet</EmptyTitle>
          <EmptyDescription>Projects hold your tasks, files and notes. Create one, or bring work over from another tool.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row flex-wrap justify-center">
          <Button appearance="primary" icon={<Add20Regular />}>
            New project
          </Button>
          <Button icon={<ArrowUpload20Regular />}>Import</Button>
        </EmptyContent>
      </Empty>

      <div>
        <h4 className="text-body1 font-semibold">Or start from a template</h4>
        <ul className="mt-2 flex flex-col gap-2">
          {TEMPLATES.map(({ id, icon: Icon, title, body }) => (
            <li key={id}>
              <a href="#" className="flex items-center gap-3 rounded-large border border-stroke-2 p-3 transition-colors duration-faster hover:bg-subtle-hover">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-medium bg-brand-background-2 text-brand-foreground-2">
                  <Icon />
                </span>
                <span>
                  <span className="block text-body1 font-semibold text-foreground-1">{title}</span>
                  <span className="block text-caption1 text-foreground-3">{body}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
