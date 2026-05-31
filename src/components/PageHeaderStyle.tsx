import { Breadcrumb, Space, Typography } from 'antd';
import { ReactNode } from 'react';

type Props = {
  title: string;
  extra?: ReactNode;
};

function PageHeaderStyle({ title, extra }: Props) {
  return (
    <Space direction="vertical" size={8} style={{ width: '100%', marginBottom: 16 }}>
      <Breadcrumb items={[{ title: 'Home' }, { title }]} />
      <Space align="center" style={{ width: '100%', justifyContent: 'space-between' }}>
        <Typography.Title level={3} style={{ margin: 0 }}>{title}</Typography.Title>
        {extra}
      </Space>
    </Space>
  );
}

export default PageHeaderStyle;
