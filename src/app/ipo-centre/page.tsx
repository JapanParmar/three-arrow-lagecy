import { IpoCentreClient } from "@/components/IpoCentreClient";
import { resolveIpoFeed } from "@/lib/ipo-feed";

export const dynamic = "force-dynamic";

export default async function IpoCentrePage() {
  const initialData = await resolveIpoFeed();
  return <IpoCentreClient initialData={initialData} />;
}
