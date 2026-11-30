// ---- Domain types for the MediCare pharmacy prototype ----

export type Role = "admin" | "manager" | "pharmacist" | "cashier" | "inventory";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: "active" | "inactive";
  lastLogin: string;
  avatarColor: string;
}

export type StockStatus = "healthy" | "low" | "expiring" | "expired" | "out";

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: string;
  brand: string;
  manufacturer: string;
  dosageForm: string;
  /** Human-readable dose, e.g. "500mg" (value + strengthUnit combined). */
  strength: string;
  /** The strength's unit on its own, e.g. "mg" / "ml". Kept separate from `unit`. */
  strengthUnit?: string;
  unit: string;
  /** Archived = hidden from selling/reordering but kept for history. */
  archived?: boolean;
  sellingPrice: number;
  purchasePrice: number;
  /** MRP / printed price on the pack (Pakistan). Reference only — not charged. */
  mrp?: number;
  /** Default supplier this medicine is stocked from (links to Suppliers). */
  supplier?: string;
  reorderLevel: number;
  stock: number;
  prescriptionRequired: boolean;
  description: string;
  expiry: string; // nearest batch expiry
  status: StockStatus;
  sku: string;
  image?: string; // Cloudinary secure URL
  // --- Multi-unit packaging (optional; absent = single-unit product) ---
  productType?: string; // e.g. Tablet, Syrup, Injection — for guidance only
  packUnits?: MedicineUnit[]; // larger packs (factor > 1): Strip, Box, Carton…
  allowLoose?: boolean; // retail / partial: can the base unit be sold singly? (default true)
  allowWholesale?: boolean; // can it be sold in wholesale mode (full packs)? (default true)
}

export interface Category {
  id: string;
  name: string;
  description: string;
  medicineCount: number;
  color: string;
}

export interface Brand {
  id: string;
  name: string;
  manufacturer: string;
  medicineCount: number;
}

export interface Manufacturer {
  id: string;
  name: string;
  country: string;
  contact: string;
  productCount: number;
}

export type BatchStatus = "healthy" | "expiring" | "expired";

export interface Batch {
  id: string;
  medicineId: string;
  medicineName: string;
  batchNumber: string;
  /** Supplier this batch was bought from (optional). */
  supplier?: string;
  /** Purchase unit the batch was entered in, e.g. "Box"; base unit if absent. */
  purchaseUnit?: string;
  /** Quantity in the purchase unit (purchaseQty * factor = quantity base units). */
  purchaseQty?: number;
  purchaseDate: string;
  expiryDate: string;
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  remaining: number;
  status: BatchStatus;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  totalPurchases: number;
  paid: number;
  outstanding: number;
  status: "active" | "inactive";
}

export type PurchaseStatus =
  | "draft"
  | "ordered"
  | "received"
  | "partial"
  | "returned"
  | "cancelled";

export interface PurchaseItem {
  medicineId?: string;
  medicineName: string;
  /** Purchase unit (e.g. "Box"); absent on legacy orders means base units. */
  unit?: string;
  /** Base units per purchase unit; absent means 1. */
  factor?: number;
  batch: string;
  quantity: number;
  purchasePrice: number;
  expiryDate: string;
}

export interface Purchase {
  id: string;
  poNumber: string;
  supplier: string;
  items: PurchaseItem[];
  itemCount: number;
  total: number;
  status: PurchaseStatus;
  date: string;
  expectedDate: string;
}

export type PaymentMethod = "cash" | "card" | "bank" | "other";
export type SaleStatus = "paid" | "pending" | "refunded" | "partial";

/** A sellable packaging unit for a medicine (e.g. Strip = 10 base units @ Rs 50). */
export interface MedicineUnit {
  name: string;
  factor: number; // how many BASE units one of this unit contains (base unit = 1)
  price: number; // RETAIL selling price for ONE of this unit (may be non-proportional)
  wholesalePrice?: number; // WHOLESALE price per pack (independent of retail; packs only)
  minWholesaleQty?: number; // optional minimum quantity for a wholesale sale of this pack
  // Nested packaging (editor-facing): "1 {name} = {contains} {of}". `factor` is
  // always the resolved base-unit count and remains the source of truth used by
  // purchases / batches / POS / returns. When absent, `contains = factor`, `of = base`.
  contains?: number;
  of?: string;
}

export interface SaleItem {
  medicineId?: string;
  medicineName: string;
  /** Unit this line was sold in (e.g. "Box"); absent on legacy sales = base unit. */
  unit?: string;
  /** Base units per sold unit; absent means 1. */
  factor?: number;
  /** quantity * factor = base units moved. */
  baseQuantity?: number;
  quantity: number;
  price: number;
  subtotal: number;
  returnedQty?: number;
}

export interface Sale {
  id: string;
  invoice: string;
  customer: string;
  items: SaleItem[];
  itemCount: number;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  amountPaid?: number;
  /** Cash tendered by the customer (may exceed total). Absent on older sales. */
  amountReceived?: number;
  /** Change handed back (amountReceived − total) for cash sales. */
  change?: number;
  outstanding?: number;
  returnedAmount?: number;
  payment: PaymentMethod;
  status: SaleStatus;
  /** retail (loose/strip) vs wholesale (full packs). Absent on old sales = retail. */
  saleType?: SaleType;
  /** The cashier (manager) who rang the sale — for cash accountability. */
  cashierId?: string;
  cashierName?: string;
  date: string;
}

export type SaleType = "retail" | "wholesale";

/** A doctor who consults in the pharmacy (managed by the Owner). */
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  /** Short day codes the doctor is available, e.g. ["Mon","Tue","Wed"]. */
  availableDays: string[];
  /** Clinic hours as 24h "HH:MM" strings, e.g. 17:00–21:00. */
  availableFrom: string;
  availableTo: string;
  fee?: number;
  phone?: string;
  active: boolean;
}

export type AppointmentStatus = "booked" | "done" | "cancelled" | "no-show";

/** A walk-in patient booked with a doctor by counter staff. */
export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  patientName: string;
  patientPhone: string;
  /** Appointment date, "YYYY-MM-DD". */
  date: string;
  /** Appointment time, 24h "HH:MM". */
  timeSlot: string;
  status: AppointmentStatus;
  note?: string;
  createdBy: string;
  createdAt: string;
}

/** A cash hand-over / deposit recorded by a cashier (Ledger / Khata). */
export interface CashLedgerEntry {
  id: string;
  cashierId: string;
  cashierName: string;
  amount: number;
  note?: string;
  type: "deposit";
  date: string;
  createdAt?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  totalPurchases: number;
  outstanding: number;
  lastPurchase: string;
  status: "active" | "inactive";
  address: string;
}

export type PrescriptionStatus =
  | "pending"
  | "approved"
  | "dispensed"
  | "rejected";

export interface Prescription {
  id: string;
  code: string;
  patient: string;
  doctor: string;
  medicines: { name: string; dosage: string; qty: number }[];
  date: string;
  status: PrescriptionStatus;
  notes: string;
}

export interface StockAdjustment {
  id: string;
  medicineId: string;
  medicineName: string;
  previousStock: number;
  newStock: number;
  delta: number;
  reason: string;
  date: string;
}

export interface SalesReturn {
  id: string;
  invoice: string;
  customer: string;
  reason: string;
  amount: number;
  status: "approved" | "pending" | "rejected";
  date: string;
}

export interface PurchaseReturn {
  id: string;
  poNumber: string;
  supplier: string;
  reason: string;
  amount: number;
  status: "approved" | "pending" | "rejected";
  date: string;
}

export interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  method: PaymentMethod;
}

export interface Payment {
  id: string;
  reference: string;
  party: string;
  type: "incoming" | "outgoing";
  amount: number;
  method: PaymentMethod;
  date: string;
  status: "completed" | "pending";
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  entity: string;
  detail: string;
  timestamp: string;
  ip: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "danger" | "success";
  time: string;
  read: boolean;
}

export interface PharmacySettings {
  id: string;
  lowStock: boolean;
  expiryAlerts: boolean;
  dailySummary: boolean;
  salesAlerts: boolean;
}

// ---- Cart ----
export interface CartItem {
  key: string; // medicineId + unit — unique per line (multiple units per medicine)
  medicineId: string;
  name: string;
  genericName: string;
  strength: string;
  unit: string; // selected selling unit (Box / Strip / Tablet / Bottle…)
  factor: number; // base units per selected unit
  price: number; // price for ONE of the selected unit
  quantity: number; // number of the selected unit
  stock: number; // medicine base-unit stock (for validation)
  prescriptionRequired: boolean;
}
