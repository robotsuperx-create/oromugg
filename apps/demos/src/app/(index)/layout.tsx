export default function IndexLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#0b0c10", color: "#eef" }}>{children}</body>
    </html>
  );
}
