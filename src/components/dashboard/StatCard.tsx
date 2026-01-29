import type { LucideIcon } from 'lucide-react';
import { clsx } from 'clsx';

interface StatCardProps {
    label: string;
    value: number;
    icon: LucideIcon;
    color?: string;
}

export function StatCard({ label, value, icon: Icon, color = "text-blue-600" }: StatCardProps) {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
            <div className={clsx("p-2 rounded-full bg-opacity-10 mb-2", color.replace('text-', 'bg-'))}>
                <Icon className={clsx("w-6 h-6", color)} />
            </div>
            <span className="text-2xl font-bold text-gray-800">{value}</span>
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">{label}</span>
        </div>
    );
}
