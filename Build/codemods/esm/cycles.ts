/**
 * Lists the runtime import cycles reachable from an entry file, without writing any file.
 * Type-only imports are erased by esbuild, so only value imports count.
 * Usage: node cycles.ts <entry file>
 */
import { build } from 'esbuild';

type Graph = Map<string, string[]>;

async function loadGraph(entry: string): Promise<Graph> {
    const { metafile } = await build({ entryPoints: [entry], bundle: true, write: false, metafile: true, logLevel: 'warning' });
    const inputs = metafile.inputs;
    return new Map(Object.entries(inputs).map(([file, input]) =>
        [file, input.imports.map(i => i.path).filter(path => path in inputs)]));
}

/** Tarjan's algorithm: returns the strongly connected components that form a cycle. */
function findCycles(graph: Graph): string[][] {
    let counter = 0;
    const index = new Map<string, number>();
    const low = new Map<string, number>();
    const stack: string[] = [];
    const cycles: string[][] = [];

    function visit(file: string) {
        index.set(file, counter);
        low.set(file, counter++);
        stack.push(file);
        for (const next of graph.get(file)!) {
            if (!index.has(next)) {
                visit(next);
                low.set(file, Math.min(low.get(file)!, low.get(next)!));
            } else if (stack.includes(next)) {
                low.set(file, Math.min(low.get(file)!, index.get(next)!));
            }
        }
        if (low.get(file) === index.get(file)) {
            const component = stack.splice(stack.indexOf(file));
            if (component.length > 1 || graph.get(file)!.includes(file)) {
                cycles.push(component.sort());
            }
        }
    }

    for (const file of graph.keys()) {
        if (!index.has(file)) visit(file);
    }
    return cycles;
}

const graph = await loadGraph(process.argv[2]);
const cycles = findCycles(graph);
console.log(`Modules: ${graph.size}, cycles: ${cycles.length}`);
for (const cycle of cycles) {
    console.log(`\n${cycle.length} modules:`);
    for (const file of cycle) {
        console.log(`  ${file} -> ${graph.get(file)!.filter(f => cycle.includes(f)).join(', ')}`);
    }
}
