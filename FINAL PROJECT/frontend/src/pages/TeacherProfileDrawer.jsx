import { Drawer, Form, Input, Button } from "antd";
import { useState, useEffect } from "react";
import axios from "axios";

export default function TeacherProfileDrawer({
  open,
  onClose,
  teacher,
  refresh,
}) {
  const [form] = Form.useForm();
  const [degrees, setDegrees] = useState([]);

  useEffect(() => {
    if (teacher) {
      form.setFieldsValue({
        name: teacher?.userId?.name,
        email: teacher?.userId?.email,
        phone: teacher?.userId?.phoneNumber,
        address: teacher?.userId?.address,
      });

      setDegrees(teacher.degrees || []);
    }
  }, [teacher, form]);

  const onFinish = async (values) => {
    try {
      await axios.put(`http://localhost:5000/api/teachers/${teacher._id}`, {
        user: {
          name: values.name,
          email: values.email,
          phoneNumber: values.phone,
          address: values.address,
        },

        teacherPositions: teacher.teacherPositions?.map((p) => p._id) || [],
        degrees: degrees || [],
      });

      refresh();
      onClose();
    } catch (err) {
      console.error(err);
    }
  };
  const deleteTeacher = async () => {
    if (!teacher?._id) return;

    if (!window.confirm("Bạn có chắc muốn xoá giáo viên này?")) return;

    await axios.delete(`http://localhost:5000/api/teachers/${teacher._id}`);

    refresh();
    onClose();
  };

  return (
    <Drawer title="Hồ sơ giáo viên" open={open} onClose={onClose} width={700}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="name" label="Tên">
          <Input />
        </Form.Item>

        <Form.Item name="email" label="Email">
          <Input />
        </Form.Item>

        <Form.Item name="phone" label="SĐT">
          <Input />
        </Form.Item>

        <Form.Item name="address" label="Địa chỉ">
          <Input />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Cập nhật
        </Button>

        <Button danger onClick={deleteTeacher}>
          Xoá giáo viên
        </Button>
      </Form>
    </Drawer>
  );
}
