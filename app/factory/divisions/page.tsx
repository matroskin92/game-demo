"use client";

import { Card, Space, Typography, Tabs, Progress, Button, Tag } from "antd";
import {
  RightOutlined,
  TeamOutlined,
  RiseOutlined,
  FallOutlined,
} from "@ant-design/icons";
import { useFactoryStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { mockSales } from "@/lib/mockData";

const { Text, Title } = Typography;

export default function DivisionsPage() {
  const divisions = useFactoryStore((state) => state.divisions);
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

  // Расширяем данные из divisions данными из sales
  const divisionsWithSales = divisions.map((div) => {
    const saleData = mockSales.find((s) => s.product.icon === div.product.icon);
    return {
      ...div,
      saleData,
    };
  });

  const totalRevenue = divisionsWithSales.reduce(
    (sum, div) => sum + (div.saleData?.revenue || 0),
    0
  );
  const totalProfit = divisionsWithSales.reduce(
    (sum, div) => sum + (div.saleData?.profit || 0),
    0
  );

  return (
    <div style={{ background: "#f5f5f5", minHeight: "100vh" }}>
      <Tabs
        activeKey="divisions"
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
        {/* Итоговая статистика */}
        <Card
          size="small"
          style={{
            marginBottom: 16,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          }}
        >
          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Text strong style={{ color: "white", fontSize: 14 }}>
                Итого:
              </Text>
              <Text strong style={{ color: "white", fontSize: 14 }}>
                Наценка: 21%
              </Text>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginTop: 8,
              }}
            >
              <Space direction="vertical" size={0}>
                <Text style={{ color: "rgba(255,255,255,0.85)", fontSize: 11 }}>
                  Выручка
                </Text>
                <Text strong style={{ color: "white", fontSize: 15 }}>
                  {formatNumber(totalRevenue)} р.
                </Text>
              </Space>

              <Space direction="vertical" size={0}>
                <Text style={{ color: "rgba(255,255,255,0.85)", fontSize: 11 }}>
                  Прибыль
                </Text>
                <Text strong style={{ color: "#95de64", fontSize: 15 }}>
                  {formatNumber(totalProfit)} р.
                </Text>
              </Space>
            </div>
          </Space>
        </Card>

        {/* Список подразделений */}
        <div className="responsive-grid">
          {divisionsWithSales.map((division) => {
            const profitMargin = division.saleData
              ? (
                  ((division.saleData.price - division.cost) / division.cost) *
                  100
                ).toFixed(0)
              : 0;

            return (
              <Card
                key={division.id}
                size="small"
                hoverable
                onClick={() => router.push(`/factory/divisions/${division.id}`)}
                style={{ cursor: "pointer" }}
              >
                <Space direction="vertical" size={10} style={{ width: "100%" }}>
                  {/* Заголовок с продуктом */}
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div style={{ fontSize: 40 }}>{division.product.icon}</div>
                    <div style={{ flex: 1 }}>
                      <Text strong style={{ fontSize: 14 }}>
                        {division.product.name}
                      </Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        {division.type} (Ур. {division.level})
                      </Text>
                    </div>
                    <RightOutlined style={{ color: "#bfbfbf" }} />
                  </div>

                  {/* Производство и склад */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: 8,
                      padding: 8,
                      background: "#fafafa",
                      borderRadius: 4,
                    }}
                  >
                    <div>
                      <Text type="secondary" style={{ fontSize: 10 }}>
                        Произв.
                      </Text>
                      <br />
                      <Text strong style={{ fontSize: 12 }}>
                        {formatNumber(division.output)}
                      </Text>
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 10 }}>
                        Склад
                      </Text>
                      <br />
                      <Text strong style={{ fontSize: 12 }}>
                        {formatNumber(division.storage.quantity)}
                      </Text>
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 10 }}>
                        Качество
                      </Text>
                      <br />
                      <Text strong style={{ fontSize: 12 }}>
                        {division.quality}
                      </Text>
                    </div>
                  </div>

                  {/* Выручка и прибыль */}
                  {division.saleData && (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 2fr 1fr",
                        gap: 8,
                      }}
                    >
                      <Space direction="vertical" size={0}>
                        <Space size={4}>
                          <RiseOutlined
                            style={{ fontSize: 10, color: "#1890ff" }}
                          />
                          <Text type="secondary" style={{ fontSize: 10 }}>
                            Выручка
                          </Text>
                        </Space>
                        <Text strong style={{ fontSize: 12, color: "#1890ff" }}>
                          {formatNumber(division.saleData.revenue)} р.
                        </Text>
                      </Space>

                      <Space direction="vertical" size={0}>
                        <Space size={4}>
                          <RiseOutlined
                            style={{ fontSize: 10, color: "#52c41a" }}
                          />
                          <Text type="secondary" style={{ fontSize: 10 }}>
                            Прибыль
                          </Text>
                        </Space>
                        <Text strong style={{ fontSize: 12, color: "#52c41a" }}>
                          {formatNumber(division.saleData.profit)} р.
                        </Text>
                      </Space>

                      <Space direction="vertical" size={0}>
                        <Text type="secondary" style={{ fontSize: 10 }}>
                          Наценка
                        </Text>
                        <Tag
                          color={
                            Number(profitMargin) > 20 ? "success" : "warning"
                          }
                          style={{ fontSize: 11, margin: 0 }}
                        >
                          {profitMargin}%
                        </Tag>
                      </Space>
                    </div>
                  )}

                  {/* На складе прогресс */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 4,
                      }}
                    >
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        Заполненность склада
                      </Text>
                      <Text style={{ fontSize: 11 }}>
                        {(
                          (division.storage.quantity / (division.output * 30)) *
                          100
                        ).toFixed(1)}
                        %
                      </Text>
                    </div>
                    <Progress
                      percent={Math.min(
                        (division.storage.quantity / (division.output * 30)) *
                          100,
                        100
                      )}
                      showInfo={false}
                      strokeColor="#1890ff"
                    />
                  </div>

                  {/* Цена */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "6px 8px",
                      background: "#fff7e6",
                      borderRadius: 4,
                    }}
                  >
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Себестоимость:
                    </Text>
                    <Text strong style={{ fontSize: 13, color: "#fa8c16" }}>
                      {division.cost} р.
                    </Text>
                  </div>

                  {/* Персонал */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "6px 8px",
                      background: "#f0f5ff",
                      borderRadius: 4,
                    }}
                  >
                    <Space size={4}>
                      <TeamOutlined style={{ fontSize: 12 }} />
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        Сотрудники:
                      </Text>
                    </Space>
                    <Text strong style={{ fontSize: 12 }}>
                      {formatNumber(division.employees)} /{" "}
                      {formatNumber(division.requiredEmployees)}
                    </Text>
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
