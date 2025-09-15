import { useEffect, useState } from "react";

type student = {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  created_at: string;
};
export default function B4() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/student")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Danh sách học sinh</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
        }}
      >
        {products.map((item: student) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{item.student_name}</h3>
            <p>Email: {item.email}</p>
            <p>Địa chỉ: {item.address}</p>
            <p>Số điện thoại: {item.phone}</p>
            <p>Trạng thái: {item.status ? "Đang Học" : "Đã Nghỉ"}</p>
            <p>Ngày thêm: {item.created_at}</p>
          </div>
        ))}
      </div>
    </div>
  );
}