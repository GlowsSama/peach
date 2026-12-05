(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "14b409e6-c75d-40e3-a5f4-6978f28ace24", e._sentryDebugIdIdentifier = "sentry-dbid-14b409e6-c75d-40e3-a5f4-6978f28ace24");
	} catch {}
})();
import { ActionSpinner as e, AnimatedNumber as t, BackgroundIssues as n, Button as r, Chip as i, CodeBlock as a, DataTableFooter as o, Disclosure as s, DownloadsPanel as c, EmptyState as l, Gg as u, HN as d, IndexSearch as f, IssueRow as p, LinkButton as m, NameLink as h, Note as g, OV as _, ProcessingMode as v, QueryErrorNote as y, RUNNING_POLL_MS as b, TASKS_KEY as x, TRIGGER_LABELS as S, TaskIcon as C, TaskProgress as w, TaskStage as T, __toESM as E, activityKind as D, apiGet as O, apiSend as k, busyProps as A, cardClass as ee, codedText as j, confirmModal as M, controlTask as N, cx as te, elapsedText as ne, errorMessage as P, fetchTasks as re, fmtSize as ie, foldByKind as ae, foldRoutine as oe, followupDetail as se, followupTally as F, groupFollowups as ce, hasResultProblems as I, i2 as le, interfaceLanguage as ue, isActive as L, isRoutine as de, latestOfKind as fe, momentText as R, pollInterval as pe, problemDestination as me, progressLabel as he, progressText as z, readableErrorHeadline as B, require_jsx_runtime as ge, require_react as _e, runError as V, setTaskSpeed as ve, statusLabel as ye, summaryItems as be, t as H, taskIssues as xe, taskName as U, taskRunSectionsSkeleton as Se, taskSubject as W, uo as Ce, useMutation as G, useMutationState as we, useQuery as K, useQueryClient as Te, withBackoff as Ee } from "./peach-app.js";
import { Page as De } from "./peach-app.page-QAncjzM1.js";
import { StatusCount as Oe } from "./peach-app.status-count-yvlPnLnE.js";
import { ErrorDetails as ke, ErrorExcerpt as Ae } from "./peach-app.error-excerpt-B9W5QtRH.js";
// src/react/activity/task-controls.tsx
var q = /* @__PURE__ */ E(_e(), 1), J = ge(), Y = ["task-control"], je = {
	pause: _,
	resume: u,
	cancel: d
}, Me = {
	pause: H("manage:shared.pause"),
	resume: H("manage:shared.resume"),
	cancel: H("manage:taskControls.cancelTask")
}, Ne = {
	pause: H("manage:taskControls.pauseFollowups"),
	resume: H("manage:taskControls.resumeFollowups"),
	cancel: H("manage:taskControls.cancelFollowups")
}, Pe = (0, q.createContext)(null);
function Fe({ command: e, error: t, className: n }) {
	let r = (e.followups ? Ne : Me)[e.action];
	return /* @__PURE__ */ (0, J.jsx)(g, {
		tone: "error",
		className: n,
		title: H("manage:taskControls.actionFailed", {
			task: e.label,
			action: r
		}),
		children: P(t)
	});
}
function Ie({ children: e }) {
	let [t, n] = (0, q.useState)(() => /* @__PURE__ */ new Set()), r = (0, q.useCallback)((e) => (n((t) => new Set(t).add(e)), () => n((t) => {
		let n = new Set(t);
		return n.delete(e), n;
	})), []), i = we({
		filters: { mutationKey: Y },
		select: (e) => ({
			id: e.mutationId,
			command: e.state.variables,
			status: e.state.status,
			error: e.state.error
		})
	}), a = /* @__PURE__ */ new Map();
	for (let e of i) {
		let t = e.command;
		if (!t) continue;
		let n = a.get(t.id);
		(!n || n.id < e.id) && a.set(t.id, {
			...e,
			command: t
		});
	}
	let o = new Map([...a].filter(([, e]) => e.status === "error")), s = [...o.values()].filter(({ command: e }) => e.action === "cancel" || !t.has(e.id));
	return /* @__PURE__ */ (0, J.jsxs)(Pe.Provider, {
		value: {
			failed: o,
			registerInline: r
		},
		children: [s.length ? /* @__PURE__ */ (0, J.jsx)("div", {
			"data-task-control-feedback": "",
			className: "flex min-w-0 flex-col gap-2",
			children: s.map((e) => /* @__PURE__ */ (0, J.jsx)(Fe, { ...e }, e.command.id))
		}) : null, e]
	});
}
function Le({ run: t, runs: n = [t], visible: i = !0 }) {
	let a = (0, q.useContext)(Pe), o = Te(), s = (0, q.useRef)({
		change: !1,
		cancel: !1,
		confirmation: !1
	}), c = () => {
		o.invalidateQueries({ queryKey: x });
	}, l = async (e) => {
		let t = null;
		for (let r of n) try {
			await N(r.id, e.action);
		} catch (e) {
			t ??= e;
		}
		if (t !== null) throw t;
	}, u = G({
		mutationKey: [
			...Y,
			t.id,
			"change"
		],
		mutationFn: l,
		onSettled: () => {
			s.current.change = !1, c();
		}
	}), d = G({
		mutationKey: [
			...Y,
			t.id,
			"cancel"
		],
		mutationFn: l,
		onSettled: () => {
			s.current.cancel = !1, c();
		}
	}), f = G({
		mutationFn: async (e) => {
			let t = (await Promise.allSettled(n.map((t) => ve(t.id, e)))).find((e) => e.status === "rejected");
			if (t?.status === "rejected") throw t.reason;
		},
		onSettled: c
	}), p = (t.control?.actions || []).filter((e) => e !== "set_speed"), m = !!(t.control?.actions.includes("set_speed") && t.control.speed_mode), h = !L(t), _ = d.isPending || d.isSuccess, y = !!p.length || m, b = a?.failed.get(t.id), S = i && y, C = a?.registerInline;
	if ((0, q.useLayoutEffect)(() => {
		if (S) return C?.(t.id);
	}, [
		S,
		C,
		t.id
	]), !y) return null;
	let w = (e) => {
		let r = {
			id: t.id,
			label: U(t),
			action: e,
			followups: h
		};
		if (e === "cancel") {
			if (s.current.cancel || s.current.confirmation || d.isSuccess) return;
			s.current.confirmation = !0, M({
				title: H(h ? "manage:taskControls.cancelFollowupsTitle" : "manage:taskControls.cancelTaskTitle", { task: U(t) }),
				body: h ? n.length > 1 ? H("manage:taskControls.cancelBatchFollowupsBody", { count: n.length }) : H("manage:taskControls.cancelFollowupsBody") : H("manage:taskControls.cancelTaskBody"),
				confirmLabel: H(h ? "manage:taskControls.cancelFollowups" : "manage:shared.cancelTask"),
				danger: !0,
				onConfirm: async () => (s.current.cancel = !0, await d.mutateAsync(r))
			}).finally(() => {
				s.current.confirmation = !1;
			});
		} else {
			if (s.current.change || s.current.cancel || _) return;
			s.current.change = !0, u.mutate(r);
		}
	};
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "ml-auto min-w-0",
		"data-task-controls": t.id,
		children: [
			/* @__PURE__ */ (0, J.jsxs)("div", {
				role: "group",
				"aria-label": H(h ? "manage:taskControls.followupsGroupLabel" : "manage:taskControls.groupLabel", { task: U(t) }),
				className: "flex flex-wrap items-center justify-end gap-2",
				children: [m ? /* @__PURE__ */ (0, J.jsx)(v, {
					value: t.control.speed_mode,
					busy: f.isPending || _,
					animate: t.control?.state === "running",
					onChange: (e) => f.mutate(e)
				}) : null, p.map((t) => {
					let n = (h ? Ne : Me)[t], i = t === "cancel" ? d.isPending : u.isPending && u.variables?.action === t, a = t === "cancel" ? _ : u.isPending || _;
					return /* @__PURE__ */ (0, J.jsx)(r, {
						type: "button",
						variant: "secondary",
						size: "small",
						leadingIcon: i ? e : je[t],
						"aria-label": n,
						title: n,
						...A(i),
						"aria-disabled": a || void 0,
						onClick: () => w(t),
						children: /* @__PURE__ */ (0, J.jsx)("span", {
							"data-copy-key": `tasks.control.action.${h ? "followups." : ""}${t}`,
							children: n
						})
					}, t);
				})]
			}),
			S && b && b.command.action !== "cancel" ? /* @__PURE__ */ (0, J.jsx)(Fe, {
				...b,
				className: "mt-2"
			}) : null,
			f.error ? /* @__PURE__ */ (0, J.jsx)(g, {
				tone: "error",
				children: P(f.error)
			}) : null
		]
	});
}
// src/react/activity/resource-chip.tsx
var Re = {
	blue: "bg-status-blue-text text-background-primary-default",
	purple: "bg-status-purple-text text-background-primary-default",
	cyan: "bg-status-cyan-text text-background-primary-default"
};
function ze({ color: e, high: t, ...n }) {
	return t ? /* @__PURE__ */ (0, J.jsx)("span", {
		...n,
		className: te("inline-flex items-center justify-center rounded-md px-1.5 py-1 whitespace-nowrap text-caption-1-medium", Re[e])
	}) : /* @__PURE__ */ (0, J.jsx)(i, {
		variant: "caption",
		color: e,
		...n
	});
}
// src/react/activity/task-resources.tsx
var Be = {
	cpu: {
		name: "CPU",
		color: "blue"
	},
	gpu: {
		name: "GPU",
		color: "purple"
	},
	network: {
		name: H("manage:taskResources.network"),
		color: "cyan"
	}
};
function Ve(e) {
	return e.state === "sampling" ? H("manage:taskResources.sampling") : e.via === "cloud" ? H("manage:taskResources.viaCloudDrive") : H("manage:taskResources.unavailable");
}
function He(e, t) {
	return t === 0 ? H("manage:taskResources.idle") : e === "network" ? `${ie(t)}/s` : `${t.toLocaleString(ue, { maximumFractionDigits: 1 })}%`;
}
function Ue({ run: e, active: n = L(e) || !!e.control }) {
	if (!n || !e.resources) return null;
	let r = e.resources;
	return /* @__PURE__ */ (0, J.jsx)("div", {
		"data-task-resources": e.id,
		className: "flex min-w-0 flex-wrap items-center gap-2",
		children: [
			"cpu",
			"gpu",
			"network"
		].map((e) => {
			let n = r[e], i = Be[e], a = e === "network" ? r.network.bytes_per_second : r[e].percent, o = n.state === "ready" && a !== null, s = o && n.high, c = o ? He(e, a) : Ve(n), l = [n.reason ? j(n, "reason") : "", s ? H("manage:taskResources.highUsage") : ""].filter(Boolean).join("\n");
			return /* @__PURE__ */ (0, J.jsx)(ze, {
				color: i.color,
				high: s,
				tabIndex: l ? 0 : void 0,
				title: l || void 0,
				"data-task-resource": e,
				"data-resource-state": n.state,
				"data-resource-via": n.via,
				"data-resource-high": s || void 0,
				"data-resource-idle": o && a === 0 || void 0,
				"data-copy-ignore": "",
				children: /* @__PURE__ */ (0, J.jsxs)("span", {
					className: "inline-flex items-baseline gap-1",
					children: [
						/* @__PURE__ */ (0, J.jsx)("span", { children: i.name }),
						" ",
						o && a !== 0 ? /* @__PURE__ */ (0, J.jsx)(t, { value: c }) : /* @__PURE__ */ (0, J.jsx)("span", { children: c })
					]
				})
			}, e);
		})
	});
}
// src/react/activity/activity-page.tsx
var We = Ee(pe), Ge = (e) => Ee(() => e ? b : !1), Ke = /* @__PURE__ */ new Set(["upgrade-repairs"]), qe = /* @__PURE__ */ new Set(["asset_id", "name"]), Je = {
	succeeded: "lime",
	failed: "rose",
	cancelled: "rose",
	interrupted: "yellow",
	running: "blue",
	pending: "neutral"
}, Ye = {
	running: H("manage:taskStatus.running"),
	pausing: H("manage:taskStatus.pausing"),
	paused: H("manage:taskStatus.paused"),
	cancelling: H("manage:taskStatus.canceling")
};
function X({ run: e }) {
	let t = e.control?.state;
	if (t && (t !== "running" || !L(e))) return /* @__PURE__ */ (0, J.jsx)(i, {
		color: t === "running" ? "blue" : "neutral",
		children: /* @__PURE__ */ (0, J.jsx)("span", {
			"data-copy-key": `tasks.control.state.${t}`,
			children: Ye[t]
		})
	});
	let n = e.status === "failed" && e.task_key === "library-processing" && e.result_summary?.outcome === "partial", r = n || e.status === "succeeded" && I(e);
	return /* @__PURE__ */ (0, J.jsx)(i, {
		color: r ? "yellow" : Je[e.status] ?? "neutral",
		children: n ? H("manage:taskStatus.partial") : r ? H("manage:taskStatus.issuesFound") : e.status === "interrupted" && e.error_code === "taskRun.error.interruptedByUser" ? H("manage:taskStatus.interrupted") : ye(e.status)
	});
}
function Xe({ rows: e, visible: t }) {
	let [n, r] = (0, q.useState)({
		pageIndex: 0,
		pageSize: 20
	}), { pageSize: i } = n, c = Math.min(n.pageIndex, Math.max(0, Math.ceil(e.length / i) - 1));
	return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)("ul", {
		className: "-mr-5 flex min-w-0 flex-col",
		children: e.slice(c * i, (c + 1) * i).map((e) => {
			let n = se(e);
			return /* @__PURE__ */ (0, J.jsxs)("li", {
				"data-status": e.status,
				"data-followup-key": e.followup_key,
				className: "flex min-w-0 flex-col gap-1 border-t border-separator-border py-2.5 pr-10 pl-5",
				children: [
					/* @__PURE__ */ (0, J.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, J.jsxs)("div", {
							className: "flex min-w-0 flex-1 basis-40 flex-wrap items-center gap-x-2 gap-y-1",
							children: [
								/* @__PURE__ */ (0, J.jsx)(C, {
									taskKey: e.task_key,
									className: "size-4 shrink-0 text-text-secondary"
								}),
								/* @__PURE__ */ (0, J.jsx)("span", {
									className: "min-w-0 break-words text-caption-1-regular text-text-primary",
									children: U(e)
								}),
								/* @__PURE__ */ (0, J.jsx)(X, { run: e }),
								n ? /* @__PURE__ */ (0, J.jsx)("span", {
									className: "min-w-0 break-words text-caption-1-regular text-text-secondary",
									children: n
								}) : null
							]
						}), /* @__PURE__ */ (0, J.jsx)(Le, {
							run: e,
							visible: t
						})]
					}),
					/* @__PURE__ */ (0, J.jsx)(Ue, { run: e }),
					Object.keys(e.result_summary || {}).length ? /* @__PURE__ */ (0, J.jsx)("div", {
						className: "w-full min-w-0",
						children: /* @__PURE__ */ (0, J.jsx)(s, {
							findable: !0,
							summary: H("manage:taskCenter.technicalDetails"),
							contentClassName: "pb-2.5",
							children: /* @__PURE__ */ (0, J.jsx)(a, {
								code: JSON.stringify(e.result_summary, null, 2),
								language: "json",
								label: H("manage:taskCenter.taskTechnicalDetails", { task: U(e) })
							})
						})
					}) : null
				]
			}, e.id);
		})
	}), /* @__PURE__ */ (0, J.jsx)(o, {
		label: H("manage:taskCenter.taskDetails"),
		total: e.length,
		pagination: {
			...n,
			pageIndex: c
		},
		onChange: r
	})] });
}
var Ze = (e) => `run-${e.id}-followups`;
function Z({ run: e, meta: t, progress: n, children: r, error: i, issues: o, followups: c, followupTotal: l = 0, badge: u, resourceActive: d, controlled: f, detailOpen: p, onDetailOpenChange: m }) {
	let [g, _] = (0, q.useState)(!!c?.some(L)), v = p ?? g, b = m ?? _, S = (f || [e]).map((e) => e.id), w = l > (c?.length || 0), T = K({
		queryKey: [
			...x,
			"followups",
			S
		],
		enabled: v && w,
		queryFn: async ({ signal: e }) => (await Promise.all(S.map((t) => O(`/api/tasks/${t}`, e)))).flatMap((e) => e.followups),
		refetchInterval: Ge(d)
	}), E = (e) => e.status === "running" ? 3 : e.status === "pending" ? 2 : +(e.status === "failed" || e.status === "interrupted"), D = [...(w ? T.data : void 0) || c || []].sort((e, t) => E(t) - E(e) || t.id - e.id), k = D.length, A = Math.max(c?.length || 0, l), j = W(e), M = String(i || "").trim(), N = B(M);
	return /* @__PURE__ */ (0, J.jsxs)("li", {
		id: `run-${e.id}`,
		"data-status": e.status,
		"data-task-key": e.task_key,
		"data-run-id": e.id,
		className: ee({
			padding: "none",
			bordered: e.status === "failed" ? "error" : void 0,
			className: "flex flex-col"
		}),
		children: [
			/* @__PURE__ */ (0, J.jsxs)("div", {
				className: "flex flex-col gap-2 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, J.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, J.jsxs)("div", {
							className: "flex min-w-0 flex-1 basis-48 flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, J.jsx)(C, {
									taskKey: e.task_key,
									className: "size-5 shrink-0 text-text-secondary"
								}),
								/* @__PURE__ */ (0, J.jsx)("strong", {
									className: "min-w-0 break-words text-title-3-medium text-text-primary",
									children: U(e)
								}),
								u ?? /* @__PURE__ */ (0, J.jsx)(X, { run: e })
							]
						}), /* @__PURE__ */ (0, J.jsx)(Le, {
							run: e,
							runs: f
						})]
					}),
					n,
					/* @__PURE__ */ (0, J.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: t
					}),
					/* @__PURE__ */ (0, J.jsx)(Ue, {
						run: e,
						active: d
					}),
					j ? /* @__PURE__ */ (0, J.jsx)(h, {
						href: j.href,
						"data-task-subject": e.id,
						title: j.label,
						className: "min-w-0 max-w-full self-start truncate text-text-primary",
						children: j.label
					}) : null,
					N ? /* @__PURE__ */ (0, J.jsx)("p", {
						"data-task-error": "",
						className: "text-caption-1-regular text-text-secondary wrap-anywhere",
						children: N
					}) : null,
					r
				]
			}),
			o ? /* @__PURE__ */ (0, J.jsx)("div", {
				className: "border-t border-separator-border",
				children: o
			}) : null,
			N && M !== N ? /* @__PURE__ */ (0, J.jsx)("div", {
				className: "border-t border-separator-border",
				children: /* @__PURE__ */ (0, J.jsx)(s, {
					row: !0,
					findable: !0,
					summary: H("manage:taskCenter.errorDetails"),
					contentClassName: "pb-5",
					children: /* @__PURE__ */ (0, J.jsx)(ke, {
						label: H("manage:taskCenter.taskErrorDetails", { task: U(e) }),
						children: M
					})
				})
			}) : null,
			A ? /* @__PURE__ */ (0, J.jsx)("div", {
				className: "border-t border-separator-border",
				children: /* @__PURE__ */ (0, J.jsx)(s, {
					row: !0,
					summary: H("manage:taskCenter.taskDetailsCount", { count: A }),
					contentClassName: "pb-5",
					isOpen: v,
					onOpenChange: b,
					children: /* @__PURE__ */ (0, J.jsxs)("div", {
						id: Ze(e),
						tabIndex: -1,
						className: "flex flex-col gap-2 scroll-mt-20 outline-none",
						children: [
							T.error ? /* @__PURE__ */ (0, J.jsx)(y, {
								titleKey: "manage:taskCenter.detailLoadFailed",
								query: T
							}) : null,
							k < A ? /* @__PURE__ */ (0, J.jsx)("p", {
								className: "text-caption-1-regular text-text-secondary",
								children: H("manage:taskCenter.showingCount", { count: k })
							}) : null,
							/* @__PURE__ */ (0, J.jsx)(Xe, {
								rows: D,
								visible: v
							})
						]
					})
				})
			}) : null,
			Object.keys(e.result_summary || {}).some((e) => !(j && qe.has(e))) ? /* @__PURE__ */ (0, J.jsx)("div", {
				className: "border-t border-separator-border",
				children: /* @__PURE__ */ (0, J.jsx)(s, {
					row: !0,
					findable: !0,
					summary: H("manage:taskCenter.technicalDetails"),
					contentClassName: "pb-5",
					children: /* @__PURE__ */ (0, J.jsx)(a, {
						code: JSON.stringify(e.result_summary, null, 2),
						language: "json",
						label: H("manage:taskCenter.taskTechnicalDetails", { task: U(e) })
					})
				})
			}) : null
		]
	});
}
function Qe({ run: e, followups: n, followupTotal: i }) {
	let a = Te(), o = G({
		mutationFn: () => k(`/api/tasks/${e.id}/interrupt`, {}),
		onSuccess: () => {
			a.invalidateQueries({ queryKey: x });
		}
	}), s = e.progress_total || 0, c = e.progress_current || 0, l = e.control?.state, u = l && l !== "running", d = u ? Ye[l] : he(e) || H("manage:taskCenter.inProgress"), f = s > 0 ? H("manage:taskCenter.progressItems", { progress: z(c, s) }) : "", p = `${l || e.status}:${e.progress_params?.stage || e.progress_code || ""}`, m = /* @__PURE__ */ (0, J.jsx)(T, {
		phase: p,
		children: d
	}), h = ne(e.elapsed_seconds), g = [S[e.trigger] || e.trigger, h && H("manage:taskCenter.runningFor", { elapsed: h })].filter(Boolean).join(" · "), _ = () => void M({
		title: H("manage:taskCenter.forceInterruptTitle", { task: e.task_label }),
		body: H("manage:taskCenter.forceInterruptBody"),
		confirmLabel: H("manage:taskCenter.forceInterrupt"),
		danger: !0,
		onConfirm: () => o.mutateAsync()
	});
	return /* @__PURE__ */ (0, J.jsx)(Z, {
		run: e,
		meta: g,
		followups: n,
		followupTotal: i,
		progress: u && !(s > 0) ? /* @__PURE__ */ (0, J.jsx)("p", {
			"data-copy-key": `tasks.control.state.${l}`,
			className: "text-caption-1-regular text-text-secondary",
			children: d
		}) : /* @__PURE__ */ (0, J.jsx)(w, {
			embedded: !0,
			kind: D(e.task_key, String(e.progress_params?.stage || "") || null),
			label: f ? `${d} · ${f}` : d,
			labelContent: f ? /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
				m,
				" · ",
				/* @__PURE__ */ (0, J.jsx)(t, { value: f })
			] }) : m,
			value: Math.min(c, s),
			total: s
		}),
		children: /* @__PURE__ */ (0, J.jsx)(r, {
			variant: "danger",
			size: "small",
			className: "self-start",
			...A(o.isPending),
			onClick: _,
			children: H("manage:taskCenter.forceInterrupt")
		})
	});
}
function $e({ run: e, followups: t, runs: n, latest: r, followupTotal: a, followupFailed: o = 0, followupCancelled: c = 0 }) {
	let [l, u] = (0, q.useState)(!!t?.some(L)), d = () => {
		u(!0), requestAnimationFrame(() => {
			let t = document.getElementById(Ze(e));
			if (!t) return;
			let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			t.scrollIntoView({
				behavior: n ? "auto" : "smooth",
				block: "start"
			}), t.focus({ preventScroll: !0 });
		});
	}, f = !!(n && n.length > 1 && a), h = f ? [H("manage:taskCenter.processedTotal", { count: a }), o ? /* @__PURE__ */ (0, J.jsx)(Oe, {
		onPress: d,
		label: H("manage:taskCenter.showFailedDetails", { count: o }),
		children: H("manage:taskCenter.failedCount", { count: o })
	}) : ""].filter(Boolean) : be(W(e) ? {
		...e.result_summary,
		name: ""
	} : e.result_summary).filter((t) => t !== V(e) && t !== B(V(e))), g = xe(e), _ = me(e, r), v = ne(e.elapsed_seconds), y = n && n.length > 1 ? n[n.length - 1] : void 0, b = (y ? [
		S[e.trigger] || e.trigger,
		H("manage:taskCenter.lastRuns", { count: n.length }),
		`${R(y.finished_at)} – ${R(e.finished_at)}`
	] : [
		S[e.trigger] || e.trigger,
		R(e.finished_at),
		v && H("manage:taskCenter.took", { elapsed: v })
	]).filter(Boolean).join(" · ");
	return /* @__PURE__ */ (0, J.jsxs)(Z, {
		run: e,
		meta: b,
		error: V(e),
		followups: t,
		followupTotal: a,
		controlled: n,
		detailOpen: l,
		onDetailOpenChange: u,
		issues: g.length ? /* @__PURE__ */ (0, J.jsx)(s, {
			row: !0,
			findable: !0,
			summary: H("manage:taskCenter.issueDetailsCount", { count: g.length }),
			contentClassName: "pb-5",
			children: /* @__PURE__ */ (0, J.jsx)(ke, {
				label: H("manage:taskCenter.issueDetails"),
				children: /* @__PURE__ */ (0, J.jsx)("ul", {
					className: "flex min-w-0 flex-col whitespace-normal",
					"data-task-issues": "",
					children: g.map((e, t) => /* @__PURE__ */ (0, J.jsx)(p, {
						title: /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [e.label, e.provider || e.kind ? /* @__PURE__ */ (0, J.jsxs)("span", {
							className: "text-body-2-regular text-text-secondary",
							children: [" · ", [e.provider, e.kind].filter(Boolean).join(" · ")]
						}) : null] }),
						children: /* @__PURE__ */ (0, J.jsx)(Ae, {
							text: e.error,
							className: "text-caption-1-regular text-text-secondary"
						})
					}, `${e.source}-${t}`))
				})
			})
		}) : void 0,
		badge: c && e.status === "succeeded" ? /* @__PURE__ */ (0, J.jsx)(i, {
			color: "rose",
			children: /* @__PURE__ */ (0, J.jsx)("span", {
				"data-copy-key": `tasks.followups.cancelled.${c === a ? "all" : "partial"}`,
				children: H(c === a ? "manage:taskCenter.followupsCanceled" : "manage:taskCenter.someFollowupsCanceled")
			})
		}) : f && o ? /* @__PURE__ */ (0, J.jsx)(i, {
			color: "yellow",
			children: H("manage:taskStatus.issuesFound")
		}) : void 0,
		children: [
			c ? /* @__PURE__ */ (0, J.jsx)("p", {
				className: "text-caption-1-regular text-text-secondary",
				children: H("manage:taskCenter.followupsCanceledCount", { count: c })
			}) : null,
			h.length === 1 ? /* @__PURE__ */ (0, J.jsx)("p", {
				className: "text-caption-1-regular text-text-secondary wrap-anywhere",
				children: h[0]
			}) : h.length ? /* @__PURE__ */ (0, J.jsx)("ul", {
				className: "flex list-disc flex-col gap-1 pl-5 text-caption-1-regular text-text-secondary wrap-anywhere",
				children: h.map((e, t) => /* @__PURE__ */ (0, J.jsx)("li", { children: e }, t))
			}) : null,
			!g.length && I(e) && ["follow-check", "feed-check"].includes(e.task_key) ? /* @__PURE__ */ (0, J.jsx)("p", {
				className: "text-body-2-regular text-text-secondary",
				children: H("manage:taskCenter.noIssueDetails")
			}) : null,
			_ ? /* @__PURE__ */ (0, J.jsx)(m, {
				href: _.href,
				size: "small",
				trailingIcon: le,
				className: "self-start",
				children: _.label
			}) : null
		]
	});
}
function et({ runs: e, followups: n, counts: r }) {
	let a = e[0], o = e[e.length - 1], s = F(r, e), c = Math.max(s.total, n.length), l = s.total ? s.settled : n.filter((e) => !L(e)).length, u = s.total ? s.failed : n.filter((e) => e.status === "failed" || e.status === "interrupted").length, d = H("manage:taskCenter.processedProgress", { progress: z(l, c) }), f = u ? H("manage:taskCenter.failedSuffix", { count: u }) : "", p = [
		S[a.trigger] || a.trigger,
		e.length > 1 ? H("manage:taskCenter.batches", { count: e.length }) : "",
		H("manage:taskCenter.startedAt", { time: R(o.started_at || o.finished_at) })
	].filter(Boolean).join(" · ");
	return /* @__PURE__ */ (0, J.jsx)(Z, {
		run: a,
		meta: p,
		followups: n,
		followupTotal: c,
		resourceActive: !0,
		controlled: e,
		badge: a.control ? /* @__PURE__ */ (0, J.jsx)(X, { run: a }) : /* @__PURE__ */ (0, J.jsx)(i, {
			color: "blue",
			children: H("manage:taskStatus.running")
		}),
		progress: /* @__PURE__ */ (0, J.jsx)(w, {
			embedded: !0,
			kind: D(a.task_key),
			value: l,
			total: c,
			label: d + f,
			labelContent: /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(t, { value: d }), f] })
		})
	});
}
function Q({ title: e, action: t, children: n }) {
	let r = (0, q.useId)();
	return /* @__PURE__ */ (0, J.jsxs)("section", {
		"aria-labelledby": r,
		className: "flex min-w-0 flex-col gap-3",
		children: [t ? /* @__PURE__ */ (0, J.jsxs)("div", {
			className: "flex min-w-0 flex-wrap items-center gap-3",
			children: [/* @__PURE__ */ (0, J.jsx)("h3", {
				id: r,
				className: "text-title-2-medium text-text-primary",
				children: e
			}), t]
		}) : /* @__PURE__ */ (0, J.jsx)("h3", {
			id: r,
			className: "text-title-2-medium text-text-primary",
			children: e
		}), n]
	});
}
function $({ live: e = !1, paginate: t = !0, children: n }) {
	let [r, i] = (0, q.useState)({
		pageIndex: 0,
		pageSize: 20
	}), a = q.Children.toArray(n), { pageSize: s } = r, c = Math.min(r.pageIndex, Math.max(0, Math.ceil(a.length / s) - 1));
	return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)("ul", {
		"aria-live": e ? "polite" : void 0,
		className: "flex min-w-0 flex-col gap-3",
		children: t ? a.slice(c * s, (c + 1) * s) : a
	}), t ? /* @__PURE__ */ (0, J.jsx)(o, {
		label: H("manage:taskCenter.taskList"),
		total: a.length,
		pagination: {
			...r,
			pageIndex: c
		},
		onChange: i
	}) : null] });
}
function tt() {
	return /* @__PURE__ */ (0, J.jsx)(De, { children: /* @__PURE__ */ (0, J.jsxs)(Ie, { children: [
		/* @__PURE__ */ (0, J.jsx)(n, {}),
		/* @__PURE__ */ (0, J.jsx)(nt, {}),
		/* @__PURE__ */ (0, J.jsx)(c, {})
	] }) });
}
function nt() {
	let [e, t] = (0, q.useState)(1), [n, r] = (0, q.useState)(20), [i, a] = (0, q.useState)(""), s = K({
		queryKey: e === 1 && n === 20 && !i ? x : [
			...x,
			"page",
			e,
			n,
			i
		],
		queryFn: ({ signal: t }) => re(t, e, n, i),
		refetchInterval: We,
		placeholderData: (e) => e
	}), [c, u] = (0, q.useState)(s.data);
	s.data && s.data !== c && u(s.data);
	let d = s.data || c;
	if (!d) return s.error ? /* @__PURE__ */ (0, J.jsx)(y, {
		titleKey: "manage:taskCenter.loadFailed",
		query: s
	}) : /* @__PURE__ */ (0, J.jsx)("div", {
		role: "status",
		"aria-label": H("manage:manageSkeleton.loadingPage"),
		"data-skeleton": "",
		children: /* @__PURE__ */ (0, J.jsx)("div", {
			className: "flex flex-col gap-8",
			inert: !0,
			"aria-hidden": "true",
			dangerouslySetInnerHTML: { __html: Se() }
		})
	});
	let p = d.finished || [], m = d.working_parents || [], h = [
		...d.running || [],
		...d.skipped || [],
		...p,
		...m
	], _ = ce(h), v = new Set(h.map((e) => e.id)), b = (e) => e.filter((e) => !(e.followup_key && e.parent_run_id != null && v.has(e.parent_run_id))), S = b(p), C = d.followup_counts || {}, w = (e) => e.flatMap((e) => _.get(e.id) || []), T = [...S, ...b(m)].filter((e) => F(C, [e]).active > 0 || _.get(e.id)?.some(L)).sort((e, t) => t.id - e.id), E = b(d.running || []), D = b(d.skipped || []), O = S.filter((e) => !T.includes(e) && !D.some((t) => t.id === e.id)), k = (e) => (_.get(e.id) || []).every((e) => e.status === "succeeded" && !I(e)) && F(C, [e]).failed === 0, A = oe(O, (e) => de(e) && (k(e) || Ke.has(e.task_key))), ee = ae(T, (e) => e.control?.state || "").sort((e, t) => t.run.id - e.run.id), j = fe(h), M = !E.length && !T.length && !D.length && !O.length && !i;
	return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
		s.error ? /* @__PURE__ */ (0, J.jsx)(y, {
			titleKey: "manage:taskCenter.loadFailed",
			query: s
		}) : null,
		d.available === !1 ? /* @__PURE__ */ (0, J.jsx)(g, {
			tone: "warning",
			children: d.message || H("manage:taskCenter.tableNotReady")
		}) : null,
		M ? /* @__PURE__ */ (0, J.jsx)(l, {
			icon: Ce,
			title: H("manage:taskCenter.emptyTitle"),
			children: H("manage:taskCenter.emptyText")
		}) : /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
			/* @__PURE__ */ (0, J.jsx)(Q, {
				title: H("manage:taskCenter.inProgress"),
				children: E.length || T.length ? /* @__PURE__ */ (0, J.jsxs)($, {
					live: !0,
					children: [E.map((e) => /* @__PURE__ */ (0, J.jsx)(Qe, {
						run: e,
						followups: _.get(e.id),
						followupTotal: F(C, [e]).total
					}, e.id)), ee.map(({ run: e, runs: t }) => /* @__PURE__ */ (0, J.jsx)(et, {
						runs: t,
						followups: w(t),
						counts: C
					}, e.id))]
				}) : /* @__PURE__ */ (0, J.jsx)(g, {
					tone: "neutral",
					children: H("manage:taskCenter.noneRunning")
				})
			}),
			D.length ? /* @__PURE__ */ (0, J.jsx)(Q, {
				title: H("manage:taskCenter.skipped"),
				children: /* @__PURE__ */ (0, J.jsx)($, { children: D.map((e) => /* @__PURE__ */ (0, J.jsx)($e, {
					run: e,
					latest: j.has(e.id),
					followups: _.get(e.id)
				}, e.id)) })
			}) : null,
			O.length || d.finished_total || i ? /* @__PURE__ */ (0, J.jsxs)(Q, {
				title: H("manage:taskCenter.recentlyCompleted"),
				action: /* @__PURE__ */ (0, J.jsx)(f, {
					label: H("manage:taskCenter.search"),
					value: i,
					onQuery: (e) => {
						a(e), t(1);
					}
				}),
				children: [
					i && !d.finished_total ? /* @__PURE__ */ (0, J.jsx)(g, {
						tone: "neutral",
						children: H("manage:taskCenter.noMatches")
					}) : null,
					O.length ? /* @__PURE__ */ (0, J.jsx)($, {
						paginate: !1,
						children: A.map(({ run: e, runs: t }) => {
							let n = F(C, t);
							return /* @__PURE__ */ (0, J.jsx)($e, {
								run: e,
								runs: t,
								latest: j.has(e.id),
								followups: w(t),
								followupTotal: n.total,
								followupFailed: n.failed,
								followupCancelled: n.cancelled
							}, e.id);
						})
					}) : null,
					/* @__PURE__ */ (0, J.jsx)(o, {
						label: H("manage:taskCenter.recentlyCompleted"),
						total: d.finished_total ?? S.length,
						unit: H("manage:taskCenter.footerUnit"),
						pageUnit: H("manage:taskCenter.footerPageUnit"),
						pagination: {
							pageIndex: (d.finished_page || e) - 1,
							pageSize: n
						},
						onChange: (i) => {
							i.pageIndex + 1 === e && i.pageSize === n ? s.refetch() : (t(i.pageIndex + 1), r(i.pageSize));
						}
					})
				]
			}) : null
		] })
	] });
}
export { tt as ActivityPage };

//# debugId=14b409e6-c75d-40e3-a5f4-6978f28ace24