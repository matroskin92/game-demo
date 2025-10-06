"use client";

import { Card, Space, Typography, Slider, Tabs, Progress, Tag } from "antd";
import { RiseOutlined, DollarOutlined, FireOutlined } from "@ant-design/icons";
import { useFactoryStore } from "@/lib/store";
import { useRouter } from "next/navigation";

const { Text } = Typography;

export default function SalePage() {
  const sales = useFactoryStore((state) => state.sales);
  const updateSalePrice = useFactoryStore((state) => state.updateSalePrice);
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

  const getProfitColor = (profit: number) => {
    return profit > 0 ? "#52c41a" : "#ff4d4f";
  };

  const getMargin = (price: number, cost: number) => {
    const margin = (((price - cost) / cost) * 100).toFixed(1);
    return parseFloat(margin);
  };

  return (
    <div style={{ background: "#f5f5f5", minHeight: "100vh" }}>
      <Tabs
        activeKey="sale"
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
        <div className="responsive-grid">
          {sales.map((sale) => {
            const margin = getMargin(sale.price, sale.cost);
            const storagePercent = Math.min(
              (sale.inStorage / sale.productionCapacity) * 100,
              100
            );

            return (
              <Card
                key={sale.id}
                size="small"
                style={{
                  border:
                    margin > 20 ? "1px solid #b7eb8f" : "1px solid #d9d9d9",
                }}
              >
                <Space direction="vertical" size={12} style={{ width: "100%" }}>
                  {/* Заголовок продукта */}
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div style={{ fontSize: 32 }}>{sale.product.icon}</div>
                    <Space direction="vertical" size={0} style={{ flex: 1 }}>
                      <Text strong style={{ fontSize: 16 }}>
                        {sale.product.name}
                      </Text>
                      <Space size={8}>
                        <Tag
                          color={
                            margin > 20
                              ? "success"
                              : margin > 0
                              ? "warning"
                              : "error"
                          }
                          style={{ fontSize: 11 }}
                        >
                          Наценка: {margin}%
                        </Tag>
                        <Space size={4}>
                          <FireOutlined
                            style={{ fontSize: 11, color: "#ff4d4f" }}
                          />
                          <Text type="secondary" style={{ fontSize: 11 }}>
                            К: {sale.quality}
                          </Text>
                        </Space>
                      </Space>
                    </Space>
                  </div>

                  {/* Объемы производства и продаж */}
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
                        Производство
                      </Text>
                      <Text strong style={{ fontSize: 13 }}>
                        {formatNumber(sale.productionCapacity)}
                      </Text>
                    </Space>

                    <Space direction="vertical" size={0}>
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        Объем продаж
                      </Text>
                      <Text strong style={{ fontSize: 13, color: "#1890ff" }}>
                        {formatNumber(sale.salesVolume)}
                      </Text>
                    </Space>
                  </div>

                  {/* На складе */}
                  <div
                    style={{
                      padding: "8px",
                      background: storagePercent > 80 ? "#fff1f0" : "#f6ffed",
                      borderRadius: 4,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 4,
                      }}
                    >
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        На складе
                      </Text>
                      <Text strong style={{ fontSize: 12 }}>
                        {formatNumber(sale.inStorage)} (
                        {storagePercent.toFixed(1)}%)
                      </Text>
                    </div>
                    <Progress
                      percent={storagePercent}
                      showInfo={false}
                      status={storagePercent > 80 ? "exception" : "success"}
                      strokeColor={storagePercent > 80 ? "#ff4d4f" : "#52c41a"}
                    />
                  </div>

                  {/* Себестоимость и цена */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 8,
                    }}
                  >
                    <Space direction="vertical" size={0}>
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        Себестоимость
                      </Text>
                      <Text strong style={{ fontSize: 14 }}>
                        {sale.cost} р.
                      </Text>
                    </Space>

                    <Space direction="vertical" size={0}>
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        Цена
                      </Text>
                      <Text strong style={{ fontSize: 14, color: "#1890ff" }}>
                        {sale.price} р.
                      </Text>
                    </Space>
                  </div>

                  {/* Ползунок цены */}
                  <div
                    style={{
                      padding: "12px",
                      background: "#f0f5ff",
                      borderRadius: 4,
                    }}
                  >
                    <Space
                      direction="vertical"
                      size={8}
                      style={{ width: "100%" }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          Установить цену
                        </Text>
                        <Text strong style={{ fontSize: 14 }}>
                          {sale.price} р.
                        </Text>
                      </div>

                      <Slider
                        min={Math.floor(sale.cost * 0.5)}
                        max={Math.floor(sale.cost * 3)}
                        step={sale.cost > 100 ? 10 : 1}
                        value={sale.price}
                        onChange={(value) => updateSalePrice(sale.id, value)}
                        marks={{
                          [sale.cost]: {
                            label: "💰",
                            style: { fontSize: 16 },
                          },
                        }}
                        tooltip={{
                          formatter: (value) =>
                            `${formatNumber(value || 0)} р.`,
                        }}
                      />
                    </Space>
                  </div>

                  {/* Выручка и прибыль */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        padding: "8px",
                        background: "#f0f5ff",
                        borderRadius: 4,
                        textAlign: "center",
                      }}
                    >
                      <Space direction="vertical" size={0}>
                        <Space size={4}>
                          <RiseOutlined style={{ color: "#1890ff" }} />
                          <Text type="secondary" style={{ fontSize: 11 }}>
                            Выручка
                          </Text>
                        </Space>
                        <Text strong style={{ fontSize: 13, color: "#1890ff" }}>
                          {formatNumber(sale.revenue)} р.
                        </Text>
                      </Space>
                    </div>

                    <div
                      style={{
                        padding: "8px",
                        background: sale.profit > 0 ? "#f6ffed" : "#fff1f0",
                        borderRadius: 4,
                        textAlign: "center",
                      }}
                    >
                      <Space direction="vertical" size={0}>
                        <Space size={4}>
                          <DollarOutlined
                            style={{ color: getProfitColor(sale.profit) }}
                          />
                          <Text type="secondary" style={{ fontSize: 11 }}>
                            Прибыль
                          </Text>
                        </Space>
                        <Text
                          strong
                          style={{
                            fontSize: 13,
                            color: getProfitColor(sale.profit),
                          }}
                        >
                          {formatNumber(sale.profit)} р.
                        </Text>
                      </Space>
                    </div>
                  </div>
                </Space>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
