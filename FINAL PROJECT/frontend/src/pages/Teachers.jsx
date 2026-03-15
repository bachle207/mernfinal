import { Table, Button } from "antd";
import { useEffect, useState } from "react";
import axios from "axios";
import CreateTeacherDrawer from "../components/CreateTeacherDrawer";
import TeacherProfileDrawer from "../pages/TeacherProfileDrawer";
import "./Teacher.css";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [pageSize, setPageSize] = useState(5);
  const [total, setTotal] = useState(0);

  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [openProfile, setOpenProfile] = useState(false);

  const getTeachers = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/teachers?page=${page}&limit=${pageSize}`,
    );

    setTeachers(res.data.data);
    setTotal(res.data.total);
  };

  const openTeacherProfile = async (id) => {
    const res = await axios.get(`http://localhost:5000/api/teachers/${id}`);

    setSelectedTeacher(res.data);
    setOpenProfile(true);
  };

  useEffect(() => {
    getTeachers();
  }, [page, pageSize]);

  const columns = [
    { title: "Code", dataIndex: "code" },

    { title: "Name", render: (t) => t.userId?.name },

    { title: "Email", render: (t) => t.userId?.email },

    { title: "Phone", render: (t) => t.userId?.phoneNumber },

    { title: "Address", render: (t) => t.userId?.address },

    {
      title: "Position",
      render: (t) => t.teacherPositions?.map((p) => p.name).join(", "),
    },
  ];

  return (
    <div className="page-container">
      <h2 className="page-title">Teacher List</h2>

      <Button
        className="create-btn"
        type="primary"
        onClick={() => setOpen(true)}
      >
        Create Teacher
      </Button>

      <CreateTeacherDrawer
        open={open}
        onClose={() => setOpen(false)}
        refresh={getTeachers}
      />

      <div className="table-container">
        <Table
          rowKey="_id"
          columns={columns}
          dataSource={teachers}
          pagination={{
            current: page,
            pageSize: pageSize,
            showSizeChanger: true,
            pageSizeOptions: ["5", "10", "20"],
            onChange: (p, size) => {
              setPage(p);
              setPageSize(size);
            },
          }}
          onRow={(record) => ({
            onClick: () => openTeacherProfile(record._id),
          })}
        />
      </div>

      <TeacherProfileDrawer
        open={openProfile}
        onClose={() => setOpenProfile(false)}
        teacher={selectedTeacher}
        refresh={getTeachers}
      />
    </div>
  );
}
