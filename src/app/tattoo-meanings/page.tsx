import { HubPage, hubMetadata } from "@/components/page-templates";

export const metadata = hubMetadata("meanings");

export default function TattooMeaningsPage() {
  return <HubPage hubKey="meanings" />;
}
