import { Typography } from "antd";

const { Title, Paragraph } = Typography;

function About() {
  return (
    <div style={{ padding: "24px" }}>
      <Title level={2}>About Us</Title>
      <Paragraph>
        Welcome to RecipeFinder! We help you discover delicious and simple
        recipes from around the web. Whether you're a seasoned chef or a
        beginner, there's something here for everyone.
      </Paragraph>
      <Paragraph>
        This app is built using React, Ant Design, and data from DummyJSON.
      </Paragraph>
    </div>
  );
}

export default About;
