import { Button, Card, Col, Row, Space, Statistic, Tabs, message } from 'antd';
import { useMemo, useState } from 'react';
import ContentStyle from '../../components/ContentStyle';
import LayoutMain from '../../components/LayoutMain';
import PageHeaderStyle from '../../components/PageHeaderStyle';
import { initialCustomerCredits, initialOrders, initialPrices, initialStocks } from '../../data/mockData';
import { AllocationResult, CustomerCredit, ManualAllocationForm, OrderItem, SearchOrderForm, StockItem } from '../../models/allocation';
import { allocateOrder, autoAllocateOrders } from '../../services/allocationService';
import AllocationResultTable from './components/AllocationResultTable';
import ManualAllocationFormComponent from './components/ManualAllocationForm';
import OrderSearchForm from './components/OrderSearchForm';
import OrderTable from './components/OrderTable';
import StockTable from './components/StockTable';

function AllocationPage() {
  const [orders] = useState<OrderItem[]>(initialOrders);
  const [stocks, setStocks] = useState<StockItem[]>(initialStocks);
  const [customers, setCustomers] = useState<CustomerCredit[]>(initialCustomerCredits);
  const [results, setResults] = useState<AllocationResult[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<OrderItem>();
  const [search, setSearch] = useState<SearchOrderForm>({ searchOption: 'orderId' });
  const [messageApi, contextHolder] = message.useMessage();

  const filteredOrders = useMemo(() => {
    if (!search.searchText || !search.searchOption) return orders;

    const searchText = search.searchText.toLowerCase().trim();

    return orders.filter((order) => {
      const value = String(order[search.searchOption as keyof OrderItem] ?? '').toLowerCase();
      return value.includes(searchText);
    });
  }, [orders, search]);

  const totalRemainingStock = useMemo(() => {
    return stocks.reduce((total, stock) => total + stock.availableQuantity, 0);
  }, [stocks]);

  const successCount = useMemo(() => {
    return results.filter((result) => result.status === 'SUCCESS').length;
  }, [results]);

  const handleManualAllocate = (value: ManualAllocationForm) => {
    if (!selectedOrder || !value.allocateQuantity || !value.warehouseId || !value.supplierId) {
      messageApi.warning('Please select order and allocation information');
      return;
    }

    const response = allocateOrder(selectedOrder, value.allocateQuantity, value.warehouseId, value.supplierId, {
      orders,
      stocks,
      prices: initialPrices,
      customers,
    });

    setStocks(response.stocks);
    setCustomers(response.customers);
    setResults((previousResults) => [...response.results, ...previousResults]);
    messageApi.success('Manual allocation completed');
  };

  const handleAutoAllocate = () => {
    const response = autoAllocateOrders({
      orders: filteredOrders,
      stocks,
      prices: initialPrices,
      customers,
    });

    setStocks(response.stocks);
    setCustomers(response.customers);
    setResults(response.results);
    messageApi.success('Auto allocation completed');
  };

  const handleResetData = () => {
    setStocks(initialStocks);
    setCustomers(initialCustomerCredits);
    setResults([]);
    setSelectedOrder(undefined);
    messageApi.success('Reset data completed');
  };

  return (
    <LayoutMain>
      {contextHolder}
      <PageHeaderStyle
        title="Allocation Management"
        extra={(
          <Space>
            <Button onClick={handleResetData}>Reset Data</Button>
            <Button type="primary" onClick={handleAutoAllocate}>Auto Allocate</Button>
          </Space>
        )}
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Total Orders" value={orders.length} suffix="records" />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Remaining Stock" value={totalRemainingStock} suffix="boxes" />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Success Allocation" value={successCount} suffix="orders" />
          </Card>
        </Col>
      </Row>

      <ContentStyle>
        <OrderSearchForm onSearch={setSearch} onReset={() => setSearch({ searchOption: 'orderId' })} />
        <ManualAllocationFormComponent selectedOrder={selectedOrder} stocks={stocks} onAllocate={handleManualAllocate} />

        <Tabs
          defaultActiveKey="orders"
          items={[
            {
              key: 'orders',
              label: 'Orders',
              children: <OrderTable dataSource={filteredOrders} selectedOrder={selectedOrder} onSelectOrder={setSelectedOrder} />,
            },
            {
              key: 'results',
              label: `Allocation Result (${results.length})`,
              children: <AllocationResultTable dataSource={results} />,
            },
            {
              key: 'stocks',
              label: 'Stock',
              children: <StockTable dataSource={stocks} />,
            },
          ]}
        />
      </ContentStyle>
    </LayoutMain>
  );
}

export default AllocationPage;
