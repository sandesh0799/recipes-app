import { Card, Col, Rate, Row, Space, Tag, Typography } from "antd";
import axios from "axios";
import React, { useState } from "react";
import RecipeDetailDrawer from "./Drawer/RecipeDetailDrawer";

const { Title, Text } = Typography;

function RecipeList({ recipeData }) {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fullData, setFullData] = useState(null);

  const showDrawer = async () => {
    setDrawerVisible(true);
    setLoading(true);

    try {
      const res = await axios.get(`https://dummyjson.com/recipes/${recipeData.id}`);
      setFullData(res.data);
    } catch (err) {
      console.error("Failed to fetch recipe:", err);
    } finally {
      setLoading(false);
    }
  };

  const closeDrawer = () => {
    setDrawerVisible(false);
    setFullData(null);
  };

  return (
    <>
      <Card
        hoverable
        style={{ width: "100%", cursor: "pointer" }}
        onClick={showDrawer}
        cover={
          <img
            draggable={false}
            alt={recipeData?.name}
            src={recipeData?.image}
            style={{ objectFit: "cover", height: 200, width: "100%" }}
            loading="lazy"
          />
        }
        key={recipeData?.id}
      >
        <Title level={4}>{recipeData?.name}</Title>

        <Row gutter={[16, 8]}>
          <Col span={12}>
            <Text strong>Prep Time:</Text> {recipeData?.prepTimeMinutes} mins
          </Col>
          <Col span={12}>
            <Text strong>Cook Time:</Text> {recipeData?.cookTimeMinutes} mins
          </Col>
          <Col span={12}>
            <Text strong>Servings:</Text> {recipeData?.servings}
          </Col>
          <Col span={12}>
            <Text strong>Difficulty:</Text> {recipeData?.difficulty}
          </Col>
          <Col span={12}>
            <Text strong>Calories:</Text> {recipeData?.caloriesPerServing} kcal
          </Col>
          <Col span={24}>
            <Space align="center">
              <Text strong>Rating:</Text>
              <Rate
                allowHalf
                disabled
                defaultValue={recipeData?.rating || 0}
                style={{ fontSize: 14 }}
              />
              <Text>({recipeData?.reviewCount})</Text>
            </Space>
          </Col>
        </Row>

        <Space wrap size={[8, 8]} style={{ marginTop: 12 }}>
          {recipeData?.tags?.map((t) => (
            <Tag key={t} bordered={false} color="processing">
              {t}
            </Tag>
          ))}
        </Space>
      </Card>

      <RecipeDetailDrawer
        open={drawerVisible}
        onClose={closeDrawer}
        loading={loading}
        recipe={fullData}
      />
    </>
  );
}

export default React.memo(RecipeList);
