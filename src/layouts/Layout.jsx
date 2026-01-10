import { Outlet } from 'react-router-dom';
import DashboardHeader from '../components/Header.jsx';

export default function Layout() {
  return (
    <div className='flex flex-col min-h-screen'>
      <DashboardHeader />
      
      <main className='bg-[#EFF2F4] flex-1 flex flex-col'>
        <Outlet />
      </main>
    </div>
  );
}