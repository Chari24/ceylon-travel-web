import { firebaseConfig } from './firebase-config.js';

const FIREBASE_VER = '11.6.0';

function isConfigured(cfg) {
  return Boolean(
    cfg &&
    typeof cfg.apiKey === 'string' &&
    cfg.apiKey.trim() !== '' &&
    !cfg.apiKey.includes('YOUR_API_KEY') &&
    typeof cfg.projectId === 'string' &&
    cfg.projectId.trim() !== '' &&
    !cfg.projectId.includes('YOUR_PROJECT_ID')
  );
}

function friendlyAuthError(err) {
  const code = err?.code || '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Incorrect email or password. Please check and try again.';
    case 'auth/operation-not-allowed':
      return 'Enable Email/Password sign-in in Firebase Console -> Authentication -> Sign-in method.';
    case 'auth/network-request-failed':
      return 'Network error while reaching Firebase. Check your internet connection.';
    default:
      return err?.message || 'Authentication failed. Please try again.';
  }
}

function injectStyles() {
  if (document.getElementById('ceylonAuthStyles')) return;
  const style = document.createElement('style');
  style.id = 'ceylonAuthStyles';
  style.textContent = `
    .nav-pill-name {
      font-size: 13px;
      font-weight: 600;
      max-width: 130px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      letter-spacing: 0.01em;
    }

    .nav-user-initial {
      font-size: 11.5px;
      font-weight: 700;
      color: #6b5258;
      line-height: 1;
      text-transform: uppercase;
    }

    .nav.is-solid .nav-user-initial {
      color: #f7d9c6;
    }

    .nav-menu-popover {
      width: 260px !important;
    }

    .auth-menu-card {
      padding: 10px 10px 12px;
      margin-bottom: 8px;
      border-bottom: 1px solid rgba(29, 26, 28, .08);
    }

    .auth-menu-user {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
    }

    .auth-menu-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: #f39419;
      color: #fff;
      font-size: 15px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      text-transform: uppercase;
    }

    .auth-menu-name {
      font-size: 14.5px;
      font-weight: 700;
      color: #1d1a1c;
      line-height: 1.25;
      word-break: break-word;
    }

    .auth-menu-email {
      font-size: 12px;
      color: #8a7f83;
      word-break: break-all;
    }

    .auth-menu-actions {
      display: flex;
      gap: 8px;
    }

    .auth-mini-btn {
      flex: 1;
      padding: 8px 10px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 600;
      text-align: center;
      transition: background-color .2s ease, transform .2s ease;
    }

    .auth-mini-btn--primary {
      background: #f39419;
      color: #fff;
    }

    .auth-mini-btn--primary:hover {
      filter: brightness(1.05);
    }

    .auth-mini-btn--ghost {
      background: rgba(247, 217, 198, .55);
      color: #1d1a1c;
    }

    .auth-mini-btn--ghost:hover {
      background: rgba(247, 217, 198, .9);
    }

    .guest-welcome-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(255, 255, 255, .75);
      border: 1px solid rgba(29, 26, 28, .08);
      font-size: 13px;
      font-weight: 600;
      color: #1d1a1c;
      box-shadow: 0 6px 18px rgba(100, 60, 50, .08);
    }

    .guest-welcome-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #2e9f5b;
      flex-shrink: 0;
    }

    .booking-guest-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12.5px;
      font-weight: 600;
      color: #2e9f5b;
      background: rgba(46, 159, 91, .1);
      padding: 5px 11px;
      border-radius: 999px;
      margin-bottom: 12px;
    }

    /* Modal */
    .auth-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 400;
      background: rgba(29, 22, 24, .48);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      opacity: 0;
      pointer-events: none;
      transition: opacity .28s cubic-bezier(.16, 1, .3, 1);
    }

    .auth-modal-backdrop.is-open {
      opacity: 1;
      pointer-events: auto;
    }

    .auth-modal {
      position: relative;
      width: 100%;
      max-width: 440px;
      background: #fff;
      color: #1d1a1c;
      border-radius: 24px;
      padding: 28px 28px 24px;
      box-shadow: 0 32px 72px rgba(45, 22, 20, .3);
      transform: translateY(16px) scale(.97);
      transition: transform .32s cubic-bezier(.16, 1, .3, 1);
      max-height: 92vh;
      overflow-y: auto;
    }

    .auth-modal-backdrop.is-open .auth-modal {
      transform: translateY(0) scale(1);
    }

    .auth-modal-close {
      position: absolute;
      top: 18px;
      right: 18px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: #f5f3f2;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      color: #1d1a1c;
      transition: background-color .2s ease;
    }

    .auth-modal-close:hover {
      background: #f7d9c6;
    }

    .auth-modal-eyebrow {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: .08em;
      text-transform: uppercase;
      color: #b76704;
      margin-bottom: 6px;
    }

    .auth-modal-title {
      font-family: 'Gilda Display', Georgia, serif;
      font-weight: 400;
      font-size: 28px;
      line-height: 1.15;
      margin-bottom: 6px;
      padding-right: 36px;
    }

    .auth-modal-sub {
      font-size: 13.5px;
      line-height: 1.5;
      color: #5c5156;
      margin-bottom: 18px;
    }

    .auth-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
      background: #f5f3f2;
      padding: 4px;
      border-radius: 999px;
      margin-bottom: 18px;
    }

    .auth-tab {
      padding: 9px 12px;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 600;
      color: #5c5156;
      transition: background-color .2s ease, color .2s ease;
    }

    .auth-tab.is-active {
      background: #fff;
      color: #1d1a1c;
      box-shadow: 0 3px 10px rgba(0, 0, 0, .08);
    }

    .auth-form {
      display: grid;
      gap: 13px;
    }

    .auth-field {
      display: grid;
      gap: 5px;
    }

    .auth-label {
      font-size: 12px;
      font-weight: 700;
      color: #5c5156;
    }

    .auth-input,
    .auth-textarea {
      width: 100%;
      padding: 11px 14px;
      border-radius: 12px;
      border: 1.4px solid rgba(29, 26, 28, .14);
      font-family: inherit;
      font-size: 14px;
      color: #1d1a1c;
      background: #fff;
      outline: none;
      transition: border-color .2s ease, box-shadow .2s ease;
    }

    .auth-input:focus,
    .auth-textarea:focus {
      border-color: #f39419;
      box-shadow: 0 0 0 3px rgba(243, 148, 25, .15);
    }

    .auth-textarea {
      min-height: 120px;
      resize: vertical;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 12px;
    }

    .auth-submit-btn {
      width: 100%;
      height: 46px;
      border-radius: 999px;
      background: #f39419;
      color: #fff;
      font-size: 14.5px;
      font-weight: 600;
      margin-top: 4px;
      transition: filter .2s ease, transform .2s ease;
    }

    .auth-submit-btn:hover:not(:disabled) {
      filter: brightness(1.04);
      transform: translateY(-1px);
    }

    .auth-submit-btn:disabled {
      opacity: .65;
    }

    .auth-alert {
      padding: 10px 13px;
      border-radius: 12px;
      font-size: 12.5px;
      line-height: 1.45;
      margin-bottom: 12px;
    }

    .auth-alert--error {
      background: rgba(255, 77, 94, .1);
      color: #b42332;
      border: 1px solid rgba(255, 77, 94, .22);
    }

    .auth-alert--warn {
      background: rgba(243, 148, 25, .12);
      color: #8a4f02;
      border: 1px solid rgba(243, 148, 25, .28);
    }

    .auth-alert--ok {
      background: rgba(46, 159, 91, .12);
      color: #1c7340;
      border: 1px solid rgba(46, 159, 91, .25);
    }

    .is-hidden {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
}

function buildModal() {
  if (document.getElementById('authModalBackdrop')) return;
  const wrap = document.createElement('div');
  wrap.className = 'auth-modal-backdrop';
  wrap.id = 'authModalBackdrop';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = `
    <div class="auth-modal" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
      <button type="button" class="auth-modal-close clickable" id="authModalClose" aria-label="Close account modal">&times;</button>
      <div class="auth-modal-eyebrow">Ceylon Travel Guest Account</div>
      <h2 class="auth-modal-title" id="authModalTitle">Create Your Guest Account</h2>
      <p class="auth-modal-sub" id="authModalSub">Sign up with your name so Ceylon Travel personalizes your stays and Sri Lanka itinerary.</p>

      <div class="auth-alert auth-alert--error is-hidden" id="authErrorBox"></div>
      <div class="auth-alert auth-alert--ok is-hidden" id="authSuccessBox"></div>

      <div class="auth-tabs" id="authTabsRow">
        <button type="button" class="auth-tab is-active clickable" data-auth-mode="signup">Create Account</button>
        <button type="button" class="auth-tab clickable" data-auth-mode="signin">Sign In</button>
      </div>

      <!-- Sign Up Form -->
      <form class="auth-form" id="signupForm">
        <div class="auth-field">
          <label class="auth-label" for="signupName">Your Display Name</label>
          <input class="auth-input clickable" id="signupName" type="text" placeholder="e.g. Kasun Perera" required maxlength="60" />
        </div>
        <div class="auth-field">
          <label class="auth-label" for="signupEmail">Email Address</label>
          <input class="auth-input clickable" id="signupEmail" type="email" placeholder="you@example.com" required />
        </div>
        <div class="auth-field">
          <label class="auth-label" for="signupPassword">Password</label>
          <input class="auth-input clickable" id="signupPassword" type="password" placeholder="At least 6 characters" minlength="6" required />
        </div>
        <button type="submit" class="auth-submit-btn clickable" id="signupSubmitBtn">Create Guest Account</button>
      </form>

      <!-- Sign In Form -->
      <form class="auth-form is-hidden" id="signinForm">
        <div class="auth-field">
          <label class="auth-label" for="signinEmail">Email Address</label>
          <input class="auth-input clickable" id="signinEmail" type="email" placeholder="you@example.com" required />
        </div>
        <div class="auth-field">
          <label class="auth-label" for="signinPassword">Password</label>
          <input class="auth-input clickable" id="signinPassword" type="password" placeholder="Your password" required />
        </div>
        <button type="submit" class="auth-submit-btn clickable" id="signinSubmitBtn">Sign In</button>
      </form>

      <!-- Edit Display Name Form -->
      <form class="auth-form is-hidden" id="editNameForm">
        <div class="auth-field">
          <label class="auth-label" for="editDisplayName">Display Name Shown on Website</label>
          <input class="auth-input clickable" id="editDisplayName" type="text" placeholder="Enter your name" required maxlength="60" />
        </div>
        <button type="submit" class="auth-submit-btn clickable" id="editNameSubmitBtn">Update Display Name</button>
      </form>
    </div>
  `;
  document.body.appendChild(wrap);
}

function escapeText(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

export async function initGuestAuth() {
  injectStyles();
  buildModal();

  const backdrop = document.getElementById('authModalBackdrop');
  const closeBtn = document.getElementById('authModalClose');
  const modalTitle = document.getElementById('authModalTitle');
  const modalSub = document.getElementById('authModalSub');
  const errorBox = document.getElementById('authErrorBox');
  const successBox = document.getElementById('authSuccessBox');
  const tabsRow = document.getElementById('authTabsRow');
  const tabBtns = tabsRow.querySelectorAll('[data-auth-mode]');
  const signupForm = document.getElementById('signupForm');
  const signinForm = document.getElementById('signinForm');
  const editNameForm = document.getElementById('editNameForm');

  const navMenuBtn = document.getElementById('navMenuBtn');
  const navMenuPopover = document.getElementById('navMenuPopover');

  let firebaseServices = null;
  let currentUser = null;

  function showAlert(type, msg) {
    errorBox.classList.add('is-hidden');
    successBox.classList.add('is-hidden');
    if (!msg) return;
    if (type === 'error') {
      errorBox.textContent = msg;
      errorBox.classList.remove('is-hidden');
    } else {
      successBox.textContent = msg;
      successBox.classList.remove('is-hidden');
    }
  }

  function setMode(mode) {
    showAlert(null, '');
    signupForm.classList.toggle('is-hidden', mode !== 'signup');
    signinForm.classList.toggle('is-hidden', mode !== 'signin');
    editNameForm.classList.toggle('is-hidden', mode !== 'edit');
    tabsRow.classList.toggle('is-hidden', mode === 'edit');

    tabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.authMode === mode));

    if (mode === 'signup') {
      modalTitle.textContent = 'Create Your Guest Account';
      modalSub.textContent = 'Sign up with your name so Ceylon Travel displays your name across the site.';
    } else if (mode === 'signin') {
      modalTitle.textContent = 'Welcome Back';
      modalSub.textContent = 'Sign in with your guest email and password.';
    } else if (mode === 'edit') {
      modalTitle.textContent = 'Update Display Name';
      modalSub.textContent = 'Change how your name appears on Ceylon Travel.';
      document.getElementById('editDisplayName').value = currentUser?.displayName || '';
    }
  }

  function openModal(mode = 'signup') {
    if (navMenuPopover) navMenuPopover.classList.remove('is-open');
    setMode(mode);
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  function renderUserOnWebsite(user) {
    currentUser = user;
    const displayName = user?.displayName?.trim() || user?.email?.split('@')[0] || '';
    const firstName = displayName ? displayName.split(/\s+/)[0] : '';
    const initial = displayName ? displayName.charAt(0).toUpperCase() : '';

    // 1. Navbar Pill display
    if (navMenuBtn) {
      let labelEl = navMenuBtn.querySelector('.nav-pill-name');
      if (!labelEl) {
        labelEl = document.createElement('span');
        labelEl.className = 'nav-pill-name';
        const userCircle = navMenuBtn.querySelector('.nav-user-circle');
        if (userCircle) navMenuBtn.insertBefore(labelEl, userCircle);
        else navMenuBtn.appendChild(labelEl);
      }
      labelEl.textContent = user ? `Hi, ${firstName}` : 'Guest';

      const userCircle = navMenuBtn.querySelector('.nav-user-circle');
      if (userCircle) {
        if (user && initial) {
          userCircle.innerHTML = `<span class="nav-user-initial">${escapeText(initial)}</span>`;
        } else {
          userCircle.innerHTML = `
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="8.5" r="4" />
              <path d="M4.5 20.5c0-3.8 3.4-6.2 7.5-6.2s7.5 2.4 7.5 6.2" />
            </svg>
          `;
        }
      }
    }

    // 2. Dropdown Profile Card
    if (navMenuPopover) {
      let card = navMenuPopover.querySelector('.auth-menu-card');
      if (!card) {
        card = document.createElement('div');
        card.className = 'auth-menu-card';
        navMenuPopover.prepend(card);
      }

      if (user) {
        card.innerHTML = `
          <div class="auth-menu-user">
            <span class="auth-menu-avatar">${escapeText(initial || 'G')}</span>
            <div>
              <div class="auth-menu-name">${escapeText(displayName)}</div>
              <div class="auth-menu-email">${escapeText(user.email || '')}</div>
            </div>
          </div>
          <div class="auth-menu-actions">
            <button type="button" class="auth-mini-btn auth-mini-btn--ghost clickable" data-auth-action="edit">Edit Name</button>
            <button type="button" class="auth-mini-btn auth-mini-btn--primary clickable" data-auth-action="signout">Sign Out</button>
          </div>
        `;
      } else {
        card.innerHTML = `
          <div class="auth-menu-user">
            <span class="auth-menu-avatar">G</span>
            <div>
              <div class="auth-menu-name">Guest Explorer</div>
              <div class="auth-menu-email">Create an account to show your name</div>
            </div>
          </div>
          <div class="auth-menu-actions">
            <button type="button" class="auth-mini-btn auth-mini-btn--primary clickable" data-auth-action="signup">Create Account</button>
            <button type="button" class="auth-mini-btn auth-mini-btn--ghost clickable" data-auth-action="signin">Sign In</button>
          </div>
        `;
      }

      card.querySelectorAll('[data-auth-action]').forEach((btn) => {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          const act = btn.dataset.authAction;
          if (act === 'signup') openModal('signup');
          else if (act === 'signin') openModal('signin');
          else if (act === 'edit') openModal('edit');
          else if (act === 'signout' && firebaseServices) {
            await firebaseServices.signOut(firebaseServices.auth);
            navMenuPopover.classList.remove('is-open');
          }
        });
      });
    }

    // 3. On-Page Welcome Name Badge
    const staysHeader = document.querySelector('.stays-header') || document.querySelector('.dest-header');
    if (staysHeader) {
      let badge = document.getElementById('guestWelcomeBadge');
      if (user) {
        if (!badge) {
          badge = document.createElement('button');
          badge.type = 'button';
          badge.id = 'guestWelcomeBadge';
          badge.className = 'guest-welcome-pill clickable';
          badge.addEventListener('click', () => openModal('edit'));
          staysHeader.appendChild(badge);
        }
        badge.innerHTML = `<span class="guest-welcome-dot" aria-hidden="true"></span><span>Welcome, ${escapeText(displayName)}</span>`;
      } else if (badge) {
        badge.remove();
      }
    }

    // 4. Booking Card Guest Name (index.html)
    const bookingCard = document.querySelector('.booking-card');
    if (bookingCard) {
      let bookingBadge = document.getElementById('bookingGuestBadge');
      if (user) {
        if (!bookingBadge) {
          bookingBadge = document.createElement('div');
          bookingBadge.id = 'bookingGuestBadge';
          bookingBadge.className = 'booking-guest-badge';
          bookingCard.prepend(bookingBadge);
        }
        bookingBadge.textContent = `Booking as ${displayName}`;
      } else if (bookingBadge) {
        bookingBadge.remove();
      }
    }

    window.dispatchEvent(new CustomEvent('ceylon:authchange', {
      detail: { user: user ? { uid: user.uid, displayName, email: user.email } : null }
    }));
  }

  async function connectFirebase(cfg) {
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_VER}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_VER}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_VER}/firebase-firestore.js`)
    ]);

    const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
    const auth = authMod.getAuth(app);
    const db = fsMod.getFirestore(app);

    firebaseServices = {
      auth,
      db,
      createUserWithEmailAndPassword: authMod.createUserWithEmailAndPassword,
      signInWithEmailAndPassword: authMod.signInWithEmailAndPassword,
      updateProfile: authMod.updateProfile,
      signOut: authMod.signOut,
      doc: fsMod.doc,
      setDoc: fsMod.setDoc,
      getDoc: fsMod.getDoc,
      serverTimestamp: fsMod.serverTimestamp
    };

    authMod.onAuthStateChanged(auth, async (user) => {
      if (user && !user.displayName) {
        try {
          const snap = await fsMod.getDoc(fsMod.doc(db, 'guests', user.uid));
          if (snap.exists() && snap.data().displayName) {
            await authMod.updateProfile(user, { displayName: snap.data().displayName });
          }
        } catch (_) {}
      }
      renderUserOnWebsite(user);
    });
  }

  // Wire Modal Events
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeModal();
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.authMode));
  });

  // Sign Up Handler
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!firebaseServices) {
      showAlert('error', 'Account service is currently unavailable. Please try again shortly.');
      return;
    }

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const submitBtn = document.getElementById('signupSubmitBtn');

    if (!name) {
      showAlert('error', 'Please enter your display name.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating account...';
    showAlert(null, '');

    try {
      const cred = await firebaseServices.createUserWithEmailAndPassword(firebaseServices.auth, email, password);
      await firebaseServices.updateProfile(cred.user, { displayName: name });
      try {
        await firebaseServices.setDoc(firebaseServices.doc(firebaseServices.db, 'guests', cred.user.uid), {
          displayName: name,
          email,
          role: 'guest',
          createdAt: firebaseServices.serverTimestamp()
        });
      } catch (_) {
        // Firestore may not be initialized or rules may be closed; Auth profile still succeeded.
      }
      renderUserOnWebsite({ uid: cred.user.uid, displayName: name, email });
      signupForm.reset();
      closeModal();
    } catch (err) {
      showAlert('error', friendlyAuthError(err));
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Create Guest Account';
    }
  });

  // Sign In Handler
  signinForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!firebaseServices) {
      showAlert('error', 'Account service is currently unavailable. Please try again shortly.');
      return;
    }

    const email = document.getElementById('signinEmail').value.trim();
    const password = document.getElementById('signinPassword').value;
    const submitBtn = document.getElementById('signinSubmitBtn');

    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';
    showAlert(null, '');

    try {
      const cred = await firebaseServices.signInWithEmailAndPassword(firebaseServices.auth, email, password);
      renderUserOnWebsite(cred.user);
      signinForm.reset();
      closeModal();
    } catch (err) {
      showAlert('error', friendlyAuthError(err));
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign In';
    }
  });

  // Update Display Name Handler
  editNameForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!firebaseServices || !firebaseServices.auth.currentUser) return;

    const newName = document.getElementById('editDisplayName').value.trim();
    const submitBtn = document.getElementById('editNameSubmitBtn');
    if (!newName) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving...';
    showAlert(null, '');

    try {
      const user = firebaseServices.auth.currentUser;
      await firebaseServices.updateProfile(user, { displayName: newName });
      try {
        await firebaseServices.setDoc(
          firebaseServices.doc(firebaseServices.db, 'guests', user.uid),
          { displayName: newName, updatedAt: firebaseServices.serverTimestamp() },
          { merge: true }
        );
      } catch (_) {}
      renderUserOnWebsite(user);
      closeModal();
    } catch (err) {
      showAlert('error', friendlyAuthError(err));
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Update Display Name';
    }
  });

  // Render initial guest state immediately
  renderUserOnWebsite(null);

  if (isConfigured(firebaseConfig)) {
    try {
      await connectFirebase(firebaseConfig);
    } catch (err) {
      showAlert('error', `Authentication service error: ${err.message}`);
    }
  }
}

initGuestAuth();
