import { Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { AllocationResult } from '../../../models/allocation';

type Props = { dataSource: AllocationResult[] };

function AllocationResultTable({ dataSource }: Props) {
  const columns: ColumnsType<AllocationResult> = [
    { title: 'Order', dataIndex: 'orderId', width: 120 },
    { title: 'Sub Order', dataIndex: 'subOrderId', width: 150 },
    { title: 'Item ID', dataIndex: 'itemId', width: 110 },
    { title: 'Customer ID', dataIndex: 'customerId', width: 120 },
    { title: 'Warehouse', dataIndex: 'warehouseId', width: 120 },
    { title: 'Supplier', dataIndex: 'supplierId', width: 120 },
    { title: 'Type', dataIndex: 'orderType', width: 120 },
    { title: 'Request', dataIndex: 'requestedQuantity', align: 'right', width: 100 },
    { title: 'Allocate', dataIndex: 'allocatedQuantity', align: 'right', width: 100 },
    { title: 'Unit Price', dataIndex: 'unitPrice', align: 'right', width: 110 },
    { title: 'Total', dataIndex: 'totalAmount', align: 'right', width: 120 },
    {
      title: 'Status',
      dataIndex: 'status',
      width: 110,
      render: (value) => {
        const color = value === 'SUCCESS' ? 'green' : value === 'PARTIAL' ? 'orange' : 'red';
        return <Tag color={color}>{value}</Tag>;
      },
    },
    { title: 'Message', dataIndex: 'message', width: 260 },
  ];

  return (
    <Table
      rowKey="id"
      size="middle"
      columns={columns}
      dataSource={dataSource}
      scroll={{ x: 1500 }}
      pagination={{ pageSize: 10, showSizeChanger: true, pageSizeOptions: [10, 20, 50, 100] }}
    />
  );
}

export default AllocationResultTable;
