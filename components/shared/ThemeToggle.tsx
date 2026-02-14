'use client';

import { useTheme } from '@/hooks/useTheme';
import { Switch } from '@/components/ui/switch';

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">
                {theme === 'light' ? '☀️' : '🌙'}
            </span>
            <Switch
                checked={theme === 'dark'}
                onChange={toggleTheme}
            />
        </div>
    );
}
