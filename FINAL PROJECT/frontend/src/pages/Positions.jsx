import { Table, Button } from "antd";
import { useEffect, useState } from "react";
import axios from "axios";
import CreatePosition from "../components/CreatePosition";
import "./Position.css";

export default function Positions() {
  const [positions, setPositions] = useState([]);
  const [open, setOpen] = useState(false);

  const getPositions = async () => {
    const res = await axios.get("http://localhost:5000/api/teacher-positions");

    setPositions(res.data);
  };

  useEffect(() => {
    getPositions();
  }, []);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
    },

    {
      title: "Code",
      dataIndex: "code",
    },

    {
      title: "Description",
      dataIndex: "des",
    },
  ];

  return (
    <div className="page-container">
      <h2 className="page-title">Teacher Positions</h2>

      <CreatePosition
        open={open}
        onClose={() => setOpen(false)}
        refresh={getPositions}
      />

      <div className="table-container">
        <Table rowKey="_id" columns={columns} dataSource={positions} />
      </div>
    </div>
  );
}
