import type { Metadata } from "next";
import { ContentPage } from "@/components/content/ContentPage";
import { contentMetadata } from "@/lib/page-seo";
import { requestLocale } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  return contentMetadata("brio-class", await requestLocale());
}

export default async function Page() {
  return <ContentPage slug="brio-class" locale={await requestLocale()} />;
}
