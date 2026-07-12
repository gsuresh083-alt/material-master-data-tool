import { useMemo, useState } from "react";
import { ClipboardCheck, CheckCircle2, XCircle, Eye } from "lucide-react";
import { useApp } from "../store/AppStore";
import { useAuth } from "../store/AuthStore";
import type { Material } from "../types";
import { Card, CardBody, CardHeader } from "../components/ui/Card";
import { Button, Field, Textarea } from "../components/ui/controls";
import { EmptyState } from "../components/ui/misc";
import { StatusBadge, RiskBadge, Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { MaterialDetailModal } from "../components/material/MaterialDetailModal";
import { formatDate } from "../utils/cn";

export function Approvals() {
  const { materials, reviewMaterial, pushToast } = useApp();
  const { profile, role, enabled } = useAuth();
  const canReview = role === "reviewer" || role === "admin";

  const [detail, setDetail] = useState<Material | null>(null);
  const [decision, setDecision] = useState<{ material: Material; approve: boolean } | null>(null);
  const [comment, setComment] = useState("");

  const pending = useMemo(
    () =>
      materials
        .filter((m) => m.status === "Submitted")
        .sort((a, b) => (a.submittedAt ?? a.createdAt).localeCompare(b.submittedAt ?? b.createdAt)),
    [materials]
  );

  const mine = useMemo(
    () =>
      materials
        .filter((m) => m.createdBy && m.createdBy === profile?.uid)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 20),
    [materials, profile]
  );

  const confirmDecision = () => {
    if (!decision) return;
    if (!decision.approve && !comment.trim()) {
      pushToast({ title: "A comment is required when rejecting", tone: "warning" });
      return;
    }
    reviewMaterial(decision.material.id, decision.approve, comment.trim());
    pushToast({
      title: decision.approve ? `${decision.material.code} approved` : `${decision.material.code} rejected`,
      body: decision.approve ? "Material is now Active in the catalogue." : "Returned to the requester with your comment.",
      tone: decision.approve ? "success" : "warning"
    });
    setDecision(null);
    setComment("");
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          icon={<ClipboardCheck className="h-4 w-4" />}
          title="Approval Queue"
          subtitle={
            canReview
              ? `${pending.length} material${pending.length === 1 ? "" : "s"} awaiting review · you are signed in as ${role}`
              : "Materials you submit appear here until a reviewer approves them"
          }
        />
        {pending.length === 0 ? (
          <EmptyState title="Nothing awaiting approval" message="New material submissions land here for review." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead>
                <tr className="border-b border-steel-100 text-left text-[11px] uppercase tracking-wide text-steel-500">
                  <th className="px-5 py-2.5 font-semibold">Code</th>
                  <th className="px-5 py-2.5 font-semibold">Short Description</th>
                  <th className="px-5 py-2.5 font-semibold">Requested By</th>
                  <th className="px-5 py-2.5 font-semibold">Submitted</th>
                  <th className="px-5 py-2.5 font-semibold">Completeness</th>
                  <th className="px-5 py-2.5 font-semibold">Duplicate Risk</th>
                  <th className="px-5 py-2.5 font-semibold" />
                </tr>
              </thead>
              <tbody>
                {pending.map((m) => (
                  <tr key={m.id} className="border-b border-steel-50 hover:bg-steel-50">
                    <td className="whitespace-nowrap px-5 py-2.5 font-mono text-xs font-semibold text-signal-600">{m.code}</td>
                    <td className="px-5 py-2.5 text-ink-900">{m.shortDescription}</td>
                    <td className="px-5 py-2.5 text-xs text-steel-500">{m.createdByEmail || "—"}</td>
                    <td className="whitespace-nowrap px-5 py-2.5 text-xs text-steel-500">
                      {formatDate(m.submittedAt ?? m.createdAt)}
                    </td>
                    <td className="px-5 py-2.5 text-xs font-bold text-ink-900">{m.completenessScore}%</td>
                    <td className="px-5 py-2.5">
                      <RiskBadge risk={m.duplicateRisk} />
                    </td>
                    <td className="px-5 py-2.5">
                      <div className="flex justify-end gap-1.5">
                        <Button variant="ghost" onClick={() => setDetail(m)} title="View full record">
                          <Eye className="h-4 w-4" />
                        </Button>
                        {canReview && (
                          <>
                            <Button
                              onClick={() => {
                                setDecision({ material: m, approve: true });
                                setComment("");
                              }}
                            >
                              <CheckCircle2 className="h-4 w-4" /> Approve
                            </Button>
                            <Button
                              variant="danger"
                              onClick={() => {
                                setDecision({ material: m, approve: false });
                                setComment("");
                              }}
                            >
                              <XCircle className="h-4 w-4" /> Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {enabled && (
        <Card>
          <CardHeader title="My Submissions" subtitle="Status of materials you have requested" />
          {mine.length === 0 ? (
            <EmptyState title="No submissions yet" message="Create a material and it will appear here with its approval status." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead>
                  <tr className="border-b border-steel-100 text-left text-[11px] uppercase tracking-wide text-steel-500">
                    <th className="px-5 py-2.5 font-semibold">Code</th>
                    <th className="px-5 py-2.5 font-semibold">Short Description</th>
                    <th className="px-5 py-2.5 font-semibold">Status</th>
                    <th className="px-5 py-2.5 font-semibold">Reviewed By</th>
                    <th className="px-5 py-2.5 font-semibold">Review Comment</th>
                  </tr>
                </thead>
                <tbody>
                  {mine.map((m) => (
                    <tr key={m.id} className="cursor-pointer border-b border-steel-50 hover:bg-steel-50" onClick={() => setDetail(m)}>
                      <td className="whitespace-nowrap px-5 py-2.5 font-mono text-xs font-semibold text-signal-600">{m.code}</td>
                      <td className="px-5 py-2.5 text-ink-900">{m.shortDescription}</td>
                      <td className="px-5 py-2.5">
                        <StatusBadge status={m.status} />
                      </td>
                      <td className="px-5 py-2.5 text-xs text-steel-500">{m.reviewedByEmail || "—"}</td>
                      <td className="max-w-xs px-5 py-2.5 text-xs text-steel-500">{m.reviewComment || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      <MaterialDetailModal material={detail} onClose={() => setDetail(null)} />

      <Modal
        open={Boolean(decision)}
        onClose={() => setDecision(null)}
        title={decision?.approve ? `Approve ${decision.material.code}` : `Reject ${decision?.material.code}`}
        subtitle={decision?.material.shortDescription}
        footer={
          <>
            <Button variant="ghost" onClick={() => setDecision(null)}>
              Cancel
            </Button>
            <Button variant={decision?.approve ? "primary" : "danger"} onClick={confirmDecision}>
              {decision?.approve ? "Confirm Approval" : "Confirm Rejection"}
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          {decision && (
            <div className="flex flex-wrap gap-2">
              <Badge tone="info">Completeness {decision.material.completenessScore}%</Badge>
              <RiskBadge risk={decision.material.duplicateRisk} />
              <Badge>{decision.material.noun}</Badge>
              <Badge>{decision.material.modifier}</Badge>
            </div>
          )}
          <Field
            label={decision?.approve ? "Comment (optional)" : "Rejection Reason"}
            required={!decision?.approve}
            help={decision?.approve ? undefined : "Tell the requester what to fix before resubmitting."}
          >
            <Textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="e.g. Bore diameter missing tolerance…" />
          </Field>
        </div>
      </Modal>
    </div>
  );
}
