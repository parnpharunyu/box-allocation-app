import { Card } from 'antd';
import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

function ContentStyle({ children }: Props) {
  return <Card style={{ borderRadius: 10 }}>{children}</Card>;
}

export default ContentStyle;
