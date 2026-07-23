import { permanentRedirect } from "next/navigation";

export const metadata = {
  title: "Warehouse Analytics & Management Reporting",
  description: "This reporting case is now integrated into the flagship Lightweight WMS & Aftersales Inventory Control case study.",
};

export default function Page() {
  permanentRedirect("/projects/excel-warehouse-control#reporting");
}
