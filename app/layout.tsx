import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AntdRegistry from "@/components/AntdRegistry";
import GlobalHeader from "@/components/GlobalHeader";
import { ConfigProvider } from "antd";
import ruRU from "antd/locale/ru_RU";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "БизнесМания - Управление заводом",
  description: "Современный интерфейс для управления заводом",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <AntdRegistry>
          <ConfigProvider
            locale={ruRU}
            theme={{
              token: {
                colorPrimary: "#667eea",
                borderRadius: 8,
                fontFamily: inter.style.fontFamily,
              },
            }}
          >
            <GlobalHeader />
            {children}
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
