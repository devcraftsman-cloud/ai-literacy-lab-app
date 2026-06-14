import "./globals.css";

export const metadata = {
  title: "Ghost Sentinel // Auto-Align Engine",
  description: "Recursive Self-Improving Agent Pipeline",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ backgroundColor: '#000000', margin: 0, padding: 0 }}>
      <body style={{ backgroundColor: '#000000', color: '#f4f4f5', margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}