import { Layout } from 'antd';
import { ReactNode } from 'react';
import './LayoutMain.css';

type Props = {
  children: ReactNode;
};

function LayoutMain({ children }: Props) {
  return (
    <Layout className="layout-main">
      <Layout.Header className="layout-main-header">
        <div>
          <div className="layout-main-title">Box Allocation</div>
        </div>
      </Layout.Header>
      <Layout.Content className="layout-main-content">{children}</Layout.Content>
    </Layout>
  );
}

export default LayoutMain;
