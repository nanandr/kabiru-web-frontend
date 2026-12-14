"use client";

import { Children, isValidElement, type ReactNode } from "react";

import ReactMarkdown, { type Components } from "react-markdown";

import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import PracticeCodeBlock from "./PracticeCodeBlock";
import PracticeInformationBlock from "./PracticeInformationBlock";

import type { PracticeLessonMarkdownProps } from "@/types/practiceLesson";

// Memeriksa apakah sebuah elemen memiliki konten yang tidak kosong.
function hasContent(node: ReactNode): boolean {
  return Children.toArray(node).some((child) => {
    if (typeof child === "string") {
      return child.trim().length > 0;
    }

    if (typeof child === "number") {
      return true;
    }

    if (!isValidElement<{ children?: ReactNode }>(child)) {
      return false;
    }

    return hasContent(child.props.children);
  });
}

// Mengambil judul jika paragraf hanya berisi satu elemen bold (mis. > **Tahukah Kamu?**).
function extractStandaloneStrongTitle(node: ReactNode): ReactNode | null {
  if (!isValidElement<{ children?: ReactNode }>(node) || node.type !== "p") {
    return null;
  }

  const children = Children.toArray(node.props.children).filter((child) => {
    if (typeof child === "string") {
      return child.trim().length > 0;
    }
    return true;
  });

  if (children.length !== 1) {
    return null;
  }

  const onlyChild = children[0];
  if (!isValidElement<{ children?: ReactNode }>(onlyChild) || onlyChild.type !== "strong") {
    return null;
  }

  return onlyChild.props.children ?? null;
}

export default function PracticeLessonMarkdown({ markdown, showCodeLanguage }: PracticeLessonMarkdownProps) {
  const components: Components = {
    // Paragraf deskripsi
    p: ({ children }) => <p className="mb-4 text-base leading-[1.6] text-[#27272A] last:mb-0">{children}</p>,

    // List dengan bullet points
    ul: ({ children }) => <ul className="my-3 list-disc space-y-2 pl-6 text-base leading-[1.6] text-[#27272A]">{children}</ul>,

    // List dengan nomor
    ol: ({ children }) => <ol className="my-3 list-decimal space-y-2 pl-6 text-base leading-[1.6] text-[#27272A]">{children}</ol>,

    li: ({ children }) => <li className="pl-1">{children}</li>,

    // Information Block
    // Format Markdown:
    // > **Tahukah Kamu?**
    // >
    // > Isi informasi di sini.
    blockquote: ({ children }) => {
      // Hilangkan elemen yang hanya berisi whitespace
      // atau paragraf kosong.
      const content = Children.toArray(children).filter((child) => hasContent(child));

      // Hanya anggap sebagai judul badge jika paragraf tersebut murni berisi **Judul**.
      const titleIndex = content.findIndex((child) => extractStandaloneStrongTitle(child) !== null);

      const title = titleIndex >= 0 ? extractStandaloneStrongTitle(content[titleIndex]) : undefined;

      // Sisakan elemen selain paragraf judul.
      const body = titleIndex >= 0 ? content.filter((_, index) => index !== titleIndex) : content;

      return <PracticeInformationBlock title={title}>{body}</PracticeInformationBlock>;
    },

    // Code Block
    pre: ({ children }) => {
      const codeElement = Children.toArray(children).find((child) => isValidElement(child));

      if (!codeElement || !isValidElement(codeElement)) {
        return <pre className="overflow-x-auto">{children}</pre>;
      }

      const codeProps = codeElement.props as {
        className?: string;
        children?: ReactNode;
      };

      const language = codeProps.className?.match(/language-([\w-]+)/)?.[1];

      return (
        <PracticeCodeBlock language={language} showLanguage={showCodeLanguage} className={codeProps.className}>
          {codeProps.children}
        </PracticeCodeBlock>
      );
    },

    // Inline Code
    code: ({ children, className }) => {
      if (className) {
        return <code className={className}>{children}</code>;
      }

      return <code className="rounded bg-[#F0F1F3] px-1.5 py-0.5 font-mono text-sm text-[#2370AF]">{children}</code>;
    },

    // Heading pada Markdown
    h2: ({ children }) => <h2 className="mb-4 mt-7 text-2xl font-semibold text-[#3A3F48] first:mt-0">{children}</h2>,

    h3: ({ children }) => <h3 className="mb-2 mt-5 text-lg font-semibold text-[#3A3F48] first:mt-0">{children}</h3>,

    // Table
    table: ({ children }) => (
      <div className="my-5 overflow-x-auto rounded-lg border border-[#BABEC6] bg-white px-4">
        <table className="w-full min-w-[480px] border-collapse text-left text-sm text-[#3A3F48]">{children}</table>
      </div>
    ),

    thead: ({ children }) => <thead className="border-b-4 border-[#F5F5F5]">{children}</thead>,

    th: ({ children }) => <th className="border-b border-[#F5F5F5] px-5 py-3 font-semibold">{children}</th>,

    td: ({ children }) => <td className="border-b border-[#F5F5F5] px-5 py-3">{children}</td>,
  };

  return (
    <div className="flex flex-col gap-5">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
