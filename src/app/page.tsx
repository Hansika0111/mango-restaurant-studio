import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Stats } from "@/components/Stats";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { Method } from "@/components/Method";
import { Story } from "@/components/Story";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { CallToAction } from "@/components/CallToAction";
import { ConnectWithUs } from "@/components/ui/connect-with-us";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileCta } from "@/components/MobileCta";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Stats />
        <Services />
        <Work />
        <Process />
        <Method />
        <Story />
        <Testimonials />
        <Pricing />
        <Faq />
        <CallToAction />
        <ConnectWithUs />
      </main>
      <SiteFooter />
      <MobileCta />
    </>
  );
}
