import rawEventsData from "../../../data/Details.json";
import SiteEventDetails from "../../../Components/site/SiteEventDetails";
import type { FestEvent } from "../../../Components/site/eventTypes";

const eventsData = rawEventsData as readonly FestEvent[];

export function generateStaticParams() {
  return eventsData.map((event) => ({
    id: String(event.id),
  }));
}

export default function EventDetailsPage() {
  return <SiteEventDetails />;
}
