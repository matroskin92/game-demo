"use client";

import { Card, Space, Typography, Tabs, Table, Tag } from "antd";
import {
  DollarOutlined,
  RiseOutlined,
  FallOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { mockFinancialReports } from "@/lib/mockData";

const { Text, Title } = Typography;

export default function ReportsPage() {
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

  const reportTabs = [
    { key: "finances", label: "💰 Финансы" },
    { key: "assets", label: "💼 Активы" },
    { key: "products", label: "📦 Продукция" },
    { key: "cost", label: "💵 Себестоимость" },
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
        <Title level={5} style={{ marginBottom: 12 }}>
          <FileTextOutlined /> Доходы и расходы
        </Title>

        {/* Категории отчетов */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 12,
            marginBottom: 16,
          }}
        >
          {reportTabs.map((tab) => (
            <Card
              key={tab.key}
              hoverable
              size="small"
              onClick={() => {
                if (tab.key === "assets") {
                  router.push("/factory/reports/assets");
                } else if (tab.key === "cost") {
                  router.push("/factory/reports/cost");
                }
              }}
              style={{ textAlign: "center", cursor: "pointer" }}
            >
              <Text strong style={{ fontSize: 13 }}>
                {tab.label}
              </Text>
            </Card>
          ))}
        </div>

        <div className="responsive-grid">
          {mockFinancialReports.map((report, index) => (
            <Card
              key={index}
              size="small"
              style={{
                border:
                  report.name === "Доходы"
                    ? "1px solid #b7eb8f"
                    : "1px solid #ffccc7",
              }}
            >
              <Space direction="vertical" size={10} style={{ width: "100%" }}>
                {/* Заголовок */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text strong style={{ fontSize: 15 }}>
                    {report.name === "Доходы" ? (
                      <RiseOutlined style={{ color: "#52c41a" }} />
                    ) : (
                      <FallOutlined style={{ color: "#ff4d4f" }} />
                    )}{" "}
                    {report.name}
                  </Text>
                  <Tag color={report.name === "Доходы" ? "success" : "error"}>
                    {report.weekChange > 0 ? "+" : ""}
                    {formatNumber(report.weekChange)}
                  </Tag>
                </div>

                {/* Неделя */}
                <div
                  style={{
                    padding: 12,
                    background:
                      report.name === "Доходы" ? "#f6ffed" : "#fff1f0",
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
                    <Text
                      strong
                      style={{
                        fontSize: 15,
                        color: report.name === "Доходы" ? "#52c41a" : "#ff4d4f",
                      }}
                    >
                      {formatNumber(report.week)} р.
                    </Text>
                  </div>

                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Предыдущая
                    </Text>
                    <Text style={{ fontSize: 12 }}>
                      {formatNumber(report.previousWeek)} р.
                    </Text>
                  </div>
                </div>

                {/* Всего */}
                <div
                  style={{
                    padding: 8,
                    background: "#fafafa",
                    borderRadius: 4,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Всего
                  </Text>
                  <Text strong style={{ fontSize: 13 }}>
                    {formatNumber(report.total)} р.
                  </Text>
                </div>

                {/* Подстатьи */}
                {report.subItems && report.subItems.length > 0 && (
                  <Space
                    direction="vertical"
                    size={6}
                    style={{ width: "100%", marginTop: 8 }}
                  >
                    <Text
                      type="secondary"
                      style={{ fontSize: 11, fontWeight: 600 }}
                    >
                      Детализация:
                    </Text>
                    {report.subItems.map((subItem, subIndex) => (
                      <div
                        key={subIndex}
                        style={{
                          padding: "6px 8px",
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
                          <Text style={{ fontSize: 11 }}>{subItem.name}</Text>
                          <Text strong style={{ fontSize: 11 }}>
                            {formatNumber(subItem.week)} р.
                          </Text>
                        </div>
                        {subItem.weekChange !== 0 && (
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "flex-end",
                            }}
                          >
                            <Text
                              type="secondary"
                              style={{
                                fontSize: 10,
                                color:
                                  subItem.weekChange > 0
                                    ? "#52c41a"
                                    : "#ff4d4f",
                              }}
                            >
                              {subItem.weekChange > 0 ? "+" : ""}
                              {formatNumber(subItem.weekChange)}
                            </Text>
                          </div>
                        )}
                      </div>
                    ))}
                  </Space>
                )}
              </Space>
            </Card>
          ))}
        </div>

        {/* Прибыль от операционной деятельности */}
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
            <Text strong style={{ color: "white", fontSize: 14 }}>
              Прибыль от операционной деятельности
            </Text>
            <Text strong style={{ color: "#ff7875", fontSize: 16 }}>
              -237 334 735 р.
            </Text>
          </div>
        </Card>
      </div>
    </div>
  );
}
