'use client';

import { useEffect, useState } from 'react';
import { getUsers } from '@/lib/api';
import { User } from '@/types/user';
import StatCard from '@/components/dashboard/StatCard';

export default function DashboardPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const data = await getUsers();
            setUsers(data);
        } catch (err: any) {
            setError(err.message);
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

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                Error: {error}
            </div>
        );
    }

    // Calculate metrics
    const totalUsers = users.length;
    const uniqueCompanies = new Set(users.map(u => u.company.name)).size;
    const uniqueCities = new Set(users.map(u => u.address.city)).size;
    const totalWebsites = users.filter(u => u.website).length;

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome back! Here's your overview</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Users"
                    value={totalUsers}
                    icon="users"
                    trend="+12%"
                    trendUp={true}
                />
                <StatCard
                    title="Companies"
                    value={uniqueCompanies}
                    icon="building"
                    trend="+3%"
                    trendUp={true}
                />
                <StatCard
                    title="Cities"
                    value={uniqueCities}
                    icon="map"
                    trend="+5%"
                    trendUp={true}
                />
                <StatCard
                    title="Active Sites"
                    value={totalWebsites}
                    icon="globe"
                    trend="+8%"
                    trendUp={true}
                />
            </div>

            {/* Recent activity  placeholder */}
            <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
                <p className="text-gray-600">Activity timeline will be displayed here</p>
            </div>
        </div>
    );
}
