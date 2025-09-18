import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Online Shop",
  description: "Simple Online Shopping Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <nav className="bg-yellow-400 text-white p-4 flex justify-between">
          <h1 className="font-bold text-lg">My Online Shop</h1>
          <div className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>

        <main className="p-8">{children}</main>
      </body>
    </html>
  );
}
