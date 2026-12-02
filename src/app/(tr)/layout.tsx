import { RootDocument } from "@/components/root-document";
import { rootMetadata } from "@/lib/root-metadata";

export const metadata = rootMetadata;

export default function TurkishLayout({ children }: LayoutProps<"/">) {
  return <RootDocument lang="tr">{children}</RootDocument>;
}
