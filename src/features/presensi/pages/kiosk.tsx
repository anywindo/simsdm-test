import * as React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

export default function KioskPage() {
    const [niy, setNiy] = React.useState('');
    const [status, setStatus] = React.useState<'idle' | 'success' | 'error'>('idle');
    const [nama, setNama] = React.useState('');
    const inputRef = React.useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!niy.trim()) return;

        // Mock validation
        const validEntries: Record<string, string> = {
            'NIY-001': 'Budi Santoso, S.Pd.',
            'NIY-012': 'Siti Aminah, S.Pd.',
            'NIY-023': 'Ahmad Fauzi',
        };

        if (validEntries[niy.toUpperCase()]) {
            setNama(validEntries[niy.toUpperCase()]);
            setStatus('success');
        } else {
            setStatus('error');
        }

        // Auto-reset after delay
        setTimeout(() => {
            setNiy('');
            setNama('');
            setStatus('idle');
            inputRef.current?.focus();
        }, 3000);
    };

    return (
        <div className="kiosk-mode flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5">
            {/* Logo */}
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary font-heading text-3xl font-bold text-primary-foreground shadow-lg">
                S
            </div>

            <h1 className="mb-2 font-heading text-4xl font-bold text-foreground">Presensi Harian</h1>
            <p className="mb-10 text-lg text-muted-foreground">Masukkan NIY atau nama Anda</p>

            {/* Status display */}
            {status === 'success' && (
                <div className="mb-8 flex flex-col items-center animate-in fade-in zoom-in duration-300">
                    <CheckCircle2 className="h-24 w-24 text-success mb-4" strokeWidth={1.5} />
                    <p className="text-2xl font-heading font-bold text-success">Presensi Berhasil!</p>
                    <p className="mt-2 text-lg text-muted-foreground">Selamat datang, {nama}</p>
                </div>
            )}

            {status === 'error' && (
                <div className="mb-8 flex flex-col items-center animate-in fade-in zoom-in duration-300">
                    <XCircle className="h-24 w-24 text-destructive mb-4" strokeWidth={1.5} />
                    <p className="text-2xl font-heading font-bold text-destructive">Identitas Tidak Ditemukan</p>
                    <p className="mt-2 text-lg text-muted-foreground">Periksa kembali NIY Anda</p>
                </div>
            )}

            {/* Input form */}
            <form onSubmit={handleSubmit} className="w-full max-w-lg px-4">
                <input
                    ref={inputRef}
                    type="text"
                    value={niy}
                    onChange={(e) => setNiy(e.target.value)}
                    placeholder="Ketik NIY atau nama..."
                    autoFocus
                    className={cn(
                        'w-full rounded-2xl border-2 bg-card px-8 py-6 text-center font-heading text-3xl font-bold text-foreground shadow-lg transition-all duration-[var(--transition-fast)] placeholder:text-text-disabled/50 focus:outline-none focus:ring-4 focus:ring-primary/30',
                        status === 'error' && 'animate-shake border-destructive',
                        status === 'success' && 'border-success',
                        status === 'idle' && 'border-border focus:border-primary',
                    )}
                />
                <p className="mt-4 text-center text-sm text-muted-foreground">
                    Tekan Enter untuk melakukan presensi
                </p>
            </form>

            {/* Clock */}
            <div className="mt-12 text-center">
                <p className="font-heading text-5xl font-bold text-foreground/20">
                    {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                    {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
            </div>
        </div>
    );
}
