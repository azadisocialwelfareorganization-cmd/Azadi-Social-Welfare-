# Security Specification (TDD) — Azadi Organization Firestore

This specification defines the strict security posture, data invariants, and negative test payloads ("The Dirty Dozen") to secure the Azadi organization database.

## 1. Data Invariants

- **Admins (`/admins/{adminId}`)**:
  - Only administrators in the `/admins/` collection have write access to system configurations, branding settings, and executive committee records.
  - Custom client claims are not trusted. Administrative status must be verified server-side through the `/admins` collection lookup.

- **Committee Members (`/committee/{leaderId}`)**:
  - Public can read the committee list without authentication.
  - Creation, updating, and deleting of council profiles are strictly restricted to authenticated administrators.
  - Image sizes must be bounded within storage limits (e.g., base64 strings if applicable, but rules prevent oversized documents).
  - Rank must be a valid number.

- **Donations (`/donations/{donationId}`)**:
  - Public can create/submit donation records (with 'pending' status).
  - Active list queries for approved donors (`/donations`) are restricted to records where `status == "approved"`. Anonymous scrapers must be blocked from reading individual non-approved donor phone numbers, emails, addresses, or identifiers.
  - Only authenticated admins can update or delete donation states.
  - During update, status transitions must be validated. Modifying immutable donation fields like the transaction ID (`txId`), donor `name`, `phone`, `amount`, and `date` is protected to maintain financial audit integrity. Only `status` or administrative metadata may change.

- **Branding Settings (`/settings/brand`)**:
  - Public can read the singleton branding details.
  - Only authenticated admins can write or modify this document.

---

## 2. The "Dirty Dozen" Malicious Payloads

The following 12 negative payloads represent attempts by high-threat vectors to spoof identity, bypass status checkpoints, escalate privileges, or corrupt database entries.

1. **Self-Promote to Admin (ID Spoofing)**
   - **Path**: `/admins/{userUid}` (where `{userUid}` is the attacker's UID)
   - **Payload**: `{"email": "attacker@gmail.com"}`
   - **Intent**: Attacker attempts to register themselves as an authorized administrator.

2. **Poison Committee Member ID (ID Poisoning / Denial of Wallet)**
   - **Path**: `/committee/PoisonID__Very_Long_Junk_Header_Payload_Repeating_For_Resource_Exhaustion_And_Denial_Of_Wallet_Malicious_Spam_Input_Values_To_Overload_Indices`
   - **Payload**: `{"id": "...", "name": {"en": "Rob"}, "position": {"en": "Spy"}, "rank": 1}`
   - **Intent**: Inject an index-exhausting 1.5KB string as a Firestore document ID path variable.

3. **Spoof Original Committee Creator ID**
   - **Path**: `/committee/leader1`
   - **Payload**: `{"id": "leader1", "name": {"en": "Fake Leader"}, "position": {"en": "President"}, "rank": 1, "ownerId": "hacker_uid"}`
   - **Intent**: Forging ownership attributes on executive bodies.

4. **Inject Malicious Binary Blob / Exploit Script into Leader Photo**
   - **Path**: `/committee/leader2`
   - **Payload**: `{"id": "leader2", "name": {"en": "A"}, "position": {"en": "B"}, "rank": 2, "image": "<script>evil_source</script>"}`
   - **Intent**: Cross-site scripting injection into image rendering components.

5. **Self-Approve Donation State (State Shortcutting)**
   - **Path**: `/donations/donation123`
   - **Payload**: `{"id": "donation123", "name": "Hack", "phone": "017", "amount": "1000", "purpose": "General", "txId": "X", "date": "today", "status": "approved", "receiptNo": "999"}`
   - **Intent**: Attacker submits a self-approved donation to display themselves instantly on the donor list without admin verification.

6. **Tamper Approved Donor Phone / Amount (Financial Record Forgery)**
   - **Path**: `/donations/donation123` (already approved donation)
   - **Payload**: `{"id": "donation123", "name": "Tampered Name", "amount": "999999", "status": "approved"}`
   - **Intent**: Modify historic audited financial figures on public lists.

7. **Anonymous Harvesting of Pending Donation Logs (PII Leak)**
   - **Action**: Get query list on `/donations` without filters.
   - **Payload**: Retrieving all docs where `status != "approved"` (e.g., scraping bank txIds and phone numbers of unverified donors).
   - **Intent**: Scramble user privacy and steal personal numbers with transaction keys.

8. **Overload Rank Weight (Value Poisoning)**
   - **Path**: `/committee/leader3`
   - **Payload**: `{"id": "leader3", "name": {"en": "A", "bn": "ক"}, "position": {"en": "P", "bn": "প"}, "rank": -999999}`
   - **Intent**: Forcing sorting order exploits using an extremely negative display rank.

9. **Corrupt Brand Watermark Configuration (Denial of Service)**
   - **Path**: `/settings/brand`
   - **Payload**: `{"watermarkOpacity": 50000000.0, "phone": "+88017"}`
   - **Intent**: Intentionally crash SVG page rendering opacity math.

10. **Admin Claim Forgery with Email Spoof (No Verification)**
    - **Context**: A malicious user logs in with email `azadisocialwelfareorganization@gmail.com` but bypasses or fakes verification (i.e. `email_verified == false`).
    - **Intent**: Pretend to be the official Azadi email without completing Gmail multi-factor verification verification.

11. **Overwrite Immutable Created Timestamp**
    - **Path**: `/donations/donation456`
    - **Payload**: Updating `date` or `receiptNo` to falsify ledger histories.
    - **Intent**: Retroactively backdate transaction receipts.

12. **Bypass Relational Signatory Link Integrity**
    - **Path**: `/settings/brand`
    - **Payload**: `{"signatoryId": "nonexistent_member_id"}`
    - **Intent**: Point document signatory markers to corrupted indexes to make the layout error-out.

---

## 3. Test Verification Cases

All of the "Dirty Dozen" payloads must be programmatically blocked by our security rules.

| Vector # | Attack Description | Expected Result | Protected By |
| --- | --- | --- | --- |
| 1 | Create Admin Document | `PERMISSION_DENIED` | Global safety net + restricted writes on admin path |
| 2 | Invalid ID Path Pollution | `PERMISSION_DENIED` | `isValidId` on path parameters |
| 3 | Spoof owner / Write profile | `PERMISSION_DENIED` | Admin authorization gate only |
| 4 | Image/Text type/size poison | `PERMISSION_DENIED` | `isValidLeader` type & boundary check |
| 5 | Submit approved donation directly | `PERMISSION_DENIED` | Direct submission forced to `pending` status |
| 6 | Tamper audit values (amount, txId) | `PERMISSION_DENIED` | Immortality checks + `affectedKeys().hasOnly(['status'])` on updates |
| 7 | Query all pending logs | `PERMISSION_DENIED` | Query constraint checks on reads / list |
| 8 | Poison leader rank | `PERMISSION_DENIED` | High/low rank bounds protection |
| 9 | Overwrite brand properties | `PERMISSION_DENIED` | Strict brand verification structure |
| 10 | Unverified email admin override | `PERMISSION_DENIED` | `request.auth.token.email_verified == true` mandate |
| 11 | Rewriting transaction date | `PERMISSION_DENIED` | Immutable field verification during update |
| 12 | Inject ghost fields into structure | `PERMISSION_DENIED` | Strict key enforcement using `.keys().size()` & `affectedKeys()` |
