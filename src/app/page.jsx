
import DashboardLayout from "@/components/layout/DashboardLayout";

import LogisticsDashboard from "@/components/dashboard/LogisticsDashboard";
import LogisticsInsights from "@/components/dashboard/LogisticsInsights";
import LogisticsTable from "@/components/dashboard/LogisticsTable";

export default function Home() {
  return (
    <DashboardLayout>
      <>
        <LogisticsDashboard />

        <LogisticsInsights />

        <LogisticsTable />
      </>
    </DashboardLayout>
  );
}
