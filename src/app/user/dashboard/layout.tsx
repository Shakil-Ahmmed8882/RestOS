import { Container } from "@/components/layouts/Container";
import { DashboardSidebar } from "@/components/layouts/DashboardSidebar";
import { DashboardTopbar } from "@/components/layouts/DashboardTopbar";
import { USER_NAV } from "@/modules/dashboard/user/UserSidebarNav";
import {
  GlobalSearchProvider,
  GlobalSearchLayout,
} from "@/modules/shared/global-search";
import { ChatProvider } from "@/modules/dashboard/user/chat/ChatProvider";
import { ChatPopup } from "@/modules/dashboard/user/chat/sections/ChatPopup";

type Props = {children: React.ReactNode;};
export default function UserDashboardLayout({children}: Props) {
  return (
    <ChatProvider>
      <GlobalSearchProvider>
        <Container>
          <div className="flex min-h-screen bg-theme">
            <DashboardSidebar brand="User" groups={USER_NAV} variant="user" />
            <div className="flex w-full min-w-0 flex-col">
              <DashboardTopbar title="User dashboard" />
              <main className="flex-1 bg-[#f4f4f5] px-6 py-6 dark:bg-transparent">{children}</main>
            </div>
          </div>
        </Container>
        <GlobalSearchLayout />
      </GlobalSearchProvider>
      <ChatPopup />
    </ChatProvider>
  );
}
