import { RootDocument, siteMetadata } from "@/components/RootDocument";

export const metadata = siteMetadata;

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootDocument lang="ko">{children}</RootDocument>;
}
