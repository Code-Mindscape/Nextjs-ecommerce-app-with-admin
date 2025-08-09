import { AdminSidebarProvider } from "@/components/admin-sidebar-provider";
import "@/app/globals.css"
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return(
    <html >
      <body>
      <AdminSidebarProvider>{children}</AdminSidebarProvider>
      </body>
    </html>
  )
  
}
