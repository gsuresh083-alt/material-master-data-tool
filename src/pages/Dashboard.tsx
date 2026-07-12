import { useMemo } from "react";
import {
  Boxes,
  CheckCircle2,
  Copy,
  AlertTriangle,
  CalendarPlus,
  Tags,
  SlidersHorizontal,
  ClipboardList,
  ArrowRight
} from "lucide-react";
import { useApp } from "../store/AppStore";
import { KpiCard } from "../components/ui/KpiCard";
import { Card, CardBody, CardHeader } from "../components/ui/Card";
import { BarChart, DonutChart, TrendChart, Gauge, type ChartDatum } from "../components/ui/charts";
import { StatusBadge, RiskBadge } from "../components/ui/Badge";
import { Button } from "../components/ui/controls";
import { formatDate, formatNumber } from "../utils/cn";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function Dashboard() {
  const { materials, nouns, modifiers, templates, navigate } = useApp();

  const stats = useMemo(() => {
    const now = new Date();
    const thisMonth = materials.filter((m) => {
      const d = new Date(m.createdAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;

    const byCategory = new Map<string, number>();
    const byIndustry = new Map<string, number>();
    const byNoun = new Map<string, number>();
    const byMonth = new Map<number, number>();

    materials.forEach((m) => {
      const root = m.categoryPath[0] ?? "Other";
      byCategory.set(root, (byCategory.get(root) ?? 0) + 1);
      byIndustry.set(m.industry, (byIndustry.get(m.industry) ?? 0) + 1);
      byNoun.set(m.noun, (byNoun.get(m.noun) ?? 0) + 1);
      const month = new Date(m.createdAt).getMonth();
      byMonth.set(month, (byMonth.get(month) ?? 0) + 1);
    });

    const toSorted = (map: Map<string, number>, limit?: number): ChartDatum[] =>
      [...map.entries()]
        .map(([label, value]) => ({ label, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, limit);

    const duplicates = materials.filter((m) => m.duplicateRisk >= 75).length;
    const incomplete = materials.filter((m) => m.completenessScore < 70).length;
    const avgCompleteness = Math.round(materials.reduce((s, m) => s + m.completenessScore, 0) / Math.max(1, materials.length));

    return {
      total: materials.length,
      active: materials.filter((m) => m.status === "Active").length,
      duplicates,
      incomplete,
      thisMonth,
      avgCompleteness,
      duplicateRate: Math.round((duplicates / Math.max(1, materials.length)) * 100),
      categoryData: toSorted(byCategory, 7),
      industryData: toSorted(byIndustry, 6),
      nounData: toSorted(byNoun, 7),
      monthData: MONTHS.slice(0, 7).map((label, i) => ({ label, value: byMonth.get(i) ?? 0 }))
    };
  }, [materials]);

  const recent = useMemo(
    () => [...materials].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 8),
    [materials]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard label="Total Materials" value={formatNumber(stats.total)} icon={<Boxes className="h-4 w-4" />} hint="In master catalogue" />
        <KpiCard label="Active Materials" value={formatNumber(stats.active)} icon={<CheckCircle2 className="h-4 w-4" />} tone="success" hint={`${Math.round((stats.active / Math.max(1, stats.total)) * 100)}% of total`} />
        <KpiCard label="Potential Duplicates" value={stats.duplicates} icon={<Copy className="h-4 w-4" />} tone="danger" hint="Risk ≥ 75%" />
        <KpiCard label="Incomplete Specs" value={stats.incomplete} icon={<AlertTriangle className="h-4 w-4" />} tone="warning" hint="Completeness < 70%" />
        <KpiCard label="Created This Month" value={stats.thisMonth} icon={<CalendarPlus className="h-4 w-4" />} hint="New records" />
        <KpiCard label="Nouns" value={nouns.length} icon={<Tags className="h-4 w-4" />} hint="Classified nouns" />
        <KpiCard label="Modifiers" value={modifiers.length} icon={<SlidersHorizontal className="h-4 w-4" />} hint="Mapped modifiers" />
        <KpiCard label="Attribute Templates" value={templates.length} icon={<ClipboardList className="h-4 w-4" />} hint="Specification templates" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Materials by Category" subtitle="Distribution across the industrial taxonomy" />
          <CardBody>
            <BarChart data={stats.categoryData} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Materials by Plant / Industry" subtitle="Where materials are consumed" />
          <CardBody>
            <DonutChart data={stats.industryData} centerValue={formatNumber(stats.total)} centerLabel="Materials" />
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader title="Materials Created by Month" subtitle="Creation trend (current year)" />
          <CardBody>
            <TrendChart data={stats.monthData} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Top Nouns Used" subtitle="Most common material nouns" />
          <CardBody>
            <BarChart data={stats.nounData} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Quality & Duplicate Rate" subtitle="Governance health indicators" />
          <CardBody>
            <div className="flex items-center justify-around">
              <Gauge value={stats.avgCompleteness} label="Data Completeness" />
              <Gauge value={stats.duplicateRate} label="Duplicate Rate" />
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Recent Material Records"
          subtitle="Latest additions to the master catalogue"
          action={
            <Button variant="ghost" onClick={() => navigate("catalogue")}>
              View all <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-steel-100 text-left text-[11px] uppercase tracking-wide text-steel-500">
                <th className="px-5 py-2.5 font-semibold">Code</th>
                <th className="px-5 py-2.5 font-semibold">Short Description</th>
                <th className="px-5 py-2.5 font-semibold">Category</th>
                <th className="px-5 py-2.5 font-semibold">Completeness</th>
                <th className="px-5 py-2.5 font-semibold">Duplicate Risk</th>
                <th className="px-5 py-2.5 font-semibold">Status</th>
                <th className="px-5 py-2.5 font-semibold">Created</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((m) => (
                <tr
                  key={m.id}
                  onClick={() => navigate("catalogue", { materialId: m.id })}
                  className="cursor-pointer border-b border-steel-50 hover:bg-steel-50"
                >
                  <td className="whitespace-nowrap px-5 py-2.5 font-mono text-xs font-semibold text-signal-600">{m.code}</td>
                  <td className="px-5 py-2.5 text-ink-900">{m.shortDescription}</td>
                  <td className="whitespace-nowrap px-5 py-2.5 text-steel-500">{m.categoryPath[0]}</td>
                  <td className="px-5 py-2.5">
                    <span className="text-xs font-semibold text-ink-900">{m.completenessScore}%</span>
                  </td>
                  <td className="px-5 py-2.5">
                    <RiskBadge risk={m.duplicateRisk} />
                  </td>
                  <td className="px-5 py-2.5">
                    <StatusBadge status={m.status} />
                  </td>
                  <td className="whitespace-nowrap px-5 py-2.5 text-xs text-steel-500">{formatDate(m.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
