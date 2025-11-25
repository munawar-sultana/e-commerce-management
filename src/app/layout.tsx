import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "E-Commerce Management",
  description: "Simple E-commerce admin panel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
