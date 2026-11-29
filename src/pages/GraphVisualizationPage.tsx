import { useState, useMemo } from 'react';
import { MOVIE_MAP, computeAllGraphEdges } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { PageHeader } from '../components/PageHeader';

const THRESHOLDS = [
  { value: 0, label: 'All (> 0.00)' },
  { value: 0.25, label: '≥ 0.25' },
  { value: 0.4, label: '≥ 0.40' },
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
        <section
          aria-label="Graph controls"
          className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant">
              Min Weight:
            </span>
            {THRESHOLDS.map((t) => {
              const isActive = minThreshold === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setMinThreshold(t.value)}
                  className={`px-3 py-1.5 rounded border transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container text-on-surface-variant border-outline-variant hover:border-secondary'
                  }`}
                >
                  <span className="font-label text-label-sm">{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <div className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded-full bg-primary-container border border-primary" />
              <span className="font-body text-body-sm text-on-surface-variant">
                Selected Node
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded-full bg-surface-container border border-outline" />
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
        </section>

        {/* Main Graph + Inspector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Full Network SVG Canvas (8 cols) */}
          <section
            aria-label="Network graph canvas"
            className="lg:col-span-8 bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                Weighted Undirected Network
              </h2>
              <span className="font-mono text-mono-sm text-secondary tabular-nums">
                V = {users.length} · E = {edges.length}
              </span>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-3">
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
                  const stroke = isIncident ? '#4FDBC8' : '#2B3654';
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
                          x={mx - 17}
                          y={my - 9}
                          width={34}
                          height={18}
                          rx={4}
                          fill="#131C33"
                          stroke="#2B3654"
                        />
                        <text
                          x={mx}
                          y={my + 4}
                          textAnchor="middle"
                          fill="#4FDBC8"
                          fontFamily="Spline Sans Mono, monospace"
                          fontSize={10}
                        >
                          {edge.weight.toFixed(2)}
                        </text>
                      </g>
                    );
                  })}

                {/* Vertex Nodes */}
                {users.map((user) => {
                  const isActive = user.id === activeUserId;
                  const fill = isActive ? '#3B82F6' : '#18223D';
                  const stroke = isActive ? '#ADC6FF' : '#8C909F';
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
                        strokeWidth={2}
                      />
                      <text
                        x={user.x}
                        y={user.y + 4}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontFamily="Spline Sans Mono, monospace"
                        fontSize={12}
                        fontWeight={600}
                      >
                        {user.id}
                      </text>
                      <text
                        x={user.x}
                        y={labelY}
                        textAnchor="middle"
                        fill="#C2C6D6"
                        fontFamily="Lato, sans-serif"
                        fontSize={11}
                      >
                        {user.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>

          {/* Vertex Inspector & C Adjacency List (4 cols) */}
          <aside aria-label="Vertex inspector" className="lg:col-span-4 flex flex-col gap-gutter-md">
            <section className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant">
                <h2 className="font-title text-title-md text-on-surface">
                  {activeUser.name} ({activeUser.id})
                </h2>
                <span className="font-mono text-mono-sm text-secondary tabular-nums">
                  deg = {incidentEdges.length}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Favourite Movies
                </span>
                <p className="font-body text-body-sm text-on-surface">
                  {favTitles || 'None selected'}
                </p>
              </div>
            </section>

            {/* C Adjacency List Dump */}
            <section className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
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
                      return `[${peerId}: ${e.weight.toFixed(2)}]`;
                    });
                  const isCurrent = u.id === activeUserId;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setActiveUserId(u.id)}
                      className={`text-left p-2 rounded border transition-colors duration-state-change cursor-pointer ${
                        isCurrent
                          ? 'bg-surface-container-high border-primary'
                          : 'bg-surface-container border-outline-variant hover:border-secondary'
                      }`}
                    >
                      <code
                        className={`font-mono text-mono-sm break-all ${
                          isCurrent ? 'text-secondary' : 'text-on-surface-variant'
                        }`}
                      >
                        {u.id} -&gt;{' '}
                        {neighbors.length > 0 ? `${neighbors.join(' -> ')} -> NULL` : 'NULL'}
                      </code>
                    </button>
                  );
                })}
              </div>
            </section>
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

          <div className="w-full overflow-x-auto bg-surface-container-low border border-outline-variant rounded-md">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant w-36">
                    <span className="font-label text-label-sm">Edge (u ↔ v)</span>
                  </th>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant">
                    <span className="font-label text-label-sm">Users</span>
                  </th>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant">
                    <span className="font-label text-label-sm">Shared Movies</span>
                  </th>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant text-right w-28">
                    <span className="font-label text-label-sm">Weight</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {edges.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-4 text-center text-on-surface-variant font-body text-body-md"
                    >
                      No edges meet this weight threshold.
                    </td>
                  </tr>
                ) : (
                  edges.map((edge) => {
                    const isIncident =
                      edge.u.id === activeUserId || edge.v.id === activeUserId;
                    return (
                      <tr
                        key={`${edge.u.id}-${edge.v.id}`}
                        className={`${
                          isIncident ? 'bg-surface-container' : 'hover:bg-surface-container'
                        } transition-colors duration-state-change`}
                      >
                        <td className="px-4 py-3 text-primary tabular-nums font-mono text-mono-md whitespace-nowrap">
                          {edge.u.id} ↔ {edge.v.id}
                        </td>
                        <td className="px-4 py-3 text-on-surface font-body text-body-md whitespace-nowrap">
                          {edge.u.name} &amp; {edge.v.name}
                        </td>
                        <td className="px-4 py-3 text-on-surface-variant font-body text-body-sm">
                          {edge.sharedTitles.join(', ')}
                        </td>
                        <td className="px-4 py-3 text-right text-secondary tabular-nums font-mono text-mono-md">
                          {edge.weight.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
