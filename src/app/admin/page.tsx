import type { Metadata } from "next";
import AdminApp from "@/admin/AdminApp";
import "@/admin/admin.css";

// Founders-only blog editor. Sign-in is with GitHub (only accounts in ADMIN_GITHUB_USERS),
// and saving commits src/content/posts.json, which redeploys the site.
export const metadata: Metadata = {
  title: "Blog admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="admin-root mx-auto max-w-[1280px] px-4 pb-24 pt-28 md:px-8">
      <AdminApp />
    </div>
  );
}
