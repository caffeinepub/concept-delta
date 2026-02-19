import { useNavigate, useLocation } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { LayoutDashboard, FileQuestion, Plus, FileText, Users, BarChart3, MessageSquare, Menu } from 'lucide-react';
import { useState } from 'react';

export default function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Question Gallery', path: '/admin/questions', icon: FileQuestion },
    { label: 'Create Question', path: '/admin/questions/create', icon: Plus },
    { label: 'Create Test', path: '/admin/tests/create', icon: FileText },
    { label: 'Test Management', path: '/admin/tests', icon: FileText },
    { label: 'User Management', path: '/admin/users', icon: Users },
    { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
    { label: 'Suggestions', path: '/admin/suggestions', icon: MessageSquare }
  ];

  const SidebarContent = () => (
    <div className="flex flex-col gap-2 p-4">
      <div className="mb-4">
        <img src="/assets/generated/delta-logo.dim_200x80.png" alt="Concept Delta" className="h-12 w-auto" />
      </div>
      {menuItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Button
            key={item.path}
            variant={isActive ? 'default' : 'ghost'}
            onClick={() => {
              navigate({ to: item.path });
              setIsOpen(false);
            }}
            className="justify-start"
          >
            <item.icon className="mr-2 h-4 w-4" />
            {item.label}
          </Button>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 bg-card border-r">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden fixed top-20 left-4 z-50">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button size="icon" variant="outline">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
