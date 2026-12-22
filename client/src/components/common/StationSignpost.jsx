import React from 'react';

export default function StationSignpost({ station, depth, title, subtitle }) {
  return (
    <div className="mb-6 flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-kelp pb-3 gap-2">
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center px-2 py-0.5 border border-kelp bg-trench text-signal font-mono text-xs tracking-wider font-medium">
          {station}
        </span>
        <span className="font-mono text-xs text-brass tracking-wider">
          / {depth}
        </span>
        <h2 className="text-xl sm:text-2xl font-display text-sand tracking-wide uppercase">
          {title}
        </h2>
      </div>
      {subtitle && (
        <span className="font-mono text-xs text-mist tracking-tight">
          {subtitle}
        </span>
      )}
    </div>
  );
}
