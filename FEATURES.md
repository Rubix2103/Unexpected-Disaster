# UX.exe (Unexpected Disaster) — Implemented Features

A complete reference of all features, pages, chaos mechanics, audio/meme systems, achievements, and developer tools currently implemented in the project.

---

## 1. Core Application Flow (8 Pages)

1. **Home (`/`, `src/pages/Home.tsx`)**
   - Rotating announcement banner and taglines every 5 seconds with a `LIVE-ISH` badge.
   - Live absurd statistics cards (`Users Frustrated Today`, `Buttons Clicked Unnecessarily`, `Forms Abandoned`, `Average Time Wasted`, `Successful Failures`), with dynamic counters updating every 5 seconds.
   - Delayed Win98 modal popup (`Mandatory Pre-Continuation Inquiry`) after 2.4s with 5 responses (`Yes`, `No`, `Maybe`, `I don't know`, `Why?`) and nested follow-up popups/toasts.
   - Hero section with glitching title (`WELCOME TO UX.EXE`), mutating `ChaosButton` CTA (`PREPARING TO PREPARE...`), and a `Skip Everything (Fake)` decoy button.
   - Unhelpful `Clippy.exe` help box and a floating bottom-right `Live Support (Unhelpful)` Win98 chat widget (`Agent Kevin`, `1/14,000 in queue`) with scripted frustration-inducing replies.
   - Stage progress indicator (`Stages Completed: X/6`) and embedded `<AchievementSystem />`.

2. **Login (`/login`, `src/pages/Login.tsx`)**
   - Windows 98-styled `Federal Corporate Windows 98 Auth Portal` (`DEMO LOGIN`).
   - Password visibility toggle with a 45% malfunction chance in chaos mode (`Visibility Toggle Malfunction` toast).
   - Live absurd password ruleset (8 rules, only a subset actually validates, plus a surprise rule appearing at 5+ characters).
   - Moving `Authenticate →` `ChaosButton` (first attempt under 12 chars fails with a bypass hint; second attempt or `Quick Demo Login →` proceeds).

3. **Humanity Verification (`/verification`, `src/pages/Verification.tsx` & `src/components/FakeCaptcha.tsx`)**
   - `UX-CAPTCHA v9.0 (Unfair Edition)` featuring 5 randomized challenge types:
     - **Emotional Stability**: Select emotionally stable items (`A Rock`, `Unplugged Bread`, `Stoic Cactus`).
     - **Not a Button**: Distinguish a `<div role="button">` pretending to be a button from real `<button>` elements.
     - **Mutating Word**: Type a distorted word that mutates every 6.5s (also accepts 4+ characters).
     - **Unhappy Pixels**: Radio-button pixel count check.
     - **Two-Stage Checkbox**: Checking "I am a human" reveals a second checkbox ("I am ALSO still human 2 seconds later") with a 700ms judgment delay.
   - **Mercy Mode**: Automatically passes after 2 failed attempts. Unlocks `human_detected`.

4. **Application Form (`/application`, `src/pages/Application.tsx` & `src/components/EvilForm.tsx`)**
   - **Lying Progress Bar**: Maps 0–9 filled fields to non-linear percentages (`3%`, `101%`, `14%`, `100%`, `2%`, `88%`, `41%`, `12%`, `99%`, `100%`) unless `escapeChaos` is active.
   - **3 Tabbed Sections**:
     1. *Identity Crisis*: `Full Name` (first submit triggers a "too normal" warning), `Email Address` (claims `@` is disallowed until typed), `Age` (defaults to hex mode `0x19` with a toggle to normal numbers), `Favorite Number`.
     2. *Temporal & Spatial*: `Inconvenient Date of Birth Picker™` (starts at `Jan-ish 1899` with a `>` button that has a 35% chance to jump 3 months, plus a direct date fallback), `Country of Residence` (`Earth`, `Mars`, `The Internet`, etc.), and `Phone Number` with an auto-advancing country code selector (`+00`, `+404`, `+999`, `+1-ish`, `+42`, `+∞`).
     3. *Existential Essay*: `Occupation`, essay textarea with shifting character rules every 12 characters, and a required `Confirm that you exist` checkbox.
   - **Grout Easter Egg (`GROUT BHAR DENGE 🧱`)**: Triggers `<GroutPourOverlay />`, shakes the form, plays a popup sound, and auto-fills the current section with Grout-themed data.

5. **Zero-Rupee Payment (`/payment`, `src/pages/Payment.tsx` & `src/components/FakePayment.tsx`)**
   - Itemized `₹0.00` receipt (Base Fee, waived `₹999.00` Convenience Fee, `₹2.00` Emotional Processing Fee, `-₹2.00` Rounding Error Adjustment).
   - Pointless promo code input (empty, `CHAOS`, or invalid codes).
   - 5 payment methods (`Pay with Regret`, `Pay with Confidence`, `Pay with Absolutely Nothing`, `Skip Payment`, `I Already Paid Emotionally`).
   - `Add 500% Tip` decoy button, `Pay with Exposure (Fails)` button, and 3-step `Complete ₹0.00 Payment →` confirmation button. Unlocks `financially_responsible` for free/skip options.

6. **Fake Processing (`/processing`, `src/pages/Processing.tsx` & `src/components/FakeLoader.tsx`)**
   - Non-linear progress bar stepping through `[10, 19, 14, 67, 42, 99, 98, 100]` with sarcastic status messages.
   - Brief "emotional instability" pause state at step 4 (`42%`), and a **4.5-second (`4500ms`) stall at `99%`** before dipping to `98%` and finishing at `100%`.
   - Includes an `Impatient? Skip Fake Processing →` bypass button.

7. **Certificate (`/certificate`, `src/pages/CertificatePage.tsx`, `src/components/Certificate.tsx`, `src/utils/certificateExporter.ts`)**
   - Official `CERTIFICATE OF DIGITAL EXISTENCE` displaying recipient name, frustration score & tier, total clicks, failed attempts, time spent, achievement count, certificate ID, and seal.
   - **Download / Print Actions**:
     - `DOWNLOAD CERTIFICATE (FAKE)`: Decoy button.
     - `Download Real PNG Certificate`: Draws `/memes/salman_meme.jpg` to an HTML5 Canvas and downloads `real_certificate_salman.png` (unlocks `ui_survivor`).
     - `Print / Save PDF`: Unlocks `ui_survivor` and opens a Rickroll YouTube link in a new tab.
     - `certificateExporter.ts` also includes a `1600×1120` Canvas PNG generator (`downloadCertificatePng`).
   - `Start Over & Suffer Again` reset button and `<AchievementSystem />`.

8. **Settings (`/settings`, `src/pages/Settings.tsx`)**
   - **Genuine Accessibility & Audio Controls**: Mute toggle, volume slider (`0–100`), meme sounds toggle, floating memes toggle, sound mode (`normal`, `chaos`, `unhinged`, `silent`), ambient chaos toggle, `🔊 TEST SOUND` button, `reducedMotion`, and `accessibilityMode`.
   - **Intentionally Questionable Settings**: `confusingMode` (rejects disabling), `commonSenseDisabled`, `aggressiveButtons`, `existentialNotifications`, `Reduce Frustration (-5)`, and `Turn Off The Internet` (triggers fake network error toast).
   - **Reset All Chaos**: Clears `localStorage` and resets the experience.

---

## 2. Frustration, Chaos Engine & Global Mechanics

- **Frustration Score & 7 Tiers (`src/context/ChaosContext.tsx`, `src/utils/chaosEngine.ts`, `src/components/FrustrationMeter.tsx`)**:
  - Tracks score (`0–100%+`), mapping to 7 tiers from *"Optimistically confused"* (`0–10`) up to *"Certified disaster"* (`100+`).
  - Crossing thresholds `25`, `50`, `75`, and `100` fires one-time sound effects, popups, toasts, memes, and screen shakes.
- **Chaos Events (`ChaosContext.tsx`)**:
  - 13 event types (`form-submit`, `captcha-failure`, `decoy-click`, `payment-success`, `payment-failure`, `processing-tick`, `processing-complete`, `certificate-generated`, `frustration-100`, `legendary`, `cta-hover`, `random-meme`, `sound-combo`).
- **Timers**:
  - Existential notification toasts every 18s (when enabled).
  - Ambient random meme spawns every 15s (45% chance when enabled).
- **Screen Shake & Root Classes**:
  - 450ms screen shake on high-chaos events (disabled by `escapeChaos`, `reducedMotion`, or `accessibilityMode`).
  - Toggles `reduced-motion`, `accessibility-mode`, and `chaos-mode-active` on `document.documentElement`.
- **Keyboard & Click Easter Eggs**:
  - `Ctrl+Shift+D`: Toggles the Judge/Developer `DemoPanel`.
  - Konami Code (`↑↑↓↓←→←→BA`): Unlocks `konami_master`, fires `legendary` cascade, and toggles `secretChaosMode`.
  - Typing `sudo frustration` (outside inputs): Plays `vine-boom`, shows `root@ux.exe` error toast, adds `+5` frustration.
  - Clicking the `UX.exe` navbar logo 5 times toggles `secretChaosMode`.
  - Clicking the tiny `·` in the footer unlocks `useless_finder`.

---

## 3. Global UI & Overlay Components

- **`ChaosButton` (`src/components/ChaosButton.tsx`)**: Supports 6 modes (`moving`, `mutating`, `false-feedback`, `confirm`, `decoy`, `normal`), automatically calming down when `escapeChaos`, `accessibilityMode`, `reducedMotion`, `demoMode`, or `!aggressiveButtons` is active.
- **`Navbar` (`src/components/Navbar.tsx`)**: Sticky header with shifting/relabeling links on hover, `About` and `Support` popups, `Services` dropdown, mute toggle, `ESCAPE CHAOS` emergency toggle, and `FrustrationMeter`.
- **`ChaoticBreadcrumbs` (`src/components/ChaoticBreadcrumbs.tsx`)**: Displays misleading step numbers and sarcastic designer/team notes per route (or plain route path in `escapeChaos` mode).
- **`PopupManager` (`src/components/PopupManager.tsx`)**: Stacked modals (`win98`, `neon`, `brutal` styles) with cooldowns, `Escape`-key dismissal, and `+2` frustration when closed via `X`.
- **`ToastManager` (`src/components/ToastManager.tsx`)**: Bottom-right toast stack (max 4, 4.2s auto-dismiss) for `achievement`, `error`, `success`, `warning`, and `info`.
- **`CookieDisasterBanner` (`src/components/CookieDisasterBanner.tsx`)**: Fixed "4,096 cookies" banner where `Reject (Useless)` adds `+3` frustration.
- **`GroutPourOverlay` (`src/components/GroutPourOverlay.tsx`)**: Animated cartoon cement mixer truck driving across the screen, pouring cement and rising grey grout sludge.
- **`InactivityVideoPopup` (`src/components/InactivityVideoPopup.tsx`)**: Triggers after 7 seconds of user inactivity, playing `/memes/punnet_video.mp4` looped with sound (with an unmute/play fallback if autoplay is blocked).
- **`DemoPanel` (`src/components/DemoPanel.tsx`)**: Judge/Developer panel (`Ctrl+Shift+D` or Footer button) to toggle `demoMode` / `secretChaosMode`, set frustration (`0/25/50/75/100`), jump to any stage, trigger popups/achievements/Phase 3 audio-meme combos, view Easter egg hints, and reset state.
- **`Footer` (`src/components/Footer.tsx`)**: Links to Settings & Certificate, Demo Panel button, and hidden `·` achievement trigger.

---

## 4. Achievements System (`src/utils/achievements.ts`, `src/components/AchievementSystem.tsx`)

14 total achievements (including 3 secret achievements whose descriptions stay hidden until unlocked):

1. `first_mistake` — **First Mistake** (1+ failed attempt)
2. `trust_issues` — **Trust Issues** (clicked a decoy button)
3. `captcha_victim` — **CAPTCHA Victim** (3+ CAPTCHA failures)
4. `commitment_issues` — **Commitment Issues** (reset experience before finishing after 3+ clicks)
5. `button_therapist` — **Button Therapist** (25+ clicks)
6. `long_way_around` — **The Long Way Around** (visited 3+ unnecessary pages)
7. `human_detected` — **Human Detected** (passed the CAPTCHA)
8. `financially_responsible` — **Financially Responsible** (completed ₹0.00 checkout via free/skip option)
9. `certified_existence` — **Certified Existence** (generated the certificate)
10. `ui_survivor` — **UI Survivor** (downloaded/printed the certificate)
11. `minimalist_survivor` — **Suspiciously Efficient** *(Secret)* (generated certificate in `<= 18` clicks)
12. `konami_master` — **1986 Muscle Memory** *(Secret)* (entered the Konami Code)
13. `useless_finder` — **Useless Finder** *(Secret)* (clicked the hidden `·` in the footer)
14. `persistent_clicker` — **Bro Is Not Giving Up** (30+ clicks)

---

## 5. Audio, Floating Memes & Persistence

- **Web Audio Synthesizer (`src/utils/memeAudioManager.ts` & `src/utils/soundEngine.ts`)**:
  - Synthesizes 15 oscillator-based sound patches (`click`, `clickMid`, `clickMeme`, `faaah`, `vineBoom`, `recordScratch`, `sadTrombone`, `cashRegister`, `winError`, `bruh`, `confused`, `victory`, `popupPing`, `legendaryFanfare`, `escapeCalm`) mapped to 25 `SoundEventId`s with per-event cooldowns, active-node capping (max 10), and `normal`/`chaos`/`unhinged`/`silent` modes.
- **Floating Memes (`src/utils/memeRegistry.ts`, `src/components/FloatingMeme.tsx`, `src/components/FloatingMemeManager.tsx`)**:
  - 8 meme templates across 4 rarities (`common`, `uncommon`, `rare`, `legendary`) plus 16 text stickers, animated with Framer Motion across 9 animation styles (max 5 concurrent memes, 450ms cooldown).
- **Persistence (`src/utils/storage.ts`)**:
  - Automatically saves and restores `ChaosState` (progress, frustration, clicks, achievements, user data, and settings) in `localStorage` under `ux_exe_chaos_state_v1`.
