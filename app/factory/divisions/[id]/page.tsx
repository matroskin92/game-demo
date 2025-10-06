"use client";

import {
  Card,
  Space,
  Typography,
  Progress,
  Slider,
  Button,
  Tabs,
  Tag,
} from "antd";
import {
  ArrowLeftOutlined,
  TeamOutlined,
  ToolOutlined,
  TrophyOutlined,
  FireOutlined,
  DollarOutlined,
} from "@ant-design/icons";
import { useFactoryStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { use } from "react";

const { Text, Title } = Typography;

export default function DivisionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const divisionId = parseInt(resolvedParams.id);
  const divisions = useFactoryStore((state) => state.divisions);
  const updateDivisionEmployees = useFactoryStore(
    (state) => state.updateDivisionEmployees
  );
  const router = useRouter();

  const division = divisions.find((d) => d.id === divisionId);

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("ru-RU").format(num);
  };

  if (!division) {
    return (
      <div style={{ padding: 16 }}>
        <Text>Подразделение не найдено</Text>
      </div>
    );
  }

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
        {/* Кнопка назад */}
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => router.push("/factory/divisions")}
          style={{ marginBottom: 16 }}
        >
          Назад к списку
        </Button>

        {/* Заголовок */}
        <Card
          size="small"
          style={{
            marginBottom: 16,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          }}
        >
          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 48 }}>{division.product.icon}</div>
              <Space direction="vertical" size={0}>
                <Text strong style={{ color: "white", fontSize: 16 }}>
                  {division.type}
                </Text>
                <Text style={{ color: "rgba(255,255,255,0.85)", fontSize: 13 }}>
                  #{division.id}
                </Text>
                <Tag
                  icon={<TrophyOutlined />}
                  color="gold"
                  style={{ marginTop: 4 }}
                >
                  Уровень {division.level}
                </Tag>
              </Space>
            </div>
          </Space>
        </Card>

        {/* Сотрудники */}
        <Card size="small" style={{ marginBottom: 12 }}>
          <Space direction="vertical" size={12} style={{ width: "100%" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Space size={4}>
                <TeamOutlined style={{ fontSize: 16, color: "#1890ff" }} />
                <Text strong style={{ fontSize: 14 }}>
                  Сотрудники:
                </Text>
              </Space>
              <Text strong style={{ fontSize: 16 }}>
                {formatNumber(division.employees)}
              </Text>
            </div>

            <Slider
              min={0}
              max={division.requiredEmployees * 1.5}
              step={100}
              value={division.employees}
              onChange={(value) => updateDivisionEmployees(division.id, value)}
              marks={{
                [division.requiredEmployees]: {
                  label: "✓",
                  style: { color: "#52c41a", fontSize: 16 },
                },
              }}
              tooltip={{
                formatter: (value) => formatNumber(value || 0),
              }}
            />

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                Требуется: {formatNumber(division.requiredEmployees)}
              </Text>
              <Text style={{ fontSize: 12 }}>
                Загрузка: <Text strong>{division.staffLoad}%</Text>
              </Text>
            </div>
          </Space>
        </Card>

        {/* Оборудование */}
        <Card size="small" style={{ marginBottom: 12 }}>
          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Space size={4}>
                <ToolOutlined style={{ fontSize: 16 }} />
                <Text strong>Оборудование:</Text>
              </Space>
              <Text strong style={{ fontSize: 15 }}>
                {formatNumber(division.equipment)}
              </Text>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <Text type="secondary" style={{ fontSize: 11 }}>
                  Износ оборудования
                </Text>
                <Text style={{ fontSize: 11 }}>{division.equipmentWear}%</Text>
              </div>
              <Progress
                percent={division.equipmentWear}
                status="exception"
                strokeColor="#ff4d4f"
              />
            </div>
          </Space>
        </Card>

        {/* Зарплата персонала */}
        <Card size="small" style={{ marginBottom: 12 }}>
          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Space size={4}>
                <DollarOutlined style={{ fontSize: 16, color: "#52c41a" }} />
                <Text strong>Зарплата персонала:</Text>
              </Space>
              <Text strong style={{ fontSize: 15, color: "#52c41a" }}>
                {formatNumber(division.salary)} р.
              </Text>
            </div>
          </Space>
        </Card>

        {/* Квалификация */}
        <Card size="small" style={{ marginBottom: 12 }}>
          <Space direction="vertical" size={10} style={{ width: "100%" }}>
            <Title level={5} style={{ margin: 0 }}>
              Квалификация персонала
            </Title>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                padding: 12,
                background: "#fafafa",
                borderRadius: 4,
              }}
            >
              <Space direction="vertical" size={0}>
                <Text type="secondary" style={{ fontSize: 11 }}>
                  Квалиф. персонала:
                </Text>
                <Text strong style={{ fontSize: 14 }}>
                  {division.currentQualification}
                </Text>
              </Space>

              <Space direction="vertical" size={0}>
                <Text type="secondary" style={{ fontSize: 11 }}>
                  Треб. квалификация:
                </Text>
                <Text strong style={{ fontSize: 14 }}>
                  {division.requiredQualification}
                </Text>
              </Space>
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
                  Обучение:
                </Text>
                <Text style={{ fontSize: 12 }}>
                  {division.training.progress}%
                </Text>
              </div>
              <Progress
                percent={division.training.progress}
                strokeColor="#1890ff"
              />
            </div>

            {division.training.cost === 0 ? (
              <div
                style={{
                  padding: 8,
                  background: "#f6ffed",
                  borderRadius: 4,
                  textAlign: "center",
                }}
              >
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Стоимость обучения: 0 р.
                </Text>
              </div>
            ) : (
              <Button type="primary" block>
                Обучить персонал ({formatNumber(division.training.cost)} р.)
              </Button>
            )}
          </Space>
        </Card>

        {/* Общая эффективность */}
        <Card size="small" style={{ marginBottom: 12 }}>
          <Space direction="vertical" size={10} style={{ width: "100%" }}>
            <Title level={5} style={{ margin: 0 }}>
              Эффективность
            </Title>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Загрузка персонала
                </Text>
              </div>
              <Progress
                percent={division.staffLoad}
                strokeColor={division.staffLoad === 100 ? "#52c41a" : "#faad14"}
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
                  Общая эффективность
                </Text>
              </div>
              <Progress percent={85} strokeColor="#52c41a" />
            </div>
          </Space>
        </Card>

        {/* Схема производства */}
        <Card size="small">
          <Title level={5} style={{ marginBottom: 12 }}>
            Схема производства
          </Title>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 16,
              background: "#f0f5ff",
              borderRadius: 8,
              marginBottom: 12,
            }}
          >
            <div style={{ fontSize: 48 }}>{division.product.icon}</div>
            <Space direction="vertical" size={0} style={{ marginLeft: 12 }}>
              <Text strong style={{ fontSize: 16 }}>
                {division.product.name}
              </Text>
              <Space size={4}>
                <FireOutlined style={{ color: "#ff4d4f" }} />
                <Text type="secondary">Качество: {division.quality}</Text>
              </Space>
            </Space>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 8,
            }}
          >
            <div
              style={{
                padding: 8,
                background: "#fafafa",
                borderRadius: 4,
                textAlign: "center",
              }}
            >
              <Text type="secondary" style={{ fontSize: 11 }}>
                Производство
              </Text>
              <br />
              <Text strong style={{ fontSize: 14 }}>
                {formatNumber(division.output)}
              </Text>
            </div>

            <div
              style={{
                padding: 8,
                background: "#fafafa",
                borderRadius: 4,
                textAlign: "center",
              }}
            >
              <Text type="secondary" style={{ fontSize: 11 }}>
                Себестоимость
              </Text>
              <br />
              <Text strong style={{ fontSize: 14, color: "#fa8c16" }}>
                {division.cost} р.
              </Text>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
