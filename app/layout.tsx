import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "Aspire Consult Kazakhstan",
  description: "Юридические и бухгалтерские услуги",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
