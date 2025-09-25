import React, { useMemo } from "react";
import { Drawer, Spin, Typography, Avatar, Space, Tag } from "antd";
import { FileImageOutlined } from "@ant-design/icons";

import RecipeStats from "./RecipeStats";
import IngredientsList from "./IngredientsList";
import InstructionsList from "./InstructionsList";
import RecipeMetadata from "./RecipeMetadata";

const { Title, Text } = Typography;

function RecipeDetailDrawer({ open, onClose, loading, recipe }) {
  const drawerContent = useMemo(() => {
    if (loading) {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "300px",
            textAlign: "center",
          }}
        >
          <Spin size="large" />
          <Text type="secondary" style={{ marginTop: 16, fontSize: "16px" }}>
            Loading delicious recipe details...
          </Text>
        </div>
      );
    }

    if (!recipe) {
      return (
        <div style={{ textAlign: "center", paddingTop: "60px" }}>
          <Avatar
            size={64}
            style={{ backgroundColor: "#f0f0f0", color: "#999" }}
          >
            <FileImageOutlined />
          </Avatar>
          <Title level={4} type="secondary" style={{ marginTop: 16 }}>
            Recipe not found
          </Title>
          <Text type="secondary">Please try selecting another recipe.</Text>
        </div>
      );
    }

    return (
      <div style={{ paddingBottom: "24px" }}>
        <RecipeStats recipe={recipe} />
        <IngredientsList ingredients={recipe.ingredients} />
        <InstructionsList instructions={recipe.instructions} />
        <RecipeMetadata recipe={recipe} />
      </div>
    );
  }, [loading, recipe]);

  return (
    <Drawer
      title={
        <Space>
          <span style={{ fontSize: "18px", fontWeight: "600" }}>
            {recipe?.name || "Recipe Details"}
          </span>
          {recipe?.tags?.[0] && (
            <Tag color="blue" style={{ borderRadius: "12px" }}>
              {recipe.tags[0]}
            </Tag>
          )}
        </Space>
      }
      placement="right"
      width={Math.min(window.innerWidth * 0.9, 680)}
      onClose={onClose}
      open={open}
      maskClosable
    >
      {drawerContent}
    </Drawer>
  );
}

export default RecipeDetailDrawer;
