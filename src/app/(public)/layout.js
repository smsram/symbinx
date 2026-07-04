import SmoothScroll from "@/components/layout/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PublicLayout({ children }) {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <div className="relative bg-void-black text-polar-white">
        {children}
      </div>
      <Footer />
    </SmoothScroll>
  );
}
