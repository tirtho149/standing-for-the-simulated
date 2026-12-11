/* Standing for the Simulated project page. Cases are hypothetical and the record numbers are toy values. */
(function () {
  'use strict';
  var U = window.UI, $ = U.$, h = U.h;
  var T = [['t1', 'An identifiable group can be picked out'], ['t2', 'The output is offered to a decision-maker as evidence about it'], ['t3', 'The decision gives it a distinct benefit or burden']];
  var OPT = ['Yes', 'No', 'Unsure'], HOLD = ['Governing authority', 'Elected body', 'Panel by lot', 'Contested', 'Institution in power'];
  var CASES = { 'Relocation plan': ['Yes', 'Yes', 'Yes', 'Elected body'], 'Research paper only': ['Yes', 'No', 'No', 'Panel by lot'], 'Same effect on everyone': ['Yes', 'Yes', 'No', 'Panel by lot'], 'Unclear scope': ['Yes', 'Yes', 'Unsure', 'Panel by lot'], 'Nation’s own territory': ['Yes', 'Yes', 'Yes', 'Governing authority'], 'Simulated city hall': ['Yes', 'Yes', 'Yes', 'Institution in power'] };
  var st = { t1: 'Yes', t2: 'Yes', t3: 'Yes', h: 'Elected body' };
  function build() {
    $('tests').innerHTML = ''; $('holder').innerHTML = '';
    T.forEach(function (t) { var d = h('div', { class: 'fldrow' }, '<span class="sim-k" style="text-transform:none;letter-spacing:0">' + t[1] + '</span>'); $('tests').appendChild(d); U.seg(d, OPT, st[t[0]], function (o) { st[t[0]] = o; draw(); }, t[1]); });
    U.seg($('holder'), HOLD, st.h, function (o) { st.h = o; draw(); }, 'Holder');
    draw();
  }
  function draw() {
    var v = [st.t1, st.t2, st.t3], no = v.indexOf('No') >= 0, un = v.indexOf('Unsure') >= 0, r, R;
    var F = ['ok', 'Owed'], X = ['gone', 'Not owed'];
    if (no) { r = ['gone', 'Standing does not attach', st.t2 === 'No' ? 'The duty begins when output enters a decision record, not when a model runs.' : 'All three conditions must be met.']; R = [X, X, X, X]; }
    else if (st.h === 'Institution in power') { r = ['amb', 'Right of reply only', 'A veto would shield those in authority from scrutiny. They reply after entry and hold no veto.']; R = [['amb', 'After entry'], X, ['amb', 'Reply after entry'], X]; }
    else if (un) { r = ['amb', 'Uncertain: three rights, no hold', 'The independent convener gives notice, review and correction.']; R = [F, F, F, X]; }
    else if (st.h === 'Contested') { r = ['amb', 'Standing attaches, holder contested', 'Every rival claimant receives notice, review and correction.']; R = [F, F, F, X]; }
    else if (st.h === 'Governing authority') { r = ['ok', 'Full standing', 'The output does not enter without the agreement of the authority.']; R = [F, F, F, ['ok', 'Binding']]; }
    else { r = ['ok', 'Standing attaches', 'The hold lasts a fixed period and can be overridden with published reasons.']; R = [F, F, F, ['amb', 'Time-limited']]; }
    $('t-out').className = 'outcome ' + r[0]; $('t-out').innerHTML = '<div class="o1">' + r[1] + '</div><div class="o2">' + r[2] + '</div>';
    $('t-rights').innerHTML = ['Notice', 'Review', 'Correction', 'Hold'].map(function (n, i) { return '<div class="lane2"><b>' + n + '</b><span class="st8 ' + R[i][0] + '">' + R[i][1] + '</span></div>'; }).join('');
  }
  Object.keys(CASES).forEach(function (k) { var b = h('button', { type: 'button', class: 'button is-small is-rounded' }, k); b.addEventListener('click', function () { var c = CASES[k]; st = { t1: c[0], t2: c[1], t3: c[2], h: c[3] }; build(); }); $('presets').appendChild(b); });
  build();

  var ACC = [
    ['Error', 'does it predict the community?', ['warn', 'Open: it may be wrong'], ['ok', 'Settled: it predicts well']],
    ['Voice', 'can they answer for themselves?', ['warn', 'Open'], ['warn', 'Open: a forecast of a reply is not a reply']],
    ['Rehearsal', 'can objections be tested in private?', ['amb', 'Open, and less useful to a sponsor'], ['warn', 'Open, and stronger: better fidelity makes rehearsal more useful']],
    ['Record', 'can the output become a baseline?', ['warn', 'Open'], ['warn', 'Open: correction is harder later']],
    ['Source', 'whose data built the agents?', ['warn', 'Open'], ['warn', 'Open: power can move away from the people described']]
  ];
  function acc(o) { var k = o === 'Accurate simulation' ? 3 : 2; $('acc').innerHTML = ACC.map(function (a) { return '<div class="lane2"><b>' + a[0] + '<small>' + a[1] + '</small></b><span class="st8 ' + a[k][0] + '">' + a[k][1] + '</span></div>'; }).join(''); }
  U.seg($('acc-seg'), ['Inaccurate simulation', 'Accurate simulation'], 'Accurate simulation', acc, 'Simulation quality'); acc('Accurate simulation');

  var WALK = [
    ['Sponsor', 'Runs the model', 'A vendor builds agents from census tables and 40 interviews and tests 12 notice letters. No duty yet.', 'use'],
    ['Sponsor', 'Offers the output', 'It reports that residents would broadly accept relocation under the letter with the least simulated objection.', 'amb'],
    ['Convener', 'Runs the trigger test', 'All three conditions are met.', 'ok'],
    ['Convener', 'Names the holder', 'The elected residents’ association is a mandated body.', 'ok'],
    ['Holder', 'Reviews and corrects', 'The agents do not separate home owners from lot renters, who face different losses. The association also objects to the letter search.', 'use'],
    ['Sponsor', 'Answers each correction', 'It accepts the first and reruns. It rejects the second with reasons, and the statement stays attached.', 'amb'],
    ['Holder', 'Places a hold', 'The report stays out while the city meets residents.', 'use'],
    ['City', 'Decides', 'The city withdraws the report or signs an override. The relocation decision stays with the city.', 'ok']
  ], w = 0;
  function walk() {
    $('w-box').innerHTML = WALK.slice(0, w + 1).map(function (x) { return '<div class="lane2"><b>' + x[0] + '</b><span class="st8 ' + x[3] + '">' + x[1] + '<small style="display:block;font-weight:400;color:inherit">' + x[2] + '</small></span></div>'; }).join('');
    $('w-n').textContent = (w + 1) + ' / ' + WALK.length; $('w-prev').disabled = !w; $('w-next').disabled = w === WALK.length - 1;
  }
  $('w-prev').addEventListener('click', function () { if (w) { w--; walk(); } }); $('w-next').addEventListener('click', function () { if (w < WALK.length - 1) { w++; walk(); } }); walk();

  var ht = 'Elected body or panel', ha = 0;
  var EM = ['amb', 'Used at once', 'Notice and a published reason follow the imminent emergency.'];
  var ACT = [
    ['The holder agrees or lifts the hold', ['ok', 'The output enters', 'It enters with the standing record.'], ['ok', 'The output enters', 'It enters with the standing record.']],
    ['The sponsor meets real members of the group', ['amb', 'Still out', 'The agreement of the authority is still needed.'], ['amb', 'Still out for now', 'Meeting members is one response during the hold. It ends when the holder lifts it or the period runs out.']],
    ['The sponsor withdraws the output', ['gone', 'The output stays out', 'The decision can proceed without it.'], ['gone', 'The output stays out', 'The decision can proceed without it.']],
    ['An official signs an override', ['warn', 'Not available', 'The hold of a governing authority is binding.'], ['amb', 'The output enters', 'A named official publishes reasons, and the override can be appealed outside the agency.']],
    ['The period ends without action', ['gone', 'The output stays out', 'A binding hold does not expire.'], ['amb', 'The output may enter', 'The hold statement is attached.']],
    ['An imminent emergency', EM, EM]
  ];
  function hold() { var r = ACT[ha][ht === 'Governing authority' ? 1 : 2]; $('h-out').className = 'outcome ' + r[0]; $('h-out').innerHTML = '<div class="o1">' + r[1] + '</div><div class="o2">' + r[2] + '</div>'; }
  U.seg($('h-type'), ['Governing authority', 'Elected body or panel'], ht, function (o) { ht = o; hold(); }, 'Holder');
  ACT.forEach(function (a, i) { var b = h('button', { type: 'button', class: i ? '' : 'on' }, a[0]); b.addEventListener('click', function () { $('h-act').querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); ha = i; hold(); }); $('h-act').appendChild(b); });
  hold();

  var P = [['r-e', 'r-c', 'Review coverage', 'Says nothing about undisclosed use.'], ['r-f', 'r-a', 'On-time answers', 'Measures response and not quality.'], ['r-h', 'r-o', 'Override rate', 'A low value could mean respect for holds or a compliant holder.']];
  function rates(ev) {
    $('rates').innerHTML = P.map(function (p) {
      var d = $(p[0]), n = $(p[1]);
      if (+n.value > +d.value) { if (ev && ev.target === n) d.value = n.value; else n.value = d.value; }
      $('o-' + p[0]).textContent = d.value; $('o-' + p[1]).textContent = n.value;
      return '<div class="lane2"><b>' + p[2] + '<small>' + p[3] + '</small></b><span class="st8 use">' + (+d.value ? Math.round(100 * n.value / d.value) + '%' : 'undefined') + '</span></div>';
    }).join('');
  }
  P.forEach(function (p) { [p[0], p[1]].forEach(function (i) { $(i).addEventListener('input', rates); }); }); rates();
})();
