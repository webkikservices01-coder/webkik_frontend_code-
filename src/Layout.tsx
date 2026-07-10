import { ThemeProvider } from "@/components/theme-provider";
import WhatsAppBtn from "@/components/WhatsAppBtn";
import ChatbotWidget from "@/components/ChatbotWidget";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <Outlet />
      <ChatbotWidget />
    </ThemeProvider>
  );
}
