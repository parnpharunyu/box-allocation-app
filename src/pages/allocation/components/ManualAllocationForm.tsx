import { Button, Col, Form, InputNumber, Row, Select, Space, Typography } from 'antd';
import { ManualAllocationForm as ManualAllocationFormType, OrderItem, StockItem } from '../../../models/allocation';

const DEFAULT_WAREHOUSE_OPTION = 'WH-000';
const DEFAULT_SUPPLIER_OPTION = 'SP-000';
const MAX_MANUAL_ALLOCATE_QUANTITY = 100;

const getUniqueOptions = (values: string[]) => {
  const uniqueValues = Array.from(new Set(values));

  return uniqueValues.map((value) => {
    return {
      label: value,
      value,
    };
  });
};

type Props = {
  selectedOrder?: OrderItem;
  stocks: StockItem[];
  onAllocate: (value: ManualAllocationFormType) => void;
};

function ManualAllocationForm({ selectedOrder, stocks, onAllocate }: Props) {
  const [form] = Form.useForm<ManualAllocationFormType>();

  const warehouseOptions = getUniqueOptions([
    DEFAULT_WAREHOUSE_OPTION,
    ...stocks.map((stock) => stock.warehouseId),
  ]);

  const supplierOptions = getUniqueOptions([
    DEFAULT_SUPPLIER_OPTION,
    ...stocks.map((stock) => stock.supplierId),
  ]);

  const clearAllocateQuantity = () => {
    form.setFieldValue('allocateQuantity', undefined);
  };

  const submitManualAllocate = (value: ManualAllocationFormType) => {
    onAllocate(value);
    clearAllocateQuantity();
  };

  return (
    <Form
      form={form}
      colon={false}
      layout="vertical"
      onFinish={submitManualAllocate}
    >
      <Row gutter={[16, 0]} align="bottom">
        <Col xs={24} md={8} lg={6}>
          <Typography.Text type="secondary">Selected Order</Typography.Text>
          <Typography.Title level={5} style={{ marginTop: 4 }}>
            {selectedOrder?.subOrderId || '-'}
          </Typography.Title>
        </Col>

        <Col xs={24} md={8} lg={5}>
          <Form.Item
            label="Allocate Quantity"
            name="allocateQuantity"
            rules={[
              {
                required: true,
                message: 'Please enter quantity',
              },
              {
                type: 'number',
                max: MAX_MANUAL_ALLOCATE_QUANTITY,
                message: 'Allocate Quantity must not be more than 100',
              },
            ]}
          >
            <InputNumber
              min={1}
              style={{ width: '100%' }}
              placeholder="Quantity"
              disabled={!selectedOrder}
            />
          </Form.Item>
        </Col>

        <Col xs={24} md={8} lg={5}>
          <Form.Item
            label="Warehouse"
            name="warehouseId"
            initialValue={DEFAULT_WAREHOUSE_OPTION}
          >
            <Select options={warehouseOptions} disabled={!selectedOrder} />
          </Form.Item>
        </Col>

        <Col xs={24} md={8} lg={5}>
          <Form.Item
            label="Supplier"
            name="supplierId"
            initialValue={DEFAULT_SUPPLIER_OPTION}
          >
            <Select options={supplierOptions} disabled={!selectedOrder} />
          </Form.Item>
        </Col>

        <Col xs={24} md={8} lg={3}>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" disabled={!selectedOrder}>
                Manual
              </Button>
            </Space>
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
}

export default ManualAllocationForm;
