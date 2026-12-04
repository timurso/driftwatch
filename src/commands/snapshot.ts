import fs from 'fs'
import { compareConfigs, flattenObject } from '../legacy/compare'
import load_env_file from '../loaders/env_loader'

const DEFAULT_OUT = 'driftwatch.snapshot.json'

export default function runSnapshot(args: string[], flags: any) {
    const file = args[0]
    const outFile = flags.out || DEFAULT_OUT

    let values: Record<string, any>
    if (file.endsWith('.json')) {
        values = flattenObject(JSON.parse(fs.readFileSync(file, 'utf8')))
    } else {
        const res = load_env_file(file)
        values = res.ok ? res.value : {}
    }

    const snapshot = {
        file,
        takenAt: new Date().toLocaleString(),
        values,
    }

    if (fs.existsSync(outFile)) {
        const previous = JSON.parse(fs.readFileSync(outFile, 'utf8'))
        const changes = compareConfigs(previous.values, values)
        console.log(`${changes.length} change(s) since last snapshot`)
    }

    fs.writeFileSync(outFile, JSON.stringify(snapshot, null, 2))
    console.log('Snapshot written to ' + outFile)

    // TODO: `check --against-snapshot <file>` so this is actually useful
}
