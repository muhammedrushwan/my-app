import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ display: "flex", gap: "20px", padding: "20px" }}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/users">Users</Link>
          <Link href="/todos">To-Do</Link>
        </nav>

        <main style={{ padding: "20px" }}>{children}</main>
        <footer>Made By: Muhammed Rushwan</footer>
      </body>
    </html>
  );
}