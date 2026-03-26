import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./context/CartContext";
import Navbar from "@/components/Navbar";
import Cart from "@/components/Cart";

const inter = Inter({ subsets: ["latin"], display: 'swap', variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ["latin"], style: ['normal', 'italic'], variable: '--font-serif' });

export const metadata = {
  title: "Baarique | Handcrafted Sustainable Luxury Tableware",
  description: "Discover handcrafted sustainable luxury tableware and dinnerware sets in brass and copper. Bring Ayurveda into your home.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`} suppressHydrationWarning>
        <CartProvider>
          <Navbar />
          {children}
          <Cart />
        </CartProvider>
      </body>
    </html>
  );
}
