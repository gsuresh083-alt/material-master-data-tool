import { useMemo, useState } from "react";
import { ShieldCheck, Factory, Hash, Ruler, Type } from "lucide-react";
import { useApp } from "../store/AppStore";
import { buildDataQualityIssues, getQualityMetrics } from "../services/dataQuality";
import { Card, CardBody, CardHeader } from "../components/ui/Card";
import { Gauge, ProgressBar } from "../components/ui/charts";
import { KpiCard } from "../components/ui/KpiCard";
import { Badge } from "../components/ui/Badge";
import { Select } from "../components/ui/controls";
import { EmptyState } from "../components/ui/misc";

export function DataQuality() {
  const { materials, templates } = useApp();
  const [severity, setSeverity] = useState("");

  const issues = useMemo(() => buildDataQualityIssues(materials, templates), [materials, templates]);
  const metrics = useMemo(() => getQualityMetrics(materials, issues), [materials, issues]);

  const filtered = severity ? issues.filter((i) => i.severity === severity) : issues;

  const severityTone = (s: string) => (s === "High" ? "danger" : s === "Medium" ? "warning" : "info") as "danger" | "warning" | "info";

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader icon={<ShieldCheck className="h-4 w-4" />} title="Overall Data Quality Score" subtitle="Weighted governance health" />
          <CardBody className="flex justify-center py-6">
            <Gauge value={metrics.score} label="Quality Score" />
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader title="Quality Dimensions" subtitle="Completeness and consistency indicators" />
          <CardBody className="space-y-4">
            {[
              { label: "Description Completeness", value: metrics.descriptionCompleteness },
              { label: "Attribute Completeness", value: metrics.attributeCompleteness },
              { label: "Duplicate Percentage", value: metrics.duplicatePercentage, invert: true },
              { label: "Missing Manufacturer", value: metrics.missingManufacturer, invert: true },
              { label: "Missing Part Number", value: metrics.missingPartNumber, invert: true }
            ].map((row) => (
              <div key={row.label}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-800">{row.label}</span>
                  <span className="font-bold text-ink-900">{row.value}%</span>
                </div>
                <ProgressBar
                  value={row.value}
                  tone={row.invert ? (row.value >= 30 ? "red" : row.value >= 15 ? "amber" : "signal") : row.value >= 80 ? "signal" : row.value >= 60 ? "amber" : "red"}
                />
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard label="Missing Manufacturer" value={`${metrics.missingManufacturer}%`} icon={<Factory className="h-4 w-4" />} tone="warning" hint="Of all materials" />
        <KpiCard label="Missing Part Number" value={`${metrics.missingPartNumber}%`} icon={<Hash className="h-4 w-4" />} tone="warning" hint="Of all materials" />
        <KpiCard label="Invalid Unit Formatting" value={metrics.invalidUnitFormatting} icon={<Ruler className="h-4 w-4" />} tone="danger" hint="Long descriptions" />
        <KpiCard label="Non-standard Descriptions" value={metrics.nonStandardDescriptions} icon={<Type className="h-4 w-4" />} tone="danger" hint="Casing violations" />
      </div>

      <Card>
        <CardHeader
          title="Data Quality Issues"
          subtitle={`${filtered.length} issues detected by rule engine`}
          action={
            <Select className="w-40" value={severity} onChange={(e) => setSeverity(e.target.value)}>
              <option value="">All severities</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </Select>
          }
        />
        {filtered.length === 0 ? (
          <EmptyState title="No issues at this severity" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm">
              <thead>
                <tr className="border-b border-steel-100 text-left text-[11px] uppercase tracking-wide text-steel-500">
                  <th className="px-5 py-2.5 font-semibold">Material</th>
                  <th className="px-5 py-2.5 font-semibold">Severity</th>
                  <th className="px-5 py-2.5 font-semibold">Issue</th>
                  <th className="px-5 py-2.5 font-semibold">Field</th>
                  <th className="px-5 py-2.5 font-semibold">Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 60).map((issue) => (
                  <tr key={issue.id} className="border-b border-steel-50 hover:bg-steel-50">
                    <td className="whitespace-nowrap px-5 py-2.5 font-mono text-xs font-semibold text-signal-600">{issue.materialCode}</td>
                    <td className="px-5 py-2.5">
                      <Badge tone={severityTone(issue.severity)}>{issue.severity}</Badge>
                    </td>
                    <td className="px-5 py-2.5 text-xs font-medium text-ink-900">{issue.issue}</td>
                    <td className="px-5 py-2.5 text-xs text-steel-500">{issue.field}</td>
                    <td className="max-w-md px-5 py-2.5 text-xs text-steel-500">{issue.recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length > 60 && (
              <p className="border-t border-steel-100 px-5 py-2 text-xs text-steel-500">Showing first 60 of {filtered.length} issues.</p>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
