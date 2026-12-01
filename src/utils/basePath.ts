/** Subruta donde se publica la demo. Fuera de ella (workers.dev, local o el sitio de un cliente) queda vacía. */
const PREFIX = '/tools/plantilla-administracion';

const pathname = typeof window === 'undefined' ? '' : window.location.pathname;

export const basePath = pathname === PREFIX || pathname.startsWith(`${PREFIX}/`) ? PREFIX : '';

/** Antepone la subruta a las rutas locales ("/images/x.svg"); las URL https no cambian. */
export const asset = (path: string) => (path.startsWith('/') && !path.startsWith('//') ? basePath + path : path);
