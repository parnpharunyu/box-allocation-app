import { Button, Col, Form, Input, Row, Select, Space } from 'antd';
import { SearchOrderForm } from '../../../models/allocation';

type Props = {
  onSearch: (value: SearchOrderForm) => void;
  onReset: () => void;
};

const searchOptions = [
  { label: 'Order ID', value: 'orderId' },
  { label: 'Sub Order ID', value: 'subOrderId' },
  { label: 'Item ID', value: 'itemId' },
  { label: 'Customer ID', value: 'customerId' },
  { label: 'Warehouse ID', value: 'warehouseId' },
  { label: 'Supplier ID', value: 'supplierId' },
  { label: 'Type', value: 'type' },
];

function OrderSearchForm({ onSearch, onReset }: Props) {
  const [form] = Form.useForm<SearchOrderForm>();

  const resetForm = () => {
    form.resetFields();
    onReset();
  };

  return (
    <Form form={form} colon={false} onFinish={onSearch} initialValues={{ searchOption: 'orderId' }}>
      <Row gutter={[16, 0]} justify="space-between">
        <Col xs={24} lg={14} xl={12}>
          <Form.Item label="Search">
            <Space.Compact block>
              <Form.Item name="searchOption" noStyle>
                <Select style={{ width: 180 }} options={searchOptions} />
              </Form.Item>
              <Form.Item name="searchText" noStyle>
                <Input placeholder="Search order, customer, item..." allowClear />
              </Form.Item>
            </Space.Compact>
          </Form.Item>
        </Col>
        <Col>
          <Space>
            <Button onClick={resetForm}>Reset</Button>
            <Button type="primary" htmlType="submit">Search</Button>
          </Space>
        </Col>
      </Row>
    </Form>
  );
}

export default OrderSearchForm;
