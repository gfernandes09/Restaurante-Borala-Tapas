import type { Metadata } from "next";
import ReservasClient from "./ReservasClient";

export const metadata: Metadata = {
  title: "Restaurante Parce Que",
  description:
    "Book your table at Parce Que Restaurant in Lisbon. Reservation requests for lunch and dinner.",
};

export default function ReservasPage() {
  return <ReservasClient />;
}


