"use client";

import { Card, Space, Typography, Tabs, Button, Table } from "antd";
import { ArrowLeftOutlined, ShopOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { mockProductCosts } from "@/lib/mockData";

const { Text, Title } = Typography;

export default function CostReportPage() {
  const router = useRouter();

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("ru-RU").format(num);
  };

  const tabs = [
    { key: "factory", label: "Завод" },
    { key: "goods", label: "Производство" },
    { key: "supply", label: "Снабжение" },
    { key: "sale", label: "Сбыт" },
    { key: "divisions", label: "Подразделения" },
    { key: "reports", label: "Отчеты" },
  ];

  // Получаем эмодзи для каждого продукта
  const getProductIcon = (productName: string) => {
    const icons: Record<string, string> = {
      Корм: "🥫",
      Мука: "🌾",
      Сыр: "🧀",
      Колбаса: "🌭",
      Пиво: "🍺",
      "Прохладительные напитки": "🥤",
      Масло: "🧈",
      Йогурт: "🥤",
      Сахар: "🧂",
      "Детская смесь": "🍼",
    };
    return icons[productName] || "📦";
  };

  return (
    <div style={{ background: "#f5f5f5", minHeight: "100vh" }}>
      <Tabs
        activeKey="reports"
        onChange={(key) =>
          router.push(`/factory/${key === "factory" ? "" : key}`)
        }
        items={tabs}
        className="mobile-tabs"
        style={{
          background: "white",
          margin: 0,
          padding: "0 16px",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      />

      <div style={{ padding: 16 }}>
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => router.push("/factory/reports")}
          style={{ marginBottom: 16 }}
        >
          Назад к отчетам
        </Button>

        <Title level={5} style={{ marginBottom: 12 }}>
          💵 Себестоимость продукции
        </Title>

        <div className="responsive-grid">
          {mockProductCosts.map((item, index) => (
            <Card key={index} size="small" hoverable>
              <Space direction="vertical" size={10} style={{ width: "100%" }}>
                {/* Заголовок с продуктом */}
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ fontSize: 32 }}>
                    {getProductIcon(item.product)}
                  </div>
                  <Space direction="vertical" size={0} style={{ flex: 1 }}>
                    <Text strong style={{ fontSize: 15 }}>
                      {item.product}
                    </Text>
                    {item.division && (
                      <Space size={4}>
                        <ShopOutlined
                          style={{ fontSize: 11, color: "#8c8c8c" }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                          {item.division}
                        </Text>
                      </Space>
                    )}
                  </Space>
                </div>

                {/* Производство и качество */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                    padding: 8,
                    background: "#fafafa",
                    borderRadius: 4,
                  }}
                >
                  <Space direction="vertical" size={0}>
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Произведено
                    </Text>
                    <Text strong style={{ fontSize: 13 }}>
                      {formatNumber(item.produced)}
                    </Text>
                  </Space>

                  <Space direction="vertical" size={0}>
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Качество
                    </Text>
                    <Text strong style={{ fontSize: 13 }}>
                      {item.quality}
                    </Text>
                  </Space>
                </div>

                {/* Себестоимость */}
                <div
                  style={{
                    padding: 12,
                    background: "#fff7e6",
                    borderRadius: 4,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Себестоимость единицы
                    </Text>
                    <Text strong style={{ fontSize: 16, color: "#fa8c16" }}>
                      {item.cost} р.
                    </Text>
                  </div>
                </div>

                {/* Общие затраты */}
                <div
                  style={{
                    padding: 12,
                    background: "#f0f5ff",
                    borderRadius: 4,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Общие затраты
                    </Text>
                    <Text strong style={{ fontSize: 16, color: "#1890ff" }}>
                      {formatNumber(item.totalCost)} р.
                    </Text>
                  </div>
                </div>
              </Space>
            </Card>
          ))}
        </div>

        {/* Итоговая карточка */}
        <Card
          size="small"
          style={{
            marginTop: 16,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            border: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text strong style={{ color: "white", fontSize: 14 }}>
              Общая себестоимость
            </Text>
            <Text strong style={{ color: "white", fontSize: 18 }}>
              {formatNumber(
                mockProductCosts.reduce((sum, item) => sum + item.totalCost, 0)
              )}{" "}
              р.
            </Text>
          </div>
        </Card>
      </div>
    </div>
  );
}
