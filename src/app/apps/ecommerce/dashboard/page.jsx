
import DashboardLayout from "@/components/layout/DashboardLayout";
import EcommerceDashboard from "@/components/ecommerce/dashboard/EcommerceDashboard";
import TransactionsInvoicesSection from "@/components/ecommerce/dashboard/TransactionsInvoicesSection";

export default function EcommerceDashboardPage() {
  return (
    <DashboardLayout>
      <EcommerceDashboard />
      <TransactionsInvoicesSection />
    </DashboardLayout>
  );
}
