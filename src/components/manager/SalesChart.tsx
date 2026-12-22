import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { formatPrice } from '@/lib/format'

const config = { sales: { label: 'Sales', color: 'var(--primary)' } } satisfies ChartConfig

const dayLabel = (iso: string, days: number) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', days > 7 ? { day: 'numeric', month: 'short' } : { weekday: 'short' })

// One series (daily order value), so no legend: the card title names it
export function SalesChart({ data, days }: { data: { date: string; sales: number; orders: number }[]; days: number }) {
  return (
    <ChartContainer config={config} className="aspect-auto h-64 w-full">
      <BarChart data={data} margin={{ left: 4, right: 4, top: 8 }} barCategoryGap={days > 7 ? 2 : 8}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={16}
          tickFormatter={(v: string) => dayLabel(v, days)}
        />
        <YAxis tickLine={false} axisLine={false} width={56} tickCount={4} allowDecimals={false} tickFormatter={(v: number) => (v >= 1000 ? `৳${v / 1000}k` : `৳${v}`)} />
        <ChartTooltip
          cursor={{ fill: 'var(--muted)', opacity: 0.6 }}
          content={
            <ChartTooltipContent
              labelFormatter={(_, payload) => {
                const row = payload?.[0]?.payload as { date: string; orders: number } | undefined
                return row ? `${new Date(`${row.date}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}, ${row.orders} order${row.orders === 1 ? '' : 's'}` : ''
              }}
              formatter={(value) => (
                <span className="flex w-full justify-between gap-4">
                  <span className="text-muted-foreground">Sales</span>
                  <span className="font-medium tabular-nums">{formatPrice(Number(value))}</span>
                </span>
              )}
            />
          }
        />
        <Bar dataKey="sales" fill="var(--color-sales)" radius={[4, 4, 0, 0]} maxBarSize={36} />
      </BarChart>
    </ChartContainer>
  )
}
