import axios from "axios";

type Student = {
    id: number;
    student_name: string;
    email: string;
    address: string;
    phone: string;
    status: boolean;
    created_at: string;
};

async function createStudent(student: Student) {
    try {
        const res = await axios.post("http://localhost:8080/student", student);
        console.log("Đã thêm:", res.data);
        return res.data;
    } catch (error) {
        console.error("Lỗi khi thêm sinh viên:", error);
        return null;
    }
}

export default function B6() {
    const handleAdd = async () => {
        const newStudent: Student = {
            id: 6,
            student_name: "Thắng",
            email: "vthang@gmail.com",
            address: "Bắc Ninh",
            phone: "0123456789",
            status: true,
            created_at: new Date().toISOString(),
        };

        await createStudent(newStudent);
    };

    return (
        <div style={{ padding: "20px" }}>
            <button onClick={handleAdd}>Thêm sinh viên</button>
        </div>
    );
}
