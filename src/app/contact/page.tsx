import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactDeskForm } from "@/components/ContactDeskForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact NavSafe Classification & Survey at 13 London Wall, London 5PD, UK and regional coastal survey coordination desks.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        title="Contact NavSafe"
        subtitle="Headquartered at 13 London Wall, London 5PD, UK — connect with our technical and survey coordination desks by email or online inquiry."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        image="/images/hero-vessel-ocean.jpg"
        imageAlt="NavSafe Classification & Survey Indian marine coordination"
      />

      <section className="bg-[#F8F9FA] py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <ContactDeskForm />
        </div>
      </section>
    </div>
  );
}
