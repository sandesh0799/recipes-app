import React from "react";
import { Card, Typography, Space, Tag, Avatar, Divider } from "antd";
import { UnorderedListOutlined } from "@ant-design/icons";

const { Paragraph, Text } = Typography;

const InstructionsList = React.memo(({ instructions }) => {
  if (!instructions?.length) {
    return (
      <Card style={{ marginBottom: 20, textAlign: "center", padding: "20px" }}>
        <Text type="secondary">No instructions available</Text>
      </Card>
    );
  }

  return (
    <Card
      style={{ marginBottom: 20, borderRadius: "12px" }}
      title={
        <Space>
          <UnorderedListOutlined style={{ color: "#52c41a" }} />
          <span>Instructions</span>
          <Tag color="green">{instructions.length} steps</Tag>
        </Space>
      }
    >
      {instructions.map((step, idx) => (
        <div key={idx}>
          <div
            style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}
          >
            <Avatar
              size="small"
              style={{
                backgroundColor: "#1890ff",
                minWidth: "24px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {idx + 1}
            </Avatar>
            <Paragraph
              style={{
                flex: 1,
                margin: 0,
                lineHeight: "1.6",
                fontSize: "14px",
              }}
            >
              {step}
            </Paragraph>
          </div>
          {idx < instructions.length - 1 && (
            <Divider
              style={{ margin: "16px 0 16px 40px", borderColor: "#f0f0f0" }}
            />
          )}
        </div>
      ))}
    </Card>
  );
});

export default InstructionsList;
