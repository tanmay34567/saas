'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { User } from '@/types/user';
import { getUsers } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function UserDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUser();
    }, [params.id]);

    const fetchUser = async () => {
        try {
            const users = await getUsers();
            const foundUser = users.find((u: User) => u.id === Number(params.id));
            setUser(foundUser || null);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">User Not Found</h2>
                <p className="text-gray-600 mb-6">The user you're looking for doesn't exist.</p>
                <Button onClick={() => router.push('/users')}>Back to Users</Button>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-6">
                <Button variant="outline" onClick={() => router.push('/users')}>
                    ← Back to Users
                </Button>
            </div>

            <div className="max-w-3xl">
                <Card className="p-8">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                        <p className="text-gray-600">@{user.username}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Contact Info</h3>
                            <div className="space-y-3">
                                <div>
                                    <p className="text-sm text-gray-500">Email</p>
                                    <p className="font-medium">{user.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Phone</p>
                                    <p className="font-medium">{user.phone}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Website</p>
                                    <a href={`https://${user.website}`} target="_blank" className="font-medium text-blue-600 hover:underline">
                                        {user.website}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Address</h3>
                            <div className="space-y-1">
                                <p className="font-medium">{user.address.street}</p>
                                <p className="font-medium">{user.address.suite}</p>
                                <p className="font-medium">{user.address.city}, {user.address.zipcode}</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Company</h3>
                            <div className="space-y-2">
                                <div>
                                    <p className="text-sm text-gray-500">Name</p>
                                    <p className="font-medium">{user.company.name}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Catchphrase</p>
                                    <p className="font-medium italic">{user.company.catchPhrase}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Business</p>
                                    <p className="font-medium">{user.company.bs}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
