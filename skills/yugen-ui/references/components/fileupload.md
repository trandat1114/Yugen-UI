# FileUpload

FileUpload is a drop zone with a file list: pick with mouse or keyboard, drag and drop or paste; type, size and count are validated.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/fileupload

Uses a real <input type="file"> (visually hidden), so it is reachable with Tab, Enter / Space opens the file dialog, and the Field label points to the right control. accept / maxSize / maxFiles / validate also check dropped files; rejected files get a message (in Vietnamese) right below the drop zone (role="alert"). Each file is a FileUploadItem: a type icon or a thumbnail (URL.createObjectURL, revoked on removal), the name truncated with a title, the size, a ProgressBar while uploading, and Retry / Remove buttons. Added and removed files are announced through a polite live region (useAnnounce). FileUpload doesn't send files itself: upload them in onFilesChange and update status / progress (controlled mode).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { FileUpload, FileUploadItem, createFileEntry, isFileAccepted, type FileUploadEntry } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { FileUpload, FileUploadItem, createFileEntry, isFileAccepted, type FileUploadEntry } from "@/components/ui";
```

## Do

- State the allowed formats and size before people pick files (generated from accept / maxSize, or set through description).
- Show progress for large files and always offer Retry when an upload fails, so people don't have to start over.
- Wrap it in a Field so the label, hint and error message are linked to the control.

## Don't

- Don't rely on accept on the client alone. The server still has to check file type and size.
- Don't use FileUpload for a small “Attach” button in a message composer. Use PromptInput, or a Button with a hidden input.
- Don't submit the form as soon as files are picked; let people review the list first.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accept` | `string` | — | Same as the native input: ".pdf,image/*". Also applies to dropped and pasted files. |
| `multiple` | `boolean` | `false` | Allows several files. When off, a new file replaces the old one. |
| `maxFiles` | `number` | — | Maximum total number of files (with multiple). Extra files are rejected with the too-many-files reason. |
| `maxSize` | `number` | — | Maximum size per file (bytes). |
| `validate` | `(file: File) => string \| null \| undefined` | — | Custom check; return an error string to reject the file. |
| `files / defaultFiles` | `FileUploadEntry[]` | — | File list (controlled / initial). Entry: { id, name, size, type?, file?, previewUrl?, status?, progress?, error? }. |
| `onFilesChange` | `(files, { added, removed }) => void` | — | Called when files are added or removed. |
| `onReject` | `(rejections: FileUploadRejection[]) => void` | — | Rejected files: { file, code: file-invalid-type \| file-too-large \| too-many-files \| custom, message }. |
| `onRetry` | `(entry: FileUploadEntry) => void` | — | When set, files with status="error" show a Retry button. |
| `allowPaste` | `boolean` | `false` | Accepts files pasted with Ctrl + V while the drop zone has focus. |
| `showThumbnails` | `boolean` | `true` | Thumbnails for image files (created in an effect, revoked on removal or unmount). |
| `label / description` | `ReactNode` | — | Main line / secondary line in the drop zone. |
| `disabled / required` | `boolean` | — | Passed by Field. required sets aria-required (the native required isn't used because the input value is cleared after each pick). |
| `ref` | `Ref<HTMLInputElement>` | — | Points to the <input type="file">: ref.current.click() opens the dialog, and focus() works with react-hook-form. |
| `FileUploadItem` | `component (<li>)` | — | File row you can use on its own: name, size, type, file, previewUrl, status, progress, error, onRemove, onRetry. |
| `createFileEntry / isFileAccepted` | `(file, init?) => FileUploadEntry / (file, accept?) => boolean` | — | Helpers to create an entry and to check accept. Sizes are formatted with formatFileSize (shared with PromptInput). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### FileUpload

```tsx
function FileUploadHero() {
  return (
    <Field label="Attachments" hint="You can pick several files at once." className="w-full max-w-120">
      <FileUpload multiple accept=".pdf,.docx,image/*" maxSize={5 * 1024 * 1024} maxFiles={5} />
    </Field>
  );
}
```

### Upload with progress, errors and Retry

Controlled mode: files + onFilesChange. Each new file is uploaded right away, updating progress (0 → 1) and status. Turn on “Simulate a network error” to see the Retry button.

```tsx
/** Fake upload: +10% every 200ms; `fail` drops the connection at 60%. */
function fakeUpload(onProgress: (progress: number) => void, fail: boolean) {
  return new Promise<void>((resolve, reject) => {
    let progress = 0;
    const timer = window.setInterval(() => {
      progress = Math.min(progress + 0.1, 1);
      if (fail && progress >= 0.6) {
        window.clearInterval(timer);
        reject(new Error("Connection lost. The upload was interrupted."));
        return;
      }
      onProgress(progress);
      if (progress >= 1) {
        window.clearInterval(timer);
        resolve();
      }
    }, 200);
  });
}

function UploadProgressDemo() {
  const [files, setFiles] = useState<FileUploadEntry[]>([]);
  const [failNetwork, setFailNetwork] = useState(false);

  const patch = (id: string, changes: Partial<FileUploadEntry>) =>
    setFiles((list) => list.map((item) => (item.id === id ? { ...item, ...changes } : item)));

  const start = (entry: FileUploadEntry) => {
    patch(entry.id, { status: "uploading", progress: 0, error: undefined });
    fakeUpload((progress) => patch(entry.id, { progress }), failNetwork)
      .then(() => patch(entry.id, { status: "done" }))
      .catch((error: Error) => patch(entry.id, { status: "error", error: error.message }));
  };

  return (
    <div className="flex w-full max-w-120 flex-col gap-3">
      <Checkbox label="Simulate a network error" checked={failNetwork} onCheckedChange={(checked) => setFailNetwork(checked === true)} />
      <Field label="Quarterly report" hint="Files start uploading as soon as you pick them.">
        <FileUpload
          multiple
          maxFiles={4}
          maxSize={10 * 1024 * 1024}
          files={files}
          onFilesChange={(next, { added }) => {
            setFiles(next);
            added.forEach(start);
          }}
          onRetry={start}
        />
      </Field>
    </div>
  );
}
```

### Single image with thumbnail and clipboard paste

multiple defaults to false: picking a new image replaces the old one. allowPaste accepts images pasted with Ctrl + V while the drop zone has focus.

```tsx
function AvatarUploadDemo() {
  return (
    <Field label="Profile photo" className="w-full max-w-100">
      <FileUpload
        accept="image/png,image/jpeg,image/webp"
        maxSize={2 * 1024 * 1024}
        allowPaste
        label="Drag a photo here or click to browse"
        description="PNG, JPG, WEBP · up to 2 MB · paste with Ctrl + V"
      />
    </Field>
  );
}
```

### Required inside a Field

Field provides the label, hint and validationMessage; aria-invalid switches the drop zone border to the error color. Click “Submit” without picking a file.

```tsx
function RequiredFileDemo() {
  const [files, setFiles] = useState<FileUploadEntry[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const missing = submitted && files.length === 0;

  return (
    <form
      noValidate
      className="flex w-full max-w-120 flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <Field
        label="ID card scan"
        required
        hint="Front and back, as a PDF or images."
        validationState={missing ? "error" : "none"}
        validationMessage={missing ? "Upload at least one file." : undefined}
      >
        <FileUpload multiple maxFiles={2} accept=".pdf,image/*" files={files} onFilesChange={setFiles} />
      </Field>
      <Button type="submit" appearance="primary" className="self-start">
        Submit
      </Button>
    </form>
  );
}
```
