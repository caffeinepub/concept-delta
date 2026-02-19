import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function UserManagement() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">User Management</h1>
        <p className="text-muted-foreground">Manage all users</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            User management features including blocking/unblocking and subscription verification will be available here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
