import { Drawer, Button, Form, Input } from "antd";
import { useState } from "react";
import axios from "axios";

export default function CreatePosition({ refresh }) {
  const [open, setOpen] = useState(false);

  const onFinish = async (values) => {
    await axios.post("http://localhost:5000/api/teacher-positions", values);

    setOpen(false);
    refresh();
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Create Position
      </Button>

      <Drawer
        title="Create Position"
        open={open}
        onClose={() => setOpen(false)}
      >
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="name" label="Name">
            <Input />
          </Form.Item>

          <Form.Item name="code" label="Code">
            <Input />
          </Form.Item>

          <Form.Item name="des" label="Description">
            <Input />
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Create
          </Button>
        </Form>
      </Drawer>
    </>
  );
}
