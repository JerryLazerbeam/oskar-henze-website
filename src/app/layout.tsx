import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { FavoritesProvider } from "../context/FavoritesContext";
import { CartProvider } from "../context/CartContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv">
      <body>
        <FavoritesProvider>
          <CartProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </CartProvider>
        </FavoritesProvider>
      </body>
    </html>
  );
}

export const metadata = {
  title: {
    template: "%s | Oskar Henze",
    default: "Oskar Henze",
  },
  icons: "/images/ikon1.png",
};
