import type { Metadata } from "next";
import { Roboto, Roboto_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/app/(client)/components/shared-component/Header";
import Footer from "@/app/(client)/components/shared-component/Footer";

const roboto = Roboto({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "700", "900"],
});
export const metadata: Metadata = {
  title: "The Organic Road",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${roboto.className}  transition-all duration-500 ease-in-out antialiased`}
      >
        {/* <ThemeProvider attribute="class" defaultTheme="light"> */}
        <Header />
        {children}
        <Footer />
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}
