'use client';

import Link from 'next/link';
import { useState } from 'react';
import tradeBook from '@/data/discretionary-trades.json';

type Trade = (typeof tradeBook.trades)[number];
const bp = process.env.NEXT_PUBLIC_BASE_PATH || '';
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function pnlFor(trade: Trade) {
  if (trade.currentPrice === null || trade.size === null) return null;
  const points = trade.direction === 'Short'
    ? (trade.entryPrice - trade.currentPrice) * trade.size
    : (trade.currentPrice - trade.entryPrice) * trade.size;
  return { points, dollars: points * trade.pointValueUsd };
}

function moveFor(trade: Trade) {
  if (trade.currentPrice === null) return null;
  const points = trade.direction === 'Short'
    ? trade.entryPrice - trade.currentPrice
    : trade.currentPrice - trade.entryPrice;
  return { points, percentage: (points / trade.entryPrice) * 100 };
}

function signedNumber(value: number) {
  return `${value >= 0 ? '+' : ''}${value.toLocaleString('en-US', { maximumFractionDigits: 3 })}`;
}

export function DiscretionaryTradeJournal() {
  const [selected, setSelected] = useState<Trade | null>(null);

  return (
    <main className="min-h-screen">
      <header className="noise-bg border-b border-border">
        <div className="relative mx-auto max-w-6xl px-6 py-12 md:py-16">
          <Link href="/" className="inline-flex text-sm text-muted hover:text-white transition-colors mb-7">Strategy Dashboard</Link>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-accent font-semibold">Active positions</div>
              <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-white">Discretionary Trades</h1>
              <p className="mt-3 max-w-2xl text-base text-muted leading-relaxed">Technical-analysis swing trades held from days to months across index futures, commodities, stocks and crypto.</p>
            </div>
            <div className="rounded-lg border border-warn/25 bg-warn/10 px-4 py-3 text-sm text-warn">{tradeBook.trades.length} active swing trades</div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {tradeBook.trades.map((trade) => {
            const pnl = pnlFor(trade);
            const move = moveFor(trade);
            const isLong = trade.direction === 'Long';
            return (
              <button key={trade.id} onClick={() => setSelected(trade)} className="strategy-card overflow-hidden rounded-2xl border border-border bg-bg-card text-left">
                <img src={`${bp}${trade.chart}`} alt={`${trade.name} technical-analysis chart`} className="aspect-[16/9] w-full object-cover" />
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.16em] text-muted">{trade.timeframe} · {trade.market}</div>
                      <h2 className="mt-1 text-2xl font-bold text-white">{trade.symbol}</h2>
                      <p className="text-sm text-muted">{trade.name}</p>
                    </div>
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${isLong ? 'border-good/30 bg-good/10 text-good' : 'border-bad/30 bg-bad/10 text-bad'}`}>{trade.direction.toUpperCase()}</span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 text-sm">
                    <div><div className="text-[11px] uppercase tracking-wider text-muted">Entry</div><div className="mt-1 font-semibold text-white">{trade.entryPrice.toLocaleString()}</div></div>
                    <div><div className="text-[11px] uppercase tracking-wider text-muted">Short-term target</div><div className="mt-1 font-semibold text-good">{trade.shortTermTarget}</div></div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted"><span>{pnl && move ? `${pnl.dollars >= 0 ? '+' : ''}${money.format(pnl.dollars)} · ${signedNumber(move.percentage)}%` : move ? `${signedNumber(move.points)} · ${signedNumber(move.percentage)}%` : 'Open details'}</span><span className="text-white">View trade</span></div>
                </div>
              </button>
            );
          })}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted">This page records discretionary trade theses and levels for personal tracking. It is not investment advice or a recommendation to trade.</p>
      </section>

      {selected && <TradeModal trade={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}

function TradeModal({ trade, onClose }: { trade: Trade; onClose: () => void }) {
  const pnl = pnlFor(trade);
  const move = moveFor(trade);
  const isLong = trade.direction === 'Long';
  return (
    <div className="modal-overlay fixed inset-0 z-50 flex items-end bg-black/75 p-0 md:items-center md:justify-center md:p-6" onClick={onClose}>
      <div className="modal-panel max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-t-2xl border border-border bg-bg-modal md:rounded-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-bg-modal/95 px-5 py-4 backdrop-blur md:px-7">
          <div><div className="text-xs uppercase tracking-[0.16em] text-muted">Discretionary trade</div><div className="mt-1 text-xl font-bold text-white">{trade.symbol} · {trade.name}</div></div>
          <button onClick={onClose} aria-label="Close trade details" className="rounded-lg border border-border px-3 py-1.5 text-sm text-muted hover:text-white">Close</button>
        </div>
        <div className="p-5 md:p-7">
          <img src={`${bp}${trade.chart}`} alt={`${trade.name} technical-analysis chart`} className="w-full rounded-xl border border-border" />
          <div className="mt-7 grid gap-7 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="flex items-center gap-3"><span className={`rounded-full border px-3 py-1 text-xs font-semibold ${isLong ? 'border-good/30 bg-good/10 text-good' : 'border-bad/30 bg-bad/10 text-bad'}`}>{trade.direction.toUpperCase()}</span><span className="text-sm text-muted">{trade.timeframe}</span></div>
              <h3 className="mt-5 text-sm font-semibold text-white">Trade thesis</h3>
              <p className="mt-3 text-sm leading-7 text-white/75">{trade.thesis}</p>
              <h3 className="mt-6 text-sm font-semibold text-white">Method</h3>
              <div className="mt-3 flex flex-wrap gap-2">{trade.methods.map((method) => <span key={method} className="rounded-full border border-border bg-black/15 px-3 py-1.5 text-xs text-white/75">{method}</span>)}</div>
            </div>
            <div className="rounded-xl border border-border bg-black/15 p-5">
              <h3 className="text-sm font-semibold text-white">Trade details</h3>
              <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5">
                <Metric label="Entry" value={trade.entryPrice.toLocaleString()} />
                <Metric label="Entry dates" value={trade.entryLabel} />
                <Metric label="Short-term" value={trade.shortTermTarget} good />
                <Metric label="Long-term" value={trade.longTermTarget} good />
                {pnl && move ? <><Metric label="Current price" value={trade.currentPrice!.toLocaleString()} /><Metric label="Unrealized P&L" value={`${pnl.dollars >= 0 ? '+' : ''}${money.format(pnl.dollars)} · ${signedNumber(move.percentage)}%`} good={pnl.dollars >= 0} /></> : move ? <><Metric label="Current price" value={trade.currentPrice!.toLocaleString()} /><Metric label="Unrealized move" value={`${signedNumber(move.points)} · ${signedNumber(move.percentage)}%`} good={move.points >= 0} /></> : <Metric label="Current mark" value="To be updated" />}
              </dl>
              {!pnl && <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted">Position size has not been supplied, so the journal shows the marked move and percentage return rather than dollar P&amp;L.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, good = false }: { label: string; value: string; good?: boolean }) {
  return <div><dt className="text-[11px] uppercase tracking-wider text-muted">{label}</dt><dd className={`mt-1 text-sm font-semibold leading-snug ${good ? 'text-good' : 'text-white'}`}>{value}</dd></div>;
}
