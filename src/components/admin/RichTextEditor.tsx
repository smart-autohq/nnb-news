"use client";

import { useRef, useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
} from "lucide-react";

type Props = {
  initialValue?: string;
  name?: string;
};

export function RichTextEditor({ initialValue = "", name = "body" }: Props) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [html, setHtml] = useState(initialValue);

  function syncHtml() {
    if (editorRef.current) {
      setHtml(editorRef.current.innerHTML);
    }
  }

  function exec(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    syncHtml();
  }

  function handleLink() {
    const url = window.prompt("Enter link URL (https://...)");
    if (url && (url.startsWith("https://") || url.startsWith("http://"))) {
      exec("createLink", url);
    }
  }

  const btnClass =
    "p-2 rounded border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 hover:text-black transition-colors";

  return (
    <div className="border border-neutral-300 rounded-md overflow-hidden bg-white">
      <div className="flex flex-wrap gap-1 p-2 border-b border-neutral-200 bg-neutral-50">
        <button
          type="button"
          onClick={() => exec("formatBlock", "h2")}
          className={btnClass}
          title="Heading 2"
        >
          <Heading2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => exec("formatBlock", "h3")}
          className={btnClass}
          title="Heading 3"
        >
          <Heading3 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => exec("bold")}
          className={btnClass}
          title="Bold"
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => exec("italic")}
          className={btnClass}
          title="Italic"
        >
          <Italic className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => exec("underline")}
          className={btnClass}
          title="Underline"
        >
          <Underline className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => exec("insertUnorderedList")}
          className={btnClass}
          title="Bullet list"
        >
          <List className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => exec("insertOrderedList")}
          className={btnClass}
          title="Numbered list"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => exec("formatBlock", "blockquote")}
          className={btnClass}
          title="Quote"
        >
          <Quote className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleLink}
          className={btnClass}
          title="Insert link"
        >
          <LinkIcon className="w-4 h-4" />
        </button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={syncHtml}
        onBlur={syncHtml}
        dangerouslySetInnerHTML={{ __html: initialValue }}
        className="min-h-[280px] p-4 focus:outline-none text-neutral-900 leading-relaxed prose max-w-none"
      />
      <input type="hidden" name={name} value={html} />
    </div>
  );
}
