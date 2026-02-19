import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetUser } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, LogOut, User, LayoutDashboard, Shield } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const navigate = useNavigate();
  const { clear, identity } = useInternetIdentity();
  const { data: user } = useGetUser();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    clear();
    navigate({ to: '/' });
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, show: !!identity },
    { label: 'Admin', path: '/admin', icon: Shield, show: user?.role === 'admin' }
  ];

  return (
    <nav className="bg-[oklch(0.25_0.08_250)] text-white border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate({ to: identity ? '/dashboard' : '/' })}>
            <img src="/assets/generated/delta-logo.dim_200x80.png" alt="Concept Delta" className="h-10 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            {navItems.filter(item => item.show).map((item) => (
              <Button
                key={item.path}
                variant="ghost"
                onClick={() => navigate({ to: item.path })}
                className="text-white hover:bg-white/10"
              >
                <item.icon className="mr-2 h-4 w-4" />
                {item.label}
              </Button>
            ))}
            {identity && (
              <>
                <div className="flex items-center gap-2 px-3 py-2 bg-white/10 rounded-lg">
                  <User className="h-4 w-4" />
                  <span className="text-sm">{user?.name || 'User'}</span>
                </div>
                <Button variant="ghost" onClick={handleLogout} className="text-white hover:bg-white/10">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </>
            )}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="flex flex-col gap-4 mt-8">
                  {navItems.filter(item => item.show).map((item) => (
                    <Button
                      key={item.path}
                      variant="ghost"
                      onClick={() => {
                        navigate({ to: item.path });
                        setIsOpen(false);
                      }}
                      className="justify-start"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {item.label}
                    </Button>
                  ))}
                  {identity && (
                    <>
                      <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
                        <User className="h-4 w-4" />
                        <span className="text-sm">{user?.name || 'User'}</span>
                      </div>
                      <Button variant="ghost" onClick={handleLogout} className="justify-start">
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </Button>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
