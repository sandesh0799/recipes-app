import { Card, Skeleton, Space } from "antd";

function RecipeListSkeleton() {
  return (
    <Card style={{ width: "100%" }}>
      <Skeleton
        active
        paragraph={{ rows: 0 }}
        title={{ width: "60%", style: { marginBottom: 16 } }}
      />
      <Skeleton
        active
        paragraph={{
          rows: 3,
          width: ["50%", "40%", "30%"],
          style: { marginBottom: 12 },
        }}
        title={false}
      />

      <Space wrap size={[8, 8]}>
        {[...Array(3)].map((_, idx) => (
          <Skeleton.Button
            key={idx}
            active
            size="small"
            style={{ width: 60, height: 24, borderRadius: 12 }}
          />
        ))}
      </Space>
    </Card>
  );
}

export default RecipeListSkeleton;
