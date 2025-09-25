import React, { useMemo } from "react";
import { Card, Row, Col, Space, Typography } from "antd";
import {
  ClockCircleOutlined,
  UserOutlined,
  StarOutlined,
} from "@ant-design/icons";

const { Text } = Typography;

const RecipeStats = React.memo(({ recipe }) => {
  const stats = useMemo(
    () => [
      {
        icon: <ClockCircleOutlined style={{ color: "#1890ff" }} />,
        label: "Prep",
        value: recipe.prepTimeMinutes ? `${recipe.prepTimeMinutes}m` : "N/A",
      },
      {
        icon: <ClockCircleOutlined style={{ color: "#52c41a" }} />,
        label: "Cook",
        value: recipe.cookTimeMinutes ? `${recipe.cookTimeMinutes}m` : "N/A",
      },
      {
        icon: <UserOutlined style={{ color: "#fa8c16" }} />,
        label: "Serves",
        value: recipe.servings || "N/A",
      },
      {
        icon: <StarOutlined style={{ color: "#fadb14" }} />,
        label: "Rating",
        value: recipe.rating ? `${recipe.rating}` : "N/A",
      },
    ],
    [recipe]
  );

  return (
    <Row gutter={[12, 12]} style={{ marginBottom: 24 }}>
      {stats.map((stat, index) => (
        <Col span={6} key={index}>
          <Card
            size="small"
            hoverable
            style={{
              textAlign: "center",
              borderRadius: "8px",
              transition: "all 0.2s ease",
            }}
          >
            <Space direction="vertical" size={2}>
              <div style={{ fontSize: "18px" }}>{stat.icon}</div>
              <Text strong style={{ fontSize: "14px" }}>
                {stat.value}
              </Text>
              <Text type="secondary" style={{ fontSize: "11px" }}>
                {stat.label}
              </Text>
            </Space>
          </Card>
        </Col>
      ))}
    </Row>
  );
});

export default RecipeStats;
