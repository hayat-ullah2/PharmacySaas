"use client";

import { useState } from "react";
import { Plus, CalendarClock, Check, X, UserX, Printer } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Dropdown } from "@/components/ui/Dropdown";
import { DataTable, type Column } from "@/components/tables/DataTable";
import { EmptyState } from "@/components/ui/States";
import { DOCTORS, APPOINTMENTS } from "@/lib/data";
import { usePharmacyData } from "@/lib/pharmacyData";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/lib/toast";
import { printAppointmentSlip, printAppointmentList, type ReceiptWidth } from "@/lib/receipt";
import type { Appointment, AppointmentStatus, Doctor } from "@/lib/types";

const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** "17:30" → "5:30 PM". */
function fmtTime(t: string): string {
  const [h, m] = t.split(":").map(Number);
  if (Number.isNaN(h)) return t;
  const period = h < 12 ? "AM" : "PM";
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr}:${String(m ?? 0).padStart(2, "0")} ${period}`;
}

/** "2026-11-30" → "Mon, 30 Nov 2026". */
const fmtDate = (s: string) =>
  new Date(`${s}T00:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });

const statusTone: Record<AppointmentStatus, "info" | "success" | "danger" | "warning"> = {
  booked: "info",
  done: "success",
  cancelled: "danger",
  "no-show": "warning",
};

const emptyForm = () => ({ patientName: "", patientPhone: "", doctorId: "", date: ymd(new Date()), timeSlot: "", note: "" });

/** Preferred thermal roll width, shared with checkout (per-browser). */
const receiptWidth = (): ReceiptWidth =>
  typeof window !== "undefined" && localStorage.getItem("medicare.receiptWidth") === "58" ? 58 : 80;

/** Shared appointments view: list (date + doctor filters) + booking + status + thermal prints. */
export function AppointmentsBoard({ homeHref }: { homeHref: string }) {
  const { user } = useAuth();
  const { saveRecord } = usePharmacyData();
  const { toast } = useToast();

  const today = ymd(new Date());
  const [date, setDate] = useState(today);
  const [doctorFilter, setDoctorFilter] = useState("");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);

  // Computed inline so they stay fresh after every save/reload.
  const activeDoctors = DOCTORS.filter((d) => d.active);
  const dayAppointments = [...APPOINTMENTS]
    .filter((a) => a.date === date)
    .sort((a, b) => a.timeSlot.localeCompare(b.timeSlot));
  const shown = doctorFilter ? dayAppointments.filter((a) => a.doctorId === doctorFilter) : dayAppointments;

  const pharmacy = {
    pharmacyName: user?.pharmacyName ?? "Pharmacy",
    pharmacyLogo: user?.pharmacyLogo || undefined,
    pharmacyAddress: user?.pharmacyAddress || undefined,
    pharmacyPhone: user?.pharmacyPhone || undefined,
  };

  const openNew = () => { setForm({ ...emptyForm(), date }); setOpen(true); };

  /** Patient's queue number among a doctor's non-cancelled appointments that day. */
  const queueToken = (doctorId: string, forDate: string, apptId?: string) => {
    const list = [...APPOINTMENTS]
      .filter((a) => a.doctorId === doctorId && a.date === forDate && a.status !== "cancelled")
      .sort((a, b) => a.timeSlot.localeCompare(b.timeSlot));
    if (apptId) {
      const idx = list.findIndex((a) => a.id === apptId);
      return idx >= 0 ? String(idx + 1) : undefined;
    }
    return String(list.length + 1); // next in line (for a brand-new booking)
  };

  const slipFor = (a: Appointment, token?: string) => {
    const doc = DOCTORS.find((d) => d.id === a.doctorId);
    const ok = printAppointmentSlip(
      {
        ...pharmacy,
        token,
        date: fmtDate(a.date),
        time: fmtTime(a.timeSlot),
        patientName: a.patientName,
        patientPhone: a.patientPhone,
        doctorName: a.doctorName,
        specialty: doc?.specialty || undefined,
        fee: doc?.fee,
        note: a.note,
      },
      receiptWidth(),
    );
    if (!ok) toast({ type: "warning", title: "Pop-up blocked", description: "Allow pop-ups to print the slip." });
  };

  const reprintSlip = (a: Appointment) => slipFor(a, queueToken(a.doctorId, a.date, a.id));

  const printList = () => {
    if (shown.length === 0) {
      toast({ type: "info", title: "Nothing to print", description: "No appointments for this selection." });
      return;
    }
    const doctor: Doctor | undefined = doctorFilter ? DOCTORS.find((d) => d.id === doctorFilter) : undefined;
    const ok = printAppointmentList(
      {
        ...pharmacy,
        dateLabel: fmtDate(date),
        doctorName: doctor?.name,
        specialty: doctor?.specialty,
        rows: shown.map((a) => ({ time: fmtTime(a.timeSlot), patient: a.patientName, phone: a.patientPhone, doctor: a.doctorName, status: a.status })),
      },
      receiptWidth(),
    );
    if (!ok) toast({ type: "warning", title: "Pop-up blocked", description: "Allow pop-ups to print the list." });
  };

  const book = async () => {
    const patientName = form.patientName.trim();
    const patientPhone = form.patientPhone.trim();
    if (!patientName || !patientPhone || !form.doctorId || !form.date || !form.timeSlot) {
      toast({ type: "warning", title: "Missing details", description: "Patient name, phone, doctor, date and time are all required." });
      return;
    }
    if (form.date < today) {
      toast({ type: "warning", title: "Past date", description: "Appointments can't be booked for a past date." });
      return;
    }
    const doctor = DOCTORS.find((d) => d.id === form.doctorId);
    if (!doctor) {
      toast({ type: "warning", title: "Select a doctor", description: "Choose a doctor for this appointment." });
      return;
    }
    const clash = APPOINTMENTS.some(
      (a) => a.doctorId === form.doctorId && a.date === form.date && a.timeSlot === form.timeSlot && a.status !== "cancelled",
    );
    if (clash) {
      toast({ type: "warning", title: "Double booking", description: `${doctor.name} already has an appointment at ${fmtTime(form.timeSlot)} on this date.` });
      return;
    }
    const token = queueToken(form.doctorId, form.date); // next in line, before the record is saved
    const appt: Appointment = {
      id: crypto.randomUUID(),
      doctorId: doctor.id,
      doctorName: doctor.name,
      patientName,
      patientPhone,
      date: form.date,
      timeSlot: form.timeSlot,
      status: "booked",
      note: form.note.trim() || undefined,
      createdBy: user?.name ?? "Staff",
      createdAt: new Date().toISOString(),
    };
    setSaving(true);
    try {
      await saveRecord<Appointment>("appointments", appt);
      toast({ type: "success", title: "Appointment booked", description: `${patientName} with ${doctor.name} · ${fmtTime(form.timeSlot)}.` });
      setDate(form.date);
      setOpen(false);
      setForm(emptyForm);
      slipFor(appt, token); // print the patient's slip
    } catch (bookError) {
      toast({ type: "danger", title: "Unable to book", description: bookError instanceof Error ? bookError.message : "Please try again." });
    } finally {
      setSaving(false);
    }
  };

  const setStatus = async (appt: Appointment, status: AppointmentStatus) => {
    try {
      await saveRecord<Appointment>("appointments", { ...appt, status });
      toast({ type: "success", title: "Updated", description: `${appt.patientName} marked ${status}.` });
    } catch (statusError) {
      toast({ type: "danger", title: "Unable to update", description: statusError instanceof Error ? statusError.message : "Please try again." });
    }
  };

  const columns: Column<Appointment>[] = [
    { key: "timeSlot", header: "Time", render: (a) => <span className="font-semibold text-navy-900">{fmtTime(a.timeSlot)}</span> },
    {
      key: "patientName",
      header: "Patient",
      render: (a) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-navy-900">{a.patientName}</p>
          <p className="text-xs text-navy-400">{a.patientPhone}</p>
        </div>
      ),
    },
    { key: "doctorName", header: "Doctor", hideOnMobile: true, render: (a) => <span className="text-navy-700">{a.doctorName}</span> },
    { key: "note", header: "Note", hideOnMobile: true, render: (a) => <span className="text-navy-500">{a.note || "—"}</span> },
    { key: "status", header: "Status", render: (a) => <Badge tone={statusTone[a.status]} className="capitalize">{a.status}</Badge> },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (a) => (
        <Dropdown
          align="right"
          trigger={<button className="rounded-lg px-2 py-1 text-navy-400 hover:bg-navy-100 hover:text-navy-700" aria-label="Appointment actions">•••</button>}
          items={[
            { label: "Print slip", icon: <Printer className="h-4 w-4" />, onClick: () => reprintSlip(a) },
            ...(a.status === "booked"
              ? [
                  { label: "", divider: true },
                  { label: "Mark Done", icon: <Check className="h-4 w-4" />, onClick: () => setStatus(a, "done") },
                  { label: "No-show", icon: <UserX className="h-4 w-4" />, onClick: () => setStatus(a, "no-show") },
                  { label: "", divider: true },
                  { label: "Cancel", icon: <X className="h-4 w-4" />, danger: true, onClick: () => setStatus(a, "cancelled") },
                ]
              : []),
          ]}
        />
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Appointments"
        description="Book walk-in patients with a doctor and track today's schedule."
        breadcrumbs={[{ label: "Home", href: homeHref }, { label: "Appointments" }]}
        actions={
          <Button onClick={openNew}>
            <Plus className="h-4 w-4" /> New Appointment
          </Button>
        }
      />

      <Card>
        <div className="flex flex-col gap-3 border-b border-navy-100 p-4 lg:flex-row lg:items-end">
          <div className="lg:max-w-[11rem]">
            <Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value || today)} />
          </div>
          <div className="lg:max-w-[14rem]">
            <Select
              label="Doctor"
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
              placeholder="All doctors"
              options={[...DOCTORS].sort((a, b) => a.name.localeCompare(b.name)).map((d) => ({ value: d.id, label: d.name }))}
            />
          </div>
          <Button variant="outline" onClick={printList}>
            <Printer className="h-4 w-4" /> Print list
          </Button>
          <p className="text-sm text-navy-500 lg:ml-auto">
            {fmtDate(date)} · {shown.length} appointment{shown.length === 1 ? "" : "s"}
          </p>
        </div>

        <DataTable
          columns={columns}
          rows={shown}
          empty={
            <EmptyState
              icon={<CalendarClock className="h-6 w-6" />}
              title="No appointments"
              description={activeDoctors.length === 0 ? "Add a doctor first (Owner → Doctors), then book an appointment." : "Book a walk-in patient with the New Appointment button."}
            />
          }
        />
      </Card>

      <Modal
        open={open}
        onClose={() => { if (!saving) setOpen(false); }}
        title="New Appointment"
        description="Book a walk-in patient with one of your pharmacy's doctors."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>Cancel</Button>
            <Button onClick={book} loading={saving} disabled={activeDoctors.length === 0}>Book &amp; Print Slip</Button>
          </>
        }
      >
        {activeDoctors.length === 0 ? (
          <div className="rounded-lg bg-warning-50 p-3 text-sm text-warning-700">
            No active doctors yet. The pharmacy owner must add a doctor (Doctors page) before appointments can be booked.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Patient name" required value={form.patientName} onChange={(e) => setForm((f) => ({ ...f, patientName: e.target.value }))} placeholder="e.g. Ahmed Khan" />
              <Input label="Patient phone" required value={form.patientPhone} onChange={(e) => setForm((f) => ({ ...f, patientPhone: e.target.value }))} placeholder="03xx-xxxxxxx" />
            </div>
            <Select
              label="Doctor"
              value={form.doctorId}
              onChange={(e) => setForm((f) => ({ ...f, doctorId: e.target.value }))}
              placeholder="Select a doctor"
              options={activeDoctors.map((d) => ({ value: d.id, label: d.specialty ? `${d.name} · ${d.specialty}` : d.name }))}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Date" type="date" required min={today} value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
              <Input label="Time" type="time" required value={form.timeSlot} onChange={(e) => setForm((f) => ({ ...f, timeSlot: e.target.value }))} />
            </div>
            <Textarea label="Note (optional)" rows={2} value={form.note} onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))} placeholder="Reason for visit, etc." />
          </div>
        )}
      </Modal>
    </div>
  );
}
