import React, { useState } from 'react';
import { AppstoreOutlined, MailOutlined, } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';
import {
    Link
} from "react-router";
type MenuItem = Required<MenuProps>['items'][number];

const Header = () => {


    const [current, setCurrent] = useState('mail');


    const items: MenuItem[] = [
        {
            label: <Link to="/">Home</Link>,
            key: 'mail',
            icon: <MailOutlined />,
        },
        {
            label: <Link to="/users"> User</Link>,
            key: 'app',
            icon: <AppstoreOutlined />,

        },
    ];

    const onClick: MenuProps['onClick'] = (e) => {
        console.log('click ', e);
        setCurrent(e.key);
    };
    return (
        <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} />
    )
}

export default Header
