import type { FC } from "react";
import SiteEventCard from "../site/SiteEventCard";

interface EventCardV3Props {
  id: number;
  name: string;
  description?: string;
  location?: string;
  registrationLink?: string;
  passNumber?: number;
}

const EventCardV3: FC<EventCardV3Props> = ({
  id,
  name,
  description,
  location,
  registrationLink,
  passNumber = 1,
}) => (
  <SiteEventCard
    passNumber={passNumber}
    event={{
      id,
      eventName: name,
      description: description ?? "",
      location: location ?? "",
      details: "",
      min: "-",
      max: "-",
      registrationLink,
    }}
  />
);

export default EventCardV3;
