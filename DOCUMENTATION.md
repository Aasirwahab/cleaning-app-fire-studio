# On-Demand Cleaning Services App — Documentation (v2)

## 1) Overview
This project is an on-demand cleaning services marketplace with:
- **User App** (customers who book cleaners)
- **Cleaner App** (service providers who accept/manage bookings)
- **Admin Panel (Web)** (platform management: users, cleaners, bookings, commissions, content)

Primary goals:
- Let users discover cleaners, book services, pay securely, chat, and review.
- Let cleaners manage availability, accept bookings, communicate, and track earnings.
- Let admin manage the platform end-to-end.

Non-goals (for MVP clarity):
- Multi-language content management (optional)
- Live GPS tracking (optional)
- AI matching (optional)

---

## 2) Roles & Permissions

### 2.1 User (Customer)
- Create account / login
- Search, filter, view cleaners & packages
- Book cleaning services (one-time + recurring)
- Pay (card + wallet)
- Chat with cleaners
- Rate/review & rehire
- Raise support tickets / report issues

### 2.2 Cleaner (Service Provider)
- Create account / login (OTP/social optional)
- Setup profile, services, pricing, availability
- Accept/decline booking requests
- Manage schedule and booking status
- Chat with users
- Receive payments (commission deducted)
- See wallet balance, payout history, reports
- Rate customer (private/internal)

### 2.3 Admin
- Manage categories/subcategories
- Manage users & cleaners (approve/verify/block)
- Manage bookings lifecycle and disputes
- Manage ratings/reviews moderation
- Manage payments, commissions, reports
- Manage content pages (FAQ, About, T&C, Contact)
- Manage promo codes, app config, feature flags
- Manage support tickets

---

## 3) Information Architecture (Navigation)

### 3.1 User App Tabs (suggested)
- Home
- Bookings
- Chat
- Wallet
- Profile

### 3.2 Cleaner App Tabs (suggested)
- Dashboard
- Bookings
- Calendar
- Chat
- Wallet/Profile

### 3.3 Admin Panel Modules (suggested)
- Dashboard
- Users
- Cleaners
- Bookings
- Categories
- Payments
- Commission
- Ratings & Reviews
- Reports
- Promo Codes
- Support Tickets
- Content Pages
- Settings (Feature Flags)

---

## 4) Screen-by-Screen Requirements (Design Pages)

> For each page, design: header, primary CTA, empty states, loading state, error state, and success feedback.

## 4A) User App — Pages & Features

### U01. Splash Screen
**Purpose:** Branding + initial load  
**UI Elements:** App logo, loading indicator  
**Logic:** Routes to Onboarding if first launch, else Auth or Home depending on session.

### U02. Onboarding (3 slides)
**Purpose:** Explain value and flow  
**UI Elements:** slide illustrations, title + short description, Skip/Next/Get Started.

### U03. Welcome / Auth Choice
**UI Elements:** Sign In, Create Account, Continue with Google/Facebook (optional).

### U04. Sign Up
**Fields:** Full name, Email/Phone, Password + confirm  
**Validation:** required fields, password policy, email/phone format  
**Consent:** accept Terms & Privacy checkbox (required).

### U05. Sign In
**Fields:** Email/phone, Password  
**Actions:** Forgot password, social login (optional).

### U06. OTP Verification (optional)
**UI:** 6-digit OTP input, resend timer, verify  
**Rules:** OTP expiry (e.g., 5 minutes), resend cooldown (e.g., 30–60 seconds).

### U07. Forgot Password / Reset Password
**Flow:** enter email/phone → receive link/code → set new password  
**Rules:** enforce password policy.

### U08. Location Permission / Select Location
**UI:** permission explainer, Use current location, manual search  
**Rules:** allow “Not now” (reduced experience), store last used location.

### U09. Home (User Dashboard)
**Sections:** location + notifications, search bar, category chips, featured cleaners (optional), nearby/top-rated list  
**Actions:** open cleaner profile, open search results, open categories.

### U10. Search Results
**UI:** results list cards, sort, filter  
**Card fields:** photo, name, rating + count, starting price, distance/service area, quick View/Book.

### U11. Filters (Bottom Sheet/Modal)
**Filters:** location/radius, price range, rating threshold, availability, category, sort.

### U12. Cleaner Profile
**Sections:** header (photo/name/badges), stats, about, services & packages, availability preview, reviews  
**CTA:** sticky Book Now  
**Extras:** Favourite (heart) + Share (optional).

### U13. Package Details (optional)
**Content:** inclusions, duration estimate, add-ons, price, cancellation policy snippet.

### U14. Booking — Service Details
**Inputs:** package/service, add-ons (optional), notes/instructions.

### U15. Booking — Schedule & Address
**Inputs:** date, time slot, address (saved + add new), map pin (optional), contact phone  
**Hiring type:** one-time/weekly/monthly/quarterly  
**Rules:** recurring preview (next occurrences), minimum notice (e.g., cannot book within X hours).

### U16. Booking — Summary & Confirmation
**Display:** cleaner + service, schedule, address, pricing breakdown, promo code field  
**CTA:** Confirm → Payment.

### U17. Payment
**Methods:** Card, Wallet, (Cash optional—only if your business supports it)  
**UI:** method selector, total, Pay Now, error + retry  
**Rules:** payment status stored; prevent duplicate charges.

### U18. Booking Confirmed
**Display:** booking ID, cleaner, schedule, status  
**Actions:** Chat, View booking, Add to calendar (optional).

### U19. My Bookings (List)
**Tabs:** Upcoming / Ongoing / Completed / Cancelled  
**Actions:** view, cancel (policy), reschedule (optional), rehire.

### U20. Booking Details
**Display:** status timeline, service details, address/map, payment info, chat  
**Actions:** cancel/reschedule (policy), report issue, request refund (if eligible).

### U21. Chat (Conversations List)
**UI:** list with last message, timestamp, unread count.

### U22. Chat Thread
**UI:** booking context header, message bubbles, attachments (optional)  
**Rules:** user can message only for active/recent bookings (policy-based).

### U23. Ratings & Review (User → Cleaner)
**Inputs:** stars, review text, photo (optional)  
**Rules:** only after completion; one review per booking; edit window (optional).

### U24. Wallet (User)
**UI:** balance, add funds, transactions, refunds history.

### U25. Add Funds
**Inputs:** amount, payment method  
**Rules:** min top-up amount; show fees (if any).

### U26. Notifications
**Types:** booking updates, messages, promotions, support updates  
**Actions:** open relevant screen via deep link.

### U27. Profile
**Sections:** personal info, saved addresses, favourites, preferences, legal, support, logout.

### U28. Saved Addresses
**Actions:** add/edit/delete, set default, label (Home/Office/Other).

### U29. Content Pages
**Pages:** FAQs, About, Contact, Terms, Privacy.

### U30. Favourites (New)
**Purpose:** Save preferred cleaners  
**UI:** list of favourited cleaners  
**Actions:** open profile, quick rebook.

### U31. Support / Help Center (New)
**UI:** FAQ search, create ticket, ticket status list, contact options  
**Ticket form:** booking selection (optional), issue category, description, attachments.

---

## 4B) Cleaner App — Pages & Features

### C01. Splash
Branding/loading.

### C02. Sign Up (Cleaner)
**Fields:** name, email/phone, password, service area, optional ID docs, profile photo  
**Rules:** may require admin approval; show “Pending approval” state.

### C03. Sign In
Email/phone + password or OTP; social login optional.

### C04. Cleaner Profile Setup (Wizard)
**Steps:** basic info → services → packages/pricing → area/radius → availability → payout details  
**Rules:** incomplete setup blocks going “Available”.

### C05. Dashboard
**UI:** availability toggle, today summary, upcoming bookings, earnings snapshot, notifications.

### C06. Booking Requests
**Card:** user, service, schedule, location, payout estimate  
**Actions:** accept/decline; decline reason optional  
**Rules:** auto-expire request after X minutes (optional).

### C07. Bookings (Accepted/Ongoing/Completed)
**Actions:** start job, mark complete, chat.

### C08. Booking Details (Cleaner View)
**Display:** user info (limited), address/map, notes, schedule, status timeline  
**Actions:** update status, chat, call (optional).

### C09. Calendar / Schedule
**UI:** monthly view, day view, available slots, block dates, vacation mode.

### C10. Chat
Same structure as user chat.

### C11. Wallet / Earnings
**UI:** balance, transaction list, commission deductions, payout requests (optional), payout method.

### C12. Reports
**Metrics:** jobs, avg rating, earnings graphs, cancellation rate (optional).

### C13. Profile & Settings
**Editable:** bio, services/packages, availability, area, docs, password, logout.

### C14. Rate Customer (New, private)
**Purpose:** internal trust & safety  
**Inputs:** stars + tags (e.g., “No-show”, “Good communication”)  
**Rules:** only after completion; visible to admin, not publicly displayed (recommended).

---

## 4C) Admin Panel (Web) — Pages & Features

### A01. Admin Login
Email + password; optional 2FA.

### A02. Dashboard
KPIs + recent bookings + alerts (failed payments, pending approvals).

### A03. Categories Management
CRUD categories/subcategories; enable/disable; ordering.

### A04. Users Management
List/view; block/unblock; view booking history; risk flags.

### A05. Cleaners Management
List/view; verify docs; approve/reject; block; manage packages (optional).

### A06. Bookings Management
List + filters; view details; override status; refund/cancel flows; disputes.

### A07. Ratings & Reviews Moderation
View, hide/remove, handle reports.

### A08. Payments
Transactions, refunds, chargebacks notes, exports.

### A09. Commission Settings
Commission rules; effective dates; per-category overrides (optional).

### A10. Reports
Bookings/revenue/cleaner performance; CSV export.

### A11. Content Management
FAQ/About/Terms/Privacy/Contact editors.

### A12. Admin Settings / Feature Flags
**Flags/config examples:**
- Enable/disable wallet
- Enable/disable promo codes
- Enable/disable social login
- Minimum booking notice hours
- Supported regions/cities
- Currency and tax settings
- Cancellation windows

### A13. Promo Codes (New)
**Fields:** code, type (%/flat), amount, min booking value, start/end, usage limits, first-time only  
**Actions:** enable/disable, analytics (redemptions, revenue impact).

### A14. Support Tickets (New)
**Features:** ticket inbox, assign agent, status (open/in progress/resolved), canned replies, attachments, link to booking.

---

## 5) Key Data Objects (High Level)

### 5.1 User
- id, name, email, phone, photo
- savedAddresses[]
- favourites[] (cleanerIds)
- walletBalance
- createdAt, status

### 5.2 Cleaner
- id, name, email, phone, photo
- bio, serviceArea, categories[]
- packages[]
- availabilitySchedule
- ratingAverage, ratingCount
- walletBalance
- verificationStatus (pending/approved/rejected)
- createdAt, status

### 5.3 Package / Service Listing
- id, cleanerId
- title, description
- price, durationEstimate
- inclusions[]
- addOns[] (optional)
- active

### 5.4 Booking
- id, userId, cleanerId
- packageId
- scheduledAt
- address
- frequency (one-time/weekly/monthly/quarterly)
- status (requested/accepted/ongoing/completed/cancelled/declined)
- pricing (subtotal, fees, discounts, total)
- promoCodeApplied (optional)
- paymentStatus (pending/paid/failed/refunded)
- notes
- createdAt

### 5.5 Payment Transaction
- id, bookingId, payerId
- method (card/wallet)
- amount, currency
- status (success/failed/refunded)
- providerRef (optional)
- createdAt

### 5.6 Chat
- conversationId, participants[]
- messages[{senderId, text, attachments, createdAt}]
- bookingId (recommended)

### 5.7 Review (Public)
- id, bookingId, userId, cleanerId
- rating, comment, images[]
- createdAt, status (visible/hidden)

### 5.8 Support Ticket (New)
- id, userId (or cleanerId)
- bookingId (optional)
- category, description, attachments[]
- status (open/in_progress/resolved/closed)
- createdAt, updatedAt

### 5.9 Cleaner→User Rating (Internal)
- id, bookingId, cleanerId, userId
- rating, tags[], note (optional)
- createdAt

---

## 6) Business Logic & Rules (Expanded)

### 6.1 Availability Rules
- Cleaner visibility depends on status and approval.
- Availability schedule affects which time slots are shown to users.

### 6.2 Booking Lifecycle
- Requested → Accepted OR Declined
- Accepted → Ongoing (cleaner starts)
- Ongoing → Completed (cleaner completes)
- Cancelled can occur from Requested/Accepted depending on policy.

### 6.3 Cancellation & Refund Policy (Define in product settings)
Decide and enforce:
- Free cancellation window (e.g., up to 24h before)
- Late cancellation fee (% or fixed)
- No-show handling:
  - User no-show → partial/none refund
  - Cleaner no-show → full refund + penalty for cleaner (optional)
- Refund method:
  - back to original payment OR wallet credit OR either (choose)
- Recurring bookings:
  - cancel one instance vs cancel all future instances.

### 6.4 Payments & Wallet
- Choose payment capture model:
  - Pay at booking (recommended) OR pay after completion
- Payout calculation:
  - Cleaner net = total - commission - platform fees (if any)
- Wallet:
  - Add funds, spend, refunds, transaction history
- Prevent double payment:
  - idempotency key per payment attempt (backend responsibility).

### 6.5 Reviews
- Only after completion
- One public review per booking
- Optional edit window (e.g., 30 minutes) or “no edits”.

### 6.6 Chat Rules
- Recommended: chat allowed only when a booking exists (reduces spam).
- File uploads: limit size/type; virus scan optional.

### 6.7 Promo Codes
- Validate: active dates, usage limits, user eligibility, minimum cart total
- Apply on U16 summary; show discount line item.

### 6.8 Disputes
- User can open dispute within X days after completion (optional)
- Admin can request evidence and decide refund/partial refund.

---

## 7) Notifications Spec (Push + In-App)

> Each notification should also appear in U26.

### 7.1 Booking Notifications
- Booking requested → Cleaner
- Booking accepted → User
- Booking declined → User
- Booking cancelled → Both
- Booking reminder (24h/2h) → User + Cleaner (optional)
- Cleaner started job → User (optional)
- Job completed → User (request rating)

### 7.2 Payments & Wallet
- Payment success → User
- Payment failed → User
- Wallet top-up success → User
- Refund processed → User
- Payout processed → Cleaner

### 7.3 Chat
- New message → recipient (User/Cleaner)

### 7.4 Admin/Verification
- Cleaner approved/rejected → Cleaner
- Document required → Cleaner (optional)

### 7.5 Support
- Ticket created confirmation → User/Cleaner
- Ticket status changed → User/Cleaner

---

## 8) Auth, Security & Compliance (Product Requirements)

### 8.1 Authentication
- Email/password + optional phone OTP
- Social login providers (choose): Google, Facebook, Apple (recommended on iOS)

### 8.2 Session Handling
- Access token + refresh token strategy (or equivalent)
- Token expiry and refresh rules defined by backend

### 8.3 Password & OTP Rules
- Password policy: min length, complexity, reuse prevention (optional)
- OTP expiry: 5 minutes (example)
- Rate limits: login attempts, OTP resend, password reset.

### 8.4 Admin Security
- Recommended: 2FA for admin accounts
- Role-based access control (RBAC) for staff (optional but recommended).

### 8.5 Privacy
- Provide Terms + Privacy pages
- Data deletion request flow (optional but recommended)
- Limit exposure of personal info (e.g., hide full address until booking accepted).

---

## 9) Geolocation & Maps (Recommended)

### 9.1 User
- Address search + saved addresses
- Optional map selection pin
- Optional map view of nearby cleaners

### 9.2 Cleaner
- Service area & radius
- Optional travel fee beyond radius (advanced)

### 9.3 Optional Live Tracking
- Only during active booking (Ongoing)
- Allow user to see cleaner ETA (optional).

---

## 10) Error Handling & Edge Cases (Must Define)

- Cleaner cancels accepted booking → auto-refund + user notified + optionally suggest alternatives.
- User cancels late → apply fee rules and show final refund amount before confirming cancel.
- Payment fails → booking remains pending; allow retry; auto-expire after X minutes.
- Duplicate booking taps → block by disabling button + server-side idempotency.
- Timezone handling: store times in UTC and display local time.
- Network loss: show offline UI; retry queues for messages (optional).

---

## 11) Design System Notes (for Stitch)

### Visual Style
- Clean, minimal, “fresh” look (white backgrounds, soft shadows, rounded cards).
- Trust/cleanliness palette (blue/teal + neutral grays).
- Consistent spacing and typography.

### Components to Design Once and Reuse
- App bars (location + notifications)
- Cleaner cards (list + grid)
- Package cards
- Booking status chips + timeline component
- Bottom tab bar
- Filter bottom sheet
- Empty state component
- Toast/snackbar + dialog confirmations
- Form inputs with validation states
- Promo code component (input + applied pill)
- Ticket card component (support)

### States (must design)
- Loading skeletons for lists
- Empty states (no cleaners, no bookings, no chats, no favourites)
- Error states (network error, payment failure)
- Permission denied states (location)
- Pending approval state (cleaner)

---

## 12) Deliverables Checklist (UI/UX)

### User App
- U01–U31 designed (including Support + Favourites)
- Component library + states

### Cleaner App
- C01–C14 designed (including internal customer rating)

### Admin Panel
- A01–A14 designed (including Promo Codes + Support Tickets)

### General
- Responsive layouts, accessibility basics (contrast, font sizes, touch targets)

---

## 13) Customization Questions (Decide Before Final UI)

1. Payments: pay **at booking** or **after completion**?
2. Chat: allowed **before booking** or only **after booking**?
3. Wallet: enabled or disabled for v1?
4. Cancellation: free window, late fee, no-show policy?
5. Promo codes: required for launch?
6. Cleaner verification: mandatory documents or optional?
7. Service model: one cleaner per booking, or allow teams?
8. Regions/cities + currency + taxes?