import type { ReactNode } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[calc(100vh-1px)] bg-slate-950">
      <AdminSidebar />
      <div className="lg:pl-[280px]">
        <div className="px-4 py-8 sm:px-6 lg:px-10">{children}</div>
      </div>
    </div>
  );
}
