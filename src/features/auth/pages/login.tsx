import * as React from 'react';
import { LoginForm } from '../components/login-form';
import { AppShell } from '@/components/layout/app-shell';

export default function LoginPage() {
    return (
        <AppShell fullScreen>
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
                <LoginForm />
            </div>
        </AppShell>
    );
}
