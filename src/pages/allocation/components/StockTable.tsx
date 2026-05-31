import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { StockItem } from '../../../models/allocation';

type Props = { dataSource: StockItem[] };

function StockTable({ dataSource }: Props) {
  const columns: ColumnsType<StockItem> = [
    { title: 'Item ID', dataIndex: 'itemId' },
    { title: 'Warehouse ID', dataIndex: 'warehouseId' },
    { title: 'Supplier ID', dataIndex: 'supplierId' },
    { title: 'Available Quantity', dataIndex: 'availableQuantity', align: 'right' },
  ];

  return <Table rowKey="id" size="small" columns={columns} dataSource={dataSource} pagination={{ pageSize: 5 }} />;
}

export default StockTable;
