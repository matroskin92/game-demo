"use client";

import { Card, Space, Typography, Slider, Button, Tabs, Tag } from "antd";
import {
  ShoppingCartOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import { useFactoryStore } from "@/lib/store";
import { useRouter } from "next/navigation";

const { Text } = Typography;

export default function SupplyPage() {
  const supplies = useFactoryStore((state) => state.supplies);
  const updateSupplyAmount = useFactoryStore(
    (state) => state.updateSupplyAmount
  );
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

  return (
    <div style={{ background: "#f5f5f5", minHeight: "100vh" }}>
      <Tabs
        activeKey="supply"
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
          {supplies.map((supply) => (
            <Card
              key={supply.id}
              size="small"
              style={{
                border: supply.hasSupplier
                  ? "1px solid #b7eb8f"
                  : "1px solid #d9d9d9",
              }}
            >
              <Space direction="vertical" size={12} style={{ width: "100%" }}>
                {/* Заголовок продукта */}
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ fontSize: 32 }}>{supply.product.icon}</div>
                  <Space direction="vertical" size={0} style={{ flex: 1 }}>
                    <Text strong style={{ fontSize: 16 }}>
                      {supply.product.name}
                    </Text>
                    <Space size={8}>
                      {supply.hasSupplier ? (
                        <Tag
                          icon={<CheckCircleOutlined />}
                          color="success"
                          style={{ fontSize: 11 }}
                        >
                          Поставщик есть
                        </Tag>
                      ) : (
                        <Tag
                          icon={<CloseCircleOutlined />}
                          color="default"
                          style={{ fontSize: 11 }}
                        >
                          Нет поставщика
                        </Tag>
                      )}
                    </Space>
                  </Space>
                </div>

                {/* Потребность и на складе */}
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
                      Требуется
                    </Text>
                    <Text strong style={{ fontSize: 13, color: "#ff4d4f" }}>
                      {formatNumber(supply.required)}
                    </Text>
                    {supply.inProgress > 0 && (
                      <Text type="secondary" style={{ fontSize: 10 }}>
                        (+{formatNumber(supply.inProgress)})
                      </Text>
                    )}
                  </Space>

                  <Space direction="vertical" size={0}>
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      На складе
                    </Text>
                    <Text strong style={{ fontSize: 13, color: "#52c41a" }}>
                      {formatNumber(supply.inStorage)}
                    </Text>
                    {supply.storageAdded > 0 && (
                      <Text type="secondary" style={{ fontSize: 10 }}>
                        (+{formatNumber(supply.storageAdded)})
                      </Text>
                    )}
                  </Space>
                </div>

                {/* Качество и стоимость */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                  }}
                >
                  <div>
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Качество
                    </Text>
                    <br />
                    <Text strong style={{ fontSize: 14 }}>
                      {supply.quality}
                    </Text>
                  </div>
                  <div>
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Стоимость
                    </Text>
                    <br />
                    <Text strong style={{ fontSize: 14 }}>
                      {supply.cost} р.
                    </Text>
                  </div>
                </div>

                {/* Ползунок закупки */}
                {supply.hasSupplier && (
                  <>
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
                            Закупить/нед.
                          </Text>
                          <Text strong style={{ fontSize: 14 }}>
                            {formatNumber(supply.purchaseAmount)}
                          </Text>
                        </div>

                        <Slider
                          min={0}
                          max={supply.required * 2}
                          step={supply.required > 1000 ? 1000 : 1}
                          value={supply.purchaseAmount}
                          onChange={(value) =>
                            updateSupplyAmount(supply.id, value)
                          }
                          tooltip={{
                            formatter: (value) => formatNumber(value || 0),
                          }}
                        />
                      </Space>
                    </div>

                    {/* Сумма */}
                    {supply.purchaseAmount > 0 && (
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 12px",
                          background: "#fff7e6",
                          borderRadius: 4,
                        }}
                      >
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          Сумма:
                        </Text>
                        <Text strong style={{ fontSize: 16, color: "#fa8c16" }}>
                          {formatNumber(supply.total)} р.
                        </Text>
                      </div>
                    )}
                  </>
                )}

                {/* Кнопка выбора поставщика */}
                {!supply.hasSupplier && (
                  <Button
                    type="primary"
                    icon={<ShoppingCartOutlined />}
                    block
                    size="large"
                  >
                    Выбрать поставщика
                  </Button>
                )}
              </Space>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
