import { Card } from '@/components/ui/card';

interface StatCardProps {
    title: string;
    value: number | string;
    icon: string;
    trend?: string;
    trendUp?: boolean;
}

export default function StatCard({ title, value, icon, trend, trendUp }: StatCardProps) {
    const iconMap: Record<string, string> = {
        users: '👥',
        building: '🏢',
        map: '🗺️',
        globe: '🌐',
    };

    return (
        <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-gray-600">{title}</p>
                <span className="text-3xl">{iconMap[icon] || '📊'}</span>
            </div>

            <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-gray-900">{value}</p>

                {trend && (
                    <span
                        className={`text-sm font-medium ${trendUp ? 'text-green-600' : 'text-red-600'
                            }`}
                    >
                        {trendUp ? '↑' : '↓'} {trend}
                    </span>
                )}
            </div>
        </Card>
    );
}
