import React from "react";
import { Card, Typography, Space, Tag } from "antd";
import { AppstoreOutlined } from "@ant-design/icons";

const { Text } = Typography;

const IngredientsList = React.memo(({ ingredients }) => {
  if (!ingredients?.length) {
    return (
      <Card style={{ marginBottom: 20, textAlign: "center", padding: "20px" }}>
        <Text type="secondary">No ingredients available</Text>
      </Card>
    );
  }

  return (
    <Card
      style={{ marginBottom: 20, borderRadius: "12px" }}
      title={
        <Space>
          <AppstoreOutlined style={{ color: "#1890ff" }} />
          <span>Ingredients</span>
          <Tag color="blue">{ingredients.length}</Tag>
        </Space>
      }
    >
      <div style={{ display: "grid", gap: "8px" }}>
        {ingredients.map((item, idx) => (
          <div
            key={idx}
            style={{
              padding: "12px 16px",
              backgroundColor: "#fafafa",
              borderRadius: "8px",
              borderLeft: "4px solid #1890ff",
              transition: "all 0.2s ease",
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#f0f8ff";
              e.target.style.transform = "translateX(4px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#fafafa";
              e.target.style.transform = "translateX(0)";
            }}
          >
            <Text>{item}</Text>
          </div>
        ))}
      </div>
    </Card>
  );
});

export default IngredientsList;
