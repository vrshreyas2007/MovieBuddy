import { useState, useMemo } from 'react';
import { GraphEdge, MOVIE_MAP, computeAllGraphEdges } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { PageHeader } from '../components/PageHeader';
import { SegmentedControl, type SegmentedOption } from '../components/ui/SegmentedControl';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const THRESHOLD_OPTIONS: SegmentedOption<string>[] = [
  { value: '0', label: 'All (> 0)' },
  { value: '2', label: '≥ 2' },
  { value: '3', label: '≥ 3' },
];

const EDGE_COLUMNS: DataTableColumn<GraphEdge>[] = [
  {
    key: 'edge',
    header: 'Edge (u ↔ v)',
    headerClassName: 'w-36',
    cellClassName: 'text-primary tabular-nums font-mono text-mono-md font-medium whitespace-nowrap',
    render: (edge) => `${edge.u.id} ↔ ${edge.v.id}`,
  },
  {
    key: 'users',
    header: 'Users',
    cellClassName: 'text-on-surface font-body text-body-md whitespace-nowrap',
    render: (edge) => `${edge.u.name} & ${edge.v.name}`,
  },
  {
    key: 'shared',
    header: 'Shared Movies',
    cellClassName: 'text-on-surface-variant font-body text-body-sm',
    render: (edge) => edge.sharedTitles.join(', '),
  },
  {
    key: 'weight',
    header: 'Weight',
    align: 'right',
    headerClassName: 'w-28',
    cellClassName: 'tabular-nums font-mono text-mono-md',
    render: (edge) => (
      <Badge
        variant="outline"
        className="rounded-md bg-secondary-container border-secondary/20 text-on-secondary-container font-mono text-mono-md"
      >
        {edge.weight}
      </Badge>
    ),
  },
];

export function GraphVisualizationPage() {
  const { users, activeUserId, activeUser, setActiveUserId } = useMovieBuddy();
  const [minThreshold, setMinThreshold] = useState<number>(0);

  const edges = useMemo(
    () => computeAllGraphEdges(users, minThreshold),
    [users, minThreshold]
  );

  const incidentEdges = useMemo(
    () => edges.filter((e) => e.u.id === activeUserId || e.v.id === activeUserId),
    [edges, activeUserId]
  );

  const favTitles = activeUser.favs
    .map((id) => MOVIE_MAP[id]?.title)
    .filter(Boolean)
    .join(', ');

  return (
    <>
      <PageHeader
        title="Graph Visualization"
        subtitle="Weighted undirected graph · Click any vertex to inspect its C linked-list adjacency row"
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Filter & Legend Bar */}
        <Card
          aria-label="Graph controls"
          className="bg-card border-outline-variant rounded-xl p-gutter-md shadow-xs flex-row flex-wrap items-center justify-between gap-gutter-md"
        >
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant">
              Min Weight:
            </span>
            <SegmentedControl
              label="Minimum similarity weight threshold"
              options={THRESHOLD_OPTIONS}
              value={String(minThreshold)}
              onValueChange={(val) => setMinThreshold(Number(val))}
            />
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <div className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded-full bg-primary border-2 border-tertiary" />
              <span className="font-body text-body-sm text-on-surface-variant">
                Selected Node
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded-full bg-white border border-outline" />
              <span className="font-body text-body-sm text-on-surface-variant">
                Peer Node
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="inline-block w-4 h-0.5 bg-secondary" />
              <span className="font-body text-body-sm text-on-surface-variant">
                Weighted Edge
              </span>
            </div>
          </div>
        </Card>

        {/* Main Graph + Inspector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Full Network SVG Canvas (8 cols) */}
          <Card
            aria-label="Network graph canvas"
            className="lg:col-span-8 bg-card border-outline-variant rounded-xl p-gutter-md gap-gutter-sm shadow-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                Weighted Undirected Network
              </h2>
              <Badge
                variant="outline"
                className="font-mono text-mono-sm tabular-nums rounded-md bg-secondary-container border-secondary/20 text-on-secondary-container"
              >
                V = {users.length} · E = {edges.length}
              </Badge>
            </div>
            <div className="bg-surface-container border border-outline-variant rounded-lg p-3">
              <svg
                viewBox="0 0 640 400"
                className="w-full h-auto"
                role="img"
                aria-label="Full weighted undirected user similarity graph"
              >
                {/* Edges first */}
                {edges.map((edge) => {
                  const isIncident =
                    edge.u.id === activeUserId || edge.v.id === activeUserId;
                  const stroke = isIncident
                    ? 'var(--color-secondary)'
                    : 'var(--color-surface-container-highest)';
                  const strokeWidth = isIncident ? 2 : 1.25;
                  return (
                    <line
                      key={`${edge.u.id}-${edge.v.id}`}
                      x1={edge.u.x}
                      y1={edge.u.y}
                      x2={edge.v.x}
                      y2={edge.v.y}
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                    />
                  );
                })}

                {/* Midpoint weight labels for incident edges rendered above lines */}
                {edges
                  .filter((e) => e.u.id === activeUserId || e.v.id === activeUserId)
                  .map((edge) => {
                    const mx = Math.round((edge.u.x + edge.v.x) / 2);
                    const my = Math.round((edge.u.y + edge.v.y) / 2);
                    return (
                      <g key={`label-${edge.u.id}-${edge.v.id}`}>
                        <rect
                          x={mx - 12}
                          y={my - 9}
                          width={24}
                          height={18}
                          rx={4}
                          fill="#FFFFFF"
                          stroke="var(--color-outline-variant)"
                        />
                        <text
                          x={mx}
                          y={my + 4}
                          textAnchor="middle"
                          fill="var(--color-secondary)"
                          fontFamily="JetBrains Mono, monospace"
                          fontSize={10}
                          fontWeight={600}
                        >
                          {edge.weight}
                        </text>
                      </g>
                    );
                  })}

                {/* Vertex Nodes */}
                {users.map((user) => {
                  const isActive = user.id === activeUserId;
                  const fill = isActive ? 'var(--color-primary)' : '#FFFFFF';
                  const stroke = isActive
                    ? 'var(--color-tertiary)'
                    : 'var(--color-outline)';
                  const textFill = isActive
                    ? '#FFFFFF'
                    : 'var(--color-on-surface)';
                  const labelY = user.y > 220 ? user.y + 38 : user.y - 30;
                  return (
                    <g
                      key={user.id}
                      className="cursor-pointer"
                      onClick={() => setActiveUserId(user.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select user ${user.name} (${user.id})`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveUserId(user.id);
                        }
                      }}
                    >
                      <circle
                        cx={user.x}
                        cy={user.y}
                        r={22}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isActive ? 3 : 1.75}
                      />
                      <text
                        x={user.x}
                        y={user.y + 4}
                        textAnchor="middle"
                        fill={textFill}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize={12}
                        fontWeight={600}
                      >
                        {user.id}
                      </text>
                      <text
                        x={user.x}
                        y={labelY}
                        textAnchor="middle"
                        fill="var(--color-on-surface-variant)"
                        fontFamily="Inter, sans-serif"
                        fontSize={11}
                        fontWeight={500}
                      >
                        {user.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </Card>

          {/* Vertex Inspector & C Adjacency List (4 cols) */}
          <aside aria-label="Vertex inspector" className="lg:col-span-4 flex flex-col gap-gutter-md">
            <Card className="bg-card border-outline-variant rounded-xl p-gutter-md gap-gutter-sm shadow-xs">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant">
                <h2 className="font-title text-title-md text-on-surface">
                  {activeUser.name} ({activeUser.id})
                </h2>
                <Badge
                  variant="outline"
                  className="font-mono text-mono-sm tabular-nums rounded-md bg-secondary-container border-secondary/20 text-on-secondary-container"
                >
                  deg = {incidentEdges.length}
                </Badge>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Favourite Movies
                </span>
                <p className="font-body text-body-sm text-on-surface">
                  {favTitles || 'None selected'}
                </p>
              </div>
            </Card>

            {/* C Adjacency List Dump */}
            <Card className="bg-card border-outline-variant rounded-xl p-gutter-md gap-gutter-sm shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-title-md text-on-surface">
                  Adjacency List (C)
                </h2>
                <span className="font-mono text-mono-sm text-outline">struct Node*</span>
              </div>
              <div className="flex flex-col gap-1.5">
                {users.map((u) => {
                  const neighbors = edges
                    .filter((e) => e.u.id === u.id || e.v.id === u.id)
                    .map((e) => {
                      const peerId = e.u.id === u.id ? e.v.id : e.u.id;
                      return `[${peerId}: ${e.weight}]`;
                    });
                  const isCurrent = u.id === activeUserId;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setActiveUserId(u.id)}
                      className={`text-left p-2.5 rounded-lg border transition-colors duration-150 cursor-pointer ${
                        isCurrent
                          ? 'bg-accent border-primary/35'
                          : 'bg-surface-container/60 border-outline-variant hover:border-primary/35'
                      }`}
                    >
                      <code
                        className={`font-mono text-mono-sm break-all ${
                          isCurrent ? 'text-primary font-medium' : 'text-on-surface-variant'
                        }`}
                      >
                        {u.id} -&gt;{' '}
                        {neighbors.length > 0 ? `${neighbors.join(' -> ')} -> NULL` : 'NULL'}
                      </code>
                    </button>
                  );
                })}
              </div>
            </Card>
          </aside>
        </div>

        {/* All Weighted Edges Table */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-headline text-headline-md text-on-surface">
              Weighted Edge List
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              All undirected edges meeting the active weight threshold, sorted from strongest to weakest.
            </p>
          </div>

          <DataTable
            columns={EDGE_COLUMNS}
            data={edges}
            getRowKey={(edge) => `${edge.u.id}-${edge.v.id}`}
            isRowHighlighted={(edge) =>
              edge.u.id === activeUserId || edge.v.id === activeUserId
            }
            emptyMessage="No edges meet this weight threshold."
            minWidthClassName="min-w-[600px]"
          />
        </section>
      </main>
    </>
  );
}
