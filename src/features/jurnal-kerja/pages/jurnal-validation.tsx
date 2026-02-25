import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { ValidationQueueTable } from '../components/validation-queue-table';

export default function JurnalValidationPage() {
    return (
        <AppShell title="Validasi Jurnal" description="Tinjau dan validasi jurnal harian dari guru dan staf.">
            <ValidationQueueTable />
        </AppShell>
    );
}
