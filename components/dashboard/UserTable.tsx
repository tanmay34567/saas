'use client';

import { User } from '@/types/user';
import { Card } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';

interface UserTableProps {
    users: User[];
}

export default function UserTable({ users }: UserTableProps) {
    const router = useRouter();

    if (users.length === 0) {
        return (
            <Card className="p-12 text-center">
                <p className="text-gray-600 text-lg">No users found</p>
                <p className="text-gray-500 text-sm mt-2">Try adjusting your search</p>
            </Card>
        );
    }

    return (
        <Card className="overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => (
                        <TableRow
                            key={user.id}
                            className="cursor-pointer"
                            onClick={() => router.push(`/users/${user.id}`)}
                        >
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-medium">{user.name}</p>
                                        <p className="text-xs text-gray-500">@{user.username}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <a
                                    href={`mailto:${user.email}`}
                                    className="text-blue-600 hover:underline"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {user.email}
                                </a>
                            </TableCell>
                            <TableCell>{user.company.name}</TableCell>
                            <TableCell>
                                <Badge variant="default">{user.address.city}</Badge>
                            </TableCell>
                            <TableCell>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        router.push(`/users/${user.id}`);
                                    }}
                                    className="text-blue-600 hover:underline text-sm font-medium"
                                >
                                    View Details
                                </button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Card>
    );
}
