// UI Logic
const tabs = document.querySelectorAll('.tab');
const screens = document.querySelectorAll('.screen');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetIdx = parseInt(tab.getAttribute('data-target'), 10);
    
    // Update tabs
    tabs.forEach((t, j) => {
      t.classList.toggle('active', targetIdx === j);
      t.setAttribute('aria-selected', targetIdx === j);
    });

    // Update screens
    screens.forEach((s, j) => {
      if (targetIdx === j) {
        s.hidden = false;
        // Small timeout to allow DOM to register hidden removal before adding active for animation
        setTimeout(() => s.classList.add('active'), 10);
      } else {
        s.classList.remove('active');
        s.hidden = true;
      }
    });
  });
});

// Data Sets
const inventory = [
  { cat: 'Electronics', green: 55, red: 30, yellow: 15 },
  { cat: 'Apparel', green: 70, red: 0, yellow: 30 },
  { cat: 'FMCG', green: 20, red: 60, yellow: 20 },
  { cat: 'Furniture', green: 80, red: 5, yellow: 15 },
  { cat: 'Cosmetics', green: 40, red: 40, yellow: 20 },
  { cat: 'Toys', green: 60, red: 0, yellow: 40 },
];

const alertsData = [
  { sev: 'critical', product: 'USB-C Hubs (SKU-4421)', rec: 'Reorder 120 units — 4 days left' },
  { sev: 'critical', product: 'Face Moisturizer 50ml', rec: 'Reorder 80 units — 6 days left' },
  { sev: 'warn', product: 'Winter Jackets (L/XL)', rec: 'Flag for markdown — 90+ days stock' },
  { sev: 'info', product: 'Toy Bricks Set A', rec: 'Monitor — demand spike predicted Diwali' },
];

const reorders = [
  { p: 'USB-C Hub Pro', sku: 'SKU-4421', sup: 'TechLink Pvt', lt: '5 days', qty: 120, date: 'Apr 6', sev: 'critical' },
  { p: 'Face Moisturizer 50ml', sku: 'SKU-0812', sup: 'Nourish Co.', lt: '3 days', qty: 80, date: 'Apr 8', sev: 'critical' },
  { p: 'AA Batteries 8pk', sku: 'SKU-1102', sup: 'PowerCell', lt: '7 days', qty: 200, date: 'Apr 12', sev: 'warn' },
  { p: 'Yoga Mat 6mm', sku: 'SKU-3370', sup: 'FitGear India', lt: '10 days', qty: 40, date: 'Apr 18', sev: 'warn' },
];

const rulesData = [
  { title: 'Auto-order essential SKUs', logic: 'If AI predicts stock < 10 days for High Velocity items, auto-generate PO without manual approval.', on: true },
  { title: 'Optimal batch size', logic: 'Adjust suggested order qty to hit supplier minimum for free shipping tier.', on: true },
  { title: 'Low-demand clearance', logic: 'If Category items have 0 predicted sales for 90 days, flag for markdown campaign.', on: false },
];

const integrations = [
  { name: 'POS System', status: 'Connected', icon: '🖥️', connected: true },
  { name: 'Shopify', status: 'Connected', icon: '🛒', connected: true },
  { name: 'WooCommerce', status: 'Not connected', icon: '🔌', connected: false },
  { name: 'SAP ERP', status: 'Connected', icon: '🏢', connected: true },
  { name: 'Oracle ERP', status: 'Not connected', icon: '🔷', connected: false },
  { name: 'Tally Prime', status: 'Not connected', icon: '📊', connected: false },
];

const sales = [
  { id: 'ORD-9841', ts: '2 Apr, 11:32', prod: 'USB-C Hub Pro', qty: 3, price: '₹1,299', total: '₹3,897' },
  { id: 'ORD-9840', ts: '2 Apr, 10:58', prod: 'Face Moisturizer', qty: 2, price: '₹649', total: '₹1,298' },
  { id: 'ORD-9839', ts: '2 Apr, 09:15', prod: 'AA Batteries 8pk', qty: 5, price: '₹199', total: '₹995' },
  { id: 'ORD-9838', ts: '1 Apr, 18:44', prod: 'Yoga Mat 6mm', qty: 1, price: '₹899', total: '₹899' },
  { id: 'ORD-9837', ts: '1 Apr, 16:20', prod: 'USB-C Hub Pro', qty: 1, price: '₹1,299', total: '₹1,299' },
];

const tagsData = ['Local Festival', 'Diwali Promotion', 'IPL Season', 'End of Season Sale', 'New Product Launch', 'School Reopening', 'Monsoon Surge'];

// Render Functions
function renderBars() {
  const barsEl = document.getElementById('bars');
  inventory.forEach(r => {
    barsEl.innerHTML += `
      <div class="bar-row">
        <div class="bar-label">
          <span>${r.cat}</span>
          <span class="bar-optimal-text">${r.green}% optimal</span>
        </div>
        <div class="bar-track">
          <div class="bar-seg seg-green" data-width="${r.green}%"></div>
          <div class="bar-seg seg-red" data-width="${r.red}%"></div>
          <div class="bar-seg seg-yellow" data-width="${r.yellow}%"></div>
        </div>
      </div>
    `;
  });

  // Trigger animations after render
  setTimeout(() => {
    document.querySelectorAll('.bar-seg').forEach(el => {
      el.style.width = el.getAttribute('data-width');
    });
  }, 100);
}

function renderAlerts() {
  const alertsEl = document.getElementById('alerts');
  alertsData.forEach((a, i) => {
    const iconClass = a.sev === 'critical' ? 'icon-critical' : a.sev === 'warn' ? 'icon-warn' : 'icon-info';
    alertsEl.innerHTML += `
      <div class="alert-item ${a.sev}">
        <div class="alert-icon ${iconClass}">
           ${a.sev === 'critical' ? '!' : a.sev === 'warn' ? '?' : 'i'}
        </div>
        <div class="alert-body">
          <div class="alert-product">${a.product}</div>
          <div class="alert-rec">${a.rec}</div>
        </div>
        <button class="approve-btn" id="ab${i}" onclick="window.approveAlert(${i})">Approve</button>
      </div>
    `;
  });
}

window.approveAlert = function(i) {
  const b = document.getElementById('ab' + i);
  b.textContent = 'Approved ✓';
  b.classList.add('done');
};

function renderReorders() {
  const tbody = document.getElementById('reorder-table');
  reorders.forEach((r) => {
    const bc = r.sev === 'critical' ? 'badge-critical' : 'badge-warn';
    tbody.innerHTML += `
      <tr>
        <td><input type="checkbox" class="row-check" checked aria-label="Select row"></td>
        <td class="col-strong">${r.p}</td>
        <td class="col-subtle">${r.sku}</td>
        <td>${r.sup}</td>
        <td>${r.lt}</td>
        <td class="col-strong">${r.qty} units</td>
        <td style="color: ${r.sev === 'critical' ? 'var(--danger)' : 'var(--warning)'}; font-weight: 600;">${r.date}</td>
        <td><span class="badge ${bc}">${r.sev}</span></td>
      </tr>
    `;
  });

  const checkAll = document.getElementById('checkAll');
  checkAll.addEventListener('change', (e) => {
    document.querySelectorAll('.row-check').forEach(c => c.checked = e.target.checked);
  });

  document.getElementById('generate-pos-btn').addEventListener('click', () => {
    alert('Purchase orders generated for selected items and dispatched to suppliers.');
  });
}

function renderRules() {
  const rulesEl = document.getElementById('rules');
  rulesData.forEach((r, i) => {
    rulesEl.innerHTML += `
      <div class="rule-card ${r.on ? 'active' : ''}">
        <div class="rule-header">
          <h3 class="rule-title">${r.title}</h3>
          <label class="toggle" aria-label="Toggle ${r.title}">
            <input type="checkbox" id="rule-tog-${i}" ${r.on ? 'checked' : ''}>
            <span class="slider-tog"></span>
          </label>
        </div>
        <div class="rule-logic">${r.logic}</div>
      </div>
    `;
  });

  // Add listeners to toggle class
  rulesData.forEach((r, i) => {
    const tog = document.getElementById(`rule-tog-${i}`);
    if (tog) {
      tog.addEventListener('change', (e) => {
        e.target.closest('.rule-card').classList.toggle('active', e.target.checked);
      });
    }
  });
}

function renderIntegrations() {
  const intEl = document.getElementById('integrations');
  integrations.forEach(g => {
    intEl.innerHTML += `
      <div class="integration-card">
        <div class="int-icon">${g.icon}</div>
        <div class="int-name">${g.name}</div>
        <div class="int-status ${g.connected ? 'connected' : ''}">${g.status}</div>
      </div>
    `;
  });
}

function renderSales() {
  const stEl = document.getElementById('sales-table');
  sales.forEach(r => {
    stEl.innerHTML += `
      <tr>
        <td class="col-subtle">${r.id}</td>
        <td class="col-subtle">${r.ts}</td>
        <td class="col-strong">${r.prod}</td>
        <td>${r.qty}</td>
        <td>${r.price}</td>
        <td class="col-strong">${r.total}</td>
      </tr>
    `;
  });
}

function renderTags() {
  const tagsEl = document.getElementById('tags');
  tagsData.forEach(t => {
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.textContent = t;
    tag.onclick = () => tag.classList.toggle('active');
    tagsEl.appendChild(tag);
  });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  renderBars();
  renderAlerts();
  renderReorders();
  renderRules();
  renderIntegrations();
  renderSales();
  renderTags();
});
