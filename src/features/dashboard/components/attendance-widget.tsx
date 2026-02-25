import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';

interface AttendanceWidgetProps {
    status: 'hadir' | 'belum' | 'tidak_ada_jadwal';
    jamMasuk?: string;
}

export function AttendanceWidget({ status = 'belum', jamMasuk }: AttendanceWidgetProps) {
    const configs = {
        hadir: {
            icon: CheckCircle2,
            badge: <Badge variant="success">Hadir</Badge>,
            message: `Presensi tercatat pukul ${jamMasuk || '--:--'}`,
            iconColor: 'text-success',
        },
        belum: {
            icon: AlertCircle,
            badge: <Badge variant="destructive">Belum Presensi</Badge>,
            message: 'Anda belum melakukan presensi hari ini',
            iconColor: 'text-destructive',
        },
        tidak_ada_jadwal: {
            icon: Clock,
            badge: <Badge variant="muted">Tidak Ada Jadwal</Badge>,
            message: 'Tidak ada jadwal mengajar hari ini',
            iconColor: 'text-muted-foreground',
        },
    };

    const config = configs[status];
    const Icon = config.icon;

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    Kehadiran Hari Ini
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4">
                    <div className={`rounded-full bg-background p-2 ${config.iconColor}`}>
                        <Icon className="h-8 w-8" strokeWidth={1.5} />
                    </div>
                    <div>
                        {config.badge}
                        <p className="mt-1 text-sm text-muted-foreground">{config.message}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
