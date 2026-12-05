export function parseStoredJson(raw) {
    if (typeof raw !== 'string' || raw.length === 0) return null;
    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

function decodeBase64Url(segment) {
    const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
    const padLength = (4 - (normalized.length % 4)) % 4;
    return atob(normalized + '='.repeat(padLength));
}

export function isAcceptableToken(token) {
    if (typeof token !== 'string') return false;

    const parts = token.split('.');
    if (parts.length !== 3 || parts.some((part) => part.length === 0)) return false;

    try {
        const header = JSON.parse(decodeBase64Url(parts[0]));
        const alg = typeof header?.alg === 'string' ? header.alg.toLowerCase() : '';
        if (!alg || alg === 'none') return false;

        const payload = JSON.parse(decodeBase64Url(parts[1]));
        if (!payload || typeof payload !== 'object') return false;
        if (payload.exp != null) {
            const exp = Number(payload.exp);
            if (!Number.isFinite(exp) || exp <= Date.now() / 1000) return false;
        }

        return true;
    } catch {
        return false;
    }
}

export function clearStoredSession() {
    localStorage.removeItem('user');
    localStorage.removeItem('authorization');
    localStorage.removeItem('menu');
}
