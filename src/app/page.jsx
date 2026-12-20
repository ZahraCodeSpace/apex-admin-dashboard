
import DashboardLayout from "@/components/layout/DashboardLayout";
import LogisticsDashboard from "@/components/dashboard/LogisticsDashboard";
import LogisticsInsights from "@/components/dashboard/LogisticsInsights";

export default function Home() {
  return (
    <DashboardLayout>
      <>
        <LogisticsDashboard />
        <LogisticsInsights />
      </>
    </DashboardLayout>
  );
}
