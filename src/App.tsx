import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MainLayout } from './components/layout/MainLayout';
import { Sidebar } from './components/layout/Sidebar';
import { MapContainer } from './components/map/MapContainer';
import { ProximityModal } from './components/modals/ProximityModal';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MainLayout
        sidebar={<Sidebar />}
        map={
          <div className="relative w-full h-full">
            <MapContainer />
            <ProximityModal />
          </div>
        }
      />
    </QueryClientProvider>
  );
}

export default App;
