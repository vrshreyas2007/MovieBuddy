import { Cpu, Globe, RotateCcw, Server } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { CodeBlock, CommandCopyBar } from '../components/ui/CodeBlock';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';

const C_GRAPH_SNIPPET = `typedef struct AdjNode {
  int dest;
  int weight;
  struct AdjNode* next;
} AdjNode;

typedef struct {
  int numVertices;
  AdjNode** head;
} Graph;

void addUndirectedEdge(Graph* g, int u, int v, int w) {
  AdjNode* n1 = malloc(sizeof(AdjNode));
  n1->dest = v; n1->weight = w;
  n1->next = g->head[u];
  g->head[u] = n1;

  AdjNode* n2 = malloc(sizeof(AdjNode));
  n2->dest = u; n2->weight = w;
  n2->next = g->head[v];
  g->head[v] = n2;
}`;

interface ComplexityRow {
  operation: string;
  complexity: string;
}

const COMPLEXITY_ROWS: ComplexityRow[] = [
  { operation: 'Adjacency List Storage', complexity: 'O(V + 2E)' },
  { operation: 'Pairwise Similarity Build', complexity: 'O(V² · M)' },
  { operation: 'Recommendation Traversal', complexity: 'O(deg(u) · M)' },
];

const COMPLEXITY_COLUMNS: DataTableColumn<ComplexityRow>[] = [
  {
    key: 'operation',
    header: 'Operation',
    cellClassName: 'text-on-surface font-body text-body-md',
    render: (row) => row.operation,
  },
  {
    key: 'complexity',
    header: 'Complexity',
    align: 'right',
    cellClassName: 'text-secondary tabular-nums font-mono text-mono-md',
    render: (row) => (
      <span className="inline-flex items-center px-2 py-0.5 rounded bg-secondary/10 border border-secondary/25 text-secondary">
        {row.complexity}
      </span>
    ),
  },
];

export function HowItWorksPage() {
  const { resetSampleData } = useMovieBuddy();

  return (
    <>
      <PageHeader
        title="How It Works"
        subtitle="System architecture · Standard C graph engine, PHP bridge, and HTML/JS frontend"
        statusOverride="GCC 13.2 · C11"
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* 3-Layer Stack Overview */}
        <section
          aria-label="Technology stack"
          className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch"
        >
          <article className="h-full bg-surface-container-low border border-outline-variant hover:border-primary/40 rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-sm transition-colors duration-150">
            <header className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-secondary/10 border border-secondary/30 text-secondary">
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <h2 className="font-title text-title-md text-on-surface">1. Frontend UI</h2>
              </div>
              <span className="font-mono text-mono-sm text-secondary px-2 py-0.5 rounded bg-secondary/10 border border-secondary/25">
                HTML / JS
              </span>
            </header>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Captures favourite movie selections, sends the active user payload via fetch(), and renders similarity tables and the SVG graph.
            </p>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant hover:border-primary/40 rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-sm transition-colors duration-150">
            <header className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-secondary/10 border border-secondary/30 text-secondary">
                  <Server className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <h2 className="font-title text-title-md text-on-surface">2. Backend Bridge</h2>
              </div>
              <span className="font-mono text-mono-sm text-secondary px-2 py-0.5 rounded bg-secondary/10 border border-secondary/25">
                PHP 8
              </span>
            </header>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Receives JSON requests, passes user preference vectors to the compiled C binary via proc_open(), and returns stdout JSON.
            </p>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant hover:border-secondary/40 rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-sm transition-colors duration-150">
            <header className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-secondary/10 border border-secondary/30 text-secondary">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <h2 className="font-title text-title-md text-on-surface">3. Graph Engine</h2>
              </div>
              <span className="font-mono text-mono-sm text-secondary px-2 py-0.5 rounded bg-secondary/10 border border-secondary/25">
                Standard C
              </span>
            </header>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Constructs the weighted undirected graph as a linked-list adjacency array, computes similarity weights, and ranks recommendations.
            </p>
          </article>
        </section>

        {/* C Data Structure & Algorithm Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left 6 Cols: C Code Snippet */}
          <section className="lg:col-span-6 bg-surface-container-low border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              C Linked-List Adjacency Graph
            </h2>

            <CodeBlock
              filename="graph_engine.c"
              language="C11"
              code={C_GRAPH_SNIPPET}
            />

            <CommandCopyBar
              label="Compile:"
              command="gcc -O2 -Wall graph_engine.c -o graph_engine"
            />
          </section>

          {/* Right 6 Cols: Formulas & Complexity */}
          <section className="lg:col-span-6 flex flex-col gap-gutter-md">
            <article className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-on-surface">
                Similarity &amp; Scoring
              </h2>
              <div className="bg-surface-container border border-outline-variant rounded-md p-3 flex flex-col gap-1">
                <span className="font-label text-label-sm text-secondary">
                  1. Edge Weight (Shared Movies)
                </span>
                <code className="font-mono text-mono-md text-on-surface">
                  w(u, v) = |Fav(u) ∩ Fav(v)|
                </code>
              </div>
              <div className="bg-surface-container border border-outline-variant rounded-md p-3 flex flex-col gap-1">
                <span className="font-label text-label-sm text-secondary">
                  2. Movie Recommendation Score
                </span>
                <code className="font-mono text-mono-md text-on-surface">
                  score(u, m) = Σ w(u, v) ∀ v ∈ Adj[u] where m ∈ Fav(v)
                </code>
              </div>
            </article>

            {/* Complexity Table */}
            <DataTable
              columns={COMPLEXITY_COLUMNS}
              data={COMPLEXITY_ROWS}
              getRowKey={(row) => row.operation}
            />

            <div className="flex items-center justify-between bg-surface-container-low border border-outline-variant rounded-lg px-gutter-md py-3 gap-gutter-sm">
              <span className="font-body text-body-sm text-on-surface-variant">
                Restore default sample student favourite lists across all 6 vertices.
              </span>
              <button
                type="button"
                onClick={resetSampleData}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:border-secondary hover:text-secondary font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Sample Data</span>
              </button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
