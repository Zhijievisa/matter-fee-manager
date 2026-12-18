/* Matter Fee Manager — board-level receivables overview (modal opened from the board button) */
(function () {
  'use strict';
  var MFM = window.MFM, h = MFM.h, tr = MFM.tr;

  function csvCell(v) {
    var s = String(v === undefined || v === null ? '' : v);
    if (/^[=+\-@]/.test(s)) s = "'" + s;           // stop spreadsheet apps treating text as a formula
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  MFM.toCsv = function (rows) {
    var lines = [tr('csv_head2')];
    rows.forEach(function (x) {
      if (!x.fee) return;
      x.fee.st.forEach(function (s) {
        var owing = s.s === 3 ? 0 : MFM.owing(s);
        lines.push([
          x.card.name, x.list, tr('type_fee'), s.n, s.p || '', MFM.moneyInput(s.a), MFM.moneyInput(s.a - owing), MFM.moneyInput(owing),
          MFM.statusLabel(s.s), s.inv || '', s.d || '', s.pd || '', s.dd || '', s.bd || '', s.x || '', ''
        ].map(csvCell).join(','));
      });
      (x.fee.db || []).forEach(function (d) {
        lines.push([
          x.card.name, x.list, tr('disb_label'), d.n, '', MFM.moneyInput(d.a), MFM.moneyInput(d.rd ? d.a : 0), MFM.moneyInput(d.rd ? 0 : d.a),
          tr(d.rd ? 'st_d_back' : 'st_d_owed'), '', '', d.rd || '', d.d || '', '', d.x || '', d.xr || ''
        ].map(csvCell).join(','));
      });
    });
    return lines.join('\n');
  };

  MFM.mountOverview = function (t, root) {
    var showCsv = false, copied = false, lastRows = [], whoFilter = null;

    function load() {
      return Promise.all([
        t.cards('id', 'name', 'idList'), t.lists('id', 'name'), t.get('board', 'shared', MFM.CFG_KEY)
      ]).then(function (r) {
        MFM.cfg(r[2]);
        if (!MFM.canSee(t)) { lastRows = []; MFM.fill(root, [h('div', { class: 'note info', text: tr('no_access') })]); return null; }
        var cards = r[0] || [], lists = {};
        (r[1] || []).forEach(function (l) { lists[l.id] = l.name; });
        return Promise.all(cards.map(function (c) {
          return t.get(c.id, 'shared', MFM.KEY).then(function (fee) {
            return { card: c, list: lists[c.idList] || '', fee: fee ? MFM.normalize(fee) : null };
          }, function () {
            return { card: c, list: lists[c.idList] || '', fee: null };
          });
        }));
      }).then(function (rows) { if (rows) { lastRows = rows; draw(rows); } }, function (err) {
        MFM.fill(root, [h('div', { class: 'note err', text: tr('err_read', err && err.message ? err.message : tr('err_unknown')) })]);
      });
    }

    function cardLink(card) {
      return h('a', { class: 'link', text: card.name, title: tr('open_card'), onclick: function () {
        Promise.resolve(t.showCard(card.id)).then(function () { return t.closeModal(); }, function () { /* ignore */ });
      } });
    }

    function csvPanel(rows) {
      var area = h('textarea', { readonly: true, class: 'csv' });
      area.value = MFM.toCsv(rows);
      var copyBtn = h('button', { class: 'primary', text: copied ? tr('copied') : tr('copy'), onclick: function () {
        area.focus(); area.select();
        var done = function () { copied = true; copyBtn.textContent = tr('copied'); };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(area.value).then(done, function () { if (document.execCommand('copy')) done(); });
          else if (document.execCommand('copy')) done();
        } catch (e) { /* the text stays selected so it can be copied by hand */ }
      } });
      return h('div', { class: 'csvbox' }, [
        h('div', { class: 'muted', text: tr('export_hint') }),
        area,
        h('div', { class: 'foot' }, [h('span', { class: 'grow' }), h('button', { text: tr('close'), onclick: function () { showCsv = false; copied = false; draw(lastRows); } }), copyBtn])
      ]);
    }

    function draw(rows) {
      var today = MFM.today();
      var withFee = rows.filter(function (x) { return x.fee && (x.fee.st.length || (x.fee.db && x.fee.db.length)); });
      var checks = [], disbOwed = 0, nDisbOwed = 0, nUnbooked = 0;
      var tot = { toInvoice: 0, awaiting: 0, overdue: 0, outstanding: 0, paid: 0 };
      var todo = [];

      withFee.forEach(function (x) {
        x.sum = MFM.summarize(x.fee, today);
        tot.toInvoice += x.sum.toInvoice; tot.awaiting += x.sum.awaiting;
        tot.overdue += x.sum.overdue; tot.outstanding += x.sum.outstanding; tot.paid += x.sum.paid;
        x.fee.st.forEach(function (s) {
          if (s.s === 3 && !s.x && s.a > 0) { nUnbooked++; checks.push({ x: x, n: s.n || tr('unnamed'), a: s.a, txt: tr('k_fee_unbooked'), d: s.pd, rank: 1 }); }
        });
        (x.fee.db || []).forEach(function (d) {
          var iss = MFM.disbIssues(d);
          if (!iss.length) return;
          if (!d.rd) { disbOwed += d.a; nDisbOwed++; }
          nUnbooked += (iss.indexOf('out') >= 0 ? 1 : 0) + (iss.indexOf('rep') >= 0 ? 1 : 0);
          var txt = tr('disb_label') + ': ' + iss.map(function (k) { return tr('i_' + k); }).join(' · ');
          checks.push({ x: x, n: d.n || tr('unnamed'), a: d.a, txt: txt, owed: !d.rd, d: d.d, rank: d.rd ? 1 : 2 });
        });
        x.fee.st.forEach(function (s) {
          if (s.s !== 1 && s.s !== 2) return;
          if (MFM.owing(s) <= 0) return;
          var note = MFM.stageNote(s, today);
          // sort: overdue (most days first) > to invoice (longest wait first) > not yet due (soonest first)
          var rank = note.kind === 'late' ? 3e6 + note.days : (s.s === 1 ? 2e6 + note.days : 1e6 + note.days);
          todo.push({ x: x, s: s, note: note, rank: rank });
        });
      });
      todo.sort(function (a, b) { return b.rank - a.rank; });
      // owed disbursements first, then by oldest date
      checks.sort(function (a, b) { return (b.rank - a.rank) || String(a.d || '').localeCompare(String(b.d || '')); });

      var tile = function (cls, k, v, sub) {
        return h('div', { class: 'tile' + cls }, [h('div', { class: 'k', text: k }), h('div', { class: 'v', text: MFM.fmtMoney(v) }), h('div', { class: 'sub', text: sub })]);
      };
      var tiles = h('div', { class: 'tiles five' }, [
        tile(tot.overdue > 0 ? ' late' : '', tr('t_over'), tot.overdue, tr('t_over_sub')),
        tile(tot.awaiting - tot.overdue > 0 ? ' hot' : '', tr('t_inv'), tot.awaiting - tot.overdue, tr('t_inv_sub')),
        tile(tot.toInvoice > 0 ? ' hot' : '', tr('t_done'), tot.toInvoice, tr('t_done_sub')),
        tile('', tr('t_bal'), tot.outstanding, tr('t_bal_sub')),
        tile('', tr('t_recv'), tot.paid, tr('t_recv_sub', withFee.length))
      ]);
      var tiles2 = (disbOwed > 0 || nUnbooked > 0 || withFee.some(function (x) { return x.fee.db && x.fee.db.length; })) ? h('div', { class: 'tiles', style: 'margin-top:8px' }, [
        tile(disbOwed > 0 ? ' owed' : '', tr('t_disb'), disbOwed, tr('t_disb_sub', nDisbOwed)),
        h('div', { class: 'tile' + (nUnbooked > 0 ? ' todo' : '') }, [h('div', { class: 'k', text: tr('t_unbooked') }), h('div', { class: 'v', text: String(nUnbooked) }), h('div', { class: 'sub', text: tr('t_unbooked_sub') })])
      ]) : null;
      var checkTable = !checks.length ? h('div', { class: 'empty', text: tr('none_check') }) : h('table', {}, [
        h('thead', {}, [h('tr', {}, [
          h('th', { text: tr('c_matter') }), h('th', { text: tr('c_list') }), h('th', { text: tr('c_item') }),
          h('th', { class: 'num', text: tr('h_amount') }), h('th', { text: tr('c_what') }), h('th', { text: tr('c_timing') })
        ])]),
        h('tbody', {}, checks.map(function (c) {
          return h('tr', {}, [
            h('td', {}, [cardLink(c.x.card)]),
            h('td', { class: 'muted', text: c.x.list }),
            h('td', { text: c.n }),
            h('td', { class: 'num', text: MFM.fmtMoney(c.a) }),
            h('td', {}, [h('span', { class: 'pill ' + (c.owed ? 'dw' : 'bk'), text: c.txt })]),
            h('td', { class: 'muted', text: c.d ? MFM.fmtDate(c.d) : '' })
          ]);
        }))
      ]);

      var todoTable;
      if (!todo.length) {
        todoTable = h('div', { class: 'empty', text: tr('none_todo') });
      } else {
        todoTable = h('table', {}, [
          h('thead', {}, [h('tr', {}, [
            h('th', { text: tr('c_matter') }), h('th', { text: tr('c_list') }), h('th', { text: tr('c_stage') }),
            h('th', { class: 'num', text: tr('c_amount') }), h('th', { text: tr('c_status') }), h('th', { text: tr('c_inv') }), h('th', { text: tr('c_timing') })
          ])]),
          h('tbody', {}, todo.map(function (it) {
            var late = it.note.kind === 'late', owing = MFM.owing(it.s);
            return h('tr', {}, [
              h('td', {}, [cardLink(it.x.card)]),
              h('td', { class: 'muted', text: it.x.list }),
              h('td', { text: it.s.n || tr('unnamed') }),
              h('td', { class: 'num' }, [MFM.fmtMoney(owing), owing !== it.s.a ? h('div', { class: 'hint', text: tr('of_amount', MFM.fmtMoney(it.s.a, true)) }) : null]),
              h('td', {}, [h('span', { class: 'pill ' + (late ? 'late' : 's' + it.s.s), text: late ? tr('t_over') : MFM.statusLabel(it.s.s) })]),
              h('td', { class: 'muted', text: it.s.inv || '—' }),
              h('td', { class: 'hint ' + (late ? 'late' : it.s.s === 1 ? 'warn' : ''), text: it.note.text })
            ]);
          }))
        ]);
      }

      // settlement by collector: each person is settled only on the stages they are responsible for
      var groups = MFM.byCollector(withFee.map(function (x) { return x.fee; }));
      var hasNamed = groups.some(function (g) { return g.p; });
      var whoTable = !hasNamed ? h('div', { class: 'empty', text: tr('none_who') }) : h('table', {}, [
        h('thead', {}, [h('tr', {}, [
          h('th', { text: tr('c_who') }), h('th', { class: 'num', text: tr('c_who_n') }), h('th', { class: 'num', text: tr('c_total') }),
          h('th', { class: 'num', text: tr('c_received') }), h('th', { class: 'num', text: tr('c_now') }), h('th', { class: 'num', text: tr('c_bal') }), h('th')
        ])]),
        h('tbody', {}, groups.map(function (g) {
          var on = whoFilter === g.p;
          return h('tr', { class: (g.p ? '' : 'nowho') + (on ? ' sel' : '') }, [
            h('td', {}, [h('b', { text: g.p || tr('who_none') }), g.p ? null : h('div', { class: 'hint warn', text: tr('who_none_hint') })]),
            h('td', { class: 'num muted', text: tr('who_n', g.n, g.cards) }),
            h('td', { class: 'num', text: MFM.fmtMoney(g.sum) }),
            h('td', { class: 'num', style: 'color:var(--green);font-weight:600', text: MFM.fmtMoney(g.paid) }),
            h('td', { class: 'num', text: MFM.fmtMoney(g.receivable) }),
            h('td', { class: 'num muted', text: MFM.fmtMoney(g.outstanding) }),
            h('td', {}, [h('button', { text: on ? tr('who_hide') : tr('who_show'), onclick: function () { whoFilter = on ? null : g.p; draw(lastRows); } })])
          ]);
        }))
      ]);
      var whoDetail = null;
      if (hasNamed && whoFilter !== null) {
        var lines = [];
        withFee.forEach(function (x) {
          x.fee.st.forEach(function (s) { if ((s.p || '').toLowerCase() === whoFilter.toLowerCase()) lines.push({ x: x, s: s }); });
        });
        whoDetail = h('div', { class: 'whodetail' }, [
          h('div', { class: 'muted', text: tr('who_detail', whoFilter || tr('who_none'), lines.length) }),
          h('table', {}, [
            h('thead', {}, [h('tr', {}, [
              h('th', { text: tr('c_matter') }), h('th', { text: tr('c_stage') }), h('th', { class: 'num', text: tr('h_amount') }),
              h('th', { class: 'num', text: tr('c_received') }), h('th', { text: tr('c_status') }), h('th', { text: tr('c_inv') }), h('th', { text: tr('l_paid') })
            ])]),
            h('tbody', {}, lines.map(function (it) {
              return h('tr', {}, [
                h('td', {}, [cardLink(it.x.card)]),
                h('td', { text: it.s.n || tr('unnamed') }),
                h('td', { class: 'num', text: MFM.fmtMoney(it.s.a) }),
                h('td', { class: 'num', text: MFM.fmtMoney(MFM.received(it.s)) }),
                h('td', {}, [h('span', { class: 'pill s' + it.s.s, text: MFM.statusLabel(it.s.s) })]),
                h('td', { class: 'muted', text: it.s.inv || '—' }),
                h('td', { class: 'muted', text: it.s.pd ? MFM.fmtDate(it.s.pd) : '' })
              ]);
            }))
          ])
        ]);
      }

      withFee.sort(function (a, b) { return (b.sum.receivable - a.sum.receivable) || (b.sum.outstanding - a.sum.outstanding); });
      var allTable = !withFee.length
        ? h('div', { class: 'empty', text: tr('none_all') })
        : h('table', {}, [
          h('thead', {}, [h('tr', {}, [
            h('th', { text: tr('c_matter') }), h('th', { class: 'num', text: tr('c_total') }), h('th', { class: 'num', text: tr('c_received') }),
            h('th', { class: 'num', text: tr('c_now') }), h('th', { class: 'num', text: tr('c_notdue') }), h('th', { text: tr('c_prog') })
          ])]),
          h('tbody', {}, withFee.map(function (x) {
            var r = x.sum, base = r.sum > 0 ? r.sum : 1;
            var w = function (v) { return 'width:' + (v / base * 100).toFixed(1) + '%'; };
            return h('tr', {}, [
              h('td', {}, [cardLink(x.card), r.mismatch ? h('div', { class: 'hint warn', text: tr('mismatch_short') }) : null]),
              h('td', { class: 'num', text: MFM.fmtMoney(r.total) }),
              h('td', { class: 'num', text: MFM.fmtMoney(r.paid) }),
              h('td', { class: 'num', text: MFM.fmtMoney(r.receivable), style: r.overdue > 0 ? 'color:var(--red);font-weight:600' : (r.receivable > 0 ? 'color:var(--orange);font-weight:600' : '') }),
              h('td', { class: 'num muted', text: MFM.fmtMoney(r.notDue) }),
              h('td', {}, [
                h('span', { class: 'minibar' }, [
                  h('i', { style: w(r.paid) + ';background:var(--green)' }),
                  h('i', { style: w(r.overdue) + ';background:var(--red-bar)' }),
                  h('i', { style: w(r.awaiting - r.overdue) + ';background:var(--orange-bar)' }),
                  h('i', { style: w(r.toInvoice) + ';background:var(--yellow-bar)' })
                ]),
                h('span', { class: 'muted', text: ' ' + r.nPaid + '/' + r.n })
              ])
            ]);
          }))
        ]);

      MFM.fill(root, [
        MFM.demo ? h('div', { class: 'demo-banner', text: tr('demo_short') }) : null,
        tiles,
        h('h2', {}, [tr('h_todo'), h('small', { text: tr('h_todo_sub', todo.length) })]),
        todoTable,
        tiles2 || checks.length ? h('h2', {}, [tr('h_check'), h('small', { text: tr('h_check_sub', checks.length) })]) : null,
        tiles2,
        tiles2 || checks.length ? checkTable : null,
        h('h2', {}, [tr('h_who'), h('small', { text: tr('h_who_sub') })]),
        whoTable,
        whoDetail,
        h('div', { class: 'h2row' }, [
          h('h2', {}, [tr('h_all'), h('small', { text: tr('h_all_sub') })]),
          withFee.length && !showCsv ? h('button', { text: tr('export'), onclick: function () { showCsv = true; draw(lastRows); } }) : null
        ]),
        showCsv ? csvPanel(withFee) : null,
        allTable,
        h('div', { class: 'note info', text: tr('footnote', MFM.fmtDate(today)) })
      ]);
    }

    return t.render(load);
  };
})();
