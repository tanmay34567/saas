'use client';

import { cn } from '@/lib/utils';

interface SwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    className?: string;
}

export function Switch({ checked, onChange, label, className }: SwitchProps) {
    return (
        <label className={cn('flex items-center cursor-pointer', className)}>
            <div className="relative">
                <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                />
                <div
                    className={cn(
                        'block w-14 h-8 rounded-full transition-colors',
                        checked ? 'bg-blue-600' : 'bg-gray-300'
                    )}
                />
                <div
                    className={cn(
                        'absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform',
                        checked && 'transform translate-x-6'
                    )}
                />
            </div>
            {label && <span className="ml-3 text-sm font-medium text-gray-700">{label}</span>}
        </label>
    );
}
