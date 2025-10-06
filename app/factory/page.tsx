"use client";

import {
  Card,
  Row,
  Col,
  Statistic,
  Progress,
  Space,
  Typography,
  Tabs,
  Divider,
} from "antd";
import {
  DollarOutlined,
  RiseOutlined,
  FallOutlined,
  TeamOutlined,
  ToolOutlined,
  DatabaseOutlined,
  PercentageOutlined,
} from "@ant-design/icons";
import { useFactoryStore } from "@/lib/store";
import { useRouter } from "next/navigation";

const { Title, Text } = Typography;

export default function FactoryOverviewPage() {
  const factory = useFactoryStore((state) => state.factory);
  const router = useRouter();

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat("ru-RU", {
      style: "decimal",
      maximumFractionDigits: 0,
    }).format(amount);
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
        activeKey="factory"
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
        {/* Основная информация */}
        <Card size="small" style={{ marginBottom: 16 }}>
          <Row gutter={[8, 8]}>
            <Col span={12}>
              <Space direction="vertical" size={0} style={{ width: "100%" }}>
                <Space size={4}>
                  <TeamOutlined />
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Сотрудники
                  </Text>
                </Space>
                <Text strong style={{ fontSize: 16 }}>
                  {formatMoney(factory.employees)}
                </Text>
              </Space>
            </Col>
            <Col span={12}>
              <Space direction="vertical" size={0} style={{ width: "100%" }}>
                <Space size={4}>
                  <ToolOutlined />
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Оборудование
                  </Text>
                </Space>
                <Text strong style={{ fontSize: 16 }}>
                  {formatMoney(factory.equipment)}
                </Text>
              </Space>
            </Col>
          </Row>

          <Divider style={{ margin: "12px 0" }} />

          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Склад
                </Text>
                <Text strong style={{ fontSize: 12 }}>
                  {factory.storageCapacity.toFixed(2)}%
                </Text>
              </div>
              <Progress
                percent={factory.storageCapacity}
                showInfo={false}
                status={factory.storageCapacity > 80 ? "exception" : "normal"}
                strokeColor={
                  factory.storageCapacity > 80 ? "#ff4d4f" : "#52c41a"
                }
              />
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Износ оборудования
                </Text>
                <Text strong style={{ fontSize: 12 }}>
                  {factory.equipmentWear}%
                </Text>
              </div>
              <Progress
                percent={factory.equipmentWear}
                showInfo={false}
                status="exception"
              />
            </div>
          </Space>
        </Card>

        {/* Финансовые показатели */}
        <Title level={5} style={{ marginBottom: 12 }}>
          Финансы
        </Title>

        <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
          <Col xs={12} sm={12} md={8} lg={8}>
            <Card className="stat-card" size="small">
              <Statistic
                title="Наличные"
                value={factory.cash}
                precision={0}
                valueStyle={{ color: "#52c41a", fontSize: 16 }}
                prefix={<DollarOutlined />}
                suffix="р."
                formatter={(value) => formatMoney(Number(value))}
              />
            </Card>
          </Col>

          <Col xs={12} sm={12} md={8} lg={8}>
            <Card className="stat-card" size="small">
              <Statistic
                title="Выручка"
                value={factory.revenue}
                precision={0}
                valueStyle={{ color: "#1890ff", fontSize: 16 }}
                prefix={<RiseOutlined />}
                suffix="р."
                formatter={(value) => formatMoney(Number(value))}
              />
            </Card>
          </Col>

          <Col xs={12} sm={12} md={8} lg={8}>
            <Card className="stat-card" size="small">
              <Statistic
                title="Прибыль"
                value={Math.abs(factory.profit)}
                precision={0}
                valueStyle={{
                  color: factory.profit < 0 ? "#ff4d4f" : "#52c41a",
                  fontSize: 16,
                }}
                prefix={
                  factory.profit < 0 ? <FallOutlined /> : <RiseOutlined />
                }
                suffix="р."
                formatter={(value) =>
                  (factory.profit < 0 ? "-" : "") + formatMoney(Number(value))
                }
              />
            </Card>
          </Col>

          <Col xs={12} sm={12} md={8} lg={8}>
            <Card className="stat-card" size="small">
              <Statistic
                title="Прибыль МСФО"
                value={factory.profitMSFO}
                precision={0}
                valueStyle={{ color: "#52c41a", fontSize: 16 }}
                prefix={<RiseOutlined />}
                suffix={
                  <Text style={{ fontSize: 12 }}>
                    р. ({factory.profitMarginMSFO}%)
                  </Text>
                }
                formatter={(value) => formatMoney(Number(value))}
              />
            </Card>
          </Col>

          <Col xs={12} sm={12} md={8} lg={8}>
            <Card className="stat-card" size="small">
              <Statistic
                title="Активы"
                value={factory.assets}
                precision={0}
                valueStyle={{ color: "#1890ff", fontSize: 16 }}
                prefix={<DatabaseOutlined />}
                suffix="р."
                formatter={(value) => formatMoney(Number(value))}
              />
            </Card>
          </Col>

          <Col xs={12} sm={12} md={8} lg={8}>
            <Card className="stat-card" size="small">
              <Statistic
                title="Долги"
                value={factory.debt}
                precision={0}
                valueStyle={{ color: "#ff4d4f", fontSize: 16 }}
                prefix={<FallOutlined />}
                suffix="р."
                formatter={(value) => formatMoney(Number(value))}
              />
            </Card>
          </Col>
        </Row>

        <Divider />

        {/* Структура продаж */}
        <Card size="small">
          <Title level={5} style={{ marginBottom: 12 }}>
            Структура продаж
          </Title>

          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Text>Своей компании:</Text>
                <Text strong>314 788 953 р. (8%)</Text>
              </div>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Text>Своей корпорации:</Text>
                <Text strong>1 271 505 501 р. (34%)</Text>
              </div>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Text>Другим:</Text>
                <Text strong>2 180 352 082 р. (58%)</Text>
              </div>
            </div>
          </Space>
        </Card>

        <Card size="small" style={{ marginTop: 16 }}>
          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Text type="secondary">Убытки прошл. периодов:</Text>
              <Text strong style={{ color: "#ff4d4f" }}>
                {formatMoney(factory.pastLosses)} р.
              </Text>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Text type="secondary">Эффективность:</Text>
              <Space>
                <Progress
                  type="circle"
                  percent={factory.effectiveness}
                  size={50}
                  strokeColor="#52c41a"
                />
              </Space>
            </div>
          </Space>
        </Card>
      </div>
    </div>
  );
}
