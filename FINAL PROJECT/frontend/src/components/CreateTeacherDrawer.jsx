import {
  Drawer,
  Form,
  Input,
  DatePicker,
  Select,
  Button,
  Row,
  Col,
  Upload,
  Avatar,
  Space,
  Checkbox,
  message,
} from "antd";

import { UploadOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";
import axios from "axios";

export default function CreateTeacherDrawer({ open, onClose, refresh }) {
  const [form] = Form.useForm();
  const [positions, setPositions] = useState([]);
  const [degrees, setDegrees] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/teacher-positions")
      .then((res) => setPositions(res.data));
  }, []);

  const addDegree = () => {
    setDegrees([
      ...degrees,
      {
        type: "",
        school: "",
        major: "",
        year: "",
        isGraduated: false,
      },
    ]);
  };

  const removeDegree = (index) => {
    const newDegrees = [...degrees];
    newDegrees.splice(index, 1);
    setDegrees(newDegrees);
  };

  const handleDegreeChange = (index, field, value) => {
    const newDegrees = [...degrees];
    newDegrees[index][field] = value;
    setDegrees(newDegrees);
  };

  const onFinish = async (values) => {
    try {
      await axios.post("http://localhost:5000/api/teachers", {
        user: {
          name: values.name,
          email: values.email,
          phoneNumber: values.phone,
          address: values.address,
          cccd: values.cccd,
          dob: values.dob ? values.dob.toISOString() : null,
          role: "TEACHER",
        },
        teacherPositions: values.position || [],
        degrees: degrees || [],
      });

      message.success("Tạo giáo viên thành công");

      refresh();
      onClose();
    } catch (error) {
      message.error(error.response?.data?.message || "Có lỗi xảy ra");
    }
  };

  return (
    <Drawer
      title="Tạo thông tin giáo viên"
      size="large"
      open={open}
      onClose={onClose}
    >
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Row gutter={20}>
          {/* Avatar */}

          <Col span={6}>
            <Avatar size={120} />
            <Upload>
              <Button icon={<UploadOutlined />}>Upload</Button>
            </Upload>
          </Col>

          <Col span={18}>
            <h3>Thông tin cá nhân</h3>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="name"
                  label="Họ và tên"
                  rules={[{ required: true }]}
                >
                  <Input />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="dob" label="Ngày sinh">
                  <DatePicker style={{ width: "100%" }} />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="phone" label="Số điện thoại">
                  <Input />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="email" label="Email">
                  <Input />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="cccd" label="Số CCCD">
                  <Input />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="address" label="Địa chỉ">
                  <Input />
                </Form.Item>
              </Col>
            </Row>
          </Col>
        </Row>

        <h3>Thông tin công tác</h3>

        <Form.Item name="position" label="Vị trí công tác">
          <Select mode="multiple">
            {positions.map((p) => (
              <Select.Option key={p._id} value={p._id}>
                {p.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <h3>Học vị</h3>

        <Button type="dashed" onClick={addDegree} style={{ marginBottom: 10 }}>
          Thêm
        </Button>

        {degrees.map((d, index) => (
          <Row gutter={10} key={index}>
            <Col span={4}>
              <Select
                placeholder="Bậc"
                onChange={(v) => handleDegreeChange(index, "type", v)}
              >
                <Select.Option value="CuNhan">Cử nhân</Select.Option>
                <Select.Option value="ThacSi">Thạc sĩ</Select.Option>
                <Select.Option value="TienSi">Tiến sĩ</Select.Option>
              </Select>
            </Col>

            <Col span={6}>
              <Input
                placeholder="Trường"
                onChange={(e) =>
                  handleDegreeChange(index, "school", e.target.value)
                }
              />
            </Col>

            <Col span={5}>
              <Input
                placeholder="Chuyên ngành"
                onChange={(e) =>
                  handleDegreeChange(index, "major", e.target.value)
                }
              />
            </Col>

            <Col span={3}>
              <Input
                placeholder="Năm"
                onChange={(e) =>
                  handleDegreeChange(index, "year", e.target.value)
                }
              />
            </Col>

            <Col span={4}>
              <Checkbox
                onChange={(e) =>
                  handleDegreeChange(index, "isGraduated", e.target.checked)
                }
              >
                Hoàn thành
              </Checkbox>
            </Col>

            <Col span={2}>
              <Button
                icon={<DeleteOutlined />}
                onClick={() => removeDegree(index)}
              />
            </Col>
          </Row>
        ))}

        <br />

        <Space>
          <Button type="primary" htmlType="submit">
            Lưu
          </Button>

          <Button onClick={onClose}>Hủy</Button>
        </Space>
      </Form>
    </Drawer>
  );
}
