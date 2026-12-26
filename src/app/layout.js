import { Roboto } from "next/font/google";
import TopProgressBar from "@/components/TopProgressBar";
import PageLoader from "@/components/PageLoader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata = {
  title: {
    default: "JSSL | JSW Severfield Structures Limited",
    template: "%s | JSSL",
  },
  description:
    "JSW Severfield Structures Limited provides integrated structural steel design, fabrication and erection solutions across commercial, residential, industrial, infrastructure and data centre projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={roboto.variable}>
      <body>
        <TopProgressBar />
        <PageLoader />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
