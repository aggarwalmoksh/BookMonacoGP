# Monaco GP 3D Spatial Ticket & Yacht Hospitality Platform – PRD

**Working Title:** BookMonacoGP<br>
**Date:** December 12, 2026  
**Author:** @Moksh  
**Cost Mandate:** 100% Free ($0) Open-Source & Free-Tier Architecture  

## 1. Executive Summary & Experience Principles

Product. BookMonacoGP is a single-page, WebGL-first platform for booking Monaco Grand Prix grandstand tickets and superyacht hospitality passes. The entire product is one 3D scene of Monte Carlo; every purchase decision happens by moving a camera through that scene, never by navigating to another page.
Goal. Make the booking experience itself the first luxury touchpoint: a buyer should feel they have stepped into the principality before they have paid. Success is measured by conversion on yacht hospitality (high ticket) and by grandstand selection-to-checkout rate.

### 1.1 "Single-Take Cinema" Philosophy

The product behaves as one unbroken camera shot. Five rules follow from that:
1. One canvas, one URL. A single persistent `<Canvas>` is mounted at the root layout and never unmounts. State changes (aerial, flyingIn, pov, flyingOut, checkout, confirmed) are reflected in the URL with history.pushState only, with no navigation or reload.
2. No cuts. Every state change is a camera move or a UI fade/slide over a live scene. The scene never freezes, blanks, or shows a loader after first load. Cars keep racing during every transition.
3. UI lives in the world's language. Overlays are glassmorphic, translucent panels that let the 3D scene show through. They enter on the same easing curve as the camera so UI and camera feel like one choreographed system.
4. Reversibility. Every forward flight has an exact reverse. "Back" retraces the same spline in reverse with mirrored easing, so the user always knows where they are.
5. Restraint. Motion is slow, weighted, and deliberate. No bounce, no elastic, no confetti. Luxury is signalled by calm.

### 1.2 Luxury Aesthetic (LVMH / Rolex-Inspired)


| Dimension | Direction |
| --- | --- |
| Palette | Scene: sunlit limestone, coastal greens, and turquoise harbor at midday; warm amber sky and architecture at dusk. UI: deep midnight navy #070B14, warm ivory #F4EFE6, champagne gold #C9A96A, and Monaco red #CE1126 as a sparing accent |
| Typography | Display: high-contrast serif (Cormorant Garamond or Canela). UI/body: refined grotesk (Inter Tight). Prices use tabular lining numerals. All-caps micro labels with +0.18em tracking |
| Surfaces | Glass: backdrop-filter: blur(24px) saturate(140%), 1px inner border at 12% ivory, 4–6% white fill, hairline gold rule on active elements |
| Imagery | No stock photos. The 3D scene is the imagery |
| Copy tone | Understated and precise ("Grandstand K · Port Hercule · Tabac to Piscine sightline"), never promotional |
| Sound (optional) | Distant engine Doppler, harbour ambience; muted until the user opts in |


### 1.3 Scope & Zero-Cost Mandate

- In scope (v1): Aerial map, Midday Riviera / Monte Carlo Sunset-Dusk lighting toggle, 10 authentic grandstands and 5 individual superyachts, cinematic Bezier flights, live car simulation, Supabase-driven catalogue and live inventory, simulated checkout, digital VIP pass, realtime availability.
- Out of scope (v1): Live payment processing (Stripe), user login walls, ticket transfers, multi-language, VR/WebXR, native apps.
- Strict $0 Cost Mandate: Zero paid map APIs (no Mapbox/Google/Cesium keys), zero paid 3D marketplace models, and zero paid hosting/database tiers. Built using procedural Three.js geometry (Stage 1) with optional free CC0/Blender exports (Stage 2), Supabase Free Tier, and Vercel Hobby Tier.
- Assumptions: The track is a stylised interpretation of the Circuit de Monaco; yacht names are fictional placeholders to avoid trademark and privacy issues; official F1/team trademarks are omitted from the UI.

## 2. User Personas & Core User Journeys


### 2.1 Personas


| Attribute | Grandstand Buyer — "Étienne" | Yacht Hospitality Buyer — "Amara" |
| --- | --- | --- |
| Profile | Affluent motorsport fan, 35–55, books 2–6 seats, travels in from Europe or the Gulf | UHNW individual or corporate hospitality director, books for 6–30 guests |
| Goal | Best view of a specific corner at a fair premium price | Prestige, privacy, and service; the yacht and its berth matter personally |
| Decision driver | Sightline, corner action, shade, price per seat | Yacht identity, berth proximity to track/harbor, hospitality inclusions |
| Device | 70% desktop, 30% mobile / tablet | 80% desktop or tablet, often assisted by a PA |
| Friction to avoid | Seat maps that do not show the real view | Anything that feels like a generic ticketing site |
| Key metric | Selection-to-checkout rate | Average package value, pass requests per yacht |


### 2.2 Global Finite State Machine (Zustand)

Only the transitions listed below are legal; any other input is ignored.

| From | Event | To | Side Effects |
| --- | --- | --- | --- |
| loading | assets ready | aerial | Intro camera drift (2.5 s), HUD fades in |
| aerial | hover venue | aerial (hovered) | Gold outline glow, floating label, cursor change |
| aerial | click venue | flyingIn | Lock input, store priorAerialPose, start forward Bezier flight |
| flyingIn | flight complete | pov | Booking card slides in, input unlocked |
| pov | click Back | flyingOut | Card slides out, reverse flight starts |
| flyingOut | flight complete | aerial | Selection cleared, hover re-enabled |
| pov | click Reserve | checkout | Drawer slides over, camera performs 2% slow push-in |
| checkout | close drawer | pov | Drawer closes, card restored |
| checkout | payment success | confirmed | Digital VIP Pass drawer shown, inventory decremented |
| confirmed | click Done | flyingOut | Reverse flight to aerial |
| any | Esc / browser Back | previous stable state | Interrupts and reverses an active flight smoothly |


### 2.3 Journey A — Grandstand Buyer

1. Lands on the aerial view. Camera drifts slowly while cars loop the circuit. A one-line hint reads "Select a grandstand or superyacht".
2. Toggles Monte Carlo Sunset/Dusk. The scene crossfades over 1.5 s from bright sunlight, crisp shadows, and turquoise harbor water to a warm golden-orange sky, glowing yacht decks, and illuminated Casino Square. The scene stays visibly dusk; it does not become pitch-black night.
3. Hovers Grandstand K: the section outlines in gold and a floating pill shows name, starting price, and a live availability indicator (green / amber / red).
4. Clicks it: the camera swoops 3.2 s down to a seated eye-level view of the track.
5. Cars pass in front of the user's real sightline. A glass card slides in from the right with section details, sightline note, ticket tiers, live remaining count, and the Reserve CTA.
6. Picks tier and quantity, taps Reserve. The checkout drawer opens.
7. Enters guest details, submits. A simulated 1.2 s concierge authorisation plays, then the Digital VIP Pass appears with a booking reference (MGP-2027-7K4Q).
8. Remaining count on the card and the aerial map decrements instantly for this user and for any other connected client via Supabase Realtime.
9. Taps Done: the camera flies back along the exact reverse spline to the aerial view.

### 2.4 Journey B — Yacht Hospitality Buyer

1. Lands on the aerial view and zooms (scroll or pinch) toward Port Hercule. Yachts reveal individual hover labels at close zoom (< 350 m).
2. Hovers a specific yacht (M/Y Nirvana): the hull glows, a floating label shows name, length (88m), and berth zone (Trackside · Berth T-01).
3. Clicks it: the camera flies a curved Bezier path down onto the deck at eye level (t = 0.0–0.85), then pans (t = 0.85–1.0) to show the original track view from that exact berth.
4. Cars race past in front. A VIP hospitality card slides in with yacht name, berth zone, live passes remaining, inclusions (Fontvieille tender transfer, vintage Champagne & open bar, gourmet breakfast & lunch, driver Q&A), package tiers, and the CTA.
5. Taps Request Berth Pass. The checkout drawer opens with guest count and a dietary/concierge notes field.
6. Submits: simulated payment completes, generating a VIP pass with yacht name, berth, and tender boarding window; availability updates live.
7. Taps Done: the camera lifts off the deck and returns to the aerial view.

### 2.5 Acceptance Criteria

- Zero full page reloads after initial paint.
- Returning from any POV restores the exact prior aerial camera pose (±0.01 units).
- Selecting a second venue during flyingOut queues the transition until the aerial pose is reached.

## 3. 3D Scene Architecture, Asset Pipeline & Shader Specs

**World Units:** 1 unit = 1 metre. Origin (0, 0, 0) at the centre of Port Hercule's quay. +Y is up, -Z is north (toward Place du Casino).  
**Priorities:** P0 = launch blocker, P1 = required for v1, P2 = polish.  

| ID | Requirement | Spec | Pri |
| --- | --- | --- | --- |
| S-1 | Scene Extent | ~1.8 km × 1.2 km stylised Monte Carlo centred on Port Hercule, bounded by exponential atmospheric fog (FogExp2) so no hard horizon edge is visible. | P0 |
| S-2 | Terrain | Simplified hillside mesh (128×128 grid) rising 40–90 m north/west behind the harbour to frame Casino Square and Le Rocher. Vertex colour variation; zero external paid DEM APIs. | P0 |
| S-3 | Buildings & Landmarks | Procedural extruded architectural blocks (InstancedMesh) in sunlit limestone, warm ivory, and slate tones; hero stylised landmarks at Place du Casino, Hôtel de Paris, and Fairmont Hairpin. Stage 1 uses pure procedural Three.js geometry ($0); Stage 2 supports optional CC0/Blender .glb swaps. | P0 |
| S-4 | Circuit de Monaco Track | Closed 3D CatmullRomCurve3 (19 corners, ~3,337 units scaled) extruded into an asphalt ribbon with red/white kerbs, Armco barriers, catch fencing, tunnel enclosure, and start/finish gantry. | P0 |
| S-5 | Port Hercule Water Shader | Custom GLSL plane (or Three.js Water shader) with animated normal-map ripples, Fresnel reflections, and harbor depth tinting (bright turquoise in Midday Riviera, deep blue with warm yacht-light reflections in Sunset/Dusk). | P0 |
| S-6 | Grandstands (10 Venues) | Distinct clickable architectural seating blocks positioned along real track sectors (A1, B, C, K, N/O/P, L, T, V, X1/X2, Le Rocher). Instanced seat rows; champagne-gold emissive rim on hover. | P0 |
| S-7 | Individual Superyachts (5 Vessels) | Distinct selectable multi-deck yacht meshes moored in Port Hercule (M/Y Nirvana, M/Y Serenity, M/Y Eclipse Horizon, M/Y Azure Dream, M/Y Sovereign). Each features deck railings, tender platform, and warm interior cabin glow. | P0 |
| S-8 | Live F1 Car Simulation | 8–12 procedural low-poly open-wheel cars traversing the CatmullRomCurve3 in useFrame. Velocity modulates dynamically via a precomputed curvature lookup table (braking into Sainte-Dévote, Loews Hairpin, Nouvelle Chicane, Rascasse; full throttle in tunnel & main straight) with subtle chassis roll. | P0 |
| S-9 | Midday / Sunset-Dusk Lighting Rig | 1.5 s GSAP timeline between Midday Riviera (bright sun, crisp shadows, turquoise harbor) and Monte Carlo Sunset/Dusk (warm golden-orange sky, glowing yacht deck strips, illuminated Casino Square, restrained track-light accents). Avoid pitch-black night lighting. Interpolate DirectionalLight intensity/color, hemisphere ambient light, sky dome, and emissive materials. | P0 |


## 4. Camera Choreography & Spatial UI/UX Specifications


### 4.1 Bezier Spline Camera Flights

- Forward Flight (aerial -> pov):
    - Duration: 3.2 s (power3.inOut easing).
    - Path: Quadratic Bezier curve computed dynamically from currentCameraPos -> midPoint (elevated arc avoiding building collisions) -> venue.camera_pos. Simultaneously interpolates controls.target to venue.camera_target (exact eye-level sightline toward the track).
    - Yacht Two-Stage Pan: For superyachts, the camera lands at deck eye level (t = 0.0–0.85), then executes a 0.6 s horizontal pan (t = 0.85–1.0) revealing the track view from that berth.
- Reverse Flight (pov -> aerial):
    - Replays the exact inverse curve (2.8 s, power3.inOut) back to priorAerialPose (±0.01 units).
- Idle Sightline Micro-Motion: In pov state, applies subtle damped sway (±0.15 m) and allows constrained look-around (±25° yaw, ±12° pitch) so the buyer can inspect corner entry and exit.

### 4.2 Spatial HUD & Prototype Booking Flow

- Persistent Top HUD: Brand wordmark (BookMonacoGP), live track status badge (MONACO · ROUND 08), Midday Riviera / Sunset-Dusk lighting toggle, optional ambient audio toggle, and Back button (visible in pov).
- Hover Beacons: Raycasting triggers a 1px champagne-gold outline (#C9A96A) and floating glass pill showing Venue Name, Starting Price (€), and live availability dot (>20% Green, 1–20% Amber, 0 Sold Out Muted).
- Glassmorphic POV Booking Card: Slides in (340 px width desktop, collapsible bottom sheet on mobile) displaying sightline rating, sector notes, hospitality perks, ticket tier selector, quantity stepper, and Reserve CTA.
- Simulated Checkout Drawer & Digital VIP Pass:
    - Collects Guest Name, Email, and optional Yacht Dietary/Concierge Notes.
    - Submitting triggers a 1.2 s "Authorizing Private Allocation..." state, invokes the Supabase Server Action, and morphs into a copyable/printable Digital VIP Pass featuring a unique reference code (MGP-2027-XXXX), QR verification badge, berth/stand gate details, and tender boarding window.

## 5. Technical Architecture & $0-Cost Stack

Every dependency is free, open-source, or runs on permanent free developer tiers:

| Layer | Technology | Version / License | Role |
| --- | --- | --- | --- |
| Framework | Next.js (App Router) + React + TypeScript | Next 15+, React 19, TS 5+ (MIT) | Single-page root <Canvas>, Server Actions, SSR shell |
| 3D Engine | three + @react-three/fiber + @react-three/drei | Three r170+, R3F ^9.8.2, Drei ^10.0.0 (MIT) | WebGL scene graph, instancing, procedural shaders, HTML overlays |
| Post-Processing | @react-three/postprocessing + postprocessing | Latest (MIT) | Restrained bloom for dusk yacht decks and warm architectural lights |
| Camera & Motion | gsap + camera-controls | GSAP ^3.12+ (Free Standard), camera-controls (MIT) | Bezier spline flight choreography & damped orbital constraints |
| Styling & UI | Tailwind CSS + framer-motion (motion) + lucide-react | Tailwind v4, Motion ^12 (MIT) | Glassmorphic HUD, drawers, tabular numerals |
| State Machine | zustand | ^5.0+ (MIT) | Finite state machine (aerial, flyingIn, pov, checkout, confirmed) |
| Backend & DB | @supabase/supabase-js + @supabase/ssr | Supabase Free Tier | PostgreSQL catalogue, atomic RPC locking, Realtime inventory sync |
| Asset Pipeline | Pure Procedural Geometry -> Blender + gltf-transform | Free / CC0 | Zero paid 3D models or paid map API keys |
| Hosting | Vercel | Hobby Free Tier | Edge CDN deployment & Serverless Action execution |


## 6. Supabase Database Schema, RPC, RLS & Seed Data


### 6.1 Complete SQL Migration (supabase/migrations/001_init.sql)

```sql
-- Enable UUID extension
create extension if not exists "pgcrypto";

-- 1. VENUES (10 Grandstands & 5 Individual Superyachts)
create table public.venues (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  type text not null check (type in ('grandstand', 'yacht')),
  sector_name text not null,
  code text not null,
  sightline_note text not null,
  sightline_rating int not null check (sightline_rating between 1 and 5),
  camera_pos jsonb not null,     -- [x, y, z] eye-level coordinates
  camera_target jsonb not null,  -- [x, y, z] track lookAt target
  mesh_pos jsonb not null,       -- [x, y, z] world anchor for 3D mesh/pin
  hospitality_perks jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- 2. TICKET TIERS (Pricing & Live Inventory)
create table public.ticket_tiers (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references public.venues(id) on delete cascade,
  tier_name text not null,
  price_eur numeric(10, 2) not null check (price_eur >= 0),
  total_capacity int not null check (total_capacity > 0),
  remaining_count int not null check (remaining_count >= 0),
  sort_order int not null default 0
);

-- 3. BOOKINGS (Simulated Prototype Reservations)
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null,
  venue_id uuid not null references public.venues(id),
  tier_id uuid not null references public.ticket_tiers(id),
  guest_name text not null,
  guest_email text not null,
  guest_notes text,
  quantity int not null check (quantity between 1 and 30),
  total_eur numeric(10, 2) not null,
  payment_status text not null default 'simulated_paid',
  created_at timestamptz not null default now()
);

-- Enable Realtime on ticket_tiers for live map availability
alter publication supabase_realtime add table public.ticket_tiers;

-- 4. ROW-LEVEL SECURITY (RLS)
alter table public.venues enable row level security;
alter table public.ticket_tiers enable row level security;
alter table public.bookings enable row level security;

create policy "Public read venues" on public.venues for select using (true);
create policy "Public read tiers" on public.ticket_tiers for select using (true);
-- Direct client writes blocked; all mutations execute via SECURITY DEFINER RPC

-- 5. ATOMIC INVENTORY LOCKING RPC
create or replace function public.create_prototype_booking(
  p_venue_id uuid,
  p_tier_id uuid,
  p_guest_name text,
  p_guest_email text,
  p_guest_notes text,
  p_quantity int
)
returns jsonb
language plpgsql
security definer
as $$
declare
  v_remaining int;
  v_price numeric(10, 2);
  v_ref text;
  v_booking_id uuid;
begin
  -- Lock tier row to prevent concurrent overselling
  select remaining_count, price_eur
  into v_remaining, v_price
  from public.ticket_tiers
  where id = p_tier_id and venue_id = p_venue_id
  for update;

  if not found then
    raise exception 'Invalid venue or ticket tier';
  end if;

  if v_remaining < p_quantity then
    raise exception 'Insufficient availability (% remaining)', v_remaining;
  end if;

  -- Decrement live inventory
  update public.ticket_tiers
  set remaining_count = remaining_count - p_quantity
  where id = p_tier_id;

  -- Generate luxury reference code (e.g., MGP-2027-8F3K)
  v_ref := 'MGP-2027-' || upper(substr(md5(random()::text), 1, 4));

  insert into public.bookings (
    reference_code, venue_id, tier_id, guest_name, guest_email, guest_notes, quantity, total_eur
  ) values (
    v_ref, p_venue_id, p_tier_id, p_guest_name, p_guest_email, p_guest_notes, p_quantity, v_price * p_quantity
  )
  returning id into v_booking_id;

  return jsonb_build_object(
    'booking_id', v_booking_id,
    'reference_code', v_ref,
    'total_eur', v_price * p_quantity,
    'remaining_count', v_remaining - p_quantity
  );
end;
$$;
```

### 6.2 Seed Data (supabase/seed.sql — 10 Real Grandstands + 5 Individual Superyachts)

```sql
insert into public.venues (slug, name, type, sector_name, code, sightline_note, sightline_rating, camera_pos, camera_target, mesh_pos, hospitality_perks, is_featured) values
-- 10 Authentic Circuit de Monaco Grandstands
('grandstand-a1', 'Grandstand A1 · Sainte-Dévote', 'grandstand', 'Turn 1 Braking Zone', 'GS-A1', 'Heavy braking from 290 km/h into Turn 1 and uphill Beau Rivage acceleration.', 5, '[140, 18, -190]', '[115, 2, -165]', '[148, 8, -195]', '["Reserved bucket seating", "Giant screen opposite", "Covered upper rows"]', true),
('grandstand-b', 'Grandstand B · Casino Square', 'grandstand', 'Place du Casino', 'GS-B', 'Sweeping high-speed crest past Hôtel de Paris and the Casino gardens.', 5, '[260, 58, -420]', '[235, 46, -395]', '[268, 52, -425]', '["Iconic Belle Époque backdrop", "Giant screen view", "Dedicated concierge gate"]', true),
('grandstand-c', 'Grandstand C · Portier', 'grandstand', 'Tunnel Entry', 'GS-C', 'Technical right-hander leading into the high-speed seafront tunnel.', 4, '[380, 14, -240]', '[350, 3, -220]', '[388, 7, -245]', '["Seafront breeze", "Tunnel entry acoustic echo", "Giant screen view"]', false),
('grandstand-k', 'Grandstand K · Port Hercule', 'grandstand', 'Tabac to Piscine', 'GS-K', 'Panoramic harbor views spanning Tabac corner, superyachts, and Swimming Pool entry.', 5, '[-45, 22, 65]', '[-15, 2, 40]', '[-55, 12, 72]', '["Harbor & yacht panorama", "High-speed chicane sightline", "Giant LED screen"]', true),
('grandstand-nop', 'Grandstands N, O & P · Piscine', 'grandstand', 'Swimming Pool Complex', 'GS-NOP', 'Floating harbor pontoon stands mere metres from the 200 km/h Swimming Pool flick.', 5, '[-125, 16, 145]', '[-95, 2, 130]', '[-132, 8, 150]', '["Over-water pontoon structure", "Closest trackside proximity", "Giant screen opposite"]', true),
('grandstand-l', 'Grandstand L · Piscine Exit', 'grandstand', 'Swimming Pool Exit', 'GS-L', 'Chicane exit traction zone and direct sightline into the Pit Lane entry.', 4, '[-175, 18, 210]', '[-145, 2, 195]', '[-182, 9, 215]', '["Pit-in strategy view", "Giant screen opposite", "Easy harbor promenade access"]', false),
('grandstand-t', 'Grandstand T · Pit Lane & Rascasse', 'grandstand', 'Pit Straight Opposite', 'GS-T', 'Direct elevated view into F1 team garages, pit stops, and La Rascasse approach.', 5, '[-140, 20, 285]', '[-105, 2, 275]', '[-148, 10, 290]', '["Direct Pit Box & pit-stop view", "Covered upper tier option", "Giant pit-wall screen"]', true),
('grandstand-v', 'Grandstand V · Anthony Noghès', 'grandstand', 'Final Corner', 'GS-V', 'Tight final apex launching cars onto the main start/finish straight.', 4, '[-65, 15, 340]', '[-35, 2, 320]', '[-72, 7, 345]', '["Final corner overtaking zone", "Main straight launch view", "Giant screen view"]', false),
('grandstand-x', 'Grandstands X1 & X2 · Start/Finish', 'grandstand', 'Main Straight', 'GS-X', 'Front-row view of the starting grid, lights-out launch, and podium ceremony.', 5, '[35, 16, 120]', '[65, 2, 110]', '[28, 8, 125]', '["Starting grid & podium sightline", "Pre-race anthem view", "Giant screen opposite"]', false),
('ga-le-rocher', 'Le Rocher · General Admission', 'grandstand', 'The Rock Hillside', 'GA-ROC', 'Elevated natural hillside overlooking La Rascasse, Anthony Noghès, and the harbor.', 3, '[-210, 48, 360]', '[-130, 4, 290]', '[-220, 45, 370]', '["Elevated panoramic hillside", "Flexible open-air vantage", "Festival atmosphere"]', false),

-- 5 Individual Port Hercule Superyachts (Fictional Names)
('yacht-nirvana', 'M/Y Nirvana (88m)', 'yacht', 'Zone Trackside · Berth T-01', 'YT-T01', 'Front-row stern-to mooring directly facing Chicane du Port exit and Tabac acceleration.', 5, '[85, 9, -35]', '[110, 3, -55]', '[80, 4, -30]', '["Fontvieille VIP tender transfer", "Free-flowing vintage Champagne & open bar", "Michelin-inspired breakfast & buffet lunch", "Live F1 driver Q&A & telemetry screens"]', true),
('yacht-serenity', 'M/Y Serenity (72m)', 'yacht', 'Zone Trackside · Berth T-04', 'YT-T04', 'Unobstructed upper-deck sightline directly into the high-commitment Tabac corner apex.', 5, '[30, 8, 15]', '[55, 3, -5]', '[25, 4, 20]', '["Fontvieille VIP tender transfer", "All-day Champagne, cocktails & fine wines", "Gourmet Mediterranean lunch & afternoon canapés", "Onboard DJ & giant race feed"]', true),
('yacht-eclipse', 'M/Y Eclipse Horizon (65m)', 'yacht', 'Zone Trackside · Berth T-09', 'YT-T09', 'Trackside berth framing the high-speed entry into the Swimming Pool chicane.', 5, '[-25, 8, 85]', '[5, 3, 70]', '[-30, 4, 90]', '["Fontvieille VIP tender transfer", "Premium open bar & Champagne service", "Chef-curated buffet & raw bar", "Official VIP yacht pass lanyard"]', true),
('yacht-azure', 'M/Y Azure Dream (55m)', 'yacht', 'Zone 1 Inner Harbor · Berth Z1-12', 'YT-Z12', 'Elevated sun-deck panorama spanning Tabac, the Swimming Pool, and harbor yachts.', 4, '[15, 11, 135]', '[45, 3, 95]', '[10, 5, 140]', '["Fontvieille VIP tender transfer", "Champagne welcome & open bar", "Gourmet buffet lunch", "Multi-screen live race broadcast"]', false),
('yacht-sovereign', 'M/Y Sovereign (50m)', 'yacht', 'Zone 1 Inner Harbor · Berth Z1-18', 'YT-Z18', 'Serene inner-harbor berth with sweeping trackside views and giant LED screen alignment.', 4, '[60, 10, 165]', '[85, 3, 120]', '[55, 5, 170]', '["Fontvieille VIP tender transfer", "All-day open bar & prosecco/champagne", "Artisanal breakfast & lunch service", "Dedicated yacht host team"]', false);

-- Ticket Tiers Across All Venues
insert into public.ticket_tiers (venue_id, tier_name, price_eur, total_capacity, remaining_count, sort_order)
select id, 'Saturday Qualifying', 650, 50, 18, 1 from public.venues where slug = 'grandstand-a1'
union all select id, 'Sunday Race Day', 1290, 50, 9, 2 from public.venues where slug = 'grandstand-a1'
union all select id, '3-Day Weekend Pass', 1450, 30, 5, 3 from public.venues where slug = 'grandstand-a1'
union all select id, 'Saturday Qualifying', 850, 40, 12, 1 from public.venues where slug = 'grandstand-b'
union all select id, 'Sunday Race Day', 1650, 40, 7, 2 from public.venues where slug = 'grandstand-b'
union all select id, '3-Day Weekend Pass', 1850, 25, 4, 3 from public.venues where slug = 'grandstand-b'
union all select id, 'Sunday Race Day', 1150, 45, 15, 1 from public.venues where slug = 'grandstand-c'
union all select id, '3-Day Weekend Pass', 1250, 30, 8, 2 from public.venues where slug = 'grandstand-c'
union all select id, 'Saturday Qualifying', 790, 60, 14, 1 from public.venues where slug = 'grandstand-k'
union all select id, 'Sunday Race Day', 1450, 60, 6, 2 from public.venues where slug = 'grandstand-k'
union all select id, '3-Day Weekend Pass', 1650, 40, 4, 3 from public.venues where slug = 'grandstand-k'
union all select id, 'Sunday Race Day', 1350, 45, 11, 1 from public.venues where slug = 'grandstand-nop'
union all select id, '3-Day Weekend Pass', 1490, 30, 6, 2 from public.venues where slug = 'grandstand-nop'
union all select id, 'Sunday Race Day', 1220, 40, 14, 1 from public.venues where slug = 'grandstand-l'
union all select id, '3-Day Weekend Pass', 1350, 25, 7, 2 from public.venues where slug = 'grandstand-l'
union all select id, 'Saturday Qualifying', 890, 40, 10, 1 from public.venues where slug = 'grandstand-t'
union all select id, 'Sunday Race Day', 1750, 40, 5, 2 from public.venues where slug = 'grandstand-t'
union all select id, '3-Day Covered Upper Pass', 1950, 20, 3, 3 from public.venues where slug = 'grandstand-t'
union all select id, 'Sunday Race Day', 1090, 40, 16, 1 from public.venues where slug = 'grandstand-v'
union all select id, '3-Day Weekend Pass', 1200, 25, 9, 2 from public.venues where slug = 'grandstand-v'
union all select id, 'Sunday Race Day', 1250, 45, 12, 1 from public.venues where slug = 'grandstand-x'
union all select id, '3-Day Weekend Pass', 1390, 30, 6, 2 from public.venues where slug = 'grandstand-x'
union all select id, 'Sunday General Admission', 350, 120, 42, 1 from public.venues where slug = 'ga-le-rocher'
union all select id, '3-Day Hillside Pass', 420, 80, 28, 2 from public.venues where slug = 'ga-le-rocher'
union all select id, 'Sunday Race Day VIP', 3950, 20, 5, 1 from public.venues where slug = 'yacht-nirvana'
union all select id, '3-Day Superyacht Hospitality', 8500, 15, 3, 2 from public.venues where slug = 'yacht-nirvana'
union all select id, 'Sunday Race Day VIP', 3400, 18, 6, 1 from public.venues where slug = 'yacht-serenity'
union all select id, '3-Day Superyacht Hospitality', 7200, 12, 4, 2 from public.venues where slug = 'yacht-serenity'
union all select id, 'Sunday Race Day VIP', 2950, 18, 7, 1 from public.venues where slug = 'yacht-eclipse'
union all select id, '3-Day Superyacht Hospitality', 6400, 12, 4, 2 from public.venues where slug = 'yacht-eclipse'
union all select id, 'Sunday Race Day VIP', 1850, 22, 9, 1 from public.venues where slug = 'yacht-azure'
union all select id, '3-Day Superyacht Hospitality', 4200, 15, 5, 2 from public.venues where slug = 'yacht-azure'
union all select id, 'Sunday Race Day VIP', 1650, 22, 11, 1 from public.venues where slug = 'yacht-sovereign'
union all select id, '3-Day Superyacht Hospitality', 3800, 15, 6, 2 from public.venues where slug = 'yacht-sovereign';
```

## 7. Performance Budgets, Mobile Responsiveness & Edge Cases

- Frame Rate & Rendering Budgets:
    - Desktop target: 60 fps (dpr capped at [1, 2]); Mobile target: 30–60 fps (dpr capped at [1, 1.5]).
    - Draw calls: < 120 per frame via InstancedMesh for buildings, barriers, grandstand seating, and harbor boats.
    - GPU Tier Detection (@react-three/drei `<PerformanceMonitor>`): Automatically disables post-processing bloom and lowers water shader resolution on low-power mobile GPUs without interrupting playback.
- Mobile Responsive Layout:
    - Aerial controls support single-finger orbit and two-finger pinch zoom; yacht labels auto-cluster until zoomed within 350 m of Port Hercule so touch targets never overlap (min 44×44 px).
    - POV Booking Card renders as a collapsible bottom sheet (max-height: 46vh) on viewports < 768 px, preserving the upper 54% of the screen for live racing sightlines.
- Edge Cases:
    - Interrupted Flight: Pressing Esc, browser Back, or clicking "Back" mid-flight immediately kills the active GSAP timeline (timeline.kill()) and interpolates smoothly from the exact current camera coordinates back to priorAerialPose.
    - Concurrent Sell-Out: If another user books the last pass while a buyer has the checkout drawer open, the Supabase RPC throws Insufficient availability, the UI displays an understated "Allocation Just Claimed" notice, and live counts refresh automatically.
    - Offline / Missing Env Vars Fallback: If Supabase credentials are omitted in local dev, the app gracefully falls back to a local mock seed array with in-memory state updates so the 3D scene still runs out of the box.

## 8. Phased Roadmap, Folder Structure & Phase 1 Starter Prompt


### 8.1 Phased Delivery Milestones

1. Milestone 1 — Clickable Greybox & Single-Take Camera (Days 1–2): Persistent `<Canvas>`, Zustand state machine, stylized Monaco track spline, animated F1 cars, Midday Riviera / Sunset-Dusk lighting crossfade, and GSAP Bezier flights to placeholder grandstands & yachts.
2. Milestone 2 — Luxury HUD & Spatial Sightlines (Days 3–4): Hover outline shaders, floating glass labels, eye-level sightline tuning for all 10 grandstands & 5 yachts, and glassmorphic POV booking cards.
3. Milestone 3 — Supabase Realtime & Prototype Checkout (Days 5–6): Run SQL migration & seed data, connect Realtime inventory subscriptions, wire submitPrototypePayment Server Action, and render Digital VIP Pass confirmation.
4. Milestone 4 — Visual & Audio Polish (Day 7): Water normal-map shader, restrained dusk light bloom, optional Web Audio engine Doppler/harbor ambience, and mobile bottom-sheet polish.

### 8.2 Next.js Folder Structure

```text
BookMonacoGP/
├── supabase/
│   ├── migrations/001_init.sql
│   └── seed.sql
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Fonts (Cormorant Garamond + Inter Tight), dark theme
│   │   ├── page.tsx                # Root shell mounting persistent <SceneCanvas /> + <HudOverlay />
│   │   └── actions/booking.ts      # Server Action calling Supabase RPC + 1.2s auth simulation
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── SceneCanvas.tsx     # R3F <Canvas>, PerformanceMonitor, EffectComposer
│   │   │   ├── MonacoWorld.tsx     # Terrain, harbor water shader, buildings, Midday/Dusk lighting
│   │   │   ├── TrackAndCars.tsx    # CatmullRomCurve3 track ribbon + animated F1 cars
│   │   │   ├── InteractiveVenues.tsx # Clickable grandstands & 5 individual superyachts
│   │   │   └── CameraRig.tsx       # GSAP Bezier flight controller + reversible spline logic
│   │   └── ui/
│   │       ├── TopHud.tsx          # Brand mark, Midday/Sunset-Dusk toggle, Back button
│   │       ├── VenueCard.tsx       # Glassmorphic POV booking card & tier selector
│   │       ├── CheckoutDrawer.tsx  # Simulated luxury payment form
│   │       └── VipPassModal.tsx    # Generated MGP-2027-XXXX pass confirmation
│   ├── store/
│   │   └── useExperienceStore.ts   # Zustand FSM (aerial, flyingIn, pov, checkout, confirmed)
│   └── lib/
│       ├── supabase/client.ts      # Browser Supabase + Realtime listener
│       ├── supabase/server.ts      # Server Action Supabase client
│       └── fallbackVenues.ts       # Local fallback data matching seed.sql
```

### 8.3 Phase 1 Starter Coding Prompt (Copy-Paste into Your AI Code Editor)

```text
Scaffold Phase 1 of "BookMonacoGP", a $0-cost Next.js 15 (App Router) + TypeScript + React Three Fiber + GSAP + Zustand + Tailwind CSS application.

Strict Rules:
1. Single persistent <Canvas> mounted in src/app/page.tsx that NEVER unmounts.
2. Zero external paid APIs or external .glb files required in Phase 1—build clean, architectural procedural Three.js geometry (sunlit limestone, coastal greens, turquoise water, and a restrained midnight-navy, ivory, and champagne HUD).
3. Implement src/store/useExperienceStore.ts with a strict finite state machine:
   - viewState: 'aerial' | 'flyingIn' | 'pov' | 'flyingOut' | 'checkout' | 'confirmed'
   - lightingMood: 'midday' | 'dusk'
   - selectedVenue: Venue | null
   - priorAerialPose: { pos: [number, number, number]; target: [number, number, number] }
4. Build src/components/canvas/TrackAndCars.tsx with a closed CatmullRomCurve3 shaped like the Circuit de Monaco, an extruded track mesh, and 10 procedural low-poly F1 cars animating continuously around the loop with corner braking and restrained dusk light accents.
5. Build src/components/canvas/InteractiveVenues.tsx rendering stylized architectural blocks for all 10 Monaco grandstands and 5 distinct superyacht meshes in Port Hercule harbor. Hovering highlights the mesh in champagne gold (#C9A96A) and shows a floating label; clicking triggers a smooth 3.2s GSAP Bezier camera flight in CameraRig.tsx down to eye-level sightlines looking at the track (with a two-stage deck pan for yachts).
6. Build src/components/ui/TopHud.tsx (with a smooth 1.5 s Midday Riviera / Monte Carlo Sunset-Dusk lighting crossfade and a Back button that reverses the camera flight) and src/components/ui/VenueCard.tsx (glassmorphic slide-in booking card with simulated reservation confirmation).
```
