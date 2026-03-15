import { Drawer, Button, Input, Select, Form } from "antd";
import { useState, useEffect } from "react";
import axios from "axios";

export default function CreateTeacher({ refresh }) {
  const [open, setOpen] = useState(false);
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/teacher-positions")
      .then((res) => setPositions(res.data));
  }, []);

  const onFinish = async (values) => {
    await axios.post("http://localhost:5000/api/teachers", {
      user: {
        name: values.name,
        email: values.email,
        phoneNumber: values.phone,
        address: values.address,
        role: "TEACHER",
      },

      teacherPositions: [values.position],

      degrees: [],
    });

    setOpen(false);
    refresh();
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Create Teacher
      </Button>

      <Drawer title="Create Teacher" open={open} onClose={() => setOpen(false)}>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="name" label="Name">
            <Input />
          </Form.Item>

          <Form.Item name="email" label="Email">
            <Input />
          </Form.Item>

          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>

          <Form.Item name="address" label="Address">
            <Input />
          </Form.Item>

          <Form.Item name="position" label="Position">
            <Select>
              {positions.map((p) => (
                <Select.Option key={p._id} value={p._id}>
                  {p.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Create
          </Button>
        </Form>
      </Drawer>
    </>
  );
}
