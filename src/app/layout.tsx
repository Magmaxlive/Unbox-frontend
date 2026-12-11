import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Providers from "@/components/tanStack/providers";
import Footer from "@/components/common/Footer";
import {
  DEFAULT_OG_IMAGE,INDEXING_ALLOWED,SITE_DESCRIPTION,SITE_NAME,SITE_URL
} from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: {
    type : 'website',
    siteName : SITE_NAME,
    locale : 'en_NZ',
    title : SITE_NAME,
    description : SITE_DESCRIPTION,
    url : "/",
    images : [DEFAULT_OG_IMAGE]
  },
  twitter : { card : 'summary_large_image' },
  robots : INDEXING_ALLOWED ? undefined : { index : false , follow : false },
};

export default function RootLayout({ children, }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <Navbar/>
        <main className='flex-1'>
            {children}
       </main>
          <Footer/>
        </Providers>
      </body>
    </html>
  );
}
