import { ConfigProvider } from 'antd';
import AllocationPage from './pages/allocation/AllocationPage';
import { themeConfig } from './theme/themeConfig';

function App() {
  return (
    <ConfigProvider theme={themeConfig}>
      <AllocationPage />
    </ConfigProvider>
  );
}

export default App;
