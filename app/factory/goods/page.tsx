"use client";

import { Card, Space, Typography, Badge, Progress, Tabs, Switch } from "antd";
import { TeamOutlined, ToolOutlined, FireOutlined } from "@ant-design/icons";
import { useFactoryStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useState } from "react";

const { Text, Title } = Typography;

export default function GoodsPage() {
  const divisions = useFactoryStore((state) => state.divisions);
  const router = useRouter();
  const [enabledDivisions, setEnabledDivisions] = useState<
    Record<number, boolean>
  >(divisions.reduce((acc, div) => ({ ...acc, [div.id]: true }), {}));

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
        activeKey="goods"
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
          {divisions.map((division) => (
            <Card
              key={division.id}
              size="small"
              style={{
                border: enabledDivisions[division.id]
                  ? "1px solid #d9d9d9"
                  : "1px solid #ffccc7",
                background: enabledDivisions[division.id] ? "white" : "#fff1f0",
              }}
            >
              <Space direction="vertical" size={12} style={{ width: "100%" }}>
                {/* Заголовок */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Space direction="vertical" size={2}>
                    <Space size={8}>
                      <Text strong style={{ fontSize: 14, color: "#1890ff" }}>
                        {division.name}
                      </Text>
                      <Badge
                        count={`Ур. ${division.level}`}
                        style={{
                          backgroundColor: "#faad14",
                          fontSize: 11,
                        }}
                      />
                    </Space>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      ID: #{division.id}
                    </Text>
                  </Space>

                  <Switch
                    checked={enabledDivisions[division.id]}
                    onChange={(checked) =>
                      setEnabledDivisions({
                        ...enabledDivisions,
                        [division.id]: checked,
                      })
                    }
                    size="small"
                  />
                </div>

                {/* Показатели качества */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 8,
                    padding: "8px",
                    background: "#fafafa",
                    borderRadius: 4,
                  }}
                >
                  <Badge
                    count={42}
                    style={{ backgroundColor: "#1890ff" }}
                    overflowCount={99}
                  />
                  <Badge
                    count={28}
                    style={{ backgroundColor: "#ff4d4f" }}
                    overflowCount={99}
                  />
                  <Badge
                    count={23}
                    style={{ backgroundColor: "#52c41a" }}
                    overflowCount={99}
                  />
                  <Badge
                    count={18}
                    style={{ backgroundColor: "#722ed1" }}
                    overflowCount={99}
                  />
                </div>

                {/* Продукция */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "8px",
                    background: "#f0f5ff",
                    borderRadius: 4,
                  }}
                >
                  <div style={{ fontSize: 32 }}>{division.product.icon}</div>
                  <Space direction="vertical" size={0}>
                    <Text strong style={{ fontSize: 16 }}>
                      {formatNumber(division.output)}
                    </Text>
                    <Space size={4}>
                      <FireOutlined
                        style={{ fontSize: 12, color: "#ff4d4f" }}
                      />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        К: {division.quality}
                      </Text>
                    </Space>
                  </Space>
                </div>

                {/* Сырье */}
                <div>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Сырье:
                  </Text>
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      marginTop: 4,
                      flexWrap: "wrap",
                    }}
                  >
                    {division.rawMaterials.map((material, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                          padding: "4px 8px",
                          background: "white",
                          border: "1px solid #d9d9d9",
                          borderRadius: 4,
                        }}
                      >
                        <span style={{ fontSize: 18 }}>{material.icon}</span>
                        <Text style={{ fontSize: 12 }}>
                          {formatNumber(material.quantity)}
                        </Text>
                      </div>
                    ))}
                  </div>
                </div>

                {/* На складе */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px",
                    background: "#f6ffed",
                    borderRadius: 4,
                  }}
                >
                  <Space size={4}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      На складе:
                    </Text>
                    <Text strong style={{ fontSize: 13 }}>
                      {formatNumber(division.storage.quantity)}
                    </Text>
                  </Space>
                  <Space size={4}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Качество:
                    </Text>
                    <Text strong style={{ fontSize: 13 }}>
                      {division.storage.quality}
                    </Text>
                  </Space>
                </div>

                {/* Персонал */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                  }}
                >
                  <Space direction="vertical" size={4}>
                    <Space size={4}>
                      <TeamOutlined style={{ fontSize: 16 }} />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        Персонал
                      </Text>
                    </Space>
                    <Text strong style={{ fontSize: 14 }}>
                      {formatNumber(division.employees)}
                    </Text>
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Требуется: {formatNumber(division.requiredEmployees)}
                    </Text>
                  </Space>

                  <Space direction="vertical" size={4}>
                    <Space size={4}>
                      <ToolOutlined style={{ fontSize: 16 }} />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        Оборудование
                      </Text>
                    </Space>
                    <Text strong style={{ fontSize: 14 }}>
                      {formatNumber(division.equipment)}
                    </Text>
                  </Space>
                </div>

                {/* Себестоимость */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px",
                    background: "#fffbe6",
                    borderRadius: 4,
                  }}
                >
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Себестоимость:
                  </Text>
                  <Text strong style={{ fontSize: 14, color: "#fa8c16" }}>
                    {division.cost} р.
                  </Text>
                </div>
              </Space>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
