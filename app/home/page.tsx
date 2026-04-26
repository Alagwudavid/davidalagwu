import { HeroSection } from "@/components/sections/heroSection";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col">
            <div className="relative">
                <Header />
            </div>
            <HeroSection />
            {/* <Footer /> */}
        </div>
    );
}
