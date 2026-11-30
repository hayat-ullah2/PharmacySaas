-- =====================================================================
--  Doctor Appointments — tenant-isolated, stored in pharmacy_records like
--  every other entity (entity = 'doctors' / 'appointments').
--
--  ACCESS (enforced here on the server, not just the UI):
--    * doctors      → owner-only. No new policy needed: the existing
--      "Owners can insert/update/delete pharmacy records" policies already let
--      admins manage any entity, and the only manager write policy is limited
--      to entity = 'customers', so managers cannot touch doctors.
--    * appointments → owner + manager. Admins are already covered by the owner
--      policies; these two additive policies let MANAGERS book (insert) and
--      change status (update) appointments. saveRecord() upserts, so both an
--      insert and an update policy are required for status changes to work.
--
--  All rows remain scoped to pharmacy_id = current_pharmacy_id(), so one
--  pharmacy can never see or modify another's doctors or appointments.
--  Additive only — safe to re-run.
-- =====================================================================

drop policy if exists "Staff can insert appointments" on public.pharmacy_records;
create policy "Staff can insert appointments"
  on public.pharmacy_records for insert to authenticated
  with check (
    pharmacy_id = public.current_pharmacy_id()
    and public.current_profile_role() in ('admin', 'manager')
    and entity = 'appointments'
  );

drop policy if exists "Staff can update appointments" on public.pharmacy_records;
create policy "Staff can update appointments"
  on public.pharmacy_records for update to authenticated
  using (
    pharmacy_id = public.current_pharmacy_id()
    and public.current_profile_role() in ('admin', 'manager')
    and entity = 'appointments'
  )
  with check (
    pharmacy_id = public.current_pharmacy_id()
    and public.current_profile_role() in ('admin', 'manager')
    and entity = 'appointments'
  );
