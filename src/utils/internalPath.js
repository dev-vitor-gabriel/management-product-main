export function isInternalPath(path) {
    if (typeof path !== 'string' || path.length === 0 || path.length > 512) return false;
    if (!path.startsWith('/') || path.startsWith('//') || path.startsWith('/\\')) return false;
    if (path.includes('\\') || path.includes('://') || path.includes('\0')) return false;
    return true;
}

export function isSafeRouteSegment(value) {
    return typeof value === 'string'
        && value.length > 0
        && value.length <= 64
        && /^[A-Za-z0-9._-]+$/.test(value)
        && !value.includes('..');
}
