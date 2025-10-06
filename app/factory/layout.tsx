"use client";

import { Layout, Typography, Space, Badge, Card, Menu } from "antd";
import {
  HomeOutlined,
  DollarOutlined,
  TrophyOutlined,
  BuildOutlined,
  ShoppingCartOutlined,
  ShopOutlined,
  TeamOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { useFactoryStore } from "@/lib/store";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";

const { Sider, Content } = Layout;
const { Title, Text } = Typography;

export default function FactoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const factory = useFactoryStore((state) => state.factory);
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat("ru-RU", {
      style: "decimal",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getSelectedKey = () => {
    if (pathname === "/factory") return "overview";
    if (pathname.includes("/goods")) return "goods";
    if (pathname.includes("/supply")) return "supply";
    if (pathname.includes("/sale")) return "sale";
    if (pathname.includes("/divisions")) return "divisions";
    if (pathname.includes("/reports")) return "reports";
    return "overview";
  };

  const menuItems = [
    {
      key: "overview",
      icon: <HomeOutlined />,
      label: "Завод",
    },
    {
      key: "goods",
      icon: <BuildOutlined />,
      label: "Производство",
    },
    {
      key: "supply",
      icon: <ShoppingCartOutlined />,
      label: "Снабжение",
    },
    {
      key: "sale",
      icon: <ShopOutlined />,
      label: "Сбыт",
    },
    {
      key: "divisions",
      icon: <TeamOutlined />,
      label: "Подразделения",
    },
    {
      key: "reports",
      icon: <FileTextOutlined />,
      label: "Отчеты",
    },
  ];

  const handleMenuClick = (key: string) => {
    const routes: Record<string, string> = {
      overview: "/factory",
      goods: "/factory/goods",
      supply: "/factory/supply",
      sale: "/factory/sale",
      divisions: "/factory/divisions",
      reports: "/factory/reports",
    };
    router.push(routes[key]);
  };

  return (
    <Layout style={{ minHeight: "calc(100vh - 80px)" }}>
      {/* Sidebar для десктопа */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        collapsedWidth={80}
        width={240}
        className="desktop-sidebar"
        style={{
          background: "white",
          boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
          display: "none",
        }}
      >
        <div style={{ padding: "16px", borderBottom: "1px solid #f0f0f0" }}>
          <Card
            size="small"
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            <Space direction="vertical" size={4} style={{ width: "100%" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text
                  strong
                  style={{ color: "white", fontSize: collapsed ? 12 : 14 }}
                >
                  {collapsed ? "ПХ" : factory.name}
                </Text>
                {!collapsed && (
                  <Badge
                    count={factory.experience}
                    style={{
                      backgroundColor: "#52c41a",
                      fontSize: 11,
                    }}
                  />
                )}
              </div>
              {!collapsed && (
                <>
                  <Text
                    style={{
                      color: "rgba(255,255,255,0.85)",
                      fontSize: 11,
                    }}
                  >
                    {factory.cityIcon} {factory.city}
                  </Text>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: 4,
                    }}
                  >
                    <Text
                      style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}
                    >
                      Деньги:
                    </Text>
                    <Text strong style={{ color: "#95de64", fontSize: 11 }}>
                      {formatMoney(factory.cash)} р.
                    </Text>
                  </div>
                </>
              )}
            </Space>
          </Card>
        </div>

        <Menu
          mode="inline"
          selectedKeys={[getSelectedKey()]}
          items={menuItems}
          style={{ border: "none", padding: "8px" }}
          onClick={({ key }) => handleMenuClick(key)}
        />
      </Sider>

      <Content style={{ padding: "0", background: "#f5f5f5" }}>
        {children}
      </Content>

      <style jsx global>{`
        @media (min-width: 1024px) {
          .desktop-sidebar {
            display: block !important;
          }
        }
      `}</style>
    </Layout>
  );
}
