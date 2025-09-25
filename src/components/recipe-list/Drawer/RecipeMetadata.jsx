import React from "react";
import { Card, Space, Tag } from "antd";
import { GlobalOutlined, CalendarOutlined } from "@ant-design/icons";

const RecipeMetadata = React.memo(({ recipe }) => {
  const hasMetadata = recipe.cuisine || recipe.mealType?.length;

  if (!hasMetadata) return null;

  return (
    <Card style={{ borderRadius: "12px" }}>
      <Space wrap size="middle">
        {recipe.cuisine && (
          <Tag
            color="green"
            style={{ padding: "6px 12px", borderRadius: "16px" }}
          >
            <GlobalOutlined style={{ marginRight: 4 }} />
            {recipe.cuisine}
          </Tag>
        )}
        {recipe.tags?.map((t, idx) => (
          <Tag
            key={idx}
            color="orange"
            style={{ padding: "6px 12px", borderRadius: "16px" }}
          >
            <CalendarOutlined style={{ marginRight: 4 }} />
            {t}
          </Tag>
        ))}
      </Space>
    </Card>
  );
});

export default RecipeMetadata;
