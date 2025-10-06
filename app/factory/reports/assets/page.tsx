"use client";

import { Card, Space, Typography, Tabs, Button, Tag } from "antd";
import {
  ArrowLeftOutlined,
  RiseOutlined,
  FallOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { mockAssetReports } from "@/lib/mockData";

const { Text, Title } = Typography;

export default function AssetsReportPage() {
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
          💼 Активы, обязательства
        </Title>

        <div className="responsive-grid">
          {/* Материальные активы */}
          <Card size="small" style={{ border: "1px solid #b7eb8f" }}>
            <Space direction="vertical" size={10} style={{ width: "100%" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text strong style={{ fontSize: 15 }}>
                  <RiseOutlined style={{ color: "#52c41a" }} /> Материальные
                  активы
                </Text>
                <Tag color="success">
                  +{formatNumber(mockAssetReports.materialAssets.weekChange)}
                </Tag>
              </div>

              <div
                style={{
                  padding: 12,
                  background: "#f6ffed",
                  borderRadius: 4,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Неделя
                  </Text>
                  <Text strong style={{ fontSize: 15, color: "#52c41a" }}>
                    {formatNumber(mockAssetReports.materialAssets.week)} р.
                  </Text>
                </div>

                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <Text type="secondary" style={{ fontSize: 11 }}>
                    Предыдущая
                  </Text>
                  <Text style={{ fontSize: 12 }}>
                    {formatNumber(mockAssetReports.materialAssets.previousWeek)}{" "}
                    р.
                  </Text>
                </div>
              </div>

              {/* Подстатьи */}
              <Space direction="vertical" size={6} style={{ width: "100%" }}>
                {mockAssetReports.materialAssets.subItems.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      padding: "8px",
                      background: "white",
                      border: "1px solid #f0f0f0",
                      borderRadius: 4,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 2,
                      }}
                    >
                      <Text style={{ fontSize: 12 }}>{item.name}</Text>
                      <Text strong style={{ fontSize: 12 }}>
                        {formatNumber(item.week)} р.
                      </Text>
                    </div>
                    {item.weekChange !== 0 && (
                      <div
                        style={{ display: "flex", justifyContent: "flex-end" }}
                      >
                        <Text
                          type="secondary"
                          style={{
                            fontSize: 10,
                            color: item.weekChange > 0 ? "#52c41a" : "#ff4d4f",
                          }}
                        >
                          {item.weekChange > 0 ? "+" : ""}
                          {formatNumber(item.weekChange)}
                        </Text>
                      </div>
                    )}
                  </div>
                ))}
              </Space>
            </Space>
          </Card>

          {/* Всего активов */}
          <Card size="small" style={{ background: "#f0f5ff" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text strong style={{ fontSize: 14 }}>
                Всего активов
              </Text>
              <Space direction="vertical" size={0} align="end">
                <Text strong style={{ fontSize: 16, color: "#1890ff" }}>
                  {formatNumber(mockAssetReports.totalAssets.week)} р.
                </Text>
                <Text
                  type="secondary"
                  style={{
                    fontSize: 11,
                    color: "#52c41a",
                  }}
                >
                  +{formatNumber(mockAssetReports.totalAssets.weekChange)}
                </Text>
              </Space>
            </div>
          </Card>

          {/* Долги */}
          <Card size="small" style={{ border: "1px solid #ffccc7" }}>
            <Space direction="vertical" size={10} style={{ width: "100%" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text strong style={{ fontSize: 15 }}>
                  <FallOutlined style={{ color: "#ff4d4f" }} /> Долги
                </Text>
                <Tag color="success">
                  +{formatNumber(mockAssetReports.debt.weekChange)}
                </Tag>
              </div>

              <div
                style={{
                  padding: 12,
                  background: "#fff1f0",
                  borderRadius: 4,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Неделя
                  </Text>
                  <Text strong style={{ fontSize: 15, color: "#ff4d4f" }}>
                    {formatNumber(mockAssetReports.debt.week)} р.
                  </Text>
                </div>

                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <Text type="secondary" style={{ fontSize: 11 }}>
                    Предыдущая
                  </Text>
                  <Text style={{ fontSize: 12 }}>
                    {formatNumber(mockAssetReports.debt.previousWeek)} р.
                  </Text>
                </div>
              </div>

              {/* Подстатьи */}
              <Space direction="vertical" size={6} style={{ width: "100%" }}>
                {mockAssetReports.debt.subItems.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      padding: "8px",
                      background: "white",
                      border: "1px solid #f0f0f0",
                      borderRadius: 4,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 2,
                      }}
                    >
                      <Text style={{ fontSize: 12 }}>{item.name}</Text>
                      <Text strong style={{ fontSize: 12 }}>
                        {item.week === 0
                          ? "-"
                          : formatNumber(item.week) + " р."}
                      </Text>
                    </div>
                    {item.weekChange !== 0 && (
                      <div
                        style={{ display: "flex", justifyContent: "flex-end" }}
                      >
                        <Text
                          type="secondary"
                          style={{
                            fontSize: 10,
                            color: item.weekChange > 0 ? "#52c41a" : "#ff4d4f",
                          }}
                        >
                          {item.weekChange > 0 ? "+" : ""}
                          {formatNumber(item.weekChange)}
                        </Text>
                      </div>
                    )}
                  </div>
                ))}
              </Space>
            </Space>
          </Card>

          {/* Всего обязательств */}
          <Card size="small" style={{ background: "#fff7e6" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text strong style={{ fontSize: 14 }}>
                Всего обязательств
              </Text>
              <Space direction="vertical" size={0} align="end">
                <Text strong style={{ fontSize: 16, color: "#fa8c16" }}>
                  {formatNumber(mockAssetReports.totalDebt.week)} р.
                </Text>
                <Text
                  type="secondary"
                  style={{
                    fontSize: 11,
                    color: "#52c41a",
                  }}
                >
                  +{formatNumber(mockAssetReports.totalDebt.weekChange)}
                </Text>
              </Space>
            </div>
          </Card>

          {/* Чистые активы */}
          <Card
            size="small"
            style={{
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
              <Text strong style={{ color: "white", fontSize: 15 }}>
                Чистые активы
              </Text>
              <Space direction="vertical" size={0} align="end">
                <Text strong style={{ color: "white", fontSize: 18 }}>
                  {formatNumber(mockAssetReports.netAssets.week)} р.
                </Text>
                <Text style={{ color: "#95de64", fontSize: 12 }}>
                  +{formatNumber(mockAssetReports.netAssets.weekChange)}
                </Text>
              </Space>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
