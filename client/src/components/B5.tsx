import axios from "axios";
import { useEffect, useState } from "react";

type Student = {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  created_at: string;
};

export default function B5() {
  const [student, setStudent] = useState<Student | null>(null);
  const id = document.URL;
  async function getStudentById(id: number): Promise<Student | null> {
    try {
      const res = await axios.get(`http://localhost:8080/student/${id}`);
      if (res.data) {
        console.log("Bản ghi tìm thấy:", res.data);
        return res.data;
      } else {
        console.log("Không tìm thấy bản ghi");
        return null;
      }
    } catch (error) {
      console.log("Không tìm thấy bản ghi", error);
      return null;
    }
  }
  useEffect(() => {
    getStudentById(+id.split("/")[3]).then((data) => {
      if (data) setStudent(data);
    });
  }, [id]);

  if (!student) {
    return <div style={{ padding: "20px" }}>Không tìm thấy bản ghi</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Thông tin học sinh</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
        }}
      >
        <div
          key={student.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>{student.student_name}</h3>
          <p>Email: {student.email}</p>
          <p>Địa chỉ: {student.address}</p>
          <p>Số điện thoại: {student.phone}</p>
          <p>Trạng thái: {student.status ? "Đang Học" : "Đã Nghỉ"}</p>
          <p>Ngày thêm: {student.created_at}</p>
        </div>
      </div>
    </div>
  );
}