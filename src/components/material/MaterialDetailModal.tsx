import type { Material } from "../../types";
import { Modal } from "../ui/Modal";
import { KeyValue } from "../ui/misc";
import { StatusBadge, RiskBadge } from "../ui/Badge";
import { ProgressBar } from "../ui/charts";
import { formatDate } from "../../utils/cn";

export function MaterialDetailModal({ material, onClose }: { material: Material | null; onClose: () => void }) {
  return (
    <Modal
      open={Boolean(material)}
      onClose={onClose}
      title={material?.code ?? ""}
      subtitle={material?.shortDescription}
      size="lg"
    >
      {material && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={material.status} />
            <RiskBadge risk={material.duplicateRisk} />
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-500">Long Description</p>
            <p className="mt-1 rounded-lg bg-steel-50 px-3 py-2 font-mono text-xs leading-relaxed text-ink-800">
              {material.longDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-steel-100 p-3">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-steel-500">Classification</p>
              <KeyValue label="Category" value={material.categoryPath.join(" › ")} />
              <KeyValue label="Noun" value={material.noun} />
              <KeyValue label="Modifier" value={material.modifier} />
              <KeyValue label="Plant" value={material.plant} />
              <KeyValue label="Industry" value={material.industry} />
              <KeyValue label="Created" value={formatDate(material.createdAt)} />
            </div>
            <div className="rounded-xl border border-steel-100 p-3">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-steel-500">Sourcing</p>
              <KeyValue label="Manufacturer" value={material.manufacturer} />
              <KeyValue label="Model" value={material.model} />
              <KeyValue label="Part Number" value={material.partNumber} />
              <div className="mt-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-steel-500">Completeness</span>
                  <span className="font-semibold text-ink-900">{material.completenessScore}%</span>
                </div>
                <ProgressBar value={material.completenessScore} className="mt-1" />
              </div>
            </div>
          </div>

          {(material.createdByEmail || material.reviewedByEmail) && (
            <div className="rounded-xl border border-steel-100 p-3">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-steel-500">Approval Workflow</p>
              <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                <KeyValue label="Requested By" value={material.createdByEmail} />
                <KeyValue label="Submitted" value={material.submittedAt ? formatDate(material.submittedAt) : undefined} />
                <KeyValue label="Reviewed By" value={material.reviewedByEmail} />
                <KeyValue label="Reviewed" value={material.reviewedAt ? formatDate(material.reviewedAt) : undefined} />
              </div>
              {material.reviewComment && (
                <p className="mt-2 rounded-lg bg-steel-50 px-3 py-2 text-xs text-ink-800">
                  <span className="font-semibold">Review comment:</span> {material.reviewComment}
                </p>
              )}
            </div>
          )}

          <div className="rounded-xl border border-steel-100 p-3">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-steel-500">Technical Attributes</p>
            <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {Object.entries(material.specifications)
                .filter(([, v]) => v !== "" && v !== undefined)
                .map(([k, v]) => (
                  <KeyValue key={k} label={k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())} value={String(v)} />
                ))}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
