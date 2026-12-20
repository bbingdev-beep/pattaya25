import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata = {
  title: "pattaya25 Admin — CMS & Concierge Operations",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
