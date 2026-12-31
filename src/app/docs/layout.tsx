import { DocsShell } from "@/components/docs/DocsShell";
import "./docs.css";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
