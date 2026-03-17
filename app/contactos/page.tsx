import type { Metadata } from "next";
import ContactosClient from "./ContactosClient";

export const metadata: Metadata = {
  title: "Restaurante Parce Que",
  description:
    "Contact the Parce Que Restaurant team in Lisbon for requests, events, and information.",
};

export default function ContactosPage() {
  return <ContactosClient />;
}

