import * as React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { UserRole } from '@/types/roles';

interface RequireRoleProps {
    /** Roles that are allowed to see this content */
    allowed: UserRole[];
    /** Content to render when authorized */
    children: React.ReactNode;
    /** Optional fallback content (default: renders nothing) */
    fallback?: React.ReactNode;
}

/**
 * RBAC guard component.
 * Completely removes children from DOM if the user's active role is not authorized.
 * Per spec: does NOT disable/grey out — fully removes from DOM to prevent
 * UI confusion and DOM exploitation.
 */
export function RequireRole({ allowed, children, fallback = null }: RequireRoleProps) {
    const { isAllowed } = useAuth();

    if (!isAllowed(allowed)) {
        return <>{fallback}</>;
    }

    return <>{children}</>;
}
