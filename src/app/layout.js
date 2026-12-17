import "@/assets/font/bootstrap-font/bootstrap-icons.min.css";
import "@/assets/font/font-awsome/css-js/all.min.css";
import "@/assets/font/font-awsome/css-js/all.min.js";
import "@/assets/scss/main.scss";
import "@/app/globals.css";
import PathNameLoad from "@/utils/pathNameLoad";
import Bootstrap from "@/components/Bootstrap";
import MainLayout from "@components/MainLayout";
import { Toaster } from "sonner";

export const metadata = {
  title: "OrbitGrow",
  description: "OrbitGrow Creative Digital Agency",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Bootstrap />
        <PathNameLoad />
        <MainLayout>{children}</MainLayout>
        <Toaster />
      </body>
    </html>
  );
}
