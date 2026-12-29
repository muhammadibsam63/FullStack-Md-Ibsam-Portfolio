import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import SmoothScroll from "@/components/site/SmoothScroll";
import Motion2D from "@/components/site/Motion2D";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="top">
      <SmoothScroll />
      <Motion2D />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
