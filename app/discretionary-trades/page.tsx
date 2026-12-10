import Link from 'next/link';
import tradeBook from '@/data/discretionary-trades.json';

const bp = process.env.NEXT_PUBLIC_BASE_PATH || '';
const trade = tradeBook.trades[0];
const points = (trade.entryPrice - trade.currentPrice) * trade.size;
const unrealizedPnl = points * trade.pointValueUsd;
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function DiscretionaryTradesPage() {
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
            <div className="rounded-lg border border-warn/25 bg-warn/10 px-4 py-3 text-sm text-warn">1 active swing trade</div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <article className="overflow-hidden rounded-2xl border border-border bg-bg-card shadow-2xl shadow-black/20">
          <div className="bg-black/25 p-3 md:p-5">
            <img src={`${bp}/charts/es-swing-trade-v1.png`} alt="Weekly ES chart showing long-term trend-line rejection, RSI and MACD bearish divergence, 7,657 short entry and 5,650 target" className="w-full rounded-lg border border-border object-cover" />
          </div>

          <div className="grid gap-8 border-t border-border p-6 md:grid-cols-[1.25fr_1fr] md:p-8">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-muted">Trade 01 · Index futures</div>
                  <h2 className="mt-2 text-3xl font-bold text-white">ES</h2>
                  <p className="mt-1 text-base text-muted">S&amp;P 500 Futures</p>
                </div>
                <span className="rounded-full border border-bad/30 bg-bad/10 px-3 py-1 text-xs font-semibold text-bad">SHORT</span>
              </div>
              <div className="mt-6 border-t border-border pt-6">
                <h3 className="text-sm font-semibold text-white">Trade thesis</h3>
                <p className="mt-3 text-sm leading-7 text-white/75">ES reached a long-term weekly trend line drawn from the 1970s. During the week of 10 August, price tested the red resistance line and then rejected it. The short was entered after that rejection was confirmed. RSI and MACD had also been making lower highs for months as price pushed upward, adding bearish momentum divergence to the reversal thesis. The objective is a potential bull-cycle high followed by a move roughly 2,000 points below entry.</p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-black/15 p-5 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-white">Live trade details</h3>
                <span className="text-[11px] text-muted">Marked {tradeBook.lastUpdated}</span>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5">
                <Metric label="Short price" value={trade.entryPrice.toLocaleString()} />
                <Metric label="Current price" value={trade.currentPrice.toLocaleString()} />
                <Metric label="Size" value={`${trade.size} ES`} />
                <Metric label="Unrealized P&amp;L" value={`+${money.format(unrealizedPnl)}`} good />
                <Metric label="Open gain" value={`+${points.toLocaleString()} points`} good />
                <Metric label="Target" value={trade.target.toLocaleString()} />
              </dl>
              <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted">ES is valued at $50 per index point per contract. Update <code className="text-white/70">currentPrice</code> in the trade record each week and the displayed P&amp;L recalculates automatically.</p>
            </div>
          </div>
        </article>

        <p className="mt-5 text-xs leading-relaxed text-muted">This page records discretionary trade theses and levels for personal tracking. It is not investment advice or a recommendation to trade.</p>
      </section>
    </main>
  );
}

function Metric({ label, value, good = false }: { label: string; value: string; good?: boolean }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-wider text-muted">{label}</dt>
      <dd className={`mt-1 text-lg font-semibold metric-value ${good ? 'text-good' : 'text-white'}`}>{value}</dd>
    </div>
  );
}
