/**
 * @deprecated use core/differ instead.
 * Still here because the snapshot command depends on it (DW-64).
 */

export type Change = {
    key: string
    before: any
    after: any
}

export function flattenObject(obj: any, path = ''): Record<string, any> {
    let result: Record<string, any> = {}
    for (const k in obj) {
        const full = path ? path + '/' + k : k
        const val = obj[k]
        if (Array.isArray(val)) {
            result[full] = val.join(',')
        } else if (val && typeof val === 'object') {
            result = { ...result, ...flattenObject(val, full) }
        } else {
            result[full] = val
        }
    }
    return result
}

export function compareConfigs(
    a: Record<string, any>,
    b: Record<string, any>,
    ignorePatterns: string[] = [],
): Change[] {
    const changes: Change[] = []
    const ignored = ignorePatterns.map((p) => new RegExp(p))

    for (const key of Object.keys(a)) {
        if (ignored.some((re) => re.test(key))) continue
        // eslint-disable-next-line eqeqeq
        if (a[key] != b[key]) {
            changes.push({ key, before: a[key], after: b[key] })
        }
    }

    return changes
}
