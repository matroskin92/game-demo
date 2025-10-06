"use client";

import { Layout, Space, Avatar, Badge, Tooltip, Typography } from "antd";
import {
  GlobalOutlined,
  ShopOutlined,
  UserOutlined,
  ShoppingOutlined,
  SmileOutlined,
  DollarOutlined,
  SettingOutlined,
  BarChartOutlined,
  FileTextOutlined,
  MailOutlined,
  GiftOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { mockUserProfile } from "@/lib/mockData";

const { Header } = Layout;
const { Text } = Typography;

export default function GlobalHeader() {
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat("ru-RU", {
      style: "decimal",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const navItems = [
    { icon: <GlobalOutlined />, title: "Карта", key: "map" },
    { icon: <ShopOutlined />, title: "Бизнес", key: "business" },
    { icon: <UserOutlined />, title: "Персонаж", key: "character" },
    { icon: <ShoppingOutlined />, title: "Магазин", key: "shop" },
    { icon: <SmileOutlined />, title: "Общение", key: "social" },
    { icon: <DollarOutlined />, title: "Биржа", key: "exchange" },
    { icon: <GiftOutlined />, title: "Бонусы", key: "bonuses" },
    { icon: <BarChartOutlined />, title: "Статистика", key: "stats" },
    { icon: <FileTextOutlined />, title: "Документы", key: "docs" },
    { icon: <MailOutlined />, title: "Почта", key: "mail" },
    { icon: <SettingOutlined />, title: "Настройки", key: "settings" },
  ];

  return (
    <Header
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "0 16px",
        height: "auto",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "8px 0",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        {/* Логотип */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Text
            style={{
              fontSize: "24px",
              fontWeight: 800,
              background: "linear-gradient(135deg, #fff 0%, #f0f0ff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.5px",
              textShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            БизнесМания
          </Text>
        </div>

        {/* Навигация (скрыта на мобильных) */}
        <div
          className="desktop-nav"
          style={{
            display: "none",
            gap: "4px",
          }}
        >
          {navItems.map((item) => (
            <Tooltip key={item.key} title={item.title}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  borderRadius: 8,
                  transition: "all 0.2s",
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 20,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.15)";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "rgba(255,255,255,0.85)";
                }}
              >
                {item.icon}
              </div>
            </Tooltip>
          ))}
        </div>

        {/* Профиль пользователя */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 4,
            }}
          >
            <Text
              strong
              style={{ color: "white", fontSize: 14, lineHeight: "1.2" }}
            >
              {mockUserProfile.name}
            </Text>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Badge
                count={`Ур. ${mockUserProfile.level}`}
                style={{
                  backgroundColor: "#faad14",
                  fontSize: 11,
                  padding: "0 6px",
                  height: 18,
                  lineHeight: "18px",
                }}
              />
              <Text
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 12,
                  lineHeight: "18px",
                }}
              >
                💰 {formatMoney(mockUserProfile.totalCash)} р.
              </Text>
            </div>
          </div>
          <Avatar
            size={44}
            style={{
              backgroundColor: "#fff",
              fontSize: 26,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              border: "2px solid rgba(255,255,255,0.3)",
              flexShrink: 0,
            }}
          >
            {mockUserProfile.avatar}
          </Avatar>
        </div>
      </div>

      <style jsx global>{`
        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
        }
      `}</style>
    </Header>
  );
}
