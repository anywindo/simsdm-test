import * as React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';

export const Link = ({ href, children, className, ...props }: any) => {
    return (
        <RouterLink to={href} className={className} {...props}>
            {children}
        </RouterLink>
    );
};

// Stable reference prevents infinite re-rendering in useAuth
const MOCK_PROPS = {
    auth: {
        user: {
            id: 1,
            name: 'Budi Santoso, S.Pd.',
            email: 'budi@institusi.ac.id',
            niy: 'NIY-001',
            roles: ['admin', 'guru'],
            active_role: 'admin',
        },
    },
};

export const usePage = () => {
    const location = useLocation();
    return {
        url: location.pathname,
        props: MOCK_PROPS,
    };
};

export const router = {
    post: (url: string, data: any) => console.log('Mock post to', url, data),
    get: (url: string) => console.log('Mock get to', url),
    put: (url: string, data: any) => console.log('Mock put to', url, data),
    delete: (url: string) => console.log('Mock delete to', url),
};

export const Head = ({ title }: { title?: string }) => {
    React.useEffect(() => {
        if (title) {
            document.title = `${title} - SIMSDM`;
        }
    }, [title]);
    return null;
};
