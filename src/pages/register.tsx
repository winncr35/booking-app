// Cần cài: npm install antd axios
import React from "react";
import { Form, Input, Button } from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";
type FieldType = {
    username?: string;
    password?: string;
    remember?: string;
};

const RegisterPage = () => {
    const navigate = useNavigate();
    const onFinish = async (values: FieldType) => {
        try {
            const res = await axios.post("http://localhost:8080/api/users", values);
            console.log("Created user:", res.data);
            alert("Tạo người dùng thành công!");
            navigate("/");
        } catch (err) {
            console.error(err);
            alert("Có lỗi xảy ra!");
        }

    };

    return (
        <div style={{ maxWidth: 300, margin: "50px auto" }}>
            <h1>Register</h1>
            <Form layout="vertical" onFinish={onFinish}>
                <Form.Item label="Name" name="name" rules={[{ required: true }]}>
                    <Input placeholder="Name" />
                </Form.Item>

                <Form.Item label="Email" name="email" rules={[{ required: true }]}>
                    <Input type="email" placeholder="Email" />
                </Form.Item>

                <Form.Item label="Address" name="address" rules={[{ required: true }]}>
                    <Input placeholder="Address" />
                </Form.Item>

                <Button type="primary" htmlType="submit" block>
                    Register
                </Button>
            </Form>
        </div>
    );
};

export default RegisterPage;
