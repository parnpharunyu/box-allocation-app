import { Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { OrderItem } from '../../../models/allocation';

type Props = {
  dataSource: OrderItem[];
  selectedOrder?: OrderItem;
  onSelectOrder: (order: OrderItem) => void;
};

function OrderTable({ dataSource, selectedOrder, onSelectOrder }: Props) {
  const columns: ColumnsType<OrderItem> = [
    { title: 'Order', dataIndex: 'orderId', width: 130, fixed: 'left' },
    { title: 'Sub Order', dataIndex: 'subOrderId', width: 160 },
    { title: 'Item ID', dataIndex: 'itemId', width: 110 },
    { title: 'Warehouse ID', dataIndex: 'warehouseId', width: 130 },
    { title: 'Supplier ID', dataIndex: 'supplierId', width: 120 },
    { title: 'Request', dataIndex: 'requestQuantity', width: 110, align: 'right' },
    {
      title: 'Type',
      dataIndex: 'type',
      width: 130,
      render: (value) => {
        const color = value === 'EMERGENCY' ? 'red' : value === 'OVERDUE' ? 'orange' : 'blue';
        return <Tag color={color}>{value}</Tag>;
      },
    },
    { title: 'Create Date', dataIndex: 'createDate', width: 130 },
    { title: 'Customer ID', dataIndex: 'customerId', width: 130 },
    { title: 'Remark', dataIndex: 'remark', width: 180 },
  ];

  return (
    <Table
      rowKey="id"
      size="middle"
      columns={columns}
      dataSource={dataSource}
      scroll={{ x: 1300 }}
      pagination={{ pageSize: 10, showSizeChanger: true, pageSizeOptions: [10, 20, 50, 100], showTotal: (total) => `Total ${total} orders` }}
      rowSelection={{
        type: 'radio',
        selectedRowKeys: selectedOrder ? [selectedOrder.id] : [],
        onSelect: (record) => onSelectOrder(record),
      }}
      onRow={(record) => ({ onClick: () => onSelectOrder(record) })}
    />
  );
}

export default OrderTable;
