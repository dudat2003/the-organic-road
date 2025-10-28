import type { Metadata } from "next";
import { Roboto } from "next/font/google";
 
const roboto = Roboto({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "700", "900"],
});
export const metadata: Metadata = {
  title: "The Organic Road",
  description: "",
};

export default function dashBoardLayout({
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
       
        {children}
       
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}
