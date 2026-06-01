import "./globals.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className=" bg-gray-300">
        <div className="container mx-auto p-4 bg-white">{children}</div>
      </body>
    </html>
  );
}
