// Renders each .dc.html board's template with its own logic and looks for broken text.
// Usage: node screentest.js <dir>
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
const BAD = [/\[object Object\]/, /\bundefined\b/, /\bNaN\b/, /\{\{/, /\bnull\b/];

class DCLogic { constructor() { this.props = {}; } setState(p) { const v = typeof p === 'function' ? p(this.state) : p; this.state = Object.assign({}, this.state, v); } }
const timers = [];
global.setTimeout = (f) => { timers.push(f); return timers.length; };
global.clearTimeout = () => {};
global.setInterval = () => 0; global.clearInterval = () => {};
global.navigator = {}; global.document = { getElementById: () => ({ scrollIntoView() {}, focus() {}, scrollTo() {}, scrollTop: 0, offsetTop: 0, getBoundingClientRect: () => ({ top: 0 }), closest: () => ({ scrollTo() {}, scrollTop: 0 }) }), querySelector: () => ({ scrollIntoView() {}, focus() {}, scrollTo() {}, scrollTop: 0, offsetTop: 0, getBoundingClientRect: () => ({ top: 0 }), closest: () => ({ scrollTo() {}, scrollTop: 0 }) }) }; global.window = { matchMedia: () => ({ matches: false }) };

function get(scope, expr) {
  expr = expr.trim();
  if (expr === 'true') return true; if (expr === 'false') return false;
  let v = scope;
  for (const k of expr.split('.')) { if (v == null) return undefined; v = v[k]; }
  return v;
}

function findClose(s, tag, from) {
  // find matching </tag> accounting for nesting
  let depth = 1, i = from;
  const open = new RegExp('<' + tag + '[\\s>]', 'g'), close = '</' + tag + '>';
  while (depth > 0) {
    open.lastIndex = i;
    const o = open.exec(s); const c = s.indexOf(close, i);
    if (c < 0) throw new Error('unclosed ' + tag);
    if (o && o.index < c) { depth++; i = o.index + 1; } else { depth--; i = c + close.length; if (depth === 0) return c; }
  }
}

function render(tpl, scope, issues, where) {
  let out = '', i = 0;
  while (i < tpl.length) {
    const m = /<sc-(for|if)\b([^>]*)>/g; m.lastIndex = i;
    const r = m.exec(tpl);
    if (!r) { out += subst(tpl.slice(i), scope, issues, where); break; }
    out += subst(tpl.slice(i, r.index), scope, issues, where);
    const tag = 'sc-' + r[1], bodyStart = r.index + r[0].length;
    const end = findClose(tpl, tag, bodyStart);
    const body = tpl.slice(bodyStart, end);
    if (r[1] === 'for') {
      const list = get(scope, /list="\{\{([^}]*)\}\}"/.exec(r[2])[1]);
      const as = /as="([^"]*)"/.exec(r[2])[1];
      if (!Array.isArray(list)) issues.push(where + ': sc-for list is not an array: ' + r[2].trim());
      else list.forEach((it, n) => { const sc = Object.create(scope); sc[as] = it; out += render(body, sc, issues, where + '[' + as + n + ']'); });
    } else {
      const val = get(scope, /value="\{\{([^}]*)\}\}"/.exec(r[2])[1]);
      if (val === undefined) issues.push(where + ': sc-if value undefined: ' + r[2].trim());
      if (val) out += render(body, scope, issues, where);
    }
    i = end + tag.length + 3;
  }
  return out;
}

function subst(s, scope, issues, where) {
  return s.replace(/(\s[\w-]+=")?\{\{([^}]*)\}\}/g, (all, attr, expr) => {
    const v = get(scope, expr);
    if (attr && /^\s(on[A-Z]\w*)=/.test(attr)) {
      if (typeof v !== 'function') issues.push(where + ': handler ' + attr.trim() + expr.trim() + ' is ' + typeof v);
      return attr + 'fn';
    }
    if (v === undefined) issues.push(where + ': hole {{' + expr.trim() + '}} is undefined');
    else if (typeof v === 'object' && !Array.isArray(v)) issues.push(where + ': hole {{' + expr.trim() + '}} is an object');
    return (attr || '') + String(v);
  });
}

function visibleText(html) {
  return html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/\s(on[A-Z]\w*)="fn"/g, '').replace(/<[^>]*>/g, ' ');
}

let total = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.dc.html')).sort()) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  const tpl = src.slice(src.indexOf('<x-dc>') + 6, src.indexOf('</x-dc>')).replace(/<helmet>[\s\S]*?<\/helmet>/, '');
  const js = /<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/.exec(src)[1];
  const C = eval('(function(){' + js + '; return Component;})()');
  const issues = [];
  const check = (label) => {
    let vals;
    try { vals = c.renderVals(); } catch (e) { issues.push(label + ': renderVals threw ' + e.message); return null; }
    const html = render(tpl, vals, issues, label);
    const text = visibleText(html);
    for (const b of BAD) { const m = text.match(new RegExp('.{0,40}' + b.source + '.{0,40}')); if (m) issues.push(label + ': visible text has ' + b + ' near "' + m[0].replace(/\s+/g, ' ').trim() + '"'); }
    return vals;
  };
  const c = new C();
  const initial = JSON.stringify(c.state);
  const vals = check('initial');
  // Exercise every top-level handler once from the initial state, then run its timers.
  let n = 0;
  const handlers = [];
  if (vals) for (const [k, v] of Object.entries(vals)) {
    if (typeof v === 'function') handlers.push([k, v]);
    else if (Array.isArray(v)) v.forEach((it, i) => { if (it && typeof it === 'object') for (const [k2, v2] of Object.entries(it)) if (typeof v2 === 'function') handlers.push([k + '[' + i + '].' + k2, v2]); });
  }
  for (const [k, v] of handlers) {
    c.state = JSON.parse(initial); timers.length = 0;
    try { v({ target: { value: 'Test text', checked: true }, key: 'Enter', preventDefault() {}, stopPropagation() {} }); } catch (e) { issues.push(k + ': threw ' + e.message); continue; }
    check('after ' + k);
    let guard = 0; while (timers.length && guard++ < 20) { const t = timers.shift(); try { t(); } catch (e) { issues.push(k + ' timer: threw ' + e.message); } }
    check('after ' + k + ' + timers');
    n++;
  }
  const uniq = [...new Set(issues)];
  total += uniq.length;
  console.log((uniq.length ? 'FAIL ' : 'ok   ') + f + '  (' + n + ' handlers exercised)');
  uniq.slice(0, 12).forEach((x) => console.log('     - ' + x));
}
console.log(total ? '\n' + total + ' issue(s)' : '\nNo issues found');
process.exit(total ? 1 : 0);
