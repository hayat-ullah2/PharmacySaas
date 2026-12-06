"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Pill, Minus, Plus, ShoppingCart, ArrowLeft, ShieldAlert, Check, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DataTable, type Column } from "@/components/tables/DataTable";
import { EmptyState } from "@/components/ui/States";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { MEDICINES, BATCHES } from "@/lib/data";
import { formatRs, formatDate } from "@/lib/utils";
import { cldThumb } from "@/lib/img";
import { useCart } from "@/lib/cart";
import { posUnits, baseUnit, unitPriceLabel } from "@/lib/units";
import { useToast } from "@/lib/toast";
import type { Batch, MedicineUnit } from "@/lib/types";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { addItem, saleType, items } = useCart();
  const { toast } = useToast();
  const [qtys, setQtys] = useState<Record<string, number>>({});
  const [added, setAdded] = useState(false);

  const medicine = MEDICINES.find((m) => m.id === params.id);

  if (!medicine) {
    return (
      <div>
        <Card>
          <EmptyState
            icon={<Pill className="h-6 w-6" />}
            title="Product not found"
            description="This medicine is not available in the store."
            action={<Link href="/manager/store"><Button variant="outline"><ArrowLeft className="h-4 w-4" /> Back to Store</Button></Link>}
          />
        </Card>
      </div>
    );
  }

  const batches = BATCHES.filter((b) => b.medicineId === medicine.id);
  const outOfStock = medicine.stock <= 0;
  const units = posUnits(medicine, saleType);
  const refUnit = units[units.length - 1] ?? baseUnit(medicine); // smallest sellable unit — headline price

  // Base units of THIS medicine already in the cart, so the steppers respect real remaining stock
  // across every size a customer picks (1 Box + 3 Piece can't exceed what's on hand).
  const baseInCart = items.filter((i) => i.medicineId === medicine.id).reduce((s, i) => s + i.quantity * i.factor, 0);
  const availableBase = Math.max(0, medicine.stock - baseInCart);
  const selectedBase = units.reduce((s, u) => s + (qtys[u.name] ?? 0) * u.factor, 0);
  const remainingBase = availableBase - selectedBase;
  const totalPrice = units.reduce((s, u) => s + (qtys[u.name] ?? 0) * u.price, 0);
  const totalSelectedCount = units.reduce((s, u) => s + (qtys[u.name] ?? 0), 0);

  const setUnitQty = (name: string, next: number) => setQtys((q) => ({ ...q, [name]: Math.max(0, next) }));
  const incUnit = (u: MedicineUnit) => { if (remainingBase - u.factor >= 0) setUnitQty(u.name, (qtys[u.name] ?? 0) + 1); };
  const decUnit = (u: MedicineUnit) => setUnitQty(u.name, (qtys[u.name] ?? 0) - 1);

  // Add every chosen size as its own cart line — e.g. 1 Box + 3 Piece together.
  const add = () => {
    if (outOfStock || totalSelectedCount === 0) return;
    const parts: string[] = [];
    for (const u of units) {
      const n = qtys[u.name] ?? 0;
      if (n > 0) { addItem(medicine, u, n); parts.push(`${n} ${u.name}`); }
    }
    setQtys({});
    setAdded(true);
    toast({ type: "success", title: "Added to cart", description: `${parts.join(" + ")} · ${medicine.name}` });
    setTimeout(() => setAdded(false), 1500);
  };

  const batchColumns: Column<Batch>[] = [
    { key: "batchNumber", header: "Batch", render: (b) => <span className="font-medium text-navy-900">{b.batchNumber}</span> },
    { key: "expiryDate", header: "Expiry", render: (b) => formatDate(b.expiryDate) },
    { key: "remaining", header: "Available", align: "center", render: (b) => b.remaining },
    { key: "status", header: "Status", render: (b) => <StatusBadge status={b.status} /> },
  ];

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <Breadcrumbs
          items={[
            { label: "Store", href: "/manager/store" },
            { label: medicine.category, href: "/manager/store" },
            { label: medicine.name },
          ]}
        />
        <Link href="/manager/store" className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Image */}
        <Card>
          <CardBody>
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br from-primary-50 to-navy-50">
              {medicine.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cldThumb(medicine.image, { w: 600, h: 600 })} alt={medicine.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Pill className="h-28 w-28 text-primary-200" />
                </div>
              )}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-navy-50 p-2.5">
                <ShieldCheck className="mx-auto h-4 w-4 text-success-600" />
                <p className="mt-1 text-[11px] text-navy-500">Genuine</p>
              </div>
              <div className="rounded-lg bg-navy-50 p-2.5">
                <Truck className="mx-auto h-4 w-4 text-primary-600" />
                <p className="mt-1 text-[11px] text-navy-500">In-store</p>
              </div>
              <div className="rounded-lg bg-navy-50 p-2.5">
                <RotateCcw className="mx-auto h-4 w-4 text-info-600" />
                <p className="mt-1 text-[11px] text-navy-500">Returnable</p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Info + purchase */}
        <div className="space-y-4">
          <Card>
            <CardBody>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="primary">{medicine.category}</Badge>
                {medicine.prescriptionRequired ? (
                  <Badge tone="danger" dot><ShieldAlert className="h-3 w-3" /> Rx Required</Badge>
                ) : (
                  <Badge tone="success" dot>OTC</Badge>
                )}
              </div>
              <h1 className="mt-2 text-2xl font-bold text-navy-900">{medicine.name}</h1>
              <p className="text-navy-500">{medicine.genericName} · {medicine.strength} · {medicine.dosageForm}</p>

              <div className="mt-4 flex items-end gap-3">
                <span className="text-3xl font-bold text-navy-900">{formatRs(refUnit.price)}</span>
                <span className="mb-1 text-sm text-navy-400">per {refUnit.name.toLowerCase()}</span>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <StatusBadge status={medicine.status} />
                <span className="text-sm text-navy-500">
                  {outOfStock ? "Currently unavailable" : `${availableBase} ${medicine.unit} available`}
                </span>
              </div>

              {/* Multi-unit add: choose a quantity for ANY size(s) — each becomes its own cart line,
                  so a customer can buy e.g. 1 Box + 3 Piece of the same medicine together. */}
              {!outOfStock && units.length > 0 && (
                <div className="mt-5 space-y-2">
                  <p className="text-sm font-medium text-navy-700">Choose quantities</p>
                  {units.map((u) => {
                    const n = qtys[u.name] ?? 0;
                    const canAddMore = remainingBase - u.factor >= 0;
                    return (
                      <div key={u.name} className="flex items-center justify-between gap-3 rounded-lg border border-navy-100 p-3">
                        <p className="min-w-0 text-sm text-navy-700">{unitPriceLabel(u, medicine.unit)}</p>
                        <div className="flex shrink-0 items-center rounded-lg border border-navy-200">
                          <button onClick={() => decUnit(u)} disabled={n === 0} aria-label={`Decrease ${u.name}`} className="flex h-9 w-9 items-center justify-center text-navy-600 transition hover:bg-navy-50 disabled:opacity-40">
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-9 text-center text-sm font-semibold text-navy-900">{n}</span>
                          <button onClick={() => incUnit(u)} disabled={!canAddMore} aria-label={`Increase ${u.name}`} className="flex h-9 w-9 items-center justify-center text-navy-600 transition hover:bg-navy-50 disabled:opacity-40">
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {!outOfStock && units.length === 0 && (
                <p className="mt-4 rounded-lg bg-warning-50 p-3 text-sm text-warning-700">No wholesale price is set for this item.</p>
              )}

              <div className="mt-4">
                <Button size="lg" className="w-full" onClick={add} disabled={outOfStock || totalSelectedCount === 0}>
                  {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
                  {added ? "Added to cart" : outOfStock ? "Out of stock" : totalSelectedCount === 0 ? "Choose a quantity" : `Add to Cart · ${formatRs(totalPrice)}`}
                </Button>
                {!outOfStock && remainingBase <= 0 && availableBase > 0 && totalSelectedCount > 0 && (
                  <p className="mt-1.5 text-xs text-navy-400">That&apos;s all the available stock for this item.</p>
                )}
              </div>

              {medicine.prescriptionRequired && (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-danger-50 p-3 text-xs text-danger-700">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  A valid prescription is required to dispense this medicine at checkout.
                </div>
              )}
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Batch Information" subtitle={`Nearest expiry ${formatDate(medicine.expiry)}`} />
            <CardBody className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-navy-50 p-3">
                <p className="text-xs text-navy-400">Primary Batch</p>
                <p className="mt-0.5 text-sm font-semibold text-navy-800">{batches[0]?.batchNumber ?? "—"}</p>
              </div>
              <div className="rounded-lg bg-navy-50 p-3">
                <p className="text-xs text-navy-400">Expiry</p>
                <p className="mt-0.5 text-sm font-semibold text-navy-800">{formatDate(medicine.expiry)}</p>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Description + batches */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Description & Usage Information" />
          <CardBody>
            <p className="text-sm leading-relaxed text-navy-600">{medicine.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-navy-600">
              <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-success-600" /> Store below 30°C in a dry place, away from direct sunlight.</li>
              <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-success-600" /> Keep out of reach of children.</li>
              <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-success-600" /> Follow the dosage advised by your physician or pharmacist.</li>
            </ul>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Available Batches" />
          <DataTable columns={batchColumns} rows={batches} empty={<EmptyState title="No batches" />} />
        </Card>
      </div>
    </div>
  );
}
