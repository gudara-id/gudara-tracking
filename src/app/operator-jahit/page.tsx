import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import ProduksiDashboardClient from "../produksi/produksi-dashboard-client";


export default async function OperatorJahitPage() {
  const session = await getSession();
  if (!session) redirect("/");
  if (session.role !== "operator_jahit") redirect("/produksi");

  return <ProduksiDashboardClient namaLengkap={session.nama_lengkap} role={session.role} readOnly />;
}
