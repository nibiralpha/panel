// src/app/Components/LoginComponent/LoginForm.Component.tsx
'use client';

import React from 'react';
import { Form, Input, Button, Checkbox, Card, Typography, Space } from 'antd';
import { UserOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
import { LoginData, loginUser } from '@Services/Login/index';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/src/redux/store';
import { setLoginData } from '@/src/redux/LoginSlice';
import { log } from 'console';

const { Title, Text, Link } = Typography;

export default function LoginFormComponent() {
  const dispatch = useDispatch<AppDispatch>();
  const [form] = Form.useForm();

  const loading = useSelector((state: RootState) => state.LoginSlice.loading);

  const onFinish = async (values: LoginData) => {
    dispatch(setLoginData(values))

    try {
      await dispatch(loginUser(values));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      padding: '20px'
    }}>
      <Card
        style={{
          width: '100%',
          maxWidth: 400,
          borderRadius: 8,
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Space orientation="vertical" size={4}>
            <Title level={3} style={{ margin: 0 }}>Welcome Back</Title>
            <Text type="secondary">Please enter your details to sign in</Text>
          </Space>
        </div>

        <Form
          form={form}
          name="login_form"
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          requiredMark={false}
        >
          <Form.Item
            name="userName"
            label="Username"
            rules={[{ required: true, message: 'Please enter your username!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Username" size="large" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Please enter your password!' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Password" size="large" />
          </Form.Item>

          {/* <Form.Item style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Remember me</Checkbox>
              </Form.Item>
              <Link href="#forgot">Forgot password?</Link>
            </div>
          </Form.Item> */}

          <Form.Item style={{ marginBottom: 16 }}>
            <Button loading={loading} type="primary" htmlType="submit" icon={<LoginOutlined />} size="large" block>
              Sign In
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
