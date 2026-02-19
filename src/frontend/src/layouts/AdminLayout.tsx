import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetUser } from '../hooks/useQueries';
import { useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: user, isLoading } = useGetUser();

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/' });
    } else if (!isLoading && user && user.role !== 'admin') {
      navigate({ to: '/dashboard' });
    }
  }, [identity, user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex">
        <AdminSidebar />
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
