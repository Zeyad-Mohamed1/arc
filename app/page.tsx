import { Booking } from "@/components/Booking";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Lightbox } from "@/components/Lightbox";
import { LightboxProvider } from "@/components/LightboxProvider";
import { Process } from "@/components/Process";
import { Regions } from "@/components/Regions";
import { Reveal } from "@/components/Reveal";
import { Services } from "@/components/Services";
import { Showcase3D } from "@/components/Showcase3D";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { Why } from "@/components/Why";
import { Works } from "@/components/Works";
import { areas } from "@/lib/content";
import Link from "next/link";

export default function Home() {
  return (
    <LightboxProvider>
      <Link href="#main" className="skip-link">
        تخطي إلى المحتوى
      </Link>
      <Header />
      <main id="main">
        <Hero />
        <Showcase3D />
        <div className="areas-strip" aria-label="مناطق الخدمة">
          <ul>
            {areas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
        <Works />
        <Services />
        <Process />
        <Why />
        <Regions />
        <Booking />
        <Faq />
      </main>
      <Footer />
      <WhatsAppFab />
      <Lightbox />
      <Reveal />
    </LightboxProvider>
  );
}