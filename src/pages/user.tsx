import React, { useEffect, useState } from "react";
import { Table, message } from 'antd';
import type { TableProps } from 'antd';
import axios from "axios";

type DataType = {
    id: string;
    name: string;
    email: string;
    address: string;

}
const UserPage = () => {

    const [data, setData] = useState<DataType[]>([]);

    const fetchUsers = async () => {
        try {
            const res = await axios.get("http://localhost:8080/api/users");
            console.log("Fetched users:", res);
            setData(res.data.data);
        } catch (err) {
            console.error(err);
            message.error("Không lấy được dữ liệu người dùng");

        };
    };
    useEffect(() => {
        fetchUsers();
    }, []);

    const columns: TableProps<DataType>['columns'] = [
        {
            title: 'id',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            render: (text) => <a>{text}</a>,
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Address',
            dataIndex: 'address',
            key: 'address',
        },


    ];

    return (
        <div>
            <Table<DataType> columns={columns} dataSource={data} rowKey="id" />
        </div>
    )
}

export default UserPage;

