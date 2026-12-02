import { getDashboardData } from "../../lib/dashboard-data";
import { provisionInstructorSampleData } from "../../lib/provision-instructor-sample";
import { getServerSession } from "../../lib/session";
import { buildVisitorDashboardData } from "../../lib/visitor-sample";
import DashboardClient from "./dashboard-client";

export default async function DashboardPage() {
  const session = await getServerSession();
  const studentAppUrl = process.env.NEXT_PUBLIC_STUDENT_APP_URL?.trim() || "";

  if (!session?.user) {
    const demo = buildVisitorDashboardData();
    return (
      <DashboardClient
        user={{
          id: "visitor",
          name: "Visitor",
          email: "",
          image: null,
        }}
        isVisitor
        studentAppUrl={studentAppUrl}
        initialActivities={demo.activities}
        initialClasses={demo.classes}
        initialLogs={demo.logs}
      />
    );
  }

  await provisionInstructorSampleData(session.user.id);
  const dashboardData = await getDashboardData(session.user.id);

  return (
    <DashboardClient
      user={{
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
      }}
      studentAppUrl={studentAppUrl}
      initialActivities={dashboardData.activities}
      initialClasses={dashboardData.classes}
      initialLogs={dashboardData.logs}
    />
  );
}
