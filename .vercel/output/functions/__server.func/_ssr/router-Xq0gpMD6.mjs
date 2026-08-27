import { a as require_jsx_runtime, i as __toESM, o as require_react } from "./react-dom-Bg8JldMa.mjs";
import { L as useHydrated, f as escapeHtml, u as deepEqual, z as useStore } from "./useStore-CDUn-Pf3.mjs";
import { n as useRouter } from "./useRouter-0CFKRujc.mjs";
import { a as RouterCore, c as createNonReactiveMutableStore, i as Outlet, l as createNonReactiveReadonlyStore } from "./Match-CIQeQujv.mjs";
import { t as Link } from "./link-DtBMhYOm.mjs";
import { n as apiFetch, t as Toaster$1, u as toast } from "./auth-DwXkBOsj.mjs";
import { t as createLucideIcon } from "./createLucideIcon-ujavOd5c.mjs";
import { t as Check } from "./check-Dmj_aAlz.mjs";
import { t as FileCode } from "./file-code-BGVQOvG5.mjs";
import { t as LoaderCircle } from "./loader-circle-DFt3Uw1l.mjs";
import { t as Network } from "./network-BwBW60MW.mjs";
import { t as Search } from "./search-CTEEqtmJ.mjs";
import { t as ShieldAlert } from "./shield-alert-Dgap-8Tn.mjs";
import { t as Shield } from "./shield-BYFghHxI.mjs";
import { t as TestTubeDiagonal } from "./test-tube-diagonal-p62P7U7V.mjs";
import { r as cn, t as Button } from "./button-Be6XNfWQ.mjs";
import { f as DialogTitle, i as DialogContent, l as DialogHeader, o as DialogDescription, t as Dialog } from "./dialog-D-Ndi1-6.mjs";
import { t as Input } from "./input-Dl1JBjEP.mjs";
import { t as ArrowRight } from "./arrow-right-U6vYpKy5.mjs";
import { a as SelectItem, i as SelectContent, o as SelectTrigger, r as Select, s as SelectValue } from "./select-BnMVJ1Xz.mjs";
import { n as Server, t as CircleAlert } from "./server-ByAISWDz.mjs";
import { t as CircleCheck } from "./circle-check-D15-L7Uu.mjs";
import { t as Database } from "./database-ButeV76L.mjs";
import { t as RefreshCw } from "./refresh-cw-DtQs77qW.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-iezxgvzl.mjs";
import { t as FileCodeCorner } from "./file-code-corner-D6IpSyKJ.mjs";
import { n as Terminal, t as Sparkles } from "./terminal-xT5bqDpS.mjs";
import { a as Printer, c as SheetDescription, i as MarkdownRenderer, l as SheetHeader, n as Download, o as Sheet, r as Eye, s as SheetContent, t as Copy, u as SheetTitle } from "./sheet-D3kE8oX5.mjs";
import { n as Layers, t as Cpu } from "./layers-br2jIRa4.mjs";
import { i as ZoomOut, n as Maximize2, r as ZoomIn, t as Info } from "./zoom-out-C9QSWIEG.mjs";
import { t as ShieldCheck } from "./shield-check-BMXJ1kbX.mjs";
import { t as Badge } from "./badge-wDWfF8DF.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-C9eONpze.mjs";
import { i as lazyRouteComponent, n as createFileRoute, r as createRootRouteWithContext, t as Route$16 } from "./app.repositories._id-BWODXIrR.mjs";
import { t as TriangleAlert } from "./triangle-alert-DZREVFOa.mjs";
import { t as ArrowLeft } from "./arrow-left-Dj4FI_Ms.mjs";
import { a as getScriptPreloadAttrs, c as resolveManifestCssLink, i as getAssetCrossOrigin, t as appendUniqueUserTags } from "./atom-CT83aPW7.mjs";
import { t as Zap } from "./zap-C_zat_E5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Xq0gpMD6.js
var Subscribable = class {
	constructor() {
		this.listeners = /* @__PURE__ */ new Set();
		this.subscribe = this.subscribe.bind(this);
	}
	subscribe(listener) {
		this.listeners.add(listener);
		this.onSubscribe();
		return () => {
			this.listeners.delete(listener);
			this.onUnsubscribe();
		};
	}
	hasListeners() {
		return this.listeners.size > 0;
	}
	onSubscribe() {}
	onUnsubscribe() {}
};
var FocusManager = class extends Subscribable {
	#focused;
	#cleanup;
	#setup;
	constructor() {
		super();
		this.#setup = (onFocus) => {
			if (typeof window !== "undefined" && window.addEventListener) {
				const listener = () => onFocus();
				window.addEventListener("visibilitychange", listener, false);
				return () => {
					window.removeEventListener("visibilitychange", listener);
				};
			}
		};
	}
	onSubscribe() {
		if (!this.#cleanup) this.setEventListener(this.#setup);
	}
	onUnsubscribe() {
		if (!this.hasListeners()) {
			this.#cleanup?.();
			this.#cleanup = void 0;
		}
	}
	setEventListener(setup) {
		this.#setup = setup;
		this.#cleanup?.();
		this.#cleanup = setup((focused) => {
			if (typeof focused === "boolean") this.setFocused(focused);
			else this.onFocus();
		});
	}
	setFocused(focused) {
		if (this.#focused !== focused) {
			this.#focused = focused;
			this.onFocus();
		}
	}
	onFocus() {
		const isFocused = this.isFocused();
		this.listeners.forEach((listener) => {
			listener(isFocused);
		});
	}
	isFocused() {
		if (typeof this.#focused === "boolean") return this.#focused;
		return globalThis.document?.visibilityState !== "hidden";
	}
};
var focusManager = new FocusManager();
var defaultTimeoutProvider = {
	setTimeout: (callback, delay) => setTimeout(callback, delay),
	clearTimeout: (timeoutId) => clearTimeout(timeoutId),
	setInterval: (callback, delay) => setInterval(callback, delay),
	clearInterval: (intervalId) => clearInterval(intervalId)
};
var TimeoutManager = class {
	#provider = defaultTimeoutProvider;
	#providerCalled = false;
	setTimeoutProvider(provider) {
		this.#provider = provider;
	}
	setTimeout(callback, delay) {
		return this.#provider.setTimeout(callback, delay);
	}
	clearTimeout(timeoutId) {
		this.#provider.clearTimeout(timeoutId);
	}
	setInterval(callback, delay) {
		return this.#provider.setInterval(callback, delay);
	}
	clearInterval(intervalId) {
		this.#provider.clearInterval(intervalId);
	}
};
var timeoutManager = new TimeoutManager();
function systemSetTimeoutZero(callback) {
	setTimeout(callback, 0);
}
var isServer = typeof window === "undefined" || "Deno" in globalThis;
function noop() {}
function functionalUpdate(updater, input) {
	return typeof updater === "function" ? updater(input) : updater;
}
function isValidTimeout(value) {
	return typeof value === "number" && value >= 0 && value !== Infinity;
}
function timeUntilStale(updatedAt, staleTime) {
	return Math.max(updatedAt + (staleTime || 0) - Date.now(), 0);
}
function resolveStaleTime(staleTime, query) {
	return typeof staleTime === "function" ? staleTime(query) : staleTime;
}
function resolveQueryBoolean(option, query) {
	return typeof option === "function" ? option(query) : option;
}
function matchQuery(filters, query) {
	const { type = "all", exact, fetchStatus, predicate, queryKey, stale } = filters;
	if (queryKey) {
		if (exact) {
			if (query.queryHash !== hashQueryKeyByOptions(queryKey, query.options)) return false;
		} else if (!partialMatchKey(query.queryKey, queryKey)) return false;
	}
	if (type !== "all") {
		const isActive = query.isActive();
		if (type === "active" && !isActive) return false;
		if (type === "inactive" && isActive) return false;
	}
	if (typeof stale === "boolean" && query.isStale() !== stale) return false;
	if (fetchStatus && fetchStatus !== query.state.fetchStatus) return false;
	if (predicate && !predicate(query)) return false;
	return true;
}
function matchMutation(filters, mutation) {
	const { exact, status, predicate, mutationKey } = filters;
	if (mutationKey) {
		if (!mutation.options.mutationKey) return false;
		if (exact) {
			if (hashKey(mutation.options.mutationKey) !== hashKey(mutationKey)) return false;
		} else if (!partialMatchKey(mutation.options.mutationKey, mutationKey)) return false;
	}
	if (status && mutation.state.status !== status) return false;
	if (predicate && !predicate(mutation)) return false;
	return true;
}
function hashQueryKeyByOptions(queryKey, options) {
	return (options?.queryKeyHashFn || hashKey)(queryKey);
}
function hashKey(queryKey) {
	return JSON.stringify(queryKey, (_, val) => isPlainObject(val) ? Object.keys(val).sort().reduce((result, key) => {
		result[key] = val[key];
		return result;
	}, {}) : val);
}
function partialMatchKey(a, b) {
	if (a === b) return true;
	if (typeof a !== typeof b) return false;
	if (a && b && typeof a === "object" && typeof b === "object") {
		if (Array.isArray(a) && Array.isArray(b)) {
			for (let i = 0; i < b.length; i++) if (!partialMatchKey(a[i], b[i])) return false;
			return true;
		}
		const bKeys = Object.keys(b);
		for (const key of bKeys) if (!partialMatchKey(a[key], b[key])) return false;
		return true;
	}
	return false;
}
var hasOwn = Object.prototype.hasOwnProperty;
function replaceEqualDeep(a, b, depth = 0) {
	if (a === b) return a;
	if (depth > 500) return b;
	const array = isPlainArray(a) && isPlainArray(b);
	if (!array && !(isPlainObject(a) && isPlainObject(b))) return b;
	const aSize = (array ? a : Object.keys(a)).length;
	const bItems = array ? b : Object.keys(b);
	const bSize = bItems.length;
	const copy = array ? new Array(bSize) : {};
	let equalItems = 0;
	for (let i = 0; i < bSize; i++) {
		const key = array ? i : bItems[i];
		const aItem = a[key];
		const bItem = b[key];
		if (aItem === bItem) {
			copy[key] = aItem;
			if (array ? i < aSize : hasOwn.call(a, key)) equalItems++;
			continue;
		}
		if (aItem === null || bItem === null || typeof aItem !== "object" || typeof bItem !== "object") {
			copy[key] = bItem;
			continue;
		}
		const v = replaceEqualDeep(aItem, bItem, depth + 1);
		copy[key] = v;
		if (v === aItem) equalItems++;
	}
	return aSize === bSize && equalItems === aSize ? a : copy;
}
function isPlainArray(value) {
	return Array.isArray(value) && value.length === Object.keys(value).length;
}
function isPlainObject(o) {
	if (!hasObjectPrototype(o)) return false;
	const ctor = o.constructor;
	if (ctor === void 0) return true;
	const prot = ctor.prototype;
	if (!hasObjectPrototype(prot)) return false;
	if (!prot.hasOwnProperty("isPrototypeOf")) return false;
	if (Object.getPrototypeOf(o) !== Object.prototype) return false;
	return true;
}
function hasObjectPrototype(o) {
	return Object.prototype.toString.call(o) === "[object Object]";
}
function sleep(timeout) {
	return new Promise((resolve) => {
		timeoutManager.setTimeout(resolve, timeout);
	});
}
function replaceData(prevData, data, options) {
	if (typeof options.structuralSharing === "function") return options.structuralSharing(prevData, data);
	else if (options.structuralSharing !== false) return replaceEqualDeep(prevData, data);
	return data;
}
function addToEnd(items, item, max = 0) {
	const newItems = [...items, item];
	return max && newItems.length > max ? newItems.slice(1) : newItems;
}
function addToStart(items, item, max = 0) {
	const newItems = [item, ...items];
	return max && newItems.length > max ? newItems.slice(0, -1) : newItems;
}
var skipToken = /* @__PURE__ */ Symbol();
function ensureQueryFn(options, fetchOptions) {
	if (!options.queryFn && fetchOptions?.initialPromise) return () => fetchOptions.initialPromise;
	if (!options.queryFn || options.queryFn === skipToken) return () => Promise.reject(/* @__PURE__ */ new Error(`Missing queryFn: '${options.queryHash}'`));
	return options.queryFn;
}
function addConsumeAwareSignal(object, getSignal, onCancelled) {
	let consumed = false;
	let signal;
	Object.defineProperty(object, "signal", {
		enumerable: true,
		get: () => {
			signal ??= getSignal();
			if (consumed) return signal;
			consumed = true;
			if (signal.aborted) onCancelled();
			else signal.addEventListener("abort", onCancelled, { once: true });
			return signal;
		}
	});
	return object;
}
var environmentManager = /* @__PURE__ */ (() => {
	let isServerFn = () => isServer;
	return {
		/**
		* Returns whether the current runtime should be treated as a server environment.
		*/
		isServer() {
			return isServerFn();
		},
		/**
		* Overrides the server check globally.
		*/
		setIsServer(isServerValue) {
			isServerFn = isServerValue;
		}
	};
})();
function pendingThenable() {
	let resolve;
	let reject;
	const thenable = new Promise((_resolve, _reject) => {
		resolve = _resolve;
		reject = _reject;
	});
	thenable.status = "pending";
	thenable.catch(() => {});
	function finalize(data) {
		Object.assign(thenable, data);
		delete thenable.resolve;
		delete thenable.reject;
	}
	thenable.resolve = (value) => {
		finalize({
			status: "fulfilled",
			value
		});
		resolve(value);
	};
	thenable.reject = (reason) => {
		finalize({
			status: "rejected",
			reason
		});
		reject(reason);
	};
	return thenable;
}
var defaultScheduler = systemSetTimeoutZero;
function createNotifyManager() {
	let queue = [];
	let transactions = 0;
	let notifyFn = (callback) => {
		callback();
	};
	let batchNotifyFn = (callback) => {
		callback();
	};
	let scheduleFn = defaultScheduler;
	const schedule = (callback) => {
		if (transactions) queue.push(callback);
		else scheduleFn(() => {
			notifyFn(callback);
		});
	};
	const flush = () => {
		const originalQueue = queue;
		queue = [];
		if (originalQueue.length) scheduleFn(() => {
			batchNotifyFn(() => {
				originalQueue.forEach((callback) => {
					notifyFn(callback);
				});
			});
		});
	};
	return {
		batch: (callback) => {
			let result;
			transactions++;
			try {
				result = callback();
			} finally {
				transactions--;
				if (!transactions) flush();
			}
			return result;
		},
		/**
		* All calls to the wrapped function will be batched.
		*/
		batchCalls: (callback) => {
			return (...args) => {
				schedule(() => {
					callback(...args);
				});
			};
		},
		schedule,
		/**
		* Use this method to set a custom notify function.
		* This can be used to for example wrap notifications with `React.act` while running tests.
		*/
		setNotifyFunction: (fn) => {
			notifyFn = fn;
		},
		/**
		* Use this method to set a custom function to batch notifications together into a single tick.
		* By default React Query will use the batch function provided by ReactDOM or React Native.
		*/
		setBatchNotifyFunction: (fn) => {
			batchNotifyFn = fn;
		},
		setScheduler: (fn) => {
			scheduleFn = fn;
		}
	};
}
var notifyManager = createNotifyManager();
var OnlineManager = class extends Subscribable {
	#online = true;
	#cleanup;
	#setup;
	constructor() {
		super();
		this.#setup = (onOnline) => {
			if (typeof window !== "undefined" && window.addEventListener) {
				const onlineListener = () => onOnline(true);
				const offlineListener = () => onOnline(false);
				window.addEventListener("online", onlineListener, false);
				window.addEventListener("offline", offlineListener, false);
				return () => {
					window.removeEventListener("online", onlineListener);
					window.removeEventListener("offline", offlineListener);
				};
			}
		};
	}
	onSubscribe() {
		if (!this.#cleanup) this.setEventListener(this.#setup);
	}
	onUnsubscribe() {
		if (!this.hasListeners()) {
			this.#cleanup?.();
			this.#cleanup = void 0;
		}
	}
	setEventListener(setup) {
		this.#setup = setup;
		this.#cleanup?.();
		this.#cleanup = setup(this.setOnline.bind(this));
	}
	setOnline(online) {
		if (this.#online !== online) {
			this.#online = online;
			this.listeners.forEach((listener) => {
				listener(online);
			});
		}
	}
	isOnline() {
		return this.#online;
	}
};
var onlineManager = new OnlineManager();
function defaultRetryDelay(failureCount) {
	return Math.min(1e3 * 2 ** failureCount, 3e4);
}
function canFetch(networkMode) {
	return (networkMode ?? "online") === "online" ? onlineManager.isOnline() : true;
}
var CancelledError = class extends Error {
	constructor(options) {
		super("CancelledError");
		this.revert = options?.revert;
		this.silent = options?.silent;
	}
};
function createRetryer(config) {
	let isRetryCancelled = false;
	let failureCount = 0;
	let continueFn;
	const thenable = pendingThenable();
	const isResolved = () => thenable.status !== "pending";
	const cancel = (cancelOptions) => {
		if (!isResolved()) {
			const error = new CancelledError(cancelOptions);
			reject(error);
			config.onCancel?.(error);
		}
	};
	const cancelRetry = () => {
		isRetryCancelled = true;
	};
	const continueRetry = () => {
		isRetryCancelled = false;
	};
	const canContinue = () => focusManager.isFocused() && (config.networkMode === "always" || onlineManager.isOnline()) && config.canRun();
	const canStart = () => canFetch(config.networkMode) && config.canRun();
	const resolve = (value) => {
		if (!isResolved()) {
			continueFn?.();
			thenable.resolve(value);
		}
	};
	const reject = (value) => {
		if (!isResolved()) {
			continueFn?.();
			thenable.reject(value);
		}
	};
	const pause = () => {
		return new Promise((continueResolve) => {
			continueFn = (value) => {
				if (isResolved() || canContinue()) continueResolve(value);
			};
			config.onPause?.();
		}).then(() => {
			continueFn = void 0;
			if (!isResolved()) config.onContinue?.();
		});
	};
	const run = () => {
		if (isResolved()) return;
		let promiseOrValue;
		const initialPromise = failureCount === 0 ? config.initialPromise : void 0;
		try {
			promiseOrValue = initialPromise ?? config.fn();
		} catch (error) {
			promiseOrValue = Promise.reject(error);
		}
		Promise.resolve(promiseOrValue).then(resolve).catch((error) => {
			if (isResolved()) return;
			const retry = config.retry ?? (environmentManager.isServer() ? 0 : 3);
			const retryDelay = config.retryDelay ?? defaultRetryDelay;
			const delay = typeof retryDelay === "function" ? retryDelay(failureCount, error) : retryDelay;
			const shouldRetry = retry === true || typeof retry === "number" && failureCount < retry || typeof retry === "function" && retry(failureCount, error);
			if (isRetryCancelled || !shouldRetry) {
				reject(error);
				return;
			}
			failureCount++;
			config.onFail?.(failureCount, error);
			sleep(delay).then(() => {
				return canContinue() ? void 0 : pause();
			}).then(() => {
				if (isRetryCancelled) reject(error);
				else run();
			});
		});
	};
	return {
		promise: thenable,
		status: () => thenable.status,
		cancel,
		continue: () => {
			continueFn?.();
			return thenable;
		},
		cancelRetry,
		continueRetry,
		canStart,
		start: () => {
			if (canStart()) run();
			else pause().then(run);
			return thenable;
		}
	};
}
var Removable = class {
	#gcTimeout;
	destroy() {
		this.clearGcTimeout();
	}
	scheduleGc() {
		this.clearGcTimeout();
		if (isValidTimeout(this.gcTime)) this.#gcTimeout = timeoutManager.setTimeout(() => {
			this.optionalRemove();
		}, this.gcTime);
	}
	updateGcTime(newGcTime) {
		this.gcTime = Math.max(this.gcTime || 0, newGcTime ?? (environmentManager.isServer() ? Infinity : 300 * 1e3));
	}
	clearGcTimeout() {
		if (this.#gcTimeout !== void 0) {
			timeoutManager.clearTimeout(this.#gcTimeout);
			this.#gcTimeout = void 0;
		}
	}
};
function infiniteQueryBehavior(pages) {
	return { onFetch: (context, query) => {
		const options = context.options;
		const direction = context.fetchOptions?.meta?.fetchMore?.direction;
		const oldPages = context.state.data?.pages || [];
		const oldPageParams = context.state.data?.pageParams || [];
		let result = {
			pages: [],
			pageParams: []
		};
		let currentPage = 0;
		const fetchFn = async () => {
			let cancelled = false;
			const addSignalProperty = (object) => {
				addConsumeAwareSignal(object, () => context.signal, () => cancelled = true);
			};
			const queryFn = ensureQueryFn(context.options, context.fetchOptions);
			const fetchPage = async (data, param, previous) => {
				if (cancelled) return Promise.reject(context.signal.reason);
				if (param == null && data.pages.length) return Promise.resolve(data);
				const createQueryFnContext = () => {
					const queryFnContext2 = {
						client: context.client,
						queryKey: context.queryKey,
						pageParam: param,
						direction: previous ? "backward" : "forward",
						meta: context.options.meta
					};
					addSignalProperty(queryFnContext2);
					return queryFnContext2;
				};
				const queryFnContext = createQueryFnContext();
				const page = await queryFn(queryFnContext);
				const { maxPages } = context.options;
				const addTo = previous ? addToStart : addToEnd;
				return {
					pages: addTo(data.pages, page, maxPages),
					pageParams: addTo(data.pageParams, param, maxPages)
				};
			};
			if (direction && oldPages.length) {
				const previous = direction === "backward";
				const pageParamFn = previous ? getPreviousPageParam : getNextPageParam;
				const oldData = {
					pages: oldPages,
					pageParams: oldPageParams
				};
				result = await fetchPage(oldData, pageParamFn(options, oldData), previous);
			} else {
				const remainingPages = pages ?? oldPages.length;
				do {
					const param = currentPage === 0 ? oldPageParams[0] ?? options.initialPageParam : getNextPageParam(options, result);
					if (currentPage > 0 && param == null) break;
					result = await fetchPage(result, param);
					currentPage++;
				} while (currentPage < remainingPages);
			}
			return result;
		};
		if (context.options.persister) context.fetchFn = () => {
			return context.options.persister?.(fetchFn, {
				client: context.client,
				queryKey: context.queryKey,
				meta: context.options.meta,
				signal: context.signal
			}, query);
		};
		else context.fetchFn = fetchFn;
	} };
}
function getNextPageParam(options, { pages, pageParams }) {
	const lastIndex = pages.length - 1;
	return pages.length > 0 ? options.getNextPageParam(pages[lastIndex], pages, pageParams[lastIndex], pageParams) : void 0;
}
function getPreviousPageParam(options, { pages, pageParams }) {
	return pages.length > 0 ? options.getPreviousPageParam?.(pages[0], pages, pageParams[0], pageParams) : void 0;
}
var Query = class extends Removable {
	#queryType;
	#initialState;
	#revertState;
	#cache;
	#client;
	#retryer;
	#defaultOptions;
	#abortSignalConsumed;
	constructor(config) {
		super();
		this.#abortSignalConsumed = false;
		this.#defaultOptions = config.defaultOptions;
		this.setOptions(config.options);
		this.observers = [];
		this.#client = config.client;
		this.#cache = this.#client.getQueryCache();
		this.queryKey = config.queryKey;
		this.queryHash = config.queryHash;
		this.#initialState = getDefaultState$1(this.options);
		this.state = config.state ?? this.#initialState;
		this.scheduleGc();
	}
	get meta() {
		return this.options.meta;
	}
	get queryType() {
		return this.#queryType;
	}
	get promise() {
		return this.#retryer?.promise;
	}
	setOptions(options) {
		this.options = {
			...this.#defaultOptions,
			...options
		};
		if (options?._type) this.#queryType = options._type;
		this.updateGcTime(this.options.gcTime);
		if (this.state && this.state.data === void 0) {
			const defaultState = getDefaultState$1(this.options);
			if (defaultState.data !== void 0) {
				this.setState(successState(defaultState.data, defaultState.dataUpdatedAt));
				this.#initialState = defaultState;
			}
		}
	}
	optionalRemove() {
		if (!this.observers.length && this.state.fetchStatus === "idle") this.#cache.remove(this);
	}
	setData(newData, options) {
		const data = replaceData(this.state.data, newData, this.options);
		this.#dispatch({
			data,
			type: "success",
			dataUpdatedAt: options?.updatedAt,
			manual: options?.manual
		});
		return data;
	}
	setState(state) {
		this.#dispatch({
			type: "setState",
			state
		});
	}
	cancel(options) {
		const promise = this.#retryer?.promise;
		this.#retryer?.cancel(options);
		return promise ? promise.then(noop).catch(noop) : Promise.resolve();
	}
	destroy() {
		super.destroy();
		this.cancel({ silent: true });
	}
	get resetState() {
		return this.#initialState;
	}
	reset() {
		this.destroy();
		this.setState(this.resetState);
	}
	isActive() {
		return this.observers.some((observer) => resolveQueryBoolean(observer.options.enabled, this) !== false);
	}
	isDisabled() {
		if (this.getObserversCount() > 0) return !this.isActive();
		return this.options.queryFn === skipToken || !this.isFetched();
	}
	isFetched() {
		return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
	}
	isStatic() {
		if (this.getObserversCount() > 0) return this.observers.some((observer) => resolveStaleTime(observer.options.staleTime, this) === "static");
		return false;
	}
	isStale() {
		if (this.getObserversCount() > 0) return this.observers.some((observer) => observer.getCurrentResult().isStale);
		return this.state.data === void 0 || this.state.isInvalidated;
	}
	isStaleByTime(staleTime = 0) {
		if (this.state.data === void 0) return true;
		if (staleTime === "static") return false;
		if (this.state.isInvalidated) return true;
		return !timeUntilStale(this.state.dataUpdatedAt, staleTime);
	}
	onFocus() {
		this.observers.find((x) => x.shouldFetchOnWindowFocus())?.refetch({ cancelRefetch: false });
		this.#retryer?.continue();
	}
	onOnline() {
		this.observers.find((x) => x.shouldFetchOnReconnect())?.refetch({ cancelRefetch: false });
		this.#retryer?.continue();
	}
	addObserver(observer) {
		if (!this.observers.includes(observer)) {
			this.observers.push(observer);
			this.clearGcTimeout();
			this.#cache.notify({
				type: "observerAdded",
				query: this,
				observer
			});
		}
	}
	removeObserver(observer) {
		if (this.observers.includes(observer)) {
			this.observers = this.observers.filter((x) => x !== observer);
			if (!this.observers.length) {
				if (this.#retryer) if (this.#abortSignalConsumed || this.#isInitialPausedFetch()) this.#retryer.cancel({ revert: true });
				else this.#retryer.cancelRetry();
				this.scheduleGc();
			}
			this.#cache.notify({
				type: "observerRemoved",
				query: this,
				observer
			});
		}
	}
	getObserversCount() {
		return this.observers.length;
	}
	#isInitialPausedFetch() {
		return this.state.fetchStatus === "paused" && this.state.status === "pending";
	}
	invalidate() {
		if (!this.state.isInvalidated) this.#dispatch({ type: "invalidate" });
	}
	async fetch(options, fetchOptions) {
		if (this.state.fetchStatus !== "idle" && this.#retryer?.status() !== "rejected") {
			if (this.state.data !== void 0 && fetchOptions?.cancelRefetch) this.cancel({ silent: true });
			else if (this.#retryer) {
				this.#retryer.continueRetry();
				return this.#retryer.promise;
			}
		}
		if (options) this.setOptions(options);
		if (!this.options.queryFn) {
			const observer = this.observers.find((x) => x.options.queryFn);
			if (observer) this.setOptions(observer.options);
		}
		const abortController = new AbortController();
		const addSignalProperty = (object) => {
			Object.defineProperty(object, "signal", {
				enumerable: true,
				get: () => {
					this.#abortSignalConsumed = true;
					return abortController.signal;
				}
			});
		};
		const fetchFn = () => {
			const queryFn = ensureQueryFn(this.options, fetchOptions);
			const createQueryFnContext = () => {
				const queryFnContext2 = {
					client: this.#client,
					queryKey: this.queryKey,
					meta: this.meta
				};
				addSignalProperty(queryFnContext2);
				return queryFnContext2;
			};
			const queryFnContext = createQueryFnContext();
			this.#abortSignalConsumed = false;
			if (this.options.persister) return this.options.persister(queryFn, queryFnContext, this);
			return queryFn(queryFnContext);
		};
		const createFetchContext = () => {
			const context2 = {
				fetchOptions,
				options: this.options,
				queryKey: this.queryKey,
				client: this.#client,
				state: this.state,
				fetchFn
			};
			addSignalProperty(context2);
			return context2;
		};
		const context = createFetchContext();
		(this.#queryType === "infinite" ? infiniteQueryBehavior(this.options.pages) : this.options.behavior)?.onFetch(context, this);
		this.#revertState = this.state;
		if (this.state.fetchStatus === "idle" || this.state.fetchMeta !== context.fetchOptions?.meta) this.#dispatch({
			type: "fetch",
			meta: context.fetchOptions?.meta
		});
		this.#retryer = createRetryer({
			initialPromise: fetchOptions?.initialPromise,
			fn: context.fetchFn,
			onCancel: (error) => {
				if (error instanceof CancelledError && error.revert) this.setState({
					...this.#revertState,
					fetchStatus: "idle"
				});
				abortController.abort();
			},
			onFail: (failureCount, error) => {
				this.#dispatch({
					type: "failed",
					failureCount,
					error
				});
			},
			onPause: () => {
				this.#dispatch({ type: "pause" });
			},
			onContinue: () => {
				this.#dispatch({ type: "continue" });
			},
			retry: context.options.retry,
			retryDelay: context.options.retryDelay,
			networkMode: context.options.networkMode,
			canRun: () => true
		});
		try {
			const data = await this.#retryer.start();
			if (data === void 0) throw new Error(`${this.queryHash} data is undefined`);
			this.setData(data);
			this.#cache.config.onSuccess?.(data, this);
			this.#cache.config.onSettled?.(data, this.state.error, this);
			return data;
		} catch (error) {
			if (error instanceof CancelledError) {
				if (error.silent) return this.#retryer.promise;
				else if (error.revert) {
					if (this.state.data === void 0) throw error;
					return this.state.data;
				}
			}
			this.#dispatch({
				type: "error",
				error
			});
			this.#cache.config.onError?.(error, this);
			this.#cache.config.onSettled?.(this.state.data, error, this);
			throw error;
		} finally {
			this.scheduleGc();
		}
	}
	#dispatch(action) {
		const reducer = (state) => {
			switch (action.type) {
				case "failed": return {
					...state,
					fetchFailureCount: action.failureCount,
					fetchFailureReason: action.error
				};
				case "pause": return {
					...state,
					fetchStatus: "paused"
				};
				case "continue": return {
					...state,
					fetchStatus: "fetching"
				};
				case "fetch": return {
					...state,
					...fetchState(state.data, this.options),
					fetchMeta: action.meta ?? null
				};
				case "success":
					const newState = {
						...state,
						...successState(action.data, action.dataUpdatedAt),
						dataUpdateCount: state.dataUpdateCount + 1,
						...!action.manual && {
							fetchStatus: "idle",
							fetchFailureCount: 0,
							fetchFailureReason: null
						}
					};
					this.#revertState = action.manual ? newState : void 0;
					return newState;
				case "error":
					const error = action.error;
					return {
						...state,
						error,
						errorUpdateCount: state.errorUpdateCount + 1,
						errorUpdatedAt: Date.now(),
						fetchFailureCount: state.fetchFailureCount + 1,
						fetchFailureReason: error,
						fetchStatus: "idle",
						status: "error",
						isInvalidated: true
					};
				case "invalidate": return {
					...state,
					isInvalidated: true
				};
				case "setState": return {
					...state,
					...action.state
				};
			}
		};
		this.state = reducer(this.state);
		notifyManager.batch(() => {
			this.observers.forEach((observer) => {
				observer.onQueryUpdate();
			});
			this.#cache.notify({
				query: this,
				type: "updated",
				action
			});
		});
	}
};
function fetchState(data, options) {
	return {
		fetchFailureCount: 0,
		fetchFailureReason: null,
		fetchStatus: canFetch(options.networkMode) ? "fetching" : "paused",
		...data === void 0 && {
			error: null,
			status: "pending"
		}
	};
}
function successState(data, dataUpdatedAt) {
	return {
		data,
		dataUpdatedAt: dataUpdatedAt ?? Date.now(),
		error: null,
		isInvalidated: false,
		status: "success"
	};
}
function getDefaultState$1(options) {
	const data = typeof options.initialData === "function" ? options.initialData() : options.initialData;
	const hasData = data !== void 0;
	const initialDataUpdatedAt = hasData ? typeof options.initialDataUpdatedAt === "function" ? options.initialDataUpdatedAt() : options.initialDataUpdatedAt : 0;
	return {
		data,
		dataUpdateCount: 0,
		dataUpdatedAt: hasData ? initialDataUpdatedAt ?? Date.now() : 0,
		error: null,
		errorUpdateCount: 0,
		errorUpdatedAt: 0,
		fetchFailureCount: 0,
		fetchFailureReason: null,
		fetchMeta: null,
		isInvalidated: false,
		status: hasData ? "success" : "pending",
		fetchStatus: "idle"
	};
}
var Mutation = class extends Removable {
	#client;
	#observers;
	#mutationCache;
	#retryer;
	constructor(config) {
		super();
		this.#client = config.client;
		this.mutationId = config.mutationId;
		this.#mutationCache = config.mutationCache;
		this.#observers = [];
		this.state = config.state || getDefaultState();
		this.setOptions(config.options);
		this.scheduleGc();
	}
	setOptions(options) {
		this.options = options;
		this.updateGcTime(this.options.gcTime);
	}
	get meta() {
		return this.options.meta;
	}
	addObserver(observer) {
		if (!this.#observers.includes(observer)) {
			this.#observers.push(observer);
			this.clearGcTimeout();
			this.#mutationCache.notify({
				type: "observerAdded",
				mutation: this,
				observer
			});
		}
	}
	removeObserver(observer) {
		this.#observers = this.#observers.filter((x) => x !== observer);
		this.scheduleGc();
		this.#mutationCache.notify({
			type: "observerRemoved",
			mutation: this,
			observer
		});
	}
	optionalRemove() {
		if (!this.#observers.length) if (this.state.status === "pending") this.scheduleGc();
		else this.#mutationCache.remove(this);
	}
	continue() {
		return this.#retryer?.continue() ?? this.execute(this.state.variables);
	}
	async execute(variables) {
		const onContinue = () => {
			this.#dispatch({ type: "continue" });
		};
		const mutationFnContext = {
			client: this.#client,
			meta: this.options.meta,
			mutationKey: this.options.mutationKey
		};
		this.#retryer = createRetryer({
			fn: () => {
				if (!this.options.mutationFn) return Promise.reject(/* @__PURE__ */ new Error("No mutationFn found"));
				return this.options.mutationFn(variables, mutationFnContext);
			},
			onFail: (failureCount, error) => {
				this.#dispatch({
					type: "failed",
					failureCount,
					error
				});
			},
			onPause: () => {
				this.#dispatch({ type: "pause" });
			},
			onContinue,
			retry: this.options.retry ?? 0,
			retryDelay: this.options.retryDelay,
			networkMode: this.options.networkMode,
			canRun: () => this.#mutationCache.canRun(this)
		});
		const restored = this.state.status === "pending";
		const isPaused = !this.#retryer.canStart();
		try {
			if (restored) onContinue();
			else {
				this.#dispatch({
					type: "pending",
					variables,
					isPaused
				});
				if (this.#mutationCache.config.onMutate) await this.#mutationCache.config.onMutate(variables, this, mutationFnContext);
				const context = await this.options.onMutate?.(variables, mutationFnContext);
				if (context !== this.state.context) this.#dispatch({
					type: "pending",
					context,
					variables,
					isPaused
				});
			}
			const data = await this.#retryer.start();
			await this.#mutationCache.config.onSuccess?.(data, variables, this.state.context, this, mutationFnContext);
			await this.options.onSuccess?.(data, variables, this.state.context, mutationFnContext);
			await this.#mutationCache.config.onSettled?.(data, null, this.state.variables, this.state.context, this, mutationFnContext);
			await this.options.onSettled?.(data, null, variables, this.state.context, mutationFnContext);
			this.#dispatch({
				type: "success",
				data
			});
			return data;
		} catch (error) {
			try {
				await this.#mutationCache.config.onError?.(error, variables, this.state.context, this, mutationFnContext);
			} catch (e) {
				Promise.reject(e);
			}
			try {
				await this.options.onError?.(error, variables, this.state.context, mutationFnContext);
			} catch (e) {
				Promise.reject(e);
			}
			try {
				await this.#mutationCache.config.onSettled?.(void 0, error, this.state.variables, this.state.context, this, mutationFnContext);
			} catch (e) {
				Promise.reject(e);
			}
			try {
				await this.options.onSettled?.(void 0, error, variables, this.state.context, mutationFnContext);
			} catch (e) {
				Promise.reject(e);
			}
			this.#dispatch({
				type: "error",
				error
			});
			throw error;
		} finally {
			this.#mutationCache.runNext(this);
		}
	}
	#dispatch(action) {
		const reducer = (state) => {
			switch (action.type) {
				case "failed": return {
					...state,
					failureCount: action.failureCount,
					failureReason: action.error
				};
				case "pause": return {
					...state,
					isPaused: true
				};
				case "continue": return {
					...state,
					isPaused: false
				};
				case "pending": return {
					...state,
					context: action.context,
					data: void 0,
					failureCount: 0,
					failureReason: null,
					error: null,
					isPaused: action.isPaused,
					status: "pending",
					variables: action.variables,
					submittedAt: Date.now()
				};
				case "success": return {
					...state,
					data: action.data,
					failureCount: 0,
					failureReason: null,
					error: null,
					status: "success",
					isPaused: false
				};
				case "error": return {
					...state,
					data: void 0,
					error: action.error,
					failureCount: state.failureCount + 1,
					failureReason: action.error,
					isPaused: false,
					status: "error"
				};
			}
		};
		this.state = reducer(this.state);
		notifyManager.batch(() => {
			this.#observers.forEach((observer) => {
				observer.onMutationUpdate(action);
			});
			this.#mutationCache.notify({
				mutation: this,
				type: "updated",
				action
			});
		});
	}
};
function getDefaultState() {
	return {
		context: void 0,
		data: void 0,
		error: null,
		failureCount: 0,
		failureReason: null,
		isPaused: false,
		status: "idle",
		variables: void 0,
		submittedAt: 0
	};
}
var MutationCache = class extends Subscribable {
	constructor(config = {}) {
		super();
		this.config = config;
		this.#mutations = /* @__PURE__ */ new Set();
		this.#scopes = /* @__PURE__ */ new Map();
		this.#mutationId = 0;
	}
	#mutations;
	#scopes;
	#mutationId;
	build(client, options, state) {
		const mutation = new Mutation({
			client,
			mutationCache: this,
			mutationId: ++this.#mutationId,
			options: client.defaultMutationOptions(options),
			state
		});
		this.add(mutation);
		return mutation;
	}
	add(mutation) {
		this.#mutations.add(mutation);
		const scope = scopeFor(mutation);
		if (typeof scope === "string") {
			const scopedMutations = this.#scopes.get(scope);
			if (scopedMutations) scopedMutations.push(mutation);
			else this.#scopes.set(scope, [mutation]);
		}
		this.notify({
			type: "added",
			mutation
		});
	}
	remove(mutation) {
		if (this.#mutations.delete(mutation)) {
			const scope = scopeFor(mutation);
			if (typeof scope === "string") {
				const scopedMutations = this.#scopes.get(scope);
				if (scopedMutations) {
					if (scopedMutations.length > 1) {
						const index = scopedMutations.indexOf(mutation);
						if (index !== -1) scopedMutations.splice(index, 1);
					} else if (scopedMutations[0] === mutation) this.#scopes.delete(scope);
				}
			}
		}
		this.notify({
			type: "removed",
			mutation
		});
	}
	canRun(mutation) {
		const scope = scopeFor(mutation);
		if (typeof scope === "string") {
			const firstPendingMutation = this.#scopes.get(scope)?.find((m) => m.state.status === "pending");
			return !firstPendingMutation || firstPendingMutation === mutation;
		} else return true;
	}
	runNext(mutation) {
		const scope = scopeFor(mutation);
		if (typeof scope === "string") return (this.#scopes.get(scope)?.find((m) => m !== mutation && m.state.isPaused))?.continue() ?? Promise.resolve();
		else return Promise.resolve();
	}
	clear() {
		notifyManager.batch(() => {
			this.#mutations.forEach((mutation) => {
				this.notify({
					type: "removed",
					mutation
				});
			});
			this.#mutations.clear();
			this.#scopes.clear();
		});
	}
	getAll() {
		return Array.from(this.#mutations);
	}
	find(filters) {
		const defaultedFilters = {
			exact: true,
			...filters
		};
		return this.getAll().find((mutation) => matchMutation(defaultedFilters, mutation));
	}
	findAll(filters = {}) {
		return this.getAll().filter((mutation) => matchMutation(filters, mutation));
	}
	notify(event) {
		notifyManager.batch(() => {
			this.listeners.forEach((listener) => {
				listener(event);
			});
		});
	}
	resumePausedMutations() {
		const pausedMutations = this.getAll().filter((x) => x.state.isPaused);
		return notifyManager.batch(() => Promise.all(pausedMutations.map((mutation) => mutation.continue().catch(noop))));
	}
};
function scopeFor(mutation) {
	return mutation.options.scope?.id;
}
var QueryCache = class extends Subscribable {
	constructor(config = {}) {
		super();
		this.config = config;
		this.#queries = /* @__PURE__ */ new Map();
	}
	#queries;
	build(client, options, state) {
		const queryKey = options.queryKey;
		const queryHash = options.queryHash ?? hashQueryKeyByOptions(queryKey, options);
		let query = this.get(queryHash);
		if (!query) {
			query = new Query({
				client,
				queryKey,
				queryHash,
				options: client.defaultQueryOptions(options),
				state,
				defaultOptions: client.getQueryDefaults(queryKey)
			});
			this.add(query);
		}
		return query;
	}
	add(query) {
		if (!this.#queries.has(query.queryHash)) {
			this.#queries.set(query.queryHash, query);
			this.notify({
				type: "added",
				query
			});
		}
	}
	remove(query) {
		const queryInMap = this.#queries.get(query.queryHash);
		if (queryInMap) {
			query.destroy();
			if (queryInMap === query) this.#queries.delete(query.queryHash);
			this.notify({
				type: "removed",
				query
			});
		}
	}
	clear() {
		notifyManager.batch(() => {
			this.getAll().forEach((query) => {
				this.remove(query);
			});
		});
	}
	get(queryHash) {
		return this.#queries.get(queryHash);
	}
	getAll() {
		return [...this.#queries.values()];
	}
	find(filters) {
		const defaultedFilters = {
			exact: true,
			...filters
		};
		return this.getAll().find((query) => matchQuery(defaultedFilters, query));
	}
	findAll(filters = {}) {
		const queries = this.getAll();
		return Object.keys(filters).length > 0 ? queries.filter((query) => matchQuery(filters, query)) : queries;
	}
	notify(event) {
		notifyManager.batch(() => {
			this.listeners.forEach((listener) => {
				listener(event);
			});
		});
	}
	onFocus() {
		notifyManager.batch(() => {
			this.getAll().forEach((query) => {
				query.onFocus();
			});
		});
	}
	onOnline() {
		notifyManager.batch(() => {
			this.getAll().forEach((query) => {
				query.onOnline();
			});
		});
	}
};
var QueryClient = class {
	#queryCache;
	#mutationCache;
	#defaultOptions;
	#queryDefaults;
	#mutationDefaults;
	#mountCount;
	#unsubscribeFocus;
	#unsubscribeOnline;
	constructor(config = {}) {
		this.#queryCache = config.queryCache || new QueryCache();
		this.#mutationCache = config.mutationCache || new MutationCache();
		this.#defaultOptions = config.defaultOptions || {};
		this.#queryDefaults = /* @__PURE__ */ new Map();
		this.#mutationDefaults = /* @__PURE__ */ new Map();
		this.#mountCount = 0;
	}
	mount() {
		this.#mountCount++;
		if (this.#mountCount !== 1) return;
		this.#unsubscribeFocus = focusManager.subscribe(async (focused) => {
			if (focused) {
				await this.resumePausedMutations();
				this.#queryCache.onFocus();
			}
		});
		this.#unsubscribeOnline = onlineManager.subscribe(async (online) => {
			if (online) {
				await this.resumePausedMutations();
				this.#queryCache.onOnline();
			}
		});
	}
	unmount() {
		this.#mountCount--;
		if (this.#mountCount !== 0) return;
		this.#unsubscribeFocus?.();
		this.#unsubscribeFocus = void 0;
		this.#unsubscribeOnline?.();
		this.#unsubscribeOnline = void 0;
	}
	isFetching(filters) {
		return this.#queryCache.findAll({
			...filters,
			fetchStatus: "fetching"
		}).length;
	}
	isMutating(filters) {
		return this.#mutationCache.findAll({
			...filters,
			status: "pending"
		}).length;
	}
	/**
	* Imperative (non-reactive) way to retrieve data for a QueryKey.
	* Should only be used in callbacks or functions where reading the latest data is necessary, e.g. for optimistic updates.
	*
	* Hint: Do not use this function inside a component, because it won't receive updates.
	* Use `useQuery` to create a `QueryObserver` that subscribes to changes.
	*/
	getQueryData(queryKey) {
		const options = this.defaultQueryOptions({ queryKey });
		return this.#queryCache.get(options.queryHash)?.state.data;
	}
	ensureQueryData(options) {
		const defaultedOptions = this.defaultQueryOptions(options);
		const query = this.#queryCache.build(this, defaultedOptions);
		const cachedData = query.state.data;
		if (cachedData === void 0) return this.fetchQuery(options);
		if (options.revalidateIfStale && query.isStaleByTime(resolveStaleTime(defaultedOptions.staleTime, query))) this.prefetchQuery(defaultedOptions);
		return Promise.resolve(cachedData);
	}
	getQueriesData(filters) {
		return this.#queryCache.findAll(filters).map(({ queryKey, state }) => {
			return [queryKey, state.data];
		});
	}
	setQueryData(queryKey, updater, options) {
		const defaultedOptions = this.defaultQueryOptions({ queryKey });
		const prevData = this.#queryCache.get(defaultedOptions.queryHash)?.state.data;
		const data = functionalUpdate(updater, prevData);
		if (data === void 0) return;
		return this.#queryCache.build(this, defaultedOptions).setData(data, {
			...options,
			manual: true
		});
	}
	setQueriesData(filters, updater, options) {
		return notifyManager.batch(() => this.#queryCache.findAll(filters).map(({ queryKey }) => [queryKey, this.setQueryData(queryKey, updater, options)]));
	}
	getQueryState(queryKey) {
		const options = this.defaultQueryOptions({ queryKey });
		return this.#queryCache.get(options.queryHash)?.state;
	}
	removeQueries(filters) {
		const queryCache = this.#queryCache;
		notifyManager.batch(() => {
			queryCache.findAll(filters).forEach((query) => {
				queryCache.remove(query);
			});
		});
	}
	resetQueries(filters, options) {
		const queryCache = this.#queryCache;
		return notifyManager.batch(() => {
			queryCache.findAll(filters).forEach((query) => {
				query.reset();
			});
			return this.refetchQueries({
				type: "active",
				...filters
			}, options);
		});
	}
	cancelQueries(filters, cancelOptions = {}) {
		const defaultedCancelOptions = {
			revert: true,
			...cancelOptions
		};
		const promises = notifyManager.batch(() => this.#queryCache.findAll(filters).map((query) => query.cancel(defaultedCancelOptions)));
		return Promise.all(promises).then(noop).catch(noop);
	}
	invalidateQueries(filters, options = {}) {
		return notifyManager.batch(() => {
			this.#queryCache.findAll(filters).forEach((query) => {
				query.invalidate();
			});
			if (filters?.refetchType === "none") return Promise.resolve();
			return this.refetchQueries({
				...filters,
				type: filters?.refetchType ?? filters?.type ?? "active"
			}, options);
		});
	}
	refetchQueries(filters, options = {}) {
		const fetchOptions = {
			...options,
			cancelRefetch: options.cancelRefetch ?? true
		};
		const promises = notifyManager.batch(() => this.#queryCache.findAll(filters).filter((query) => !query.isDisabled() && !query.isStatic()).map((query) => {
			let promise = query.fetch(void 0, fetchOptions);
			if (!fetchOptions.throwOnError) promise = promise.catch(noop);
			return query.state.fetchStatus === "paused" ? Promise.resolve() : promise;
		}));
		return Promise.all(promises).then(noop);
	}
	fetchQuery(options) {
		const defaultedOptions = this.defaultQueryOptions(options);
		if (defaultedOptions.retry === void 0) defaultedOptions.retry = false;
		const query = this.#queryCache.build(this, defaultedOptions);
		return query.isStaleByTime(resolveStaleTime(defaultedOptions.staleTime, query)) ? query.fetch(defaultedOptions) : Promise.resolve(query.state.data);
	}
	prefetchQuery(options) {
		return this.fetchQuery(options).then(noop).catch(noop);
	}
	fetchInfiniteQuery(options) {
		options._type = "infinite";
		return this.fetchQuery(options);
	}
	prefetchInfiniteQuery(options) {
		return this.fetchInfiniteQuery(options).then(noop).catch(noop);
	}
	ensureInfiniteQueryData(options) {
		options._type = "infinite";
		return this.ensureQueryData(options);
	}
	resumePausedMutations() {
		if (onlineManager.isOnline()) return this.#mutationCache.resumePausedMutations();
		return Promise.resolve();
	}
	getQueryCache() {
		return this.#queryCache;
	}
	getMutationCache() {
		return this.#mutationCache;
	}
	getDefaultOptions() {
		return this.#defaultOptions;
	}
	setDefaultOptions(options) {
		this.#defaultOptions = options;
	}
	setQueryDefaults(queryKey, options) {
		this.#queryDefaults.set(hashKey(queryKey), {
			queryKey,
			defaultOptions: options
		});
	}
	getQueryDefaults(queryKey) {
		const defaults = [...this.#queryDefaults.values()];
		const result = {};
		defaults.forEach((queryDefault) => {
			if (partialMatchKey(queryKey, queryDefault.queryKey)) Object.assign(result, queryDefault.defaultOptions);
		});
		return result;
	}
	setMutationDefaults(mutationKey, options) {
		this.#mutationDefaults.set(hashKey(mutationKey), {
			mutationKey,
			defaultOptions: options
		});
	}
	getMutationDefaults(mutationKey) {
		const defaults = [...this.#mutationDefaults.values()];
		const result = {};
		defaults.forEach((queryDefault) => {
			if (partialMatchKey(mutationKey, queryDefault.mutationKey)) Object.assign(result, queryDefault.defaultOptions);
		});
		return result;
	}
	defaultQueryOptions(options) {
		if (options._defaulted) return options;
		const defaultedOptions = {
			...this.#defaultOptions.queries,
			...this.getQueryDefaults(options.queryKey),
			...options,
			_defaulted: true
		};
		if (!defaultedOptions.queryHash) defaultedOptions.queryHash = hashQueryKeyByOptions(defaultedOptions.queryKey, defaultedOptions);
		if (defaultedOptions.refetchOnReconnect === void 0) defaultedOptions.refetchOnReconnect = defaultedOptions.networkMode !== "always";
		if (defaultedOptions.throwOnError === void 0) defaultedOptions.throwOnError = !!defaultedOptions.suspense;
		if (!defaultedOptions.networkMode && defaultedOptions.persister) defaultedOptions.networkMode = "offlineFirst";
		if (defaultedOptions.queryFn === skipToken) defaultedOptions.enabled = false;
		return defaultedOptions;
	}
	defaultMutationOptions(options) {
		if (options?._defaulted) return options;
		return {
			...this.#defaultOptions.mutations,
			...options?.mutationKey && this.getMutationDefaults(options.mutationKey),
			...options,
			_defaulted: true
		};
	}
	clear() {
		this.#queryCache.clear();
		this.#mutationCache.clear();
	}
};
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var QueryClientContext = import_react.createContext(void 0);
var QueryClientProvider = ({ client, children }) => {
	import_react.useEffect(() => {
		client.mount();
		return () => {
			client.unmount();
		};
	}, [client]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientContext.Provider, {
		value: client,
		children
	});
};
var getStoreFactory = (opts) => {
	return {
		createMutableStore: createNonReactiveMutableStore,
		createReadonlyStore: createNonReactiveReadonlyStore,
		batch: (fn) => fn()
	};
};
/**
* Creates a new Router instance for React.
*
* Pass the returned router to `RouterProvider` to enable routing.
* Notable options: `routeTree` (your route definitions) and `context`
* (required if the root route was created with `createRootRouteWithContext`).
*
* @param options Router options used to configure the router.
* @returns A Router instance to be provided to `RouterProvider`.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/createRouterFunction
*/
var createRouter = (options) => {
	return new Router(options);
};
var Router = class extends RouterCore {
	constructor(options) {
		super(options, getStoreFactory);
	}
};
var noopScriptHandler = () => {};
function setScriptAttrs(script, attrs) {
	if (!attrs) return;
	for (const [key, value] of Object.entries(attrs)) if (key !== "suppressHydrationWarning" && value !== void 0 && value !== false) script.setAttribute(key, typeof value === "boolean" ? "" : String(value));
}
function Asset(asset) {
	const { attrs, children, nonce, preventScriptHoist } = asset;
	switch (asset.tag) {
		case "title": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", {
			...attrs,
			suppressHydrationWarning: true,
			children
		});
		case "meta": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			...attrs,
			suppressHydrationWarning: true
		});
		case "link": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			...attrs,
			precedence: attrs?.precedence ?? (attrs?.rel === "stylesheet" ? "default" : void 0),
			nonce,
			suppressHydrationWarning: true
		});
		case "style":
			if (asset.inlineCss && false);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", {
				...attrs,
				dangerouslySetInnerHTML: { __html: children },
				nonce
			});
		case "script": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Script, {
			attrs,
			preventScriptHoist,
			children
		});
		default: return null;
	}
}
function Script({ attrs, children, preventScriptHoist }) {
	useRouter();
	useHydrated();
	const dataScript = typeof attrs?.type === "string" && attrs.type !== "" && attrs.type !== "text/javascript" && attrs.type !== "module";
	import_react.useEffect(() => {
		if (dataScript) return;
		if (attrs?.src) {
			const normSrc = (() => {
				try {
					const base = document.baseURI || window.location.href;
					return new URL(attrs.src, base).href;
				} catch {
					return attrs.src;
				}
			})();
			for (const el of document.querySelectorAll("script[src]")) if (el.src === normSrc) return;
			const script = document.createElement("script");
			setScriptAttrs(script, attrs);
			document.head.appendChild(script);
			return () => script.remove();
		}
		if (typeof children === "string") {
			const typeAttr = typeof attrs?.type === "string" ? attrs.type : "text/javascript";
			const nonceAttr = typeof attrs?.nonce === "string" ? attrs.nonce : void 0;
			for (const el of document.querySelectorAll("script:not([src])")) {
				if (!(el instanceof HTMLScriptElement)) continue;
				const sType = el.getAttribute("type") ?? "text/javascript";
				const sNonce = el.getAttribute("nonce") ?? void 0;
				if (el.textContent === children && sType === typeAttr && sNonce === nonceAttr) return;
			}
			const script = document.createElement("script");
			script.textContent = children;
			setScriptAttrs(script, attrs);
			document.head.appendChild(script);
			return () => script.remove();
		}
	}, [
		attrs,
		children,
		dataScript
	]);
	if (attrs?.src) {
		if (!preventScriptHoist) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			...attrs,
			suppressHydrationWarning: true
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			...attrs,
			onLoad: noopScriptHandler,
			suppressHydrationWarning: true
		});
	}
	if (typeof children === "string") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		...attrs,
		dangerouslySetInnerHTML: { __html: children },
		suppressHydrationWarning: true
	});
	return null;
}
function buildTagsFromMatches(router, nonce, matches, assetCrossOrigin) {
	const routeMeta = matches.map((match) => match.meta).filter((meta) => meta !== void 0);
	const resultMeta = [];
	const metaByAttribute = {};
	let title;
	for (let i = routeMeta.length - 1; i >= 0; i--) {
		const metas = routeMeta[i];
		for (let j = metas.length - 1; j >= 0; j--) {
			const m = metas[j];
			if (!m) continue;
			if (m.title) {
				if (!title) title = {
					tag: "title",
					children: m.title
				};
			} else if ("script:ld+json" in m) try {
				const json = JSON.stringify(m["script:ld+json"]);
				resultMeta.push({
					tag: "script",
					attrs: { type: "application/ld+json" },
					children: escapeHtml(json)
				});
			} catch {}
			else {
				const attribute = m.name ?? m.property;
				if (attribute) if (metaByAttribute[attribute]) continue;
				else metaByAttribute[attribute] = true;
				resultMeta.push({
					tag: "meta",
					attrs: {
						...m,
						nonce
					}
				});
			}
		}
	}
	if (title) resultMeta.push(title);
	if (nonce) resultMeta.push({
		tag: "meta",
		attrs: {
			property: "csp-nonce",
			content: nonce
		}
	});
	resultMeta.reverse();
	const constructedLinks = matches.flatMap((match) => match.links ?? []).filter((link) => link !== void 0).map((link) => ({
		tag: "link",
		attrs: {
			...link,
			nonce
		}
	}));
	const manifest = router.ssr?.manifest;
	const manifestCssTags = [];
	if (manifest) {
		matches.forEach((match) => {
			(manifest.routes[match.routeId]?.css)?.forEach((link) => {
				const resolvedLink = resolveManifestCssLink(link);
				manifestCssTags.push({
					tag: "link",
					attrs: {
						rel: "stylesheet",
						...resolvedLink,
						crossOrigin: getAssetCrossOrigin(assetCrossOrigin, "stylesheet") ?? resolvedLink.crossOrigin,
						suppressHydrationWarning: true,
						nonce
					}
				});
			});
		});
		if (manifest.inlineStyle) manifestCssTags.push({
			tag: "style",
			attrs: {
				...manifest.inlineStyle.attrs,
				nonce
			},
			children: manifest.inlineStyle.children,
			inlineCss: true
		});
	}
	const preloadLinks = [];
	if (manifest) matches.forEach((match) => {
		manifest.routes[match.routeId]?.preloads?.forEach((preload) => {
			preloadLinks.push({
				tag: "link",
				attrs: {
					...getScriptPreloadAttrs(manifest, preload, assetCrossOrigin),
					nonce
				}
			});
		});
	});
	const styles = matches.flatMap((match) => match.styles ?? []).filter((style) => style !== void 0).map(({ children, ...attrs }) => ({
		tag: "style",
		attrs: {
			...attrs,
			nonce
		},
		children
	}));
	const headScripts = matches.flatMap((match) => match.headScripts ?? []).filter((script) => script !== void 0).map(({ children, ...script }) => ({
		tag: "script",
		attrs: {
			...script,
			nonce
		},
		children
	}));
	const tags = [];
	appendUniqueUserTags(tags, resultMeta);
	tags.push(...preloadLinks);
	appendUniqueUserTags(tags, constructedLinks);
	tags.push(...manifestCssTags);
	appendUniqueUserTags(tags, styles);
	appendUniqueUserTags(tags, headScripts);
	return tags;
}
/**
* Build the list of head/link/meta/script tags to render for active matches.
* Used internally by `HeadContent`.
*/
var useTags = (assetCrossOrigin) => {
	const router = useRouter();
	const nonce = router.options.ssr?.nonce;
	return buildTagsFromMatches(router, nonce, router.stores.matches.get(), assetCrossOrigin);
};
/**
* Render route-managed head tags (title, meta, links, styles, head scripts).
* Place inside the document head of your app shell.
* @link https://tanstack.com/router/latest/docs/framework/react/guide/document-head-management
*/
function HeadContent(props) {
	const tags = useTags(props.assetCrossOrigin);
	const nonce = useRouter().options.ssr?.nonce;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: tags.map((tag) => /* @__PURE__ */ (0, import_react.createElement)(Asset, {
		...tag,
		key: `tsr-meta-${JSON.stringify(tag)}`,
		nonce
	})) });
}
/**
* Render body script tags collected from route matches and SSR manifests.
* Should be placed near the end of the document body.
*/
var Scripts = () => {
	const router = useRouter();
	const nonce = router.options.ssr?.nonce;
	const getAssetScripts = (matches) => {
		const assetScripts = [];
		const manifest = router.ssr?.manifest;
		if (!manifest) return [];
		for (const match of matches) {
			const scripts = manifest.routes[match.routeId]?.scripts;
			if (!scripts) continue;
			for (const asset of scripts) assetScripts.push({
				tag: "script",
				attrs: {
					...asset.attrs,
					nonce
				},
				children: asset.children,
				...typeof asset.attrs?.src === "string" ? { preventScriptHoist: true } : {}
			});
		}
		return assetScripts;
	};
	const getScripts = (matches) => matches.map((match) => match.scripts).flat(1).filter(Boolean).map(({ children, ...script }) => ({
		tag: "script",
		attrs: {
			...script,
			suppressHydrationWarning: true,
			nonce
		},
		children
	}));
	{
		const activeMatches = router.stores.matches.get();
		const assetScripts = getAssetScripts(activeMatches);
		return renderScripts(router, getScripts(activeMatches), assetScripts);
	}
	const assetScripts = useStore(router.stores.matches, getAssetScripts, deepEqual);
	return renderScripts(router, useStore(router.stores.matches, getScripts, deepEqual), assetScripts);
};
function renderScripts(router, scripts, assetScripts) {
	const allScripts = [...scripts, ...assetScripts];
	if (router.serverSsr) {
		const serverBufferedScript = router.serverSsr.takeBufferedScripts();
		if (serverBufferedScript) allScripts.unshift(serverBufferedScript);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: allScripts.map((asset, i) => /* @__PURE__ */ (0, import_react.createElement)(Asset, {
		...asset,
		key: `tsr-scripts-${asset.tag}-${i}`
	})) });
}
var styles_default = "/assets/styles-fb9xrXXH.css";
function reportRuntimeError(error, context = {}) {
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	console.error("Runtime Error Captured:", message, error, context);
}
var Toaster = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background bg-grid px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-8xl font-bold gradient-text",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "This route doesn't exist in the codebase."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90",
						children: "Back home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportRuntimeError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold",
					children: "Something went wrong"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: error.message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "rounded-md border border-input px-4 py-2 text-sm font-medium hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$15 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "YCode — Codebase Intelligence Platform" },
			{
				name: "description",
				content: "Upload GitHub repositories and chat with them. AI-powered code understanding, documentation, and architecture insight."
			},
			{
				property: "og:title",
				content: "YCode — Codebase Intelligence Platform"
			},
			{
				property: "og:description",
				content: "Understand any codebase with AI. Semantic search, docs, and architecture graphs."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: `
              try {
                // Apply compact spacing if set
                const compact = localStorage.getItem('ycode_compact_spacing');
                if (compact === 'true') {
                  document.documentElement.classList.add('compact');
                } else {
                  document.documentElement.classList.remove('compact');
                }

                // Apply theme
                const theme = localStorage.getItem('ycode_theme') || 'dark';
                const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                const isDark = theme === 'dark' || (theme === 'system' && systemPrefersDark);
                if (isDark) {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                } else {
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                }

                // Apply accent color
                const accent = localStorage.getItem('ycode_accent_color') || 'indigo';
                const colors = {
                  indigo: { dark: 'oklch(0.72 0.19 265)', light: 'oklch(0.62 0.19 265)' },
                  emerald: { dark: 'oklch(0.78 0.18 150)', light: 'oklch(0.65 0.18 150)' },
                  violet: { dark: 'oklch(0.70 0.22 300)', light: 'oklch(0.58 0.22 300)' },
                  rose: { dark: 'oklch(0.68 0.20 350)', light: 'oklch(0.56 0.20 350)' },
                  amber: { dark: 'oklch(0.78 0.16 70)', light: 'oklch(0.66 0.16 70)' }
                };
                const val = colors[accent] || colors.indigo;
                const primaryVal = isDark ? val.dark : val.light;
                document.documentElement.style.setProperty('--primary', primaryVal);
                document.documentElement.style.setProperty('--sidebar-primary', primaryVal);
                document.documentElement.style.setProperty('--ring', primaryVal);
              } catch (e) {}
            ` } })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$15.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, { position: "top-right" })]
	});
}
var $$splitComponentImporter$11 = () => import("./routes-B_tAYgu6.mjs");
var Route$14 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "YCode — Chat with any codebase" },
		{
			name: "description",
			content: "Upload a GitHub repository and interact with it using AI. Ask questions and get grounded, cited answers instantly."
		},
		{
			property: "og:title",
			content: "YCode — Chat with any codebase"
		},
		{
			property: "og:description",
			content: "AI-powered codebase intelligence for developers."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./app-q7MuxxcD.mjs");
var Route$13 = createFileRoute("/app")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./forgot-password-DmgL1B-L.mjs");
var Route$12 = createFileRoute("/forgot-password")({
	head: () => ({ meta: [{ title: "Reset password — YCode" }, {
		name: "description",
		content: "Reset your YCode password."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./login-na_xoZQq.mjs");
var Route$11 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Sign in — YCode" }, {
		name: "description",
		content: "Sign in to your YCode account."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./register-CpYYshLT.mjs");
var Route$10 = createFileRoute("/register")({
	head: () => ({ meta: [{ title: "Create account — YCode" }, {
		name: "description",
		content: "Create a YCode account to start indexing repositories."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Box = createLucideIcon("box", [
	["path", {
		d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
		key: "hh9hay"
	}],
	["path", {
		d: "m3.3 7 8.7 5 8.7-5",
		key: "g66t2b"
	}],
	["path", {
		d: "M12 22V12",
		key: "d0xqtd"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bug = createLucideIcon("bug", [
	["path", {
		d: "M12 20v-9",
		key: "1qisl0"
	}],
	["path", {
		d: "M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z",
		key: "uouzyp"
	}],
	["path", {
		d: "M14.12 3.88 16 2",
		key: "qol33r"
	}],
	["path", {
		d: "M21 21a4 4 0 0 0-3.81-4",
		key: "1b0z45"
	}],
	["path", {
		d: "M21 5a4 4 0 0 1-3.55 3.97",
		key: "5cxbf6"
	}],
	["path", {
		d: "M22 13h-4",
		key: "1jl80f"
	}],
	["path", {
		d: "M3 21a4 4 0 0 1 3.81-4",
		key: "1fjd4g"
	}],
	["path", {
		d: "M3 5a4 4 0 0 0 3.55 3.97",
		key: "1d7oge"
	}],
	["path", {
		d: "M6 13H2",
		key: "82j7cp"
	}],
	["path", {
		d: "m8 2 1.88 1.88",
		key: "fmnt4t"
	}],
	["path", {
		d: "M9 7.13V6a3 3 0 1 1 6 0v1.13",
		key: "1vgav8"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheckBig = createLucideIcon("circle-check-big", [["path", {
	d: "M21.801 10A10 10 0 1 1 17 3.335",
	key: "yps3ct"
}], ["path", {
	d: "m9 11 3 3L22 4",
	key: "1pflzl"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleQuestionMark = createLucideIcon("circle-question-mark", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Compass = createLucideIcon("compass", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
	key: "9ktpf1"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flame = createLucideIcon("flame", [["path", {
	d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
	key: "1slcih"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Focus = createLucideIcon("focus", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}],
	["path", {
		d: "M3 7V5a2 2 0 0 1 2-2h2",
		key: "aa7l1z"
	}],
	["path", {
		d: "M17 3h2a2 2 0 0 1 2 2v2",
		key: "4qcy5o"
	}],
	["path", {
		d: "M21 17v2a2 2 0 0 1-2 2h-2",
		key: "6vwrx8"
	}],
	["path", {
		d: "M7 21H5a2 2 0 0 1-2-2v-2",
		key: "ioqczr"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Move = createLucideIcon("move", [
	["path", {
		d: "M12 2v20",
		key: "t6zp3m"
	}],
	["path", {
		d: "m15 19-3 3-3-3",
		key: "11eu04"
	}],
	["path", {
		d: "m19 9 3 3-3 3",
		key: "1mg7y2"
	}],
	["path", {
		d: "M2 12h20",
		key: "9i4pu4"
	}],
	["path", {
		d: "m5 9-3 3 3 3",
		key: "j64kie"
	}],
	["path", {
		d: "m9 5 3-3 3 3",
		key: "l8vdw6"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Split = createLucideIcon("split", [
	["path", {
		d: "M16 3h5v5",
		key: "1806ms"
	}],
	["path", {
		d: "M8 3H3v5",
		key: "15dfkv"
	}],
	["path", {
		d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3",
		key: "1qrqzj"
	}],
	["path", {
		d: "m15 9 6-6",
		key: "ko1vev"
	}]
]);
var $$splitComponentImporter$6 = () => import("./app.index-BgCmUHoM.mjs");
var Route$9 = createFileRoute("/app/")({
	head: () => ({ meta: [{ title: "Dashboard — YCode" }, {
		name: "description",
		content: "Your complete codebase intelligence & analytics dashboard."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./app.admin-LYOokcwd.mjs");
var Route$8 = createFileRoute("/app/admin")({
	head: () => ({ meta: [{ title: "Admin Panel — YCode" }, {
		name: "description",
		content: "Platform administrator settings and controls."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./app.architecture-DJxc2JEo.mjs");
var Route$7 = createFileRoute("/app/architecture")({
	head: () => ({ meta: [{ title: "Architecture Studio & System Flow Drawing — YCode" }, {
		name: "description",
		content: "Interactive 5-tier system architecture blueprint, expandable in-place request flow breakdown, API catalog, and module topology."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./app.chat-Cn0I0uRA.mjs");
var Route$6 = createFileRoute("/app/chat")({
	head: () => ({ meta: [{ title: "AI Chat & Docs Studio — YCode" }, {
		name: "description",
		content: "Chat with your codebase, generate READMEs, architecture guides, and API documentation."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var Route$5 = createFileRoute("/app/graph")({
	head: () => ({ meta: [{ title: "Dependency Graph & Visual Topology — YCode" }, {
		name: "description",
		content: "Interactive, high-fidelity visual dependency graph with draggable physics, hierarchical DAG, and cluster hulls."
	}] }),
	component: GraphPage
});
var getModuleCategory = (filePath) => {
	const p = (filePath || "").toLowerCase();
	if (p.includes("component") || p.includes("ui/") || p.includes("view") || p.includes("frontend") || p.includes("page") || p.endsWith(".tsx") || p.endsWith(".jsx")) {
		if (p.includes("route") || p.includes("routes/")) return "api";
		return "ui";
	}
	if (p.includes("route") || p.includes("controller") || p.includes("api/")) return "api";
	if (p.includes("middleware") || p.includes("auth") || p.includes("guard") || p.includes("security")) return "middleware";
	if (p.includes("service") || p.includes("indexer") || p.includes("retriever") || p.includes("core") || p.includes("lib") || p.includes("engine") || p.includes("qa")) return "services";
	if (p.includes("db") || p.includes("model") || p.includes("schema") || p.includes("prisma") || p.includes("entity") || p.includes("migration")) return "database";
	return "utils";
};
var moduleMeta = {
	ui: {
		title: "Frontend & UI",
		color: "text-indigo-400",
		stroke: "#6366f1",
		fill: "rgba(99, 102, 241, 0.08)",
		icon: Layers
	},
	middleware: {
		title: "Middleware & Auth",
		color: "text-amber-400",
		stroke: "#f59e0b",
		fill: "rgba(245, 158, 11, 0.08)",
		icon: ShieldCheck
	},
	api: {
		title: "API Routes & Endpoints",
		color: "text-emerald-400",
		stroke: "#10b981",
		fill: "rgba(16, 185, 129, 0.08)",
		icon: Server
	},
	services: {
		title: "Core Services & Logic",
		color: "text-purple-400",
		stroke: "#a855f7",
		fill: "rgba(168, 85, 247, 0.08)",
		icon: Cpu
	},
	database: {
		title: "Database & Models",
		color: "text-cyan-400",
		stroke: "#06b6d4",
		fill: "rgba(6, 182, 212, 0.08)",
		icon: Database
	},
	utils: {
		title: "Utilities & Helpers",
		color: "text-zinc-400",
		stroke: "#71717a",
		fill: "rgba(113, 113, 122, 0.08)",
		icon: Box
	}
};
var TypeIcon = ({ type, className = "h-4 w-4" }) => {
	switch (type) {
		case "file": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: cn(className, "text-indigo-400") });
		case "function":
		case "method": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: cn(className, "text-emerald-400") });
		case "class": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: cn(className, "text-rose-400") });
		case "interface": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { className: cn(className, "text-cyan-400") });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: cn(className, "text-muted-foreground") });
	}
};
function GraphPage() {
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [selectedRepoId, setSelectedRepoId] = (0, import_react.useState)("");
	const [reposLoading, setReposLoading] = (0, import_react.useState)(true);
	const [graphLoading, setGraphLoading] = (0, import_react.useState)(false);
	const [rawNodes, setRawNodes] = (0, import_react.useState)([]);
	const [rawEdges, setRawEdges] = (0, import_react.useState)([]);
	const [layoutMode, setLayoutMode] = (0, import_react.useState)("hierarchical");
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("all");
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [isolateFocus, setIsolateFocus] = (0, import_react.useState)(false);
	const [viewMode, setViewMode] = (0, import_react.useState)("files");
	const [positions, setPositions] = (0, import_react.useState)({});
	const [selectedNodeId, setSelectedNodeId] = (0, import_react.useState)(null);
	const [hoveredNodeId, setHoveredNodeId] = (0, import_react.useState)(null);
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const [pan, setPan] = (0, import_react.useState)({
		x: 120,
		y: 80
	});
	const [isPanning, setIsPanning] = (0, import_react.useState)(false);
	const panStart = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const [draggingNodeId, setDraggingNodeId] = (0, import_react.useState)(null);
	const dragNodeOffset = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const [nodeCode, setNodeCode] = (0, import_react.useState)("");
	const [codeLoading, setCodeLoading] = (0, import_react.useState)(false);
	const svgRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		async function fetchRepos() {
			try {
				setReposLoading(true);
				const data = await (await apiFetch("/repositories")).json();
				if (data.success && data.repositories) {
					const indexed = data.repositories.filter((r) => r.status === "indexed");
					setRepos(indexed);
					if (indexed.length > 0) {
						const urlRepoId = new URLSearchParams(window.location.search).get("repoId");
						const target = urlRepoId && indexed.find((r) => r.id === urlRepoId) || indexed[0];
						setSelectedRepoId(target.id);
					}
				}
			} catch (err) {
				console.error("Failed to load repositories:", err);
				toast.error("Failed to retrieve repository list.");
			} finally {
				setReposLoading(false);
			}
		}
		fetchRepos();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!selectedRepoId) return;
		async function fetchGraph() {
			try {
				setGraphLoading(true);
				setSelectedNodeId(null);
				setHoveredNodeId(null);
				setZoom(.95);
				setPan({
					x: 100,
					y: 80
				});
				const data = await (await apiFetch(`/repositories/${selectedRepoId}/graph`)).json();
				if (data.success) {
					const nodes = data.nodes || [];
					const edges = data.edges || [];
					setRawNodes(nodes);
					setRawEdges(edges);
					computeLayoutPositions(nodes, edges, layoutMode, viewMode, activeCategory);
				} else toast.error(data.error || "Failed to load codebase graph.");
			} catch (err) {
				console.error("Failed to load graph data:", err);
				toast.error("Error loading codebase dependency graph.");
			} finally {
				setGraphLoading(false);
			}
		}
		fetchGraph();
	}, [selectedRepoId]);
	const computeLayoutPositions = (nodes, edges, mode, vMode, category) => {
		let filtered = nodes;
		if (vMode === "files") filtered = filtered.filter((n) => n.type === "file");
		else filtered = filtered.filter((n) => n.type !== "import");
		if (category !== "all") filtered = filtered.filter((n) => getModuleCategory(n.filePath || "") === category);
		const newPos = {};
		if (mode === "hierarchical") {
			const layers = {
				ui: [],
				api: [],
				middleware: [],
				services: [],
				database: [],
				utils: []
			};
			filtered.forEach((n) => {
				const cat = getModuleCategory(n.filePath || "");
				if (layers[cat]) layers[cat].push(n);
				else layers.utils.push(n);
			});
			const order = [
				"ui",
				"middleware",
				"api",
				"services",
				"database",
				"utils"
			].filter((k) => layers[k].length > 0);
			const colWidth = 340;
			const startX = 80;
			const startY = 80;
			order.forEach((layerKey, colIdx) => {
				const colNodes = layers[layerKey];
				const x = startX + colIdx * colWidth;
				const spacing = Math.max(90, Math.min(130, 800 / Math.max(1, colNodes.length)));
				colNodes.forEach((node, rowIdx) => {
					newPos[node.id] = {
						x,
						y: startY + rowIdx * spacing + 40
					};
				});
			});
		} else if (mode === "clusters") {
			const clusters = {
				ui: [],
				api: [],
				middleware: [],
				services: [],
				database: [],
				utils: []
			};
			filtered.forEach((n) => {
				const cat = getModuleCategory(n.filePath || "");
				if (clusters[cat]) clusters[cat].push(n);
				else clusters.utils.push(n);
			});
			const activeClusters = Object.keys(clusters).filter((k) => clusters[k].length > 0);
			const gridCols = 3;
			activeClusters.forEach((catKey, cIdx) => {
				const cNodes = clusters[catKey];
				const gridX = cIdx % gridCols * 520 + 80;
				const gridY = Math.floor(cIdx / gridCols) * 440 + 80;
				cNodes.forEach((node, nIdx) => {
					const inCol = nIdx % 2;
					const inRow = Math.floor(nIdx / 2);
					newPos[node.id] = {
						x: gridX + inCol * 210 + 20,
						y: gridY + inRow * 75 + 55
					};
				});
			});
		} else {
			const centerX = 800;
			const centerY = 500;
			const total = filtered.length || 1;
			filtered.forEach((node, idx) => {
				const angle = idx / total * 2 * Math.PI;
				const radius = 220 + idx % 4 * 85;
				newPos[node.id] = {
					x: centerX + radius * Math.cos(angle),
					y: centerY + radius * Math.sin(angle)
				};
			});
		}
		setPositions(newPos);
	};
	const handleLayoutChange = (mode) => {
		setLayoutMode(mode);
		computeLayoutPositions(rawNodes, rawEdges, mode, viewMode, activeCategory);
	};
	const visibleGraph = (0, import_react.useMemo)(() => {
		let nodes = rawNodes;
		if (viewMode === "files") nodes = nodes.filter((n) => n.type === "file");
		else nodes = nodes.filter((n) => n.type !== "import");
		if (activeCategory !== "all") nodes = nodes.filter((n) => getModuleCategory(n.filePath || "") === activeCategory);
		if (searchTerm.trim()) {
			const term = searchTerm.toLowerCase();
			nodes = nodes.filter((n) => n.name.toLowerCase().includes(term) || n.filePath && n.filePath.toLowerCase().includes(term));
		}
		const inCount = {};
		const outCount = {};
		rawEdges.forEach((e) => {
			outCount[e.source] = (outCount[e.source] || 0) + 1;
			inCount[e.target] = (inCount[e.target] || 0) + 1;
		});
		const activeNodeId = selectedNodeId || hoveredNodeId;
		const connectedIds = /* @__PURE__ */ new Set();
		if (activeNodeId) {
			connectedIds.add(activeNodeId);
			rawEdges.forEach((e) => {
				if (e.source === activeNodeId) connectedIds.add(e.target);
				if (e.target === activeNodeId) connectedIds.add(e.source);
			});
		}
		if (isolateFocus && selectedNodeId) nodes = nodes.filter((n) => connectedIds.has(n.id));
		const nodeIds = new Set(nodes.map((n) => n.id));
		const edges = rawEdges.filter((e) => nodeIds.has(e.source) && nodeIds.has(e.target));
		const finalNodes = nodes.map((n) => {
			const pos = positions[n.id] || {
				x: 400,
				y: 300
			};
			return {
				...n,
				x: pos.x,
				y: pos.y,
				category: getModuleCategory(n.filePath || ""),
				incomingCount: inCount[n.id] || 0,
				outgoingCount: outCount[n.id] || 0
			};
		});
		return {
			nodes: finalNodes,
			edges,
			nodeMap: new Map(finalNodes.map((n) => [n.id, n])),
			connectedIds: activeNodeId ? connectedIds : null
		};
	}, [
		rawNodes,
		rawEdges,
		viewMode,
		activeCategory,
		searchTerm,
		positions,
		selectedNodeId,
		hoveredNodeId,
		isolateFocus
	]);
	const selectedNodeDetails = (0, import_react.useMemo)(() => {
		if (!selectedNodeId) return null;
		const node = rawNodes.find((n) => n.id === selectedNodeId);
		if (!node) return null;
		const incoming = rawEdges.filter((e) => e.target === selectedNodeId).map((e) => {
			const sourceNode = rawNodes.find((n) => n.id === e.source);
			return {
				id: e.source,
				name: sourceNode ? sourceNode.name : e.source,
				type: sourceNode ? sourceNode.type : "file",
				filePath: sourceNode?.filePath || "",
				edgeType: e.type
			};
		});
		const outgoing = rawEdges.filter((e) => e.source === selectedNodeId).map((e) => {
			const targetNode = rawNodes.find((n) => n.id === e.target);
			return {
				id: e.target,
				name: targetNode ? targetNode.name : e.target,
				type: targetNode ? targetNode.type : "file",
				filePath: targetNode?.filePath || "",
				edgeType: e.type
			};
		});
		const definitions = node.type === "file" ? rawNodes.filter((n) => n.filePath === node.filePath && n.type !== "file" && n.type !== "import") : [];
		return {
			...node,
			incoming,
			outgoing,
			definitions
		};
	}, [
		selectedNodeId,
		rawNodes,
		rawEdges
	]);
	(0, import_react.useEffect)(() => {
		if (!selectedNodeDetails) {
			setNodeCode("");
			return;
		}
		const fetchCode = async () => {
			try {
				setCodeLoading(true);
				const { filePath, startLine, endLine } = selectedNodeDetails;
				const data = await (await apiFetch(`/file${startLine !== void 0 && endLine !== void 0 ? `?path=${encodeURIComponent(filePath)}&start=${startLine}&end=${endLine}` : `?path=${encodeURIComponent(filePath)}`}`)).json();
				if (data.success) setNodeCode(data.content);
				else setNodeCode("// Code preview unavailable.");
			} catch (err) {
				setNodeCode("// Error reading source file from disk.");
			} finally {
				setCodeLoading(false);
			}
		};
		fetchCode();
	}, [selectedNodeDetails]);
	const handleCanvasMouseDown = (e) => {
		if (draggingNodeId) return;
		setIsPanning(true);
		panStart.current = {
			x: e.clientX - pan.x,
			y: e.clientY - pan.y
		};
	};
	const handleCanvasMouseMove = (e) => {
		if (draggingNodeId) {
			const svg = svgRef.current;
			if (!svg) return;
			const rect = svg.getBoundingClientRect();
			const mouseX = (e.clientX - rect.left - pan.x) / zoom;
			const mouseY = (e.clientY - rect.top - pan.y) / zoom;
			setPositions((prev) => ({
				...prev,
				[draggingNodeId]: {
					x: mouseX - dragNodeOffset.current.x,
					y: mouseY - dragNodeOffset.current.y
				}
			}));
			return;
		}
		if (isPanning) setPan({
			x: e.clientX - panStart.current.x,
			y: e.clientY - panStart.current.y
		});
	};
	const handleCanvasMouseUp = () => {
		setIsPanning(false);
		setDraggingNodeId(null);
	};
	const handleNodeMouseDown = (e, nodeId) => {
		e.stopPropagation();
		setDraggingNodeId(nodeId);
		setSelectedNodeId(nodeId);
		const svg = svgRef.current;
		if (!svg) return;
		const rect = svg.getBoundingClientRect();
		const mouseX = (e.clientX - rect.left - pan.x) / zoom;
		const mouseY = (e.clientY - rect.top - pan.y) / zoom;
		const currentPos = positions[nodeId] || {
			x: 0,
			y: 0
		};
		dragNodeOffset.current = {
			x: mouseX - currentPos.x,
			y: mouseY - currentPos.y
		};
	};
	const handleZoom = (factor) => {
		setZoom((z) => Math.max(.2, Math.min(3.5, z * factor)));
	};
	const handleResetView = () => {
		setZoom(.95);
		setPan({
			x: 100,
			y: 80
		});
		setSelectedNodeId(null);
		setHoveredNodeId(null);
		setSearchTerm("");
		setIsolateFocus(false);
	};
	const handleFlyToNode = (nodeId) => {
		setSelectedNodeId(nodeId);
		const pos = positions[nodeId];
		if (pos) setPan({
			x: 500 - pos.x * zoom,
			y: 350 - pos.y * zoom
		});
	};
	if (reposLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-[80vh] flex-col items-center justify-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Loading repositories..."
		})]
	});
	if (repos.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl p-6 text-center space-y-4 mt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid h-12 w-12 place-items-center rounded-xl bg-destructive/15 text-destructive mx-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-bold",
				children: "No Indexed Repositories Found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Index a repository to explore its visual dependency graph."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/app/repositories",
					children: "Go to Repositories"
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-[1600px] space-y-4 p-4 md:p-6 select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-border/70 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 text-white shadow-glow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-xl font-bold tracking-tight text-foreground flex items-center gap-2",
						children: ["Visual Dependency Studio", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "text-[10px] font-mono border-indigo-500/30 text-indigo-400 bg-indigo-500/5",
							children: "Interactive Canvas"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Draggable node network, directional caller/callee glow, and sub-graph blast radius."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: selectedRepoId,
							onValueChange: setSelectedRepoId,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-[180px] bg-card border-border h-8 text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select repository" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: repos.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: r.id,
								className: "text-xs cursor-pointer",
								children: r.name
							}, r.id)) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex rounded-lg border border-border bg-card p-0.5 h-8 items-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => handleLayoutChange("hierarchical"),
									className: cn("px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer flex items-center gap-1", layoutMode === "hierarchical" ? "bg-primary text-primary-foreground font-semibold shadow-xs" : "text-muted-foreground hover:text-foreground"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Split, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hierarchical DAG" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => handleLayoutChange("clusters"),
									className: cn("px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer flex items-center gap-1", layoutMode === "clusters" ? "bg-primary text-primary-foreground font-semibold shadow-xs" : "text-muted-foreground hover:text-foreground"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Module Hulls" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => handleLayoutChange("force"),
									className: cn("px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer flex items-center gap-1", layoutMode === "force" ? "bg-primary text-primary-foreground font-semibold shadow-xs" : "text-muted-foreground hover:text-foreground"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Force Radial" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-44",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "text",
								placeholder: "Search & fly-to node...",
								value: searchTerm,
								onChange: (e) => setSearchTerm(e.target.value),
								className: "pl-8 h-8 text-xs bg-card border-border"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 p-2 bg-card/60 border border-border/70 rounded-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-mono text-muted-foreground uppercase mr-1",
						children: "Filter Domain:"
					}), [
						{
							key: "all",
							label: "All Layers",
							count: rawNodes.length
						},
						{
							key: "ui",
							label: "Frontend",
							count: rawNodes.filter((n) => getModuleCategory(n.filePath || "") === "ui").length
						},
						{
							key: "middleware",
							label: "Middleware",
							count: rawNodes.filter((n) => getModuleCategory(n.filePath || "") === "middleware").length
						},
						{
							key: "api",
							label: "API Routes",
							count: rawNodes.filter((n) => getModuleCategory(n.filePath || "") === "api").length
						},
						{
							key: "services",
							label: "Services",
							count: rawNodes.filter((n) => getModuleCategory(n.filePath || "") === "services").length
						},
						{
							key: "database",
							label: "Database",
							count: rawNodes.filter((n) => getModuleCategory(n.filePath || "") === "database").length
						},
						{
							key: "utils",
							label: "Utilities",
							count: rawNodes.filter((n) => getModuleCategory(n.filePath || "") === "utils").length
						}
					].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							setActiveCategory(f.key);
							computeLayoutPositions(rawNodes, rawEdges, layoutMode, viewMode, f.key);
						},
						className: cn("px-2.5 py-0.5 rounded-lg text-xs font-mono transition-all cursor-pointer border", activeCategory === f.key ? "bg-foreground text-background border-foreground font-bold" : "border-border/60 text-muted-foreground hover:text-foreground bg-card"),
						children: [
							f.label,
							" (",
							f.count,
							")"
						]
					}, f.key))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [selectedNodeId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setIsolateFocus(!isolateFocus),
						className: cn("px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer border", isolateFocus ? "bg-primary text-primary-foreground border-primary shadow-glow-sm" : "bg-muted/40 border-border text-muted-foreground hover:text-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Focus, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isolateFocus ? "Sub-graph Isolated" : "Isolate Blast Radius" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-[11px] font-mono text-muted-foreground",
						children: [
							visibleGraph.nodes.length,
							" Nodes • ",
							visibleGraph.edges.length,
							" Edges"
						]
					})]
				})]
			}),
			graphLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-[600px] flex-col items-center justify-center gap-3 bg-card border border-border rounded-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Synthesizing visual dependency graph and physics coordinates..."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col lg:flex-row gap-4 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex-1 w-full border-border/80 shadow-md bg-card/40 min-h-[640px] relative overflow-hidden flex flex-col",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute right-4 top-4 z-20 flex items-center gap-1 bg-background/90 backdrop-blur border border-border p-1 rounded-xl shadow-md",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "h-8 w-8 cursor-pointer",
									onClick: () => handleZoom(1.2),
									title: "Zoom In",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "h-8 w-8 cursor-pointer",
									onClick: () => handleZoom(.8),
									title: "Zoom Out",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "h-8 w-8 cursor-pointer",
									onClick: handleResetView,
									title: "Reset View",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "h-4 w-4" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute left-4 top-4 z-20 flex items-center gap-2 bg-background/90 backdrop-blur border border-border px-3 py-1.5 rounded-xl text-xs shadow-sm font-mono text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Move, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Drag canvas to Pan • Drag any node card to reposition freely" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 w-full bg-grid relative overflow-hidden min-h-[620px]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								ref: svgRef,
								className: "w-full h-[620px] cursor-grab active:cursor-grabbing select-none",
								onMouseDown: handleCanvasMouseDown,
								onMouseMove: handleCanvasMouseMove,
								onMouseUp: handleCanvasMouseUp,
								onMouseLeave: handleCanvasMouseUp,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										width: "100%",
										height: "100%",
										fill: "transparent"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("marker", {
											id: "arrow-neutral",
											viewBox: "0 0 10 10",
											refX: "26",
											refY: "5",
											markerWidth: "6",
											markerHeight: "6",
											orient: "auto-start-reverse",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M 0 0 L 10 5 L 0 10 z",
												fill: "rgba(255, 255, 255, 0.2)"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("marker", {
											id: "arrow-incoming",
											viewBox: "0 0 10 10",
											refX: "26",
											refY: "5",
											markerWidth: "7",
											markerHeight: "7",
											orient: "auto-start-reverse",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M 0 0 L 10 5 L 0 10 z",
												fill: "#10b981"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("marker", {
											id: "arrow-outgoing",
											viewBox: "0 0 10 10",
											refX: "26",
											refY: "5",
											markerWidth: "7",
											markerHeight: "7",
											orient: "auto-start-reverse",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M 0 0 L 10 5 L 0 10 z",
												fill: "#6366f1"
											})
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
										transform: `translate(${pan.x}, ${pan.y}) scale(${zoom})`,
										children: [visibleGraph.edges.map((edge, idx) => {
											const na = visibleGraph.nodeMap.get(edge.source);
											const nb = visibleGraph.nodeMap.get(edge.target);
											if (!na || !nb) return null;
											const isOutgoing = selectedNodeId === edge.source || hoveredNodeId === edge.source;
											const isIncoming = selectedNodeId === edge.target || hoveredNodeId === edge.target;
											const isConnected = isOutgoing || isIncoming;
											const opacity = selectedNodeId || hoveredNodeId ? isConnected ? 1 : .05 : .25;
											const stroke = isIncoming ? "#10b981" : isOutgoing ? "#6366f1" : "rgba(255, 255, 255, 0.22)";
											const strokeWidth = isConnected ? 2.5 : 1.2;
											const dx = nb.x - na.x;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: layoutMode === "hierarchical" ? `M ${na.x + 90} ${na.y} C ${na.x + 90 + dx * .45} ${na.y}, ${nb.x - 90 - dx * .45} ${nb.y}, ${nb.x - 90} ${nb.y}` : `M ${na.x} ${na.y} Q ${(na.x + nb.x) / 2 + 15} ${(na.y + nb.y) / 2 - 15}, ${nb.x} ${nb.y}`,
												fill: "none",
												stroke,
												strokeWidth,
												opacity,
												strokeDasharray: isConnected ? "6 3" : void 0,
												className: cn("transition-all duration-200", isConnected && "animate-pulse"),
												markerEnd: isIncoming ? "url(#arrow-incoming)" : isOutgoing ? "url(#arrow-outgoing)" : "url(#arrow-neutral)"
											}, idx);
										}), visibleGraph.nodes.map((node) => {
											const isSelected = node.id === selectedNodeId;
											const isHovered = node.id === hoveredNodeId;
											const isConnected = visibleGraph.connectedIds ? visibleGraph.connectedIds.has(node.id) : true;
											const opacity = selectedNodeId || hoveredNodeId ? isConnected ? 1 : .12 : 1;
											const meta = moduleMeta[node.category] || moduleMeta.utils;
											const cleanName = node.name.split(/[\\/]/).pop() || node.name;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
												transform: `translate(${node.x}, ${node.y})`,
												opacity,
												className: "cursor-pointer transition-transform duration-100",
												onMouseDown: (e) => handleNodeMouseDown(e, node.id),
												onMouseEnter: () => setHoveredNodeId(node.id),
												onMouseLeave: () => setHoveredNodeId(null),
												children: [
													isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
														x: -100,
														y: -28,
														width: 200,
														height: 56,
														rx: 14,
														fill: "transparent",
														stroke: "var(--primary)",
														strokeWidth: 2.5,
														className: "animate-pulse"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
														x: -95,
														y: -24,
														width: 190,
														height: 48,
														rx: 10,
														fill: "hsl(var(--card))",
														stroke: isSelected ? "var(--primary)" : isHovered ? "var(--foreground)" : "hsl(var(--border))",
														strokeWidth: isSelected || isHovered ? 1.5 : 1,
														className: "shadow-sm"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
														x: -95,
														y: -24,
														width: 5,
														height: 48,
														rx: 2,
														fill: meta.stroke
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
														cx: -78,
														cy: -8,
														r: 4.5,
														fill: meta.stroke
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
														x: -68,
														y: -4,
														fill: isSelected ? "var(--primary)" : "var(--foreground)",
														fontSize: 11.5,
														fontWeight: isSelected ? "bold" : "600",
														fontFamily: "var(--font-mono)",
														className: "select-none",
														children: cleanName.length > 15 ? cleanName.slice(0, 14) + "…" : cleanName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
														x: 82,
														y: -4,
														textAnchor: "end",
														fill: "hsl(var(--muted-foreground))",
														fontSize: 8.5,
														fontFamily: "var(--font-mono)",
														className: "uppercase select-none opacity-80",
														children: node.type
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
														x: -68,
														y: 14,
														fill: "hsl(var(--muted-foreground))",
														fontSize: 9,
														fontFamily: "var(--font-mono)",
														className: "select-none",
														children: [
															"⬅ ",
															node.incomingCount,
															" | ",
															node.outgoingCount,
															" ➡"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
														x: 82,
														y: 14,
														textAnchor: "end",
														fill: meta.stroke,
														fontSize: 8.5,
														fontFamily: "var(--font-mono)",
														className: "select-none font-semibold uppercase",
														children: node.category
													})
												]
											}, node.id);
										})]
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border/60 p-2.5 bg-muted/20 text-xs text-muted-foreground flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Click any node to highlight incoming callers (Green) & outgoing calls (Blue)." })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-[11px]",
								children: ["Layout: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground capitalize",
									children: layoutMode
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "w-full lg:w-96 shrink-0 border-border/80 shadow-md flex flex-col justify-between max-h-[640px] overflow-hidden bg-card/70",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						className: "border-b border-border/60 p-4 pb-3 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "text-sm flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Node Inspector" })]
							}), selectedNodeDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								className: "text-[10px] font-mono uppercase",
								children: selectedNodeDetails.type
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 overflow-y-auto divide-y divide-border/60 text-sm",
						children: selectedNodeDetails ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid h-8 w-8 place-items-center rounded-lg bg-muted shrink-0 mt-0.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypeIcon, { type: selectedNodeDetails.type })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-bold text-foreground font-mono text-sm break-all",
											children: selectedNodeDetails.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-muted-foreground capitalize mt-0.5",
											children: [
												selectedNodeDetails.type,
												" • ",
												selectedNodeDetails.category
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-mono text-muted-foreground break-all bg-muted/40 p-2 rounded-lg border border-border/60",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: selectedNodeDetails.filePath })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center justify-between text-xs font-semibold text-muted-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 font-mono uppercase text-[10px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "h-3.5 w-3.5 text-primary" }), "Source Code Preview"]
									})
								}), codeLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center p-4 gap-2 bg-muted/20 border border-border/60 rounded-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: "Loading code..."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "border border-border/70 rounded-lg bg-muted/30 overflow-hidden text-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
										className: "p-3 overflow-x-auto max-h-[140px] font-mono text-[10.5px] leading-relaxed text-foreground select-text",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: nodeCode || "// Empty content" })
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 text-[10px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3 w-3 text-emerald-400" }),
											" Imported By (",
											selectedNodeDetails.incoming.length,
											")"
										]
									})
								}), selectedNodeDetails.incoming.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5 max-h-28 overflow-y-auto",
									children: selectedNodeDetails.incoming.map((dep, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => handleFlyToNode(dep.id),
										className: "flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted/60 cursor-pointer text-xs transition-colors border border-transparent hover:border-border/60",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypeIcon, {
											type: dep.type,
											className: "h-3.5 w-3.5 shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate flex-1 font-mono text-foreground",
											children: dep.name.split(/[\\/]/).pop()
										})]
									}, i))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground italic",
									children: "No upstream callers (Root module)."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 text-[10px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 text-indigo-400" }),
											" Imports / Calls (",
											selectedNodeDetails.outgoing.length,
											")"
										]
									})
								}), selectedNodeDetails.outgoing.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5 max-h-28 overflow-y-auto",
									children: selectedNodeDetails.outgoing.map((dep, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => handleFlyToNode(dep.id),
										className: "flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted/60 cursor-pointer text-xs transition-colors border border-transparent hover:border-border/60",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypeIcon, {
											type: dep.type,
											className: "h-3.5 w-3.5 shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate flex-1 font-mono text-foreground",
											children: dep.name.split(/[\\/]/).pop()
										})]
									}, i))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground italic",
									children: "No outgoing dependencies."
								})]
							}),
							selectedNodeDetails.definitions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between text-[10px]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Functions & Classes (",
										selectedNodeDetails.definitions.length,
										")"
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1 max-h-28 overflow-y-auto",
									children: selectedNodeDetails.definitions.map((def, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
										variant: "outline",
										className: "text-[9px] font-mono",
										children: [
											def.name,
											" (",
											def.type,
											")"
										]
									}, i))
								})]
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-10 text-center space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-10 w-10 place-items-center rounded-xl bg-muted text-muted-foreground mx-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold text-sm",
									children: "No Node Selected"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground max-w-xs mx-auto",
									children: "Click any node card on the visual graph to inspect its code snippet, incoming callers, and outgoing dependencies."
								})
							]
						})
					})]
				})]
			})
		]
	});
}
var Route$4 = createFileRoute("/app/security")({
	head: () => ({ meta: [{ title: "Security & Audit — YCode" }, {
		name: "description",
		content: "Comprehensive security scanner, static audit, dead code detection, and impact analysis."
	}] }),
	component: SecurityAuditPage
});
function SecurityAuditPage() {
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [selectedRepoId, setSelectedRepoId] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [isScanning, setIsScanning] = (0, import_react.useState)(false);
	const [isReportModalOpen, setIsReportModalOpen] = (0, import_react.useState)(false);
	const [health, setHealth] = (0, import_react.useState)(null);
	const [securityFindings, setSecurityFindings] = (0, import_react.useState)([]);
	const [deadCode, setDeadCode] = (0, import_react.useState)([]);
	const [duplicates, setDuplicates] = (0, import_react.useState)({});
	const [structure, setStructure] = (0, import_react.useState)(null);
	const [severityFilter, setSeverityFilter] = (0, import_react.useState)("all");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [simNodeName, setSimNodeName] = (0, import_react.useState)("");
	const [simResult, setSimResult] = (0, import_react.useState)(null);
	const [simLoading, setSimLoading] = (0, import_react.useState)(false);
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	const fetchRepositories = async () => {
		try {
			setLoading(true);
			const data = await (await apiFetch("/repositories")).json();
			if (data.success && data.repositories) {
				const indexed = data.repositories.filter((r) => r.status === "indexed");
				setRepos(indexed);
				if (indexed.length > 0) {
					const urlRepoId = new URLSearchParams(window.location.search).get("repoId");
					const target = urlRepoId && indexed.find((r) => r.id === urlRepoId) || indexed[0];
					setSelectedRepoId(target.id);
					loadRepoAuditData(target.id);
				}
			}
		} catch (err) {
			console.error("Failed to load repositories:", err);
			toast.error("Failed to load repositories.");
		} finally {
			setLoading(false);
		}
	};
	const loadRepoAuditData = async (repoId) => {
		if (!repoId) return;
		try {
			const [healthRes, secRes, deadRes, dupRes, structRes] = await Promise.allSettled([
				apiFetch(`/repositories/${repoId}/health`),
				apiFetch(`/repositories/${repoId}/security`),
				apiFetch(`/repositories/${repoId}/dead-code`),
				apiFetch(`/repositories/${repoId}/duplicates`),
				apiFetch(`/repositories/${repoId}/structure`)
			]);
			const parseJsonSafe = async (settled) => {
				if (settled.status === "fulfilled" && settled.value.ok) try {
					return await settled.value.json();
				} catch (e) {
					return null;
				}
				return null;
			};
			const healthData = await parseJsonSafe(healthRes);
			const secData = await parseJsonSafe(secRes);
			const deadData = await parseJsonSafe(deadRes);
			const dupData = await parseJsonSafe(dupRes);
			const structData = await parseJsonSafe(structRes);
			if (healthData?.success) setHealth(healthData.health);
			if (secData?.success) setSecurityFindings(secData.findings || []);
			if (deadData?.success) setDeadCode(deadData.deadCode || []);
			if (dupData?.success) setDuplicates(dupData.duplicates || {});
			if (structData?.success) setStructure(structData.structure);
		} catch (err) {
			console.error("Error loading audit data:", err);
			toast.error("Error loading security & audit records.");
		}
	};
	const handleReScan = async () => {
		if (!selectedRepoId) return;
		setIsScanning(true);
		try {
			await loadRepoAuditData(selectedRepoId);
			toast.success("Security & vulnerability audit complete!");
		} catch (e) {
			toast.error("Re-scan encountered an error.");
		} finally {
			setIsScanning(false);
		}
	};
	(0, import_react.useEffect)(() => {
		fetchRepositories();
	}, []);
	const handleRepoChange = (repoId) => {
		setSelectedRepoId(repoId);
		setSimResult(null);
		setSimNodeName("");
		loadRepoAuditData(repoId);
	};
	const handleSimulateImpact = async (e) => {
		e.preventDefault();
		if (!simNodeName.trim() || !selectedRepoId) return;
		try {
			setSimLoading(true);
			const data = await (await apiFetch(`/repositories/${selectedRepoId}/simulate-impact`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ nodeName: simNodeName })
			})).json();
			if (data.success && data.impact) {
				setSimResult(data.impact);
				toast.success(`Impact analysis calculated for "${simNodeName}"`);
			} else toast.error(data.error || "Symbol not found in repository index.");
		} catch (err) {
			toast.error(`Impact simulation failed: ${err.message || String(err)}`);
		} finally {
			setSimLoading(false);
		}
	};
	const copyText = (text, id) => {
		navigator.clipboard.writeText(text);
		setCopiedId(id);
		toast.success("Copied to clipboard!");
		setTimeout(() => setCopiedId(null), 2e3);
	};
	const [lastScanned, setLastScanned] = (0, import_react.useState)("");
	const [showScanScope, setShowScanScope] = (0, import_react.useState)(true);
	const exportAuditReportJson = () => {
		const selectedRepo = repos.find((r) => r.id === selectedRepoId);
		const repoName = selectedRepo ? selectedRepo.name : "Repository";
		const report = {
			repository: repoName,
			generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			healthScore: health?.overall || 100,
			securityScore: health?.dimensions?.security || 100,
			securityFindingsCount: securityFindings.length,
			deadCodeEntitiesCount: deadCode.length,
			duplicateGroupsCount: Object.keys(duplicates).length,
			scanScope: [
				"SEC-001: Hardcoded Secrets, JWT Tokens, API Keys",
				"SEC-002: SQL Injection & Parameterized Query Validation",
				"SEC-003: Dynamic eval() and Unsafe Script Execution",
				"SEC-004: Insecure Deserialization & Prototype Pollution",
				"AST Dead Code & Orphan Function Pruning",
				"Structural Code Clone & Duplication Clusters"
			],
			securityFindings,
			deadCode,
			duplicates
		};
		const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `security-audit-${repoName.toLowerCase().replace(/\s+/g, "-")}.json`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success("Security Audit report (.json) exported successfully!");
	};
	const buildSecurityReportMarkdown = () => {
		const selectedRepo = repos.find((r) => r.id === selectedRepoId);
		return `# Security & Code Quality Audit Report
**Repository:** ${selectedRepo ? selectedRepo.name : "Repository"}
**Generated At:** ${(/* @__PURE__ */ new Date()).toLocaleString()}
**Security Score:** ${health?.dimensions?.security ?? 100}/100 (Grade: ${grade})
**Maintainability Score:** ${health?.overall ?? 95}/100

---

## 1. Audit Scope & Engines Evaluated
- [x] **Vulnerability Ruleset (SEC-001 - SEC-004):** Scanned for API keys, SQL injections, eval() hazards, prototype pollution.
- [x] **Dead Code Analysis:** Evaluated unreferenced exports and orphan functions.
- [x] **Duplication Detection:** Grouped syntactically identical AST clone clusters.
- [x] **Blast Radius Evaluation:** Computed dependency coupling graphs.

---

## 2. Executive Metrics
- **Total Security Findings:** ${securityFindings.length} (Critical/High: ${criticalCount}, Medium: ${mediumCount}, Low: ${lowCount})
- **Dead Code Entities:** ${deadCode.length} unused functions/exports
- **Code Duplicate Groups:** ${Object.keys(duplicates).length} clone clusters

---

## 3. Discovered Vulnerabilities & Findings
${securityFindings.length === 0 ? "✅ **No vulnerabilities or exposed secrets detected in repository index.**" : securityFindings.map((f, i) => `### ${i + 1}. [${f.severity?.toUpperCase() || "HIGH"}] ${f.ruleName || f.title || "Security Finding"}
- **File:** \`${f.filePath}:${f.line || 1}\`
- **Description:** ${f.description || f.message || "Vulnerability detected."}
- **Evidence:** \`${f.evidence || "Static match"}\`
- **Remediation:** ${f.remediation || "Use parameterized APIs and sanitize user input."}
`).join("\n")}

---

## 4. Dead Code & Orphan Function Candidates
${deadCode.length === 0 ? "✅ No dead code detected." : deadCode.map((d, i) => `- **${d.name}** (\`${d.type}\`) in \`${d.filePath}\``).join("\n")}

---

## 5. Duplicate Code Clusters
${Object.keys(duplicates).length === 0 ? "✅ No duplicate code clusters detected." : Object.entries(duplicates).map(([k, group]) => `### Cluster: ${k}
${group.map((item) => `- \`${item.filePath}\` (Lines ${item.startLine}-${item.endLine})`).join("\n")}`).join("\n")}

---
*Generated by YCode Security & Codebase Intelligence Platform.*`;
	};
	const exportAuditReportMarkdown = () => {
		const selectedRepo = repos.find((r) => r.id === selectedRepoId);
		const repoName = selectedRepo ? selectedRepo.name : "Repository";
		const mdContent = buildSecurityReportMarkdown();
		const blob = new Blob([mdContent], { type: "text/markdown" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `security-audit-report-${repoName.toLowerCase().replace(/\s+/g, "-")}.md`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success("Security Audit Report (.md) exported successfully!");
	};
	const filteredFindings = securityFindings.filter((finding) => {
		const matchesSeverity = severityFilter === "all" || finding.severity === severityFilter;
		const matchesSearch = !searchQuery.trim() || finding.ruleName.toLowerCase().includes(searchQuery.toLowerCase()) || finding.filePath.toLowerCase().includes(searchQuery.toLowerCase()) || finding.evidence.toLowerCase().includes(searchQuery.toLowerCase());
		return matchesSeverity && matchesSearch;
	});
	const criticalCount = securityFindings.filter((f) => f.severity === "critical" || f.severity === "high").length;
	const mediumCount = securityFindings.filter((f) => f.severity === "medium").length;
	const lowCount = securityFindings.filter((f) => f.severity === "low").length;
	const currentRepo = repos.find((r) => r.id === selectedRepoId);
	const overallScore = health?.overall || 95;
	const grade = overallScore >= 90 ? "A+" : overallScore >= 80 ? "A" : overallScore >= 70 ? "B" : overallScore >= 60 ? "C" : "F";
	const gradeColor = overallScore >= 80 ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" : overallScore >= 70 ? "text-amber-400 border-amber-500/30 bg-amber-500/10" : "text-rose-400 border-rose-500/30 bg-rose-500/10";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-6 md:p-8 space-y-8 max-w-7xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-indigo-600 text-white shadow-glow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-2xl font-bold tracking-tight text-foreground flex items-center gap-2",
						children: ["Security & Static Audit", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "text-xs font-mono border-rose-500/30 text-rose-400 bg-rose-500/5",
							children: "Static AST Scanner"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-0.5",
						children: "Vulnerability detection, dead code pruning, clone analysis, and breaking change simulations."
					})] })]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [
						repos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: selectedRepoId,
							onValueChange: handleRepoChange,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-[220px] bg-card border-border",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select repository" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
								className: "bg-card border-border",
								children: repos.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: r.id,
									children: r.name
								}, r.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: handleReScan,
							disabled: loading || isScanning || !selectedRepoId,
							className: "cursor-pointer gap-1.5 border-border hover:border-primary/40 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("h-3.5 w-3.5", (loading || isScanning) && "animate-spin text-primary") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isScanning ? "Scanning..." : "Re-Scan" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							onClick: () => setIsReportModalOpen(true),
							disabled: !selectedRepoId || isScanning,
							className: "cursor-pointer gap-1.5 bg-primary text-primary-foreground shadow-glow-sm hover:opacity-90 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Security Report" })]
						})
					]
				})]
			}),
			isScanning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 rounded-xl border border-primary/40 bg-primary/10 flex items-center justify-between animate-pulse",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-5 w-5 animate-spin text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-bold text-foreground font-mono",
						children: "Running Codebase Security & Static Scan..."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Evaluating AST nodes, CVE vulnerability patterns, exposed secrets, and clone clusters in real time."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					className: "bg-primary text-primary-foreground text-xs font-mono",
					children: "Scanning in progress"
				})]
			}),
			!isScanning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border border-border/80 bg-card/60 p-4 rounded-xl shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col md:flex-row md:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-emerald-400" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold font-mono uppercase text-foreground",
									children: "Security Audit Scope & Engines Executed"
								}),
								lastScanned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "outline",
									className: "text-[10px] font-mono text-muted-foreground border-border",
									children: ["Last Scanned: ", lastScanned]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "All 4 static AST security engines and code quality analyzers evaluated across this repository."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => setShowScanScope(!showScanScope),
						className: "h-7 text-xs text-primary self-start md:self-auto cursor-pointer",
						children: showScanScope ? "Hide Scope Details" : "Show What Was Scanned"
					})]
				}), showScanScope && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mt-3 pt-3 border-t border-border/40 text-xs font-mono",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 rounded-lg bg-background/60 border border-border/60 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-emerald-400 font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Secrets & API Keys" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-muted-foreground",
								children: "Checked for hardcoded JWTs, OpenAI/AWS tokens, and private keys."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 rounded-lg bg-background/60 border border-border/60 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-blue-400 font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SQL Injection & Eval" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-muted-foreground",
								children: [
									"Verified parameterized queries and unsafe ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "eval()" }),
									" calls."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 rounded-lg bg-background/60 border border-border/60 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-amber-400 font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dead Code Analysis" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-muted-foreground",
								children: [
									"Scanned uncalled functions (",
									deadCode.length,
									" orphan exports found)."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 rounded-lg bg-background/60 border border-border/60 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-fuchsia-400 font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clone Duplication" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-muted-foreground",
								children: [
									"Grouped structural clones (",
									Object.keys(duplicates).length,
									" clone groups)."
								]
							})]
						})
					]
				})]
			}),
			repos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-border bg-card/40 p-12 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mb-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-semibold text-foreground",
						children: "No Indexed Repositories"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground max-w-md mx-auto mt-1 mb-6",
						children: "Index a local or remote GitHub repository first to start automatic security auditing and static analysis."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/app/repositories",
							children: "Go to Repositories"
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "border-border bg-card/60 relative overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute top-0 right-0 p-3 opacity-10",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-20 w-20 text-primary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
								className: "pb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
									className: "text-xs font-semibold uppercase tracking-wider",
									children: "Security Grade"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									className: "text-3xl font-extrabold flex items-baseline gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("px-2.5 py-0.5 rounded-lg border text-2xl font-black", gradeColor),
										children: grade
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-normal text-muted-foreground",
										children: [
											"Score: ",
											health?.dimensions?.security ?? 100,
											"/100"
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "text-xs text-muted-foreground",
								children: "Composite metric calculated from vulnerabilities, cyclomatic complexity & duplicate patterns."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "border-border bg-card/60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							className: "pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, {
								className: "text-xs font-semibold uppercase tracking-wider text-rose-400 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vulnerabilities" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-4 w-4 text-rose-500" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-3xl font-extrabold text-foreground",
								children: securityFindings.length
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "text-xs text-muted-foreground flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-rose-400 font-semibold",
									children: [criticalCount, " High/Critical"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-amber-400 font-semibold",
									children: [mediumCount, " Medium"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-slate-400",
									children: [lowCount, " Low"]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "border-border bg-card/60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							className: "pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, {
								className: "text-xs font-semibold uppercase tracking-wider text-amber-400 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dead Code Items" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bug, { className: "h-4 w-4 text-amber-500" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-3xl font-extrabold text-foreground",
								children: deadCode.length
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "text-xs text-muted-foreground",
							children: "Unreferenced AST functions, classes, or interfaces identified via graph traversal."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "border-border bg-card/60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							className: "pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, {
								className: "text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Duplication Groups" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4 text-indigo-500" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-3xl font-extrabold text-foreground",
								children: Object.keys(duplicates).length
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "text-xs text-muted-foreground",
							children: "Structural AST clones detected across repository source files."
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "vulnerabilities",
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
						className: "bg-card/80 border border-border p-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "vulnerabilities",
								className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Vulnerabilities (",
									securityFindings.length,
									")"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "deadcode",
								className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bug, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dead Code & Clones" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "complexity",
								className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Complexity Hotspots" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "impact",
								className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Impact Simulator" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "vulnerabilities",
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-3 items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full sm:w-80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "Filter by rule, file, or code...",
									value: searchQuery,
									onChange: (e) => setSearchQuery(e.target.value),
									className: "pl-9 bg-card border-border text-xs"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto",
								children: [
									"all",
									"critical",
									"high",
									"medium",
									"low"
								].map((sev) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: severityFilter === sev ? "default" : "outline",
									size: "sm",
									onClick: () => setSeverityFilter(sev),
									className: cn("text-xs capitalize h-8 cursor-pointer", severityFilter === sev ? "bg-primary text-primary-foreground" : "border-border"),
									children: sev
								}, sev))
							})]
						}), filteredFindings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "border-border bg-card/30 p-12 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-400 mb-3 border border-emerald-500/20",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-6 w-6" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-semibold text-foreground",
									children: "Zero Security Vulnerabilities Detected"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground max-w-md mx-auto mt-1",
									children: "No hardcoded secrets, SQL injections, eval() hazards, or unsafe deserializations matched the active filters."
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: filteredFindings.map((finding, idx) => {
								const isHigh = finding.severity === "high" || finding.severity === "critical";
								const isMedium = finding.severity === "medium";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "border-border bg-card/60 overflow-hidden shadow-sm hover:border-border/90 transition-all",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 sm:p-5 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														className: cn("text-[10px] font-mono uppercase font-bold px-2 py-0.5 border", isHigh ? "bg-rose-500/15 text-rose-400 border-rose-500/30" : isMedium ? "bg-amber-500/15 text-amber-400 border-amber-500/30" : "bg-slate-500/15 text-slate-300 border-slate-500/30"),
														children: finding.severity
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-sm text-foreground",
														children: finding.ruleName
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-xs text-muted-foreground font-mono bg-muted/60 px-2.5 py-1 rounded-md border border-border/60",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														finding.filePath,
														":",
														finding.line
													] })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-lg border border-border/70 bg-zinc-950/80 p-3 font-mono text-xs overflow-x-auto text-zinc-200",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] text-zinc-400 uppercase tracking-wider mb-1 font-semibold flex items-center justify-between",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Code Evidence" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														onClick: () => copyText(finding.evidence, `ev_${idx}`),
														className: "text-zinc-400 hover:text-zinc-200 cursor-pointer flex items-center gap-1",
														children: [copiedId === `ev_${idx}` ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: finding.evidence })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3 rounded-lg bg-muted/40 border border-border/50 space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-semibold text-foreground flex items-center gap-1.5 text-amber-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Risk Explanation" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-muted-foreground leading-relaxed",
														children: finding.explanation
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20 space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-semibold text-emerald-400 flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remediation Advice" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-foreground/90 leading-relaxed font-mono text-[11px]",
														children: finding.remediation
													})]
												})]
											})
										]
									})
								}, idx);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "deadcode",
						className: "space-y-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "border-border bg-card/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
									className: "pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
										className: "text-base flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bug, { className: "h-4 w-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Dead Code Candidates (",
											deadCode.length,
											")"
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs",
										children: "Entities with 0 incoming AST references or invocations."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: deadCode.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center py-8 text-xs text-muted-foreground",
									children: "No unused code entities detected."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2 max-h-[420px] overflow-y-auto pr-1",
									children: deadCode.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-between p-2.5 rounded-lg bg-muted/40 border border-border/50 text-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: "outline",
													className: "text-[10px] uppercase font-mono border-border",
													children: item.type
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold font-mono text-foreground truncate",
													children: item.name
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-muted-foreground truncate mt-0.5 font-mono",
												children: item.filePath
											})]
										})
									}, idx))
								}) })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "border-border bg-card/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
									className: "pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
										className: "text-base flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4 text-indigo-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"AST Structural Clones (",
											Object.keys(duplicates).length,
											")"
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs",
										children: "Duplicated implementation signatures across multiple source files."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: Object.keys(duplicates).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center py-8 text-xs text-muted-foreground",
									children: "No structural duplicate groups found."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3 max-h-[420px] overflow-y-auto pr-1",
									children: Object.entries(duplicates).map(([groupKey, items], idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-lg bg-muted/40 border border-border/60 space-y-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-primary font-mono text-[11px] truncate",
												children: ["Clone Group #", idx + 1]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
												variant: "outline",
												className: "text-[10px] text-muted-foreground",
												children: [items.length, " occurrences"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-1",
											children: items.map((it, iIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[11px] text-muted-foreground font-mono bg-background/60 px-2 py-1 rounded",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground",
													children: it.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate max-w-[200px]",
													children: it.filePath
												})]
											}, iIdx))
										})]
									}, idx))
								}) })]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "complexity",
						className: "space-y-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "border-border bg-card/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
								className: "pb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									className: "text-base flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "h-4 w-4 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cyclomatic Complexity & Maintainability Hotspots" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
									className: "text-xs",
									children: "Functions and methods with deep branching logic (if/else, switch, nested loops) requiring modular decomposition."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-muted-foreground font-medium",
												children: "Low Complexity (1 - 5)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xl font-bold text-emerald-400 mt-1",
												children: "Safe & Simple"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-muted-foreground mt-1",
												children: "Easily testable with minimal branch paths."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-xl border border-amber-500/20 bg-amber-500/5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-muted-foreground font-medium",
												children: "Moderate (6 - 10)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xl font-bold text-amber-400 mt-1",
												children: "Acceptable"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-muted-foreground mt-1",
												children: "Reasonable logic, monitor during updates."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-xl border border-rose-500/20 bg-rose-500/5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-muted-foreground font-medium",
												children: "High Risk (10+)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xl font-bold text-rose-400 mt-1",
												children: "Refactor Recommended"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-muted-foreground mt-1",
												children: "High cognitive load and prone to regressions."
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-xl border border-border bg-muted/20 text-xs text-muted-foreground flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Average repository complexity is calculated during AST ingestion. Run ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "npm run build" }),
									" or refactor complex handlers into single-responsibility services."
								] })]
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "impact",
						className: "space-y-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "border-border bg-card/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
								className: "text-base flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Blast Radius & Breaking Change Simulator" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
								className: "text-xs",
								children: "Simulate how modifying or deleting a symbol (function, interface, class) cascades across dependent files."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSimulateImpact,
									className: "flex gap-2 max-w-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "e.g. AuthService, createMessage, executeQuery...",
										value: simNodeName,
										onChange: (e) => setSimNodeName(e.target.value),
										className: "bg-card border-border text-sm"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										disabled: simLoading || !simNodeName.trim(),
										className: "gap-1.5 cursor-pointer",
										children: [simLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Simulate" })]
									})]
								}), simResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 p-5 rounded-xl border border-border bg-background/60 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between border-b border-border/70 pb-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs text-muted-foreground",
													children: "Target Symbol:"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-base font-bold font-mono text-primary",
													children: simResult.targetNode?.name || simNodeName
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-mono text-muted-foreground",
													children: simResult.targetNode?.filePath
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
												className: cn("text-xs uppercase font-bold", simResult.riskLevel === "high" ? "bg-rose-500/20 text-rose-400 border-rose-500/40" : simResult.riskLevel === "medium" ? "bg-amber-500/20 text-amber-400 border-amber-500/40" : "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"),
												children: [simResult.riskLevel || "Low", " Risk Impact"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3 rounded-lg bg-card border border-border",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-muted-foreground font-medium",
														children: "Direct Callers"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-lg font-bold text-foreground mt-1",
														children: simResult.callers?.length || 0
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3 rounded-lg bg-card border border-border",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-muted-foreground font-medium",
														children: "Direct Dependencies"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-lg font-bold text-foreground mt-1",
														children: simResult.callees?.length || 0
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3 rounded-lg bg-card border border-border",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-muted-foreground font-medium",
														children: "Impacted Files Count"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-lg font-bold text-foreground mt-1",
														children: simResult.impactedFiles?.length || 0
													})]
												})
											]
										}),
										simResult.impactedFiles && simResult.impactedFiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5 pt-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-semibold text-foreground",
												children: "Impacted Files List:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-1 max-h-48 overflow-y-auto",
												children: simResult.impactedFiles.map((file, fIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 text-xs font-mono text-muted-foreground bg-muted/40 px-2.5 py-1 rounded",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-3 w-3 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate",
														children: file
													})]
												}, fIdx))
											})]
										})
									]
								})]
							})]
						})
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: isReportModalOpen,
				onOpenChange: setIsReportModalOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-4xl max-h-[88vh] overflow-hidden flex flex-col bg-card border-border p-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
							className: "p-6 pb-4 border-b border-border/80 flex flex-row items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
									className: "text-lg font-bold text-foreground flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-5 w-5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Security & Compliance Audit Report" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
									className: "text-xs text-muted-foreground",
									children: [
										"Repository: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: currentRepo?.name || "Repository"
										}),
										" • Evaluated: ",
										(/* @__PURE__ */ new Date()).toLocaleDateString()
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pr-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: () => {
											navigator.clipboard.writeText(buildSecurityReportMarkdown());
											toast.success("Security Report copied to clipboard!");
										},
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: exportAuditReportMarkdown,
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ".md" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: exportAuditReportJson,
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ".json" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: () => window.print(),
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print" })]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-4 gap-2.5 p-4 mx-6 my-2 bg-muted/20 border border-border/60 rounded-xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-muted-foreground",
										children: "Security Grade"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: cn("text-lg font-black mt-0.5", gradeColor),
										children: grade
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-muted-foreground",
										children: "Security Score"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-lg font-black text-foreground mt-0.5",
										children: [health?.dimensions?.security ?? 100, "/100"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-rose-400",
										children: "Vulnerabilities"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black text-rose-400 mt-0.5",
										children: securityFindings.length
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-amber-400",
										children: "Dead Code Units"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black text-amber-400 mt-0.5",
										children: deadCode.length
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto px-6 py-4 space-y-4 select-text",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-5 rounded-xl border border-border/80 bg-background/60 text-sm leading-relaxed text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, { content: buildSecurityReportMarkdown() })
							})
						})
					]
				})
			})
		]
	});
}
var $$splitComponentImporter$2 = () => import("./app.settings-BZUa9aY8.mjs");
var Route$3 = createFileRoute("/app/settings")({
	head: () => ({ meta: [{ title: "Settings — YCode" }, {
		name: "description",
		content: "Manage your account and integrations."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var Route$2 = createFileRoute("/app/testing")({
	head: () => ({ meta: [{ title: "Testing & QA Studio — YCode" }, {
		name: "description",
		content: "Test suites discovery, coverage estimation, untested critical modules, and in-place AI test generation."
	}] }),
	component: TestingIntelligencePage
});
function TestingIntelligencePage() {
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [selectedRepoId, setSelectedRepoId] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [testingData, setTestingData] = (0, import_react.useState)(null);
	const [searchFilter, setSearchFilter] = (0, import_react.useState)("");
	const [copiedPromptId, setCopiedPromptId] = (0, import_react.useState)(null);
	const [activeModule, setActiveModule] = (0, import_react.useState)(null);
	const [isGenerating, setIsGenerating] = (0, import_react.useState)(false);
	const [generatedTestCode, setGeneratedTestCode] = (0, import_react.useState)("");
	const [generatorSheetOpen, setGeneratorSheetOpen] = (0, import_react.useState)(false);
	const [copiedCode, setCopiedCode] = (0, import_react.useState)(false);
	const [customTestTarget, setCustomTestTarget] = (0, import_react.useState)("");
	const fetchRepositories = async () => {
		try {
			setLoading(true);
			const data = await (await apiFetch("/repositories")).json();
			if (data.success && data.repositories) {
				const indexed = data.repositories.filter((r) => r.status === "indexed");
				setRepos(indexed);
				if (indexed.length > 0) {
					const urlRepoId = new URLSearchParams(window.location.search).get("repoId");
					const target = urlRepoId && indexed.find((r) => r.id === urlRepoId) || indexed[0];
					setSelectedRepoId(target.id);
					loadTestingData(target.id);
				}
			}
		} catch (err) {
			console.error("Failed to load repositories:", err);
			toast.error("Failed to load repositories.");
		} finally {
			setLoading(false);
		}
	};
	const loadTestingData = async (repoId) => {
		if (!repoId) return;
		try {
			setLoading(true);
			const data = await (await apiFetch(`/repositories/${repoId}/testing`)).json();
			if (data.success && data.testing) setTestingData(data.testing);
		} catch (err) {
			console.error("Error loading testing intelligence:", err);
			toast.error("Failed to load testing data.");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		fetchRepositories();
	}, []);
	const handleRepoChange = (repoId) => {
		setSelectedRepoId(repoId);
		loadTestingData(repoId);
	};
	const handleGenerateTestInPlace = async (module) => {
		setActiveModule(module);
		setGeneratorSheetOpen(true);
		setIsGenerating(true);
		setGeneratedTestCode("");
		const prompt = `Please generate a complete, production-grade unit test suite in TypeScript using Vitest / Jest for the ${module.type} "${module.name}" in file \`${module.filePath}\`.
Include:
1. Complete import declarations & mock setup.
2. Positive happy-path test assertions.
3. Edge cases and boundary input checks.
4. Error handling and mocked rejection scenarios.
Output clean, ready-to-run test code with explanations.`;
		try {
			const data = await (await apiFetch("/query", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					query: prompt,
					repoId: selectedRepoId
				})
			})).json();
			if (data.success && data.answer) {
				setGeneratedTestCode(data.answer);
				toast.success(`Unit test suite for ${module.name} generated!`);
			} else toast.error("AI reasoner encountered an error during test generation.");
		} catch (e) {
			toast.error("Failed to generate test code.");
		} finally {
			setIsGenerating(false);
		}
	};
	const handleGenerateCustomTest = async (e) => {
		e.preventDefault();
		if (!customTestTarget.trim()) return;
		const dummyModule = {
			name: customTestTarget.trim(),
			type: "module",
			filePath: customTestTarget.trim(),
			complexity: "User Specified"
		};
		handleGenerateTestInPlace(dummyModule);
	};
	const handleDownloadTestFile = () => {
		if (!generatedTestCode || !activeModule) return;
		const cleanFileName = `${activeModule.name.replace(/[^a-zA-Z0-9_-]/g, "_")}.test.ts`;
		const blob = new Blob([generatedTestCode], { type: "text/typescript" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = cleanFileName;
		a.click();
		URL.revokeObjectURL(url);
		toast.success(`Saved ${cleanFileName}`);
	};
	const handleCopyCode = () => {
		if (!generatedTestCode) return;
		navigator.clipboard.writeText(generatedTestCode);
		setCopiedCode(true);
		toast.success("Test code copied to clipboard!");
		setTimeout(() => setCopiedCode(false), 2e3);
	};
	const copyPrompt = (prompt, id) => {
		navigator.clipboard.writeText(prompt);
		setCopiedPromptId(id);
		toast.success("Test generation prompt copied to clipboard!");
		setTimeout(() => setCopiedPromptId(null), 2e3);
	};
	const [isReportModalOpen, setIsReportModalOpen] = (0, import_react.useState)(false);
	const buildTestingReportMarkdown = () => {
		const selectedRepo = repos.find((r) => r.id === selectedRepoId);
		return `# Testing & QA Intelligence Audit Report
**Repository:** ${selectedRepo ? selectedRepo.name : "Repository"}
**Generated At:** ${(/* @__PURE__ */ new Date()).toLocaleString()}
**Test Health Score:** ${healthScore}/100 (Grade: ${healthGrade})
**Estimated Coverage:** ${coverage}%

---

## 1. Executive Summary
- **Discovered Test Files:** ${testingData?.testFiles?.length ?? 0} suites
- **Untested Critical Modules:** ${testingData?.untestedCriticalModules?.length ?? 0} high-complexity files
- **Syntactic Code Units Evaluated:** ${testingData?.totalFiles ?? 0} total files

---

## 2. Discovered Test Suites
${testingData?.testFiles?.length === 0 ? "⚠️ No automated unit or integration tests discovered." : testingData?.testFiles?.map((t, i) => `### ${i + 1}. \`${t.name}\`
- **Location:** \`${t.filePath}\`
- **Inferred Framework:** ${t.framework || "Vitest / Jest"}
`).join("\n")}

---

## 3. Untested High-Risk Critical Components
${testingData?.untestedCriticalModules?.length === 0 ? "✅ All identified critical modules have test coverage." : testingData?.untestedCriticalModules?.map((u, i) => `### ${i + 1}. \`${u.name}\`
- **Path:** \`${u.filePath}\`
- **Complexity:** ${u.complexity || "High"}
- **Recommended Action:** Generate automated unit tests with mock assertions.
`).join("\n")}

---
*Generated by YCode Testing & Codebase Intelligence Platform.*`;
	};
	const exportTestingReportMarkdown = () => {
		const selectedRepo = repos.find((r) => r.id === selectedRepoId);
		const repoName = selectedRepo ? selectedRepo.name : "Repository";
		const mdContent = buildTestingReportMarkdown();
		const blob = new Blob([mdContent], { type: "text/markdown" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `testing-qa-report-${repoName.toLowerCase().replace(/\s+/g, "-")}.md`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success("Testing & QA Report (.md) downloaded!");
	};
	const exportTestingReportJson = () => {
		const selectedRepo = repos.find((r) => r.id === selectedRepoId);
		const repoName = selectedRepo ? selectedRepo.name : "Repository";
		const report = {
			repository: repoName,
			generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			healthScore,
			coverageEstimate: coverage,
			testFilesCount: testingData?.testFiles?.length ?? 0,
			untestedCriticalCount: testingData?.untestedCriticalModules?.length ?? 0,
			testFiles: testingData?.testFiles ?? [],
			untestedCriticalModules: testingData?.untestedCriticalModules ?? []
		};
		const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `testing-qa-report-${repoName.toLowerCase().replace(/\s+/g, "-")}.json`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success("Testing & QA Report (.json) downloaded!");
	};
	const filteredTestFiles = testingData?.testFiles?.filter((tf) => !searchFilter.trim() || tf.filePath.toLowerCase().includes(searchFilter.toLowerCase()) || tf.name.toLowerCase().includes(searchFilter.toLowerCase())) || [];
	const coverage = testingData?.coverageEstimate ?? 0;
	const healthScore = testingData?.testHealthScore ?? 0;
	const healthGrade = healthScore >= 80 ? "A" : healthScore >= 60 ? "B" : healthScore >= 40 ? "C" : "D";
	const healthColor = healthScore >= 80 ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" : healthScore >= 60 ? "text-blue-400 border-blue-500/30 bg-blue-500/10" : healthScore >= 40 ? "text-amber-400 border-amber-500/30 bg-amber-500/10" : "text-rose-400 border-rose-500/30 bg-rose-500/10";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-6 md:p-8 space-y-8 max-w-7xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-glow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestTubeDiagonal, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-2xl font-bold tracking-tight text-foreground flex items-center gap-2",
						children: ["Testing & QA Intelligence Studio", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "text-xs font-mono border-emerald-500/30 text-emerald-400 bg-emerald-500/5",
							children: "In-Place AI Test Generator"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-0.5",
						children: "Automated test discovery, coverage estimation, and in-place unit test generation for untested critical components."
					})] })]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 flex-wrap",
					children: [
						repos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: selectedRepoId,
							onValueChange: handleRepoChange,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-[180px] bg-card border-border text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select repository" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
								className: "bg-card border-border",
								children: repos.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: r.id,
									children: r.name
								}, r.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => loadTestingData(selectedRepoId),
							disabled: loading,
							className: "cursor-pointer gap-1.5 border-border hover:border-primary/40 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("h-3.5 w-3.5", loading && "animate-spin text-primary") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Re-Analyze" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							onClick: () => setIsReportModalOpen(true),
							disabled: !selectedRepoId,
							className: "cursor-pointer gap-1.5 bg-primary text-primary-foreground shadow-glow-sm hover:opacity-90 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Testing Report" })]
						})
					]
				})]
			}),
			repos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-border bg-card/40 p-12 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mb-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestTubeDiagonal, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-semibold text-foreground",
						children: "No Indexed Repositories"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground max-w-md mx-auto mt-1 mb-6",
						children: "Index a repository first to discover test suites, compute coverage ratios, and generate in-place unit tests."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/app/repositories",
							children: "Go to Repositories"
						})
					})
				]
			}) : loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-[50vh] flex-col items-center justify-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Scanning repository test files and assertion density..."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "border-border bg-card/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
									className: "pb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs uppercase font-semibold",
										children: "Test Health Score"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
										className: cn("text-3xl font-black flex items-baseline gap-2", healthColor),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Grade ", healthGrade] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-mono font-normal text-muted-foreground",
											children: [
												"(",
												healthScore,
												"/100)"
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
									className: "text-xs text-muted-foreground",
									children: "Synthesized from test suites ratio, assertion density, and complex entity coverage."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "border-border bg-card/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
									className: "pb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs uppercase font-semibold",
										children: "Coverage Estimate"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
										className: "text-3xl font-extrabold text-foreground",
										children: [
											"~",
											coverage,
											"%"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "text-xs text-muted-foreground",
									children: [
										"Estimated coverage across ",
										testingData?.totalFilesCount || 0,
										" source codebase files."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "border-border bg-card/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
									className: "pb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs uppercase font-semibold",
										children: "Discovered Test Files"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
										className: "text-3xl font-extrabold text-primary",
										children: testingData?.totalTestFiles || 0
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "text-xs text-muted-foreground",
									children: [
										"Found ",
										testingData?.totalTestCases || 0,
										" test suite blocks and test assertions."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "border-border bg-card/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
									className: "pb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs uppercase font-semibold",
										children: "Untested Complex Entities"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
										className: "text-3xl font-extrabold text-amber-400",
										children: testingData?.untestedCriticalModules?.length || 0
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
									className: "text-xs text-muted-foreground",
									children: "High-complexity business functions lacking dedicated unit test assertions."
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "border-border bg-gradient-to-r from-card via-card/80 to-muted/20 p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleGenerateCustomTest,
							className: "flex flex-col sm:flex-row items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs font-semibold text-foreground shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Instant In-Place Test Generator:" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "Enter file path or function name (e.g. server/routes/repositories.ts or authenticate)",
									value: customTestTarget,
									onChange: (e) => setCustomTestTarget(e.target.value),
									className: "text-xs bg-background/80 border-border"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									size: "sm",
									className: "gap-1.5 text-xs bg-primary text-primary-foreground shrink-0 shadow-glow-sm cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Generate Test Suite" })]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						defaultValue: "untested",
						className: "space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
								className: "bg-card/80 border border-border p-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
										value: "untested",
										className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Untested Critical Modules (",
											testingData?.untestedCriticalModules?.length || 0,
											")"
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
										value: "suites",
										className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Discovered Test Files (",
											testingData?.totalTestFiles || 0,
											")"
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
										value: "strategy",
										className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "QA Recommendations" })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
								value: "untested",
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-semibold text-foreground",
										children: "Priority Untested Entities"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Functions with cyclomatic complexity ≥ 3 not referenced in discovered test suites. Click **Generate Test Suite** to create unit tests right on this page."
									})] })
								}), !testingData?.untestedCriticalModules || testingData.untestedCriticalModules.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "border-border bg-card/30 p-12 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-400 mb-3 border border-emerald-500/20",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-semibold text-foreground",
											children: "Comprehensive Test Coverage Detected"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground max-w-md mx-auto mt-1",
											children: "All high-complexity functions in this repository are referenced in unit test suites."
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: testingData.untestedCriticalModules.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										className: "border-border bg-card/60 overflow-hidden hover:border-primary/40 transition-all shadow-sm",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 space-y-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														variant: "outline",
														className: "text-[10px] uppercase font-mono border-amber-500/30 text-amber-400 bg-amber-500/5",
														children: item.type
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
														className: "font-bold text-sm font-mono text-foreground",
														children: item.name
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs text-muted-foreground font-mono mt-1 truncate max-w-sm",
													children: item.filePath
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
													className: "bg-rose-500/15 text-rose-400 border border-rose-500/30 text-[10px] font-mono shrink-0",
													children: ["Complexity: ", item.complexity]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 pt-2 border-t border-border/60",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													size: "sm",
													onClick: () => handleGenerateTestInPlace(item),
													className: "w-full gap-1.5 text-xs bg-primary text-primary-foreground cursor-pointer shadow-glow-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Generate Test Suite In-Place" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "outline",
													size: "sm",
													onClick: () => copyPrompt(item.suggestedTestPrompt, item.id),
													className: "cursor-pointer border-border shrink-0",
													title: "Copy AI test prompt",
													children: copiedPromptId === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" })
												})]
											})]
										})
									}, item.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
								value: "suites",
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-full max-w-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "Filter test files by name or path...",
										value: searchFilter,
										onChange: (e) => setSearchFilter(e.target.value),
										className: "pl-8 bg-card border-border text-xs"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "border border-border rounded-xl divide-y divide-border/40 bg-card/60 overflow-hidden font-mono text-xs",
									children: filteredTestFiles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-8 text-center text-muted-foreground text-xs italic",
										children: "No matching test files discovered."
									}) : filteredTestFiles.map((tf, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-4 w-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-semibold text-foreground truncate",
													children: tf.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-muted-foreground text-[11px] truncate",
													children: tf.filePath
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
												variant: "outline",
												className: "text-[10px] border-emerald-500/30 text-emerald-400 bg-emerald-500/5",
												children: [tf.testCasesCount || 0, " assertions"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "ghost",
												size: "sm",
												onClick: () => handleGenerateTestInPlace({
													name: tf.name,
													type: "test-suite",
													filePath: tf.filePath
												}),
												className: "h-7 text-xs text-primary hover:bg-primary/10 gap-1 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Expand Suite" })]
											})]
										})]
									}, idx))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "strategy",
								className: "space-y-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "border-border bg-card/60 p-6 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-base font-bold text-foreground flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Automated QA Recommendations" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Actionable steps to reach 85%+ production test coverage for this codebase."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-3",
										children: testingData?.recommendations?.map((rec, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 rounded-xl border border-border/80 bg-card/80 flex items-start gap-3 text-xs leading-relaxed text-foreground/90",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "h-4 w-4 text-emerald-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rec })]
										}, idx)) || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground",
											children: "Prioritize writing unit tests for authentication middleware and database controllers."
										})
									})]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
						open: generatorSheetOpen,
						onOpenChange: setGeneratorSheetOpen,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
							side: "right",
							className: "w-[500px] sm:w-[650px] border-l border-border bg-card flex flex-col justify-between",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
									className: "border-b border-border/40 pb-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "outline",
												className: "text-[10px] font-mono border-emerald-500/40 text-emerald-400 bg-emerald-500/10 uppercase",
												children: "In-Place QA Studio"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
											className: "text-lg font-mono font-bold text-foreground mt-1",
											children: activeModule ? `Unit Tests for ${activeModule.name}` : "Generated Test Suite"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, {
											className: "text-xs font-mono text-muted-foreground truncate",
											children: activeModule?.filePath || "Synthesizing test assertions..."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex-1 my-4 overflow-hidden flex flex-col",
									children: isGenerating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col h-full items-center justify-center gap-3 p-8",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-foreground font-mono",
												children: "Writing Vitest/Jest test suites & boundary cases..."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground text-center max-w-xs",
												children: "Parsing AST arguments and mocking external service dependencies in real time."
											})
										]
									}) : generatedTestCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex-1 overflow-y-auto border border-border/80 rounded-xl bg-background/80 p-4 text-xs leading-relaxed select-text",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, { content: generatedTestCode })
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-full items-center justify-center text-xs text-muted-foreground",
										children: "Click \"Generate Test Suite\" to synthesize test cases."
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-4 border-t border-border/40 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: () => activeModule && handleGenerateTestInPlace(activeModule),
										disabled: isGenerating,
										className: "gap-1.5 text-xs border-border cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("h-3.5 w-3.5", isGenerating && "animate-spin") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Regenerate" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "sm",
											onClick: handleCopyCode,
											disabled: !generatedTestCode || isGenerating,
											className: "gap-1.5 text-xs border-border cursor-pointer",
											children: [copiedCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedCode ? "Copied" : "Copy Code" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											onClick: handleDownloadTestFile,
											disabled: !generatedTestCode || isGenerating,
											className: "gap-1.5 text-xs bg-primary text-primary-foreground shadow-glow-sm cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download .test.ts" })]
										})]
									})]
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: isReportModalOpen,
				onOpenChange: setIsReportModalOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-4xl max-h-[88vh] overflow-hidden flex flex-col bg-card border-border p-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
							className: "p-6 pb-4 border-b border-border/80 flex flex-row items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
									className: "text-lg font-bold text-foreground flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestTubeDiagonal, { className: "h-5 w-5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Testing & QA Intelligence Audit Report" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
									className: "text-xs text-muted-foreground",
									children: [
										"Repository: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: repos.find((r) => r.id === selectedRepoId)?.name || "Repository"
										}),
										" • Evaluated: ",
										(/* @__PURE__ */ new Date()).toLocaleDateString()
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pr-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: () => {
											navigator.clipboard.writeText(buildTestingReportMarkdown());
											toast.success("Testing Report copied to clipboard!");
										},
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: exportTestingReportMarkdown,
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ".md" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: exportTestingReportJson,
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ".json" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: () => window.print(),
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print" })]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-4 gap-2.5 p-4 mx-6 my-2 bg-muted/20 border border-border/60 rounded-xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-muted-foreground",
										children: "Test Health Grade"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: cn("text-lg font-black mt-0.5", healthColor),
										children: healthGrade
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-muted-foreground",
										children: "Health Score"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-lg font-black text-foreground mt-0.5",
										children: [healthScore, "/100"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-emerald-400",
										children: "Estimated Coverage"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-lg font-black text-emerald-400 mt-0.5",
										children: [coverage, "%"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-amber-400",
										children: "Untested High-Risk"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black text-amber-400 mt-0.5",
										children: testingData?.untestedCriticalModules?.length ?? 0
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto px-6 py-4 space-y-4 select-text",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-5 rounded-xl border border-border/80 bg-background/60 text-sm leading-relaxed text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, { content: buildTestingReportMarkdown() })
							})
						})
					]
				})
			})
		]
	});
}
var $$splitComponentImporter$1 = () => import("./auth.callback-PWIoM1Nf.mjs");
var Route$1 = createFileRoute("/auth/callback")({
	head: () => ({ meta: [{ title: "Authenticating — YCode" }, {
		name: "description",
		content: "Finalizing session authentication."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./app.repositories.index-C5dcMv4A.mjs");
var Route = createFileRoute("/app/repositories/")({
	head: () => ({ meta: [{ title: "Repositories — YCode" }, {
		name: "description",
		content: "Manage your indexed GitHub repositories."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$14.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$15
});
var AppRoute = Route$13.update({
	id: "/app",
	path: "/app",
	getParentRoute: () => Route$15
});
var ForgotPasswordRoute = Route$12.update({
	id: "/forgot-password",
	path: "/forgot-password",
	getParentRoute: () => Route$15
});
var LoginRoute = Route$11.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$15
});
var RegisterRoute = Route$10.update({
	id: "/register",
	path: "/register",
	getParentRoute: () => Route$15
});
var AppIndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => AppRoute
});
var AppAdminRoute = Route$8.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AppRoute
});
var AppArchitectureRoute = Route$7.update({
	id: "/architecture",
	path: "/architecture",
	getParentRoute: () => AppRoute
});
var AppChatRoute = Route$6.update({
	id: "/chat",
	path: "/chat",
	getParentRoute: () => AppRoute
});
var AppGraphRoute = Route$5.update({
	id: "/graph",
	path: "/graph",
	getParentRoute: () => AppRoute
});
var AppSecurityRoute = Route$4.update({
	id: "/security",
	path: "/security",
	getParentRoute: () => AppRoute
});
var AppSettingsRoute = Route$3.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AppRoute
});
var AppTestingRoute = Route$2.update({
	id: "/testing",
	path: "/testing",
	getParentRoute: () => AppRoute
});
var AuthCallbackRoute = Route$1.update({
	id: "/auth/callback",
	path: "/auth/callback",
	getParentRoute: () => Route$15
});
var AppRepositoriesIndexRoute = Route.update({
	id: "/repositories/",
	path: "/repositories/",
	getParentRoute: () => AppRoute
});
var AppRouteChildren = {
	AppAdminRoute,
	AppArchitectureRoute,
	AppChatRoute,
	AppGraphRoute,
	AppSecurityRoute,
	AppSettingsRoute,
	AppTestingRoute,
	AppIndexRoute,
	AppRepositoriesIdRoute: Route$16.update({
		id: "/repositories/$id",
		path: "/repositories/$id",
		getParentRoute: () => AppRoute
	}),
	AppRepositoriesIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AppRoute: AppRoute._addFileChildren(AppRouteChildren),
	ForgotPasswordRoute,
	LoginRoute,
	RegisterRoute,
	AuthCallbackRoute
};
var routeTree = Route$15._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
