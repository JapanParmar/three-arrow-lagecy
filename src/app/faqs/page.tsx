import { FaqsPageClient } from "@/components/FaqsPageClient";
import { listPublishedFaqs } from "@/db/repositories/faqs";

export const dynamic = "force-dynamic";

export default async function FaqsPage() {
  const faqs = await listPublishedFaqs();
  return <FaqsPageClient initialFaqs={faqs} />;
}
