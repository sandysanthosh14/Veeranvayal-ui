import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EC] text-[#1F2937] overflow-x-hidden">
      <Header />
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
