import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

export const metadata = {
  title: "DG Air Southwest | Air Conditioning Bunbury & South West WA",
  description:
    "Local, family-run air conditioning experts. Installation, repairs & maintenance across Bunbury, Margaret River, and the South West of Western Australia. 24/7 emergency callout. 50+ five-star Google reviews.",
  keywords:
    "air conditioning Bunbury, AC installation South West WA, HVAC repair Margaret River, ducted air conditioning Collie, AC maintenance Manjimup, emergency AC repair Western Australia",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
