import { SERVICE_SLUGS, getServiceBySlug } from "@/db/servicesContent";
import { notFound } from "next/navigation";
import ServiceDetailClient from "./ServiceDetailClient";

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: "Service" };
  return {
    title: `${service.title} | OrbitGrow`,
    description: service.metaDescription,
  };
}

const ServiceSlugPage = ({ params }) => {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  return <ServiceDetailClient service={service} />;
};

export default ServiceSlugPage;
