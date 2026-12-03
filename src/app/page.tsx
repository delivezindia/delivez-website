import { homeJsonLd, homeMetadata, homeViewport, FONTS_HREF } from "@/components/home/seo";
import "@/styles/home.css";

// Parts shared by every page
import Header from "@/components/layout/Header";
import MobileDrawer from "@/components/layout/MobileDrawer";
import Footer from "@/components/layout/Footer";
import HelpWidget from "@/components/layout/HelpWidget";
import PageScripts from "@/components/layout/PageScripts";

// Home page sections, top to bottom
import Hero from "@/components/home/Hero";
import TrackShipment from "@/components/home/TrackShipment";
import Services from "@/components/home/Services/Services";
import Pains from "@/components/home/Pains";
import Finder from "@/components/home/Finder";
import HowItWorks from "@/components/home/HowItWorks";
import TwoWays from "@/components/home/TwoWays";
import Industries from "@/components/home/Industries";
import Platform from "@/components/home/Platform";
import Guarantees from "@/components/home/Guarantees";
import Reliability from "@/components/home/Reliability";
import Conversation from "@/components/home/Conversation";
import Pricing from "@/components/home/Pricing";
import DedicatedNetwork from "@/components/home/DedicatedNetwork";
import DroneDelivery from "@/components/home/DroneDelivery";
import WhyDelivez from "@/components/home/WhyDelivez";
import LiveNetwork from "@/components/home/LiveNetwork/LiveNetwork";
import Meetings from "@/components/home/Meetings";
import CustomSolution from "@/components/home/CustomSolution";
import Explore from "@/components/home/Explore";

export const metadata = homeMetadata;
export const viewport = homeViewport;

/** Browser scripts for this page, in the order they must run (files in public/js/). */
const SCRIPTS = [
  "/js/layout/forms.js",
  "/js/layout/now-cards.js",
  "/js/home/services-carousel.js",
  "/js/home/hero-track-finder.js",
  "/js/home/pains-guarantees-meetings.js",
  "/js/home/conversation.js",
  "/js/home/how-it-works-industries.js",
  "/js/layout/menu-icons.js",
  "/js/layout/menu-data.js",
  "/js/layout/menu.js",
  "/js/home/explore.js",
  "/js/layout/top-nav.js",
  "/js/layout/embed-resize.js",
  "/js/layout/global-fit.js",
  "/js/layout/now-mega-menu.js",
  "/js/home/services-menu.js",
  "/js/layout/header-menu.js",
  "/js/layout/book-panel.js",
  "/js/layout/help-widget.js",
];

export default function HomePage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={FONTS_HREF} precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />

      <Header />
      <MobileDrawer />

      <main id="top-main" className="hx">
        <Hero />
        <TrackShipment />
        <Services />
        <Pains />
        <Finder />
        <HowItWorks />
        <TwoWays />
        <Industries />
        <Platform />
        <Guarantees />
        <Reliability />
        <Conversation />
        <Pricing />
        <DedicatedNetwork />
        <DroneDelivery />
        <WhyDelivez />
        <LiveNetwork />
        <Meetings />
        <CustomSolution />
      </main>

      <Explore />
      <Footer />
      <HelpWidget />

      <PageScripts src={SCRIPTS} />
    </>
  );
}
