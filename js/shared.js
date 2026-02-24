/**
 * SmartWeigh — Shared JavaScript Utilities & Mock Data
 * Latex Weighment System
 */

// ─── MOCK DATA ──────────────────────────────────────────────────────────────

const SW = {
    tappers: [
        { id: 'TP-001', name: 'Rajan Kumar', field: 'Block A', group: 'G1', status: 'active', trees: 450, todayYield: 48.2 },
        { id: 'TP-002', name: 'Arjun Nair', field: 'Block A', group: 'G1', status: 'active', trees: 520, todayYield: 52.6 },
        { id: 'TP-003', name: 'Priya Menon', field: 'Block B', group: 'G2', status: 'active', trees: 480, todayYield: 44.1 },
        { id: 'TP-004', name: 'Suresh Pillai', field: 'Block B', group: 'G2', status: 'active', trees: 410, todayYield: 38.9 },
        { id: 'TP-005', name: 'Meena Devi', field: 'Block C', group: 'G3', status: 'active', trees: 500, todayYield: 55.3 },
        { id: 'TP-006', name: 'Babu Krishnan', field: 'Block C', group: 'G3', status: 'inactive', trees: 390, todayYield: 0 },
        { id: 'TP-007', name: 'Lakshmi Rao', field: 'Block D', group: 'G4', status: 'active', trees: 460, todayYield: 41.7 },
        { id: 'TP-008', name: 'Venkat Subbu', field: 'Block D', group: 'G4', status: 'active', trees: 430, todayYield: 46.0 },
    ],

    fields: [
        { id: 'BLK-A', name: 'Block A', area: '12.4 ha', trees: 1840, tappers: 4, supervisor: 'James Philip' },
        { id: 'BLK-B', name: 'Block B', area: '10.8 ha', trees: 1620, tappers: 3, supervisor: 'Anitha Raj' },
        { id: 'BLK-C', name: 'Block C', area: '14.2 ha', trees: 2130, tappers: 5, supervisor: 'Ramesh Nair' },
        { id: 'BLK-D', name: 'Block D', area: '9.6 ha', trees: 1440, tappers: 3, supervisor: 'Seema Thomas' },
        { id: 'BLK-E', name: 'Block E', area: '11.1 ha', trees: 1665, tappers: 4, supervisor: 'Vijay Kumar' },
    ],

    recentTransactions: [
        { id: 'TXN-8841', tapper: 'Rajan Kumar', tapperID: 'TP-001', gross: 52.4, tare: 4.2, net: 48.2, block: 'Block A', time: '08:14', status: 'synced' },
        { id: 'TXN-8840', tapper: 'Priya Menon', tapperID: 'TP-003', gross: 48.3, tare: 4.2, net: 44.1, block: 'Block B', time: '08:09', status: 'synced' },
        { id: 'TXN-8839', tapper: 'Arjun Nair', tapperID: 'TP-002', gross: 56.8, tare: 4.2, net: 52.6, block: 'Block A', time: '07:58', status: 'synced' },
        { id: 'TXN-8838', tapper: 'Meena Devi', tapperID: 'TP-005', gross: 59.5, tare: 4.2, net: 55.3, block: 'Block C', time: '07:52', status: 'pending' },
        { id: 'TXN-8837', tapper: 'Venkat Subbu', tapperID: 'TP-008', gross: 50.2, tare: 4.2, net: 46.0, block: 'Block D', time: '07:45', status: 'synced' },
        { id: 'TXN-8836', tapper: 'Lakshmi Rao', tapperID: 'TP-007', gross: 45.9, tare: 4.2, net: 41.7, block: 'Block D', time: '07:38', status: 'pending' },
    ],

    weeklyYield: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        blockA: [420, 445, 398, 460, 432, 418, 451],
        blockB: [312, 328, 305, 341, 317, 309, 325],
        blockC: [510, 498, 524, 489, 532, 507, 515],
        blockD: [280, 295, 271, 310, 288, 276, 299],
    },

    monthlyTrend: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        yield: [12400, 11800, 13200, 14100, 13600, 12900, 14800, 15200, 13900, 14500, 13100, 12600],
    },

    kpi: {
        totalYieldToday: 326.8,
        activeTappers: 7,
        pendingSync: 4,
        avgYieldPerTapper: 46.7,
        totalTransactions: 8841,
        onlineScales: 3,
    }
};

// ─── UTILITY FUNCTIONS ───────────────────────────────────────────────────────

/**
 * Animate a number counting up
 */
function animateCount(el, from, to, duration = 1500, decimals = 0) {
    const start = performance.now();
    const update = (time) => {
        const elapsed = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const current = from + (to - from) * eased;
        el.textContent = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString();
        if (elapsed < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
}

/**
 * Show a toast notification
 */
function showToast(message, type = 'success', duration = 3000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const icons = { success: '✅', warning: '⚠️', error: '❌', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type] || ''}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

/**
 * Format weight value
 */
function formatWeight(kg, decimals = 1) {
    return `${kg.toFixed(decimals)} kg`;
}

/**
 * Get current date/time string
 */
function getNow() {
    return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function getToday() {
    return new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

/**
 * Format date
 */
function formatDate(d) {
    return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

/**
 * Open modal
 */
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('open');
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove('open');
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('open');
    }
});

// Escape to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    }
});

/**
 * Tab switching
 */
function initTabs(tabsEl) {
    if (!tabsEl) return;
    const buttons = tabsEl.querySelectorAll('.tab-btn');
    const panels = tabsEl.closest('.tabs-wrapper')?.querySelectorAll('.tab-panel') || [];

    buttons.forEach((btn, i) => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            if (panels[i]) panels[i].classList.add('active');
        });
    });
}

/**
 * Clock updater
 */
function startClock(el) {
    if (!el) return;
    const update = () => el.textContent = getNow();
    update();
    setInterval(update, 1000);
}

// ─── CHART DEFAULTS ──────────────────────────────────────────────────────────

function applyChartDefaults() {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.color = '#8BA9A0';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.padding = 16;
}

const CHART_COLORS = {
    primary: 'rgba(82, 183, 136, 1)',
    primaryBg: 'rgba(82, 183, 136, 0.15)',
    accent: 'rgba(249, 199, 79, 1)',
    accentBg: 'rgba(249, 199, 79, 0.15)',
    blue: 'rgba(76, 201, 240, 1)',
    blueBg: 'rgba(76, 201, 240, 0.15)',
    red: 'rgba(239, 71, 111, 1)',
    redBg: 'rgba(239, 71, 111, 0.15)',
};

// ─── INIT ────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    applyChartDefaults();
    document.querySelectorAll('.tabs').forEach(t => initTabs(t));

    // Animate stat numbers
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseFloat(el.dataset.count);
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
        animateCount(el, 0, target, 1800, decimals);
    });
});
