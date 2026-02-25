import * as React from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string | number;
    description?: string;
    icon: LucideIcon;
    trend?: { value: number; label: string };
    variant?: 'default' | 'primary' | 'success' | 'warning' | 'destructive';
    className?: string;
}

const variantStyles = {
    default: 'bg-card',
    primary: 'bg-primary/5 border-primary/20',
    success: 'bg-success/5 border-success/20',
    warning: 'bg-secondary/5 border-secondary/20',
    destructive: 'bg-destructive/5 border-destructive/20',
};

const iconStyles = {
    default: 'bg-muted text-muted-foreground',
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/10 text-success',
    warning: 'bg-secondary/10 text-secondary',
    destructive: 'bg-destructive/10 text-destructive',
};

export function StatsCard({
    title,
    value,
    description,
    icon: Icon,
    trend,
    variant = 'default',
    className,
}: StatsCardProps) {
    return (
        <Card className={cn(variantStyles[variant], className)}>
            <CardContent className="p-6">
                <div className="flex items-start justify-between">
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">{title}</p>
                        <p className="text-3xl font-bold font-heading text-foreground">{value}</p>
                        {description && (
                            <p className="text-xs text-muted-foreground">{description}</p>
                        )}
                        {trend && (
                            <p
                                className={cn(
                                    'text-xs font-medium',
                                    trend.value >= 0 ? 'text-success' : 'text-destructive',
                                )}
                            >
                                {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}% {trend.label}
                            </p>
                        )}
                    </div>
                    <div className={cn('rounded-lg p-3', iconStyles[variant])}>
                        <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
