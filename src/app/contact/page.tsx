import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactDeskForm } from "@/components/ContactDeskForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact NavSafe Classification & Survey technical desks across Mumbai, Kandla, Chennai, Kochi, and Visakhapatnam.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        title="Contact NavSafe India"
        subtitle="Connect with our technical and survey coordination desks across Mumbai, Kandla, Chennai, Kochi, and Visakhapatnam via email or the online inquiry portal."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        image="/images/hero-vessel-ocean.jpg"
        imageAlt="NavSafe Classification & Survey Indian marine coordination"
      />

      <section className="bg-[#f6f8fb] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContactDeskForm />
        </div>
      </section>
    </div>
  );
}
