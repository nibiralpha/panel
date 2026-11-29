import type { Metadata } from "next";
import "./globals.css";
import StoreProvider from "@redux/StorePrvider";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className="">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
