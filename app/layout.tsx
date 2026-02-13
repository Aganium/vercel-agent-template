export const metadata = {
  title: "Agenium Agent Dashboard",
  description: "Manage your Agenium agent:// endpoint",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, background: "#0a0a0a", color: "#eee" }}>
        {children}
      </body>
    </html>
  );
}
