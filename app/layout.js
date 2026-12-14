import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";

// next/font downloads the fonts at build time and serves them from our own site (fast, no layout jump).
// Each font is stored in a CSS variable, which globals.css turns into font-sans / font-serif.
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata = {
  title: "StyleNest | Modern essentials",
  description: "A minimalist fashion store built with Next.js, React and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${hanken.variable} ${instrument.variable} antialiased`}>
        {/* CartProvider wraps everything, so every page and the Navbar can use the cart */}
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}