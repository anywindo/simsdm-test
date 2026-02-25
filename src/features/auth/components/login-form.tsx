import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { router } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

const loginSchema = z.object({
    email: z.string().email('Format email tidak valid'),
    password: z.string().min(1, 'Password wajib diisi'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
    const [isLoading, setIsLoading] = React.useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = (data: LoginFormValues) => {
        setIsLoading(true);
        router.post('/login', data, {
            onError: (errors) => {
                setIsLoading(false);
                if (errors.email) setError('email', { message: errors.email as string });
                if (errors.password) setError('password', { message: errors.password as string });
            },
            onFinish: () => setIsLoading(false),
        });
    };

    return (
        <Card className="w-full max-w-md shadow-lg">
            <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary font-heading text-xl font-bold text-primary-foreground">
                    S
                </div>
                <CardTitle className="text-2xl">Masuk ke SIMSDM</CardTitle>
                <CardDescription>
                    Sistem Informasi Manajemen Sumber Daya Manusia
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="nama@institusi.ac.id"
                            autoComplete="email"
                            {...register('email')}
                        />
                        {errors.email && (
                            <p className="text-xs text-destructive">{errors.email.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            autoComplete="current-password"
                            {...register('password')}
                        />
                        {errors.password && (
                            <p className="text-xs text-destructive">{errors.password.message}</p>
                        )}
                    </div>

                    <Button type="submit" className="w-full" loading={isLoading}>
                        Masuk
                    </Button>

                    <div className="text-center">
                        <a
                            href="/forgot-password"
                            className="text-sm text-text-activity hover:underline"
                        >
                            Lupa password?
                        </a>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
