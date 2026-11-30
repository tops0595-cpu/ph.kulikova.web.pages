var ss = Array.isArray, ns = Array.prototype.indexOf, Et = Array.prototype.includes, rs = Array.from, di = Object.defineProperty, Ot = Object.getOwnPropertyDescriptor, os = Object.prototype, ls = Array.prototype, as = Object.getPrototypeOf, Ne = Object.isExtensible;
const hs = () => {
};
function ds(s) {
  for (var t = 0; t < s.length; t++)
    s[t]();
}
function us() {
  var s, t, e = new Promise((i, n) => {
    s = i, t = n;
  });
  return { promise: e, resolve: s, reject: t };
}
const v = 2, bt = 4, ui = 8, cs = 1 << 24, G = 16, K = 32, et = 64, ft = 128, fs = 256, H = 512, z = 1024, x = 2048, T = 4096, U = 8192, E = 16384, yt = 32768, Qt = 1 << 25, Jt = 65536, wt = 1 << 17, ps = 1 << 18, Nt = 1 << 19, ms = 1 << 20, Be = 1 << 25, Rt = 1 << 21, _t = 1 << 22, F = 1 << 23, kt = 1 << 27, W = 1 << 26, fe = /* @__PURE__ */ Symbol("$state"), ci = /* @__PURE__ */ Symbol("component"), vs = /* @__PURE__ */ Symbol("attributes"), _s = /* @__PURE__ */ Symbol("class"), gs = /* @__PURE__ */ Symbol("style"), ys = /* @__PURE__ */ Symbol("text"), ws = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), fi = {}, L = /* @__PURE__ */ Symbol("uninitialized");
function Ss() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ps() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function pi(s) {
  return s === this.v;
}
function bs(s) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function xs(s) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Es() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Is(s) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function As() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Cs() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ls() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ts() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function zs() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let le = !1;
let Os = !1;
function Ds() {
  le = !0;
}
let St = [];
function Ms() {
  var s = St;
  St = [], ds(s);
}
function tt(s) {
  if (St.length === 0) {
    var t = St;
    queueMicrotask(() => {
      t === St && Ms();
    });
  }
  St.push(s);
}
const Rs = -7169;
function D(s, t) {
  s.f = s.f & Rs | t;
}
function Bt(s) {
  (s.f & H) !== 0 || s.edges === null ? D(s, z) : D(s, T);
}
let I = null;
function te(s) {
  I = s;
}
function mi(s, t = !1, e) {
  I = {
    p: I,
    i: !1,
    c: null,
    e: null,
    s,
    x: null,
    r: (
      /** @type {Effect} */
      w
    ),
    l: le && !t ? { s: null, u: null, $: [] } : null
  };
}
function vi(s) {
  var t = (
    /** @type {ComponentContext} */
    I
  ), e = t.e;
  if (e !== null) {
    t.e = null;
    for (var i of e)
      Ci(i);
  }
  return t.i = !0, I = t.p, _i(s);
}
function _i(s = {}) {
  return di(s, ci, { value: !0 }), s;
}
function ae() {
  return !le || I !== null && I.l === null;
}
let ks = null;
function gi(s) {
  for (; s.merged !== null; ) s = s.merged;
  return s;
}
// @__NO_SIDE_EFFECTS__
function Zs(s) {
  var t = v | x;
  return w !== null && (w.f |= Nt), {
    ctx: I,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: pi,
    f: t,
    fn: s,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      L
    ),
    wv: 0,
    parent: w,
    ac: null
  };
}
const $e = /* @__PURE__ */ Symbol("obsolete");
function Fs(s) {
  var t = s.effects;
  if (t !== null) {
    s.effects = null;
    for (var e = 0; e < t.length; e += 1)
      Y(
        /** @type {Effect} */
        t[e]
      );
  }
}
function he(s) {
  var t = w, e = s.parent;
  if (!Q && e !== null && s.v !== L && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (e.f & (E | U)) !== 0)
    return Ss(), Bt(s), s.v;
  lt(e);
  try {
    return Fs(s), Fi(s);
  } finally {
    lt(t);
  }
}
function de(s) {
  var t = (
    /** @type {Derived} */
    s
  );
  if (ue(t)) {
    var e = O?.records, i = e?.get(t);
    i !== void 0 && ne(i.deps, i.dv) ? (e.delete(t), $i(t, i)) : he(t);
  }
}
function Ce(s) {
  var t = (
    /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
    V
  ), e = t.get(s);
  if (e !== void 0) return e;
  var i = (
    /** @type {Batch} */
    O
  ), n = (
    /** @type {Map<Value, BatchValue>} */
    y.get(s)
  ), r = n ?? s, o = n === void 0 ? (s.f & W) !== 0 : n.assigned, l = (
    /** @type {DerivedRecord | undefined} */
    i.get_record(s)
  );
  return o && !Me((l ?? s).deps, r.wv) ? e = r : l !== void 0 && ne(l.deps, l.dv) ? e = l : n === void 0 && !o && s.dv !== null && ne(s.deps, s.dv) ? e = s : (he(s), e = /** @type {DerivedRecord | undefined} */
  i.records?.get(s) ?? s), (s.f & H) !== 0 && t.set(s, e), e;
}
function Ns(s) {
  if (s.effects !== null)
    for (const t of s.effects)
      (t.teardown || (t.f & kt) !== 0) && (t.teardown?.(), ke(t), t.fn !== null && (t.teardown = hs), Ze(t), ze(t));
}
function yi(s) {
  if (s.effects !== null)
    for (const t of s.effects)
      t.teardown && t.fn !== null && xt(t);
}
let M = null, ht = null, g = null, Ht = null, b = null;
function we(s) {
  b = s;
}
function ee(s) {
  var t = b = {
    reverted_values: new Map(b?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: b
  };
  for (const [e, i] of s ?? []) t.reverted_values.set(e, i);
  return t;
}
function wi(s) {
  for (var t = b; t !== null; t = t.parent)
    t.reverted_values.delete(s), t.derived_cache.clear();
}
let y = null, V = null, O = null, Se = null;
var Wt = /* @__PURE__ */ new Set();
let Dt = null, Kt = null;
var He = 0, dt = null, pe = 0;
let Bs = 1, me = null;
class ot {
  id = Bs++;
  /** True as soon as `#process` was called */
  started = !1;
  linked = !0;
  /** @type {Batch | null} */
  prev = null;
  /** @type {Batch | null} */
  next = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
  async_deriveds = /* @__PURE__ */ new Map();
  /**
   * The current values (and their versions) of any sources that are updated in this batch,
   * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
   * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
   * the value is an error
   * @type {Map<Value, BatchValue>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
   * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
   * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
   * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
   * @type {Map<Value, BatchValue>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * Results of reactions that belong to this batch rather than to the real world:
   * deriveds evaluated in this batch's view of the world with values that are not the
   * latest ones, and block/async effects that ran while this batch was processed.
   * Effect records become global state when the batch commits (see `promote_record`)
   * @type {Map<Reaction, BatchRecord> | null}
   */
  records = null;
  /**
   * Earlier batches whose changes are part of this batch's view of the world, because
   * they intersect with it (this batch will be merged into them, see `#merge`)
   * @type {Batch[]}
   */
  folded = [];
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
   * Each callback maps to the writes that apply in the teardowns it causes, if it was added
   * while block effects re-ran eagerly (see `eager_block_writes`)
   * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
   */
  #r = /* @__PURE__ */ new Map();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * (see `#commit_callbacks`)
   * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
   */
  #w = /* @__PURE__ */ new Map();
  /**
   * Async effects that are currently in flight
   * @type {Map<Effect, number>}
   */
  #e = /* @__PURE__ */ new Map();
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #d = null;
  /**
   * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
   * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
   * was deferred because it has pending work (see `#defer_effects`)
   * @type {Map<Effect, number>}
   */
  #t = /* @__PURE__ */ new Map();
  /**
   * Effects that were scheduled in this batch but not yet 'resolved' into the
   * root effects that need to be flushed. Resolving — the upwards traversal that
   * marks the path to each effect on the shared effect tree (see #resolve) — is
   * deferred until the batch is processed, so that the markers are created and
   * consumed within a single traversal. Scheduling into other batches (which can
   * happen concurrently, e.g. while a batch is committed) can therefore never
   * observe (and be confused by) this batch's markers.
   * May contain duplicates — deduplication happens during resolving
   * @type {Effect[]}
   */
  #i = [];
  /**
   * Branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `#process`
   * @type {Set<Effect>}
   */
  #s = /* @__PURE__ */ new Set();
  /**
   * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
   * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
   * @type {Set<Effect>}
   */
  #n = /* @__PURE__ */ new Set();
  is_fork = !1;
  /**
   * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
   * continues as part of that one
   * @type {Batch | null}
   */
  merged = null;
  /**
   * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
   * Requests belong to this batch because a synchronous derived can abort outside traversal,
   * before an unrelated batch is processed (e.g. a fork being committed).
   * @type {Set<Batch>}
   */
  merge_requests = /* @__PURE__ */ new Set();
  #o = !1;
  constructor() {
    ht === null ? M = ht = this : (ht.next = this, this.prev = ht), ht = this;
  }
  #f() {
    if (this.is_fork) return !0;
    for (const t of this.#e.keys())
      if (this.is_blocked_by(t))
        return !0;
    return !1;
  }
  /**
   * Whether `effect` is a branch that this batch skips, or that only exists offscreen for other batches
   * @param {Effect} effect
   */
  #u(t) {
    return this.#s.has(t) || (t.f & Be) !== 0 && !this.#n.has(t);
  }
  /**
   * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
   * @param {Effect} effect
   */
  is_skipped(t) {
    for (var e = (
      /** @type {Effect | null} */
      t
    ); e !== null; e = e.parent)
      if (this.#u(e)) return !0;
    return !1;
  }
  /**
   * Whether async work in `effect` holds up this batch — or, with `root`, the boundary whose content `root` is.
   * It doesn't if the effect is inside a branch that this batch skips (the branch is going to be destroyed),
   * or inside a boundary that is pending (which shows its pending snippet in the meantime).
   * Unlike a skipped branch, the content of a pending boundary does exist in the view of the batch: its
   * effects are still re-validated (see `#revalidate`), they just don't keep the batch from committing
   * @param {Effect} effect
   * @param {Effect | null} [root]
   */
  is_blocked_by(t, e = null) {
    for (var i = (
      /** @type {Effect | null} */
      t
    ); i !== null && i !== e; i = i.parent)
      if (this.#u(i) || (i.f & (ft | E)) === ft && /** @type {Boundary} */
      i.b.is_pending)
        return !1;
    return !0;
  }
  /**
   * @param {Effect} effect
   */
  skip_effect(t) {
    this.#s.add(t), this.#n.delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    (this.#s.delete(t) || !this.#n.has(t) && ((t.f & Be) !== 0 || this.folded.some((e) => e.#s.has(t)))) && this.revalidate_branch(t), this.#n.add(t);
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    this.#n.add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var e = t.first; e !== null; e = e.next) {
      var i = e.f;
      (i & (E | U)) === 0 && !this.#u(e) && ((i & (K | et | wt)) === 0 && e.fn !== null && this.schedule(e, T), this.revalidate_branch(e));
    }
  }
  /**
   * Convert the effects that were scheduled in this batch into the root effects
   * that need to be traversed, marking the path to each effect (by clearing the
   * `CLEAN` flag on ancestor branches) so that the traversal can find them.
   * This happens right before traversal rather than at scheduling time, so that
   * the markers left on the (shared) effect tree are created and consumed within
   * a single traversal — scheduling into other batches can never observe them
   * @returns {Effect[]}
   */
  #p() {
    var t = [];
    for (const r of this.#i)
      if (!((r.f & E) !== 0 || (r.f & (x | T)) === 0)) {
        for (var e = r, i = !1; e.parent !== null; ) {
          e = e.parent;
          var n = e.f;
          if ((n & (et | K)) !== 0) {
            if ((n & z) === 0) {
              i = !0;
              break;
            }
            e.f ^= z;
          }
        }
        i || t.push(e);
      }
    return this.#i = [], t;
  }
  #l() {
    for (var t = this; t !== null; )
      t = t.#c();
  }
  /**
   * Processes this batch and returns the batch that needs to be processed next, if any
   * @returns {Batch | null}
   */
  #c() {
    if (g = Ht = this, b?.derived_cache.clear(), this.started = !0, me = this.id, this.#t.size > 0) {
      for (const [c, _] of this.#t) this.#x(c, _);
      this.#t.clear();
    }
    this.activate();
    for (var t = Dt = [], e = [], i = [], n = Kt = []; this.#i.length > 0; ) {
      He++ > 1e3 && (this.#y(), Hs());
      for (const c of this.#p())
        try {
          this.#P(c, t, e, i);
        } catch (_) {
          throw Pe(c, !0), this.#f() || this.discard(), _;
        }
      if (this.#i.length > 0) {
        for (const c of e) this.#i.push(c);
        for (const c of t) this.#i.push(c);
        e.length = 0, t.length = 0;
      }
    }
    if (g = null, n.length > 0) {
      var r = ot.ensure();
      for (const c of n)
        (c.f & z) === 0 && r.schedule(c, T);
    }
    if (Dt = null, Kt = null, this.merge_requests.size > 0) {
      const c = Array.from(this.merge_requests, gi).filter((_) => _ !== this && _.linked && !_.is_fork).sort((_, A) => _.id - A.id);
      if (this.merge_requests.clear(), c.length > 0) {
        this.#h(e), this.#h(t);
        for (var o = this, l = c.length; l--; ) {
          var a = c[l];
          a !== o && (a.#a(o), o = a);
        }
        return o;
      }
    }
    if (this.#f()) {
      this.#h(e), this.#h(t);
      for (const c of this.#s)
        Pe(c);
      return n.length > 0 ? (
        /** @type {Batch} */
        /** @type {unknown} */
        g
      ) : null;
    }
    const h = this.#b();
    if (h)
      return this.#h(e), this.#h(t), h.#a(this), h;
    for (const c of i)
      c.is_pending && c.is_ready(this) && c.reveal(t);
    this.#E(!0), this.#_(this.#r);
    var d = Vt, u = Pt;
    try {
      Vt = !0;
      var f = We(e);
      We(t, f);
    } finally {
      Vt = d, Pt = u;
    }
    this.#d?.resolve();
    var p = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      g
    );
    if (this.#e.size === 0 && (this.#i.length === 0 || p !== null) && this.#y(), p !== null && b !== null)
      for (const [c, _] of b.reverted_values)
        p.previous.get(c)?.wv !== _.wv && b.reverted_values.delete(c);
    return p;
  }
  /**
   * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
   * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
   * of their dependencies differ from the ones they last saw (in this batch's view of the world)
   * @param {Iterable<Source>} sources
   */
  #S(t) {
    var e = new Set(t), i = /* @__PURE__ */ new Set();
    for (const l of e) {
      var n = l.reactions;
      if (n !== null)
        for (const a of n) {
          var r = a.f;
          if ((r & v) !== 0) {
            (r & z) !== 0 && D(a, T), e.add(
              /** @type {Derived} */
              a
            );
            continue;
          }
          var o = (
            /** @type {Effect} */
            a
          );
          i.has(o) || (i.add(o), (r & (wt | U | E)) === 0 && // branches that this batch skips don't exist in its view of the world
          !this.is_skipped(o) && this.schedule(o, T));
        }
    }
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   * @param {Boundary[]} revealed_boundaries
   */
  #P(t, e, i, n) {
    t.f ^= z;
    for (var r = t.first; r !== null; ) {
      var o = r.f, l = (o & (K | et)) !== 0, a = l && (o & z) !== 0, h = a || (o & (U | wt)) !== 0 || this.#u(r);
      if (!h && r.fn !== null) {
        l ? r.f ^= z : (o & bt) !== 0 ? e.push(r) : ue(r) && xt(r);
        var d = r.first;
        if (d !== null) {
          r = d;
          continue;
        }
      }
      for (; r !== null; ) {
        if ((r.f & (ft | E)) === ft) {
          var u = (
            /** @type {Boundary} */
            r.b
          );
          u.is_pending && u.is_ready(this) && n.push(u);
        }
        var f = r.next;
        if (f !== null) {
          r = f;
          break;
        }
        r = r.parent;
      }
    }
  }
  #b() {
    for (var t = this.prev; t !== null; t = t.prev)
      if (!t.is_fork && this.#g(t)) return t;
    return null;
  }
  /** @param {Batch} batch */
  #g(t) {
    for (const e of this.current.keys())
      if (t.current.has(e)) return !0;
    return !1;
  }
  /**
   * Take over the writes of a later batch that depends on this one, because it finished first
   * or aborted one of this batch's runs.
   * Values it produced (async results, deriveds) remain valid; block effects select their
   * branches again for this batch, if needed (their selections are keyed by batch)
   * @param {Batch} batch
   */
  #a(t) {
    for (const n of t.merge_requests) this.merge_requests.add(n);
    t.merge_requests.clear();
    for (const [n, r] of t.current) {
      if (!this.previous.has(n)) {
        const o = t.previous.get(n);
        o && this.previous.set(n, o);
      }
      this.current.set(n, r);
    }
    for (const [n, r] of t.async_deriveds) {
      const o = this.async_deriveds.get(n);
      o && o !== r && r.promise.then(o.resolve, o.reject), this.async_deriveds.set(n, r);
    }
    for (const [n, r] of t.records ?? [])
      if ((n.f & G) === 0) {
        var e = this.records?.get(n);
        (this.records ??= /* @__PURE__ */ new Map()).set(n, r), t.records?.delete(n), re(n, e);
      }
    if (t.async_deriveds.clear(), t.#e.size > 0) {
      for (const [n, r] of t.#e)
        this.#e.set(n, (this.#e.get(n) ?? 0) + r);
      t.#e.clear();
    }
    if (t.#t.size > 0) {
      for (const [n, r] of t.#t)
        this.#m(n, r);
      t.#t.clear();
    }
    const i = () => t.discard();
    this.oncommit(i), this.ondiscard(i), t.merged = this, t.#y();
  }
  /**
   * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  #m(t, e) {
    (e === x || this.#t.get(t) !== x) && this.#t.set(t, e);
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var e = 0; e < t.length; e += 1) {
      var i = t[e], n = i.f & (x | T);
      n !== 0 && (this.#m(i, i.dv === null ? T : n), D(i, z));
    }
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values (and versions).
   * The source itself is only updated if this is its latest value, i.e. unless this
   * is a fork (whose writes only exist in its own view of the world) or a later batch
   * already wrote to it (e.g. because an async expression resolved in an earlier batch).
   * @param {Value} source
   * @param {any} value
   * @param {boolean} same whether the value equals the real one (it can, if this batch sees another one, see
   * `internal_set`) — in which case the source isn't updated, and the value gets the same version
   * @param {boolean} [error] whether the value is an error (thrown when read, see `runtime.js#get`)
   * @param {Effect[] | null} [updated_during_traversal]
   */
  capture(t, e, i, n = !1, r = null) {
    var o = this.previous.get(t), l = Vs(this, t);
    o === void 0 && (o = l?.previous.get(t), o === void 0 && t.v !== L && (o = {
      v: t.v,
      wv: t.wv,
      e: (t.f & F) !== 0,
      assigned: (t.f & W) !== 0
    }), o !== void 0 && this.previous.set(t, o)), Q ? wi(t) : o !== void 0 && (b?.reverted_values.set(t, o), b?.derived_cache.clear());
    var a = {
      v: e,
      wv: i ? t.wv : De(),
      e: n,
      // a write to a derived is an assignment
      assigned: (t.f & v) !== 0,
      async: (t.f & _t) !== 0
    };
    this.current.set(t, a), Vt && (Pt ??= /* @__PURE__ */ new Set()).add(t), y?.set(t, a), V?.delete(
      /** @type {Derived} */
      t
    ), !this.is_fork && l !== null && l.previous.set(t, a), !this.is_fork && !i && l === null && qs(t, a), i || (dt = null, pe = 0, this.mark(t, x, r), dt = null, ie.size > 0 && !Si && Gs());
  }
  deactivate() {
    g = Ht = y = V = O = null;
  }
  flush() {
    var t = ee(this.previous);
    try {
      if (this.#l(), Wt.size > 0)
        for (const e of Wt)
          Wt.delete(e), e.linked && !e.#o && e.#l();
    } finally {
      He = 0, Se = null, Dt = null, Kt = null, b = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#_(this.#w);
    for (const t of this.async_deriveds.values())
      t.reject($e);
    this.#y(), this.#d?.resolve();
  }
  #v() {
    for (let r = M; r !== null; r = r.next)
      if (r !== this) {
        var t = r.id < this.id, e = [];
        for (const [o, l] of this.current) {
          var i = r.current.get(o);
          if (i !== void 0)
            if (t && l.v !== i.v && !i.async)
              r.current.set(o, l);
            else
              continue;
          e.push(o);
        }
        if (!(!r.started || r.current.size === 0)) {
          var n = !0;
          for (const o of r.current.keys())
            if (!this.current.has(o)) {
              n = !1;
              break;
            }
          n && t ? r.discard() : e.length > 0 && (r.#S(e), Wt.add(r));
        }
      }
    this.current.clear(), this.previous.clear();
  }
  /**
   * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
   * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
   */
  commit_writes() {
    this.#v(), this.linked && this.prev !== null && this.#I();
  }
  /**
   * @param {Effect} effect
   */
  increment(t) {
    var e = this.#e.get(t) ?? 0;
    this.#e.set(t, e + 1);
  }
  /**
   * @param {Effect} effect
   */
  decrement(t) {
    var e = this.#e.get(t) ?? 0;
    e === 1 ? this.#e.delete(t) : this.#e.set(t, e - 1), !this.#o && (this.#o = !0, tt(() => {
      this.#o = !1, this.linked && this.flush();
    }));
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#r.set(t, pt?.size ? pt : null);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#w.set(t, pt?.size ? pt : null);
  }
  /**
   * Runs the commit/discard callbacks.
   * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
   * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
   * run's view, like they would have during the run: of the values that the current teardown context
   * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
   * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
   * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>} callbacks
   */
  #_(t) {
    Fe(() => {
      for (const [i, n] of t) {
        if (n === null) {
          i(this);
          continue;
        }
        var e = ee();
        for (const [r, o] of n)
          e.reverted_values.has(r) && e.reverted_values.set(r, o);
        try {
          i(this);
        } finally {
          b = e.parent;
        }
      }
    }), t.clear();
  }
  settled() {
    return (this.#d ??= us()).promise;
  }
  static ensure() {
    if (g === null) {
      const t = g = new ot();
      Ht === null && tt(() => {
        t.started || t.flush();
      });
    }
    return g;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    g = this, O = this, me !== this.id && (me = null);
    {
      y = V = null;
      return;
    }
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(t) {
    for (var e = this.records?.get(t), i = this.folded.length; e === void 0 && i--; )
      e = this.folded[i].records?.get(t);
    return e;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(t, e, i = null) {
    var n = t.reactions;
    if (n !== null) {
      var r = ae(), o = n.length;
      if (pe += o, pe > 1e5 && dt === null && (dt = /* @__PURE__ */ new Set()), dt !== null) {
        if (dt.has(t)) return;
        dt.add(t);
      }
      for (var l = 0; l < o; l++) {
        var a = n[l], h = a.f;
        if (!(!r && a === w)) {
          var d = (h & x) === 0;
          if ((h & wt) !== 0)
            this.is_fork || (d && D(a, e), ie.add(
              /** @type {Effect} */
              a
            ));
          else if ((h & v) !== 0) {
            d && D(a, e);
            var u = (
              /** @type {Derived} */
              a
            );
            V?.delete(u), this.mark(u, T, i);
          } else if (d) {
            var f = (
              /** @type {Effect} */
              a
            );
            (h & G) !== 0 && J !== null && (D(f, e), J.add(f)), i !== null ? (D(f, e), i.push(f)) : this.schedule(f, e);
          }
        }
      }
    }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed. Its status only applies right
   * away if this is the batch that the current flush processes (next), or if a reaction is running (which
   * may have read what changed). Otherwise, whether an effect is dirty depends on this batch's view of the
   * world, so other batches (which may be processed first) mustn't see it: it is kept with this batch until
   * it is processed, and then checked against the exact versions of its dependencies (i.e. MAYBE_DIRTY)
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, e) {
    if (Se = t, O !== null && O !== this && t !== m) {
      this.#m(
        t,
        (t.f & Rt) !== 0 ? e : T
      );
      return;
    }
    if (Ht !== this && m === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        this.#m(t, T);
        return;
      }
      e = T;
    }
    this.#x(t, e);
  }
  /**
   * @param {Effect} effect
   * @param {number} status
   */
  #x(t, e) {
    (t.f & x) === 0 && D(t, e), this.#i.push(t);
  }
  /** @param {boolean} commit whether the effects' runs become global state */
  #E(t = !1) {
    var e = this.records;
    if (e !== null) {
      this.records = null;
      for (const [n, r] of e) {
        if ((n.f & (v | E)) === 0) {
          var i = (n.f & _t) !== 0 && be(r) && !be(n);
          if (t && !i && ($i(n, r), (n.f & _t) !== 0))
            for (let o = M; o !== null; o = o.next)
              o !== this && !o.records?.has(n) && o.async_deriveds.get(
                /** @type {Effect} */
                n
              )?.reject($e);
          yn(n);
        }
        re(n, r);
      }
    }
  }
  /**
   * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
   * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
   * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
   */
  #I() {
    var t = (
      /** @type {Batch} */
      this.prev
    ), e = (
      /** @type {Batch} */
      M
    );
    t.next = this.next, this.next === null ? ht = t : this.next.prev = t, this.prev = null, this.next = e, e.prev = M = this, this.id = e.id - 1;
  }
  #y() {
    if (this.linked) {
      var t = this.prev, e = this.next;
      t === null ? M = e : t.next = e, e === null ? ht = t : e.prev = t, this.linked = !1, this.#E();
    }
  }
}
let $s = null;
function Hs() {
  try {
    As();
  } catch (s) {
    nt(s, Se);
  }
}
var Vt = !1, Pt = null;
let J = null, pt = null;
function Ws(s) {
  if ((s.f & (bt | yt)) !== bt) return !1;
  for (var t = s.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(s), !0;
  return !1;
}
function We(s, t = null) {
  var e = s.length;
  if (e === 0) return t;
  for (var i = 0; i < e; ) {
    var n = s[i++];
    if ((n.f & (E | U)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !g?.is_skipped(n) && !Ws(n) && ue(n)) {
      J = /* @__PURE__ */ new Set();
      var r = Zt;
      if (xt(n), n.edges === null && n.first === null && n.nodes === null && n.teardown === null && n.ac === null && Ti(n), J?.size > 0) {
        var o = b;
        t !== null && ee(t);
        var l = pt;
        pt = new Map(t);
        try {
          for (const h of J) {
            if ((h.f & (E | U)) !== 0 || g?.is_skipped(h)) continue;
            const d = [h];
            let u = h.parent;
            for (; u !== null; )
              J.has(u) && (J.delete(u), d.push(u)), u = u.parent;
            for (let f = d.length - 1; f >= 0; f--) {
              const p = d[f];
              (p.f & (E | U)) !== 0 || g?.is_skipped(p) || xt(p);
            }
          }
        } finally {
          pt = l, J?.clear(), b = o;
        }
      }
      if (Zt !== r && g !== null && Pt !== null)
        for (const h of Pt) {
          var a = g.current.get(h);
          a !== void 0 && a.wv > r && (t ??= /* @__PURE__ */ new Map()).set(h, a);
        }
    }
    Pt?.clear();
  }
  return J = null, t;
}
function Vs(s, t) {
  for (var e = s.next; e !== null && (e.is_fork || !e.current.has(t)); )
    e = e.next;
  return e;
}
function qs(s, t) {
  s.v = t.v, s.wv = t.wv, s.f = t.e ? s.f | F : s.f & ~F, (s.f & v) !== 0 && (s.f |= W, Bt(
    /** @type {Derived} */
    s
  ));
}
function Us(s) {
  var t = y, e = V, i = O;
  y = V = O = null;
  try {
    s();
  } finally {
    y = t, V = e, O = i;
  }
}
function Pe(s, t = !1) {
  if (!(!t && (s.f & K) !== 0 && (s.f & z) !== 0)) {
    D(s, z);
    for (var e = s.first; e !== null; )
      Pe(e, t), e = e.next;
  }
}
let ie = /* @__PURE__ */ new Set(), Si = !1;
function Le(s, t) {
  var e = {
    f: 0,
    v: s,
    reactions: null,
    equals: pi,
    rv: 0,
    wv: 0
  };
  return e;
}
// @__NO_SIDE_EFFECTS__
function it(s, t) {
  const e = Le(s);
  return cn(e), e;
}
function Yt(s) {
  m !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!q || (m.f & wt) !== 0) && ae() && (m.f & (v | G | _t | wt)) !== 0 && (X === null || !X.has(s)) && Ts();
}
function Pi(s, t, e = !1) {
  return Yt(s), st(s, t, e);
}
function st(s, t, e = !1) {
  let i = e ? Ct(t) : t;
  return bi(s, i, Kt);
}
function bi(s, t, e = null) {
  var i = s.equals(t) && (s.f & F) === 0, n = y?.get(s);
  if (!i || n !== void 0 && (n.e || !s.equals.call(n, t))) {
    var r = ot.ensure();
    (s.f & (v | x | W)) === (v | x) && he(
      /** @type {Derived} */
      s
    ), r.capture(s, t, i, !1, e), ae() && w !== null && (w.f & z) !== 0 && (w.f & (K | et)) === 0 && ($ === null ? fn([s]) : $.push(s));
  } else Q && wi(s);
  return t;
}
function Gs() {
  Si = !1, Us(Ks);
}
function Ks() {
  for (const s of ie) {
    (s.f & z) !== 0 && D(s, T);
    let t;
    try {
      t = ue(s);
    } catch {
      t = !0;
    }
    t && xt(s);
  }
  ie.clear();
}
function Ve(s) {
  Pi(s, s.v + 1);
}
function ve(s) {
  st(s, s.v + 1);
}
function Ct(s) {
  if (typeof s != "object" || s === null || fe in s || ci in s)
    return s;
  const t = as(s);
  if (t !== os && t !== ls)
    return s;
  var e = /* @__PURE__ */ new Map(), i = ss(s), n = /* @__PURE__ */ it(0), r = gt, o = (l) => {
    if (gt === r)
      return l();
    var a = m, h = gt;
    j(null), Ye(r);
    var d = l();
    return j(a), Ye(h), d;
  };
  return i && e.set("length", /* @__PURE__ */ it(
    /** @type {any[]} */
    s.length
  )), new Proxy(
    /** @type {any} */
    s,
    {
      defineProperty(l, a, h) {
        (!("value" in h) || h.configurable === !1 || h.enumerable === !1 || h.writable === !1) && Cs(), Yt(n);
        var d = e.get(a);
        return d === void 0 ? o(() => {
          var u = /* @__PURE__ */ it(h.value);
          return e.set(a, u), u;
        }) : st(d, h.value, !0), !0;
      },
      deleteProperty(l, a) {
        Yt(n);
        var h = e.get(a);
        if (h === void 0) {
          if (a in l) {
            const d = o(() => /* @__PURE__ */ it(L));
            e.set(a, d), ve(n);
          }
        } else
          st(h, L), ve(n);
        return !0;
      },
      get(l, a, h) {
        if (a === fe)
          return s;
        var d = e.get(a), u = a in l;
        if (d === void 0 && (!u || Ot(l, a)?.writable) && (d = o(() => {
          var p = Ct(u ? l[a] : L), c = /* @__PURE__ */ it(p);
          return c;
        }), e.set(a, d)), d !== void 0) {
          var f = rt(d);
          return f === L ? void 0 : f;
        }
        return Reflect.get(l, a, h);
      },
      getOwnPropertyDescriptor(l, a) {
        this.has?.(l, a);
        var h = Reflect.getOwnPropertyDescriptor(l, a), d = e.get(a);
        if (d !== void 0) {
          var u = rt(d);
          if (u === L)
            return;
          if (h && "value" in h)
            h.value = u;
          else
            return {
              enumerable: !0,
              configurable: !0,
              value: u,
              writable: !0
            };
        }
        return h;
      },
      has(l, a) {
        if (a === fe)
          return !0;
        var h = e.get(a), d = h !== void 0 && h.v !== L || Reflect.has(l, a);
        if (h !== void 0 || (w !== null || m !== null) && (!d || Ot(l, a)?.writable)) {
          h === void 0 && (h = o(() => {
            var f = d ? Ct(l[a]) : L, p = /* @__PURE__ */ it(f);
            return p;
          }), e.set(a, h));
          var u = rt(h);
          if (u === L)
            return !1;
        }
        return d;
      },
      set(l, a, h, d) {
        Yt(n);
        var u = e.get(a), f = a in l;
        if (i && a === "length")
          for (var p = h; p < /** @type {Source<number>} */
          u.v; p += 1) {
            var c = e.get(p + "");
            c !== void 0 ? st(c, L) : p in l && (c = o(() => /* @__PURE__ */ it(L)), e.set(p + "", c));
          }
        if (u === void 0)
          (!f || Ot(l, a)?.writable) && (u = o(() => /* @__PURE__ */ it(void 0)), st(u, Ct(h)), e.set(a, u));
        else {
          f = u.v !== L;
          var _ = o(() => Ct(h));
          st(u, _);
        }
        var A = Reflect.getOwnPropertyDescriptor(l, a);
        if (A?.set && A.set.call(d, h), !f) {
          if (i && typeof a == "string") {
            var C = (
              /** @type {Source<number>} */
              e.get("length")
            ), ce = Number(a);
            Number.isInteger(ce) && ce >= C.v && st(C, ce + 1);
          }
          ve(n);
        }
        return !0;
      },
      ownKeys(l) {
        rt(n);
        var a = Reflect.ownKeys(l).filter((u) => {
          var f = e.get(u);
          return f === void 0 || f.v !== L;
        });
        for (var [h, d] of e)
          d.v !== L && !(h in l) && a.push(h);
        return a;
      },
      setPrototypeOf() {
        Ls();
      }
    }
  );
}
var se, xi;
function Ys() {
  if (se === void 0) {
    se = window;
    var s = Element.prototype, t = Node.prototype, e = Text.prototype;
    Ot(t, "firstChild").get, xi = Ot(t, "nextSibling").get, Ne(s) && (s[_s] = void 0, s[vs] = null, s[gs] = void 0, s.__e = void 0), Ne(e) && (e[ys] = void 0);
  }
}
function Ei() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Ii(s) {
  return (
    /** @type {TemplateNode | null} */
    xi.call(s)
  );
}
function qe() {
  return document.createDocumentFragment();
}
function Xs(s) {
  return (
    /** @type {TemplateNode | null} */
    s.parentNode
  );
}
function Te(s, t) {
  return s.appendChild(t);
}
function Ue(s, t) {
  s.before(t);
}
function js(s) {
  s.remove();
}
function Qs(s, t) {
  return (
    /** @type {ChildNode} */
    s.removeChild(t)
  );
}
function Ge(s, t, e, i) {
  s.addEventListener(t, e, i);
}
function Js(s, t, e, i) {
  s.removeEventListener(t, e, i);
}
function tn(s) {
  var t = w;
  if (t === null)
    return s;
  if ((t.f & yt) === 0 && (t.f & bt) === 0)
    throw s;
  nt(s, t);
}
function nt(s, t) {
  if (s === fi)
    throw s;
  if (!(t !== null && (t.f & E) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & ft) !== 0 && (t.f & (E | Qt)) === 0) {
        if ((t.f & yt) === 0)
          throw s;
        try {
          t.b.error(s);
          return;
        } catch (e) {
          s = e;
        }
      }
      t = t.parent;
    }
    throw s;
  }
}
function en(s) {
  w === null && (m === null && Is(), Es()), Q && xs();
}
function sn(s, t) {
  var e = t.last;
  e === null ? t.last = t.first = s : (e.next = s, s.prev = e, t.last = s);
}
function It(s, t) {
  var e = w;
  e !== null && (e.f & U) !== 0 && (s |= U);
  var i = {
    ctx: I,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: s | x | H,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: e,
    b: e && e.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: ks
  }, n = i;
  if ((s & bt) !== 0)
    Dt !== null ? Dt.push(i) : ot.ensure().schedule(i, x);
  else if (t !== null) {
    try {
      xt(i);
    } catch (o) {
      throw Y(i), o;
    }
    n.edges === null && n.teardown === null && n.nodes === null && n.first === n.last && // either `null`, or a singular child
    (n.f & Nt) === 0 && (n = n.first, (s & G) !== 0 && (s & Jt) !== 0 && n !== null && (n.f |= Jt));
  }
  if (n !== null && (n.parent = e, e !== null && sn(n, e), m !== null && (m.f & v) !== 0 && (s & et) === 0)) {
    var r = (
      /** @type {Derived} */
      m
    );
    (r.effects ??= []).push(n);
  }
  return i;
}
function Ai() {
  return m !== null && !q;
}
function nn(s) {
  const t = It(ui, null);
  return D(t, z), t.teardown = s, t;
}
function rn(s) {
  en();
  var t = (
    /** @type {Effect} */
    w.f
  ), e = !m && (t & K) !== 0 && I !== null && !I.i;
  if (e) {
    var i = (
      /** @type {ComponentContext} */
      I
    );
    (i.e ??= []).push(s);
  } else
    return Ci(s);
}
function Ci(s) {
  return It(bt | ms, s);
}
function on(s) {
  ot.ensure();
  const t = It(et | Nt, s);
  return (e = {}) => new Promise((i) => {
    e.outro ? Xt(t, () => {
      Y(t), i(void 0);
    }) : (Y(t), i(void 0));
  });
}
function ln(s, t = 0) {
  return It(ui | t, s);
}
function an(s, t = 0) {
  var e = It(G | t, s);
  return e;
}
function ut(s) {
  return It(K | Nt, s);
}
function Li(s) {
  var t = s.teardown;
  if (t !== null) {
    const e = Q, i = Oe, n = b, r = m;
    Ke(!0), j(null);
    try {
      t.call(null);
    } catch (o) {
      nt(o, s.parent);
    } finally {
      Ke(e, i), we(n), j(r);
    }
  }
}
function ze(s, t = !1) {
  var e = s.first;
  for (s.first = s.last = null; e !== null; ) {
    ke(e);
    var i = e.next;
    (e.f & et) !== 0 ? e.parent = null : Y(e, t), e = i;
  }
}
function hn(s) {
  for (var t = s.first; t !== null; ) {
    var e = t.next;
    (t.f & K) === 0 && Y(t), t = e;
  }
}
function Y(s, t = !0) {
  var e = !1;
  (t || (s.f & ps) !== 0) && s.nodes !== null && s.nodes.end !== null && (dn(
    s.nodes.start,
    /** @type {TemplateNode} */
    s.nodes.end
  ), e = !0), s.f |= Qt, ze(s, t && !e), Ze(s);
  var i = s.nodes && s.nodes.t;
  if (i !== null)
    for (const r of i)
      r.stop();
  Li(s), s.f ^= Qt, s.f |= E;
  var n = s.parent;
  n !== null && n.first !== null && Ti(s), s.next = s.prev = s.teardown = s.ctx = s.deps = s.dv = s.edges = s.fn = s.nodes = s.ac = s.b = s.r = null;
}
function dn(s, t) {
  for (; s !== null; ) {
    var e = s === t ? null : /* @__PURE__ */ Ii(s);
    js(
      /** @type {ChildNode} */
      s
    ), s = e;
  }
}
function Ti(s) {
  var t = s.parent, e = s.prev, i = s.next;
  e !== null && (e.next = i), i !== null && (i.prev = e), t !== null && (t.first === s && (t.first = i), t.last === s && (t.last = e));
}
function Xt(s, t, e = !0) {
  var i = [];
  s.f |= fs, zi(s, i, !0);
  var n = () => {
    e && Y(s), t && t();
  }, r = i.length;
  if (r > 0) {
    var o = b, l = () => {
      if (!--r) {
        var h = b;
        try {
          o && (o.derived_cache.clear(), we(o)), n();
        } finally {
          o && we(h);
        }
      }
    };
    for (var a of i)
      a.out(l);
  } else
    n();
}
function zi(s, t, e) {
  if ((s.f & U) === 0) {
    s.f ^= U;
    var i = s.nodes && s.nodes.t;
    if (i !== null)
      for (const l of i)
        (l.is_global || e) && t.push(l);
    for (var n = s.first; n !== null; ) {
      var r = n.next;
      if ((n.f & et) === 0) {
        var o = (n.f & Jt) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (n.f & K) !== 0 && (s.f & G) !== 0;
        zi(n, t, o ? e : !1);
      }
      n = r;
    }
  }
}
function un(s, t) {
  if (s.nodes)
    for (var e = s.nodes.start, i = s.nodes.end; e !== null; ) {
      var n = e === i ? null : /* @__PURE__ */ Ii(e);
      Te(t, e), e = n;
    }
}
function Oi(s) {
  var t = m, e = w;
  j(null), lt(null);
  try {
    return s();
  } finally {
    j(t), lt(e);
  }
}
let Q = !1, Oe = 0;
function Ke(s, t = Zt) {
  Q = s, Oe = t;
}
let Di = { v: void 0, wv: 0, e: !1, assigned: !1 }, m = null, q = !1;
function j(s) {
  m = s;
}
let w = null;
function lt(s) {
  w = s;
}
let X = null;
function cn(s) {
  m !== null && ((m.f & Rt) !== 0 || (m.f & v) !== 0) && (X ??= /* @__PURE__ */ new Set()).add(s);
}
let S = null, k = 0, $ = null;
function fn(s) {
  $ = s;
}
let Zt = 1, mt = 0, gt = mt;
function Ye(s) {
  gt = s;
}
function De() {
  return ++Zt;
}
function Mi(s) {
  return y === null ? (de(s), s.wv) : (s.f & v) !== 0 ? Ce(
    /** @type {Derived} */
    s
  ).wv : (y.get(s) ?? s).wv;
}
function ne(s, t) {
  if (s !== null) {
    for (var e = 0; e < t.length; e++)
      if (Mi(s[e]) !== t[e]) return !1;
  }
  return !0;
}
function Me(s, t, e = null) {
  if (s !== null)
    for (var i = 0; i < s.length; i++) {
      var n = s[i];
      if ((n.f & v) === 0) {
        if (Mi(n) > t) return !0;
        continue;
      }
      var r = (
        /** @type {Derived} */
        n
      );
      if (y === null ? de(
        /** @type {Derived} */
        n
      ) : r = Ce(
        /** @type {Derived} */
        n
      ), r.wv > t) {
        var o = r === n ? (n.f & W) !== 0 : !("dv" in r);
        if (o) return !0;
        if (e === null)
          e = /* @__PURE__ */ new Set();
        else if (e.has(r))
          continue;
        if (Me(
          /** @type {DerivedRecord} */
          r.deps,
          t,
          e
        ))
          return !0;
        e.add(r);
      }
    }
  return !1;
}
function Ri(s) {
  return (s.f & (G | _t)) !== 0 && O?.get_record(s) || s;
}
function ue(s) {
  var t = s.f;
  if ((t & (x | T)) === 0)
    return !1;
  if ((t & W) !== 0) {
    if (Me(s.deps, s.wv)) return !0;
  } else {
    if ((t & x) !== 0)
      return !0;
    var e = Ri(s), i = e.deps, n = e.dv;
    if (n === null) return !0;
    if (y === null)
      for (var r = 0, o = n.length; r < o; r++) {
        var l = (
          /** @type {Value[]} */
          i[r]
        );
        if (de(l), l.wv !== n[r]) return !0;
      }
    else if (!ne(i, n))
      return !0;
  }
  return (t & H) !== 0 && D(s, z), !1;
}
function ki(s, t, e = !0) {
  var i = s.reactions;
  if (i !== null && !(X !== null && X.has(s)))
    for (var n = 0; n < i.length; n++) {
      var r = i[n];
      (r.f & v) !== 0 ? ki(
        /** @type {Derived} */
        r,
        t,
        !1
      ) : t === r && g.schedule(
        /** @type {Effect} */
        r,
        e ? x : T
      );
    }
}
let R = null;
function at(s) {
  s && Oi(() => s.abort(ws));
}
function re(s, t, e = !1) {
  if (t?.ac) {
    for (var i = M; i !== null; i = i.next)
      if (i.records?.get(s) === t && !(e && (i === O || Re(g, i))))
        return;
    at(t.ac), t.ac = null;
  }
}
function pn(s, t) {
  var e = g, i = (t & v) !== 0;
  if (!(i && Q)) {
    var n = e === null || !e.is_fork;
    re(s, O?.records?.get(s), !0), (i ? y === null || n && be(s) : n) && at(s.ac);
    for (var r = M; r !== null; r = r.next)
      Re(e, r) && re(s, r.records?.get(s), !0);
  }
}
function Zi(s) {
  at(s.ac), s.ac = R;
}
function be({ deps: s, dv: t }) {
  return t === null || t.some((e, i) => (
    /** @type {Value[]} */
    s[i].wv !== e
  ));
}
function Re(s, t) {
  return s !== null && !s.is_fork && !t.is_fork && t.id < s.id && (y === null || t.previous.size === 0 || s.folded.includes(t));
}
function ke(s) {
  if ((s.f & kt) === 0) return !1;
  s.f ^= kt, at(s.ac), s.ac = null;
  for (var t = M; t !== null; t = t.next) {
    var e = t.records?.get(s);
    e?.ac && (at(e.ac), e.ac = null);
  }
  return !0;
}
function mn(s) {
  return (s & _t) === 0 && (s & (G | yt)) !== (G | yt) ? !1 : O !== null && O === g;
}
function Fi(s) {
  const t = g;
  var e = S, i = k, n = $, r = m, o = X, l = I, a = q, h = gt, d = s.f;
  S = /** @type {null | Value[]} */
  null, k = 0, $ = null, m = (d & (K | et)) === 0 ? s : null, X = null, te(s.ctx), q = !1, gt = ++mt;
  var u = R;
  R = null, (d & kt) !== 0 && pn(s, d);
  try {
    s.f |= Rt;
    var f = (
      /** @type {Function} */
      s.fn
    ), p = f();
    if (s.f |= yt, Xe(s, d, p, !1), ae() && $ !== null && !q && // bail out if the effect didn't read anything
    (S !== null || k > 0) && (s.f & (v | T | x)) === 0)
      for (var c = 0; c < /** @type {Source[]} */
      $.length; c++)
        ki(
          $[c],
          /** @type {Effect} */
          s
        );
    if (r !== null && r !== s) {
      if (mt++, r.deps !== null)
        for (let C = 0; C < i; C += 1)
          r.deps[C].rv = mt;
      if (e !== null)
        for (const C of e)
          C.rv = mt;
      $ !== null && (n === null ? n = $ : n.push(.../** @type {Source[]} */
      $));
    }
    return p;
  } catch (C) {
    var _ = C;
    try {
      _ = tn(C);
    } finally {
      Xe(s, d, _, _ === C);
    }
    return _;
  } finally {
    var A = (
      /** @type {AbortController | null} */
      R?.signal
    );
    t !== null && A !== void 0 && A.addEventListener("abort", () => {
      if (g !== null) {
        const C = gi(t);
        C !== g && C.linked && !C.is_fork && g.merge_requests.add(C);
      }
    }), s.f ^= Rt, S = e, k = i, $ = n, m = r, X = o, te(l), q = a, gt = h, R = u;
  }
}
function Xe(s, t, e, i) {
  var n = s.deps, r = k + (S === null ? 0 : S.length), o = s.dv;
  if ((s.f & E) !== 0) {
    at(R);
    return;
  }
  if (R !== null && (s.f & kt) === 0 && (at(R), R = null), (t & v) !== 0 && Q) {
    for (var l = 0, a = 0; a < r; a++) {
      var h = a < k ? (
        /** @type {Value[]} */
        n[a]
      ) : (
        /** @type {Value[]} */
        S[a - k]
      );
      l = Math.max(l, Ui(h));
    }
    Di = { v: e, wv: l, e: i, assigned: (t & W) !== 0 };
    return;
  }
  if ((t & v) !== 0 && y === null && M !== null && M.next !== null && Bi(
    /** @type {Derived} */
    s,
    t
  ), S === null && y === null && o !== null && r === n?.length && s.edges === n && (t & (G | _t)) === 0) {
    for (var d = 0; d < r; d++) o[d] = n[d].wv;
    o.length !== r && (o.length = r), (t & v) !== 0 && Ni(
      /** @type {Derived} */
      s,
      e,
      i
    ), (s.ac || R) && Zi(s);
    return;
  }
  vn(s, t, r, e, i);
}
function Ni(s, t, e) {
  var i = s.f & ~W;
  (e || (i & F) !== 0 || !s.equals(t)) && (s.v = t, s.wv = De(), i = e ? i | F : i & ~F), s.f = i, Bt(s);
}
function vn(s, t, e, i, n) {
  var r = mn(t);
  if (y !== null && (t & v) !== 0) {
    var o = y.get(
      /** @type {Derived} */
      s
    );
    o !== void 0 && o.wv !== /** @type {Derived} */
    s.wv && (r = !0);
  }
  var l = s.deps, a = l;
  (S !== null || k !== l?.length) && (a = k === 0 ? S : (
    /** @type {Value[]} */
    l.slice(0, k).concat(S ?? [])
  ));
  for (var h = !r && y === null && s.dv !== null ? s.dv : [], d = 0; d < e; d++) {
    var u = (
      /** @type {Value[]} */
      a[d]
    );
    h[d] = _n(u), y !== null && (t & v) !== 0 && (h[d] !== u.wv || (u.f & (v | z)) === v) && (r = !0);
  }
  h.length !== e && (h.length = e), !r && y !== null && (t & v) !== 0 && Bi(
    /** @type {Derived} */
    s,
    t
  );
  var f = r || Hi(s), p = Ai() && (s.f & H) !== 0, c = s.edges;
  if (f && c !== null) {
    if (S !== null) {
      s.edges = c = c.slice();
      for (u of S)
        Et.call(c, u) || (c.push(u), p && (u.reactions ??= []).push(s));
    }
  } else {
    if (c === l) {
      if (c !== null)
        for (d = k; d < c.length; d++) oe(s, c[d]);
      if (p && S !== null)
        for (u of S) (u.reactions ??= []).push(s);
    } else {
      var _ = new Set(a);
      for (
        u of
        /** @type {Value[]} */
        c
      )
        _.delete(u) || oe(s, u);
      if (p)
        for (u of _) (u.reactions ??= []).push(s);
    }
    s.edges = a;
  }
  if (r) {
    var A = (
      /** @type {Batch} */
      O
    );
    (A.records ??= /* @__PURE__ */ new Map()).set(
      s,
      (t & v) !== 0 ? {
        deps: a,
        dv: h,
        v: i,
        e: n,
        wv: gn(
          /** @type {Derived} */
          s,
          A,
          i,
          n
        ),
        ac: R
      } : { deps: a, dv: h, ac: R }
    );
  } else
    s.deps = a, s.dv = h, (s.ac || R) && Zi(s), (t & v) !== 0 && (Ni(
      /** @type {Derived} */
      s,
      i,
      n
    ), O?.records?.delete(s));
}
function Bi(s, t) {
  var e = s.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(e === null || e.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & W) !== 0)
  ) {
    for (var i, n = s.ac, r = n !== null && g !== null && g.is_fork && !n.signal.aborted, o = M; o !== null; o = o.next)
      o !== O && !o.records?.has(s) && // otherwise, the run's signal was aborted when the derived ran again, or is about to be (see `set_global_signal`)
      (n === null || r || Re(g, o)) && (i ??= {
        deps: s.deps,
        dv: e.slice(),
        v: s.v,
        wv: s.wv,
        e: (t & F) !== 0
      }, (o.records ??= /* @__PURE__ */ new Map()).set(s, i));
    r && i !== void 0 && (i.ac = n, s.ac = null);
  }
}
function _n(s) {
  if (y === null) return s.wv;
  if ((s.f & v) !== 0) {
    var t = (
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      V
    );
    return t.get(
      /** @type {Derived} */
      s
    )?.wv ?? -1;
  }
  return (y.get(s) ?? s).wv;
}
function gn(s, t, e, i) {
  if (!i) {
    var n = (
      /** @type {DerivedRecord | undefined} */
      t.get_record(s)
    );
    if (n !== void 0 && !n.e && s.equals.call(n, e))
      return n.wv;
    if ((s.f & F) === 0 && s.equals(e)) return s.wv;
  }
  return De();
}
function $i(s, t) {
  if (s.deps = t.deps, s.dv = (s.f & v) !== 0 ? t.dv.slice() : t.dv, (s.f & v) !== 0) {
    var e = (
      /** @type {Derived} */
      s
    );
    e.v = t.v, e.wv = /** @type {number} */
    t.wv, e.f = (t.e ? e.f | F : e.f & ~F) & ~W, Bt(e);
  }
  at(s.ac), s.ac = t.ac ?? null, t.ac = null;
}
function Hi(s) {
  for (var t = M; t !== null; t = t.next)
    if (t.records?.has(s)) return !0;
  return !1;
}
function yn(s) {
  var t = s.edges, e = s.deps;
  if (!(t === e || Hi(s))) {
    for (
      var i of
      /** @type {Value[]} */
      t
    )
      (e === null || !Et.call(e, i)) && oe(s, i);
    s.edges = e;
  }
}
function Wi(s, t) {
  var e = s.reactions ??= [];
  Et.call(e, t) || e.push(t);
}
function oe(s, t) {
  let e = t.reactions;
  if (e !== null) {
    var i = ns.call(e, s);
    if (i !== -1) {
      var n = e.length - 1;
      n === 0 ? e = t.reactions = null : (e[i] = e[n], e.pop());
    }
  }
  if (e === null && (t.f & v) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (S === null || !Et.call(S, t))) {
    var r = (
      /** @type {Derived} */
      t
    );
    if ((r.f & H) !== 0 && (r.f ^= H, V?.delete(r)), r.v !== L && Bt(r), ke(r)) {
      D(r, x), r.dv = null;
      for (var o = M; o !== null; o = o.next) o.records?.delete(r);
      V?.delete(r);
    }
    Ns(r), Ze(r);
  }
}
function Ze(s) {
  var t = s.edges;
  if (t !== null)
    for (var e = 0; e < t.length; e++)
      oe(s, t[e]);
}
function xt(s) {
  var t = s.f;
  if ((t & E) === 0) {
    D(s, z);
    var e = w;
    w = s;
    try {
      (t & (G | cs)) !== 0 ? hn(s) : ze(s), Li(s);
      var i = Fi(s);
      s.teardown = typeof i == "function" ? i : null, s.wv = Zt;
      var n;
    } finally {
      w = e;
    }
  }
}
function rt(s) {
  var t = s.f, e = (t & v) !== 0, i = null;
  if (m !== null && !q) {
    var n = w !== null && (w.f & E) !== 0;
    if (!n && (X === null || !X.has(s))) {
      var r = m.deps;
      if ((m.f & Rt) !== 0)
        s.rv < mt && (s.rv = mt, S === null && r !== null && r[k] === s ? k++ : S === null ? S = [s] : S.push(s));
      else {
        i = m;
        var o = m.edges;
        (o === null || !Et.call(o, s)) && (m.edges = o === null ? [s] : [...o, s]), Wi(s, m);
      }
    }
  }
  if (Q) {
    var l = qi(s);
    if (l !== void 0) {
      if (l.e) throw l.v;
      return l.v;
    }
  }
  var a;
  if (e) {
    var h = (
      /** @type {Derived} */
      s
    ), d = (h.f & H) === 0 && !q && m !== null && (m.f & H) !== 0, u = (h.f & yt) === 0;
    d && (h.f |= H), y !== null ? a = Ce(h) : de(h), d && !u && (yi(h), Vi(h));
  } else y !== null && (a = y.get(s));
  if (i !== null && wn(i, s, a === void 0 ? s.wv : a.wv), a !== void 0 && a !== s) {
    if (a.e) throw a.v;
    return a.v;
  }
  if ((s.f & F) !== 0)
    throw s.v;
  return s.v;
}
function wn(s, t, e) {
  var i = Ri(s), n = i.deps;
  i.dv !== null && (n === null || !Et.call(n, t)) && (i.deps = n === null ? [t] : [...n, t], i.dv.push(e));
}
function Vi(s) {
  if (s.f |= H, s.edges !== null)
    for (const t of s.edges)
      Wi(t, s), (t.f & v) !== 0 && (t.f & H) === 0 && (yi(
        /** @type {Derived} */
        t
      ), Vi(
        /** @type {Derived} */
        t
      ));
}
function qi(s) {
  var t = s.wv > Oe ? void 0 : b?.reverted_values.get(s);
  if ((s.f & v) === 0) return t;
  var e = (
    /** @type {Derived} */
    s
  ), i = (b ?? ee()).derived_cache, n = i.get(e);
  if (n !== void 0) return n;
  var r = t ?? y?.get(e), o = r === void 0 ? (e.f & W) !== 0 : r.assigned, l = r === void 0 && !o ? e.dv : null, a = e.deps ?? [], h = o || l !== null, d = l?.length ?? a.length;
  r ??= {
    v: e.v,
    wv: e.wv,
    e: (e.f & F) !== 0,
    assigned: (e.f & W) !== 0
  };
  for (var u = 0; h && u < d; u++) {
    var f = Ui(a[u]);
    h = l === null ? f <= r.wv : f === l[u];
  }
  return h ? n = r : (he(e), n = Di, r.wv < n.wv && !r.e && !n.e && e.equals.call(r, n.v) && (n.wv = r.wv)), i.set(e, n), n;
}
function Ui(s) {
  return (qi(s) ?? y?.get(s) ?? s).wv;
}
function Fe(s) {
  var t = q;
  try {
    return q = !0, s();
  } finally {
    q = t;
  }
}
const Sn = ["touchstart", "touchmove"];
function Pn(s) {
  return Sn.includes(s);
}
const qt = /* @__PURE__ */ Symbol("events"), jt = /* @__PURE__ */ Symbol("propagation stopped at"), bn = /* @__PURE__ */ new Set(), je = /* @__PURE__ */ new Set();
function xn(s, t, e, i = {}) {
  function n(...r) {
    var o = (
      /** @type {Event} */
      r[0]
    );
    if (i.capture || xe.call(t, o), i.capture || o[jt] !== t)
      return Oi(() => e?.call(this, o));
  }
  return s.startsWith("pointer") || s.startsWith("touch") || s === "wheel" ? (n.__removed = !1, tt(() => {
    n.__removed || Ge(t, s, n, i);
  })) : Ge(t, s, n, i), n;
}
function Qe(s, t, e, i, n) {
  var r = { capture: i, passive: n }, o = xn(s, t, e, r);
  // if there's a renderer we will never add to body, window or document.
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && nn(() => {
    o.__removed = !0, Js(t, s, o, r);
  });
}
const Ut = /* @__PURE__ */ new Map();
function En(s) {
  var t = /* @__PURE__ */ new Set(), e = (i) => {
    for (var n = 0; n < i.length; n++) {
      var r = i[n];
      if (!t.has(r)) {
        t.add(r);
        var o = Pn(r);
        for (const h of [s, document]) {
          var l = Ut.get(h);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Ut.set(h, l));
          var a = l.get(r);
          a === void 0 ? (h.addEventListener(r, xe, { passive: o }), l.set(r, 1)) : l.set(r, a + 1);
        }
      }
    }
  };
  return e(rs(bn)), je.add(e), () => {
    for (var i of t)
      for (const o of [s, document]) {
        var n = (
          /** @type {Map<string, number>} */
          Ut.get(o)
        ), r = (
          /** @type {number} */
          n.get(i)
        );
        --r == 0 ? (o.removeEventListener(i, xe), n.delete(i), n.size === 0 && Ut.delete(o)) : n.set(i, r);
      }
    je.delete(e);
  };
}
let _e = null, ge = !1;
function xe(s) {
  var t = this, e = s.cancelBubble;
  if (!(e && s[jt] === t)) {
    e || delete s[jt];
    var i = (
      /** @type {Node} */
      t.ownerDocument
    ), n = s.type, r = s.composedPath?.() || [], o = (
      /** @type {null | Element} */
      r[0] || s.target
    );
    _e = s, ge || (ge = !0, setTimeout(() => {
      ge = !1, _e = null;
    }));
    var l = 0, a = _e === s && s[qt];
    if (a) {
      var h = r.indexOf(a);
      if (h !== -1 && (t === document || t === /** @type {any} */
      window)) {
        s[qt] = t;
        return;
      }
      var d = r.indexOf(t);
      if (d === -1)
        return;
      h <= d && (l = h);
    }
    if (o = /** @type {Element} */
    r[l] || s.target, o !== t) {
      di(s, "currentTarget", {
        configurable: !0,
        get() {
          return o || i;
        }
      });
      var u = m, f = w;
      j(null), lt(null);
      try {
        for (var p, c = []; o !== null && o !== t; ) {
          try {
            var _ = o[qt]?.[n];
            _ != null && (!/** @type {any} */
            o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            s.target === o) && _.call(o, s);
          } catch (A) {
            p ? c.push(A) : p = A;
          }
          if (s.cancelBubble) {
            e || (s[jt] = t);
            break;
          }
          l++, o = l < r.length ? (
            /** @type {Element} */
            r[l]
          ) : null;
        }
        if (p) {
          for (let A of c)
            queueMicrotask(() => {
              throw A;
            });
          throw p;
        }
      } finally {
        s[qt] = t, delete s.currentTarget, j(u), lt(f);
      }
    }
  }
}
function In(s) {
  let t = 0, e = Le(0), i;
  return () => {
    Ai() && (rt(e), ln(() => (t === 0 && (i = Fe(() => s(() => Ve(e)))), t += 1, () => {
      tt(() => {
        t -= 1, t === 0 && (i?.(), i = void 0, Ve(e));
      });
    })));
  };
}
var An = Jt | Nt;
function Cn(s, t, e, i) {
  new Ln(s, t, e, i);
}
class Ln {
  /** @type {Boundary | null} */
  parent;
  is_pending = !1;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #r;
  /** @type {TemplateNode | null} */
  #w = null;
  /** @type {BoundaryProps} */
  #e;
  /** @type {((anchor: Node) => void)} */
  #d;
  /** @type {Effect} */
  #t;
  /** @type {Effect | null} */
  #i = null;
  /** @type {Effect | null} */
  #s = null;
  /** @type {Effect | null} */
  #n = null;
  /** @type {DocumentFragment | null} */
  #o = null;
  #f = 0;
  #u = !1;
  /**
   * User effects created inside this boundary. They will run when the boundary is revealed
   * @type {Effect[]}
   */
  #p = [];
  /**
   * Async effects that are currently in flight, grouped by the batch that started them.
   * A speculative fork's work must not hold up the real world's boundary.
   * @type {Map<Batch, Map<Effect, number>>}
   */
  #l = /* @__PURE__ */ new Map();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #c = null;
  #S = In(() => (this.#c = Le(this.#f), () => {
    this.#c = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, e, i, n) {
    this.#r = t, this.#e = e, this.#d = (r) => {
      var o = (
        /** @type {Effect} */
        w
      );
      o.b = this, o.f |= ft, i(r);
    }, this.parent = /** @type {Effect} */
    w.b, this.transform_error = n ?? this.parent?.transform_error ?? ((r) => r), this.#t = an(() => {
      this.#h();
    }, An);
  }
  #P() {
    try {
      this.#i = ut(() => this.#d(this.#r));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #b(t) {
    const e = this.#e.failed, { reset: i, invoke_onerror: n } = this.#g(t);
    tt(n), e && (this.#n = ut(() => {
      e(
        this.#r,
        () => t,
        () => i
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #g(t) {
    var e = !1, i = !1;
    const n = () => {
      if (!this.#a()) {
        if (e) {
          Ps();
          return;
        }
        e = !0, i && zs(), this.#n !== null && Xt(this.#n, () => {
          this.#n = null;
        }), this.#v(() => {
          this.#h();
        });
      }
    };
    return { reset: n, invoke_onerror: () => {
      if (!this.#a())
        try {
          i = !0, this.#e.onerror?.(t, n), i = !1;
        } catch (o) {
          nt(o, this.#t && this.#t.parent);
        }
    } };
  }
  #a() {
    return (this.#t.f & (E | Qt)) !== 0;
  }
  #m() {
    const t = this.#e.pending;
    t && (this.is_pending = !0, this.#s = ut(() => t(this.#r)), tt(() => {
      if (!this.#a()) {
        var e = this.#o = qe(), i = Ei();
        Te(e, i), this.#i = this.#v(() => {
          try {
            return ut(() => this.#d(i));
          } catch (n) {
            try {
              this.error(n);
            } catch (r) {
              nt(r, this.#t.parent);
            }
            return null;
          }
        }), this.#i !== null && this.#l.size === 0 && (this.is_pending = !1, Ue(this.#r, e), this.#o = null, Xt(
          /** @type {Effect} */
          this.#s,
          () => {
            this.#s = null;
          }
        ));
      }
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#f = 0, this.#i = ut(() => {
        this.#d(this.#r);
      }), this.#l.size === 0)
        this.is_pending = !1;
      else {
        const e = this.#e.pending;
        if (e) {
          var t = this.#o = qe();
          un(this.#i, t), this.#s = ut(() => e(this.#r));
        }
      }
    } catch (e) {
      this.error(e);
    }
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    this.#p.push(t);
  }
  has_pending_snippet() {
    return !!this.#e.pending;
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #v(t) {
    var e = w, i = m, n = I;
    lt(this.#t), j(this.#t), te(this.#t.ctx);
    try {
      return ot.ensure(), t();
    } finally {
      lt(e), j(i), te(n);
    }
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    if (t.is_fork && this.#l.size > 0)
      return !1;
    for (const [e, i] of this.#l)
      if (!e.is_fork) {
        for (const n of i.keys())
          if (t.is_blocked_by(n, this.#i))
            return !1;
      }
    return !0;
  }
  /**
   * @param {Effect[]} effects
   */
  reveal(t) {
    this.is_pending = !1;
    for (const e of this.#p)
      D(e, x), t.push(e);
    this.#p.length = 0, this.#s && Xt(this.#s, () => {
      this.#s = null;
    }), this.#o && (Ue(this.#r, this.#o), this.#o = null);
  }
  /**
   * @param {Effect} effect
   * @param {Batch} batch
   */
  increment(t, e) {
    var i = this.#l.get(e);
    i === void 0 && this.#l.set(e, i = /* @__PURE__ */ new Map());
    var n = i.get(t) ?? 0;
    i.set(t, n + 1);
  }
  /**
   * @param {Effect} effect
   * @param {Batch} batch
   */
  decrement(t, e) {
    var i = (
      /** @type {Map<Effect, number>} */
      this.#l.get(e)
    ), n = (
      /** @type {number} */
      i.get(t)
    );
    n === 1 ? (i.delete(t), i.size === 0 && this.#l.delete(e), tt(() => {
      this.is_pending && !this.#a() && ot.ensure().schedule(this.#t, T);
    })) : i.set(t, n - 1);
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(t) {
    this.#f += t, !(!this.#c || this.#u) && (this.#u = !0, tt(() => {
      this.#u = !1, this.#c && bi(this.#c, this.#f);
    }));
  }
  get_effect_pending() {
    return this.#S(), rt(
      /** @type {Source<number>} */
      this.#c
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (t === fi || !this.#e.onerror && !this.#e.failed)
      throw t;
    g?.is_fork ? (this.#i && g.skip_effect(this.#i), this.#s && g.skip_effect(this.#s), this.#n && g.skip_effect(this.#n), g.oncommit(() => {
      this.#a() || this.#_(t);
    })) : this.#_(t);
  }
  /**
   * @param {unknown} error
   */
  #_(t) {
    this.#i && (Y(this.#i), this.#i = null), this.#s && (Y(this.#s), this.#s = null), this.#n && (Y(this.#n), this.#n = null);
    let e = this.#e.failed;
    const i = (n) => {
      if (this.#a()) return;
      const { reset: r, invoke_onerror: o } = this.#g(n);
      o(), e && !this.#a() && (this.#n = this.#v(() => {
        try {
          return ut(() => {
            var l = (
              /** @type {Effect} */
              w
            );
            l.b = this, l.f |= ft, e(
              this.#r,
              () => n,
              () => r
            );
          });
        } catch (l) {
          return nt(
            l,
            /** @type {Effect} */
            this.#t.parent
          ), null;
        }
      }));
    };
    tt(() => {
      if (!this.#a()) {
        var n;
        try {
          n = this.transform_error(t);
        } catch (r) {
          nt(r, this.#t && this.#t.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof /** @type {any} */
        n.then == "function" ? n.then(
          i,
          /** @param {unknown} e */
          (r) => nt(r, this.#t && this.#t.parent)
        ) : i(n);
      }
    });
  }
}
function Gi(s, t) {
  return Tn(s, t);
}
function Tn(s, t) {
  return zn(s, t);
}
function zn(s, { target: t, anchor: e, props: i = {}, events: n, context: r, intro: o = !0, transformError: l, renderer: a }) {
  var h = void 0, d = on(() => {
    var u = e ?? /** @type {Text} */
    Te(
      /** @type {Node} */
      t,
      Ei()
    );
    Cn(
      /** @type {TemplateNode} */
      u,
      {
        pending: () => {
        }
      },
      (p) => {
        mi({});
        var c = (
          /** @type {ComponentContext} */
          I
        );
        r && (c.c = r), n && (i.$$events = n), h = s(p, i) || _i(), vi();
      },
      l
    );
    var f = a ? null : En(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (f?.(), u !== e) {
        var p = Xs(
          /** @type {Node} */
          u
        );
        p && Qs(
          p,
          /** @type {ChildNode} */
          u
        );
      }
    };
  });
  return On.set(h, d), h;
}
let On = /* @__PURE__ */ new WeakMap();
function Dn(s, t, e, i) {
  var n = (
    /** @type {V} */
    i
  ), r = !0, o = () => (r && (r = !1, n = /** @type {V} */
  i), n);
  s[t];
  var l;
  l = () => {
    var u = (
      /** @type {V} */
      s[t]
    );
    return u === void 0 ? o() : (r = !0, u);
  };
  var a = !1, h = /* @__PURE__ */ Zs(() => (a = !1, l())), d = (
    /** @type {Effect} */
    w
  );
  return (
    /** @type {() => V} */
    (function(u, f) {
      if (arguments.length > 0) {
        const p = f ? rt(h) : u;
        return Pi(h, p), a = !0, n !== void 0 && (n = p), u;
      }
      return Q && a || (d.f & E) !== 0 ? h.v : rt(h);
    })
  );
}
function Mn(s) {
  I === null && bs(), le && I.l !== null ? Rn(I).m.push(s) : rn(() => {
    const t = Fe(s);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Rn(s) {
  var t = (
    /** @type {ComponentContextLegacy} */
    s.l
  );
  return t.u ??= { a: [], b: [], m: [] };
}
Ys();
const kn = "5";
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(kn);
Ds();
function Zn(s) {
}
function Fn(s, t) {
  mi(t, !0);
  let e = Dn(t, "header");
  function i() {
    const n = window.scrollY > 0 ? "solid" : "transparent";
    e().dataset.state !== n && (e().dataset.state = n);
  }
  Mn(i), Qe("scroll", se, i), Qe("pageshow", se, i), vi();
}
function Z(s, t, e) {
  const i = document.createElement(t);
  return s && (i.className = s), e && e.appendChild(i), i;
}
function P(s, t) {
  return s.x = t.x, s.y = t.y, t.id !== void 0 && (s.id = t.id), s;
}
function Ki(s) {
  s.x = Math.round(s.x), s.y = Math.round(s.y);
}
function Ee(s, t) {
  const e = Math.abs(s.x - t.x), i = Math.abs(s.y - t.y);
  return Math.sqrt(e * e + i * i);
}
function Mt(s, t) {
  return s.x === t.x && s.y === t.y;
}
function $t(s, t, e) {
  return Math.min(Math.max(s, t), e);
}
function Ft(s, t, e) {
  let i = `translate3d(${s}px,${t || 0}px,0)`;
  return e !== void 0 && (i += ` scale3d(${e},${e},1)`), i;
}
function vt(s, t, e, i) {
  s.style.transform = Ft(t, e, i);
}
const Nn = "cubic-bezier(.4,0,.22,1)";
function Yi(s, t, e, i) {
  s.style.transition = t ? `${t} ${e}ms ${i || Nn}` : "none";
}
function Ie(s, t, e) {
  s.style.width = typeof t == "number" ? `${t}px` : t, s.style.height = typeof e == "number" ? `${e}px` : e;
}
function Bn(s) {
  Yi(s);
}
function $n(s) {
  return "decode" in s ? s.decode().catch(() => {
  }) : s.complete ? Promise.resolve(s) : new Promise((t, e) => {
    s.onload = () => t(s), s.onerror = e;
  });
}
const N = {
  IDLE: "idle",
  LOADING: "loading",
  LOADED: "loaded",
  ERROR: "error"
};
function Hn(s) {
  return "button" in s && s.button === 1 || s.ctrlKey || s.metaKey || s.altKey || s.shiftKey;
}
function Wn(s, t, e = document) {
  let i = [];
  if (s instanceof Element)
    i = [s];
  else if (s instanceof NodeList || Array.isArray(s))
    i = Array.from(s);
  else {
    const n = typeof s == "string" ? s : t;
    n && (i = Array.from(e.querySelectorAll(n)));
  }
  return i;
}
function Je() {
  return !!(navigator.vendor && navigator.vendor.match(/apple/i));
}
let Xi = !1;
try {
  window.addEventListener("test", null, Object.defineProperty({}, "passive", {
    get: () => {
      Xi = !0;
    }
  }));
} catch {
}
class Vn {
  constructor() {
    this._pool = [];
  }
  /**
   * Adds event listeners
   *
   * @param {PoolItem['target']} target
   * @param {PoolItem['type']} type Can be multiple, separated by space.
   * @param {PoolItem['listener']} listener
   * @param {PoolItem['passive']} [passive]
   */
  add(t, e, i, n) {
    this._toggleListener(t, e, i, n);
  }
  /**
   * Removes event listeners
   *
   * @param {PoolItem['target']} target
   * @param {PoolItem['type']} type
   * @param {PoolItem['listener']} listener
   * @param {PoolItem['passive']} [passive]
   */
  remove(t, e, i, n) {
    this._toggleListener(t, e, i, n, !0);
  }
  /**
   * Removes all bound events
   */
  removeAll() {
    this._pool.forEach((t) => {
      this._toggleListener(t.target, t.type, t.listener, t.passive, !0, !0);
    }), this._pool = [];
  }
  /**
   * Adds or removes event
   *
   * @private
   * @param {PoolItem['target']} target
   * @param {PoolItem['type']} type
   * @param {PoolItem['listener']} listener
   * @param {PoolItem['passive']} [passive]
   * @param {boolean} [unbind] Whether the event should be added or removed
   * @param {boolean} [skipPool] Whether events pool should be skipped
   */
  _toggleListener(t, e, i, n, r, o) {
    if (!t)
      return;
    const l = r ? "removeEventListener" : "addEventListener";
    e.split(" ").forEach((h) => {
      if (h) {
        o || (r ? this._pool = this._pool.filter((u) => u.type !== h || u.listener !== i || u.target !== t) : this._pool.push({
          target: t,
          type: h,
          listener: i,
          passive: n
        }));
        const d = Xi ? {
          passive: n || !1
        } : !1;
        t[l](h, i, d);
      }
    });
  }
}
function ji(s, t) {
  if (s.getViewportSizeFn) {
    const e = s.getViewportSizeFn(s, t);
    if (e)
      return e;
  }
  return {
    x: document.documentElement.clientWidth,
    // TODO: height on mobile is very incosistent due to toolbar
    // find a way to improve this
    //
    // document.documentElement.clientHeight - doesn't seem to work well
    y: window.innerHeight
  };
}
function Lt(s, t, e, i, n) {
  let r = 0;
  if (t.paddingFn)
    r = t.paddingFn(e, i, n)[s];
  else if (t.padding)
    r = t.padding[s];
  else {
    const o = "padding" + s[0].toUpperCase() + s.slice(1);
    t[o] && (r = t[o]);
  }
  return Number(r) || 0;
}
function Qi(s, t, e, i) {
  return {
    x: t.x - Lt("left", s, t, e, i) - Lt("right", s, t, e, i),
    y: t.y - Lt("top", s, t, e, i) - Lt("bottom", s, t, e, i)
  };
}
class qn {
  /**
   * @param {Slide} slide
   */
  constructor(t) {
    this.slide = t, this.currZoomLevel = 1, this.center = /** @type {Point} */
    {
      x: 0,
      y: 0
    }, this.max = /** @type {Point} */
    {
      x: 0,
      y: 0
    }, this.min = /** @type {Point} */
    {
      x: 0,
      y: 0
    };
  }
  /**
   * _getItemBounds
   *
   * @param {number} currZoomLevel
   */
  update(t) {
    this.currZoomLevel = t, this.slide.width ? (this._updateAxis("x"), this._updateAxis("y"), this.slide.pswp.dispatch("calcBounds", {
      slide: this.slide
    })) : this.reset();
  }
  /**
   * _calculateItemBoundsForAxis
   *
   * @param {Axis} axis
   */
  _updateAxis(t) {
    const {
      pswp: e
    } = this.slide, i = this.slide[t === "x" ? "width" : "height"] * this.currZoomLevel, r = Lt(t === "x" ? "left" : "top", e.options, e.viewportSize, this.slide.data, this.slide.index), o = this.slide.panAreaSize[t];
    this.center[t] = Math.round((o - i) / 2) + r, this.max[t] = i > o ? Math.round(o - i) + r : this.center[t], this.min[t] = i > o ? r : this.center[t];
  }
  // _getZeroBounds
  reset() {
    this.center.x = 0, this.center.y = 0, this.max.x = 0, this.max.y = 0, this.min.x = 0, this.min.y = 0;
  }
  /**
   * Correct pan position if it's beyond the bounds
   *
   * @param {Axis} axis x or y
   * @param {number} panOffset
   * @returns {number}
   */
  correctPan(t, e) {
    return $t(e, this.max[t], this.min[t]);
  }
}
const ti = 4e3;
let Ji = class {
  /**
   * @param {PhotoSwipeOptions} options PhotoSwipe options
   * @param {SlideData} itemData Slide data
   * @param {number} index Slide index
   * @param {PhotoSwipe} [pswp] PhotoSwipe instance, can be undefined if not initialized yet
   */
  constructor(t, e, i, n) {
    this.pswp = n, this.options = t, this.itemData = e, this.index = i, this.panAreaSize = null, this.elementSize = null, this.fit = 1, this.fill = 1, this.vFill = 1, this.initial = 1, this.secondary = 1, this.max = 1, this.min = 1;
  }
  /**
   * Calculate initial, secondary and maximum zoom level for the specified slide.
   *
   * It should be called when either image or viewport size changes.
   *
   * @param {number} maxWidth
   * @param {number} maxHeight
   * @param {Point} panAreaSize
   */
  update(t, e, i) {
    const n = {
      x: t,
      y: e
    };
    this.elementSize = n, this.panAreaSize = i;
    const r = i.x / n.x, o = i.y / n.y;
    this.fit = Math.min(1, r < o ? r : o), this.fill = Math.min(1, r > o ? r : o), this.vFill = Math.min(1, o), this.initial = this._getInitial(), this.secondary = this._getSecondary(), this.max = Math.max(this.initial, this.secondary, this._getMax()), this.min = Math.min(this.fit, this.initial, this.secondary), this.pswp && this.pswp.dispatch("zoomLevelsUpdate", {
      zoomLevels: this,
      slideData: this.itemData
    });
  }
  /**
   * Parses user-defined zoom option.
   *
   * @private
   * @param {'initial' | 'secondary' | 'max'} optionPrefix Zoom level option prefix (initial, secondary, max)
   * @returns { number | undefined }
   */
  _parseZoomLevelOption(t) {
    const e = (
      /** @type {'initialZoomLevel' | 'secondaryZoomLevel' | 'maxZoomLevel'} */
      t + "ZoomLevel"
    ), i = this.options[e];
    if (i)
      return typeof i == "function" ? i(this) : i === "fill" ? this.fill : i === "fit" ? this.fit : Number(i);
  }
  /**
   * Get zoom level to which image will be zoomed after double-tap gesture,
   * or when user clicks on zoom icon,
   * or mouse-click on image itself.
   * If you return 1 image will be zoomed to its original size.
   *
   * @private
   * @return {number}
   */
  _getSecondary() {
    let t = this._parseZoomLevelOption("secondary");
    return t || (t = Math.min(1, this.fit * 3), this.elementSize && t * this.elementSize.x > ti && (t = ti / this.elementSize.x), t);
  }
  /**
   * Get initial image zoom level.
   *
   * @private
   * @return {number}
   */
  _getInitial() {
    return this._parseZoomLevelOption("initial") || this.fit;
  }
  /**
   * Maximum zoom level when user zooms
   * via zoom/pinch gesture,
   * via cmd/ctrl-wheel or via trackpad.
   *
   * @private
   * @return {number}
   */
  _getMax() {
    return this._parseZoomLevelOption("max") || Math.max(1, this.fit * 4);
  }
};
class Un {
  /**
   * @param {SlideData} data
   * @param {number} index
   * @param {PhotoSwipe} pswp
   */
  constructor(t, e, i) {
    this.data = t, this.index = e, this.pswp = i, this.isActive = e === i.currIndex, this.currentResolution = 0, this.panAreaSize = {
      x: 0,
      y: 0
    }, this.pan = {
      x: 0,
      y: 0
    }, this.isFirstSlide = this.isActive && !i.opener.isOpen, this.zoomLevels = new Ji(i.options, t, e, i), this.pswp.dispatch("gettingData", {
      slide: this,
      data: this.data,
      index: e
    }), this.content = this.pswp.contentLoader.getContentBySlide(this), this.container = Z("pswp__zoom-wrap", "div"), this.holderElement = null, this.currZoomLevel = 1, this.width = this.content.width, this.height = this.content.height, this.heavyAppended = !1, this.bounds = new qn(this), this.prevDisplayedWidth = -1, this.prevDisplayedHeight = -1, this.pswp.dispatch("slideInit", {
      slide: this
    });
  }
  /**
   * If this slide is active/current/visible
   *
   * @param {boolean} isActive
   */
  setIsActive(t) {
    t && !this.isActive ? this.activate() : !t && this.isActive && this.deactivate();
  }
  /**
   * Appends slide content to DOM
   *
   * @param {HTMLElement} holderElement
   */
  append(t) {
    this.holderElement = t, this.container.style.transformOrigin = "0 0", this.data && (this.calculateSize(), this.load(), this.updateContentSize(), this.appendHeavy(), this.holderElement.appendChild(this.container), this.zoomAndPanToInitial(), this.pswp.dispatch("firstZoomPan", {
      slide: this
    }), this.applyCurrentZoomPan(), this.pswp.dispatch("afterSetContent", {
      slide: this
    }), this.isActive && this.activate());
  }
  load() {
    this.content.load(!1), this.pswp.dispatch("slideLoad", {
      slide: this
    });
  }
  /**
   * Append "heavy" DOM elements
   *
   * This may depend on a type of slide,
   * but generally these are large images.
   */
  appendHeavy() {
    const {
      pswp: t
    } = this;
    this.heavyAppended || !t.opener.isOpen || t.mainScroll.isShifted() || !this.isActive && !1 || this.pswp.dispatch("appendHeavy", {
      slide: this
    }).defaultPrevented || (this.heavyAppended = !0, this.content.append(), this.pswp.dispatch("appendHeavyContent", {
      slide: this
    }));
  }
  /**
   * Triggered when this slide is active (selected).
   *
   * If it's part of opening/closing transition -
   * activate() will trigger after the transition is ended.
   */
  activate() {
    this.isActive = !0, this.appendHeavy(), this.content.activate(), this.pswp.dispatch("slideActivate", {
      slide: this
    });
  }
  /**
   * Triggered when this slide becomes inactive.
   *
   * Slide can become inactive only after it was active.
   */
  deactivate() {
    this.isActive = !1, this.content.deactivate(), this.currZoomLevel !== this.zoomLevels.initial && this.calculateSize(), this.currentResolution = 0, this.zoomAndPanToInitial(), this.applyCurrentZoomPan(), this.updateContentSize(), this.pswp.dispatch("slideDeactivate", {
      slide: this
    });
  }
  /**
   * The slide should destroy itself, it will never be used again.
   * (unbind all events and destroy internal components)
   */
  destroy() {
    this.content.hasSlide = !1, this.content.remove(), this.container.remove(), this.pswp.dispatch("slideDestroy", {
      slide: this
    });
  }
  resize() {
    this.currZoomLevel === this.zoomLevels.initial || !this.isActive ? (this.calculateSize(), this.currentResolution = 0, this.zoomAndPanToInitial(), this.applyCurrentZoomPan(), this.updateContentSize()) : (this.calculateSize(), this.bounds.update(this.currZoomLevel), this.panTo(this.pan.x, this.pan.y));
  }
  /**
   * Apply size to current slide content,
   * based on the current resolution and scale.
   *
   * @param {boolean} [force] if size should be updated even if dimensions weren't changed
   */
  updateContentSize(t) {
    const e = this.currentResolution || this.zoomLevels.initial;
    if (!e)
      return;
    const i = Math.round(this.width * e) || this.pswp.viewportSize.x, n = Math.round(this.height * e) || this.pswp.viewportSize.y;
    !this.sizeChanged(i, n) && !t || this.content.setDisplayedSize(i, n);
  }
  /**
   * @param {number} width
   * @param {number} height
   */
  sizeChanged(t, e) {
    return t !== this.prevDisplayedWidth || e !== this.prevDisplayedHeight ? (this.prevDisplayedWidth = t, this.prevDisplayedHeight = e, !0) : !1;
  }
  /** @returns {HTMLImageElement | HTMLDivElement | null | undefined} */
  getPlaceholderElement() {
    var t;
    return (t = this.content.placeholder) === null || t === void 0 ? void 0 : t.element;
  }
  /**
   * Zoom current slide image to...
   *
   * @param {number} destZoomLevel Destination zoom level.
   * @param {Point} [centerPoint]
   * Transform origin center point, or false if viewport center should be used.
   * @param {number | false} [transitionDuration] Transition duration, may be set to 0.
   * @param {boolean} [ignoreBounds] Minimum and maximum zoom levels will be ignored.
   */
  zoomTo(t, e, i, n) {
    const {
      pswp: r
    } = this;
    if (!this.isZoomable() || r.mainScroll.isShifted())
      return;
    r.dispatch("beforeZoomTo", {
      destZoomLevel: t,
      centerPoint: e,
      transitionDuration: i
    }), r.animations.stopAllPan();
    const o = this.currZoomLevel;
    n || (t = $t(t, this.zoomLevels.min, this.zoomLevels.max)), this.setZoomLevel(t), this.pan.x = this.calculateZoomToPanOffset("x", e, o), this.pan.y = this.calculateZoomToPanOffset("y", e, o), Ki(this.pan);
    const l = () => {
      this._setResolution(t), this.applyCurrentZoomPan();
    };
    i ? r.animations.startTransition({
      isPan: !0,
      name: "zoomTo",
      target: this.container,
      transform: this.getCurrentTransform(),
      onComplete: l,
      duration: i,
      easing: r.options.easing
    }) : l();
  }
  /**
   * @param {Point} [centerPoint]
   */
  toggleZoom(t) {
    this.zoomTo(this.currZoomLevel === this.zoomLevels.initial ? this.zoomLevels.secondary : this.zoomLevels.initial, t, this.pswp.options.zoomAnimationDuration);
  }
  /**
   * Updates zoom level property and recalculates new pan bounds,
   * unlike zoomTo it does not apply transform (use applyCurrentZoomPan)
   *
   * @param {number} currZoomLevel
   */
  setZoomLevel(t) {
    this.currZoomLevel = t, this.bounds.update(this.currZoomLevel);
  }
  /**
   * Get pan position after zoom at a given `point`.
   *
   * Always call setZoomLevel(newZoomLevel) beforehand to recalculate
   * pan bounds according to the new zoom level.
   *
   * @param {'x' | 'y'} axis
   * @param {Point} [point]
   * point based on which zoom is performed, usually refers to the current mouse position,
   * if false - viewport center will be used.
   * @param {number} [prevZoomLevel] Zoom level before new zoom was applied.
   * @returns {number}
   */
  calculateZoomToPanOffset(t, e, i) {
    if (this.bounds.max[t] - this.bounds.min[t] === 0)
      return this.bounds.center[t];
    e || (e = this.pswp.getViewportCenterPoint()), i || (i = this.zoomLevels.initial);
    const r = this.currZoomLevel / i;
    return this.bounds.correctPan(t, (this.pan[t] - e[t]) * r + e[t]);
  }
  /**
   * Apply pan and keep it within bounds.
   *
   * @param {number} panX
   * @param {number} panY
   */
  panTo(t, e) {
    this.pan.x = this.bounds.correctPan("x", t), this.pan.y = this.bounds.correctPan("y", e), this.applyCurrentZoomPan();
  }
  /**
   * If the slide in the current state can be panned by the user
   * @returns {boolean}
   */
  isPannable() {
    return !!this.width && this.currZoomLevel > this.zoomLevels.fit;
  }
  /**
   * If the slide can be zoomed
   * @returns {boolean}
   */
  isZoomable() {
    return !!this.width && this.content.isZoomable();
  }
  /**
   * Apply transform and scale based on
   * the current pan position (this.pan) and zoom level (this.currZoomLevel)
   */
  applyCurrentZoomPan() {
    this._applyZoomTransform(this.pan.x, this.pan.y, this.currZoomLevel), this === this.pswp.currSlide && this.pswp.dispatch("zoomPanUpdate", {
      slide: this
    });
  }
  zoomAndPanToInitial() {
    this.currZoomLevel = this.zoomLevels.initial, this.bounds.update(this.currZoomLevel), P(this.pan, this.bounds.center), this.pswp.dispatch("initialZoomPan", {
      slide: this
    });
  }
  /**
   * Set translate and scale based on current resolution
   *
   * @param {number} x
   * @param {number} y
   * @param {number} zoom
   * @private
   */
  _applyZoomTransform(t, e, i) {
    i /= this.currentResolution || this.zoomLevels.initial, vt(this.container, t, e, i);
  }
  calculateSize() {
    const {
      pswp: t
    } = this;
    P(this.panAreaSize, Qi(t.options, t.viewportSize, this.data, this.index)), this.zoomLevels.update(this.width, this.height, this.panAreaSize), t.dispatch("calcSlideSize", {
      slide: this
    });
  }
  /** @returns {string} */
  getCurrentTransform() {
    const t = this.currZoomLevel / (this.currentResolution || this.zoomLevels.initial);
    return Ft(this.pan.x, this.pan.y, t);
  }
  /**
   * Set resolution and re-render the image.
   *
   * For example, if the real image size is 2000x1500,
   * and resolution is 0.5 - it will be rendered as 1000x750.
   *
   * Image with zoom level 2 and resolution 0.5 is
   * the same as image with zoom level 1 and resolution 1.
   *
   * Used to optimize animations and make
   * sure that browser renders image in the highest quality.
   * Also used by responsive images to load the correct one.
   *
   * @param {number} newResolution
   */
  _setResolution(t) {
    t !== this.currentResolution && (this.currentResolution = t, this.updateContentSize(), this.pswp.dispatch("resolutionChanged"));
  }
}
const Gn = 0.35, Kn = 0.6, ei = 0.4, ii = 0.5;
function Yn(s, t) {
  return s * t / (1 - t);
}
class Xn {
  /**
   * @param {Gestures} gestures
   */
  constructor(t) {
    this.gestures = t, this.pswp = t.pswp, this.startPan = {
      x: 0,
      y: 0
    };
  }
  start() {
    this.pswp.currSlide && P(this.startPan, this.pswp.currSlide.pan), this.pswp.animations.stopAll();
  }
  change() {
    const {
      p1: t,
      prevP1: e,
      dragAxis: i
    } = this.gestures, {
      currSlide: n
    } = this.pswp;
    if (i === "y" && this.pswp.options.closeOnVerticalDrag && n && n.currZoomLevel <= n.zoomLevels.fit && !this.gestures.isMultitouch) {
      const r = n.pan.y + (t.y - e.y);
      if (!this.pswp.dispatch("verticalDrag", {
        panY: r
      }).defaultPrevented) {
        this._setPanWithFriction("y", r, Kn);
        const o = 1 - Math.abs(this._getVerticalDragRatio(n.pan.y));
        this.pswp.applyBgOpacity(o), n.applyCurrentZoomPan();
      }
    } else
      this._panOrMoveMainScroll("x") || (this._panOrMoveMainScroll("y"), n && (Ki(n.pan), n.applyCurrentZoomPan()));
  }
  end() {
    const {
      velocity: t
    } = this.gestures, {
      mainScroll: e,
      currSlide: i
    } = this.pswp;
    let n = 0;
    if (this.pswp.animations.stopAll(), e.isShifted()) {
      const o = (e.x - e.getCurrSlideX()) / this.pswp.viewportSize.x;
      t.x < -ii && o < 0 || t.x < 0.1 && o < -0.5 ? (n = 1, t.x = Math.min(t.x, 0)) : (t.x > ii && o > 0 || t.x > -0.1 && o > 0.5) && (n = -1, t.x = Math.max(t.x, 0)), e.moveIndexBy(n, !0, t.x);
    }
    i && i.currZoomLevel > i.zoomLevels.max || this.gestures.isMultitouch ? this.gestures.zoomLevels.correctZoomPan(!0) : (this._finishPanGestureForAxis("x"), this._finishPanGestureForAxis("y"));
  }
  /**
   * @private
   * @param {'x' | 'y'} axis
   */
  _finishPanGestureForAxis(t) {
    const {
      velocity: e
    } = this.gestures, {
      currSlide: i
    } = this.pswp;
    if (!i)
      return;
    const {
      pan: n,
      bounds: r
    } = i, o = n[t], l = this.pswp.bgOpacity < 1 && t === "y", h = o + Yn(e[t], 0.995);
    if (l) {
      const c = this._getVerticalDragRatio(o), _ = this._getVerticalDragRatio(h);
      if (c < 0 && _ < -ei || c > 0 && _ > ei) {
        this.pswp.close();
        return;
      }
    }
    const d = r.correctPan(t, h);
    if (o === d)
      return;
    const u = d === h ? 1 : 0.82, f = this.pswp.bgOpacity, p = d - o;
    this.pswp.animations.startSpring({
      name: "panGesture" + t,
      isPan: !0,
      start: o,
      end: d,
      velocity: e[t],
      dampingRatio: u,
      onUpdate: (c) => {
        if (l && this.pswp.bgOpacity < 1) {
          const _ = 1 - (d - c) / p;
          this.pswp.applyBgOpacity($t(f + (1 - f) * _, 0, 1));
        }
        n[t] = Math.floor(c), i.applyCurrentZoomPan();
      }
    });
  }
  /**
   * Update position of the main scroll,
   * or/and update pan position of the current slide.
   *
   * Should return true if it changes (or can change) main scroll.
   *
   * @private
   * @param {'x' | 'y'} axis
   * @returns {boolean}
   */
  _panOrMoveMainScroll(t) {
    const {
      p1: e,
      dragAxis: i,
      prevP1: n,
      isMultitouch: r
    } = this.gestures, {
      currSlide: o,
      mainScroll: l
    } = this.pswp, a = e[t] - n[t], h = l.x + a;
    if (!a || !o)
      return !1;
    if (t === "x" && !o.isPannable() && !r)
      return l.moveTo(h, !0), !0;
    const {
      bounds: d
    } = o, u = o.pan[t] + a;
    if (this.pswp.options.allowPanToNext && i === "x" && t === "x" && !r) {
      const f = l.getCurrSlideX(), p = l.x - f, c = a > 0, _ = !c;
      if (u > d.min[t] && c) {
        if (d.min[t] <= this.startPan[t])
          return l.moveTo(h, !0), !0;
        this._setPanWithFriction(t, u);
      } else if (u < d.max[t] && _) {
        if (this.startPan[t] <= d.max[t])
          return l.moveTo(h, !0), !0;
        this._setPanWithFriction(t, u);
      } else if (p !== 0) {
        if (p > 0)
          return l.moveTo(Math.max(h, f), !0), !0;
        if (p < 0)
          return l.moveTo(Math.min(h, f), !0), !0;
      } else
        this._setPanWithFriction(t, u);
    } else
      t === "y" ? !l.isShifted() && d.min.y !== d.max.y && this._setPanWithFriction(t, u) : this._setPanWithFriction(t, u);
    return !1;
  }
  // If we move above - the ratio is negative
  // If we move below the ratio is positive
  /**
   * Relation between pan Y position and third of viewport height.
   *
   * When we are at initial position (center bounds) - the ratio is 0,
   * if position is shifted upwards - the ratio is negative,
   * if position is shifted downwards - the ratio is positive.
   *
   * @private
   * @param {number} panY The current pan Y position.
   * @returns {number}
   */
  _getVerticalDragRatio(t) {
    var e, i;
    return (t - ((e = (i = this.pswp.currSlide) === null || i === void 0 ? void 0 : i.bounds.center.y) !== null && e !== void 0 ? e : 0)) / (this.pswp.viewportSize.y / 3);
  }
  /**
   * Set pan position of the current slide.
   * Apply friction if the position is beyond the pan bounds,
   * or if custom friction is defined.
   *
   * @private
   * @param {'x' | 'y'} axis
   * @param {number} potentialPan
   * @param {number} [customFriction] (0.1 - 1)
   */
  _setPanWithFriction(t, e, i) {
    const {
      currSlide: n
    } = this.pswp;
    if (!n)
      return;
    const {
      pan: r,
      bounds: o
    } = n;
    if (o.correctPan(t, e) !== e || i) {
      const a = Math.round(e - r[t]);
      r[t] += a * (i || Gn);
    } else
      r[t] = e;
  }
}
const jn = 0.05, Qn = 0.15;
function si(s, t, e) {
  return s.x = (t.x + e.x) / 2, s.y = (t.y + e.y) / 2, s;
}
class Jn {
  /**
   * @param {Gestures} gestures
   */
  constructor(t) {
    this.gestures = t, this._startPan = {
      x: 0,
      y: 0
    }, this._startZoomPoint = {
      x: 0,
      y: 0
    }, this._zoomPoint = {
      x: 0,
      y: 0
    }, this._wasOverFitZoomLevel = !1, this._startZoomLevel = 1;
  }
  start() {
    const {
      currSlide: t
    } = this.gestures.pswp;
    t && (this._startZoomLevel = t.currZoomLevel, P(this._startPan, t.pan)), this.gestures.pswp.animations.stopAllPan(), this._wasOverFitZoomLevel = !1;
  }
  change() {
    const {
      p1: t,
      startP1: e,
      p2: i,
      startP2: n,
      pswp: r
    } = this.gestures, {
      currSlide: o
    } = r;
    if (!o)
      return;
    const l = o.zoomLevels.min, a = o.zoomLevels.max;
    if (!o.isZoomable() || r.mainScroll.isShifted())
      return;
    si(this._startZoomPoint, e, n), si(this._zoomPoint, t, i);
    let h = 1 / Ee(e, n) * Ee(t, i) * this._startZoomLevel;
    if (h > o.zoomLevels.initial + o.zoomLevels.initial / 15 && (this._wasOverFitZoomLevel = !0), h < l)
      if (r.options.pinchToClose && !this._wasOverFitZoomLevel && this._startZoomLevel <= o.zoomLevels.initial) {
        const d = 1 - (l - h) / (l / 1.2);
        r.dispatch("pinchClose", {
          bgOpacity: d
        }).defaultPrevented || r.applyBgOpacity(d);
      } else
        h = l - (l - h) * Qn;
    else h > a && (h = a + (h - a) * jn);
    o.pan.x = this._calculatePanForZoomLevel("x", h), o.pan.y = this._calculatePanForZoomLevel("y", h), o.setZoomLevel(h), o.applyCurrentZoomPan();
  }
  end() {
    const {
      pswp: t
    } = this.gestures, {
      currSlide: e
    } = t;
    (!e || e.currZoomLevel < e.zoomLevels.initial) && !this._wasOverFitZoomLevel && t.options.pinchToClose ? t.close() : this.correctZoomPan();
  }
  /**
   * @private
   * @param {'x' | 'y'} axis
   * @param {number} currZoomLevel
   * @returns {number}
   */
  _calculatePanForZoomLevel(t, e) {
    const i = e / this._startZoomLevel;
    return this._zoomPoint[t] - (this._startZoomPoint[t] - this._startPan[t]) * i;
  }
  /**
   * Correct currZoomLevel and pan if they are
   * beyond minimum or maximum values.
   * With animation.
   *
   * @param {boolean} [ignoreGesture]
   * Wether gesture coordinates should be ignored when calculating destination pan position.
   */
  correctZoomPan(t) {
    const {
      pswp: e
    } = this.gestures, {
      currSlide: i
    } = e;
    if (!(i != null && i.isZoomable()))
      return;
    this._zoomPoint.x === 0 && (t = !0);
    const n = i.currZoomLevel;
    let r, o = !0;
    n < i.zoomLevels.initial ? r = i.zoomLevels.initial : n > i.zoomLevels.max ? r = i.zoomLevels.max : (o = !1, r = n);
    const l = e.bgOpacity, a = e.bgOpacity < 1, h = P({
      x: 0,
      y: 0
    }, i.pan);
    let d = P({
      x: 0,
      y: 0
    }, h);
    t && (this._zoomPoint.x = 0, this._zoomPoint.y = 0, this._startZoomPoint.x = 0, this._startZoomPoint.y = 0, this._startZoomLevel = n, P(this._startPan, h)), o && (d = {
      x: this._calculatePanForZoomLevel("x", r),
      y: this._calculatePanForZoomLevel("y", r)
    }), i.setZoomLevel(r), d = {
      x: i.bounds.correctPan("x", d.x),
      y: i.bounds.correctPan("y", d.y)
    }, i.setZoomLevel(n);
    const u = !Mt(d, h);
    if (!u && !o && !a) {
      i._setResolution(r), i.applyCurrentZoomPan();
      return;
    }
    e.animations.stopAllPan(), e.animations.startSpring({
      isPan: !0,
      start: 0,
      end: 1e3,
      velocity: 0,
      dampingRatio: 1,
      naturalFrequency: 40,
      onUpdate: (f) => {
        if (f /= 1e3, u || o) {
          if (u && (i.pan.x = h.x + (d.x - h.x) * f, i.pan.y = h.y + (d.y - h.y) * f), o) {
            const p = n + (r - n) * f;
            i.setZoomLevel(p);
          }
          i.applyCurrentZoomPan();
        }
        a && e.bgOpacity < 1 && e.applyBgOpacity($t(l + (1 - l) * f, 0, 1));
      },
      onComplete: () => {
        i._setResolution(r), i.applyCurrentZoomPan();
      }
    });
  }
}
function ni(s) {
  return !!/** @type {HTMLElement} */
  s.target.closest(".pswp__container");
}
class tr {
  /**
   * @param {Gestures} gestures
   */
  constructor(t) {
    this.gestures = t;
  }
  /**
   * @param {Point} point
   * @param {PointerEvent} originalEvent
   */
  click(t, e) {
    const i = (
      /** @type {HTMLElement} */
      e.target.classList
    ), n = i.contains("pswp__img"), r = i.contains("pswp__item") || i.contains("pswp__zoom-wrap");
    n ? this._doClickOrTapAction("imageClick", t, e) : r && this._doClickOrTapAction("bgClick", t, e);
  }
  /**
   * @param {Point} point
   * @param {PointerEvent} originalEvent
   */
  tap(t, e) {
    ni(e) && this._doClickOrTapAction("tap", t, e);
  }
  /**
   * @param {Point} point
   * @param {PointerEvent} originalEvent
   */
  doubleTap(t, e) {
    ni(e) && this._doClickOrTapAction("doubleTap", t, e);
  }
  /**
   * @private
   * @param {Actions} actionName
   * @param {Point} point
   * @param {PointerEvent} originalEvent
   */
  _doClickOrTapAction(t, e, i) {
    var n;
    const {
      pswp: r
    } = this.gestures, {
      currSlide: o
    } = r, l = (
      /** @type {AddPostfix<Actions, 'Action'>} */
      t + "Action"
    ), a = r.options[l];
    if (!r.dispatch(l, {
      point: e,
      originalEvent: i
    }).defaultPrevented) {
      if (typeof a == "function") {
        a.call(r, e, i);
        return;
      }
      switch (a) {
        case "close":
        case "next":
          r[a]();
          break;
        case "zoom":
          o?.toggleZoom(e);
          break;
        case "zoom-or-close":
          o != null && o.isZoomable() && o.zoomLevels.secondary !== o.zoomLevels.initial ? o.toggleZoom(e) : r.options.clickToCloseNonZoomable && r.close();
          break;
        case "toggle-controls":
          (n = this.gestures.pswp.element) === null || n === void 0 || n.classList.toggle("pswp--ui-visible");
          break;
      }
    }
  }
}
const er = 10, ir = 300, sr = 25;
class nr {
  /**
   * @param {PhotoSwipe} pswp
   */
  constructor(t) {
    this.pswp = t, this.dragAxis = null, this.p1 = {
      x: 0,
      y: 0
    }, this.p2 = {
      x: 0,
      y: 0
    }, this.prevP1 = {
      x: 0,
      y: 0
    }, this.prevP2 = {
      x: 0,
      y: 0
    }, this.startP1 = {
      x: 0,
      y: 0
    }, this.startP2 = {
      x: 0,
      y: 0
    }, this.velocity = {
      x: 0,
      y: 0
    }, this._lastStartP1 = {
      x: 0,
      y: 0
    }, this._intervalP1 = {
      x: 0,
      y: 0
    }, this._numActivePoints = 0, this._ongoingPointers = [], this._touchEventEnabled = "ontouchstart" in window, this._pointerEventEnabled = !!window.PointerEvent, this.supportsTouch = this._touchEventEnabled || this._pointerEventEnabled && navigator.maxTouchPoints > 1, this._numActivePoints = 0, this._intervalTime = 0, this._velocityCalculated = !1, this.isMultitouch = !1, this.isDragging = !1, this.isZooming = !1, this.raf = null, this._tapTimer = null, this.supportsTouch || (t.options.allowPanToNext = !1), this.drag = new Xn(this), this.zoomLevels = new Jn(this), this.tapHandler = new tr(this), t.on("bindEvents", () => {
      t.events.add(
        t.scrollWrap,
        "click",
        /** @type EventListener */
        this._onClick.bind(this)
      ), this._pointerEventEnabled ? this._bindEvents("pointer", "down", "up", "cancel") : this._touchEventEnabled ? (this._bindEvents("touch", "start", "end", "cancel"), t.scrollWrap && (t.scrollWrap.ontouchmove = () => {
      }, t.scrollWrap.ontouchend = () => {
      })) : this._bindEvents("mouse", "down", "up");
    });
  }
  /**
   * @private
   * @param {'mouse' | 'touch' | 'pointer'} pref
   * @param {'down' | 'start'} down
   * @param {'up' | 'end'} up
   * @param {'cancel'} [cancel]
   */
  _bindEvents(t, e, i, n) {
    const {
      pswp: r
    } = this, {
      events: o
    } = r, l = n ? t + n : "";
    o.add(
      r.scrollWrap,
      t + e,
      /** @type EventListener */
      this.onPointerDown.bind(this)
    ), o.add(
      window,
      t + "move",
      /** @type EventListener */
      this.onPointerMove.bind(this)
    ), o.add(
      window,
      t + i,
      /** @type EventListener */
      this.onPointerUp.bind(this)
    ), l && o.add(
      r.scrollWrap,
      l,
      /** @type EventListener */
      this.onPointerUp.bind(this)
    );
  }
  /**
   * @param {PointerEvent} e
   */
  onPointerDown(t) {
    const e = t.type === "mousedown" || t.pointerType === "mouse";
    if (e && t.button > 0)
      return;
    const {
      pswp: i
    } = this;
    if (!i.opener.isOpen) {
      t.preventDefault();
      return;
    }
    i.dispatch("pointerDown", {
      originalEvent: t
    }).defaultPrevented || (e && (i.mouseDetected(), this._preventPointerEventBehaviour(t, "down")), i.animations.stopAll(), this._updatePoints(t, "down"), this._numActivePoints === 1 && (this.dragAxis = null, P(this.startP1, this.p1)), this._numActivePoints > 1 ? (this._clearTapTimer(), this.isMultitouch = !0) : this.isMultitouch = !1);
  }
  /**
   * @param {PointerEvent} e
   */
  onPointerMove(t) {
    this._preventPointerEventBehaviour(t, "move"), this._numActivePoints && (this._updatePoints(t, "move"), !this.pswp.dispatch("pointerMove", {
      originalEvent: t
    }).defaultPrevented && (this._numActivePoints === 1 && !this.isDragging ? (this.dragAxis || this._calculateDragDirection(), this.dragAxis && !this.isDragging && (this.isZooming && (this.isZooming = !1, this.zoomLevels.end()), this.isDragging = !0, this._clearTapTimer(), this._updateStartPoints(), this._intervalTime = Date.now(), this._velocityCalculated = !1, P(this._intervalP1, this.p1), this.velocity.x = 0, this.velocity.y = 0, this.drag.start(), this._rafStopLoop(), this._rafRenderLoop())) : this._numActivePoints > 1 && !this.isZooming && (this._finishDrag(), this.isZooming = !0, this._updateStartPoints(), this.zoomLevels.start(), this._rafStopLoop(), this._rafRenderLoop())));
  }
  /**
   * @private
   */
  _finishDrag() {
    this.isDragging && (this.isDragging = !1, this._velocityCalculated || this._updateVelocity(!0), this.drag.end(), this.dragAxis = null);
  }
  /**
   * @param {PointerEvent} e
   */
  onPointerUp(t) {
    this._numActivePoints && (this._updatePoints(t, "up"), !this.pswp.dispatch("pointerUp", {
      originalEvent: t
    }).defaultPrevented && (this._numActivePoints === 0 && (this._rafStopLoop(), this.isDragging ? this._finishDrag() : !this.isZooming && !this.isMultitouch && this._finishTap(t)), this._numActivePoints < 2 && this.isZooming && (this.isZooming = !1, this.zoomLevels.end(), this._numActivePoints === 1 && (this.dragAxis = null, this._updateStartPoints()))));
  }
  /**
   * @private
   */
  _rafRenderLoop() {
    (this.isDragging || this.isZooming) && (this._updateVelocity(), this.isDragging ? Mt(this.p1, this.prevP1) || this.drag.change() : (!Mt(this.p1, this.prevP1) || !Mt(this.p2, this.prevP2)) && this.zoomLevels.change(), this._updatePrevPoints(), this.raf = requestAnimationFrame(this._rafRenderLoop.bind(this)));
  }
  /**
   * Update velocity at 50ms interval
   *
   * @private
   * @param {boolean} [force]
   */
  _updateVelocity(t) {
    const e = Date.now(), i = e - this._intervalTime;
    i < 50 && !t || (this.velocity.x = this._getVelocity("x", i), this.velocity.y = this._getVelocity("y", i), this._intervalTime = e, P(this._intervalP1, this.p1), this._velocityCalculated = !0);
  }
  /**
   * @private
   * @param {PointerEvent} e
   */
  _finishTap(t) {
    const {
      mainScroll: e
    } = this.pswp;
    if (e.isShifted()) {
      e.moveIndexBy(0, !0);
      return;
    }
    if (t.type.indexOf("cancel") > 0)
      return;
    if (t.type === "mouseup" || t.pointerType === "mouse") {
      this.tapHandler.click(this.startP1, t);
      return;
    }
    const i = this.pswp.options.doubleTapAction ? ir : 0;
    this._tapTimer ? (this._clearTapTimer(), Ee(this._lastStartP1, this.startP1) < sr && this.tapHandler.doubleTap(this.startP1, t)) : (P(this._lastStartP1, this.startP1), this._tapTimer = setTimeout(() => {
      this.tapHandler.tap(this.startP1, t), this._clearTapTimer();
    }, i));
  }
  /**
   * @private
   */
  _clearTapTimer() {
    this._tapTimer && (clearTimeout(this._tapTimer), this._tapTimer = null);
  }
  /**
   * Get velocity for axis
   *
   * @private
   * @param {'x' | 'y'} axis
   * @param {number} duration
   * @returns {number}
   */
  _getVelocity(t, e) {
    const i = this.p1[t] - this._intervalP1[t];
    return Math.abs(i) > 1 && e > 5 ? i / e : 0;
  }
  /**
   * @private
   */
  _rafStopLoop() {
    this.raf && (cancelAnimationFrame(this.raf), this.raf = null);
  }
  /**
   * @private
   * @param {PointerEvent} e
   * @param {'up' | 'down' | 'move'} pointerType Normalized pointer type
   */
  _preventPointerEventBehaviour(t, e) {
    this.pswp.applyFilters("preventPointerEvent", !0, t, e) && t.preventDefault();
  }
  /**
   * Parses and normalizes points from the touch, mouse or pointer event.
   * Updates p1 and p2.
   *
   * @private
   * @param {PointerEvent | TouchEvent} e
   * @param {'up' | 'down' | 'move'} pointerType Normalized pointer type
   */
  _updatePoints(t, e) {
    if (this._pointerEventEnabled) {
      const i = (
        /** @type {PointerEvent} */
        t
      ), n = this._ongoingPointers.findIndex((r) => r.id === i.pointerId);
      e === "up" && n > -1 ? this._ongoingPointers.splice(n, 1) : e === "down" && n === -1 ? this._ongoingPointers.push(this._convertEventPosToPoint(i, {
        x: 0,
        y: 0
      })) : n > -1 && this._convertEventPosToPoint(i, this._ongoingPointers[n]), this._numActivePoints = this._ongoingPointers.length, this._numActivePoints > 0 && P(this.p1, this._ongoingPointers[0]), this._numActivePoints > 1 && P(this.p2, this._ongoingPointers[1]);
    } else {
      const i = (
        /** @type {TouchEvent} */
        t
      );
      this._numActivePoints = 0, i.type.indexOf("touch") > -1 ? i.touches && i.touches.length > 0 && (this._convertEventPosToPoint(i.touches[0], this.p1), this._numActivePoints++, i.touches.length > 1 && (this._convertEventPosToPoint(i.touches[1], this.p2), this._numActivePoints++)) : (this._convertEventPosToPoint(
        /** @type {PointerEvent} */
        t,
        this.p1
      ), e === "up" ? this._numActivePoints = 0 : this._numActivePoints++);
    }
  }
  /** update points that were used during previous rAF tick
   * @private
   */
  _updatePrevPoints() {
    P(this.prevP1, this.p1), P(this.prevP2, this.p2);
  }
  /** update points at the start of gesture
   * @private
   */
  _updateStartPoints() {
    P(this.startP1, this.p1), P(this.startP2, this.p2), this._updatePrevPoints();
  }
  /** @private */
  _calculateDragDirection() {
    if (this.pswp.mainScroll.isShifted())
      this.dragAxis = "x";
    else {
      const t = Math.abs(this.p1.x - this.startP1.x) - Math.abs(this.p1.y - this.startP1.y);
      if (t !== 0) {
        const e = t > 0 ? "x" : "y";
        Math.abs(this.p1[e] - this.startP1[e]) >= er && (this.dragAxis = e);
      }
    }
  }
  /**
   * Converts touch, pointer or mouse event
   * to PhotoSwipe point.
   *
   * @private
   * @param {Touch | PointerEvent} e
   * @param {Point} p
   * @returns {Point}
   */
  _convertEventPosToPoint(t, e) {
    return e.x = t.pageX - this.pswp.offset.x, e.y = t.pageY - this.pswp.offset.y, "pointerId" in t ? e.id = t.pointerId : t.identifier !== void 0 && (e.id = t.identifier), e;
  }
  /**
   * @private
   * @param {PointerEvent} e
   */
  _onClick(t) {
    this.pswp.mainScroll.isShifted() && (t.preventDefault(), t.stopPropagation());
  }
}
const rr = 0.35;
class or {
  /**
   * @param {PhotoSwipe} pswp
   */
  constructor(t) {
    this.pswp = t, this.x = 0, this.slideWidth = 0, this._currPositionIndex = 0, this._prevPositionIndex = 0, this._containerShiftIndex = -1, this.itemHolders = [];
  }
  /**
   * Position the scroller and slide containers
   * according to viewport size.
   *
   * @param {boolean} [resizeSlides] Whether slides content should resized
   */
  resize(t) {
    const {
      pswp: e
    } = this, i = Math.round(e.viewportSize.x + e.viewportSize.x * e.options.spacing), n = i !== this.slideWidth;
    n && (this.slideWidth = i, this.moveTo(this.getCurrSlideX())), this.itemHolders.forEach((r, o) => {
      n && vt(r.el, (o + this._containerShiftIndex) * this.slideWidth), t && r.slide && r.slide.resize();
    });
  }
  /**
   * Reset X position of the main scroller to zero
   */
  resetPosition() {
    this._currPositionIndex = 0, this._prevPositionIndex = 0, this.slideWidth = 0, this._containerShiftIndex = -1;
  }
  /**
   * Create and append array of three items
   * that hold data about slides in DOM
   */
  appendHolders() {
    this.itemHolders = [];
    for (let t = 0; t < 3; t++) {
      const e = Z("pswp__item", "div", this.pswp.container);
      e.setAttribute("role", "group"), e.setAttribute("aria-roledescription", "slide"), e.setAttribute("aria-hidden", "true"), e.style.display = t === 1 ? "block" : "none", this.itemHolders.push({
        el: e
        //index: -1
      });
    }
  }
  /**
   * Whether the main scroll can be horizontally swiped to the next or previous slide.
   * @returns {boolean}
   */
  canBeSwiped() {
    return this.pswp.getNumItems() > 1;
  }
  /**
   * Move main scroll by X amount of slides.
   * For example:
   *   `-1` will move to the previous slide,
   *    `0` will reset the scroll position of the current slide,
   *    `3` will move three slides forward
   *
   * If loop option is enabled - index will be automatically looped too,
   * (for example `-1` will move to the last slide of the gallery).
   *
   * @param {number} diff
   * @param {boolean} [animate]
   * @param {number} [velocityX]
   * @returns {boolean} whether index was changed or not
   */
  moveIndexBy(t, e, i) {
    const {
      pswp: n
    } = this;
    let r = n.potentialIndex + t;
    const o = n.getNumItems();
    if (n.canLoop()) {
      r = n.getLoopedIndex(r);
      const a = (t + o) % o;
      a <= o / 2 ? t = a : t = a - o;
    } else
      r < 0 ? r = 0 : r >= o && (r = o - 1), t = r - n.potentialIndex;
    n.potentialIndex = r, this._currPositionIndex -= t, n.animations.stopMainScroll();
    const l = this.getCurrSlideX();
    if (!e)
      this.moveTo(l), this.updateCurrItem();
    else {
      n.animations.startSpring({
        isMainScroll: !0,
        start: this.x,
        end: l,
        velocity: i || 0,
        naturalFrequency: 30,
        dampingRatio: 1,
        //0.7,
        onUpdate: (h) => {
          this.moveTo(h);
        },
        onComplete: () => {
          this.updateCurrItem(), n.appendHeavy();
        }
      });
      let a = n.potentialIndex - n.currIndex;
      if (n.canLoop()) {
        const h = (a + o) % o;
        h <= o / 2 ? a = h : a = h - o;
      }
      Math.abs(a) > 1 && this.updateCurrItem();
    }
    return !!t;
  }
  /**
   * X position of the main scroll for the current slide
   * (ignores position during dragging)
   * @returns {number}
   */
  getCurrSlideX() {
    return this.slideWidth * this._currPositionIndex;
  }
  /**
   * Whether scroll position is shifted.
   * For example, it will return true if the scroll is being dragged or animated.
   * @returns {boolean}
   */
  isShifted() {
    return this.x !== this.getCurrSlideX();
  }
  /**
   * Update slides X positions and set their content
   */
  updateCurrItem() {
    var t;
    const {
      pswp: e
    } = this, i = this._prevPositionIndex - this._currPositionIndex;
    if (!i)
      return;
    this._prevPositionIndex = this._currPositionIndex, e.currIndex = e.potentialIndex;
    let n = Math.abs(i), r;
    n >= 3 && (this._containerShiftIndex += i + (i > 0 ? -3 : 3), n = 3, this.itemHolders.forEach((o) => {
      var l;
      (l = o.slide) === null || l === void 0 || l.destroy(), o.slide = void 0;
    }));
    for (let o = 0; o < n; o++)
      i > 0 ? (r = this.itemHolders.shift(), r && (this.itemHolders[2] = r, this._containerShiftIndex++, vt(r.el, (this._containerShiftIndex + 2) * this.slideWidth), e.setContent(r, e.currIndex - n + o + 2))) : (r = this.itemHolders.pop(), r && (this.itemHolders.unshift(r), this._containerShiftIndex--, vt(r.el, this._containerShiftIndex * this.slideWidth), e.setContent(r, e.currIndex + n - o - 2)));
    Math.abs(this._containerShiftIndex) > 50 && !this.isShifted() && (this.resetPosition(), this.resize()), e.animations.stopAllPan(), this.itemHolders.forEach((o, l) => {
      o.slide && o.slide.setIsActive(l === 1);
    }), e.currSlide = (t = this.itemHolders[1]) === null || t === void 0 ? void 0 : t.slide, e.contentLoader.updateLazy(i), e.currSlide && e.currSlide.applyCurrentZoomPan(), e.dispatch("change");
  }
  /**
   * Move the X position of the main scroll container
   *
   * @param {number} x
   * @param {boolean} [dragging]
   */
  moveTo(t, e) {
    if (!this.pswp.canLoop() && e) {
      let i = (this.slideWidth * this._currPositionIndex - t) / this.slideWidth;
      i += this.pswp.currIndex;
      const n = Math.round(t - this.x);
      (i < 0 && n > 0 || i >= this.pswp.getNumItems() - 1 && n < 0) && (t = this.x + n * rr);
    }
    this.x = t, this.pswp.container && vt(this.pswp.container, t), this.pswp.dispatch("moveMainScroll", {
      x: t,
      dragging: e ?? !1
    });
  }
}
const lr = {
  Escape: 27,
  z: 90,
  ArrowLeft: 37,
  ArrowUp: 38,
  ArrowRight: 39,
  ArrowDown: 40,
  Tab: 9
}, ct = (s, t) => t ? s : lr[s];
class ar {
  /**
   * @param {PhotoSwipe} pswp
   */
  constructor(t) {
    this.pswp = t, this._wasFocused = !1, t.on("bindEvents", () => {
      t.options.trapFocus && (t.options.initialPointerPos || this._focusRoot(), t.events.add(
        document,
        "focusin",
        /** @type EventListener */
        this._onFocusIn.bind(this)
      )), t.events.add(
        document,
        "keydown",
        /** @type EventListener */
        this._onKeyDown.bind(this)
      );
    });
    const e = (
      /** @type {HTMLElement} */
      document.activeElement
    );
    t.on("destroy", () => {
      t.options.returnFocus && e && this._wasFocused && e.focus();
    });
  }
  /** @private */
  _focusRoot() {
    !this._wasFocused && this.pswp.element && (this.pswp.element.focus(), this._wasFocused = !0);
  }
  /**
   * @private
   * @param {KeyboardEvent} e
   */
  _onKeyDown(t) {
    const {
      pswp: e
    } = this;
    if (e.dispatch("keydown", {
      originalEvent: t
    }).defaultPrevented || Hn(t))
      return;
    let i, n, r = !1;
    const o = "key" in t;
    switch (o ? t.key : t.keyCode) {
      case ct("Escape", o):
        e.options.escKey && (i = "close");
        break;
      case ct("z", o):
        i = "toggleZoom";
        break;
      case ct("ArrowLeft", o):
        n = "x";
        break;
      case ct("ArrowUp", o):
        n = "y";
        break;
      case ct("ArrowRight", o):
        n = "x", r = !0;
        break;
      case ct("ArrowDown", o):
        r = !0, n = "y";
        break;
      case ct("Tab", o):
        this._focusRoot();
        break;
    }
    if (n) {
      t.preventDefault();
      const {
        currSlide: l
      } = e;
      e.options.arrowKeys && n === "x" && e.getNumItems() > 1 ? i = r ? "next" : "prev" : l && l.currZoomLevel > l.zoomLevels.fit && (l.pan[n] += r ? -80 : 80, l.panTo(l.pan.x, l.pan.y));
    }
    i && (t.preventDefault(), e[i]());
  }
  /**
   * Trap focus inside photoswipe
   *
   * @private
   * @param {FocusEvent} e
   */
  _onFocusIn(t) {
    const {
      template: e
    } = this.pswp;
    e && document !== t.target && e !== t.target && !e.contains(
      /** @type {Node} */
      t.target
    ) && e.focus();
  }
}
const hr = "cubic-bezier(.4,0,.22,1)";
class dr {
  /**
   * onComplete can be unpredictable, be careful about current state
   *
   * @param {CssAnimationProps} props
   */
  constructor(t) {
    var e;
    this.props = t;
    const {
      target: i,
      onComplete: n,
      transform: r,
      onFinish: o = () => {
      },
      duration: l = 333,
      easing: a = hr
    } = t;
    this.onFinish = o;
    const h = r ? "transform" : "opacity", d = (e = t[h]) !== null && e !== void 0 ? e : "";
    this._target = i, this._onComplete = n, this._finished = !1, this._onTransitionEnd = this._onTransitionEnd.bind(this), this._helperTimeout = setTimeout(() => {
      Yi(i, h, l, a), this._helperTimeout = setTimeout(() => {
        i.addEventListener("transitionend", this._onTransitionEnd, !1), i.addEventListener("transitioncancel", this._onTransitionEnd, !1), this._helperTimeout = setTimeout(() => {
          this._finalizeAnimation();
        }, l + 500), i.style[h] = d;
      }, 30);
    }, 0);
  }
  /**
   * @private
   * @param {TransitionEvent} e
   */
  _onTransitionEnd(t) {
    t.target === this._target && this._finalizeAnimation();
  }
  /**
   * @private
   */
  _finalizeAnimation() {
    this._finished || (this._finished = !0, this.onFinish(), this._onComplete && this._onComplete());
  }
  // Destroy is called automatically onFinish
  destroy() {
    this._helperTimeout && clearTimeout(this._helperTimeout), Bn(this._target), this._target.removeEventListener("transitionend", this._onTransitionEnd, !1), this._target.removeEventListener("transitioncancel", this._onTransitionEnd, !1), this._finished || this._finalizeAnimation();
  }
}
const ur = 12, cr = 0.75;
class fr {
  /**
   * @param {number} initialVelocity Initial velocity, px per ms.
   *
   * @param {number} [dampingRatio]
   * Determines how bouncy animation will be.
   * From 0 to 1, 0 - always overshoot, 1 - do not overshoot.
   * "overshoot" refers to part of animation that
   * goes beyond the final value.
   *
   * @param {number} [naturalFrequency]
   * Determines how fast animation will slow down.
   * The higher value - the stiffer the transition will be,
   * and the faster it will slow down.
   * Recommended value from 10 to 50
   */
  constructor(t, e, i) {
    this.velocity = t * 1e3, this._dampingRatio = e || cr, this._naturalFrequency = i || ur, this._dampedFrequency = this._naturalFrequency, this._dampingRatio < 1 && (this._dampedFrequency *= Math.sqrt(1 - this._dampingRatio * this._dampingRatio));
  }
  /**
   * @param {number} deltaPosition Difference between current and end position of the animation
   * @param {number} deltaTime Frame duration in milliseconds
   *
   * @returns {number} Displacement, relative to the end position.
   */
  easeFrame(t, e) {
    let i = 0, n;
    e /= 1e3;
    const r = Math.E ** (-this._dampingRatio * this._naturalFrequency * e);
    if (this._dampingRatio === 1)
      n = this.velocity + this._naturalFrequency * t, i = (t + n * e) * r, this.velocity = i * -this._naturalFrequency + n * r;
    else if (this._dampingRatio < 1) {
      n = 1 / this._dampedFrequency * (this._dampingRatio * this._naturalFrequency * t + this.velocity);
      const o = Math.cos(this._dampedFrequency * e), l = Math.sin(this._dampedFrequency * e);
      i = r * (t * o + n * l), this.velocity = i * -this._naturalFrequency * this._dampingRatio + r * (-this._dampedFrequency * t * l + this._dampedFrequency * n * o);
    }
    return i;
  }
}
class pr {
  /**
   * @param {SpringAnimationProps} props
   */
  constructor(t) {
    this.props = t, this._raf = 0;
    const {
      start: e,
      end: i,
      velocity: n,
      onUpdate: r,
      onComplete: o,
      onFinish: l = () => {
      },
      dampingRatio: a,
      naturalFrequency: h
    } = t;
    this.onFinish = l;
    const d = new fr(n, a, h);
    let u = Date.now(), f = e - i;
    const p = () => {
      this._raf && (f = d.easeFrame(f, Date.now() - u), Math.abs(f) < 1 && Math.abs(d.velocity) < 50 ? (r(i), o && o(), this.onFinish()) : (u = Date.now(), r(f + i), this._raf = requestAnimationFrame(p)));
    };
    this._raf = requestAnimationFrame(p);
  }
  // Destroy is called automatically onFinish
  destroy() {
    this._raf >= 0 && cancelAnimationFrame(this._raf), this._raf = 0;
  }
}
class mr {
  constructor() {
    this.activeAnimations = [];
  }
  /**
   * @param {SpringAnimationProps} props
   */
  startSpring(t) {
    this._start(t, !0);
  }
  /**
   * @param {CssAnimationProps} props
   */
  startTransition(t) {
    this._start(t);
  }
  /**
   * @private
   * @param {AnimationProps} props
   * @param {boolean} [isSpring]
   * @returns {Animation}
   */
  _start(t, e) {
    const i = e ? new pr(
      /** @type SpringAnimationProps */
      t
    ) : new dr(
      /** @type CssAnimationProps */
      t
    );
    return this.activeAnimations.push(i), i.onFinish = () => this.stop(i), i;
  }
  /**
   * @param {Animation} animation
   */
  stop(t) {
    t.destroy();
    const e = this.activeAnimations.indexOf(t);
    e > -1 && this.activeAnimations.splice(e, 1);
  }
  stopAll() {
    this.activeAnimations.forEach((t) => {
      t.destroy();
    }), this.activeAnimations = [];
  }
  /**
   * Stop all pan or zoom transitions
   */
  stopAllPan() {
    this.activeAnimations = this.activeAnimations.filter((t) => t.props.isPan ? (t.destroy(), !1) : !0);
  }
  stopMainScroll() {
    this.activeAnimations = this.activeAnimations.filter((t) => t.props.isMainScroll ? (t.destroy(), !1) : !0);
  }
  /**
   * Returns true if main scroll transition is running
   */
  // isMainScrollRunning() {
  //   return this.activeAnimations.some((animation) => {
  //     return animation.props.isMainScroll;
  //   });
  // }
  /**
   * Returns true if any pan or zoom transition is running
   */
  isPanRunning() {
    return this.activeAnimations.some((t) => t.props.isPan);
  }
}
class vr {
  /**
   * @param {PhotoSwipe} pswp
   */
  constructor(t) {
    this.pswp = t, t.events.add(
      t.element,
      "wheel",
      /** @type EventListener */
      this._onWheel.bind(this)
    );
  }
  /**
   * @private
   * @param {WheelEvent} e
   */
  _onWheel(t) {
    t.preventDefault();
    const {
      currSlide: e
    } = this.pswp;
    let {
      deltaX: i,
      deltaY: n
    } = t;
    if (e && !this.pswp.dispatch("wheel", {
      originalEvent: t
    }).defaultPrevented)
      if (t.ctrlKey || this.pswp.options.wheelToZoom) {
        if (e.isZoomable()) {
          let r = -n;
          t.deltaMode === 1 ? r *= 0.05 : r *= t.deltaMode ? 1 : 2e-3, r = 2 ** r;
          const o = e.currZoomLevel * r;
          e.zoomTo(o, {
            x: t.clientX,
            y: t.clientY
          });
        }
      } else
        e.isPannable() && (t.deltaMode === 1 && (i *= 18, n *= 18), e.panTo(e.pan.x - i, e.pan.y - n));
  }
}
function _r(s) {
  if (typeof s == "string")
    return s;
  if (!s || !s.isCustomSVG)
    return "";
  const t = s;
  let e = '<svg aria-hidden="true" class="pswp__icn" viewBox="0 0 %d %d" width="%d" height="%d">';
  return e = e.split("%d").join(
    /** @type {string} */
    t.size || 32
  ), t.outlineID && (e += '<use class="pswp__icn-shadow" xlink:href="#' + t.outlineID + '"/>'), e += t.inner, e += "</svg>", e;
}
class gr {
  /**
   * @param {PhotoSwipe} pswp
   * @param {UIElementData} data
   */
  constructor(t, e) {
    var i;
    const n = e.name || e.className;
    let r = e.html;
    if (t.options[n] === !1)
      return;
    typeof t.options[n + "SVG"] == "string" && (r = t.options[n + "SVG"]), t.dispatch("uiElementCreate", {
      data: e
    });
    let o = "";
    e.isButton ? (o += "pswp__button ", o += e.className || `pswp__button--${e.name}`) : o += e.className || `pswp__${e.name}`;
    let l = e.isButton ? e.tagName || "button" : e.tagName || "div";
    l = /** @type {keyof HTMLElementTagNameMap} */
    l.toLowerCase();
    const a = Z(o, l);
    if (e.isButton) {
      l === "button" && (a.type = "button");
      let {
        title: u
      } = e;
      const {
        ariaLabel: f
      } = e;
      typeof t.options[n + "Title"] == "string" && (u = t.options[n + "Title"]), u && (a.title = u);
      const p = f || u;
      p && a.setAttribute("aria-label", p);
    }
    a.innerHTML = _r(r), e.onInit && e.onInit(a, t), e.onClick && (a.onclick = (u) => {
      typeof e.onClick == "string" ? t[e.onClick]() : typeof e.onClick == "function" && e.onClick(u, a, t);
    });
    const h = e.appendTo || "bar";
    let d = t.element;
    h === "bar" ? (t.topBar || (t.topBar = Z("pswp__top-bar pswp__hide-on-close", "div", t.scrollWrap)), d = t.topBar) : (a.classList.add("pswp__hide-on-close"), h === "wrapper" && (d = t.scrollWrap)), (i = d) === null || i === void 0 || i.appendChild(t.applyFilters("uiElement", a, e));
  }
}
function ts(s, t, e) {
  s.classList.add("pswp__button--arrow"), s.setAttribute("aria-controls", "pswp__items"), t.on("change", () => {
    t.options.loop || (e ? s.disabled = !(t.currIndex < t.getNumItems() - 1) : s.disabled = !(t.currIndex > 0));
  });
}
const yr = {
  name: "arrowPrev",
  className: "pswp__button--arrow--prev",
  title: "Previous",
  order: 10,
  isButton: !0,
  appendTo: "wrapper",
  html: {
    isCustomSVG: !0,
    size: 60,
    inner: '<path d="M29 43l-3 3-16-16 16-16 3 3-13 13 13 13z" id="pswp__icn-arrow"/>',
    outlineID: "pswp__icn-arrow"
  },
  onClick: "prev",
  onInit: ts
}, wr = {
  name: "arrowNext",
  className: "pswp__button--arrow--next",
  title: "Next",
  order: 11,
  isButton: !0,
  appendTo: "wrapper",
  html: {
    isCustomSVG: !0,
    size: 60,
    inner: '<use xlink:href="#pswp__icn-arrow"/>',
    outlineID: "pswp__icn-arrow"
  },
  onClick: "next",
  onInit: (s, t) => {
    ts(s, t, !0);
  }
}, Sr = {
  name: "close",
  title: "Close",
  order: 20,
  isButton: !0,
  html: {
    isCustomSVG: !0,
    inner: '<path d="M24 10l-2-2-6 6-6-6-2 2 6 6-6 6 2 2 6-6 6 6 2-2-6-6z" id="pswp__icn-close"/>',
    outlineID: "pswp__icn-close"
  },
  onClick: "close"
}, Pr = {
  name: "zoom",
  title: "Zoom",
  order: 10,
  isButton: !0,
  html: {
    isCustomSVG: !0,
    // eslint-disable-next-line max-len
    inner: '<path d="M17.426 19.926a6 6 0 1 1 1.5-1.5L23 22.5 21.5 24l-4.074-4.074z" id="pswp__icn-zoom"/><path fill="currentColor" class="pswp__zoom-icn-bar-h" d="M11 16v-2h6v2z"/><path fill="currentColor" class="pswp__zoom-icn-bar-v" d="M13 12h2v6h-2z"/>',
    outlineID: "pswp__icn-zoom"
  },
  onClick: "toggleZoom"
}, br = {
  name: "preloader",
  appendTo: "bar",
  order: 7,
  html: {
    isCustomSVG: !0,
    // eslint-disable-next-line max-len
    inner: '<path fill-rule="evenodd" clip-rule="evenodd" d="M21.2 16a5.2 5.2 0 1 1-5.2-5.2V8a8 8 0 1 0 8 8h-2.8Z" id="pswp__icn-loading"/>',
    outlineID: "pswp__icn-loading"
  },
  onInit: (s, t) => {
    let e, i = null;
    const n = (l, a) => {
      s.classList.toggle("pswp__preloader--" + l, a);
    }, r = (l) => {
      e !== l && (e = l, n("active", l));
    }, o = () => {
      var l;
      if (!((l = t.currSlide) !== null && l !== void 0 && l.content.isLoading())) {
        r(!1), i && (clearTimeout(i), i = null);
        return;
      }
      i || (i = setTimeout(() => {
        var a;
        r(!!(!((a = t.currSlide) === null || a === void 0) && a.content.isLoading())), i = null;
      }, t.options.preloaderDelay));
    };
    t.on("change", o), t.on("loadComplete", (l) => {
      t.currSlide === l.slide && o();
    }), t.ui && (t.ui.updatePreloaderVisibility = o);
  }
}, xr = {
  name: "counter",
  order: 5,
  onInit: (s, t) => {
    t.on("change", () => {
      s.innerText = t.currIndex + 1 + t.options.indexIndicatorSep + t.getNumItems();
    });
  }
};
function ri(s, t) {
  s.classList.toggle("pswp--zoomed-in", t);
}
class Er {
  /**
   * @param {PhotoSwipe} pswp
   */
  constructor(t) {
    this.pswp = t, this.isRegistered = !1, this.uiElementsData = [], this.items = [], this.updatePreloaderVisibility = () => {
    }, this._lastUpdatedZoomLevel = void 0;
  }
  init() {
    const {
      pswp: t
    } = this;
    this.isRegistered = !1, this.uiElementsData = [Sr, yr, wr, Pr, br, xr], t.dispatch("uiRegister"), this.uiElementsData.sort((e, i) => (e.order || 0) - (i.order || 0)), this.items = [], this.isRegistered = !0, this.uiElementsData.forEach((e) => {
      this.registerElement(e);
    }), t.on("change", () => {
      var e;
      (e = t.element) === null || e === void 0 || e.classList.toggle("pswp--one-slide", t.getNumItems() === 1);
    }), t.on("zoomPanUpdate", () => this._onZoomPanUpdate());
  }
  /**
   * @param {UIElementData} elementData
   */
  registerElement(t) {
    this.isRegistered ? this.items.push(new gr(this.pswp, t)) : this.uiElementsData.push(t);
  }
  /**
   * Fired each time zoom or pan position is changed.
   * Update classes that control visibility of zoom button and cursor icon.
   *
   * @private
   */
  _onZoomPanUpdate() {
    const {
      template: t,
      currSlide: e,
      options: i
    } = this.pswp;
    if (this.pswp.opener.isClosing || !t || !e)
      return;
    let {
      currZoomLevel: n
    } = e;
    if (this.pswp.opener.isOpen || (n = e.zoomLevels.initial), n === this._lastUpdatedZoomLevel)
      return;
    this._lastUpdatedZoomLevel = n;
    const r = e.zoomLevels.initial - e.zoomLevels.secondary;
    if (Math.abs(r) < 0.01 || !e.isZoomable()) {
      ri(t, !1), t.classList.remove("pswp--zoom-allowed");
      return;
    }
    t.classList.add("pswp--zoom-allowed");
    const o = n === e.zoomLevels.initial ? e.zoomLevels.secondary : e.zoomLevels.initial;
    ri(t, o <= n), (i.imageClickAction === "zoom" || i.imageClickAction === "zoom-or-close") && t.classList.add("pswp--click-to-zoom");
  }
}
function Ir(s) {
  const t = s.getBoundingClientRect();
  return {
    x: t.left,
    y: t.top,
    w: t.width
  };
}
function Ar(s, t, e) {
  const i = s.getBoundingClientRect(), n = i.width / t, r = i.height / e, o = n > r ? n : r, l = (i.width - t * o) / 2, a = (i.height - e * o) / 2, h = {
    x: i.left + l,
    y: i.top + a,
    w: t * o
  };
  return h.innerRect = {
    w: i.width,
    h: i.height,
    x: l,
    y: a
  }, h;
}
function Cr(s, t, e) {
  const i = e.dispatch("thumbBounds", {
    index: s,
    itemData: t,
    instance: e
  });
  if (i.thumbBounds)
    return i.thumbBounds;
  const {
    element: n
  } = t;
  let r, o;
  if (n && e.options.thumbSelector !== !1) {
    const l = e.options.thumbSelector || "img";
    o = n.matches(l) ? n : (
      /** @type {HTMLElement | null} */
      n.querySelector(l)
    );
  }
  return o = e.applyFilters("thumbEl", o, t, s), o && (t.thumbCropped ? r = Ar(o, t.width || t.w || 0, t.height || t.h || 0) : r = Ir(o)), e.applyFilters("thumbBounds", r, t, s);
}
let Lr = class {
  /**
   * @param {T} type
   * @param {PhotoSwipeEventsMap[T]} [details]
   */
  constructor(t, e) {
    this.type = t, this.defaultPrevented = !1, e && Object.assign(this, e);
  }
  preventDefault() {
    this.defaultPrevented = !0;
  }
}, Tr = class {
  constructor() {
    this._listeners = {}, this._filters = {}, this.pswp = void 0, this.options = void 0;
  }
  /**
   * @template {keyof PhotoSwipeFiltersMap} T
   * @param {T} name
   * @param {PhotoSwipeFiltersMap[T]} fn
   * @param {number} priority
   */
  addFilter(t, e, i = 100) {
    var n, r, o;
    this._filters[t] || (this._filters[t] = []), (n = this._filters[t]) === null || n === void 0 || n.push({
      fn: e,
      priority: i
    }), (r = this._filters[t]) === null || r === void 0 || r.sort((l, a) => l.priority - a.priority), (o = this.pswp) === null || o === void 0 || o.addFilter(t, e, i);
  }
  /**
   * @template {keyof PhotoSwipeFiltersMap} T
   * @param {T} name
   * @param {PhotoSwipeFiltersMap[T]} fn
   */
  removeFilter(t, e) {
    this._filters[t] && (this._filters[t] = this._filters[t].filter((i) => i.fn !== e)), this.pswp && this.pswp.removeFilter(t, e);
  }
  /**
   * @template {keyof PhotoSwipeFiltersMap} T
   * @param {T} name
   * @param {Parameters<PhotoSwipeFiltersMap[T]>} args
   * @returns {Parameters<PhotoSwipeFiltersMap[T]>[0]}
   */
  applyFilters(t, ...e) {
    var i;
    return (i = this._filters[t]) === null || i === void 0 || i.forEach((n) => {
      e[0] = n.fn.apply(this, e);
    }), e[0];
  }
  /**
   * @template {keyof PhotoSwipeEventsMap} T
   * @param {T} name
   * @param {EventCallback<T>} fn
   */
  on(t, e) {
    var i, n;
    this._listeners[t] || (this._listeners[t] = []), (i = this._listeners[t]) === null || i === void 0 || i.push(e), (n = this.pswp) === null || n === void 0 || n.on(t, e);
  }
  /**
   * @template {keyof PhotoSwipeEventsMap} T
   * @param {T} name
   * @param {EventCallback<T>} fn
   */
  off(t, e) {
    var i;
    this._listeners[t] && (this._listeners[t] = this._listeners[t].filter((n) => e !== n)), (i = this.pswp) === null || i === void 0 || i.off(t, e);
  }
  /**
   * @template {keyof PhotoSwipeEventsMap} T
   * @param {T} name
   * @param {PhotoSwipeEventsMap[T]} [details]
   * @returns {AugmentedEvent<T>}
   */
  dispatch(t, e) {
    var i;
    if (this.pswp)
      return this.pswp.dispatch(t, e);
    const n = (
      /** @type {AugmentedEvent<T>} */
      new Lr(t, e)
    );
    return (i = this._listeners[t]) === null || i === void 0 || i.forEach((r) => {
      r.call(this, n);
    }), n;
  }
}, zr = class {
  /**
   * @param {string | false} imageSrc
   * @param {HTMLElement} container
   */
  constructor(t, e) {
    if (this.element = Z("pswp__img pswp__img--placeholder", t ? "img" : "div", e), t) {
      const i = (
        /** @type {HTMLImageElement} */
        this.element
      );
      i.decoding = "async", i.alt = "", i.src = t, i.setAttribute("role", "presentation");
    }
    this.element.setAttribute("aria-hidden", "true");
  }
  /**
   * @param {number} width
   * @param {number} height
   */
  setDisplayedSize(t, e) {
    this.element && (this.element.tagName === "IMG" ? (Ie(this.element, 250, "auto"), this.element.style.transformOrigin = "0 0", this.element.style.transform = Ft(0, 0, t / 250)) : Ie(this.element, t, e));
  }
  destroy() {
    var t;
    (t = this.element) !== null && t !== void 0 && t.parentNode && this.element.remove(), this.element = null;
  }
}, Or = class {
  /**
   * @param {SlideData} itemData Slide data
   * @param {PhotoSwipeBase} instance PhotoSwipe or PhotoSwipeLightbox instance
   * @param {number} index
   */
  constructor(t, e, i) {
    this.instance = e, this.data = t, this.index = i, this.element = void 0, this.placeholder = void 0, this.slide = void 0, this.displayedImageWidth = 0, this.displayedImageHeight = 0, this.width = Number(this.data.w) || Number(this.data.width) || 0, this.height = Number(this.data.h) || Number(this.data.height) || 0, this.isAttached = !1, this.hasSlide = !1, this.isDecoding = !1, this.state = N.IDLE, this.data.type ? this.type = this.data.type : this.data.src ? this.type = "image" : this.type = "html", this.instance.dispatch("contentInit", {
      content: this
    });
  }
  removePlaceholder() {
    this.placeholder && !this.keepPlaceholder() && setTimeout(() => {
      this.placeholder && (this.placeholder.destroy(), this.placeholder = void 0);
    }, 1e3);
  }
  /**
   * Preload content
   *
   * @param {boolean} isLazy
   * @param {boolean} [reload]
   */
  load(t, e) {
    if (this.slide && this.usePlaceholder())
      if (this.placeholder) {
        const i = this.placeholder.element;
        i && !i.parentElement && this.slide.container.prepend(i);
      } else {
        const i = this.instance.applyFilters(
          "placeholderSrc",
          // use  image-based placeholder only for the first slide,
          // as rendering (even small stretched thumbnail) is an expensive operation
          this.data.msrc && this.slide.isFirstSlide ? this.data.msrc : !1,
          this
        );
        this.placeholder = new zr(i, this.slide.container);
      }
    this.element && !e || this.instance.dispatch("contentLoad", {
      content: this,
      isLazy: t
    }).defaultPrevented || (this.isImageContent() ? (this.element = Z("pswp__img", "img"), this.displayedImageWidth && this.loadImage(t)) : (this.element = Z("pswp__content", "div"), this.element.innerHTML = this.data.html || ""), e && this.slide && this.slide.updateContentSize(!0));
  }
  /**
   * Preload image
   *
   * @param {boolean} isLazy
   */
  loadImage(t) {
    var e, i;
    if (!this.isImageContent() || !this.element || this.instance.dispatch("contentLoadImage", {
      content: this,
      isLazy: t
    }).defaultPrevented)
      return;
    const n = (
      /** @type HTMLImageElement */
      this.element
    );
    this.updateSrcsetSizes(), this.data.srcset && (n.srcset = this.data.srcset), n.src = (e = this.data.src) !== null && e !== void 0 ? e : "", n.alt = (i = this.data.alt) !== null && i !== void 0 ? i : "", this.state = N.LOADING, n.complete ? this.onLoaded() : (n.onload = () => {
      this.onLoaded();
    }, n.onerror = () => {
      this.onError();
    });
  }
  /**
   * Assign slide to content
   *
   * @param {Slide} slide
   */
  setSlide(t) {
    this.slide = t, this.hasSlide = !0, this.instance = t.pswp;
  }
  /**
   * Content load success handler
   */
  onLoaded() {
    this.state = N.LOADED, this.slide && this.element && (this.instance.dispatch("loadComplete", {
      slide: this.slide,
      content: this
    }), this.slide.isActive && this.slide.heavyAppended && !this.element.parentNode && (this.append(), this.slide.updateContentSize(!0)), (this.state === N.LOADED || this.state === N.ERROR) && this.removePlaceholder());
  }
  /**
   * Content load error handler
   */
  onError() {
    this.state = N.ERROR, this.slide && (this.displayError(), this.instance.dispatch("loadComplete", {
      slide: this.slide,
      isError: !0,
      content: this
    }), this.instance.dispatch("loadError", {
      slide: this.slide,
      content: this
    }));
  }
  /**
   * @returns {Boolean} If the content is currently loading
   */
  isLoading() {
    return this.instance.applyFilters("isContentLoading", this.state === N.LOADING, this);
  }
  /**
   * @returns {Boolean} If the content is in error state
   */
  isError() {
    return this.state === N.ERROR;
  }
  /**
   * @returns {boolean} If the content is image
   */
  isImageContent() {
    return this.type === "image";
  }
  /**
   * Update content size
   *
   * @param {Number} width
   * @param {Number} height
   */
  setDisplayedSize(t, e) {
    if (this.element && (this.placeholder && this.placeholder.setDisplayedSize(t, e), !this.instance.dispatch("contentResize", {
      content: this,
      width: t,
      height: e
    }).defaultPrevented && (Ie(this.element, t, e), this.isImageContent() && !this.isError()))) {
      const i = !this.displayedImageWidth && t;
      this.displayedImageWidth = t, this.displayedImageHeight = e, i ? this.loadImage(!1) : this.updateSrcsetSizes(), this.slide && this.instance.dispatch("imageSizeChange", {
        slide: this.slide,
        width: t,
        height: e,
        content: this
      });
    }
  }
  /**
   * @returns {boolean} If the content can be zoomed
   */
  isZoomable() {
    return this.instance.applyFilters("isContentZoomable", this.isImageContent() && this.state !== N.ERROR, this);
  }
  /**
   * Update image srcset sizes attribute based on width and height
   */
  updateSrcsetSizes() {
    if (!this.isImageContent() || !this.element || !this.data.srcset)
      return;
    const t = (
      /** @type HTMLImageElement */
      this.element
    ), e = this.instance.applyFilters("srcsetSizesWidth", this.displayedImageWidth, this);
    (!t.dataset.largestUsedSize || e > parseInt(t.dataset.largestUsedSize, 10)) && (t.sizes = e + "px", t.dataset.largestUsedSize = String(e));
  }
  /**
   * @returns {boolean} If content should use a placeholder (from msrc by default)
   */
  usePlaceholder() {
    return this.instance.applyFilters("useContentPlaceholder", this.isImageContent(), this);
  }
  /**
   * Preload content with lazy-loading param
   */
  lazyLoad() {
    this.instance.dispatch("contentLazyLoad", {
      content: this
    }).defaultPrevented || this.load(!0);
  }
  /**
   * @returns {boolean} If placeholder should be kept after content is loaded
   */
  keepPlaceholder() {
    return this.instance.applyFilters("isKeepingPlaceholder", this.isLoading(), this);
  }
  /**
   * Destroy the content
   */
  destroy() {
    this.hasSlide = !1, this.slide = void 0, !this.instance.dispatch("contentDestroy", {
      content: this
    }).defaultPrevented && (this.remove(), this.placeholder && (this.placeholder.destroy(), this.placeholder = void 0), this.isImageContent() && this.element && (this.element.onload = null, this.element.onerror = null, this.element = void 0));
  }
  /**
   * Display error message
   */
  displayError() {
    if (this.slide) {
      var t, e;
      let i = Z("pswp__error-msg", "div");
      i.innerText = (t = (e = this.instance.options) === null || e === void 0 ? void 0 : e.errorMsg) !== null && t !== void 0 ? t : "", i = /** @type {HTMLDivElement} */
      this.instance.applyFilters("contentErrorElement", i, this), this.element = Z("pswp__content pswp__error-msg-container", "div"), this.element.appendChild(i), this.slide.container.innerText = "", this.slide.container.appendChild(this.element), this.slide.updateContentSize(!0), this.removePlaceholder();
    }
  }
  /**
   * Append the content
   */
  append() {
    if (this.isAttached || !this.element)
      return;
    if (this.isAttached = !0, this.state === N.ERROR) {
      this.displayError();
      return;
    }
    if (this.instance.dispatch("contentAppend", {
      content: this
    }).defaultPrevented)
      return;
    const t = "decode" in this.element;
    this.isImageContent() ? t && this.slide && (!this.slide.isActive || Je()) ? (this.isDecoding = !0, this.element.decode().catch(() => {
    }).finally(() => {
      this.isDecoding = !1, this.appendImage();
    })) : this.appendImage() : this.slide && !this.element.parentNode && this.slide.container.appendChild(this.element);
  }
  /**
   * Activate the slide,
   * active slide is generally the current one,
   * meaning the user can see it.
   */
  activate() {
    this.instance.dispatch("contentActivate", {
      content: this
    }).defaultPrevented || !this.slide || (this.isImageContent() && this.isDecoding && !Je() ? this.appendImage() : this.isError() && this.load(!1, !0), this.slide.holderElement && this.slide.holderElement.setAttribute("aria-hidden", "false"));
  }
  /**
   * Deactivate the content
   */
  deactivate() {
    this.instance.dispatch("contentDeactivate", {
      content: this
    }), this.slide && this.slide.holderElement && this.slide.holderElement.setAttribute("aria-hidden", "true");
  }
  /**
   * Remove the content from DOM
   */
  remove() {
    this.isAttached = !1, !this.instance.dispatch("contentRemove", {
      content: this
    }).defaultPrevented && (this.element && this.element.parentNode && this.element.remove(), this.placeholder && this.placeholder.element && this.placeholder.element.remove());
  }
  /**
   * Append the image content to slide container
   */
  appendImage() {
    this.isAttached && (this.instance.dispatch("contentAppendImage", {
      content: this
    }).defaultPrevented || (this.slide && this.element && !this.element.parentNode && this.slide.container.appendChild(this.element), (this.state === N.LOADED || this.state === N.ERROR) && this.removePlaceholder()));
  }
};
const Dr = 5;
function es(s, t, e) {
  const i = t.createContentFromData(s, e);
  let n;
  const {
    options: r
  } = t;
  if (r) {
    n = new Ji(r, s, -1);
    let o;
    t.pswp ? o = t.pswp.viewportSize : o = ji(r, t);
    const l = Qi(r, o, s, e);
    n.update(i.width, i.height, l);
  }
  return i.lazyLoad(), n && i.setDisplayedSize(Math.ceil(i.width * n.initial), Math.ceil(i.height * n.initial)), i;
}
function Mr(s, t) {
  const e = t.getItemData(s);
  if (!t.dispatch("lazyLoadSlide", {
    index: s,
    itemData: e
  }).defaultPrevented)
    return es(e, t, s);
}
class Rr {
  /**
   * @param {PhotoSwipe} pswp
   */
  constructor(t) {
    this.pswp = t, this.limit = Math.max(t.options.preload[0] + t.options.preload[1] + 1, Dr), this._cachedItems = [];
  }
  /**
   * Lazy load nearby slides based on `preload` option.
   *
   * @param {number} [diff] Difference between slide indexes that was changed recently, or 0.
   */
  updateLazy(t) {
    const {
      pswp: e
    } = this;
    if (e.dispatch("lazyLoad").defaultPrevented)
      return;
    const {
      preload: i
    } = e.options, n = t === void 0 ? !0 : t >= 0;
    let r;
    for (r = 0; r <= i[1]; r++)
      this.loadSlideByIndex(e.currIndex + (n ? r : -r));
    for (r = 1; r <= i[0]; r++)
      this.loadSlideByIndex(e.currIndex + (n ? -r : r));
  }
  /**
   * @param {number} initialIndex
   */
  loadSlideByIndex(t) {
    const e = this.pswp.getLoopedIndex(t);
    let i = this.getContentByIndex(e);
    i || (i = Mr(e, this.pswp), i && this.addToCache(i));
  }
  /**
   * @param {Slide} slide
   * @returns {Content}
   */
  getContentBySlide(t) {
    let e = this.getContentByIndex(t.index);
    return e || (e = this.pswp.createContentFromData(t.data, t.index), this.addToCache(e)), e.setSlide(t), e;
  }
  /**
   * @param {Content} content
   */
  addToCache(t) {
    if (this.removeByIndex(t.index), this._cachedItems.push(t), this._cachedItems.length > this.limit) {
      const e = this._cachedItems.findIndex((i) => !i.isAttached && !i.hasSlide);
      e !== -1 && this._cachedItems.splice(e, 1)[0].destroy();
    }
  }
  /**
   * Removes an image from cache, does not destroy() it, just removes.
   *
   * @param {number} index
   */
  removeByIndex(t) {
    const e = this._cachedItems.findIndex((i) => i.index === t);
    e !== -1 && this._cachedItems.splice(e, 1);
  }
  /**
   * @param {number} index
   * @returns {Content | undefined}
   */
  getContentByIndex(t) {
    return this._cachedItems.find((e) => e.index === t);
  }
  destroy() {
    this._cachedItems.forEach((t) => t.destroy()), this._cachedItems = [];
  }
}
let kr = class extends Tr {
  /**
   * Get total number of slides
   *
   * @returns {number}
   */
  getNumItems() {
    var t;
    let e = 0;
    const i = (t = this.options) === null || t === void 0 ? void 0 : t.dataSource;
    i && "length" in i ? e = i.length : i && "gallery" in i && (i.items || (i.items = this._getGalleryDOMElements(i.gallery)), i.items && (e = i.items.length));
    const n = this.dispatch("numItems", {
      dataSource: i,
      numItems: e
    });
    return this.applyFilters("numItems", n.numItems, i);
  }
  /**
   * @param {SlideData} slideData
   * @param {number} index
   * @returns {Content}
   */
  createContentFromData(t, e) {
    return new Or(t, this, e);
  }
  /**
   * Get item data by index.
   *
   * "item data" should contain normalized information that PhotoSwipe needs to generate a slide.
   * For example, it may contain properties like
   * `src`, `srcset`, `w`, `h`, which will be used to generate a slide with image.
   *
   * @param {number} index
   * @returns {SlideData}
   */
  getItemData(t) {
    var e;
    const i = (e = this.options) === null || e === void 0 ? void 0 : e.dataSource;
    let n = {};
    Array.isArray(i) ? n = i[t] : i && "gallery" in i && (i.items || (i.items = this._getGalleryDOMElements(i.gallery)), n = i.items[t]);
    let r = n;
    r instanceof Element && (r = this._domElementToItemData(r));
    const o = this.dispatch("itemData", {
      itemData: r || {},
      index: t
    });
    return this.applyFilters("itemData", o.itemData, t);
  }
  /**
   * Get array of gallery DOM elements,
   * based on childSelector and gallery element.
   *
   * @param {HTMLElement} galleryElement
   * @returns {HTMLElement[]}
   */
  _getGalleryDOMElements(t) {
    var e, i;
    return (e = this.options) !== null && e !== void 0 && e.children || (i = this.options) !== null && i !== void 0 && i.childSelector ? Wn(this.options.children, this.options.childSelector, t) || [] : [t];
  }
  /**
   * Converts DOM element to item data object.
   *
   * @param {HTMLElement} element DOM element
   * @returns {SlideData}
   */
  _domElementToItemData(t) {
    const e = {
      element: t
    }, i = (
      /** @type {HTMLAnchorElement} */
      t.tagName === "A" ? t : t.querySelector("a")
    );
    if (i) {
      e.src = i.dataset.pswpSrc || i.href, i.dataset.pswpSrcset && (e.srcset = i.dataset.pswpSrcset), e.width = i.dataset.pswpWidth ? parseInt(i.dataset.pswpWidth, 10) : 0, e.height = i.dataset.pswpHeight ? parseInt(i.dataset.pswpHeight, 10) : 0, e.w = e.width, e.h = e.height, i.dataset.pswpType && (e.type = i.dataset.pswpType);
      const r = t.querySelector("img");
      if (r) {
        var n;
        e.msrc = r.currentSrc || r.src, e.alt = (n = r.getAttribute("alt")) !== null && n !== void 0 ? n : "";
      }
      (i.dataset.pswpCropped || i.dataset.cropped) && (e.thumbCropped = !0);
    }
    return this.applyFilters("domItemData", e, t, i);
  }
  /**
   * Lazy-load by slide data
   *
   * @param {SlideData} itemData Data about the slide
   * @param {number} index
   * @returns {Content} Image that is being decoded or false.
   */
  lazyLoadData(t, e) {
    return es(t, this, e);
  }
};
const At = 3e-3;
class Zr {
  /**
   * @param {PhotoSwipe} pswp
   */
  constructor(t) {
    this.pswp = t, this.isClosed = !0, this.isOpen = !1, this.isClosing = !1, this.isOpening = !1, this._duration = void 0, this._useAnimation = !1, this._croppedZoom = !1, this._animateRootOpacity = !1, this._animateBgOpacity = !1, this._placeholder = void 0, this._opacityElement = void 0, this._cropContainer1 = void 0, this._cropContainer2 = void 0, this._thumbBounds = void 0, this._prepareOpen = this._prepareOpen.bind(this), t.on("firstZoomPan", this._prepareOpen);
  }
  open() {
    this._prepareOpen(), this._start();
  }
  close() {
    if (this.isClosed || this.isClosing || this.isOpening)
      return;
    const t = this.pswp.currSlide;
    this.isOpen = !1, this.isOpening = !1, this.isClosing = !0, this._duration = this.pswp.options.hideAnimationDuration, t && t.currZoomLevel * t.width >= this.pswp.options.maxWidthToAnimate && (this._duration = 0), this._applyStartProps(), setTimeout(() => {
      this._start();
    }, this._croppedZoom ? 30 : 0);
  }
  /** @private */
  _prepareOpen() {
    if (this.pswp.off("firstZoomPan", this._prepareOpen), !this.isOpening) {
      const t = this.pswp.currSlide;
      this.isOpening = !0, this.isClosing = !1, this._duration = this.pswp.options.showAnimationDuration, t && t.zoomLevels.initial * t.width >= this.pswp.options.maxWidthToAnimate && (this._duration = 0), this._applyStartProps();
    }
  }
  /** @private */
  _applyStartProps() {
    const {
      pswp: t
    } = this, e = this.pswp.currSlide, {
      options: i
    } = t;
    if (i.showHideAnimationType === "fade" ? (i.showHideOpacity = !0, this._thumbBounds = void 0) : i.showHideAnimationType === "none" ? (i.showHideOpacity = !1, this._duration = 0, this._thumbBounds = void 0) : this.isOpening && t._initialThumbBounds ? this._thumbBounds = t._initialThumbBounds : this._thumbBounds = this.pswp.getThumbBounds(), this._placeholder = e?.getPlaceholderElement(), t.animations.stopAll(), this._useAnimation = !!(this._duration && this._duration > 50), this._animateZoom = !!this._thumbBounds && e?.content.usePlaceholder() && (!this.isClosing || !t.mainScroll.isShifted()), !this._animateZoom)
      this._animateRootOpacity = !0, this.isOpening && e && (e.zoomAndPanToInitial(), e.applyCurrentZoomPan());
    else {
      var n;
      this._animateRootOpacity = (n = i.showHideOpacity) !== null && n !== void 0 ? n : !1;
    }
    if (this._animateBgOpacity = !this._animateRootOpacity && this.pswp.options.bgOpacity > At, this._opacityElement = this._animateRootOpacity ? t.element : t.bg, !this._useAnimation) {
      this._duration = 0, this._animateZoom = !1, this._animateBgOpacity = !1, this._animateRootOpacity = !0, this.isOpening && (t.element && (t.element.style.opacity = String(At)), t.applyBgOpacity(1));
      return;
    }
    if (this._animateZoom && this._thumbBounds && this._thumbBounds.innerRect) {
      var r;
      this._croppedZoom = !0, this._cropContainer1 = this.pswp.container, this._cropContainer2 = (r = this.pswp.currSlide) === null || r === void 0 ? void 0 : r.holderElement, t.container && (t.container.style.overflow = "hidden", t.container.style.width = t.viewportSize.x + "px");
    } else
      this._croppedZoom = !1;
    this.isOpening ? (this._animateRootOpacity ? (t.element && (t.element.style.opacity = String(At)), t.applyBgOpacity(1)) : (this._animateBgOpacity && t.bg && (t.bg.style.opacity = String(At)), t.element && (t.element.style.opacity = "1")), this._animateZoom && (this._setClosedStateZoomPan(), this._placeholder && (this._placeholder.style.willChange = "transform", this._placeholder.style.opacity = String(At)))) : this.isClosing && (t.mainScroll.itemHolders[0] && (t.mainScroll.itemHolders[0].el.style.display = "none"), t.mainScroll.itemHolders[2] && (t.mainScroll.itemHolders[2].el.style.display = "none"), this._croppedZoom && t.mainScroll.x !== 0 && (t.mainScroll.resetPosition(), t.mainScroll.resize()));
  }
  /** @private */
  _start() {
    this.isOpening && this._useAnimation && this._placeholder && this._placeholder.tagName === "IMG" ? new Promise((t) => {
      let e = !1, i = !0;
      $n(
        /** @type {HTMLImageElement} */
        this._placeholder
      ).finally(() => {
        e = !0, i || t(!0);
      }), setTimeout(() => {
        i = !1, e && t(!0);
      }, 50), setTimeout(t, 250);
    }).finally(() => this._initiate()) : this._initiate();
  }
  /** @private */
  _initiate() {
    var t, e;
    (t = this.pswp.element) === null || t === void 0 || t.style.setProperty("--pswp-transition-duration", this._duration + "ms"), this.pswp.dispatch(this.isOpening ? "openingAnimationStart" : "closingAnimationStart"), this.pswp.dispatch(
      /** @type {'initialZoomIn' | 'initialZoomOut'} */
      "initialZoom" + (this.isOpening ? "In" : "Out")
    ), (e = this.pswp.element) === null || e === void 0 || e.classList.toggle("pswp--ui-visible", this.isOpening), this.isOpening ? (this._placeholder && (this._placeholder.style.opacity = "1"), this._animateToOpenState()) : this.isClosing && this._animateToClosedState(), this._useAnimation || this._onAnimationComplete();
  }
  /** @private */
  _onAnimationComplete() {
    const {
      pswp: t
    } = this;
    if (this.isOpen = this.isOpening, this.isClosed = this.isClosing, this.isOpening = !1, this.isClosing = !1, t.dispatch(this.isOpen ? "openingAnimationEnd" : "closingAnimationEnd"), t.dispatch(
      /** @type {'initialZoomInEnd' | 'initialZoomOutEnd'} */
      "initialZoom" + (this.isOpen ? "InEnd" : "OutEnd")
    ), this.isClosed)
      t.destroy();
    else if (this.isOpen) {
      var e;
      this._animateZoom && t.container && (t.container.style.overflow = "visible", t.container.style.width = "100%"), (e = t.currSlide) === null || e === void 0 || e.applyCurrentZoomPan();
    }
  }
  /** @private */
  _animateToOpenState() {
    const {
      pswp: t
    } = this;
    this._animateZoom && (this._croppedZoom && this._cropContainer1 && this._cropContainer2 && (this._animateTo(this._cropContainer1, "transform", "translate3d(0,0,0)"), this._animateTo(this._cropContainer2, "transform", "none")), t.currSlide && (t.currSlide.zoomAndPanToInitial(), this._animateTo(t.currSlide.container, "transform", t.currSlide.getCurrentTransform()))), this._animateBgOpacity && t.bg && this._animateTo(t.bg, "opacity", String(t.options.bgOpacity)), this._animateRootOpacity && t.element && this._animateTo(t.element, "opacity", "1");
  }
  /** @private */
  _animateToClosedState() {
    const {
      pswp: t
    } = this;
    this._animateZoom && this._setClosedStateZoomPan(!0), this._animateBgOpacity && t.bgOpacity > 0.01 && t.bg && this._animateTo(t.bg, "opacity", "0"), this._animateRootOpacity && t.element && this._animateTo(t.element, "opacity", "0");
  }
  /**
   * @private
   * @param {boolean} [animate]
   */
  _setClosedStateZoomPan(t) {
    if (!this._thumbBounds) return;
    const {
      pswp: e
    } = this, {
      innerRect: i
    } = this._thumbBounds, {
      currSlide: n,
      viewportSize: r
    } = e;
    if (this._croppedZoom && i && this._cropContainer1 && this._cropContainer2) {
      const o = -r.x + (this._thumbBounds.x - i.x) + i.w, l = -r.y + (this._thumbBounds.y - i.y) + i.h, a = r.x - i.w, h = r.y - i.h;
      t ? (this._animateTo(this._cropContainer1, "transform", Ft(o, l)), this._animateTo(this._cropContainer2, "transform", Ft(a, h))) : (vt(this._cropContainer1, o, l), vt(this._cropContainer2, a, h));
    }
    n && (P(n.pan, i || this._thumbBounds), n.currZoomLevel = this._thumbBounds.w / n.width, t ? this._animateTo(n.container, "transform", n.getCurrentTransform()) : n.applyCurrentZoomPan());
  }
  /**
   * @private
   * @param {HTMLElement} target
   * @param {'transform' | 'opacity'} prop
   * @param {string} propValue
   */
  _animateTo(t, e, i) {
    if (!this._duration) {
      t.style[e] = i;
      return;
    }
    const {
      animations: n
    } = this.pswp, r = {
      duration: this._duration,
      easing: this.pswp.options.easing,
      onComplete: () => {
        n.activeAnimations.length || this._onAnimationComplete();
      },
      target: t
    };
    r[e] = i, n.startTransition(r);
  }
}
const Fr = {
  allowPanToNext: !0,
  spacing: 0.1,
  loop: !0,
  pinchToClose: !0,
  closeOnVerticalDrag: !0,
  hideAnimationDuration: 333,
  showAnimationDuration: 333,
  zoomAnimationDuration: 333,
  escKey: !0,
  arrowKeys: !0,
  trapFocus: !0,
  returnFocus: !0,
  maxWidthToAnimate: 4e3,
  clickToCloseNonZoomable: !0,
  imageClickAction: "zoom-or-close",
  bgClickAction: "close",
  tapAction: "toggle-controls",
  doubleTapAction: "zoom",
  indexIndicatorSep: " / ",
  preloaderDelay: 2e3,
  bgOpacity: 0.8,
  index: 0,
  errorMsg: "The image cannot be loaded",
  preload: [1, 2],
  easing: "cubic-bezier(.4,0,.22,1)"
};
class Nr extends kr {
  /**
   * @param {PhotoSwipeOptions} [options]
   */
  constructor(t) {
    super(), this.options = this._prepareOptions(t || {}), this.offset = {
      x: 0,
      y: 0
    }, this._prevViewportSize = {
      x: 0,
      y: 0
    }, this.viewportSize = {
      x: 0,
      y: 0
    }, this.bgOpacity = 1, this.currIndex = 0, this.potentialIndex = 0, this.isOpen = !1, this.isDestroying = !1, this.hasMouse = !1, this._initialItemData = {}, this._initialThumbBounds = void 0, this.topBar = void 0, this.element = void 0, this.template = void 0, this.container = void 0, this.scrollWrap = void 0, this.currSlide = void 0, this.events = new Vn(), this.animations = new mr(), this.mainScroll = new or(this), this.gestures = new nr(this), this.opener = new Zr(this), this.keyboard = new ar(this), this.contentLoader = new Rr(this);
  }
  /** @returns {boolean} */
  init() {
    if (this.isOpen || this.isDestroying)
      return !1;
    this.isOpen = !0, this.dispatch("init"), this.dispatch("beforeOpen"), this._createMainStructure();
    let t = "pswp--open";
    return this.gestures.supportsTouch && (t += " pswp--touch"), this.options.mainClass && (t += " " + this.options.mainClass), this.element && (this.element.className += " " + t), this.currIndex = this.options.index || 0, this.potentialIndex = this.currIndex, this.dispatch("firstUpdate"), this.scrollWheel = new vr(this), (Number.isNaN(this.currIndex) || this.currIndex < 0 || this.currIndex >= this.getNumItems()) && (this.currIndex = 0), this.gestures.supportsTouch || this.mouseDetected(), this.updateSize(), this.offset.y = window.pageYOffset, this._initialItemData = this.getItemData(this.currIndex), this.dispatch("gettingData", {
      index: this.currIndex,
      data: this._initialItemData,
      slide: void 0
    }), this._initialThumbBounds = this.getThumbBounds(), this.dispatch("initialLayout"), this.on("openingAnimationEnd", () => {
      const {
        itemHolders: e
      } = this.mainScroll;
      e[0] && (e[0].el.style.display = "block", this.setContent(e[0], this.currIndex - 1)), e[2] && (e[2].el.style.display = "block", this.setContent(e[2], this.currIndex + 1)), this.appendHeavy(), this.contentLoader.updateLazy(), this.events.add(window, "resize", this._handlePageResize.bind(this)), this.events.add(window, "scroll", this._updatePageScrollOffset.bind(this)), this.dispatch("bindEvents");
    }), this.mainScroll.itemHolders[1] && this.setContent(this.mainScroll.itemHolders[1], this.currIndex), this.dispatch("change"), this.opener.open(), this.dispatch("afterInit"), !0;
  }
  /**
   * Get looped slide index
   * (for example, -1 will return the last slide)
   *
   * @param {number} index
   * @returns {number}
   */
  getLoopedIndex(t) {
    const e = this.getNumItems();
    return this.options.loop && (t > e - 1 && (t -= e), t < 0 && (t += e)), $t(t, 0, e - 1);
  }
  appendHeavy() {
    this.mainScroll.itemHolders.forEach((t) => {
      var e;
      (e = t.slide) === null || e === void 0 || e.appendHeavy();
    });
  }
  /**
   * Change the slide
   * @param {number} index New index
   */
  goTo(t) {
    this.mainScroll.moveIndexBy(this.getLoopedIndex(t) - this.potentialIndex);
  }
  /**
   * Go to the next slide.
   */
  next() {
    this.goTo(this.potentialIndex + 1);
  }
  /**
   * Go to the previous slide.
   */
  prev() {
    this.goTo(this.potentialIndex - 1);
  }
  /**
   * @see slide/slide.js zoomTo
   *
   * @param {Parameters<Slide['zoomTo']>} args
   */
  zoomTo(...t) {
    var e;
    (e = this.currSlide) === null || e === void 0 || e.zoomTo(...t);
  }
  /**
   * @see slide/slide.js toggleZoom
   */
  toggleZoom() {
    var t;
    (t = this.currSlide) === null || t === void 0 || t.toggleZoom();
  }
  /**
   * Close the gallery.
   * After closing transition ends - destroy it
   */
  close() {
    !this.opener.isOpen || this.isDestroying || (this.isDestroying = !0, this.dispatch("close"), this.events.removeAll(), this.opener.close());
  }
  /**
   * Destroys the gallery:
   * - instantly closes the gallery
   * - unbinds events,
   * - cleans intervals and timeouts
   * - removes elements from DOM
   */
  destroy() {
    var t;
    if (!this.isDestroying) {
      this.options.showHideAnimationType = "none", this.close();
      return;
    }
    this.dispatch("destroy"), this._listeners = {}, this.scrollWrap && (this.scrollWrap.ontouchmove = null, this.scrollWrap.ontouchend = null), (t = this.element) === null || t === void 0 || t.remove(), this.mainScroll.itemHolders.forEach((e) => {
      var i;
      (i = e.slide) === null || i === void 0 || i.destroy();
    }), this.contentLoader.destroy(), this.events.removeAll();
  }
  /**
   * Refresh/reload content of a slide by its index
   *
   * @param {number} slideIndex
   */
  refreshSlideContent(t) {
    this.contentLoader.removeByIndex(t), this.mainScroll.itemHolders.forEach((e, i) => {
      var n, r;
      let o = ((n = (r = this.currSlide) === null || r === void 0 ? void 0 : r.index) !== null && n !== void 0 ? n : 0) - 1 + i;
      if (this.canLoop() && (o = this.getLoopedIndex(o)), o === t && (this.setContent(e, t, !0), i === 1)) {
        var l;
        this.currSlide = e.slide, (l = e.slide) === null || l === void 0 || l.setIsActive(!0);
      }
    }), this.dispatch("change");
  }
  /**
   * Set slide content
   *
   * @param {ItemHolder} holder mainScroll.itemHolders array item
   * @param {number} index Slide index
   * @param {boolean} [force] If content should be set even if index wasn't changed
   */
  setContent(t, e, i) {
    if (this.canLoop() && (e = this.getLoopedIndex(e)), t.slide) {
      if (t.slide.index === e && !i)
        return;
      t.slide.destroy(), t.slide = void 0;
    }
    if (!this.canLoop() && (e < 0 || e >= this.getNumItems()))
      return;
    const n = this.getItemData(e);
    t.slide = new Un(n, e, this), e === this.currIndex && (this.currSlide = t.slide), t.slide.append(t.el);
  }
  /** @returns {Point} */
  getViewportCenterPoint() {
    return {
      x: this.viewportSize.x / 2,
      y: this.viewportSize.y / 2
    };
  }
  /**
   * Update size of all elements.
   * Executed on init and on page resize.
   *
   * @param {boolean} [force] Update size even if size of viewport was not changed.
   */
  updateSize(t) {
    if (this.isDestroying)
      return;
    const e = ji(this.options, this);
    !t && Mt(e, this._prevViewportSize) || (P(this._prevViewportSize, e), this.dispatch("beforeResize"), P(this.viewportSize, this._prevViewportSize), this._updatePageScrollOffset(), this.dispatch("viewportSize"), this.mainScroll.resize(this.opener.isOpen), !this.hasMouse && window.matchMedia("(any-hover: hover)").matches && this.mouseDetected(), this.dispatch("resize"));
  }
  /**
   * @param {number} opacity
   */
  applyBgOpacity(t) {
    this.bgOpacity = Math.max(t, 0), this.bg && (this.bg.style.opacity = String(this.bgOpacity * this.options.bgOpacity));
  }
  /**
   * Whether mouse is detected
   */
  mouseDetected() {
    if (!this.hasMouse) {
      var t;
      this.hasMouse = !0, (t = this.element) === null || t === void 0 || t.classList.add("pswp--has_mouse");
    }
  }
  /**
   * Page resize event handler
   *
   * @private
   */
  _handlePageResize() {
    this.updateSize(), /iPhone|iPad|iPod/i.test(window.navigator.userAgent) && setTimeout(() => {
      this.updateSize();
    }, 500);
  }
  /**
   * Page scroll offset is used
   * to get correct coordinates
   * relative to PhotoSwipe viewport.
   *
   * @private
   */
  _updatePageScrollOffset() {
    this.setScrollOffset(0, window.pageYOffset);
  }
  /**
   * @param {number} x
   * @param {number} y
   */
  setScrollOffset(t, e) {
    this.offset.x = t, this.offset.y = e, this.dispatch("updateScrollOffset");
  }
  /**
   * Create main HTML structure of PhotoSwipe,
   * and add it to DOM
   *
   * @private
   */
  _createMainStructure() {
    this.element = Z("pswp", "div"), this.element.setAttribute("tabindex", "-1"), this.element.setAttribute("role", "dialog"), this.template = this.element, this.bg = Z("pswp__bg", "div", this.element), this.scrollWrap = Z("pswp__scroll-wrap", "section", this.element), this.container = Z("pswp__container", "div", this.scrollWrap), this.scrollWrap.setAttribute("aria-roledescription", "carousel"), this.container.setAttribute("aria-live", "off"), this.container.setAttribute("id", "pswp__items"), this.mainScroll.appendHolders(), this.ui = new Er(this), this.ui.init(), (this.options.appendToEl || document.body).appendChild(this.element);
  }
  /**
   * Get position and dimensions of small thumbnail
   *   {x:,y:,w:}
   *
   * Height is optional (calculated based on the large image)
   *
   * @returns {Bounds | undefined}
   */
  getThumbBounds() {
    return Cr(this.currIndex, this.currSlide ? this.currSlide.data : this._initialItemData, this);
  }
  /**
   * If the PhotoSwipe can have continuous loop
   * @returns Boolean
   */
  canLoop() {
    return this.options.loop && this.getNumItems() > 2;
  }
  /**
   * @private
   * @param {PhotoSwipeOptions} options
   * @returns {PreparedPhotoSwipeOptions}
   */
  _prepareOptions(t) {
    return window.matchMedia("(prefers-reduced-motion), (update: slow)").matches && (t.showHideAnimationType = "none", t.zoomAnimationDuration = 0), {
      ...Fr,
      ...t
    };
  }
}
function Tt(s, t, e) {
  const i = document.createElement(t);
  return s && (i.className = s), e && e.appendChild(i), i;
}
function Br(s, t, e) {
  let i = `translate3d(${s}px,0px,0)`;
  return e !== void 0 && (i += ` scale3d(${e},${e},1)`), i;
}
function Ae(s, t, e) {
  s.style.width = typeof t == "number" ? `${t}px` : t, s.style.height = typeof e == "number" ? `${e}px` : e;
}
const B = {
  IDLE: "idle",
  LOADING: "loading",
  LOADED: "loaded",
  ERROR: "error"
};
function $r(s) {
  return "button" in s && s.button === 1 || s.ctrlKey || s.metaKey || s.altKey || s.shiftKey;
}
function zt(s, t, e = document) {
  let i = [];
  if (s instanceof Element)
    i = [s];
  else if (s instanceof NodeList || Array.isArray(s))
    i = Array.from(s);
  else {
    const n = typeof s == "string" ? s : t;
    n && (i = Array.from(e.querySelectorAll(n)));
  }
  return i;
}
function Hr(s) {
  return typeof s == "function" && s.prototype && s.prototype.goTo;
}
function oi() {
  return !!(navigator.vendor && navigator.vendor.match(/apple/i));
}
class Wr {
  /**
   * @param {T} type
   * @param {PhotoSwipeEventsMap[T]} [details]
   */
  constructor(t, e) {
    this.type = t, this.defaultPrevented = !1, e && Object.assign(this, e);
  }
  preventDefault() {
    this.defaultPrevented = !0;
  }
}
class Vr {
  constructor() {
    this._listeners = {}, this._filters = {}, this.pswp = void 0, this.options = void 0;
  }
  /**
   * @template {keyof PhotoSwipeFiltersMap} T
   * @param {T} name
   * @param {PhotoSwipeFiltersMap[T]} fn
   * @param {number} priority
   */
  addFilter(t, e, i = 100) {
    var n, r, o;
    this._filters[t] || (this._filters[t] = []), (n = this._filters[t]) === null || n === void 0 || n.push({
      fn: e,
      priority: i
    }), (r = this._filters[t]) === null || r === void 0 || r.sort((l, a) => l.priority - a.priority), (o = this.pswp) === null || o === void 0 || o.addFilter(t, e, i);
  }
  /**
   * @template {keyof PhotoSwipeFiltersMap} T
   * @param {T} name
   * @param {PhotoSwipeFiltersMap[T]} fn
   */
  removeFilter(t, e) {
    this._filters[t] && (this._filters[t] = this._filters[t].filter((i) => i.fn !== e)), this.pswp && this.pswp.removeFilter(t, e);
  }
  /**
   * @template {keyof PhotoSwipeFiltersMap} T
   * @param {T} name
   * @param {Parameters<PhotoSwipeFiltersMap[T]>} args
   * @returns {Parameters<PhotoSwipeFiltersMap[T]>[0]}
   */
  applyFilters(t, ...e) {
    var i;
    return (i = this._filters[t]) === null || i === void 0 || i.forEach((n) => {
      e[0] = n.fn.apply(this, e);
    }), e[0];
  }
  /**
   * @template {keyof PhotoSwipeEventsMap} T
   * @param {T} name
   * @param {EventCallback<T>} fn
   */
  on(t, e) {
    var i, n;
    this._listeners[t] || (this._listeners[t] = []), (i = this._listeners[t]) === null || i === void 0 || i.push(e), (n = this.pswp) === null || n === void 0 || n.on(t, e);
  }
  /**
   * @template {keyof PhotoSwipeEventsMap} T
   * @param {T} name
   * @param {EventCallback<T>} fn
   */
  off(t, e) {
    var i;
    this._listeners[t] && (this._listeners[t] = this._listeners[t].filter((n) => e !== n)), (i = this.pswp) === null || i === void 0 || i.off(t, e);
  }
  /**
   * @template {keyof PhotoSwipeEventsMap} T
   * @param {T} name
   * @param {PhotoSwipeEventsMap[T]} [details]
   * @returns {AugmentedEvent<T>}
   */
  dispatch(t, e) {
    var i;
    if (this.pswp)
      return this.pswp.dispatch(t, e);
    const n = (
      /** @type {AugmentedEvent<T>} */
      new Wr(t, e)
    );
    return (i = this._listeners[t]) === null || i === void 0 || i.forEach((r) => {
      r.call(this, n);
    }), n;
  }
}
class qr {
  /**
   * @param {string | false} imageSrc
   * @param {HTMLElement} container
   */
  constructor(t, e) {
    if (this.element = Tt("pswp__img pswp__img--placeholder", t ? "img" : "div", e), t) {
      const i = (
        /** @type {HTMLImageElement} */
        this.element
      );
      i.decoding = "async", i.alt = "", i.src = t, i.setAttribute("role", "presentation");
    }
    this.element.setAttribute("aria-hidden", "true");
  }
  /**
   * @param {number} width
   * @param {number} height
   */
  setDisplayedSize(t, e) {
    this.element && (this.element.tagName === "IMG" ? (Ae(this.element, 250, "auto"), this.element.style.transformOrigin = "0 0", this.element.style.transform = Br(0, 0, t / 250)) : Ae(this.element, t, e));
  }
  destroy() {
    var t;
    (t = this.element) !== null && t !== void 0 && t.parentNode && this.element.remove(), this.element = null;
  }
}
class Ur {
  /**
   * @param {SlideData} itemData Slide data
   * @param {PhotoSwipeBase} instance PhotoSwipe or PhotoSwipeLightbox instance
   * @param {number} index
   */
  constructor(t, e, i) {
    this.instance = e, this.data = t, this.index = i, this.element = void 0, this.placeholder = void 0, this.slide = void 0, this.displayedImageWidth = 0, this.displayedImageHeight = 0, this.width = Number(this.data.w) || Number(this.data.width) || 0, this.height = Number(this.data.h) || Number(this.data.height) || 0, this.isAttached = !1, this.hasSlide = !1, this.isDecoding = !1, this.state = B.IDLE, this.data.type ? this.type = this.data.type : this.data.src ? this.type = "image" : this.type = "html", this.instance.dispatch("contentInit", {
      content: this
    });
  }
  removePlaceholder() {
    this.placeholder && !this.keepPlaceholder() && setTimeout(() => {
      this.placeholder && (this.placeholder.destroy(), this.placeholder = void 0);
    }, 1e3);
  }
  /**
   * Preload content
   *
   * @param {boolean} isLazy
   * @param {boolean} [reload]
   */
  load(t, e) {
    if (this.slide && this.usePlaceholder())
      if (this.placeholder) {
        const i = this.placeholder.element;
        i && !i.parentElement && this.slide.container.prepend(i);
      } else {
        const i = this.instance.applyFilters(
          "placeholderSrc",
          // use  image-based placeholder only for the first slide,
          // as rendering (even small stretched thumbnail) is an expensive operation
          this.data.msrc && this.slide.isFirstSlide ? this.data.msrc : !1,
          this
        );
        this.placeholder = new qr(i, this.slide.container);
      }
    this.element && !e || this.instance.dispatch("contentLoad", {
      content: this,
      isLazy: t
    }).defaultPrevented || (this.isImageContent() ? (this.element = Tt("pswp__img", "img"), this.displayedImageWidth && this.loadImage(t)) : (this.element = Tt("pswp__content", "div"), this.element.innerHTML = this.data.html || ""), e && this.slide && this.slide.updateContentSize(!0));
  }
  /**
   * Preload image
   *
   * @param {boolean} isLazy
   */
  loadImage(t) {
    var e, i;
    if (!this.isImageContent() || !this.element || this.instance.dispatch("contentLoadImage", {
      content: this,
      isLazy: t
    }).defaultPrevented)
      return;
    const n = (
      /** @type HTMLImageElement */
      this.element
    );
    this.updateSrcsetSizes(), this.data.srcset && (n.srcset = this.data.srcset), n.src = (e = this.data.src) !== null && e !== void 0 ? e : "", n.alt = (i = this.data.alt) !== null && i !== void 0 ? i : "", this.state = B.LOADING, n.complete ? this.onLoaded() : (n.onload = () => {
      this.onLoaded();
    }, n.onerror = () => {
      this.onError();
    });
  }
  /**
   * Assign slide to content
   *
   * @param {Slide} slide
   */
  setSlide(t) {
    this.slide = t, this.hasSlide = !0, this.instance = t.pswp;
  }
  /**
   * Content load success handler
   */
  onLoaded() {
    this.state = B.LOADED, this.slide && this.element && (this.instance.dispatch("loadComplete", {
      slide: this.slide,
      content: this
    }), this.slide.isActive && this.slide.heavyAppended && !this.element.parentNode && (this.append(), this.slide.updateContentSize(!0)), (this.state === B.LOADED || this.state === B.ERROR) && this.removePlaceholder());
  }
  /**
   * Content load error handler
   */
  onError() {
    this.state = B.ERROR, this.slide && (this.displayError(), this.instance.dispatch("loadComplete", {
      slide: this.slide,
      isError: !0,
      content: this
    }), this.instance.dispatch("loadError", {
      slide: this.slide,
      content: this
    }));
  }
  /**
   * @returns {Boolean} If the content is currently loading
   */
  isLoading() {
    return this.instance.applyFilters("isContentLoading", this.state === B.LOADING, this);
  }
  /**
   * @returns {Boolean} If the content is in error state
   */
  isError() {
    return this.state === B.ERROR;
  }
  /**
   * @returns {boolean} If the content is image
   */
  isImageContent() {
    return this.type === "image";
  }
  /**
   * Update content size
   *
   * @param {Number} width
   * @param {Number} height
   */
  setDisplayedSize(t, e) {
    if (this.element && (this.placeholder && this.placeholder.setDisplayedSize(t, e), !this.instance.dispatch("contentResize", {
      content: this,
      width: t,
      height: e
    }).defaultPrevented && (Ae(this.element, t, e), this.isImageContent() && !this.isError()))) {
      const i = !this.displayedImageWidth && t;
      this.displayedImageWidth = t, this.displayedImageHeight = e, i ? this.loadImage(!1) : this.updateSrcsetSizes(), this.slide && this.instance.dispatch("imageSizeChange", {
        slide: this.slide,
        width: t,
        height: e,
        content: this
      });
    }
  }
  /**
   * @returns {boolean} If the content can be zoomed
   */
  isZoomable() {
    return this.instance.applyFilters("isContentZoomable", this.isImageContent() && this.state !== B.ERROR, this);
  }
  /**
   * Update image srcset sizes attribute based on width and height
   */
  updateSrcsetSizes() {
    if (!this.isImageContent() || !this.element || !this.data.srcset)
      return;
    const t = (
      /** @type HTMLImageElement */
      this.element
    ), e = this.instance.applyFilters("srcsetSizesWidth", this.displayedImageWidth, this);
    (!t.dataset.largestUsedSize || e > parseInt(t.dataset.largestUsedSize, 10)) && (t.sizes = e + "px", t.dataset.largestUsedSize = String(e));
  }
  /**
   * @returns {boolean} If content should use a placeholder (from msrc by default)
   */
  usePlaceholder() {
    return this.instance.applyFilters("useContentPlaceholder", this.isImageContent(), this);
  }
  /**
   * Preload content with lazy-loading param
   */
  lazyLoad() {
    this.instance.dispatch("contentLazyLoad", {
      content: this
    }).defaultPrevented || this.load(!0);
  }
  /**
   * @returns {boolean} If placeholder should be kept after content is loaded
   */
  keepPlaceholder() {
    return this.instance.applyFilters("isKeepingPlaceholder", this.isLoading(), this);
  }
  /**
   * Destroy the content
   */
  destroy() {
    this.hasSlide = !1, this.slide = void 0, !this.instance.dispatch("contentDestroy", {
      content: this
    }).defaultPrevented && (this.remove(), this.placeholder && (this.placeholder.destroy(), this.placeholder = void 0), this.isImageContent() && this.element && (this.element.onload = null, this.element.onerror = null, this.element = void 0));
  }
  /**
   * Display error message
   */
  displayError() {
    if (this.slide) {
      var t, e;
      let i = Tt("pswp__error-msg", "div");
      i.innerText = (t = (e = this.instance.options) === null || e === void 0 ? void 0 : e.errorMsg) !== null && t !== void 0 ? t : "", i = /** @type {HTMLDivElement} */
      this.instance.applyFilters("contentErrorElement", i, this), this.element = Tt("pswp__content pswp__error-msg-container", "div"), this.element.appendChild(i), this.slide.container.innerText = "", this.slide.container.appendChild(this.element), this.slide.updateContentSize(!0), this.removePlaceholder();
    }
  }
  /**
   * Append the content
   */
  append() {
    if (this.isAttached || !this.element)
      return;
    if (this.isAttached = !0, this.state === B.ERROR) {
      this.displayError();
      return;
    }
    if (this.instance.dispatch("contentAppend", {
      content: this
    }).defaultPrevented)
      return;
    const t = "decode" in this.element;
    this.isImageContent() ? t && this.slide && (!this.slide.isActive || oi()) ? (this.isDecoding = !0, this.element.decode().catch(() => {
    }).finally(() => {
      this.isDecoding = !1, this.appendImage();
    })) : this.appendImage() : this.slide && !this.element.parentNode && this.slide.container.appendChild(this.element);
  }
  /**
   * Activate the slide,
   * active slide is generally the current one,
   * meaning the user can see it.
   */
  activate() {
    this.instance.dispatch("contentActivate", {
      content: this
    }).defaultPrevented || !this.slide || (this.isImageContent() && this.isDecoding && !oi() ? this.appendImage() : this.isError() && this.load(!1, !0), this.slide.holderElement && this.slide.holderElement.setAttribute("aria-hidden", "false"));
  }
  /**
   * Deactivate the content
   */
  deactivate() {
    this.instance.dispatch("contentDeactivate", {
      content: this
    }), this.slide && this.slide.holderElement && this.slide.holderElement.setAttribute("aria-hidden", "true");
  }
  /**
   * Remove the content from DOM
   */
  remove() {
    this.isAttached = !1, !this.instance.dispatch("contentRemove", {
      content: this
    }).defaultPrevented && (this.element && this.element.parentNode && this.element.remove(), this.placeholder && this.placeholder.element && this.placeholder.element.remove());
  }
  /**
   * Append the image content to slide container
   */
  appendImage() {
    this.isAttached && (this.instance.dispatch("contentAppendImage", {
      content: this
    }).defaultPrevented || (this.slide && this.element && !this.element.parentNode && this.slide.container.appendChild(this.element), (this.state === B.LOADED || this.state === B.ERROR) && this.removePlaceholder()));
  }
}
function Gr(s, t) {
  if (s.getViewportSizeFn) {
    const e = s.getViewportSizeFn(s, t);
    if (e)
      return e;
  }
  return {
    x: document.documentElement.clientWidth,
    // TODO: height on mobile is very incosistent due to toolbar
    // find a way to improve this
    //
    // document.documentElement.clientHeight - doesn't seem to work well
    y: window.innerHeight
  };
}
function Gt(s, t, e, i, n) {
  let r = 0;
  if (t.paddingFn)
    r = t.paddingFn(e, i, n)[s];
  else if (t.padding)
    r = t.padding[s];
  else {
    const o = "padding" + s[0].toUpperCase() + s.slice(1);
    t[o] && (r = t[o]);
  }
  return Number(r) || 0;
}
function Kr(s, t, e, i) {
  return {
    x: t.x - Gt("left", s, t, e, i) - Gt("right", s, t, e, i),
    y: t.y - Gt("top", s, t, e, i) - Gt("bottom", s, t, e, i)
  };
}
const li = 4e3;
class Yr {
  /**
   * @param {PhotoSwipeOptions} options PhotoSwipe options
   * @param {SlideData} itemData Slide data
   * @param {number} index Slide index
   * @param {PhotoSwipe} [pswp] PhotoSwipe instance, can be undefined if not initialized yet
   */
  constructor(t, e, i, n) {
    this.pswp = n, this.options = t, this.itemData = e, this.index = i, this.panAreaSize = null, this.elementSize = null, this.fit = 1, this.fill = 1, this.vFill = 1, this.initial = 1, this.secondary = 1, this.max = 1, this.min = 1;
  }
  /**
   * Calculate initial, secondary and maximum zoom level for the specified slide.
   *
   * It should be called when either image or viewport size changes.
   *
   * @param {number} maxWidth
   * @param {number} maxHeight
   * @param {Point} panAreaSize
   */
  update(t, e, i) {
    const n = {
      x: t,
      y: e
    };
    this.elementSize = n, this.panAreaSize = i;
    const r = i.x / n.x, o = i.y / n.y;
    this.fit = Math.min(1, r < o ? r : o), this.fill = Math.min(1, r > o ? r : o), this.vFill = Math.min(1, o), this.initial = this._getInitial(), this.secondary = this._getSecondary(), this.max = Math.max(this.initial, this.secondary, this._getMax()), this.min = Math.min(this.fit, this.initial, this.secondary), this.pswp && this.pswp.dispatch("zoomLevelsUpdate", {
      zoomLevels: this,
      slideData: this.itemData
    });
  }
  /**
   * Parses user-defined zoom option.
   *
   * @private
   * @param {'initial' | 'secondary' | 'max'} optionPrefix Zoom level option prefix (initial, secondary, max)
   * @returns { number | undefined }
   */
  _parseZoomLevelOption(t) {
    const e = (
      /** @type {'initialZoomLevel' | 'secondaryZoomLevel' | 'maxZoomLevel'} */
      t + "ZoomLevel"
    ), i = this.options[e];
    if (i)
      return typeof i == "function" ? i(this) : i === "fill" ? this.fill : i === "fit" ? this.fit : Number(i);
  }
  /**
   * Get zoom level to which image will be zoomed after double-tap gesture,
   * or when user clicks on zoom icon,
   * or mouse-click on image itself.
   * If you return 1 image will be zoomed to its original size.
   *
   * @private
   * @return {number}
   */
  _getSecondary() {
    let t = this._parseZoomLevelOption("secondary");
    return t || (t = Math.min(1, this.fit * 3), this.elementSize && t * this.elementSize.x > li && (t = li / this.elementSize.x), t);
  }
  /**
   * Get initial image zoom level.
   *
   * @private
   * @return {number}
   */
  _getInitial() {
    return this._parseZoomLevelOption("initial") || this.fit;
  }
  /**
   * Maximum zoom level when user zooms
   * via zoom/pinch gesture,
   * via cmd/ctrl-wheel or via trackpad.
   *
   * @private
   * @return {number}
   */
  _getMax() {
    return this._parseZoomLevelOption("max") || Math.max(1, this.fit * 4);
  }
}
function is(s, t, e) {
  const i = t.createContentFromData(s, e);
  let n;
  const {
    options: r
  } = t;
  if (r) {
    n = new Yr(r, s, -1);
    let o;
    t.pswp ? o = t.pswp.viewportSize : o = Gr(r, t);
    const l = Kr(r, o, s, e);
    n.update(i.width, i.height, l);
  }
  return i.lazyLoad(), n && i.setDisplayedSize(Math.ceil(i.width * n.initial), Math.ceil(i.height * n.initial)), i;
}
function Xr(s, t) {
  const e = t.getItemData(s);
  if (!t.dispatch("lazyLoadSlide", {
    index: s,
    itemData: e
  }).defaultPrevented)
    return is(e, t, s);
}
class jr extends Vr {
  /**
   * Get total number of slides
   *
   * @returns {number}
   */
  getNumItems() {
    var t;
    let e = 0;
    const i = (t = this.options) === null || t === void 0 ? void 0 : t.dataSource;
    i && "length" in i ? e = i.length : i && "gallery" in i && (i.items || (i.items = this._getGalleryDOMElements(i.gallery)), i.items && (e = i.items.length));
    const n = this.dispatch("numItems", {
      dataSource: i,
      numItems: e
    });
    return this.applyFilters("numItems", n.numItems, i);
  }
  /**
   * @param {SlideData} slideData
   * @param {number} index
   * @returns {Content}
   */
  createContentFromData(t, e) {
    return new Ur(t, this, e);
  }
  /**
   * Get item data by index.
   *
   * "item data" should contain normalized information that PhotoSwipe needs to generate a slide.
   * For example, it may contain properties like
   * `src`, `srcset`, `w`, `h`, which will be used to generate a slide with image.
   *
   * @param {number} index
   * @returns {SlideData}
   */
  getItemData(t) {
    var e;
    const i = (e = this.options) === null || e === void 0 ? void 0 : e.dataSource;
    let n = {};
    Array.isArray(i) ? n = i[t] : i && "gallery" in i && (i.items || (i.items = this._getGalleryDOMElements(i.gallery)), n = i.items[t]);
    let r = n;
    r instanceof Element && (r = this._domElementToItemData(r));
    const o = this.dispatch("itemData", {
      itemData: r || {},
      index: t
    });
    return this.applyFilters("itemData", o.itemData, t);
  }
  /**
   * Get array of gallery DOM elements,
   * based on childSelector and gallery element.
   *
   * @param {HTMLElement} galleryElement
   * @returns {HTMLElement[]}
   */
  _getGalleryDOMElements(t) {
    var e, i;
    return (e = this.options) !== null && e !== void 0 && e.children || (i = this.options) !== null && i !== void 0 && i.childSelector ? zt(this.options.children, this.options.childSelector, t) || [] : [t];
  }
  /**
   * Converts DOM element to item data object.
   *
   * @param {HTMLElement} element DOM element
   * @returns {SlideData}
   */
  _domElementToItemData(t) {
    const e = {
      element: t
    }, i = (
      /** @type {HTMLAnchorElement} */
      t.tagName === "A" ? t : t.querySelector("a")
    );
    if (i) {
      e.src = i.dataset.pswpSrc || i.href, i.dataset.pswpSrcset && (e.srcset = i.dataset.pswpSrcset), e.width = i.dataset.pswpWidth ? parseInt(i.dataset.pswpWidth, 10) : 0, e.height = i.dataset.pswpHeight ? parseInt(i.dataset.pswpHeight, 10) : 0, e.w = e.width, e.h = e.height, i.dataset.pswpType && (e.type = i.dataset.pswpType);
      const r = t.querySelector("img");
      if (r) {
        var n;
        e.msrc = r.currentSrc || r.src, e.alt = (n = r.getAttribute("alt")) !== null && n !== void 0 ? n : "";
      }
      (i.dataset.pswpCropped || i.dataset.cropped) && (e.thumbCropped = !0);
    }
    return this.applyFilters("domItemData", e, t, i);
  }
  /**
   * Lazy-load by slide data
   *
   * @param {SlideData} itemData Data about the slide
   * @param {number} index
   * @returns {Content} Image that is being decoded or false.
   */
  lazyLoadData(t, e) {
    return is(t, this, e);
  }
}
class Qr extends jr {
  /**
   * @param {PhotoSwipeOptions} [options]
   */
  constructor(t) {
    super(), this.options = t || {}, this._uid = 0, this.shouldOpen = !1, this._preloadedContent = void 0, this.onThumbnailsClick = this.onThumbnailsClick.bind(this);
  }
  /**
   * Initialize lightbox, should be called only once.
   * It's not included in the main constructor, so you may bind events before it.
   */
  init() {
    zt(this.options.gallery, this.options.gallerySelector).forEach((t) => {
      t.addEventListener("click", this.onThumbnailsClick, !1);
    });
  }
  /**
   * @param {MouseEvent} e
   */
  onThumbnailsClick(t) {
    if ($r(t) || window.pswp)
      return;
    let e = {
      x: t.clientX,
      y: t.clientY
    };
    !e.x && !e.y && (e = null);
    let i = this.getClickedIndex(t);
    i = this.applyFilters("clickedIndex", i, t, this);
    const n = {
      gallery: (
        /** @type {HTMLElement} */
        t.currentTarget
      )
    };
    i >= 0 && (t.preventDefault(), this.loadAndOpen(i, n, e));
  }
  /**
   * Get index of gallery item that was clicked.
   *
   * @param {MouseEvent} e click event
   * @returns {number}
   */
  getClickedIndex(t) {
    if (this.options.getClickedIndexFn)
      return this.options.getClickedIndexFn.call(this, t);
    const e = (
      /** @type {HTMLElement} */
      t.target
    ), n = zt(
      this.options.children,
      this.options.childSelector,
      /** @type {HTMLElement} */
      t.currentTarget
    ).findIndex((r) => r === e || r.contains(e));
    return n !== -1 ? n : this.options.children || this.options.childSelector ? -1 : 0;
  }
  /**
   * Load and open PhotoSwipe
   *
   * @param {number} index
   * @param {DataSource} [dataSource]
   * @param {Point | null} [initialPoint]
   * @returns {boolean}
   */
  loadAndOpen(t, e, i) {
    if (window.pswp || !this.options)
      return !1;
    if (!e && this.options.gallery && this.options.children) {
      const n = zt(this.options.gallery);
      n[0] && (e = {
        gallery: n[0]
      });
    }
    return this.options.index = t, this.options.initialPointerPos = i, this.shouldOpen = !0, this.preload(t, e), !0;
  }
  /**
   * Load the main module and the slide content by index
   *
   * @param {number} index
   * @param {DataSource} [dataSource]
   */
  preload(t, e) {
    const {
      options: i
    } = this;
    e && (i.dataSource = e);
    const n = [], r = typeof i.pswpModule;
    if (Hr(i.pswpModule))
      n.push(Promise.resolve(
        /** @type {Type<PhotoSwipe>} */
        i.pswpModule
      ));
    else {
      if (r === "string")
        throw new Error("pswpModule as string is no longer supported");
      if (r === "function")
        n.push(
          /** @type {() => Promise<Type<PhotoSwipe>>} */
          i.pswpModule()
        );
      else
        throw new Error("pswpModule is not valid");
    }
    typeof i.openPromise == "function" && n.push(i.openPromise()), i.preloadFirstSlide !== !1 && t >= 0 && (this._preloadedContent = Xr(t, this));
    const o = ++this._uid;
    Promise.all(n).then((l) => {
      if (this.shouldOpen) {
        const a = l[0];
        this._openPhotoswipe(a, o);
      }
    });
  }
  /**
   * @private
   * @param {Type<PhotoSwipe> | { default: Type<PhotoSwipe> }} module
   * @param {number} uid
   */
  _openPhotoswipe(t, e) {
    if (e !== this._uid && this.shouldOpen || (this.shouldOpen = !1, window.pswp))
      return;
    const i = typeof t == "object" ? new t.default(this.options) : new t(this.options);
    this.pswp = i, window.pswp = i, Object.keys(this._listeners).forEach((n) => {
      var r;
      (r = this._listeners[n]) === null || r === void 0 || r.forEach((o) => {
        i.on(
          n,
          /** @type {EventCallback<typeof name>} */
          o
        );
      });
    }), Object.keys(this._filters).forEach((n) => {
      var r;
      (r = this._filters[n]) === null || r === void 0 || r.forEach((o) => {
        i.addFilter(n, o.fn, o.priority);
      });
    }), this._preloadedContent && (i.contentLoader.addToCache(this._preloadedContent), this._preloadedContent = void 0), i.on("destroy", () => {
      this.pswp = void 0, delete window.pswp;
    }), i.init();
  }
  /**
   * Unbinds all events, closes PhotoSwipe if it's open.
   */
  destroy() {
    var t;
    (t = this.pswp) === null || t === void 0 || t.destroy(), this.shouldOpen = !1, this._listeners = {}, zt(this.options.gallery, this.options.gallerySelector).forEach((e) => {
      e.removeEventListener("click", this.onThumbnailsClick, !1);
    });
  }
}
const ai = document.querySelector("[data-svelte-app]");
ai && Gi(Zn, { target: ai });
const ye = document.querySelector("[data-hero-header]");
ye && Gi(Fn, { target: ye, props: { header: ye } });
const hi = window.matchMedia("(prefers-reduced-motion: reduce)");
for (const s of document.querySelectorAll("[data-photo-gallery]")) {
  const t = new Qr({
    gallery: s,
    children: "[data-gallery-photo]",
    pswpModule: Nr,
    preload: [0, 0],
    padding: { top: 16, bottom: 16, left: 12, right: 12 },
    // PhotoSwipe's default fit never scales past the image's native size.
    initialZoomLevel: ({ panAreaSize: i, elementSize: n }) => Math.min(
      i.x / n.x,
      i.y / n.y
    ),
    secondaryZoomLevel: ({ initial: i }) => i >= 1 ? i : void 0,
    showHideAnimationType: hi.matches ? "none" : "zoom",
    zoomAnimationDuration: hi.matches ? 0 : 250
  }), e = /* @__PURE__ */ new WeakSet();
  t.on("contentLoadImage", (i) => {
    i.content.slide?.isActive || (e.add(i.content), i.preventDefault());
  }), t.on("contentActivate", ({ content: i }) => {
    e.delete(i) && i.loadImage(!1);
  }), t.init();
}
