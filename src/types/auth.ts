import { UserRole } from '@/types/roles';

export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    niy: string;
    roles: UserRole[];
    active_role: UserRole;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
};
