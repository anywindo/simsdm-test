import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { HardHat } from 'lucide-react';

export default function UnderConstruction() {
    return (
        <AppShell title="Fitur Dalam Pengembangan">
            <div className="flex flex-col h-[60vh] items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 text-center">
                <div className="rounded-full bg-primary/10 p-4 mb-4">
                    <HardHat className="w-12 h-12 text-primary" />
                </div>
                <h2 className="text-xl font-semibold font-heading mb-2">Segera Hadir</h2>
                <p className="text-muted-foreground max-w-sm">
                    Halaman ini masih dalam tahap pengembangan dan akan tersedia pada rilis SIMSDM berikutnya.
                </p>
            </div>
        </AppShell>
    );
}
