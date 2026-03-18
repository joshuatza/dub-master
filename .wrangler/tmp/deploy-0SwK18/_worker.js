var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/@sveltejs/kit/src/exports/internal/remote-functions.js
var init_remote_functions = __esm({
  "node_modules/@sveltejs/kit/src/exports/internal/remote-functions.js"() {
  }
});

// node_modules/@sveltejs/kit/src/exports/internal/index.js
var HttpError, Redirect, SvelteKitError, ActionFailure;
var init_internal = __esm({
  "node_modules/@sveltejs/kit/src/exports/internal/index.js"() {
    init_remote_functions();
    HttpError = class {
      static {
        __name(this, "HttpError");
      }
      /**
       * @param {number} status
       * @param {{message: string} extends App.Error ? (App.Error | string | undefined) : App.Error} body
       */
      constructor(status, body2) {
        this.status = status;
        if (typeof body2 === "string") {
          this.body = { message: body2 };
        } else if (body2) {
          this.body = body2;
        } else {
          this.body = { message: `Error: ${status}` };
        }
      }
      toString() {
        return JSON.stringify(this.body);
      }
    };
    Redirect = class {
      static {
        __name(this, "Redirect");
      }
      /**
       * @param {300 | 301 | 302 | 303 | 304 | 305 | 306 | 307 | 308} status
       * @param {string} location
       */
      constructor(status, location) {
        this.status = status;
        this.location = location;
      }
    };
    SvelteKitError = class extends Error {
      static {
        __name(this, "SvelteKitError");
      }
      /**
       * @param {number} status
       * @param {string} text
       * @param {string} message
       */
      constructor(status, text2, message) {
        super(message);
        this.status = status;
        this.text = text2;
      }
    };
    ActionFailure = class {
      static {
        __name(this, "ActionFailure");
      }
      /**
       * @param {number} status
       * @param {T} data
       */
      constructor(status, data) {
        this.status = status;
        this.data = data;
      }
    };
  }
});

// node_modules/esm-env/true.js
var true_default;
var init_true = __esm({
  "node_modules/esm-env/true.js"() {
    true_default = true;
  }
});

// node_modules/esm-env/dev-fallback.js
var node_env, dev_fallback_default;
var init_dev_fallback = __esm({
  "node_modules/esm-env/dev-fallback.js"() {
    node_env = "production";
    dev_fallback_default = node_env && !node_env.toLowerCase().startsWith("prod");
  }
});

// node_modules/esm-env/false.js
var init_false = __esm({
  "node_modules/esm-env/false.js"() {
  }
});

// node_modules/esm-env/index.js
var init_esm_env = __esm({
  "node_modules/esm-env/index.js"() {
    init_true();
    init_dev_fallback();
    init_false();
  }
});

// node_modules/@sveltejs/kit/src/runtime/pathname.js
var init_pathname = __esm({
  "node_modules/@sveltejs/kit/src/runtime/pathname.js"() {
  }
});

// node_modules/@sveltejs/kit/src/runtime/utils.js
var text_encoder, text_decoder;
var init_utils = __esm({
  "node_modules/@sveltejs/kit/src/runtime/utils.js"() {
    init_esm_env();
    text_encoder = new TextEncoder();
    text_decoder = new TextDecoder();
  }
});

// node_modules/@sveltejs/kit/src/version.js
var init_version = __esm({
  "node_modules/@sveltejs/kit/src/version.js"() {
  }
});

// node_modules/@sveltejs/kit/src/exports/index.js
function error(status, body2) {
  if ((!true_default || dev_fallback_default) && (isNaN(status) || status < 400 || status > 599)) {
    throw new Error(`HTTP error status codes must be between 400 and 599 \u2014 ${status} is invalid`);
  }
  throw new HttpError(status, body2);
}
function json(data, init2) {
  const body2 = JSON.stringify(data);
  const headers2 = new Headers(init2?.headers);
  if (!headers2.has("content-length")) {
    headers2.set("content-length", text_encoder.encode(body2).byteLength.toString());
  }
  if (!headers2.has("content-type")) {
    headers2.set("content-type", "application/json");
  }
  return new Response(body2, {
    ...init2,
    headers: headers2
  });
}
function text(body2, init2) {
  const headers2 = new Headers(init2?.headers);
  if (!headers2.has("content-length")) {
    const encoded = text_encoder.encode(body2);
    headers2.set("content-length", encoded.byteLength.toString());
    return new Response(encoded, {
      ...init2,
      headers: headers2
    });
  }
  return new Response(body2, {
    ...init2,
    headers: headers2
  });
}
var init_exports = __esm({
  "node_modules/@sveltejs/kit/src/exports/index.js"() {
    init_internal();
    init_esm_env();
    init_pathname();
    init_utils();
    init_version();
    __name(error, "error");
    __name(json, "json");
    __name(text, "text");
  }
});

// node_modules/@sveltejs/kit/src/runtime/server/constants.js
var IN_WEBCONTAINER;
var init_constants = __esm({
  "node_modules/@sveltejs/kit/src/runtime/server/constants.js"() {
    IN_WEBCONTAINER = !!globalThis.process?.versions?.webcontainer;
  }
});

// node_modules/@sveltejs/kit/src/exports/internal/event.js
function with_request_store(store, fn) {
  try {
    sync_store = store;
    return als ? als.run(store, fn) : fn();
  } finally {
    if (!IN_WEBCONTAINER) {
      sync_store = null;
    }
  }
}
var sync_store, als;
var init_event = __esm({
  "node_modules/@sveltejs/kit/src/exports/internal/event.js"() {
    init_constants();
    sync_store = null;
    import("node:async_hooks").then((hooks) => als = new hooks.AsyncLocalStorage()).catch(() => {
    });
    __name(with_request_store, "with_request_store");
  }
});

// node_modules/@sveltejs/kit/src/exports/internal/server.js
function merge_tracing(event_like, current2) {
  return {
    ...event_like,
    tracing: {
      ...event_like.tracing,
      current: current2
    }
  };
}
var init_server = __esm({
  "node_modules/@sveltejs/kit/src/exports/internal/server.js"() {
    init_event();
    __name(merge_tracing, "merge_tracing");
  }
});

// .svelte-kit/output/server/chunks/utils.js
function get_relative_path(from, to) {
  const from_parts = from.split(/[/\\]/);
  const to_parts = to.split(/[/\\]/);
  from_parts.pop();
  while (from_parts[0] === to_parts[0]) {
    from_parts.shift();
    to_parts.shift();
  }
  let i = from_parts.length;
  while (i--) from_parts[i] = "..";
  return from_parts.concat(to_parts).join("/");
}
function base64_encode(bytes) {
  if (globalThis.Buffer) {
    return globalThis.Buffer.from(bytes).toString("base64");
  }
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}
function base64_decode(encoded) {
  if (globalThis.Buffer) {
    const buffer = globalThis.Buffer.from(encoded, "base64");
    return new Uint8Array(buffer);
  }
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}
var text_encoder2, text_decoder2;
var init_utils2 = __esm({
  ".svelte-kit/output/server/chunks/utils.js"() {
    text_encoder2 = new TextEncoder();
    text_decoder2 = new TextDecoder();
    __name(get_relative_path, "get_relative_path");
    __name(base64_encode, "base64_encode");
    __name(base64_decode, "base64_decode");
  }
});

// .svelte-kit/output/server/chunks/exports.js
function resolve(base2, path) {
  if (path[0] === "/" && path[1] === "/") return path;
  let url = new URL(base2, internal);
  url = new URL(path, url);
  return url.protocol === internal.protocol ? url.pathname + url.search + url.hash : url.href;
}
function normalize_path(path, trailing_slash) {
  if (path === "/" || trailing_slash === "ignore") return path;
  if (trailing_slash === "never") {
    return path.endsWith("/") ? path.slice(0, -1) : path;
  } else if (trailing_slash === "always" && !path.endsWith("/")) {
    return path + "/";
  }
  return path;
}
function decode_pathname(pathname) {
  return pathname.split("%25").map(decodeURI).join("%25");
}
function decode_params(params) {
  for (const key2 in params) {
    params[key2] = decodeURIComponent(params[key2]);
  }
  return params;
}
function make_trackable(url, callback, search_params_callback, allow_hash = false) {
  const tracked = new URL(url);
  Object.defineProperty(tracked, "searchParams", {
    value: new Proxy(tracked.searchParams, {
      get(obj, key2) {
        if (key2 === "get" || key2 === "getAll" || key2 === "has") {
          return (param, ...rest) => {
            search_params_callback(param);
            return obj[key2](param, ...rest);
          };
        }
        callback();
        const value = Reflect.get(obj, key2);
        return typeof value === "function" ? value.bind(obj) : value;
      }
    }),
    enumerable: true,
    configurable: true
  });
  const tracked_url_properties = ["href", "pathname", "search", "toString", "toJSON"];
  if (allow_hash) tracked_url_properties.push("hash");
  for (const property of tracked_url_properties) {
    Object.defineProperty(tracked, property, {
      get() {
        callback();
        return url[property];
      },
      enumerable: true,
      configurable: true
    });
  }
  {
    tracked[Symbol.for("nodejs.util.inspect.custom")] = (depth, opts, inspect) => {
      return inspect(url, opts);
    };
    tracked.searchParams[Symbol.for("nodejs.util.inspect.custom")] = (depth, opts, inspect) => {
      return inspect(url.searchParams, opts);
    };
  }
  if (!allow_hash) {
    disable_hash(tracked);
  }
  return tracked;
}
function disable_hash(url) {
  allow_nodejs_console_log(url);
  Object.defineProperty(url, "hash", {
    get() {
      throw new Error(
        "Cannot access event.url.hash. Consider using `page.url.hash` inside a component instead"
      );
    }
  });
}
function disable_search(url) {
  allow_nodejs_console_log(url);
  for (const property of ["search", "searchParams"]) {
    Object.defineProperty(url, property, {
      get() {
        throw new Error(`Cannot access url.${property} on a page with prerendering enabled`);
      }
    });
  }
}
function allow_nodejs_console_log(url) {
  {
    url[Symbol.for("nodejs.util.inspect.custom")] = (depth, opts, inspect) => {
      return inspect(new URL(url), opts);
    };
  }
}
function validator(expected) {
  function validate(module, file) {
    if (!module) return;
    for (const key2 in module) {
      if (key2[0] === "_" || expected.has(key2)) continue;
      const values = [...expected.values()];
      const hint = hint_for_supported_files(key2, file?.slice(file.lastIndexOf("."))) ?? `valid exports are ${values.join(", ")}, or anything with a '_' prefix`;
      throw new Error(`Invalid export '${key2}'${file ? ` in ${file}` : ""} (${hint})`);
    }
  }
  __name(validate, "validate");
  return validate;
}
function hint_for_supported_files(key2, ext = ".js") {
  const supported_files = [];
  if (valid_layout_exports.has(key2)) {
    supported_files.push(`+layout${ext}`);
  }
  if (valid_page_exports.has(key2)) {
    supported_files.push(`+page${ext}`);
  }
  if (valid_layout_server_exports.has(key2)) {
    supported_files.push(`+layout.server${ext}`);
  }
  if (valid_page_server_exports.has(key2)) {
    supported_files.push(`+page.server${ext}`);
  }
  if (valid_server_exports.has(key2)) {
    supported_files.push(`+server${ext}`);
  }
  if (supported_files.length > 0) {
    return `'${key2}' is a valid export in ${supported_files.slice(0, -1).join(", ")}${supported_files.length > 1 ? " or " : ""}${supported_files.at(-1)}`;
  }
}
var internal, valid_layout_exports, valid_page_exports, valid_layout_server_exports, valid_page_server_exports, valid_server_exports, validate_layout_exports, validate_page_exports, validate_layout_server_exports, validate_page_server_exports, validate_server_exports;
var init_exports2 = __esm({
  ".svelte-kit/output/server/chunks/exports.js"() {
    internal = new URL("sveltekit-internal://");
    __name(resolve, "resolve");
    __name(normalize_path, "normalize_path");
    __name(decode_pathname, "decode_pathname");
    __name(decode_params, "decode_params");
    __name(make_trackable, "make_trackable");
    __name(disable_hash, "disable_hash");
    __name(disable_search, "disable_search");
    __name(allow_nodejs_console_log, "allow_nodejs_console_log");
    __name(validator, "validator");
    __name(hint_for_supported_files, "hint_for_supported_files");
    valid_layout_exports = /* @__PURE__ */ new Set([
      "load",
      "prerender",
      "csr",
      "ssr",
      "trailingSlash",
      "config"
    ]);
    valid_page_exports = /* @__PURE__ */ new Set([...valid_layout_exports, "entries"]);
    valid_layout_server_exports = /* @__PURE__ */ new Set([...valid_layout_exports]);
    valid_page_server_exports = /* @__PURE__ */ new Set([...valid_layout_server_exports, "actions", "entries"]);
    valid_server_exports = /* @__PURE__ */ new Set([
      "GET",
      "POST",
      "PATCH",
      "PUT",
      "DELETE",
      "OPTIONS",
      "HEAD",
      "fallback",
      "prerender",
      "trailingSlash",
      "config",
      "entries"
    ]);
    validate_layout_exports = validator(valid_layout_exports);
    validate_page_exports = validator(valid_page_exports);
    validate_layout_server_exports = validator(valid_layout_server_exports);
    validate_page_server_exports = validator(valid_page_server_exports);
    validate_server_exports = validator(valid_server_exports);
  }
});

// .svelte-kit/output/server/chunks/ssr.js
function noop() {
}
function run(fn) {
  return fn();
}
function blank_object() {
  return /* @__PURE__ */ Object.create(null);
}
function run_all(fns) {
  fns.forEach(run);
}
function is_function(thing) {
  return typeof thing === "function";
}
function safe_not_equal(a, b) {
  return a != a ? b == b : a !== b || a && typeof a === "object" || typeof a === "function";
}
function subscribe(store, ...callbacks) {
  if (store == null) {
    for (const callback of callbacks) {
      callback(void 0);
    }
    return noop;
  }
  const unsub = store.subscribe(...callbacks);
  return unsub.unsubscribe ? () => unsub.unsubscribe() : unsub;
}
function set_current_component(component4) {
  current_component = component4;
}
function get_current_component() {
  if (!current_component) throw new Error("Function called outside component initialization");
  return current_component;
}
function onDestroy(fn) {
  get_current_component().$$.on_destroy.push(fn);
}
function setContext(key2, context) {
  get_current_component().$$.context.set(key2, context);
  return context;
}
function getContext(key2) {
  return get_current_component().$$.context.get(key2);
}
function ensure_array_like(array_like_or_iterator) {
  return array_like_or_iterator?.length !== void 0 ? array_like_or_iterator : Array.from(array_like_or_iterator);
}
function escape(value, is_attr = false) {
  const str = String(value);
  const pattern2 = is_attr ? ATTR_REGEX : CONTENT_REGEX;
  pattern2.lastIndex = 0;
  let escaped2 = "";
  let last = 0;
  while (pattern2.test(str)) {
    const i = pattern2.lastIndex - 1;
    const ch = str[i];
    escaped2 += str.substring(last, i) + (ch === "&" ? "&amp;" : ch === '"' ? "&quot;" : "&lt;");
    last = i + 1;
  }
  return escaped2 + str.substring(last);
}
function each(items, fn) {
  items = ensure_array_like(items);
  let str = "";
  for (let i = 0; i < items.length; i += 1) {
    str += fn(items[i], i);
  }
  return str;
}
function validate_component(component4, name) {
  if (!component4 || !component4.$$render) {
    if (name === "svelte:component") name += " this={...}";
    throw new Error(
      `<${name}> is not a valid SSR component. You may need to review your build config to ensure that dependencies are compiled, rather than imported as pre-compiled modules. Otherwise you may need to fix a <${name}>.`
    );
  }
  return component4;
}
function create_ssr_component(fn) {
  function $$render(result, props, bindings, slots, context) {
    const parent_component = current_component;
    const $$ = {
      on_destroy,
      context: new Map(context || (parent_component ? parent_component.$$.context : [])),
      // these will be immediately discarded
      on_mount: [],
      before_update: [],
      after_update: [],
      callbacks: blank_object()
    };
    set_current_component({ $$ });
    const html = fn(result, props, bindings, slots);
    set_current_component(parent_component);
    return html;
  }
  __name($$render, "$$render");
  return {
    render: /* @__PURE__ */ __name((props = {}, { $$slots = {}, context = /* @__PURE__ */ new Map() } = {}) => {
      on_destroy = [];
      const result = { title: "", head: "", css: /* @__PURE__ */ new Set() };
      const html = $$render(result, props, {}, $$slots, context);
      run_all(on_destroy);
      return {
        html,
        css: {
          code: Array.from(result.css).map((css2) => css2.code).join("\n"),
          map: null
          // TODO
        },
        head: result.title + result.head
      };
    }, "render"),
    $$render
  };
}
function add_attribute(name, value, boolean) {
  if (value == null || boolean) return "";
  const assignment = `="${escape(value, true)}"`;
  return ` ${name}${assignment}`;
}
var current_component, ATTR_REGEX, CONTENT_REGEX, missing_component, on_destroy;
var init_ssr = __esm({
  ".svelte-kit/output/server/chunks/ssr.js"() {
    __name(noop, "noop");
    __name(run, "run");
    __name(blank_object, "blank_object");
    __name(run_all, "run_all");
    __name(is_function, "is_function");
    __name(safe_not_equal, "safe_not_equal");
    __name(subscribe, "subscribe");
    __name(set_current_component, "set_current_component");
    __name(get_current_component, "get_current_component");
    __name(onDestroy, "onDestroy");
    __name(setContext, "setContext");
    __name(getContext, "getContext");
    __name(ensure_array_like, "ensure_array_like");
    ATTR_REGEX = /[&"<]/g;
    CONTENT_REGEX = /[&<]/g;
    __name(escape, "escape");
    __name(each, "each");
    missing_component = {
      $$render: /* @__PURE__ */ __name(() => "", "$$render")
    };
    __name(validate_component, "validate_component");
    __name(create_ssr_component, "create_ssr_component");
    __name(add_attribute, "add_attribute");
  }
});

// .svelte-kit/output/server/chunks/index.js
function readable(value, start) {
  return {
    subscribe: writable(value, start).subscribe
  };
}
function writable(value, start = noop) {
  let stop;
  const subscribers = /* @__PURE__ */ new Set();
  function set(new_value) {
    if (safe_not_equal(value, new_value)) {
      value = new_value;
      if (stop) {
        const run_queue = !subscriber_queue.length;
        for (const subscriber of subscribers) {
          subscriber[1]();
          subscriber_queue.push(subscriber, value);
        }
        if (run_queue) {
          for (let i = 0; i < subscriber_queue.length; i += 2) {
            subscriber_queue[i][0](subscriber_queue[i + 1]);
          }
          subscriber_queue.length = 0;
        }
      }
    }
  }
  __name(set, "set");
  function update(fn) {
    set(fn(value));
  }
  __name(update, "update");
  function subscribe2(run2, invalidate = noop) {
    const subscriber = [run2, invalidate];
    subscribers.add(subscriber);
    if (subscribers.size === 1) {
      stop = start(set, update) || noop;
    }
    run2(value);
    return () => {
      subscribers.delete(subscriber);
      if (subscribers.size === 0 && stop) {
        stop();
        stop = null;
      }
    };
  }
  __name(subscribe2, "subscribe2");
  return { set, update, subscribe: subscribe2 };
}
function derived(stores, fn, initial_value) {
  const single = !Array.isArray(stores);
  const stores_array = single ? [stores] : stores;
  if (!stores_array.every(Boolean)) {
    throw new Error("derived() expects stores as input, got a falsy value");
  }
  const auto = fn.length < 2;
  return readable(initial_value, (set, update) => {
    let started = false;
    const values = [];
    let pending = 0;
    let cleanup = noop;
    const sync = /* @__PURE__ */ __name(() => {
      if (pending) {
        return;
      }
      cleanup();
      const result = fn(single ? values[0] : values, set, update);
      if (auto) {
        set(result);
      } else {
        cleanup = is_function(result) ? result : noop;
      }
    }, "sync");
    const unsubscribers = stores_array.map(
      (store, i) => subscribe(
        store,
        (value) => {
          values[i] = value;
          pending &= ~(1 << i);
          if (started) {
            sync();
          }
        },
        () => {
          pending |= 1 << i;
        }
      )
    );
    started = true;
    sync();
    return /* @__PURE__ */ __name(function stop() {
      run_all(unsubscribers);
      cleanup();
      started = false;
    }, "stop");
  });
}
var subscriber_queue;
var init_chunks = __esm({
  ".svelte-kit/output/server/chunks/index.js"() {
    init_ssr();
    subscriber_queue = [];
    __name(readable, "readable");
    __name(writable, "writable");
    __name(derived, "derived");
  }
});

// .svelte-kit/output/server/chunks/ssr2.js
function onMount() {
}
function afterUpdate() {
}
var init_ssr2 = __esm({
  ".svelte-kit/output/server/chunks/ssr2.js"() {
    __name(onMount, "onMount");
    __name(afterUpdate, "afterUpdate");
  }
});

// node_modules/cookie/index.js
var require_cookie = __commonJS({
  "node_modules/cookie/index.js"(exports) {
    "use strict";
    exports.parse = parse3;
    exports.serialize = serialize2;
    var __toString = Object.prototype.toString;
    var fieldContentRegExp = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/;
    function parse3(str, options2) {
      if (typeof str !== "string") {
        throw new TypeError("argument str must be a string");
      }
      var obj = {};
      var opt = options2 || {};
      var dec = opt.decode || decode;
      var index4 = 0;
      while (index4 < str.length) {
        var eqIdx = str.indexOf("=", index4);
        if (eqIdx === -1) {
          break;
        }
        var endIdx = str.indexOf(";", index4);
        if (endIdx === -1) {
          endIdx = str.length;
        } else if (endIdx < eqIdx) {
          index4 = str.lastIndexOf(";", eqIdx - 1) + 1;
          continue;
        }
        var key2 = str.slice(index4, eqIdx).trim();
        if (void 0 === obj[key2]) {
          var val = str.slice(eqIdx + 1, endIdx).trim();
          if (val.charCodeAt(0) === 34) {
            val = val.slice(1, -1);
          }
          obj[key2] = tryDecode(val, dec);
        }
        index4 = endIdx + 1;
      }
      return obj;
    }
    __name(parse3, "parse");
    function serialize2(name, val, options2) {
      var opt = options2 || {};
      var enc = opt.encode || encode2;
      if (typeof enc !== "function") {
        throw new TypeError("option encode is invalid");
      }
      if (!fieldContentRegExp.test(name)) {
        throw new TypeError("argument name is invalid");
      }
      var value = enc(val);
      if (value && !fieldContentRegExp.test(value)) {
        throw new TypeError("argument val is invalid");
      }
      var str = name + "=" + value;
      if (null != opt.maxAge) {
        var maxAge = opt.maxAge - 0;
        if (isNaN(maxAge) || !isFinite(maxAge)) {
          throw new TypeError("option maxAge is invalid");
        }
        str += "; Max-Age=" + Math.floor(maxAge);
      }
      if (opt.domain) {
        if (!fieldContentRegExp.test(opt.domain)) {
          throw new TypeError("option domain is invalid");
        }
        str += "; Domain=" + opt.domain;
      }
      if (opt.path) {
        if (!fieldContentRegExp.test(opt.path)) {
          throw new TypeError("option path is invalid");
        }
        str += "; Path=" + opt.path;
      }
      if (opt.expires) {
        var expires = opt.expires;
        if (!isDate(expires) || isNaN(expires.valueOf())) {
          throw new TypeError("option expires is invalid");
        }
        str += "; Expires=" + expires.toUTCString();
      }
      if (opt.httpOnly) {
        str += "; HttpOnly";
      }
      if (opt.secure) {
        str += "; Secure";
      }
      if (opt.partitioned) {
        str += "; Partitioned";
      }
      if (opt.priority) {
        var priority = typeof opt.priority === "string" ? opt.priority.toLowerCase() : opt.priority;
        switch (priority) {
          case "low":
            str += "; Priority=Low";
            break;
          case "medium":
            str += "; Priority=Medium";
            break;
          case "high":
            str += "; Priority=High";
            break;
          default:
            throw new TypeError("option priority is invalid");
        }
      }
      if (opt.sameSite) {
        var sameSite = typeof opt.sameSite === "string" ? opt.sameSite.toLowerCase() : opt.sameSite;
        switch (sameSite) {
          case true:
            str += "; SameSite=Strict";
            break;
          case "lax":
            str += "; SameSite=Lax";
            break;
          case "strict":
            str += "; SameSite=Strict";
            break;
          case "none":
            str += "; SameSite=None";
            break;
          default:
            throw new TypeError("option sameSite is invalid");
        }
      }
      return str;
    }
    __name(serialize2, "serialize");
    function decode(str) {
      return str.indexOf("%") !== -1 ? decodeURIComponent(str) : str;
    }
    __name(decode, "decode");
    function encode2(val) {
      return encodeURIComponent(val);
    }
    __name(encode2, "encode");
    function isDate(val) {
      return __toString.call(val) === "[object Date]" || val instanceof Date;
    }
    __name(isDate, "isDate");
    function tryDecode(str, decode2) {
      try {
        return decode2(str);
      } catch (e3) {
        return str;
      }
    }
    __name(tryDecode, "tryDecode");
  }
});

// .svelte-kit/output/server/entries/pages/_layout.svelte.js
var layout_svelte_exports = {};
__export(layout_svelte_exports, {
  default: () => Layout
});
var Layout;
var init_layout_svelte = __esm({
  ".svelte-kit/output/server/entries/pages/_layout.svelte.js"() {
    init_ssr();
    Layout = create_ssr_component(($$result, $$props, $$bindings, slots) => {
      return `${slots.default ? slots.default({}) : ``}`;
    });
  }
});

// .svelte-kit/output/server/nodes/0.js
var __exports = {};
__export(__exports, {
  component: () => component,
  fonts: () => fonts,
  imports: () => imports,
  index: () => index,
  stylesheets: () => stylesheets
});
var index, component_cache, component, imports, stylesheets, fonts;
var init__ = __esm({
  ".svelte-kit/output/server/nodes/0.js"() {
    index = 0;
    component = /* @__PURE__ */ __name(async () => component_cache ??= (await Promise.resolve().then(() => (init_layout_svelte(), layout_svelte_exports))).default, "component");
    imports = ["_app/immutable/nodes/0.C6AxM-uB.js", "_app/immutable/chunks/DsBJmi_0.js", "_app/immutable/chunks/DVKJSnba.js"];
    stylesheets = ["_app/immutable/assets/0.DXWKlyM3.css"];
    fonts = [];
  }
});

// .svelte-kit/output/server/entries/fallbacks/error.svelte.js
var error_svelte_exports = {};
__export(error_svelte_exports, {
  default: () => Error$1
});
var is_legacy, placeholder_url, getStores, page, Error$1;
var init_error_svelte = __esm({
  ".svelte-kit/output/server/entries/fallbacks/error.svelte.js"() {
    init_ssr();
    init_internal();
    init_exports2();
    init_utils2();
    init_server();
    init_ssr2();
    is_legacy = onMount.toString().includes("$$") || /function \w+\(\) \{\}/.test(onMount.toString());
    placeholder_url = "a:";
    if (is_legacy) {
      ({
        data: {},
        form: null,
        error: null,
        params: {},
        route: { id: null },
        state: {},
        status: -1,
        url: new URL(placeholder_url)
      });
    }
    getStores = /* @__PURE__ */ __name(() => {
      const stores = getContext("__svelte__");
      return {
        /** @type {typeof page} */
        page: {
          subscribe: stores.page.subscribe
        },
        /** @type {typeof navigating} */
        navigating: {
          subscribe: stores.navigating.subscribe
        },
        /** @type {typeof updated} */
        updated: stores.updated
      };
    }, "getStores");
    page = {
      subscribe(fn) {
        const store = getStores().page;
        return store.subscribe(fn);
      }
    };
    Error$1 = create_ssr_component(($$result, $$props, $$bindings, slots) => {
      let $page, $$unsubscribe_page;
      $$unsubscribe_page = subscribe(page, (value) => $page = value);
      $$unsubscribe_page();
      return `<h1>${escape($page.status)}</h1> <p>${escape($page.error?.message)}</p>`;
    });
  }
});

// .svelte-kit/output/server/nodes/1.js
var __exports2 = {};
__export(__exports2, {
  component: () => component2,
  fonts: () => fonts2,
  imports: () => imports2,
  index: () => index2,
  stylesheets: () => stylesheets2
});
var index2, component_cache2, component2, imports2, stylesheets2, fonts2;
var init__2 = __esm({
  ".svelte-kit/output/server/nodes/1.js"() {
    index2 = 1;
    component2 = /* @__PURE__ */ __name(async () => component_cache2 ??= (await Promise.resolve().then(() => (init_error_svelte(), error_svelte_exports))).default, "component");
    imports2 = ["_app/immutable/nodes/1.Cjo06pF_.js", "_app/immutable/chunks/DsBJmi_0.js", "_app/immutable/chunks/DVKJSnba.js", "_app/immutable/chunks/DDekIqeC.js", "_app/immutable/chunks/DAqIg2dG.js"];
    stylesheets2 = [];
    fonts2 = [];
  }
});

// .svelte-kit/output/server/entries/pages/_page.svelte.js
var page_svelte_exports = {};
__export(page_svelte_exports, {
  default: () => Page
});
function getScale(root, mode, octave = 2, count = 14) {
  const base2 = NOTE_FREQS[root];
  const iv = MODES[mode];
  const f = [];
  for (let i = 0; i < count; i++) {
    const o2 = Math.floor(i / iv.length);
    const d = i % iv.length;
    f.push(base2 * 2 ** (octave + o2) * 2 ** (iv[d] / 12));
  }
  return f;
}
function fmtTime(s3) {
  const mins = Math.floor(s3 / 60);
  const secs = Math.floor(s3 % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
function calculateBands(data) {
  if (!data || data.length === 0) return { bass: 0, mid: 0, high: 0 };
  let bass = 0;
  for (let i = 0; i < BASS_RANGE; i++) bass += data[i];
  bass = bass / BASS_RANGE / 255;
  let mid = 0;
  for (let i = BASS_RANGE; i < BASS_RANGE + MID_RANGE; i++) mid += data[i];
  mid = mid / MID_RANGE / 255;
  let high = 0;
  for (let i = BASS_RANGE + MID_RANGE; i < BASS_RANGE + MID_RANGE + TREBLE_RANGE; i++) high += data[i];
  high = high / TREBLE_RANGE / 255;
  return { bass, mid, high };
}
function sine(f, dur) {
  const n2 = dur * SR | 0;
  const b = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    b[i] = Math.sin(2 * Math.PI * f * i / SR);
  }
  return b;
}
function saw(f, dur) {
  const n2 = dur * SR | 0;
  const b = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    b[i] = 2 * (t2 * f - Math.floor(0.5 + t2 * f));
  }
  return b;
}
function sqr(f, dur, duty = 0.5) {
  const n2 = dur * SR | 0;
  const b = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const p = i / SR * f % 1;
    b[i] = p < duty ? 1 : -1;
  }
  return b;
}
function tri(f, dur) {
  const n2 = dur * SR | 0;
  const b = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const p = i / SR * f % 1;
    b[i] = 4 * Math.abs(p - 0.5) - 1;
  }
  return b;
}
function adsr(len, a = 0.01, d = 0.1, s3 = 0.7, r3 = 0.2) {
  const e3 = new Float32Array(len);
  const A = a * SR | 0;
  const D = d * SR | 0;
  const R = r3 * SR | 0;
  const S = Math.max(len - A - D - R, 0);
  for (let i = 0; i < A && i < len; i++) e3[i] = i / A;
  for (let i = 0; i < D && A + i < len; i++) e3[A + i] = 1 - (1 - s3) * (i / D);
  for (let i = 0; i < S && A + D + i < len; i++) e3[A + D + i] = s3;
  for (let i = 0; i < R && A + D + S + i < len; i++) e3[A + D + S + i] = s3 * (1 - i / R);
  return e3;
}
function expDec(len, rate = 5) {
  const e3 = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    e3[i] = Math.exp(-rate * i / SR);
  }
  return e3;
}
function mix(a, b, g = 1) {
  const n2 = Math.min(a.length, b.length);
  for (let i = 0; i < n2; i++) a[i] += b[i] * g;
  return a;
}
function scale(a, g) {
  const o2 = new Float32Array(a.length);
  for (let i = 0; i < a.length; i++) o2[i] = a[i] * g;
  return o2;
}
function mulEnv(a, e3) {
  const n2 = Math.min(a.length, e3.length);
  const o2 = new Float32Array(n2);
  for (let i = 0; i < n2; i++) o2[i] = a[i] * e3[i];
  return o2;
}
function lp1(sig, freq) {
  const rc = 1 / (2 * Math.PI * freq);
  const dt = 1 / SR;
  const a = dt / (rc + dt);
  const o2 = new Float32Array(sig.length);
  o2[0] = sig[0] * a;
  for (let i = 1; i < sig.length; i++) {
    o2[i] = o2[i - 1] + a * (sig[i] - o2[i - 1]);
  }
  return o2;
}
function hp1(sig, freq) {
  const rc = 1 / (2 * Math.PI * freq);
  const dt = 1 / SR;
  const a = rc / (rc + dt);
  const o2 = new Float32Array(sig.length);
  o2[0] = sig[0];
  for (let i = 1; i < sig.length; i++) {
    o2[i] = a * (o2[i - 1] + sig[i] - sig[i - 1]);
  }
  return o2;
}
function softClip(sig, drive = 1.5) {
  const o2 = new Float32Array(sig.length);
  const td = Math.tanh(drive);
  for (let i = 0; i < sig.length; i++) {
    o2[i] = Math.tanh(sig[i] * drive) / td;
  }
  return o2;
}
function synthReeseBass(freq, dur, detuneCents = 12) {
  const n2 = dur * SR | 0;
  const out = new Float32Array(n2);
  const detune1 = freq * 2 ** (detuneCents / 1200);
  const detune2 = freq * 2 ** (-detuneCents / 1200);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    const saw1 = 2 * (t2 * detune1 % 1) - 1;
    const saw2 = 2 * (t2 * detune2 % 1) - 1;
    const sub = Math.sin(2 * Math.PI * freq * 0.5 * t2);
    out[i] = saw1 * 0.35 + saw2 * 0.35 + sub * 0.3;
  }
  const filtered = new Float32Array(n2);
  let y1 = 0, y2 = 0, y3 = 0, y4 = 0;
  const blockSize = 64;
  for (let block = 0; block < n2; block += blockSize) {
    const t2 = block / SR;
    const env2 = Math.exp(-3 * t2);
    const cutoff = 150 + (2e3 - 150) * env2;
    const rc = 1 / (2 * Math.PI * cutoff);
    const a = 1 / SR / (rc + 1 / SR);
    const end = Math.min(block + blockSize, n2);
    for (let i = block; i < end; i++) {
      y1 += a * (out[i] - y1);
      y2 += a * (y1 - y2);
      y3 += a * (y2 - y3);
      y4 += a * (y3 - y4);
      filtered[i] = y4;
    }
  }
  return mulEnv(scale(filtered, 0.8), adsr(n2, 0.02, 0.3, 0.7, 0.4));
}
function synthAcidLine(freq, dur, accent = false, slide = false) {
  const n2 = dur * SR | 0;
  const out = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    const phase = t2 * freq % 1;
    const sq = phase < 0.5 ? 0.7 : -0.7;
    out[i] = sq;
  }
  const filtered = new Float32Array(n2);
  let y = 0;
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    const decay = Math.exp(-8 * t2);
    const accentBoost = accent ? 1.4 : 1;
    const cutoff = 400 + (3e3 - 400) * decay * accentBoost;
    const resonance = 0.3 + (accent ? 0.2 : 0);
    const rc = 1 / (2 * Math.PI * cutoff);
    const a = 1 / SR / (rc + 1 / SR);
    const input = out[i] - y * resonance;
    y += a * (input - y + y * resonance * 0.5);
    filtered[i] = y;
  }
  const env2 = accent ? adsr(n2, 5e-3, 0.1, 0.6, 0.15) : adsr(n2, 0.01, 0.08, 0.5, 0.1);
  return mulEnv(scale(filtered, 0.5), env2);
}
function synthArpeggio(freqs, dur, rate = "8n") {
  const n2 = dur * SR | 0;
  const out = new Float32Array(n2);
  const stepDur = rate === "16n" ? Math.floor(n2 / 16) : Math.floor(n2 / 8);
  const numSteps = Math.floor(n2 / stepDur);
  for (let step = 0; step < numSteps; step++) {
    const stepStart = step * stepDur;
    const noteIdx = step % (freqs.length * 2);
    const actualIdx = noteIdx < freqs.length ? noteIdx : freqs.length * 2 - 1 - noteIdx;
    const actualFreq = freqs[actualIdx % freqs.length];
    const velocity = 0.7 + 0.3 * (step % 3) / 3;
    const envLen = Math.floor(stepDur * 0.4);
    for (let i = 0; i < envLen && stepStart + i < n2; i++) {
      const t2 = i / SR;
      const fm = Math.sin(2 * Math.PI * actualFreq * t2 + Math.sin(2 * Math.PI * actualFreq * 2 * t2) * 0.5);
      const env2 = Math.exp(-15 * t2) * velocity;
      out[stepStart + i] = fm * env2 * 0.4;
    }
  }
  return lp1(out, 4e3);
}
function synthGlitchPerc(dur, pattern2 = "random") {
  const n2 = dur * SR | 0;
  const out = new Float32Array(n2);
  const baseFreqs = [200, 400, 600, 800, 1200];
  const segmentMs = 100;
  const segmentSamples = segmentMs / 1e3 * SR | 0;
  const numSegments = Math.floor(n2 / segmentSamples);
  for (let seg = 0; seg < numSegments; seg++) {
    const segStart = seg * segmentSamples;
    const patternIdx = seg * 7 % 5;
    const freq = baseFreqs[patternIdx];
    const shift = (seg % 3 - 1) * 7;
    const shiftedFreq = freq * 2 ** (shift / 12);
    const repeats = 1 + seg % 4;
    const stutterLen = Math.floor(segmentSamples / repeats);
    for (let r3 = 0; r3 < repeats; r3++) {
      const stutterStart = segStart + r3 * stutterLen;
      const microDelay = (10 + seg % 5 * 10) / 1e3 * SR | 0;
      for (let i = 0; i < stutterLen && stutterStart + i < n2; i++) {
        const t2 = i / SR;
        const env2 = Math.exp(-30 * t2);
        const sample = Math.sin(2 * Math.PI * shiftedFreq * t2) * env2 * 0.3;
        const outPos = stutterStart + i + microDelay;
        if (outPos < n2) {
          out[outPos] += sample;
        }
      }
    }
  }
  return lp1(out, 6e3);
}
function synthSpectralPad(freqs, dur) {
  const n2 = dur * SR | 0;
  const out = new Float32Array(n2);
  const allPartials = [];
  freqs.forEach((baseFreq) => {
    for (let p = 0; p < 24; p++) {
      const detune = p % 7 * 0.5;
      const partialFreq = baseFreq * (1 + p * 0.5) * (1 + detune / 1e3);
      const lfoRate = 0.1 + p * 0.017 % 0.4;
      const lfoPhase = p * 0.3;
      const baseAmp = 1 / (p + 1) * 0.15;
      allPartials.push({ freq: partialFreq, rate: lfoRate, phase: lfoPhase, amp: baseAmp });
    }
  });
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    let sum = 0;
    for (const p of allPartials) {
      const lfo = 0.5 + 0.5 * Math.sin(2 * Math.PI * p.rate * t2 + p.phase);
      sum += Math.sin(2 * Math.PI * p.freq * t2) * p.amp * lfo;
    }
    out[i] = sum;
  }
  return mulEnv(lp1(out, 3e3), adsr(n2, 2, 1, 0.8, 3));
}
function synthTextureFreeze(freq, dur, stretchFactor = 4) {
  const n2 = dur * SR | 0;
  const out = new Float32Array(n2);
  const baseLen = Math.floor(n2 / stretchFactor);
  const base2 = new Float32Array(baseLen);
  const harmonics = [1, 1.5, 2, 2.5, 3, 4, 5.5];
  const harmonicGains = [0.4, 0.25, 0.2, 0.15, 0.1, 0.08, 0.05];
  for (let i = 0; i < baseLen; i++) {
    const t2 = i / SR;
    for (let h = 0; h < harmonics.length; h++) {
      base2[i] += Math.sin(2 * Math.PI * freq * harmonics[h] * t2) * harmonicGains[h];
    }
  }
  const grainSize = 0.1;
  const grainSamples = grainSize * SR | 0;
  const overlap = 0.5;
  const hopSize = Math.floor(grainSamples * (1 - overlap));
  const numGrains = Math.floor((baseLen - grainSamples) / hopSize);
  for (let g = 0; g < numGrains; g++) {
    const readPos = g * hopSize;
    const writePos = Math.floor(g * hopSize * stretchFactor);
    for (let i = 0; i < grainSamples && writePos + i < n2; i++) {
      const window2 = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / grainSamples);
      if (readPos + i < baseLen) {
        out[writePos + i] += base2[readPos + i] * window2 * 0.3;
      }
    }
  }
  const smear = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    for (let v = 0; v < 5; v++) {
      const modFreq = 0.1 + v * 0.05;
      const phase = Math.sin(2 * Math.PI * modFreq * t2) * 0.01;
      const delay = (v * 5 + phase * 1e3) / 1e3 * SR | 0;
      if (i - delay >= 0 && i - delay < n2) {
        smear[i] += out[i - delay] * 0.2;
      }
    }
  }
  for (let i = 0; i < n2; i++) {
    out[i] = out[i] * 0.6 + smear[i] * 0.4;
  }
  return lp1(out, 2500);
}
function synthKick(dur = 0.4) {
  const n2 = dur * SR | 0;
  const o2 = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    const f = 45 + 105 * Math.exp(-25 * t2);
    o2[i] = Math.sin(2 * Math.PI * f * i / SR) * Math.exp(-6 * t2);
  }
  const click = new Float32Array(n2);
  for (let i = 0; i < Math.min(n2, 200); i++) {
    click[i] = Math.sin(2 * Math.PI * 4e3 * i / SR) * (1 - i / 200);
  }
  return softClip(mix(scale(o2, 0.9), scale(click, 0.4), 0.3));
}
function synthSnare(dur = 0.25) {
  const n2 = dur * SR | 0;
  const tone = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    tone[i] = Math.sin(2 * Math.PI * 200 * t2) * Math.exp(-20 * t2) * 0.4;
  }
  const texture = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    texture[i] = (Math.sin(2 * Math.PI * 800 * t2) * 0.3 + Math.sin(2 * Math.PI * 1200 * t2) * 0.2 + Math.sin(2 * Math.PI * 1600 * t2) * 0.1) * Math.exp(-15 * t2);
  }
  const env2 = expDec(n2, 12);
  const out = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    out[i] = (tone[i] + texture[i] * env2[i]) * 0.5;
  }
  return out;
}
function synthRim(dur = 0.08) {
  const n2 = dur * SR | 0;
  const o2 = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    o2[i] = (Math.sin(2 * Math.PI * 800 * t2) * 0.7 + Math.sin(2 * Math.PI * 1600 * t2) * 0.2 + Math.sin(2 * Math.PI * 2400 * t2) * 0.1) * Math.exp(-50 * t2) * 0.5;
  }
  return o2;
}
function synthHHC(dur = 0.06) {
  const n2 = dur * SR | 0;
  const o2 = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    o2[i] = (Math.sin(2 * Math.PI * 6e3 * t2) * 0.4 + Math.sin(2 * Math.PI * 8e3 * t2) * 0.3 + Math.sin(2 * Math.PI * 1e4 * t2) * 0.2) * Math.exp(-40 * t2);
  }
  return scale(o2, 0.3);
}
function synthHHO(dur = 0.3) {
  const n2 = dur * SR | 0;
  const o2 = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    o2[i] = (Math.sin(2 * Math.PI * 5e3 * t2) * 0.4 + Math.sin(2 * Math.PI * 6500 * t2) * 0.3 + Math.sin(2 * Math.PI * 8e3 * t2) * 0.2) * Math.exp(-6 * t2);
  }
  return scale(o2, 0.25);
}
function synthBass(freq, dur, style = "sub") {
  const n2 = dur * SR | 0;
  let o2;
  if (style === "sub") {
    o2 = lp1(mix(scale(sine(freq, dur), 0.7), sine(freq * 0.5, dur), 0.3), 200);
  } else if (style === "round") {
    o2 = lp1(mix(mix(scale(sine(freq, dur), 0.5), tri(freq, dur), 0.3), sine(freq * 2, dur), 0.1), 600);
  } else if (style === "tight") {
    o2 = softClip(lp1(mix(scale(saw(freq, dur), 0.4), sqr(freq, dur, 0.3), 0.2), 400), 1.3);
  } else if (style === "drone") {
    o2 = lp1(mix(scale(sine(freq, dur), 0.6), sine(freq * 1.002, dur), 0.4), 300);
  } else if (style === "melodic") {
    o2 = lp1(mix(mix(scale(tri(freq, dur), 0.5), sine(freq, dur), 0.3), saw(freq, dur), 0.1), 800);
  } else {
    o2 = sine(freq, dur);
  }
  return mulEnv(scale(o2, 0.8), adsr(n2, 5e-3, 0.15, 0.6, Math.min(0.3, dur * 0.3)));
}
function synthSkank(freqs, dur = 0.08) {
  const n2 = dur * SR | 0;
  let chord = new Float32Array(n2);
  freqs.forEach((f) => {
    mix(chord, saw(f, dur), 0.15);
    mix(chord, sqr(f, dur, 0.3), 0.1);
  });
  chord = lp1(hp1(chord, 400), 3e3);
  return mulEnv(scale(chord, 0.4), expDec(n2, 15));
}
function synthPad(freqs, dur) {
  const n2 = dur * SR | 0;
  let pad = new Float32Array(n2);
  freqs.forEach((f) => {
    mix(pad, sine(f, dur), 0.25);
    mix(pad, sine(f * 1.003, dur), 0.2);
    mix(pad, sine(f * 0.997, dur), 0.2);
  });
  pad = lp1(pad, 2e3);
  return mulEnv(scale(pad, 0.5), adsr(n2, 0.5, 0.3, 0.7, 0.8));
}
function synthMelodica(freq, dur) {
  const n2 = dur * SR | 0;
  let o2 = mix(scale(sqr(freq, dur, 0.4), 0.3), sine(freq, dur), 0.4);
  const texture = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / SR;
    texture[i] = Math.sin(2 * Math.PI * freq * 0.5 * t2) * 0.02 * Math.exp(-5 * t2);
  }
  o2 = mix(o2, texture, 1);
  o2 = lp1(o2, 3e3);
  return mulEnv(scale(o2, 0.4), adsr(n2, 0.08, 0.1, 0.7, 0.15));
}
function synthPsyRiser(dur, startFreq = 200, endFreq = 8e3) {
  const n2 = dur * SR | 0;
  const out = new Float32Array(n2);
  for (let i = 0; i < n2; i++) {
    const t2 = i / n2;
    const env2 = t2 * t2;
    const freq = startFreq * (endFreq / startFreq) ** t2;
    const phase = freq * i / SR % (2 * Math.PI);
    out[i] = (Math.sin(phase) * 0.5 + Math.sin(phase * 2) * 0.25 + Math.sin(phase * 3) * 0.125) * env2;
  }
  const filtered = new Float32Array(n2);
  let y = 0;
  for (let i = 0; i < n2; i++) {
    const t2 = i / n2;
    const cutoff = 500 + (8e3 - 500) * t2 * t2;
    const rc = 1 / (2 * Math.PI * cutoff);
    const a = 1 / SR / (rc + 1 / SR);
    y += a * (out[i] - y);
    filtered[i] = y;
  }
  return scale(filtered, 0.4);
}
function clonePattern(pattern2) {
  const clonedRows = {};
  const clonedVelocities = {};
  DRUM_ROWS.forEach((row) => {
    clonedRows[row] = [...pattern2.rows[row] || new Array(16).fill(0)];
    clonedVelocities[row] = pattern2.velocities?.[row] ? [...pattern2.velocities[row]] : new Array(16).fill(1);
  });
  return {
    name: pattern2.name + " (Copy)",
    rows: clonedRows,
    velocities: clonedVelocities
  };
}
function getPatternByKey(key2) {
  return DEFAULT_PATTERNS[key2] ? clonePattern(DEFAULT_PATTERNS[key2]) : null;
}
function getPositionFromClick(clickX, width, duration2) {
  const pct = Math.max(0, Math.min(1, clickX / width));
  return pct * duration2;
}
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor(seconds % 1 * 100);
  return `${mins}:${secs.toString().padStart(2, "0")}.${ms.toString().padStart(2, "0")}`;
}
function dubDelay(sig, time = 0.375, fb = 0.6, wet = 0.5, filt = 2e3) {
  const ds = time * SR | 0;
  const o2 = new Float32Array(sig.length);
  const buf = new Float32Array(sig.length + ds * 8);
  for (let i = 0; i < sig.length; i++) buf[i] = sig[i];
  for (let r3 = 1; r3 <= 6; r3++) {
    const off = ds * r3;
    const g = fb ** r3;
    for (let i = 0; i < sig.length && i + off < buf.length; i++) {
      buf[i + off] += sig[i] * g;
    }
  }
  const w = lp1(buf.slice(0, sig.length), filt);
  for (let i = 0; i < sig.length; i++) {
    o2[i] = sig[i] * (1 - wet) + w[i] * wet;
  }
  return o2;
}
function reverb(sig, size = 0.8, wet = 0.3) {
  const delays = [0.029, 0.037, 0.041, 0.053, 0.067, 0.073].map((d) => d * size * SR | 0);
  const gains = delays.map((_, i) => 0.6 * size ** (i * 0.3));
  const o2 = new Float32Array(sig.length);
  for (let j = 0; j < delays.length; j++) {
    for (let i = 0; i + delays[j] < sig.length; i++) {
      o2[i + delays[j]] += sig[i] * gains[j];
    }
  }
  const w = lp1(o2, 3e3);
  const out = new Float32Array(sig.length);
  for (let i = 0; i < sig.length; i++) {
    out[i] = sig[i] * (1 - wet) + w[i] * wet;
  }
  return out;
}
function haasWiden(sig, delayMs = 15) {
  const delaySamples = delayMs / 1e3 * SR | 0;
  const left = new Float32Array(sig.length);
  const right = new Float32Array(sig.length);
  for (let i = 0; i < sig.length; i++) {
    left[i] = sig[i];
    right[i] = i - delaySamples >= 0 ? sig[i - delaySamples] : 0;
  }
  const stereo = new Float32Array(sig.length * 2);
  for (let i = 0; i < sig.length; i++) {
    stereo[i * 2] = left[i] * 0.7;
    stereo[i * 2 + 1] = right[i] * 0.7;
  }
  return stereo;
}
function glitch(sig, intensity = 0.1) {
  const out = new Float32Array(sig.length);
  for (let i = 0; i < sig.length; i++) {
    const t2 = i / sig.length;
    const glitchTrigger = Math.sin(2 * Math.PI * 3.7 * t2) * 0.5 + 0.5;
    if (glitchTrigger < intensity * 0.02) {
      const repeatLen = Math.sin(2 * Math.PI * 17 * t2) * 20 + 30 | 0;
      const repeat = sig[i];
      for (let j = 0; j < repeatLen && i + j < sig.length; j++) {
        out[i + j] = repeat * (1 - j / repeatLen);
      }
      i += repeatLen;
    } else if (glitchTrigger < intensity * 0.01) {
      const bits = 5 + (Math.sin(2 * Math.PI * 23 * t2) * 2 + 2) | 0;
      const steps = 2 ** bits;
      out[i] = Math.round(sig[i] * steps) / steps;
    } else {
      out[i] = sig[i];
    }
  }
  return out;
}
function sidechainHeavy(sig, kickPattern, bpm, bars2, amount = 0.7) {
  const beatDur = 60 / bpm;
  const beatSamples = beatDur * SR | 0;
  const out = new Float32Array(sig.length);
  let env2 = 1;
  const releaseSamples = 0.4 * SR;
  for (let i = 0; i < sig.length; i++) {
    const beatPos = i / beatSamples % 4;
    const beatIdx = Math.floor(beatPos);
    const isKick = kickPattern[beatIdx % kickPattern.length];
    if (isKick) {
      env2 = 1 - amount;
    } else {
      const releaseRate = 1 / releaseSamples;
      env2 += (1 - env2) * releaseRate * 10;
    }
    out[i] = sig[i] * Math.max(0.2, env2);
  }
  return out;
}
function delayThrow(sig, delayTime, feedback, wet, modRate = 0.2) {
  const delaySamples = delayTime * SR | 0;
  const out = new Float32Array(sig.length);
  const buf = new Float32Array(sig.length + delaySamples * 6);
  for (let i = 0; i < sig.length; i++) buf[i] = sig[i];
  for (let tap = 1; tap <= 6; tap++) {
    const off = delaySamples * tap;
    const g = feedback ** tap;
    for (let i = 0; i < sig.length && i + off < buf.length; i++) {
      const t2 = i / SR;
      const mod = Math.sin(2 * Math.PI * modRate * t2 + tap) * 0.3 + 0.7;
      buf[i + off] += sig[i] * g * mod;
    }
  }
  const delayed = lp1(buf.slice(0, sig.length), 2e3);
  for (let i = 0; i < sig.length; i++) {
    out[i] = sig[i] * (1 - wet) + delayed[i] * wet;
  }
  return out;
}
function filterSweepAuto(sig, startFreq, endFreq, duration2, resonance = 0.3) {
  const out = new Float32Array(sig.length);
  let y = 0;
  const lutSize = 256;
  const freqLUT = new Float32Array(lutSize);
  const coeffLUT = new Float32Array(lutSize);
  for (let i = 0; i < lutSize; i++) {
    const t2 = i / (lutSize - 1);
    freqLUT[i] = startFreq * Math.exp(Math.log(endFreq / startFreq) * t2);
    const rc = 1 / (2 * Math.PI * freqLUT[i]);
    coeffLUT[i] = 1 / SR / (rc + 1 / SR);
  }
  for (let i = 0; i < sig.length; i++) {
    const t2 = i / sig.length;
    const lutIdx = t2 * (lutSize - 1);
    const idx = Math.floor(lutIdx);
    const frac = lutIdx - idx;
    const a = idx < lutSize - 1 ? coeffLUT[idx] * (1 - frac) + coeffLUT[idx + 1] * frac : coeffLUT[lutSize - 1];
    const input = sig[i] + y * resonance * 0.5;
    y += a * (input - y);
    out[i] = y * (1 + resonance * 0.3);
  }
  return out;
}
function bitCrush(sig, bits = 8, sampleRateReduction = 1) {
  const out = new Float32Array(sig.length);
  const steps = 2 ** (bits - 1);
  const reductionFactor = Math.max(1, sampleRateReduction | 0);
  for (let i = 0; i < sig.length; i++) {
    const sampleIdx = Math.floor(i / reductionFactor) * reductionFactor;
    const sample = sig[Math.min(sampleIdx, sig.length - 1)];
    const crushed = Math.round(sample * steps) / steps;
    out[i] = crushed;
  }
  return out;
}
function psyReverb(sig, size = 0.9, wet = 0.5, diffusion = 0.7) {
  const baseDelays = [0.043, 0.053, 0.067, 0.073, 0.089, 0.097];
  const out = new Float32Array(sig.length);
  baseDelays.forEach((delay, idx) => {
    const delaySamples = delay * size * SR | 0;
    const gain = 0.7 * diffusion ** idx;
    const modRate = 0.1 + idx * 0.05;
    for (let i = 0; i < sig.length; i++) {
      const t2 = i / SR;
      const mod = Math.sin(2 * Math.PI * modRate * t2) * 2e-3 * SR;
      const actualDelay = Math.max(0, delaySamples + mod | 0);
      if (i + actualDelay < sig.length) {
        out[i + actualDelay] += sig[i] * gain;
      }
    }
  });
  const filtered = lp1(out, 3500);
  for (let i = 0; i < sig.length; i++) {
    out[i] = sig[i] * (1 - wet) + filtered[i] * wet;
  }
  return out;
}
function b2s(beats, bpm) {
  return 60 / bpm * beats * SR | 0;
}
function placeAt(buf, sound, pos, gain = 1) {
  const end = Math.min(pos + sound.length, buf.length);
  for (let i = pos; i < end; i++) {
    buf[i] += sound[i - pos] * gain;
  }
}
function genDrums(bpm, bars2, density, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars2 * 4;
  const out = new Float32Array(total);
  const kick = synthKick();
  const snare = synthSnare();
  const rim = synthRim();
  const hhc = synthHHC();
  const hho = synthHHO();
  let pattern2 = DRUM_PATTERNS.onedrop;
  if (character === "driving" || character === "heavy") {
    pattern2 = DRUM_PATTERNS.stepper;
  } else if (character === "vast" || character === "ambient") {
    pattern2 = DRUM_PATTERNS.sparse;
  }
  for (let bar = 0; bar < bars2; bar++) {
    const bo = bar * 4 * bl;
    const isSectionA = Math.floor(bar / 4) % 2 === 0;
    const kickPat = isSectionA ? pattern2.kickA : pattern2.kickB;
    const snarePat = isSectionA ? pattern2.snareA : pattern2.snareB;
    for (let step = 0; step < 8; step++) {
      if (kickPat[step]) {
        placeAt(out, kick, bo + step * bl / 2 | 0, 0.9);
      }
    }
    for (let step = 0; step < 8; step++) {
      if (snarePat[step]) {
        placeAt(out, snare, bo + step * bl / 2 | 0, 0.6);
      }
    }
    for (let step = 0; step < 8; step++) {
      if (pattern2.hihat[step]) {
        const isOpen = bar % 4 === 3 && step === 7;
        const h = isOpen ? hho : hhc;
        const vel = 0.4 + (step % 2 === 0 ? 0.2 : 0);
        placeAt(out, h, bo + step * bl / 2 | 0, vel * density);
      }
    }
    if (character !== "ambient") {
      const rimPattern = isSectionA ? [0, 1, 0, 0, 0, 1, 0, 0] : [0, 0, 0, 1, 0, 0, 0, 1];
      for (let step = 0; step < 8; step++) {
        if (rimPattern[step]) {
          placeAt(out, rim, bo + step * bl / 2 | 0, 0.3);
        }
      }
    }
  }
  return out;
}
function genBass(root, mode, bpm, bars2, style, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars2 * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 1, 7);
  let pattern2 = BASS_PATTERNS.root_fifth;
  if (character === "hypnotic") {
    pattern2 = BASS_PATTERNS.hypnotic;
  } else if (character === "melodic" || character === "bright") {
    pattern2 = BASS_PATTERNS.melodic;
  }
  for (let bar = 0; bar < bars2; bar++) {
    const bo = bar * 4 * bl;
    const isSectionA = Math.floor(bar / 4) % 2 === 0;
    const pat = isSectionA ? pattern2.sectionA : pattern2.sectionB;
    for (let step = 0; step < 8; step++) {
      const degree = pat[step % pat.length];
      if (degree !== null) {
        const freq = sc[degree % sc.length];
        const noteDur = style === "drone" ? 60 / bpm * 2 : 60 / bpm * 0.45;
        const vel = step % 2 === 0 ? 1 : 0.7;
        placeAt(out, synthBass(freq, noteDur, style), bo + step * bl / 2 | 0, vel);
      }
    }
  }
  return out;
}
function genGuitar(root, mode, bpm, bars2, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars2 * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 3, 14);
  const progressions = {
    subaquatic: [[0, 2, 4], [0, 2, 4], [3, 5, 0], [4, 6, 1]],
    hazy: [[0, 2, 4], [4, 6, 1], [3, 5, 0], [0, 2, 4]],
    ambient: [[0, 2, 4], [0, 2, 4], [0, 2, 4], [0, 2, 4]],
    heavy: [[0, 2, 4], [1, 3, 5], [0, 2, 4], [1, 3, 5]],
    bright: [[0, 2, 4], [3, 5, 0], [4, 6, 1], [3, 5, 0]],
    sacred: [[0, 2, 4], [3, 5, 0], [4, 6, 1], [0, 2, 4]],
    hypnotic: [[0, 2, 4], [0, 2, 4], [3, 5, 0], [3, 5, 0]],
    psychedelic: [[0, 2, 4], [1, 3, 5], [5, 0, 2], [4, 6, 1]],
    driving: [[0, 2, 4], [3, 5, 0], [0, 2, 4], [4, 6, 1]],
    vast: [[0, 2, 4], [0, 2, 4], [3, 5, 0], [0, 2, 4]]
  };
  const prog = progressions[character] || progressions.subaquatic;
  for (let bar = 0; bar < bars2; bar++) {
    const bo = bar * 4 * bl;
    const chordIdx = bar % 4;
    const chordDegrees = prog[chordIdx];
    const chordFreqs = chordDegrees.map((d) => sc[d % sc.length]);
    if (character === "vast" || character === "ambient") {
      if (chordIdx === 0 || chordIdx === 2) {
        placeAt(out, synthSkank(chordFreqs, 0.08), bo + 2 * bl, 0.5);
      }
    } else {
      const skankPattern = chordIdx % 2 === 0 ? [0, 1, 0, 1, 0, 1, 0, 1] : [0, 1, 0, 0, 0, 1, 0, 1];
      for (let step = 0; step < 8; step++) {
        if (skankPattern[step]) {
          const isAccent = step === 1 || step === 5;
          const vel = isAccent ? 0.8 : 0.5;
          placeAt(out, synthSkank(chordFreqs, 0.05), bo + step * bl / 2 | 0, vel);
        }
      }
    }
  }
  return out;
}
function genPad(root, mode, bpm, bars2) {
  const bl = b2s(1, bpm);
  const barLen = bl * 4;
  const total = barLen * bars2;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 3, 14);
  const padChanges = Math.ceil(bars2 / 4);
  for (let change = 0; change < padChanges; change++) {
    const barStart = change * 4;
    const start = barStart * barLen;
    const durBars = Math.min(4, bars2 - barStart);
    const dur = durBars * barLen;
    const isSectionA = change % 2 === 0;
    const chordType = change % 3;
    let degrees;
    if (chordType === 0) {
      degrees = [0, 2, 4];
    } else if (chordType === 1) {
      degrees = isSectionA ? [3, 5, 0] : [4, 6, 1];
    } else {
      degrees = [5, 0, 2];
    }
    const freqs = degrees.map((d) => sc[d % sc.length]);
    const pad = synthPad(freqs, dur / SR);
    placeAt(out, pad, start, 0.8);
  }
  return out;
}
function genMelodica(root, mode, bpm, bars2) {
  const bl = b2s(1, bpm);
  const total = bl * bars2 * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 3, 14);
  const barsPerPhrase = 4;
  const phraseKeys = Object.keys(MELODIC_PHRASES);
  for (let section = 0; section < Math.ceil(bars2 / barsPerPhrase); section++) {
    const isActive = section % 2 === 0;
    if (!isActive) continue;
    const phraseKey = phraseKeys[section % phraseKeys.length];
    const phrase = MELODIC_PHRASES[phraseKey];
    const sectionStart = section * barsPerPhrase;
    for (let bar = 0; bar < barsPerPhrase && sectionStart + bar < bars2; bar++) {
      const bo = (sectionStart + bar) * 4 * bl;
      for (let step = 0; step < 8; step++) {
        const noteIdx = (bar * 8 + step) % phrase.notes.length;
        const degree = phrase.notes[noteIdx];
        if (degree !== null) {
          const rhythmLen = phrase.rhythm[noteIdx];
          if (rhythmLen > 0) {
            const freq = sc[degree % sc.length];
            const dur = rhythmLen / 8 * (60 / bpm) * 2;
            const note = synthMelodica(freq, dur);
            placeAt(out, note, bo + step * bl / 2 | 0, 0.6);
          }
        }
      }
    }
  }
  return out;
}
function generateTrack(cfg, bars2, volumes2, psyMode2 = false) {
  const { key: root, mode, bpm, character, delayFb, reverbSize, bassStyle, drumDensity } = cfg;
  const bl = b2s(1, bpm);
  const total = bl * bars2 * 4;
  const delayTime = 60 / bpm * 0.75;
  let drums = genDrums(bpm, bars2, drumDensity, character);
  let bass = genBass(root, mode, bpm, bars2, bassStyle, character);
  let guitar = genGuitar(root, mode, bpm, bars2, character);
  let pad = genPad(root, mode, bpm, bars2);
  let melodica = genMelodica(root, mode, bpm, bars2);
  [drums, bass, guitar, pad, melodica] = [drums, bass, guitar, pad, melodica].map((a) => {
    if (a.length < total) {
      const b = new Float32Array(total);
      b.set(a);
      return b;
    }
    return a.slice(0, total);
  });
  drums = reverb(drums, reverbSize * 0.6, 0.2);
  bass = lp1(softClip(bass, 1.2), 250);
  guitar = reverb(dubDelay(guitar, delayTime, delayFb, 0.6, 1500), reverbSize, 0.4);
  pad = reverb(pad, reverbSize, 0.6);
  melodica = reverb(dubDelay(melodica, delayTime * 0.5, delayFb * 0.7, 0.5, 2500), reverbSize * 0.8, 0.35);
  const barLen = bl * 4;
  const doDropouts = !psyMode2 && character !== "driving";
  if (doDropouts) {
    for (let bar = 0; bar < bars2; bar++) {
      const s3 = bar * barLen;
      const e3 = Math.min(s3 + barLen, total);
      if ((bar + 1) % 4 === 0) {
        for (let i = s3; i < e3; i++) drums[i] *= 0.1;
      }
      if ((bar + 3) % 8 === 0) {
        for (let i = s3; i < e3; i++) guitar[i] *= 0.05;
      }
    }
  }
  if (psyMode2) {
    const shimmer = new Float32Array(pad.length);
    for (let i = 0; i < pad.length; i++) {
      const t2 = i / SR;
      shimmer[i] = pad[i] * 0.3 * Math.sin(2 * Math.PI * 0.5 * t2);
    }
    for (let i = 0; i < pad.length; i++) {
      pad[i] = pad[i] * 0.85 + shimmer[i];
    }
  }
  const L = new Float32Array(total);
  const R = new Float32Array(total);
  const vd = volumes2.drums;
  const vb = volumes2.bass;
  const vg = volumes2.guitar;
  const vp = volumes2.pad;
  const vm = volumes2.melodica;
  const gPanL = 0.7;
  const gPanR = 1;
  for (let i = 0; i < total; i++) {
    L[i] = drums[i] * vd + bass[i] * vb + guitar[i] * vg * gPanL + pad[i] * vp * 1.1 + melodica[i] * vm * 0.9;
    R[i] = drums[i] * vd + bass[i] * vb + guitar[i] * vg * gPanR + pad[i] * vp * 0.9 + melodica[i] * vm * 1.1;
  }
  const fadeIn = SR * 2 | 0;
  const fadeOut = SR * 3 | 0;
  for (let i = 0; i < fadeIn && i < total; i++) {
    const g = i / fadeIn;
    L[i] *= g;
    R[i] *= g;
  }
  for (let i = 0; i < fadeOut && total - fadeOut + i >= 0; i++) {
    const g = 1 - i / fadeOut;
    L[total - fadeOut + i] *= g;
    R[total - fadeOut + i] *= g;
  }
  let peak = 0;
  for (let i = 0; i < total; i++) {
    peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  }
  if (peak > 0) {
    const g = 0.85 / peak;
    for (let i = 0; i < total; i++) {
      L[i] *= g;
      R[i] *= g;
    }
  }
  return { left: L, right: R, sampleRate: SR };
}
function generateTrackWithPsyMode(cfg, bars2, volumes2) {
  const { key: root, mode, bpm, character, delayFb, reverbSize, bassStyle, drumDensity } = cfg;
  const bl = b2s(1, bpm);
  const total = bl * bars2 * 4;
  const beatDur = 60 / bpm;
  const barDur = beatDur * 4;
  const sc = getScale(root, mode, 2, 14);
  let drums = genDrums(bpm, bars2, Math.min(drumDensity * 1.4, 1), character);
  let drums2 = genDrums(bpm, bars2, Math.min(drumDensity * 1.2, 1), character);
  let bass = genBass(root, mode, bpm, bars2, bassStyle, character);
  let bass2 = genBass(root, mode, bpm, bars2, "melodic", character);
  let guitar = genGuitar(root, mode, bpm, bars2, character);
  let guitar2 = genGuitar(root, mode, bpm, bars2, character);
  let pad = genPad(root, mode, bpm, bars2);
  let pad2 = genPad(root, mode, bpm, bars2);
  let melodica = genMelodica(root, mode, bpm, bars2);
  let melodica2 = genMelodica(root, mode, bpm, bars2);
  const allBaseLayers = [drums, drums2, bass, bass2, guitar, guitar2, pad, pad2, melodica, melodica2];
  [drums, drums2, bass, bass2, guitar, guitar2, pad, pad2, melodica, melodica2] = allBaseLayers.map((a) => {
    if (a.length < total) {
      const b = new Float32Array(total);
      b.set(a);
      return b;
    }
    return a.slice(0, total);
  });
  let reeseBass = new Float32Array(total);
  const reesePattern = [sc[0], sc[0], sc[4], sc[3]];
  for (let bar = 0; bar < bars2; bar++) {
    const barStart = bar * 4 * bl;
    const freq = reesePattern[bar % reesePattern.length];
    const noteDur = barDur;
    let volume = 0;
    if (bar >= 4) volume = 0.6;
    else if (bar >= 2) volume = 0.3;
    if (volume > 0) {
      const note = synthReeseBass(freq, noteDur, 12);
      for (let i = 0; i < note.length && barStart + i < total; i++) {
        reeseBass[barStart + i] += note[i] * volume;
      }
    }
  }
  let acidLine = new Float32Array(total);
  const acidPattern = [
    { note: 0, accent: true, slide: false },
    { note: 0, accent: false, slide: false },
    { note: 4, accent: true, slide: false },
    { note: 3, accent: false, slide: true },
    { note: 5, accent: true, slide: false },
    { note: 4, accent: false, slide: false },
    { note: 3, accent: false, slide: true },
    { note: 0, accent: true, slide: false }
  ];
  for (let bar = 0; bar < bars2; bar++) {
    const section = Math.floor(bar / 4);
    if (section >= 1) {
      const barStart = bar * 4 * bl;
      const stepDur = barDur / 8;
      for (let step = 0; step < 8; step++) {
        const patternIdx = step % acidPattern.length;
        const stepData = acidPattern[patternIdx];
        const freq = sc[stepData.note % sc.length] * 2;
        const note = synthAcidLine(freq, stepDur * 0.9, stepData.accent, stepData.slide);
        const pos = barStart + step * stepDur * SR | 0;
        for (let i = 0; i < note.length && pos + i < total; i++) {
          acidLine[pos + i] += note[i] * 0.5;
        }
      }
    }
  }
  let arpeggio = new Float32Array(total);
  const arpFreqs = [sc[0], sc[2], sc[4], sc[7], sc[4], sc[2]];
  for (let bar = 0; bar < bars2; bar++) {
    if (bar >= 2) {
      const barStart = bar * 4 * bl;
      const barEnd = Math.min(barStart + barDur * SR | 0, total);
      const arpDur = (barEnd - barStart) / SR;
      const note = synthArpeggio(arpFreqs, arpDur, "16n");
      for (let i = 0; i < note.length && barStart + i < total; i++) {
        arpeggio[barStart + i] += note[i] * 0.35;
      }
    }
  }
  let spectralPad = new Float32Array(total);
  const padFreqs = [sc[0], sc[4], sc[7]];
  const padDur = Math.min(bars2 * barDur, 60);
  const spectralNote = synthSpectralPad(padFreqs, padDur);
  for (let i = 0; i < spectralNote.length && i < total; i++) {
    spectralPad[i] = spectralNote[i] * 0.5;
  }
  for (let i = spectralNote.length; i < total; i++) {
    spectralPad[i] = spectralPad[i % spectralNote.length];
  }
  let glitchPerc = new Float32Array(total);
  for (let bar = 0; bar < bars2; bar++) {
    const barStart = bar * 4 * bl;
    const barEnd = Math.min(barStart + barDur * SR | 0, total);
    const percDur = (barEnd - barStart) / SR;
    const pattern2 = bar % 2 === 0 ? "stutter" : "random";
    const note = synthGlitchPerc(percDur, pattern2);
    for (let i = 0; i < note.length && barStart + i < total; i++) {
      glitchPerc[barStart + i] += note[i] * 0.25;
    }
  }
  let textureFreeze = new Float32Array(total);
  const freezeFreq = sc[0];
  const freezeDur = bars2 * barDur;
  const freezeNote = synthTextureFreeze(freezeFreq, freezeDur, 4);
  for (let i = 0; i < freezeNote.length && i < total; i++) {
    textureFreeze[i] = freezeNote[i] * 0.4;
  }
  let risers = new Float32Array(total);
  const riserBars = [3, 7, 11, 15, 19, 23, 27, 31];
  for (const bar of riserBars) {
    if (bar < bars2) {
      const riserStart = bar * 4 * bl;
      const riserLen = Math.min(barDur, (total - riserStart) / SR);
      if (riserLen > 0) {
        const riserNote = synthPsyRiser(riserLen, 150, 8e3);
        for (let i = 0; i < riserNote.length && riserStart + i < total; i++) {
          risers[riserStart + i] += riserNote[i] * 0.4;
        }
      }
    }
  }
  let reeseBass2 = new Float32Array(total);
  const reesePattern2 = [sc[0] * 0.5, sc[0] * 0.5, sc[4] * 0.5, sc[3] * 0.5];
  for (let bar = 0; bar < bars2; bar++) {
    const barStart = bar * 4 * bl;
    const freq = reesePattern2[bar % reesePattern2.length];
    const noteDur = barDur;
    let volume = 0;
    if (bar >= 4) volume = 0.8;
    else if (bar >= 2) volume = 0.4;
    if (volume > 0) {
      const note = synthReeseBass(freq, noteDur, 15);
      for (let i = 0; i < note.length && barStart + i < total; i++) {
        reeseBass2[barStart + i] += note[i] * volume;
      }
    }
  }
  let glitchPerc2 = new Float32Array(total);
  let glitchPerc3 = new Float32Array(total);
  for (let bar = 0; bar < bars2; bar++) {
    const barStart = bar * 4 * bl;
    const barEnd = Math.min(barStart + barDur * SR | 0, total);
    const percDur = (barEnd - barStart) / SR;
    const note2 = synthGlitchPerc(percDur, bar % 2 === 0 ? "random" : "stutter");
    for (let i = 0; i < note2.length && barStart + i < total; i++) {
      glitchPerc2[barStart + i] += note2[i] * 0.2;
    }
    if (bar % 2 === 0) {
      const note3 = synthGlitchPerc(percDur * 0.5, "stutter");
      const offset = barDur * 0.5 * SR | 0;
      for (let i = 0; i < note3.length && barStart + offset + i < total; i++) {
        glitchPerc3[barStart + offset + i] += note3[i] * 0.15;
      }
    }
  }
  let spectralPad2 = new Float32Array(total);
  const padFreqs2 = [sc[0] * 1.002, sc[4] * 1.003, sc[7] * 0.998];
  const padDur2 = Math.min(bars2 * barDur, 60);
  const spectralNote2 = synthSpectralPad(padFreqs2, padDur2);
  for (let i = 0; i < spectralNote2.length && i < total; i++) {
    spectralPad2[i] = spectralNote2[i] * 0.4;
  }
  for (let i = spectralNote2.length; i < total; i++) {
    spectralPad2[i] = spectralPad2[i % spectralNote2.length];
  }
  spectralPad = psyReverb(spectralPad, 0.95, 0.6, 0.8);
  spectralPad2 = psyReverb(spectralPad2, 0.98, 0.65, 0.85);
  textureFreeze = psyReverb(textureFreeze, 0.98, 0.7, 0.9);
  reeseBass = sidechainHeavy(reeseBass, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars2, 0.75);
  reeseBass2 = sidechainHeavy(reeseBass2, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars2, 0.8);
  spectralPad = sidechainHeavy(spectralPad, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars2, 0.4);
  spectralPad2 = sidechainHeavy(spectralPad2, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars2, 0.35);
  acidLine = delayThrow(acidLine, beatDur * 0.75, 0.65, 0.4, 0.15);
  arpeggio = delayThrow(arpeggio, beatDur * 0.375, 0.5, 0.3, 0.1);
  glitchPerc = bitCrush(glitchPerc, 6, 1);
  glitchPerc2 = bitCrush(glitchPerc2, 5, 1);
  glitchPerc3 = bitCrush(glitchPerc3, 4, 2);
  textureFreeze = filterSweepAuto(textureFreeze, 200, 1500, bars2 * barDur, 0.4);
  reeseBass = softClip(reeseBass, 1.15);
  reeseBass = lp1(reeseBass, 250);
  const arpWide = haasWiden(arpeggio, 20);
  const L = new Float32Array(total);
  const R = new Float32Array(total);
  const sectionMix = {
    intro: { reese: 0, reese2: 0, acid: 0, arp: 0, spectral: 0.6, spectral2: 0.5, glitch: 0, glitch2: 0, glitch3: 0, freeze: 0.9, drums: 0.25, drums2: 0.15, bass: 0, bass2: 0, pad: 0.35, pad2: 0.3, melodica: 0.2, melodica2: 0.15 },
    build: { reese: 0.35, reese2: 0.4, acid: 0, arp: 0.55, spectral: 0.75, spectral2: 0.6, glitch: 0.45, glitch2: 0.3, glitch3: 0.2, freeze: 0.7, drums: 0.65, drums2: 0.5, bass: 0.35, bass2: 0.25, pad: 0.55, pad2: 0.45, melodica: 0.35, melodica2: 0.25 },
    drop: { reese: 1, reese2: 0.85, acid: 0.75, arp: 0.65, spectral: 0.55, spectral2: 0.5, glitch: 0.85, glitch2: 0.6, glitch3: 0.4, freeze: 0.45, drums: 1, drums2: 0.85, bass: 0.85, bass2: 0.7, pad: 0.65, pad2: 0.55, melodica: 0.45, melodica2: 0.35 },
    breakdown: { reese: 0.15, reese2: 0.2, acid: 0.25, arp: 0.35, spectral: 0.85, spectral2: 0.75, glitch: 0.25, glitch2: 0.15, glitch3: 0.1, freeze: 1, drums: 0.15, drums2: 0.1, bass: 0.15, bass2: 0.1, pad: 0.75, pad2: 0.65, melodica: 0.5, melodica2: 0.4 },
    build2: { reese: 0.55, reese2: 0.6, acid: 0.45, arp: 0.55, spectral: 0.75, spectral2: 0.65, glitch: 0.55, glitch2: 0.4, glitch3: 0.25, freeze: 0.6, drums: 0.75, drums2: 0.6, bass: 0.55, bass2: 0.45, pad: 0.65, pad2: 0.55, melodica: 0.4, melodica2: 0.3 },
    drop2: { reese: 1, reese2: 0.9, acid: 0.85, arp: 0.75, spectral: 0.55, spectral2: 0.5, glitch: 0.9, glitch2: 0.7, glitch3: 0.5, freeze: 0.35, drums: 1, drums2: 0.9, bass: 0.9, bass2: 0.75, pad: 0.55, pad2: 0.5, melodica: 0.4, melodica2: 0.35 }
  };
  const vd = volumes2.drums;
  const vb = volumes2.bass;
  const vg = volumes2.guitar;
  const vp = volumes2.pad;
  const vm = volumes2.melodica;
  const barMixes = [];
  for (let bar = 0; bar < bars2; bar++) {
    const sectionIdx = Math.floor(bar / 4) % 6;
    const sectionNames = ["intro", "build", "drop", "breakdown", "build2", "drop2"];
    barMixes.push(sectionMix[sectionNames[sectionIdx]]);
  }
  for (let bar = 0; bar < bars2; bar++) {
    const barStart = bar * 4 * bl;
    const barEnd = Math.min(barStart + 4 * bl, total);
    const mix2 = barMixes[bar];
    for (let i = barStart; i < barEnd; i++) {
      const arpIdx = (i - barStart) * 2;
      const arpL = arpIdx < arpWide.length ? arpWide[arpIdx] : arpeggio[i] * 0.8;
      const arpR = arpIdx + 1 < arpWide.length ? arpWide[arpIdx + 1] : arpeggio[i];
      const baseMix = drums[i] * vd * mix2.drums + drums2[i] * vd * mix2.drums2 + bass[i] * vb * mix2.bass + bass2[i] * vb * mix2.bass2 + guitar[i] * vg * 0.5 + guitar2[i] * vg * 0.4 + pad[i] * vp * mix2.pad + pad2[i] * vp * mix2.pad2 + melodica[i] * vm * mix2.melodica + melodica2[i] * vm * mix2.melodica2 + reeseBass[i] * mix2.reese + reeseBass2[i] * mix2.reese2 + acidLine[i] * mix2.acid * 0.6 + spectralPad[i] * mix2.spectral + spectralPad2[i] * mix2.spectral2 + glitchPerc[i] * mix2.glitch + glitchPerc2[i] * mix2.glitch2 + glitchPerc3[i] * mix2.glitch3 + textureFreeze[i] * mix2.freeze + risers[i] * 0.5;
      L[i] = baseMix + arpL * mix2.arp;
      R[i] = baseMix + arpR * mix2.arp;
    }
  }
  const mixL = glitch(L, 0.04);
  const mixR = glitch(R, 0.04);
  const fadeIn = SR * 6 | 0;
  const fadeOut = SR * 8 | 0;
  for (let i = 0; i < fadeIn && i < total; i++) {
    const g = Math.pow(i / fadeIn, 2);
    mixL[i] *= g;
    mixR[i] *= g;
  }
  for (let i = 0; i < fadeOut && total - fadeOut + i >= 0; i++) {
    const g = Math.pow(1 - i / fadeOut, 2);
    mixL[total - fadeOut + i] *= g;
    mixR[total - fadeOut + i] *= g;
  }
  let peak = 0;
  for (let i = 0; i < total; i++) {
    peak = Math.max(peak, Math.abs(mixL[i]), Math.abs(mixR[i]));
  }
  if (peak > 0) {
    const g = 0.85 / peak;
    for (let i = 0; i < total; i++) {
      mixL[i] *= g;
      mixR[i] *= g;
    }
  }
  return { left: mixL, right: mixR, sampleRate: SR };
}
function encodeWAV(left, right, sr = SR) {
  const len = left.length;
  const buf = new ArrayBuffer(44 + len * 4);
  const v = new DataView(buf);
  const writeStr = /* @__PURE__ */ __name((o22, s3) => {
    for (let i = 0; i < s3.length; i++) {
      v.setUint8(o22 + i, s3.charCodeAt(i));
    }
  }, "writeStr");
  writeStr(0, "RIFF");
  v.setUint32(4, 36 + len * 4, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 2, true);
  v.setUint32(24, sr, true);
  v.setUint32(28, sr * 4, true);
  v.setUint16(32, 4, true);
  v.setUint16(34, 16, true);
  writeStr(36, "data");
  v.setUint32(40, len * 4, true);
  let o2 = 44;
  for (let i = 0; i < len; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r3 = Math.max(-1, Math.min(1, right[i]));
    v.setInt16(o2, l * 32767 | 0, true);
    o2 += 2;
    v.setInt16(o2, r3 * 32767 | 0, true);
    o2 += 2;
  }
  return new Blob([buf], { type: "audio/wav" });
}
function downloadWAV(audioData2, filename) {
  const blob = encodeWAV(audioData2.left, audioData2.right, SR);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
function hashConfig(cfg, bars2, psyMode2 = false) {
  const str = `${cfg.name}-${cfg.key}-${cfg.mode}-${cfg.bpm}-${cfg.character}-${bars2}-${psyMode2}`;
  let hash2 = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash2 = (hash2 << 5) - hash2 + char;
    hash2 = hash2 & hash2;
  }
  return Math.abs(hash2);
}
function generateScores(hash2, dimensions) {
  const scores = [];
  let remaining = hash2;
  for (let i = 0; i < dimensions.length; i++) {
    scores.push(remaining % 4 + 6);
    remaining = Math.floor(remaining / 4);
  }
  return scores;
}
function getOverallRating(totalScore, numDimensions) {
  const avg = totalScore / numDimensions;
  if (avg >= 9) return SACRED_RATINGS.LEGENDARY;
  if (avg >= 8.5) return SACRED_RATINGS.BLESSING;
  if (avg >= 7.5) return SACRED_RATINGS.HEAVY;
  if (avg >= 6.5) return SACRED_RATINGS.NICE;
  if (avg >= 5.5) return SACRED_RATINGS.IRIE;
  if (avg >= 4.5) return SACRED_RATINGS.SEEN;
  if (avg >= 3.5) return SACRED_RATINGS.MEH;
  return SACRED_RATINGS.WEAK;
}
function generateReview(cfg, scores, hash2, psyMode2 = false) {
  const insights = CHARACTER_INSIGHTS[cfg.character] || CHARACTER_INSIGHTS.subaquatic;
  const title = CONDUCTOR_PERSONAS.titles[hash2 % CONDUCTOR_PERSONAS.titles.length];
  const greeting = CONDUCTOR_PERSONAS.greetings[hash2 % CONDUCTOR_PERSONAS.greetings.length];
  const vibe = insights.vibes[hash2 % insights.vibes.length];
  const advice = insights.advice[hash2 % insights.advice.length];
  const maxScore = Math.max(...scores);
  const strongestIdx = scores.indexOf(maxScore);
  const dimensions = psyMode2 ? PSY_DIMENSIONS : ANALYSIS_DIMENSIONS;
  const strongest = dimensions[strongestIdx];
  const minScore = Math.min(...scores);
  const weakestIdx = scores.indexOf(minScore);
  const weakest = dimensions[weakestIdx];
  let psyParagraph = "";
  if (psyMode2) {
    const psyInsight = PSY_INSIGHTS.reese[maxScore >= 8 ? "high" : "low"][hash2 % 3];
    psyParagraph = `
In the psybient realm, I-and-I sense **${psyInsight}**. The detuned oscillators create that classic Reese movement.`;
  }
  const paragraphs = [
    `${greeting} I am ${CONDUCTOR_PERSONAS.name}, ${title}.`,
    "",
    `This track **${cfg.name}** speaks to I-and-I. In the key of **${cfg.key} ${cfg.mode}** at **${cfg.bpm} BPM**, I feel the **${vibe.toLowerCase()}**.${psyParagraph}`,
    "",
    `The **${strongest.name}** ${strongest.icon} resonates most strongly - ${maxScore}/${strongest.max} on the sacred scale. The vibration here is **${getVibrationDescription(maxScore)}**.`,
    "",
    minScore < 7 ? `Yet the **${weakest.name}** ${weakest.icon} needs more fire - only ${minScore}/${weakest.max}. ${advice}.` : "",
    "",
    "**I-and-I verdict:**"
  ].filter((p) => p !== "");
  return paragraphs.join("\n");
}
function getVibrationDescription(score) {
  if (score >= 9) return "pure transcendence";
  if (score >= 8) return "heavy like lead";
  if (score >= 7) return "irie vibrations";
  if (score >= 6) return "solid foundation";
  return "needs more dub";
}
function conductReview(cfg, bars2, psyMode2 = false) {
  const hash2 = hashConfig(cfg, bars2, psyMode2);
  const dimensions = psyMode2 ? PSY_DIMENSIONS : ANALYSIS_DIMENSIONS;
  const scores = generateScores(hash2, dimensions);
  const totalScore = scores.reduce((a, b) => a + b, 0);
  const rating = getOverallRating(totalScore, dimensions.length);
  const review = generateReview(cfg, scores, hash2, psyMode2);
  return {
    reviewer: CONDUCTOR_PERSONAS.name,
    title: CONDUCTOR_PERSONAS.titles[hash2 % CONDUCTOR_PERSONAS.titles.length],
    rating,
    review,
    scores: dimensions.map((dim, i) => ({
      dimension: dim.name,
      icon: dim.icon,
      score: scores[i],
      max: dim.max
    })),
    totalScore,
    average: (totalScore / dimensions.length).toFixed(1),
    psyMode: psyMode2
  };
}
function fmtDuration(bars2, bpm) {
  const seconds = bars2 * 4 * 60 / bpm;
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
var SR, NOTE_FREQS, MODES, TRACKS, selectedTrack, bars, isGenerating, isPlaying, progress, audioData, playTime, duration, analyzerData, customTrackConfig, trackCfg, volumes, psyMode, TrackSelector, VUMeter, css$4, Mixer, Transport, css$3, Knob, css$2, BASS_RANGE, MID_RANGE, TREBLE_RANGE, FrequencyVisualizer, DRUM_ROWS, DEFAULT_PATTERNS, css$1, Waveform, DRUM_PATTERNS, BASS_PATTERNS, MELODIC_PHRASES, CONDUCTOR_PERSONAS, ANALYSIS_DIMENSIONS, PSY_DIMENSIONS, SACRED_RATINGS, CHARACTER_INSIGHTS, PSY_INSIGHTS, css, Page;
var init_page_svelte = __esm({
  ".svelte-kit/output/server/entries/pages/_page.svelte.js"() {
    init_ssr();
    init_chunks();
    SR = 44100;
    NOTE_FREQS = {
      C: 32.7,
      "C#": 34.65,
      Db: 34.65,
      D: 36.71,
      "D#": 38.89,
      Eb: 38.89,
      E: 41.2,
      F: 43.65,
      "F#": 46.25,
      Gb: 46.25,
      G: 49,
      "G#": 51.91,
      Ab: 51.91,
      A: 55,
      "A#": 58.27,
      Bb: 58.27,
      B: 61.74
    };
    MODES = {
      ionian: [0, 2, 4, 5, 7, 9, 11],
      dorian: [0, 2, 3, 5, 7, 9, 10],
      phrygian: [0, 1, 3, 5, 7, 8, 10],
      lydian: [0, 2, 4, 6, 7, 9, 11],
      mixolydian: [0, 2, 4, 5, 7, 9, 10],
      aeolian: [0, 2, 3, 5, 7, 8, 10],
      harmonic_minor: [0, 2, 3, 5, 7, 8, 11],
      locrian: [0, 1, 3, 5, 6, 8, 10]
    };
    TRACKS = [
      { id: 0, name: "Depths of Delay", key: "Eb", bpm: 68, mode: "aeolian", character: "subaquatic", delayFb: 0.8, reverbSize: 0.9, bassStyle: "sub", drumDensity: 0.3 },
      { id: 1, name: "Analog Drift", key: "A", bpm: 78, mode: "mixolydian", character: "hazy", delayFb: 0.6, reverbSize: 0.7, bassStyle: "round", drumDensity: 0.5 },
      { id: 2, name: "Echo Chamber Meditation", key: "B", bpm: 60, mode: "dorian", character: "ambient", delayFb: 0.85, reverbSize: 0.95, bassStyle: "drone", drumDensity: 0.2 },
      { id: 3, name: "Subsonic Haze", key: "C#", bpm: 63, mode: "phrygian", character: "heavy", delayFb: 0.7, reverbSize: 0.8, bassStyle: "sub", drumDensity: 0.4 },
      { id: 4, name: "Dub Nebula", key: "G", bpm: 82, mode: "lydian", character: "bright", delayFb: 0.5, reverbSize: 0.6, bassStyle: "melodic", drumDensity: 0.6 },
      { id: 5, name: "Reverb Theology", key: "Db", bpm: 58, mode: "ionian", character: "sacred", delayFb: 0.75, reverbSize: 0.95, bassStyle: "round", drumDensity: 0.3 },
      { id: 6, name: "Bass Communion", key: "F", bpm: 55, mode: "aeolian", character: "hypnotic", delayFb: 0.5, reverbSize: 0.7, bassStyle: "sub", drumDensity: 0.35 },
      { id: 7, name: "Swirl & Decay", key: "F#", bpm: 74, mode: "harmonic_minor", character: "psychedelic", delayFb: 0.7, reverbSize: 0.8, bassStyle: "round", drumDensity: 0.5 },
      { id: 8, name: "Phase Ritual", key: "D", bpm: 90, mode: "dorian", character: "driving", delayFb: 0.65, reverbSize: 0.5, bassStyle: "tight", drumDensity: 0.7 },
      { id: 9, name: "The Delay Between Worlds", key: "Ab", bpm: 50, mode: "aeolian", character: "vast", delayFb: 0.9, reverbSize: 0.98, bassStyle: "drone", drumDensity: 0.15 }
    ];
    __name(getScale, "getScale");
    selectedTrack = writable(0);
    bars = writable(32);
    isGenerating = writable(false);
    isPlaying = writable(false);
    progress = writable("");
    audioData = writable(null);
    playTime = writable(0);
    duration = writable(0);
    analyzerData = writable(new Uint8Array(256));
    customTrackConfig = writable(null);
    trackCfg = derived(
      [selectedTrack, customTrackConfig],
      ([$selectedTrack, $customTrackConfig]) => {
        if ($customTrackConfig) {
          return $customTrackConfig;
        }
        return { ...TRACKS[$selectedTrack] };
      }
    );
    volumes = writable({
      drums: 0.7,
      bass: 1,
      guitar: 0.65,
      pad: 0.8,
      melodica: 0.5
    });
    psyMode = writable(false);
    TrackSelector = create_ssr_component(($$result, $$props, $$bindings, slots) => {
      let $selectedTrack, $$unsubscribe_selectedTrack;
      $$unsubscribe_selectedTrack = subscribe(selectedTrack, (value) => $selectedTrack = value);
      $$unsubscribe_selectedTrack();
      return `<div class="bg-dub-surface border border-dub-border rounded-lg p-4 mb-3"><div class="text-[9px] text-dub-muted uppercase tracking-widest mb-2" data-svelte-h="svelte-4sk21e">Track Select</div> <div class="flex flex-wrap gap-1.5">${each(TRACKS, (track, i) => {
        return `<button class="${"px-2.5 py-1.5 text-[10px] rounded border transition-all duration-150 font-mono " + escape(
          $selectedTrack === i ? "border-dub-gold bg-dub-gold/10 text-dub-gold" : "border-dub-border bg-dub-bg text-dub-muted hover:border-dub-muted",
          true
        )}">${escape(track.name)} </button>`;
      })}</div></div>`;
    });
    VUMeter = create_ssr_component(($$result, $$props, $$bindings, slots) => {
      let { level = 0 } = $$props;
      let { color = "#e8a64e" } = $$props;
      if ($$props.level === void 0 && $$bindings.level && level !== void 0) $$bindings.level(level);
      if ($$props.color === void 0 && $$bindings.color && color !== void 0) $$bindings.color(color);
      return `<div class="w-1.5 h-10 bg-dub-bg rounded overflow-hidden flex flex-col-reverse border border-dub-border"><div class="w-full transition-all duration-100 rounded" style="${"height: " + escape(Math.min(level * 100, 100), true) + "%; background-color: " + escape(level > 0.85 ? "#e84e4e" : color, true)}"></div></div>`;
    });
    css$4 = {
      code: ".vertical-slider.svelte-je43qe{writing-mode:vertical-lr;direction:rtl;appearance:slider-vertical}",
      map: `{"version":3,"file":"Mixer.svelte","sources":["Mixer.svelte"],"sourcesContent":["<script>\\n  import { volumes } from '$lib/stores/audio.js';\\n  import VUMeter from './VUMeter.svelte';\\n\\n  const channels = [\\n    { key: 'drums', color: '#e84e4e', label: 'Drums' },\\n    { key: 'bass', color: '#e8a64e', label: 'Bass' },\\n    { key: 'guitar', color: '#4ee8a6', label: 'Guitar' },\\n    { key: 'pad', color: '#a64ee8', label: 'Synth' },\\n    { key: 'melodica', color: '#4ea6e8', label: 'Melodica' }\\n  ];\\n\\n  function updateVolume(key, value) {\\n    volumes.update(v => ({ ...v, [key]: value }));\\n  }\\n<\/script>\\n\\n<div class=\\"bg-dub-surface border border-dub-border rounded-lg p-4\\">\\n  <div class=\\"text-[9px] text-dub-muted uppercase tracking-widest mb-3\\">Channel Mixer</div>\\n  <div class=\\"flex gap-4 justify-center\\">\\n    {#each channels as { key, color, label }}\\n      <div class=\\"flex flex-col items-center gap-1.5\\">\\n        <VUMeter level={$volumes[key]} {color} />\\n        <input\\n          type=\\"range\\"\\n          min=\\"0\\" max=\\"1.5\\" step=\\"0.01\\"\\n          value={$volumes[key]}\\n          on:input={(e) => updateVolume(key, +e.currentTarget.value)}\\n          class=\\"w-5 h-20 vertical-slider\\"\\n          style=\\"accent-color: {color}\\"\\n        />\\n        <span class=\\"text-[8px] text-dub-muted uppercase tracking-wider\\">{label}</span>\\n        <span class=\\"text-[9px] font-mono\\" style=\\"color: {color}\\">{($volumes[key] * 100).toFixed(0)}%</span>\\n      </div>\\n    {/each}\\n  </div>\\n</div>\\n\\n<style>\\n  .vertical-slider {\\n    writing-mode: vertical-lr;\\n    direction: rtl;\\n    appearance: slider-vertical;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAuCE,8BAAiB,CACf,YAAY,CAAE,WAAW,CACzB,SAAS,CAAE,GAAG,CACd,UAAU,CAAE,eACd"}`
    };
    Mixer = create_ssr_component(($$result, $$props, $$bindings, slots) => {
      let $volumes, $$unsubscribe_volumes;
      $$unsubscribe_volumes = subscribe(volumes, (value) => $volumes = value);
      const channels = [
        {
          key: "drums",
          color: "#e84e4e",
          label: "Drums"
        },
        {
          key: "bass",
          color: "#e8a64e",
          label: "Bass"
        },
        {
          key: "guitar",
          color: "#4ee8a6",
          label: "Guitar"
        },
        {
          key: "pad",
          color: "#a64ee8",
          label: "Synth"
        },
        {
          key: "melodica",
          color: "#4ea6e8",
          label: "Melodica"
        }
      ];
      $$result.css.add(css$4);
      $$unsubscribe_volumes();
      return `<div class="bg-dub-surface border border-dub-border rounded-lg p-4"><div class="text-[9px] text-dub-muted uppercase tracking-widest mb-3" data-svelte-h="svelte-1g0bqb0">Channel Mixer</div> <div class="flex gap-4 justify-center">${each(channels, ({ key: key2, color, label }) => {
        return `<div class="flex flex-col items-center gap-1.5">${validate_component(VUMeter, "VUMeter").$$render($$result, { level: $volumes[key2], color }, {}, {})} <input type="range" min="0" max="1.5" step="0.01"${add_attribute("value", $volumes[key2], 0)} class="w-5 h-20 vertical-slider svelte-je43qe" style="${"accent-color: " + escape(color, true)}"> <span class="text-[8px] text-dub-muted uppercase tracking-wider">${escape(label)}</span> <span class="text-[9px] font-mono" style="${"color: " + escape(color, true)}">${escape(($volumes[key2] * 100).toFixed(0))}%</span> </div>`;
      })}</div> </div>`;
    });
    __name(fmtTime, "fmtTime");
    Transport = create_ssr_component(($$result, $$props, $$bindings, slots) => {
      let $isGenerating, $$unsubscribe_isGenerating;
      let $audioData, $$unsubscribe_audioData;
      let $isPlaying, $$unsubscribe_isPlaying;
      let $progress, $$unsubscribe_progress;
      let $playTime, $$unsubscribe_playTime;
      let $duration, $$unsubscribe_duration;
      $$unsubscribe_isGenerating = subscribe(isGenerating, (value) => $isGenerating = value);
      $$unsubscribe_audioData = subscribe(audioData, (value) => $audioData = value);
      $$unsubscribe_isPlaying = subscribe(isPlaying, (value) => $isPlaying = value);
      $$unsubscribe_progress = subscribe(progress, (value) => $progress = value);
      $$unsubscribe_playTime = subscribe(playTime, (value) => $playTime = value);
      $$unsubscribe_duration = subscribe(duration, (value) => $duration = value);
      let { onGenerate } = $$props;
      let { onPlayStop } = $$props;
      let { onDownload } = $$props;
      if ($$props.onGenerate === void 0 && $$bindings.onGenerate && onGenerate !== void 0) $$bindings.onGenerate(onGenerate);
      if ($$props.onPlayStop === void 0 && $$bindings.onPlayStop && onPlayStop !== void 0) $$bindings.onPlayStop(onPlayStop);
      if ($$props.onDownload === void 0 && $$bindings.onDownload && onDownload !== void 0) $$bindings.onDownload(onDownload);
      $$unsubscribe_isGenerating();
      $$unsubscribe_audioData();
      $$unsubscribe_isPlaying();
      $$unsubscribe_progress();
      $$unsubscribe_playTime();
      $$unsubscribe_duration();
      return `<div class="bg-dub-surface border border-dub-border rounded-lg p-4 mb-3"><div class="flex items-center gap-3 flex-wrap"><button ${$isGenerating ? "disabled" : ""} class="${"px-6 py-2.5 rounded font-bold text-xs uppercase tracking-wider transition-all duration-200 font-mono " + escape(
        $isGenerating ? "bg-dub-border text-dub-muted cursor-wait" : "bg-dub-gold text-dub-bg hover:brightness-110",
        true
      )}">${escape($isGenerating ? "\u23F3 Generating..." : "\u26A1 Generate")}</button> <button ${!$audioData ? "disabled" : ""} class="${"px-5 py-2.5 rounded border font-bold text-xs uppercase tracking-wider font-mono transition-all duration-200 " + escape(
        $isPlaying ? "bg-dub-red/10 border-dub-red text-dub-red" : $audioData ? "bg-dub-bg border-dub-green/20 text-dub-green hover:border-dub-green/50" : "bg-dub-bg border-dub-border text-dub-muted cursor-default",
        true
      )}">${escape($isPlaying ? "\u23F9 Stop" : "\u25B6 Play")}</button> <button ${!$audioData ? "disabled" : ""} class="${"px-5 py-2.5 rounded border font-bold text-xs uppercase tracking-wider font-mono transition-all duration-200 " + escape(
        $audioData ? "bg-dub-bg border-dub-blue/20 text-dub-blue hover:border-dub-blue/50" : "bg-dub-bg border-dub-border text-dub-muted cursor-default",
        true
      )}">\u{1F4BE} Download WAV</button> <div class="ml-auto flex items-center gap-2">${$progress ? `<span class="text-[10px] text-dub-gold animate-pulse">${escape($progress)}</span>` : ``} <span class="text-lg text-dub-gold font-mono font-bold bg-dub-bg px-3 py-1 rounded border border-dub-border min-w-[80px] text-center">${escape(fmtTime($isPlaying ? $playTime : 0))} / ${escape(fmtTime($duration))}</span></div></div> ${$audioData ? `<div class="mt-3 h-1 bg-dub-bg rounded overflow-hidden"><div class="h-full bg-gradient-to-r from-dub-gold to-dub-red transition-all duration-200 rounded" style="${"width: " + escape($duration > 0 ? $playTime / $duration * 100 : 0, true) + "%"}"></div></div>` : ``}</div>`;
    });
    css$3 = {
      code: 'input[type="range"].svelte-1vzyne0{accent-color:var(--accent)}',
      map: '{"version":3,"file":"Knob.svelte","sources":["Knob.svelte"],"sourcesContent":["<script>\\n  export let label;\\n  export let value;\\n  export let onChange;\\n  export let min = 0;\\n  export let max = 1;\\n  export let step = 0.01;\\n  export let color = \\"#e8a64e\\";\\n\\n  $: pct = ((value - min) / (max - min)) * 100;\\n<\/script>\\n\\n<div class=\\"flex flex-col items-center gap-1 min-w-[64px]\\">\\n  <div class=\\"relative w-[52px] h-[52px]\\">\\n    <svg viewBox=\\"0 0 52 52\\" class=\\"w-[52px] h-[52px]\\">\\n      <circle\\n        cx=\\"26\\" cy=\\"26\\" r=\\"22\\"\\n        fill=\\"none\\" stroke=\\"#2a2a2a\\" stroke-width=\\"3\\"\\n        stroke-dasharray={`${138 * 0.75} ${138 * 0.25}`}\\n        stroke-dashoffset=\\"-17\\"\\n        stroke-linecap=\\"round\\"\\n      />\\n      <circle\\n        cx=\\"26\\" cy=\\"26\\" r=\\"22\\"\\n        fill=\\"none\\" stroke={color} stroke-width=\\"3\\"\\n        stroke-dasharray={`${138 * 0.75 * pct / 100} ${138 - 138 * 0.75 * pct / 100}`}\\n        stroke-dashoffset=\\"-17\\"\\n        stroke-linecap=\\"round\\"\\n      />\\n    </svg>\\n    <div class=\\"absolute inset-0 flex items-center justify-center text-[11px] text-dub-text font-mono font-bold\\">\\n      {typeof value === \'number\' ? (value > 10 ? value.toFixed(0) : value.toFixed(2)) : value}\\n    </div>\\n  </div>\\n  <input\\n    type=\\"range\\"\\n    {min} {max} {step}\\n    {value}\\n    on:change={(e) => onChange(+e.currentTarget.value)}\\n    class=\\"w-14 h-1 opacity-70\\"\\n    style=\\"accent-color: {color}\\"\\n  />\\n  <span class=\\"text-[9px] text-dub-muted uppercase tracking-wider text-center\\">{label}</span>\\n</div>\\n\\n<style>\\n  input[type=\\"range\\"] {\\n    accent-color: var(--accent);\\n  }\\n</style>\\n"],"names":[],"mappings":"AA8CE,KAAK,CAAC,IAAI,CAAC,OAAO,gBAAE,CAClB,YAAY,CAAE,IAAI,QAAQ,CAC5B"}'
    };
    Knob = create_ssr_component(($$result, $$props, $$bindings, slots) => {
      let pct;
      let { label } = $$props;
      let { value } = $$props;
      let { onChange } = $$props;
      let { min = 0 } = $$props;
      let { max = 1 } = $$props;
      let { step = 0.01 } = $$props;
      let { color = "#e8a64e" } = $$props;
      if ($$props.label === void 0 && $$bindings.label && label !== void 0) $$bindings.label(label);
      if ($$props.value === void 0 && $$bindings.value && value !== void 0) $$bindings.value(value);
      if ($$props.onChange === void 0 && $$bindings.onChange && onChange !== void 0) $$bindings.onChange(onChange);
      if ($$props.min === void 0 && $$bindings.min && min !== void 0) $$bindings.min(min);
      if ($$props.max === void 0 && $$bindings.max && max !== void 0) $$bindings.max(max);
      if ($$props.step === void 0 && $$bindings.step && step !== void 0) $$bindings.step(step);
      if ($$props.color === void 0 && $$bindings.color && color !== void 0) $$bindings.color(color);
      $$result.css.add(css$3);
      pct = (value - min) / (max - min) * 100;
      return `<div class="flex flex-col items-center gap-1 min-w-[64px]"><div class="relative w-[52px] h-[52px]"><svg viewBox="0 0 52 52" class="w-[52px] h-[52px]"><circle cx="26" cy="26" r="22" fill="none" stroke="#2a2a2a" stroke-width="3"${add_attribute("stroke-dasharray", `${138 * 0.75} ${138 * 0.25}`, 0)} stroke-dashoffset="-17" stroke-linecap="round"></circle><circle cx="26" cy="26" r="22" fill="none"${add_attribute("stroke", color, 0)} stroke-width="3"${add_attribute("stroke-dasharray", `${138 * 0.75 * pct / 100} ${138 - 138 * 0.75 * pct / 100}`, 0)} stroke-dashoffset="-17" stroke-linecap="round"></circle></svg> <div class="absolute inset-0 flex items-center justify-center text-[11px] text-dub-text font-mono font-bold">${escape(typeof value === "number" ? value > 10 ? value.toFixed(0) : value.toFixed(2) : value)}</div></div> <input type="range"${add_attribute("min", min, 0)}${add_attribute("max", max, 0)}${add_attribute("step", step, 0)}${add_attribute("value", value, 0)} class="w-14 h-1 opacity-70 svelte-1vzyne0" style="${"accent-color: " + escape(color, true)}"> <span class="text-[9px] text-dub-muted uppercase tracking-wider text-center">${escape(label)}</span> </div>`;
    });
    css$2 = {
      code: ".visualizer-container.svelte-1gjfziq.svelte-1gjfziq{position:relative;width:100%;height:400px;background:#0d0d0d;border-radius:8px;border:1px solid #2a2a2a;overflow:hidden}.three-container.svelte-1gjfziq.svelte-1gjfziq{width:100%;height:100%}.band-indicators.svelte-1gjfziq.svelte-1gjfziq{position:absolute;bottom:10px;left:10px;display:flex;gap:10px;background:rgba(13, 13, 13, 0.8);padding:8px 12px;border-radius:6px;border:1px solid #333}.band.svelte-1gjfziq.svelte-1gjfziq{display:flex;flex-direction:column;align-items:center;gap:4px}.band.svelte-1gjfziq .label.svelte-1gjfziq{font-size:8px;font-weight:bold;color:#888;letter-spacing:1px}.band.svelte-1gjfziq .hz.svelte-1gjfziq{font-size:7px;color:#666}.band.svelte-1gjfziq .bar.svelte-1gjfziq{width:24px;height:40px;background:#1a1a1a;border-radius:2px;position:relative;overflow:hidden}.band.svelte-1gjfziq .fill.svelte-1gjfziq{position:absolute;bottom:0;left:0;right:0;transition:height 0.1s ease-out}.band.bass.svelte-1gjfziq .fill.svelte-1gjfziq{background:linear-gradient(to top, #e84e4e, #ff6b6b)}.band.mid.svelte-1gjfziq .fill.svelte-1gjfziq{background:linear-gradient(to top, #e8a64e, #ffd93d)}.band.treble.svelte-1gjfziq .fill.svelte-1gjfziq{background:linear-gradient(to top, #4ee8a6, #6effc0)}body{margin:0}",
      map: `{"version":3,"file":"FrequencyVisualizer.svelte","sources":["FrequencyVisualizer.svelte"],"sourcesContent":["<script>\\n  import { onMount, onDestroy } from 'svelte';\\n  import { browser } from '$app/environment';\\n  import * as THREE from 'three';\\n  import { isPlaying, analyzerData } from '$lib/stores/audio.js';\\n\\n  let container;\\n  let animationId;\\n  let scene, camera, renderer;\\n  let bassMesh, midMesh, trebleMesh;\\n  let bassParticles = [];\\n  let midRings = [];\\n  let trebleSpikes = [];\\n  let frequencyData = new Uint8Array(256);\\n\\n  // Frequency bands\\n  const BASS_RANGE = 10;      // 0-10: Bass\\n  const MID_RANGE = 40;       // 10-50: Mids\\n  const TREBLE_RANGE = 78;    // 50-128: Treble\\n\\n  // Three.js setup\\n  function init() {\\n    if (!container) return;\\n\\n    // Scene\\n    scene = new THREE.Scene();\\n    scene.background = new THREE.Color(0x0d0d0d);\\n    scene.fog = new THREE.FogExp2(0x0d0d0d, 0.02);\\n\\n    // Camera\\n    const width = container.clientWidth;\\n    const height = container.clientHeight;\\n    camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);\\n    camera.position.z = 30;\\n    camera.position.y = 5;\\n    camera.lookAt(0, 0, 0);\\n\\n    // Renderer\\n    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });\\n    renderer.setSize(width, height);\\n    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\\n    container.appendChild(renderer.domElement);\\n\\n    // Lighting\\n    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);\\n    scene.add(ambientLight);\\n\\n    const pointLight = new THREE.PointLight(0xe8a64e, 1, 100);\\n    pointLight.position.set(10, 10, 10);\\n    scene.add(pointLight);\\n\\n    const pointLight2 = new THREE.PointLight(0x4ea6e8, 0.8, 100);\\n    pointLight2.position.set(-10, -10, 10);\\n    scene.add(pointLight2);\\n\\n    // Create frequency band visualizers\\n    createBassVisualizer();\\n    createMidVisualizer();\\n    createTrebleVisualizer();\\n\\n    // Handle resize\\n    window.addEventListener('resize', onResize);\\n  }\\n\\n  // Bass: Large wave bars at the bottom\\n  function createBassVisualizer() {\\n    const geometry = new THREE.BoxGeometry(1.5, 1, 1.5);\\n    const material = new THREE.MeshPhongMaterial({\\n      color: 0xe84e4e,\\n      emissive: 0xe84e4e,\\n      emissiveIntensity: 0.3,\\n      shininess: 100\\n    });\\n\\n    for (let i = 0; i < BASS_RANGE; i++) {\\n      const mesh = new THREE.Mesh(geometry, material.clone());\\n      mesh.position.x = (i - BASS_RANGE / 2) * 2;\\n      mesh.position.y = -8;\\n      mesh.position.z = 0;\\n      mesh.scale.y = 0.1;\\n      mesh.userData = { index: i, originalY: -8 };\\n      scene.add(mesh);\\n      bassParticles.push(mesh);\\n    }\\n  }\\n\\n  // Mids: Rotating rings in the middle\\n  function createMidVisualizer() {\\n    const ringCount = 5;\\n\\n    for (let i = 0; i < ringCount; i++) {\\n      const geometry = new THREE.TorusGeometry(5 + i * 2, 0.3, 16, 100);\\n      const material = new THREE.MeshPhongMaterial({\\n        color: 0xe8a64e,\\n        emissive: 0xe8a64e,\\n        emissiveIntensity: 0.2,\\n        transparent: true,\\n        opacity: 0.8 - i * 0.1\\n      });\\n\\n      const mesh = new THREE.Mesh(geometry, material);\\n      mesh.position.y = 2;\\n      mesh.rotation.x = Math.PI / 2;\\n      mesh.userData = {\\n        index: i,\\n        rotationSpeed: 0.005 + i * 0.002,\\n        baseScale: 1\\n      };\\n\\n      scene.add(mesh);\\n      midRings.push(mesh);\\n    }\\n  }\\n\\n  // Treble: Fine spikes/particles at the top\\n  function createTrebleVisualizer() {\\n    // Create spike bars\\n    const geometry = new THREE.CylinderGeometry(0.1, 0.3, 1, 6);\\n    const material = new THREE.MeshPhongMaterial({\\n      color: 0x4ee8a6,\\n      emissive: 0x4ee8a6,\\n      emissiveIntensity: 0.4\\n    });\\n\\n    for (let i = 0; i < TREBLE_RANGE; i++) {\\n      const mesh = new THREE.Mesh(geometry, material.clone());\\n\\n      // Arrange in a semicircle\\n      const angle = (i / TREBLE_RANGE) * Math.PI;\\n      mesh.position.x = Math.cos(angle) * 12;\\n      mesh.position.z = Math.sin(angle) * 12;\\n      mesh.position.y = 8;\\n\\n      mesh.rotation.x = -Math.PI / 2;\\n      mesh.rotation.z = -angle;\\n\\n      mesh.scale.y = 0.1;\\n      mesh.userData = { index: i, angle };\\n\\n      scene.add(mesh);\\n      trebleSpikes.push(mesh);\\n    }\\n\\n    // Add floating particles\\n    const particleGeometry = new THREE.BufferGeometry();\\n    const particleCount = 100;\\n    const positions = new Float32Array(particleCount * 3);\\n\\n    for (let i = 0; i < particleCount; i++) {\\n      positions[i * 3] = (Math.random() - 0.5) * 40;\\n      positions[i * 3 + 1] = (Math.random() - 0.5) * 20 + 5;\\n      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;\\n    }\\n\\n    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));\\n\\n    const particleMaterial = new THREE.PointsMaterial({\\n      color: 0xa64ee8,\\n      size: 0.2,\\n      transparent: true,\\n      opacity: 0.8\\n    });\\n\\n    const particles = new THREE.Points(particleGeometry, particleMaterial);\\n    scene.add(particles);\\n  }\\n\\n  // Calculate frequency band values\\n  function calculateBands(data) {\\n    if (!data || data.length === 0) return { bass: 0, mid: 0, high: 0 };\\n\\n    // Bass: 0-10\\n    let bass = 0;\\n    for (let i = 0; i < BASS_RANGE; i++) bass += data[i];\\n    bass = bass / BASS_RANGE / 255;\\n\\n    // Mids: 10-50\\n    let mid = 0;\\n    for (let i = BASS_RANGE; i < BASS_RANGE + MID_RANGE; i++) mid += data[i];\\n    mid = mid / MID_RANGE / 255;\\n\\n    // Treble: 50-128\\n    let high = 0;\\n    for (let i = BASS_RANGE + MID_RANGE; i < BASS_RANGE + MID_RANGE + TREBLE_RANGE; i++) high += data[i];\\n    high = high / TREBLE_RANGE / 255;\\n\\n    return { bass, mid, high };\\n  }\\n\\n  // Animation loop\\n  function animate() {\\n    animationId = requestAnimationFrame(animate);\\n\\n    if ($isPlaying) {\\n      frequencyData = $analyzerData;\\n    }\\n\\n    const bands = calculateBands(frequencyData);\\n\\n    // Animate bass bars (large, pulsing)\\n    bassParticles.forEach((mesh, i) => {\\n      const value = frequencyData[i] || 0;\\n      const normalized = value / 255;\\n\\n      // Scale based on frequency value\\n      const targetScale = 1 + normalized * 10 + bands.bass * 5;\\n      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetScale, 0.1);\\n\\n      // Position at bottom\\n      mesh.position.y = mesh.userData.originalY + mesh.scale.y / 2;\\n\\n      // Color intensity\\n      mesh.material.emissiveIntensity = 0.3 + normalized * 0.5;\\n\\n      // Slight rotation\\n      mesh.rotation.z = Math.sin(Date.now() * 0.001 + i) * 0.1 * bands.bass;\\n    });\\n\\n    // Animate mid rings (rotating, scaling)\\n    midRings.forEach((mesh, i) => {\\n      const freqIndex = BASS_RANGE + i * 8;\\n      const value = frequencyData[freqIndex] || 0;\\n      const normalized = value / 255;\\n\\n      // Rotate rings\\n      mesh.rotation.z += mesh.userData.rotationSpeed + bands.mid * 0.02;\\n\\n      // Scale based on mids\\n      const targetScale = 1 + normalized * 2 + bands.mid * 3;\\n      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.05));\\n\\n      // Color shift\\n      const hue = 0.08 + bands.mid * 0.05; // Orange to yellow\\n      mesh.material.color.setHSL(hue, 1, 0.5);\\n      mesh.material.emissive.setHSL(hue, 1, 0.3);\\n\\n      // Position shift\\n      mesh.position.y = 2 + Math.sin(Date.now() * 0.002 + i) * bands.mid * 2;\\n    });\\n\\n    // Animate treble spikes (fast, sharp movements)\\n    trebleSpikes.forEach((mesh, i) => {\\n      const freqIndex = BASS_RANGE + MID_RANGE + i;\\n      const value = frequencyData[freqIndex] || 0;\\n      const normalized = value / 255;\\n\\n      // Scale rapidly\\n      const targetScale = 1 + normalized * 15 + bands.high * 8;\\n      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetScale, 0.2);\\n\\n      // Color intensity\\n      mesh.material.emissiveIntensity = 0.4 + normalized * 0.6;\\n\\n      // Slight position jitter for energy\\n      mesh.position.x = Math.cos(mesh.userData.angle) * 12 + (Math.random() - 0.5) * bands.high * 0.5;\\n      mesh.position.z = Math.sin(mesh.userData.angle) * 12 + (Math.random() - 0.5) * bands.high * 0.5;\\n    });\\n\\n    // Camera subtle movement\\n    const time = Date.now() * 0.0003;\\n    camera.position.x = Math.sin(time) * 2;\\n    camera.position.y = 5 + Math.cos(time * 0.7) * 1;\\n    camera.lookAt(0, 0, 0);\\n\\n    renderer.render(scene, camera);\\n  }\\n\\n  function onResize() {\\n    if (!container || !camera || !renderer) return;\\n\\n    const width = container.clientWidth;\\n    const height = container.clientHeight;\\n\\n    camera.aspect = width / height;\\n    camera.updateProjectionMatrix();\\n    renderer.setSize(width, height);\\n  }\\n\\n  // Reactive band values for UI\\n  $: currentBands = calculateBands($analyzerData);\\n\\n  onMount(() => {\\n    if (browser && container) {\\n      init();\\n      animate();\\n    }\\n  });\\n\\n  onDestroy(() => {\\n    if (animationId) cancelAnimationFrame(animationId);\\n    window.removeEventListener('resize', onResize);\\n\\n    // Cleanup Three.js\\n    if (renderer) {\\n      renderer.dispose();\\n      if (container && renderer.domElement) {\\n        container.removeChild(renderer.domElement);\\n      }\\n    }\\n\\n    // Dispose geometries and materials\\n    bassParticles.forEach(mesh => {\\n      mesh.geometry.dispose();\\n      mesh.material.dispose();\\n    });\\n    midRings.forEach(mesh => {\\n      mesh.geometry.dispose();\\n      mesh.material.dispose();\\n    });\\n    trebleSpikes.forEach(mesh => {\\n      mesh.geometry.dispose();\\n      mesh.material.dispose();\\n    });\\n  });\\n<\/script>\\n\\n<div class=\\"visualizer-container\\">\\n  <div bind:this={container} class=\\"three-container\\"></div>\\n\\n  <!-- Frequency band indicators -->\\n  <div class=\\"band-indicators\\">\\n    <div class=\\"band bass\\">\\n      <span class=\\"label\\">BASS</span>\\n      <div class=\\"bar\\"><div class=\\"fill\\" style=\\"height: {(currentBands?.bass || 0) * 100}%\\"></div></div>\\n      <span class=\\"hz\\">20-200Hz</span>\\n    </div>\\n    <div class=\\"band mid\\">\\n      <span class=\\"label\\">MIDS</span>\\n      <div class=\\"bar\\"><div class=\\"fill\\" style=\\"height: {(currentBands?.mid || 0) * 100}%\\"></div></div>\\n      <span class=\\"hz\\">200-2000Hz</span>\\n    </div>\\n    <div class=\\"band treble\\">\\n      <span class=\\"label\\">TREBLE</span>\\n      <div class=\\"bar\\"><div class=\\"fill\\" style=\\"height: {(currentBands?.high || 0) * 100}%\\"></div></div>\\n      <span class=\\"hz\\">2k-16kHz</span>\\n    </div>\\n  </div>\\n</div>\\n\\n<div class=\\"text-center mt-2 text-[10px] text-dub-muted uppercase tracking-wider\\">\\n  3D Frequency Visualizer\\n</div>\\n\\n<style>\\n  .visualizer-container {\\n    position: relative;\\n    width: 100%;\\n    height: 400px;\\n    background: #0d0d0d;\\n    border-radius: 8px;\\n    border: 1px solid #2a2a2a;\\n    overflow: hidden;\\n  }\\n\\n  .three-container {\\n    width: 100%;\\n    height: 100%;\\n  }\\n\\n  .band-indicators {\\n    position: absolute;\\n    bottom: 10px;\\n    left: 10px;\\n    display: flex;\\n    gap: 10px;\\n    background: rgba(13, 13, 13, 0.8);\\n    padding: 8px 12px;\\n    border-radius: 6px;\\n    border: 1px solid #333;\\n  }\\n\\n  .band {\\n    display: flex;\\n    flex-direction: column;\\n    align-items: center;\\n    gap: 4px;\\n  }\\n\\n  .band .label {\\n    font-size: 8px;\\n    font-weight: bold;\\n    color: #888;\\n    letter-spacing: 1px;\\n  }\\n\\n  .band .hz {\\n    font-size: 7px;\\n    color: #666;\\n  }\\n\\n  .band .bar {\\n    width: 24px;\\n    height: 40px;\\n    background: #1a1a1a;\\n    border-radius: 2px;\\n    position: relative;\\n    overflow: hidden;\\n  }\\n\\n  .band .fill {\\n    position: absolute;\\n    bottom: 0;\\n    left: 0;\\n    right: 0;\\n    transition: height 0.1s ease-out;\\n  }\\n\\n  .band.bass .fill { background: linear-gradient(to top, #e84e4e, #ff6b6b); }\\n  .band.mid .fill { background: linear-gradient(to top, #e8a64e, #ffd93d); }\\n  .band.treble .fill { background: linear-gradient(to top, #4ee8a6, #6effc0); }\\n\\n  :global(body) {\\n    margin: 0;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAwVE,mDAAsB,CACpB,QAAQ,CAAE,QAAQ,CAClB,KAAK,CAAE,IAAI,CACX,MAAM,CAAE,KAAK,CACb,UAAU,CAAE,OAAO,CACnB,aAAa,CAAE,GAAG,CAClB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,OAAO,CACzB,QAAQ,CAAE,MACZ,CAEA,8CAAiB,CACf,KAAK,CAAE,IAAI,CACX,MAAM,CAAE,IACV,CAEA,8CAAiB,CACf,QAAQ,CAAE,QAAQ,CAClB,MAAM,CAAE,IAAI,CACZ,IAAI,CAAE,IAAI,CACV,OAAO,CAAE,IAAI,CACb,GAAG,CAAE,IAAI,CACT,UAAU,CAAE,KAAK,EAAE,CAAC,CAAC,EAAE,CAAC,CAAC,EAAE,CAAC,CAAC,GAAG,CAAC,CACjC,OAAO,CAAE,GAAG,CAAC,IAAI,CACjB,aAAa,CAAE,GAAG,CAClB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IACpB,CAEA,mCAAM,CACJ,OAAO,CAAE,IAAI,CACb,cAAc,CAAE,MAAM,CACtB,WAAW,CAAE,MAAM,CACnB,GAAG,CAAE,GACP,CAEA,oBAAK,CAAC,qBAAO,CACX,SAAS,CAAE,GAAG,CACd,WAAW,CAAE,IAAI,CACjB,KAAK,CAAE,IAAI,CACX,cAAc,CAAE,GAClB,CAEA,oBAAK,CAAC,kBAAI,CACR,SAAS,CAAE,GAAG,CACd,KAAK,CAAE,IACT,CAEA,oBAAK,CAAC,mBAAK,CACT,KAAK,CAAE,IAAI,CACX,MAAM,CAAE,IAAI,CACZ,UAAU,CAAE,OAAO,CACnB,aAAa,CAAE,GAAG,CAClB,QAAQ,CAAE,QAAQ,CAClB,QAAQ,CAAE,MACZ,CAEA,oBAAK,CAAC,oBAAM,CACV,QAAQ,CAAE,QAAQ,CAClB,MAAM,CAAE,CAAC,CACT,IAAI,CAAE,CAAC,CACP,KAAK,CAAE,CAAC,CACR,UAAU,CAAE,MAAM,CAAC,IAAI,CAAC,QAC1B,CAEA,KAAK,oBAAK,CAAC,oBAAM,CAAE,UAAU,CAAE,gBAAgB,EAAE,CAAC,GAAG,CAAC,CAAC,OAAO,CAAC,CAAC,OAAO,CAAG,CAC1E,KAAK,mBAAI,CAAC,oBAAM,CAAE,UAAU,CAAE,gBAAgB,EAAE,CAAC,GAAG,CAAC,CAAC,OAAO,CAAC,CAAC,OAAO,CAAG,CACzE,KAAK,sBAAO,CAAC,oBAAM,CAAE,UAAU,CAAE,gBAAgB,EAAE,CAAC,GAAG,CAAC,CAAC,OAAO,CAAC,CAAC,OAAO,CAAG,CAEpE,IAAM,CACZ,MAAM,CAAE,CACV"}`
    };
    BASS_RANGE = 10;
    MID_RANGE = 40;
    TREBLE_RANGE = 78;
    __name(calculateBands, "calculateBands");
    FrequencyVisualizer = create_ssr_component(($$result, $$props, $$bindings, slots) => {
      let currentBands;
      let $analyzerData, $$unsubscribe_analyzerData;
      let $$unsubscribe_isPlaying;
      $$unsubscribe_analyzerData = subscribe(analyzerData, (value) => $analyzerData = value);
      $$unsubscribe_isPlaying = subscribe(isPlaying, (value) => value);
      let container;
      let bassParticles = [];
      let midRings = [];
      let trebleSpikes = [];
      function onResize() {
        return;
      }
      __name(onResize, "onResize");
      onDestroy(() => {
        window.removeEventListener("resize", onResize);
        bassParticles.forEach((mesh) => {
          mesh.geometry.dispose();
          mesh.material.dispose();
        });
        midRings.forEach((mesh) => {
          mesh.geometry.dispose();
          mesh.material.dispose();
        });
        trebleSpikes.forEach((mesh) => {
          mesh.geometry.dispose();
          mesh.material.dispose();
        });
      });
      $$result.css.add(css$2);
      currentBands = calculateBands($analyzerData);
      $$unsubscribe_analyzerData();
      $$unsubscribe_isPlaying();
      return `<div class="visualizer-container svelte-1gjfziq"><div class="three-container svelte-1gjfziq"${add_attribute("this", container, 0)}></div>  <div class="band-indicators svelte-1gjfziq"><div class="band bass svelte-1gjfziq"><span class="label svelte-1gjfziq" data-svelte-h="svelte-nmfsvw">BASS</span> <div class="bar svelte-1gjfziq"><div class="fill svelte-1gjfziq" style="${"height: " + escape((currentBands?.bass || 0) * 100, true) + "%"}"></div></div> <span class="hz svelte-1gjfziq" data-svelte-h="svelte-1xk0dje">20-200Hz</span></div> <div class="band mid svelte-1gjfziq"><span class="label svelte-1gjfziq" data-svelte-h="svelte-19a8y4">MIDS</span> <div class="bar svelte-1gjfziq"><div class="fill svelte-1gjfziq" style="${"height: " + escape((currentBands?.mid || 0) * 100, true) + "%"}"></div></div> <span class="hz svelte-1gjfziq" data-svelte-h="svelte-1vxiiiw">200-2000Hz</span></div> <div class="band treble svelte-1gjfziq"><span class="label svelte-1gjfziq" data-svelte-h="svelte-delucp">TREBLE</span> <div class="bar svelte-1gjfziq"><div class="fill svelte-1gjfziq" style="${"height: " + escape((currentBands?.high || 0) * 100, true) + "%"}"></div></div> <span class="hz svelte-1gjfziq" data-svelte-h="svelte-ihej77">2k-16kHz</span></div></div></div> <div class="text-center mt-2 text-[10px] text-dub-muted uppercase tracking-wider" data-svelte-h="svelte-15wd63e">3D Frequency Visualizer
</div>`;
    });
    __name(sine, "sine");
    __name(saw, "saw");
    __name(sqr, "sqr");
    __name(tri, "tri");
    __name(adsr, "adsr");
    __name(expDec, "expDec");
    __name(mix, "mix");
    __name(scale, "scale");
    __name(mulEnv, "mulEnv");
    __name(lp1, "lp1");
    __name(hp1, "hp1");
    __name(softClip, "softClip");
    __name(synthReeseBass, "synthReeseBass");
    __name(synthAcidLine, "synthAcidLine");
    __name(synthArpeggio, "synthArpeggio");
    __name(synthGlitchPerc, "synthGlitchPerc");
    __name(synthSpectralPad, "synthSpectralPad");
    __name(synthTextureFreeze, "synthTextureFreeze");
    __name(synthKick, "synthKick");
    __name(synthSnare, "synthSnare");
    __name(synthRim, "synthRim");
    __name(synthHHC, "synthHHC");
    __name(synthHHO, "synthHHO");
    __name(synthBass, "synthBass");
    __name(synthSkank, "synthSkank");
    __name(synthPad, "synthPad");
    __name(synthMelodica, "synthMelodica");
    __name(synthPsyRiser, "synthPsyRiser");
    DRUM_ROWS = ["kick", "snare", "rim", "hhc", "hho", "perc", "tabla", "shaker", "frame"];
    DEFAULT_PATTERNS = {
      onedrop: {
        name: "One Drop",
        rows: {
          kick: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
          snare: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
          rim: [1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
          hhc: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
          hho: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          perc: [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
          tabla: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          shaker: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
          frame: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        }
      },
      stepper: {
        name: "Stepper",
        rows: {
          kick: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
          snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
          rim: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
          hhc: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
          hho: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          perc: [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
          tabla: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          shaker: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          frame: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        }
      },
      halftime: {
        name: "Half Time",
        rows: {
          kick: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
          snare: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
          rim: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
          hhc: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
          hho: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          perc: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
          tabla: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          shaker: [0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0],
          frame: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        }
      },
      sparse: {
        name: "Sparse",
        rows: {
          kick: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          snare: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
          rim: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          hhc: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          hho: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          perc: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
          tabla: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          shaker: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          frame: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0]
        }
      },
      tribal: {
        name: "Tribal",
        rows: {
          kick: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
          snare: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          rim: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          hhc: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          hho: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          perc: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          tabla: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
          shaker: [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
          frame: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0]
        }
      }
    };
    __name(clonePattern, "clonePattern");
    __name(getPatternByKey, "getPatternByKey");
    __name(getPositionFromClick, "getPositionFromClick");
    __name(formatTime, "formatTime");
    css$1 = {
      code: ".waveform-container.svelte-h6b9d2{background:#1a1a1a;border-radius:8px;padding:8px}.waveform-canvas.svelte-h6b9d2{display:block}",
      map: `{"version":3,"file":"Waveform.svelte","sources":["Waveform.svelte"],"sourcesContent":["<script>\\n  import { onMount, onDestroy } from 'svelte';\\n  import {\\n    generateWaveformStereo,\\n    getPositionFromClick,\\n    getPixelPosition,\\n    formatTime,\\n    formatTimeShort,\\n    getStereoDuration\\n  } from '$lib/audio/waveform.js';\\n\\n  export let audio = null; // { left: Float32Array, right: Float32Array }\\n  export let width = 800;\\n  export let height = 120;\\n  export let currentTime = 0;\\n  export let onSeek = null;\\n  export let onSelect = null;\\n  export let enableSelection = true;\\n\\n  let waveformData = [];\\n  let canvas;\\n  let ctx;\\n  let duration = 0;\\n  let isDragging = false;\\n  let selectionStart = null;\\n  let selectionEnd = null;\\n  let animationFrameId = null;\\n\\n  // Generate waveform when audio changes\\n  $: if (audio && canvas) {\\n    duration = getStereoDuration(audio);\\n    generateWaveform();\\n  }\\n\\n  // Redraw on time change\\n  $: if (currentTime !== undefined && canvas) {\\n    draw();\\n  }\\n\\n  // Redraw on selection change\\n  $: if ((selectionStart !== null || selectionEnd !== null) && canvas) {\\n    draw();\\n  }\\n\\n  function generateWaveform() {\\n    if (!audio) return;\\n    waveformData = generateWaveformStereo(audio, width);\\n    draw();\\n  }\\n\\n  function draw() {\\n    if (!canvas || !ctx || waveformData.length === 0) return;\\n\\n    const dpr = window.devicePixelRatio || 1;\\n    canvas.width = width * dpr;\\n    canvas.height = height * dpr;\\n    canvas.style.width = \`\${width}px\`;\\n    canvas.style.height = \`\${height}px\`;\\n    ctx.scale(dpr, dpr);\\n\\n    // Clear\\n    ctx.fillStyle = '#1a1a1a';\\n    ctx.fillRect(0, 0, width, height);\\n\\n    const centerY = height / 2;\\n    const scale = (height / 2) * 0.9;\\n\\n    // Draw waveform\\n    ctx.fillStyle = '#3a3a3a';\\n    ctx.beginPath();\\n\\n    for (let i = 0; i < waveformData.length; i++) {\\n      const x = i;\\n      const minY = centerY - (waveformData[i].min * scale);\\n      const maxY = centerY - (waveformData[i].max * scale);\\n      const height = maxY - minY;\\n\\n      ctx.rect(x, minY, 1, height);\\n    }\\n    ctx.fill();\\n\\n    // Draw RMS overlay\\n    ctx.fillStyle = '#5a5a5a';\\n    ctx.beginPath();\\n    for (let i = 0; i < waveformData.length; i++) {\\n      const x = i;\\n      const rmsY = waveformData[i].rms * scale;\\n      ctx.rect(x, centerY - rmsY, 1, rmsY * 2);\\n    }\\n    ctx.fill();\\n\\n    // Draw selection region\\n    if (enableSelection && selectionStart !== null && selectionEnd !== null) {\\n      const startX = Math.min(selectionStart, selectionEnd);\\n      const endX = Math.max(selectionStart, selectionEnd);\\n      const selWidth = endX - startX;\\n\\n      ctx.fillStyle = 'rgba(232, 166, 78, 0.3)';\\n      ctx.fillRect(startX, 0, selWidth, height);\\n\\n      ctx.strokeStyle = '#e8a64e';\\n      ctx.lineWidth = 2;\\n      ctx.beginPath();\\n      ctx.moveTo(startX, 0);\\n      ctx.lineTo(startX, height);\\n      ctx.moveTo(endX, 0);\\n      ctx.lineTo(endX, height);\\n      ctx.stroke();\\n    }\\n\\n    // Draw playhead\\n    if (duration > 0) {\\n      const playheadX = (currentTime / duration) * width;\\n      ctx.strokeStyle = '#e8a64e';\\n      ctx.lineWidth = 2;\\n      ctx.beginPath();\\n      ctx.moveTo(playheadX, 0);\\n      ctx.lineTo(playheadX, height);\\n      ctx.stroke();\\n\\n      // Draw playhead handle\\n      ctx.fillStyle = '#e8a64e';\\n      ctx.beginPath();\\n      ctx.moveTo(playheadX - 5, 0);\\n      ctx.lineTo(playheadX + 5, 0);\\n      ctx.lineTo(playheadX, 8);\\n      ctx.fill();\\n    }\\n\\n    // Draw time markers\\n    ctx.fillStyle = '#888';\\n    ctx.font = '10px monospace';\\n    ctx.textAlign = 'center';\\n\\n    const markerCount = Math.min(10, Math.floor(width / 80));\\n    for (let i = 0; i <= markerCount; i++) {\\n      const x = (i / markerCount) * width;\\n      const time = (i / markerCount) * duration;\\n      ctx.fillText(formatTimeShort(time), x, height - 5);\\n\\n      // Draw tick\\n      ctx.strokeStyle = '#444';\\n      ctx.beginPath();\\n      ctx.moveTo(x, 0);\\n      ctx.lineTo(x, 5);\\n      ctx.stroke();\\n    }\\n  }\\n\\n  function handleMouseDown(e) {\\n    if (!canvas) return;\\n\\n    const rect = canvas.getBoundingClientRect();\\n    const x = e.clientX - rect.left;\\n\\n    if (enableSelection && e.shiftKey) {\\n      // Start selection\\n      isDragging = true;\\n      selectionStart = x;\\n      selectionEnd = x;\\n    } else if (onSeek) {\\n      // Seek\\n      const time = getPositionFromClick(x, width, duration);\\n      onSeek(time);\\n    }\\n  }\\n\\n  function handleMouseMove(e) {\\n    if (!canvas || !isDragging) return;\\n\\n    const rect = canvas.getBoundingClientRect();\\n    selectionEnd = e.clientX - rect.left;\\n    draw();\\n  }\\n\\n  function handleMouseUp(e) {\\n    if (!isDragging) return;\\n\\n    isDragging = false;\\n\\n    if (onSelect && selectionStart !== null && selectionEnd !== null) {\\n      const startX = Math.min(selectionStart, selectionEnd);\\n      const endX = Math.max(selectionStart, selectionEnd);\\n\\n      const startTime = getPositionFromClick(startX, width, duration);\\n      const endTime = getPositionFromClick(endX, width, duration);\\n\\n      if (endTime - startTime > 0.5) { // Minimum 0.5s selection\\n        onSelect({ start: startTime, end: endTime });\\n      }\\n    }\\n\\n    selectionStart = null;\\n    selectionEnd = null;\\n  }\\n\\n  function handleClick(e) {\\n    if (!canvas || !onSeek) return;\\n\\n    const rect = canvas.getBoundingClientRect();\\n    const x = e.clientX - rect.left;\\n    const time = getPositionFromClick(x, width, duration);\\n    onSeek(time);\\n  }\\n\\n  onMount(() => {\\n    ctx = canvas.getContext('2d');\\n    if (audio) {\\n      generateWaveform();\\n    }\\n  });\\n\\n  onDestroy(() => {\\n    if (animationFrameId) {\\n      cancelAnimationFrame(animationFrameId);\\n    }\\n  });\\n\\n  export function getWaveformData() {\\n    return waveformData;\\n  }\\n\\n  export function clearSelection() {\\n    selectionStart = null;\\n    selectionEnd = null;\\n    draw();\\n  }\\n<\/script>\\n\\n<div class=\\"waveform-container relative\\" style=\\"width: {width}px;\\">\\n  <canvas\\n    bind:this={canvas}\\n    class=\\"waveform-canvas rounded cursor-crosshair\\"\\n    on:mousedown={handleMouseDown}\\n    on:mousemove={handleMouseMove}\\n    on:mouseup={handleMouseUp}\\n    on:mouseleave={handleMouseUp}\\n    on:click={handleClick}\\n  ></canvas>\\n\\n  <!-- Time display -->\\n  <div class=\\"flex justify-between mt-2 text-xs text-dub-muted font-mono\\">\\n    <span>{formatTime(currentTime)}</span>\\n    <span>{formatTime(duration)}</span>\\n  </div>\\n\\n  <!-- Selection info -->\\n  {#if selectionStart !== null && selectionEnd !== null}\\n    <div class=\\"absolute top-2 left-2 bg-dub-surface/90 rounded px-2 py-1 text-xs text-dub-text\\">\\n      {#if Math.abs(selectionEnd - selectionStart) > 5}\\n        {@const start = getPositionFromClick(Math.min(selectionStart, selectionEnd), width, duration)}\\n        {@const end = getPositionFromClick(Math.max(selectionStart, selectionEnd), width, duration)}\\n        Selection: {formatTime(start)} - {formatTime(end)} ({formatTime(end - start)})\\n      {:else}\\n        Drag to select region\\n      {/if}\\n    </div>\\n  {/if}\\n</div>\\n\\n<style>\\n  .waveform-container {\\n    background: #1a1a1a;\\n    border-radius: 8px;\\n    padding: 8px;\\n  }\\n\\n  .waveform-canvas {\\n    display: block;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAqQE,iCAAoB,CAClB,UAAU,CAAE,OAAO,CACnB,aAAa,CAAE,GAAG,CAClB,OAAO,CAAE,GACX,CAEA,8BAAiB,CACf,OAAO,CAAE,KACX"}`
    };
    Waveform = create_ssr_component(($$result, $$props, $$bindings, slots) => {
      let { audio = null } = $$props;
      let { width = 800 } = $$props;
      let { height = 120 } = $$props;
      let { currentTime = 0 } = $$props;
      let { onSeek = null } = $$props;
      let { onSelect = null } = $$props;
      let { enableSelection = true } = $$props;
      let waveformData = [];
      let canvas;
      let duration2 = 0;
      let selectionStart = null;
      let selectionEnd = null;
      onDestroy(() => {
      });
      function getWaveformData() {
        return waveformData;
      }
      __name(getWaveformData, "getWaveformData");
      function clearSelection() {
        selectionStart = null;
        selectionEnd = null;
      }
      __name(clearSelection, "clearSelection");
      if ($$props.audio === void 0 && $$bindings.audio && audio !== void 0) $$bindings.audio(audio);
      if ($$props.width === void 0 && $$bindings.width && width !== void 0) $$bindings.width(width);
      if ($$props.height === void 0 && $$bindings.height && height !== void 0) $$bindings.height(height);
      if ($$props.currentTime === void 0 && $$bindings.currentTime && currentTime !== void 0) $$bindings.currentTime(currentTime);
      if ($$props.onSeek === void 0 && $$bindings.onSeek && onSeek !== void 0) $$bindings.onSeek(onSeek);
      if ($$props.onSelect === void 0 && $$bindings.onSelect && onSelect !== void 0) $$bindings.onSelect(onSelect);
      if ($$props.enableSelection === void 0 && $$bindings.enableSelection && enableSelection !== void 0) $$bindings.enableSelection(enableSelection);
      if ($$props.getWaveformData === void 0 && $$bindings.getWaveformData && getWaveformData !== void 0) $$bindings.getWaveformData(getWaveformData);
      if ($$props.clearSelection === void 0 && $$bindings.clearSelection && clearSelection !== void 0) $$bindings.clearSelection(clearSelection);
      $$result.css.add(css$1);
      return `<div class="waveform-container relative svelte-h6b9d2" style="${"width: " + escape(width, true) + "px;"}"><canvas class="waveform-canvas rounded cursor-crosshair svelte-h6b9d2"${add_attribute("this", canvas, 0)}></canvas>  <div class="flex justify-between mt-2 text-xs text-dub-muted font-mono"><span>${escape(formatTime(currentTime))}</span> <span>${escape(formatTime(duration2))}</span></div>  ${selectionStart !== null && selectionEnd !== null ? `<div class="absolute top-2 left-2 bg-dub-surface/90 rounded px-2 py-1 text-xs text-dub-text">${Math.abs(selectionEnd - selectionStart) > 5 ? (() => {
        let start = getPositionFromClick(Math.min(selectionStart, selectionEnd), width, duration2), end = getPositionFromClick(Math.max(selectionStart, selectionEnd), width, duration2);
        return ` 
        Selection: ${escape(formatTime(start))} - ${escape(formatTime(end))} (${escape(formatTime(end - start))})`;
      })() : `Drag to select region`}</div>` : ``} </div>`;
    });
    __name(dubDelay, "dubDelay");
    __name(reverb, "reverb");
    __name(haasWiden, "haasWiden");
    __name(glitch, "glitch");
    __name(sidechainHeavy, "sidechainHeavy");
    __name(delayThrow, "delayThrow");
    __name(filterSweepAuto, "filterSweepAuto");
    __name(bitCrush, "bitCrush");
    __name(psyReverb, "psyReverb");
    __name(b2s, "b2s");
    __name(placeAt, "placeAt");
    DRUM_PATTERNS = {
      onedrop: {
        kickA: [0, 0, 0, 0, 1, 0, 0, 0],
        // One drop on beat 3
        kickB: [0, 0, 0, 0, 1, 0, 0, 1],
        // With extra kick on 8
        snareA: [0, 0, 0, 0, 0, 0, 1, 0],
        // Snare on 7
        snareB: [0, 0, 1, 0, 0, 0, 1, 0],
        // Snare on 3 and 7
        hihat: [1, 0, 1, 0, 1, 0, 1, 0]
        // Steady eighths
      },
      stepper: {
        kickA: [1, 0, 0, 0, 1, 0, 0, 0],
        kickB: [1, 0, 0, 1, 1, 0, 0, 0],
        snareA: [0, 0, 0, 0, 1, 0, 0, 0],
        snareB: [0, 0, 1, 0, 1, 0, 0, 0],
        hihat: [1, 1, 1, 1, 1, 1, 1, 1]
      },
      sparse: {
        kickA: [1, 0, 0, 0, 0, 0, 0, 0],
        kickB: [0, 0, 0, 0, 1, 0, 0, 0],
        snareA: [0, 0, 0, 0, 0, 0, 1, 0],
        snareB: [0, 0, 0, 0, 0, 0, 0, 0],
        hihat: [1, 0, 0, 0, 0, 0, 0, 0]
      }
    };
    BASS_PATTERNS = {
      root_fifth: {
        sectionA: [0, null, null, null, 4, null, null, null],
        // Root then fifth
        sectionB: [0, null, 3, null, 4, null, 0, null]
        // Walking motion
      },
      hypnotic: {
        sectionA: [0, 0, 3, 0, 4, 4, 3, 0],
        sectionB: [0, 3, 0, 4, 3, 0, 4, 3]
      },
      melodic: {
        sectionA: [0, 2, 4, 2, 0, 2, 4, 5],
        sectionB: [4, 2, 0, 2, 4, 5, 4, 0]
      }
    };
    MELODIC_PHRASES = {
      phrase1: {
        notes: [4, 2, 0, null, 2, 4, 5, 4],
        rhythm: [2, 2, 4, 0, 2, 2, 2, 2]
        // Eighth note counts
      },
      phrase2: {
        notes: [0, 2, 4, 2, 0, null, 4, 2],
        rhythm: [2, 2, 2, 2, 4, 0, 2, 2]
      },
      phrase3: {
        notes: [4, 5, 4, 2, 0, 2, null, null],
        rhythm: [2, 2, 2, 2, 2, 2, 0, 0]
      }
    };
    __name(genDrums, "genDrums");
    __name(genBass, "genBass");
    __name(genGuitar, "genGuitar");
    __name(genPad, "genPad");
    __name(genMelodica, "genMelodica");
    __name(generateTrack, "generateTrack");
    __name(generateTrackWithPsyMode, "generateTrackWithPsyMode");
    Object.keys(NOTE_FREQS).filter(
      (k) => !k.includes("#") || ["C#", "F#"].includes(k)
    );
    __name(encodeWAV, "encodeWAV");
    __name(downloadWAV, "downloadWAV");
    CONDUCTOR_PERSONAS = {
      name: "I-Ras T. Shaman",
      titles: [
        "Psy Pro Shaman",
        "Reggae Rusta Seer",
        "Dub Dimension Walker",
        "Frequency Mystic",
        "Bass Line Prophet"
      ],
      greetings: [
        "Bless up, seeker of vibrations...",
        "I-and-I sense the frequencies...",
        "The dub spirits whisper to I...",
        "Rastafari guidance for your journey...",
        "Enter the dimension with I, seen?"
      ]
    };
    ANALYSIS_DIMENSIONS = [
      { name: "Bass Weight", icon: "\u{1F50A}", max: 10 },
      { name: "Dubwise Depth", icon: "\u{1F30A}", max: 10 },
      { name: "Psychedelic Lift", icon: "\u2728", max: 10 },
      { name: "Riddim Foundation", icon: "\u{1F941}", max: 10 },
      { name: "Spiritual Resonance", icon: "\u{1F52E}", max: 10 }
    ];
    PSY_DIMENSIONS = [
      { name: "Reese Weight", icon: "\u{1F39B}\uFE0F", max: 10 },
      { name: "Glitch Complexity", icon: "\u26A1", max: 10 },
      { name: "Atmospheric Depth", icon: "\u{1F32B}\uFE0F", max: 10 },
      { name: "Acid Resonance", icon: "\u{1F39A}\uFE0F", max: 10 },
      { name: "Psychedelic Factor", icon: "\u{1F300}", max: 10 }
    ];
    SACRED_RATINGS = {
      LEGENDARY: { score: "10/10", label: "LEGENDARY DUB", emoji: "\u{1F451}", color: "#FFD700" },
      BLESSING: { score: "9/10", label: "BLESSED VIBRATION", emoji: "\u{1F64F}", color: "#4ee8a6" },
      HEAVY: { score: "8/10", label: "HEAVY DUB", emoji: "\u{1F4A8}", color: "#e8a64e" },
      NICE: { score: "7/10", label: "NICE UP", emoji: "\u270C\uFE0F", color: "#4ea6e8" },
      IRIE: { score: "6/10", label: "IRIE", emoji: "\u{1F60C}", color: "#a64ee8" },
      SEEN: { score: "5/10", label: "SEEN", emoji: "\u{1F440}", color: "#888" },
      MEH: { score: "4/10", label: "COULD BE HEAVIER", emoji: "\u{1F914}", color: "#666" },
      WEAK: { score: "3/10", label: "NEED MORE BASS", emoji: "\u{1F4C9}", color: "#e84e4e" }
    };
    CHARACTER_INSIGHTS = {
      subaquatic: {
        vibes: ["Deep like the Mariana", "Pressure of the depths", "Submerged in bass"],
        advice: ["Let the water wash over ya", "Dive deeper, seen?", "Pressure makes the diamond"]
      },
      hazy: {
        vibes: ["Smoke in the air", "Clouds parting", "Misty mountain hop"],
        advice: ["Clear the mind", "Let the haze settle", "Vision through the smoke"]
      },
      ambient: {
        vibes: ["Floating in space", "Time stands still", "Eternal now"],
        advice: ["Let go completely", "Become the silence", "Infinity within"]
      },
      heavy: {
        vibes: ["Earth shaking", "Weight of creation", "Stone cold dub"],
        advice: ["Feel the ground", "Heavy like lead", "Solid foundation"]
      },
      bright: {
        vibes: ["Sun rising", "Light breaking through", "Golden frequencies"],
        advice: ["Shine the light", "Illumination time", "Brightness bless"]
      },
      sacred: {
        vibes: ["Temple vibrations", "Holy bass", "Prayer in the frequencies"],
        advice: ["Give thanks", "Sacred space", "Bless the dance"]
      },
      hypnotic: {
        vibes: ["Spiral inward", "Trance state", "Mesmerizing riddim"],
        advice: ["Lose yourself", "Follow the spiral", "Trance-port"]
      },
      psychedelic: {
        vibes: ["Colors merging", "Mind expanding", "Third eye open"],
        advice: ["Journey inward", "Paint with sound", "Expand the mind"]
      },
      driving: {
        vibes: ["Forward motion", "Engine running", "Speed of bass"],
        advice: ["Keep it moving", "No brakes", "Drive the riddim"]
      },
      vast: {
        vibes: ["Endless horizon", "Cosmic scale", "Infinite echo"],
        advice: ["Embrace the void", "Vastness within", "Eternal echo"]
      }
    };
    PSY_INSIGHTS = {
      reese: {
        high: ["Reese bass massive", "Detuned waves washing over", "Sub-bass foundation deep"],
        low: ["Needs more weight", "Detune the oscillators", "Bring the sub forward"]
      }
    };
    __name(hashConfig, "hashConfig");
    __name(generateScores, "generateScores");
    __name(getOverallRating, "getOverallRating");
    __name(generateReview, "generateReview");
    __name(getVibrationDescription, "getVibrationDescription");
    __name(conductReview, "conductReview");
    css = {
      code: "body{background-color:#0d0d0d}",
      map: `{"version":3,"file":"+page.svelte","sources":["+page.svelte"],"sourcesContent":["<script>\\n  import { onMount, onDestroy } from 'svelte';\\n  import { browser } from '$app/environment';\\n  import { slide } from 'svelte/transition';\\n\\n  // Components\\n  import TrackSelector from '$lib/components/TrackSelector.svelte';\\n  import Mixer from '$lib/components/Mixer.svelte';\\n  import Transport from '$lib/components/Transport.svelte';\\n  import Knob from '$lib/components/Knob.svelte';\\n  import AudioVisualizer from '$lib/three/AudioVisualizer.svelte';\\n  import FrequencyVisualizer from '$lib/three/FrequencyVisualizer.svelte';\\n  import DrumSequencer from '$lib/components/DrumSequencer.svelte';\\n  import Waveform from '$lib/components/Waveform.svelte';\\n  import SongBuilder from '$lib/components/SongBuilder.svelte';\\n  import RadioPlayer from '$lib/components/RadioPlayer.svelte';\\n  import AISongGenerator from '$lib/components/AISongGenerator.svelte';\\n  import TracksList from '$lib/components/TracksList.svelte';\\n\\n  // Stores\\n  import {\\n    selectedTrack, bars, isGenerating, isPlaying, progress,\\n    audioData, playTime, duration, trackCfg, volumes, psyMode,\\n    setCustomTrackConfig,\\n    initAudioContext, getGainNode, getAudioContext, getSourceNode, setSourceNode, updateAnalyzer\\n  } from '$lib/stores/audio.js';\\n\\n  // Audio\\n  import { TRACKS, NOTE_FREQS, MODES, SR } from '$lib/audio/constants.js';\\n  import { generateTrack, generateTrackWithPsyMode } from '$lib/audio/generator.js';\\n  import { generateTrackAsync, generateTracksSequentially } from '$lib/audio/asyncGenerator.js';\\n  import { generateAlbum, generateShuffledAlbum } from '$lib/audio/album.js';\\n  import { downloadWAV } from '$lib/audio/exporter.js';\\n  import { getPatternByKey } from '$lib/audio/sequencer.js';\\n  import { formatTime } from '$lib/audio/waveform.js';\\n  import { conductReview, getQuickImpression } from '$lib/audio/conductor.js';\\n  import { generateSong } from '$lib/audio/generator.js';\\n\\n  // Song builder state\\n  let showSongBuilder = false;\\n  let songGenerating = false;\\n\\n  // Radio mode state\\n  let radioMode = false;\\n\\n  // AI mode state\\n  let aiMode = false;\\n\\n  // Tracks list state\\n  let showTracksList = false;\\n\\n  function handleAIGenerate(aiConfig) {\\n    // Create track config from AI-generated values\\n    const config = {\\n      ...aiConfig,\\n      id: Date.now(),\\n      name: aiConfig.name\\n    };\\n\\n    // Set custom track config (this updates trackCfg via the store)\\n    setCustomTrackConfig(config);\\n\\n    // Set bars to match the generated track\\n    bars.set(aiConfig.bars);\\n\\n    // Set the generated audio data\\n    audioData.set(aiConfig.audio);\\n    audioBuffer = aiConfig.audio;\\n    duration.set(aiConfig.duration);\\n    showWaveform = true;\\n\\n    // Get conductor review for the AI-generated track\\n    conductorReview = conductReview(config, aiConfig.bars);\\n  }\\n\\n  async function handleGenerateSong(tracks, songName) {\\n    if (songGenerating) return;\\n\\n    songGenerating = true;\\n    isGenerating.set(true);\\n    progress.set(\`Building \\"\${songName}\\"...\`);\\n\\n    try {\\n      const audio = generateSong(tracks, $volumes, $psyMode, (prog) => {\\n        progress.set(\`\${prog.trackName} (\${prog.currentTrack}/\${prog.totalTracks})\`);\\n      });\\n\\n      audioData.set(audio);\\n      audioBuffer = audio;\\n      duration.set(audio.left.length / SR);\\n      showWaveform = true;\\n\\n      progress.set('Song complete!');\\n      setTimeout(() => progress.set(''), 2000);\\n    } catch (e) {\\n      progress.set('Error: ' + e.message);\\n      console.error(e);\\n    }\\n\\n    songGenerating = false;\\n    isGenerating.set(false);\\n  }\\n\\n  let animationId;\\n  let startTimeRef = 0;\\n  let audioBuffer = null;\\n  let currentPattern = getPatternByKey('onedrop');\\n  let showSequencer = false;\\n  let showWaveform = false;\\n  let albumGenerating = false;\\n  let albumProgress = { currentTrack: 0, totalTracks: 0, trackName: '', percent: 0 };\\n  let loopRegion = null;\\n  let waveformTime = 0;\\n  let conductorReview = null;\\n  let showConductor = true;\\n\\n  async function handleGenerate() {\\n    if ($isGenerating) return;\\n\\n    isGenerating.set(true);\\n    progress.set('Initializing synthesis engine...');\\n    await new Promise(r => setTimeout(r, 50));\\n\\n    progress.set('Generating layers...');\\n    await new Promise(r => setTimeout(r, 50));\\n\\n    try {\\n      // Use async generation with Web Worker if available\\n      const generator = $psyMode ? generateTrackWithPsyMode : generateTrack;\\n      const audio = generator($trackCfg, $bars, $volumes, $psyMode);\\n      audioData.set(audio);\\n      audioBuffer = audio;\\n      duration.set(audio.left.length / SR);\\n      showWaveform = true;\\n\\n      // Get the Conductor's review\\n      conductorReview = conductReview($trackCfg, $bars);\\n\\n      progress.set('Done!');\\n      setTimeout(() => progress.set(''), 1500);\\n    } catch (e) {\\n      progress.set('Error: ' + e.message);\\n      console.error(e);\\n    }\\n    isGenerating.set(false);\\n  }\\n\\n  async function handleGenerateAlbum() {\\n    if (albumGenerating) return;\\n\\n    albumGenerating = true;\\n    progress.set('Generating album...');\\n\\n    try {\\n      const tracks = generateShuffledAlbum(10, TRACKS);\\n      const audio = await generateAlbum(tracks, $bars, $volumes, $psyMode, (prog) => {\\n        albumProgress = prog;\\n        progress.set(\`Album: \${prog.trackName} (\${prog.currentTrack}/\${prog.totalTracks})\`);\\n      });\\n\\n      audioData.set(audio);\\n      audioBuffer = audio;\\n      duration.set(audio.left.length / SR);\\n      showWaveform = true;\\n      progress.set('Album complete!');\\n      setTimeout(() => progress.set(''), 2000);\\n    } catch (e) {\\n      progress.set('Error: ' + e.message);\\n      console.error(e);\\n    }\\n\\n    albumGenerating = false;\\n  }\\n\\n  function handleSeek(time) {\\n    if (!$isPlaying && audioBuffer) {\\n      waveformTime = time;\\n      playTime.set(time);\\n    }\\n  }\\n\\n  function handleSelect(selection) {\\n    loopRegion = selection;\\n  }\\n\\n  function handlePlayStop() {\\n    if (!$audioData) return;\\n\\n    if ($isPlaying) {\\n      stopPlayback();\\n    } else {\\n      startPlayback();\\n    }\\n  }\\n\\n  function startPlayback() {\\n    if (!browser) return;\\n\\n    const ctx = initAudioContext();\\n\\n    if (ctx.state === 'suspended') {\\n      ctx.resume();\\n    }\\n\\n    const buf = ctx.createBuffer(2, $audioData.left.length, SR);\\n    buf.copyToChannel($audioData.left, 0);\\n    buf.copyToChannel($audioData.right, 1);\\n\\n    const gain = getGainNode();\\n    const src = ctx.createBufferSource();\\n    src.buffer = buf;\\n    if (gain) src.connect(gain);\\n\\n    src.onended = () => {\\n      isPlaying.set(false);\\n      playTime.set(0);\\n      if (browser && animationId) cancelAnimationFrame(animationId);\\n    };\\n\\n    src.start();\\n    setSourceNode(src);\\n    startTimeRef = ctx.currentTime;\\n    isPlaying.set(true);\\n\\n    // Start analyzer loop\\n    function tick() {\\n      const ctx = getAudioContext();\\n      if (ctx) {\\n        playTime.set(ctx.currentTime - startTimeRef);\\n        updateAnalyzer();\\n      }\\n      if (browser) animationId = requestAnimationFrame(tick);\\n    }\\n    tick();\\n  }\\n\\n  function stopPlayback() {\\n    if (!browser) return;\\n    try {\\n      const src = getSourceNode();\\n      if (src) src.stop();\\n    } catch (e) {}\\n    isPlaying.set(false);\\n    playTime.set(0);\\n    if (animationId) cancelAnimationFrame(animationId);\\n  }\\n\\n  function handleDownload() {\\n    if (!$audioData) return;\\n    const filename = $trackCfg.name.replace(/[^a-zA-Z0-9]/g, '_') + '.wav';\\n    downloadWAV($audioData, filename);\\n  }\\n\\n  function fmtDuration(bars, bpm) {\\n    const seconds = bars * 4 * 60 / bpm;\\n    const mins = Math.floor(seconds / 60);\\n    const secs = Math.floor(seconds % 60);\\n    return \`\${mins}:\${secs.toString().padStart(2, '0')}\`;\\n  }\\n\\n  onDestroy(() => {\\n    if (!browser) return;\\n    if (animationId) cancelAnimationFrame(animationId);\\n    stopPlayback();\\n    const ctx = getAudioContext();\\n    if (ctx) {\\n      ctx.close();\\n    }\\n  });\\n<\/script>\\n\\n<div class=\\"min-h-screen bg-dub-bg\\">\\n  <!-- Header -->\\n  <div class=\\"dub-gradient border-b border-dub-border px-6 py-5\\">\\n    <div class=\\"flex items-center justify-between\\">\\n      <div class=\\"flex items-center gap-3\\">\\n        <div class=\\"w-2.5 h-2.5 rounded-full bg-dub-gold shadow-[0_0_12px_#e8a64e88]\\"></div>\\n        <h1 class=\\"text-lg font-bold text-dub-gold uppercase tracking-widest\\">\\n          Dub Master\\n        </h1>\\n        <span class=\\"text-[10px] text-[#665533] uppercase tracking-widest ml-2\\">\\n          The Delay Between Worlds\\n        </span>\\n      </div>\\n\\n      <!-- Song Builder Toggle -->\\n      <div class=\\"flex items-center gap-2\\">\\n        <button\\n          on:click={() => showSongBuilder = !showSongBuilder}\\n          class=\\"flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all\\n            {showSongBuilder\\n              ? 'bg-dub-gold/20 border-dub-gold text-dub-gold'\\n              : 'bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted'}\\"\\n        >\\n          <span class=\\"w-2 h-2 rounded-full {showSongBuilder ? 'bg-dub-gold' : 'bg-dub-muted'}\\"></span>\\n          Song Builder\\n        </button>\\n\\n        <!-- AI Mode Toggle -->\\n        <button\\n          on:click={() => aiMode = !aiMode}\\n          class=\\"flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all\\n            {aiMode\\n              ? 'bg-dub-accent/20 border-dub-accent text-dub-accent'\\n              : 'bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted'}\\"\\n        >\\n          <span class=\\"w-2 h-2 rounded-full {aiMode ? 'bg-dub-accent animate-pulse' : 'bg-dub-muted'}\\"></span>\\n          AI\\n        </button>\\n\\n        <!-- Radio Mode Toggle -->\\n        <button\\n          on:click={() => radioMode = !radioMode}\\n          class=\\"flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all\\n            {radioMode\\n              ? 'bg-red-500/20 border-red-500 text-red-400'\\n              : 'bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted'}\\"\\n        >\\n          <span class=\\"w-2 h-2 rounded-full {radioMode ? 'bg-red-500 animate-pulse' : 'bg-dub-muted'}\\"></span>\\n          Play Live\\n        </button>\\n\\n        <!-- Psy Mode Toggle -->\\n        <button\\n          on:click={() => psyMode.update(v => !v)}\\n          class=\\"flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all\\n            {$psyMode\\n              ? 'bg-dub-purple/20 border-dub-purple text-dub-purple'\\n              : 'bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted'}\\"\\n        >\\n          <span class=\\"w-2 h-2 rounded-full {$psyMode ? 'bg-dub-purple animate-pulse' : 'bg-dub-muted'}\\"></span>\\n          Psy Mode\\n        </button>\\n\\n        <!-- Tracks List Toggle -->\\n        <button\\n          on:click={() => showTracksList = !showTracksList}\\n          class=\\"flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all\\n            {showTracksList\\n              ? 'bg-dub-gold/20 border-dub-gold text-dub-gold'\\n              : 'bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted'}\\"\\n        >\\n          <span class=\\"w-2 h-2 rounded-full {showTracksList ? 'bg-dub-gold' : 'bg-dub-muted'}\\"></span>\\n          Tracks\\n        </button>\\n      </div>\\n    </div>\\n  </div>\\n\\n  <div class=\\"max-w-[1200px] mx-auto p-5\\">\\n    <!-- Song Builder (conditional) -->\\n    {#if showSongBuilder}\\n      <div class=\\"mb-3\\" transition:slide>\\n        <SongBuilder\\n          onGenerate={handleGenerateSong}\\n          isGenerating={songGenerating}\\n        />\\n      </div>\\n    {/if}\\n\\n    <!-- AI Song Generator (when AI mode is active) -->\\n    {#if aiMode}\\n      <div class=\\"mb-3\\" transition:slide>\\n        <AISongGenerator psyMode={$psyMode} onGenerate={handleAIGenerate} />\\n      </div>\\n    {/if}\\n\\n    <!-- Radio Player (when radio mode is active) -->\\n    {#if radioMode}\\n      <div class=\\"mb-3\\" transition:slide>\\n        <RadioPlayer psyMode={$psyMode} />\\n      </div>\\n    {/if}\\n\\n    <!-- Tracks List (when tracks list mode is active) -->\\n    {#if showTracksList}\\n      <div class=\\"mb-3\\" transition:slide>\\n        <TracksList\\n          onPlay={(track) => {\\n            audioData.set(track.audio);\\n            audioBuffer = track.audio;\\n            duration.set(track.duration);\\n            showWaveform = true;\\n          }}\\n        />\\n      </div>\\n    {/if}\\n\\n    <!-- Track Selector (hidden in radio or AI mode) -->\\n    {#if !radioMode && !aiMode}\\n      <TrackSelector />\\n    {/if}\\n\\n    <!-- Main Grid: Controls + Visualizer -->\\n    <div class=\\"grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3\\">\\n      <!-- Left Column: Track Parameters -->\\n      <div class=\\"bg-dub-surface border border-dub-border rounded-lg p-4\\">\\n        <div class=\\"text-[9px] text-dub-muted uppercase tracking-widest mb-3\\">Track Parameters</div>\\n        <div class=\\"flex gap-3 flex-wrap\\">\\n          <Knob\\n            label=\\"BPM\\"\\n            value={$trackCfg.bpm}\\n            onChange={(v) => trackCfg.update(c => ({ ...c, bpm: v }))}\\n            min={40}\\n            max={120}\\n            step={1}\\n          />\\n          <Knob\\n            label=\\"Delay FB\\"\\n            value={$trackCfg.delayFb}\\n            onChange={(v) => trackCfg.update(c => ({ ...c, delayFb: v }))}\\n            color=\\"#4ea6e8\\"\\n          />\\n          <Knob\\n            label=\\"Reverb\\"\\n            value={$trackCfg.reverbSize}\\n            onChange={(v) => trackCfg.update(c => ({ ...c, reverbSize: v }))}\\n            color=\\"#a64ee8\\"\\n          />\\n          <Knob\\n            label=\\"Density\\"\\n            value={$trackCfg.drumDensity}\\n            onChange={(v) => trackCfg.update(c => ({ ...c, drumDensity: v }))}\\n            color=\\"#4ee8a6\\"\\n          />\\n        </div>\\n\\n        <div class=\\"flex gap-3 mt-4 flex-wrap\\">\\n          <div>\\n            <div class=\\"text-[9px] text-[#555] mb-1\\">KEY</div>\\n            <select\\n              value={$trackCfg.key}\\n              on:change={(e) => trackCfg.update(c => ({ ...c, key: e.currentTarget.value }))}\\n              class=\\"bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono\\"\\n            >\\n              {#each Object.keys(NOTE_FREQS).filter(k => !k.includes('#') || ['C#', 'F#'].includes(k)) as k}\\n                <option value={k}>{k}</option>\\n              {/each}\\n            </select>\\n          </div>\\n          <div>\\n            <div class=\\"text-[9px] text-[#555] mb-1\\">MODE</div>\\n            <select\\n              value={$trackCfg.mode}\\n              on:change={(e) => trackCfg.update(c => ({ ...c, mode: e.currentTarget.value }))}\\n              class=\\"bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono\\"\\n            >\\n              {#each Object.keys(MODES) as m}\\n                <option value={m}>{m}</option>\\n              {/each}\\n            </select>\\n          </div>\\n          <div>\\n            <div class=\\"text-[9px] text-[#555] mb-1\\">BASS</div>\\n            <select\\n              value={$trackCfg.bassStyle}\\n              on:change={(e) => trackCfg.update(c => ({ ...c, bassStyle: e.currentTarget.value }))}\\n              class=\\"bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono\\"\\n            >\\n              {#each [\\"sub\\", \\"round\\", \\"tight\\", \\"drone\\", \\"melodic\\"] as s}\\n                <option value={s}>{s}</option>\\n              {/each}\\n            </select>\\n          </div>\\n          <div>\\n            <div class=\\"text-[9px] text-[#555] mb-1\\">BARS</div>\\n            <select\\n              value={$bars}\\n              on:change={(e) => bars.set(+e.currentTarget.value)}\\n              class=\\"bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono\\"\\n            >\\n              {#each [8, 16, 24, 32, 48, 64] as b}\\n                <option value={b}>{b} ({fmtDuration(b, $trackCfg.bpm)})</option>\\n              {/each}\\n            </select>\\n          </div>\\n        </div>\\n      </div>\\n\\n      <!-- Right Column: Mixer -->\\n      <Mixer />\\n    </div>\\n\\n    <!-- Feature Toggles -->\\n    <div class=\\"flex gap-2 mb-3\\">\\n      <button\\n        on:click={() => showSequencer = !showSequencer}\\n        class=\\"px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-all\\n          {showSequencer\\n            ? 'bg-dub-accent/20 border-dub-accent text-dub-accent'\\n            : 'bg-dub-surface border-dub-border text-dub-muted hover:border-dub-muted'}\\"\\n      >\\n        Drum Sequencer\\n      </button>\\n      <button\\n        on:click={() => showWaveform = !showWaveform}\\n        class=\\"px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-all\\n          {showWaveform\\n            ? 'bg-dub-accent/20 border-dub-accent text-dub-accent'\\n            : 'bg-dub-surface border-dub-border text-dub-muted hover:border-dub-muted'}\\"\\n      >\\n        Waveform\\n      </button>\\n      <button\\n        on:click={handleGenerateAlbum}\\n        disabled={albumGenerating}\\n        class=\\"px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-all\\n          {albumGenerating\\n            ? 'bg-dub-purple/10 border-dub-purple/50 text-dub-purple/50'\\n            : 'bg-dub-purple/20 border-dub-purple text-dub-purple hover:bg-dub-purple/30'}\\"\\n      >\\n        {#if albumGenerating}\\n          Generating... {albumProgress.percent}%\\n        {:else}\\n          Generate Album\\n        {/if}\\n      </button>\\n    </div>\\n\\n    <!-- Drum Sequencer -->\\n    {#if showSequencer}\\n      <div class=\\"mb-3\\">\\n        <DrumSequencer\\n          pattern={currentPattern}\\n          onChange={(p) => currentPattern = p}\\n          isPlaying={$isPlaying}\\n        />\\n      </div>\\n    {/if}\\n\\n    <!-- Waveform Display -->\\n    {#if showWaveform && audioBuffer}\\n      <div class=\\"mb-3 bg-dub-surface border border-dub-border rounded-lg p-4\\">\\n        <div class=\\"text-[9px] text-dub-muted uppercase tracking-widest mb-3\\">Waveform</div>\\n        <Waveform\\n          audio={audioBuffer}\\n          width={800}\\n          height={120}\\n          currentTime={waveformTime}\\n          onSeek={handleSeek}\\n          onSelect={handleSelect}\\n        />\\n        {#if loopRegion}\\n          <div class=\\"mt-2 text-xs text-dub-accent\\">\\n            Loop: {formatTime(loopRegion.start)} - {formatTime(loopRegion.end)} ({formatTime(loopRegion.end - loopRegion.start)})\\n          </div>\\n        {/if}\\n      </div>\\n    {/if}\\n\\n    <!-- Transport Controls -->\\n    <Transport\\n      onGenerate={handleGenerate}\\n      onPlayStop={handlePlayStop}\\n      onDownload={handleDownload}\\n    />\\n\\n    <!-- Conductor's Review -->\\n    {#if showConductor && conductorReview}\\n      <div class=\\"mb-3 bg-dub-surface border border-dub-gold/30 rounded-lg p-4 relative overflow-hidden\\">\\n        <div class=\\"absolute top-0 right-0 w-32 h-32 bg-dub-gold/5 rounded-full -translate-y-1/2 translate-x-1/2\\"></div>\\n\\n        <div class=\\"flex items-start gap-4 relative\\">\\n          <!-- Avatar -->\\n          <div class=\\"flex-shrink-0\\">\\n            <div class=\\"w-16 h-16 rounded-full bg-gradient-to-br from-dub-gold to-dub-purple flex items-center justify-center text-2xl\\">\\n              \u{1F52E}\\n            </div>\\n          </div>\\n\\n          <!-- Content -->\\n          <div class=\\"flex-1 min-w-0\\">\\n            <div class=\\"flex items-center gap-3 mb-2\\">\\n              <span class=\\"text-dub-gold font-bold\\">{conductorReview.reviewer}</span>\\n              <span class=\\"text-dub-muted text-xs\\">\u2022</span>\\n              <span class=\\"text-dub-accent text-xs uppercase tracking-wider\\">{conductorReview.title}</span>\\n            </div>\\n\\n            <div class=\\"text-sm text-dub-text mb-3 whitespace-pre-line\\">{@html conductorReview.review}</div>\\n\\n            <!-- Rating Badge -->\\n            <div class=\\"inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3\\"\\n                 style=\\"background-color: {conductorReview.rating.color}20; border: 1px solid {conductorReview.rating.color}\\">\\n              <span class=\\"text-lg\\">{conductorReview.rating.emoji}</span>\\n              <span class=\\"font-bold\\" style=\\"color: {conductorReview.rating.color}\\">{conductorReview.rating.score}</span>\\n              <span class=\\"text-xs uppercase tracking-wider\\" style=\\"color: {conductorReview.rating.color}\\">{conductorReview.rating.label}</span>\\n            </div>\\n\\n            <!-- Scores Grid -->\\n            <div class=\\"grid grid-cols-5 gap-2 mt-3\\">\\n              {#each conductorReview.scores as score}\\n                <div class=\\"text-center p-2 bg-dub-bg/50 rounded\\">\\n                  <div class=\\"text-lg mb-1\\">{score.icon}</div>\\n                  <div class=\\"text-xs text-dub-muted\\">{score.dimension}</div>\\n                  <div class=\\"text-sm font-bold {score.score >= 8 ? 'text-dub-green' : score.score >= 6 ? 'text-dub-gold' : 'text-dub-muted'}\\">\\n                    {score.score}/{score.max}\\n                  </div>\\n                </div>\\n              {/each}\\n            </div>\\n          </div>\\n        </div>\\n\\n        <button\\n          on:click={() => showConductor = false}\\n          class=\\"absolute top-2 right-2 text-dub-muted hover:text-dub-text\\"\\n        >\\n          \u2715\\n        </button>\\n      </div>\\n    {/if}\\n\\n    <!-- Audio Visualizers -->\\n    <div class=\\"mb-3\\">\\n      <FrequencyVisualizer />\\n    </div>\\n\\n    <!-- Info Panel -->\\n    <div class=\\"bg-dub-surface border border-dub-border rounded-lg p-4\\">\\n      <div class=\\"flex gap-6 flex-wrap text-[11px]\\">\\n        <div>\\n          <span class=\\"text-[#555]\\">Track:</span>\\n          <span class=\\"text-dub-gold\\">{$trackCfg.name}</span>\\n        </div>\\n        <div>\\n          <span class=\\"text-[#555]\\">Key:</span>\\n          <span class=\\"text-dub-text\\">{$trackCfg.key} {$trackCfg.mode}</span>\\n        </div>\\n        <div>\\n          <span class=\\"text-[#555]\\">BPM:</span>\\n          <span class=\\"text-dub-text\\">{$trackCfg.bpm}</span>\\n        </div>\\n        <div>\\n          <span class=\\"text-[#555]\\">Character:</span>\\n          <span class=\\"text-dub-text\\">{$trackCfg.character}</span>\\n        </div>\\n        <div>\\n          <span class=\\"text-[#555]\\">Duration:</span>\\n          <span class=\\"text-dub-text\\">{fmtDuration($bars, $trackCfg.bpm)}</span>\\n        </div>\\n        <div>\\n          <span class=\\"text-[#555]\\">Mode:</span>\\n          {#if aiMode}\\n            <span class=\\"text-dub-accent font-bold\\">\u{1F916} AI</span>\\n          {:else if radioMode}\\n            <span class=\\"text-red-400 font-bold\\">\u{1F4FB} RADIO</span>\\n          {:else if $psyMode}\\n            <span class=\\"text-dub-purple font-bold\\">PSY v5 \u{1F52E}</span>\\n          {:else}\\n            <span class=\\"text-dub-gold\\">DUB v5</span>\\n          {/if}\\n        </div>\\n        <div>\\n          <span class=\\"text-[#555]\\">Features:</span>\\n          <span class=\\"text-dub-accent\\">11 instruments \xB7 9 effects \xB7 16-step sequencer \xB7 Album mode {#if radioMode}\xB7 Procedural Radio{/if} {#if aiMode}\xB7 AI-Powered{/if}</span>\\n        </div>\\n        <div>\\n          <span class=\\"text-[#555]\\">Render:</span>\\n          <span class=\\"text-dub-green\\">Pure synthesis \xB7 Web Worker \xB7 Async {#if radioMode}\xB7 Seamless crossfade{/if} {#if aiMode}\xB7 AI-generated{/if}</span>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n</div>\\n\\n<style>\\n  :global(body) {\\n    background-color: #0d0d0d;\\n  }\\n</style>\\n"],"names":[],"mappings":"AA0pBU,IAAM,CACZ,gBAAgB,CAAE,OACpB"}`
    };
    __name(fmtDuration, "fmtDuration");
    Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
      let $audioData, $$unsubscribe_audioData;
      let $trackCfg, $$unsubscribe_trackCfg;
      let $isPlaying, $$unsubscribe_isPlaying;
      let $psyMode, $$unsubscribe_psyMode;
      let $volumes, $$unsubscribe_volumes;
      let $bars, $$unsubscribe_bars;
      let $isGenerating, $$unsubscribe_isGenerating;
      $$unsubscribe_audioData = subscribe(audioData, (value) => $audioData = value);
      $$unsubscribe_trackCfg = subscribe(trackCfg, (value) => $trackCfg = value);
      $$unsubscribe_isPlaying = subscribe(isPlaying, (value) => $isPlaying = value);
      $$unsubscribe_psyMode = subscribe(psyMode, (value) => $psyMode = value);
      $$unsubscribe_volumes = subscribe(volumes, (value) => $volumes = value);
      $$unsubscribe_bars = subscribe(bars, (value) => $bars = value);
      $$unsubscribe_isGenerating = subscribe(isGenerating, (value) => $isGenerating = value);
      let audioBuffer = null;
      getPatternByKey("onedrop");
      let showWaveform = false;
      let loopRegion = null;
      let waveformTime = 0;
      let conductorReview = null;
      async function handleGenerate() {
        if ($isGenerating) return;
        isGenerating.set(true);
        progress.set("Initializing synthesis engine...");
        await new Promise((r3) => setTimeout(r3, 50));
        progress.set("Generating layers...");
        await new Promise((r3) => setTimeout(r3, 50));
        try {
          const generator = $psyMode ? generateTrackWithPsyMode : generateTrack;
          const audio = generator($trackCfg, $bars, $volumes, $psyMode);
          audioData.set(audio);
          audioBuffer = audio;
          duration.set(audio.left.length / SR);
          showWaveform = true;
          conductorReview = conductReview($trackCfg, $bars);
          progress.set("Done!");
          setTimeout(() => progress.set(""), 1500);
        } catch (e3) {
          progress.set("Error: " + e3.message);
          console.error(e3);
        }
        isGenerating.set(false);
      }
      __name(handleGenerate, "handleGenerate");
      function handleSeek(time) {
        if (!$isPlaying && audioBuffer) {
          waveformTime = time;
          playTime.set(time);
        }
      }
      __name(handleSeek, "handleSeek");
      function handleSelect(selection) {
        loopRegion = selection;
      }
      __name(handleSelect, "handleSelect");
      function handlePlayStop() {
        if (!$audioData) return;
      }
      __name(handlePlayStop, "handlePlayStop");
      function handleDownload() {
        if (!$audioData) return;
        const filename = $trackCfg.name.replace(/[^a-zA-Z0-9]/g, "_") + ".wav";
        downloadWAV($audioData, filename);
      }
      __name(handleDownload, "handleDownload");
      onDestroy(() => {
        return;
      });
      $$result.css.add(css);
      $$unsubscribe_audioData();
      $$unsubscribe_trackCfg();
      $$unsubscribe_isPlaying();
      $$unsubscribe_psyMode();
      $$unsubscribe_volumes();
      $$unsubscribe_bars();
      $$unsubscribe_isGenerating();
      return `<div class="min-h-screen bg-dub-bg"> <div class="dub-gradient border-b border-dub-border px-6 py-5"><div class="flex items-center justify-between"><div class="flex items-center gap-3" data-svelte-h="svelte-1h0ncjp"><div class="w-2.5 h-2.5 rounded-full bg-dub-gold shadow-[0_0_12px_#e8a64e88]"></div> <h1 class="text-lg font-bold text-dub-gold uppercase tracking-widest">Dub Master</h1> <span class="text-[10px] text-[#665533] uppercase tracking-widest ml-2">The Delay Between Worlds</span></div>  <div class="flex items-center gap-2"><button class="${"flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all " + escape(
        "bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted",
        true
      )}"><span class="${"w-2 h-2 rounded-full " + escape("bg-dub-muted", true)}"></span>
          Song Builder</button>  <button class="${"flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all " + escape(
        "bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted",
        true
      )}"><span class="${"w-2 h-2 rounded-full " + escape("bg-dub-muted", true)}"></span>
          AI</button>  <button class="${"flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all " + escape(
        "bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted",
        true
      )}"><span class="${"w-2 h-2 rounded-full " + escape("bg-dub-muted", true)}"></span>
          Play Live</button>  <button class="${"flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all " + escape(
        $psyMode ? "bg-dub-purple/20 border-dub-purple text-dub-purple" : "bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted",
        true
      )}"><span class="${"w-2 h-2 rounded-full " + escape(
        $psyMode ? "bg-dub-purple animate-pulse" : "bg-dub-muted",
        true
      )}"></span>
          Psy Mode</button>  <button class="${"flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all " + escape(
        "bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted",
        true
      )}"><span class="${"w-2 h-2 rounded-full " + escape("bg-dub-muted", true)}"></span>
          Tracks</button></div></div></div> <div class="max-w-[1200px] mx-auto p-5"> ${``}  ${``}  ${``}  ${``}  ${`${validate_component(TrackSelector, "TrackSelector").$$render($$result, {}, {}, {})}`}  <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3"> <div class="bg-dub-surface border border-dub-border rounded-lg p-4"><div class="text-[9px] text-dub-muted uppercase tracking-widest mb-3" data-svelte-h="svelte-i9q82d">Track Parameters</div> <div class="flex gap-3 flex-wrap">${validate_component(Knob, "Knob").$$render(
        $$result,
        {
          label: "BPM",
          value: $trackCfg.bpm,
          onChange: /* @__PURE__ */ __name((v) => trackCfg.update((c2) => ({ ...c2, bpm: v })), "onChange"),
          min: 40,
          max: 120,
          step: 1
        },
        {},
        {}
      )} ${validate_component(Knob, "Knob").$$render(
        $$result,
        {
          label: "Delay FB",
          value: $trackCfg.delayFb,
          onChange: /* @__PURE__ */ __name((v) => trackCfg.update((c2) => ({ ...c2, delayFb: v })), "onChange"),
          color: "#4ea6e8"
        },
        {},
        {}
      )} ${validate_component(Knob, "Knob").$$render(
        $$result,
        {
          label: "Reverb",
          value: $trackCfg.reverbSize,
          onChange: /* @__PURE__ */ __name((v) => trackCfg.update((c2) => ({ ...c2, reverbSize: v })), "onChange"),
          color: "#a64ee8"
        },
        {},
        {}
      )} ${validate_component(Knob, "Knob").$$render(
        $$result,
        {
          label: "Density",
          value: $trackCfg.drumDensity,
          onChange: /* @__PURE__ */ __name((v) => trackCfg.update((c2) => ({ ...c2, drumDensity: v })), "onChange"),
          color: "#4ee8a6"
        },
        {},
        {}
      )}</div> <div class="flex gap-3 mt-4 flex-wrap"><div><div class="text-[9px] text-[#555] mb-1" data-svelte-h="svelte-1p08xa6">KEY</div> <select${add_attribute("value", $trackCfg.key, 0)} class="bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono">${each(Object.keys(NOTE_FREQS).filter((k) => !k.includes("#") || ["C#", "F#"].includes(k)), (k) => {
        return `<option${add_attribute("value", k, 0)}>${escape(k)}</option>`;
      })}</select></div> <div><div class="text-[9px] text-[#555] mb-1" data-svelte-h="svelte-1kgs59m">MODE</div> <select${add_attribute("value", $trackCfg.mode, 0)} class="bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono">${each(Object.keys(MODES), (m) => {
        return `<option${add_attribute("value", m, 0)}>${escape(m)}</option>`;
      })}</select></div> <div><div class="text-[9px] text-[#555] mb-1" data-svelte-h="svelte-ak7ipu">BASS</div> <select${add_attribute("value", $trackCfg.bassStyle, 0)} class="bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono">${each(["sub", "round", "tight", "drone", "melodic"], (s3) => {
        return `<option${add_attribute("value", s3, 0)}>${escape(s3)}</option>`;
      })}</select></div> <div><div class="text-[9px] text-[#555] mb-1" data-svelte-h="svelte-nvd7vx">BARS</div> <select${add_attribute("value", $bars, 0)} class="bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono">${each([8, 16, 24, 32, 48, 64], (b) => {
        return `<option${add_attribute("value", b, 0)}>${escape(b)} (${escape(fmtDuration(b, $trackCfg.bpm))})</option>`;
      })}</select></div></div></div>  ${validate_component(Mixer, "Mixer").$$render($$result, {}, {}, {})}</div>  <div class="flex gap-2 mb-3"><button class="${"px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-all " + escape(
        "bg-dub-surface border-dub-border text-dub-muted hover:border-dub-muted",
        true
      )}">Drum Sequencer</button> <button class="${"px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-all " + escape(
        showWaveform ? "bg-dub-accent/20 border-dub-accent text-dub-accent" : "bg-dub-surface border-dub-border text-dub-muted hover:border-dub-muted",
        true
      )}">Waveform</button> <button ${""} class="${"px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-all " + escape(
        "bg-dub-purple/20 border-dub-purple text-dub-purple hover:bg-dub-purple/30",
        true
      )}">${`Generate Album`}</button></div>  ${``}  ${showWaveform && audioBuffer ? `<div class="mb-3 bg-dub-surface border border-dub-border rounded-lg p-4"><div class="text-[9px] text-dub-muted uppercase tracking-widest mb-3" data-svelte-h="svelte-o94927">Waveform</div> ${validate_component(Waveform, "Waveform").$$render(
        $$result,
        {
          audio: audioBuffer,
          width: 800,
          height: 120,
          currentTime: waveformTime,
          onSeek: handleSeek,
          onSelect: handleSelect
        },
        {},
        {}
      )} ${loopRegion ? `<div class="mt-2 text-xs text-dub-accent">Loop: ${escape(formatTime(loopRegion.start))} - ${escape(formatTime(loopRegion.end))} (${escape(formatTime(loopRegion.end - loopRegion.start))})</div>` : ``}</div>` : ``}  ${validate_component(Transport, "Transport").$$render(
        $$result,
        {
          onGenerate: handleGenerate,
          onPlayStop: handlePlayStop,
          onDownload: handleDownload
        },
        {},
        {}
      )}  ${conductorReview ? `<div class="mb-3 bg-dub-surface border border-dub-gold/30 rounded-lg p-4 relative overflow-hidden"><div class="absolute top-0 right-0 w-32 h-32 bg-dub-gold/5 rounded-full -translate-y-1/2 translate-x-1/2"></div> <div class="flex items-start gap-4 relative"> <div class="flex-shrink-0" data-svelte-h="svelte-6a14hj"><div class="w-16 h-16 rounded-full bg-gradient-to-br from-dub-gold to-dub-purple flex items-center justify-center text-2xl">\u{1F52E}</div></div>  <div class="flex-1 min-w-0"><div class="flex items-center gap-3 mb-2"><span class="text-dub-gold font-bold">${escape(conductorReview.reviewer)}</span> <span class="text-dub-muted text-xs" data-svelte-h="svelte-2i7njj">\u2022</span> <span class="text-dub-accent text-xs uppercase tracking-wider">${escape(conductorReview.title)}</span></div> <div class="text-sm text-dub-text mb-3 whitespace-pre-line"><!-- HTML_TAG_START -->${conductorReview.review}<!-- HTML_TAG_END --></div>  <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3" style="${"background-color: " + escape(conductorReview.rating.color, true) + "20; border: 1px solid " + escape(conductorReview.rating.color, true)}"><span class="text-lg">${escape(conductorReview.rating.emoji)}</span> <span class="font-bold" style="${"color: " + escape(conductorReview.rating.color, true)}">${escape(conductorReview.rating.score)}</span> <span class="text-xs uppercase tracking-wider" style="${"color: " + escape(conductorReview.rating.color, true)}">${escape(conductorReview.rating.label)}</span></div>  <div class="grid grid-cols-5 gap-2 mt-3">${each(conductorReview.scores, (score) => {
        return `<div class="text-center p-2 bg-dub-bg/50 rounded"><div class="text-lg mb-1">${escape(score.icon)}</div> <div class="text-xs text-dub-muted">${escape(score.dimension)}</div> <div class="${"text-sm font-bold " + escape(
          score.score >= 8 ? "text-dub-green" : score.score >= 6 ? "text-dub-gold" : "text-dub-muted",
          true
        )}">${escape(score.score)}/${escape(score.max)}</div> </div>`;
      })}</div></div></div> <button class="absolute top-2 right-2 text-dub-muted hover:text-dub-text" data-svelte-h="svelte-63g0bu">\u2715</button></div>` : ``}  <div class="mb-3">${validate_component(FrequencyVisualizer, "FrequencyVisualizer").$$render($$result, {}, {}, {})}</div>  <div class="bg-dub-surface border border-dub-border rounded-lg p-4"><div class="flex gap-6 flex-wrap text-[11px]"><div><span class="text-[#555]" data-svelte-h="svelte-1rt0h96">Track:</span> <span class="text-dub-gold">${escape($trackCfg.name)}</span></div> <div><span class="text-[#555]" data-svelte-h="svelte-zr3m8a">Key:</span> <span class="text-dub-text">${escape($trackCfg.key)} ${escape($trackCfg.mode)}</span></div> <div><span class="text-[#555]" data-svelte-h="svelte-1s29ofg">BPM:</span> <span class="text-dub-text">${escape($trackCfg.bpm)}</span></div> <div><span class="text-[#555]" data-svelte-h="svelte-1e8wcgu">Character:</span> <span class="text-dub-text">${escape($trackCfg.character)}</span></div> <div><span class="text-[#555]" data-svelte-h="svelte-l4qjvj">Duration:</span> <span class="text-dub-text">${escape(fmtDuration($bars, $trackCfg.bpm))}</span></div> <div><span class="text-[#555]" data-svelte-h="svelte-pix9e8">Mode:</span> ${`${`${$psyMode ? `<span class="text-dub-purple font-bold" data-svelte-h="svelte-1j6jnvs">PSY v5 \u{1F52E}</span>` : `<span class="text-dub-gold" data-svelte-h="svelte-19xrtj">DUB v5</span>`}`}`}</div> <div><span class="text-[#555]" data-svelte-h="svelte-1oej5cg">Features:</span> <span class="text-dub-accent">11 instruments \xB7 9 effects \xB7 16-step sequencer \xB7 Album mode ${``} ${``}</span></div> <div><span class="text-[#555]" data-svelte-h="svelte-1ww3k0f">Render:</span> <span class="text-dub-green">Pure synthesis \xB7 Web Worker \xB7 Async ${``} ${``}</span></div></div></div></div> </div>`;
    });
  }
});

// .svelte-kit/output/server/nodes/2.js
var __exports3 = {};
__export(__exports3, {
  component: () => component3,
  fonts: () => fonts3,
  imports: () => imports3,
  index: () => index3,
  stylesheets: () => stylesheets3
});
var index3, component_cache3, component3, imports3, stylesheets3, fonts3;
var init__3 = __esm({
  ".svelte-kit/output/server/nodes/2.js"() {
    index3 = 2;
    component3 = /* @__PURE__ */ __name(async () => component_cache3 ??= (await Promise.resolve().then(() => (init_page_svelte(), page_svelte_exports))).default, "component");
    imports3 = ["_app/immutable/nodes/2.BINSi0qg.js", "_app/immutable/chunks/DsBJmi_0.js", "_app/immutable/chunks/DVKJSnba.js", "_app/immutable/chunks/DAqIg2dG.js"];
    stylesheets3 = ["_app/immutable/assets/2.C-e70mHv.css"];
    fonts3 = [];
  }
});

// .svelte-kit/output/server/entries/endpoints/api/ai/generate/_server.js
var server_exports = {};
__export(server_exports, {
  POST: () => POST
});
async function POST({ platform, request }) {
  try {
    const apiKey = platform?.env?.SYNTHETIC_API_KEY;
    if (!apiKey) {
      return json({
        error: "Synthetic API key not configured",
        message: "Set SYNTHETIC_API_KEY using: wrangler secret put SYNTHETIC_API_KEY"
      }, { status: 500 });
    }
    const { prompt, psyMode: psyMode2 = false, duration: duration2 = "medium" } = await request.json();
    if (!prompt || !prompt.trim()) {
      return json({ error: "Prompt is required" }, { status: 400 });
    }
    const systemPrompt = `You are an expert music producer specializing in ${psyMode2 ? "psybient and psychedelic dub" : "dub reggae and ambient dub"} music.

Your task is to convert user prompts into detailed song parameters for a procedural music generator.

Respond ONLY with a JSON object in this exact format:
{
  "name": "Song title (creative, evocative)",
  "key": "Musical key (C, D, E, F, G, A, B, or with #/b)",
  "mode": "One of: ionian, dorian, phrygian, lydian, mixolydian, aeolian, harmonic_minor, locrian",
  "bpm": number (55-95 for dub, 70-140 for psy),
  "character": "One of: subaquatic, hazy, ambient, heavy, bright, sacred, hypnotic, psychedelic, driving, vast",
  "description": "Brief description of the generated song",
  "instruments": ["list", "of", "primary", "instruments"],
  "mood": "Overall mood/emotion",
  "bassStyle": "One of: sub, round, tight, drone, melodic",
  "drumDensity": number (0.1-0.8),
  "delayFb": number (0.3-0.95),
  "reverbSize": number (0.3-0.98)
}

Guidelines:
- Key: Choose based on mood - minor keys for melancholy, major for uplift
- BPM: ${psyMode2 ? "70-140 for psybient energy" : "55-95 for classic dub tempo"}
- Mode: ${psyMode2 ? "dorian, phrygian, harmonic_minor for psychedelic feel" : "aeolian, dorian, mixolydian for dub/reggae"}
- Character: Match to the user's description
- Bass style: "sub" for deep minimal, "round" for warm, "tight" for punchy, "melodic" for active
- drumDensity: 0.1-0.3 for sparse/ambient, 0.4-0.6 for medium, 0.7-0.8 for driving
- delayFb: Higher (0.7-0.95) for spacey dub, lower (0.3-0.6) for tight psy
- reverbSize: Higher (0.7-0.98) for cavernous, lower (0.3-0.6) for intimate

Be creative and musical in your interpretations.`;
    const userPrompt = `Create a song based on this description: "${prompt}"

${psyMode2 ? "Use psybient/psy dub style with atmospheric, psychedelic elements." : "Use classic dub reggae style with heavy delay and reverb."}

Generate detailed parameters for a ${duration2 === "short" ? "1-2 minute" : duration2 === "long" ? "4-6 minute" : "2-4 minute"} track.`;
    const response = await fetch(`${API_BASE_URL}/v1/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
        "x-api-key": apiKey
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        max_tokens: 1500,
        system: systemPrompt,
        messages: [
          { role: "user", content: userPrompt }
        ],
        temperature: 0.8,
        top_p: 0.95
      })
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return json({
        error: "AI API request failed",
        details: errorData.error?.message || `HTTP ${response.status}`
      }, { status: 502 });
    }
    const data = await response.json();
    console.log("AI Response:", JSON.stringify(data, null, 2).substring(0, 500));
    let content = null;
    console.log("Content type:", typeof data.content);
    console.log("Content:", JSON.stringify(data.content).substring(0, 200));
    if (Array.isArray(data.content)) {
      const textBlock = data.content.find((c2) => c2.type === "text" || c2.text);
      content = textBlock?.text || textBlock?.content || data.content[0]?.text;
    } else if (typeof data.content === "string") {
      content = data.content;
    } else if (data.content?.text) {
      content = data.content.text;
    } else if (data.content?.content) {
      content = data.content.content;
    } else if (data.choices?.[0]?.message?.content) {
      content = data.choices[0].message.content;
    }
    if (!content) {
      return json({
        error: "Empty response from AI",
        debug: { responseKeys: Object.keys(data) }
      }, { status: 502 });
    }
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return json({ error: "Could not parse AI response" }, { status: 502 });
    }
    const songParams = JSON.parse(jsonMatch[0]);
    const requiredFields = ["name", "key", "mode", "bpm", "character"];
    for (const field of requiredFields) {
      if (!songParams[field]) {
        songParams[field] = getDefaultValue(field, psyMode2);
      }
    }
    return json({
      success: true,
      track: songParams,
      aiGenerated: true
    });
  } catch (error2) {
    console.error("AI Generation Error:", error2);
    return json({
      error: "Failed to generate track",
      message: error2.message
    }, { status: 500 });
  }
}
function getDefaultValue(field, psyMode2) {
  const defaults = {
    name: "Untitled Track",
    key: "C",
    mode: psyMode2 ? "dorian" : "aeolian",
    bpm: psyMode2 ? 85 : 75,
    character: psyMode2 ? "psychedelic" : "hazy",
    bassStyle: "sub",
    drumDensity: 0.5,
    delayFb: 0.7,
    reverbSize: 0.8
  };
  return defaults[field];
}
var API_BASE_URL, DEFAULT_MODEL;
var init_server2 = __esm({
  ".svelte-kit/output/server/entries/endpoints/api/ai/generate/_server.js"() {
    init_exports();
    API_BASE_URL = "https://api.synthetic.new/anthropic";
    DEFAULT_MODEL = "hf:moonshotai/Kimi-K2.5";
    __name(POST, "POST");
    __name(getDefaultValue, "getDefaultValue");
  }
});

// .svelte-kit/output/server/entries/endpoints/api/tracks/_server.js
var server_exports2 = {};
__export(server_exports2, {
  DELETE: () => DELETE,
  GET: () => GET,
  POST: () => POST2
});
async function GET({ platform, request }) {
  try {
    const kv = platform?.env?.TRACKS_KV;
    if (!kv) {
      return json({ error: "KV not available" }, { status: 500 });
    }
    const userId = request.headers.get("x-user-id") || "anonymous";
    const key2 = `tracks:${userId}`;
    const tracksJson = await kv.get(key2);
    const tracks = tracksJson ? JSON.parse(tracksJson) : [];
    return json({ tracks });
  } catch (error2) {
    console.error("Error fetching tracks:", error2);
    return json({ error: "Failed to fetch tracks" }, { status: 500 });
  }
}
async function POST2({ platform, request }) {
  try {
    const kv = platform?.env?.TRACKS_KV;
    if (!kv) {
      return json({ error: "KV not available" }, { status: 500 });
    }
    const userId = request.headers.get("x-user-id") || "anonymous";
    const key2 = `tracks:${userId}`;
    const existingJson = await kv.get(key2);
    const tracks = existingJson ? JSON.parse(existingJson) : [];
    const track = await request.json();
    const newTrack = {
      ...track,
      id: `track_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      savedAt: Date.now(),
      userId
    };
    const updatedTracks = [newTrack, ...tracks].slice(0, 20);
    await kv.put(key2, JSON.stringify(updatedTracks), {
      expirationTtl: 60 * 60 * 24 * 30
    });
    return json({ success: true, track: newTrack, tracks: updatedTracks });
  } catch (error2) {
    console.error("Error saving track:", error2);
    return json({ error: "Failed to save track" }, { status: 500 });
  }
}
async function DELETE({ platform, request }) {
  try {
    const kv = platform?.env?.TRACKS_KV;
    if (!kv) {
      return json({ error: "KV not available" }, { status: 500 });
    }
    const userId = request.headers.get("x-user-id") || "anonymous";
    const key2 = `tracks:${userId}`;
    const { trackId } = await request.json();
    const existingJson = await kv.get(key2);
    const tracks = existingJson ? JSON.parse(existingJson) : [];
    const updatedTracks = tracks.filter((t2) => t2.id !== trackId);
    await kv.put(key2, JSON.stringify(updatedTracks), {
      expirationTtl: 60 * 60 * 24 * 30
    });
    return json({ success: true, tracks: updatedTracks });
  } catch (error2) {
    console.error("Error deleting track:", error2);
    return json({ error: "Failed to delete track" }, { status: 500 });
  }
}
var init_server3 = __esm({
  ".svelte-kit/output/server/entries/endpoints/api/tracks/_server.js"() {
    init_exports();
    __name(GET, "GET");
    __name(POST2, "POST");
    __name(DELETE, "DELETE");
  }
});

// .svelte-kit/output/server/chunks/shared.js
init_exports();
init_internal();
init_server();

// node_modules/devalue/src/utils.js
var escaped = {
  "<": "\\u003C",
  "\\": "\\\\",
  "\b": "\\b",
  "\f": "\\f",
  "\n": "\\n",
  "\r": "\\r",
  "	": "\\t",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029"
};
var DevalueError = class extends Error {
  static {
    __name(this, "DevalueError");
  }
  /**
   * @param {string} message
   * @param {string[]} keys
   * @param {any} [value] - The value that failed to be serialized
   * @param {any} [root] - The root value being serialized
   */
  constructor(message, keys, value, root) {
    super(message);
    this.name = "DevalueError";
    this.path = keys.join("");
    this.value = value;
    this.root = root;
  }
};
function is_primitive(thing) {
  return Object(thing) !== thing;
}
__name(is_primitive, "is_primitive");
var object_proto_names = /* @__PURE__ */ Object.getOwnPropertyNames(
  Object.prototype
).sort().join("\0");
function is_plain_object(thing) {
  const proto = Object.getPrototypeOf(thing);
  return proto === Object.prototype || proto === null || Object.getPrototypeOf(proto) === null || Object.getOwnPropertyNames(proto).sort().join("\0") === object_proto_names;
}
__name(is_plain_object, "is_plain_object");
function get_type(thing) {
  return Object.prototype.toString.call(thing).slice(8, -1);
}
__name(get_type, "get_type");
function get_escaped_char(char) {
  switch (char) {
    case '"':
      return '\\"';
    case "<":
      return "\\u003C";
    case "\\":
      return "\\\\";
    case "\n":
      return "\\n";
    case "\r":
      return "\\r";
    case "	":
      return "\\t";
    case "\b":
      return "\\b";
    case "\f":
      return "\\f";
    case "\u2028":
      return "\\u2028";
    case "\u2029":
      return "\\u2029";
    default:
      return char < " " ? `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}` : "";
  }
}
__name(get_escaped_char, "get_escaped_char");
function stringify_string(str) {
  let result = "";
  let last_pos = 0;
  const len = str.length;
  for (let i = 0; i < len; i += 1) {
    const char = str[i];
    const replacement = get_escaped_char(char);
    if (replacement) {
      result += str.slice(last_pos, i) + replacement;
      last_pos = i + 1;
    }
  }
  return `"${last_pos === 0 ? str : result + str.slice(last_pos)}"`;
}
__name(stringify_string, "stringify_string");
function enumerable_symbols(object) {
  return Object.getOwnPropertySymbols(object).filter(
    (symbol) => Object.getOwnPropertyDescriptor(object, symbol).enumerable
  );
}
__name(enumerable_symbols, "enumerable_symbols");
var is_identifier = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function stringify_key(key2) {
  return is_identifier.test(key2) ? "." + key2 : "[" + JSON.stringify(key2) + "]";
}
__name(stringify_key, "stringify_key");
function is_valid_array_index(s3) {
  if (s3.length === 0) return false;
  if (s3.length > 1 && s3.charCodeAt(0) === 48) return false;
  for (let i = 0; i < s3.length; i++) {
    const c2 = s3.charCodeAt(i);
    if (c2 < 48 || c2 > 57) return false;
  }
  const n2 = +s3;
  if (n2 >= 2 ** 32 - 1) return false;
  if (n2 < 0) return false;
  return true;
}
__name(is_valid_array_index, "is_valid_array_index");
function valid_array_indices(array2) {
  const keys = Object.keys(array2);
  for (var i = keys.length - 1; i >= 0; i--) {
    if (is_valid_array_index(keys[i])) {
      break;
    }
  }
  keys.length = i + 1;
  return keys;
}
__name(valid_array_indices, "valid_array_indices");

// node_modules/devalue/src/uneval.js
var chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$";
var unsafe_chars = /[<\b\f\n\r\t\0\u2028\u2029]/g;
var reserved = /^(?:do|if|in|for|int|let|new|try|var|byte|case|char|else|enum|goto|long|this|void|with|await|break|catch|class|const|final|float|short|super|throw|while|yield|delete|double|export|import|native|return|switch|throws|typeof|boolean|default|extends|finally|package|private|abstract|continue|debugger|function|volatile|interface|protected|transient|implements|instanceof|synchronized)$/;
function uneval(value, replacer) {
  const counts = /* @__PURE__ */ new Map();
  const keys = [];
  const custom = /* @__PURE__ */ new Map();
  function walk(thing) {
    if (!is_primitive(thing)) {
      if (counts.has(thing)) {
        counts.set(thing, counts.get(thing) + 1);
        return;
      }
      counts.set(thing, 1);
      if (replacer) {
        const str2 = replacer(thing, (value2) => uneval(value2, replacer));
        if (typeof str2 === "string") {
          custom.set(thing, str2);
          return;
        }
      }
      if (typeof thing === "function") {
        throw new DevalueError(`Cannot stringify a function`, keys, thing, value);
      }
      const type = get_type(thing);
      switch (type) {
        case "Number":
        case "BigInt":
        case "String":
        case "Boolean":
        case "Date":
        case "RegExp":
        case "URL":
        case "URLSearchParams":
          return;
        case "Array":
          thing.forEach((value2, i) => {
            keys.push(`[${i}]`);
            walk(value2);
            keys.pop();
          });
          break;
        case "Set":
          Array.from(thing).forEach(walk);
          break;
        case "Map":
          for (const [key2, value2] of thing) {
            keys.push(
              `.get(${is_primitive(key2) ? stringify_primitive(key2) : "..."})`
            );
            walk(value2);
            keys.pop();
          }
          break;
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array":
          walk(thing.buffer);
          return;
        case "ArrayBuffer":
          return;
        case "Temporal.Duration":
        case "Temporal.Instant":
        case "Temporal.PlainDate":
        case "Temporal.PlainTime":
        case "Temporal.PlainDateTime":
        case "Temporal.PlainMonthDay":
        case "Temporal.PlainYearMonth":
        case "Temporal.ZonedDateTime":
          return;
        default:
          if (!is_plain_object(thing)) {
            throw new DevalueError(
              `Cannot stringify arbitrary non-POJOs`,
              keys,
              thing,
              value
            );
          }
          if (enumerable_symbols(thing).length > 0) {
            throw new DevalueError(
              `Cannot stringify POJOs with symbolic keys`,
              keys,
              thing,
              value
            );
          }
          for (const key2 of Object.keys(thing)) {
            if (key2 === "__proto__") {
              throw new DevalueError(
                `Cannot stringify objects with __proto__ keys`,
                keys,
                thing,
                value
              );
            }
            keys.push(stringify_key(key2));
            walk(thing[key2]);
            keys.pop();
          }
      }
    }
  }
  __name(walk, "walk");
  walk(value);
  const names = /* @__PURE__ */ new Map();
  Array.from(counts).filter((entry) => entry[1] > 1).sort((a, b) => b[1] - a[1]).forEach((entry, i) => {
    names.set(entry[0], get_name(i));
  });
  function stringify3(thing) {
    if (names.has(thing)) {
      return names.get(thing);
    }
    if (is_primitive(thing)) {
      return stringify_primitive(thing);
    }
    if (custom.has(thing)) {
      return custom.get(thing);
    }
    const type = get_type(thing);
    switch (type) {
      case "Number":
      case "String":
      case "Boolean":
        return `Object(${stringify3(thing.valueOf())})`;
      case "RegExp":
        return `new RegExp(${stringify_string(thing.source)}, "${thing.flags}")`;
      case "Date":
        return `new Date(${thing.getTime()})`;
      case "URL":
        return `new URL(${stringify_string(thing.toString())})`;
      case "URLSearchParams":
        return `new URLSearchParams(${stringify_string(thing.toString())})`;
      case "Array": {
        let has_holes = false;
        let result = "[";
        for (let i = 0; i < thing.length; i += 1) {
          if (i > 0) result += ",";
          if (Object.hasOwn(thing, i)) {
            result += stringify3(thing[i]);
          } else if (!has_holes) {
            const populated_keys = valid_array_indices(
              /** @type {any[]} */
              thing
            );
            const population = populated_keys.length;
            const d = String(thing.length).length;
            const hole_cost = thing.length + 2;
            const sparse_cost = 25 + d + population * (d + 2);
            if (hole_cost > sparse_cost) {
              const entries = populated_keys.map((k) => `${k}:${stringify3(thing[k])}`).join(",");
              return `Object.assign(Array(${thing.length}),{${entries}})`;
            }
            has_holes = true;
            i -= 1;
          }
        }
        const tail = thing.length === 0 || thing.length - 1 in thing ? "" : ",";
        return result + tail + "]";
      }
      case "Set":
      case "Map":
        return `new ${type}([${Array.from(thing).map(stringify3).join(",")}])`;
      case "Int8Array":
      case "Uint8Array":
      case "Uint8ClampedArray":
      case "Int16Array":
      case "Uint16Array":
      case "Int32Array":
      case "Uint32Array":
      case "Float32Array":
      case "Float64Array":
      case "BigInt64Array":
      case "BigUint64Array": {
        let str2 = `new ${type}`;
        if (counts.get(thing.buffer) === 1) {
          const array2 = new thing.constructor(thing.buffer);
          str2 += `([${array2}])`;
        } else {
          str2 += `([${stringify3(thing.buffer)}])`;
        }
        const a = thing.byteOffset;
        const b = a + thing.byteLength;
        if (a > 0 || b !== thing.buffer.byteLength) {
          const m = +/(\d+)/.exec(type)[1] / 8;
          str2 += `.subarray(${a / m},${b / m})`;
        }
        return str2;
      }
      case "ArrayBuffer": {
        const ui8 = new Uint8Array(thing);
        return `new Uint8Array([${ui8.toString()}]).buffer`;
      }
      case "Temporal.Duration":
      case "Temporal.Instant":
      case "Temporal.PlainDate":
      case "Temporal.PlainTime":
      case "Temporal.PlainDateTime":
      case "Temporal.PlainMonthDay":
      case "Temporal.PlainYearMonth":
      case "Temporal.ZonedDateTime":
        return `${type}.from(${stringify_string(thing.toString())})`;
      default:
        const keys2 = Object.keys(thing);
        const obj = keys2.map((key2) => `${safe_key(key2)}:${stringify3(thing[key2])}`).join(",");
        const proto = Object.getPrototypeOf(thing);
        if (proto === null) {
          return keys2.length > 0 ? `{${obj},__proto__:null}` : `{__proto__:null}`;
        }
        return `{${obj}}`;
    }
  }
  __name(stringify3, "stringify");
  const str = stringify3(value);
  if (names.size) {
    const params = [];
    const statements = [];
    const values = [];
    names.forEach((name, thing) => {
      params.push(name);
      if (custom.has(thing)) {
        values.push(
          /** @type {string} */
          custom.get(thing)
        );
        return;
      }
      if (is_primitive(thing)) {
        values.push(stringify_primitive(thing));
        return;
      }
      const type = get_type(thing);
      switch (type) {
        case "Number":
        case "String":
        case "Boolean":
          values.push(`Object(${stringify3(thing.valueOf())})`);
          break;
        case "RegExp":
          values.push(thing.toString());
          break;
        case "Date":
          values.push(`new Date(${thing.getTime()})`);
          break;
        case "Array":
          values.push(`Array(${thing.length})`);
          thing.forEach((v, i) => {
            statements.push(`${name}[${i}]=${stringify3(v)}`);
          });
          break;
        case "Set":
          values.push(`new Set`);
          statements.push(
            `${name}.${Array.from(thing).map((v) => `add(${stringify3(v)})`).join(".")}`
          );
          break;
        case "Map":
          values.push(`new Map`);
          statements.push(
            `${name}.${Array.from(thing).map(([k, v]) => `set(${stringify3(k)}, ${stringify3(v)})`).join(".")}`
          );
          break;
        case "ArrayBuffer":
          values.push(
            `new Uint8Array([${new Uint8Array(thing).join(",")}]).buffer`
          );
          break;
        default:
          values.push(
            Object.getPrototypeOf(thing) === null ? "Object.create(null)" : "{}"
          );
          Object.keys(thing).forEach((key2) => {
            statements.push(
              `${name}${safe_prop(key2)}=${stringify3(thing[key2])}`
            );
          });
      }
    });
    statements.push(`return ${str}`);
    return `(function(${params.join(",")}){${statements.join(
      ";"
    )}}(${values.join(",")}))`;
  } else {
    return str;
  }
}
__name(uneval, "uneval");
function get_name(num) {
  let name = "";
  do {
    name = chars[num % chars.length] + name;
    num = ~~(num / chars.length) - 1;
  } while (num >= 0);
  return reserved.test(name) ? `${name}0` : name;
}
__name(get_name, "get_name");
function escape_unsafe_char(c2) {
  return escaped[c2] || c2;
}
__name(escape_unsafe_char, "escape_unsafe_char");
function escape_unsafe_chars(str) {
  return str.replace(unsafe_chars, escape_unsafe_char);
}
__name(escape_unsafe_chars, "escape_unsafe_chars");
function safe_key(key2) {
  return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key2) ? key2 : escape_unsafe_chars(JSON.stringify(key2));
}
__name(safe_key, "safe_key");
function safe_prop(key2) {
  return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key2) ? `.${key2}` : `[${escape_unsafe_chars(JSON.stringify(key2))}]`;
}
__name(safe_prop, "safe_prop");
function stringify_primitive(thing) {
  if (typeof thing === "string") return stringify_string(thing);
  if (thing === void 0) return "void 0";
  if (thing === 0 && 1 / thing < 0) return "-0";
  const str = String(thing);
  if (typeof thing === "number") return str.replace(/^(-)?0\./, "$1.");
  if (typeof thing === "bigint") return thing + "n";
  return str;
}
__name(stringify_primitive, "stringify_primitive");

// node_modules/devalue/src/base64.js
function encode64(arraybuffer) {
  const dv = new DataView(arraybuffer);
  let binaryString = "";
  for (let i = 0; i < arraybuffer.byteLength; i++) {
    binaryString += String.fromCharCode(dv.getUint8(i));
  }
  return binaryToAscii(binaryString);
}
__name(encode64, "encode64");
function decode64(string) {
  const binaryString = asciiToBinary(string);
  const arraybuffer = new ArrayBuffer(binaryString.length);
  const dv = new DataView(arraybuffer);
  for (let i = 0; i < arraybuffer.byteLength; i++) {
    dv.setUint8(i, binaryString.charCodeAt(i));
  }
  return arraybuffer;
}
__name(decode64, "decode64");
var KEY_STRING = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function asciiToBinary(data) {
  if (data.length % 4 === 0) {
    data = data.replace(/==?$/, "");
  }
  let output = "";
  let buffer = 0;
  let accumulatedBits = 0;
  for (let i = 0; i < data.length; i++) {
    buffer <<= 6;
    buffer |= KEY_STRING.indexOf(data[i]);
    accumulatedBits += 6;
    if (accumulatedBits === 24) {
      output += String.fromCharCode((buffer & 16711680) >> 16);
      output += String.fromCharCode((buffer & 65280) >> 8);
      output += String.fromCharCode(buffer & 255);
      buffer = accumulatedBits = 0;
    }
  }
  if (accumulatedBits === 12) {
    buffer >>= 4;
    output += String.fromCharCode(buffer);
  } else if (accumulatedBits === 18) {
    buffer >>= 2;
    output += String.fromCharCode((buffer & 65280) >> 8);
    output += String.fromCharCode(buffer & 255);
  }
  return output;
}
__name(asciiToBinary, "asciiToBinary");
function binaryToAscii(str) {
  let out = "";
  for (let i = 0; i < str.length; i += 3) {
    const groupsOfSix = [void 0, void 0, void 0, void 0];
    groupsOfSix[0] = str.charCodeAt(i) >> 2;
    groupsOfSix[1] = (str.charCodeAt(i) & 3) << 4;
    if (str.length > i + 1) {
      groupsOfSix[1] |= str.charCodeAt(i + 1) >> 4;
      groupsOfSix[2] = (str.charCodeAt(i + 1) & 15) << 2;
    }
    if (str.length > i + 2) {
      groupsOfSix[2] |= str.charCodeAt(i + 2) >> 6;
      groupsOfSix[3] = str.charCodeAt(i + 2) & 63;
    }
    for (let j = 0; j < groupsOfSix.length; j++) {
      if (typeof groupsOfSix[j] === "undefined") {
        out += "=";
      } else {
        out += KEY_STRING[groupsOfSix[j]];
      }
    }
  }
  return out;
}
__name(binaryToAscii, "binaryToAscii");

// node_modules/devalue/src/constants.js
var UNDEFINED = -1;
var HOLE = -2;
var NAN = -3;
var POSITIVE_INFINITY = -4;
var NEGATIVE_INFINITY = -5;
var NEGATIVE_ZERO = -6;
var SPARSE = -7;

// node_modules/devalue/src/parse.js
function parse(serialized, revivers) {
  return unflatten(JSON.parse(serialized), revivers);
}
__name(parse, "parse");
function unflatten(parsed, revivers) {
  if (typeof parsed === "number") return hydrate(parsed, true);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("Invalid input");
  }
  const values = (
    /** @type {any[]} */
    parsed
  );
  const hydrated = Array(values.length);
  let hydrating = null;
  function hydrate(index4, standalone = false) {
    if (index4 === UNDEFINED) return void 0;
    if (index4 === NAN) return NaN;
    if (index4 === POSITIVE_INFINITY) return Infinity;
    if (index4 === NEGATIVE_INFINITY) return -Infinity;
    if (index4 === NEGATIVE_ZERO) return -0;
    if (standalone || typeof index4 !== "number") {
      throw new Error(`Invalid input`);
    }
    if (index4 in hydrated) return hydrated[index4];
    const value = values[index4];
    if (!value || typeof value !== "object") {
      hydrated[index4] = value;
    } else if (Array.isArray(value)) {
      if (typeof value[0] === "string") {
        const type = value[0];
        const reviver = revivers && Object.hasOwn(revivers, type) ? revivers[type] : void 0;
        if (reviver) {
          let i = value[1];
          if (typeof i !== "number") {
            i = values.push(value[1]) - 1;
          }
          hydrating ??= /* @__PURE__ */ new Set();
          if (hydrating.has(i)) {
            throw new Error("Invalid circular reference");
          }
          hydrating.add(i);
          hydrated[index4] = reviver(hydrate(i));
          hydrating.delete(i);
          return hydrated[index4];
        }
        switch (type) {
          case "Date":
            hydrated[index4] = new Date(value[1]);
            break;
          case "Set":
            const set = /* @__PURE__ */ new Set();
            hydrated[index4] = set;
            for (let i = 1; i < value.length; i += 1) {
              set.add(hydrate(value[i]));
            }
            break;
          case "Map":
            const map = /* @__PURE__ */ new Map();
            hydrated[index4] = map;
            for (let i = 1; i < value.length; i += 2) {
              map.set(hydrate(value[i]), hydrate(value[i + 1]));
            }
            break;
          case "RegExp":
            hydrated[index4] = new RegExp(value[1], value[2]);
            break;
          case "Object":
            const object = Object(value[1]);
            if (Object.hasOwn(object, "__proto__")) {
              throw new Error("Cannot parse an object with a `__proto__` property");
            }
            hydrated[index4] = object;
            break;
          case "BigInt":
            hydrated[index4] = BigInt(value[1]);
            break;
          case "null":
            const obj = /* @__PURE__ */ Object.create(null);
            hydrated[index4] = obj;
            for (let i = 1; i < value.length; i += 2) {
              if (value[i] === "__proto__") {
                throw new Error("Cannot parse an object with a `__proto__` property");
              }
              obj[value[i]] = hydrate(value[i + 1]);
            }
            break;
          case "Int8Array":
          case "Uint8Array":
          case "Uint8ClampedArray":
          case "Int16Array":
          case "Uint16Array":
          case "Int32Array":
          case "Uint32Array":
          case "Float32Array":
          case "Float64Array":
          case "BigInt64Array":
          case "BigUint64Array": {
            if (values[value[1]][0] !== "ArrayBuffer") {
              throw new Error("Invalid data");
            }
            const TypedArrayConstructor = globalThis[type];
            const buffer = hydrate(value[1]);
            const typedArray = new TypedArrayConstructor(buffer);
            hydrated[index4] = value[2] !== void 0 ? typedArray.subarray(value[2], value[3]) : typedArray;
            break;
          }
          case "ArrayBuffer": {
            const base64 = value[1];
            if (typeof base64 !== "string") {
              throw new Error("Invalid ArrayBuffer encoding");
            }
            const arraybuffer = decode64(base64);
            hydrated[index4] = arraybuffer;
            break;
          }
          case "Temporal.Duration":
          case "Temporal.Instant":
          case "Temporal.PlainDate":
          case "Temporal.PlainTime":
          case "Temporal.PlainDateTime":
          case "Temporal.PlainMonthDay":
          case "Temporal.PlainYearMonth":
          case "Temporal.ZonedDateTime": {
            const temporalName = type.slice(9);
            hydrated[index4] = Temporal[temporalName].from(value[1]);
            break;
          }
          case "URL": {
            const url = new URL(value[1]);
            hydrated[index4] = url;
            break;
          }
          case "URLSearchParams": {
            const url = new URLSearchParams(value[1]);
            hydrated[index4] = url;
            break;
          }
          default:
            throw new Error(`Unknown type ${type}`);
        }
      } else if (value[0] === SPARSE) {
        const len = value[1];
        if (!Number.isInteger(len) || len < 0) {
          throw new Error("Invalid input");
        }
        const array2 = new Array(len);
        hydrated[index4] = array2;
        for (let i = 2; i < value.length; i += 2) {
          const idx = value[i];
          if (!Number.isInteger(idx) || idx < 0 || idx >= len) {
            throw new Error("Invalid input");
          }
          array2[idx] = hydrate(value[i + 1]);
        }
      } else {
        const array2 = new Array(value.length);
        hydrated[index4] = array2;
        for (let i = 0; i < value.length; i += 1) {
          const n2 = value[i];
          if (n2 === HOLE) continue;
          array2[i] = hydrate(n2);
        }
      }
    } else {
      const object = {};
      hydrated[index4] = object;
      for (const key2 of Object.keys(value)) {
        if (key2 === "__proto__") {
          throw new Error("Cannot parse an object with a `__proto__` property");
        }
        const n2 = value[key2];
        object[key2] = hydrate(n2);
      }
    }
    return hydrated[index4];
  }
  __name(hydrate, "hydrate");
  return hydrate(0);
}
__name(unflatten, "unflatten");

// node_modules/devalue/src/stringify.js
function stringify(value, reducers) {
  const stringified = [];
  const indexes = /* @__PURE__ */ new Map();
  const custom = [];
  if (reducers) {
    for (const key2 of Object.getOwnPropertyNames(reducers)) {
      custom.push({ key: key2, fn: reducers[key2] });
    }
  }
  const keys = [];
  let p = 0;
  function flatten(thing) {
    if (thing === void 0) return UNDEFINED;
    if (Number.isNaN(thing)) return NAN;
    if (thing === Infinity) return POSITIVE_INFINITY;
    if (thing === -Infinity) return NEGATIVE_INFINITY;
    if (thing === 0 && 1 / thing < 0) return NEGATIVE_ZERO;
    if (indexes.has(thing)) return indexes.get(thing);
    const index5 = p++;
    indexes.set(thing, index5);
    for (const { key: key2, fn } of custom) {
      const value2 = fn(thing);
      if (value2) {
        stringified[index5] = `["${key2}",${flatten(value2)}]`;
        return index5;
      }
    }
    if (typeof thing === "function") {
      throw new DevalueError(`Cannot stringify a function`, keys, thing, value);
    }
    let str = "";
    if (is_primitive(thing)) {
      str = stringify_primitive2(thing);
    } else {
      const type = get_type(thing);
      switch (type) {
        case "Number":
        case "String":
        case "Boolean":
          str = `["Object",${stringify_primitive2(thing)}]`;
          break;
        case "BigInt":
          str = `["BigInt",${thing}]`;
          break;
        case "Date":
          const valid = !isNaN(thing.getDate());
          str = `["Date","${valid ? thing.toISOString() : ""}"]`;
          break;
        case "URL":
          str = `["URL",${stringify_string(thing.toString())}]`;
          break;
        case "URLSearchParams":
          str = `["URLSearchParams",${stringify_string(thing.toString())}]`;
          break;
        case "RegExp":
          const { source, flags } = thing;
          str = flags ? `["RegExp",${stringify_string(source)},"${flags}"]` : `["RegExp",${stringify_string(source)}]`;
          break;
        case "Array": {
          let mostly_dense = false;
          str = "[";
          for (let i = 0; i < thing.length; i += 1) {
            if (i > 0) str += ",";
            if (Object.hasOwn(thing, i)) {
              keys.push(`[${i}]`);
              str += flatten(thing[i]);
              keys.pop();
            } else if (mostly_dense) {
              str += HOLE;
            } else {
              const populated_keys = valid_array_indices(
                /** @type {any[]} */
                thing
              );
              const population = populated_keys.length;
              const d = String(thing.length).length;
              const hole_cost = (thing.length - population) * 3;
              const sparse_cost = 4 + d + population * (d + 1);
              if (hole_cost > sparse_cost) {
                str = "[" + SPARSE + "," + thing.length;
                for (let j = 0; j < populated_keys.length; j++) {
                  const key2 = populated_keys[j];
                  keys.push(`[${key2}]`);
                  str += "," + key2 + "," + flatten(thing[key2]);
                  keys.pop();
                }
                break;
              } else {
                mostly_dense = true;
                str += HOLE;
              }
            }
          }
          str += "]";
          break;
        }
        case "Set":
          str = '["Set"';
          for (const value2 of thing) {
            str += `,${flatten(value2)}`;
          }
          str += "]";
          break;
        case "Map":
          str = '["Map"';
          for (const [key2, value2] of thing) {
            keys.push(
              `.get(${is_primitive(key2) ? stringify_primitive2(key2) : "..."})`
            );
            str += `,${flatten(key2)},${flatten(value2)}`;
            keys.pop();
          }
          str += "]";
          break;
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array": {
          const typedArray = thing;
          str = '["' + type + '",' + flatten(typedArray.buffer);
          const a = thing.byteOffset;
          const b = a + thing.byteLength;
          if (a > 0 || b !== typedArray.buffer.byteLength) {
            const m = +/(\d+)/.exec(type)[1] / 8;
            str += `,${a / m},${b / m}`;
          }
          str += "]";
          break;
        }
        case "ArrayBuffer": {
          const arraybuffer = thing;
          const base64 = encode64(arraybuffer);
          str = `["ArrayBuffer","${base64}"]`;
          break;
        }
        case "Temporal.Duration":
        case "Temporal.Instant":
        case "Temporal.PlainDate":
        case "Temporal.PlainTime":
        case "Temporal.PlainDateTime":
        case "Temporal.PlainMonthDay":
        case "Temporal.PlainYearMonth":
        case "Temporal.ZonedDateTime":
          str = `["${type}",${stringify_string(thing.toString())}]`;
          break;
        default:
          if (!is_plain_object(thing)) {
            throw new DevalueError(
              `Cannot stringify arbitrary non-POJOs`,
              keys,
              thing,
              value
            );
          }
          if (enumerable_symbols(thing).length > 0) {
            throw new DevalueError(
              `Cannot stringify POJOs with symbolic keys`,
              keys,
              thing,
              value
            );
          }
          if (Object.getPrototypeOf(thing) === null) {
            str = '["null"';
            for (const key2 of Object.keys(thing)) {
              if (key2 === "__proto__") {
                throw new DevalueError(
                  `Cannot stringify objects with __proto__ keys`,
                  keys,
                  thing,
                  value
                );
              }
              keys.push(stringify_key(key2));
              str += `,${stringify_string(key2)},${flatten(thing[key2])}`;
              keys.pop();
            }
            str += "]";
          } else {
            str = "{";
            let started = false;
            for (const key2 of Object.keys(thing)) {
              if (key2 === "__proto__") {
                throw new DevalueError(
                  `Cannot stringify objects with __proto__ keys`,
                  keys,
                  thing,
                  value
                );
              }
              if (started) str += ",";
              started = true;
              keys.push(stringify_key(key2));
              str += `${stringify_string(key2)}:${flatten(thing[key2])}`;
              keys.pop();
            }
            str += "}";
          }
      }
    }
    stringified[index5] = str;
    return index5;
  }
  __name(flatten, "flatten");
  const index4 = flatten(value);
  if (index4 < 0) return `${index4}`;
  return `[${stringified.join(",")}]`;
}
__name(stringify, "stringify");
function stringify_primitive2(thing) {
  const type = typeof thing;
  if (type === "string") return stringify_string(thing);
  if (thing instanceof String) return stringify_string(thing.toString());
  if (thing === void 0) return UNDEFINED.toString();
  if (thing === 0 && 1 / thing < 0) return NEGATIVE_ZERO.toString();
  if (type === "bigint") return `["BigInt","${thing}"]`;
  return String(thing);
}
__name(stringify_primitive2, "stringify_primitive");

// .svelte-kit/output/server/chunks/shared.js
init_utils2();
var browser = false;
var SVELTE_KIT_ASSETS = "/_svelte_kit_assets";
var ENDPOINT_METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"];
var MUTATIVE_METHODS = ["POST", "PUT", "PATCH", "DELETE"];
var PAGE_METHODS = ["GET", "POST", "HEAD"];
function set_nested_value(object, path_string, value) {
  if (path_string.startsWith("n:")) {
    path_string = path_string.slice(2);
    value = value === "" ? void 0 : parseFloat(value);
  } else if (path_string.startsWith("b:")) {
    path_string = path_string.slice(2);
    value = value === "on";
  }
  deep_set(object, split_path(path_string), value);
}
__name(set_nested_value, "set_nested_value");
function convert_formdata(data) {
  const result = {};
  for (let key2 of data.keys()) {
    const is_array = key2.endsWith("[]");
    let values = data.getAll(key2);
    if (is_array) key2 = key2.slice(0, -2);
    if (values.length > 1 && !is_array) {
      throw new Error(`Form cannot contain duplicated keys \u2014 "${key2}" has ${values.length} values`);
    }
    values = values.filter(
      (entry) => typeof entry === "string" || entry.name !== "" || entry.size > 0
    );
    if (key2.startsWith("n:")) {
      key2 = key2.slice(2);
      values = values.map((v) => v === "" ? void 0 : parseFloat(
        /** @type {string} */
        v
      ));
    } else if (key2.startsWith("b:")) {
      key2 = key2.slice(2);
      values = values.map((v) => v === "on");
    }
    set_nested_value(result, key2, is_array ? values : values[0]);
  }
  return result;
}
__name(convert_formdata, "convert_formdata");
var BINARY_FORM_CONTENT_TYPE = "application/x-sveltekit-formdata";
var BINARY_FORM_VERSION = 0;
var HEADER_BYTES = 1 + 4 + 2;
async function deserialize_binary_form(request) {
  if (request.headers.get("content-type") !== BINARY_FORM_CONTENT_TYPE) {
    const form_data = await request.formData();
    return { data: convert_formdata(form_data), meta: {}, form_data };
  }
  if (!request.body) {
    throw deserialize_error("no body");
  }
  const content_length = parseInt(request.headers.get("content-length") ?? "");
  if (Number.isNaN(content_length)) {
    throw deserialize_error("invalid Content-Length header");
  }
  const reader = request.body.getReader();
  const chunks = [];
  function get_chunk(index4) {
    if (index4 in chunks) return chunks[index4];
    let i = chunks.length;
    while (i <= index4) {
      chunks[i] = reader.read().then((chunk) => chunk.value);
      i++;
    }
    return chunks[index4];
  }
  __name(get_chunk, "get_chunk");
  async function get_buffer(offset, length) {
    let start_chunk;
    let chunk_start = 0;
    let chunk_index;
    for (chunk_index = 0; ; chunk_index++) {
      const chunk = await get_chunk(chunk_index);
      if (!chunk) return null;
      const chunk_end = chunk_start + chunk.byteLength;
      if (offset >= chunk_start && offset < chunk_end) {
        start_chunk = chunk;
        break;
      }
      chunk_start = chunk_end;
    }
    if (offset + length <= chunk_start + start_chunk.byteLength) {
      return start_chunk.subarray(offset - chunk_start, offset + length - chunk_start);
    }
    const chunks2 = [start_chunk.subarray(offset - chunk_start)];
    let cursor = start_chunk.byteLength - offset + chunk_start;
    while (cursor < length) {
      chunk_index++;
      let chunk = await get_chunk(chunk_index);
      if (!chunk) return null;
      if (chunk.byteLength > length - cursor) {
        chunk = chunk.subarray(0, length - cursor);
      }
      chunks2.push(chunk);
      cursor += chunk.byteLength;
    }
    const buffer = new Uint8Array(length);
    cursor = 0;
    for (const chunk of chunks2) {
      buffer.set(chunk, cursor);
      cursor += chunk.byteLength;
    }
    return buffer;
  }
  __name(get_buffer, "get_buffer");
  const header = await get_buffer(0, HEADER_BYTES);
  if (!header) throw deserialize_error("too short");
  if (header[0] !== BINARY_FORM_VERSION) {
    throw deserialize_error(`got version ${header[0]}, expected version ${BINARY_FORM_VERSION}`);
  }
  const header_view = new DataView(header.buffer, header.byteOffset, header.byteLength);
  const data_length = header_view.getUint32(1, true);
  if (HEADER_BYTES + data_length > content_length) {
    throw deserialize_error("data overflow");
  }
  const file_offsets_length = header_view.getUint16(5, true);
  if (HEADER_BYTES + data_length + file_offsets_length > content_length) {
    throw deserialize_error("file offset table overflow");
  }
  const data_buffer = await get_buffer(HEADER_BYTES, data_length);
  if (!data_buffer) throw deserialize_error("data too short");
  let file_offsets;
  let files_start_offset;
  if (file_offsets_length > 0) {
    const file_offsets_buffer = await get_buffer(HEADER_BYTES + data_length, file_offsets_length);
    if (!file_offsets_buffer) throw deserialize_error("file offset table too short");
    const parsed_offsets = JSON.parse(text_decoder2.decode(file_offsets_buffer));
    if (!Array.isArray(parsed_offsets) || parsed_offsets.some((n2) => typeof n2 !== "number" || !Number.isInteger(n2) || n2 < 0)) {
      throw deserialize_error("invalid file offset table");
    }
    file_offsets = /** @type {Array<number>} */
    parsed_offsets;
    files_start_offset = HEADER_BYTES + data_length + file_offsets_length;
  }
  const file_spans = [];
  const [data, meta] = parse(text_decoder2.decode(data_buffer), {
    File: /* @__PURE__ */ __name(([name, type, size, last_modified, index4]) => {
      if (typeof name !== "string" || typeof type !== "string" || typeof size !== "number" || typeof last_modified !== "number" || typeof index4 !== "number") {
        throw deserialize_error("invalid file metadata");
      }
      let offset = file_offsets[index4];
      if (offset === void 0) {
        throw deserialize_error("duplicate file offset table index");
      }
      file_offsets[index4] = void 0;
      offset += files_start_offset;
      if (offset + size > content_length) {
        throw deserialize_error("file data overflow");
      }
      file_spans.push({ offset, size });
      return new Proxy(new LazyFile(name, type, size, last_modified, get_chunk, offset), {
        getPrototypeOf() {
          return File.prototype;
        }
      });
    }, "File")
  });
  file_spans.sort((a, b) => a.offset - b.offset || a.size - b.size);
  for (let i = 1; i < file_spans.length; i++) {
    const previous = file_spans[i - 1];
    const current2 = file_spans[i];
    const previous_end = previous.offset + previous.size;
    if (previous_end < current2.offset) {
      throw deserialize_error("gaps in file data");
    }
    if (previous_end > current2.offset) {
      throw deserialize_error("overlapping file data");
    }
  }
  void (async () => {
    let has_more = true;
    while (has_more) {
      const chunk = await get_chunk(chunks.length);
      has_more = !!chunk;
    }
  })();
  return { data, meta, form_data: null };
}
__name(deserialize_binary_form, "deserialize_binary_form");
function deserialize_error(message) {
  return new SvelteKitError(400, "Bad Request", `Could not deserialize binary form: ${message}`);
}
__name(deserialize_error, "deserialize_error");
var LazyFile = class _LazyFile {
  static {
    __name(this, "LazyFile");
  }
  /** @type {(index: number) => Promise<Uint8Array<ArrayBuffer> | undefined>} */
  #get_chunk;
  /** @type {number} */
  #offset;
  /**
   * @param {string} name
   * @param {string} type
   * @param {number} size
   * @param {number} last_modified
   * @param {(index: number) => Promise<Uint8Array<ArrayBuffer> | undefined>} get_chunk
   * @param {number} offset
   */
  constructor(name, type, size, last_modified, get_chunk, offset) {
    this.name = name;
    this.type = type;
    this.size = size;
    this.lastModified = last_modified;
    this.webkitRelativePath = "";
    this.#get_chunk = get_chunk;
    this.#offset = offset;
    this.arrayBuffer = this.arrayBuffer.bind(this);
    this.bytes = this.bytes.bind(this);
    this.slice = this.slice.bind(this);
    this.stream = this.stream.bind(this);
    this.text = this.text.bind(this);
  }
  /** @type {ArrayBuffer | undefined} */
  #buffer;
  async arrayBuffer() {
    this.#buffer ??= await new Response(this.stream()).arrayBuffer();
    return this.#buffer;
  }
  async bytes() {
    return new Uint8Array(await this.arrayBuffer());
  }
  /**
   * @param {number=} start
   * @param {number=} end
   * @param {string=} contentType
   */
  slice(start = 0, end = this.size, contentType = this.type) {
    if (start < 0) {
      start = Math.max(this.size + start, 0);
    } else {
      start = Math.min(start, this.size);
    }
    if (end < 0) {
      end = Math.max(this.size + end, 0);
    } else {
      end = Math.min(end, this.size);
    }
    const size = Math.max(end - start, 0);
    const file = new _LazyFile(
      this.name,
      contentType,
      size,
      this.lastModified,
      this.#get_chunk,
      this.#offset + start
    );
    return file;
  }
  stream() {
    let cursor = 0;
    let chunk_index = 0;
    return new ReadableStream({
      start: /* @__PURE__ */ __name(async (controller) => {
        let chunk_start = 0;
        let start_chunk;
        for (chunk_index = 0; ; chunk_index++) {
          const chunk = await this.#get_chunk(chunk_index);
          if (!chunk) return null;
          const chunk_end = chunk_start + chunk.byteLength;
          if (this.#offset >= chunk_start && this.#offset < chunk_end) {
            start_chunk = chunk;
            break;
          }
          chunk_start = chunk_end;
        }
        if (this.#offset + this.size <= chunk_start + start_chunk.byteLength) {
          controller.enqueue(
            start_chunk.subarray(this.#offset - chunk_start, this.#offset + this.size - chunk_start)
          );
          controller.close();
        } else {
          controller.enqueue(start_chunk.subarray(this.#offset - chunk_start));
          cursor = start_chunk.byteLength - this.#offset + chunk_start;
        }
      }, "start"),
      pull: /* @__PURE__ */ __name(async (controller) => {
        chunk_index++;
        let chunk = await this.#get_chunk(chunk_index);
        if (!chunk) {
          controller.error("incomplete file data");
          controller.close();
          return;
        }
        if (chunk.byteLength > this.size - cursor) {
          chunk = chunk.subarray(0, this.size - cursor);
        }
        controller.enqueue(chunk);
        cursor += chunk.byteLength;
        if (cursor >= this.size) {
          controller.close();
        }
      }, "pull")
    });
  }
  async text() {
    return text_decoder2.decode(await this.arrayBuffer());
  }
};
var path_regex = /^[a-zA-Z_$]\w*(\.[a-zA-Z_$]\w*|\[\d+\])*$/;
function split_path(path) {
  if (!path_regex.test(path)) {
    throw new Error(`Invalid path ${path}`);
  }
  return path.split(/\.|\[|\]/).filter(Boolean);
}
__name(split_path, "split_path");
function check_prototype_pollution(key2) {
  if (key2 === "__proto__" || key2 === "constructor" || key2 === "prototype") {
    throw new Error(
      `Invalid key "${key2}"`
    );
  }
}
__name(check_prototype_pollution, "check_prototype_pollution");
function deep_set(object, keys, value) {
  let current2 = object;
  for (let i = 0; i < keys.length - 1; i += 1) {
    const key2 = keys[i];
    check_prototype_pollution(key2);
    const is_array = /^\d+$/.test(keys[i + 1]);
    const exists = Object.hasOwn(current2, key2);
    const inner = current2[key2];
    if (exists && is_array !== Array.isArray(inner)) {
      throw new Error(`Invalid array key ${keys[i + 1]}`);
    }
    if (!exists) {
      current2[key2] = is_array ? [] : {};
    }
    current2 = current2[key2];
  }
  const final_key = keys[keys.length - 1];
  check_prototype_pollution(final_key);
  current2[final_key] = value;
}
__name(deep_set, "deep_set");
function negotiate(accept, types) {
  const parts = [];
  accept.split(",").forEach((str, i) => {
    const match = /([^/ \t]+)\/([^; \t]+)[ \t]*(?:;[ \t]*q=([0-9.]+))?/.exec(str);
    if (match) {
      const [, type, subtype, q = "1"] = match;
      parts.push({ type, subtype, q: +q, i });
    }
  });
  parts.sort((a, b) => {
    if (a.q !== b.q) {
      return b.q - a.q;
    }
    if (a.subtype === "*" !== (b.subtype === "*")) {
      return a.subtype === "*" ? 1 : -1;
    }
    if (a.type === "*" !== (b.type === "*")) {
      return a.type === "*" ? 1 : -1;
    }
    return a.i - b.i;
  });
  let accepted;
  let min_priority = Infinity;
  for (const mimetype of types) {
    const [type, subtype] = mimetype.split("/");
    const priority = parts.findIndex(
      (part) => (part.type === type || part.type === "*") && (part.subtype === subtype || part.subtype === "*")
    );
    if (priority !== -1 && priority < min_priority) {
      accepted = mimetype;
      min_priority = priority;
    }
  }
  return accepted;
}
__name(negotiate, "negotiate");
function is_content_type(request, ...types) {
  const type = request.headers.get("content-type")?.split(";", 1)[0].trim() ?? "";
  return types.includes(type.toLowerCase());
}
__name(is_content_type, "is_content_type");
function is_form_content_type(request) {
  return is_content_type(
    request,
    "application/x-www-form-urlencoded",
    "multipart/form-data",
    "text/plain",
    BINARY_FORM_CONTENT_TYPE
  );
}
__name(is_form_content_type, "is_form_content_type");
function coalesce_to_error(err) {
  return err instanceof Error || err && /** @type {any} */
  err.name && /** @type {any} */
  err.message ? (
    /** @type {Error} */
    err
  ) : new Error(JSON.stringify(err));
}
__name(coalesce_to_error, "coalesce_to_error");
function normalize_error(error2) {
  return (
    /** @type {import('../exports/internal/index.js').Redirect | HttpError | SvelteKitError | Error} */
    error2
  );
}
__name(normalize_error, "normalize_error");
function get_status(error2) {
  return error2 instanceof HttpError || error2 instanceof SvelteKitError ? error2.status : 500;
}
__name(get_status, "get_status");
function get_message(error2) {
  return error2 instanceof SvelteKitError ? error2.text : "Internal Error";
}
__name(get_message, "get_message");
var escape_html_attr_dict = {
  "&": "&amp;",
  '"': "&quot;"
  // Svelte also escapes < because the escape function could be called inside a `noscript` there
  // https://github.com/sveltejs/svelte/security/advisories/GHSA-8266-84wp-wv5c
  // However, that doesn't apply in SvelteKit
};
var escape_html_dict = {
  "&": "&amp;",
  "<": "&lt;"
};
var surrogates = (
  // high surrogate without paired low surrogate
  "[\\ud800-\\udbff](?![\\udc00-\\udfff])|[\\ud800-\\udbff][\\udc00-\\udfff]|[\\udc00-\\udfff]"
);
var escape_html_attr_regex = new RegExp(
  `[${Object.keys(escape_html_attr_dict).join("")}]|` + surrogates,
  "g"
);
var escape_html_regex = new RegExp(
  `[${Object.keys(escape_html_dict).join("")}]|` + surrogates,
  "g"
);
function escape_html(str, is_attr) {
  const dict = is_attr ? escape_html_attr_dict : escape_html_dict;
  const escaped_str = str.replace(is_attr ? escape_html_attr_regex : escape_html_regex, (match) => {
    if (match.length === 2) {
      return match;
    }
    return dict[match] ?? `&#${match.charCodeAt(0)};`;
  });
  return escaped_str;
}
__name(escape_html, "escape_html");
function method_not_allowed(mod, method) {
  return text(`${method} method not allowed`, {
    status: 405,
    headers: {
      // https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/405
      // "The server must generate an Allow header field in a 405 status code response"
      allow: allowed_methods(mod).join(", ")
    }
  });
}
__name(method_not_allowed, "method_not_allowed");
function allowed_methods(mod) {
  const allowed = ENDPOINT_METHODS.filter((method) => method in mod);
  if ("GET" in mod && !("HEAD" in mod)) {
    allowed.push("HEAD");
  }
  return allowed;
}
__name(allowed_methods, "allowed_methods");
function get_global_name(options2) {
  return `__sveltekit_${options2.version_hash}`;
}
__name(get_global_name, "get_global_name");
function static_error_page(options2, status, message) {
  let page2 = options2.templates.error({ status, message: escape_html(message) });
  return text(page2, {
    headers: { "content-type": "text/html; charset=utf-8" },
    status
  });
}
__name(static_error_page, "static_error_page");
async function handle_fatal_error(event, state, options2, error2) {
  error2 = error2 instanceof HttpError ? error2 : coalesce_to_error(error2);
  const status = get_status(error2);
  const body2 = await handle_error_and_jsonify(event, state, options2, error2);
  const type = negotiate(event.request.headers.get("accept") || "text/html", [
    "application/json",
    "text/html"
  ]);
  if (event.isDataRequest || type === "application/json") {
    return json(body2, {
      status
    });
  }
  return static_error_page(options2, status, body2.message);
}
__name(handle_fatal_error, "handle_fatal_error");
async function handle_error_and_jsonify(event, state, options2, error2) {
  if (error2 instanceof HttpError) {
    return { message: "Unknown Error", ...error2.body };
  }
  const status = get_status(error2);
  const message = get_message(error2);
  return await with_request_store(
    { event, state },
    () => options2.hooks.handleError({ error: error2, event, status, message })
  ) ?? { message };
}
__name(handle_error_and_jsonify, "handle_error_and_jsonify");
function redirect_response(status, location) {
  const response = new Response(void 0, {
    status,
    headers: { location }
  });
  return response;
}
__name(redirect_response, "redirect_response");
function clarify_devalue_error(event, error2) {
  if (error2.path) {
    return `Data returned from \`load\` while rendering ${event.route.id} is not serializable: ${error2.message} (${error2.path}). If you need to serialize/deserialize custom types, use transport hooks: https://svelte.dev/docs/kit/hooks#Universal-hooks-transport.`;
  }
  if (error2.path === "") {
    return `Data returned from \`load\` while rendering ${event.route.id} is not a plain object`;
  }
  return error2.message;
}
__name(clarify_devalue_error, "clarify_devalue_error");
function serialize_uses(node) {
  const uses = {};
  if (node.uses && node.uses.dependencies.size > 0) {
    uses.dependencies = Array.from(node.uses.dependencies);
  }
  if (node.uses && node.uses.search_params.size > 0) {
    uses.search_params = Array.from(node.uses.search_params);
  }
  if (node.uses && node.uses.params.size > 0) {
    uses.params = Array.from(node.uses.params);
  }
  if (node.uses?.parent) uses.parent = 1;
  if (node.uses?.route) uses.route = 1;
  if (node.uses?.url) uses.url = 1;
  return uses;
}
__name(serialize_uses, "serialize_uses");
function has_prerendered_path(manifest2, pathname) {
  return manifest2._.prerendered_routes.has(pathname) || pathname.at(-1) === "/" && manifest2._.prerendered_routes.has(pathname.slice(0, -1));
}
__name(has_prerendered_path, "has_prerendered_path");
function format_server_error(status, error2, event) {
  const formatted_text = `
\x1B[1;31m[${status}] ${event.request.method} ${event.url.pathname}\x1B[0m`;
  if (status === 404) {
    return formatted_text;
  }
  return `${formatted_text}
${error2.stack}`;
}
__name(format_server_error, "format_server_error");
function get_node_type(node_id) {
  const parts = node_id?.split("/");
  const filename = parts?.at(-1);
  if (!filename) return "unknown";
  const dot_parts = filename.split(".");
  return dot_parts.slice(0, -1).join(".");
}
__name(get_node_type, "get_node_type");
var INVALIDATED_PARAM = "x-sveltekit-invalidated";
var TRAILING_SLASH_PARAM = "x-sveltekit-trailing-slash";
function stringify2(data, transport) {
  const encoders = Object.fromEntries(Object.entries(transport).map(([k, v]) => [k, v.encode]));
  return stringify(data, encoders);
}
__name(stringify2, "stringify");
function parse_remote_arg(string, transport) {
  if (!string) return void 0;
  const json_string = text_decoder2.decode(
    // no need to add back `=` characters, atob can handle it
    base64_decode(string.replaceAll("-", "+").replaceAll("_", "/"))
  );
  const decoders = Object.fromEntries(Object.entries(transport).map(([k, v]) => [k, v.decode]));
  return parse(json_string, decoders);
}
__name(parse_remote_arg, "parse_remote_arg");
function create_remote_key(id, payload) {
  return id + "/" + payload;
}
__name(create_remote_key, "create_remote_key");

// .svelte-kit/output/server/index.js
init_exports();
init_internal();
init_server();

// .svelte-kit/output/server/chunks/environment.js
var base = "";
var assets = base;
var app_dir = "_app";
var relative = true;
var initial = { base, assets };
function override(paths) {
  base = paths.base;
  assets = paths.assets;
}
__name(override, "override");
function reset() {
  base = initial.base;
  assets = initial.assets;
}
__name(reset, "reset");

// .svelte-kit/output/server/index.js
init_exports2();
init_utils2();
init_chunks();

// .svelte-kit/output/server/chunks/internal.js
init_ssr();
init_ssr2();
var public_env = {};
function set_private_env(environment) {
}
__name(set_private_env, "set_private_env");
function set_public_env(environment) {
  public_env = environment;
}
__name(set_public_env, "set_public_env");
var read_implementation = null;
function set_read_implementation(fn) {
  read_implementation = fn;
}
__name(set_read_implementation, "set_read_implementation");
var Root = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { stores } = $$props;
  let { page: page2 } = $$props;
  let { constructors } = $$props;
  let { components = [] } = $$props;
  let { form } = $$props;
  let { data_0 = null } = $$props;
  let { data_1 = null } = $$props;
  {
    setContext("__svelte__", stores);
  }
  afterUpdate(stores.page.notify);
  if ($$props.stores === void 0 && $$bindings.stores && stores !== void 0) $$bindings.stores(stores);
  if ($$props.page === void 0 && $$bindings.page && page2 !== void 0) $$bindings.page(page2);
  if ($$props.constructors === void 0 && $$bindings.constructors && constructors !== void 0) $$bindings.constructors(constructors);
  if ($$props.components === void 0 && $$bindings.components && components !== void 0) $$bindings.components(components);
  if ($$props.form === void 0 && $$bindings.form && form !== void 0) $$bindings.form(form);
  if ($$props.data_0 === void 0 && $$bindings.data_0 && data_0 !== void 0) $$bindings.data_0(data_0);
  if ($$props.data_1 === void 0 && $$bindings.data_1 && data_1 !== void 0) $$bindings.data_1(data_1);
  let $$settled;
  let $$rendered;
  let previous_head = $$result.head;
  do {
    $$settled = true;
    $$result.head = previous_head;
    {
      stores.page.set(page2);
    }
    $$rendered = `  ${constructors[1] ? `${validate_component(constructors[0] || missing_component, "svelte:component").$$render(
      $$result,
      {
        data: data_0,
        params: page2.params,
        this: components[0]
      },
      {
        this: /* @__PURE__ */ __name(($$value) => {
          components[0] = $$value;
          $$settled = false;
        }, "this")
      },
      {
        default: /* @__PURE__ */ __name(() => {
          return `${validate_component(constructors[1] || missing_component, "svelte:component").$$render(
            $$result,
            {
              data: data_1,
              form,
              params: page2.params,
              this: components[1]
            },
            {
              this: /* @__PURE__ */ __name(($$value) => {
                components[1] = $$value;
                $$settled = false;
              }, "this")
            },
            {}
          )}`;
        }, "default")
      }
    )}` : `${validate_component(constructors[0] || missing_component, "svelte:component").$$render(
      $$result,
      {
        data: data_0,
        form,
        params: page2.params,
        this: components[0]
      },
      {
        this: /* @__PURE__ */ __name(($$value) => {
          components[0] = $$value;
          $$settled = false;
        }, "this")
      },
      {}
    )}`} ${``}`;
  } while (!$$settled);
  return $$rendered;
});
var options = {
  app_template_contains_nonce: false,
  async: false,
  csp: { "mode": "auto", "directives": { "upgrade-insecure-requests": false, "block-all-mixed-content": false }, "reportOnly": { "upgrade-insecure-requests": false, "block-all-mixed-content": false } },
  csrf_check_origin: true,
  csrf_trusted_origins: [],
  embedded: false,
  env_public_prefix: "PUBLIC_",
  env_private_prefix: "",
  hash_routing: false,
  hooks: null,
  // added lazily, via `get_hooks`
  preload_strategy: "modulepreload",
  root: Root,
  service_worker: false,
  service_worker_options: void 0,
  server_error_boundaries: false,
  templates: {
    app: /* @__PURE__ */ __name(({ head, body: body2, assets: assets2, nonce, env: env2 }) => '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8" />\n    <link rel="icon" href="' + assets2 + '/favicon.png" />\n    <meta name="viewport" content="width=device-width" />\n    <title>Dub Master - Psy Chill Dub Generator</title>\n    <link rel="preconnect" href="https://fonts.googleapis.com">\n    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">\n    ' + head + '\n  </head>\n  <body data-sveltekit-preload-data="hover" class="bg-dub-bg text-dub-text font-mono">\n    <div style="display: contents">' + body2 + "</div>\n  </body>\n</html>\n", "app"),
    error: /* @__PURE__ */ __name(({ status, message }) => '<!doctype html>\n<html lang="en">\n	<head>\n		<meta charset="utf-8" />\n		<title>' + message + `</title>

		<style>
			body {
				--bg: white;
				--fg: #222;
				--divider: #ccc;
				background: var(--bg);
				color: var(--fg);
				font-family:
					system-ui,
					-apple-system,
					BlinkMacSystemFont,
					'Segoe UI',
					Roboto,
					Oxygen,
					Ubuntu,
					Cantarell,
					'Open Sans',
					'Helvetica Neue',
					sans-serif;
				display: flex;
				align-items: center;
				justify-content: center;
				height: 100vh;
				margin: 0;
			}

			.error {
				display: flex;
				align-items: center;
				max-width: 32rem;
				margin: 0 1rem;
			}

			.status {
				font-weight: 200;
				font-size: 3rem;
				line-height: 1;
				position: relative;
				top: -0.05rem;
			}

			.message {
				border-left: 1px solid var(--divider);
				padding: 0 0 0 1rem;
				margin: 0 0 0 1rem;
				min-height: 2.5rem;
				display: flex;
				align-items: center;
			}

			.message h1 {
				font-weight: 400;
				font-size: 1em;
				margin: 0;
			}

			@media (prefers-color-scheme: dark) {
				body {
					--bg: #222;
					--fg: #ddd;
					--divider: #666;
				}
			}
		</style>
	</head>
	<body>
		<div class="error">
			<span class="status">` + status + '</span>\n			<div class="message">\n				<h1>' + message + "</h1>\n			</div>\n		</div>\n	</body>\n</html>\n", "error")
  },
  version_hash: "1u1rs42"
};
async function get_hooks() {
  let handle;
  let handleFetch;
  let handleError;
  let handleValidationError;
  let init2;
  let reroute;
  let transport;
  return {
    handle,
    handleFetch,
    handleError,
    handleValidationError,
    init: init2,
    reroute,
    transport
  };
}
__name(get_hooks, "get_hooks");

// .svelte-kit/output/server/index.js
var import_cookie = __toESM(require_cookie(), 1);

// node_modules/set-cookie-parser/lib/set-cookie.js
var defaultParseOptions = {
  decodeValues: true,
  map: false,
  silent: false,
  split: "auto"
  // auto = split strings but not arrays
};
function isForbiddenKey(key2) {
  return typeof key2 !== "string" || key2 in {};
}
__name(isForbiddenKey, "isForbiddenKey");
function createNullObj() {
  return /* @__PURE__ */ Object.create(null);
}
__name(createNullObj, "createNullObj");
function isNonEmptyString(str) {
  return typeof str === "string" && !!str.trim();
}
__name(isNonEmptyString, "isNonEmptyString");
function parseString(setCookieValue, options2) {
  var parts = setCookieValue.split(";").filter(isNonEmptyString);
  var nameValuePairStr = parts.shift();
  var parsed = parseNameValuePair(nameValuePairStr);
  var name = parsed.name;
  var value = parsed.value;
  options2 = options2 ? Object.assign({}, defaultParseOptions, options2) : defaultParseOptions;
  if (isForbiddenKey(name)) {
    return null;
  }
  try {
    value = options2.decodeValues ? decodeURIComponent(value) : value;
  } catch (e3) {
    console.error(
      "set-cookie-parser: failed to decode cookie value. Set options.decodeValues=false to disable decoding.",
      e3
    );
  }
  var cookie = createNullObj();
  cookie.name = name;
  cookie.value = value;
  parts.forEach(function(part) {
    var sides = part.split("=");
    var key2 = sides.shift().trimLeft().toLowerCase();
    if (isForbiddenKey(key2)) {
      return;
    }
    var value2 = sides.join("=");
    if (key2 === "expires") {
      cookie.expires = new Date(value2);
    } else if (key2 === "max-age") {
      var n2 = parseInt(value2, 10);
      if (!Number.isNaN(n2)) cookie.maxAge = n2;
    } else if (key2 === "secure") {
      cookie.secure = true;
    } else if (key2 === "httponly") {
      cookie.httpOnly = true;
    } else if (key2 === "samesite") {
      cookie.sameSite = value2;
    } else if (key2 === "partitioned") {
      cookie.partitioned = true;
    } else if (key2) {
      cookie[key2] = value2;
    }
  });
  return cookie;
}
__name(parseString, "parseString");
function parseNameValuePair(nameValuePairStr) {
  var name = "";
  var value = "";
  var nameValueArr = nameValuePairStr.split("=");
  if (nameValueArr.length > 1) {
    name = nameValueArr.shift();
    value = nameValueArr.join("=");
  } else {
    value = nameValuePairStr;
  }
  return { name, value };
}
__name(parseNameValuePair, "parseNameValuePair");
function parseSetCookie(input, options2) {
  options2 = options2 ? Object.assign({}, defaultParseOptions, options2) : defaultParseOptions;
  if (!input) {
    if (!options2.map) {
      return [];
    } else {
      return createNullObj();
    }
  }
  if (input.headers) {
    if (typeof input.headers.getSetCookie === "function") {
      input = input.headers.getSetCookie();
    } else if (input.headers["set-cookie"]) {
      input = input.headers["set-cookie"];
    } else {
      var sch = input.headers[Object.keys(input.headers).find(function(key2) {
        return key2.toLowerCase() === "set-cookie";
      })];
      if (!sch && input.headers.cookie && !options2.silent) {
        console.warn(
          "Warning: set-cookie-parser appears to have been called on a request object. It is designed to parse Set-Cookie headers from responses, not Cookie headers from requests. Set the option {silent: true} to suppress this warning."
        );
      }
      input = sch;
    }
  }
  var split = options2.split;
  var isArray = Array.isArray(input);
  if (split === "auto") {
    split = !isArray;
  }
  if (!isArray) {
    input = [input];
  }
  input = input.filter(isNonEmptyString);
  if (split) {
    input = input.map(splitCookiesString).flat();
  }
  if (!options2.map) {
    return input.map(function(str) {
      return parseString(str, options2);
    }).filter(Boolean);
  } else {
    var cookies = createNullObj();
    return input.reduce(function(cookies2, str) {
      var cookie = parseString(str, options2);
      if (cookie && !isForbiddenKey(cookie.name)) {
        cookies2[cookie.name] = cookie;
      }
      return cookies2;
    }, cookies);
  }
}
__name(parseSetCookie, "parseSetCookie");
function splitCookiesString(cookiesString) {
  if (Array.isArray(cookiesString)) {
    return cookiesString;
  }
  if (typeof cookiesString !== "string") {
    return [];
  }
  var cookiesStrings = [];
  var pos = 0;
  var start;
  var ch;
  var lastComma;
  var nextStart;
  var cookiesSeparatorFound;
  function skipWhitespace() {
    while (pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))) {
      pos += 1;
    }
    return pos < cookiesString.length;
  }
  __name(skipWhitespace, "skipWhitespace");
  function notSpecialChar() {
    ch = cookiesString.charAt(pos);
    return ch !== "=" && ch !== ";" && ch !== ",";
  }
  __name(notSpecialChar, "notSpecialChar");
  while (pos < cookiesString.length) {
    start = pos;
    cookiesSeparatorFound = false;
    while (skipWhitespace()) {
      ch = cookiesString.charAt(pos);
      if (ch === ",") {
        lastComma = pos;
        pos += 1;
        skipWhitespace();
        nextStart = pos;
        while (pos < cookiesString.length && notSpecialChar()) {
          pos += 1;
        }
        if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
          cookiesSeparatorFound = true;
          pos = nextStart;
          cookiesStrings.push(cookiesString.substring(start, lastComma));
          start = pos;
        } else {
          pos = lastComma + 1;
        }
      } else {
        pos += 1;
      }
    }
    if (!cookiesSeparatorFound || pos >= cookiesString.length) {
      cookiesStrings.push(cookiesString.substring(start, cookiesString.length));
    }
  }
  return cookiesStrings;
}
__name(splitCookiesString, "splitCookiesString");
parseSetCookie.parseSetCookie = parseSetCookie;
parseSetCookie.parse = parseSetCookie;
parseSetCookie.parseString = parseString;
parseSetCookie.splitCookiesString = splitCookiesString;

// .svelte-kit/output/server/index.js
function with_resolvers() {
  let resolve2;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve2 = res;
    reject = rej;
  });
  return { promise, resolve: resolve2, reject };
}
__name(with_resolvers, "with_resolvers");
var NULL_BODY_STATUS = [101, 103, 204, 205, 304];
var IN_WEBCONTAINER2 = !!globalThis.process?.versions?.webcontainer;
async function render_endpoint(event, event_state, mod, state) {
  const method = (
    /** @type {import('types').HttpMethod} */
    event.request.method
  );
  let handler = mod[method] || mod.fallback;
  if (method === "HEAD" && !mod.HEAD && mod.GET) {
    handler = mod.GET;
  }
  if (!handler) {
    return method_not_allowed(mod, method);
  }
  const prerender = mod.prerender ?? state.prerender_default;
  if (prerender && (mod.POST || mod.PATCH || mod.PUT || mod.DELETE)) {
    throw new Error("Cannot prerender endpoints that have mutative methods");
  }
  if (state.prerendering && !state.prerendering.inside_reroute && !prerender) {
    if (state.depth > 0) {
      throw new Error(`${event.route.id} is not prerenderable`);
    } else {
      return new Response(void 0, { status: 204 });
    }
  }
  try {
    event_state.allows_commands = true;
    const response = await with_request_store(
      { event, state: event_state },
      () => handler(
        /** @type {import('@sveltejs/kit').RequestEvent<Record<string, any>>} */
        event
      )
    );
    if (!(response instanceof Response)) {
      throw new Error(
        `Invalid response from route ${event.url.pathname}: handler should return a Response object`
      );
    }
    if (state.prerendering && (!state.prerendering.inside_reroute || prerender)) {
      const cloned = new Response(response.clone().body, {
        status: response.status,
        statusText: response.statusText,
        headers: new Headers(response.headers)
      });
      cloned.headers.set("x-sveltekit-prerender", String(prerender));
      if (state.prerendering.inside_reroute && prerender) {
        cloned.headers.set(
          "x-sveltekit-routeid",
          encodeURI(
            /** @type {string} */
            event.route.id
          )
        );
        state.prerendering.dependencies.set(event.url.pathname, { response: cloned, body: null });
      } else {
        return cloned;
      }
    }
    return response;
  } catch (e3) {
    if (e3 instanceof Redirect) {
      return new Response(void 0, {
        status: e3.status,
        headers: { location: e3.location }
      });
    }
    throw e3;
  }
}
__name(render_endpoint, "render_endpoint");
function is_endpoint_request(event) {
  const { method, headers: headers2 } = event.request;
  if (ENDPOINT_METHODS.includes(method) && !PAGE_METHODS.includes(method)) {
    return true;
  }
  if (method === "POST" && headers2.get("x-sveltekit-action") === "true") return false;
  const accept = event.request.headers.get("accept") ?? "*/*";
  return negotiate(accept, ["*", "text/html"]) !== "text/html";
}
__name(is_endpoint_request, "is_endpoint_request");
function compact(arr) {
  return arr.filter(
    /** @returns {val is NonNullable<T>} */
    (val) => val != null
  );
}
__name(compact, "compact");
var DATA_SUFFIX = "/__data.json";
var HTML_DATA_SUFFIX = ".html__data.json";
function has_data_suffix2(pathname) {
  return pathname.endsWith(DATA_SUFFIX) || pathname.endsWith(HTML_DATA_SUFFIX);
}
__name(has_data_suffix2, "has_data_suffix");
function add_data_suffix2(pathname) {
  if (pathname.endsWith(".html")) return pathname.replace(/\.html$/, HTML_DATA_SUFFIX);
  return pathname.replace(/\/$/, "") + DATA_SUFFIX;
}
__name(add_data_suffix2, "add_data_suffix");
function strip_data_suffix2(pathname) {
  if (pathname.endsWith(HTML_DATA_SUFFIX)) {
    return pathname.slice(0, -HTML_DATA_SUFFIX.length) + ".html";
  }
  return pathname.slice(0, -DATA_SUFFIX.length);
}
__name(strip_data_suffix2, "strip_data_suffix");
var ROUTE_SUFFIX = "/__route.js";
function has_resolution_suffix2(pathname) {
  return pathname.endsWith(ROUTE_SUFFIX);
}
__name(has_resolution_suffix2, "has_resolution_suffix");
function add_resolution_suffix2(pathname) {
  return pathname.replace(/\/$/, "") + ROUTE_SUFFIX;
}
__name(add_resolution_suffix2, "add_resolution_suffix");
function strip_resolution_suffix2(pathname) {
  return pathname.slice(0, -ROUTE_SUFFIX.length);
}
__name(strip_resolution_suffix2, "strip_resolution_suffix");
var noop_span = {
  spanContext() {
    return noop_span_context;
  },
  setAttribute() {
    return this;
  },
  setAttributes() {
    return this;
  },
  addEvent() {
    return this;
  },
  setStatus() {
    return this;
  },
  updateName() {
    return this;
  },
  end() {
    return this;
  },
  isRecording() {
    return false;
  },
  recordException() {
    return this;
  },
  addLink() {
    return this;
  },
  addLinks() {
    return this;
  }
};
var noop_span_context = {
  traceId: "",
  spanId: "",
  traceFlags: 0
};
async function record_span({ name, attributes, fn }) {
  {
    return fn(noop_span);
  }
}
__name(record_span, "record_span");
function is_action_json_request(event) {
  const accept = negotiate(event.request.headers.get("accept") ?? "*/*", [
    "application/json",
    "text/html"
  ]);
  return accept === "application/json" && event.request.method === "POST";
}
__name(is_action_json_request, "is_action_json_request");
async function handle_action_json_request(event, event_state, options2, server2) {
  const actions = server2?.actions;
  if (!actions) {
    const no_actions_error = new SvelteKitError(
      405,
      "Method Not Allowed",
      `POST method not allowed. No form actions exist for ${"this page"}`
    );
    return action_json(
      {
        type: "error",
        error: await handle_error_and_jsonify(event, event_state, options2, no_actions_error)
      },
      {
        status: no_actions_error.status,
        headers: {
          // https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/405
          // "The server must generate an Allow header field in a 405 status code response"
          allow: "GET"
        }
      }
    );
  }
  check_named_default_separate(actions);
  try {
    const data = await call_action(event, event_state, actions);
    if (browser) ;
    if (data instanceof ActionFailure) {
      return action_json({
        type: "failure",
        status: data.status,
        // @ts-expect-error we assign a string to what is supposed to be an object. That's ok
        // because we don't use the object outside, and this way we have better code navigation
        // through knowing where the related interface is used.
        data: stringify_action_response(
          data.data,
          /** @type {string} */
          event.route.id,
          options2.hooks.transport
        )
      });
    } else {
      return action_json({
        type: "success",
        status: data ? 200 : 204,
        // @ts-expect-error see comment above
        data: stringify_action_response(
          data,
          /** @type {string} */
          event.route.id,
          options2.hooks.transport
        )
      });
    }
  } catch (e3) {
    const err = normalize_error(e3);
    if (err instanceof Redirect) {
      return action_json_redirect(err);
    }
    return action_json(
      {
        type: "error",
        error: await handle_error_and_jsonify(
          event,
          event_state,
          options2,
          check_incorrect_fail_use(err)
        )
      },
      {
        status: get_status(err)
      }
    );
  }
}
__name(handle_action_json_request, "handle_action_json_request");
function check_incorrect_fail_use(error2) {
  return error2 instanceof ActionFailure ? new Error('Cannot "throw fail()". Use "return fail()"') : error2;
}
__name(check_incorrect_fail_use, "check_incorrect_fail_use");
function action_json_redirect(redirect) {
  return action_json({
    type: "redirect",
    status: redirect.status,
    location: redirect.location
  });
}
__name(action_json_redirect, "action_json_redirect");
function action_json(data, init2) {
  return json(data, init2);
}
__name(action_json, "action_json");
function is_action_request(event) {
  return event.request.method === "POST";
}
__name(is_action_request, "is_action_request");
async function handle_action_request(event, event_state, server2) {
  const actions = server2?.actions;
  if (!actions) {
    event.setHeaders({
      // https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/405
      // "The server must generate an Allow header field in a 405 status code response"
      allow: "GET"
    });
    return {
      type: "error",
      error: new SvelteKitError(
        405,
        "Method Not Allowed",
        `POST method not allowed. No form actions exist for ${"this page"}`
      )
    };
  }
  check_named_default_separate(actions);
  try {
    const data = await call_action(event, event_state, actions);
    if (browser) ;
    if (data instanceof ActionFailure) {
      return {
        type: "failure",
        status: data.status,
        data: data.data
      };
    } else {
      return {
        type: "success",
        status: 200,
        // @ts-expect-error this will be removed upon serialization, so `undefined` is the same as omission
        data
      };
    }
  } catch (e3) {
    const err = normalize_error(e3);
    if (err instanceof Redirect) {
      return {
        type: "redirect",
        status: err.status,
        location: err.location
      };
    }
    return {
      type: "error",
      error: check_incorrect_fail_use(err)
    };
  }
}
__name(handle_action_request, "handle_action_request");
function check_named_default_separate(actions) {
  if (actions.default && Object.keys(actions).length > 1) {
    throw new Error(
      "When using named actions, the default action cannot be used. See the docs for more info: https://svelte.dev/docs/kit/form-actions#named-actions"
    );
  }
}
__name(check_named_default_separate, "check_named_default_separate");
async function call_action(event, event_state, actions) {
  const url = new URL(event.request.url);
  let name = "default";
  for (const param of url.searchParams) {
    if (param[0].startsWith("/")) {
      name = param[0].slice(1);
      if (name === "default") {
        throw new Error('Cannot use reserved action name "default"');
      }
      break;
    }
  }
  const action = actions[name];
  if (!action) {
    throw new SvelteKitError(404, "Not Found", `No action with name '${name}' found`);
  }
  if (!is_form_content_type(event.request)) {
    throw new SvelteKitError(
      415,
      "Unsupported Media Type",
      `Form actions expect form-encoded data \u2014 received ${event.request.headers.get(
        "content-type"
      )}`
    );
  }
  return record_span({
    name: "sveltekit.form_action",
    attributes: {
      "http.route": event.route.id || "unknown"
    },
    fn: /* @__PURE__ */ __name(async (current2) => {
      const traced_event = merge_tracing(event, current2);
      event_state.allows_commands = true;
      const result = await with_request_store(
        { event: traced_event, state: event_state },
        () => action(traced_event)
      );
      if (result instanceof ActionFailure) {
        current2.setAttributes({
          "sveltekit.form_action.result.type": "failure",
          "sveltekit.form_action.result.status": result.status
        });
      }
      return result;
    }, "fn")
  });
}
__name(call_action, "call_action");
function uneval_action_response(data, route_id, transport) {
  const replacer = /* @__PURE__ */ __name((thing) => {
    for (const key2 in transport) {
      const encoded = transport[key2].encode(thing);
      if (encoded) {
        return `app.decode('${key2}', ${uneval(encoded, replacer)})`;
      }
    }
  }, "replacer");
  return try_serialize(data, (value) => uneval(value, replacer), route_id);
}
__name(uneval_action_response, "uneval_action_response");
function stringify_action_response(data, route_id, transport) {
  const encoders = Object.fromEntries(
    Object.entries(transport).map(([key2, value]) => [key2, value.encode])
  );
  return try_serialize(data, (value) => stringify(value, encoders), route_id);
}
__name(stringify_action_response, "stringify_action_response");
function try_serialize(data, fn, route_id) {
  try {
    return fn(data);
  } catch (e3) {
    const error2 = (
      /** @type {any} */
      e3
    );
    if (data instanceof Response) {
      throw new Error(
        `Data returned from action inside ${route_id} is not serializable. Form actions need to return plain objects or fail(). E.g. return { success: true } or return fail(400, { message: "invalid" });`,
        { cause: e3 }
      );
    }
    if ("path" in error2) {
      let message = `Data returned from action inside ${route_id} is not serializable: ${error2.message}`;
      if (error2.path !== "") message += ` (data.${error2.path})`;
      throw new Error(message, { cause: e3 });
    }
    throw error2;
  }
}
__name(try_serialize, "try_serialize");
function create_async_iterator() {
  let resolved = -1;
  let returned = -1;
  const deferred = [];
  return {
    iterate: /* @__PURE__ */ __name((transform = (x) => x) => {
      return {
        [Symbol.asyncIterator]() {
          return {
            next: /* @__PURE__ */ __name(async () => {
              const next = deferred[++returned];
              if (!next) return { value: null, done: true };
              const value = await next.promise;
              return { value: transform(value), done: false };
            }, "next")
          };
        }
      };
    }, "iterate"),
    add: /* @__PURE__ */ __name((promise) => {
      deferred.push(with_resolvers());
      void promise.then((value) => {
        deferred[++resolved].resolve(value);
      });
    }, "add")
  };
}
__name(create_async_iterator, "create_async_iterator");
function server_data_serializer(event, event_state, options2) {
  let promise_id = 1;
  let max_nodes = -1;
  const iterator = create_async_iterator();
  const global = get_global_name(options2);
  function get_replacer(index4) {
    return /* @__PURE__ */ __name(function replacer(thing) {
      if (typeof thing?.then === "function") {
        const id = promise_id++;
        const promise = thing.then(
          /** @param {any} data */
          (data) => ({ data })
        ).catch(
          /** @param {any} error */
          async (error2) => ({
            error: await handle_error_and_jsonify(event, event_state, options2, error2)
          })
        ).then(
          /**
           * @param {{data: any; error: any}} result
           */
          async ({ data, error: error2 }) => {
            let str;
            try {
              str = uneval(error2 ? [, error2] : [data], replacer);
            } catch {
              error2 = await handle_error_and_jsonify(
                event,
                event_state,
                options2,
                new Error(`Failed to serialize promise while rendering ${event.route.id}`)
              );
              str = uneval([, error2], replacer);
            }
            return {
              index: index4,
              str: `${global}.resolve(${id}, ${str.includes("app.decode") ? `(app) => ${str}` : `() => ${str}`})`
            };
          }
        );
        iterator.add(promise);
        return `${global}.defer(${id})`;
      } else {
        for (const key2 in options2.hooks.transport) {
          const encoded = options2.hooks.transport[key2].encode(thing);
          if (encoded) {
            return `app.decode('${key2}', ${uneval(encoded, replacer)})`;
          }
        }
      }
    }, "replacer");
  }
  __name(get_replacer, "get_replacer");
  const strings = (
    /** @type {string[]} */
    []
  );
  return {
    set_max_nodes(i) {
      max_nodes = i;
    },
    add_node(i, node) {
      try {
        if (!node) {
          strings[i] = "null";
          return;
        }
        const payload = { type: "data", data: node.data, uses: serialize_uses(node) };
        if (node.slash) payload.slash = node.slash;
        strings[i] = uneval(payload, get_replacer(i));
      } catch (e3) {
        e3.path = e3.path.slice(1);
        throw new Error(clarify_devalue_error(
          event,
          /** @type {any} */
          e3
        ), { cause: e3 });
      }
    },
    get_data(csp) {
      const open = `<script${csp.script_needs_nonce ? ` nonce="${csp.nonce}"` : ""}>`;
      const close = `<\/script>
`;
      return {
        data: `[${compact(max_nodes > -1 ? strings.slice(0, max_nodes) : strings).join(",")}]`,
        chunks: promise_id > 1 ? iterator.iterate(({ index: index4, str }) => {
          if (max_nodes > -1 && index4 >= max_nodes) {
            return "";
          }
          return open + str + close;
        }) : null
      };
    }
  };
}
__name(server_data_serializer, "server_data_serializer");
function server_data_serializer_json(event, event_state, options2) {
  let promise_id = 1;
  const iterator = create_async_iterator();
  const reducers = {
    ...Object.fromEntries(
      Object.entries(options2.hooks.transport).map(([key2, value]) => [key2, value.encode])
    ),
    /** @param {any} thing */
    Promise: /* @__PURE__ */ __name((thing) => {
      if (typeof thing?.then !== "function") {
        return;
      }
      const id = promise_id++;
      let key2 = "data";
      const promise = thing.catch(
        /** @param {any} e */
        async (e3) => {
          key2 = "error";
          return handle_error_and_jsonify(
            event,
            event_state,
            options2,
            /** @type {any} */
            e3
          );
        }
      ).then(
        /** @param {any} value */
        async (value) => {
          let str;
          try {
            str = stringify(value, reducers);
          } catch {
            const error2 = await handle_error_and_jsonify(
              event,
              event_state,
              options2,
              new Error(`Failed to serialize promise while rendering ${event.route.id}`)
            );
            key2 = "error";
            str = stringify(error2, reducers);
          }
          return `{"type":"chunk","id":${id},"${key2}":${str}}
`;
        }
      );
      iterator.add(promise);
      return id;
    }, "Promise")
  };
  const strings = (
    /** @type {string[]} */
    []
  );
  return {
    add_node(i, node) {
      try {
        if (!node) {
          strings[i] = "null";
          return;
        }
        if (node.type === "error" || node.type === "skip") {
          strings[i] = JSON.stringify(node);
          return;
        }
        strings[i] = `{"type":"data","data":${stringify(node.data, reducers)},"uses":${JSON.stringify(
          serialize_uses(node)
        )}${node.slash ? `,"slash":${JSON.stringify(node.slash)}` : ""}}`;
      } catch (e3) {
        e3.path = "data" + e3.path;
        throw new Error(clarify_devalue_error(
          event,
          /** @type {any} */
          e3
        ), { cause: e3 });
      }
    },
    get_data() {
      return {
        data: `{"type":"data","nodes":[${strings.join(",")}]}
`,
        chunks: promise_id > 1 ? iterator.iterate() : null
      };
    }
  };
}
__name(server_data_serializer_json, "server_data_serializer_json");
async function load_server_data({ event, event_state, state, node, parent }) {
  if (!node?.server) return null;
  let is_tracking = true;
  const uses = {
    dependencies: /* @__PURE__ */ new Set(),
    params: /* @__PURE__ */ new Set(),
    parent: false,
    route: false,
    url: false,
    search_params: /* @__PURE__ */ new Set()
  };
  const load = node.server.load;
  const slash = node.server.trailingSlash;
  if (!load) {
    return { type: "data", data: null, uses, slash };
  }
  const url = make_trackable(
    event.url,
    () => {
      if (is_tracking) {
        uses.url = true;
      }
    },
    (param) => {
      if (is_tracking) {
        uses.search_params.add(param);
      }
    }
  );
  if (state.prerendering) {
    disable_search(url);
  }
  const result = await record_span({
    name: "sveltekit.load",
    attributes: {
      "sveltekit.load.node_id": node.server_id || "unknown",
      "sveltekit.load.node_type": get_node_type(node.server_id),
      "http.route": event.route.id || "unknown"
    },
    fn: /* @__PURE__ */ __name(async (current2) => {
      const traced_event = merge_tracing(event, current2);
      const result2 = await with_request_store(
        { event: traced_event, state: event_state },
        () => load.call(null, {
          ...traced_event,
          fetch: /* @__PURE__ */ __name((info, init2) => {
            new URL(info instanceof Request ? info.url : info, event.url);
            return event.fetch(info, init2);
          }, "fetch"),
          /** @param {string[]} deps */
          depends: /* @__PURE__ */ __name((...deps) => {
            for (const dep of deps) {
              const { href } = new URL(dep, event.url);
              uses.dependencies.add(href);
            }
          }, "depends"),
          params: new Proxy(event.params, {
            get: /* @__PURE__ */ __name((target, key2) => {
              if (is_tracking) {
                uses.params.add(key2);
              }
              return target[
                /** @type {string} */
                key2
              ];
            }, "get")
          }),
          parent: /* @__PURE__ */ __name(async () => {
            if (is_tracking) {
              uses.parent = true;
            }
            return parent();
          }, "parent"),
          route: new Proxy(event.route, {
            get: /* @__PURE__ */ __name((target, key2) => {
              if (is_tracking) {
                uses.route = true;
              }
              return target[
                /** @type {'id'} */
                key2
              ];
            }, "get")
          }),
          url,
          untrack(fn) {
            is_tracking = false;
            try {
              return fn();
            } finally {
              is_tracking = true;
            }
          }
        })
      );
      return result2;
    }, "fn")
  });
  return {
    type: "data",
    data: result ?? null,
    uses,
    slash
  };
}
__name(load_server_data, "load_server_data");
async function load_data({
  event,
  event_state,
  fetched,
  node,
  parent,
  server_data_promise,
  state,
  resolve_opts,
  csr
}) {
  const server_data_node = await server_data_promise;
  const load = node?.universal?.load;
  if (!load) {
    return server_data_node?.data ?? null;
  }
  const result = await record_span({
    name: "sveltekit.load",
    attributes: {
      "sveltekit.load.node_id": node.universal_id || "unknown",
      "sveltekit.load.node_type": get_node_type(node.universal_id),
      "http.route": event.route.id || "unknown"
    },
    fn: /* @__PURE__ */ __name(async (current2) => {
      const traced_event = merge_tracing(event, current2);
      return await with_request_store(
        { event: traced_event, state: event_state },
        () => load.call(null, {
          url: event.url,
          params: event.params,
          data: server_data_node?.data ?? null,
          route: event.route,
          fetch: create_universal_fetch(event, state, fetched, csr, resolve_opts),
          setHeaders: event.setHeaders,
          depends: /* @__PURE__ */ __name(() => {
          }, "depends"),
          parent,
          untrack: /* @__PURE__ */ __name((fn) => fn(), "untrack"),
          tracing: traced_event.tracing
        })
      );
    }, "fn")
  });
  return result ?? null;
}
__name(load_data, "load_data");
function create_universal_fetch(event, state, fetched, csr, resolve_opts) {
  const universal_fetch = /* @__PURE__ */ __name(async (input, init2) => {
    const cloned_body = input instanceof Request && input.body ? input.clone().body : null;
    const cloned_headers = input instanceof Request && [...input.headers].length ? new Headers(input.headers) : init2?.headers;
    let response = await event.fetch(input, init2);
    const url = new URL(input instanceof Request ? input.url : input, event.url);
    const same_origin = url.origin === event.url.origin;
    let dependency;
    if (same_origin) {
      if (state.prerendering) {
        dependency = { response, body: null };
        state.prerendering.dependencies.set(url.pathname, dependency);
      }
    } else if (url.protocol === "https:" || url.protocol === "http:") {
      const mode = input instanceof Request ? input.mode : init2?.mode ?? "cors";
      if (mode === "no-cors") {
        response = new Response("", {
          status: response.status,
          statusText: response.statusText,
          headers: response.headers
        });
      } else {
        const acao = response.headers.get("access-control-allow-origin");
        if (!acao || acao !== event.url.origin && acao !== "*") {
          throw new Error(
            `CORS error: ${acao ? "Incorrect" : "No"} 'Access-Control-Allow-Origin' header is present on the requested resource`
          );
        }
      }
    }
    let teed_body;
    const proxy = new Proxy(response, {
      get(response2, key2, receiver) {
        async function push_fetched(body2, is_b64) {
          const status_number = Number(response2.status);
          if (isNaN(status_number)) {
            throw new Error(
              `response.status is not a number. value: "${response2.status}" type: ${typeof response2.status}`
            );
          }
          fetched.push({
            url: same_origin ? url.href.slice(event.url.origin.length) : url.href,
            method: event.request.method,
            request_body: (
              /** @type {string | ArrayBufferView | undefined} */
              input instanceof Request && cloned_body ? await stream_to_string(cloned_body) : init2?.body
            ),
            request_headers: cloned_headers,
            response_body: body2,
            response: response2,
            is_b64
          });
        }
        __name(push_fetched, "push_fetched");
        if (key2 === "body") {
          if (response2.body === null) {
            return null;
          }
          if (teed_body) {
            return teed_body;
          }
          const [a, b] = response2.body.tee();
          void (async () => {
            let result = new Uint8Array();
            for await (const chunk of a) {
              const combined = new Uint8Array(result.length + chunk.length);
              combined.set(result, 0);
              combined.set(chunk, result.length);
              result = combined;
            }
            if (dependency) {
              dependency.body = new Uint8Array(result);
            }
            void push_fetched(base64_encode(result), true);
          })();
          return teed_body = b;
        }
        if (key2 === "arrayBuffer") {
          return async () => {
            const buffer = await response2.arrayBuffer();
            const bytes = new Uint8Array(buffer);
            if (dependency) {
              dependency.body = bytes;
            }
            if (buffer instanceof ArrayBuffer) {
              await push_fetched(base64_encode(bytes), true);
            }
            return buffer;
          };
        }
        async function text2() {
          const body2 = await response2.text();
          if (body2 === "" && NULL_BODY_STATUS.includes(response2.status)) {
            await push_fetched(void 0, false);
            return void 0;
          }
          if (!body2 || typeof body2 === "string") {
            await push_fetched(body2, false);
          }
          if (dependency) {
            dependency.body = body2;
          }
          return body2;
        }
        __name(text2, "text2");
        if (key2 === "text") {
          return text2;
        }
        if (key2 === "json") {
          return async () => {
            const body2 = await text2();
            return body2 ? JSON.parse(body2) : void 0;
          };
        }
        const value = Reflect.get(response2, key2, response2);
        if (value instanceof Function) {
          return Object.defineProperties(
            /**
             * @this {any}
             */
            function() {
              return Reflect.apply(value, this === receiver ? response2 : this, arguments);
            },
            {
              name: { value: value.name },
              length: { value: value.length }
            }
          );
        }
        return value;
      }
    });
    if (csr) {
      const get = response.headers.get;
      response.headers.get = (key2) => {
        const lower = key2.toLowerCase();
        const value = get.call(response.headers, lower);
        if (value && !lower.startsWith("x-sveltekit-")) {
          const included = resolve_opts.filterSerializedResponseHeaders(lower, value);
          if (!included) {
            throw new Error(
              `Failed to get response header "${lower}" \u2014 it must be included by the \`filterSerializedResponseHeaders\` option: https://svelte.dev/docs/kit/hooks#Server-hooks-handle (at ${event.route.id})`
            );
          }
        }
        return value;
      };
    }
    return proxy;
  }, "universal_fetch");
  return (input, init2) => {
    const response = universal_fetch(input, init2);
    response.catch(() => {
    });
    return response;
  };
}
__name(create_universal_fetch, "create_universal_fetch");
async function stream_to_string(stream) {
  let result = "";
  const reader = stream.getReader();
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    result += text_decoder2.decode(value);
  }
  return result;
}
__name(stream_to_string, "stream_to_string");
function hash(...values) {
  let hash2 = 5381;
  for (const value of values) {
    if (typeof value === "string") {
      let i = value.length;
      while (i) hash2 = hash2 * 33 ^ value.charCodeAt(--i);
    } else if (ArrayBuffer.isView(value)) {
      const buffer = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
      let i = buffer.length;
      while (i) hash2 = hash2 * 33 ^ buffer[--i];
    } else {
      throw new TypeError("value must be a string or TypedArray");
    }
  }
  return (hash2 >>> 0).toString(36);
}
__name(hash, "hash");
var replacements = {
  "<": "\\u003C",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029"
};
var pattern = new RegExp(`[${Object.keys(replacements).join("")}]`, "g");
function serialize_data(fetched, filter, prerendering = false) {
  const headers2 = {};
  let cache_control = null;
  let age = null;
  let varyAny = false;
  for (const [key2, value] of fetched.response.headers) {
    if (filter(key2, value)) {
      headers2[key2] = value;
    }
    if (key2 === "cache-control") cache_control = value;
    else if (key2 === "age") age = value;
    else if (key2 === "vary" && value.trim() === "*") varyAny = true;
  }
  const payload = {
    status: fetched.response.status,
    statusText: fetched.response.statusText,
    headers: headers2,
    body: fetched.response_body
  };
  const safe_payload = JSON.stringify(payload).replace(pattern, (match) => replacements[match]);
  const attrs = [
    'type="application/json"',
    "data-sveltekit-fetched",
    `data-url="${escape_html(fetched.url, true)}"`
  ];
  if (fetched.is_b64) {
    attrs.push("data-b64");
  }
  if (fetched.request_headers || fetched.request_body) {
    const values = [];
    if (fetched.request_headers) {
      values.push([...new Headers(fetched.request_headers)].join(","));
    }
    if (fetched.request_body) {
      values.push(fetched.request_body);
    }
    attrs.push(`data-hash="${hash(...values)}"`);
  }
  if (!prerendering && fetched.method === "GET" && cache_control && !varyAny) {
    const match = /s-maxage=(\d+)/g.exec(cache_control) ?? /max-age=(\d+)/g.exec(cache_control);
    if (match) {
      const ttl = +match[1] - +(age ?? "0");
      attrs.push(`data-ttl="${ttl}"`);
    }
  }
  return `<script ${attrs.join(" ")}>${safe_payload}<\/script>`;
}
__name(serialize_data, "serialize_data");
var s = JSON.stringify;
function sha256(data) {
  if (!key[0]) precompute();
  const out = init.slice(0);
  const array2 = encode(data);
  for (let i = 0; i < array2.length; i += 16) {
    const w = array2.subarray(i, i + 16);
    let tmp;
    let a;
    let b;
    let out0 = out[0];
    let out1 = out[1];
    let out2 = out[2];
    let out3 = out[3];
    let out4 = out[4];
    let out5 = out[5];
    let out6 = out[6];
    let out7 = out[7];
    for (let i2 = 0; i2 < 64; i2++) {
      if (i2 < 16) {
        tmp = w[i2];
      } else {
        a = w[i2 + 1 & 15];
        b = w[i2 + 14 & 15];
        tmp = w[i2 & 15] = (a >>> 7 ^ a >>> 18 ^ a >>> 3 ^ a << 25 ^ a << 14) + (b >>> 17 ^ b >>> 19 ^ b >>> 10 ^ b << 15 ^ b << 13) + w[i2 & 15] + w[i2 + 9 & 15] | 0;
      }
      tmp = tmp + out7 + (out4 >>> 6 ^ out4 >>> 11 ^ out4 >>> 25 ^ out4 << 26 ^ out4 << 21 ^ out4 << 7) + (out6 ^ out4 & (out5 ^ out6)) + key[i2];
      out7 = out6;
      out6 = out5;
      out5 = out4;
      out4 = out3 + tmp | 0;
      out3 = out2;
      out2 = out1;
      out1 = out0;
      out0 = tmp + (out1 & out2 ^ out3 & (out1 ^ out2)) + (out1 >>> 2 ^ out1 >>> 13 ^ out1 >>> 22 ^ out1 << 30 ^ out1 << 19 ^ out1 << 10) | 0;
    }
    out[0] = out[0] + out0 | 0;
    out[1] = out[1] + out1 | 0;
    out[2] = out[2] + out2 | 0;
    out[3] = out[3] + out3 | 0;
    out[4] = out[4] + out4 | 0;
    out[5] = out[5] + out5 | 0;
    out[6] = out[6] + out6 | 0;
    out[7] = out[7] + out7 | 0;
  }
  const bytes = new Uint8Array(out.buffer);
  reverse_endianness(bytes);
  return btoa(String.fromCharCode(...bytes));
}
__name(sha256, "sha256");
var init = new Uint32Array(8);
var key = new Uint32Array(64);
function precompute() {
  function frac(x) {
    return (x - Math.floor(x)) * 4294967296;
  }
  __name(frac, "frac");
  let prime = 2;
  for (let i = 0; i < 64; prime++) {
    let is_prime = true;
    for (let factor = 2; factor * factor <= prime; factor++) {
      if (prime % factor === 0) {
        is_prime = false;
        break;
      }
    }
    if (is_prime) {
      if (i < 8) {
        init[i] = frac(prime ** (1 / 2));
      }
      key[i] = frac(prime ** (1 / 3));
      i++;
    }
  }
}
__name(precompute, "precompute");
function reverse_endianness(bytes) {
  for (let i = 0; i < bytes.length; i += 4) {
    const a = bytes[i + 0];
    const b = bytes[i + 1];
    const c2 = bytes[i + 2];
    const d = bytes[i + 3];
    bytes[i + 0] = d;
    bytes[i + 1] = c2;
    bytes[i + 2] = b;
    bytes[i + 3] = a;
  }
}
__name(reverse_endianness, "reverse_endianness");
function encode(str) {
  const encoded = text_encoder2.encode(str);
  const length = encoded.length * 8;
  const size = 512 * Math.ceil((length + 65) / 512);
  const bytes = new Uint8Array(size / 8);
  bytes.set(encoded);
  bytes[encoded.length] = 128;
  reverse_endianness(bytes);
  const words = new Uint32Array(bytes.buffer);
  words[words.length - 2] = Math.floor(length / 4294967296);
  words[words.length - 1] = length;
  return words;
}
__name(encode, "encode");
var array = new Uint8Array(16);
function generate_nonce() {
  crypto.getRandomValues(array);
  return btoa(String.fromCharCode(...array));
}
__name(generate_nonce, "generate_nonce");
var quoted = /* @__PURE__ */ new Set([
  "self",
  "unsafe-eval",
  "unsafe-hashes",
  "unsafe-inline",
  "none",
  "strict-dynamic",
  "report-sample",
  "wasm-unsafe-eval",
  "script"
]);
var crypto_pattern = /^(nonce|sha\d\d\d)-/;
var BaseProvider = class {
  static {
    __name(this, "BaseProvider");
  }
  /** @type {boolean} */
  #use_hashes;
  /** @type {boolean} */
  #script_needs_csp;
  /** @type {boolean} */
  #script_src_needs_csp;
  /** @type {boolean} */
  #script_src_elem_needs_csp;
  /** @type {boolean} */
  #style_needs_csp;
  /** @type {boolean} */
  #style_src_needs_csp;
  /** @type {boolean} */
  #style_src_attr_needs_csp;
  /** @type {boolean} */
  #style_src_elem_needs_csp;
  /** @type {import('types').CspDirectives} */
  #directives;
  /** @type {Set<import('types').Csp.Source>} */
  #script_src;
  /** @type {Set<import('types').Csp.Source>} */
  #script_src_elem;
  /** @type {Set<import('types').Csp.Source>} */
  #style_src;
  /** @type {Set<import('types').Csp.Source>} */
  #style_src_attr;
  /** @type {Set<import('types').Csp.Source>} */
  #style_src_elem;
  /** @type {boolean} */
  script_needs_nonce;
  /** @type {boolean} */
  style_needs_nonce;
  /** @type {boolean} */
  script_needs_hash;
  /** @type {string} */
  #nonce;
  /**
   * @param {boolean} use_hashes
   * @param {import('types').CspDirectives} directives
   * @param {string} nonce
   */
  constructor(use_hashes, directives, nonce) {
    this.#use_hashes = use_hashes;
    this.#directives = directives;
    const d = this.#directives;
    this.#script_src = /* @__PURE__ */ new Set();
    this.#script_src_elem = /* @__PURE__ */ new Set();
    this.#style_src = /* @__PURE__ */ new Set();
    this.#style_src_attr = /* @__PURE__ */ new Set();
    this.#style_src_elem = /* @__PURE__ */ new Set();
    const effective_script_src = d["script-src"] || d["default-src"];
    const script_src_elem = d["script-src-elem"];
    const effective_style_src = d["style-src"] || d["default-src"];
    const style_src_attr = d["style-src-attr"];
    const style_src_elem = d["style-src-elem"];
    const style_needs_csp = /* @__PURE__ */ __name((directive) => !!directive && !directive.some((value) => value === "unsafe-inline"), "style_needs_csp");
    const script_needs_csp = /* @__PURE__ */ __name((directive) => !!directive && (!directive.some((value) => value === "unsafe-inline") || directive.some((value) => value === "strict-dynamic")), "script_needs_csp");
    this.#script_src_needs_csp = script_needs_csp(effective_script_src);
    this.#script_src_elem_needs_csp = script_needs_csp(script_src_elem);
    this.#style_src_needs_csp = style_needs_csp(effective_style_src);
    this.#style_src_attr_needs_csp = style_needs_csp(style_src_attr);
    this.#style_src_elem_needs_csp = style_needs_csp(style_src_elem);
    this.#script_needs_csp = this.#script_src_needs_csp || this.#script_src_elem_needs_csp;
    this.#style_needs_csp = this.#style_src_needs_csp || this.#style_src_attr_needs_csp || this.#style_src_elem_needs_csp;
    this.script_needs_nonce = this.#script_needs_csp && !this.#use_hashes;
    this.style_needs_nonce = this.#style_needs_csp && !this.#use_hashes;
    this.script_needs_hash = this.#script_needs_csp && this.#use_hashes;
    this.#nonce = nonce;
  }
  /** @param {string} content */
  add_script(content) {
    if (!this.#script_needs_csp) return;
    const source = this.#use_hashes ? `sha256-${sha256(content)}` : `nonce-${this.#nonce}`;
    if (this.#script_src_needs_csp) {
      this.#script_src.add(source);
    }
    if (this.#script_src_elem_needs_csp) {
      this.#script_src_elem.add(source);
    }
  }
  /** @param {`sha256-${string}`[]} hashes */
  add_script_hashes(hashes) {
    for (const hash2 of hashes) {
      if (this.#script_src_needs_csp) {
        this.#script_src.add(hash2);
      }
      if (this.#script_src_elem_needs_csp) {
        this.#script_src_elem.add(hash2);
      }
    }
  }
  /** @param {string} content */
  add_style(content) {
    if (!this.#style_needs_csp) return;
    const source = this.#use_hashes ? `sha256-${sha256(content)}` : `nonce-${this.#nonce}`;
    if (this.#style_src_needs_csp) {
      this.#style_src.add(source);
    }
    if (this.#style_src_attr_needs_csp) {
      this.#style_src_attr.add(source);
    }
    if (this.#style_src_elem_needs_csp) {
      const sha256_empty_comment_hash = "sha256-9OlNO0DNEeaVzHL4RZwCLsBHA8WBQ8toBp/4F5XV2nc=";
      const d = this.#directives;
      if (d["style-src-elem"] && !d["style-src-elem"].includes(sha256_empty_comment_hash) && !this.#style_src_elem.has(sha256_empty_comment_hash)) {
        this.#style_src_elem.add(sha256_empty_comment_hash);
      }
      if (source !== sha256_empty_comment_hash) {
        this.#style_src_elem.add(source);
      }
    }
  }
  /**
   * @param {boolean} [is_meta]
   */
  get_header(is_meta = false) {
    const header = [];
    const directives = { ...this.#directives };
    if (this.#style_src.size > 0) {
      directives["style-src"] = [
        ...directives["style-src"] || directives["default-src"] || [],
        ...this.#style_src
      ];
    }
    if (this.#style_src_attr.size > 0) {
      directives["style-src-attr"] = [
        ...directives["style-src-attr"] || [],
        ...this.#style_src_attr
      ];
    }
    if (this.#style_src_elem.size > 0) {
      directives["style-src-elem"] = [
        ...directives["style-src-elem"] || [],
        ...this.#style_src_elem
      ];
    }
    if (this.#script_src.size > 0) {
      directives["script-src"] = [
        ...directives["script-src"] || directives["default-src"] || [],
        ...this.#script_src
      ];
    }
    if (this.#script_src_elem.size > 0) {
      directives["script-src-elem"] = [
        ...directives["script-src-elem"] || [],
        ...this.#script_src_elem
      ];
    }
    for (const key2 in directives) {
      if (is_meta && (key2 === "frame-ancestors" || key2 === "report-uri" || key2 === "sandbox")) {
        continue;
      }
      const value = (
        /** @type {string[] | true} */
        directives[key2]
      );
      if (!value) continue;
      const directive = [key2];
      if (Array.isArray(value)) {
        value.forEach((value2) => {
          if (quoted.has(value2) || crypto_pattern.test(value2)) {
            directive.push(`'${value2}'`);
          } else {
            directive.push(value2);
          }
        });
      }
      header.push(directive.join(" "));
    }
    return header.join("; ");
  }
};
var CspProvider = class extends BaseProvider {
  static {
    __name(this, "CspProvider");
  }
  get_meta() {
    const content = this.get_header(true);
    if (!content) {
      return;
    }
    return `<meta http-equiv="content-security-policy" content="${escape_html(content, true)}">`;
  }
};
var CspReportOnlyProvider = class extends BaseProvider {
  static {
    __name(this, "CspReportOnlyProvider");
  }
  /**
   * @param {boolean} use_hashes
   * @param {import('types').CspDirectives} directives
   * @param {string} nonce
   */
  constructor(use_hashes, directives, nonce) {
    super(use_hashes, directives, nonce);
    if (Object.values(directives).filter((v) => !!v).length > 0) {
      const has_report_to = directives["report-to"]?.length ?? 0 > 0;
      const has_report_uri = directives["report-uri"]?.length ?? 0 > 0;
      if (!has_report_to && !has_report_uri) {
        throw Error(
          "`content-security-policy-report-only` must be specified with either the `report-to` or `report-uri` directives, or both"
        );
      }
    }
  }
};
var Csp = class {
  static {
    __name(this, "Csp");
  }
  /** @readonly */
  nonce = generate_nonce();
  /** @type {CspProvider} */
  csp_provider;
  /** @type {CspReportOnlyProvider} */
  report_only_provider;
  /**
   * @param {import('./types.js').CspConfig} config
   * @param {import('./types.js').CspOpts} opts
   */
  constructor({ mode, directives, reportOnly }, { prerender }) {
    const use_hashes = mode === "hash" || mode === "auto" && prerender;
    this.csp_provider = new CspProvider(use_hashes, directives, this.nonce);
    this.report_only_provider = new CspReportOnlyProvider(use_hashes, reportOnly, this.nonce);
  }
  get script_needs_hash() {
    return this.csp_provider.script_needs_hash || this.report_only_provider.script_needs_hash;
  }
  get script_needs_nonce() {
    return this.csp_provider.script_needs_nonce || this.report_only_provider.script_needs_nonce;
  }
  get style_needs_nonce() {
    return this.csp_provider.style_needs_nonce || this.report_only_provider.style_needs_nonce;
  }
  /** @param {string} content */
  add_script(content) {
    this.csp_provider.add_script(content);
    this.report_only_provider.add_script(content);
  }
  /** @param {`sha256-${string}`[]} hashes */
  add_script_hashes(hashes) {
    this.csp_provider.add_script_hashes(hashes);
    this.report_only_provider.add_script_hashes(hashes);
  }
  /** @param {string} content */
  add_style(content) {
    this.csp_provider.add_style(content);
    this.report_only_provider.add_style(content);
  }
};
function exec(match, params, matchers) {
  const result = {};
  const values = match.slice(1);
  const values_needing_match = values.filter((value) => value !== void 0);
  let buffered = 0;
  for (let i = 0; i < params.length; i += 1) {
    const param = params[i];
    let value = values[i - buffered];
    if (param.chained && param.rest && buffered) {
      value = values.slice(i - buffered, i + 1).filter((s22) => s22).join("/");
      buffered = 0;
    }
    if (value === void 0) {
      if (param.rest) {
        value = "";
      } else {
        continue;
      }
    }
    if (!param.matcher || matchers[param.matcher](value)) {
      result[param.name] = value;
      const next_param = params[i + 1];
      const next_value = values[i + 1];
      if (next_param && !next_param.rest && next_param.optional && next_value && param.chained) {
        buffered = 0;
      }
      if (!next_param && !next_value && Object.keys(result).length === values_needing_match.length) {
        buffered = 0;
      }
      continue;
    }
    if (param.optional && param.chained) {
      buffered++;
      continue;
    }
    return;
  }
  if (buffered) return;
  return result;
}
__name(exec, "exec");
function find_route(path, routes, matchers) {
  for (const route of routes) {
    const match = route.pattern.exec(path);
    if (!match) continue;
    const matched = exec(match, route.params, matchers);
    if (matched) {
      return {
        route,
        params: decode_params(matched)
      };
    }
  }
  return null;
}
__name(find_route, "find_route");
function generate_route_object(route, url, manifest2) {
  const { errors, layouts, leaf } = route;
  const nodes = [...errors, ...layouts.map((l) => l?.[1]), leaf[1]].filter((n2) => typeof n2 === "number").map((n2) => `'${n2}': () => ${create_client_import(manifest2._.client.nodes?.[n2], url)}`).join(",\n		");
  return [
    `{
	id: ${s(route.id)}`,
    `errors: ${s(route.errors)}`,
    `layouts: ${s(route.layouts)}`,
    `leaf: ${s(route.leaf)}`,
    `nodes: {
		${nodes}
	}
}`
  ].join(",\n	");
}
__name(generate_route_object, "generate_route_object");
function create_client_import(import_path, url) {
  if (!import_path) return "Promise.resolve({})";
  if (import_path[0] === "/") {
    return `import('${import_path}')`;
  }
  if (assets !== "") {
    return `import('${assets}/${import_path}')`;
  }
  let path = get_relative_path(url.pathname, `${base}/${import_path}`);
  if (path[0] !== ".") path = `./${path}`;
  return `import('${path}')`;
}
__name(create_client_import, "create_client_import");
async function resolve_route(resolved_path, url, manifest2) {
  if (!manifest2._.client.routes) {
    return text("Server-side route resolution disabled", { status: 400 });
  }
  const matchers = await manifest2._.matchers();
  const result = find_route(resolved_path, manifest2._.client.routes, matchers);
  return create_server_routing_response(result?.route ?? null, result?.params ?? {}, url, manifest2).response;
}
__name(resolve_route, "resolve_route");
function create_server_routing_response(route, params, url, manifest2) {
  const headers2 = new Headers({
    "content-type": "application/javascript; charset=utf-8"
  });
  if (route) {
    const csr_route = generate_route_object(route, url, manifest2);
    const body2 = `${create_css_import(route, url, manifest2)}
export const route = ${csr_route}; export const params = ${JSON.stringify(params)};`;
    return { response: text(body2, { headers: headers2 }), body: body2 };
  } else {
    return { response: text("", { headers: headers2 }), body: "" };
  }
}
__name(create_server_routing_response, "create_server_routing_response");
function create_css_import(route, url, manifest2) {
  const { errors, layouts, leaf } = route;
  let css2 = "";
  for (const node of [...errors, ...layouts.map((l) => l?.[1]), leaf[1]]) {
    if (typeof node !== "number") continue;
    const node_css = manifest2._.client.css?.[node];
    for (const css_path of node_css ?? []) {
      css2 += `'${assets || base}/${css_path}',`;
    }
  }
  if (!css2) return "";
  return `${create_client_import(
    /** @type {string} */
    manifest2._.client.start,
    url
  )}.then(x => x.load_css([${css2}]));`;
}
__name(create_css_import, "create_css_import");
var updated = {
  ...readable(false),
  check: /* @__PURE__ */ __name(() => false, "check")
};
async function render_response({
  branch,
  fetched,
  options: options2,
  manifest: manifest2,
  state,
  page_config,
  status,
  error: error2 = null,
  event,
  event_state,
  resolve_opts,
  action_result,
  data_serializer,
  error_components
}) {
  if (state.prerendering) {
    if (options2.csp.mode === "nonce") {
      throw new Error('Cannot use prerendering if config.kit.csp.mode === "nonce"');
    }
    if (options2.app_template_contains_nonce) {
      throw new Error("Cannot use prerendering if page template contains %sveltekit.nonce%");
    }
  }
  const { client } = manifest2._;
  const modulepreloads = new Set(client.imports);
  const stylesheets4 = new Set(client.stylesheets);
  const fonts4 = new Set(client.fonts);
  const link_headers = /* @__PURE__ */ new Set();
  const inline_styles = /* @__PURE__ */ new Map();
  let rendered;
  const form_value = action_result?.type === "success" || action_result?.type === "failure" ? action_result.data ?? null : null;
  let base$1 = base;
  let assets$1 = assets;
  let base_expression = s(base);
  const csp = new Csp(options2.csp, {
    prerender: !!state.prerendering
  });
  {
    if (!state.prerendering?.fallback) {
      const segments = event.url.pathname.slice(base.length).split("/").slice(2);
      base$1 = segments.map(() => "..").join("/") || ".";
      base_expression = `new URL(${s(base$1)}, location).pathname.slice(0, -1)`;
      if (!assets || assets[0] === "/" && assets !== SVELTE_KIT_ASSETS) {
        assets$1 = base$1;
      }
    } else if (options2.hash_routing) {
      base_expression = "new URL('.', location).pathname.slice(0, -1)";
    }
  }
  if (page_config.ssr) {
    const props = {
      stores: {
        page: writable(null),
        navigating: writable(null),
        updated
      },
      constructors: await Promise.all(
        branch.map(({ node }) => {
          if (!node.component) {
            throw new Error(`Missing +page.svelte component for route ${event.route.id}`);
          }
          return node.component();
        })
      ),
      form: form_value
    };
    if (error_components) {
      if (error2) {
        props.error = error2;
      }
      props.errors = error_components;
    }
    let data2 = {};
    for (let i = 0; i < branch.length; i += 1) {
      data2 = { ...data2, ...branch[i].data };
      props[`data_${i}`] = data2;
    }
    props.page = {
      error: error2,
      params: (
        /** @type {Record<string, any>} */
        event.params
      ),
      route: event.route,
      status,
      url: event.url,
      data: data2,
      form: form_value,
      state: {}
    };
    const render_opts = {
      context: /* @__PURE__ */ new Map([
        [
          "__request__",
          {
            page: props.page
          }
        ]
      ]),
      csp: csp.script_needs_nonce ? { nonce: csp.nonce } : { hash: csp.script_needs_hash },
      transformError: error_components ? (
        /** @param {unknown} e */
        (async (e3) => {
          const transformed2 = await handle_error_and_jsonify(event, event_state, options2, e3);
          props.page.error = props.error = error2 = transformed2;
          props.page.status = status = get_status(e3);
          return transformed2;
        })
      ) : void 0
    };
    const fetch2 = globalThis.fetch;
    try {
      if (browser) ;
      event_state.allows_commands = false;
      rendered = await with_request_store({ event, state: event_state }, async () => {
        if (relative) override({ base: base$1, assets: assets$1 });
        const maybe_promise = options2.root.render(props, render_opts);
        const rendered2 = options2.async && "then" in maybe_promise ? (
          /** @type {ReturnType<typeof options.root.render> & Promise<any>} */
          maybe_promise.then((r3) => r3)
        ) : maybe_promise;
        if (options2.async) {
          reset();
        }
        const { head: head2, html: html2, css: css2, hashes } = (
          /** @type {ReturnType<typeof options.root.render>} */
          options2.async ? await rendered2 : rendered2
        );
        if (hashes) {
          csp.add_script_hashes(hashes.script);
        }
        return { head: head2, html: html2, css: css2, hashes };
      });
    } finally {
      reset();
    }
    for (const { node } of branch) {
      for (const url of node.imports) modulepreloads.add(url);
      for (const url of node.stylesheets) stylesheets4.add(url);
      for (const url of node.fonts) fonts4.add(url);
      if (node.inline_styles && !client.inline) {
        Object.entries(await node.inline_styles()).forEach(([filename, css2]) => {
          if (typeof css2 === "string") {
            inline_styles.set(filename, css2);
            return;
          }
          inline_styles.set(filename, css2(`${assets$1}/${app_dir}/immutable/assets`, assets$1));
        });
      }
    }
  } else {
    rendered = { head: "", html: "", css: { code: "", map: null }, hashes: { script: [] } };
  }
  const head = new Head(rendered.head, !!state.prerendering);
  let body2 = rendered.html;
  const prefixed = /* @__PURE__ */ __name((path) => {
    if (path.startsWith("/")) {
      return base + path;
    }
    return `${assets$1}/${path}`;
  }, "prefixed");
  const style = client.inline ? client.inline?.style : Array.from(inline_styles.values()).join("\n");
  if (style) {
    const attributes = [];
    if (csp.style_needs_nonce) attributes.push(`nonce="${csp.nonce}"`);
    csp.add_style(style);
    head.add_style(style, attributes);
  }
  for (const dep of stylesheets4) {
    const path = prefixed(dep);
    const attributes = ['rel="stylesheet"'];
    if (inline_styles.has(dep)) {
      attributes.push("disabled", 'media="(max-width: 0)"');
    } else {
      if (resolve_opts.preload({ type: "css", path })) {
        link_headers.add(`<${encodeURI(path)}>; rel="preload"; as="style"; nopush`);
      }
    }
    head.add_stylesheet(path, attributes);
  }
  for (const dep of fonts4) {
    const path = prefixed(dep);
    if (resolve_opts.preload({ type: "font", path })) {
      const ext = dep.slice(dep.lastIndexOf(".") + 1);
      head.add_link_tag(path, ['rel="preload"', 'as="font"', `type="font/${ext}"`, "crossorigin"]);
      link_headers.add(
        `<${encodeURI(path)}>; rel="preload"; as="font"; type="font/${ext}"; crossorigin; nopush`
      );
    }
  }
  const global = get_global_name(options2);
  const { data, chunks } = data_serializer.get_data(csp);
  if (page_config.ssr && page_config.csr) {
    body2 += `
			${fetched.map(
      (item) => serialize_data(item, resolve_opts.filterSerializedResponseHeaders, !!state.prerendering)
    ).join("\n			")}`;
  }
  if (page_config.csr) {
    const route = manifest2._.client.routes?.find((r3) => r3.id === event.route.id) ?? null;
    if (client.uses_env_dynamic_public && state.prerendering) {
      modulepreloads.add(`${app_dir}/env.js`);
    }
    if (!client.inline) {
      const included_modulepreloads = Array.from(modulepreloads, (dep) => prefixed(dep)).filter(
        (path) => resolve_opts.preload({ type: "js", path })
      );
      for (const path of included_modulepreloads) {
        link_headers.add(`<${encodeURI(path)}>; rel="modulepreload"; nopush`);
        if (options2.preload_strategy !== "modulepreload") {
          head.add_script_preload(path);
        } else {
          head.add_link_tag(path, ['rel="modulepreload"']);
        }
      }
    }
    if (manifest2._.client.routes && state.prerendering && !state.prerendering.fallback) {
      const pathname = add_resolution_suffix2(event.url.pathname);
      state.prerendering.dependencies.set(
        pathname,
        create_server_routing_response(route, event.params, new URL(pathname, event.url), manifest2)
      );
    }
    const blocks = [];
    const load_env_eagerly = client.uses_env_dynamic_public && state.prerendering;
    const properties = [`base: ${base_expression}`];
    if (assets) {
      properties.push(`assets: ${s(assets)}`);
    }
    if (client.uses_env_dynamic_public) {
      properties.push(`env: ${load_env_eagerly ? "null" : s(public_env)}`);
    }
    if (chunks) {
      blocks.push("const deferred = new Map();");
      properties.push(`defer: (id) => new Promise((fulfil, reject) => {
							deferred.set(id, { fulfil, reject });
						})`);
      let app_declaration = "";
      if (Object.keys(options2.hooks.transport).length > 0) {
        if (client.inline) {
          app_declaration = `const app = __sveltekit_${options2.version_hash}.app.app;`;
        } else if (client.app) {
          app_declaration = `const app = await import(${s(prefixed(client.app))});`;
        } else {
          app_declaration = `const { app } = await import(${s(prefixed(client.start))});`;
        }
      }
      const prelude = app_declaration ? `${app_declaration}
							const [data, error] = fn(app);` : `const [data, error] = fn();`;
      properties.push(`resolve: async (id, fn) => {
							${prelude}

							const try_to_resolve = () => {
								if (!deferred.has(id)) {
									setTimeout(try_to_resolve, 0);
									return;
								}
								const { fulfil, reject } = deferred.get(id);
								deferred.delete(id);
								if (error) reject(error);
								else fulfil(data);
							}
							try_to_resolve();
						}`);
    }
    blocks.push(`${global} = {
						${properties.join(",\n						")}
					};`);
    const args = ["element"];
    blocks.push("const element = document.currentScript.parentElement;");
    if (page_config.ssr) {
      const serialized = { form: "null", error: "null" };
      if (form_value) {
        serialized.form = uneval_action_response(
          form_value,
          /** @type {string} */
          event.route.id,
          options2.hooks.transport
        );
      }
      if (error2) {
        serialized.error = uneval(error2);
      }
      const hydrate = [
        `node_ids: [${branch.map(({ node }) => node.index).join(", ")}]`,
        `data: ${data}`,
        `form: ${serialized.form}`,
        `error: ${serialized.error}`
      ];
      if (status !== 200) {
        hydrate.push(`status: ${status}`);
      }
      if (manifest2._.client.routes) {
        if (route) {
          const stringified = generate_route_object(route, event.url, manifest2).replaceAll(
            "\n",
            "\n							"
          );
          hydrate.push(`params: ${uneval(event.params)}`, `server_route: ${stringified}`);
        }
      } else if (options2.embedded) {
        hydrate.push(`params: ${uneval(event.params)}`, `route: ${s(event.route)}`);
      }
      const indent = "	".repeat(load_env_eagerly ? 7 : 6);
      args.push(`{
${indent}	${hydrate.join(`,
${indent}	`)}
${indent}}`);
    }
    const { remote_data: remote_cache } = event_state;
    let serialized_remote_data = "";
    if (remote_cache) {
      const remote = {};
      for (const [info, cache] of remote_cache) {
        if (!info.id) continue;
        for (const key2 in cache) {
          const remote_key = create_remote_key(info.id, key2);
          if (event_state.refreshes?.[remote_key] !== void 0) {
            remote[remote_key] = await cache[key2];
          } else {
            const result = await Promise.race([
              Promise.resolve(cache[key2]).then(
                (v) => (
                  /** @type {const} */
                  { settled: true, value: v }
                ),
                (e3) => (
                  /** @type {const} */
                  { settled: true, error: e3 }
                )
              ),
              new Promise((resolve2) => {
                queueMicrotask(() => resolve2(
                  /** @type {const} */
                  { settled: false }
                ));
              })
            ]);
            if (result.settled) {
              if ("error" in result) throw result.error;
              remote[remote_key] = result.value;
            }
          }
        }
      }
      const replacer = /* @__PURE__ */ __name((thing) => {
        for (const key2 in options2.hooks.transport) {
          const encoded = options2.hooks.transport[key2].encode(thing);
          if (encoded) {
            return `app.decode('${key2}', ${uneval(encoded, replacer)})`;
          }
        }
      }, "replacer");
      serialized_remote_data = `${global}.data = ${uneval(remote, replacer)};

						`;
    }
    const boot = client.inline ? `${client.inline.script}

					${serialized_remote_data}${global}.app.start(${args.join(", ")});` : client.app ? `Promise.all([
						import(${s(prefixed(client.start))}),
						import(${s(prefixed(client.app))})
					]).then(([kit, app]) => {
						${serialized_remote_data}kit.start(app, ${args.join(", ")});
					});` : `import(${s(prefixed(client.start))}).then((app) => {
						${serialized_remote_data}app.start(${args.join(", ")})
					});`;
    if (load_env_eagerly) {
      blocks.push(`import(${s(`${base$1}/${app_dir}/env.js`)}).then(({ env }) => {
						${global}.env = env;

						${boot.replace(/\n/g, "\n	")}
					});`);
    } else {
      blocks.push(boot);
    }
    if (options2.service_worker) {
      let opts = "";
      if (options2.service_worker_options != null) {
        const service_worker_options = { ...options2.service_worker_options };
        opts = `, ${s(service_worker_options)}`;
      }
      blocks.push(`if ('serviceWorker' in navigator) {
						addEventListener('load', function () {
							navigator.serviceWorker.register('${prefixed("service-worker.js")}'${opts});
						});
					}`);
    }
    const init_app = `
				{
					${blocks.join("\n\n					")}
				}
			`;
    csp.add_script(init_app);
    body2 += `
			<script${csp.script_needs_nonce ? ` nonce="${csp.nonce}"` : ""}>${init_app}<\/script>
		`;
  }
  const headers2 = new Headers({
    "x-sveltekit-page": "true",
    "content-type": "text/html"
  });
  if (state.prerendering) {
    const csp_headers = csp.csp_provider.get_meta();
    if (csp_headers) {
      head.add_http_equiv(csp_headers);
    }
    if (state.prerendering.cache) {
      head.add_http_equiv(
        `<meta http-equiv="cache-control" content="${state.prerendering.cache}">`
      );
    }
  } else {
    const csp_header = csp.csp_provider.get_header();
    if (csp_header) {
      headers2.set("content-security-policy", csp_header);
    }
    const report_only_header = csp.report_only_provider.get_header();
    if (report_only_header) {
      headers2.set("content-security-policy-report-only", report_only_header);
    }
    if (link_headers.size) {
      headers2.set("link", Array.from(link_headers).join(", "));
    }
  }
  const html = options2.templates.app({
    head: head.build(),
    body: body2,
    assets: assets$1,
    nonce: (
      /** @type {string} */
      csp.nonce
    ),
    env: public_env
  });
  const transformed = await resolve_opts.transformPageChunk({
    html,
    done: true
  }) || "";
  if (!chunks) {
    headers2.set("etag", `"${hash(transformed)}"`);
  }
  return !chunks ? text(transformed, {
    status,
    headers: headers2
  }) : new Response(
    new ReadableStream({
      async start(controller) {
        controller.enqueue(text_encoder2.encode(transformed + "\n"));
        for await (const chunk of chunks) {
          if (chunk.length) controller.enqueue(text_encoder2.encode(chunk));
        }
        controller.close();
      },
      type: "bytes"
    }),
    {
      headers: headers2
    }
  );
}
__name(render_response, "render_response");
var Head = class {
  static {
    __name(this, "Head");
  }
  #rendered;
  #prerendering;
  /** @type {string[]} */
  #http_equiv = [];
  /** @type {string[]} */
  #link_tags = [];
  /** @type {string[]} */
  #script_preloads = [];
  /** @type {string[]} */
  #style_tags = [];
  /** @type {string[]} */
  #stylesheet_links = [];
  /**
   * @param {string} rendered
   * @param {boolean} prerendering
   */
  constructor(rendered, prerendering) {
    this.#rendered = rendered;
    this.#prerendering = prerendering;
  }
  build() {
    return [
      ...this.#http_equiv,
      ...this.#link_tags,
      ...this.#script_preloads,
      this.#rendered,
      ...this.#style_tags,
      ...this.#stylesheet_links
    ].join("\n		");
  }
  /**
   * @param {string} style
   * @param {string[]} attributes
   */
  add_style(style, attributes) {
    this.#style_tags.push(
      `<style${attributes.length ? " " + attributes.join(" ") : ""}>${style}</style>`
    );
  }
  /**
   * @param {string} href
   * @param {string[]} attributes
   */
  add_stylesheet(href, attributes) {
    this.#stylesheet_links.push(`<link href="${href}" ${attributes.join(" ")}>`);
  }
  /** @param {string} href */
  add_script_preload(href) {
    this.#script_preloads.push(
      `<link rel="preload" as="script" crossorigin="anonymous" href="${href}">`
    );
  }
  /**
   * @param {string} href
   * @param {string[]} attributes
   */
  add_link_tag(href, attributes) {
    if (!this.#prerendering) return;
    this.#link_tags.push(`<link href="${href}" ${attributes.join(" ")}>`);
  }
  /** @param {string} tag */
  add_http_equiv(tag) {
    if (!this.#prerendering) return;
    this.#http_equiv.push(tag);
  }
};
var PageNodes = class {
  static {
    __name(this, "PageNodes");
  }
  data;
  /**
   * @param {Array<import('types').SSRNode | undefined>} nodes
   */
  constructor(nodes) {
    this.data = nodes;
  }
  layouts() {
    return this.data.slice(0, -1);
  }
  page() {
    return this.data.at(-1);
  }
  validate() {
    for (const layout of this.layouts()) {
      if (layout) {
        validate_layout_server_exports(
          layout.server,
          /** @type {string} */
          layout.server_id
        );
        validate_layout_exports(
          layout.universal,
          /** @type {string} */
          layout.universal_id
        );
      }
    }
    const page2 = this.page();
    if (page2) {
      validate_page_server_exports(
        page2.server,
        /** @type {string} */
        page2.server_id
      );
      validate_page_exports(
        page2.universal,
        /** @type {string} */
        page2.universal_id
      );
    }
  }
  /**
   * @template {'prerender' | 'ssr' | 'csr' | 'trailingSlash'} Option
   * @param {Option} option
   * @returns {Value | undefined}
   */
  #get_option(option) {
    return this.data.reduce(
      (value, node) => {
        return node?.universal?.[option] ?? node?.server?.[option] ?? value;
      },
      /** @type {Value | undefined} */
      void 0
    );
  }
  csr() {
    return this.#get_option("csr") ?? true;
  }
  ssr() {
    return this.#get_option("ssr") ?? true;
  }
  prerender() {
    return this.#get_option("prerender") ?? false;
  }
  trailing_slash() {
    return this.#get_option("trailingSlash") ?? "never";
  }
  get_config() {
    let current2 = {};
    for (const node of this.data) {
      if (!node?.universal?.config && !node?.server?.config) continue;
      current2 = {
        ...current2,
        // TODO: should we override the server config value with the universal value similar to other page options?
        ...node?.universal?.config,
        ...node?.server?.config
      };
    }
    return Object.keys(current2).length ? current2 : void 0;
  }
  should_prerender_data() {
    return this.data.some(
      // prerender in case of trailingSlash because the client retrieves that value from the server
      (node) => node?.server?.load || node?.server?.trailingSlash !== void 0
    );
  }
};
async function respond_with_error({
  event,
  event_state,
  options: options2,
  manifest: manifest2,
  state,
  status,
  error: error2,
  resolve_opts
}) {
  if (event.request.headers.get("x-sveltekit-error")) {
    return static_error_page(
      options2,
      status,
      /** @type {Error} */
      error2.message
    );
  }
  const fetched = [];
  try {
    const branch = [];
    const default_layout = await manifest2._.nodes[0]();
    const nodes = new PageNodes([default_layout]);
    const ssr = nodes.ssr();
    const csr = nodes.csr();
    const data_serializer = server_data_serializer(event, event_state, options2);
    if (ssr) {
      state.error = true;
      const server_data_promise = load_server_data({
        event,
        event_state,
        state,
        node: default_layout,
        // eslint-disable-next-line @typescript-eslint/require-await
        parent: /* @__PURE__ */ __name(async () => ({}), "parent")
      });
      const server_data = await server_data_promise;
      data_serializer.add_node(0, server_data);
      const data = await load_data({
        event,
        event_state,
        fetched,
        node: default_layout,
        // eslint-disable-next-line @typescript-eslint/require-await
        parent: /* @__PURE__ */ __name(async () => ({}), "parent"),
        resolve_opts,
        server_data_promise,
        state,
        csr
      });
      branch.push(
        {
          node: default_layout,
          server_data,
          data
        },
        {
          node: await manifest2._.nodes[1](),
          // 1 is always the root error
          data: null,
          server_data: null
        }
      );
    }
    return await render_response({
      options: options2,
      manifest: manifest2,
      state,
      page_config: {
        ssr,
        csr
      },
      status,
      error: await handle_error_and_jsonify(event, event_state, options2, error2),
      branch,
      error_components: [],
      fetched,
      event,
      event_state,
      resolve_opts,
      data_serializer
    });
  } catch (e3) {
    if (e3 instanceof Redirect) {
      return redirect_response(e3.status, e3.location);
    }
    return static_error_page(
      options2,
      get_status(e3),
      (await handle_error_and_jsonify(event, event_state, options2, e3)).message
    );
  }
}
__name(respond_with_error, "respond_with_error");
async function handle_remote_call(event, state, options2, manifest2, id) {
  return record_span({
    name: "sveltekit.remote.call",
    attributes: {},
    fn: /* @__PURE__ */ __name((current2) => {
      const traced_event = merge_tracing(event, current2);
      return with_request_store(
        { event: traced_event, state },
        () => handle_remote_call_internal(traced_event, state, options2, manifest2, id)
      );
    }, "fn")
  });
}
__name(handle_remote_call, "handle_remote_call");
async function handle_remote_call_internal(event, state, options2, manifest2, id) {
  const [hash2, name, additional_args] = id.split("/");
  const remotes = manifest2._.remotes;
  if (!remotes[hash2]) error(404);
  const module = await remotes[hash2]();
  const fn = module.default[name];
  if (!fn) error(404);
  const info = fn.__;
  const transport = options2.hooks.transport;
  event.tracing.current.setAttributes({
    "sveltekit.remote.call.type": info.type,
    "sveltekit.remote.call.name": info.name
  });
  let form_client_refreshes;
  try {
    if (info.type === "query_batch") {
      if (event.request.method !== "POST") {
        throw new SvelteKitError(
          405,
          "Method Not Allowed",
          `\`query.batch\` functions must be invoked via POST request, not ${event.request.method}`
        );
      }
      const { payloads } = await event.request.json();
      const args = await Promise.all(
        payloads.map((payload2) => parse_remote_arg(payload2, transport))
      );
      const results = await with_request_store({ event, state }, () => info.run(args, options2));
      return json(
        /** @type {RemoteFunctionResponse} */
        {
          type: "result",
          result: stringify2(results, transport)
        }
      );
    }
    if (info.type === "form") {
      if (event.request.method !== "POST") {
        throw new SvelteKitError(
          405,
          "Method Not Allowed",
          `\`form\` functions must be invoked via POST request, not ${event.request.method}`
        );
      }
      if (!is_form_content_type(event.request)) {
        throw new SvelteKitError(
          415,
          "Unsupported Media Type",
          `\`form\` functions expect form-encoded data \u2014 received ${event.request.headers.get(
            "content-type"
          )}`
        );
      }
      const { data: data2, meta, form_data } = await deserialize_binary_form(event.request);
      form_client_refreshes = meta.remote_refreshes;
      if (additional_args && !("id" in data2)) {
        data2.id = JSON.parse(decodeURIComponent(additional_args));
      }
      const fn2 = info.fn;
      const result = await with_request_store({ event, state }, () => fn2(data2, meta, form_data));
      return json(
        /** @type {RemoteFunctionResponse} */
        {
          type: "result",
          result: stringify2(result, transport),
          refreshes: result.issues ? void 0 : await serialize_refreshes(meta.remote_refreshes)
        }
      );
    }
    if (info.type === "command") {
      const { payload: payload2, refreshes } = await event.request.json();
      const arg = parse_remote_arg(payload2, transport);
      const data2 = await with_request_store({ event, state }, () => fn(arg));
      return json(
        /** @type {RemoteFunctionResponse} */
        {
          type: "result",
          result: stringify2(data2, transport),
          refreshes: await serialize_refreshes(refreshes)
        }
      );
    }
    const payload = info.type === "prerender" ? additional_args : (
      /** @type {string} */
      // new URL(...) necessary because we're hiding the URL from the user in the event object
      new URL(event.request.url).searchParams.get("payload")
    );
    const data = await with_request_store(
      { event, state },
      () => fn(parse_remote_arg(payload, transport))
    );
    return json(
      /** @type {RemoteFunctionResponse} */
      {
        type: "result",
        result: stringify2(data, transport)
      }
    );
  } catch (error2) {
    if (error2 instanceof Redirect) {
      return json(
        /** @type {RemoteFunctionResponse} */
        {
          type: "redirect",
          location: error2.location,
          refreshes: await serialize_refreshes(form_client_refreshes)
        }
      );
    }
    const status = error2 instanceof HttpError || error2 instanceof SvelteKitError ? error2.status : 500;
    return json(
      /** @type {RemoteFunctionResponse} */
      {
        type: "error",
        error: await handle_error_and_jsonify(event, state, options2, error2),
        status
      },
      {
        // By setting a non-200 during prerendering we fail the prerender process (unless handleHttpError handles it).
        // Errors at runtime will be passed to the client and are handled there
        status: state.prerendering ? status : void 0,
        headers: {
          "cache-control": "private, no-store"
        }
      }
    );
  }
  async function serialize_refreshes(client_refreshes) {
    const refreshes = state.refreshes ?? {};
    if (client_refreshes) {
      for (const key2 of client_refreshes) {
        if (refreshes[key2] !== void 0) continue;
        const [hash3, name2, payload] = key2.split("/");
        const loader = manifest2._.remotes[hash3];
        const fn2 = (await loader?.())?.default?.[name2];
        if (!fn2) error(400, "Bad Request");
        refreshes[key2] = with_request_store(
          { event, state },
          () => fn2(parse_remote_arg(payload, transport))
        );
      }
    }
    if (Object.keys(refreshes).length === 0) {
      return void 0;
    }
    return stringify2(
      Object.fromEntries(
        await Promise.all(
          Object.entries(refreshes).map(async ([key2, promise]) => [key2, await promise])
        )
      ),
      transport
    );
  }
  __name(serialize_refreshes, "serialize_refreshes");
}
__name(handle_remote_call_internal, "handle_remote_call_internal");
async function handle_remote_form_post(event, state, manifest2, id) {
  return record_span({
    name: "sveltekit.remote.form.post",
    attributes: {},
    fn: /* @__PURE__ */ __name((current2) => {
      const traced_event = merge_tracing(event, current2);
      return with_request_store(
        { event: traced_event, state },
        () => handle_remote_form_post_internal(traced_event, state, manifest2, id)
      );
    }, "fn")
  });
}
__name(handle_remote_form_post, "handle_remote_form_post");
async function handle_remote_form_post_internal(event, state, manifest2, id) {
  const [hash2, name, action_id] = id.split("/");
  const remotes = manifest2._.remotes;
  const module = await remotes[hash2]?.();
  let form = (
    /** @type {RemoteForm<any, any>} */
    module?.default[name]
  );
  if (!form) {
    event.setHeaders({
      // https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/405
      // "The server must generate an Allow header field in a 405 status code response"
      allow: "GET"
    });
    return {
      type: "error",
      error: new SvelteKitError(
        405,
        "Method Not Allowed",
        `POST method not allowed. No form actions exist for ${"this page"}`
      )
    };
  }
  if (action_id) {
    form = with_request_store({ event, state }, () => form.for(JSON.parse(action_id)));
  }
  try {
    const fn = (
      /** @type {RemoteInfo & { type: 'form' }} */
      /** @type {any} */
      form.__.fn
    );
    const { data, meta, form_data } = await deserialize_binary_form(event.request);
    if (action_id && !("id" in data)) {
      data.id = JSON.parse(decodeURIComponent(action_id));
    }
    await with_request_store({ event, state }, () => fn(data, meta, form_data));
    return {
      type: "success",
      status: 200
    };
  } catch (e3) {
    const err = normalize_error(e3);
    if (err instanceof Redirect) {
      return {
        type: "redirect",
        status: err.status,
        location: err.location
      };
    }
    return {
      type: "error",
      error: check_incorrect_fail_use(err)
    };
  }
}
__name(handle_remote_form_post_internal, "handle_remote_form_post_internal");
function get_remote_id(url) {
  return url.pathname.startsWith(`${base}/${app_dir}/remote/`) && url.pathname.replace(`${base}/${app_dir}/remote/`, "");
}
__name(get_remote_id, "get_remote_id");
function get_remote_action(url) {
  return url.searchParams.get("/remote");
}
__name(get_remote_action, "get_remote_action");
var MAX_DEPTH = 10;
async function render_page(event, event_state, page2, options2, manifest2, state, nodes, resolve_opts) {
  if (state.depth > MAX_DEPTH) {
    return text(`Not found: ${event.url.pathname}`, {
      status: 404
      // TODO in some cases this should be 500. not sure how to differentiate
    });
  }
  if (is_action_json_request(event)) {
    const node = await manifest2._.nodes[page2.leaf]();
    return handle_action_json_request(event, event_state, options2, node?.server);
  }
  try {
    const leaf_node = (
      /** @type {import('types').SSRNode} */
      nodes.page()
    );
    let status = 200;
    let action_result = void 0;
    if (is_action_request(event)) {
      const remote_id = get_remote_action(event.url);
      if (remote_id) {
        action_result = await handle_remote_form_post(event, event_state, manifest2, remote_id);
      } else {
        action_result = await handle_action_request(event, event_state, leaf_node.server);
      }
      if (action_result?.type === "redirect") {
        return redirect_response(action_result.status, action_result.location);
      }
      if (action_result?.type === "error") {
        status = get_status(action_result.error);
      }
      if (action_result?.type === "failure") {
        status = action_result.status;
      }
    }
    const should_prerender = nodes.prerender();
    if (should_prerender) {
      const mod = leaf_node.server;
      if (mod?.actions) {
        throw new Error("Cannot prerender pages with actions");
      }
    } else if (state.prerendering) {
      return new Response(void 0, {
        status: 204
      });
    }
    state.prerender_default = should_prerender;
    const should_prerender_data = nodes.should_prerender_data();
    const data_pathname = add_data_suffix2(event.url.pathname);
    const fetched = [];
    const ssr = nodes.ssr();
    const csr = nodes.csr();
    if (ssr === false && !(state.prerendering && should_prerender_data)) {
      if (browser && action_result && !event.request.headers.has("x-sveltekit-action")) ;
      return await render_response({
        branch: [],
        fetched,
        page_config: {
          ssr: false,
          csr
        },
        status,
        error: null,
        event,
        event_state,
        options: options2,
        manifest: manifest2,
        state,
        resolve_opts,
        data_serializer: server_data_serializer(event, event_state, options2)
      });
    }
    const branch = [];
    let load_error = null;
    const data_serializer = server_data_serializer(event, event_state, options2);
    const data_serializer_json = state.prerendering && should_prerender_data ? server_data_serializer_json(event, event_state, options2) : null;
    const server_promises = nodes.data.map((node, i) => {
      if (load_error) {
        throw load_error;
      }
      return Promise.resolve().then(async () => {
        try {
          if (node === leaf_node && action_result?.type === "error") {
            throw action_result.error;
          }
          const server_data = await load_server_data({
            event,
            event_state,
            state,
            node,
            parent: /* @__PURE__ */ __name(async () => {
              const data = {};
              for (let j = 0; j < i; j += 1) {
                const parent = await server_promises[j];
                if (parent) Object.assign(data, parent.data);
              }
              return data;
            }, "parent")
          });
          if (node) {
            data_serializer.add_node(i, server_data);
          }
          data_serializer_json?.add_node(i, server_data);
          return server_data;
        } catch (e3) {
          load_error = /** @type {Error} */
          e3;
          throw load_error;
        }
      });
    });
    const load_promises = nodes.data.map((node, i) => {
      if (load_error) throw load_error;
      return Promise.resolve().then(async () => {
        try {
          return await load_data({
            event,
            event_state,
            fetched,
            node,
            parent: /* @__PURE__ */ __name(async () => {
              const data = {};
              for (let j = 0; j < i; j += 1) {
                Object.assign(data, await load_promises[j]);
              }
              return data;
            }, "parent"),
            resolve_opts,
            server_data_promise: server_promises[i],
            state,
            csr
          });
        } catch (e3) {
          load_error = /** @type {Error} */
          e3;
          throw load_error;
        }
      });
    });
    for (const p of server_promises) p.catch(() => {
    });
    for (const p of load_promises) p.catch(() => {
    });
    for (let i = 0; i < nodes.data.length; i += 1) {
      const node = nodes.data[i];
      if (node) {
        try {
          const server_data = await server_promises[i];
          const data = await load_promises[i];
          branch.push({ node, server_data, data });
        } catch (e3) {
          const err = normalize_error(e3);
          if (err instanceof Redirect) {
            if (state.prerendering && should_prerender_data) {
              const body2 = JSON.stringify({
                type: "redirect",
                location: err.location
              });
              state.prerendering.dependencies.set(data_pathname, {
                response: text(body2),
                body: body2
              });
            }
            return redirect_response(err.status, err.location);
          }
          const status2 = get_status(err);
          const error2 = await handle_error_and_jsonify(event, event_state, options2, err);
          while (i--) {
            if (page2.errors[i]) {
              const index4 = (
                /** @type {number} */
                page2.errors[i]
              );
              const node2 = await manifest2._.nodes[index4]();
              let j = i;
              while (!branch[j]) j -= 1;
              data_serializer.set_max_nodes(j + 1);
              const layouts = compact(branch.slice(0, j + 1));
              const nodes2 = new PageNodes(layouts.map((layout) => layout.node));
              const error_branch = layouts.concat({
                node: node2,
                data: null,
                server_data: null
              });
              return await render_response({
                event,
                event_state,
                options: options2,
                manifest: manifest2,
                state,
                resolve_opts,
                page_config: {
                  ssr: nodes2.ssr(),
                  csr: nodes2.csr()
                },
                status: status2,
                error: error2,
                error_components: await load_error_components(
                  options2,
                  ssr,
                  error_branch,
                  page2,
                  manifest2
                ),
                branch: error_branch,
                fetched,
                data_serializer
              });
            }
          }
          return static_error_page(options2, status2, error2.message);
        }
      } else {
        branch.push(null);
      }
    }
    if (state.prerendering && data_serializer_json) {
      let { data, chunks } = data_serializer_json.get_data();
      if (chunks) {
        for await (const chunk of chunks) {
          data += chunk;
        }
      }
      state.prerendering.dependencies.set(data_pathname, {
        response: text(data),
        body: data
      });
    }
    return await render_response({
      event,
      event_state,
      options: options2,
      manifest: manifest2,
      state,
      resolve_opts,
      page_config: {
        csr,
        ssr
      },
      status,
      error: null,
      branch: !ssr ? [] : compact(branch),
      action_result,
      fetched,
      data_serializer: !ssr ? server_data_serializer(event, event_state, options2) : data_serializer,
      error_components: await load_error_components(options2, ssr, branch, page2, manifest2)
    });
  } catch (e3) {
    if (e3 instanceof Redirect) {
      return redirect_response(e3.status, e3.location);
    }
    return await respond_with_error({
      event,
      event_state,
      options: options2,
      manifest: manifest2,
      state,
      status: e3 instanceof HttpError ? e3.status : 500,
      error: e3,
      resolve_opts
    });
  }
}
__name(render_page, "render_page");
async function load_error_components(options2, ssr, branch, page2, manifest2) {
  let error_components;
  if (options2.server_error_boundaries && ssr) {
    let last_idx = -1;
    error_components = await Promise.all(
      // eslint-disable-next-line @typescript-eslint/await-thenable
      branch.map((b, i) => {
        if (i === 0) return void 0;
        if (!b) return null;
        i--;
        while (i > last_idx + 1 && page2.errors[i] === void 0) i -= 1;
        last_idx = i;
        const idx = page2.errors[i];
        if (idx == null) return void 0;
        return manifest2._.nodes[idx]?.().then((e3) => e3.component?.()).catch(() => void 0);
      }).filter((e3) => e3 !== null)
    );
  }
  return error_components;
}
__name(load_error_components, "load_error_components");
function once(fn) {
  let done = false;
  let result;
  return () => {
    if (done) return result;
    done = true;
    return result = fn();
  };
}
__name(once, "once");
async function render_data(event, event_state, route, options2, manifest2, state, invalidated_data_nodes, trailing_slash) {
  if (!route.page) {
    return new Response(void 0, {
      status: 404
    });
  }
  try {
    const node_ids = [...route.page.layouts, route.page.leaf];
    const invalidated = invalidated_data_nodes ?? node_ids.map(() => true);
    let aborted = false;
    const url = new URL(event.url);
    url.pathname = normalize_path(url.pathname, trailing_slash);
    const new_event = { ...event, url };
    const functions = node_ids.map((n2, i) => {
      return once(async () => {
        try {
          if (aborted) {
            return (
              /** @type {import('types').ServerDataSkippedNode} */
              {
                type: "skip"
              }
            );
          }
          const node = n2 == void 0 ? n2 : await manifest2._.nodes[n2]();
          return load_server_data({
            event: new_event,
            event_state,
            state,
            node,
            parent: /* @__PURE__ */ __name(async () => {
              const data2 = {};
              for (let j = 0; j < i; j += 1) {
                const parent = (
                  /** @type {import('types').ServerDataNode | null} */
                  await functions[j]()
                );
                if (parent) {
                  Object.assign(data2, parent.data);
                }
              }
              return data2;
            }, "parent")
          });
        } catch (e3) {
          aborted = true;
          throw e3;
        }
      });
    });
    const promises = functions.map(async (fn, i) => {
      if (!invalidated[i]) {
        return (
          /** @type {import('types').ServerDataSkippedNode} */
          {
            type: "skip"
          }
        );
      }
      return fn();
    });
    let length = promises.length;
    const nodes = await Promise.all(
      promises.map(
        (p, i) => p.catch(async (error2) => {
          if (error2 instanceof Redirect) {
            throw error2;
          }
          length = Math.min(length, i + 1);
          return (
            /** @type {import('types').ServerErrorNode} */
            {
              type: "error",
              error: await handle_error_and_jsonify(event, event_state, options2, error2),
              status: error2 instanceof HttpError || error2 instanceof SvelteKitError ? error2.status : void 0
            }
          );
        })
      )
    );
    const data_serializer = server_data_serializer_json(event, event_state, options2);
    for (let i = 0; i < nodes.length; i++) data_serializer.add_node(i, nodes[i]);
    const { data, chunks } = data_serializer.get_data();
    if (!chunks) {
      return json_response(data);
    }
    return new Response(
      new ReadableStream({
        async start(controller) {
          controller.enqueue(text_encoder2.encode(data));
          for await (const chunk of chunks) {
            controller.enqueue(text_encoder2.encode(chunk));
          }
          controller.close();
        },
        type: "bytes"
      }),
      {
        headers: {
          // we use a proprietary content type to prevent buffering.
          // the `text` prefix makes it inspectable
          "content-type": "text/sveltekit-data",
          "cache-control": "private, no-store"
        }
      }
    );
  } catch (e3) {
    const error2 = normalize_error(e3);
    if (error2 instanceof Redirect) {
      return redirect_json_response(error2);
    } else {
      return json_response(await handle_error_and_jsonify(event, event_state, options2, error2), 500);
    }
  }
}
__name(render_data, "render_data");
function json_response(json2, status = 200) {
  return text(typeof json2 === "string" ? json2 : JSON.stringify(json2), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "private, no-store"
    }
  });
}
__name(json_response, "json_response");
function redirect_json_response(redirect) {
  return json_response(
    /** @type {import('types').ServerRedirectNode} */
    {
      type: "redirect",
      location: redirect.location
    }
  );
}
__name(redirect_json_response, "redirect_json_response");
var INVALID_COOKIE_CHARACTER_REGEX = /[\x00-\x1F\x7F()<>@,;:"/[\]?={} \t]/;
function validate_options(options2) {
  if (options2?.path === void 0) {
    throw new Error("You must specify a `path` when setting, deleting or serializing cookies");
  }
}
__name(validate_options, "validate_options");
function generate_cookie_key(domain, path, name) {
  return `${domain || ""}${path}?${encodeURIComponent(name)}`;
}
__name(generate_cookie_key, "generate_cookie_key");
function get_cookies(request, url) {
  const header = request.headers.get("cookie") ?? "";
  const initial_cookies = (0, import_cookie.parse)(header, { decode: /* @__PURE__ */ __name((value) => value, "decode") });
  let normalized_url;
  const new_cookies = /* @__PURE__ */ new Map();
  const defaults = {
    httpOnly: true,
    sameSite: "lax",
    secure: url.hostname === "localhost" && url.protocol === "http:" ? false : true
  };
  const cookies = {
    // The JSDoc param annotations appearing below for get, set and delete
    // are necessary to expose the `cookie` library types to
    // typescript users. `@type {import('@sveltejs/kit').Cookies}` above is not
    // sufficient to do so.
    /**
     * @param {string} name
     * @param {import('cookie').CookieParseOptions} [opts]
     */
    get(name, opts) {
      const best_match = Array.from(new_cookies.values()).filter((c2) => {
        return c2.name === name && domain_matches(url.hostname, c2.options.domain) && path_matches(url.pathname, c2.options.path);
      }).sort((a, b) => b.options.path.length - a.options.path.length)[0];
      if (best_match) {
        return best_match.options.maxAge === 0 ? void 0 : best_match.value;
      }
      const req_cookies = (0, import_cookie.parse)(header, { decode: opts?.decode });
      const cookie = req_cookies[name];
      return cookie;
    },
    /**
     * @param {import('cookie').CookieParseOptions} [opts]
     */
    getAll(opts) {
      const cookies2 = (0, import_cookie.parse)(header, { decode: opts?.decode });
      const lookup = /* @__PURE__ */ new Map();
      for (const c2 of new_cookies.values()) {
        if (domain_matches(url.hostname, c2.options.domain) && path_matches(url.pathname, c2.options.path)) {
          const existing = lookup.get(c2.name);
          if (!existing || c2.options.path.length > existing.options.path.length) {
            lookup.set(c2.name, c2);
          }
        }
      }
      for (const c2 of lookup.values()) {
        cookies2[c2.name] = c2.value;
      }
      return Object.entries(cookies2).map(([name, value]) => ({ name, value }));
    },
    /**
     * @param {string} name
     * @param {string} value
     * @param {import('./page/types.js').Cookie['options']} options
     */
    set(name, value, options2) {
      const illegal_characters = name.match(INVALID_COOKIE_CHARACTER_REGEX);
      if (illegal_characters) {
        console.warn(
          `The cookie name "${name}" will be invalid in SvelteKit 3.0 as it contains ${illegal_characters.join(
            " and "
          )}. See RFC 2616 for more details https://datatracker.ietf.org/doc/html/rfc2616#section-2.2`
        );
      }
      validate_options(options2);
      set_internal(name, value, { ...defaults, ...options2 });
    },
    /**
     * @param {string} name
     *  @param {import('./page/types.js').Cookie['options']} options
     */
    delete(name, options2) {
      validate_options(options2);
      cookies.set(name, "", { ...options2, maxAge: 0 });
    },
    /**
     * @param {string} name
     * @param {string} value
     *  @param {import('./page/types.js').Cookie['options']} options
     */
    serialize(name, value, options2) {
      validate_options(options2);
      let path = options2.path;
      if (!options2.domain || options2.domain === url.hostname) {
        if (!normalized_url) {
          throw new Error("Cannot serialize cookies until after the route is determined");
        }
        path = resolve(normalized_url, path);
      }
      return (0, import_cookie.serialize)(name, value, { ...defaults, ...options2, path });
    }
  };
  function get_cookie_header(destination, header2) {
    const combined_cookies = {
      // cookies sent by the user agent have lowest precedence
      ...initial_cookies
    };
    for (const cookie of new_cookies.values()) {
      if (!domain_matches(destination.hostname, cookie.options.domain)) continue;
      if (!path_matches(destination.pathname, cookie.options.path)) continue;
      const encoder = cookie.options.encode || encodeURIComponent;
      combined_cookies[cookie.name] = encoder(cookie.value);
    }
    if (header2) {
      const parsed = (0, import_cookie.parse)(header2, { decode: /* @__PURE__ */ __name((value) => value, "decode") });
      for (const name in parsed) {
        combined_cookies[name] = parsed[name];
      }
    }
    return Object.entries(combined_cookies).map(([name, value]) => `${name}=${value}`).join("; ");
  }
  __name(get_cookie_header, "get_cookie_header");
  const internal_queue = [];
  function set_internal(name, value, options2) {
    if (!normalized_url) {
      internal_queue.push(() => set_internal(name, value, options2));
      return;
    }
    let path = options2.path;
    if (!options2.domain || options2.domain === url.hostname) {
      path = resolve(normalized_url, path);
    }
    const cookie_key = generate_cookie_key(options2.domain, path, name);
    const cookie = { name, value, options: { ...options2, path } };
    new_cookies.set(cookie_key, cookie);
  }
  __name(set_internal, "set_internal");
  function set_trailing_slash(trailing_slash) {
    normalized_url = normalize_path(url.pathname, trailing_slash);
    internal_queue.forEach((fn) => fn());
  }
  __name(set_trailing_slash, "set_trailing_slash");
  return { cookies, new_cookies, get_cookie_header, set_internal, set_trailing_slash };
}
__name(get_cookies, "get_cookies");
function domain_matches(hostname, constraint) {
  if (!constraint) return true;
  const normalized = constraint[0] === "." ? constraint.slice(1) : constraint;
  if (hostname === normalized) return true;
  return hostname.endsWith("." + normalized);
}
__name(domain_matches, "domain_matches");
function path_matches(path, constraint) {
  if (!constraint) return true;
  const normalized = constraint.endsWith("/") ? constraint.slice(0, -1) : constraint;
  if (path === normalized) return true;
  return path.startsWith(normalized + "/");
}
__name(path_matches, "path_matches");
function add_cookies_to_headers(headers2, cookies) {
  for (const new_cookie of cookies) {
    const { name, value, options: options2 } = new_cookie;
    headers2.append("set-cookie", (0, import_cookie.serialize)(name, value, options2));
    if (options2.path.endsWith(".html")) {
      const path = add_data_suffix2(options2.path);
      headers2.append("set-cookie", (0, import_cookie.serialize)(name, value, { ...options2, path }));
    }
  }
}
__name(add_cookies_to_headers, "add_cookies_to_headers");
function create_fetch({ event, options: options2, manifest: manifest2, state, get_cookie_header, set_internal }) {
  const server_fetch = /* @__PURE__ */ __name(async (info, init2) => {
    const original_request = normalize_fetch_input(info, init2, event.url);
    let mode = (info instanceof Request ? info.mode : init2?.mode) ?? "cors";
    let credentials = (info instanceof Request ? info.credentials : init2?.credentials) ?? "same-origin";
    return options2.hooks.handleFetch({
      event,
      request: original_request,
      fetch: /* @__PURE__ */ __name(async (info2, init3) => {
        const request = normalize_fetch_input(info2, init3, event.url);
        const url = new URL(request.url);
        if (!request.headers.has("origin")) {
          request.headers.set("origin", event.url.origin);
        }
        if (info2 !== original_request) {
          mode = (info2 instanceof Request ? info2.mode : init3?.mode) ?? "cors";
          credentials = (info2 instanceof Request ? info2.credentials : init3?.credentials) ?? "same-origin";
        }
        if ((request.method === "GET" || request.method === "HEAD") && (mode === "no-cors" && url.origin !== event.url.origin || url.origin === event.url.origin)) {
          request.headers.delete("origin");
        }
        const decoded = decodeURIComponent(url.pathname);
        if (url.origin !== event.url.origin || base && decoded !== base && !decoded.startsWith(`${base}/`)) {
          if (`.${url.hostname}`.endsWith(`.${event.url.hostname}`) && credentials !== "omit") {
            const cookie = get_cookie_header(url, request.headers.get("cookie"));
            if (cookie) request.headers.set("cookie", cookie);
          }
          return fetch(request);
        }
        const prefix = assets || base;
        const filename = (decoded.startsWith(prefix) ? decoded.slice(prefix.length) : decoded).slice(1);
        const filename_html = `${filename}/index.html`;
        const is_asset = manifest2.assets.has(filename) || filename in manifest2._.server_assets;
        const is_asset_html = manifest2.assets.has(filename_html) || filename_html in manifest2._.server_assets;
        if (is_asset || is_asset_html) {
          const file = is_asset ? filename : filename_html;
          if (state.read) {
            const type = is_asset ? manifest2.mimeTypes[filename.slice(filename.lastIndexOf("."))] : "text/html";
            return new Response(state.read(file), {
              headers: type ? { "content-type": type } : {}
            });
          } else if (read_implementation && file in manifest2._.server_assets) {
            const length = manifest2._.server_assets[file];
            const type = manifest2.mimeTypes[file.slice(file.lastIndexOf("."))];
            return new Response(read_implementation(file), {
              headers: {
                "Content-Length": "" + length,
                "Content-Type": type
              }
            });
          }
          return await fetch(request);
        }
        if (has_prerendered_path(manifest2, base + decoded)) {
          return await fetch(request);
        }
        if (credentials !== "omit") {
          const cookie = get_cookie_header(url, request.headers.get("cookie"));
          if (cookie) {
            request.headers.set("cookie", cookie);
          }
          const authorization = event.request.headers.get("authorization");
          if (authorization && !request.headers.has("authorization")) {
            request.headers.set("authorization", authorization);
          }
        }
        if (!request.headers.has("accept")) {
          request.headers.set("accept", "*/*");
        }
        if (!request.headers.has("accept-language")) {
          request.headers.set(
            "accept-language",
            /** @type {string} */
            event.request.headers.get("accept-language")
          );
        }
        const response = await internal_fetch(request, options2, manifest2, state);
        const set_cookie = response.headers.get("set-cookie");
        if (set_cookie) {
          for (const str of splitCookiesString(set_cookie)) {
            const { name, value, ...options3 } = parseString(str, {
              decodeValues: false
            });
            const path = options3.path ?? (url.pathname.split("/").slice(0, -1).join("/") || "/");
            set_internal(name, value, {
              path,
              encode: /* @__PURE__ */ __name((value2) => value2, "encode"),
              .../** @type {import('cookie').CookieSerializeOptions} */
              options3
            });
          }
        }
        return response;
      }, "fetch")
    });
  }, "server_fetch");
  return (input, init2) => {
    const response = server_fetch(input, init2);
    response.catch(() => {
    });
    return response;
  };
}
__name(create_fetch, "create_fetch");
function normalize_fetch_input(info, init2, url) {
  if (info instanceof Request) {
    return info;
  }
  return new Request(typeof info === "string" ? new URL(info, url) : info, init2);
}
__name(normalize_fetch_input, "normalize_fetch_input");
async function internal_fetch(request, options2, manifest2, state) {
  if (request.signal) {
    if (request.signal.aborted) {
      throw new DOMException("The operation was aborted.", "AbortError");
    }
    let remove_abort_listener = /* @__PURE__ */ __name(() => {
    }, "remove_abort_listener");
    const abort_promise = new Promise((_, reject) => {
      const on_abort = /* @__PURE__ */ __name(() => {
        reject(new DOMException("The operation was aborted.", "AbortError"));
      }, "on_abort");
      request.signal.addEventListener("abort", on_abort, { once: true });
      remove_abort_listener = /* @__PURE__ */ __name(() => request.signal.removeEventListener("abort", on_abort), "remove_abort_listener");
    });
    const result = await Promise.race([
      respond(request, options2, manifest2, {
        ...state,
        depth: state.depth + 1
      }),
      abort_promise
    ]);
    remove_abort_listener();
    return result;
  } else {
    return await respond(request, options2, manifest2, {
      ...state,
      depth: state.depth + 1
    });
  }
}
__name(internal_fetch, "internal_fetch");
var body;
var etag;
var headers;
function get_public_env(request) {
  body ??= `export const env=${JSON.stringify(public_env)}`;
  etag ??= `W/${Date.now()}`;
  headers ??= new Headers({
    "content-type": "application/javascript; charset=utf-8",
    etag
  });
  if (request.headers.get("if-none-match") === etag) {
    return new Response(void 0, { status: 304, headers });
  }
  return new Response(body, { headers });
}
__name(get_public_env, "get_public_env");
var default_transform = /* @__PURE__ */ __name(({ html }) => html, "default_transform");
var default_filter = /* @__PURE__ */ __name(() => false, "default_filter");
var default_preload = /* @__PURE__ */ __name(({ type }) => type === "js" || type === "css", "default_preload");
var page_methods = /* @__PURE__ */ new Set(["GET", "HEAD", "POST"]);
var allowed_page_methods = /* @__PURE__ */ new Set(["GET", "HEAD", "OPTIONS"]);
var respond = propagate_context(internal_respond);
async function internal_respond(request, options2, manifest2, state) {
  const url = new URL(request.url);
  const is_route_resolution_request = has_resolution_suffix2(url.pathname);
  const is_data_request = has_data_suffix2(url.pathname);
  const remote_id = get_remote_id(url);
  {
    const request_origin = request.headers.get("origin");
    if (remote_id) {
      if (request.method !== "GET" && request_origin !== url.origin) {
        const message = "Cross-site remote requests are forbidden";
        return json({ message }, { status: 403 });
      }
    } else if (options2.csrf_check_origin) {
      const forbidden = is_form_content_type(request) && (request.method === "POST" || request.method === "PUT" || request.method === "PATCH" || request.method === "DELETE") && request_origin !== url.origin && (!request_origin || !options2.csrf_trusted_origins.includes(request_origin));
      if (forbidden) {
        const message = `Cross-site ${request.method} form submissions are forbidden`;
        const opts = { status: 403 };
        if (request.headers.get("accept") === "application/json") {
          return json({ message }, opts);
        }
        return text(message, opts);
      }
    }
  }
  if (options2.hash_routing && url.pathname !== base + "/" && url.pathname !== "/[fallback]") {
    return text("Not found", { status: 404 });
  }
  let invalidated_data_nodes;
  if (is_route_resolution_request) {
    url.pathname = strip_resolution_suffix2(url.pathname);
  } else if (is_data_request) {
    url.pathname = strip_data_suffix2(url.pathname) + (url.searchParams.get(TRAILING_SLASH_PARAM) === "1" ? "/" : "") || "/";
    url.searchParams.delete(TRAILING_SLASH_PARAM);
    invalidated_data_nodes = url.searchParams.get(INVALIDATED_PARAM)?.split("").map((node) => node === "1");
    url.searchParams.delete(INVALIDATED_PARAM);
  } else if (remote_id) {
    url.pathname = request.headers.get("x-sveltekit-pathname") ?? base;
    url.search = request.headers.get("x-sveltekit-search") ?? "";
  }
  const headers2 = {};
  const { cookies, new_cookies, get_cookie_header, set_internal, set_trailing_slash } = get_cookies(
    request,
    url
  );
  const event_state = {
    prerendering: state.prerendering,
    transport: options2.hooks.transport,
    handleValidationError: options2.hooks.handleValidationError,
    tracing: {
      record_span
    },
    is_in_remote_function: false
  };
  const event = {
    cookies,
    // @ts-expect-error `fetch` needs to be created after the `event` itself
    fetch: null,
    getClientAddress: state.getClientAddress || (() => {
      throw new Error(
        `${"@sveltejs/adapter-cloudflare"} does not specify getClientAddress. Please raise an issue`
      );
    }),
    locals: {},
    params: {},
    platform: state.platform,
    request,
    route: { id: null },
    setHeaders: /* @__PURE__ */ __name((new_headers) => {
      for (const key2 in new_headers) {
        const lower = key2.toLowerCase();
        const value = new_headers[key2];
        if (lower === "set-cookie") {
          throw new Error(
            "Use `event.cookies.set(name, value, options)` instead of `event.setHeaders` to set cookies"
          );
        } else if (lower in headers2) {
          if (lower === "server-timing") {
            headers2[lower] += ", " + value;
          } else {
            throw new Error(`"${key2}" header is already set`);
          }
        } else {
          headers2[lower] = value;
          if (state.prerendering && lower === "cache-control") {
            state.prerendering.cache = /** @type {string} */
            value;
          }
        }
      }
    }, "setHeaders"),
    url,
    isDataRequest: is_data_request,
    isSubRequest: state.depth > 0,
    isRemoteRequest: !!remote_id
  };
  event.fetch = create_fetch({
    event,
    options: options2,
    manifest: manifest2,
    state,
    get_cookie_header,
    set_internal
  });
  if (state.emulator?.platform) {
    event.platform = await state.emulator.platform({
      config: {},
      prerender: !!state.prerendering?.fallback
    });
  }
  let resolved_path = url.pathname;
  if (!remote_id) {
    const prerendering_reroute_state = state.prerendering?.inside_reroute;
    try {
      if (state.prerendering) state.prerendering.inside_reroute = true;
      resolved_path = await options2.hooks.reroute({ url: new URL(url), fetch: event.fetch }) ?? url.pathname;
    } catch {
      return text("Internal Server Error", {
        status: 500
      });
    } finally {
      if (state.prerendering) state.prerendering.inside_reroute = prerendering_reroute_state;
    }
  }
  try {
    resolved_path = decode_pathname(resolved_path);
  } catch {
    return text("Malformed URI", { status: 400 });
  }
  if (
    // the resolved path has been decoded so it should be compared to the decoded url pathname
    resolved_path !== decode_pathname(url.pathname) && !state.prerendering?.fallback && has_prerendered_path(manifest2, resolved_path)
  ) {
    const url2 = new URL(request.url);
    url2.pathname = is_data_request ? add_data_suffix2(resolved_path) : is_route_resolution_request ? add_resolution_suffix2(resolved_path) : resolved_path;
    try {
      const response = await fetch(url2, request);
      const headers22 = new Headers(response.headers);
      if (headers22.has("content-encoding")) {
        headers22.delete("content-encoding");
        headers22.delete("content-length");
      }
      return new Response(response.body, {
        headers: headers22,
        status: response.status,
        statusText: response.statusText
      });
    } catch (error2) {
      return await handle_fatal_error(event, event_state, options2, error2);
    }
  }
  let route = null;
  if (base && !state.prerendering?.fallback) {
    if (!resolved_path.startsWith(base)) {
      return text("Not found", { status: 404 });
    }
    resolved_path = resolved_path.slice(base.length) || "/";
  }
  if (is_route_resolution_request) {
    return resolve_route(resolved_path, new URL(request.url), manifest2);
  }
  if (resolved_path === `/${app_dir}/env.js`) {
    return get_public_env(request);
  }
  if (!remote_id && resolved_path.startsWith(`/${app_dir}`)) {
    const headers22 = new Headers();
    headers22.set("cache-control", "public, max-age=0, must-revalidate");
    return text("Not found", { status: 404, headers: headers22 });
  }
  if (!state.prerendering?.fallback) {
    const matchers = await manifest2._.matchers();
    const result = find_route(resolved_path, manifest2._.routes, matchers);
    if (result) {
      route = result.route;
      event.route = { id: route.id };
      event.params = result.params;
    }
  }
  let resolve_opts = {
    transformPageChunk: default_transform,
    filterSerializedResponseHeaders: default_filter,
    preload: default_preload
  };
  let trailing_slash = "never";
  try {
    const page_nodes = route?.page ? new PageNodes(await load_page_nodes(route.page, manifest2)) : void 0;
    if (route && !remote_id) {
      if (url.pathname === base || url.pathname === base + "/") {
        trailing_slash = "always";
      } else if (page_nodes) {
        if (browser) ;
        trailing_slash = page_nodes.trailing_slash();
      } else if (route.endpoint) {
        const node = await route.endpoint();
        trailing_slash = node.trailingSlash ?? "never";
        if (browser) ;
      }
      if (!is_data_request) {
        const normalized = normalize_path(url.pathname, trailing_slash);
        if (normalized !== url.pathname && !state.prerendering?.fallback) {
          return new Response(void 0, {
            status: 308,
            headers: {
              "x-sveltekit-normalize": "1",
              location: (
                // ensure paths starting with '//' are not treated as protocol-relative
                (normalized.startsWith("//") ? url.origin + normalized : normalized) + (url.search === "?" ? "" : url.search)
              )
            }
          });
        }
      }
      if (state.before_handle || state.emulator?.platform) {
        let config = {};
        let prerender = false;
        if (route.endpoint) {
          const node = await route.endpoint();
          config = node.config ?? config;
          prerender = node.prerender ?? prerender;
        } else if (page_nodes) {
          config = page_nodes.get_config() ?? config;
          prerender = page_nodes.prerender();
        }
        if (state.before_handle) {
          state.before_handle(event, config, prerender);
        }
        if (state.emulator?.platform) {
          event.platform = await state.emulator.platform({ config, prerender });
        }
      }
    }
    set_trailing_slash(trailing_slash);
    if (state.prerendering && !state.prerendering.fallback && !state.prerendering.inside_reroute) {
      disable_search(url);
    }
    const response = await record_span({
      name: "sveltekit.handle.root",
      attributes: {
        "http.route": event.route.id || "unknown",
        "http.method": event.request.method,
        "http.url": event.url.href,
        "sveltekit.is_data_request": is_data_request,
        "sveltekit.is_sub_request": event.isSubRequest
      },
      fn: /* @__PURE__ */ __name(async (root_span) => {
        const traced_event = {
          ...event,
          tracing: {
            enabled: false,
            root: root_span,
            current: root_span
          }
        };
        event_state.allows_commands = MUTATIVE_METHODS.includes(request.method);
        return await with_request_store(
          { event: traced_event, state: event_state },
          () => options2.hooks.handle({
            event: traced_event,
            resolve: /* @__PURE__ */ __name((event2, opts) => {
              return record_span({
                name: "sveltekit.resolve",
                attributes: {
                  "http.route": event2.route.id || "unknown"
                },
                fn: /* @__PURE__ */ __name((resolve_span) => {
                  return with_request_store(
                    null,
                    () => resolve2(merge_tracing(event2, resolve_span), page_nodes, opts).then(
                      (response2) => {
                        for (const key2 in headers2) {
                          const value = headers2[key2];
                          response2.headers.set(
                            key2,
                            /** @type {string} */
                            value
                          );
                        }
                        add_cookies_to_headers(response2.headers, new_cookies.values());
                        if (state.prerendering && event2.route.id !== null) {
                          response2.headers.set("x-sveltekit-routeid", encodeURI(event2.route.id));
                        }
                        resolve_span.setAttributes({
                          "http.response.status_code": response2.status,
                          "http.response.body.size": response2.headers.get("content-length") || "unknown"
                        });
                        return response2;
                      }
                    )
                  );
                }, "fn")
              });
            }, "resolve")
          })
        );
      }, "fn")
    });
    if (response.status === 200 && response.headers.has("etag")) {
      let if_none_match_value = request.headers.get("if-none-match");
      if (if_none_match_value?.startsWith('W/"')) {
        if_none_match_value = if_none_match_value.substring(2);
      }
      const etag2 = (
        /** @type {string} */
        response.headers.get("etag")
      );
      if (if_none_match_value === etag2) {
        const headers22 = new Headers({ etag: etag2 });
        for (const key2 of [
          "cache-control",
          "content-location",
          "date",
          "expires",
          "vary",
          "set-cookie"
        ]) {
          const value = response.headers.get(key2);
          if (value) headers22.set(key2, value);
        }
        return new Response(void 0, {
          status: 304,
          headers: headers22
        });
      }
    }
    if (is_data_request && response.status >= 300 && response.status <= 308) {
      const location = response.headers.get("location");
      if (location) {
        return redirect_json_response(new Redirect(
          /** @type {any} */
          response.status,
          location
        ));
      }
    }
    return response;
  } catch (e3) {
    if (e3 instanceof Redirect) {
      const response = is_data_request || remote_id ? redirect_json_response(e3) : route?.page && is_action_json_request(event) ? action_json_redirect(e3) : redirect_response(e3.status, e3.location);
      add_cookies_to_headers(response.headers, new_cookies.values());
      return response;
    }
    return await handle_fatal_error(event, event_state, options2, e3);
  }
  async function resolve2(event2, page_nodes, opts) {
    try {
      if (opts) {
        resolve_opts = {
          transformPageChunk: opts.transformPageChunk || default_transform,
          filterSerializedResponseHeaders: opts.filterSerializedResponseHeaders || default_filter,
          preload: opts.preload || default_preload
        };
      }
      if (options2.hash_routing || state.prerendering?.fallback) {
        return await render_response({
          event: event2,
          event_state,
          options: options2,
          manifest: manifest2,
          state,
          page_config: { ssr: false, csr: true },
          status: 200,
          error: null,
          branch: [],
          fetched: [],
          resolve_opts,
          data_serializer: server_data_serializer(event2, event_state, options2)
        });
      }
      if (remote_id) {
        return await handle_remote_call(event2, event_state, options2, manifest2, remote_id);
      }
      if (route) {
        const method = (
          /** @type {import('types').HttpMethod} */
          event2.request.method
        );
        let response2;
        if (is_data_request) {
          response2 = await render_data(
            event2,
            event_state,
            route,
            options2,
            manifest2,
            state,
            invalidated_data_nodes,
            trailing_slash
          );
        } else if (route.endpoint && (!route.page || is_endpoint_request(event2))) {
          response2 = await render_endpoint(event2, event_state, await route.endpoint(), state);
        } else if (route.page) {
          if (!page_nodes) {
            throw new Error("page_nodes not found. This should never happen");
          } else if (page_methods.has(method)) {
            response2 = await render_page(
              event2,
              event_state,
              route.page,
              options2,
              manifest2,
              state,
              page_nodes,
              resolve_opts
            );
          } else {
            const allowed_methods2 = new Set(allowed_page_methods);
            const node = await manifest2._.nodes[route.page.leaf]();
            if (node?.server?.actions) {
              allowed_methods2.add("POST");
            }
            if (method === "OPTIONS") {
              response2 = new Response(null, {
                status: 204,
                headers: {
                  allow: Array.from(allowed_methods2.values()).join(", ")
                }
              });
            } else {
              const mod = [...allowed_methods2].reduce(
                (acc, curr) => {
                  acc[curr] = true;
                  return acc;
                },
                /** @type {Record<string, any>} */
                {}
              );
              response2 = method_not_allowed(mod, method);
            }
          }
        } else {
          throw new Error("Route is neither page nor endpoint. This should never happen");
        }
        if (request.method === "GET" && route.page && route.endpoint) {
          const vary = response2.headers.get("vary")?.split(",")?.map((v) => v.trim().toLowerCase());
          if (!(vary?.includes("accept") || vary?.includes("*"))) {
            response2 = new Response(response2.body, {
              status: response2.status,
              statusText: response2.statusText,
              headers: new Headers(response2.headers)
            });
            response2.headers.append("Vary", "Accept");
          }
        }
        return response2;
      }
      if (state.error && event2.isSubRequest) {
        const headers22 = new Headers(request.headers);
        headers22.set("x-sveltekit-error", "true");
        return await fetch(request, { headers: headers22 });
      }
      if (state.error) {
        return text("Internal Server Error", {
          status: 500
        });
      }
      if (state.depth === 0) {
        if (browser && event2.url.pathname === "/.well-known/appspecific/com.chrome.devtools.json") ;
        return await respond_with_error({
          event: event2,
          event_state,
          options: options2,
          manifest: manifest2,
          state,
          status: 404,
          error: new SvelteKitError(404, "Not Found", `Not found: ${event2.url.pathname}`),
          resolve_opts
        });
      }
      if (state.prerendering) {
        return text("not found", { status: 404 });
      }
      const response = await fetch(request);
      return new Response(response.body, response);
    } catch (e3) {
      return await handle_fatal_error(event2, event_state, options2, e3);
    } finally {
      event2.cookies.set = () => {
        throw new Error("Cannot use `cookies.set(...)` after the response has been generated");
      };
      event2.setHeaders = () => {
        throw new Error("Cannot use `setHeaders(...)` after the response has been generated");
      };
    }
  }
  __name(resolve2, "resolve2");
}
__name(internal_respond, "internal_respond");
function load_page_nodes(page2, manifest2) {
  return Promise.all([
    // we use == here rather than === because [undefined] serializes as "[null]"
    ...page2.layouts.map((n2) => n2 == void 0 ? n2 : manifest2._.nodes[n2]()),
    manifest2._.nodes[page2.leaf]()
  ]);
}
__name(load_page_nodes, "load_page_nodes");
function propagate_context(fn) {
  return async (req, ...rest) => {
    {
      return fn(req, ...rest);
    }
  };
}
__name(propagate_context, "propagate_context");
function filter_env(env2, allowed, disallowed) {
  return Object.fromEntries(
    Object.entries(env2).filter(
      ([k]) => k.startsWith(allowed) && (disallowed === "" || !k.startsWith(disallowed))
    )
  );
}
__name(filter_env, "filter_env");
function set_app(value) {
}
__name(set_app, "set_app");
var init_promise;
var current = null;
var Server = class {
  static {
    __name(this, "Server");
  }
  /** @type {import('types').SSROptions} */
  #options;
  /** @type {import('@sveltejs/kit').SSRManifest} */
  #manifest;
  /** @param {import('@sveltejs/kit').SSRManifest} manifest */
  constructor(manifest2) {
    this.#options = options;
    this.#manifest = manifest2;
    if (IN_WEBCONTAINER2) {
      const respond2 = this.respond.bind(this);
      this.respond = async (...args) => {
        const { promise, resolve: resolve2 } = (
          /** @type {PromiseWithResolvers<void>} */
          with_resolvers()
        );
        const previous = current;
        current = promise;
        await previous;
        return respond2(...args).finally(resolve2);
      };
    }
  }
  /**
   * @param {import('@sveltejs/kit').ServerInitOptions} opts
   */
  async init({ env: env2, read }) {
    const { env_public_prefix, env_private_prefix } = this.#options;
    set_private_env(filter_env(env2, env_private_prefix, env_public_prefix));
    set_public_env(filter_env(env2, env_public_prefix, env_private_prefix));
    if (read) {
      const wrapped_read = /* @__PURE__ */ __name((file) => {
        const result = read(file);
        if (result instanceof ReadableStream) {
          return result;
        } else {
          return new ReadableStream({
            async start(controller) {
              try {
                const stream = await Promise.resolve(result);
                if (!stream) {
                  controller.close();
                  return;
                }
                const reader = stream.getReader();
                while (true) {
                  const { done, value } = await reader.read();
                  if (done) break;
                  controller.enqueue(value);
                }
                controller.close();
              } catch (error2) {
                controller.error(error2);
              }
            }
          });
        }
      }, "wrapped_read");
      set_read_implementation(wrapped_read);
    }
    await (init_promise ??= (async () => {
      try {
        const module = await get_hooks();
        this.#options.hooks = {
          handle: module.handle || (({ event, resolve: resolve2 }) => resolve2(event)),
          handleError: module.handleError || (({ status, error: error2, event }) => {
            const error_message = format_server_error(
              status,
              /** @type {Error} */
              error2,
              event
            );
            console.error(error_message);
          }),
          handleFetch: module.handleFetch || (({ request, fetch: fetch2 }) => fetch2(request)),
          handleValidationError: module.handleValidationError || (({ issues }) => {
            console.error("Remote function schema validation failed:", issues);
            return { message: "Bad Request" };
          }),
          reroute: module.reroute || (() => {
          }),
          transport: module.transport || {}
        };
        set_app({
          decoders: module.transport ? Object.fromEntries(Object.entries(module.transport).map(([k, v]) => [k, v.decode])) : {}
        });
        if (module.init) {
          await module.init();
        }
      } catch (e3) {
        {
          throw e3;
        }
      }
    })());
  }
  /**
   * @param {Request} request
   * @param {import('types').RequestOptions} options
   */
  async respond(request, options2) {
    return respond(request, this.#options, this.#manifest, {
      ...options2,
      error: false,
      depth: 0
    });
  }
};

// .svelte-kit/cloudflare-tmp/manifest.js
var manifest = (() => {
  function __memo(fn) {
    let value;
    return () => value ??= value = fn();
  }
  __name(__memo, "__memo");
  return {
    appDir: "_app",
    appPath: "_app",
    assets: /* @__PURE__ */ new Set(["workers/audioWorker.js"]),
    mimeTypes: { ".js": "text/javascript" },
    _: {
      client: { start: "_app/immutable/entry/start.9gET6Twy.js", app: "_app/immutable/entry/app.D0G3WwxZ.js", imports: ["_app/immutable/entry/start.9gET6Twy.js", "_app/immutable/chunks/DDekIqeC.js", "_app/immutable/chunks/DsBJmi_0.js", "_app/immutable/chunks/DAqIg2dG.js", "_app/immutable/entry/app.D0G3WwxZ.js", "_app/immutable/chunks/DsBJmi_0.js", "_app/immutable/chunks/DVKJSnba.js"], stylesheets: [], fonts: [], uses_env_dynamic_public: false },
      nodes: [
        __memo(() => Promise.resolve().then(() => (init__(), __exports))),
        __memo(() => Promise.resolve().then(() => (init__2(), __exports2))),
        __memo(() => Promise.resolve().then(() => (init__3(), __exports3)))
      ],
      remotes: {},
      routes: [
        {
          id: "/",
          pattern: /^\/$/,
          params: [],
          page: { layouts: [0], errors: [1], leaf: 2 },
          endpoint: null
        },
        {
          id: "/api/ai/generate",
          pattern: /^\/api\/ai\/generate\/?$/,
          params: [],
          page: null,
          endpoint: __memo(() => Promise.resolve().then(() => (init_server2(), server_exports)))
        },
        {
          id: "/api/tracks",
          pattern: /^\/api\/tracks\/?$/,
          params: [],
          page: null,
          endpoint: __memo(() => Promise.resolve().then(() => (init_server3(), server_exports2)))
        }
      ],
      prerendered_routes: /* @__PURE__ */ new Set([]),
      matchers: /* @__PURE__ */ __name(async () => {
        return {};
      }, "matchers"),
      server_assets: {}
    }
  };
})();
var prerendered = /* @__PURE__ */ new Set([]);
var base_path = "";

// .svelte-kit/cloudflare/_worker.js
import { env } from "cloudflare:workers";
async function e(e3, t2) {
  let n2 = "string" != typeof t2 && "HEAD" === t2.method;
  n2 && (t2 = new Request(t2, { method: "GET" }));
  let r3 = await e3.match(t2);
  return n2 && r3 && (r3 = new Response(null, r3)), r3;
}
__name(e, "e");
function t(e3, t2, n2, o2) {
  return ("string" == typeof t2 || "GET" === t2.method) && r(n2) && (n2.headers.has("Set-Cookie") && (n2 = new Response(n2.body, n2)).headers.append("Cache-Control", "private=Set-Cookie"), o2.waitUntil(e3.put(t2, n2.clone()))), n2;
}
__name(t, "t");
var n = /* @__PURE__ */ new Set([200, 203, 204, 300, 301, 404, 405, 410, 414, 501]);
function r(e3) {
  if (!n.has(e3.status)) return false;
  if (~(e3.headers.get("Vary") || "").indexOf("*")) return false;
  let t2 = e3.headers.get("Cache-Control") || "";
  return !/(private|no-cache|no-store)/i.test(t2);
}
__name(r, "r");
function o(n2) {
  return async function(r3, o2) {
    let a = await e(n2, r3);
    if (a) return a;
    o2.defer(((e3) => {
      t(n2, r3, e3, o2);
    }));
  };
}
__name(o, "o");
var s2 = caches.default;
var c = t.bind(0, s2);
var r2 = e.bind(0, s2);
var e2 = o.bind(0, s2);
var server = new Server(manifest);
var app_path = `/${manifest.appPath}`;
var immutable = `${app_path}/immutable/`;
var version_file = `${app_path}/version.json`;
var origin;
var initialized = server.init({
  // @ts-expect-error env contains environment variables and bindings
  env,
  read: /* @__PURE__ */ __name(async (file) => {
    const url = `${origin}/${file}`;
    const response = await /** @type {{ ASSETS: { fetch: typeof fetch } }} */
    env.ASSETS.fetch(
      url
    );
    if (!response.ok) {
      throw new Error(
        `read(...) failed: could not fetch ${url} (${response.status} ${response.statusText})`
      );
    }
    return response.body;
  }, "read")
});
var worker_default = {
  /**
   * @param {Request} req
   * @param {{ ASSETS: { fetch: typeof fetch } }} env
   * @param {ExecutionContext} ctx
   * @returns {Promise<Response>}
   */
  async fetch(req, env2, ctx) {
    if (!origin) {
      origin = new URL(req.url).origin;
    }
    await initialized;
    let pragma = req.headers.get("cache-control") || "";
    let res = !pragma.includes("no-cache") && await r2(req);
    if (res) return res;
    let { pathname, search } = new URL(req.url);
    try {
      pathname = decodeURIComponent(pathname);
    } catch {
    }
    const stripped_pathname = pathname.replace(/\/$/, "");
    let is_static_asset = false;
    const filename = stripped_pathname.slice(base_path.length + 1);
    if (filename) {
      is_static_asset = manifest.assets.has(filename) || manifest.assets.has(filename + "/index.html") || filename in manifest._.server_assets || filename + "/index.html" in manifest._.server_assets;
    }
    let location = pathname.at(-1) === "/" ? stripped_pathname : pathname + "/";
    if (is_static_asset || prerendered.has(pathname) || pathname === version_file || pathname.startsWith(immutable)) {
      res = await env2.ASSETS.fetch(req);
    } else if (location && prerendered.has(location)) {
      if (search) location += search;
      res = new Response("", {
        status: 308,
        headers: {
          location
        }
      });
    } else {
      res = await server.respond(req, {
        platform: {
          env: env2,
          ctx,
          context: ctx,
          // deprecated in favor of ctx
          // @ts-expect-error webworker types from worktop are not compatible with Cloudflare Workers types
          caches,
          // @ts-expect-error the type is correct but ts is confused because platform.cf uses the type from index.ts while req.cf uses the type from index.d.ts
          cf: req.cf
        },
        getClientAddress() {
          return (
            /** @type {string} */
            req.headers.get("cf-connecting-ip")
          );
        }
      });
    }
    pragma = res.headers.get("cache-control") || "";
    return pragma && res.status < 400 ? c(req, res, ctx) : res;
  }
};
export {
  worker_default as default
};
/*! Bundled license information:

cookie/index.js:
  (*!
   * cookie
   * Copyright(c) 2012-2014 Roman Shtylman
   * Copyright(c) 2015 Douglas Christopher Wilson
   * MIT Licensed
   *)
*/
//# sourceMappingURL=_worker.js.map
