import { Typography, Form, Input, Button } from "antd";

const { Title, Paragraph } = Typography;

function Contact() {
  const [form] = Form.useForm();

  const handleSubmit = (values) => {
    console.log("Contact Form Submitted:", values);
    form.resetFields();
  };

  return (
    <div style={{ padding: "24px" }}>
      <Title level={2}>Contact Us</Title>
      <Paragraph>
        Have questions or feedback? We'd love to hear from you!
      </Paragraph>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        style={{ maxWidth: 600 }}
      >
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: "Please enter your name" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Please enter your email" },
            { type: "email", message: "Please enter a valid email" },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="message"
          label="Message"
          rules={[{ required: true, message: "Please enter a message" }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Send Message
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

export default Contact;
