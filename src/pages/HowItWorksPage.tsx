import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { useMovieBuddy } from '../context/MovieBuddyContext';

const C_GRAPH_SNIPPET = `typedef struct AdjNode {
  int dest;
  double weight;
  struct AdjNode* next;
} AdjNode;

typedef struct {
  int numVertices;
  AdjNode** head;
} Graph;

void addUndirectedEdge(Graph* g, int u, int v, double w) {
  AdjNode* n1 = malloc(sizeof(AdjNode));
  n1->dest = v; n1->weight = w;
  n1->next = g->head[u];
  g->head[u] = n1;

  AdjNode* n2 = malloc(sizeof(AdjNode));
  n2->dest = u; n2->weight = w;
  n2->next = g->head[v];
  g->head[v] = n2;
}`;

export function HowItWorksPage() {
  const { resetSampleData } = useMovieBuddy();
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(C_GRAPH_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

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
          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-on-surface">1. Frontend UI</h2>
              <span className="font-mono text-mono-sm text-primary">HTML / JS</span>
            </header>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Captures favourite movie selections, sends the active user payload via fetch(), and renders similarity tables and the SVG graph.
            </p>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-on-surface">2. Backend Bridge</h2>
              <span className="font-mono text-mono-sm text-primary">PHP 8</span>
            </header>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Receives JSON requests, passes user preference vectors to the compiled C binary via proc_open(), and returns stdout JSON.
            </p>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-on-surface">3. Graph Engine</h2>
              <span className="font-mono text-mono-sm text-secondary">Standard C</span>
            </header>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Constructs the weighted undirected graph as a linked-list adjacency array, computes similarity weights, and ranks recommendations.
            </p>
          </article>
        </section>

        {/* C Data Structure & Algorithm Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left 6 Cols: C Code Snippet */}
          <section className="lg:col-span-6 bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant">
              <h2 className="font-headline text-headline-md text-on-surface">
                C Linked-List Adjacency Graph
              </h2>
              <div className="flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-sm text-secondary">graph_engine.c</span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="px-2 py-1 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary font-label text-label-sm transition-colors duration-state-change cursor-pointer"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <pre className="bg-surface-container-lowest border border-outline-variant rounded p-gutter-md overflow-x-auto">
              <code className="font-mono text-mono-sm text-on-surface-variant">
                {C_GRAPH_SNIPPET}
              </code>
            </pre>

            <div className="bg-surface-container border border-outline-variant rounded px-3 py-2 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-mono-sm text-outline">Compile:</span>
              <code className="font-mono text-mono-sm text-primary">
                gcc -O2 -Wall graph_engine.c -o graph_engine
              </code>
            </div>
          </section>

          {/* Right 6 Cols: Formulas & Complexity */}
          <section className="lg:col-span-6 flex flex-col gap-gutter-md">
            <article className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-on-surface">
                Similarity &amp; Scoring
              </h2>
              <div className="bg-surface-container border border-outline-variant rounded p-3 flex flex-col gap-1">
                <span className="font-label text-label-sm text-primary">
                  1. Edge Weight (Jaccard Similarity)
                </span>
                <code className="font-mono text-mono-md text-on-surface">
                  w(u, v) = |Fav(u) ∩ Fav(v)| / |Fav(u) ∪ Fav(v)|
                </code>
              </div>
              <div className="bg-surface-container border border-outline-variant rounded p-3 flex flex-col gap-1">
                <span className="font-label text-label-sm text-secondary">
                  2. Movie Recommendation Score
                </span>
                <code className="font-mono text-mono-md text-on-surface">
                  score(u, m) = Σ w(u, v) ∀ v ∈ Adj[u] where m ∈ Fav(v)
                </code>
              </div>
            </article>

            {/* Complexity Table */}
            <div className="w-full overflow-x-auto bg-surface-container-low border border-outline-variant rounded-md">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-on-surface-variant">
                      <span className="font-label text-label-sm">Operation</span>
                    </th>
                    <th scope="col" className="px-4 py-3 text-on-surface-variant text-right">
                      <span className="font-label text-label-sm">Complexity</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr>
                    <td className="px-4 py-3 text-on-surface font-body text-body-md">
                      Adjacency List Storage
                    </td>
                    <td className="px-4 py-3 text-right text-secondary tabular-nums font-mono text-mono-md">
                      O(V + 2E)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-on-surface font-body text-body-md">
                      Pairwise Similarity Build
                    </td>
                    <td className="px-4 py-3 text-right text-secondary tabular-nums font-mono text-mono-md">
                      O(V² · M)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-on-surface font-body text-body-md">
                      Recommendation Traversal
                    </td>
                    <td className="px-4 py-3 text-right text-secondary tabular-nums font-mono text-mono-md">
                      O(deg(u) · M)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between bg-surface-container-low border border-outline-variant rounded-md px-gutter-md py-3 gap-gutter-sm">
              <span className="font-body text-body-sm text-on-surface-variant">
                Restore default sample student favourite lists across all 6 vertices.
              </span>
              <button
                type="button"
                onClick={resetSampleData}
                className="px-3 py-1.5 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-secondary hover:text-secondary font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset Sample Data
              </button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
