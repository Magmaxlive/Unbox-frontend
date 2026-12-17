import ContactSection from "@/components/Homepage/ContactSection";
import DropsSection from "@/components/Homepage/DropsSection";
import HeroSection from "@/components/Homepage/HeroSection";
import MarqueeSection from "@/components/Homepage/MarqueeSection";
import SixtysecondsSection from "@/components/Homepage/SixtysecondsSection";
import StoriesSection from "@/components/Homepage/StoriesSection";
import TopicsSection from "@/components/Homepage/TopicsSection";
import Image from "next/image";
import { publicFetch } from "@/lib/api";
import type { HomeResponse } from "@/types/api";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME,SITE_URL,absoluteUrl } from "@/lib/site";

export default async function Home() {
  const home = await publicFetch<HomeResponse>('home/',{tags:['home']});
  return (
    <div>
            <JsonLd
              data={{
                "@context": "https://schema.org",
                "@graph": [
                  { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: absoluteUrl("/images/logo.png") },
                  { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
                ],
              }}
            />
      <HeroSection/>
      <MarqueeSection categories={home.categories} />
      <DropsSection videos={(home.featured_videos ?? home.latest_videos).slice(0,4)} />
      <TopicsSection categories={home.categories} />
      <SixtysecondsSection/>
      <StoriesSection  blogs={home.latest_blogs.slice(0,3)} />
      <ContactSection/>
    </div>
  );
}
