"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, Stethoscope } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Toggle } from "@/components/ui/Toggle";
import { Dropdown } from "@/components/ui/Dropdown";
import { DataTable, type Column } from "@/components/tables/DataTable";
import { EmptyState } from "@/components/ui/States";
import { DOCTORS } from "@/lib/data";
import { usePharmacyData } from "@/lib/pharmacyData";
import { useToast } from "@/lib/toast";
import { formatRs, cn } from "@/lib/utils";
import type { Doctor } from "@/lib/types";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** "17:00" → "5:00 PM". */
function fmtTime(t: string): string {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  if (Number.isNaN(h)) return t;
  const period = h < 12 ? "AM" : "PM";
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr}:${String(m ?? 0).padStart(2, "0")} ${period}`;
}

const emptyForm = () => ({
  name: "",
  specialty: "",
  availableDays: [] as string[],
  availableFrom: "",
  availableTo: "",
  fee: "",
  phone: "",
  active: true,
});

export default function DoctorsPage() {
  const { toast } = useToast();
  const { saveRecord, deleteRecord } = usePharmacyData();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editTarget, setEditTarget] = useState<Doctor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Doctor | null>(null);
  const [form, setForm] = useState(emptyForm);

  const doctors = [...DOCTORS].sort((a, b) => a.name.localeCompare(b.name));

  const openNew = () => { setEditTarget(null); setForm(emptyForm()); setOpen(true); };
  const openEdit = (d: Doctor) => {
    setEditTarget(d);
    setForm({
      name: d.name,
      specialty: d.specialty,
      availableDays: d.availableDays ?? [],
      availableFrom: d.availableFrom ?? "",
      availableTo: d.availableTo ?? "",
      fee: d.fee != null ? String(d.fee) : "",
      phone: d.phone ?? "",
      active: d.active,
    });
    setOpen(true);
  };

  const toggleDay = (day: string) =>
    setForm((f) => ({ ...f, availableDays: f.availableDays.includes(day) ? f.availableDays.filter((x) => x !== day) : [...f.availableDays, day] }));

  const save = async () => {
    const name = form.name.trim();
    const specialty = form.specialty.trim();
    if (name.length < 2) {
      toast({ type: "warning", title: "Name required", description: "Enter the doctor's name (at least 2 characters)." });
      return;
    }
    if (form.availableFrom && form.availableTo && form.availableTo <= form.availableFrom) {
      toast({ type: "warning", title: "Check the time", description: "The 'to' time must be after the 'from' time." });
      return;
    }
    const feeNum = form.fee.trim() ? Number(form.fee) : undefined;
    if (feeNum != null && (!Number.isFinite(feeNum) || feeNum < 0)) {
      toast({ type: "warning", title: "Invalid fee", description: "Consultation fee must be a non-negative number." });
      return;
    }
    setSaving(true);
    try {
      await saveRecord<Doctor>("doctors", {
        id: editTarget?.id ?? crypto.randomUUID(),
        name,
        specialty,
        availableDays: form.availableDays,
        availableFrom: form.availableFrom,
        availableTo: form.availableTo,
        fee: feeNum,
        phone: form.phone.trim() || undefined,
        active: form.active,
      });
      toast({ type: "success", title: editTarget ? "Doctor updated" : "Doctor added", description: `${name} saved.` });
      setOpen(false);
      setForm(emptyForm());
    } catch (saveError) {
      toast({ type: "danger", title: "Unable to save doctor", description: saveError instanceof Error ? saveError.message : "Please try again." });
    } finally {
      setSaving(false);
    }
  };

  const columns: Column<Doctor>[] = [
    {
      key: "name",
      header: "Doctor",
      render: (d) => (
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
            <Stethoscope className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold text-navy-900">{d.name}</p>
            <p className="truncate text-xs text-navy-400">{d.specialty || "—"}</p>
          </div>
        </div>
      ),
    },
    { key: "availableDays", header: "Days", hideOnMobile: true, render: (d) => <span className="text-navy-600">{d.availableDays?.length ? d.availableDays.join(", ") : "—"}</span> },
    { key: "availableFrom", header: "Hours", hideOnMobile: true, render: (d) => <span className="text-navy-600">{d.availableFrom ? `${fmtTime(d.availableFrom)}–${fmtTime(d.availableTo)}` : "—"}</span> },
    { key: "fee", header: "Fee", align: "right", hideOnMobile: true, render: (d) => <span className="text-navy-700">{d.fee != null ? formatRs(d.fee) : "—"}</span> },
    { key: "phone", header: "Phone", hideOnMobile: true, render: (d) => <span className="text-navy-500">{d.phone || "—"}</span> },
    { key: "active", header: "Status", render: (d) => <Badge tone={d.active ? "success" : "navy"}>{d.active ? "Active" : "Inactive"}</Badge> },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (d) => (
        <Dropdown
          align="right"
          trigger={<button className="rounded-lg px-2 py-1 text-navy-400 hover:bg-navy-100 hover:text-navy-700" aria-label="Doctor actions">•••</button>}
          items={[
            { label: "Edit", icon: <Pencil className="h-4 w-4" />, onClick: () => openEdit(d) },
            { label: "", divider: true },
            { label: "Delete", icon: <Trash2 className="h-4 w-4" />, danger: true, onClick: () => setDeleteTarget(d) },
          ]}
        />
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Doctors"
        description="Manage the doctors who consult at your pharmacy."
        breadcrumbs={[{ label: "Home", href: "/admin/dashboard" }, { label: "Clinic" }, { label: "Doctors" }]}
        actions={
          <Button onClick={openNew}>
            <Plus className="h-4 w-4" /> Add Doctor
          </Button>
        }
      />

      <Card>
        <DataTable
          columns={columns}
          rows={doctors}
          empty={
            <EmptyState
              icon={<Stethoscope className="h-6 w-6" />}
              title="No doctors yet"
              description="Add a doctor so counter staff can book patient appointments."
            />
          }
        />
      </Card>

      {/* Add / edit doctor */}
      <Modal
        open={open}
        onClose={() => { if (!saving) setOpen(false); }}
        title={editTarget ? "Edit Doctor" : "Add Doctor"}
        description={editTarget ? "Update this doctor's details." : "Add a doctor who consults at your pharmacy."}
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>Cancel</Button>
            <Button onClick={save} loading={saving} disabled={!form.name.trim()}>{editTarget ? "Save Changes" : "Save Doctor"}</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Dr. Sara Ahmed" />
            <Input label="Specialty" value={form.specialty} onChange={(e) => setForm((f) => ({ ...f, specialty: e.target.value }))} placeholder="e.g. General Physician" />
          </div>

          <div>
            <p className="mb-1.5 text-sm font-medium text-navy-700">Available days</p>
            <div className="flex flex-wrap gap-2">
              {DAYS.map((day) => {
                const on = form.availableDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-sm font-medium transition",
                      on ? "border-primary-500 bg-primary-50 text-primary-700" : "border-navy-200 bg-white text-navy-600 hover:bg-navy-50",
                    )}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Available from" type="time" value={form.availableFrom} onChange={(e) => setForm((f) => ({ ...f, availableFrom: e.target.value }))} />
            <Input label="Available to" type="time" value={form.availableTo} onChange={(e) => setForm((f) => ({ ...f, availableTo: e.target.value }))} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Consultation fee (Rs, optional)" type="number" min={0} value={form.fee} onChange={(e) => setForm((f) => ({ ...f, fee: e.target.value }))} placeholder="e.g. 1000" />
            <Input label="Phone (optional)" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="03xx-xxxxxxx" />
          </div>

          <Toggle label="Active (available for booking)" checked={form.active} onChange={(v) => setForm((f) => ({ ...f, active: v }))} />
        </div>
      </Modal>

      {/* Delete confirmation */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Remove doctor"
        description={`Remove ${deleteTarget?.name}? Existing appointments are kept, but new bookings for this doctor won't be possible.`}
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button
              variant="danger"
              onClick={async () => {
                if (!deleteTarget) return;
                try {
                  await deleteRecord("doctors", deleteTarget.id);
                  toast({ type: "success", title: "Doctor removed", description: `${deleteTarget.name} removed.` });
                  setDeleteTarget(null);
                } catch (deleteError) {
                  toast({ type: "danger", title: "Unable to remove doctor", description: deleteError instanceof Error ? deleteError.message : "Please try again." });
                }
              }}
            >
              Remove
            </Button>
          </>
        }
      >
        <div className="flex items-center gap-3 rounded-lg bg-danger-50 p-3 text-sm text-danger-700">
          <Trash2 className="h-5 w-5 shrink-0" />
          Tip: to just pause bookings, edit the doctor and turn off “Active” instead of removing.
        </div>
      </Modal>
    </div>
  );
}
