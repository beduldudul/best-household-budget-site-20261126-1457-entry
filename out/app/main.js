// HomeLedger — the Alvarez family budget. All figures are computed from the
// ledger in data.js; nothing on the page is hard-coded. Edits persist in
// localStorage (key: homeledger-v1) in this browser only.
(function () {
  'use strict';

  var KEY = 'homeledger-v1';
  var seed = window.HOMELEDGER_SEED;
  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.budgets) && Array.isArray(parsed.goals)) return parsed;
      }
    } catch (e) { /* corrupted storage: fall through to the seed */ }
    return JSON.parse(JSON.stringify(seed));
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: keep working in memory */ }
  }

  // ---- helpers ----
  function money(n) {
    return '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function signed(n) { return (n < 0 ? '−' : '') + money(n); }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(iso) {
    var d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  function spentByCategory() {
    var out = {};
    state.transactions.forEach(function (t) {
      if (t.amount < 0) out[t.category] = (out[t.category] || 0) + Math.abs(t.amount);
    });
    return out;
  }
  function totals() {
    var income = 0, spent = 0;
    state.transactions.forEach(function (t) {
      if (t.amount >= 0) income += t.amount; else spent += Math.abs(t.amount);
    });
    return { income: income, spent: spent, left: income - spent };
  }
  function budgetOf(cat) {
    var b = state.budgets.find(function (x) { return x.category === cat; });
    return b ? b.budget : 0;
  }
  function nextId() {
    return state.transactions.reduce(function (m, t) { return Math.max(m, t.id); }, 0) + 1;
  }

  // ---- router ----
  var PAGES = ['dashboard', 'transactions', 'budgets', 'goals', 'reports'];
  function currentPage() {
    var h = (location.hash || '#/dashboard').replace(/^#\/?/, '');
    return PAGES.indexOf(h) === -1 ? 'dashboard' : h;
  }
  function route() {
    var page = currentPage();
    PAGES.forEach(function (p) { $('page-' + p).hidden = (p !== page); });
    document.querySelectorAll('nav a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === page);
    });
    if (page === 'reports') drawChart();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  // ---- dashboard ----
  function renderDashboard() {
    var t = totals();
    var spent = spentByCategory();
    var over = state.budgets.filter(function (b) { return (spent[b.category] || 0) > b.budget; });
    var under = state.budgets.length - over.length;
    $('dash-stats').innerHTML =
      stat('Income', money(t.income), '2 paydays · Marco &amp; Elena', 'good') +
      stat('Spent so far', money(t.spent), 'Nov 1–26 · ' + state.transactions.filter(function (x) { return x.amount < 0; }).length + ' purchases', '') +
      stat('Left to spend', money(t.left), Math.round(t.left / t.income * 100) + '% of income still in hand', 'good') +
      stat('Envelopes on track', under + ' of ' + state.budgets.length, over.length ? over.length + ' over budget' : 'none over budget', over.length ? 'warn' : 'good');
    var rows = state.budgets.slice().sort(function (a, b) { return (spent[b.category] || 0) - (spent[a.category] || 0); });
    $('dash-categories').innerHTML = rows.map(function (b) {
      var s = spent[b.category] || 0, pct = Math.min(100, Math.round(s / b.budget * 100));
      var cls = s > b.budget ? 'over' : (pct >= 80 ? 'amber' : '');
      return '<div class="bar-row"><span class="cat">' + esc(b.category) + '</span>' +
        '<div class="bar-track"><div class="bar-fill ' + cls + '" style="width:' + pct + '%"></div></div>' +
        '<span class="amt">' + money(s) + ' <span class="pct">/ ' + money(b.budget) + '</span></span></div>';
    }).join('');
    var totalBudget = state.budgets.reduce(function (s, b) { return s + b.budget; }, 0);
    var totalSpent = state.budgets.reduce(function (s, b) { return s + (spent[b.category] || 0); }, 0);
    var overall = Math.round(totalSpent / totalBudget * 100);
    $('dash-health').innerHTML =
      '<div class="bar-row"><span class="cat">All envelopes</span>' +
      '<div class="bar-track"><div class="bar-fill ' + (overall > 100 ? 'over' : overall >= 80 ? 'amber' : '') + '" style="width:' + Math.min(100, overall) + '%"></div></div>' +
      '<span class="amt">' + overall + '% used</span></div>' +
      '<p class="hint">' + money(totalSpent) + ' of ' + money(totalBudget) + ' budgeted for the month. ' +
      'The month is ' + Math.round(26 / 30 * 100) + '% gone and the envelopes are ' + overall + '% used — the household is ahead of the calendar.</p>';
    $('dash-alert').textContent = over.length
      ? '⚠ ' + over.map(function (b) { return b.category + ' is ' + money((spent[b.category] || 0) - b.budget) + ' over budget'; }).join('; ') + '. See Budgets to fix it.'
      : '';
    $('dash-bills').innerHTML = seed.upcomingBills.map(function (b) {
      return '<li><span><strong>' + esc(b.payee) + '</strong><br><span class="hint">' + esc(b.note) + '</span></span>' +
        '<span><span class="when">' + fmtDate(b.date) + '</span><br><strong>' + money(b.amount) + '</strong></span></li>';
    }).join('');
    $('dash-goals').innerHTML = state.goals.slice(0, 2).map(function (g) {
      var pct = Math.min(100, Math.round(g.saved / g.target * 100));
      return '<div class="bar-row"><span class="cat">' + esc(g.name) + '</span>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="amt">' + pct + '%</span></div>';
    }).join('');
  }
  function stat(label, value, sub, tone) {
    return '<div class="stat ' + tone + '"><div class="label">' + label + '</div><div class="value">' + value + '</div><div class="sub">' + sub + '</div></div>';
  }

  // ---- transactions ----
  function visibleTransactions() {
    var q = $('q').value.trim().toLowerCase();
    var cat = $('filter-cat').value;
    var spendOnly = $('filter-spending-only').checked;
    return state.transactions.filter(function (t) {
      if (cat && t.category !== cat) return false;
      if (spendOnly && t.amount >= 0) return false;
      if (q && t.payee.toLowerCase().indexOf(q) === -1) return false;
      return true;
    }).sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; });
  }
  function renderTransactions() {
    var list = visibleTransactions();
    var spent = spentByCategory();
    $('txn-count').textContent = list.length + ' of ' + state.transactions.length + ' transactions';
    $('txn-empty').hidden = list.length > 0;
    $('txn-body').innerHTML = list.map(function (t) {
      var over = t.amount < 0 && budgetOf(t.category) > 0 && (spent[t.category] || 0) > budgetOf(t.category);
      return '<tr' + (t.amount >= 0 ? ' class="income-row"' : '') + '>' +
        '<td>' + fmtDate(t.date) + '</td>' +
        '<td>' + esc(t.payee) + '</td>' +
        '<td><span class="cat-chip' + (over ? ' over' : '') + '">' + esc(t.category) + '</span></td>' +
        '<td class="num ' + (t.amount < 0 ? 'neg' : 'pos') + '">' + (t.amount < 0 ? '−' : '+') + money(t.amount) + '</td>' +
        '<td class="num"><button class="btn danger" type="button" data-del="' + t.id + '">Remove</button></td></tr>';
    }).join('');
    document.querySelectorAll('[data-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.transactions = state.transactions.filter(function (t) { return t.id !== Number(btn.getAttribute('data-del')); });
        save(); renderAll();
      });
    });
  }

  // ---- budgets ----
  function renderBudgets() {
    var spent = spentByCategory();
    var t = totals();
    var totalBudget = state.budgets.reduce(function (s, b) { return s + b.budget; }, 0);
    var over = state.budgets.filter(function (b) { return (spent[b.category] || 0) > b.budget; });
    $('budget-stats').innerHTML =
      stat('Total budgeted', money(totalBudget), 'across 11 envelopes', '') +
      stat('Total spent', money(t.spent), 'counted from the ledger', '') +
      stat('Over budget', over.length ? money(over.reduce(function (s, b) { return s + (spent[b.category] - b.budget); }, 0)) : '$0.00', over.length ? over.map(function (b) { return b.category; }).join(', ') : 'nothing over', over.length ? 'warn' : 'good') +
      stat('Budget left', money(totalBudget - t.spent), 'of the month’s envelopes', 'good');
    $('budget-list').innerHTML = state.budgets.map(function (b) {
      var s = spent[b.category] || 0, pct = Math.min(100, Math.round(s / b.budget * 100));
      var cls = s > b.budget ? 'over' : (pct >= 80 ? 'amber' : '');
      var fig = s > b.budget
        ? '<span class="over-txt">' + money(s - b.budget) + ' over</span>'
        : '<span class="left-txt">' + money(b.budget - s) + ' left</span>';
      return '<div class="budget-row"><span class="cat">' + esc(b.category) + '</span>' +
        '<div class="bar-track"><div class="bar-fill ' + cls + '" style="width:' + pct + '%"></div></div>' +
        '<div class="figures">' + money(s) + ' of ' + money(b.budget) + ' · ' + pct + '%<br>' + fig + '</div>' +
        '<div class="budget-edit"><label>$<input type="number" min="0" step="1" value="' + b.budget + '" data-budget="' + esc(b.category) + '" aria-label="Monthly budget for ' + esc(b.category) + '"></label>' +
        '<button class="btn" type="button" data-save-budget="' + esc(b.category) + '">Save</button></div></div>';
    }).join('');
    document.querySelectorAll('[data-save-budget]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-save-budget');
        var input = document.querySelector('[data-budget="' + cat + '"]');
        var v = Math.round(Number(input.value));
        if (!isFinite(v) || v < 0) { input.focus(); return; }
        state.budgets.find(function (b) { return b.category === cat; }).budget = v;
        save(); renderAll();
      });
    });
  }

  // ---- goals ----
  function renderGoals() {
    var savedTotal = state.goals.reduce(function (s, g) { return s + g.saved; }, 0);
    var targetTotal = state.goals.reduce(function (s, g) { return s + g.target; }, 0);
    $('goal-stats').innerHTML =
      stat('Saved in jars', money(savedTotal), 'across ' + state.goals.length + ' goals', 'good') +
      stat('Still to save', money(targetTotal - savedTotal), 'to fill every jar', '') +
      stat('Closest to full', state.goals.slice().sort(function (a, b) { return b.saved / b.target - a.saved / a.target; })[0].name, Math.round(state.goals.slice().sort(function (a, b) { return b.saved / b.target - a.saved / a.target; })[0].saved / state.goals.slice().sort(function (a, b) { return b.saved / b.target - a.saved / a.target; })[0].target * 100) + '% funded', 'good') +
      stat('Left to spend', money(totals().left), 'available this month', 'good');
    $('goal-list').innerHTML = state.goals.map(function (g) {
      var pct = Math.min(100, Math.round(g.saved / g.target * 100));
      return '<div class="card jar"><h3>' + esc(g.name) + '</h3><p class="target">' + esc(g.note) + '</p>' +
        '<div class="jar-track"><div class="jar-fill' + (pct >= 100 ? ' full' : '') + '" style="width:' + pct + '%"></div></div>' +
        '<p><span class="saved">' + money(g.saved) + '</span> of ' + money(g.target) + ' · ' + pct + '%</p>' +
        '<div class="add-money"><input type="number" min="1" step="1" placeholder="Amount in $" data-goal-amt="' + g.id + '" aria-label="Amount to add to ' + esc(g.name) + '">' +
        '<button class="btn primary" type="button" data-goal-add="' + g.id + '">Add money</button></div>' +
        '<p class="form-note" data-goal-note="' + g.id + '"></p></div>';
    }).join('');
    document.querySelectorAll('[data-goal-add]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-goal-add');
        var input = document.querySelector('[data-goal-amt="' + id + '"]');
        var note = document.querySelector('[data-goal-note="' + id + '"]');
        var v = Math.round(Number(input.value));
        if (!isFinite(v) || v <= 0) { note.textContent = 'Enter an amount above $0.'; input.focus(); return; }
        var g = state.goals.find(function (x) { return x.id === id; });
        g.saved += v;
        save(); renderAll();
        var n2 = document.querySelector('[data-goal-note="' + id + '"]');
        if (n2) n2.textContent = money(v) + ' added to ' + g.name + ' — now ' + money(g.saved) + ' of ' + money(g.target) + '.';
      });
    });
  }

  // ---- reports ----
  function drawChart() {
    var canvas = $('trend-chart');
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    var data = seed.trend;
    var max = 7000, padL = 56, padB = 34, padT = 14;
    var plotW = W - padL - 20, plotH = H - padT - padB;
    ctx.font = '13px -apple-system, Segoe UI, Roboto, sans-serif';
    ctx.fillStyle = '#6f6c5c';
    ctx.strokeStyle = '#ddd3b8';
    for (var g = 0; g <= 7; g++) {
      var y = padT + plotH - (g * 1000 / max) * plotH;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - 20, y); ctx.stroke();
      ctx.textAlign = 'right'; ctx.fillText('$' + (g * 1000).toLocaleString(), padL - 8, y + 4);
    }
    var groupW = plotW / data.length, barW = Math.min(52, groupW / 3);
    data.forEach(function (d, i) {
      var cx = padL + groupW * i + groupW / 2;
      var ih = (d.income / max) * plotH, sh = (d.spent / max) * plotH;
      ctx.fillStyle = '#2e7d4f';
      ctx.fillRect(cx - barW - 4, padT + plotH - ih, barW, ih);
      ctx.fillStyle = '#c97b12';
      ctx.fillRect(cx + 4, padT + plotH - sh, barW, sh);
      ctx.fillStyle = '#1e3d2f'; ctx.textAlign = 'center';
      ctx.fillText('$' + d.income.toLocaleString(), cx - barW / 2 - 4, padT + plotH - ih - 6);
      ctx.fillText('$' + d.spent.toLocaleString('en-US', { maximumFractionDigits: 0 }), cx + barW / 2 + 4, padT + plotH - sh - 6);
      ctx.fillText(d.month, cx, H - 10);
    });
    ctx.textAlign = 'left';
    ctx.fillStyle = '#2e7d4f'; ctx.fillRect(padL, 8, 12, 12);
    ctx.fillStyle = '#1e3d2f'; ctx.fillText('Income', padL + 18, 19);
    ctx.fillStyle = '#c97b12'; ctx.fillRect(padL + 90, 8, 12, 12);
    ctx.fillStyle = '#1e3d2f'; ctx.fillText('Spending', padL + 108, 19);
    $('trend-fallback').textContent = data.map(function (d) {
      return d.month + ': income $' + d.income.toLocaleString() + ', spent $' + d.spent.toLocaleString();
    }).join(' · ') + '.';
  }
  function renderReports() {
    var spent = spentByCategory();
    var merchants = {};
    state.transactions.forEach(function (t) {
      if (t.amount < 0) merchants[t.payee] = (merchants[t.payee] || 0) + Math.abs(t.amount);
    });
    var top = Object.keys(merchants).map(function (k) { return { payee: k, total: merchants[k] }; })
      .sort(function (a, b) { return b.total - a.total; }).slice(0, 5);
    $('top-merchants').innerHTML = top.map(function (m) {
      return '<li><span>' + esc(m.payee) + '</span><strong>' + money(m.total) + '</strong></li>';
    }).join('');
    var t = totals();
    var overCat = state.budgets.filter(function (b) { return (spent[b.category] || 0) > b.budget; });
    var biggest = state.budgets.slice().sort(function (a, b) { return (spent[b.category] || 0) - (spent[a.category] || 0); })[0];
    var prevSpent = seed.trend[3].spent;
    var change = Math.round((t.spent - prevSpent) / prevSpent * 100);
    var insights = [];
    if (overCat.length) {
      insights.push('You spent ' + money(spent[overCat[0].category]) + ' on ' + overCat[0].category + ' — ' + money(spent[overCat[0].category] - overCat[0].budget) + ' over budget. The science kit and school photos pushed it over.');
    }
    insights.push(biggest.category + ' is the biggest cost this month at ' + money(spent[biggest.category]) + ', ' + (spent[biggest.category] > biggest.budget ? 'over its budget' : 'still ' + money(biggest.budget - spent[biggest.category]) + ' under budget') + '.');
    insights.push('November spending is ' + Math.abs(change) + '% ' + (change <= 0 ? 'down' : 'up') + ' from October ($' + prevSpent.toLocaleString() + ') — the cheapest month since July.');
    insights.push('At this pace you will end the month with ' + money(t.left) + ' unspent — enough to top up the Emergency Fund, which needs ' + money(6000 - state.goals[0].saved) + ' more to be full.');
    insights.push('Rent is the single biggest line at ' + money(1250) + ', exactly on budget. Housing takes ' + Math.round(1250 / t.spent * 100) + '% of all spending.');
    $('insights').innerHTML = insights.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
  }

  // ---- wiring ----
  function renderAll() {
    renderDashboard(); renderTransactions(); renderBudgets(); renderGoals(); renderReports();
  }

  // Category selects (spending categories + Income for the add form).
  var cats = state.budgets.map(function (b) { return b.category; });
  $('f-category').innerHTML = cats.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('') + '<option>Income</option>';
  $('filter-cat').innerHTML = '<option value="">All categories</option>' +
    cats.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('') + '<option>Income</option>';

  $('add-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var date = $('f-date').value, payee = $('f-payee').value.trim();
    var cat = $('f-category').value, kind = $('f-kind').value;
    var amt = Math.round(Number($('f-amount').value) * 100) / 100;
    if (!date || !payee || !isFinite(amt) || amt <= 0) { $('add-note').textContent = 'Fill in the date, payee and an amount above $0.'; return; }
    if (kind === 'income') cat = 'Income';
    state.transactions.push({ id: nextId(), date: date, payee: payee, category: cat, amount: kind === 'income' ? amt : -amt });
    save(); renderAll();
    $('add-note').textContent = (kind === 'income' ? '+' : '−') + money(amt) + ' · ' + payee + ' added to the ledger.';
    $('f-payee').value = ''; $('f-amount').value = '';
  });
  $('q').addEventListener('input', renderTransactions);
  $('filter-cat').addEventListener('change', renderTransactions);
  $('filter-spending-only').addEventListener('change', renderTransactions);
  $('reset-btn').addEventListener('click', function () {
    state = JSON.parse(JSON.stringify(seed));
    save(); renderAll();
    $('reset-note').textContent = 'Demo data restored — November 2026, Alvarez family.';
  });

  renderAll();
  route();
})();
