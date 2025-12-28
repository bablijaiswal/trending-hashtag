import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Poppins } from "next/font/google";
import { FaHome } from 'react-icons/fa'
import "./globals.css";
import KeepHeaderVisible from './components/keep-header-visible';
import MobileMenu from './components/mobile-menu';

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Trending Hashtag - UI Replica",
  description: "Landing page UI replica for trendinghashtag.in",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
  <body className={poppins.className}>
        <header className="th-header">
          <div className="th-header-inner">
            <Link href="/" className="th-logo">
              <Image src="/logo.svg" alt="logo" width={56} height={56} />
            </Link>
            <div className="th-spacer" />
            <nav className="th-nav">
              <Link href="/" aria-label="Home" className="nav-icon-link nav-home"><FaHome /></Link>
              <Link href="/trending-hashtags" className="nav-bold">Trending Hashtags</Link>
              <MobileMenu />
            </nav>
          </div>
        </header>
  <KeepHeaderVisible />

        <main className="th-main">{children}</main>

        {/* footer is rendered per-page in `app/page.tsx` to allow different styles; no global footer here to avoid duplicate spacing */}
      </body>
    </html>
  )
}
