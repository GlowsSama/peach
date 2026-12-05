(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "3d0bd78e-6c8c-4712-81d6-34880bb1595e", e._sentryDebugIdIdentifier = "sentry-dbid-3d0bd78e-6c8c-4712-81d6-34880bb1595e");
	} catch {}
})();
import { $03e8ab2d84d7657a$export$4338b53315abf666 as e, $0c4a58759813079a$export$4e328f61c538687f as t, $121970af65029459$export$f8aeda7b10753fa1 as n, $12a3c853105e5a70$export$ad991b66133851cf as r, $191c9b6d48a0a4e2$export$294aa081a6c6f55d as i, $1dfb119a85e764e5$export$cc77c4ff7e8673c5 as a, $1f3c3b1a70cec653$export$ff05c3ac10437e03 as o, $23f2114a1b82827e$export$4282f70798064fe0 as s, $23f2114a1b82827e$export$cd4e5573fbe2b576 as c, $23f2114a1b82827e$export$e58f029f0fbfdb29 as l, $2aaf608024c21ca1$export$680ea196effce5f as u, $2aaf608024c21ca1$export$99faa760c7908e4f as d, $2add3ce32c6007eb$export$fedb369cb70207f1 as f, $2c9edc598a03d523$export$420e68273165f4ec as p, $2eb8e6d23f3d0cb0$export$43bb16f9c6d9e3f7 as m, $2ec61d1d4f780267$export$a8a3e93435678ff9 as h, $3274bf1495747a7b$export$5add1d006293d136 as g, $3578607fe3d4b096$export$cfa2225e87938781 as _, $390e54f620492c70$export$f680877a34711e37 as v, $3a442827418ebe87$export$eb2fcfdbd7ba97d4 as y, $3a442827418ebe87$export$f9c6924e160136d1 as b, $3e6197669829fe11$export$40bfa8c7b0832715 as x, $41fb335299a4a39e$export$37fb8590cf2c088c as S, $41fb335299a4a39e$export$f5b8910cec6cf069 as C, $43a3b93638fe5db9$export$75b6ee27786ba447 as ee, $51a3e22a5186a962$export$c826860796309d1b as w, $535772f9d2c1f38d$export$2d6ec8fc375ceafa as T, $535772f9d2c1f38d$export$c5251b9e124bf29 as E, $542a13ca2fa5b484$export$5b6b19405a83ff9d as D, $58246871e4652552$export$c9698ec7f05a07e1 as O, $600b3cf69ae46262$export$90fc3a17d93f704c as te, $60f33508b4cd9d3b$export$85fd5fdf27bacc79 as ne, $7230ffa83bc0c2cf$export$2881499e37b75b9a as re, $7230ffa83bc0c2cf$export$29f1550f4b0d4415 as ie, $7230ffa83bc0c2cf$export$4d86445c2cf5e3 as k, $7230ffa83bc0c2cf$export$9d4c57ee4c6ffdd8 as ae, $7230ffa83bc0c2cf$export$df3a06d6289f983e as A, $7230ffa83bc0c2cf$export$ef03459518577ad4 as oe, $7230ffa83bc0c2cf$export$fabf2dc03a41866e as se, $72abaeab4d80592f$export$78efe591171d7d45 as ce, $757ec6630f26125c$export$e908e06f4b8e3402 as le, $8296dad1a4c5e0dc$export$8f71654801c2f7cd as ue, $84102b64e5ca022f$export$dd0bbc9b26defe37 as j, $860f7da480e22816$export$b8473d3665f3a75a as de, $8e9d2fae0ecb9001$export$457c3d6518dd4c6f as fe, $93635573935797de$export$80ee6245ec4f29ec as pe, $a747a10fe70a57da$export$c17fa47878dc55b6 as M, $ad063034c8620db8$export$461939dd4422153 as me, $ad063034c8620db8$export$aa8b41735afcabd2 as he, $ad063034c8620db8$export$d0bdf45af03a6ea3 as ge, $ad063034c8620db8$export$dbc69fd56b53d5e as _e, $b27c684a33948c64$export$2f817fcdc4b89ae0 as ve, $bbaa08b3cd72f041$export$9d1611c77c2fe928 as ye, $c4867b2f328c2698$export$e5c5a5f917a5871c as be, $cdaed739b1139372$export$c24727297075ec6a as xe, $cf2482eff2eeeec2$export$87b761675e8eaa10 as Se, $cf2482eff2eeeec2$export$f12b703ca79dfbb1 as Ce, $d07e34cce18680fd$export$84c95a83c799e074 as we, $d07e34cce18680fd$export$93522d1a439f3617 as Te, $d07e34cce18680fd$export$b21e0b124e224484 as Ee, $d07e34cce18680fd$export$b4a036af3fc0b032 as De, $d07e34cce18680fd$export$d33f79e3ffc3dc83 as Oe, $d27d541f9569d26d$export$45712eceda6fad21 as ke, $e8ac3c3f5d4bae7f$export$d6875122194c7b44 as Ae, $e969f22b6713ca4a$export$ae780daf29e6d456 as je, $ea3928288112382f$export$439d29a4e110a164 as Me, $eb76cf4feb040f77$export$cd11ab140839f11d as Ne, $ef182bb9912241d8$export$3274cf84b703fff as Pe, $efe09c6d1c304b50$export$9afb8bc826b033ea as Fe, $f2ff30fde7b014be$export$3ddf2d174ce01153 as Ie, $fd2148440a13ec26$export$fc1a364ae1f3ff10 as Le, $fe21c36db05242bb$export$a98f0dcb43a68a25 as Re, $fe21c36db05242bb$export$d7b12c4107be0d61 as ze, ACCENTS as Be, AILibrarySettings as Ve, ActionSpinner as He, ActivityStatus as Ue, AnimatedItems as We, AnimatedNumber as Ge, ApiError as Ke, Button as N, ButtonLink as qe, CLOUD_LOCATIONS as Je, CLOUD_PROXY_HELP as Ye, CONFIGURATION_KEY as Xe, CONFIGURATION_SECTIONS as Ze, CONFIGURATION_URL as Qe, CREDENTIAL_STATE as $e, Cell as et, ChartBackground as tt, ChartContainer as nt, ChartLegend as rt, ChartLegendContent as it, ChartTip as at, ChartTooltip as ot, ChartTooltipContent as st, Checkbox as ct, Chip as lt, CodeBlock as ut, CommandBlock as dt, CommandSteps as ft, ConfigurationChoice as pt, ConfigurationInput as mt, ConfigurationNumber as ht, Curve as gt, DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME as _t, DATA_ITEM_INDEX_ATTRIBUTE_NAME as vt, DataLabelColorsContextProvider as yt, DataLabelThemeContextProvider as bt, DefaultZIndexes as xt, DeleteIcon as St, Disclosure as Ct, EDITION_TONE as wt, ENTRY_LINKS_HELP as Tt, ENTRY_LINKS_HINT as Et, EmptyState as Dt, ErrorText as P, Eu as Ot, EvilBarChart as kt, ExternalLink as At, FOLLOW_CREDENTIALS_KEY as jt, FOLLOW_CREDENTIALS_KEY$1 as Mt, FOLLOW_INITIAL_RANGE_OPTIONS as Nt, Fact as F, FactList as Pt, FieldErrorText as Ft, FieldLabel as It, FillObjectDefinition as Lt, Footer as I, Help as L, HintText as Rt, Input as R, L1 as zt, LIBRARY_FOLDER_HELP as Bt, LIBRARY_PROCESSING_KEY as Vt, Label as Ht, LabelList as Ut, LabelListFromLabelProp as Wt, Layer as Gt, LinkButton as Kt, LoadingIndicator as qt, MEDIA_PROCESSING_KEY as Jt, MEDIA_PROCESSING_URL as Yt, MEDIA_SOURCE_ICONS as Xt, MENU_POPOVER_SURFACE as Zt, NavigationOrderRows as Qt, Note as z, NumberSetting as $t, PICK_FOLDER_URL as en, POLICY_COLUMNS as tn, POLICY_COVER_NOTE as nn, POLICY_MATRIX as rn, POLICY_SUMMARY as an, PathLine as on, PolarLabelContextProvider as sn, PolarLabelListContextProvider as cn, ProcessingMode as ln, Progress as un, QueryErrorNote as dn, RELEASE_NOTICE_EVENT as fn, REPAIR_CENTER_PATH as pn, RegisterGraphicalItemId as mn, Rows as hn, SCHEDULES as gn, SCRAPING_KEY as _n, SCRAPING_SETTINGS_URL as vn, SEGMENT as yn, SEGMENTED_TRACK as bn, SETTINGS_KEY as xn, SETTINGS_URL as Sn, Section as B, SectionSkeleton as Cn, SectionToc as wn, Sector as Tn, SegmentedControl as En, SegmentedControlItem as Dn, SegmentedRadioGroup as On, Select as kn, Select$1 as An, SelectItem as jn, SelectItem$1 as Mn, SetPolarGraphicalItem as Nn, SetPolarLegendPayload as Pn, SetTooltipEntrySettings as Fn, SettingsCard as In, SettingsRow as V, Shape as Ln, SiteLabel as Rn, SortableBoardTabs as zn, SourceLabel as Bn, SourceMark as Vn, Stack as H, StatusLabel as Hn, Switch as Un, THUMBNAIL_JOBS_KEY as Wn, TIP_SWATCH as Gn, TaskCenterLink as Kn, TaskProgress as qn, Text as Jn, Textarea as Yn, Uz as Xn, ZIndexLayer as Zn, __toESM as Qn, _p as $n, activityKind as er, adaptEventsOfChild as tr, apiGet as U, apiSend as W, appSettingsStore as nr, applyLabelTheme as rr, arrayTooltipSearcher as ir, bodyFieldErrors as ar, busyProps as G, cardClass as or, checkClientUpdates as sr, cloudProxySkeleton as cr, clsx as lr, cn$1 as ur, codedText as dr, configurationDescriptionKey as fr, confirmModal as pr, createSelector as mr, credentialDone as hr, credentialsSkeleton as gr, cx as _r, d6 as vr, devicesSkeleton as yr, editionName as br, errorMessage as K, fetchConfiguration as xr, fetchCredentials as Sr, fetchLibraryProcessing as Cr, fetchMediaProcessing as wr, fetchSettings as Tr, fetchSources as Er, fetchThumbnailJobs as Dr, filledShapeLabelColors as Or, findAllByType as kr, fmtSize as Ar, gB as jr, get as Mr, getActiveStyleOverrides as Nr, getClassNameFromUnknown as Pr, getColorGraphicalItems as Fr, getColorsCount as Ir, getEntryFillId as Lr, getFillUrl as Rr, getIndexedEntryFillObject as zr, getMaxRadius as Br, getOwnStyles as Vr, getPercentValue as Hr, getTooltipNameProp as Ur, getValueByDataKey as Wr, h8 as Gr, hasOwnColors as Kr, i2 as qr, indexersSkeleton as Jr, inputFieldClassName as Yr, interfaceLanguage as Xr, interpolate as Zr, isDataAttribute as Qr, isNumber as $r, isSvgElementPropKey as ei, javBrowserSkeleton as ti, jobText as ni, joinList as ri, l1 as ii, ledgerBackupsSkeleton as ai, localizedFact as oi, matchAppend as si, mathSign as ci, momentText as li, motion as ui, overlayHost as di, peachHistory$1 as fi, pickServerFolder as pi, polarToCartesian as mi, pollUntil as hi, previewLibraryColor as gi, processingActive as _i, providerIcon as vi, queryClient as yi, randomId as bi, readEntryFill as xi, rememberShape as Si, rememberedShape as Ci, repositoryDocument as wi, require_jsx_runtime as Ti, require_react as Ei, resolveDefaultProps as Di, restartEffectText as Oi, saveCredential as ki, schedulePollInterval as Ai, sectionTitle as ji, selectActiveTooltipDataKey as Mi, selectActiveTooltipGraphicalItemId as Ni, selectActiveTooltipIndex as Pi, selectChartDataAndAlwaysIgnoreIndexes as Fi, selectChartOffsetInternal as Ii, serverLabel as q, serverLabelList as Li, serverText as Ri, settingsPath as zi, shellNavigate as Bi, sourceDefaultCost as Vi, splitFill as Hi, stageText as Ui, svgPropertiesNoEvents as Wi, svgPropertiesNoEventsFromUnknown as Gi, t as J, t3 as Ki, tone as qi, translateWithNodes as Ji, useAction as Y, useAnimationCallbacks as Yi, useAppSelector as Xi, useBackwardsCompatibleTheme as Zi, useClientUpdates as Qi, useDataLabelThemeResolver as $i, useIndexedLabelThemeResolver as ea, useLibraryTints as ta, useMouseClickItemDispatch as na, useMouseEnterItemDispatch as ra, useMouseLeaveItemDispatch as ia, useMutation as aa, useOrderedLibraries as oa, usePolarChartLayout as sa, useQuery as X, useQueryClient as ca, useRunSchedule as la, useSaveSchedule as ua, useSaveSettings as da, useSaveThumbnailMode as fa, useThemeFillObjects as pa, we as ma, withoutColors as ha, writeClipboardText as ga, z3 as _a } from "./peach-app.js";
import { useCheckReceipt as va } from "./peach-app.use-check-receipt-CVw_ZYdx.js";
import { ConnectionStatus as ya } from "./peach-app.connection-status-C8hVIgjG.js";
import { BrowserIcon as ba, DirectoryInput as xa, browserIconId as Sa } from "./peach-app.browser-icon-C6L02XNM.js";
import { SETTINGS_ROW as Ca, SettingsRow as wa } from "./peach-app.settings-row-CcQ64NdM.js";
import { PolarChart as Ta, defaultPolarChartProps as Ea, selectUnfilteredPolarItems as Da } from "./peach-app.PolarChart-CeCYLBHr.js";
import { FolderField as Oa, FolderFieldLine as ka, FolderRow as Aa, MEDIA_SOURCES as ja, MediaReadPolicy as Ma, MediaReadPolicyHelp as Na, SourceSelect as Pa, isCloudSource as Fa, sourceMark as Ia, useFolderRows as La } from "./peach-app.folder-rows-DnYZvEtf.js";
import { StatusCount as Ra } from "./peach-app.status-count-yvlPnLnE.js";
import { ManualSourceLogin as za, SourceBrowserLoginButton as Ba, SourceBrowserLoginStatus as Va, sourceBrowserLoginUrl as Ha, useSourceBrowserLogin as Ua } from "./peach-app.source-browser-login-CwtkSKTI.js";
import { SourceIcon as Wa } from "./peach-app.source-view-Cxwe9GbI.js";
// node_modules/react-aria/dist/private/intl/datepicker/ar-AE.mjs
var Ga = {};
Ga = {
	calendar: "التقويم",
	day: "يوم",
	dayPeriod: "ص/م",
	endDate: "تاريخ الانتهاء",
	era: "العصر",
	hour: "الساعات",
	minute: "الدقائق",
	month: "الشهر",
	second: "الثواني",
	selectedDateDescription: (e) => `\u{62A}\u{627}\u{631}\u{64A}\u{62E} \u{645}\u{62D}\u{62F}\u{62F}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{627}\u{644}\u{645}\u{62F}\u{649} \u{627}\u{644}\u{632}\u{645}\u{646}\u{64A} \u{627}\u{644}\u{645}\u{62D}\u{62F}\u{62F}: ${e.startDate} \u{625}\u{644}\u{649} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{627}\u{644}\u{648}\u{642}\u{62A} \u{627}\u{644}\u{645}\u{62D}\u{62F}\u{62F}: ${e.time}`,
	startDate: "تاريخ البدء",
	timeZoneName: "التوقيت",
	weekday: "اليوم",
	year: "السنة"
};
// node_modules/react-aria/dist/private/intl/datepicker/bg-BG.mjs
var Ka = {};
Ka = {
	calendar: "Календар",
	day: "ден",
	dayPeriod: "пр.об./сл.об.",
	endDate: "Крайна дата",
	era: "ера",
	hour: "час",
	minute: "минута",
	month: "месец",
	second: "секунда",
	selectedDateDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{430} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D} \u{434}\u{438}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.startDate} \u{434}\u{43E} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{43E} \u{432}\u{440}\u{435}\u{43C}\u{435}: ${e.time}`,
	startDate: "Начална дата",
	timeZoneName: "часова зона",
	weekday: "ден от седмицата",
	year: "година"
};
// node_modules/react-aria/dist/private/intl/datepicker/cs-CZ.mjs
var qa = {};
qa = {
	calendar: "Kalendář",
	day: "den",
	dayPeriod: "část dne",
	endDate: "Konečné datum",
	era: "letopočet",
	hour: "hodina",
	minute: "minuta",
	month: "měsíc",
	second: "sekunda",
	selectedDateDescription: (e) => `Vybran\xe9 datum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybran\xe9 obdob\xed: ${e.startDate} a\u{17E} ${e.endDate}`,
	selectedTimeDescription: (e) => `Vybran\xfd \u{10D}as: ${e.time}`,
	startDate: "Počáteční datum",
	timeZoneName: "časové pásmo",
	weekday: "den v týdnu",
	year: "rok"
};
// node_modules/react-aria/dist/private/intl/datepicker/da-DK.mjs
var Ja = {};
Ja = {
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "AM/PM",
	endDate: "Slutdato",
	era: "æra",
	hour: "time",
	minute: "minut",
	month: "måned",
	second: "sekund",
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt interval: ${e.startDate} til ${e.endDate}`,
	selectedTimeDescription: (e) => `Valgt tidspunkt: ${e.time}`,
	startDate: "Startdato",
	timeZoneName: "tidszone",
	weekday: "ugedag",
	year: "år"
};
// node_modules/react-aria/dist/private/intl/datepicker/de-DE.mjs
var Ya = {};
Ya = {
	calendar: "Kalender",
	day: "Tag",
	dayPeriod: "Tageshälfte",
	endDate: "Enddatum",
	era: "Epoche",
	hour: "Stunde",
	minute: "Minute",
	month: "Monat",
	second: "Sekunde",
	selectedDateDescription: (e) => `Ausgew\xe4hltes Datum: ${e.date}`,
	selectedRangeDescription: (e) => `Ausgew\xe4hlter Bereich: ${e.startDate} bis ${e.endDate}`,
	selectedTimeDescription: (e) => `Ausgew\xe4hlte Zeit: ${e.time}`,
	startDate: "Startdatum",
	timeZoneName: "Zeitzone",
	weekday: "Wochentag",
	year: "Jahr"
};
// node_modules/react-aria/dist/private/intl/datepicker/el-GR.mjs
var Xa = {};
Xa = {
	calendar: "Ημερολόγιο",
	day: "ημέρα",
	dayPeriod: "π.μ./μ.μ.",
	endDate: "Ημερομηνία λήξης",
	era: "περίοδος",
	hour: "ώρα",
	minute: "λεπτό",
	month: "μήνας",
	second: "δευτερόλεπτο",
	selectedDateDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3B7}\u{3BC}\u{3B5}\u{3C1}\u{3BF}\u{3BC}\u{3B7}\u{3BD}\u{3AF}\u{3B1}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3BF} \u{3B5}\u{3CD}\u{3C1}\u{3BF}\u{3C2}: ${e.startDate} \u{3AD}\u{3C9}\u{3C2} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3CE}\u{3C1}\u{3B1}: ${e.time}`,
	startDate: "Ημερομηνία έναρξης",
	timeZoneName: "ζώνη ώρας",
	weekday: "καθημερινή",
	year: "έτος"
};
// node_modules/react-aria/dist/private/intl/datepicker/en-US.mjs
var Za = {};
Za = {
	era: "era",
	year: "year",
	month: "month",
	day: "day",
	hour: "hour",
	minute: "minute",
	second: "second",
	dayPeriod: "AM/PM",
	calendar: "Calendar",
	startDate: "Start Date",
	endDate: "End Date",
	weekday: "day of the week",
	timeZoneName: "time zone",
	selectedDateDescription: (e) => `Selected Date: ${e.date}`,
	selectedRangeDescription: (e) => `Selected Range: ${e.startDate} to ${e.endDate}`,
	selectedTimeDescription: (e) => `Selected Time: ${e.time}`
};
// node_modules/react-aria/dist/private/intl/datepicker/es-ES.mjs
var Qa = {};
Qa = {
	calendar: "Calendario",
	day: "día",
	dayPeriod: "a.\xA0m./p.\xA0m.",
	endDate: "Fecha final",
	era: "era",
	hour: "hora",
	minute: "minuto",
	month: "mes",
	second: "segundo",
	selectedDateDescription: (e) => `Fecha seleccionada: ${e.date}`,
	selectedRangeDescription: (e) => `Rango seleccionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora seleccionada: ${e.time}`,
	startDate: "Fecha de inicio",
	timeZoneName: "zona horaria",
	weekday: "día de la semana",
	year: "año"
};
// node_modules/react-aria/dist/private/intl/datepicker/et-EE.mjs
var $a = {};
$a = {
	calendar: "Kalender",
	day: "päev",
	dayPeriod: "enne/pärast lõunat",
	endDate: "Lõppkuupäev",
	era: "ajastu",
	hour: "tund",
	minute: "minut",
	month: "kuu",
	second: "sekund",
	selectedDateDescription: (e) => `Valitud kuup\xe4ev: ${e.date}`,
	selectedRangeDescription: (e) => `Valitud vahemik: ${e.startDate} kuni ${e.endDate}`,
	selectedTimeDescription: (e) => `Valitud aeg: ${e.time}`,
	startDate: "Alguskuupäev",
	timeZoneName: "ajavöönd",
	weekday: "nädalapäev",
	year: "aasta"
};
// node_modules/react-aria/dist/private/intl/datepicker/fi-FI.mjs
var eo = {};
eo = {
	calendar: "Kalenteri",
	day: "päivä",
	dayPeriod: "vuorokaudenaika",
	endDate: "Päättymispäivä",
	era: "aikakausi",
	hour: "tunti",
	minute: "minuutti",
	month: "kuukausi",
	second: "sekunti",
	selectedDateDescription: (e) => `Valittu p\xe4iv\xe4m\xe4\xe4r\xe4: ${e.date}`,
	selectedRangeDescription: (e) => `Valittu aikav\xe4li: ${e.startDate} \u{2013} ${e.endDate}`,
	selectedTimeDescription: (e) => `Valittu aika: ${e.time}`,
	startDate: "Alkamispäivä",
	timeZoneName: "aikavyöhyke",
	weekday: "viikonpäivä",
	year: "vuosi"
};
// node_modules/react-aria/dist/private/intl/datepicker/fr-FR.mjs
var to = {};
to = {
	calendar: "Calendrier",
	day: "jour",
	dayPeriod: "cadran",
	endDate: "Date de fin",
	era: "ère",
	hour: "heure",
	minute: "minute",
	month: "mois",
	second: "seconde",
	selectedDateDescription: (e) => `Date s\xe9lectionn\xe9e\xa0: ${e.date}`,
	selectedRangeDescription: (e) => `Plage s\xe9lectionn\xe9e\xa0: ${e.startDate} au ${e.endDate}`,
	selectedTimeDescription: (e) => `Heure choisie\xa0: ${e.time}`,
	startDate: "Date de début",
	timeZoneName: "fuseau horaire",
	weekday: "jour de la semaine",
	year: "année"
};
// node_modules/react-aria/dist/private/intl/datepicker/he-IL.mjs
var no = {};
no = {
	calendar: "לוח שנה",
	day: "יום",
	dayPeriod: "לפנה״צ/אחה״צ",
	endDate: "תאריך סיום",
	era: "תקופה",
	hour: "שעה",
	minute: "דקה",
	month: "חודש",
	second: "שנייה",
	selectedDateDescription: (e) => `\u{5EA}\u{5D0}\u{5E8}\u{5D9}\u{5DA} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{5D8}\u{5D5}\u{5D5}\u{5D7} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.startDate} \u{5E2}\u{5D3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{5D6}\u{5DE}\u{5DF} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.time}`,
	startDate: "תאריך התחלה",
	timeZoneName: "אזור זמן",
	weekday: "יום בשבוע",
	year: "שנה"
};
// node_modules/react-aria/dist/private/intl/datepicker/hr-HR.mjs
var ro = {};
ro = {
	calendar: "Kalendar",
	day: "dan",
	dayPeriod: "AM/PM",
	endDate: "Datum završetka",
	era: "era",
	hour: "sat",
	minute: "minuta",
	month: "mjesec",
	second: "sekunda",
	selectedDateDescription: (e) => `Odabrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Odabrani raspon: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Odabrano vrijeme: ${e.time}`,
	startDate: "Datum početka",
	timeZoneName: "vremenska zona",
	weekday: "dan u tjednu",
	year: "godina"
};
// node_modules/react-aria/dist/private/intl/datepicker/hu-HU.mjs
var io = {};
io = {
	calendar: "Naptár",
	day: "nap",
	dayPeriod: "napszak",
	endDate: "Befejező dátum",
	era: "éra",
	hour: "óra",
	minute: "perc",
	month: "hónap",
	second: "másodperc",
	selectedDateDescription: (e) => `Kijel\xf6lt d\xe1tum: ${e.date}`,
	selectedRangeDescription: (e) => `Kijel\xf6lt tartom\xe1ny: ${e.startDate}\u{2013}${e.endDate}`,
	selectedTimeDescription: (e) => `Kijel\xf6lt id\u{151}: ${e.time}`,
	startDate: "Kezdő dátum",
	timeZoneName: "időzóna",
	weekday: "hét napja",
	year: "év"
};
// node_modules/react-aria/dist/private/intl/datepicker/it-IT.mjs
var ao = {};
ao = {
	calendar: "Calendario",
	day: "giorno",
	dayPeriod: "AM/PM",
	endDate: "Data finale",
	era: "era",
	hour: "ora",
	minute: "minuto",
	month: "mese",
	second: "secondo",
	selectedDateDescription: (e) => `Data selezionata: ${e.date}`,
	selectedRangeDescription: (e) => `Intervallo selezionato: da ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Ora selezionata: ${e.time}`,
	startDate: "Data iniziale",
	timeZoneName: "fuso orario",
	weekday: "giorno della settimana",
	year: "anno"
};
// node_modules/react-aria/dist/private/intl/datepicker/ja-JP.mjs
var oo = {};
oo = {
	calendar: "カレンダー",
	day: "日",
	dayPeriod: "午前/午後",
	endDate: "終了日",
	era: "時代",
	hour: "時",
	minute: "分",
	month: "月",
	second: "秒",
	selectedDateDescription: (e) => `\u{9078}\u{629E}\u{3057}\u{305F}\u{65E5}\u{4ED8} : ${e.date}`,
	selectedRangeDescription: (e) => `\u{9078}\u{629E}\u{7BC4}\u{56F2} : ${e.startDate} \u{304B}\u{3089} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9078}\u{629E}\u{3057}\u{305F}\u{6642}\u{9593} : ${e.time}`,
	startDate: "開始日",
	timeZoneName: "タイムゾーン",
	weekday: "曜日",
	year: "年"
};
// node_modules/react-aria/dist/private/intl/datepicker/ko-KR.mjs
var so = {};
so = {
	calendar: "달력",
	day: "일",
	dayPeriod: "오전/오후",
	endDate: "종료일",
	era: "연호",
	hour: "시",
	minute: "분",
	month: "월",
	second: "초",
	selectedDateDescription: (e) => `\u{C120}\u{D0DD} \u{C77C}\u{C790}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{C120}\u{D0DD} \u{BC94}\u{C704}: ${e.startDate} ~ ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{C120}\u{D0DD} \u{C2DC}\u{AC04}: ${e.time}`,
	startDate: "시작일",
	timeZoneName: "시간대",
	weekday: "요일",
	year: "년"
};
// node_modules/react-aria/dist/private/intl/datepicker/lt-LT.mjs
var co = {};
co = {
	calendar: "Kalendorius",
	day: "diena",
	dayPeriod: "iki pietų / po pietų",
	endDate: "Pabaigos data",
	era: "era",
	hour: "valanda",
	minute: "minutė",
	month: "mėnuo",
	second: "sekundė",
	selectedDateDescription: (e) => `Pasirinkta data: ${e.date}`,
	selectedRangeDescription: (e) => `Pasirinktas intervalas: nuo ${e.startDate} iki ${e.endDate}`,
	selectedTimeDescription: (e) => `Pasirinktas laikas: ${e.time}`,
	startDate: "Pradžios data",
	timeZoneName: "laiko juosta",
	weekday: "savaitės diena",
	year: "metai"
};
// node_modules/react-aria/dist/private/intl/datepicker/lv-LV.mjs
var lo = {};
lo = {
	calendar: "Kalendārs",
	day: "diena",
	dayPeriod: "priekšpusdienā/pēcpusdienā",
	endDate: "Beigu datums",
	era: "ēra",
	hour: "stundas",
	minute: "minūtes",
	month: "mēnesis",
	second: "sekundes",
	selectedDateDescription: (e) => `Atlas\u{12B}tais datums: ${e.date}`,
	selectedRangeDescription: (e) => `Atlas\u{12B}tais diapazons: no ${e.startDate} l\u{12B}dz ${e.endDate}`,
	selectedTimeDescription: (e) => `Atlas\u{12B}tais laiks: ${e.time}`,
	startDate: "Sākuma datums",
	timeZoneName: "laika josla",
	weekday: "nedēļas diena",
	year: "gads"
};
// node_modules/react-aria/dist/private/intl/datepicker/nb-NO.mjs
var uo = {};
uo = {
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "a.m./p.m.",
	endDate: "Sluttdato",
	era: "tidsalder",
	hour: "time",
	minute: "minutt",
	month: "måned",
	second: "sekund",
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt omr\xe5de: ${e.startDate} til ${e.endDate}`,
	selectedTimeDescription: (e) => `Valgt tid: ${e.time}`,
	startDate: "Startdato",
	timeZoneName: "tidssone",
	weekday: "ukedag",
	year: "år"
};
// node_modules/react-aria/dist/private/intl/datepicker/nl-NL.mjs
var fo = {};
fo = {
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "a.m./p.m.",
	endDate: "Einddatum",
	era: "tijdperk",
	hour: "uur",
	minute: "minuut",
	month: "maand",
	second: "seconde",
	selectedDateDescription: (e) => `Geselecteerde datum: ${e.date}`,
	selectedRangeDescription: (e) => `Geselecteerd bereik: ${e.startDate} tot ${e.endDate}`,
	selectedTimeDescription: (e) => `Geselecteerde tijd: ${e.time}`,
	startDate: "Startdatum",
	timeZoneName: "tijdzone",
	weekday: "dag van de week",
	year: "jaar"
};
// node_modules/react-aria/dist/private/intl/datepicker/pl-PL.mjs
var po = {};
po = {
	calendar: "Kalendarz",
	day: "dzień",
	dayPeriod: "rano / po południu / wieczorem",
	endDate: "Data końcowa",
	era: "era",
	hour: "godzina",
	minute: "minuta",
	month: "miesiąc",
	second: "sekunda",
	selectedDateDescription: (e) => `Wybrana data: ${e.date}`,
	selectedRangeDescription: (e) => `Wybrany zakres: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Wybrany czas: ${e.time}`,
	startDate: "Data początkowa",
	timeZoneName: "strefa czasowa",
	weekday: "dzień tygodnia",
	year: "rok"
};
// node_modules/react-aria/dist/private/intl/datepicker/pt-BR.mjs
var mo = {};
mo = {
	calendar: "Calendário",
	day: "dia",
	dayPeriod: "AM/PM",
	endDate: "Data final",
	era: "era",
	hour: "hora",
	minute: "minuto",
	month: "mês",
	second: "segundo",
	selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo selecionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora selecionada: ${e.time}`,
	startDate: "Data inicial",
	timeZoneName: "fuso horário",
	weekday: "dia da semana",
	year: "ano"
};
// node_modules/react-aria/dist/private/intl/datepicker/pt-PT.mjs
var ho = {};
ho = {
	calendar: "Calendário",
	day: "dia",
	dayPeriod: "am/pm",
	endDate: "Data de Término",
	era: "era",
	hour: "hora",
	minute: "minuto",
	month: "mês",
	second: "segundo",
	selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo selecionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora selecionada: ${e.time}`,
	startDate: "Data de Início",
	timeZoneName: "fuso horário",
	weekday: "dia da semana",
	year: "ano"
};
// node_modules/react-aria/dist/private/intl/datepicker/ro-RO.mjs
var go = {};
go = {
	calendar: "Calendar",
	day: "zi",
	dayPeriod: "a.m/p.m.",
	endDate: "Dată final",
	era: "eră",
	hour: "oră",
	minute: "minut",
	month: "lună",
	second: "secundă",
	selectedDateDescription: (e) => `Dat\u{103} selectat\u{103}: ${e.date}`,
	selectedRangeDescription: (e) => `Interval selectat: de la ${e.startDate} p\xe2n\u{103} la ${e.endDate}`,
	selectedTimeDescription: (e) => `Ora selectat\u{103}: ${e.time}`,
	startDate: "Dată început",
	timeZoneName: "fus orar",
	weekday: "ziua din săptămână",
	year: "an"
};
// node_modules/react-aria/dist/private/intl/datepicker/ru-RU.mjs
var _o = {};
_o = {
	calendar: "Календарь",
	day: "день",
	dayPeriod: "AM/PM",
	endDate: "Дата окончания",
	era: "эра",
	hour: "час",
	minute: "минута",
	month: "месяц",
	second: "секунда",
	selectedDateDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{430}\u{44F} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{44B}\u{439} \u{434}\u{438}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: \u{441} ${e.startDate} \u{43F}\u{43E} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{43E}\u{435} \u{432}\u{440}\u{435}\u{43C}\u{44F}: ${e.time}`,
	startDate: "Дата начала",
	timeZoneName: "часовой пояс",
	weekday: "день недели",
	year: "год"
};
// node_modules/react-aria/dist/private/intl/datepicker/sk-SK.mjs
var vo = {};
vo = {
	calendar: "Kalendár",
	day: "deň",
	dayPeriod: "AM/PM",
	endDate: "Dátum ukončenia",
	era: "letopočet",
	hour: "hodina",
	minute: "minúta",
	month: "mesiac",
	second: "sekunda",
	selectedDateDescription: (e) => `Vybrat\xfd d\xe1tum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybrat\xfd rozsah: od ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Vybrat\xfd \u{10D}as: ${e.time}`,
	startDate: "Dátum začatia",
	timeZoneName: "časové pásmo",
	weekday: "deň týždňa",
	year: "rok"
};
// node_modules/react-aria/dist/private/intl/datepicker/sl-SI.mjs
var yo = {};
yo = {
	calendar: "Koledar",
	day: "dan",
	dayPeriod: "dop/pop",
	endDate: "Datum konca",
	era: "doba",
	hour: "ura",
	minute: "minuta",
	month: "mesec",
	second: "sekunda",
	selectedDateDescription: (e) => `Izbrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izbrano obmo\u{10D}je: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Izbrani \u{10D}as: ${e.time}`,
	startDate: "Datum začetka",
	timeZoneName: "časovni pas",
	weekday: "dan v tednu",
	year: "leto"
};
// node_modules/react-aria/dist/private/intl/datepicker/sr-SP.mjs
var bo = {};
bo = {
	calendar: "Kalendar",
	day: "дан",
	dayPeriod: "пре подне/по подне",
	endDate: "Datum završetka",
	era: "ера",
	hour: "сат",
	minute: "минут",
	month: "месец",
	second: "секунд",
	selectedDateDescription: (e) => `Izabrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izabrani opseg: od ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Izabrano vreme: ${e.time}`,
	startDate: "Datum početka",
	timeZoneName: "временска зона",
	weekday: "дан у недељи",
	year: "година"
};
// node_modules/react-aria/dist/private/intl/datepicker/sv-SE.mjs
var xo = {};
xo = {
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "fm/em",
	endDate: "Slutdatum",
	era: "era",
	hour: "timme",
	minute: "minut",
	month: "månad",
	second: "sekund",
	selectedDateDescription: (e) => `Valt datum: ${e.date}`,
	selectedRangeDescription: (e) => `Valt intervall: ${e.startDate} till ${e.endDate}`,
	selectedTimeDescription: (e) => `Vald tid: ${e.time}`,
	startDate: "Startdatum",
	timeZoneName: "tidszon",
	weekday: "veckodag",
	year: "år"
};
// node_modules/react-aria/dist/private/intl/datepicker/tr-TR.mjs
var So = {};
So = {
	calendar: "Takvim",
	day: "gün",
	dayPeriod: "ÖÖ/ÖS",
	endDate: "Bitiş Tarihi",
	era: "çağ",
	hour: "saat",
	minute: "dakika",
	month: "ay",
	second: "saniye",
	selectedDateDescription: (e) => `Se\xe7ilen Tarih: ${e.date}`,
	selectedRangeDescription: (e) => `Se\xe7ilen Aral\u{131}k: ${e.startDate} - ${e.endDate}`,
	selectedTimeDescription: (e) => `Se\xe7ilen Zaman: ${e.time}`,
	startDate: "Başlangıç Tarihi",
	timeZoneName: "saat dilimi",
	weekday: "haftanın günü",
	year: "yıl"
};
// node_modules/react-aria/dist/private/intl/datepicker/uk-UA.mjs
var Co = {};
Co = {
	calendar: "Календар",
	day: "день",
	dayPeriod: "дп/пп",
	endDate: "Дата завершення",
	era: "ера",
	hour: "година",
	minute: "хвилина",
	month: "місяць",
	second: "секунда",
	selectedDateDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{430} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{438}\u{439} \u{434}\u{456}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.startDate} \u{2014} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{438}\u{439} \u{447}\u{430}\u{441}: ${e.time}`,
	startDate: "Дата початку",
	timeZoneName: "часовий пояс",
	weekday: "день тижня",
	year: "рік"
};
// node_modules/react-aria/dist/private/intl/datepicker/zh-CN.mjs
var wo = {};
wo = {
	calendar: "日历",
	day: "日",
	dayPeriod: "上午/下午",
	endDate: "结束日期",
	era: "纪元",
	hour: "小时",
	minute: "分钟",
	month: "月",
	second: "秒",
	selectedDateDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{65E5}\u{671F}\u{FF1A}${e.date}`,
	selectedRangeDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{8303}\u{56F4}\u{FF1A}${e.startDate} \u{81F3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{65F6}\u{95F4}\u{FF1A}${e.time}`,
	startDate: "开始日期",
	timeZoneName: "时区",
	weekday: "工作日",
	year: "年"
};
// node_modules/react-aria/dist/private/intl/datepicker/zh-TW.mjs
var To = {};
To = {
	calendar: "日曆",
	day: "日",
	dayPeriod: "上午/下午",
	endDate: "結束日期",
	era: "纪元",
	hour: "小时",
	minute: "分钟",
	month: "月",
	second: "秒",
	selectedDateDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{65E5}\u{671F}\u{FF1A}${e.date}`,
	selectedRangeDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{7BC4}\u{570D}\u{FF1A}${e.startDate} \u{81F3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{6642}\u{9593}\u{FF1A}${e.time}`,
	startDate: "開始日期",
	timeZoneName: "时区",
	weekday: "工作日",
	year: "年"
};
// node_modules/react-aria/dist/private/datepicker/intlStrings.mjs
var Eo = {};
Eo = {
	"ar-AE": Ga,
	"bg-BG": Ka,
	"cs-CZ": qa,
	"da-DK": Ja,
	"de-DE": Ya,
	"el-GR": Xa,
	"en-US": Za,
	"es-ES": Qa,
	"et-EE": $a,
	"fi-FI": eo,
	"fr-FR": to,
	"he-IL": no,
	"hr-HR": ro,
	"hu-HU": io,
	"it-IT": ao,
	"ja-JP": oo,
	"ko-KR": so,
	"lt-LT": co,
	"lv-LV": lo,
	"nb-NO": uo,
	"nl-NL": fo,
	"pl-PL": po,
	"pt-BR": mo,
	"pt-PT": ho,
	"ro-RO": go,
	"ru-RU": _o,
	"sk-SK": vo,
	"sl-SI": yo,
	"sr-SP": bo,
	"sv-SE": xo,
	"tr-TR": So,
	"uk-UA": Co,
	"zh-CN": wo,
	"zh-TW": To
};
// node_modules/react-aria/dist/private/datepicker/useDatePickerGroup.mjs
var Z = /* @__PURE__ */ Qn(Ei(), 1);
function Do(e, t, n) {
	let { direction: r } = m(), i = (0, Z.useMemo)(() => E(t), [t]), { keyboardProps: a } = ue({
		shortcuts: {
			"Alt+ArrowDown": () => {
				if ("setOpen" in e) e.setOpen(!0);
				else return !1;
			},
			"Alt+ArrowUp": () => {
				if ("setOpen" in e) e.setOpen(!0);
				else return !1;
			},
			ArrowLeft: (e) => {
				if (n) return !1;
				if (r === "rtl") {
					if (t.current) {
						let n = l(e), r = Oo(t.current, n.getBoundingClientRect().left, -1);
						if (r) {
							r.focus();
							return;
						}
					}
				} else {
					i.focusPrevious();
					return;
				}
				return !1;
			},
			ArrowRight: (e) => {
				if (n) return !1;
				if (r === "rtl") {
					if (t.current) {
						let n = l(e), r = Oo(t.current, n.getBoundingClientRect().left, 1);
						if (r) {
							r.focus();
							return;
						}
					}
				} else {
					i.focusNext();
					return;
				}
				return !1;
			}
		},
		allowRepeats: !0
	}), o = () => {
		if (!t.current) return;
		let e = window.event ? l(window.event) : null, n = T(t.current, { tabbable: !0 });
		if (e &&= (n.currentNode = e, n.previousNode()), !e) {
			let t;
			do
				t = n.lastChild(), t && (e = t);
			while (t);
		}
		for (; e?.hasAttribute("data-placeholder");) {
			let t = n.previousNode();
			if (t && t.hasAttribute("data-placeholder")) e = t;
			else break;
		}
		e && e.focus();
	}, { pressProps: s } = ke({
		preventFocusOnPress: !0,
		allowTextSelectionOnPress: !0,
		onPressStart(e) {
			e.pointerType === "mouse" && o();
		},
		onPress(e) {
			(e.pointerType === "touch" || e.pointerType === "pen") && o();
		}
	});
	return ye(s, a);
}
function Oo(e, t, n) {
	let r = T(e, { tabbable: !0 }), i = r.nextNode(), a = null, o = 1e400;
	for (; i;) {
		let e = i.getBoundingClientRect().left - t, s = Math.abs(e);
		Math.sign(e) === n && s < o && (a = i, o = s), i = r.nextNode();
	}
	return a;
}
// node_modules/react-aria/dist/private/datepicker/useDateField.mjs
function ko(e) {
	return e && e.__esModule ? e.default : e;
}
var Ao = /* @__PURE__ */ new WeakMap(), jo = "__reactAriaDateFieldRole", Mo = "__reactAriaDateFieldFocusManager";
function No(e, t, r) {
	let { isInvalid: a, validationErrors: o, validationDetails: s } = t.displayValidation, { labelProps: c, fieldProps: l, descriptionProps: u, errorMessageProps: d } = i({
		...e,
		labelElementType: "span",
		isInvalid: a,
		errorMessage: e.errorMessage || o
	}), f = (0, Z.useRef)(null), { focusWithinProps: m } = p({
		...e,
		onFocusWithin(n) {
			f.current = t.value, e.onFocus?.(n);
		},
		onBlurWithin: (n) => {
			t.confirmPlaceholder(), t.value !== f.current && t.commitValidation(), e.onBlur?.(n);
		},
		onFocusWithinChange: e.onFocusChange
	}), h = Ce(ko(Eo), "@react-aria/datepicker"), _ = t.maxGranularity === "hour" ? "selectedTimeDescription" : "selectedDateDescription", v = t.maxGranularity === "hour" ? "time" : "date", y = t.value ? h.format(_, { [v]: t.formatValue({ month: "long" }) }) : "", b = n(y), x = e.__reactAriaDateFieldRole === "presentation" ? l["aria-describedby"] : [b["aria-describedby"], l["aria-describedby"]].filter(Boolean).join(" ") || void 0, S = e[Mo], C = (0, Z.useMemo)(() => S || E(r), [S, r]), ee = Do(t, r, e[jo] === "presentation");
	Ao.set(t, {
		ariaLabel: e["aria-label"],
		ariaLabelledBy: [c.id, e["aria-labelledby"]].filter(Boolean).join(" ") || void 0,
		ariaDescribedBy: x,
		focusManager: C
	});
	let w = (0, Z.useRef)(e.autoFocus), T;
	T = e.__reactAriaDateFieldRole === "presentation" ? { role: "presentation" } : ye(l, {
		role: "group",
		"aria-disabled": e.isDisabled || void 0,
		"aria-describedby": x
	}), (0, Z.useEffect)(() => {
		w.current && C.focusFirst(), w.current = !1;
	}, [C]), g(e.inputRef, t.defaultValue, t.setValue), de({
		...e,
		focus() {
			C.focusFirst();
		}
	}, t, e.inputRef);
	let D = {
		type: "hidden",
		name: e.name,
		form: e.form,
		value: t.value?.toString() || "",
		disabled: e.isDisabled
	};
	e.validationBehavior === "native" && (D.type = "text", D.hidden = !0, D.required = e.isRequired, D.onChange = () => {});
	let O = fe(e);
	return {
		labelProps: {
			...c,
			onClick: () => {
				C.focusFirst();
			}
		},
		fieldProps: ye(O, T, ee, m, {
			onKeyDown: e.onKeyDown,
			onKeyUp: e.onKeyUp,
			style: { unicodeBidi: "isolate" }
		}),
		inputProps: D,
		descriptionProps: u,
		errorMessageProps: d,
		isInvalid: a,
		validationErrors: o,
		validationDetails: s
	};
}
function Po(e, t, n) {
	let r = No(e, t, n);
	return r.inputProps.value = t.timeValue?.toString() || "", r;
}
// node_modules/react-aria/dist/private/datepicker/useDisplayNames.mjs
function Fo(e) {
	return e && e.__esModule ? e.default : e;
}
function Io() {
	let { locale: e } = m(), t = Se(Fo(Eo), "@react-aria/datepicker");
	return (0, Z.useMemo)(() => {
		try {
			return new Intl.DisplayNames(e, { type: "dateTimeField" });
		} catch {
			return new Lo(e, t);
		}
	}, [e, t]);
}
var Lo = class {
	constructor(e, t) {
		this.locale = e, this.dictionary = t;
	}
	of(e) {
		return this.dictionary.getStringForLocale(e, this.locale);
	}
};
// node_modules/react-aria/dist/private/datepicker/useDateSegment.mjs
function Ro(e, t, n) {
	let r = (0, Z.useRef)(""), { locale: i, direction: a } = m(), o = Io(), { ariaLabel: l, ariaLabelledBy: u, ariaDescribedBy: p, focusManager: h } = Ao.get(t), g = e.isPlaceholder ? "" : e.text, y = (0, Z.useMemo)(() => t.dateFormatter.resolvedOptions(), [t.dateFormatter]), b = ne({
		month: "long",
		timeZone: y.timeZone
	}), x = ne({
		hour: "numeric",
		hour12: y.hour12,
		timeZone: y.timeZone
	});
	if (e.type === "month" && !e.isPlaceholder) {
		let e = b.format(t.dateValue);
		g = e === g ? e : `${g} \u{2013} ${e}`;
	} else e.type === "hour" && !e.isPlaceholder && (g = x.format(t.dateValue));
	let { spinButtonProps: S } = le({
		value: e.value ?? void 0,
		textValue: g,
		minValue: e.minValue,
		maxValue: e.maxValue,
		isDisabled: t.isDisabled,
		isReadOnly: t.isReadOnly || !e.isEditable,
		isRequired: t.isRequired,
		onIncrement: () => {
			r.current = "", t.increment(e.type);
		},
		onDecrement: () => {
			r.current = "", t.decrement(e.type);
		},
		onIncrementPage: () => {
			r.current = "", t.incrementPage(e.type);
		},
		onDecrementPage: () => {
			r.current = "", t.decrementPage(e.type);
		},
		onIncrementToMax: () => {
			r.current = "", t.incrementToMax(e.type);
		},
		onDecrementToMin: () => {
			r.current = "", t.decrementToMin(e.type);
		}
	}), C = (0, Z.useMemo)(() => new Ne(i, { maximumFractionDigits: 0 }), [i]), ee = () => {
		if (e.text === e.placeholder && h.focusPrevious(), C.isValidPartialNumber(e.text) && !t.isReadOnly && !e.isPlaceholder) {
			let n = e.text.slice(0, -1), i = C.parse(n);
			n = i === 0 ? "" : n, n.length === 0 || i === 0 ? t.clearSegment(e.type) : t.setSegment(e.type, i), r.current = n;
		} else (e.type === "dayPeriod" || e.type === "era") && t.clearSegment(e.type);
	}, { keyboardProps: T } = ue({
		shortcuts: {
			Backspace: () => {
				ee();
			},
			Delete: () => {
				ee();
			},
			"Mod+a": () => {}
		},
		allowRepeats: !0
	}), { startsWith: E } = Pe({ sensitivity: "base" }), D = ne({
		hour: "numeric",
		hour12: !0
	}), O = (0, Z.useMemo)(() => {
		let e = /* @__PURE__ */ new Date();
		return e.setHours(0), D.formatToParts(e).find((e) => e.type === "dayPeriod").value;
	}, [D]), re = (0, Z.useMemo)(() => {
		let e = /* @__PURE__ */ new Date();
		return e.setHours(12), D.formatToParts(e).find((e) => e.type === "dayPeriod").value;
	}, [D]), ie = ne({
		year: "numeric",
		era: "narrow",
		timeZone: "UTC"
	}), k = (0, Z.useMemo)(() => {
		if (e.type !== "era") return [];
		let n = De(new d(1, 1, 1), t.calendar), r = t.calendar.getEras().map((e) => {
			let t = n.set({
				year: 1,
				month: 1,
				day: 1,
				era: e
			}).toDate("UTC");
			return {
				era: e,
				formatted: ie.formatToParts(t).find((e) => e.type === "era")?.value ?? e
			};
		}), i = zo(r.map((e) => e.formatted));
		if (i) for (let e of r) e.formatted = e.formatted.slice(i);
		return r;
	}, [
		ie,
		t.calendar,
		e.type
	]), ae = (n) => {
		if (t.isDisabled || t.isReadOnly) return;
		let i = r.current + n;
		switch (e.type) {
			case "dayPeriod":
				if (E(O, n)) t.setSegment("dayPeriod", 0);
				else if (E(re, n)) t.setSegment("dayPeriod", 1);
				else break;
				h.focusNext();
				break;
			case "era": {
				let e = k.find((e) => E(e.formatted, n));
				e && (t.setSegment("era", e.era), h.focusNext());
				break;
			}
			case "day":
			case "hour":
			case "minute":
			case "second":
			case "month":
			case "year": {
				if (!C.isValidPartialNumber(i)) return;
				let a = C.parse(i), o = a;
				if (e.maxValue !== void 0 && a > e.maxValue && (o = C.parse(n)), isNaN(a)) return;
				t.setSegment(e.type, o), e.maxValue !== void 0 && (Number(a + "0") > e.maxValue || i.length >= String(e.maxValue).length) ? (r.current = "", h.focusNext()) : r.current = i;
				break;
			}
		}
	}, A = () => {
		r.current = "", n.current && w(n.current, { containingElement: _(n.current) }), window.getSelection()?.collapse(n.current);
	}, oe = (0, Z.useRef)(typeof document < "u" ? document : null);
	te(oe, "selectionchange", () => {
		let e = window.getSelection();
		e?.anchorNode && s(n.current, e?.anchorNode) && c() === n.current && e.collapse(n.current);
	});
	let se = (0, Z.useRef)("");
	te(n, "beforeinput", (r) => {
		if (n.current) switch (r.preventDefault(), r.inputType) {
			case "deleteContentBackward":
			case "deleteContentForward":
				C.isValidPartialNumber(e.text) && !t.isReadOnly && ee();
				break;
			case "insertCompositionText":
				se.current = n.current.textContent, n.current.textContent = n.current.textContent;
				break;
			default: r.data != null && ae(r.data);
		}
	}), te(n, "input", (e) => {
		let { inputType: t, data: r } = e;
		t === "insertCompositionText" && (n.current && (n.current.textContent = se.current), r != null && (E(O, r) || E(re, r)) && ae(r));
	}), be(() => {
		let e = n.current;
		return () => {
			c() === e && (h.focusPrevious() || h.focusNext());
		};
	}, [n, h]);
	let ce = f() || e.type === "timeZoneName" ? {
		role: "textbox",
		"aria-valuemax": null,
		"aria-valuemin": null,
		"aria-valuetext": null,
		"aria-valuenow": null
	} : {};
	e !== (0, Z.useMemo)(() => t.segments.find((e) => e.isEditable), [t.segments]) && !t.isInvalid && (p = void 0);
	let j = v(), de = !t.isDisabled && !t.isReadOnly && e.isEditable, fe = e.type === "literal" ? "" : o.of(e.type), pe = Ae({
		"aria-label": `${fe}${l ? `, ${l}` : ""}${u ? ", " : ""}`,
		"aria-labelledby": u
	});
	if (e.type === "literal") return { segmentProps: { "aria-hidden": !0 } };
	let M = { caretColor: "transparent" };
	if (a === "rtl") {
		M.unicodeBidi = "embed";
		let t = y[e.type];
		(t === "numeric" || t === "2-digit") && (M.direction = "ltr");
	}
	return { segmentProps: ye(S, pe, {
		id: j,
		...ce,
		...T,
		"aria-invalid": t.isInvalid ? "true" : void 0,
		"aria-describedby": p,
		"aria-readonly": t.isReadOnly || !e.isEditable ? "true" : void 0,
		"data-placeholder": e.isPlaceholder || void 0,
		contentEditable: de,
		suppressContentEditableWarning: de,
		spellCheck: de ? "false" : void 0,
		autoCorrect: de ? "off" : void 0,
		enterKeyHint: de ? "next" : void 0,
		inputMode: t.isDisabled || e.type === "dayPeriod" || e.type === "era" || !de ? void 0 : "numeric",
		tabIndex: t.isDisabled ? void 0 : 0,
		onFocus: A,
		style: M,
		onPointerDown(e) {
			e.stopPropagation();
		},
		onMouseDown(e) {
			e.stopPropagation();
		}
	}) };
}
function zo(e) {
	e.sort();
	let t = e[0], n = e[e.length - 1];
	for (let e = 0; e < t.length; e++) if (t[e] !== n[e]) return e;
	return 0;
}
// node_modules/react-stately/dist/private/intl/datepicker/ar-AE.mjs
var Bo = {};
Bo = {
	rangeOverflow: (e) => `\u{64A}\u{62C}\u{628} \u{623}\u{646} \u{62A}\u{643}\u{648}\u{646} \u{627}\u{644}\u{642}\u{64A}\u{645}\u{629} ${e.maxValue} \u{623}\u{648} \u{642}\u{628}\u{644} \u{630}\u{644}\u{643}.`,
	rangeReversed: "تاريخ البدء يجب أن يكون قبل تاريخ الانتهاء.",
	rangeUnderflow: (e) => `\u{64A}\u{62C}\u{628} \u{623}\u{646} \u{62A}\u{643}\u{648}\u{646} \u{627}\u{644}\u{642}\u{64A}\u{645}\u{629} ${e.minValue} \u{623}\u{648} \u{628}\u{639}\u{62F} \u{630}\u{644}\u{643}.`,
	unavailableDate: "البيانات المحددة غير متاحة."
};
// node_modules/react-stately/dist/private/intl/datepicker/bg-BG.mjs
var Vo = {};
Vo = {
	rangeOverflow: (e) => `\u{421}\u{442}\u{43E}\u{439}\u{43D}\u{43E}\u{441}\u{442}\u{442}\u{430} \u{442}\u{440}\u{44F}\u{431}\u{432}\u{430} \u{434}\u{430} \u{435} ${e.maxValue} \u{438}\u{43B}\u{438} \u{43F}\u{43E}-\u{440}\u{430}\u{43D}\u{43D}\u{430}.`,
	rangeReversed: "Началната дата трябва да е преди крайната.",
	rangeUnderflow: (e) => `\u{421}\u{442}\u{43E}\u{439}\u{43D}\u{43E}\u{441}\u{442}\u{442}\u{430} \u{442}\u{440}\u{44F}\u{431}\u{432}\u{430} \u{434}\u{430} \u{435} ${e.minValue} \u{438}\u{43B}\u{438} \u{43F}\u{43E}-\u{43A}\u{44A}\u{441}\u{43D}\u{43E}.`,
	unavailableDate: "Избраната дата не е налична."
};
// node_modules/react-stately/dist/private/intl/datepicker/cs-CZ.mjs
var Ho = {};
Ho = {
	rangeOverflow: (e) => `Hodnota mus\xed b\xfdt ${e.maxValue} nebo d\u{159}\xedv\u{11B}j\u{161}\xed.`,
	rangeReversed: "Datum zahájení musí předcházet datu ukončení.",
	rangeUnderflow: (e) => `Hodnota mus\xed b\xfdt ${e.minValue} nebo pozd\u{11B}j\u{161}\xed.`,
	unavailableDate: "Vybrané datum není k dispozici."
};
// node_modules/react-stately/dist/private/intl/datepicker/da-DK.mjs
var Uo = {};
Uo = {
	rangeOverflow: (e) => `V\xe6rdien skal v\xe6re ${e.maxValue} eller tidligere.`,
	rangeReversed: "Startdatoen skal være før slutdatoen.",
	rangeUnderflow: (e) => `V\xe6rdien skal v\xe6re ${e.minValue} eller nyere.`,
	unavailableDate: "Den valgte dato er ikke tilgængelig."
};
// node_modules/react-stately/dist/private/intl/datepicker/de-DE.mjs
var Wo = {};
Wo = {
	rangeOverflow: (e) => `Der Wert muss ${e.maxValue} oder fr\xfcher sein.`,
	rangeReversed: "Das Startdatum muss vor dem Enddatum liegen.",
	rangeUnderflow: (e) => `Der Wert muss ${e.minValue} oder sp\xe4ter sein.`,
	unavailableDate: "Das ausgewählte Datum ist nicht verfügbar."
};
// node_modules/react-stately/dist/private/intl/datepicker/el-GR.mjs
var Go = {};
Go = {
	rangeOverflow: (e) => `\u{397} \u{3C4}\u{3B9}\u{3BC}\u{3AE} \u{3C0}\u{3C1}\u{3AD}\u{3C0}\u{3B5}\u{3B9} \u{3BD}\u{3B1} \u{3B5}\u{3AF}\u{3BD}\u{3B1}\u{3B9} ${e.maxValue} \u{3AE} \u{3C0}\u{3B1}\u{3BB}\u{3B1}\u{3B9}\u{3CC}\u{3C4}\u{3B5}\u{3C1}\u{3B7}.`,
	rangeReversed: "Η ημερομηνία έναρξης πρέπει να είναι πριν από την ημερομηνία λήξης.",
	rangeUnderflow: (e) => `\u{397} \u{3C4}\u{3B9}\u{3BC}\u{3AE} \u{3C0}\u{3C1}\u{3AD}\u{3C0}\u{3B5}\u{3B9} \u{3BD}\u{3B1} \u{3B5}\u{3AF}\u{3BD}\u{3B1}\u{3B9} ${e.minValue} \u{3AE} \u{3BC}\u{3B5}\u{3C4}\u{3B1}\u{3B3}\u{3B5}\u{3BD}\u{3AD}\u{3C3}\u{3C4}\u{3B5}\u{3C1}\u{3B7}.`,
	unavailableDate: "Η επιλεγμένη ημερομηνία δεν είναι διαθέσιμη."
};
// node_modules/react-stately/dist/private/intl/datepicker/en-US.mjs
var Ko = {};
Ko = {
	rangeUnderflow: (e) => `Value must be ${e.minValue} or later.`,
	rangeOverflow: (e) => `Value must be ${e.maxValue} or earlier.`,
	rangeReversed: "Start date must be before end date.",
	unavailableDate: "Selected date unavailable."
};
// node_modules/react-stately/dist/private/intl/datepicker/es-ES.mjs
var qo = {};
qo = {
	rangeOverflow: (e) => `El valor debe ser ${e.maxValue} o anterior.`,
	rangeReversed: "La fecha de inicio debe ser anterior a la fecha de finalización.",
	rangeUnderflow: (e) => `El valor debe ser ${e.minValue} o posterior.`,
	unavailableDate: "Fecha seleccionada no disponible."
};
// node_modules/react-stately/dist/private/intl/datepicker/et-EE.mjs
var Jo = {};
Jo = {
	rangeOverflow: (e) => `V\xe4\xe4rtus peab olema ${e.maxValue} v\xf5i varasem.`,
	rangeReversed: "Alguskuupäev peab olema enne lõppkuupäeva.",
	rangeUnderflow: (e) => `V\xe4\xe4rtus peab olema ${e.minValue} v\xf5i hilisem.`,
	unavailableDate: "Valitud kuupäev pole saadaval."
};
// node_modules/react-stately/dist/private/intl/datepicker/fi-FI.mjs
var Yo = {};
Yo = {
	rangeOverflow: (e) => `Arvon on oltava ${e.maxValue} tai sit\xe4 aikaisempi.`,
	rangeReversed: "Aloituspäivän on oltava ennen lopetuspäivää.",
	rangeUnderflow: (e) => `Arvon on oltava ${e.minValue} tai sit\xe4 my\xf6h\xe4isempi.`,
	unavailableDate: "Valittu päivämäärä ei ole käytettävissä."
};
// node_modules/react-stately/dist/private/intl/datepicker/fr-FR.mjs
var Xo = {};
Xo = {
	rangeOverflow: (e) => `La valeur doit \xeatre ${e.maxValue} ou ant\xe9rieure.`,
	rangeReversed: "La date de début doit être antérieure à la date de fin.",
	rangeUnderflow: (e) => `La valeur doit \xeatre ${e.minValue} ou ult\xe9rieure.`,
	unavailableDate: "La date sélectionnée n’est pas disponible."
};
// node_modules/react-stately/dist/private/intl/datepicker/he-IL.mjs
var Zo = {};
Zo = {
	rangeOverflow: (e) => `\u{5D4}\u{5E2}\u{5E8}\u{5DA} \u{5D7}\u{5D9}\u{5D9}\u{5D1} \u{5DC}\u{5D4}\u{5D9}\u{5D5}\u{5EA} ${e.maxValue} \u{5D0}\u{5D5} \u{5DE}\u{5D5}\u{5E7}\u{5D3}\u{5DD} \u{5D9}\u{5D5}\u{5EA}\u{5E8}.`,
	rangeReversed: "תאריך ההתחלה חייב להיות לפני תאריך הסיום.",
	rangeUnderflow: (e) => `\u{5D4}\u{5E2}\u{5E8}\u{5DA} \u{5D7}\u{5D9}\u{5D9}\u{5D1} \u{5DC}\u{5D4}\u{5D9}\u{5D5}\u{5EA} ${e.minValue} \u{5D0}\u{5D5} \u{5DE}\u{5D0}\u{5D5}\u{5D7}\u{5E8} \u{5D9}\u{5D5}\u{5EA}\u{5E8}.`,
	unavailableDate: "התאריך הנבחר אינו זמין."
};
// node_modules/react-stately/dist/private/intl/datepicker/hr-HR.mjs
var Qo = {};
Qo = {
	rangeOverflow: (e) => `Vrijednost mora biti ${e.maxValue} ili ranije.`,
	rangeReversed: "Datum početka mora biti prije datuma završetka.",
	rangeUnderflow: (e) => `Vrijednost mora biti ${e.minValue} ili kasnije.`,
	unavailableDate: "Odabrani datum nije dostupan."
};
// node_modules/react-stately/dist/private/intl/datepicker/hu-HU.mjs
var $o = {};
$o = {
	rangeOverflow: (e) => `Az \xe9rt\xe9knek ${e.maxValue} vagy kor\xe1bbinak kell lennie.`,
	rangeReversed: "A kezdő dátumnak a befejező dátumnál korábbinak kell lennie.",
	rangeUnderflow: (e) => `Az \xe9rt\xe9knek ${e.minValue} vagy k\xe9s\u{151}bbinek kell lennie.`,
	unavailableDate: "A kiválasztott dátum nem érhető el."
};
// node_modules/react-stately/dist/private/intl/datepicker/it-IT.mjs
var es = {};
es = {
	rangeOverflow: (e) => `Il valore deve essere ${e.maxValue} o precedente.`,
	rangeReversed: "La data di inizio deve essere antecedente alla data di fine.",
	rangeUnderflow: (e) => `Il valore deve essere ${e.minValue} o successivo.`,
	unavailableDate: "Data selezionata non disponibile."
};
// node_modules/react-stately/dist/private/intl/datepicker/ja-JP.mjs
var ts = {};
ts = {
	rangeOverflow: (e) => `\u{5024}\u{306F} ${e.maxValue} \u{4EE5}\u{4E0B}\u{306B}\u{3059}\u{308B}\u{5FC5}\u{8981}\u{304C}\u{3042}\u{308A}\u{307E}\u{3059}\u{3002}`,
	rangeReversed: "開始日は終了日より前にする必要があります。",
	rangeUnderflow: (e) => `\u{5024}\u{306F} ${e.minValue} \u{4EE5}\u{4E0A}\u{306B}\u{3059}\u{308B}\u{5FC5}\u{8981}\u{304C}\u{3042}\u{308A}\u{307E}\u{3059}\u{3002}`,
	unavailableDate: "選択した日付は使用できません。"
};
// node_modules/react-stately/dist/private/intl/datepicker/ko-KR.mjs
var ns = {};
ns = {
	rangeOverflow: (e) => `\u{AC12}\u{C740} ${e.maxValue} \u{C774}\u{C804}\u{C774}\u{C5B4}\u{C57C} \u{D569}\u{B2C8}\u{B2E4}.`,
	rangeReversed: "시작일은 종료일 이전이어야 합니다.",
	rangeUnderflow: (e) => `\u{AC12}\u{C740} ${e.minValue} \u{C774}\u{D6C4}\u{C5EC}\u{C57C} \u{D569}\u{B2C8}\u{B2E4}.`,
	unavailableDate: "선택한 날짜를 사용할 수 없습니다."
};
// node_modules/react-stately/dist/private/intl/datepicker/lt-LT.mjs
var rs = {};
rs = {
	rangeOverflow: (e) => `Reik\u{161}m\u{117} turi b\u{16B}ti ${e.maxValue} arba ankstesn\u{117}.`,
	rangeReversed: "Pradžios data turi būti ankstesnė nei pabaigos data.",
	rangeUnderflow: (e) => `Reik\u{161}m\u{117} turi b\u{16B}ti ${e.minValue} arba naujesn\u{117}.`,
	unavailableDate: "Pasirinkta data nepasiekiama."
};
// node_modules/react-stately/dist/private/intl/datepicker/lv-LV.mjs
var is = {};
is = {
	rangeOverflow: (e) => `V\u{113}rt\u{12B}bai ir j\u{101}b\u{16B}t ${e.maxValue} vai agr\u{101}kai.`,
	rangeReversed: "Sākuma datumam ir jābūt pirms beigu datuma.",
	rangeUnderflow: (e) => `V\u{113}rt\u{12B}bai ir j\u{101}b\u{16B}t ${e.minValue} vai v\u{113}l\u{101}kai.`,
	unavailableDate: "Atlasītais datums nav pieejams."
};
// node_modules/react-stately/dist/private/intl/datepicker/nb-NO.mjs
var as = {};
as = {
	rangeOverflow: (e) => `Verdien m\xe5 v\xe6re ${e.maxValue} eller tidligere.`,
	rangeReversed: "Startdatoen må være før sluttdatoen.",
	rangeUnderflow: (e) => `Verdien m\xe5 v\xe6re ${e.minValue} eller senere.`,
	unavailableDate: "Valgt dato utilgjengelig."
};
// node_modules/react-stately/dist/private/intl/datepicker/nl-NL.mjs
var os = {};
os = {
	rangeOverflow: (e) => `Waarde moet ${e.maxValue} of eerder zijn.`,
	rangeReversed: "De startdatum moet voor de einddatum liggen.",
	rangeUnderflow: (e) => `Waarde moet ${e.minValue} of later zijn.`,
	unavailableDate: "Geselecteerde datum niet beschikbaar."
};
// node_modules/react-stately/dist/private/intl/datepicker/pl-PL.mjs
var ss = {};
ss = {
	rangeOverflow: (e) => `Warto\u{15B}\u{107} musi mie\u{107} warto\u{15B}\u{107} ${e.maxValue} lub wcze\u{15B}niejsz\u{105}.`,
	rangeReversed: "Data rozpoczęcia musi być wcześniejsza niż data zakończenia.",
	rangeUnderflow: (e) => `Warto\u{15B}\u{107} musi mie\u{107} warto\u{15B}\u{107} ${e.minValue} lub p\xf3\u{17A}niejsz\u{105}.`,
	unavailableDate: "Wybrana data jest niedostępna."
};
// node_modules/react-stately/dist/private/intl/datepicker/pt-BR.mjs
var cs = {};
cs = {
	rangeOverflow: (e) => `O valor deve ser ${e.maxValue} ou anterior.`,
	rangeReversed: "A data inicial deve ser anterior à data final.",
	rangeUnderflow: (e) => `O valor deve ser ${e.minValue} ou posterior.`,
	unavailableDate: "Data selecionada indisponível."
};
// node_modules/react-stately/dist/private/intl/datepicker/pt-PT.mjs
var ls = {};
ls = {
	rangeOverflow: (e) => `O valor tem de ser ${e.maxValue} ou anterior.`,
	rangeReversed: "A data de início deve ser anterior à data de fim.",
	rangeUnderflow: (e) => `O valor tem de ser ${e.minValue} ou posterior.`,
	unavailableDate: "Data selecionada indisponível."
};
// node_modules/react-stately/dist/private/intl/datepicker/ro-RO.mjs
var us = {};
us = {
	rangeOverflow: (e) => `Valoarea trebuie s\u{103} fie ${e.maxValue} sau anterioar\u{103}.`,
	rangeReversed: "Data de început trebuie să fie anterioară datei de sfârșit.",
	rangeUnderflow: (e) => `Valoarea trebuie s\u{103} fie ${e.minValue} sau ulterioar\u{103}.`,
	unavailableDate: "Data selectată nu este disponibilă."
};
// node_modules/react-stately/dist/private/intl/datepicker/ru-RU.mjs
var ds = {};
ds = {
	rangeOverflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{438}\u{435} \u{434}\u{43E}\u{43B}\u{436}\u{43D}\u{43E} \u{431}\u{44B}\u{442}\u{44C} \u{43D}\u{435} \u{43F}\u{43E}\u{437}\u{436}\u{435} ${e.maxValue}.`,
	rangeReversed: "Дата начала должна предшествовать дате окончания.",
	rangeUnderflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{438}\u{435} \u{434}\u{43E}\u{43B}\u{436}\u{43D}\u{43E} \u{431}\u{44B}\u{442}\u{44C} \u{43D}\u{435} \u{440}\u{430}\u{43D}\u{44C}\u{448}\u{435} ${e.minValue}.`,
	unavailableDate: "Выбранная дата недоступна."
};
// node_modules/react-stately/dist/private/intl/datepicker/sk-SK.mjs
var fs = {};
fs = {
	rangeOverflow: (e) => `Hodnota mus\xed by\u{165} ${e.maxValue} alebo skor\u{161}ia.`,
	rangeReversed: "Dátum začiatku musí byť skorší ako dátum konca.",
	rangeUnderflow: (e) => `Hodnota mus\xed by\u{165} ${e.minValue} alebo neskor\u{161}ia.`,
	unavailableDate: "Vybratý dátum je nedostupný."
};
// node_modules/react-stately/dist/private/intl/datepicker/sl-SI.mjs
var ps = {};
ps = {
	rangeOverflow: (e) => `Vrednost mora biti ${e.maxValue} ali starej\u{161}a.`,
	rangeReversed: "Začetni datum mora biti pred končnim datumom.",
	rangeUnderflow: (e) => `Vrednost mora biti ${e.minValue} ali novej\u{161}a.`,
	unavailableDate: "Izbrani datum ni na voljo."
};
// node_modules/react-stately/dist/private/intl/datepicker/sr-SP.mjs
var ms = {};
ms = {
	rangeOverflow: (e) => `Vrednost mora da bude ${e.maxValue} ili starija.`,
	rangeReversed: "Datum početka mora biti pre datuma završetka.",
	rangeUnderflow: (e) => `Vrednost mora da bude ${e.minValue} ili novija.`,
	unavailableDate: "Izabrani datum nije dostupan."
};
// node_modules/react-stately/dist/private/intl/datepicker/sv-SE.mjs
var hs = {};
hs = {
	rangeOverflow: (e) => `V\xe4rdet m\xe5ste vara ${e.maxValue} eller tidigare.`,
	rangeReversed: "Startdatumet måste vara före slutdatumet.",
	rangeUnderflow: (e) => `V\xe4rdet m\xe5ste vara ${e.minValue} eller senare.`,
	unavailableDate: "Det valda datumet är inte tillgängligt."
};
// node_modules/react-stately/dist/private/intl/datepicker/tr-TR.mjs
var gs = {};
gs = {
	rangeOverflow: (e) => `De\u{11F}er, ${e.maxValue} veya \xf6ncesi olmal\u{131}d\u{131}r.`,
	rangeReversed: "Başlangıç tarihi bitiş tarihinden önce olmalıdır.",
	rangeUnderflow: (e) => `De\u{11F}er, ${e.minValue} veya sonras\u{131} olmal\u{131}d\u{131}r.`,
	unavailableDate: "Seçilen tarih kullanılamıyor."
};
// node_modules/react-stately/dist/private/intl/datepicker/uk-UA.mjs
var _s = {};
_s = {
	rangeOverflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{43D}\u{44F} \u{43C}\u{430}\u{454} \u{431}\u{443}\u{442}\u{438} \u{43D}\u{435} \u{43F}\u{456}\u{437}\u{43D}\u{456}\u{448}\u{435} ${e.maxValue}.`,
	rangeReversed: "Дата початку має передувати даті завершення.",
	rangeUnderflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{43D}\u{44F} \u{43C}\u{430}\u{454} \u{431}\u{443}\u{442}\u{438} \u{43D}\u{435} \u{440}\u{430}\u{43D}\u{456}\u{448}\u{435} ${e.minValue}.`,
	unavailableDate: "Вибрана дата недоступна."
};
// node_modules/react-stately/dist/private/intl/datepicker/zh-CN.mjs
var vs = {};
vs = {
	rangeOverflow: (e) => `\u{503C}\u{5FC5}\u{987B}\u{662F} ${e.maxValue} \u{6216}\u{66F4}\u{65E9}\u{65E5}\u{671F}\u{3002}`,
	rangeReversed: "开始日期必须早于结束日期。",
	rangeUnderflow: (e) => `\u{503C}\u{5FC5}\u{987B}\u{662F} ${e.minValue} \u{6216}\u{66F4}\u{665A}\u{65E5}\u{671F}\u{3002}`,
	unavailableDate: "所选日期不可用。"
};
// node_modules/react-stately/dist/private/intl/datepicker/zh-TW.mjs
var ys = {};
ys = {
	rangeOverflow: (e) => `\u{503C}\u{5FC5}\u{9808}\u{662F} ${e.maxValue} \u{6216}\u{66F4}\u{65E9}\u{3002}`,
	rangeReversed: "開始日期必須在結束日期之前。",
	rangeUnderflow: (e) => `\u{503C}\u{5FC5}\u{9808}\u{662F} ${e.minValue} \u{6216}\u{66F4}\u{665A}\u{3002}`,
	unavailableDate: "所選日期無法使用。"
};
// node_modules/react-stately/dist/private/datepicker/intlStrings.mjs
var bs = {};
bs = {
	"ar-AE": Bo,
	"bg-BG": Vo,
	"cs-CZ": Ho,
	"da-DK": Uo,
	"de-DE": Wo,
	"el-GR": Go,
	"en-US": Ko,
	"es-ES": qo,
	"et-EE": Jo,
	"fi-FI": Yo,
	"fr-FR": Xo,
	"he-IL": Zo,
	"hr-HR": Qo,
	"hu-HU": $o,
	"it-IT": es,
	"ja-JP": ts,
	"ko-KR": ns,
	"lt-LT": rs,
	"lv-LV": is,
	"nb-NO": as,
	"nl-NL": os,
	"pl-PL": ss,
	"pt-BR": cs,
	"pt-PT": ls,
	"ro-RO": us,
	"ru-RU": ds,
	"sk-SK": fs,
	"sl-SI": ps,
	"sr-SP": ms,
	"sv-SE": hs,
	"tr-TR": gs,
	"uk-UA": _s,
	"zh-CN": vs,
	"zh-TW": ys
};
// node_modules/react-stately/dist/private/datepicker/utils.mjs
function xs(e) {
	return e && e.__esModule ? e.default : e;
}
var Ss = new M(xs(bs));
function Cs() {
	let e = typeof navigator < "u" && (navigator.language || navigator.userLanguage) || "en-US";
	try {
		Intl.DateTimeFormat.supportedLocalesOf([e]);
	} catch {
		e = "en-US";
	}
	return e;
}
function ws(e, t, n, i, a) {
	let o = e != null && n != null && e.compare(n) > 0, s = e != null && t != null && e.compare(t) < 0, c = e != null && i?.(e) || !1, l = o || s || c, u = [];
	if (l) {
		let e = Cs(), i = M.getGlobalDictionaryForPackage("@react-stately/datepicker") || Ss, l = new ve(e, i), d = new r(e, Ds({}, a)), f = d.resolvedOptions().timeZone;
		s && t != null && u.push(l.format("rangeUnderflow", { minValue: d.format(t.toDate(f)) })), o && n != null && u.push(l.format("rangeOverflow", { maxValue: d.format(n.toDate(f)) })), c && u.push(l.format("unavailableDate"));
	}
	return {
		isInvalid: l,
		validationErrors: u,
		validationDetails: {
			badInput: c,
			customError: !1,
			patternMismatch: !1,
			rangeOverflow: o,
			rangeUnderflow: s,
			stepMismatch: !1,
			tooLong: !1,
			tooShort: !1,
			typeMismatch: !1,
			valueMissing: !1,
			valid: !l
		}
	};
}
var Ts = {
	year: "numeric",
	month: "numeric",
	day: "numeric",
	hour: "numeric",
	minute: "2-digit",
	second: "2-digit"
}, Es = {
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit"
};
function Ds(e, t) {
	e = {
		...t.shouldForceLeadingZeros ? Es : Ts,
		...e
	};
	let n = t.granularity || "minute", r = Object.keys(e), i = r.indexOf(t.maxGranularity ?? "year");
	i < 0 && (i = 0);
	let a = r.indexOf(n);
	if (a < 0 && (a = 2), i > a) throw Error("maxGranularity must be greater than granularity");
	let o = r.slice(i, a + 1).reduce((t, n) => (t[n] = e[n], t), {});
	return t.hourCycle != null && (o.hour12 = t.hourCycle === 12), o.timeZone = t.timeZone || "UTC", (n === "hour" || n === "minute" || n === "second") && t.timeZone && !t.hideTimeZone && (o.timeZoneName = "short"), t.showEra && i === 0 && (o.era = "short"), o;
}
function Os(e, t) {
	if (e === null) return null;
	if (e) return De(e, t);
}
function ks(e, t, n, r) {
	if (e) return Os(e, n);
	let i = De(me(r ?? he()).set({
		hour: 0,
		minute: 0,
		second: 0,
		millisecond: 0
	}), n);
	return t === "year" || t === "month" || t === "day" ? Te(i) : r ? i : Ee(i);
}
function As(e, t) {
	let n = e && "timeZone" in e ? e.timeZone : void 0, r = e && "minute" in e ? "minute" : "day";
	if (e && t && !(t in e)) throw Error("Invalid granularity " + t + " for value " + e.toString());
	let [i, a] = (0, Z.useState)([r, n]);
	e && (i[0] !== r || i[1] !== n) && a([r, n]), t ||= e ? r : i[0];
	let o = e ? n : i[1];
	return [t, o];
}
// node_modules/react-stately/dist/private/datepicker/placeholders.mjs
var js = new M({
	ach: {
		year: "mwaka",
		month: "dwe",
		day: "nino"
	},
	af: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	am: {
		year: "ዓዓዓዓ",
		month: "ሚሜ",
		day: "ቀቀ"
	},
	an: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	ar: {
		year: "سنة",
		month: "شهر",
		day: "يوم"
	},
	ast: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	az: {
		year: "iiii",
		month: "aa",
		day: "gg"
	},
	be: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	bg: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	bn: {
		year: "yyyy",
		month: "মিমি",
		day: "dd"
	},
	br: {
		year: "bbbb",
		month: "mm",
		day: "dd"
	},
	bs: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	ca: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	cak: {
		year: "jjjj",
		month: "ii",
		day: "q'q'"
	},
	ckb: {
		year: "ساڵ",
		month: "مانگ",
		day: "ڕۆژ"
	},
	cs: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	cy: {
		year: "bbbb",
		month: "mm",
		day: "dd"
	},
	da: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	de: {
		year: "jjjj",
		month: "mm",
		day: "tt"
	},
	dsb: {
		year: "llll",
		month: "mm",
		day: "źź"
	},
	el: {
		year: "εεεε",
		month: "μμ",
		day: "ηη"
	},
	en: {
		year: "yyyy",
		month: "mm",
		day: "dd"
	},
	eo: {
		year: "jjjj",
		month: "mm",
		day: "tt"
	},
	es: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	et: {
		year: "aaaa",
		month: "kk",
		day: "pp"
	},
	eu: {
		year: "uuuu",
		month: "hh",
		day: "ee"
	},
	fa: {
		year: "سال",
		month: "ماه",
		day: "روز"
	},
	ff: {
		year: "hhhh",
		month: "ll",
		day: "ññ"
	},
	fi: {
		year: "vvvv",
		month: "kk",
		day: "pp"
	},
	fr: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	fy: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	ga: {
		year: "bbbb",
		month: "mm",
		day: "ll"
	},
	gd: {
		year: "bbbb",
		month: "mm",
		day: "ll"
	},
	gl: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	he: {
		year: "שנה",
		month: "חודש",
		day: "יום"
	},
	hr: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	hsb: {
		year: "llll",
		month: "mm",
		day: "dd"
	},
	hu: {
		year: "éééé",
		month: "hh",
		day: "nn"
	},
	ia: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	id: {
		year: "tttt",
		month: "bb",
		day: "hh"
	},
	is: {
		year: "áááá",
		month: "mm",
		day: "dd"
	},
	it: {
		year: "aaaa",
		month: "mm",
		day: "gg"
	},
	ja: {
		year: "年",
		month: "月",
		day: "日"
	},
	ka: {
		year: "წწწწ",
		month: "თთ",
		day: "რრ"
	},
	kk: {
		year: "жжжж",
		month: "аа",
		day: "кк"
	},
	kn: {
		year: "ವವವವ",
		month: "ಮಿಮೀ",
		day: "ದಿದಿ"
	},
	ko: {
		year: "연도",
		month: "월",
		day: "일"
	},
	lb: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	lo: {
		year: "ປປປປ",
		month: "ດດ",
		day: "ວວ"
	},
	lt: {
		year: "mmmm",
		month: "mm",
		day: "dd"
	},
	lv: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	meh: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	ml: {
		year: "വർഷം",
		month: "മാസം",
		day: "തീയതി"
	},
	ms: {
		year: "tttt",
		month: "mm",
		day: "hh"
	},
	nb: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	nl: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	nn: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	no: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	oc: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	pl: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	pt: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	rm: {
		year: "oooo",
		month: "mm",
		day: "dd"
	},
	ro: {
		year: "aaaa",
		month: "ll",
		day: "zz"
	},
	ru: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	sc: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	scn: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	sk: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	sl: {
		year: "llll",
		month: "mm",
		day: "dd"
	},
	sr: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	"sr-Latn": {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	sv: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	szl: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	tg: {
		year: "сссс",
		month: "мм",
		day: "рр"
	},
	th: {
		year: "ปปปป",
		month: "ดด",
		day: "วว"
	},
	tr: {
		year: "yyyy",
		month: "aa",
		day: "gg"
	},
	uk: {
		year: "рррр",
		month: "мм",
		day: "дд"
	},
	"zh-CN": {
		year: "年",
		month: "月",
		day: "日"
	},
	"zh-TW": {
		year: "年",
		month: "月",
		day: "日"
	}
}, "en");
function Ms(e, t, n) {
	return e === "era" || e === "dayPeriod" ? t : e === "year" || e === "month" || e === "day" ? js.getStringForLocale(e, n) : "––";
}
// node_modules/react-stately/dist/private/datepicker/IncompleteDate.mjs
var Ns = class e {
	constructor(e, t, n) {
		if (this.era = n?.era ?? null, this.calendar = e, this.year = n?.year ?? null, this.month = n?.month ?? null, this.day = n?.day ?? null, this.hour = n?.hour ?? null, this.hourCycle = t, this.dayPeriod = null, this.minute = n?.minute ?? null, this.second = n?.second ?? null, this.millisecond = n?.millisecond ?? null, this.offset = "offset" in (n ?? {}) ? n.offset : null, this.hour != null) {
			let [e, n] = Fs(this.hour, t);
			this.dayPeriod = e, this.hour = n;
		}
	}
	copy() {
		let t = new e(this.calendar, this.hourCycle);
		return t.era = this.era, t.year = this.year, t.month = this.month, t.day = this.day, t.hour = this.hour, t.dayPeriod = this.dayPeriod, t.minute = this.minute, t.second = this.second, t.millisecond = this.millisecond, t.offset = this.offset, t;
	}
	isComplete(e) {
		return e.every((e) => this[e] != null);
	}
	validate(e, t) {
		return t.every((t) => {
			if ((t === "hour" || t === "dayPeriod") && "hour" in e) {
				let [t, n] = Fs(e.hour, this.hourCycle);
				return this.dayPeriod === t && this.hour === n;
			}
			return this[t] === e[t];
		});
	}
	isCleared(e) {
		return e.every((e) => this[e] === null);
	}
	set(e, t, n) {
		let r = this.copy();
		return r[e] = t, e === "hour" && r.dayPeriod == null && "hour" in n && (r.dayPeriod = Fs(n.hour, this.hourCycle)[0]), e === "year" && r.era == null && (r.era = n.era), e !== "second" && e !== "literal" && e !== "timeZoneName" && (r.offset = null), r;
	}
	clear(e) {
		let t = this.copy();
		return t[e] = null, e === "year" && (t.era = null), t.offset = null, t;
	}
	cycle(e, t, n, r) {
		let i = this.copy();
		if (i[e] == null && e !== "dayPeriod" && e !== "era") {
			if (e === "hour" && "hour" in n) {
				let [e, t] = Fs(n.hour, this.hourCycle);
				i.dayPeriod = e, i.hour = t;
			} else i[e] = n[e];
			return e === "year" && i.era == null && (i.era = n.era), i;
		}
		switch (e) {
			case "era": {
				let e = this.calendar.getEras(), n = e.indexOf(i.era);
				n = Ps(n, t, 0, e.length - 1), i.era = e[n];
				break;
			}
			case "year": {
				let r = new d(this.calendar, this.era ?? n.era, this.year ?? n.year, this.month ?? 1, this.day ?? 1);
				r = r.cycle(e, t, { round: e === "year" }), i.era = r.era, i.year = r.year;
				break;
			}
			case "month":
				i.month = Ps(i.month ?? 1, t, 1, this.calendar.getMaximumMonthsInYear());
				break;
			case "day":
				i.day = Ps(i.day ?? 1, t, 1, this.calendar.getMaximumDaysInMonth());
				break;
			case "hour": {
				let e = r.some((e) => [
					"year",
					"month",
					"day"
				].includes(e));
				if ("timeZone" in n && (!e || i.year != null && i.month != null && i.day != null)) {
					let e = this.toValue(n);
					e = e.cycle("hour", t, {
						hourCycle: this.hourCycle === "h12" ? 12 : 24,
						round: !1
					});
					let [r, a] = Fs(e.hour, this.hourCycle);
					i.hour = a, i.dayPeriod = r, i.offset = e.offset;
				} else {
					let e = i.hour ?? 0, r = this.getSegmentLimits("hour");
					i.hour = Ps(e, t, r.minValue, r.maxValue), i.dayPeriod == null && "hour" in n && (i.dayPeriod = Fs(n.hour, this.hourCycle)[0]);
				}
				break;
			}
			case "dayPeriod":
				i.dayPeriod = Ps(i.dayPeriod ?? 0, t, 0, 1);
				break;
			case "minute":
				i.minute = Ps(i.minute ?? 0, t, 0, 59, !0);
				break;
			case "second": i.second = Ps(i.second ?? 0, t, 0, 59, !0);
		}
		return i;
	}
	toValue(e) {
		if ("hour" in e) {
			let t = this.hour;
			t == null ? (this.hourCycle === "h12" || this.hourCycle === "h11") && (t = this.dayPeriod === 1 ? 12 : 0) : t = Is(t, this.dayPeriod ?? 0, this.hourCycle);
			let n = e.set({
				era: this.era ?? e.era,
				year: this.year ?? e.year,
				month: this.month ?? e.month,
				day: this.day ?? e.day,
				hour: t ?? e.hour,
				minute: this.minute ?? e.minute,
				second: this.second ?? e.second,
				millisecond: this.millisecond ?? e.millisecond
			});
			return "offset" in n && this.offset != null && n.offset !== this.offset && (n = n.add({ milliseconds: n.offset - this.offset })), n;
		}
		return e.set({
			era: this.era ?? e.era,
			year: this.year ?? e.year,
			month: this.month ?? e.month,
			day: this.day ?? e.day
		});
	}
	getSegmentLimits(e) {
		switch (e) {
			case "era": {
				let e = this.calendar.getEras();
				return {
					value: this.era == null ? e.length - 1 : e.indexOf(this.era),
					minValue: 0,
					maxValue: e.length - 1
				};
			}
			case "year": return {
				value: this.year,
				minValue: 1,
				maxValue: 9999
			};
			case "month": return {
				value: this.month,
				minValue: 1,
				maxValue: this.calendar.getMaximumMonthsInYear()
			};
			case "day": return {
				value: this.day,
				minValue: 1,
				maxValue: this.calendar.getMaximumDaysInMonth()
			};
			case "dayPeriod": return {
				value: this.dayPeriod,
				minValue: 0,
				maxValue: 1
			};
			case "hour": {
				let e = 0, t = 23;
				return this.hourCycle === "h12" ? (e = 1, t = 12) : this.hourCycle === "h11" && (e = 0, t = 11), {
					value: this.hour,
					minValue: e,
					maxValue: t
				};
			}
			case "minute": return {
				value: this.minute,
				minValue: 0,
				maxValue: 59
			};
			case "second": return {
				value: this.second,
				minValue: 0,
				maxValue: 59
			};
		}
	}
};
function Ps(e, t, n, r, i = !1) {
	if (i) {
		e += Math.sign(t), e < n && (e = r);
		let i = Math.abs(t);
		e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i, e > r && (e = n);
	} else e += t, e < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function Fs(e, t) {
	let n = +(e >= 12);
	switch (t) {
		case "h11":
			e >= 12 && (e -= 12);
			break;
		case "h12":
			e === 0 ? e = 12 : e > 12 && (e -= 12);
			break;
		case "h23":
			n = null;
			break;
		case "h24": e += 1, n = null;
	}
	return [n, e];
}
function Is(e, t, n) {
	switch (n) {
		case "h11":
			t === 1 && (e += 12);
			break;
		case "h12":
			e === 12 && (e = 0), t === 1 && (e += 12);
			break;
		case "h24": --e;
	}
	return e;
}
// node_modules/react-stately/dist/private/datepicker/useDateFieldState.mjs
var Ls = {
	year: !0,
	month: !0,
	day: !0,
	hour: !0,
	minute: !0,
	second: !0,
	dayPeriod: !0,
	era: !0
}, Rs = {
	year: 5,
	month: 2,
	day: 7,
	hour: 2,
	minute: 15,
	second: 15
}, zs = {
	dayperiod: "dayPeriod",
	relatedYear: "year",
	yearName: "literal",
	unknown: "literal"
};
function Bs(e) {
	let { locale: t, createCalendar: n, hideTimeZone: i, isDisabled: a = !1, isReadOnly: o = !1, isRequired: s = !1, minValue: c, maxValue: l, isDateUnavailable: u } = e, d = e.value || e.defaultValue || e.placeholderValue || null, [f, p] = As(d, e.granularity), m = p || "UTC";
	if (d && !(f in d)) throw Error("Invalid granularity " + f + " for value " + d.toString());
	let [h, g] = (0, Z.useMemo)(() => {
		let i = new r(t, {
			dateStyle: "short",
			timeStyle: "short",
			hour12: e.hourCycle == null ? void 0 : e.hourCycle === 12
		}).resolvedOptions();
		return [n(i.calendar), i.hourCycle];
	}, [
		t,
		e.hourCycle,
		n
	]), [_, v] = x(e.value, e.defaultValue ?? null, e.onChange), [y] = (0, Z.useState)(_), b = (0, Z.useMemo)(() => Os(_, h) ?? null, [_, h]), [S, C] = (0, Z.useState)(() => new Ns(h, g, b)), ee = h.identifier === "gregory" && S.era === "BC", w = (0, Z.useMemo)(() => ({
		granularity: f,
		maxGranularity: e.maxGranularity ?? "year",
		timeZone: p,
		hideTimeZone: i,
		hourCycle: e.hourCycle,
		showEra: ee,
		shouldForceLeadingZeros: e.shouldForceLeadingZeros
	}), [
		e.maxGranularity,
		f,
		e.hourCycle,
		e.shouldForceLeadingZeros,
		p,
		i,
		ee
	]), T = (0, Z.useMemo)(() => Ds({}, w), [w]), E = (0, Z.useMemo)(() => new r(t, T), [t, T]), D = (0, Z.useMemo)(() => E.resolvedOptions(), [E]), O = (0, Z.useMemo)(() => ks(e.placeholderValue, f, h, p), [
		e.placeholderValue,
		f,
		h,
		p
	]), te = (0, Z.useMemo)(() => {
		let t = g === "h11" || g === "h12", n = [
			"era",
			"year",
			"month",
			"day",
			"hour",
			...t ? ["dayPeriod"] : [],
			"minute",
			"second"
		], r = n.indexOf(e.maxGranularity || "era"), i = n.indexOf(f === "hour" && t ? "dayPeriod" : f);
		return n.slice(r, i + 1);
	}, [
		e.maxGranularity,
		f,
		g
	]), [ne, re] = (0, Z.useState)(b), [ie, k] = (0, Z.useState)(h), [ae, A] = (0, Z.useState)(g);
	b === ne && g === ae && _e(h, ie) || (S = new Ns(h, g, b), re(b), k(h), A(g), C(S));
	let oe = (t) => {
		if (!(e.isDisabled || e.isReadOnly)) {
			if (t == null || t instanceof Ns && t.isCleared(te)) C(new Ns(h, g, b)), v(null);
			else if (!(t instanceof Ns)) t = De(t, d?.calendar || new pe()), C(new Ns(h, g, b)), v(t);
			else {
				if (t.isComplete(te)) {
					let e = t.toValue(b ?? O);
					if (t.validate(e, te)) {
						let t = De(e, d?.calendar || new pe());
						if (!_ || t.compare(_) !== 0) {
							C(new Ns(h, g, b)), v(t);
							return;
						}
					}
				}
				C(t);
			}
		}
	}, se = (0, Z.useMemo)(() => S.toValue(b ?? O).toDate(m), [
		S,
		m,
		b,
		O
	]), ce = (0, Z.useMemo)(() => Vs(se, S, E, D, h, t, f), [
		se,
		E,
		D,
		S,
		h,
		t,
		f
	]), le = (e, t) => {
		oe(S.cycle(e, t, O, te));
	}, ue = (0, Z.useMemo)(() => ws(_, c, l, u, w), [
		_,
		c,
		l,
		u,
		w
	]), j = Le({
		...e,
		value: _,
		builtinValidation: ue
	}), de = j.displayValidation.isInvalid, fe = e.validationState || (de ? "invalid" : null);
	return {
		...j,
		value: b,
		defaultValue: e.defaultValue ?? y,
		dateValue: se,
		calendar: h,
		setValue: oe,
		segments: ce,
		dateFormatter: E,
		validationState: fe,
		isInvalid: de,
		granularity: f,
		maxGranularity: e.maxGranularity ?? "year",
		isDisabled: a,
		isReadOnly: o,
		isRequired: s,
		increment(e) {
			le(e, 1);
		},
		decrement(e) {
			le(e, -1);
		},
		incrementPage(e) {
			le(e, Rs[e] || 1);
		},
		decrementPage(e) {
			le(e, -(Rs[e] || 1));
		},
		incrementToMax(e) {
			let t = e === "hour" && g === "h12" ? 11 : S.getSegmentLimits(e).maxValue;
			oe(S.set(e, t, O));
		},
		decrementToMin(e) {
			let t = e === "hour" && g === "h12" ? 12 : S.getSegmentLimits(e).minValue;
			oe(S.set(e, t, O));
		},
		setSegment(e, t) {
			oe(S.set(e, t, O));
		},
		confirmPlaceholder() {
			if (!(e.isDisabled || e.isReadOnly) && S.isComplete(te)) {
				let e = S.toValue(b ?? O), t = De(e, d?.calendar || new pe());
				_ && t.compare(_) === 0 || v(t), C(new Ns(h, g, b));
			}
		},
		clearSegment(e) {
			let t = S;
			e !== "timeZoneName" && e !== "literal" && (t = S.clear(e)), oe(t);
		},
		formatValue(e) {
			if (!b) return "";
			let n = Ds(e, w);
			return new r(t, n).format(se);
		},
		getDateFormatter(e, t) {
			let n = Ds({}, {
				...w,
				...t
			});
			return new r(e, n);
		}
	};
}
function Vs(e, t, n, r, i, o, s) {
	let c = [
		"hour",
		"minute",
		"second"
	], l = n.formatToParts(e), u = new a(o, { useGrouping: !1 }), d = new a(o, {
		useGrouping: !1,
		minimumIntegerDigits: 2
	});
	for (let e of l) if (e.type === "year" || e.type === "month" || e.type === "day" || e.type === "hour") {
		let n = t[e.type] ?? 0;
		e.value = r[e.type] === "2-digit" ? d.format(n) : u.format(n);
	}
	let f = [];
	for (let e of l) {
		let n = zs[e.type] || e.type, r = Ls[n];
		n === "era" && i.getEras().length === 1 && (r = !1);
		let a = Ls[n] && t[e.type] == null, l = Ls[n] ? Ms(n, e.value, o) : null, u = {
			type: n,
			text: a ? l : e.value,
			...t.getSegmentLimits(n),
			isPlaceholder: a,
			placeholder: l,
			isEditable: r
		};
		n === "hour" ? (f.push({
			type: "literal",
			text: "⁦",
			isPlaceholder: !1,
			placeholder: "",
			isEditable: !1
		}), f.push(u), n === s && f.push({
			type: "literal",
			text: "⁩",
			isPlaceholder: !1,
			placeholder: "",
			isEditable: !1
		})) : c.includes(n) && n === s ? (f.push(u), f.push({
			type: "literal",
			text: "⁩",
			isPlaceholder: !1,
			placeholder: "",
			isEditable: !1
		})) : f.push(u);
	}
	return f;
}
// node_modules/react-stately/dist/private/datepicker/useTimeFieldState.mjs
function Hs(e) {
	let { placeholderValue: t = new u(), minValue: n, maxValue: r, defaultValue: i, granularity: a, validate: o } = e, [s, c] = x(e.value, i ?? null, e.onChange), l = s || t, d = l && "day" in l ? l : void 0, f = i && "timeZone" in i ? i.timeZone : void 0, p = (0, Z.useMemo)(() => {
		let e = l && "timeZone" in l ? l.timeZone : void 0;
		return (e || f) && t ? we(Us(t), e || f) : Us(t);
	}, [
		t,
		l,
		f
	]), m = (0, Z.useMemo)(() => Us(n, d), [n, d]), h = (0, Z.useMemo)(() => Us(r, d), [r, d]), g = (0, Z.useMemo)(() => s && "day" in s ? Oe(s) : s, [s]), _ = (0, Z.useMemo)(() => s == null ? null : Us(s), [s]), v = (0, Z.useMemo)(() => i == null ? null : Us(i), [i]), y = (e) => {
		c(d || f ? e : e && Oe(e));
	};
	return {
		...Bs({
			...e,
			value: _,
			defaultValue: v,
			minValue: m,
			maxValue: h,
			onChange: y,
			granularity: a || "minute",
			maxGranularity: "hour",
			placeholderValue: p ?? void 0,
			createCalendar: () => new pe(),
			validate: (0, Z.useCallback)(() => o?.(s), [o, s])
		}),
		timeValue: g
	};
}
function Us(e, t = ge(he())) {
	return e ? "day" in e ? e : Ee(t, e) : null;
}
// node_modules/react-aria-components/dist/private/DateField.mjs
var Ws = /*#__PURE__*/ (0, Z.createContext)(null), Gs = /*#__PURE__*/ (0, Z.createContext)(null), Ks = /*#__PURE__*/ (0, Z.createContext)(null), qs = /*#__PURE__*/ (0, Z.createContext)(null), Js = /*#__PURE__*/ (0, Z.forwardRef)(function(e, t) {
	[e, t] = ie(e, t, Gs);
	let { validationBehavior: n } = se(xe) || {}, r = e.validationBehavior ?? n ?? "native", { locale: i } = m(), a = Hs({
		...e,
		locale: i,
		validationBehavior: r
	}), s = (0, Z.useRef)(null), [c, l] = ae(!e["aria-label"] && !e["aria-labelledby"]), u = (0, Z.useRef)(null), { labelProps: d, fieldProps: f, inputProps: p, descriptionProps: h, errorMessageProps: g, ..._ } = Po({
		...oe(e),
		label: l,
		inputRef: u,
		validationBehavior: r
	}, a, s), v = k({
		...e,
		values: {
			state: a,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled,
			isReadOnly: a.isReadOnly,
			isRequired: e.isRequired || !1
		},
		defaultClassName: "react-aria-TimeField"
	}), y = fe(e, { global: !0 });
	return delete y.id, /*#__PURE__*/ Z.createElement(re, { values: [
		[qs, a],
		[b, {
			...f,
			ref: s,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled
		}],
		[S, {
			...p,
			ref: u
		}],
		[ee, {
			...d,
			ref: c,
			elementType: "span"
		}],
		[Fe, { slots: {
			description: h,
			errorMessage: g
		} }],
		[o, _]
	] }, /*#__PURE__*/ Z.createElement(A.div, {
		...y,
		...v,
		ref: t,
		slot: e.slot || void 0,
		"data-invalid": a.isInvalid || void 0,
		"data-disabled": a.isDisabled || void 0,
		"data-readonly": a.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}));
}), Ys = /*#__PURE__*/ (0, Z.forwardRef)(function(e, t) {
	let n = (0, Z.useContext)(Ks), r = (0, Z.useContext)(qs);
	return n || r ? /*#__PURE__*/ Z.createElement(Zs, {
		...e,
		ref: t
	}) : /*#__PURE__*/ Z.createElement(Xs, {
		...e,
		ref: t
	});
}), Xs = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	let [n, r] = ie({ slot: e.slot }, t, Ws), { locale: i } = m(), a = Bs({
		...n,
		locale: i,
		createCalendar: j
	}), o = (0, Z.useRef)(null), { fieldProps: s, inputProps: c } = No({
		...n,
		inputRef: o
	}, a, r);
	return /*#__PURE__*/ Z.createElement(re, { values: [
		[Ks, a],
		[S, {
			...c,
			ref: o
		}],
		[b, {
			...s,
			ref: r,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled
		}]
	] }, /*#__PURE__*/ Z.createElement(Zs, e));
}), Zs = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	let { className: n, children: r } = e, i = (0, Z.useContext)(Ks), a = (0, Z.useContext)(qs), o = i ?? a;
	return /*#__PURE__*/ Z.createElement(Z.Fragment, null, /*#__PURE__*/ Z.createElement(y, {
		...e,
		ref: t,
		slot: e.slot || void 0,
		className: n ?? "react-aria-DateInput",
		isReadOnly: o.isReadOnly,
		isInvalid: o.isInvalid,
		isDisabled: o.isDisabled
	}, o.segments.map((e, t) => /*#__PURE__*/ (0, Z.cloneElement)(r(e), { key: t }))), /*#__PURE__*/ Z.createElement(C, { className: "" }));
}), Qs = /*#__PURE__*/ (0, Z.forwardRef)(function({ segment: n, ...r }, i) {
	let a = (0, Z.useContext)(Ks), o = (0, Z.useContext)(qs), s = a ?? o, c = e(i), { segmentProps: l } = Ro(n, s, c), { focusProps: u, isFocused: d, isFocusVisible: f } = t(), { hoverProps: p, isHovered: m } = je({
		...r,
		isDisabled: s.isDisabled || n.type === "literal"
	}), h = k({
		...r,
		values: {
			...n,
			isReadOnly: s.isReadOnly,
			isInvalid: s.isInvalid,
			isDisabled: s.isDisabled,
			isHovered: m,
			isFocused: d,
			isFocusVisible: f
		},
		defaultChildren: n.text,
		defaultClassName: "react-aria-DateSegment"
	});
	return /*#__PURE__*/ Z.createElement(A.span, {
		...ye(fe(r, { global: !0 }), l, u, p),
		...h,
		style: l.style,
		ref: c,
		"data-placeholder": n.isPlaceholder || void 0,
		"data-invalid": s.isInvalid || void 0,
		"data-readonly": s.isReadOnly || void 0,
		"data-disabled": s.isDisabled || void 0,
		"data-type": n.type,
		"data-hovered": m || void 0,
		"data-focused": d || void 0,
		"data-focus-visible": f || void 0
	});
});
// node_modules/recharts/es6/state/selectors/pieSelectors.js
function $s(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ec(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? $s(Object(n), !0).forEach(function(t) {
			tc(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $s(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function tc(e, t, n) {
	return (t = nc(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function nc(e) {
	var t = rc(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function rc(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var ic = mr([Da, (e, t) => t], (e, t) => e.filter((e) => e.type === "pie").find((e) => e.id === t)), ac = [], oc = (e, t, n) => n?.length === 0 ? ac : n, sc = mr([
	Fi,
	ic,
	oc
], (e, t, n) => {
	var r = e.chartData;
	if (t != null) {
		var i = t?.data != null && t.data.length > 0 ? t.data : r;
		if (i && i.length || n == null || (i = n.map((e) => ec(ec({}, t.presentationProps), e.props))), i != null) return i;
	}
}), cc = mr([
	sc,
	ic,
	oc
], (e, t, n) => {
	if (e != null && t != null) return e.map((e, r) => {
		var i, a = Wr(e, t.nameKey, t.name), o = xi(n == null || (i = n[r]) == null ? void 0 : i.props).color ?? xi(e).color ?? t.fill;
		return {
			value: Ur(a, t.dataKey),
			dataKey: t.dataKey,
			color: o,
			payload: e,
			type: t.legendType
		};
	});
}), lc = mr([
	sc,
	ic,
	oc,
	Ii
], (e, t, n, r) => {
	if (t != null && e != null) return Vc({
		offset: r,
		pieSettings: t,
		displayedData: e,
		cells: n
	});
}), uc = ["key"], dc = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
], fc = [
	"id",
	"graphicalItems",
	"explicitStyleProps",
	"pieFillObject"
], pc = ["id"];
function mc() {
	return mc = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, mc.apply(null, arguments);
}
function hc(e, t) {
	if (e == null) return {};
	var n, r, i = gc(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function gc(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function _c(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Q(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? _c(Object(n), !0).forEach(function(t) {
			vc(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _c(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function vc(e, t, n) {
	return (t = yc(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function yc(e) {
	var t = bc(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function bc(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var xc = /* @__PURE__ */ new Set([
	"cx",
	"cy",
	"r",
	"name"
]);
function Sc(e) {
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (n === "id" || Qr(n) || (!ei(n) || xc.has(n)) && (t[n] = e[n]));
	return t;
}
var Cc = Tn;
function wc(e, t, n, r) {
	var i = n[t % n.length];
	if (i != null) {
		var a = typeof e == "object" && e ? Q(Q({}, e), {}, { fill: xi(e).color }) : {}, o = Q(Q({}, Vr(r)), Vr(a)), s = Kr(a) || Kr(r);
		return {
			fill: s ? o.fill : i.fill,
			fillOpacity: o.fillOpacity ?? i.fillOpacity,
			stroke: s ? o.stroke : i.stroke,
			strokeOpacity: o.strokeOpacity ?? i.strokeOpacity,
			strokeWidth: o.strokeWidth ?? i.strokeWidth,
			strokeDasharray: o.strokeDasharray ?? i.strokeDasharray
		};
	}
}
function Tc(e) {
	return e.fill && e.fill !== "none" ? e.fill : e.stroke;
}
function Ec(e, t, n, r) {
	var i = wc(e.payload, t, n, r);
	return i == null ? e : Q(Q(Q({}, e), i), {}, { tooltipPayload: e.tooltipPayload?.map((e) => Q(Q({}, e), {}, {
		color: Tc(i),
		fill: i.fill
	})) });
}
function Dc(e) {
	var t = (0, Z.useMemo)(() => kr(e.children, et), [e.children]), n = pa(), r = Xi((n) => cc(n, e.id, t));
	if (r == null) return null;
	var i = r.map((r, i) => {
		var a, o = Q(Q({}, r.payload), t == null || (a = t[i]) == null ? void 0 : a.props), s = zr(o, i, e.pieFillObject, n, Kr(e.explicitStyleProps)), c = wc(o, i, e.graphicalItems, e.explicitStyleProps);
		return c == null ? s == null ? r : Q(Q({}, r), {}, { fill: s }) : Q(Q({}, r), {}, {
			color: Tc(c),
			fill: s
		});
	});
	return /*#__PURE__*/ Z.createElement(Pn, { legendPayload: i });
}
function Oc(e) {
	if (e != null && typeof e != "boolean" && typeof e != "function") {
		if (/*#__PURE__*/ Z.isValidElement(e)) {
			var t = e.props?.fill;
			return typeof t == "string" ? t : void 0;
		}
		var n = e.fill;
		return typeof n == "string" ? n : void 0;
	}
}
var kc = /*#__PURE__*/ Z.memo((e) => {
	var t = e.dataKey, n = e.nameKey, r = e.sectors, i = e.stroke, a = e.strokeWidth, o = e.fill, s = e.name, c = e.hide, l = e.tooltipType, u = e.formatter, d = e.id, f = Oc(e.activeShape), p = {
		dataDefinedOnItem: r.map((e) => {
			var t = e.tooltipPayload;
			return f == null || t == null ? t : t.map((e) => Q(Q({}, e), {}, {
				color: f,
				fill: f
			}));
		}),
		getPosition: (e) => r[Number(e)]?.tooltipPosition,
		settings: {
			stroke: i,
			strokeWidth: a,
			fill: o,
			dataKey: t,
			nameKey: n,
			name: Ur(s, t),
			hide: c,
			type: l,
			color: o,
			unit: "",
			formatter: u,
			graphicalItemId: d
		}
	};
	return /*#__PURE__*/ Z.createElement(Fn, { tooltipEntrySettings: p });
}), Ac = (e, t) => e > t ? "start" : e < t ? "end" : "middle", jc = (e, t, n) => Hr(typeof t == "function" ? t(e) : t, n, n * .8), Mc = (e, t, n) => {
	var r = t.top, i = t.left, a = t.width, o = t.height, s = e.maxRadius ?? Br(a, o);
	return {
		cx: i + Hr(e.cx, a, a / 2),
		cy: r + Hr(e.cy, o, o / 2),
		innerRadius: Hr(e.innerRadius, s, 0),
		outerRadius: jc(n, e.outerRadius, s),
		maxRadius: e.maxRadius ?? Math.sqrt(a * a + o * o) / 2
	};
}, Nc = (e, t) => ci(t - e) * Math.min(Math.abs(t - e), 360), Pc = (e, t) => {
	if (/*#__PURE__*/ Z.isValidElement(e)) return /*#__PURE__*/ Z.cloneElement(e, t);
	if (typeof e == "function") return e(t);
	var n = lr("recharts-pie-label-line", typeof e == "boolean" ? "" : e.className);
	t.key;
	var r = hc(t, uc);
	return /*#__PURE__*/ Z.createElement(gt, mc({}, r, {
		type: "linear",
		className: n
	}));
}, Fc = (e, t, n, r) => {
	if (/*#__PURE__*/ Z.isValidElement(e)) return /*#__PURE__*/ Z.cloneElement(e, t);
	var i = n;
	if (typeof e == "function" && (i = e(t), /*#__PURE__*/ Z.isValidElement(i))) return i;
	var a = lr("recharts-pie-label-text", Pr(e));
	return /*#__PURE__*/ Z.createElement(Jn, mc({}, t, {
		alignmentBaseline: "middle",
		className: a,
		background: r
	}), i);
};
function Ic(e) {
	if (!(typeof e != "object" || !e || /*#__PURE__*/ Z.isValidElement(e) || "position" in e)) return e;
}
function Lc(e) {
	var t = e.sectors, n = e.props, r = e.showLabels, i = $i(), a = n.label, o = n.labelLine, s = n.dataKey;
	if (!r || !a || !t) return null;
	var c = Wi(n), l = Gi(a), u = Ic(a), d = Gi(o), f = typeof a == "object" && "offsetRadius" in a && typeof a.offsetRadius == "number" && a.offsetRadius || 20, p = t.map((e, t) => {
		var n = (e.startAngle + e.endAngle) / 2, r = mi(e.cx, e.cy, e.outerRadius + f, n), p = Sc(e), m = Q(Q(Q(Q({}, c), p), {}, {
			fill: e.fill,
			stroke: "none"
		}, l), {}, {
			index: t,
			textAnchor: Ac(r.x, e.cx)
		}, r), h = rr(i?.(t), {
			fill: u?.fill,
			style: u?.style ?? m.style,
			background: u?.background
		}, m.fill), g = Q(Q({}, m), h), _ = Q(Q(Q(Q({}, c), p), {}, {
			fill: "none",
			stroke: e.fill
		}, d), {}, {
			index: t,
			points: [mi(e.cx, e.cy, e.outerRadius, n), r],
			key: "line"
		});
		return /*#__PURE__*/ Z.createElement(Zn, {
			zIndex: xt.label,
			key: `label-${e.startAngle}-${e.endAngle}-${e.midAngle}-${t}`
		}, /*#__PURE__*/ Z.createElement(Gt, null, o && Pc(o, _), Fc(a, g, Wr(e.payload, s, e.value), h.background)));
	});
	return /*#__PURE__*/ Z.createElement(Gt, { className: "recharts-pie-labels" }, p);
}
function Rc(e) {
	var t = e.sectors, n = e.props, r = e.showLabels, i = n.label;
	return typeof i == "object" && i && "position" in i ? /*#__PURE__*/ Z.createElement(Wt, { label: i }) : /*#__PURE__*/ Z.createElement(Lc, {
		sectors: t,
		props: n,
		showLabels: r
	});
}
function zc(e) {
	var t = e.sectors, n = e.activeShape, r = e.inactiveShape, i = e.allOtherPieProps, a = e.shape, o = e.id, s = e.animationElapsedTime, c = e.isAnimating, l = e.isEntrance, u = e.indexedActiveStyles, d = Xi(Pi), f = Xi(Mi), p = Xi(Ni), m = i.onMouseEnter, h = i.onClick, g = i.onMouseLeave, _ = hc(i, dc), v = ra(m, i.dataKey, o), y = ia(g), b = na(h, i.dataKey, o);
	return t == null || t.length === 0 ? null : /*#__PURE__*/ Z.createElement(Z.Fragment, null, t.map((e, m) => {
		if (e?.startAngle === 0 && e?.endAngle === 0 && t.length !== 1) return null;
		var h = p == null || p === o, g = String(m) === d && (f == null || i.dataKey === f) && h, x = d ? r : null, S, C = !1;
		g && n ? S = n === !0 ? a : n : x == null ? S = a : (S = x, C = !0);
		var ee = Q(Q({}, e), {}, {
			fill: i.sectorPaintFills?.[m] ?? e.fill,
			stroke: e.stroke,
			tabIndex: -1,
			index: m,
			isActive: g,
			animationElapsedTime: s,
			isAnimating: c,
			isEntrance: l,
			[vt]: m,
			[_t]: o
		}), w = g && !C ? Nr(S === Cc || S, u[m % u.length], e.payload) : void 0, T = w == null ? ee : Q(Q({}, ee), w);
		return /*#__PURE__*/ Z.createElement(Gt, mc({
			key: `sector-${e?.startAngle}-${e?.endAngle}-${e.midAngle}-${m}`,
			tabIndex: -1,
			className: "recharts-pie-sector"
		}, tr(_, e, m), {
			onMouseEnter: v(e, m),
			onMouseLeave: y(e, m),
			onClick: b(e, m)
		}), /*#__PURE__*/ Z.createElement(Ln, {
			option: S,
			DefaultShape: Cc,
			shapeProps: T
		}));
	}));
}
function Bc(e) {
	return $r(e) && e !== 0;
}
function Vc(e) {
	var t = e.pieSettings, n = e.displayedData, r = e.cells, i = e.offset, a = t.cornerRadius, o = t.startAngle, s = t.endAngle, c = t.dataKey, l = t.nameKey, u = t.tooltipType, d = Math.abs(t.minAngle), f = Nc(o, s), p = Math.abs(f), m = n.filter((e) => Bc(Wr(e, c, 0))).length, h = m <= 1 ? 0 : t.paddingAngle ?? 0, g = n.findIndex((e) => Bc(Wr(e, c, 0))), _ = (p >= 360 ? m : m - 1) * h, v = n.reduce((e, t) => {
		var n = Wr(t, c, 0);
		return e + ($r(n) ? n : 0);
	}, 0), y = d > 0 && v > 0 && n.some((e) => {
		var t = Wr(e, c, 0), n = ($r(t) ? t : 0) / v;
		return Bc(t) && n * p < d;
	}) ? d : 0, b = p - m * y - _, x;
	if (v > 0) {
		var S;
		x = n.map((e, n) => {
			var s = Wr(e, c, 0), d = Wr(e, l, n), p = Mc(t, i, e), m = ($r(s) ? s : 0) / v, _, x = Q(Q({}, e), r && r[n] && r[n].props), C = Q({}, x);
			delete C.id;
			var ee = xi(x), w = ee.color ?? t.fill, T = n > 0 && n === g, E = Bc(s) && !T;
			_ = n ? S.endAngle + ci(f) * h * +!!E : o;
			var D = _ + ci(f) * ((Bc(s) ? y : 0) + m * b), O = (_ + D) / 2, te = (p.innerRadius + p.outerRadius) / 2, ne = [{
				name: d,
				value: s,
				payload: x,
				dataKey: c,
				type: u,
				color: w,
				fill: w,
				graphicalItemId: t.id
			}], re = mi(p.cx, p.cy, te, O);
			return S = Q(Q(Q(Q(Q({}, t.presentationProps), {}, {
				percent: m,
				cornerRadius: typeof a == "string" ? parseFloat(a) : a,
				name: d,
				tooltipPayload: ne,
				midAngle: O,
				middleRadius: te,
				tooltipPosition: re
			}, C), ee.fillObject == null ? void 0 : { fill: w }), p), {}, {
				value: s,
				dataKey: c,
				startAngle: _,
				endAngle: D,
				payload: x,
				paddingAngle: E ? ci(f) * h : 0
			}), S;
		});
	}
	return x;
}
function Hc(e) {
	var t = e.showLabels, n = e.sectors, r = e.children, i = (0, Z.useMemo)(() => !t || !n ? [] : n.map((e) => ({
		value: e.value,
		payload: e.payload,
		clockWise: !1,
		parentViewBox: void 0,
		viewBox: {
			cx: e.cx,
			cy: e.cy,
			innerRadius: e.innerRadius,
			outerRadius: e.outerRadius,
			startAngle: e.startAngle,
			endAngle: e.endAngle,
			clockWise: !1
		},
		fill: e.fill
	})), [n, t]);
	return /*#__PURE__*/ Z.createElement(cn, { value: t ? i : void 0 }, r);
}
var Uc = (e, t) => {
	if (e == null) return [];
	var n = [], r = e.find((e) => e.status !== "removed"), i = r ? r.next.startAngle : 0;
	return e.forEach((e, r) => {
		if (e.status !== "removed") {
			if (e.status === "matched") {
				var a = r > 0 ? Zr(Mr(e.prev, "paddingAngle", 0), Mr(e.next, "paddingAngle", 0), t) : 0, o = Zr(e.prev.endAngle - e.prev.startAngle, e.next.endAngle - e.next.startAngle, t), s = Q(Q({}, e.next), {}, {
					startAngle: i + a,
					endAngle: i + o + a
				});
				n.push(s), i = s.endAngle;
			} else {
				var c = r > 0 ? Mr(e.next, "paddingAngle", 0) : 0, l = Zr(0, e.next.endAngle - e.next.startAngle, t), u = Q(Q({}, e.next), {}, {
					startAngle: i + c,
					endAngle: i + l + c
				});
				n.push(u), i = u.endAngle;
			}
		}
	}), n;
};
function Wc(e) {
	var t = e.props, n = e.previousSectorsRef, r = e.id, i = e.graphicalItems, a = e.indexedActiveStyles, o = t.sectors, s = t.activeShape, c = t.inactiveShape, l = t.animationInterpolateFn, u = ea(i), d = Yi(t.onAnimationStart, t.onAnimationEnd), f = d.isAnimating, p = d.handleAnimationStart, m = d.handleAnimationEnd, h = sa();
	if (h == null) return null;
	var g = o[0];
	return /*#__PURE__*/ Z.createElement(bt, { value: u }, /*#__PURE__*/ Z.createElement(yt, { value: Or }, /*#__PURE__*/ Z.createElement(Hc, {
		showLabels: !f,
		sectors: o
	}, /*#__PURE__*/ Z.createElement(We, {
		animationInput: t,
		animationIdPrefix: "recharts-pie-",
		items: o,
		previousItemsRef: n,
		isAnimationActive: t.isAnimationActive,
		animationBegin: t.animationBegin,
		animationDuration: t.animationDuration,
		animationEasing: t.animationEasing,
		onAnimationStart: p,
		onAnimationEnd: m,
		animationInterpolateFn: l,
		animationMatchBy: t.animationMatchBy,
		layout: h
	}, (e, n, i) => /*#__PURE__*/ Z.createElement(Gt, null, /*#__PURE__*/ Z.createElement(zc, {
		sectors: e,
		activeShape: s,
		inactiveShape: c,
		allOtherPieProps: t,
		shape: t.shape,
		id: r,
		indexedActiveStyles: a,
		animationElapsedTime: n,
		isAnimating: f || n < 1,
		isEntrance: i
	}))), /*#__PURE__*/ Z.createElement(Rc, {
		showLabels: !f,
		sectors: o,
		props: t
	}), /*#__PURE__*/ Z.createElement(sn, {
		cx: g?.cx ?? 0,
		cy: g?.cy ?? 0,
		innerRadius: g?.innerRadius ?? 0,
		outerRadius: g?.outerRadius ?? 0,
		startAngle: t.startAngle,
		endAngle: t.endAngle,
		clockWise: !1
	}, t.children))));
}
var Gc = {
	animationBegin: 400,
	animationDuration: 1500,
	animationEasing: "ease",
	animationInterpolateFn: Uc,
	animationMatchBy: si,
	cx: "50%",
	cy: "50%",
	dataKey: "value",
	endAngle: 360,
	fill: "#808080",
	hide: !1,
	innerRadius: 0,
	isAnimationActive: "auto",
	label: !1,
	labelLine: !0,
	legendType: "rect",
	minAngle: 0,
	nameKey: "name",
	outerRadius: "80%",
	paddingAngle: 0,
	rootTabIndex: 0,
	shape: Cc,
	startAngle: 0,
	stroke: "#fff",
	zIndex: xt.area
};
function Kc(e) {
	var t = e.id, n = e.graphicalItems, r = e.explicitStyleProps, i = e.pieFillObject, a = hc(e, fc), o = e.hide, s = e.className, c = e.rootTabIndex, l = pa(), u = (0, Z.useMemo)(() => kr(e.children, et), [e.children]), d = Kr(r), f = (0, Z.useMemo)(() => n.map((e) => d ? ha(e.active) : e.active), [n, d]), p = Xi((e) => lc(e, t, u)), m = (0, Z.useRef)(null), h = lr("recharts-pie", s);
	if (o || p == null) return m.current = null, /*#__PURE__*/ Z.createElement(Gt, {
		tabIndex: c,
		className: h
	});
	var g = p.map((e, t) => Ec(e, t, n, r)), _ = g.map((e, t) => zr(e.payload, t, i, l, d)), v = _.map((e, n) => e == null ? void 0 : Rr(Lr(t, n))), y = n.length > 0;
	return /*#__PURE__*/ Z.createElement(Zn, { zIndex: e.zIndex }, /*#__PURE__*/ Z.createElement(kc, {
		dataKey: e.dataKey,
		nameKey: e.nameKey,
		sectors: g,
		stroke: y ? r.stroke : e.stroke,
		strokeWidth: y ? r.strokeWidth : e.strokeWidth,
		fill: y ? r.fill : e.fill,
		name: e.name,
		hide: e.hide,
		tooltipType: e.tooltipType,
		formatter: e.formatter,
		id: t,
		activeShape: e.activeShape
	}), /*#__PURE__*/ Z.createElement(Gt, {
		tabIndex: c,
		className: h
	}, _.some((e) => e != null) && /*#__PURE__*/ Z.createElement("defs", null, _.map((e, n) => e == null ? null : /*#__PURE__*/ Z.createElement(Lt, {
		key: n,
		id: Lr(t, n),
		fillObject: e,
		color: g[n]?.fill
	}))), /*#__PURE__*/ Z.createElement(Wc, {
		props: Q(Q({}, a), {}, {
			sectors: g,
			sectorPaintFills: v
		}),
		previousSectorsRef: m,
		id: t,
		graphicalItems: n,
		indexedActiveStyles: f
	})));
}
function qc(e) {
	var t = Hi(e.fill), n = t.color, r = t.fillObject, i = Q(Q({}, e), {}, { fill: n }), a = Di(i, Gc), o = Zi((e) => ({ graphicalItems: e.graphicalItems }), {}, void 0), s = {
		fill: i.fill,
		fillOpacity: i.fillOpacity,
		stroke: i.stroke,
		strokeOpacity: i.strokeOpacity,
		strokeWidth: i.strokeWidth,
		strokeDasharray: i.strokeDasharray
	}, c = a.id, l = hc(a, pc), u = Wi(l);
	return /*#__PURE__*/ Z.createElement(mn, {
		id: c,
		type: "pie"
	}, (e) => /*#__PURE__*/ Z.createElement(Z.Fragment, null, /*#__PURE__*/ Z.createElement(Nn, {
		type: "pie",
		id: e,
		data: l.data,
		dataKey: l.dataKey,
		hide: l.hide,
		angleAxisId: 0,
		radiusAxisId: 0,
		name: l.name,
		nameKey: l.nameKey,
		tooltipType: l.tooltipType,
		legendType: l.legendType,
		fill: l.fill,
		cx: l.cx,
		cy: l.cy,
		startAngle: l.startAngle,
		endAngle: l.endAngle,
		paddingAngle: l.paddingAngle,
		minAngle: l.minAngle,
		innerRadius: l.innerRadius,
		outerRadius: l.outerRadius,
		cornerRadius: l.cornerRadius,
		presentationProps: u,
		maxRadius: a.maxRadius
	}), /*#__PURE__*/ Z.createElement(Dc, mc({}, l, {
		id: e,
		graphicalItems: Fr(o?.graphicalItems) ?? [],
		explicitStyleProps: s,
		pieFillObject: r
	})), /*#__PURE__*/ Z.createElement(Kc, mc({}, l, {
		id: e,
		graphicalItems: Fr(o?.graphicalItems) ?? [],
		explicitStyleProps: s,
		pieFillObject: r
	}))));
}
var Jc = qc;
Jc.displayName = "Pie";
// node_modules/recharts/es6/chart/PieChart.js
function Yc(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Xc(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Yc(Object(n), !0).forEach(function(t) {
			Zc(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Yc(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Zc(e, t, n) {
	return (t = Qc(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Qc(e) {
	var t = $c(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function $c(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var el = ["item"], tl = Xc(Xc({}, Ea), {}, {
	layout: "centric",
	startAngle: 0,
	endAngle: 360
}), nl = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	var n = Di(e, tl);
	return /*#__PURE__*/ Z.createElement(Ta, {
		chartName: "PieChart",
		defaultTooltipEventType: "item",
		validateTooltipEventTypes: el,
		tooltipPayloadSearcher: ir,
		categoricalChartProps: n,
		ref: t
	});
}), $ = Ti();
function rl({ entries: e }) {
	let t = e.filter((e) => !!e);
	return t.length ? /* @__PURE__ */ (0, $.jsx)(wn, {
		inline: !0,
		label: J("settings:configurationPage.contents"),
		entries: t,
		children: t.map(({ id: e, content: t }) => /* @__PURE__ */ (0, $.jsx)("div", {
			id: e,
			className: "flex min-w-0 flex-col gap-6",
			children: t
		}, e))
	}) : null;
}
// src/core/local-download-clients.ts
var il = {
	qbittorrent: "qBittorrent",
	transmission: "Transmission",
	aria2: "aria2"
}, al = (e) => Object.hasOwn(il, e);
// src/react/settings/userscript-status.tsx
function ol(e, t) {
	let n = e.split(".").map(Number), r = t.split(".").map(Number);
	for (let e = 0; e < 3; e++) if (n[e] !== r[e]) return n[e] > r[e];
	return !0;
}
function sl(e, t, n) {
	if (typeof e == "string") return e;
	let r = n && e.paired, i = ol(e.version, t.minimum_version);
	return t.version && !ol(e.version, t.version) ? i ? "available" : "required" : !i || !e.canPair && !r ? "unsupported" : r ? "enabled" : e.paired ? "disabled" : "unpaired";
}
function cl({ enabled: e, release: t, probe: n, connect: r, connecting: i, disabled: a, recheck: o }) {
	let { frame: s, attempt: c, status: l } = n, { checked: u } = va(), d = (0, Z.useRef)(0), f = typeof l == "object", p = sl(l, t, e), m = p === "unsupported" && !t.version ? "installedNoPairing" : p, h = p === "enabled", g = p === "required", _ = p === "available", v = l === "checking" ? "progress" : l === "missing" ? "neutral" : g || _ || !h ? "warning" : "success", y = J(l === "checking" ? "settings:userscriptStatus.checking" : l === "missing" ? "settings:mediaLibraries.dependencyMissing" : g ? "settings:userscriptStatus.updateRequired" : _ ? "settings:userscriptStatus.updateAvailable" : p === "unsupported" ? "settings:userscriptStatus.noPairing" : h ? "settings:userscriptStatus.connected" : "settings:userscriptStatus.unpaired");
	return (0, Z.useEffect)(() => {
		l !== "checking" && d.current !== c && (d.current = c, u(J("settings:userscriptStatus.checkResult", { result: y })));
	}, [
		c,
		u,
		y,
		l
	]), /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("iframe", {
		ref: s,
		title: J("settings:userscriptStatus.probeFrame"),
		hidden: !0,
		src: "/integrations/peach-userscript-bridge"
	}, c), /* @__PURE__ */ (0, $.jsxs)("div", {
		"aria-live": "polite",
		"data-userscript-status": "",
		className: or({
			variant: "raised",
			bordered: "line",
			className: "flex flex-col gap-3"
		}),
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-body-medium text-text-primary",
					children: J("settings:userscriptStatus.title")
				}), /* @__PURE__ */ (0, $.jsx)(ya, {
					tone: v,
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `userscript.${p}.status`,
						children: y
					})
				})]
			}),
			f ? /* @__PURE__ */ (0, $.jsxs)("p", {
				"data-copy-key": "userscript.installed.version",
				className: "text-body-regular text-text-secondary",
				children: [J("settings:userscriptStatus.installedVersion"), l.version]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-body-regular text-text-secondary",
					children: J("settings:userscriptStatus.addFromBrowser")
				}), /* @__PURE__ */ (0, $.jsx)(Hn, {
					tone: e ? "success" : "neutral",
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `userscript.adding.${e ? "enabled" : "disabled"}`,
						children: J(e ? "settings:shared.enabled" : "settings:shared.notEnabled")
					})
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)("p", {
				"data-copy-key": `userscript.${m}.message`,
				className: "text-caption-1-regular text-text-secondary",
				children: l === "checking" ? J("settings:userscriptStatus.checkingHelp") : l === "missing" ? J("settings:userscriptStatus.missingHelp") : g ? J("settings:userscriptStatus.updateRequiredHelp", { version: t.minimum_version }) : _ ? J("settings:userscriptStatus.updateAvailableHelp", { version: t.version }) : p === "unsupported" ? J(t.version ? "settings:userscriptStatus.noPairingHelp" : "settings:userscriptStatus.installedNoPairing") : l.paired ? J(e ? "settings:userscriptStatus.readyHelp" : "settings:userscriptStatus.addingDisabledHelp") : J("settings:userscriptStatus.pairHelp")
			}),
			t.version === null ? /* @__PURE__ */ (0, $.jsx)("p", {
				"data-copy-key": "userscript.publicVersion.unavailable",
				className: "text-caption-1-regular text-text-secondary",
				children: J("settings:userscriptStatus.publicUnavailable")
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					l === "missing" || g || _ ? /* @__PURE__ */ (0, $.jsx)(qe, {
						"data-button-link": "",
						href: t.install_url,
						target: "_blank",
						rel: "noopener noreferrer",
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": `userscript.${l === "missing" ? "install" : "update"}.action`,
							children: J(l === "missing" ? "settings:userscriptStatus.install" : "settings:userscriptStatus.update")
						})
					}) : null,
					p === "unpaired" || p === "disabled" ? /* @__PURE__ */ (0, $.jsx)(N, {
						type: "button",
						disabled: a,
						onClick: r,
						...G(i),
						children: J("settings:browserAdd.connect")
					}) : null,
					h && f && l.canPair ? /* @__PURE__ */ (0, $.jsx)(N, {
						type: "button",
						variant: "secondary",
						disabled: a,
						onClick: r,
						...G(i),
						children: J("settings:browserAdd.reconnect")
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(N, {
						variant: "secondary",
						type: "button",
						disabled: i,
						...G(l === "checking"),
						onClick: o,
						children: J("settings:userscriptStatus.checkAgain")
					}),
					l === "missing" ? /* @__PURE__ */ (0, $.jsx)(At, {
						href: "https://www.tampermonkey.net/faq.php#Q209",
						children: J("settings:userscriptStatus.permissionGuide")
					}) : null
				]
			})
		]
	})] });
}
// src/react/settings/userscript-probe.ts
function ll() {
	let e = (0, Z.useRef)(null), [t, n] = (0, Z.useState)(0), [r, i] = (0, Z.useState)("checking");
	return (0, Z.useEffect)(() => {
		let t = bi(), n = !1, r = e.current, a, o = () => {
			n = !0, clearInterval(u), i("missing");
		}, s = () => {
			n || (clearTimeout(a), a = setTimeout(o, 3e3), c());
		}, c = () => e.current?.contentWindow?.postMessage({
			type: "peach-userscript:probe",
			nonce: t
		}, window.location.origin), l = (r) => {
			!n && r.source === e.current?.contentWindow && r.origin === window.location.origin && r.data?.type === "peach-userscript:ready" && r.data.nonce === t && r.data.protocol === 1 && typeof r.data.version == "string" && /^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(r.data.version) && typeof r.data.paired == "boolean" && (n = !0, clearInterval(u), clearTimeout(a), i({
				version: r.data.version,
				paired: r.data.paired,
				canPair: Array.isArray(r.data.capabilities) && r.data.capabilities.includes("pair")
			}));
		};
		window.addEventListener("message", l);
		let u = setInterval(c, 250);
		return a = setTimeout(o, 15e3), r?.addEventListener("load", s), r?.contentDocument?.readyState === "complete" && r.contentDocument.URL !== "about:blank" && s(), c(), () => {
			clearInterval(u), clearTimeout(a), r?.removeEventListener("load", s), window.removeEventListener("message", l);
		};
	}, [t]), {
		frame: e,
		attempt: t,
		status: r,
		retry: () => {
			r !== "checking" && (i("checking"), n((e) => e + 1));
		},
		exchange: (t, n, i, a) => {
			let o = e.current?.contentWindow;
			if (!o || typeof r != "object" || !r.canPair || a.aborted) throw Error(J("settings:browserAdd.pairFailed"));
			return new Promise((e, r) => {
				let s = (i) => {
					let a = t === "pair" ? "peach-userscript:paired" : "peach-userscript:saved";
					i.origin === location.origin && i.source === o && i.data?.type === a && i.data.nonce === n && typeof i.data.ok == "boolean" && (l(), i.data.ok ? e() : r(Error(J(t === "pair" ? "settings:browserAdd.pairCancelled" : "settings:browserAdd.pairFailed"))));
				}, c = () => {
					l(), r(Error(J("settings:browserAdd.pairFailed")));
				}, l = () => {
					clearTimeout(u), window.removeEventListener("message", s), a.removeEventListener("abort", c);
				}, u = setTimeout(c, 12e4);
				window.addEventListener("message", s), a.addEventListener("abort", c, { once: !0 }), o.postMessage(t === "pair" ? {
					type: "peach-userscript:pair",
					nonce: n,
					token: i
				} : {
					type: "peach-userscript:save",
					nonce: n
				}, location.origin);
			});
		}
	};
}
// src/react/settings/jav-browser-settings.tsx
var ul = "/api/configuration/jav-browser";
function dl({ receipt: e, refreshKey: t, hasCloud: n, active: r }) {
	let i = X({
		queryKey: ["jav-browser-settings", t],
		queryFn: ({ signal: e }) => U(ul, e),
		enabled: r,
		refetchOnMount: "always",
		refetchOnWindowFocus: "always"
	});
	return i.error && !i.data ? /* @__PURE__ */ (0, $.jsx)(dn, {
		titleKey: "settings:browserAdd.loadFailed",
		query: i
	}) : i.isFetching && !i.data ? /* @__PURE__ */ (0, $.jsx)(Cn, {
		label: J("settings:browserAdd.loading"),
		html: ti
	}) : i.data ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [i.error ? /* @__PURE__ */ (0, $.jsx)(dn, {
		titleKey: "settings:browserAdd.loadFailed",
		query: i
	}) : null, /* @__PURE__ */ (0, $.jsx)(fl, {
		initial: i.data,
		receipt: e,
		hasCloud: n,
		active: r
	})] }) : null;
}
function fl({ initial: e, receipt: t, hasCloud: n, active: r }) {
	let [i, a] = (0, Z.useState)(e), o = Y(), s = ll(), c = X({
		queryKey: ["jav-browser-public-release"],
		queryFn: ({ signal: e }) => U(ul + "/release", e),
		enabled: r,
		staleTime: 6e4,
		retry: !1
	}), l = {
		...i.userscript,
		version: c.isError ? null : c.data?.version
	};
	(0, Z.useEffect)(() => {
		a(e);
	}, [e]);
	let u = i.providers.filter((e) => e.configured && e.target), d = u.length > 0, f = sl(s.status, l, i.enabled);
	(0, Z.useEffect)(() => {
		f !== "checking" && Si("javBrowser", {
			enabled: i.enabled,
			ready: d,
			display: f,
			hasCloud: n
		});
	}, [
		i.enabled,
		d,
		f,
		n
	]);
	let p = () => {
		o.run("pair", async (e) => {
			let t = "peach.userscript.browser", n = localStorage.getItem(t) || bi().replaceAll("-", "");
			localStorage.setItem(t, n);
			let { token: r } = await W(ul, {
				action: "pair",
				browser: n
			}, "POST", e), i = bi();
			return await s.exchange("pair", i, r, e), await W(ul, {
				action: "confirm",
				browser: n,
				token: r
			}, "POST", e), await s.exchange("save", i, r, e), W(ul, {
				action: "activate",
				browser: n,
				token: r
			}, "POST", e);
		}, (e) => {
			a(e), s.retry(), t(J("settings:browserAdd.connected"));
		});
	}, m = (e, n = "") => {
		o.run(e, (t) => W(ul, {
			action: e,
			provider: n
		}, "POST", t), (n) => {
			a(n), t(J(e === "disable" ? "settings:browserAdd.turnedOff" : "settings:shared.settingsSaved"));
		});
	}, h = (e) => {
		o.busy || (a((t) => ({
			...t,
			want_on_no_match: e
		})), o.run("want", (t) => W("/api/settings", { javBrowserWantOnNoMatch: e }, "POST", t), () => t(J("settings:shared.settingsSaved")), (t) => {
			a((t) => ({
				...t,
				want_on_no_match: !e
			})), o.setError(K(t));
		}));
	}, g = u.find((e) => e.key === i.active_provider);
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "browser",
		title: J("settings:javBrowser.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(H, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-4",
			children: [
				/* @__PURE__ */ (0, $.jsx)(cl, {
					enabled: i.enabled,
					release: l,
					probe: s,
					connect: p,
					recheck: () => {
						s.retry(), c.refetch();
					},
					connecting: o.busy === "pair",
					disabled: !i.available || !!o.busy
				}),
				i.available ? null : /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:browserAdd.readOnly") }),
				/* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "settings.browserAdd.lookupHelp",
					children: J("settings:browserAdd.lookupHelp")
				}) }),
				d ? /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-1",
					children: [
						/* @__PURE__ */ (0, $.jsx)(It, { children: J("settings:browserAdd.channel") }),
						/* @__PURE__ */ (0, $.jsx)(An, {
							"aria-label": J("settings:browserAdd.channel"),
							selectedKey: g?.key ?? null,
							placeholder: J("settings:browserAdd.chooseChannel"),
							onSelectionChange: (e) => {
								e !== null && m("destination", String(e));
							},
							isDisabled: !i.available || !!o.busy,
							children: u.map((e) => {
								let t = J(al(e.key) ? "settings:browserAdd.localDestination" : "settings:browserAdd.cloudDestination", { name: e.label });
								return /* @__PURE__ */ (0, $.jsx)(Mn, {
									id: e.key,
									textValue: t,
									children: /* @__PURE__ */ (0, $.jsx)(Bn, {
										source: e.key,
										label: t
									})
								}, e.key);
							})
						}),
						g ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:browserAdd.target", { path: g.target }) }) : null,
						i.active_provider && /* @__PURE__ */ (0, $.jsx)("div", { children: /* @__PURE__ */ (0, $.jsx)(N, {
							variant: "secondary",
							size: "small",
							type: "button",
							disabled: !i.available || !!o.busy,
							onClick: () => m("destination"),
							children: J("settings:browserAdd.clearChannel")
						}) })
					]
				}) : null,
				d ? null : /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:browserAdd.needsCloudDrive") }), /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [n ? /* @__PURE__ */ (0, $.jsx)(qe, {
							href: "#downloads-cloud",
							variant: "secondary",
							size: "small",
							children: J("settings:cloudDownload.title")
						}) : null, /* @__PURE__ */ (0, $.jsx)(qe, {
							href: "#downloads-local",
							variant: "secondary",
							size: "small",
							children: J("settings:localDownload.title")
						})]
					})]
				}),
				i.problems?.map((e) => /* @__PURE__ */ (0, $.jsx)(L, { children: e }, e)),
				i.active_provider && !g ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:browserAdd.channelUnavailable") }) : null,
				/* @__PURE__ */ (0, $.jsx)("div", { children: /* @__PURE__ */ (0, $.jsx)(V, {
					label: J("settings:browserAdd.wantOnNoMatch"),
					description: J("settings:browserAdd.wantOnNoMatchHelp"),
					children: /* @__PURE__ */ (0, $.jsx)(Un, {
						"aria-label": J("settings:browserAdd.wantOnNoMatch"),
						isSelected: i.want_on_no_match,
						isDisabled: !!o.busy || !i.enabled,
						onChange: h
					})
				}) })
			]
		}), o.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: o.error }) : null] }), i.enabled ? /* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
			variant: "secondary",
			type: "button",
			disabled: !i.available || !!o.busy,
			onClick: () => m("disable"),
			children: J("settings:javBrowser.disable")
		}) }) : null]
	});
}
// src/react/settings/field-validation.ts
var pl = "input:not([type=\"hidden\"]), textarea, button[aria-haspopup=\"listbox\"]";
function ml() {
	let [e, t] = (0, Z.useState)({});
	return {
		errors: e,
		clear() {
			t({});
		},
		update(e, n) {
			t((t) => t[e] === n ? t : {
				...t,
				[e]: n
			});
		},
		check(e, n) {
			t(n);
			let r = Object.keys(n).filter((e) => n[e]);
			return !r.length || (requestAnimationFrame(() => {
				let t = [...e?.querySelectorAll("[data-settings-field]") ?? []].filter((e) => r.includes(e.dataset.settingsField ?? "")).map((e) => e.querySelector(pl)).filter((e) => !(!e || e.matches(":disabled")));
				t[0]?.focus();
				let n = t.map((e) => e.closest("[data-input-size]>div") ?? e).filter((e) => getComputedStyle(e).animationName === "field-shake");
				for (let e of n) e.style.animationName = "none";
				n[0]?.offsetWidth;
				for (let e of n) e.style.removeProperty("animation-name");
			}), !1);
		}
	};
}
var hl = (e) => e.trim().replace(/\/+$/, "");
function gl(e) {
	let t = hl(e);
	if (!t) return "";
	let n = t.includes("://") ? t : `http://${t}`, r = Array.from(t).some((e) => e.charCodeAt(0) < 32);
	if (!/^https?:\/\/[^/?#@\\\s]+\/?$/i.test(n) || r) return "errors.downloads.addressFormat";
	try {
		let e = new URL(n);
		if (!e.hostname) return "errors.downloads.addressFormat";
		if (e.port === "0" || /:$/.test(t)) return "errors.downloads.addressPortInvalid";
	} catch {
		return "errors.downloads.addressPortInvalidIpv6";
	}
	return "";
}
function _l(e) {
	let t = hl(e);
	if (!t || gl(t)) return !1;
	let { hostname: n } = new URL(t.includes("://") ? t : `http://${t}`);
	return n === "localhost" || n === "[::1]" || /^127\.\d+\.\d+\.\d+$/.test(n);
}
function vl(e) {
	return "/" + e.trim().replaceAll("\\", "/").split("/").filter(Boolean).join("/");
}
function yl(e) {
	if (!e.trim()) return !1;
	let t = vl(e);
	return t === "/" || t.split("/").some((e) => e === "." || e === "..");
}
// src/react/settings/download-profile.ts
function bl(e) {
	let t = hl(e);
	return !t || gl(t) ? "" : new URL(t.includes("://") ? t : `http://${t}`).origin;
}
function xl(e, t, n, r) {
	let i = bl(t), [a, o] = (0, Z.useState)("");
	return (0, Z.useEffect)(() => {
		let e = setTimeout(() => o(i), 250);
		return () => clearTimeout(e);
	}, [i]), X({
		queryKey: [
			"download-profile",
			e,
			i,
			n ?? null
		],
		queryFn: ({ signal: t }) => W(`/api/configuration/downloads/local/${e}/profile`, {
			address: i,
			username: n
		}, "POST", t),
		enabled: r && !!i && i === a,
		gcTime: 0,
		retry: !1
	}, yi);
}
// src/react/settings/local-download-settings.tsx
function Sl(e) {
	return /^[a-z]:[\\/]|^\\\\/i.test(e) ? e.replaceAll("/", "\\").replace(/\\+$/, "").toLowerCase() : e.replace(/\/+$/, "") || e;
}
var Cl = "/api/configuration/downloads", wl = (e, t) => {
	let n = gl(e);
	return n ? q(n, "", { label: t }) : "";
}, Tl = (e) => yl(e) ? q("errors.downloads.localTargetInvalid", "") : "", El = (e, t) => (e.problems ?? []).map((t, n) => {
	let r = e.problem_codes?.[n];
	return r?.code ? q(r.code, t, r.params) : t;
}).filter((e) => e.includes(t)), Dl = (e) => e.problems.map((t, n) => {
	let r = e.problem_codes?.[n];
	return r?.code ? q(r.code, t, r.params) : t;
});
function Ol(e) {
	let [t, n] = (0, Z.useState)("qbittorrent");
	return /* @__PURE__ */ (0, $.jsx)(kl, {
		...e,
		client: t,
		select: n
	}, t);
}
function kl({ active: e, state: t, settle: n, receipt: r, client: i, select: a }) {
	let o = il[i], s = i === "qbittorrent", c = s ? Cl + "/qbittorrent/check" : Cl + "/local/" + i + "/check", l = Cl + "/local/" + i + "/save", { checked: u, checkFailed: d } = va(), f = J("settings:connectionCheck.action", { service: o }), p = (i === "qbittorrent" ? t.qbittorrent : t.local_clients?.[i]) ?? {
		address: "",
		save_path: "",
		media_root: "",
		username: "",
		password_set: !1
	}, m = t.local_roots ?? [], [h, g] = (0, Z.useState)(), [_, v] = (0, Z.useState)(), [y, b] = (0, Z.useState)(), [x, S] = (0, Z.useState)(), C = (0, Z.useRef)(0), ee = h ?? p.address, w = !(!e || !t.local_client_detection || ee && !_l(ee)), T = X({
		queryKey: ["bt-local-configuration", i],
		queryFn: ({ signal: e }) => W(Cl + "/local/" + i + "/detect", {}, "POST", e),
		enabled: w,
		refetchOnMount: "always",
		refetchOnWindowFocus: !0,
		refetchInterval: w ? 3e4 : !1,
		gcTime: 0,
		retry: !1
	}, yi), E = w && T.data?.found ? T.data : null, D = h ?? (E?.address || p.address), O = !!(E && bl(D) === bl(E.address)), te = bl(D) === bl(p.address) && (_ === void 0 || _.trim() === p.username), ne = xl(i, D, _?.trim(), e && !te && !!t.local_client_detection), re = te ? p : ne.data?.found ? ne.data : null, ie = _ ?? (re?.username || (O ? E?.username : "") || ""), k = y ?? (re?.save_path || (O ? E?.save_path : "") || ""), ae = (O || _l(D)) && k ? m.filter((e) => Sl(e.root) === Sl(k)) : [], A = x ?? (re?.media_root || (ae.length === 1 ? ae[0].root : "")), oe = JSON.stringify([bl(D), ie.trim()]), [se, ce] = (0, Z.useState)({
		identity: "",
		value: ""
	}), le = se.identity === oe ? se.value : "", ue = (e) => ce({
		identity: oe,
		value: e
	}), [j, de] = (0, Z.useState)(null), [fe, pe] = (0, Z.useState)(""), M = Y(), me = ml(), { errors: he } = me, ge = (0, Z.useId)();
	(0, Z.useEffect)(() => {
		g(void 0), C.current++, b(void 0), S(void 0), v(void 0);
	}, [
		p.address,
		p.save_path,
		p.media_root,
		p.username
	]);
	let _e = s ? {
		qbittorrent_address: D,
		qbittorrent_save_path: k,
		qbittorrent_media_root: A,
		qbittorrent_username: ie,
		qbittorrent_password: le
	} : {
		address: D,
		username: ie,
		password: le,
		save_path: k,
		media_root: A
	}, ve = (e, t) => {
		let n = !!hl(D), r = {
			address: (t || n || !p.address) && !n ? q("errors.downloadRpc.address", "", { client: o }) : wl(D, o),
			savePath: t || !n ? "" : k.trim() ? Tl(k) : q("errors.downloadRpc.directory", ""),
			mediaRoot: t || !n ? "" : A ? A && !m.some((e) => e.root.toLowerCase() === A.toLowerCase()) ? q("errors.downloads.notLocalRoot", "", {
				root: A,
				known: m.map((e) => e.root)
			}) : "" : q("labels.downloadsQbittorrent.mediaRootMissing", "")
		};
		return pe(""), me.check(e, r) ? !0 : (de(null), !1);
	}, ye = (e, t = !1) => {
		let n = e.currentTarget.form;
		if (!ve(n, !0)) return;
		let r = C.current;
		M.run("check", (e) => W(c, {
			..._e,
			...t ? {
				save_path: "",
				qbittorrent_save_path: ""
			} : {}
		}, "POST", e), (e) => {
			de(e), r === C.current && (t || !k.trim()) && e.save_path && b(e.save_path), pe(""), e.ok ? u(J("settings:connectionCheck.passed", { service: o })) : d(f, Dl(e)[0] || J("settings:connectionCheck.details"));
		}, (e) => {
			let t = K(e);
			pe(t), d(f, t);
		});
	}, be = (e) => {
		if (!w) {
			ye(e, !0);
			return;
		}
		let t = C.current;
		M.run("read", () => T.refetch({ throwOnError: !0 }), (e) => {
			if (t !== C.current) return;
			if (!e.data?.found) {
				pe(J("settings:localDownload.notFound", { name: o }));
				return;
			}
			let n = e.data;
			g(n.address), v(n.username), b(n.save_path), S(void 0), de(null);
		}, (e) => pe(K(e)));
	}, xe = () => void M.run("forget", (e) => W(Cl + "/local/" + i + "/forget", {
		address: D,
		username: ie
	}, "POST", e), (e) => {
		n(e), ue(""), yi.invalidateQueries({ queryKey: ["download-profile", i] }), r(J("settings:localDownload.credentialRemoved"));
	}, (e) => pe(K(e))), Se = (e) => {
		e.preventDefault(), ve(e.currentTarget, !1) && M.run("save", (e) => W(l, _e, "POST", e), (e) => {
			let { report: t, qbittorrent_report: i, ...a } = e;
			n(a), ue(""), de(i || null), pe(""), r(J("settings:localDownload.saved"));
		}, (e) => pe(K(e)));
	}, Ce = El(t, o);
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		title: J("settings:localDownload.title"),
		onSubmit: Se,
		children: [
			Ce.length ? /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "error",
				title: J("settings:localDownload.needsAttention"),
				children: Ce.join("\n")
			}) }) : null,
			/* @__PURE__ */ (0, $.jsxs)(H, { children: [
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(It, { children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": "settings.localDownload.client",
						children: J("settings:localDownload.client")
					}) }), /* @__PURE__ */ (0, $.jsx)(kn, {
						"aria-label": J("settings:localDownload.client"),
						selectedKey: i,
						isDisabled: !!M.busy,
						onSelectionChange: (e) => {
							typeof e == "string" && al(e) && a(e);
						},
						children: Object.entries(il).map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(jn, {
							id: e,
							textValue: t,
							children: /* @__PURE__ */ (0, $.jsx)(Bn, {
								source: e,
								label: t
							})
						}, e))
					})]
				}),
				/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:localDownload.help") }),
				O && E && /* @__PURE__ */ (0, $.jsx)(L, { children: J(E.rpc_enabled === !1 ? "settings:localDownload.detectedDisabled" : "settings:localDownload.detected", { name: o }) }),
				w && T.error && /* @__PURE__ */ (0, $.jsx)(P, { children: K(T.error) }),
				ne.error && /* @__PURE__ */ (0, $.jsx)(P, { children: K(ne.error) }),
				/* @__PURE__ */ (0, $.jsx)(R, {
					label: J("settings:localDownload.address", { name: o }),
					placeholder: i === "aria2" ? "http://127.0.0.1:6800" : s ? J("settings:localDownload.addressPlaceholder") : "http://127.0.0.1:9091",
					autoComplete: "off",
					maxLength: 200,
					value: D,
					isDisabled: !t.available,
					"data-settings-field": "address",
					validationBehavior: "aria",
					isInvalid: !!he.address,
					hint: he.address,
					onBlur: () => {
						D.trim() && me.update("address", wl(D, o));
					},
					onChange: (e) => {
						M.cancel(), g(e), C.current++, b(void 0), S(void 0), v(void 0), ue(""), de(null), me.update("address");
					}
				}),
				i !== "aria2" && /* @__PURE__ */ (0, $.jsx)(R, {
					label: J("settings:localDownload.username", { name: o }),
					autoComplete: "username",
					maxLength: 200,
					value: ie,
					isDisabled: !t.available,
					onChange: (e) => {
						M.cancel(), v(e), ue(""), b(void 0), S(void 0), de(null);
					}
				}),
				/* @__PURE__ */ (0, $.jsx)(R, {
					label: i === "aria2" ? J("settings:localDownload.rpcSecret") : J("settings:localDownload.password", { name: o }),
					type: "password",
					autoComplete: "current-password",
					maxLength: 400,
					placeholder: re?.password_set ? J("settings:shared.savedLeaveBlank") : i === "aria2" ? "rpc-secret" : J("settings:localDownload.passwordPlaceholder", { name: o }),
					value: le,
					isDisabled: !t.available,
					onChange: ue
				}),
				re?.password_set && /* @__PURE__ */ (0, $.jsx)("div", { children: /* @__PURE__ */ (0, $.jsx)(N, {
					type: "button",
					variant: "secondary",
					disabled: !t.available || !!M.busy,
					onClick: xe,
					children: J(i === "aria2" ? "settings:localDownload.clearSecret" : "settings:localDownload.clearPassword")
				}) }),
				/* @__PURE__ */ (0, $.jsx)(xa, {
					canBrowse: _l(D),
					label: J("settings:localDownload.savePath"),
					placeholder: J("settings:localDownload.savePathPlaceholder"),
					autoComplete: "off",
					maxLength: 500,
					value: k,
					isDisabled: !t.available,
					"data-settings-field": "savePath",
					validationBehavior: "aria",
					isInvalid: !!he.savePath,
					hint: he.savePath || J("settings:localDownload.savePathHint", { name: o }),
					onBlur: () => me.update("savePath", Tl(k)),
					onChange: (e) => {
						C.current++, b(e), me.update("savePath");
					}
				}, D),
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-1",
					children: [
						/* @__PURE__ */ (0, $.jsx)(It, { children: J("settings:localDownload.mediaRoot") }),
						m.length ? /* @__PURE__ */ (0, $.jsx)(kn, {
							"aria-label": J("settings:localDownload.mediaRoot"),
							selectedKey: A || null,
							"aria-describedby": he.mediaRoot ? ge : void 0,
							"data-settings-field": "mediaRoot",
							validationBehavior: "aria",
							isInvalid: !!he.mediaRoot,
							isDisabled: !t.available,
							placeholder: J("settings:localDownload.mediaRootPlaceholder"),
							onSelectionChange: (e) => {
								S(e === null ? "" : String(e)), me.update("mediaRoot");
							},
							children: m.map((e) => /* @__PURE__ */ (0, $.jsxs)(jn, {
								id: e.root,
								glyph: "folder-open",
								textValue: J("shell:format.withNote", {
									text: e.label,
									note: e.root
								}),
								children: [
									e.label,
									" · ",
									e.root
								]
							}, e.root))
						}) : he.mediaRoot ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:localDownload.noLocalRoots", { section: J("navigation:configurationSections.library") }) }) : /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:localDownload.noLocalRoots", { section: J("navigation:configurationSections.library") }) }),
						he.mediaRoot && m.length ? /* @__PURE__ */ (0, $.jsx)(Ft, {
							id: ge,
							role: "alert",
							children: he.mediaRoot
						}) : null,
						/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:localDownload.mediaRootHelp") })
					]
				}),
				fe ? /* @__PURE__ */ (0, $.jsx)(P, { children: fe }) : null
			] }),
			j ? /* @__PURE__ */ (0, $.jsxs)(H, {
				divided: !0,
				children: [
					/* @__PURE__ */ (0, $.jsx)("h4", {
						className: "text-body-medium text-text-primary",
						"data-copy-key": "settings.connectionCheck.results",
						children: J("settings:connectionCheck.results")
					}),
					/* @__PURE__ */ (0, $.jsxs)(Pt, { children: [
						/* @__PURE__ */ (0, $.jsx)(F, {
							term: J("settings:localDownload.version"),
							children: j.version || J("settings:shared.notFound")
						}),
						s && /* @__PURE__ */ (0, $.jsx)(F, {
							term: "WebAPI",
							children: j.webapi_version || J("settings:shared.notFound")
						}),
						/* @__PURE__ */ (0, $.jsx)(F, {
							term: J("settings:localDownload.savePath"),
							children: j.save_path || J("settings:shared.notSet")
						}),
						/* @__PURE__ */ (0, $.jsx)(F, {
							term: J("settings:localDownload.mediaRoot"),
							children: j.media_root || J("settings:localDownload.mappingPending")
						})
					] }),
					j.problems.length ? /* @__PURE__ */ (0, $.jsx)(z, {
						tone: "error",
						title: J("settings:localDownload.checkFailed"),
						children: Dl(j).join("\n")
					}) : null
				]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(I, {
				status: t.available ? void 0 : J("settings:cloudDownload.primaryOnly"),
				children: [
					/* @__PURE__ */ (0, $.jsx)(N, {
						type: "button",
						variant: "secondary",
						disabled: !t.available || !!M.busy,
						onClick: be,
						children: J("settings:localDownload.reread")
					}),
					/* @__PURE__ */ (0, $.jsx)(N, {
						type: "button",
						variant: "secondary",
						disabled: !t.available || M.busy === "save",
						...G(M.busy === "check"),
						leadingIcon: M.busy === "check" ? He : void 0,
						onClick: ye,
						children: J("settings:cloudDownload.testConnection")
					}),
					/* @__PURE__ */ (0, $.jsx)(N, {
						type: "submit",
						disabled: !t.available || M.busy === "check",
						...G(M.busy === "save"),
						leadingIcon: M.busy === "save" ? He : void 0,
						children: J("settings:shared.saveSettings")
					})
				]
			})
		]
	});
}
// src/react/settings/download-settings.tsx
var Al = "/api/configuration/downloads", jl = "/api/configuration/downloads/check", Ml = "/api/configuration/downloads/folder", Nl = "/api/configuration/downloads/pikpak/login", Pl = "/api/configuration/downloads/pikpak/logout", Fl = "/api/configuration/downloads/pikpak/browser-login", Il = 2e3, Ll = 9e5, Rl = vi("pikpak"), zl = (e) => (e.problems ?? []).map((t, n) => {
	let r = e.problem_codes?.[n];
	return r?.code ? q(r.code, t, r.params) : t;
}), Bl = (e) => e.missing.map((t, n) => q(e.missing_codes?.[n] ?? "", t));
function Vl({ initial: e, receipt: t, active: n, issues: r }) {
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [r, e ? /* @__PURE__ */ (0, $.jsx)(Hl, {
		initial: e,
		receipt: t,
		active: n
	}) : null] });
}
function Hl({ initial: e, receipt: t, active: n = !0 }) {
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)("");
	(0, Z.useEffect)(() => {
		i((t) => ({
			...t,
			media_sources: e.media_sources,
			pikpak_roots: e.pikpak_roots,
			local_roots: e.local_roots
		}));
	}, [
		e.media_sources,
		e.pikpak_roots,
		e.local_roots
	]);
	let s = r.media_sources ?? [], c = s.includes("pikpak"), l = r.available && !!r.local_client_detection && (!r.config.clouddrive_address || _l(r.config.clouddrive_address)), u = X({
		queryKey: ["local-clouddrive-address"],
		queryFn: ({ signal: e }) => U(Al + "/clouddrive/local", e),
		enabled: n && l,
		refetchOnMount: "always",
		refetchOnWindowFocus: !0,
		gcTime: 0,
		refetchInterval: 3e4,
		retry: !1
	}, yi), d = l && u.data?.address || "", [f, p] = (0, Z.useState)(!1);
	(0, Z.useEffect)(() => {
		d && p(!0);
	}, [d]);
	let m = f || s.some((e) => Je.includes(e)) || !!(d || r.config.clouddrive_address), h = c && (r.pikpak.logged_in || !!a.trim());
	return /* @__PURE__ */ (0, $.jsx)(rl, { entries: [
		c && {
			id: "downloads-pikpak",
			label: J("settings:pikpakAccount.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Jl, {
				state: r,
				settle: i,
				receipt: t,
				username: a,
				setUsername: o
			})
		},
		m && {
			id: "downloads-cloud",
			label: J("settings:cloudDownload.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Ul, {
				state: r,
				settle: i,
				receipt: t,
				pikpakAccount: h,
				active: n,
				localAddress: d,
				readLocal: (e, t) => e ? U("/api/configuration/downloads/clouddrive/local?address=" + encodeURIComponent(e), t).then((e) => e.address) : u.refetch({ throwOnError: !0 }).then((e) => e.data?.address || "")
			})
		},
		{
			id: "downloads-local",
			label: J("settings:localDownload.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Ol, {
				active: n,
				state: r,
				settle: i,
				receipt: t
			})
		},
		{
			id: "downloads-browser",
			label: J("settings:javBrowser.title"),
			content: /* @__PURE__ */ (0, $.jsx)(dl, {
				receipt: t,
				hasCloud: m,
				active: n,
				refreshKey: JSON.stringify([
					r.media_sources,
					r.config,
					r.token_set,
					r.pikpak.logged_in,
					r.qbittorrent,
					r.local_clients,
					r.local_roots
				])
			})
		}
	] });
}
function Ul({ state: e, settle: t, receipt: n, pikpakAccount: r, active: i, localAddress: a, readLocal: o }) {
	let { checked: s, checkFailed: c } = va(), l = J("settings:connectionCheck.action", { service: "CloudDrive2" }), [u, d] = (0, Z.useState)(e.config), [f, p] = (0, Z.useState)(!1), m = !f && a ? a : u.clouddrive_address, h = bl(m) === bl(e.config.clouddrive_address), g = xl("clouddrive2", m, void 0, i && !h && !!e.local_client_detection), [_, v] = (0, Z.useState)(!1), y = {
		...u,
		clouddrive_address: m,
		targets: _ || h ? u.targets : g.data?.targets || {},
		pikpak_root: _ || h ? u.pikpak_root : g.data?.pikpak_root || ""
	}, b = h ? e.token_set : !!g.data?.password_set, [x, S] = (0, Z.useState)({
		origin: "",
		value: ""
	}), C = bl(m) === x.origin ? x.value : "", ee = (e) => S({
		origin: bl(m),
		value: e
	}), [w, T] = (0, Z.useState)(String(e.config.wait_hours)), [E, D] = (0, Z.useState)(null), [O, te] = (0, Z.useState)(""), [ne, re] = (0, Z.useState)(Kl), [ie, k] = (0, Z.useState)(""), ae = Y(), A = ml(), { errors: oe } = A, se = (0, Z.useRef)(!1), ce = e.media_sources ?? [], le = ce.includes("115"), ue = ce.includes("pikpak"), j = (e) => y.targets[e] ?? "", de = (e, t) => {
		v(!0), d({
			...y,
			targets: {
				...y.targets,
				[e]: t
			}
		});
	}, fe = (t) => {
		ae.cancel(), p(!0), ee("");
		let n = bl(t) === bl(e.config.clouddrive_address);
		d({
			...y,
			clouddrive_address: t,
			targets: n ? e.config.targets : {},
			pikpak_root: n ? e.config.pikpak_root : ""
		}), v(!1), D(null), re(Kl), k(""), A.clear();
	}, pe = () => void ae.run("read", async (e) => {
		let t = !m || _l(m) ? await o(m, e) : m;
		if (!t) throw Error(J("settings:cloudDownload.localNotFound"));
		let n = bl(m) !== bl(t);
		return {
			targetAddress: t,
			changed: n,
			next: await W(jl, {
				clouddrive_address: t,
				token: n ? "" : C,
				target: n ? "" : j("115"),
				pikpak_root: n ? "" : y.pikpak_root,
				pikpak_account: r,
				read_public: !0
			}, "POST", e)
		};
	}, ({ targetAddress: e, changed: t, next: n }) => {
		t && fe(e), me(n, {
			address: !1,
			target: t || !j("115"),
			root: t || !y.pikpak_root
		});
	}, (e) => k(K(e))), M = le && !(!ne.target || ne.target.exists || j("115") !== ne.target.path), me = (e, t, n = "") => {
		let r = t.target ? e.suggested_target : null, i = !!(r && n && r.path === n), a = t.root ? e.suggested_pikpak_root : "";
		(r || a) && v(!0), t.address && e.address && C && S({
			origin: bl(e.address),
			value: C
		}), d((n) => ({
			...n,
			clouddrive_address: t.address && !n.clouddrive_address ? e.address : n.clouddrive_address,
			targets: r && !i && !n.targets[115] ? {
				...n.targets,
				115: r.path
			} : n.targets,
			pikpak_root: n.pikpak_root || a
		})), D(e), te(t.address ? e.address : ""), re({
			target: r,
			root: a,
			saved: i
		}), k("");
	}, he = (e) => {
		let t = gl(e);
		return t ? q(t, "", { label: "CloudDrive2" }) : "";
	}, ge = (e) => yl(e) ? q("errors.downloads.targetIsRoot", "") : "", _e = () => w.trim() ? /^[+-]?\d+$/.test(w.trim()) ? Number(w) < 1 || Number(w) > e.max_wait_hours ? q("errors.downloads.waitHoursOutOfRange", "", { max: e.max_wait_hours }) : "" : q("errors.downloads.waitHoursNotNumber", "") : "";
	(0, Z.useEffect)(() => {
		if (!i || se.current || (se.current = !0, !h || !e.available || !e.config.clouddrive_address || !e.token_set)) return;
		let t = {
			address: !1,
			target: !e.config.targets[115],
			root: !e.config.pikpak_root
		};
		ae.run("auto", (e) => U(jl, e), (e) => me(e, t), (e) => k(K(e)));
	}, [i]);
	let ve = (e) => {
		if (e.preventDefault(), k(""), !A.check(e.currentTarget, {
			address: he(y.clouddrive_address),
			target115: le ? ge(j("115")) || (M ? J("settings:cloudDownload.createOrPick") : "") : "",
			targetPikPak: ue ? ge(j("pikpak")) : "",
			hours: _e()
		})) return;
		let i = !j("115").trim(), a = {
			clouddrive_address: m,
			targets: y.targets,
			pikpak_root: y.pikpak_root,
			edition_preferences: y.edition_preferences,
			wait_hours: w.trim(),
			token: C,
			pikpak_account: r
		};
		ae.run("save", (e) => W(Al + "/cloud/save", a, "POST", e), (e) => {
			let { report: r, ...a } = e;
			t(a), d(a.config), v(!1), T(String(a.config.wait_hours)), ee(""), r ? me(r, {
				address: !a.config.clouddrive_address,
				target: i,
				root: !a.config.pikpak_root
			}, a.config.targets[115] ?? "") : (D(null), te(""), re(Kl), k("")), n(J("settings:shared.settingsSaved"));
		}, (e) => k(K(e)));
	}, ye = (e) => {
		if (k(""), !A.check(e.currentTarget.form, {
			address: he(y.clouddrive_address),
			token: hl(y.clouddrive_address) && !b && !C.trim() ? q("errors.downloadsClouddrive.tokenMissing", "") : "",
			target115: le ? ge(j("115")) : ""
		})) {
			D(null);
			return;
		}
		let t = {
			address: !hl(y.clouddrive_address),
			target: !j("115").trim(),
			root: !y.pikpak_root
		}, n = {
			clouddrive_address: y.clouddrive_address,
			token: C,
			target: j("115"),
			pikpak_root: y.pikpak_root,
			pikpak_account: r
		};
		ae.run("check", (e) => W(jl, n, "POST", e), (e) => {
			me(e, t), e.ok ? s(J("settings:connectionCheck.passed", { service: "CloudDrive2" })) : c(l, zl(e)[0] || J("settings:connectionCheck.details"));
		}, (e) => {
			let t = K(e);
			k(t), c(l, t);
		});
	}, be = (e) => {
		let t = {
			clouddrive_address: y.clouddrive_address,
			token: C,
			path: e,
			pikpak_root: y.pikpak_root,
			pikpak_account: r
		};
		ae.run("folder", (e) => W(Ml, t, "POST", e), (t) => {
			D(t), re((t) => ({
				...t,
				target: {
					path: e,
					exists: !0
				}
			})), A.update("target115"), k(""), n(J("settings:cloudDownload.directoryCreated"));
		}, (e) => k(K(e)));
	}, xe = E?.target_choices ?? [];
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "download",
		title: J("settings:cloudDownload.title"),
		onSubmit: ve,
		children: [
			e.problems?.length ? /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "error",
				title: J("settings:cloudDownload.needsAttention"),
				children: zl(e).join("\n")
			}) }) : null,
			/* @__PURE__ */ (0, $.jsxs)(H, { children: [
				/* @__PURE__ */ (0, $.jsx)(R, {
					label: J("settings:cloudDownload.cloudDriveUrl"),
					placeholder: J("settings:cloudDownload.addressPlaceholder"),
					autoComplete: "off",
					maxLength: 200,
					"data-settings-field": "address",
					validationBehavior: "aria",
					isInvalid: !!oe.address,
					hint: oe.address || J("settings:cloudDownload.cloudDriveUrlHelp"),
					value: y.clouddrive_address,
					isDisabled: !e.available,
					onBlur: () => A.update("address", he(y.clouddrive_address)),
					onChange: fe
				}),
				/* @__PURE__ */ (0, $.jsx)(R, {
					label: J("settings:cloudDownload.apiToken"),
					type: "password",
					autoComplete: "off",
					maxLength: 400,
					placeholder: J(b ? "settings:shared.savedLeaveBlank" : "settings:cloudDownload.tokenPlaceholder"),
					"data-settings-field": "token",
					validationBehavior: "aria",
					isInvalid: !!oe.token,
					hint: oe.token || J("settings:cloudDownload.apiTokenHelp"),
					value: C,
					isDisabled: !e.available,
					onChange: (e) => {
						ee(e), A.update("token");
					}
				}),
				le ? /* @__PURE__ */ (0, $.jsx)(R, {
					label: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "115",
						label: J("settings:cloudDownload.target115")
					}),
					placeholder: J("settings:cloudDownload.targetPlaceholder"),
					autoComplete: "off",
					maxLength: 300,
					"data-settings-field": "target115",
					validationBehavior: "aria",
					isInvalid: !!(oe.target115 || M),
					hint: oe.target115 || J(M ? "settings:cloudDownload.directoryMissing" : "settings:cloudDownload.target115Help"),
					onBlur: () => A.update("target115", ge(j("115"))),
					value: j("115"),
					isDisabled: !e.available,
					onChange: (e) => {
						de("115", e), A.update("target115");
					}
				}) : null,
				le && xe.length > 1 && /* @__PURE__ */ (0, $.jsx)(kn, {
					"aria-label": J("settings:cloudDownload.chooseMappedTarget"),
					placeholder: J("settings:cloudDownload.chooseMappedTarget"),
					selectedKey: xe.includes(j("115")) ? j("115") : null,
					onSelectionChange: (e) => {
						e !== null && de("115", String(e));
					},
					children: xe.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
						id: e,
						glyph: "folder-open",
						children: e
					}, e))
				}),
				ue ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(R, {
					label: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "pikpak",
						label: J("settings:cloudDownload.targetPikpak")
					}),
					placeholder: J("settings:cloudDownload.pikpakPathPlaceholder"),
					autoComplete: "off",
					maxLength: 300,
					"data-settings-field": "targetPikPak",
					validationBehavior: "aria",
					isInvalid: !!oe.targetPikPak,
					hint: oe.targetPikPak || J("settings:cloudDownload.targetPikpakHelp"),
					onBlur: () => A.update("targetPikPak", ge(j("pikpak"))),
					value: j("pikpak"),
					isDisabled: !e.available,
					onChange: (e) => {
						de("pikpak", e), A.update("targetPikPak");
					}
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(It, { children: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "pikpak",
						label: J("settings:cloudDownload.pikpakRootDirectory")
					}) }), e.pikpak_roots.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(kn, {
						"aria-label": J("settings:cloudDownload.pikpakRootDirectory"),
						selectedKey: y.pikpak_root || null,
						isDisabled: !e.available || !r,
						placeholder: J("settings:cloudDownload.rootPlaceholder"),
						onSelectionChange: (e) => {
							v(!0), d({
								...y,
								pikpak_root: e === null ? "" : String(e)
							});
						},
						children: e.pikpak_roots.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
							id: e,
							glyph: "folder-open",
							children: e
						}, e))
					}), /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:cloudDownload.pikpakRootDirectoryHelp") })] }) : /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:cloudDownload.addPikpakMount") })]
				})] }) : null,
				/* @__PURE__ */ (0, $.jsx)(ht, {
					label: J("settings:cloudDownload.maxWait"),
					minValue: 1,
					maxValue: e.max_wait_hours,
					"data-settings-field": "hours",
					validationBehavior: "aria",
					isInvalid: !!oe.hours,
					hint: oe.hours || J("settings:cloudDownload.waitHint", { max: e.max_wait_hours }),
					onBlur: () => A.update("hours", _e()),
					value: w,
					isDisabled: !e.available,
					onChange: (e) => {
						T(e), A.update("hours");
					}
				}),
				/* @__PURE__ */ (0, $.jsx)(Gl, {
					values: y.edition_preferences ?? [],
					disabled: !e.available,
					onChange: (e) => d((t) => ({
						...t,
						edition_preferences: e
					}))
				})
			] }),
			ae.busy === "auto" ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(Ue, {
					kind: "radar",
					label: J("settings:cloudDownload.checking")
				})
			}) : null,
			E ? /* @__PURE__ */ (0, $.jsx)(ql, {
				report: E,
				detected: O,
				suggested: ne,
				create: e.available ? be : void 0,
				creating: ae.busy === "folder"
			}) : null,
			g.error && /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: K(g.error) })
			}),
			ie || ae.error ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: ie || ae.error })
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(I, {
				status: e.available ? void 0 : J("settings:cloudDownload.primaryOnly"),
				children: [
					/* @__PURE__ */ (0, $.jsx)(N, {
						type: "button",
						variant: "secondary",
						onClick: pe,
						disabled: !e.available || !!ae.busy,
						children: J("settings:localDownload.reread")
					}),
					/* @__PURE__ */ (0, $.jsx)(N, {
						variant: "secondary",
						onClick: ye,
						disabled: !e.available,
						...G(ae.busy === "check"),
						children: J("settings:cloudDownload.testConnection")
					}),
					/* @__PURE__ */ (0, $.jsx)(N, {
						type: "submit",
						disabled: !e.available,
						...G(ae.busy === "save"),
						children: J("settings:shared.saveSettings")
					})
				]
			})
		]
	});
}
var Wl = Object.keys(wt);
function Gl({ values: e, disabled: t, onChange: n }) {
	let r = J("settings:cloudDownload.editionPreferences"), i = [...e, ...Wl.filter((t) => !e.includes(t))], a = Object.fromEntries(Wl.map((e) => [e, br(e)])), o = {
		label: r,
		keys: i,
		defaults: Wl,
		commit: n
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-2",
		role: "group",
		"aria-label": r,
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-1",
				children: [/* @__PURE__ */ (0, $.jsx)(It, { children: r }), /* @__PURE__ */ (0, $.jsx)(L, { children: J(e.length ? "settings:cloudDownload.editionPreferencesHelp" : "settings:cloudDownload.editionPreferencesDefault") })]
			}),
			/* @__PURE__ */ (0, $.jsx)(Qt, {
				order: o,
				labels: a,
				fixed: t ? i : [],
				reset: !1,
				render: (e) => /* @__PURE__ */ (0, $.jsx)("small", {
					className: _r("javedition", wt[e]),
					children: a[e]
				})
			}),
			e.length ? /* @__PURE__ */ (0, $.jsx)(N, {
				type: "button",
				variant: "secondary",
				size: "small",
				className: "self-start",
				disabled: t,
				onClick: () => n([]),
				children: J("settings:cloudDownload.resetEditionPreferences")
			}) : null
		]
	});
}
var Kl = {
	target: null,
	root: "",
	saved: !1
};
function ql({ report: e, detected: t, suggested: n, create: r, creating: i }) {
	let a = n.target, o = !!(t || a || n.root || e.permissions.length || e.folder || e.quota);
	return !o && !e.problems.length ? null : /* @__PURE__ */ (0, $.jsxs)(H, {
		divided: !0,
		children: [
			/* @__PURE__ */ (0, $.jsx)("h4", {
				className: "text-body-medium text-text-primary",
				"data-copy-key": "settings.connectionCheck.results",
				children: J("settings:connectionCheck.results")
			}),
			o ? /* @__PURE__ */ (0, $.jsxs)(Pt, { children: [
				t ? /* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:cloudDownload.cloudDriveUrl"),
					children: J("settings:cloudDownload.detectedAddress", { address: t })
				}) : null,
				a?.exists ? /* @__PURE__ */ (0, $.jsx)(F, {
					term: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "115",
						label: J("settings:cloudDownload.target115")
					}),
					children: n.saved ? J("settings:cloudDownload.filledSaved", { path: a.path }) : J("settings:cloudDownload.filledPending", { path: a.path })
				}) : null,
				a && !a.exists ? /* @__PURE__ */ (0, $.jsxs)(F, {
					term: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "115",
						label: J("settings:cloudDownload.target115")
					}),
					children: [J("settings:cloudDownload.pathMissing", { path: a.path }), r ? /* @__PURE__ */ (0, $.jsx)(N, {
						variant: "secondary",
						size: "small",
						onClick: () => r(a.path),
						...G(i),
						children: J("settings:cloudDownload.createDirectory")
					}) : null]
				}) : null,
				n.root ? /* @__PURE__ */ (0, $.jsx)(F, {
					term: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "pikpak",
						label: J("settings:cloudDownload.pikpakRoot")
					}),
					children: J("settings:cloudDownload.filledPending", { path: n.root })
				}) : null,
				e.permissions.length ? /* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:cloudDownload.offlinePermissions"),
					children: e.missing.length ? Bl(e).map((e) => /* @__PURE__ */ (0, $.jsx)(lt, {
						variant: "caption",
						color: "yellow",
						children: J("settings:cloudDownload.missingPermission", { permission: e })
					}, e)) : /* @__PURE__ */ (0, $.jsx)(lt, {
						variant: "caption",
						color: "lime",
						children: J("settings:cloudDownload.permissionsComplete")
					})
				}) : null,
				e.folder ? /* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:cloudDownload.targetDirectory"),
					children: e.folder.can_offline ? J("settings:cloudDownload.offlineSupported", { path: e.folder.path }) : J("settings:cloudDownload.offlineUnsupported", { path: e.folder.path })
				}) : null,
				e.quota ? /* @__PURE__ */ (0, $.jsx)(F, {
					term: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "115",
						label: J("settings:cloudDownload.quota115")
					}),
					children: J("settings:cloudDownload.quotaLeft", {
						count: e.quota.left,
						total: e.quota.total
					})
				}) : null
			] }) : null,
			zl(e).map((e) => /* @__PURE__ */ (0, $.jsx)(P, { children: e }, e))
		]
	});
}
function Jl({ state: e, settle: t, receipt: n, username: r, setUsername: i }) {
	let [a, o] = (0, Z.useState)(""), s = ml(), [c, l] = (0, Z.useState)(!1), [u, d] = (0, Z.useState)(""), [f, p] = (0, Z.useState)(""), [m, h] = (0, Z.useState)(""), g = Y(), _ = e.pikpak, v = e.pikpak_browser, y = v.state === "waiting";
	(0, Z.useEffect)(() => {
		if (!y) return;
		let e = new AbortController();
		return hi({
			signal: e.signal,
			everyMs: Il,
			limitMs: Ll,
			read: (e) => U(Fl, e),
			apply: (e) => {
				t(e), e.pikpak_browser.state === "done" ? n(J("settings:pikpakAccount.signedInReceipt")) : e.pikpak_browser.state !== "waiting" && h(ni(e.pikpak_browser));
			},
			done: (e) => e.pikpak_browser.state !== "waiting",
			failed: (e) => p(K(e))
		}), () => e.abort();
	}, [y]);
	let b = () => {
		h(""), g.run("browser", (e) => W(Fl, {}, "POST", e), (e) => {
			t(e), p("");
		}, (e) => p(K(e)));
	}, x = () => {
		g.run("cancel", (e) => W(`${Fl}/cancel`, {}, "POST", e), (e) => {
			t(e), p(""), h(ni(e.pikpak_browser));
		}, (e) => p(K(e)));
	}, S = (e) => {
		if (e.preventDefault(), _.logged_in || (p(""), !s.check(e.currentTarget, {
			username: r.trim() ? "" : J("settings:pikpakAccount.accountRequired"),
			password: a ? "" : J("settings:pikpakAccount.passwordRequired")
		}))) return;
		let i = {
			username: r,
			password: a,
			remember: c
		};
		g.run("login", (e) => W(Nl, i, "POST", e), (e) => {
			t(e.settings), p(""), e.ok ? (d(""), o(""), n(J("settings:pikpakAccount.signedInReceipt"))) : d(e.captcha_url ?? "");
		}, (e) => p(K(e)));
	}, C = () => {
		g.run("logout", (e) => W(Pl, {}, "POST", e), (e) => {
			t(e), p(""), n(J("settings:pikpakAccount.signedOutReceipt"));
		}, (e) => p(K(e)));
	}, ee = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(R, {
			label: J("settings:shared.account"),
			placeholder: J("settings:pikpakAccount.usernamePlaceholder"),
			autoComplete: "username",
			maxLength: 200,
			"data-settings-field": "username",
			validationBehavior: "aria",
			isInvalid: !!s.errors.username,
			hint: s.errors.username,
			value: r,
			isDisabled: !e.available,
			onChange: (e) => {
				i(e), s.update("username");
			}
		}),
		/* @__PURE__ */ (0, $.jsx)(R, {
			label: J("settings:shared.password"),
			type: "password",
			autoComplete: "current-password",
			maxLength: 200,
			"data-settings-field": "password",
			validationBehavior: "aria",
			isInvalid: !!s.errors.password,
			hint: s.errors.password,
			value: a,
			isDisabled: !e.available,
			onChange: (e) => {
				o(e), s.update("password");
			}
		}),
		/* @__PURE__ */ (0, $.jsx)(ct, {
			isSelected: c,
			isDisabled: !e.available,
			onChange: l,
			children: J("settings:pikpakAccount.rememberPassword")
		}),
		u ? /* @__PURE__ */ (0, $.jsx)(z, {
			tone: "warning",
			title: J("settings:pikpakAccount.captchaTitle"),
			extra: /* @__PURE__ */ (0, $.jsx)("div", {
				className: "pt-2",
				children: /* @__PURE__ */ (0, $.jsx)(At, {
					href: u,
					children: J("settings:pikpakAccount.openCaptcha")
				})
			}),
			children: J("settings:pikpakAccount.captchaHelp")
		}) : null
	] }), w = /* @__PURE__ */ (0, $.jsx)(N, {
		type: "submit",
		variant: "primary",
		disabled: !e.available || y,
		...G(g.busy === "login"),
		children: J("settings:shared.signIn")
	}), T = v.state === "timeout" || v.state === "failed";
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "pikpak",
		title: J("settings:pikpakAccount.title"),
		icon: /* @__PURE__ */ (0, $.jsx)(Rl, {}),
		onSubmit: S,
		aside: /* @__PURE__ */ (0, $.jsx)(Hn, {
			tone: _.logged_in ? "success" : y ? "progress" : T ? "error" : "neutral",
			children: _.logged_in ? J("settings:pikpakAccount.signedIn") : J(y ? "settings:pikpakAccount.waiting" : T ? "settings:pikpakAccount.incomplete" : "settings:pikpakAccount.notSignedIn")
		}),
		children: [
			_.logged_in ? /* @__PURE__ */ (0, $.jsxs)(Pt, { children: [/* @__PURE__ */ (0, $.jsx)(F, {
				term: J("settings:shared.account"),
				children: _.username || J("settings:pikpakAccount.signedIn")
			}), _.method === "browser" ? /* @__PURE__ */ (0, $.jsx)(F, {
				term: J("settings:pikpakAccount.method"),
				children: J("settings:pikpakAccount.browserMethod")
			}) : /* @__PURE__ */ (0, $.jsx)(F, {
				term: J("settings:shared.password"),
				children: _.remember ? J("settings:pikpakAccount.passwordSaved") : J("settings:pikpakAccount.passwordNotSaved")
			})] }) : /* @__PURE__ */ (0, $.jsxs)(H, { children: [m ? T ? /* @__PURE__ */ (0, $.jsx)(P, { children: m }) : /* @__PURE__ */ (0, $.jsx)(L, {
				role: "status",
				children: m
			}) : null, ee] }),
			f || g.error ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: f || g.error })
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(I, {
				status: !_.logged_in && y ? /* @__PURE__ */ (0, $.jsx)(Ue, {
					kind: "clock",
					label: ni(v) || J("settings:pikpakAccount.waitingBrowser")
				}) : null,
				children: _.logged_in ? /* @__PURE__ */ (0, $.jsx)(N, {
					variant: "secondary",
					onClick: C,
					disabled: !e.available,
					...G(g.busy === "logout"),
					children: J("settings:shared.signOut")
				}) : /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [v.available ? y ? /* @__PURE__ */ (0, $.jsx)(N, {
					variant: "secondary",
					type: "button",
					onClick: x,
					...G(g.busy === "cancel"),
					children: J("settings:shared.cancel")
				}) : /* @__PURE__ */ (0, $.jsx)(N, {
					variant: "secondary",
					type: "button",
					onClick: b,
					disabled: !e.available,
					...G(g.busy === "browser"),
					children: J("settings:pikpakAccount.browserSignIn")
				}) : null, w] })
			})
		]
	});
}
// src/react/settings/general-settings.tsx
var Yl = "/api/configuration/startup";
function Xl({ active: e, initial: t, receipt: n }) {
	let r = X({
		queryKey: ["configuration", "startup"],
		queryFn: ({ signal: e }) => U(Yl, e),
		enabled: e,
		initialData: t
	});
	return r.data ? /* @__PURE__ */ (0, $.jsx)(Zl, {
		startup: r.data,
		receipt: n
	}) : e ? /* @__PURE__ */ (0, $.jsx)(B, {
		guide: "startup",
		title: J("settings:startup.title"),
		children: r.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
			tone: "error",
			action: /* @__PURE__ */ (0, $.jsx)(N, {
				variant: "secondary",
				size: "small",
				...G(r.isFetching),
				onClick: () => void r.refetch(),
				children: J("settings:shared.reload")
			}),
			children: K(r.error)
		}) : /* @__PURE__ */ (0, $.jsx)("div", {
			role: "status",
			"aria-busy": "true",
			className: "px-4 py-3",
			children: /* @__PURE__ */ (0, $.jsx)("span", { className: "block h-4 w-36 rounded-md bg-background-tertiary-default" })
		})
	}) : null;
}
function Zl({ startup: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.enabled), [i, a] = (0, Z.useState)(e.silent), [o, s] = (0, Z.useState)(e.desktop), c = Y(), l = e.available && !e.desktop_message, u = dr(e, "desktop_message"), d = dr(e, "message");
	return e.available ? /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "startup",
		title: J("settings:startup.title"),
		onSubmit: (r) => {
			r.preventDefault(), e.available && c.run("save", (e) => W(Yl, {
				enabled: n,
				silent: i,
				desktop: o
			}, "POST", e), () => t(J("settings:shared.settingsSaved")));
		},
		children: [
			/* @__PURE__ */ (0, $.jsxs)(hn, { children: [
				/* @__PURE__ */ (0, $.jsx)(V, {
					label: J("settings:startup.launchAtStartup"),
					description: J("settings:startup.launchAtStartupHelp"),
					children: /* @__PURE__ */ (0, $.jsx)(Un, {
						"aria-label": J("settings:startup.launchAtStartup"),
						isSelected: n,
						isDisabled: !e.available,
						onChange: r
					})
				}),
				/* @__PURE__ */ (0, $.jsx)(V, {
					label: J("settings:startup.trayOnly"),
					description: J("settings:startup.trayOnlyHelp"),
					children: /* @__PURE__ */ (0, $.jsx)(Un, {
						"aria-label": J("settings:startup.trayOnly"),
						isSelected: i,
						isDisabled: !e.available || !n,
						onChange: a
					})
				}),
				e.desktop_message_code === "labels.desktopStartup.noDesktop" ? null : /* @__PURE__ */ (0, $.jsx)(V, {
					label: J("settings:startup.desktopShortcut"),
					description: u || void 0,
					children: /* @__PURE__ */ (0, $.jsx)(Un, {
						"aria-label": J("settings:startup.desktopShortcut"),
						isSelected: o,
						isDisabled: !l,
						onChange: s
					})
				})
			] }),
			d || c.error ? /* @__PURE__ */ (0, $.jsxs)(H, {
				divided: !0,
				children: [d ? /* @__PURE__ */ (0, $.jsx)(L, { children: d }) : null, c.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: c.error }) : null]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
				type: "submit",
				disabled: !e.available,
				...G(c.busy === "save"),
				children: J("settings:shared.saveSettings")
			}) })
		]
	}) : /* @__PURE__ */ (0, $.jsx)(B, {
		guide: "startup",
		title: J("settings:startup.title"),
		children: /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(L, { children: d }) })
	});
}
// src/react/settings/ledger-backup-settings.tsx
var Ql = "/api/configuration/ledger-backups", $l = 1500, eu = 36e5, tu = (e) => (/* @__PURE__ */ new Date(e.modified_at * 1e3)).toLocaleString(Xr);
function nu(e) {
	return [e.source === "manual" ? J("settings:databaseBackups.manual") : J("settings:databaseBackups.automatic", { purpose: q(`ledgerBackup.purpose.${e.purpose_code}`, e.purpose) }), Ar(e.bytes)].join(" · ");
}
function ru({ job: e, task: t, label: n }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"aria-live": "polite",
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)(qn, {
			embedded: !0,
			kind: er(t, e.stage_code),
			label: [n, Ui(e)].filter(Boolean).join(" · "),
			value: e.done || 0,
			total: e.total
		}), /* @__PURE__ */ (0, $.jsx)(Kn, {})]
	});
}
function iu({ receipt: e }) {
	let [t, n] = (0, Z.useState)(null), [r, i] = (0, Z.useState)(""), a = Y(), o = t?.backup.status === "running", s = t?.restore.status === "running", c = o || s, l = (0, Z.useRef)({
		backup: !1,
		restore: !1
	});
	if ((0, Z.useEffect)(() => {
		let e = new AbortController();
		return U(Ql, e.signal).then(n, (t) => {
			e.signal.aborted || i(String(t?.message || t));
		}), () => e.abort();
	}, []), (0, Z.useEffect)(() => {
		if (!c) return;
		let e = new AbortController();
		return hi({
			signal: e.signal,
			everyMs: $l,
			limitMs: eu,
			read: (e) => U(Ql, e),
			apply: n,
			done: (e) => e.backup.status !== "running" && e.restore.status !== "running"
		}), () => e.abort();
	}, [c]), (0, Z.useEffect)(() => {
		if (t) for (let n of ["backup", "restore"]) {
			let r = t[n];
			r.status === "running" ? l.current[n] = !0 : l.current[n] && (l.current[n] = !1, r.status === "complete" && e(n === "backup" ? J("settings:databaseBackups.backedUp", { name: r.name }) : J("settings:databaseBackups.restored", { name: r.saved })));
		}
	}, [t]), !t && !r) return /* @__PURE__ */ (0, $.jsx)(Cn, {
		label: J("settings:databaseBackups.loading"),
		html: ai
	});
	if (!t) return /* @__PURE__ */ (0, $.jsx)(B, {
		id: "ledgerBackups",
		guide: "ledger-backups",
		title: J("settings:databaseBackups.title"),
		children: /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: r }) })
	});
	let u = () => void a.run("backup", (e) => W(`${Ql}/backup`, {}, "POST", e), n), d = (e) => void pr({
		title: J("settings:databaseBackups.restoreTitle"),
		danger: !0,
		body: J("settings:databaseBackups.restoreBody", {
			time: tu(e),
			details: nu(e)
		}),
		confirmLabel: J("settings:databaseBackups.replaceCurrent"),
		onConfirm: async () => {
			l.current.restore = !0, n(await W(`${Ql}/restore`, {
				id: e.id,
				confirm: !0
			}));
		}
	}), f = [t.backup, t.restore].find((e) => e.status === "failed"), p = t.last_restore, m = o ? J("settings:databaseBackups.backingUp") : s ? J("settings:databaseBackups.restoring") : t.backups.length ? J("settings:databaseBackups.count", { count: t.backups.length }) : J("settings:databaseBackups.empty");
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		id: "ledgerBackups",
		guide: "ledger-backups",
		title: J("settings:databaseBackups.title"),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(H, { children: [
				/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:databaseBackups.help") }),
				t.writer ? null : /* @__PURE__ */ (0, $.jsxs)(L, { children: [J("settings:databaseBackups.notPrimary"), dr(t, "writer_reason")] }),
				o ? /* @__PURE__ */ (0, $.jsx)(ru, {
					job: t.backup,
					task: "ledger-backup",
					label: J("settings:databaseBackups.backupProgress")
				}) : null,
				s ? /* @__PURE__ */ (0, $.jsx)(ru, {
					job: t.restore,
					task: "ledger-restore",
					label: J("settings:databaseBackups.restoreProgress")
				}) : null,
				f ? /* @__PURE__ */ (0, $.jsx)(P, { children: ni(f, "error") || J("settings:databaseBackups.jobIncomplete") }) : null,
				p ? p.outcome === "kept" || p.outcome === "completed" ? /* @__PURE__ */ (0, $.jsx)(L, { children: dr(p, "message") }) : /* @__PURE__ */ (0, $.jsx)(P, { children: dr(p, "message") }) : null,
				a.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: a.error }) : null
			] }),
			t.backups.length ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "border-t border-separator-border",
				"data-ledger-backups": "",
				children: /* @__PURE__ */ (0, $.jsx)(hn, { children: t.backups.map((e) => /* @__PURE__ */ (0, $.jsx)(V, {
					label: tu(e),
					description: nu(e),
					children: /* @__PURE__ */ (0, $.jsx)(N, {
						variant: "secondary",
						disabled: !t.writer || c,
						onClick: () => d(e),
						children: J("settings:databaseBackups.restore")
					})
				}, e.id)) })
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(I, {
				status: /* @__PURE__ */ (0, $.jsx)("p", { children: m }),
				children: /* @__PURE__ */ (0, $.jsx)(N, {
					disabled: c,
					onClick: u,
					...G(a.busy === "backup" || o),
					children: J("settings:databaseBackups.backUpNow")
				})
			})
		]
	});
}
// src/react/boardui/components/base/time-field/time-field.tsx
var au = "rounded-md px-0.5 text-body-regular text-text-primary tabular-nums caret-transparent outline-none transition-colors duration-100 ease-out data-[placeholder]:text-text-tertiary data-[type=literal]:px-0 data-[type=literal]:text-text-tertiary data-[focused]:bg-accent-500 data-[focused]:text-white data-[disabled]:text-input-disabled-text";
function ou({ label: e, hint: t, tooltip: n, size: r = "medium", icon: i = jr, className: a, fieldClassName: o, ...s }) {
	return /* @__PURE__ */ (0, $.jsx)(Js, {
		...s,
		className: _r("group flex w-full flex-col items-start gap-1", a),
		children: ({ isInvalid: a }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			e ? /* @__PURE__ */ (0, $.jsx)(Ht, {
				isRequired: s.isRequired,
				isInvalid: a,
				tooltip: n,
				children: e
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "relative w-full",
				children: [/* @__PURE__ */ (0, $.jsx)(Ys, {
					className: (e) => _r(Yr(e, r), "peer block cursor-text whitespace-nowrap text-body-regular", i ? "ps-[34px]" : "ps-3", o),
					children: (e) => /* @__PURE__ */ (0, $.jsx)(Qs, {
						segment: e,
						className: au
					})
				}), i ? /* @__PURE__ */ (0, $.jsx)(i, {
					"aria-hidden": !0,
					className: _r("pointer-events-none absolute start-2 top-1/2 size-5 -translate-y-1/2 text-foreground-icon-tertiary", "peer-data-[invalid]:text-foreground-icon-error peer-data-[disabled]:text-input-disabled-foreground")
				}) : null]
			}),
			t ? /* @__PURE__ */ (0, $.jsx)(Rt, {
				isInvalid: a,
				children: t
			}) : null
		] })
	});
}
// src/react/settings/background-work-settings.tsx
var su = "/api/configuration/background-work", cu = ["background-work-settings"], lu = {
	loudness_idle: "loudness",
	playback_cache_idle: "playbackCache",
	previews_idle: "previews",
	timeline_idle: "timeline",
	images_idle: "images",
	precompute_idle: "idlePages",
	precompute: "precompute"
}, uu = (e) => J("settings:backgroundWork." + e);
function du({ name: e, control: t = !1 }) {
	return /* @__PURE__ */ (0, $.jsx)("span", {
		"data-copy-key": "settings.backgroundWork." + e,
		"data-copy-interact": t ? "" : void 0,
		children: uu(e)
	});
}
function fu({ saved: e, ready: t, disabled: n, save: r }) {
	let [i, a] = (0, Z.useState)(!!e), [o, s] = (0, Z.useState)(() => O(e?.start ?? "01:00")), [c, l] = (0, Z.useState)(() => O(e?.end ?? "06:00"));
	(0, Z.useEffect)(() => {
		a(!!e), s(O(e?.start ?? "01:00")), l(O(e?.end ?? "06:00"));
	}, [e?.start, e?.end]);
	let u = o?.toString().slice(0, 5), d = c?.toString().slice(0, 5), f = !!u && u === d, p = (0, Z.useId)(), m = i && (!u || !d || f), h = i ? u !== e?.start || d !== e?.end : e !== null;
	return /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": uu("windowLabel"),
		noValidate: !0,
		className: "border-b border-separator-border",
		onSubmit: (e) => {
			e.preventDefault(), t && !n && h && (i ? u && d && !m && r({
				start: u,
				end: d
			}) : r(null));
		},
		children: [
			/* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "min-w-40 flex-1",
					children: [/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-regular text-text-primary",
						children: /* @__PURE__ */ (0, $.jsx)(du, { name: "windowLabel" })
					}), /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: /* @__PURE__ */ (0, $.jsx)(du, { name: "windowHelp" })
					})]
				}), /* @__PURE__ */ (0, $.jsxs)(En, {
					"aria-label": uu("windowLabel"),
					selectedKeys: [i ? "range" : "all"],
					isDisabled: !t || n,
					onSelectionChange: (e) => a(e.has("range")),
					children: [/* @__PURE__ */ (0, $.jsx)(Dn, {
						id: "all",
						"data-copy-interact": "",
						children: /* @__PURE__ */ (0, $.jsx)(du, { name: "allHours" })
					}), /* @__PURE__ */ (0, $.jsx)(Dn, {
						id: "range",
						"data-copy-interact": "",
						children: /* @__PURE__ */ (0, $.jsx)(du, { name: "setHours" })
					})]
				})]
			}) }),
			i ? /* @__PURE__ */ (0, $.jsxs)(H, {
				divided: !0,
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex max-w-xs gap-3",
					children: [/* @__PURE__ */ (0, $.jsx)(ou, {
						className: "min-w-0 flex-1",
						label: /* @__PURE__ */ (0, $.jsx)(du, {
							name: "startTime",
							control: !0
						}),
						hourCycle: 24,
						value: o,
						onChange: s,
						isDisabled: n,
						validationBehavior: "aria",
						isInvalid: f,
						"aria-describedby": f ? p : void 0
					}), /* @__PURE__ */ (0, $.jsx)(ou, {
						className: "min-w-0 flex-1",
						label: /* @__PURE__ */ (0, $.jsx)(du, {
							name: "endTime",
							control: !0
						}),
						hourCycle: 24,
						value: c,
						onChange: l,
						isDisabled: n,
						validationBehavior: "aria",
						isInvalid: f,
						"aria-describedby": f ? p : void 0
					})]
				}), f ? /* @__PURE__ */ (0, $.jsx)(Ft, {
					id: p,
					role: "alert",
					children: uu("differentTimes")
				}) : null]
			}) : null,
			h ? /* @__PURE__ */ (0, $.jsx)(I, {
				className: "rounded-b-none",
				children: /* @__PURE__ */ (0, $.jsx)(N, {
					type: "submit",
					size: "small",
					disabled: !t || n || m,
					children: /* @__PURE__ */ (0, $.jsx)(du, {
						name: "saveWindow",
						control: !0
					})
				})
			}) : null
		]
	});
}
function pu({ receipt: e }) {
	let t = X({
		queryKey: cu,
		queryFn: ({ signal: e }) => U(su, e)
	}), n = Y(), r = (t) => void n.run("save", (e) => W(su, t, "POST", e), (t) => {
		yi.setQueryData(cu, t), e(J("settings:shared.settingsSaved"));
	});
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		id: "backgroundWork",
		title: uu("title"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(fu, {
				saved: t.data?.window ?? null,
				ready: !!t.data,
				disabled: !!n.busy,
				save: (e) => r({ window: e })
			}),
			/* @__PURE__ */ (0, $.jsx)(hn, { children: Object.keys(lu).map((e) => /* @__PURE__ */ (0, $.jsx)(wa, {
				label: /* @__PURE__ */ (0, $.jsx)(du, {
					name: lu[e],
					control: !0
				}),
				description: /* @__PURE__ */ (0, $.jsx)(du, { name: lu[e] + "Help" }),
				children: /* @__PURE__ */ (0, $.jsx)(Un, {
					"aria-label": uu(lu[e]),
					isSelected: t.data?.[e] ?? !1,
					isDisabled: !t.data || !!n.busy,
					onChange: (t) => r({ [e]: t })
				})
			}, e)) }),
			t.error ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(dn, {
					titleKey: "settings:backgroundWork.loadFailed",
					query: t
				})
			}) : null,
			n.error ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: n.error })
			}) : null
		]
	});
}
// src/react/settings/docker-update.tsx
var mu = 3e3, hu = 9e5;
async function gu(e, t, n) {
	let r = "";
	return await hi({
		read: n.read || ((e) => U("/api/client-updates", e)),
		apply: (t) => {
			let n = t.runtime?.version;
			n && n !== e && (r = n);
		},
		done: () => !!r,
		signal: t,
		everyMs: mu,
		limitMs: Math.max(1, n.limitMs),
		pause: n.pause
	}), t.aborted ? null : r ? {
		state: "done",
		version: r
	} : { state: "timeout" };
}
function _u(e) {
	let [t, n] = (0, Z.useState)({ state: "idle" }), r = Y(), i = (0, Z.useRef)(0), [a, o] = (0, Z.useState)("");
	return (0, Z.useEffect)(() => {
		if (t.state !== "updating") return;
		let r = new AbortController();
		return gu(e, r.signal, { limitMs: hu - (Date.now() - i.current) }).then((e) => {
			e && n(e);
		}), () => r.abort();
	}, [t.state, e]), {
		job: t,
		run: () => r.run("docker-update", (e) => (o(""), W("/api/configuration/docker-update", {}, "POST", e)), () => {
			i.current = Date.now(), n({ state: "updating" });
		}, (e) => {
			let t = e instanceof Ke ? e.body : null;
			t?.message_code === "errors.dockerUpdate.tokenMismatch" && t.message_params?.command ? (o(t.message_params.command), r.setError(J("settings:dockerUpdate.tokenRecovery"))) : r.setError(K(e));
		}),
		busy: r.busy === "docker-update",
		error: r.error,
		recoveryCommand: a
	};
}
function vu({ job: e }) {
	return e.state === "updating" ? /* @__PURE__ */ (0, $.jsx)(qn, {
		embedded: !0,
		kind: "clock",
		label: J("settings:dockerUpdate.updating")
	}) : e.state === "done" ? /* @__PURE__ */ (0, $.jsx)(L, {
		role: "status",
		children: J("settings:dockerUpdate.done", { version: e.version })
	}) : e.state === "timeout" ? /* @__PURE__ */ (0, $.jsxs)(H, { children: [
		/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:dockerUpdate.timeout") }),
		/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:dockerUpdate.panelLogs") }),
		/* @__PURE__ */ (0, $.jsx)(Ct, {
			summary: J("settings:dockerUpdate.logsLabel"),
			children: /* @__PURE__ */ (0, $.jsx)(ft, {
				label: J("settings:dockerUpdate.logsLabel"),
				steps: [{
					text: J("settings:dockerUpdate.watchtowerLog"),
					command: "docker compose logs watchtower"
				}, {
					text: J("settings:dockerUpdate.peachLog"),
					command: "docker compose logs peach"
				}]
			})
		})
	] }) : null;
}
// src/react/settings/release-updates.tsx
var yu = /* @__PURE__ */ new Set([
	"downloading",
	"verifying",
	"extracting",
	"preparing",
	"restarting",
	"installing"
]), bu = [
	65,
	75,
	90
], xu = 7, Su = "https://github.com/peach-mitao/peach/releases", Cu = /((?:[\w.-]+\/[\w.-]+)?#\d+)/;
function wu(e) {
	let [t, n] = e.split("#");
	return `https://github.com/${t || "peach-mitao/peach"}/issues/${n}`;
}
function Tu({ text: e }) {
	return /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: e.split("`").map((e, t) => t % 2 ? /* @__PURE__ */ (0, $.jsx)("code", {
		className: "wrap-anywhere rounded-sm bg-background-tertiary-default px-1 font-mono",
		children: e
	}, t) : e.split(Cu).map((e, n) => n % 2 ? /* @__PURE__ */ (0, $.jsx)("a", {
		href: wu(e),
		target: "_blank",
		rel: "noopener noreferrer",
		className: "text-accent-600 hover:underline",
		children: e
	}, `${t}-${n}`) : e)) });
}
function Eu({ notes: e }) {
	let t = Xr === "zh-CN" ? "zh-CN" : "en";
	return /* @__PURE__ */ (0, $.jsx)(Ct, {
		summary: J("settings:releaseUpdates.changelogTitle", { versions: ri(e.map((e) => e.version)) }),
		children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex flex-col gap-5 pt-3",
			children: e.map((e) => /* @__PURE__ */ (0, $.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, $.jsx)("h3", {
						className: "text-body-2-medium text-text-primary",
						children: e.version
					}), /* @__PURE__ */ (0, $.jsx)(At, {
						href: e.url,
						children: J("settings:releaseUpdates.releasePage")
					})]
				}), /* @__PURE__ */ (0, $.jsx)("ul", {
					className: "flex list-disc flex-col gap-1 ps-5 text-body-2-regular text-text-primary",
					children: e[t].map((e, t) => /* @__PURE__ */ (0, $.jsxs)("li", { children: [e.title ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "text-body-2-medium",
						children: J("settings:releaseUpdates.highlightTitle", { title: e.title })
					}) : null, /* @__PURE__ */ (0, $.jsx)(Tu, { text: e.text })] }, t))
				})]
			}, e.version))
		})
	});
}
function Du({ initial: e, initialJob: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(t || {
		state: "idle",
		progress: 0
	}), { snapshot: o, failures: s } = Qi(), c = (0, Z.useRef)(o), l = Y(), { checked: u, checkFailed: d } = va(), f = (0, Z.useRef)(!1), p = (0, Z.useRef)(!0), m = yu.has(i.state), h = _u(e.current_version), g = n.state === "available" && !!n.one_click?.available, _ = h.job.state === "updating", v = n.installation_code === "standalone", y = () => void pr({
		title: J("settings:releaseUpdates.oneClickUpdate"),
		body: J("settings:releaseUpdates.dockerUpdateBody", { version: n.latest_version || "" }),
		confirmLabel: J("settings:releaseUpdates.startUpdate"),
		cancelLabel: J("settings:shared.cancel"),
		onConfirm: h.run
	});
	(0, Z.useEffect)(() => (p.current = !0, () => {
		p.current = !1;
	}), []);
	let b = async () => {
		let e = await W("/api/configuration/update-restart", {});
		p.current && a(e), sr();
	}, x = () => void pr({
		title: J("settings:releaseUpdates.updateReady"),
		body: J("settings:releaseUpdates.installAfterRestart", { version: i.version || "" }),
		confirmLabel: J("settings:releaseUpdates.restartNow"),
		cancelLabel: J("settings:shared.later"),
		onConfirm: b
	});
	(0, Z.useEffect)(() => {
		i.state !== "ready" || f.current || (f.current = !0, x());
	}, [i.state]), (0, Z.useEffect)(() => {
		if (!o || o === c.current) return;
		let e = o.update_job;
		a(e), o.release.checked_at && r(o.release), e.state === "complete" && r((t) => ({
			...t,
			current_version: e.version || t.current_version,
			state: "current",
			message: J("settings:releaseUpdates.latestTestBuild")
		}));
	}, [o]);
	let S = () => {
		m || (f.current = !1, l.run("download", (e) => W("/api/configuration/update", {}, "POST", e), (e) => {
			a(e), sr();
		}));
	}, C = () => void l.run("check", (e) => U("/api/configuration/updates", e), (e) => {
		r(e);
		let t = Ri(e);
		e.state === "error" ? d(J("settings:releaseUpdates.check"), t) : u(t || J("settings:releaseUpdates.checkDone"));
	}, (t) => {
		let n = K(t);
		r({
			...e,
			state: "error"
		}), l.setError(n), d(J("settings:releaseUpdates.check"), n);
	}), ee = s >= xu ? J("settings:releaseUpdates.connectionLost") : "", w = l.error || ee || h.error, T = Ri(n), E = n.installation_code === "standalone" && (n.state === "available" || i.state !== "idle") ? n.package_kind : void 0, D = E === "update" ? J("settings:releaseUpdates.updatePackageHelp") : E === "full" ? J("settings:releaseUpdates.includesMediaTools") : E === "installer" ? J("settings:releaseUpdates.installerHelp") : "", O = i.state === "downloading" && i.total ? `${((i.downloaded || 0) / 1048576).toFixed(1)} / ${(i.total / 1048576).toFixed(1)} MB` : `${i.progress}%`;
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		id: "releaseUpdates",
		guide: "updates",
		title: J("settings:releaseUpdates.check"),
		aside: /* @__PURE__ */ (0, $.jsx)(Hn, {
			tone: w || n.state === "error" || i.state === "error" || h.job.state === "timeout" ? "error" : m || _ ? "progress" : h.job.state === "done" ? "success" : n.state === "available" ? "warning" : n.state === "unchecked" ? "neutral" : "success",
			children: w || n.state === "error" || i.state === "error" ? J("settings:releaseUpdates.checkIncomplete") : h.job.state === "timeout" ? J("settings:releaseUpdates.updateIncomplete") : m ? J("settings:releaseUpdates.preparing") : _ ? J("settings:releaseUpdates.updating") : h.job.state === "done" ? J("settings:releaseUpdates.updated") : i.state === "ready" ? J("settings:releaseUpdates.readyToInstall") : n.state === "available" ? J("settings:releaseUpdates.updateAvailable") : n.state === "unchecked" ? J("settings:releaseUpdates.notChecked") : J("settings:releaseUpdates.checkDone")
		}),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(Pt, { children: [
				/* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:releaseUpdates.currentVersion"),
					children: h.job.state === "done" ? h.job.version : n.current_version
				}),
				/* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:releaseUpdates.installation"),
					children: q(`release.installation.${n.installation_code}`, n.installation)
				}),
				/* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:releaseUpdates.channel"),
					children: q(`release.channel.${n.channel_code}`, n.channel)
				}),
				/* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:releaseUpdates.latestVersion"),
					children: n.latest_version || J("settings:shared.notFound")
				}),
				E ? /* @__PURE__ */ (0, $.jsxs)(F, {
					term: J("settings:releaseUpdates.package"),
					children: [J(E === "update" ? "settings:releaseUpdates.appUpdatePackage" : E === "installer" ? "settings:releaseUpdates.macosDiskImage" : "settings:releaseUpdates.appAndTools"), n.asset_size ? ` · ${(n.asset_size / 1048576).toFixed(1)} MB` : ""]
				}) : null
			] }),
			D ? /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(L, { children: D }) }) : null,
			n.state === "unchecked" && !n.checked_at && !w && i.state === "idle" ? null : /* @__PURE__ */ (0, $.jsxs)(H, {
				divided: !0,
				children: [
					n.checked_at ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:releaseUpdates.checkedAt", { time: (/* @__PURE__ */ new Date(n.checked_at * 1e3)).toLocaleString(Xr) }) }) : null,
					h.job.state === "done" ? null : n.state === "available" && !w ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(z, {
						tone: "info",
						title: J("settings:releaseUpdates.updateAvailable"),
						children: T
					}), n.notes?.length ? /* @__PURE__ */ (0, $.jsx)(Eu, { notes: n.notes }) : null] }) : w || n.state === "error" ? /* @__PURE__ */ (0, $.jsx)(P, { children: w || T }) : n.state === "unchecked" ? null : /* @__PURE__ */ (0, $.jsx)(L, {
						role: "status",
						children: T
					}),
					n.state === "available" && !w && !g && h.job.state === "idle" && n.steps?.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:releaseUpdates.containerPanel") }),
						/* @__PURE__ */ (0, $.jsx)(Ct, {
							summary: J("settings:releaseUpdates.updateOnHost"),
							children: /* @__PURE__ */ (0, $.jsx)(ft, {
								label: J("settings:releaseUpdates.updateOnHost"),
								steps: n.steps.map((e) => ({
									...e,
									text: q(`release.dockerStep.${e.id}`, e.text)
								}))
							})
						}),
						/* @__PURE__ */ (0, $.jsx)(L, { children: (n.one_click?.reason ? dr(n.one_click, "reason") : "") || J("settings:releaseUpdates.watchtowerHint") })
					] }) : null,
					h.recoveryCommand && w === h.error ? /* @__PURE__ */ (0, $.jsx)(Ct, {
						summary: J("settings:releaseUpdates.updateOnHost"),
						children: /* @__PURE__ */ (0, $.jsx)(dt, { command: h.recoveryCommand })
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(vu, { job: h.job }),
					i.state === "error" ? /* @__PURE__ */ (0, $.jsx)(P, { children: ni(i) }) : null,
					i.state !== "idle" && i.state !== "error" ? /* @__PURE__ */ (0, $.jsxs)("div", {
						"aria-live": "polite",
						className: "flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, $.jsx)(un, {
								label: J("settings:releaseUpdates.progressLabel"),
								value: i.progress,
								stops: bu
							}),
							/* @__PURE__ */ (0, $.jsxs)(L, { children: [
								J("settings:releaseUpdates.progressSteps"),
								" ",
								ni(i)
							] }),
							/* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(Ge, { value: O }) })
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(I, {
				status: /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, $.jsx)(At, {
							href: "https://peach.video/#download",
							children: J("settings:shared.officialSite")
						}),
						/* @__PURE__ */ (0, $.jsx)(At, {
							href: "https://github.com/peach-mitao/peach",
							children: "GitHub"
						}),
						/* @__PURE__ */ (0, $.jsx)(At, {
							href: n.release_url || Su,
							children: J("settings:releaseUpdates.releasePage")
						})
					]
				}),
				children: [
					/* @__PURE__ */ (0, $.jsx)(N, {
						variant: "ghost",
						onClick: () => document.dispatchEvent(new Event(fn)),
						children: J("settings:releaseUpdates.whatsNew")
					}),
					/* @__PURE__ */ (0, $.jsx)(N, {
						variant: i.state === "ready" || g || n.state === "available" && v ? "secondary" : "primary",
						disabled: m || _,
						onClick: C,
						...G(l.busy === "check"),
						children: J("settings:releaseUpdates.check")
					}),
					h.job.state === "done" ? /* @__PURE__ */ (0, $.jsx)(N, {
						variant: "primary",
						onClick: () => window.location.reload(),
						children: J("settings:releaseUpdates.refreshPage")
					}) : g ? /* @__PURE__ */ (0, $.jsx)(N, {
						variant: "primary",
						onClick: y,
						...G(_ || h.busy),
						children: J("settings:releaseUpdates.oneClickUpdate")
					}) : null,
					n.state === "available" && n.in_app_update && i.state !== "ready" ? /* @__PURE__ */ (0, $.jsx)(N, {
						variant: "primary",
						onClick: S,
						...G(m || l.busy === "download"),
						children: J("settings:releaseUpdates.downloadAndInstall")
					}) : n.state === "available" && v && n.asset_url ? /* @__PURE__ */ (0, $.jsx)(qe, {
						variant: "primary",
						href: n.asset_url,
						children: J("settings:releaseUpdates.downloadNewVersion")
					}) : null,
					i.state === "ready" ? /* @__PURE__ */ (0, $.jsx)(N, {
						variant: "primary",
						onClick: x,
						children: J("settings:releaseUpdates.restartToInstall")
					}) : null
				]
			})
		]
	});
}
// src/react/settings/retention-settings.tsx
var Ou = "/api/configuration/retention", ku = ["retention-settings"], Au = [
	2,
	5,
	10,
	20
], ju = [
	30,
	90,
	183,
	365
], Mu = (e) => e === 183 ? J("settings:retention.halfYear") : e === 365 ? J("settings:retention.oneYear") : J("settings:retention.days", { count: e });
function Nu({ receipt: e }) {
	let t = X({
		queryKey: ku,
		queryFn: ({ signal: e }) => U(Ou, e)
	}), n = Y(), r = !t.data || !!n.busy, i = (t) => void n.run("save", (e) => W(Ou, t, "POST", e), (t) => {
		yi.setQueryData(ku, t), e(J("settings:shared.settingsSaved"));
	});
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		title: J("settings:retention.title"),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(hn, { children: [/* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:retention.backups"),
				description: J("settings:retention.backupsHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "backupKeepSetting",
					className: "shrink-0",
					children: /* @__PURE__ */ (0, $.jsx)(An, {
						"aria-label": J("settings:retention.backups"),
						selectedKey: String(t.data?.backup_keep ?? 5),
						isDisabled: r,
						onSelectionChange: (e) => {
							e !== null && i({ backup_keep: Number(e) });
						},
						children: Au.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
							id: String(e),
							children: J("settings:retention.copies", { count: e })
						}, e))
					})
				})
			}), /* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:retention.logs"),
				description: J("settings:retention.logsHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "logDaysSetting",
					className: "shrink-0",
					children: /* @__PURE__ */ (0, $.jsx)(An, {
						"aria-label": J("settings:retention.logs"),
						selectedKey: String(t.data?.log_days ?? 183),
						isDisabled: r,
						onSelectionChange: (e) => {
							e !== null && i({ log_days: Number(e) });
						},
						children: ju.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
							id: String(e),
							children: Mu(e)
						}, e))
					})
				})
			})] }),
			t.error ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(dn, {
					titleKey: "settings:retention.loadFailed",
					query: t
				})
			}) : null,
			n.error ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: n.error })
			}) : null
		]
	});
}
// src/react/settings/library-sharing-settings.tsx
function Pu({ value: e }) {
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("ul", {
		className: "list-disc space-y-2 pl-5",
		children: Li(e.fields, e.field_codes).map((e) => /* @__PURE__ */ (0, $.jsx)("li", { children: /* @__PURE__ */ (0, $.jsx)(L, { children: e }) }, e))
	}), /* @__PURE__ */ (0, $.jsx)(L, { children: dr(e, "notice") })] });
}
function Fu({ value: e }) {
	let t = e.participation, n = {
		"not-attempted": J("settings:librarySharing.notSent"),
		queued: J("settings:librarySharing.waiting"),
		accepted: J("settings:librarySharing.sent"),
		failed: J("settings:librarySharing.sendFailed"),
		unknown: J("settings:librarySharing.resultUnknown"),
		blocked: J("settings:librarySharing.blocked")
	}, r = {
		queued: "progress",
		accepted: "success",
		failed: "error",
		unknown: "warning",
		blocked: "warning"
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		e.consent_state === "needs-consent" ? /* @__PURE__ */ (0, $.jsxs)(H, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsx)(Hn, {
					tone: "warning",
					children: J("settings:librarySharing.needsConsent")
				})
			}), /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.fieldsChanged") })]
		}) : null,
		t ? /* @__PURE__ */ (0, $.jsxs)(H, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsx)(Pt, { children: /* @__PURE__ */ (0, $.jsx)(F, {
				term: J("settings:librarySharing.participation"),
				children: /* @__PURE__ */ (0, $.jsx)(Hn, {
					"aria-label": J("settings:librarySharing.participation"),
					tone: t.pending_state ? "progress" : r[t.status] || "neutral",
					children: t.pending_state ? t.pending_state === "disabled" ? J("settings:librarySharing.pendingOff") : J("settings:librarySharing.pendingOn") : n[t.status] || J("settings:librarySharing.resultUnknown")
				})
			}) }), e.last_sent_at ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.lastSentAt", { date: new Date(e.last_sent_at).toLocaleDateString(Xr) }) }) : null]
		}) : null,
		e.enabled && e.last_attempt?.snapshot_id ? /* @__PURE__ */ (0, $.jsxs)(H, {
			divided: !0,
			children: [
				/* @__PURE__ */ (0, $.jsxs)(Pt, { children: [/* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:librarySharing.snapshot"),
					children: /* @__PURE__ */ (0, $.jsx)(Hn, {
						tone: r[e.last_attempt.status || ""] || "neutral",
						children: n[e.last_attempt.status || ""] || J("settings:librarySharing.waitingData")
					})
				}), /* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:librarySharing.snapshotId"),
					children: e.last_attempt.snapshot_id
				})] }),
				e.last_attempt.raw_bytes !== void 0 && e.last_attempt.compressed_bytes !== void 0 ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.snapshotSizes", {
					raw: (e.last_attempt.raw_bytes / 1024).toFixed(1),
					compressed: (e.last_attempt.compressed_bytes / 1024).toFixed(1)
				}) }) : null,
				e.last_attempt.status === "accepted" ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.acceptedHelp") }) : null
			]
		}) : null,
		e.enabled && e.last_attempt?.status === "failed" ? /* @__PURE__ */ (0, $.jsxs)(H, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsx)(Hn, {
					tone: e.last_attempt.attempted ? "error" : "warning",
					children: e.last_attempt.attempted ? J("settings:librarySharing.uploadFailed") : J("settings:librarySharing.retryPending")
				})
			}), /* @__PURE__ */ (0, $.jsx)(P, { children: e.last_attempt.attempted ? J("settings:librarySharing.failedThisWeek") : J("settings:librarySharing.incomplete") })]
		}) : null,
		e.enabled && e.last_attempt?.status === "waiting-data" ? /* @__PURE__ */ (0, $.jsxs)(H, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsx)(Hn, { children: J("settings:librarySharing.waitingData") })
			}), /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.waitingDataHelp") })]
		}) : null,
		e.enabled && e.last_attempt?.status === "unknown" ? /* @__PURE__ */ (0, $.jsxs)(H, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsx)(Hn, {
					tone: "warning",
					children: J("settings:librarySharing.resultUnknown")
				})
			}), /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.resultUnknownHelp") })]
		}) : null
	] });
}
function Iu({ preview: e }) {
	let t = JSON.stringify(e.data, null, 2);
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.snapshotSizes", {
			raw: (e.bytes / 1024).toFixed(1),
			compressed: (e.compressed_bytes / 1024).toFixed(1)
		}) }),
		/* @__PURE__ */ (0, $.jsx)(ut, {
			code: t,
			language: "json",
			label: J("settings:librarySharing.previewLabel"),
			maxCharacters: 24e3
		}),
		t.length > 24e3 ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.truncated") }) : null
	] });
}
// src/react/settings/seed-sharing-details.tsx
function Lu() {
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)("ul", {
			className: "list-disc space-y-2 pl-5",
			children: [
				"works",
				"entities",
				"decisions",
				"images",
				"sources"
			].map((e) => /* @__PURE__ */ (0, $.jsx)("li", { children: /* @__PURE__ */ (0, $.jsx)(L, { children: J(`settings:seedSharing.${e}`) }) }, e))
		}),
		/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:seedSharing.excluded") }),
		/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:seedSharing.independent") }),
		/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:seedSharing.notice") })
	] });
}
function Ru({ value: e }) {
	let t = e.last_attempt.status;
	return /* @__PURE__ */ (0, $.jsxs)(H, {
		divided: !0,
		children: [
			/* @__PURE__ */ (0, $.jsx)(Hn, {
				className: "self-start",
				tone: t === "failed" ? "error" : t === "accepted" ? "success" : "neutral",
				children: J(t ? `settings:seedSharing.status.${t}` : "settings:librarySharing.notSent")
			}),
			t === "accepted" ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:seedSharing.acceptedHelp") }) : null,
			e.name_candidates && Object.values(e.name_candidates).some(Boolean) ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:seedSharing.names", { ...e.name_candidates }) }) : null
		]
	});
}
function zu({ preview: e }) {
	let t = JSON.stringify(e.data, null, 2);
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(ut, {
		code: t,
		language: "json",
		label: J("settings:seedSharing.previewData"),
		maxCharacters: 24e3
	}), t.length > 24e3 ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.truncated") }) : null] });
}
// src/react/settings/sharing-choice.tsx
function Bu({ label: e, description: t, selected: n, available: r, disabled: i, busy: a = !1, onChange: o }) {
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(hn, { children: /* @__PURE__ */ (0, $.jsx)(V, {
		label: e,
		description: t,
		children: /* @__PURE__ */ (0, $.jsx)(Un, {
			"aria-label": e,
			isSelected: n,
			isDisabled: i,
			onChange: o,
			...G(a)
		})
	}) }), r === !1 ? /* @__PURE__ */ (0, $.jsx)(H, {
		divided: !0,
		children: /* @__PURE__ */ (0, $.jsx)(Hn, {
			className: "self-start",
			children: J("settings:librarySharing.unavailable")
		})
	}) : null] });
}
// src/react/settings/community-sharing-settings.tsx
var Vu = "/api/configuration/community-sharing", Hu = ["community-sharing"];
async function Uu(e) {
	let t = await U(Vu, e);
	if (!t?.library || !t.metadata || !t.product_usage) throw Error(J("settings:communitySharing.readFailed"));
	return t;
}
function Wu(e) {
	let t = JSON.stringify({
		library: e.library.data,
		public_metadata: e.metadata.data
	}, null, 2), n = URL.createObjectURL(new Blob([t], { type: "application/json" })), r = document.createElement("a");
	r.href = n, r.download = "peach-community-sharing-preview.json", r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
}
function Gu({ title: e, children: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-body-semibold text-text-primary",
			children: e
		}), t]
	});
}
function Ku({ active: e, receipt: t }) {
	let n = ca(), r = X({
		queryKey: Hu,
		enabled: e,
		queryFn: ({ signal: e }) => Uu(e)
	}), [i, a] = (0, Z.useState)(null), o = (0, Z.useRef)(null);
	(0, Z.useEffect)(() => {
		i && o.current?.focus();
	}, [i]);
	let s = Y(), c = r.data, l = c?.library.enabled === !0, u = c?.metadata.enabled === !0, d = c?.product_usage.enabled === !0, f = l || u || d, p = l && u && d, m = c ? c.library.available && c.metadata.available && c.product_usage.available : void 0, h = f && !p, g = c?.library.participation, _ = c?.product_usage.delivery, v = !!(c && (c.library.consent_state === "needs-consent" || c.library.last_sent_at || c.library.last_attempt?.status || g?.pending_state || g?.status && g.status !== "not-attempted" || c.metadata.last_attempt.status || _ || Object.values(c.metadata.name_candidates ?? {}).some(Boolean))), y = (e) => n.setQueryData(Hu, e), b = () => void s.run("refresh", Uu, y), x = () => void s.run("preview", async (e) => {
		let [t, n] = await Promise.all([U("/api/configuration/library-sharing/preview", e), U("/api/configuration/seed-sharing/preview", e)]);
		return {
			library: t,
			metadata: n
		};
	}, a), S = (e) => void s.run("save", (t) => W(Vu, {
		enabled: e,
		...e && i ? {
			consent: !0,
			library: {
				token: i.library.token,
				schema: i.library.schema
			},
			metadata: {
				token: i.metadata.token,
				schema: i.metadata.schema
			}
		} : {}
	}, "POST", t), (e) => {
		y(e), a(null), e.failed?.length || t(J("settings:communitySharing.saved"));
	}, (e) => {
		s.setError(K(e)), r.refetch();
	});
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(Bu, {
			label: J("settings:communitySharing.enable"),
			description: J("settings:communitySharing.description"),
			selected: f,
			available: m,
			disabled: !c,
			busy: !!s.busy,
			onChange: (e) => e ? x() : S(!1)
		}),
		h ? /* @__PURE__ */ (0, $.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(Hn, {
				className: "self-start",
				tone: "warning",
				children: J("settings:communitySharing.partial")
			})
		}) : null,
		c && i ? /* @__PURE__ */ (0, $.jsx)("section", {
			"aria-labelledby": "community-sharing-preview",
			children: /* @__PURE__ */ (0, $.jsxs)(H, {
				divided: !0,
				children: [
					/* @__PURE__ */ (0, $.jsx)("h4", {
						id: "community-sharing-preview",
						ref: o,
						tabIndex: -1,
						className: "text-body-semibold text-text-primary",
						children: J("settings:communitySharing.previewTitle")
					}),
					/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:communitySharing.productUsageScope") }),
					/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.previewSummary", {
						count: i.library.data.library.length,
						uncoded: i.library.data.coverage.uncoded_items,
						size: (i.library.bytes / 1024).toFixed(1)
					}) }),
					/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:seedSharing.summary", {
						count: i.metadata.data.claims.length,
						omitted: i.metadata.data.omitted,
						size: (i.metadata.bytes / 1024).toFixed(1)
					}) }),
					/* @__PURE__ */ (0, $.jsx)(Ct, {
						summary: J("settings:communitySharing.previewDetails"),
						children: /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex min-w-0 flex-col gap-6",
							children: [/* @__PURE__ */ (0, $.jsxs)(Gu, {
								title: J("settings:communitySharing.study"),
								children: [/* @__PURE__ */ (0, $.jsx)(Pu, { value: c.library }), /* @__PURE__ */ (0, $.jsx)(Iu, { preview: i.library })]
							}), /* @__PURE__ */ (0, $.jsxs)(Gu, {
								title: J("settings:seedSharing.title"),
								children: [/* @__PURE__ */ (0, $.jsx)(Lu, {}), /* @__PURE__ */ (0, $.jsx)(zu, { preview: i.metadata })]
							})]
						})
					})
				]
			})
		}) : null,
		c?.failed?.length || r.isError || s.error ? /* @__PURE__ */ (0, $.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(P, { children: s.error || (c?.failed?.length ? J("settings:communitySharing.saveFailed") : J("settings:communitySharing.readFailed")) })
		}) : null,
		c && !i && v ? /* @__PURE__ */ (0, $.jsx)("div", {
			id: "seedSharing",
			children: /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsxs)(Ct, {
					summary: J("settings:communitySharing.deliveryStatus"),
					children: [
						_ ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:communitySharing.productDelivery." + _.status) }) : null,
						/* @__PURE__ */ (0, $.jsx)(Gu, {
							title: J("settings:communitySharing.study"),
							children: /* @__PURE__ */ (0, $.jsx)(Fu, { value: c.library })
						}),
						/* @__PURE__ */ (0, $.jsx)(Gu, {
							title: J("settings:seedSharing.title"),
							children: /* @__PURE__ */ (0, $.jsx)(Ru, { value: c.metadata })
						})
					]
				})
			})
		}) : null,
		/* @__PURE__ */ (0, $.jsx)(I, {
			status: c && !i && !v ? /* @__PURE__ */ (0, $.jsx)("span", {
				id: "seedSharing",
				children: /* @__PURE__ */ (0, $.jsx)(Hn, {
					"aria-label": J("settings:communitySharing.deliveryStatus"),
					children: J("settings:librarySharing.notSent")
				})
			}) : void 0,
			children: i ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
				/* @__PURE__ */ (0, $.jsx)(N, {
					variant: "secondary",
					onClick: () => a(null),
					children: J("settings:shared.cancel")
				}),
				/* @__PURE__ */ (0, $.jsx)(N, {
					variant: "secondary",
					onClick: () => Wu(i),
					children: J("settings:librarySharing.downloadPreview")
				}),
				p ? null : /* @__PURE__ */ (0, $.jsx)(N, {
					variant: "primary",
					disabled: !m,
					onClick: () => S(!0),
					...G(s.busy === "save"),
					children: J("settings:communitySharing.agree")
				})
			] }) : /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [v || f || r.isError ? /* @__PURE__ */ (0, $.jsx)(N, {
				variant: "secondary",
				onClick: b,
				...G(s.busy === "refresh"),
				children: J("settings:communitySharing.refresh")
			}) : null, /* @__PURE__ */ (0, $.jsx)(N, {
				variant: "secondary",
				disabled: !c,
				onClick: x,
				...G(s.busy === "preview"),
				children: J(h ? "settings:communitySharing.complete" : "settings:communitySharing.preview")
			})] })
		})
	] });
}
// src/react/settings/remote-reporting-settings.tsx
function qu({ value: e, onChange: t, busy: n = !1 }) {
	return /* @__PURE__ */ (0, $.jsx)(Bu, {
		label: J("settings:dataSharing.reportErrors"),
		description: J("settings:dataSharing.reportErrorsHelp"),
		selected: e.usage && e.errors,
		available: e.available,
		busy: n,
		onChange: (n) => t({
			...e,
			usage: n,
			errors: n
		})
	});
}
function Ju({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), i = Y(), a = Object.values(n.delivery ?? {}).flatMap((e) => e.last_sent_at ? [Date.parse(e.last_sent_at)] : []).filter(Number.isFinite), o = a.length ? Math.max(...a) : null;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(qu, {
			value: n,
			busy: i.busy === "save",
			onChange: (e) => {
				i.run("save", (t) => W("/api/configuration/remote-reporting", {
					usage: e.usage,
					errors: e.errors
				}, "POST", t), (e) => {
					r(e), t(J("settings:diagnosticsReporting.saved"));
				});
			}
		}),
		/* @__PURE__ */ (0, $.jsxs)(H, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsxs)(Ct, {
				summary: J("settings:diagnosticsReporting.fieldsAndRules"),
				children: [
					/* @__PURE__ */ (0, $.jsx)(L, { children: q(n.field_codes?.usage ?? "", n.fields.usage) }),
					/* @__PURE__ */ (0, $.jsx)(L, { children: q(n.field_codes?.errors ?? "", n.fields.errors) }),
					/* @__PURE__ */ (0, $.jsx)(L, { children: dr(n, "notice") })
				]
			}), o === null ? null : /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:librarySharing.lastSentAt", { date: new Date(o).toLocaleDateString(Xr) }) })]
		}),
		i.error ? /* @__PURE__ */ (0, $.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(P, { children: i.error })
		}) : null
	] });
}
// src/react/evilcharts/registry/charts/recharts-pie-chart.tsx
var Yu = 5, Xu = 2e3, Zu = 0, Qu = "80%", $u = 0, ed = 0, td = 0, nd = 360, rd = [], id = (0, Z.createContext)(null);
function ad() {
	let e = (0, Z.use)(id);
	if (!e) throw Error("Pie chart parts (<Pie />, <Tooltip />, …) must be used within <EvilPieChart />");
	return e;
}
function od({ config: e, data: t, dataKey: n, nameKey: r, children: i, className: a, chartProps: o, defaultSelectedSector: s = null, onSelectionChange: c, isLoading: l = !1 }) {
	let [u, d] = (0, Z.useState)(s), f = (0, Z.useCallback)((e) => {
		if (d(e), e === null) {
			c?.(null);
			return;
		}
		let i = t.find((t) => t[r] === e);
		i && c?.({
			dataKey: e,
			value: i[n]
		});
	}, [
		t,
		n,
		r,
		c
	]), p = (0, Z.useMemo)(() => ({
		config: e,
		data: t,
		dataKey: n,
		nameKey: r,
		isLoading: l,
		selectedSector: u,
		selectSector: f
	}), [
		e,
		t,
		n,
		r,
		l,
		u,
		f
	]);
	return /* @__PURE__ */ (0, $.jsx)(id, {
		value: p,
		children: /* @__PURE__ */ (0, $.jsxs)(nt, {
			className: a,
			config: e,
			children: [/* @__PURE__ */ (0, $.jsx)(qt, { isLoading: l }), /* @__PURE__ */ (0, $.jsx)(nl, {
				id: "evil-charts-pie-chart",
				accessibilityLayer: !0,
				...o,
				children: i
			})]
		})
	});
}
var sd = () => null, cd = (e, t) => {
	let n = null;
	return Z.Children.forEach(e, (e) => {
		if (!(0, Z.isValidElement)(e) || e.type !== sd) return;
		let { dataKey: r, labelListProps: i } = e.props;
		n = /* @__PURE__ */ (0, $.jsx)(Ut, {
			dataKey: r ?? t,
			stroke: "none",
			fontSize: 12,
			fontWeight: 500,
			fill: "currentColor",
			className: "fill-background",
			...i
		});
	}), n;
}, ld = ({ id: e, config: t }) => /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: Object.entries(t).map(([t, n]) => {
	let r = Ir(n);
	return /* @__PURE__ */ (0, $.jsx)("linearGradient", {
		id: `${e}-colors-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: r === 1 ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "0%",
			stopColor: `var(--color-${t}-0)`
		}), /* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "100%",
			stopColor: `var(--color-${t}-0)`
		})] }) : Array.from({ length: r }, (e, n) => {
			let i = `${n / (r - 1) * 100}%`;
			return /* @__PURE__ */ (0, $.jsx)("stop", {
				offset: i,
				stopColor: `var(--color-${t}-${n}, var(--color-${t}-0))`
			}, i);
		})
	}, `${e}-colors-${t}`);
}) }), ud = ({ id: e, glowingSectors: t }) => /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: t.map((t) => /* @__PURE__ */ (0, $.jsxs)("filter", {
	id: `${e}-glow-${t}`,
	x: "-100%",
	y: "-100%",
	width: "300%",
	height: "300%",
	children: [
		/* @__PURE__ */ (0, $.jsx)("feGaussianBlur", {
			in: "SourceGraphic",
			stdDeviation: "8",
			result: "blur"
		}),
		/* @__PURE__ */ (0, $.jsx)("feColorMatrix", {
			in: "blur",
			type: "matrix",
			values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.5 0",
			result: "glow"
		}),
		/* @__PURE__ */ (0, $.jsxs)("feMerge", { children: [/* @__PURE__ */ (0, $.jsx)("feMergeNode", { in: "glow" }), /* @__PURE__ */ (0, $.jsx)("feMergeNode", { in: "SourceGraphic" })] })
	]
}, `${e}-glow-${t}`)) }), dd = Array.from({ length: Yu }, (e, t) => ({
	name: `loading${t}`,
	value: 100 / Yu
})), fd = (e) => {
	let { index: t = 0, ...n } = e, r = t / Yu * (Xu / 1e3);
	return /* @__PURE__ */ (0, $.jsx)(ui.g, {
		initial: { opacity: .15 },
		animate: { opacity: [
			.15,
			.5,
			.15
		] },
		transition: {
			duration: Xu / 1e3,
			delay: r,
			repeat: 1e400,
			ease: "easeInOut"
		},
		children: /* @__PURE__ */ (0, $.jsx)(Tn, {
			...n,
			fill: "currentColor"
		})
	});
};
od.Pie = function({ variant: e = "gradient", innerRadius: t = Zu, outerRadius: n = Qu, cornerRadius: r = $u, paddingAngle: i = ed, startAngle: a = td, endAngle: o = nd, isClickable: s = !1, glowingSectors: c = rd, children: l, pieProps: u }) {
	let { config: d, data: f, dataKey: p, nameKey: m, isLoading: h, selectedSector: g, selectSector: _ } = ad(), v = (0, Z.useId)().replace(/:/g, "");
	if (h) return /* @__PURE__ */ (0, $.jsx)(Jc, {
		data: dd,
		dataKey: "value",
		nameKey: "name",
		innerRadius: t,
		outerRadius: n,
		cornerRadius: r,
		paddingAngle: i,
		startAngle: a,
		endAngle: o,
		strokeWidth: 0,
		isAnimationActive: !1,
		shape: (e) => /* @__PURE__ */ (0, $.jsx)(fd, { ...e })
	});
	let y = cd(l, p), b = f.map((e) => ({
		...e,
		fill: `url(#${v}-colors-${e[m]})`
	}));
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Jc, {
		data: b,
		dataKey: p,
		nameKey: m,
		innerRadius: t,
		outerRadius: n,
		cornerRadius: r,
		paddingAngle: i,
		startAngle: a,
		endAngle: o,
		strokeWidth: 0,
		isAnimationActive: !0,
		style: s ? { cursor: "pointer" } : void 0,
		onClick: (e, t) => {
			if (!s) return;
			let n = f[t]?.[m];
			_(g === n ? null : n);
		},
		shape: (e) => {
			let t = f[e.index ?? 0]?.[m], n = c.includes(t), r = s && g !== null && g !== t;
			return /* @__PURE__ */ (0, $.jsx)(Tn, {
				...e,
				fill: `url(#${v}-colors-${t})`,
				filter: n ? `url(#${v}-glow-${t})` : void 0,
				stroke: i < 0 ? "var(--background)" : "none",
				strokeWidth: i < 0 ? 5 : 0,
				opacity: r ? .15 : 1,
				className: "transition-opacity duration-200"
			});
		},
		...u,
		children: y
	}), /* @__PURE__ */ (0, $.jsxs)("defs", { children: [/* @__PURE__ */ (0, $.jsx)(ld, {
		id: v,
		config: d,
		variant: e
	}), c.length > 0 && /* @__PURE__ */ (0, $.jsx)(ud, {
		id: v,
		glowingSectors: c
	})] })] });
}, od.Label = sd, od.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, nameKey: i } = ad();
	return r ? null : /* @__PURE__ */ (0, $.jsx)(ot, {
		defaultIndex: n,
		content: /* @__PURE__ */ (0, $.jsx)(st, {
			nameKey: i,
			hideLabel: !0,
			roundness: t,
			variant: e
		})
	});
}, od.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { nameKey: i, selectedSector: a, selectSector: o } = ad();
	return /* @__PURE__ */ (0, $.jsx)(rt, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, $.jsx)(it, {
			selected: a,
			onSelectChange: o,
			isClickable: r,
			nameKey: i,
			variant: e
		})
	});
}, od.Background = function({ variant: e = "dots" }) {
	return /* @__PURE__ */ (0, $.jsx)(tt, { variant: e });
};
// src/react/settings/storage-charts.tsx
var pd = {
	database: "var(--color-chart-1)",
	backups: "var(--color-chart-2)",
	playback: "var(--color-chart-3)",
	thumbnails: "var(--color-chart-4)",
	previews: "var(--color-chart-5)",
	downloads: "var(--color-chart-6)",
	follow_snapshots: "var(--color-chart-7)",
	records: "var(--color-chart-8)",
	project_archives: "var(--color-chart-9)"
}, md = "var(--color-text-tertiary)", hd = {
	database: "bg-chart-1",
	backups: "bg-chart-2",
	playback: "bg-chart-3",
	thumbnails: "bg-chart-4",
	previews: "bg-chart-5",
	downloads: "bg-chart-6",
	follow_snapshots: "bg-chart-7",
	records: "bg-chart-8",
	project_archives: "bg-chart-9"
}, gd = (e) => Ar(e);
function _d(e) {
	let t = e.filter((e) => pd[e.key] && e.bytes > 0).map((e) => ({
		key: e.key,
		target: e.key,
		label: e.label,
		bytes: e.bytes,
		color: pd[e.key]
	})), n = e.filter((e) => !pd[e.key]), r = n.reduce((e, t) => e + t.bytes, 0), i = n.find((e) => e.bytes > 0)?.key ?? "";
	return r > 0 ? [...t, {
		key: "rest",
		target: i,
		label: J("settings:storageCharts.rest"),
		bytes: r,
		color: md
	}] : t;
}
function vd({ storage: e, onPick: t }) {
	let n = e.usage, r = _d(n.categories), i = Object.fromEntries(r.map((e) => [e.key, {
		label: e.label,
		colors: qi(e.color)
	}])), a = r.map((e) => ({
		slice: e.key,
		value: e.bytes
	}));
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-5 md:flex-row md:items-center",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "relative mx-auto size-48 flex-none",
			role: "img",
			"aria-label": J("settings:storageCharts.categoryShare", { size: gd(n.total_bytes) }),
			children: [/* @__PURE__ */ (0, $.jsxs)(od, {
				data: a,
				dataKey: "value",
				nameKey: "slice",
				config: i,
				className: "aspect-square size-48 flex-none",
				children: [/* @__PURE__ */ (0, $.jsx)(od.Pie, {
					innerRadius: "68%",
					outerRadius: "100%",
					paddingAngle: 1,
					cornerRadius: 3
				}), /* @__PURE__ */ (0, $.jsx)(at, {
					nameKey: "slice",
					hideLabel: !0,
					format: gd
				})]
			}), /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
				children: [/* @__PURE__ */ (0, $.jsx)("b", {
					className: "text-title-2-medium tabular-nums text-text-primary",
					children: gd(n.total_bytes)
				}), /* @__PURE__ */ (0, $.jsx)("small", {
					className: "text-caption-1-regular tabular-nums text-text-secondary",
					children: J("settings:storageCharts.fileCount", { count: n.total_files })
				})]
			})]
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-1 flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex flex-wrap gap-x-4 gap-y-1.5",
				"aria-label": J("settings:storageCharts.legend"),
				children: r.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, $.jsx)("i", {
						"aria-hidden": !0,
						className: _r(Gn, hd[e.key] || "bg-text-tertiary")
					}), /* @__PURE__ */ (0, $.jsxs)(Kt, {
						variant: "secondary",
						size: "xs",
						"aria-label": J("settings:storageCharts.showCategory", {
							category: e.label,
							size: gd(e.bytes)
						}),
						onClick: () => t(e.target),
						children: [
							e.label,
							" ",
							/* @__PURE__ */ (0, $.jsx)("span", {
								className: "tabular-nums text-text-primary",
								children: gd(e.bytes)
							})
						]
					})]
				}, e.key))
			}), /* @__PURE__ */ (0, $.jsx)(yd, { storage: e })]
		})]
	});
}
function yd({ storage: e }) {
	if (e.total_bytes === null || e.free_bytes === null || !e.usage) return null;
	let t = Math.min(e.usage.total_bytes, e.total_bytes), n = e.free_bytes, r = Math.max(0, e.total_bytes - n - t), i = {
		peach: {
			label: J("settings:storageCharts.peachData"),
			colors: qi("var(--color-border-focus-ring)")
		},
		others: {
			label: J("settings:storageCharts.otherFiles"),
			colors: qi(md)
		},
		free: {
			label: J("settings:storageCharts.free"),
			colors: qi("var(--color-background-tertiary-default)")
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-caption-1-regular text-text-secondary",
			children: J("settings:storageCharts.diskSummary", {
				total: gd(e.total_bytes),
				systemDrive: e.system_drive ? J("settings:storageCharts.systemDrive") : "",
				share: ((t) => {
					let n = t / e.total_bytes * 100;
					return n < .1 ? J("settings:storageCharts.underTenthPercent") : `${n.toFixed(+(n < 10))}%`;
				})(t),
				free: gd(n)
			})
		}), /* @__PURE__ */ (0, $.jsxs)(kt, {
			data: [{
				disk: J("settings:libraryIcons.hardDrive"),
				peach: t,
				others: r,
				free: n
			}],
			config: i,
			layout: "horizontal",
			stackType: "percent",
			barRadius: 4,
			chartProps: { margin: {
				top: 0,
				right: 0,
				bottom: 0,
				left: 0
			} },
			className: "aspect-auto h-6 flex-none",
			children: [
				/* @__PURE__ */ (0, $.jsx)(kt.YAxis, {
					dataKey: "disk",
					hide: !0
				}),
				/* @__PURE__ */ (0, $.jsx)(kt.XAxis, { hide: !0 }),
				/* @__PURE__ */ (0, $.jsx)(kt.Bar, { dataKey: "peach" }),
				/* @__PURE__ */ (0, $.jsx)(kt.Bar, { dataKey: "others" }),
				/* @__PURE__ */ (0, $.jsx)(kt.Bar, { dataKey: "free" }),
				/* @__PURE__ */ (0, $.jsx)(at, {
					hideLabel: !0,
					format: gd
				})
			]
		})]
	});
}
// src/react/settings/storage-budget-settings.tsx
var bd = [
	[
		"minimum_free_gib",
		J("settings:storageLimits.reservedSpace"),
		J("settings:storageLimits.reservedSpaceHelp")
	],
	[
		"data_max_gib",
		J("settings:storageLimits.dataLimit"),
		J("settings:storageLimits.dataLimitHelp")
	],
	[
		"cache_max_gib",
		J("settings:storageLimits.cacheLimit"),
		J("settings:storageLimits.cacheLimitHelp")
	]
], xd = (e) => !e.trim() || /^\d+$/.test(e.trim()) && Number(e) <= 1048576 ? "" : J("settings:storageLimits.invalidLimit"), Sd = (e) => Li(e.reasons, e.reason_codes?.map((e) => e?.code ?? null), e.reason_codes?.map((e) => e?.params ?? null));
function Cd({ initial: e, after: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e.policy), a = Y(dr(e, "error")), [o, s] = (0, Z.useState)(""), [c, l] = (0, Z.useState)({}), u = ml();
	(0, Z.useEffect)(() => {
		if (!r?.enabled || e.policy?.external_cache_path) return;
		let t = new AbortController();
		return s(J("settings:storageLimits.readingCloudDrive")), U("/api/configuration/storage/external-cache", t.signal).then((e) => {
			if (t.signal.aborted) return;
			let n = e.path;
			n ? (i((e) => e && !e.external_cache_path ? {
				...e,
				external_cache_path: n
			} : e), s(J("settings:storageLimits.cacheDetected"))) : s(J("settings:storageLimits.cloudDriveMissing"));
		}).catch((e) => {
			t.signal.aborted || s(J("settings:storageLimits.cacheReadFailed", { error: K(e) }));
		}), () => t.abort();
	}, [r?.enabled, e.policy?.external_cache_path]);
	let d = (e, t) => i((n) => n && {
		...n,
		[e]: t
	}), f = e.last_check;
	if (!r) return /* @__PURE__ */ (0, $.jsx)(B, {
		title: J("settings:storageLimits.title"),
		children: /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: a.error || J("settings:storageLimits.loadFailed") }) })
	});
	let p = (e) => {
		let t = c[e] ?? (r[e] ? String(r[e]) : "");
		return {
			"data-settings-field": e,
			value: t,
			validationBehavior: "aria",
			isInvalid: !!u.errors[e],
			hint: u.errors[e],
			onBlur: () => u.update(e, xd(t)),
			onChange: (t) => {
				l((n) => ({
					...n,
					[e]: t
				})), u.update(e);
			}
		};
	};
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		id: "storageBudgetSettings",
		title: J("settings:storageLimits.title"),
		onSubmit: (e) => {
			e.preventDefault();
			let o = r.enabled ? bd.map(([e]) => e) : [];
			r.enabled && r.external_cache_path && o.push("external_cache_max_gib");
			let c = Object.fromEntries(o.map((e) => [e, xd(p(e).value)]));
			if (!u.check(e.currentTarget, c)) return;
			let d = {
				...r,
				...Object.fromEntries(o.map((e) => [e, Number(p(e).value)]))
			};
			a.run("save", (e) => W("/api/configuration/storage/policy", d, "POST", e), (e) => {
				l({}), i(e.budget?.policy ?? d), s(""), t(e), n(J("settings:storageLimits.saved"));
			});
		},
		children: [
			/* @__PURE__ */ (0, $.jsxs)(hn, { children: [/* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:storageLimits.enable"),
				description: J("settings:storageLimits.enableHelp"),
				children: /* @__PURE__ */ (0, $.jsx)(Un, {
					"aria-label": J("settings:storageLimits.enable"),
					isSelected: r.enabled,
					isDisabled: !!a.busy,
					onChange: (e) => d("enabled", e)
				})
			}), r.enabled ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [bd.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(V, {
				label: t,
				description: n,
				children: /* @__PURE__ */ (0, $.jsx)(ht, {
					"aria-label": J("settings:storageLimits.limitGib", { label: t }),
					unit: "GiB",
					size: "small",
					minValue: 0,
					maxValue: 1048576,
					className: "w-44 shrink-0",
					placeholder: J(e === "minimum_free_gib" ? "settings:shared.auto" : "settings:shared.noLimit"),
					...p(e),
					isDisabled: !!a.busy
				})
			}, e)), /* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:storageLimits.autoClean"),
				description: J("settings:storageLimits.autoCleanHelp"),
				children: /* @__PURE__ */ (0, $.jsx)(Un, {
					"aria-label": J("settings:storageLimits.autoClean"),
					isSelected: r.auto_clean,
					isDisabled: !!a.busy,
					onChange: (e) => d("auto_clean", e)
				})
			})] }) : null] }),
			r.enabled ? /* @__PURE__ */ (0, $.jsxs)(H, {
				divided: !0,
				children: [
					/* @__PURE__ */ (0, $.jsx)(xa, {
						label: J("settings:storageLimits.externalCache"),
						hint: o || J("settings:storageLimits.externalCacheHelp"),
						value: r.external_cache_path,
						size: "small",
						placeholder: J("settings:shared.notSet"),
						onChange: (e) => d("external_cache_path", e),
						isDisabled: !!a.busy
					}),
					r.external_cache_path ? /* @__PURE__ */ (0, $.jsx)(hn, { children: /* @__PURE__ */ (0, $.jsx)(V, {
						label: J("settings:storageLimits.externalCacheLimit"),
						description: J("settings:storageLimits.externalCacheLimitHelp"),
						children: /* @__PURE__ */ (0, $.jsx)(ht, {
							"aria-label": J("settings:storageLimits.externalCacheLimitGib"),
							unit: "GiB",
							size: "small",
							className: "w-44 shrink-0",
							placeholder: J("settings:shared.noLimit"),
							minValue: 0,
							maxValue: 1048576,
							...p("external_cache_max_gib"),
							isDisabled: !!a.busy
						})
					}) }) : null,
					/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:storageLimits.limitsHelp") }),
					f?.paused ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:storageLimits.pausedWithReasons", { reasons: Sd(f).join(J("shell:format.semicolonSeparator")) }) }) : null,
					a.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: a.error }) : null
				]
			}) : a.error ? /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: a.error }) }) : null,
			/* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
				type: "submit",
				...G(a.busy === "save"),
				children: J("settings:shared.saveSettings")
			}) })
		]
	});
}
// src/react/settings/storage-settings.tsx
var wd = "/api/configuration/storage", Td = 1500, Ed = 36e5, Dd = 864e5, Od = (e) => e instanceof Ke && ar(e.body)?.target || K(e);
function kd(e) {
	if (e.free_bytes === null || e.total_bytes === null) return J("settings:shared.notFound");
	let t = J("settings:storageSpace.diskFreeOfTotal", {
		free: Ar(e.free_bytes),
		total: Ar(e.total_bytes)
	});
	return e.system_drive ? J("settings:storageSpace.systemDriveSuffix", { summary: t }) : t;
}
var Ad = (e) => e.cleanable && e.reclaimable > 0, jd = (e) => ({
	...e,
	label: q(`storage.category.${e.key}.label`, e.label),
	description: q(`storage.category.${e.key}.description`, e.description),
	note: q(`storage.category.${e.key}.note`, e.note)
}), Md = (e) => [dr(e, "message"), ...(e.notes ?? []).map((t, n) => q(e.note_codes?.[n]?.code ?? "", t, e.note_codes?.[n]?.params))], Nd = (e) => ({
	text: dr(e, "text"),
	command: dr(e, "command")
});
function Pd({ job: e }) {
	let t = e.files || 0, n = e.expected_files || 0, r = {
		files: /* @__PURE__ */ (0, $.jsx)(Ge, { value: t }),
		size: /* @__PURE__ */ (0, $.jsx)(Ge, {
			value: e.bytes || 0,
			format: Ar
		})
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"aria-live": "polite",
		className: "flex flex-col gap-2",
		children: [n ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(un, {
			label: J("settings:storageSpace.measureProgress"),
			value: Math.min(t, n * .99),
			max: n
		}), /* @__PURE__ */ (0, $.jsx)(L, { children: Ji("settings:storageSpace.measuringOfLast", {
			count: t,
			expected: n
		}, r) })] }) : /* @__PURE__ */ (0, $.jsx)(Ue, {
			kind: "radar",
			label: J("settings:storageSpace.measuringLabel")
		}), n ? null : /* @__PURE__ */ (0, $.jsx)(L, { children: Ji("settings:storageSpace.measuring", { count: t }, r) })]
	});
}
var Fd = /* @__PURE__ */ new Set([
	"follow_snapshots",
	"source_snapshots",
	"project_archives"
]);
function Id({ category: e, selected: t, disabled: n, onToggle: r }) {
	let i = Ad(e), a = e.key === "follow_snapshots", o = a || e.key === "project_archives", s = e.cleanable ? e.reclaimable > 0 ? J("settings:storageSpace.afterCleanup", { effect: e.note }) : J("settings:storageSpace.nothingToClean") : o ? e.note : J("settings:storageSpace.cannotClean", { reason: e.note });
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-category": e.key,
		tabIndex: -1,
		className: _r(Ca, "items-start justify-start gap-3 scroll-mt-20 outline-none"),
		children: [
			e.cleanable ? /* @__PURE__ */ (0, $.jsx)(ct, {
				"aria-label": J("settings:storageSpace.cleanCategory", { category: e.label }),
				isSelected: t,
				isDisabled: !i || n,
				onChange: r,
				className: "mt-0.5"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				"aria-hidden": !0,
				className: "w-4 shrink-0"
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col gap-0.5",
				children: [
					/* @__PURE__ */ (0, $.jsxs)("p", {
						className: "flex items-center gap-2 text-body-regular text-text-primary",
						children: [/* @__PURE__ */ (0, $.jsx)("i", {
							"aria-hidden": !0,
							className: _r("size-2.5 shrink-0 rounded-xs", hd[e.key] || "bg-text-tertiary")
						}), /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": `storage.category.${e.key}.label`,
							children: e.label
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						"data-copy-key": `storage.category.${e.key}.description`,
						className: "text-body-2-regular text-text-secondary",
						children: e.description
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						"data-copy-key": `storage.category.${e.key}.${e.cleanable && !i ? "empty" : "note"}`,
						className: "text-caption-1-regular text-text-tertiary",
						children: s
					}),
					a ? /* @__PURE__ */ (0, $.jsx)(Kt, {
						href: `${pn}#repair-item-follow-evidence`,
						size: "xs",
						trailingIcon: qr,
						className: "mt-1 self-start whitespace-normal",
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": "storageSpace.reviewFollowSnapshots",
							children: J("settings:storageSpace.reviewFollowSnapshots")
						})
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex shrink-0 flex-col items-end gap-0.5 text-right",
				children: [/* @__PURE__ */ (0, $.jsx)(Ge, {
					value: e.bytes,
					format: Ar,
					className: "text-body-regular text-text-primary"
				}), i ? /* @__PURE__ */ (0, $.jsxs)("span", {
					className: "text-caption-1-regular text-text-secondary",
					children: [
						J("settings:storageSpace.canFree"),
						" ",
						Ar(e.reclaimable)
					]
				}) : null]
			})
		]
	});
}
function Ld({ initial: e, receipt: t, active: n = !0 }) {
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(""), [s, c] = (0, Z.useState)(/* @__PURE__ */ new Set()), l = Y(), u = r.job.state !== "idle", d = (0, Z.useRef)(u), f = (0, Z.useRef)(!1), p = (0, Z.useRef)(null);
	(0, Z.useEffect)(() => {
		n && !f.current && (f.current = !0, e.usage || e.job.state !== "idle" || document.body.classList.contains("peach-guiding") || l.run("measure", (e) => W(`${wd}/measure`, {}, "POST", e), i));
	}, [
		n,
		e,
		l.run
	]), (0, Z.useEffect)(() => {
		if (!u) return;
		let e = new AbortController();
		return hi({
			signal: e.signal,
			everyMs: Td,
			limitMs: Ed,
			read: (e) => U(wd, e),
			apply: i,
			done: (e) => e.job.state === "idle"
		}), () => e.abort();
	}, [u]), (0, Z.useEffect)(() => {
		u ? d.current = !0 : d.current && (d.current = !1, c(/* @__PURE__ */ new Set()), r.job.error || t(dr(r.job, "message") || J("settings:storageSpace.measured")));
	}, [u]);
	let m = () => void l.run("measure", (e) => W(`${wd}/measure`, {}, "POST", e), i), h = r.usage && {
		...r.usage,
		categories: r.usage.categories.map(jd)
	}, g = h?.categories.filter(Ad) ?? [], _ = g.filter((e) => s.has(e.key)), v = (e, t) => {
		if (!e.length) return;
		let n = e.reduce((e, t) => e + t.reclaimable, 0);
		pr({
			title: t,
			body: J("settings:storageSpace.cleanBody", {
				size: Ar(n),
				items: ri(e.map((e) => J("settings:storageSpace.cleanItem", {
					label: e.label,
					size: Ar(e.reclaimable),
					effect: e.note
				})))
			}),
			confirmLabel: J("settings:storageSpace.cleanSize", { size: Ar(n) }),
			holdToConfirm: !0,
			danger: e.some((e) => e.key === "backups"),
			onConfirm: async () => i(await W(`${wd}/clean`, { categories: e.map((e) => e.key) }))
		});
	}, y = () => void l.run("relocate", async (e) => {
		let t = await pi(r.data_root, (t) => W(en, t, "POST", e), "data");
		if (!t) return;
		let n = r.usage ? Ar(r.usage.total_bytes) : "";
		await pr({
			title: J("settings:storageSpace.moveDataDirectory"),
			body: J("settings:storageSpace.moveConfirm", {
				size: n,
				from: r.data_root,
				to: t
			}),
			confirmLabel: J("settings:storageSpace.moveDataDirectory"),
			onConfirm: async () => {
				try {
					o(Ri(await W(`${wd}/relocate`, { target: t })));
				} catch (e) {
					throw Error(Od(e));
				}
			}
		});
	}, () => void 0), b = r.relocation.last, x = b && (b.state === "error" || (b.notes?.length ?? 0) > 0 || Date.now() - b.finished_at * 1e3 < Dd), S = h?.categories.find((e) => e.key === r.job.category)?.label, C = a || (r.job.state === "cleaning" ? J("settings:storageSpace.cleaningCategory", { category: S || "" }) : r.job.state === "measuring" ? J("settings:storageSpace.measuringStatus") : _.length ? J("settings:storageSpace.selectedSummary", {
		count: _.length,
		size: Ar(_.reduce((e, t) => e + t.reclaimable, 0))
	}) : h ? J("settings:storageSpace.measuredAt", { time: (/* @__PURE__ */ new Date(h.measured_at * 1e3)).toLocaleString(Xr) }) : ""), ee = u || !!a, w = (e) => {
		let t = p.current?.querySelector(`[data-category="${e}"]`);
		if (!t) return;
		let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		t.scrollIntoView({
			behavior: n ? "auto" : "smooth",
			block: "start"
		}), t.focus({ preventScroll: !0 });
	}, T = (e) => (t) => c((n) => {
		let r = new Set(n);
		return t ? r.add(e) : r.delete(e), r;
	});
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)(B, {
		id: "storageSettings",
		guide: "storage",
		title: J("settings:diskUsage.title"),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(Pt, { children: [/* @__PURE__ */ (0, $.jsx)(F, {
				term: J("settings:shared.dataDirectory"),
				children: /* @__PURE__ */ (0, $.jsx)(on, {
					path: r.data_root,
					className: "text-body-regular text-text-primary",
					onRevealed: t
				})
			}), /* @__PURE__ */ (0, $.jsx)(F, {
				term: J("settings:diskUsage.disk"),
				children: kd(r)
			})] }),
			/* @__PURE__ */ (0, $.jsxs)(H, {
				divided: !0,
				children: [
					r.job.state === "measuring" ? /* @__PURE__ */ (0, $.jsx)(Pd, { job: r.job }) : null,
					h?.capacity_error ? /* @__PURE__ */ (0, $.jsxs)(P, { children: [J("settings:storageSpace.capacityIncomplete"), h.capacity_error] }) : null,
					h?.allocated_bytes == null ? null : /* @__PURE__ */ (0, $.jsxs)(L, { children: [
						J("settings:storageSpace.allocatedOnDisk"),
						" ",
						Ar(h.allocated_bytes)
					] }),
					h ? /* @__PURE__ */ (0, $.jsxs)("div", {
						"data-storage-result": "",
						className: or({
							variant: "outlined",
							padding: "none",
							className: "flex flex-col"
						}),
						children: [/* @__PURE__ */ (0, $.jsx)("div", {
							className: "border-b border-separator-border p-4",
							children: /* @__PURE__ */ (0, $.jsx)(vd, {
								storage: h ? {
									...r,
									usage: h
								} : r,
								onPick: w
							})
						}), /* @__PURE__ */ (0, $.jsx)("div", {
							ref: p,
							className: "flex flex-col pl-4",
							children: h.categories.filter((e) => e.files > 0 || !Fd.has(e.key)).map((e) => /* @__PURE__ */ (0, $.jsx)(Id, {
								category: e,
								selected: s.has(e.key),
								disabled: ee,
								onToggle: T(e.key)
							}, e.key))
						})]
					}) : r.job.state === "measuring" ? null : /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:diskUsage.emptyHelp") }),
					r.relocation.available ? null : /* @__PURE__ */ (0, $.jsx)(L, { children: dr(r.relocation, "message") }),
					!r.relocation.available && r.relocation.steps?.length ? /* @__PURE__ */ (0, $.jsxs)(Ct, {
						summary: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": "settings.storageSpace.moveOnHost",
							children: J("settings:storageSpace.moveOnHost")
						}),
						children: [/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:storageSpace.containerPanel") }), /* @__PURE__ */ (0, $.jsx)(ft, {
							label: J("settings:storageSpace.moveOnHost"),
							steps: r.relocation.steps.map(Nd)
						})]
					}) : null,
					r.job.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: dr(r.job, "message") }) : null,
					l.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: l.error }) : null,
					x && b ? b.state === "error" ? /* @__PURE__ */ (0, $.jsx)(P, { children: Md(b).join(J("shell:format.semicolonSeparator")) }) : /* @__PURE__ */ (0, $.jsx)(L, { children: Md(b).join(J("shell:format.semicolonSeparator")) }) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(I, {
				status: C ? /* @__PURE__ */ (0, $.jsx)("p", {
					role: a ? "status" : void 0,
					children: C
				}) : null,
				children: [
					h ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(N, {
						variant: "secondary",
						disabled: ee || !_.length,
						...G(r.job.state === "cleaning" && _.length > 0),
						onClick: () => v(_, J("settings:storageSpace.cleanSelectedTitle")),
						children: J("settings:storageSpace.cleanSelected")
					}), /* @__PURE__ */ (0, $.jsx)(N, {
						variant: "secondary",
						disabled: ee || !g.length,
						onClick: () => v(g, J("settings:storageSpace.cleanAllTitle")),
						children: J("settings:storageSpace.cleanAll")
					})] }) : null,
					r.relocation.available ? /* @__PURE__ */ (0, $.jsx)(N, {
						variant: "secondary",
						disabled: ee || !h,
						onClick: y,
						...G(l.busy === "relocate"),
						children: J("settings:diskUsage.changeLocation")
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(N, {
						disabled: !!a || r.job.state === "cleaning",
						onClick: m,
						...G(l.busy === "measure" || r.job.state === "measuring"),
						children: J(h ? "settings:diskUsage.measureAgain" : "settings:diskUsage.measure")
					})
				]
			})
		]
	}), r.budget ? /* @__PURE__ */ (0, $.jsx)(Cd, {
		initial: r.budget,
		after: i,
		receipt: t
	}) : null] });
}
// src/react/settings/upgrade-repairs.tsx
var Rd = {
	pending: J("settings:upgradeRepairs.pending"),
	running: J("settings:upgradeRepairs.repairing"),
	failed: J("settings:repairCenter.needsRetry"),
	deferred: J("settings:repairCenter.deferred"),
	review: J("settings:upgradeRepairs.needsReview"),
	complete: J("settings:shared.completed"),
	unavailable: J("settings:upgradeRepairs.unavailable")
}, zd = (e) => Ji("settings:upgradeRepairs.itemCount", { count: e }, { value: /* @__PURE__ */ (0, $.jsx)(Ge, { value: e }) });
function Bd({ lastCapacityCheckPassed: e = !1 } = {}) {
	let { snapshot: t } = Qi(), [n, r] = (0, Z.useState)(null), i = Y();
	(0, Z.useEffect)(() => r(null), [t]);
	let a = n ?? t?.repairs, o = a?.state || "pending", s = a?.message_code === "labels.upgradeRepairs.mediaPaused" && e, c = a?.items.reduce((e, t) => e + (t.pending || 0), 0) || 0, l = a?.items.reduce((e, t) => e + (t.failed || 0), 0) || 0, u = a?.items.reduce((e, t) => e + (t.deferred || 0), 0) || 0, d = a?.items.reduce((e, t) => e + (t.review_count || 0), 0) || 0;
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		id: "upgradeRepairs",
		title: J("settings:upgradeRepairs.title"),
		aside: /* @__PURE__ */ (0, $.jsx)(Hn, {
			tone: o === "failed" ? "error" : o === "running" ? "progress" : o === "review" ? "warning" : o === "complete" ? "success" : "neutral",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": `upgradeRepairs.${o}.status`,
				children: Rd[o] || J("settings:shared.notFound")
			}, o)
		}),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(Pt, { children: [
				/* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:upgradeRepairs.toDo"),
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: zd(c) })
				}),
				/* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:shared.failed"),
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: zd(l) })
				}),
				u ? /* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:upgradeRepairs.deferred"),
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: zd(u) })
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(F, {
					term: J("settings:upgradeRepairs.toReview"),
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: zd(d) })
				})
			] }),
			s && !i.error ? /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:upgradeRepairs.capacityReady") }) }) : a?.message || i.error ? /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: i.error || dr(a, "message") }) }) : null,
			o === "running" ? /* @__PURE__ */ (0, $.jsxs)(H, { children: [/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:upgradeRepairs.runningHelp") }), /* @__PURE__ */ (0, $.jsx)(Kn, {})] }) : null,
			o === "deferred" ? /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:upgradeRepairs.deferredHelp") }) }) : null,
			/* @__PURE__ */ (0, $.jsxs)(I, {
				status: d ? /* @__PURE__ */ (0, $.jsx)(At, {
					href: "/api/configuration/upgrade-repairs/review",
					children: J("settings:upgradeRepairs.downloadReviewLog")
				}) : null,
				children: [/* @__PURE__ */ (0, $.jsx)(Kt, {
					href: pn,
					size: "small",
					trailingIcon: qr,
					children: J("settings:upgradeRepairs.repairCenterLink")
				}), /* @__PURE__ */ (0, $.jsx)(N, {
					size: "small",
					variant: "secondary",
					disabled: !a?.available || o === "running" || !!i.busy || !l && o !== "failed",
					onClick: () => void i.run("retry", (e) => W("/api/configuration/upgrade-repairs/retry", {}, "POST", e), (e) => {
						r(e), sr();
					}),
					children: J("settings:upgradeRepairs.retryFailed")
				})]
			})
		]
	});
}
// src/react/settings/maintenance-settings.tsx
var Vd = [
	["6", J("settings:automaticUpdates.every6Hours")],
	["24", J("settings:automaticUpdates.daily")],
	["168", J("settings:automaticUpdates.weekly")]
];
function Hd({ entry: e, children: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		id: e.id,
		"aria-labelledby": `${e.id}-title`,
		className: "flex min-w-0 flex-col gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("h3", {
			id: `${e.id}-title`,
			className: "px-3 text-title-3-medium text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)("span", { children: e.label })
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex min-w-0 flex-col gap-6",
			children: t
		})]
	});
}
function Ud({ data: e, receipt: t, reopenTutorial: n, active: r }) {
	let i = {
		id: "maintenance-updates",
		label: J("settings:maintenanceGroups.updates")
	}, a = {
		id: "maintenance-runtime",
		label: J("settings:maintenanceGroups.runtime")
	}, o = {
		id: "maintenance-backups",
		label: J("settings:maintenanceGroups.backups")
	}, s = {
		id: "maintenance-privacy",
		label: J("settings:maintenanceGroups.privacy")
	}, c = [
		i,
		a,
		...e.storage ? [o] : [],
		s,
		...e.uninstall ? [{
			id: "uninstallPeach",
			label: J("settings:uninstall.title")
		}] : []
	];
	return /* @__PURE__ */ (0, $.jsxs)(wn, {
		inline: !0,
		label: J("settings:configurationPage.contents"),
		entries: c,
		children: [
			/* @__PURE__ */ (0, $.jsxs)(Hd, {
				entry: i,
				children: [
					e.updates ? /* @__PURE__ */ (0, $.jsx)(Du, {
						initial: e.updates,
						initialJob: e.update_job
					}) : null,
					e.automatic_updates?.available ? /* @__PURE__ */ (0, $.jsx)(Gd, {
						initial: e.automatic_updates,
						receipt: t
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(Bd, { lastCapacityCheckPassed: e.storage?.budget?.last_check?.paused === !1 })
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(Hd, {
				entry: a,
				children: [
					e.startup_supported ?? e.startup?.available ? /* @__PURE__ */ (0, $.jsx)(Xl, {
						active: r,
						initial: e.startup,
						receipt: t
					}) : null,
					e.storage ? /* @__PURE__ */ (0, $.jsx)(pu, { receipt: t }) : null,
					e.storage ? /* @__PURE__ */ (0, $.jsx)(Ld, {
						initial: e.storage,
						receipt: t,
						active: r
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(Kd, {
						facts: e.facts,
						receipt: t
					}),
					/* @__PURE__ */ (0, $.jsx)(Wd, {
						receipt: t,
						reopenTutorial: n
					})
				]
			}),
			e.storage ? /* @__PURE__ */ (0, $.jsxs)(Hd, {
				entry: o,
				children: [/* @__PURE__ */ (0, $.jsx)(iu, { receipt: t }), /* @__PURE__ */ (0, $.jsx)(Nu, { receipt: t })]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(Hd, {
				entry: s,
				children: [e.remote_reporting ? /* @__PURE__ */ (0, $.jsx)(B, {
					guide: "diagnostics-reporting",
					title: J("settings:dataSharing.diagnosticsTitle"),
					children: /* @__PURE__ */ (0, $.jsx)(Ju, {
						initial: e.remote_reporting,
						receipt: t
					})
				}) : null, /* @__PURE__ */ (0, $.jsx)(B, {
					id: "librarySharing",
					guide: "reporting",
					title: J("settings:dataSharing.communityTitle"),
					children: /* @__PURE__ */ (0, $.jsx)(Ku, {
						active: r,
						receipt: t
					})
				})]
			}),
			e.uninstall ? /* @__PURE__ */ (0, $.jsx)(qd, {
				uninstall: e.uninstall,
				receipt: t
			}) : null
		]
	});
}
function Wd({ reopenTutorial: e }) {
	return /* @__PURE__ */ (0, $.jsx)("section", {
		"aria-label": J("settings:tour.guidedTour"),
		className: "w-full",
		children: /* @__PURE__ */ (0, $.jsx)(In, { children: /* @__PURE__ */ (0, $.jsx)(hn, { children: /* @__PURE__ */ (0, $.jsx)(V, {
			label: J("settings:tour.guidedTour"),
			description: J("settings:tour.reopenDescription"),
			children: /* @__PURE__ */ (0, $.jsx)(N, {
				variant: "secondary",
				onClick: () => void e(),
				children: J("settings:tour.reopen")
			})
		}) }) })
	});
}
function Gd({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.mode), [i, a] = (0, Z.useState)(e.interval_hours), o = Y(e.error ? dr(e, "error") : e.error), s = (r) => {
		r.preventDefault(), e.available && o.run("save", (e) => W("/api/configuration/automatic-updates", {
			mode: n,
			interval_hours: i
		}, "POST", e), () => t(J("settings:shared.settingsSaved")));
	}, c = J(e.available ? "settings:autoUpdate.autoCheckHelp" : "settings:automaticUpdates.needsTray");
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		id: "automaticUpdates",
		guide: "automatic-updates",
		title: J("settings:autoUpdate.title"),
		onSubmit: s,
		children: [
			/* @__PURE__ */ (0, $.jsxs)(hn, { children: [
				/* @__PURE__ */ (0, $.jsx)(V, {
					label: J("settings:autoUpdate.autoCheck"),
					description: c,
					children: /* @__PURE__ */ (0, $.jsx)(Un, {
						"aria-label": J("settings:autoUpdate.autoCheck"),
						isSelected: n !== "off",
						isDisabled: !e.available,
						onChange: (e) => r(e ? "check" : "off")
					})
				}),
				/* @__PURE__ */ (0, $.jsx)(V, {
					label: J("settings:autoUpdate.frequency"),
					children: /* @__PURE__ */ (0, $.jsx)(An, {
						"aria-label": J("settings:autoUpdate.frequency"),
						selectedKey: String(i),
						isDisabled: !e.available || n === "off",
						onSelectionChange: (e) => {
							e !== null && a(Number(e));
						},
						children: Vd.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(Mn, {
							id: e,
							children: t
						}, e))
					})
				}),
				e.download_available ? /* @__PURE__ */ (0, $.jsx)(V, {
					label: J("settings:autoUpdate.autoDownload"),
					description: J("settings:autoUpdate.autoDownloadHelp"),
					children: /* @__PURE__ */ (0, $.jsx)(Un, {
						"aria-label": J("settings:autoUpdate.autoDownload"),
						isSelected: n === "download",
						isDisabled: !e.available || !e.download_available || n === "off",
						onChange: (e) => r(e ? "download" : "check")
					})
				}) : null
			] }),
			o.error ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: o.error })
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
				type: "submit",
				disabled: !e.available,
				...G(o.busy === "save"),
				children: J("settings:shared.saveSettings")
			}) })
		]
	});
}
function Kd({ facts: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(null), i = n ?? e, a = Y(), o = (e) => void a.run(e, (t) => W("/api/configuration/media-tools", { tool: e }, "POST", t), (e) => {
		r(e.facts.map(oi)), t(Ri(e) || e.message);
	});
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "facts",
		title: J("settings:runtimeInfo.title"),
		children: [/* @__PURE__ */ (0, $.jsx)(Pt, { children: i.map(({ term: e, value: t, install_tool: n, download_url: r, download_label: i }) => /* @__PURE__ */ (0, $.jsx)(F, {
			term: e,
			children: n ? /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "flex min-w-0 items-center gap-3",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					className: "min-w-0",
					children: t
				}), /* @__PURE__ */ (0, $.jsx)(N, {
					size: "small",
					className: "shrink-0",
					onClick: () => o(n),
					...G(a.busy === n),
					children: J("settings:shared.install")
				})]
			}) : /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [t, r ? /* @__PURE__ */ (0, $.jsx)(At, {
				href: r,
				children: i
			}) : null] })
		}, e)) }), a.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: a.error }) : null]
	});
}
function qd({ uninstall: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(""), i = async (e) => {
		let t = await W("/api/configuration/uninstall", {
			delete_data: e,
			confirmation: "uninstall-peach"
		});
		r(Ri(t) || t.message);
	}, a = () => void pr({
		title: J("settings:uninstall.title"),
		confirmLabel: J("settings:uninstall.title"),
		danger: !0,
		holdToConfirm: !0,
		body: J(e.full_available ? "settings:uninstall.help" : "settings:uninstall.confirmAppOnly"),
		choices: e.full_available ? [{
			key: "app",
			label: J("settings:uninstall.appOnly"),
			description: J("settings:uninstall.confirmAppOnly"),
			holdToConfirm: !0,
			onConfirm: () => i(!1)
		}, {
			key: "full",
			label: J("settings:uninstall.full"),
			description: J("settings:uninstall.confirmFull"),
			danger: !0,
			holdToConfirm: !0,
			onConfirm: () => i(!0)
		}] : void 0,
		onConfirm: () => i(!1)
	}), o = n || dr(e, "message");
	if (!e.available) return /* @__PURE__ */ (0, $.jsx)(B, {
		id: "uninstallPeach",
		guide: "uninstall",
		title: J("settings:uninstall.title"),
		children: /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(L, { children: o }) })
	});
	let s = [.../* @__PURE__ */ new Set([e.data_root, ...e.directories])];
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		id: "uninstallPeach",
		guide: "uninstall",
		title: J("settings:uninstall.title"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:uninstall.help") }) }),
			/* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(Ct, {
					summary: J("settings:shared.dataDirectory"),
					children: s.map((e) => /* @__PURE__ */ (0, $.jsx)(on, {
						path: e,
						className: "text-body-2-regular text-text-secondary",
						onRevealed: t
					}, e))
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(I, {
				status: o ? /* @__PURE__ */ (0, $.jsx)("p", {
					role: n ? "status" : void 0,
					children: o
				}) : null,
				children: /* @__PURE__ */ (0, $.jsx)(N, {
					variant: "secondary",
					disabled: !!n,
					onClick: a,
					children: J("settings:uninstall.title")
				})
			})
		]
	});
}
// src/react/restart-redirect.ts
var Jd = 8e3, Yd = [
	{
		name: J("settings:cloudDriveGuide.tierHdd"),
		cache: "10–20 GiB",
		read: "256 / 128 KB",
		task: J("settings:cloudDriveGuide.tasksOne")
	},
	{
		name: J("settings:cloudDriveGuide.tierSata"),
		cache: "20–50 GiB",
		read: "256 / 128 KB",
		task: J("settings:cloudDriveGuide.tasksOneToTwo")
	},
	{
		name: J("settings:cloudDriveGuide.tierNvme"),
		cache: "50–100 GiB",
		read: "256 / 128 KB",
		task: J("settings:cloudDriveGuide.tasksTwoPlus")
	}
], Xd = [
	["cache", J("settings:cloudDriveGuide.cacheLimit")],
	["read", J("settings:cloudDriveGuide.readLength")],
	["task", J("settings:cloudDriveGuide.concurrentVideos")]
];
function Zd() {
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: "@container flex flex-col gap-3",
		children: /* @__PURE__ */ (0, $.jsxs)(Ct, {
			summary: J("settings:cloudDriveGuide.title"),
			children: [
				/* @__PURE__ */ (0, $.jsxs)(L, { children: [J("settings:cloudDriveGuide.mountFirst"), /* @__PURE__ */ (0, $.jsx)(At, {
					href: "https://www.clouddrive2.com/help.html",
					children: J("settings:cloudDriveGuide.mountHelp")
				})] }),
				/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:cloudDriveGuide.cacheHelp") }),
				/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:cloudDriveGuide.writeAccess") }),
				/* @__PURE__ */ (0, $.jsx)("ul", {
					"aria-label": J("settings:cloudDriveGuide.tiersLabel"),
					className: "flex flex-col gap-2",
					children: Yd.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
						className: "flex flex-col gap-2 rounded-2lg border border-separator-border bg-background-primary-default p-3",
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-medium text-text-primary",
							children: e.name
						}), /* @__PURE__ */ (0, $.jsx)("dl", {
							className: "inline-grid grid-cols-1 gap-2 @md:grid-cols-3",
							children: Xd.map(([t, n]) => /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "flex flex-col",
								children: [/* @__PURE__ */ (0, $.jsx)("dt", {
									className: "text-caption-1-regular text-text-secondary",
									children: n
								}), /* @__PURE__ */ (0, $.jsx)("dd", {
									className: "text-body-regular text-text-primary",
									children: e[t]
								})]
							}, t))
						})]
					}, e.name))
				}),
				/* @__PURE__ */ (0, $.jsxs)("ul", {
					className: "flex list-disc flex-col gap-1 pl-5 text-body-2-regular text-text-secondary",
					children: [
						/* @__PURE__ */ (0, $.jsx)("li", { children: J("settings:cloudDriveGuide.cacheSettingsTip") }),
						/* @__PURE__ */ (0, $.jsx)("li", { children: J("settings:cloudDriveGuide.readLengthTip") }),
						/* @__PURE__ */ (0, $.jsx)("li", { children: J("settings:cloudDriveGuide.cacheTypesTip") })
					]
				}),
				/* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(At, {
					href: wi("guide/CLOUDDRIVE.md"),
					children: J("settings:cloudDriveGuide.fullGuide")
				}) })
			]
		})
	});
}
// src/react/settings/use-mount-dependencies.ts
function Qd(e, t, n) {
	let r = X({
		queryKey: ["mount-dependencies", n],
		queryFn: ({ signal: e }) => U(n, e),
		enabled: t && e.length > 0,
		refetchOnMount: "always",
		refetchOnWindowFocus: !0,
		gcTime: 0,
		refetchInterval: (t) => e.some((e) => !t.state.data?.some((t) => t.name === e.name && t.available)) ? 3e4 : !1
	}, yi);
	return e.filter((e) => !r.data?.some((t) => t.name === e.name && t.available));
}
// src/react/settings/cloud-proxy-settings.tsx
var $d = "/api/configuration/cloud-proxies", ef = (e) => e.mode === "http" || e.mode === "socks5", tf = (e) => !e.trim() || e.trim().length > 253 || /[/@?#\s]/.test(e.trim()) ? q("errors.clouddriveProxy.hostOnly", "") : "", nf = (e) => !/^\d+$/.test(e.trim()) || Number(e) < 1 || Number(e) > 65535 ? q("errors.clouddriveProxy.portRange", "") : "", rf = [
	[
		"direct",
		J("settings:cloudProxy.direct"),
		"globe"
	],
	[
		"system",
		J("settings:shared.followSystem"),
		"monitor"
	],
	[
		"http",
		J("settings:cloudProxy.http"),
		"network"
	],
	[
		"socks5",
		J("settings:cloudProxy.socks5"),
		"network"
	]
];
function af({ receipt: e }) {
	let [t, n] = (0, Z.useState)(null), [r, i] = (0, Z.useState)(!0), a = (0, Z.useRef)(/* @__PURE__ */ new Set()), o = (0, Z.useRef)(/* @__PURE__ */ new Set()), [s, c] = (0, Z.useState)(!1), l = (0, Z.useRef)(() => void 0), u = Y(), { checked: d, checkFailed: f } = va(), p = (e) => {
		o.current.size || u.run("refresh", (e) => U($d, e), (t) => {
			a.current.clear(), n(t), i(!1), e && d(J("settings:cloudProxy.refreshed"));
		}, (t) => {
			let n = t instanceof Error ? t.message : J("settings:cloudProxy.loadFailed");
			i(!1), u.setError(n), e && f(J("settings:cloudProxy.title"), n);
		});
	};
	return l.current = () => p(!1), (0, Z.useEffect)(() => {
		l.current();
		let e = () => {
			a.current.size || l.current();
		};
		return window.addEventListener("focus", e), () => window.removeEventListener("focus", e);
	}, []), (0, Z.useEffect)(() => {
		if (!t) return;
		let e = (e) => e.mode === "http" || e.mode === "socks5";
		Si("cloudProxy", {
			configured: t.configured !== !1,
			unlinked: t.unlinked?.length ?? 0,
			accounts: t.accounts.map((t) => [e(t.data), e(t.api)])
		});
	}, [t]), r ? /* @__PURE__ */ (0, $.jsx)(Cn, {
		label: J("settings:cloudProxy.loading"),
		html: cr
	}) : /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "cloud-proxy",
		title: J("settings:cloudProxy.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(H, { children: [/* @__PURE__ */ (0, $.jsx)(L, { children: Ye }), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-4",
			children: [
				u.error ? /* @__PURE__ */ (0, $.jsx)(z, {
					tone: "error",
					title: J("settings:cloudProxy.readFailedTitle"),
					action: /* @__PURE__ */ (0, $.jsx)(Kt, {
						href: "/settings/downloads",
						size: "small",
						children: J("settings:cloudProxy.downloadSettingsLink")
					}),
					children: u.error
				}) : null,
				t?.configured === !1 ? /* @__PURE__ */ (0, $.jsx)(z, {
					tone: "neutral",
					action: /* @__PURE__ */ (0, $.jsx)(Kt, {
						href: "/settings/downloads",
						size: "small",
						children: J("settings:cloudProxy.downloadSettingsLink")
					}),
					children: J("settings:cloudProxy.notConfigured")
				}) : t?.accounts.length === 0 && !t.unlinked?.length ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:cloudProxy.noLibraries") }) : null,
				t?.unlinked?.map((e) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(It, { children: /* @__PURE__ */ (0, $.jsxs)("span", {
						className: "inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: Ia(e.location) }), e.name]
					}) }), /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:cloudProxy.unmatched") })]
				}, e.root)),
				t?.accounts.map((t) => /* @__PURE__ */ (0, $.jsx)(of, {
					initial: t,
					receipt: e,
					onDirty: () => a.current.add(t.id),
					onSaving: (e) => {
						e ? o.current.add(t.id) : o.current.delete(t.id), c(!!o.current.size);
					},
					onSaved: (e) => {
						a.current.delete(e.id), n((t) => t && {
							...t,
							accounts: t.accounts.map((t) => t.id === e.id ? e : t)
						});
					}
				}, t.id + t.revision))
			]
		})] }), /* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
			variant: "secondary",
			disabled: s,
			onClick: () => p(!0),
			...G(u.busy === "refresh"),
			children: J("settings:shared.reload")
		}) })]
	});
}
function of({ initial: e, receipt: t, onDirty: n, onSaved: r, onSaving: i }) {
	let [a, o] = (0, Z.useState)(e), s = (0, Z.useRef)(e), [c, l] = (0, Z.useState)([]), [u, d] = (0, Z.useState)({}), f = ml(), p = ri(a.libraries?.map((e) => e.name) ?? []) || a.name, m = Y(), h = (e, t) => {
		o((n) => ({
			...n,
			[e]: t
		})), l((t) => t.includes(e) ? t : [...t, e]), n();
	}, g = (e) => u[e] ?? String(a[e].port || ""), _ = (e, n) => void pr({
		title: J("settings:cloudProxy.clearPassword"),
		confirmLabel: J("settings:cloudProxy.clearPassword"),
		body: [
			p,
			n,
			s.current[e].host
		].join(" · "),
		danger: !0,
		onConfirm: async () => {
			i(!0);
			try {
				let n = await W($d, {
					id: a.id,
					revision: s.current.revision,
					remove_password: e
				});
				s.current = n, o((t) => ({
					...t,
					revision: n.revision,
					[e]: {
						...t[e],
						password_set: !1
					}
				})), t(J("settings:cloudProxy.passwordRemoved"));
			} finally {
				i(!1);
			}
		}
	});
	return /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": J("settings:cloudProxy.accountForm", { name: p }),
		onSubmit: (e) => {
			e.preventDefault();
			let n = {}, s = {};
			for (let e of c) {
				let t = a[e];
				ef(t) && (n[`${e}-host`] = tf(t.host), n[`${e}-port`] = nf(g(e))), s[e] = {
					...t,
					port: ef(t) ? Number(g(e)) : t.port
				};
			}
			f.check(e.currentTarget, n) && (i(!0), m.run("save", (e) => W($d, {
				id: a.id,
				revision: a.revision,
				...s
			}, "POST", e), (e) => {
				o(e), d({}), l([]), r(e), t(J("settings:cloudProxy.saved"));
			}).finally(() => i(!1)));
		},
		className: "flex min-w-0 flex-col gap-4 border-t border-separator-border pt-4",
		children: [
			/* @__PURE__ */ (0, $.jsx)(It, { children: /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "inline-flex items-center gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: Ia(a.libraries?.[0]?.location || (a.cloud === "115open" ? "115" : a.cloud.toLowerCase())) }), p]
			}) }),
			/* @__PURE__ */ (0, $.jsxs)(L, { children: [
				a.name,
				" · ",
				a.path
			] }),
			["data", "api"].map((e) => /* @__PURE__ */ (0, $.jsx)(sf, {
				kind: e,
				label: J(e === "data" ? "settings:cloudProxy.dataProxy" : "settings:cloudProxy.apiProxy"),
				value: a[e],
				port: g(e),
				validation: f,
				disabled: !a.writable || !!m.busy,
				onRemovePassword: (t) => _(e, t),
				onChange: (t) => h(e, t),
				onPortChange: (t) => {
					d((n) => ({
						...n,
						[e]: t
					})), h(e, a[e]);
				}
			}, e)),
			a.writable ? null : /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:cloudProxy.needsWritePermission") }),
			m.error ? /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "error",
				title: J("settings:shared.notSaved"),
				children: m.error
			}) : null,
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex justify-end",
				children: /* @__PURE__ */ (0, $.jsx)(N, {
					type: "submit",
					disabled: !a.writable || !c.length,
					...G(m.busy === "save"),
					children: J("settings:shared.saveSettings")
				})
			})
		]
	});
}
function sf({ kind: e, label: t, value: n, port: r, disabled: i, validation: a, onChange: o, onPortChange: s, onRemovePassword: c }) {
	let l = ef(n), u = `${e}-host`, d = `${e}-port`;
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, $.jsx)(It, { children: t }),
			/* @__PURE__ */ (0, $.jsxs)(kn, {
				"aria-label": t,
				selectedKey: n.mode,
				isDisabled: i,
				onSelectionChange: (e) => {
					e && (a.update(u), a.update(d), o({
						...n,
						mode: String(e)
					}));
				},
				children: [n.mode === "unknown" ? /* @__PURE__ */ (0, $.jsx)(jn, {
					id: "unknown",
					glyph: "info",
					children: J("settings:cloudProxy.unknownType")
				}) : null, rf.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(jn, {
					id: e,
					glyph: n,
					children: t
				}, e))]
			}),
			l ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, $.jsx)(R, {
					className: "min-w-40 flex-1",
					label: J("settings:cloudProxy.host", { label: t }),
					value: n.host,
					autoComplete: "off",
					isDisabled: i,
					"data-settings-field": u,
					validationBehavior: "aria",
					isInvalid: !!a.errors[u],
					hint: a.errors[u],
					onBlur: () => a.update(u, tf(n.host)),
					onChange: (e) => {
						o({
							...n,
							host: e
						}), a.update(u);
					}
				}), /* @__PURE__ */ (0, $.jsx)(R, {
					className: "w-full sm:w-28",
					label: J("settings:cloudProxy.port", { label: t }),
					value: r,
					inputMode: "numeric",
					isDisabled: i,
					"data-settings-field": d,
					validationBehavior: "aria",
					isInvalid: !!a.errors[d],
					hint: a.errors[d],
					onBlur: () => a.update(d, nf(r)),
					onChange: (e) => {
						s(e), a.update(d);
					}
				})]
			}), /* @__PURE__ */ (0, $.jsxs)(Ct, {
				summary: J("settings:cloudProxy.authentication"),
				children: [
					/* @__PURE__ */ (0, $.jsx)(R, {
						label: J("settings:cloudProxy.username", { label: t }),
						value: n.username,
						autoComplete: "off",
						isDisabled: i,
						onChange: (e) => o({
							...n,
							username: e
						})
					}),
					/* @__PURE__ */ (0, $.jsx)(R, {
						label: J("settings:cloudProxy.password", { label: t }),
						type: "password",
						value: n.password || "",
						autoComplete: "new-password",
						isDisabled: i,
						placeholder: n.password_set ? J("settings:shared.savedLeaveBlank") : J("settings:shared.optional"),
						onChange: (e) => o({
							...n,
							password: e
						})
					}),
					n.password_set ? /* @__PURE__ */ (0, $.jsx)(N, {
						size: "small",
						variant: "secondary",
						disabled: i,
						onClick: () => c(t),
						children: J("settings:cloudProxy.clearPassword")
					}) : null
				]
			})] }) : null
		]
	});
}
// src/react/settings/code-pattern-settings.tsx
var cf = "^\\+{3}\\s*(?<code>FC2-PPV-\\d+)\n\\[(?<code>[A-Z]+-\\d+)\\]";
function lf({ receipt: e }) {
	let t = X({
		queryKey: xn,
		queryFn: ({ signal: e }) => Tr(e)
	}), [n, r] = (0, Z.useState)(null), i = Y(), a = n ?? (t.data?.codePatterns ?? []).join("\n"), o = i.error || (t.error ? K(t.error) : "");
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "codes",
		title: J("settings:codePatterns.title"),
		onSubmit: (t) => {
			t.preventDefault();
			let n = a.split("\n").map((e) => e.trim()).filter(Boolean);
			i.run("save", (e) => W(Sn, { codePatterns: n }, "POST", e), (t) => {
				yi.setQueryData(xn, t), r(null), e(J("settings:shared.settingsSaved"));
			});
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(H, { children: [/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:codePatterns.help") }), /* @__PURE__ */ (0, $.jsx)(Yn, {
			id: "codePatternSetting",
			"aria-label": J("settings:codePatterns.title"),
			rows: 3,
			autoResize: !0,
			maxRows: 12,
			spellCheck: "false",
			autoComplete: "off",
			placeholder: cf,
			value: a,
			isDisabled: !t.data,
			isInvalid: !!o,
			hint: o || void 0,
			onChange: r
		})] }), /* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
			type: "submit",
			...G(i.busy === "save"),
			children: J("settings:shared.saveSettings")
		}) })]
	});
}
// src/react/settings/service-preferences.tsx
var uf = [
	["off", J("settings:timelineThumbnails.off")],
	["precise", J("settings:timelineThumbnails.precise")],
	["coarse", J("settings:timelineThumbnails.coarse")]
], df = [
	{
		key: "sourceBudgetRequests",
		fallback: 6e3,
		choices: [
			1500,
			3e3,
			6e3,
			12e3,
			24e3,
			48e3
		],
		label: () => J("settings:sourceBudget.requests"),
		help: () => J("settings:sourceBudget.requestsHelp"),
		option: (e) => J("settings:sourceBudget.requestCount", { count: e })
	},
	{
		key: "sourceBudgetHours",
		fallback: 4,
		choices: [
			1,
			2,
			4,
			8,
			12,
			24
		],
		label: () => J("settings:sourceBudget.hours"),
		help: () => void 0,
		option: (e) => J("settings:sourceBudget.hourCount", { count: e })
	},
	{
		key: "sourceBudgetGigabytes",
		fallback: 1,
		choices: [
			1,
			2,
			4,
			8,
			16
		],
		label: () => J("settings:sourceBudget.gigabytes"),
		help: () => void 0,
		option: (e) => J("settings:sourceBudget.gigabyteCount", { count: e })
	}
];
function ff({ receipt: e }) {
	let t = X({
		queryKey: xn,
		queryFn: ({ signal: e }) => Tr(e)
	}), n = da(), r = n.error || t.error, i = !t.data || n.isPending;
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		title: J("settings:taskSpeed.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(hn, { children: [/* @__PURE__ */ (0, $.jsx)(V, {
			label: J("settings:taskSpeed.defaultSpeed"),
			description: J("settings:taskSpeed.defaultSpeedHelp"),
			children: /* @__PURE__ */ (0, $.jsx)(ln, {
				value: t.data?.taskSpeedMode || "standard",
				busy: i,
				onChange: (t) => n.mutate({ taskSpeedMode: t }, { onSuccess: () => e(J("settings:taskSpeed.saved")) })
			})
		}), df.map((r) => /* @__PURE__ */ (0, $.jsx)(V, {
			label: r.label(),
			description: r.help(),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: `${r.key}Setting`,
				className: "shrink-0",
				children: /* @__PURE__ */ (0, $.jsx)(An, {
					"aria-label": r.label(),
					selectedKey: String(t.data?.[r.key] ?? r.fallback),
					isDisabled: i,
					onSelectionChange: (t) => {
						t !== null && n.mutate({ [r.key]: Number(t) }, { onSuccess: () => e(J("settings:sourceBudget.saved")) });
					},
					children: r.choices.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
						id: String(e),
						children: r.option(e)
					}, e))
				})
			})
		}, r.key))] }), r ? /* @__PURE__ */ (0, $.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(P, { children: K(r) })
		}) : null]
	});
}
function pf({ epoch: e = 0, disabled: t = !1 }) {
	let n = X({
		queryKey: Wn,
		queryFn: ({ signal: e }) => Dr(e),
		refetchOnMount: "always"
	}), r = fa(), i = r.reset;
	(0, Z.useEffect)(() => {
		i();
	}, [e, i]);
	let a = n.data, o = r.error || n.error;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(hn, { children: /* @__PURE__ */ (0, $.jsx)(V, {
			label: J("settings:videoPreviews.timeline"),
			description: J("settings:videoPreviews.timelineHelp"),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: "videoThumbnailSetting",
				children: /* @__PURE__ */ (0, $.jsx)(An, {
					"aria-label": J("settings:timelineThumbnails.interval"),
					selectedKey: a?.mode || "off",
					isDisabled: t || !a || n.isFetching || r.isPending,
					onSelectionChange: (e) => {
						e !== null && r.mutate(String(e));
					},
					children: uf.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(Mn, {
						id: e,
						children: t
					}, e))
				})
			})
		}) }),
		r.isPending || a?.status === "running" ? /* @__PURE__ */ (0, $.jsxs)(H, {
			divided: !0,
			children: [r.isPending ? /* @__PURE__ */ (0, $.jsx)(qn, {
				embedded: !0,
				kind: "gather",
				label: J("settings:shared.saving")
			}) : /* @__PURE__ */ (0, $.jsx)(qn, {
				embedded: !0,
				kind: er("timeline-thumbnails"),
				label: J("settings:timelineThumbnails.generating")
			}), r.isPending ? null : /* @__PURE__ */ (0, $.jsx)(Kn, {})]
		}) : null,
		o ? /* @__PURE__ */ (0, $.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(P, { children: K(o) })
		}) : null
	] });
}
function mf({ receipt: e }) {
	let t = nr();
	(0, Z.useSyncExternalStore)(t.subscribe, t.version);
	let n = X({
		queryKey: xn,
		queryFn: ({ signal: e }) => Tr(e),
		refetchOnMount: "always"
	}), r = da(), i = n.data?.followInitialDays ?? t.value.followInitialDays, a = r.error || n.error;
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "follow-options",
		title: J("settings:followFetch.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(hn, { children: [
			/* @__PURE__ */ (0, $.jsx)(gf, { kind: "follow" }),
			/* @__PURE__ */ (0, $.jsx)(gf, { kind: "feed" }),
			/* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:followFetch.initialRange"),
				description: J("settings:followFetch.initialRangeHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "followInitialDaysSetting",
					className: "shrink-0",
					children: /* @__PURE__ */ (0, $.jsx)(An, {
						"aria-label": J("settings:followFetch.initialRange"),
						selectedKey: String(i),
						isDisabled: n.isFetching || r.isPending,
						onSelectionChange: (n) => {
							n !== null && r.mutate({ followInitialDays: Number(n) }, { onSuccess: (n) => {
								typeof n.followInitialDays == "number" && (t.value.followInitialDays = n.followInitialDays), t.save(), e(J("settings:followSchedule.initialRangeSaved"));
							} });
						},
						children: Nt.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(Mn, {
							id: e,
							children: t
						}, e))
					})
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:followFetch.avatarRefresh"),
				description: J("settings:followFetch.avatarRefreshHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("span", {
					className: "shrink-0",
					children: J("settings:followSchedule.avatarRefresh")
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:followFetch.faviconRefresh"),
				description: J("settings:followFetch.faviconRefreshHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("span", {
					className: "shrink-0",
					children: J("settings:followSchedule.faviconRefresh")
				})
			})
		] }), a ? /* @__PURE__ */ (0, $.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(P, { children: K(a) })
		}) : null]
	});
}
var hf = {
	follow: {
		id: "followScheduleSetting",
		label: () => J("settings:followFetch.autoCheck"),
		help: () => J("settings:followSchedule.autoCheckHelp"),
		input: () => J("settings:followSchedule.autoCheckInterval"),
		running: () => J("settings:followSchedule.checking"),
		activity: "follow-check",
		failure: () => J("settings:followSchedule.lastCheckFailed")
	},
	feed: {
		id: "feedScheduleSetting",
		label: () => J("settings:followFetch.feedSchedule"),
		help: () => J("settings:followSchedule.feedScheduleHelp"),
		input: () => J("settings:followSchedule.feedScheduleInterval"),
		running: () => J("settings:followSchedule.fetchingFeeds"),
		activity: "feed-check",
		failure: () => J("settings:followSchedule.lastFetchFailed")
	}
};
function gf({ kind: e }) {
	let t = hf[e], { key: n, fetch: r } = gn[e], i = X({
		queryKey: n,
		queryFn: ({ signal: e }) => r(e),
		refetchOnMount: "always",
		refetchInterval: Ai
	}), a = ua(e), o = i.data, [s, c] = (0, Z.useState)("toggle"), [l, u] = (0, Z.useState)(0), d = a.error || i.error, f = o && !o.available ? J("settings:followSchedule.primaryOnly") : t.help();
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(V, {
			label: t.label(),
			description: f,
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: t.id,
				className: "flex min-h-9 shrink-0 flex-wrap items-center justify-end gap-2",
				children: /* @__PURE__ */ (0, $.jsx)($t, {
					id: t.id,
					label: t.input(),
					toggleLabel: t.label(),
					switchFirst: !0,
					value: o ? o.enabled ? o.interval_minutes : 0 : null,
					disabled: o ? !o.available : !1,
					saving: a.isPending ? s : null,
					onApply: (e) => {
						c(e > 0 && o?.enabled ? "value" : "toggle"), a.mutate(e, { onError: () => u((e) => e + 1) });
					}
				}, l)
			})
		}),
		o?.running ? /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(qn, {
			embedded: !0,
			kind: er(t.activity),
			label: t.running()
		}) }) : null,
		/* @__PURE__ */ (0, $.jsx)(_f, {
			kind: e,
			status: o,
			title: t.failure()
		}),
		d ? /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: K(d) }) }) : null
	] });
}
function _f({ kind: e, status: t, title: n }) {
	let r = la(e);
	if (!t?.enabled || t.running || !t.last_error) return null;
	let i = t.consecutive_failures ?? 0, a = li(t.next_run_at), o = [i > 1 ? J("settings:followSchedule.consecutiveFailures", { count: i }) : "", a ? J("settings:followSchedule.nextRun", { time: a }) : ""].filter(Boolean).join(J("shell:format.clauseSeparator")), s = [
		t.last_error,
		o,
		r.error ? J("settings:followSchedule.retryFailed", { error: K(r.error) }) : ""
	].filter(Boolean).join("\n");
	return /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(z, {
		tone: "error",
		title: n,
		action: /* @__PURE__ */ (0, $.jsx)(N, {
			variant: "secondary",
			size: "small",
			disabled: !t.available,
			...G(r.isPending),
			onClick: () => r.mutate(),
			children: J("settings:shared.retryNow")
		}),
		children: s
	}) });
}
// src/react/settings/media-processing-settings.tsx
function vf({ receipt: e }) {
	let t = X({
		queryKey: Jt,
		queryFn: ({ signal: e }) => wr(e)
	}), n = Y(), r = n.error || (t.error ? K(t.error) : ""), i = !t.data || t.isFetching || !!n.busy;
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "preview",
		title: J("settings:videoPreviews.title"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(hn, { children: /* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:videoPreviews.generate"),
				description: J("settings:videoPreviews.generateHelp"),
				children: /* @__PURE__ */ (0, $.jsx)(Un, {
					"aria-label": J("settings:videoPreviews.generate"),
					isSelected: !!t.data && !t.data.metadata_only,
					isDisabled: i,
					onChange: (t) => void n.run("save", (e) => W(Yt, { metadata_only: !t }, "POST", e), (t) => {
						yi.setQueryData(Jt, t), yi.invalidateQueries({ queryKey: Wn }), yi.invalidateQueries({ queryKey: Vt }), e(t.metadata_only ? J("settings:videoPreview.turnedOff") : J("settings:videoPreview.turnedOn"));
					})
				})
			}) }),
			/* @__PURE__ */ (0, $.jsx)(pf, { disabled: !t.data || t.data.metadata_only || !!n.busy }),
			/* @__PURE__ */ (0, $.jsx)(hn, { children: /* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:videoPreviews.decoder"),
				description: J("settings:videoPreviews.decoderHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "previewAccelerationSetting",
					children: /* @__PURE__ */ (0, $.jsxs)(kn, {
						"aria-label": J("settings:videoPreviews.decoder"),
						selectedKey: t.data?.preview_acceleration || "auto",
						isDisabled: i || !!t.data?.metadata_only,
						onSelectionChange: (t) => {
							t !== null && n.run("preview_acceleration", (e) => W(Yt, { preview_acceleration: String(t) }, "POST", e), (t) => {
								yi.setQueryData(Jt, t), e(J("settings:videoPreview.decodingSaved"));
							});
						},
						children: [/* @__PURE__ */ (0, $.jsx)(jn, {
							id: "auto",
							glyph: Gr,
							children: J("settings:videoProcessing.autoHardwareFirst")
						}), /* @__PURE__ */ (0, $.jsx)(jn, {
							id: "software",
							glyph: Ki,
							children: J("settings:videoPreview.softwareDecoding")
						})]
					})
				})
			}) }),
			n.busy ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(qn, {
					embedded: !0,
					kind: "gather",
					label: J("settings:shared.saving")
				})
			}) : null,
			r ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: r })
			}) : null
		]
	});
}
var yf = [
	0,
	1080,
	720,
	480
];
function bf({ receipt: e }) {
	let t = X({
		queryKey: Jt,
		queryFn: ({ signal: e }) => wr(e)
	}), n = Y(), r = n.error || (t.error ? K(t.error) : ""), i = !t.data || t.isFetching || !!n.busy;
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "transcode",
		title: J("settings:transcoding.title"),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(hn, { children: [/* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:transcoding.mode"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "playbackAccelerationSetting",
					children: /* @__PURE__ */ (0, $.jsxs)(kn, {
						"aria-label": J("settings:transcoding.mode"),
						selectedKey: t.data?.playback_acceleration || "auto",
						isDisabled: i,
						onSelectionChange: (t) => {
							t !== null && n.run("playback_acceleration", (e) => W(Yt, { playback_acceleration: String(t) }, "POST", e), (t) => {
								yi.setQueryData(Jt, t), e(J("settings:playbackTranscode.saved"));
							});
						},
						children: [/* @__PURE__ */ (0, $.jsx)(jn, {
							id: "auto",
							glyph: Gr,
							children: J("settings:videoProcessing.autoHardwareFirst")
						}), /* @__PURE__ */ (0, $.jsx)(jn, {
							id: "software",
							glyph: Ki,
							children: J("settings:playbackTranscode.software")
						})]
					})
				})
			}), /* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:transcoding.quality"),
				description: J("settings:transcoding.qualityHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "playbackQualitySetting",
					children: /* @__PURE__ */ (0, $.jsx)(kn, {
						"aria-label": J("settings:transcoding.quality"),
						selectedKey: String(t.data?.playback_max_height ?? 0),
						isDisabled: i,
						onSelectionChange: (t) => {
							t !== null && n.run("playback_max_height", (e) => W(Yt, { playback_max_height: Number(t) }, "POST", e), (t) => {
								yi.setQueryData(Jt, t), e(J("settings:playbackTranscode.qualitySaved"));
							});
						},
						children: yf.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
							id: String(e),
							children: e ? J("settings:transcoding.qualityHeight", { height: e }) : J("settings:transcoding.original")
						}, e))
					})
				})
			})] }),
			n.busy ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(qn, {
					embedded: !0,
					kind: "gather",
					label: J("settings:shared.saving")
				})
			}) : null,
			r ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: r })
			}) : null
		]
	});
}
// src/react/settings/library-icon-picker.tsx
var xf = [
	["", J("settings:libraryIcons.auto")],
	["hard-drive", J("settings:libraryIcons.hardDrive")],
	["database", J("settings:libraryIcons.database")],
	["heart", J("settings:libraryIcons.crush")],
	["heart-hand", J("settings:libraryIcons.intimate")],
	["flame", J("settings:libraryIcons.passion")],
	["cherry", J("settings:libraryIcons.cherry")],
	["lollipop", J("settings:libraryIcons.sweetie")],
	["candy", J("settings:libraryIcons.candy")],
	["banana", J("settings:libraryIcons.banana")],
	["droplets", J("settings:libraryIcons.wet")],
	["venus", J("settings:libraryIcons.female")],
	["mars", J("settings:libraryIcons.male")],
	["venus-and-mars", J("settings:libraryIcons.couple")],
	["gem", J("settings:libraryIcons.featured")],
	["crown", J("settings:libraryIcons.queen")],
	["ribbon", J("settings:libraryIcons.ribbon")],
	["shirt", J("settings:libraryIcons.uniform")],
	["graduation-cap", J("settings:libraryIcons.student")],
	["stethoscope", J("settings:libraryIcons.nurse")],
	["glasses", J("settings:libraryIcons.glasses")],
	["footprints", J("settings:libraryIcons.footprints")],
	["hand", J("settings:libraryIcons.hands")],
	["flower", J("settings:libraryIcons.flower")],
	["venetian-mask", J("settings:libraryIcons.cosplay")],
	["rabbit", J("settings:libraryIcons.bunnyGirl")],
	["paw-print", J("settings:libraryIcons.animalEars")],
	["dumbbell", J("settings:libraryIcons.fitness")],
	["bed-double", J("settings:libraryIcons.bedroom")],
	["bath", J("settings:libraryIcons.bathroom")],
	["key-round", J("settings:libraryIcons.private")],
	["wine", J("settings:libraryIcons.tipsy")],
	["cigarette", J("settings:libraryIcons.smoking")],
	["moon", J("settings:libraryIcons.night")],
	["sparkles", J("settings:libraryIcons.fantasy")],
	["camera", J("settings:libraryIcons.photoShoot")],
	["video", J("settings:libraryIcons.videos")],
	["film", J("settings:libraryIcons.movies")],
	["image", J("settings:libraryIcons.imageSets")],
	["gamepad-2", J("settings:libraryIcons.games")],
	["star", J("settings:libraryIcons.favorites")],
	["tags", J("settings:libraryIcons.topics")]
];
function Sf(e) {
	let t = e === "local" ? "" : Xt[e];
	return t ? [t, J("settings:libraryIcons.auto")] : ["hard-drive", J("settings:libraryIcons.default")];
}
var Cf = "auto";
function wf({ value: e, label: t, kind: n = "local", onChange: r }) {
	let i = (0, Z.useRef)(null), [a, o] = (0, Z.useState)(!1), [s, c] = (0, Z.useState)(e), [l, u] = Sf(n);
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(N, {
		ref: i,
		variant: "secondary",
		className: "self-start",
		"aria-label": t,
		"aria-haspopup": "dialog",
		"aria-expanded": a,
		onClick: () => {
			c(e), o(!0);
		},
		children: /* @__PURE__ */ (0, $.jsxs)("span", {
			"data-icon-choice": !0,
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: e || l }), ((e) => e && xf.find(([t]) => t === e)?.[1] || u)(e)]
		})
	}), /* @__PURE__ */ (0, $.jsx)(D, {
		triggerRef: i,
		isOpen: a,
		onOpenChange: o,
		placement: "bottom start",
		offset: 4,
		className: Zt,
		children: /* @__PURE__ */ (0, $.jsxs)(Ie, {
			"aria-label": J("settings:libraryIcons.dialogLabel", { label: t }),
			className: "flex w-72 flex-col gap-3 outline-none",
			children: [
				/* @__PURE__ */ (0, $.jsx)(h, {
					slot: "title",
					className: "px-1 text-body-medium text-text-primary",
					children: J("settings:libraryIcons.title")
				}),
				/* @__PURE__ */ (0, $.jsx)(Re, {
					"aria-label": J("settings:libraryIcons.choices"),
					value: s || Cf,
					onChange: (e) => c(e === Cf ? "" : e),
					className: "inline-grid grid-cols-7 gap-1",
					children: xf.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(ze, {
						value: e || Cf,
						"aria-label": e ? t : u,
						className: "flex h-10 cursor-pointer items-center justify-center rounded-lg text-foreground-icon-secondary outline-none hover:bg-dropdown-item-hover-background focus-visible:ring-2 focus-visible:ring-border-focus-ring data-selected:bg-dropdown-item-hover-background data-selected:text-text-primary",
						children: /* @__PURE__ */ (0, $.jsx)(Vn, { mark: e || l })
					}, e || Cf))
				}),
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex justify-end gap-2 border-t border-separator-border pt-2.5",
					children: [/* @__PURE__ */ (0, $.jsx)(N, {
						variant: "secondary",
						onClick: () => o(!1),
						children: J("settings:shared.cancel")
					}), /* @__PURE__ */ (0, $.jsx)(N, {
						disabled: s === e,
						onClick: () => {
							r(s), o(!1);
						},
						children: J("settings:shared.apply")
					})]
				})
			]
		})
	})] });
}
// src/react/settings/library-policy-settings.tsx
var Tf = [
	["probe", J("settings:libraryPolicy.stepProbe")],
	["metadata", J("settings:libraryPolicy.stepMetadata")],
	["cover", J("settings:libraryPolicy.stepCovers")],
	["people", J("settings:libraryPolicy.stepAvatars")],
	["preview", J("settings:libraryPolicy.stepContactSheet")]
], Ef = [
	"probe",
	"metadata",
	"cover",
	"people",
	"preview"
], Df = [
	[
		"auto",
		J("settings:libraryPolicy.auto"),
		J("settings:libraryPolicy.autoHint")
	],
	[
		"local",
		J("settings:libraryPolicy.localOnly"),
		J("settings:libraryPolicy.localHint")
	],
	[
		"custom",
		J("settings:shared.custom"),
		J("settings:libraryPolicy.customHint")
	]
];
function Of() {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-policy-legend": "",
		className: "flex flex-col gap-1",
		children: [/* @__PURE__ */ (0, $.jsx)(L, { children: an }), /* @__PURE__ */ (0, $.jsxs)(Ct, {
			summary: J("settings:libraryPolicy.compare"),
			children: [/* @__PURE__ */ (0, $.jsx)("div", {
				"data-static-table": "",
				className: "mt-1 w-full max-w-140 overflow-x-auto",
				children: /* @__PURE__ */ (0, $.jsxs)("table", {
					"data-policy-matrix": "",
					className: "bui-table min-w-96",
					children: [/* @__PURE__ */ (0, $.jsx)("thead", { children: /* @__PURE__ */ (0, $.jsxs)("tr", { children: [/* @__PURE__ */ (0, $.jsx)("th", {
						scope: "col",
						children: /* @__PURE__ */ (0, $.jsx)(Me, { children: J("settings:libraryPolicy.step") })
					}), tn.map((e) => /* @__PURE__ */ (0, $.jsx)("th", {
						scope: "col",
						children: e
					}, e))] }) }), /* @__PURE__ */ (0, $.jsx)("tbody", { children: rn.map(([e, ...t]) => /* @__PURE__ */ (0, $.jsxs)("tr", { children: [/* @__PURE__ */ (0, $.jsx)("th", {
						scope: "row",
						children: e
					}), t.map((e, t) => /* @__PURE__ */ (0, $.jsx)("td", { children: e === "✓" ? /* @__PURE__ */ (0, $.jsx)("span", {
						"aria-label": J("settings:libraryPolicy.included"),
						children: "✓"
					}) : e === "—" ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "text-text-tertiary",
						"aria-label": J("settings:libraryPolicy.notIncluded"),
						children: "—"
					}) : e }, tn[t]))] }, e)) })]
				})
			}), /* @__PURE__ */ (0, $.jsx)(L, { children: nn })]
		})]
	});
}
function kf({ name: e, value: t, onChange: n }) {
	return /* @__PURE__ */ (0, $.jsx)(kn, {
		"data-guide-target": "library-policy",
		className: "w-full",
		"aria-label": J("settings:libraryPolicy.modeLabel", { name: e }),
		selectedKey: t,
		prefix: J("settings:libraryPolicy.mode"),
		renderValue: /* @__PURE__ */ (0, $.jsx)("span", {
			className: "truncate",
			children: Df.find(([e]) => e === t)?.[1]
		}),
		onSelectionChange: (e) => n(String(e)),
		children: Df.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(jn, {
			id: e,
			textValue: t,
			children: /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "flex min-w-0 flex-col",
				children: [/* @__PURE__ */ (0, $.jsx)("span", { children: t }), /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-body-2-regular text-text-secondary whitespace-normal",
					children: n
				})]
			})
		}, e))
	});
}
function Af({ name: e, value: t, onChange: n, previewsOff: r = !1 }) {
	return /* @__PURE__ */ (0, $.jsxs)(Ct, {
		defaultOpen: !0,
		summary: J("settings:libraryPolicy.stepsSummary", {
			name: e,
			selected: t.length,
			total: Tf.length
		}),
		children: [/* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex flex-wrap gap-x-6 gap-y-2",
			role: "group",
			"aria-label": J("settings:libraryPolicy.stepsLabel", { name: e }),
			children: Tf.map(([e, i]) => /* @__PURE__ */ (0, $.jsx)(ct, {
				isSelected: t.includes(e),
				isDisabled: r && e === "preview",
				onChange: (r) => n(r ? [...t, e] : t.filter((t) => t !== e)),
				children: i
			}, e))
		}), r ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:libraryPolicy.previewsOff") }) : null]
	});
}
function jf({ id: e, name: t, value: n, onChange: r }) {
	let i = (0, Z.useRef)(null), [a, o] = (0, Z.useState)(!1), s = Be.find(([e]) => e === n)?.[1] || J("settings:libraryColor.none"), c = (t) => {
		r(t), gi(e, t), o(!1);
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("button", {
		ref: i,
		type: "button",
		className: "text-body-medium",
		"data-glow-chip": "",
		"data-library-color-trigger": "",
		"aria-haspopup": "dialog",
		"aria-expanded": a,
		"aria-label": J("settings:libraryColor.triggerLabel", {
			name: t || J("settings:mediaLibraries.untitled"),
			color: s
		}),
		title: s,
		onClick: () => o(!0),
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {
				"aria-hidden": !0,
				className: "text-text-tertiary",
				children: J("settings:libraryColor.label")
			}),
			n ? /* @__PURE__ */ (0, $.jsx)("span", {
				"data-glow-ball": "",
				"aria-hidden": "true",
				"data-accent-ball": n
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				"data-glow-ball": "",
				"data-library-none": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, $.jsx)("span", { children: s })
		]
	}), /* @__PURE__ */ (0, $.jsx)(ce, {
		getContainer: () => di(i.current),
		children: /* @__PURE__ */ (0, $.jsx)(D, {
			triggerRef: i,
			isOpen: a,
			onOpenChange: o,
			placement: "bottom start",
			offset: 8,
			containerPadding: 12,
			className: Zt,
			children: /* @__PURE__ */ (0, $.jsxs)(Ie, {
				"aria-label": J("settings:libraryColor.dialogLabel", { name: t || J("settings:mediaLibraries.untitled") }),
				className: "outline-none",
				children: [/* @__PURE__ */ (0, $.jsx)("p", {
					className: "px-1 pb-2 text-body-medium text-text-primary",
					children: J("settings:libraryColor.choose")
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-accent-grid": "",
					"data-library-colors": "",
					role: "radiogroup",
					"aria-label": J("settings:libraryColor.choose"),
					children: [/* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						"data-glow-chip": "",
						role: "radio",
						"aria-checked": !n,
						title: J("settings:libraryColor.none"),
						"aria-label": J("settings:libraryColor.none"),
						onClick: () => c(""),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-glow-ball": "",
							"data-library-none": "",
							"aria-hidden": "true"
						})
					}), Be.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						"data-glow-chip": "",
						role: "radio",
						"aria-checked": e === n,
						title: t,
						"aria-label": t,
						onClick: () => c(e),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-glow-ball": "",
							"aria-hidden": "true",
							"data-accent-ball": e
						})
					}, e))]
				})]
			})
		})
	})] });
}
// src/react/settings/push-discovery-settings.tsx
var Mf = "/api/configuration/push-discovery", Nf = "/api/configuration/push-discovery/secret";
function Pf({ label: e, help: t, status: n, children: r }) {
	return /* @__PURE__ */ (0, $.jsx)(wa, {
		label: e,
		description: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("span", { children: t }), n ? /* @__PURE__ */ (0, $.jsx)("span", {
			className: "block",
			children: n
		}) : null] }),
		children: r
	});
}
function Ff({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.prefixes), [o, s] = (0, Z.useState)(""), c = Y(), l = n.media_roots, u = ml(), d = (0, Z.useId)(), [f, p] = (0, Z.useState)(e), m = (e, n) => {
		r(e), p(e), a(e.prefixes), s(""), t(n);
	}, h = (e, t) => a((n) => n.map((n, r) => r === e ? {
		...n,
		...t
	} : n)), g = (e) => {
		e.preventDefault();
		let t = {}, r = /* @__PURE__ */ new Set();
		for (let [e, n] of i.entries()) {
			let i = vl(n.prefix), a = n.root.trim();
			a ? l.some((e) => e.toLowerCase() === a.toLowerCase()) || (t[`root-${e}`] = q(l.length ? "errors.pushDiscovery.undeclaredRoot" : "errors.pushDiscovery.noDeclaredRoots", "", {
				root: a,
				known: l
			})) : t[`root-${e}`] = J(l.length ? "settings:pushDiscovery.chooseMediaRoot" : "settings:pushDiscovery.addMediaRoot"), i === "/" ? t[`prefix-${e}`] = J("settings:pushDiscovery.concretePrefix") : (r.has(i) && (t[`prefix-${e}`] = q("errors.pushDiscovery.duplicatePrefix", "", { prefix: i })), r.add(i));
		}
		if (s(""), !u.check(e.currentTarget, t)) return;
		let a = {
			enabled: n.enabled,
			watch_local: n.watch_local,
			cloud: n.cloud,
			prefixes: i
		};
		c.run("save", (e) => W(Mf, a, "POST", e), (e) => m(e, J("settings:shared.settingsSaved")), (e) => s(K(e)));
	}, _ = () => {
		c.run("secret", (e) => W(Nf, {}, "POST", e), (e) => m(e, J("settings:pushDiscovery.secretRotated")), (e) => s(K(e)));
	}, v = [
		J("settings:pushDiscovery.ingestedCount", { count: f.queue.ingested }),
		f.queue.failed ? J("settings:pushDiscovery.failedCount", { count: f.queue.failed }) : "",
		f.queue.pending ? J("settings:pushDiscovery.pendingCount", { count: f.queue.pending }) : ""
	].filter(Boolean).join(J("shell:format.clauseSeparator")), y = f.local_running ? J("settings:pushDiscovery.monitoring", { paths: ri(f.local_roots) }) : (f.local_message ? dr(f, "local_message") : "") || J("settings:pushDiscovery.notRunningDetail");
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		id: "pushDiscovery",
		guide: "discovery",
		title: J("settings:fileDiscovery.title"),
		onSubmit: g,
		children: [
			/* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-body-regular text-text-secondary",
					children: J("settings:pushDiscovery.localMonitoring")
				}), /* @__PURE__ */ (0, $.jsx)(Hn, {
					tone: !f.enabled || !f.watch_local ? "neutral" : f.local_running ? "progress" : "warning",
					children: !f.enabled || !f.watch_local ? J("settings:shared.notEnabled") : f.local_running ? J("settings:shared.running") : J("settings:pushDiscovery.notRunning")
				})]
			}) }),
			/* @__PURE__ */ (0, $.jsxs)(hn, { children: [
				/* @__PURE__ */ (0, $.jsx)(Pf, {
					label: J("settings:fileDiscovery.autoImport"),
					help: J("settings:fileDiscovery.autoImportHelp"),
					status: f.enabled ? v : void 0,
					children: /* @__PURE__ */ (0, $.jsx)(Un, {
						"aria-label": J("settings:fileDiscovery.autoImport"),
						isSelected: n.enabled,
						isDisabled: !n.available,
						onChange: (e) => r({
							...n,
							enabled: e
						})
					})
				}),
				/* @__PURE__ */ (0, $.jsx)(Pf, {
					label: J("settings:fileDiscovery.monitorLocal"),
					help: J("settings:fileDiscovery.monitorLocalHelp"),
					status: f.enabled && f.watch_local ? y : void 0,
					children: /* @__PURE__ */ (0, $.jsx)(Un, {
						"aria-label": J("settings:fileDiscovery.monitorLocal"),
						isSelected: n.watch_local,
						isDisabled: !n.available || !n.enabled,
						onChange: (e) => r({
							...n,
							watch_local: e
						})
					})
				}),
				/* @__PURE__ */ (0, $.jsx)(wa, {
					label: J("settings:fileDiscovery.cloudNotify"),
					description: J("settings:fileDiscovery.cloudNotifyHelp"),
					children: /* @__PURE__ */ (0, $.jsx)(Un, {
						"aria-label": J("settings:fileDiscovery.cloudNotify"),
						isSelected: n.cloud,
						isDisabled: !n.available || !n.enabled,
						onChange: (e) => r({
							...n,
							cloud: e
						})
					})
				})
			] }),
			f.enabled && f.queue.last_error ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(z, {
					tone: "error",
					title: J("settings:pushDiscovery.lastImportFailed"),
					children: f.queue.last_error
				})
			}) : null,
			f.enabled && f.cloud ? /* @__PURE__ */ (0, $.jsxs)(H, {
				divided: !0,
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(It, { children: J("settings:fileDiscovery.webhookConfig") }), /* @__PURE__ */ (0, $.jsx)(L, { children: f.config_toml ? J("settings:pushDiscovery.webhookHelp") : f.origin ? J("settings:pushDiscovery.noSecret") : J("settings:pushDiscovery.needsLanUrl") })]
				}), f.config_toml ? /* @__PURE__ */ (0, $.jsxs)(Ct, {
					summary: J("settings:fileDiscovery.viewConfig"),
					children: [/* @__PURE__ */ (0, $.jsx)(ut, {
						code: f.config_toml,
						language: "toml",
						label: J("settings:pushDiscovery.configLabel"),
						bounded: !1,
						copyLabel: J("settings:pushDiscovery.copyConfig"),
						onCopy: () => t(J("settings:pushDiscovery.configCopied"))
					}), /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:pushDiscovery.invalidPasteHelp") })]
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, $.jsx)(It, { children: J("settings:pushDiscovery.cloudPrefixes") }),
						/* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": "settings.pushDiscovery.cloudPrefixesHelp",
							children: J("settings:pushDiscovery.cloudPrefixesHelp")
						}) }),
						/* @__PURE__ */ (0, $.jsx)("div", {
							role: "group",
							"aria-label": J("settings:pushDiscovery.cloudPrefixes"),
							className: "flex flex-col gap-3",
							children: i.map((e, t) => {
								let n = `prefix-${t}`, r = `root-${t}`, i = u.errors[n], o = u.errors[r];
								return /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex items-start gap-2",
									children: [
										/* @__PURE__ */ (0, $.jsx)(R, {
											className: "min-w-0 flex-1",
											"aria-label": J("settings:pushDiscovery.prefixLabel", { index: t + 1 }),
											placeholder: "/115open/Peach",
											autoComplete: "off",
											maxLength: 200,
											value: e.prefix,
											"data-settings-field": n,
											validationBehavior: "aria",
											isInvalid: !!i,
											hint: i,
											onChange: (e) => {
												h(t, { prefix: e }), u.clear();
											}
										}),
										/* @__PURE__ */ (0, $.jsxs)("div", {
											className: "flex min-w-0 flex-col gap-1",
											children: [/* @__PURE__ */ (0, $.jsx)(kn, {
												"aria-label": J("settings:pushDiscovery.prefixRootLabel", { index: t + 1 }),
												prefix: J("settings:pushDiscovery.mapsTo"),
												selectedKey: e.root || null,
												placeholder: J("settings:pushDiscovery.chooseMediaRoot"),
												"data-settings-field": r,
												validationBehavior: "aria",
												isInvalid: !!o,
												"aria-describedby": o ? `${d}-${t}` : void 0,
												onSelectionChange: (e) => {
													e !== null && (h(t, { root: String(e) }), u.clear());
												},
												children: l.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
													id: e,
													glyph: "folder-open",
													children: e
												}, e))
											}), o ? /* @__PURE__ */ (0, $.jsx)(Ft, {
												id: `${d}-${t}`,
												role: "alert",
												children: o
											}) : null]
										}),
										/* @__PURE__ */ (0, $.jsx)(N, {
											variant: "secondary",
											iconOnly: !0,
											leadingIcon: St,
											"aria-label": J("settings:pushDiscovery.removeRow"),
											onClick: () => {
												a((e) => e.filter((e, n) => n !== t)), u.clear();
											}
										})
									]
								}, t);
							})
						}),
						/* @__PURE__ */ (0, $.jsx)("div", { children: /* @__PURE__ */ (0, $.jsx)(N, {
							variant: "secondary",
							onClick: () => a((e) => [...e, {
								prefix: "",
								root: l.length === 1 ? l[0] : ""
							}]),
							children: J("settings:pushDiscovery.addPrefix")
						}) })
					]
				})
			}),
			o || c.error ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: o || c.error })
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(I, { children: [f.enabled && f.cloud && f.config_toml ? /* @__PURE__ */ (0, $.jsx)(N, {
				variant: "secondary",
				onClick: _,
				disabled: !n.available,
				...G(c.busy === "secret"),
				children: J("settings:fileDiscovery.rotateSecret")
			}) : null, /* @__PURE__ */ (0, $.jsx)(N, {
				type: "submit",
				disabled: !n.available,
				...G(c.busy === "save"),
				children: J("settings:shared.saveSettings")
			})] })
		]
	});
}
// src/react/settings/media-settings.tsx
async function If(e) {
	let t;
	try {
		t = await Cr();
	} catch {
		return !0;
	}
	if (!_i(t)) return !0;
	let { confirmed: n } = await pr({
		title: J("settings:mediaLibraries.processingRunning"),
		body: Oi(t, e),
		confirmLabel: J("settings:mediaLibraries.saveAnyway")
	});
	return n;
}
var Lf = (e) => ja.find(([t]) => t === e)?.[1] ?? e, Rf = [...ja, ["smb", J("settings:mediaLibraries.smbShare")]], zf = (e) => e.library_icon || Sf(e.transport === "smb" ? "smb" : e.location)[0], Bf = async (e) => pi(e, (e) => W(en, e)), Vf = (e) => ({
	library_id: e.library_id,
	library: e.library,
	library_icon: e.library_icon,
	library_color: e.library_color,
	library_policy: e.library_policy,
	library_stages: e.library_stages
}), Hf = (e) => e.library_stages ? Ef.filter((t) => e.library_stages.split(",").includes(t)) : [], Uf = (e = "") => ({
	path: e,
	transport: e.startsWith("smb://") ? "smb" : "filesystem",
	location: "local",
	root: "",
	library_id: bi(),
	library: "",
	library_icon: "",
	library_color: "",
	library_policy: "auto",
	library_stages: "",
	cost: "free"
});
function Wf(e) {
	let t = e.media_sources?.filter((e) => ja.some(([t]) => t === e.location));
	return t?.length ? t.map((e) => ({
		transport: e.transport === "smb" || e.path.startsWith("smb://") ? "smb" : "filesystem",
		smb_username: e.smb_username,
		smb_password: "",
		smb_encrypt: e.smb_encrypt,
		path: e.path,
		location: e.location,
		root: e.root,
		library: e.library || "",
		library_icon: e.library_icon || "",
		library_color: e.library_color || "",
		library_policy: e.library_policy || "auto",
		library_stages: e.library_stages || "",
		root_id: e.root_id,
		library_id: e.library_id || bi(),
		cost: e.cost ?? Vi(e.location)
	})) : (e.media_dirs.length ? e.media_dirs : [""]).map((e) => Uf(e));
}
var Gf = (e) => !(e instanceof Ke) || e.status !== 400 ? null : ar(e.body) ?? null;
function Kf({ data: e, receipt: t, active: n = !0 }) {
	let r = !e.section_errors?.media_sources && !e.section_errors?.library_count, i = !!e.media_sources?.some((e) => Fa(e.location));
	return (0, Z.useEffect)(() => {
		if (r && e.editable) {
			let t = /* @__PURE__ */ new Map();
			for (let n of Wf(e)) t.set(n.library_id, (t.get(n.library_id) ?? 0) + 1);
			Si("media", {
				folders: [...t.values()],
				cloud: i
			});
		}
		let t = e.push_discovery;
		r && t && Si("discovery", {
			enabled: t.enabled,
			watchLocal: t.watch_local,
			cloud: t.cloud,
			webhook: t.enabled && t.cloud && !!t.config_toml,
			prefixes: t.prefixes.length
		});
	}, [
		e,
		i,
		r
	]), /* @__PURE__ */ (0, $.jsx)(rl, { entries: [
		r && {
			id: "library-folders",
			label: J("settings:libraryFolders.title"),
			content: e.editable ? /* @__PURE__ */ (0, $.jsx)(qf, {
				data: e,
				receipt: t,
				active: n
			}) : /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "neutral",
				title: J("settings:mediaLibraries.readOnly"),
				children: e.notice
			})
		},
		r && !e.editable && !!e.media_sources && {
			id: "library-mounts",
			label: J("settings:mountStatus.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Yf, { data: e })
		},
		r && i && {
			id: "library-cloud-proxy",
			label: J("settings:cloudProxy.title"),
			content: /* @__PURE__ */ (0, $.jsx)(af, { receipt: t })
		},
		r && e.push_discovery && {
			id: "library-discovery",
			label: J("settings:fileDiscovery.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Ff, {
				initial: e.push_discovery,
				receipt: t
			})
		},
		{
			id: "library-code-patterns",
			label: J("settings:codePatterns.title"),
			content: /* @__PURE__ */ (0, $.jsx)(lf, { receipt: t })
		},
		{
			id: "library-video-previews",
			label: J("settings:videoPreviews.title"),
			content: /* @__PURE__ */ (0, $.jsx)(vf, { receipt: t })
		},
		{
			id: "library-transcoding",
			label: J("settings:transcoding.title"),
			content: /* @__PURE__ */ (0, $.jsx)(bf, { receipt: t })
		},
		{
			id: "library-task-speed",
			label: J("settings:taskSpeed.title"),
			content: /* @__PURE__ */ (0, $.jsx)(ff, { receipt: t })
		}
	] });
}
function qf({ data: e, receipt: t, active: n }) {
	let { checked: r, checkFailed: i } = va(), { rows: a, edit: o, add: s, remove: c, errors: l, setErrors: u, picking: d, pick: f, inputRef: p } = La({
		initial: () => Wf(e),
		blank: () => Uf(),
		pickFolder: Bf,
		describe: K
	}), [m, h] = (0, Z.useState)(/* @__PURE__ */ new Set()), g = X({
		queryKey: Jt,
		queryFn: ({ signal: e }) => wr(e)
	}, yi).data?.metadata_only === !0, [_, v] = (0, Z.useState)(!1), [y, b] = (0, Z.useState)(""), [x, S] = (0, Z.useState)({}), [C, ee] = (0, Z.useState)(null), w = (0, Z.useRef)(e.revision), T = (0, Z.useRef)(!1), E = Y();
	ta();
	let D = (e, t) => {
		a.forEach((n, r) => {
			n.library_id === a[e].library_id && o(r, t);
		});
	}, O = oa([...a.reduce((e, t) => e.has(t.library_id) ? e : e.set(t.library_id, t), /* @__PURE__ */ new Map()).values()], (e) => e.library_id), [te, ne] = (0, Z.useState)(null);
	(0, Z.useEffect)(() => {
		if (!te) return;
		let e = document.querySelector(`[data-library-key="${CSS.escape(te)}"] [data-library-head] input`);
		e?.scrollIntoView({ block: "center" }), e?.focus(), ne(null);
	}, [te]);
	let re = (e, t) => {
		let n = a.find((e) => e.library_id === t);
		if (n) {
			o(e, Vf(n));
			return;
		}
		let r = bi();
		o(e, {
			library_id: r,
			library: "",
			library_icon: "",
			library_color: "",
			library_policy: "auto",
			library_stages: ""
		}), ne(r);
	};
	(0, Z.useEffect)(() => {
		if (!C) return;
		let e = setTimeout(() => location.assign(C.url), Jd);
		return () => clearTimeout(e);
	}, [C]);
	let ie = (e) => {
		e.preventDefault();
		let t = a.findIndex((e) => !e.cost);
		if (t >= 0) {
			v(!0);
			let n = e.currentTarget;
			requestAnimationFrame(() => n.querySelector(`[data-media-read-policy="${t}"] button`)?.focus());
			return;
		}
		if (E.busy || T.current) return;
		b(""), T.current = !0;
		let n = e.nativeEvent.submitter?.value === "scan";
		If(n).then((e) => {
			T.current = !1, e && A(n);
		});
	}, k = (t) => e.media_sources?.find((e) => e.root_id === t.root_id && e.path === t.path), ae = (e) => {
		let t = e.transport === "smb" ? k(e) : void 0;
		if (!(t?.root_id && m.has(t.root_id))) return t?.smb_username || t?.smb_password_saved ? t : void 0;
	}, A = (n) => {
		E.run("save", (t) => W(Qe, {
			revision: w.current,
			media_dirs: a.map((e) => e.path),
			...e.media_sources ? { media_sources: a } : {},
			port: String(e.port),
			scan_now: n
		}, "POST", t), (e) => {
			w.current = e.revision, u([]), t(J("settings:shared.settingsSaved")), ee(e);
		}, (e) => {
			let t = Gf(e);
			u(t?.media_dirs ?? []), (!t || t.port) && b(t?.port || K(e));
		});
	}, oe = a.some((e) => Fa(e.location)), se = Qd(oe ? (e.mount_dependencies ?? []).filter((e) => !e.available) : [], n && oe && !C, "/api/configuration/mount-dependencies");
	return C ? /* @__PURE__ */ (0, $.jsx)(B, {
		guide: "media",
		title: J("settings:libraryFolders.title"),
		children: /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsxs)(z, {
			tone: "success",
			title: J("settings:shared.configSaved"),
			children: [
				J("settings:mediaLibraries.restartingRedirect"),
				/* @__PURE__ */ (0, $.jsx)(Kt, {
					href: C.url,
					size: "small",
					children: J("settings:mediaLibraries.goToCollection")
				}),
				J("shell:format.period")
			]
		}) })
	}) : /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "media",
		title: J("settings:libraryFolders.title"),
		onSubmit: ie,
		children: [/* @__PURE__ */ (0, $.jsxs)(H, { children: [
			/* @__PURE__ */ (0, $.jsx)(Of, {}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				role: "group",
				"aria-label": J("settings:libraryFolders.title"),
				className: "flex flex-col gap-4",
				children: O.map((e) => {
					let n = a.findIndex((t) => t.library_id === e.library_id), u = a.map((e, t) => ({
						row: e,
						index: t
					})).filter(({ row: t }) => t.library_id === e.library_id), m = e.library_policy, v = e.library || J("settings:mediaLibraries.untitled");
					return /* @__PURE__ */ (0, $.jsxs)("div", {
						"data-library-block": "",
						"data-library-key": e.library_id,
						className: or({
							variant: "raised",
							padding: "none",
							className: "flex flex-col p-2"
						}),
						"data-library": e.library_color ? e.library_id : void 0,
						children: [
							/* @__PURE__ */ (0, $.jsxs)("div", {
								"data-library-head": "",
								children: [
									/* @__PURE__ */ (0, $.jsx)(wf, {
										label: J("settings:mediaLibraries.iconLabel", { name: v }),
										value: e.library_icon,
										kind: e.transport === "smb" ? "smb" : e.location,
										onChange: (e) => D(n, { library_icon: e })
									}),
									/* @__PURE__ */ (0, $.jsx)(R, {
										className: "w-full",
										"aria-label": J("settings:mediaLibraries.nameLabel", { name: v }),
										maxLength: 80,
										placeholder: J("settings:mediaLibraries.namePlaceholder"),
										value: e.library,
										onChange: (e) => D(n, { library: e })
									}),
									/* @__PURE__ */ (0, $.jsx)(jf, {
										id: e.library_id,
										name: e.library,
										value: e.library_color,
										onChange: (e) => D(n, { library_color: e })
									}),
									/* @__PURE__ */ (0, $.jsx)(kf, {
										name: v,
										value: m,
										onChange: (t) => D(n, {
											library_policy: t,
											library_stages: t === "custom" ? e.library_stages || Ef.join(",") : ""
										})
									})
								]
							}),
							m === "custom" ? /* @__PURE__ */ (0, $.jsx)(Af, {
								name: v,
								value: Hf(e),
								previewsOff: g,
								onChange: (e) => D(n, { library_stages: Ef.filter((t) => e.includes(t)).join(",") })
							}) : null,
							/* @__PURE__ */ (0, $.jsxs)("div", {
								"data-library-folders": "",
								role: "group",
								"aria-label": J("settings:mediaLibraries.directoriesLabel", { name: v }),
								children: [u.map(({ row: n, index: s }) => {
									let m = ae(n);
									return /* @__PURE__ */ (0, $.jsxs)(Aa, {
										label: J("settings:mediaLibraries.directoryLabel", { index: s + 1 }),
										path: n.path,
										onPath: (e) => o(s, {
											path: e,
											transport: e.startsWith("smb://") ? "smb" : n.transport
										}),
										error: l[s],
										inputRef: p(s),
										picking: d === s,
										onPick: () => void f(s),
										onRemove: a.length > 1 ? () => c(s) : void 0,
										status: k(n) ? /* @__PURE__ */ (0, $.jsx)(Jf, { online: k(n)?.online }) : null,
										children: [/* @__PURE__ */ (0, $.jsxs)(ka, { children: [
											/* @__PURE__ */ (0, $.jsx)(Pa, {
												index: s,
												value: n.transport === "smb" ? "smb" : n.location,
												options: Rf,
												onChange: (e) => {
													let t = e === "smb";
													o(s, {
														transport: t ? "smb" : "filesystem",
														location: t ? "local" : e,
														cost: t || e === "local" ? "free" : "",
														path: t ? n.path.startsWith("smb://") ? n.path : "smb://" : n.path.startsWith("smb://") ? "" : n.path
													}), S((e) => {
														let t = { ...e };
														return delete t[s], t;
													});
												}
											}),
											/* @__PURE__ */ (0, $.jsx)(Ma, {
												index: s,
												cost: n.cost,
												onChange: (e) => o(s, { cost: e }),
												error: _ && !n.cost ? J("settings:mediaLibraries.readPolicyRequired") : void 0
											}),
											n.root_id && !k(n) ? /* @__PURE__ */ (0, $.jsx)(Oa, {
												label: J("settings:mediaLibraries.changeType"),
												className: "w-full @lg:w-auto @lg:flex-1",
												children: /* @__PURE__ */ (0, $.jsxs)(kn, {
													className: "w-full",
													"aria-label": J("settings:mediaLibraries.changeTypeLabel", { index: s + 1 }),
													placeholder: J("settings:mediaLibraries.changeTypePlaceholder"),
													selectedKey: n.change_mode || null,
													onSelectionChange: (e) => {
														e === "add" ? o(s, {
															root_id: void 0,
															root: "",
															change_mode: ""
														}) : o(s, { change_mode: "relocate" });
													},
													children: [/* @__PURE__ */ (0, $.jsx)(jn, {
														id: "relocate",
														glyph: "folder-sync",
														children: J("settings:mediaLibraries.relocate")
													}), /* @__PURE__ */ (0, $.jsx)(jn, {
														id: "add",
														glyph: "plus",
														children: J("settings:mediaLibraries.addAnother")
													})]
												})
											}) : null,
											O.length > 1 ? /* @__PURE__ */ (0, $.jsx)(Oa, {
												label: J("settings:mediaLibraries.moveTo"),
												className: "w-full @lg:w-48",
												children: /* @__PURE__ */ (0, $.jsxs)(kn, {
													className: "w-full",
													"aria-label": J("settings:mediaLibraries.moveToLabel", { index: s + 1 }),
													selectedKey: n.library_id,
													renderValue: /* @__PURE__ */ (0, $.jsxs)("span", {
														className: "flex min-w-0 items-center gap-2",
														children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: zf(e) }), /* @__PURE__ */ (0, $.jsx)("span", {
															className: "truncate",
															children: v
														})]
													}),
													onSelectionChange: (e) => {
														e && re(s, String(e));
													},
													children: [O.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
														id: e.library_id,
														textValue: e.library || J("settings:mediaLibraries.untitled"),
														children: /* @__PURE__ */ (0, $.jsxs)("span", {
															className: "flex min-w-0 items-center gap-2",
															children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: zf(e) }), /* @__PURE__ */ (0, $.jsx)("span", {
																className: "truncate",
																children: e.library || J("settings:mediaLibraries.untitled")
															})]
														})
													}, e.library_id)), u.length > 1 ? /* @__PURE__ */ (0, $.jsx)(jn, {
														id: "new",
														textValue: J("settings:mediaLibraries.newLibrary"),
														children: /* @__PURE__ */ (0, $.jsxs)("span", {
															className: "flex min-w-0 items-center gap-2",
															children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: "plus" }), /* @__PURE__ */ (0, $.jsx)("span", { children: J("settings:mediaLibraries.newLibrary") })]
														})
													}) : null]
												})
											}) : null
										] }), n.transport === "smb" ? /* @__PURE__ */ (0, $.jsxs)("div", {
											className: "flex w-full flex-col gap-2",
											children: [
												/* @__PURE__ */ (0, $.jsxs)(ka, { children: [/* @__PURE__ */ (0, $.jsx)(Oa, {
													label: J("settings:smbShare.account"),
													className: "w-full @lg:flex-1",
													children: /* @__PURE__ */ (0, $.jsx)(R, {
														"aria-label": J("settings:smbShare.accountLabel", { index: s + 1 }),
														value: n.smb_username || "",
														autoComplete: "off",
														onChange: (e) => o(s, { smb_username: e })
													})
												}), /* @__PURE__ */ (0, $.jsx)(Oa, {
													label: J("settings:smbShare.password"),
													className: "w-full @lg:flex-1",
													children: /* @__PURE__ */ (0, $.jsx)(R, {
														"aria-label": J("settings:smbShare.passwordLabel", { index: s + 1 }),
														type: "password",
														value: n.smb_password || "",
														autoComplete: "new-password",
														placeholder: m?.smb_password_saved ? J("settings:smbShare.keepPassword") : "",
														onChange: (e) => o(s, { smb_password: e })
													})
												})] }),
												m?.root_id ? /* @__PURE__ */ (0, $.jsx)(N, {
													className: "self-start",
													variant: "secondary",
													size: "small",
													onClick: () => void pr({
														title: J("settings:smbShare.removeAccount"),
														body: m.path,
														confirmLabel: J("settings:smbShare.removeAccount"),
														danger: !0,
														onConfirm: async () => {
															await W("/api/configuration/smb/remove-login", {
																root_id: m.root_id,
																path: m.path,
																revision: w.current
															}), h((e) => new Set(e).add(m.root_id)), n.smb_username === m.smb_username && o(s, { smb_username: "" }), yi.invalidateQueries({ queryKey: Xe }), t(J("settings:smbShare.loginRemoved"));
														}
													}),
													children: J("settings:smbShare.removeAccount")
												}) : null,
												/* @__PURE__ */ (0, $.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-3",
													children: [/* @__PURE__ */ (0, $.jsx)(Un, {
														"data-smb-encryption": "",
														isSelected: n.smb_encrypt || !1,
														onChange: (e) => o(s, { smb_encrypt: e }),
														children: J("settings:smbShare.requireEncryption")
													}), /* @__PURE__ */ (0, $.jsx)(N, {
														className: "ml-auto",
														variant: "secondary",
														...G(E.busy === `smb-${s}`),
														onClick: () => void E.run(`smb-${s}`, (e) => W("/api/configuration/smb/test", n, "POST", e), (e) => {
															let t = J("settings:smbShare.readable");
															S((n) => ({
																...n,
																[s]: {
																	message: t,
																	directories: e.directories
																}
															})), r(t);
														}, (e) => {
															let t = K(e);
															S((e) => ({
																...e,
																[s]: {
																	message: t,
																	directories: []
																}
															})), i(J("settings:connectionCheck.action", { service: "SMB" }), t);
														}),
														children: J("settings:smbShare.testConnection")
													})]
												}),
												x[s] ? /* @__PURE__ */ (0, $.jsx)(L, { children: x[s].message }) : null,
												x[s]?.directories.length ? /* @__PURE__ */ (0, $.jsx)(kn, {
													"aria-label": J("settings:smbShare.subdirectoryLabel", { index: s + 1 }),
													placeholder: J("settings:smbShare.openSubdirectory"),
													selectedKey: null,
													onSelectionChange: (e) => {
														e && (o(s, { path: n.path.replace(/\/$/, "") + "/" + encodeURIComponent(String(e)) }), S((e) => ({
															...e,
															[s]: {
																message: J("settings:smbShare.testSubdirectory"),
																directories: []
															}
														})));
													},
													children: x[s].directories.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
														id: e,
														glyph: "folder-open",
														children: e
													}, e))
												}) : null,
												/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:smbShare.help") })
											]
										}) : null]
									}, s);
								}), /* @__PURE__ */ (0, $.jsx)("div", {
									className: "flex",
									children: /* @__PURE__ */ (0, $.jsx)(N, {
										variant: "secondary",
										"aria-label": J("settings:mediaLibraries.addDirectoryLabel", { name: v }),
										onClick: () => {
											s(), o(a.length, {
												...Vf(e),
												location: e.location,
												cost: e.cost
											});
										},
										children: J("settings:mediaLibraries.addDirectory")
									})
								})]
							})
						]
					}, e.library_id);
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(N, {
				variant: "secondary",
				className: "self-start",
				onClick: s,
				children: J("settings:mediaLibraries.addLibrary")
			}),
			/* @__PURE__ */ (0, $.jsx)(L, { children: Bt }),
			oe ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Na, {}), /* @__PURE__ */ (0, $.jsx)(Zd, {})] }) : null,
			se.map((e) => /* @__PURE__ */ (0, $.jsxs)(L, { children: [
				J("settings:mediaLibraries.dependencyMissingName", { name: e.name }),
				J("shell:format.sentenceGap"),
				/* @__PURE__ */ (0, $.jsxs)(At, {
					href: e.download_url,
					children: [
						J("settings:shared.download"),
						" ",
						e.name
					]
				})
			] }, e.name)),
			y ? /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "error",
				title: J("settings:shared.notSaved"),
				children: y
			}) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(I, {
			status: J("settings:libraryFolders.restartNotice"),
			children: [/* @__PURE__ */ (0, $.jsx)(N, {
				type: "submit",
				...G(E.busy === "save"),
				children: J("settings:shared.saveSettings")
			}), /* @__PURE__ */ (0, $.jsx)(N, {
				type: "submit",
				value: "scan",
				variant: "secondary",
				disabled: !!E.busy,
				children: J("settings:mediaLibraries.saveAndScan")
			})]
		})]
	});
}
function Jf({ online: e }) {
	return /* @__PURE__ */ (0, $.jsx)(ya, { online: e });
}
function Yf({ data: e }) {
	let t = e.media_sources, n = Y(), { checked: r, checkFailed: i } = va();
	return t ? /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "mounts",
		title: J("settings:mountStatus.title"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(Pt, { children: t.map((e, t) => /* @__PURE__ */ (0, $.jsxs)(F, {
				term: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: Ia(e.location) }), Lf(e.location)] }),
				children: [e.path || J("settings:mountStatus.notConfigured"), /* @__PURE__ */ (0, $.jsx)(Jf, { online: e.online })]
			}, t)) }),
			n.error ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: n.error })
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
				variant: "secondary",
				onClick: () => void n.run("refresh", (e) => xr(e), (e) => {
					yi.setQueryData(Xe, e), !e.section_errors?.media_sources && e.media_sources ? r(J("settings:mountStatus.refreshed")) : i(J("settings:mountStatus.refresh"), e.section_errors?.media_sources?.message || J("settings:shared.notFound"));
				}, (e) => {
					let t = K(e);
					n.setError(t), i(J("settings:mountStatus.refresh"), t);
				}),
				...G(n.busy === "refresh"),
				children: J("settings:mountStatus.refresh")
			}) })
		]
	}) : null;
}
// src/react/settings/password-pair.tsx
function Xf({ label: e, password: t, confirmation: n, onPassword: r, onConfirmation: i, disabled: a = !1, passwordError: o, passwordHint: s, confirmationError: c, confirmationInvalid: l = !1 }) {
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(R, {
		id: "access-password",
		type: "password",
		label: e,
		autoComplete: "new-password",
		maxLength: 256,
		value: t,
		onChange: r,
		isDisabled: a,
		isRequired: !a,
		validationBehavior: "aria",
		isInvalid: !a && !!o,
		hint: a ? s : o || s
	}), /* @__PURE__ */ (0, $.jsx)(R, {
		id: "access-confirm",
		type: "password",
		label: J("settings:accessPassword.confirm"),
		autoComplete: "new-password",
		maxLength: 256,
		value: n,
		onChange: i,
		isDisabled: a,
		isRequired: !a,
		validationBehavior: "aria",
		isInvalid: !a && (!!c || l),
		hint: a ? void 0 : c
	})] });
}
// src/react/settings/access-settings.tsx
var Zf = {
	legacy: J("settings:accessPassword.legacyHelp"),
	locked: J("settings:accessPassword.lockedHelp"),
	password: J("settings:accessPassword.passwordHelp")
};
function Qf({ initial: e, receipt: t, onSaved: n }) {
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(""), [s, c] = (0, Z.useState)(""), [l, u] = (0, Z.useState)(""), [d, f] = (0, Z.useState)(!1), [p, m] = (0, Z.useState)({}), h = (0, Z.useRef)(null), g = Y(), _ = (e) => {
		e.preventDefault();
		let p = {};
		r.mode === "password" && !a && (p.current_password = J("settings:accessPassword.enterCurrent")), d || ((s.length < 8 || s.length > 256) && (p.password = J("settings:accessPassword.lengthError")), s !== l && (p.confirmation = J("settings:accessPassword.mismatch"))), m(p), Object.keys(p).length ? requestAnimationFrame(() => h.current?.querySelector("input[aria-invalid=\"true\"]")?.focus()) : g.run("save", (e) => W("/api/configuration/access", {
			revision: r.revision,
			action: d ? "disable" : "set",
			confirm_disable: d,
			current_password: a,
			password: d ? "" : s,
			confirmation: d ? "" : l
		}, "POST", e), (e) => {
			i(e), o(""), c(""), u(""), f(!1), m({}), n?.(e), t(e.mode === "open" ? J("settings:accessPassword.turnedOff") : J("settings:shared.settingsSaved"));
		}, (e) => {
			let t = e instanceof Ke ? e.body : null, n = ar(t) || ar(t?.detail);
			n ? m(n) : g.setError(K(e));
		});
	}, v = Zf[r.mode], y = r.mode !== "locked";
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "access",
		title: J("settings:accessPassword.title"),
		onSubmit: _,
		children: [/* @__PURE__ */ (0, $.jsx)("div", {
			ref: h,
			children: /* @__PURE__ */ (0, $.jsxs)(H, { children: [
				v ? /* @__PURE__ */ (0, $.jsx)(L, { children: v }) : null,
				r.mode === "open" ? /* @__PURE__ */ (0, $.jsx)(z, {
					tone: "warning",
					title: J("settings:accessPassword.notSet"),
					children: J("settings:accessPassword.openWarning")
				}) : null,
				r.mode === "password" || r.mode === "legacy" ? /* @__PURE__ */ (0, $.jsx)(ct, {
					isSelected: d,
					onChange: f,
					children: J("settings:accessPassword.turnOff")
				}) : null,
				r.mode === "password" ? /* @__PURE__ */ (0, $.jsx)(R, {
					id: "access-current",
					type: "password",
					label: J("settings:accessPassword.current"),
					autoComplete: "current-password",
					maxLength: 256,
					value: a,
					onChange: o,
					isRequired: !0,
					validationBehavior: "aria",
					isInvalid: !!p.current_password,
					hint: p.current_password || J("settings:accessPassword.currentHelp")
				}) : null,
				y && !d ? /* @__PURE__ */ (0, $.jsx)(Xf, {
					label: r.mode === "password" ? J("settings:accessPassword.new") : J("settings:accessPassword.set"),
					password: s,
					confirmation: l,
					onPassword: c,
					onConfirmation: u,
					passwordError: p.password,
					confirmationError: p.confirmation,
					passwordHint: J("settings:accessPassword.newHelp")
				}) : null,
				d ? /* @__PURE__ */ (0, $.jsx)(z, {
					tone: "warning",
					title: J("settings:accessPassword.scope"),
					children: J("settings:accessPassword.disableWarning")
				}) : null,
				g.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: g.error }) : null
			] })
		}), y ? /* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
			type: "submit",
			...G(g.busy === "save"),
			children: J("settings:shared.saveSettings")
		}) }) : null]
	});
}
// src/react/settings/api-token-settings.tsx
var $f = "/api/configuration/access/token/rotate";
function ep(e, t) {
	let n = J("settings:accessToken.scriptsInvalidated"), r = J(e === "legacy" ? "settings:accessToken.rotateEffectLegacy" : e === "open" ? "settings:accessToken.rotateEffectOpen" : "settings:accessToken.rotateEffectPassword", { scripts: n });
	return t ? J("settings:accessToken.rotateEffectPaired", { sentence: r }) : r;
}
function tp({ initial: e, mode: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(null), s = Y(), c = ca();
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		title: J("settings:accessToken.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(H, { children: [
			/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:accessToken.help") }),
			a ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-end gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)(R, {
							className: "min-w-0 flex-1",
							label: J("settings:accessToken.newToken"),
							value: a.token,
							isReadOnly: !0,
							autoComplete: "off"
						}), /* @__PURE__ */ (0, $.jsx)(N, {
							variant: "secondary",
							"aria-label": J("settings:accessToken.copyNew"),
							onClick: () => void s.run("copy", () => ga(a.token), () => n(J("settings:accessToken.copied"))),
							children: J("settings:accessToken.copy")
						})]
					}),
					s.error ? /* @__PURE__ */ (0, $.jsx)(L, {
						role: "status",
						children: J("settings:accessToken.copyFailed")
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(z, {
						tone: "info",
						title: J("settings:accessToken.shownOnce"),
						children: J("settings:accessToken.shownOnceHelp")
					})
				]
			}) : null,
			a?.relogin ? /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "warning",
				title: J("settings:accessToken.reloginTitle"),
				children: J("settings:accessToken.reloginHelp")
			}) : null,
			r.rotatable ? null : /* @__PURE__ */ (0, $.jsx)(L, { children: r.reason })
		] }), r.rotatable ? /* @__PURE__ */ (0, $.jsx)(I, {
			status: J("settings:accessToken.immediate"),
			children: /* @__PURE__ */ (0, $.jsx)(N, {
				variant: "secondary",
				onClick: () => void pr({
					title: J("settings:accessToken.rotateTitle"),
					body: ep(t, r.paired),
					confirmLabel: J("settings:accessToken.rotate"),
					onConfirm: async () => {
						let e = await W($f, {});
						i(e), o(e), e.mode === "legacy" && c.invalidateQueries({ queryKey: ["access-sessions"] }), n(e.signed_out ? J("settings:accessToken.rotatedSignedOut", { count: e.signed_out }) : J("settings:accessToken.rotated"));
					}
				}),
				children: J("settings:accessToken.rotate")
			})
		}) : null]
	});
}
// src/react/settings/certificate-trust.tsx
function np({ rows: e, label: t }) {
	let n = e.length + 8, r = e.flatMap((e, t) => [...e].flatMap((e, n) => e === "1" ? [`M${n + 4} ${t + 4}h1v1h-1z`] : [])).join("");
	return /* @__PURE__ */ (0, $.jsx)("svg", {
		role: "img",
		"aria-label": t,
		viewBox: `0 0 ${n} ${n}`,
		shapeRendering: "crispEdges",
		className: "size-40 shrink-0 rounded-lg bg-white text-black",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			d: r,
			fill: "currentColor"
		})
	});
}
var rp = [
	[J("settings:certificateTrust.iosDevices"), J("settings:certificateTrust.iosSteps")],
	["Android", J("settings:certificateTrust.androidSteps")],
	[J("settings:certificateTrust.computer"), J("settings:certificateTrust.computerSteps")]
];
function ip({ initial: e }) {
	let t = Math.max(60, e.expires_in - 60) * 1e3, n = X({
		queryKey: ["ca-certificate"],
		initialData: e,
		queryFn: ({ signal: e }) => U("/api/configuration/certificate", e),
		staleTime: t,
		refetchInterval: t,
		refetchOnMount: !0,
		refetchOnWindowFocus: !0
	}), r = n.data, i = n.isError, a = r.fingerprint.split(":"), o = [
		0,
		8,
		16,
		24
	].map((e) => a.slice(e, e + 8).join(":"));
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		title: J("settings:certificateTrust.title"),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(H, { children: [/* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:certificateTrust.help") }), /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-wrap items-start gap-4",
				children: [i ? /* @__PURE__ */ (0, $.jsx)(z, {
					tone: "error",
					title: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": "settings.certificateTrust.qrRefreshFailed",
						children: J("settings:certificateTrust.qrRefreshFailed")
					}),
					action: /* @__PURE__ */ (0, $.jsx)(N, {
						size: "small",
						variant: "secondary",
						disabled: n.isFetching,
						onClick: () => void n.refetch(),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": "settings.certificateTrust.qrRetry",
							children: J("settings:certificateTrust.qrRetry")
						})
					}),
					children: K(n.error)
				}) : n.isStale ? /* @__PURE__ */ (0, $.jsx)(L, {
					role: "status",
					children: J("settings:certificateTrust.qrRefreshing")
				}) : /* @__PURE__ */ (0, $.jsx)(np, {
					rows: r.qr,
					label: J("settings:certificateTrust.qrLabel")
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-1 basis-64 flex-col gap-2",
					children: [/* @__PURE__ */ (0, $.jsxs)(Pt, { children: [/* @__PURE__ */ (0, $.jsx)(F, {
						term: J("settings:certificateTrust.fingerprint"),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							className: "flex max-w-sm flex-wrap justify-end gap-x-2 font-mono text-caption-1-regular",
							children: o.map((e, t) => /* @__PURE__ */ (0, $.jsx)("span", {
								className: "whitespace-nowrap",
								children: e
							}, t))
						})
					}), /* @__PURE__ */ (0, $.jsx)(F, {
						term: J("settings:certificateTrust.validUntil"),
						children: r.not_after
					})] }), !i && !n.isStale ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:certificateTrust.qrHelp") }) : null]
				})]
			})] }),
			/* @__PURE__ */ (0, $.jsx)(hn, { children: rp.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(V, {
				label: e,
				description: t
			}, e)) }),
			/* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:certificateTrust.verifyHelp") })
			}),
			/* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(qe, {
				href: r.download,
				download: "peach-local-ca.crt",
				leadingIcon: ma,
				children: J("settings:certificateTrust.download")
			}) })
		]
	});
}
// src/react/settings/device-sessions.tsx
var ap = "/api/configuration/access/sessions", op = (e) => e.device || J("settings:deviceSessions.unknownBrowser"), sp = {
	glyph: zt,
	brand: "apple"
}, cp = {
	glyph: ii,
	brand: "android"
}, lp = {
	iPhone: {
		platform: sp,
		terminal: $n
	},
	iPad: {
		platform: sp,
		terminal: Ot
	},
	Android: {
		platform: cp,
		terminal: $n
	},
	"Android tablet": {
		platform: cp,
		terminal: Ot,
		label: () => J("settings:deviceSessions.androidTablet")
	},
	ChromeOS: {
		platform: { browser: "chrome" },
		terminal: _a
	},
	Windows: {
		platform: {
			glyph: Xn,
			brand: "windows"
		},
		terminal: _a
	},
	macOS: {
		platform: sp,
		terminal: _a
	},
	Linux: { terminal: _a }
}, up = "inline size-4 -mt-0.5 mr-1 align-middle";
function dp({ platform: e }) {
	if ("browser" in e) return /* @__PURE__ */ (0, $.jsx)(ba, {
		name: e.browser,
		className: up
	});
	let { glyph: t, brand: n } = e;
	return /* @__PURE__ */ (0, $.jsx)(t, {
		"aria-hidden": !0,
		"data-platform-mark": n,
		className: up
	});
}
function fp({ row: e }) {
	if (!e.device) return op(e);
	let t = e.device.split(" · "), n = lp[t.at(-1) ?? ""] ? t.pop() : "", r = t.join(" · "), i = n ? lp[n].platform : void 0;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		r ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [Sa(r) ? /* @__PURE__ */ (0, $.jsx)(ba, {
			name: r,
			className: up
		}) : null, r] }) : null,
		r && n ? " · " : null,
		n ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [i ? /* @__PURE__ */ (0, $.jsx)(dp, { platform: i }) : null, lp[n].label?.() ?? n] }) : null
	] });
}
function pp({ row: e }) {
	let t = lp[e.device.split(" · ").at(-1) ?? ""]?.terminal ?? vr;
	return /* @__PURE__ */ (0, $.jsx)(t, {
		"aria-hidden": !0,
		className: "size-5 shrink-0 text-foreground-icon-secondary"
	});
}
function mp({ row: e, children: t }) {
	return /* @__PURE__ */ (0, $.jsx)(wa, {
		icon: /* @__PURE__ */ (0, $.jsx)(pp, { row: e }),
		label: /* @__PURE__ */ (0, $.jsx)(fp, { row: e }),
		description: _p(e),
		children: t
	});
}
function hp(e, t = Date.now() / 1e3) {
	let n = Math.max(0, t - e);
	return n < 60 ? J("settings:deviceSessions.justNow") : n < 3600 ? J("settings:deviceSessions.minutesAgo", { count: Math.floor(n / 60) }) : n < 86400 ? J("settings:deviceSessions.hoursAgo", { count: Math.floor(n / 3600) }) : n < 2592e3 ? J("settings:deviceSessions.daysAgo", { count: Math.floor(n / 86400) }) : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(Xr);
}
function gp(e) {
	return e.network === "loopback" ? J("settings:deviceSessions.loopback") : e.network ? e.remote ? J("settings:deviceSessions.viaRemoteAccess", { network: e.network }) : e.network : "";
}
var _p = (e) => [J("settings:deviceSessions.lastActive", { time: hp(e.last_seen) }), gp(e)].filter(Boolean).join(" · ");
function vp({ revision: e, receipt: t }) {
	let n = X({
		queryKey: ["access-sessions", e],
		refetchOnMount: "always",
		queryFn: ({ signal: e }) => U(ap, e)
	});
	return n.error ? /* @__PURE__ */ (0, $.jsx)(B, {
		title: J("settings:signedInDevices.title"),
		children: /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(dn, {
			titleKey: "settings:deviceSessions.loadFailed",
			query: n
		}) })
	}) : n.isFetching || !n.data ? /* @__PURE__ */ (0, $.jsx)(Cn, {
		label: J("settings:deviceSessions.loading"),
		html: yr
	}) : /* @__PURE__ */ (0, $.jsx)(yp, {
		initial: n.data,
		receipt: t
	});
}
function yp({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e);
	(0, Z.useEffect)(() => r(e), [e]);
	let i = n.sessions.filter((e) => !e.current);
	(0, Z.useEffect)(() => {
		Si("devices", {
			rows: Math.min(n.sessions.length, 8),
			manageable: n.manageable && i.length > 0
		});
	}, [n, i.length]);
	let a = (e) => void pr({
		title: J("settings:deviceSessions.revokeTitle"),
		body: J("settings:deviceSessions.revokeBody", {
			device: op(e),
			details: _p(e)
		}),
		confirmLabel: J("settings:deviceSessions.revokeConfirm"),
		onConfirm: async () => {
			r(await W(`${ap}/revoke`, {
				revision: n.revision,
				id: e.id
			})), t(J("settings:deviceSessions.revoked"));
		}
	});
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		title: J("settings:signedInDevices.title"),
		children: [
			n.sessions.length ? /* @__PURE__ */ (0, $.jsx)(hn, { children: n.sessions.map((e) => /* @__PURE__ */ (0, $.jsx)(mp, {
				row: e,
				children: e.current ? /* @__PURE__ */ (0, $.jsx)(lt, {
					color: "blue",
					variant: "caption",
					children: J("settings:deviceSessions.thisDevice")
				}) : n.manageable ? /* @__PURE__ */ (0, $.jsx)(N, {
					size: "small",
					variant: "secondary",
					"aria-label": J("settings:deviceSessions.revokeDevice", { device: op(e) }),
					onClick: () => a(e),
					children: J("settings:deviceSessions.revoke")
				}) : null
			}, e.id)) }) : /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:deviceSessions.empty") }) }),
			!n.manageable && i.length ? /* @__PURE__ */ (0, $.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:deviceSessions.serverOnly") })
			}) : null,
			n.manageable && i.length ? /* @__PURE__ */ (0, $.jsx)(I, {
				status: J("settings:signedInDevices.passwordChangeNotice"),
				children: /* @__PURE__ */ (0, $.jsx)(N, {
					variant: "secondary",
					onClick: () => void pr({
						title: J("settings:deviceSessions.revokeOthersTitle"),
						body: J("settings:deviceSessions.revokeOthersBody", { count: i.length }),
						confirmLabel: J("settings:deviceSessions.revokeConfirm"),
						onConfirm: async () => {
							let e = await W(`${ap}/revoke`, {
								revision: n.revision,
								scope: "others"
							});
							r(e), t(J("settings:deviceSessions.revokedCount", { count: e.removed }));
						}
					}),
					children: J("settings:signedInDevices.revokeOthers")
				})
			}) : null
		]
	});
}
// src/react/settings/port-settings.tsx
var bp = [{
	value: "0.0.0.0",
	label: J("settings:accessAddress.lanDevices")
}, {
	value: "127.0.0.1",
	label: J("settings:accessAddress.thisComputerOnly")
}], xp = (e) => /^\d+$/.test(e.trim()) && Number(e) >= 1 && Number(e) <= 65535 ? "" : q("errors.onboarding.portInvalid", ""), Sp = (e) => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(e.trim()) ? "" : q("errors.onboarding.mdnsNameInvalid", "");
function Cp({ data: e, receipt: t }) {
	let n = e.network, r = n ? n.editable : e.editable && e.port_editable !== !1, [i, a] = (0, Z.useState)(n?.host ?? "127.0.0.1"), [o, s] = (0, Z.useState)(n?.mdns_name ?? "peach"), [c, l] = (0, Z.useState)(String(e.port)), u = ml(), d = u.errors, [f, p] = (0, Z.useState)(null), m = Y();
	return (0, Z.useEffect)(() => {
		if (!f) return;
		let e = setTimeout(() => location.assign(f.url), Jd);
		return () => clearTimeout(e);
	}, [f]), f ? /* @__PURE__ */ (0, $.jsx)(B, {
		guide: "port",
		title: J("settings:accessUrls.title"),
		children: /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsxs)(z, {
			tone: "success",
			title: J("settings:shared.configSaved"),
			children: [J("settings:accessAddress.restarting"), /* @__PURE__ */ (0, $.jsx)(Kt, {
				href: f.url,
				size: "small",
				children: J("settings:accessAddress.backToNetwork")
			})]
		}) })
	}) : /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "port",
		title: J("settings:accessUrls.title"),
		onSubmit: r ? (r) => {
			r.preventDefault();
			let a = r.currentTarget;
			u.check(a, {
				port: xp(c),
				mdns_name: n?.editable && i === "0.0.0.0" ? Sp(o) : ""
			}) && m.run("save", (t) => W(Qe, {
				revision: e.revision,
				media_dirs: e.media_dirs,
				...e.media_sources ? { media_sources: e.media_sources } : {},
				port: c,
				scan_now: !1,
				...n?.editable ? {
					host: i,
					...i === "0.0.0.0" ? { mdns_name: o } : {}
				} : {}
			}, "POST", t), (e) => {
				p({ url: new URL("/settings/network", e.url).href }), t(J("settings:shared.settingsSaved"));
			}, (e) => {
				let t = e instanceof Ke && e.status === 400 ? ar(e.body) : null;
				t && (t.port || t.host || t.mdns_name) ? u.check(a, t) : m.setError(K(e));
			});
		} : void 0,
		children: [/* @__PURE__ */ (0, $.jsxs)(H, { children: [
			n ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(wp, {
				label: J("settings:accessAddress.localUrl"),
				value: n.local_url,
				receipt: t
			}), n.lan_url || n.ip_url ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
				/* @__PURE__ */ (0, $.jsx)(wp, {
					label: J("settings:accessAddress.phoneUrl"),
					value: n.lan_url || n.ip_url,
					receipt: t
				}),
				n.lan_url && n.ip_url ? /* @__PURE__ */ (0, $.jsx)(wp, {
					label: J("settings:accessAddress.alternateIp"),
					value: n.ip_url,
					receipt: t
				}) : null,
				/* @__PURE__ */ (0, $.jsxs)(L, { children: [J("settings:accessAddress.sameWifi"), n.ip_url && n.lan_url ? J("settings:accessAddress.tryIp") : ""] })
			] }) : /* @__PURE__ */ (0, $.jsx)(L, { children: n.scope === "local" ? J("settings:accessAddress.localOnly") : J("settings:accessAddress.lanUnavailable") })] }) : null,
			r ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [n?.editable ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(pt, {
				id: "configHost",
				label: J("settings:accessAddress.whoCanConnect"),
				value: i,
				onChange: a,
				options: bp,
				isDisabled: !!m.busy,
				isInvalid: !!d.host,
				errorMessage: d.host
			}), i === "0.0.0.0" ? /* @__PURE__ */ (0, $.jsx)(mt, {
				id: "configMdnsName",
				"data-settings-field": "mdns_name",
				label: J("settings:accessUrls.lanUrl"),
				value: o,
				onChange: (e) => {
					s(e), u.update("mdns_name");
				},
				onBlur: () => u.update("mdns_name", Sp(o)),
				prefix: n.local_url.startsWith("https:") ? "https://" : "http://",
				suffix: ".local",
				autoComplete: "off",
				spellCheck: "false",
				maxLength: 63,
				isDisabled: !!m.busy,
				validationBehavior: "aria",
				isInvalid: !!d.mdns_name,
				hint: d.mdns_name || void 0
			}) : null] }) : null, /* @__PURE__ */ (0, $.jsx)(mt, {
				id: "configPort",
				"data-settings-field": "port",
				label: J("settings:accessUrls.port"),
				prefix: "localhost:",
				inputMode: "numeric",
				value: c,
				onChange: (e) => {
					l(e), u.update("port");
				},
				onBlur: () => u.update("port", xp(c)),
				isDisabled: !!m.busy,
				validationBehavior: "aria",
				isInvalid: !!d.port,
				hint: d.port
			})] }) : /* @__PURE__ */ (0, $.jsx)(L, { children: e.notice || J("settings:accessAddress.managedByStartup") }),
			n?.editable && i === "0.0.0.0" && n.scope === "local" ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("settings:accessAddress.phoneUrlAfterRestart") }) : null,
			m.error ? /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "error",
				title: J("settings:shared.notSaved"),
				children: m.error
			}) : null
		] }), r ? /* @__PURE__ */ (0, $.jsx)(I, {
			status: J("settings:accessUrls.restartNotice"),
			children: /* @__PURE__ */ (0, $.jsx)(N, {
				type: "submit",
				...G(m.busy === "save"),
				children: J("settings:shared.saveSettings")
			})
		}) : null]
	});
}
function wp({ label: e, value: t, receipt: n }) {
	let r = Y();
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-wrap items-end gap-2",
			children: [/* @__PURE__ */ (0, $.jsx)(R, {
				className: "min-w-0 flex-1",
				label: e,
				value: t,
				isReadOnly: !0,
				autoComplete: "off"
			}), /* @__PURE__ */ (0, $.jsx)(N, {
				variant: "secondary",
				"aria-label": J("settings:accessAddress.copyLabel", { label: e }),
				onClick: () => void r.run("copy", () => ga(t), () => n(J("settings:accessAddress.copied"))),
				children: J("settings:accessAddress.copyUrl")
			})]
		}), r.error ? /* @__PURE__ */ (0, $.jsx)(L, {
			role: "status",
			children: J("settings:accessAddress.copyFailed")
		}) : null]
	});
}
// src/react/settings/peach-proxy-fields.tsx
var Tp = [
	[
		"environment",
		J("settings:peachProxy.environment"),
		"monitor"
	],
	[
		"direct",
		J("settings:cloudProxy.direct"),
		"globe"
	],
	[
		"proxy",
		J("settings:shared.custom"),
		"settings"
	]
], Ep = [
	Tp[0],
	Tp[1],
	[
		"peach",
		J("settings:peachProxy.usePeachProxy"),
		"settings"
	]
];
function Dp({ mode: e, onChange: t, labelledBy: n, website: r = !1 }) {
	return /* @__PURE__ */ (0, $.jsx)(kn, {
		"aria-label": n ? void 0 : J(r ? "settings:peachProxy.website" : "settings:peachProxy.mode"),
		"aria-labelledby": n,
		selectedKey: e,
		onSelectionChange: (e) => {
			e !== null && t(String(e));
		},
		children: (r ? Ep : Tp).map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(jn, {
			id: e,
			glyph: n,
			children: t
		}, e))
	});
}
function Op({ id: e, value: t, onChange: n, saved: r = !1, required: i, error: a, onBlur: o }) {
	return /* @__PURE__ */ (0, $.jsx)(R, {
		id: e,
		type: "password",
		label: J("settings:peachProxy.url"),
		autoComplete: "off",
		spellCheck: "false",
		"data-settings-field": e,
		value: t,
		onChange: n,
		onBlur: o,
		placeholder: r ? J("settings:peachProxy.savedPlaceholder") : "http://127.0.0.1:7890",
		validationBehavior: "aria",
		isRequired: i,
		isInvalid: !!a,
		hint: a
	});
}
// src/react/settings/tunnel-settings.tsx
var kp = 2e3, Ap = 3e5, jp = [["quick", J("settings:cloudflareTunnel.quick")], ["named", J("settings:cloudflareTunnel.named")]], Mp = {
	quick: J("settings:remoteAccess.quickHelp"),
	named: J("settings:remoteAccess.namedHelp")
};
function Np(e, t = !1) {
	if (!e.trim() && !t) return "";
	let n = e.trim().replace(/\.+$/, "").replace(/^https?:\/\//i, "").replace(/\/+$/, "").replace(/\.+$/, "");
	return n ? n.length > 253 || !/^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)+$/i.test(n) ? q("errors.tunnel.invalidHostname", "", { value: e }) : "" : q("errors.tunnel.hostnameRequired", "");
}
function Pp({ revision: e, initial: t, receipt: n, blocked: r = !1 }) {
	let [i, a] = (0, Z.useState)(t);
	(0, Z.useEffect)(() => {
		r && a((e) => e.state === "stopped" ? e : {
			...e,
			enabled: !1,
			state: "stopped",
			url: ""
		});
	}, [r]);
	let [o, s] = (0, Z.useState)(e), [c, l] = (0, Z.useState)(t.mode), [u, d] = (0, Z.useState)(t.hostname), [f, p] = (0, Z.useState)(""), m = ml(), h = m.errors, g = Y(), _ = i.state === "starting" || i.state === "running", v = i.named_available && c === "named";
	(0, Z.useEffect)(() => {
		if (i.state !== "starting") return;
		let e = new AbortController();
		return hi({
			signal: e.signal,
			everyMs: kp,
			limitMs: Ap,
			read: (e) => xr(e),
			apply: (e) => {
				e.tunnel && (yi.setQueryData(Xe, e), a(e.tunnel), s(e.revision));
			},
			done: (e) => !!e.tunnel && e.tunnel.state !== "starting"
		}), () => e.abort();
	}, [i.state]);
	let y = (e, t, n, r) => {
		m.check(e, {
			hostname: v && !_ ? Np(u, n && !i.hostname) : "",
			token: v && n && !_ && !i.token_set && !f.trim() ? q("errors.tunnel.tokenRequired", "") : ""
		}) && g.run(t, (e) => W("/api/configuration/tunnel", {
			revision: o,
			enabled: n,
			mode: c,
			hostname: u,
			token: f
		}, "POST", e), (e) => {
			a(e), s(e.revision), l(e.mode), d(e.hostname), p(""), r(e);
		}, (t) => {
			let n = t instanceof Ke ? t.body : null, r = ar(n) || ar(n?.detail);
			r ? m.check(e, r) : g.setError(K(t));
		});
	};
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		id: "tunnel",
		guide: "tunnel",
		title: J("settings:remoteAccess.title"),
		onSubmit: (e) => {
			e.preventDefault(), y(e.currentTarget, "save", _, () => n(J("settings:shared.settingsSaved")));
		},
		aside: /* @__PURE__ */ (0, $.jsx)(Hn, {
			tone: i.error ? "error" : _ ? "progress" : "neutral",
			children: i.error ? J("settings:cloudflareTunnel.connectionFailed") : i.state === "running" ? J("settings:shared.running") : i.state === "starting" ? J("settings:cloudflareTunnel.connectingStatus") : J("settings:shared.stopped")
		}),
		children: [/* @__PURE__ */ (0, $.jsxs)(H, { children: [
			i.named_available ? /* @__PURE__ */ (0, $.jsx)(On, {
				"aria-label": J("settings:cloudflareTunnel.modeLabel"),
				value: c,
				isDisabled: _ || r,
				onChange: (e) => {
					l(e), m.clear();
				},
				className: bn,
				children: jp.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(ze, {
					value: e,
					className: yn,
					children: t
				}, e))
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(L, { children: Mp[v ? "named" : "quick"] }),
			v ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(R, {
				id: "tunnel-hostname",
				"data-settings-field": "hostname",
				label: J("settings:remoteAccess.hostname"),
				autoComplete: "off",
				maxLength: 253,
				value: u,
				onChange: (e) => {
					d(e), m.update("hostname");
				},
				isDisabled: _ || r,
				validationBehavior: "aria",
				onBlur: () => {
					u.trim() && m.update("hostname", Np(u));
				},
				isInvalid: !!h.hostname,
				hint: h.hostname || J("settings:remoteAccess.hostnameHelp")
			}), /* @__PURE__ */ (0, $.jsx)(R, {
				id: "tunnel-token",
				"data-settings-field": "token",
				type: "password",
				label: J("settings:remoteAccess.tunnelToken"),
				autoComplete: "off",
				maxLength: 2048,
				value: f,
				onChange: (e) => {
					p(e), m.update("token");
				},
				isDisabled: _ || r,
				validationBehavior: "aria",
				isInvalid: !!h.token,
				hint: h.token || (i.token_set ? J("settings:cloudflareTunnel.tokenSaved") : J("settings:cloudflareTunnel.tokenHint"))
			})] }) : null,
			i.available ? null : /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "warning",
				title: J("settings:cloudflareTunnel.binaryMissing"),
				children: J("settings:cloudflareTunnel.binaryMissingHelp")
			}),
			i.state === "running" && i.url ? /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "info",
				title: J("settings:cloudflareTunnel.publicUrl"),
				children: /* @__PURE__ */ (0, $.jsx)(At, {
					href: i.url,
					children: i.url
				})
			}) : null,
			i.state === "starting" ? /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "info",
				title: J("settings:cloudflareTunnel.connectingTitle"),
				children: J("settings:cloudflareTunnel.connectingHelp")
			}) : null,
			i.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: dr(i, "error") }) : null,
			g.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: g.error }) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(I, { children: [/* @__PURE__ */ (0, $.jsx)(N, {
			variant: i.named_available ? "secondary" : "primary",
			onClick: (e) => y(e.currentTarget.form, "toggle", !_, (e) => n(e.enabled ? J("settings:cloudflareTunnel.started") : J("settings:cloudflareTunnel.stopped"))),
			...G(g.busy === "toggle"),
			disabled: r && !_,
			children: J(_ ? "settings:cloudflareTunnel.stop" : "settings:remoteAccess.start")
		}), i.named_available ? /* @__PURE__ */ (0, $.jsx)(N, {
			type: "submit",
			...G(g.busy === "save"),
			children: J("settings:shared.saveSettings")
		}) : null] })]
	});
}
// src/react/settings/network-settings.tsx
function Fp({ data: e, receipt: t, issues: n }) {
	let [r, i] = (0, Z.useState)(e.access), a = r?.mode === "open" || r?.mode === "locked";
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [n, /* @__PURE__ */ (0, $.jsx)(rl, { entries: [
		(!!e.network || e.editable && e.port_editable !== !1 && !e.section_errors?.media_sources) && {
			id: "network-addresses",
			label: J("settings:accessUrls.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Cp, {
				data: e,
				receipt: t
			})
		},
		e.access && {
			id: "network-access",
			label: J("settings:accessPassword.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Qf, {
				initial: e.access,
				receipt: t,
				onSaved: i
			})
		},
		r && (r.mode === "password" || r.mode === "legacy") && {
			id: "network-devices",
			label: J("settings:signedInDevices.title"),
			content: /* @__PURE__ */ (0, $.jsx)(vp, {
				revision: r.revision,
				receipt: t
			})
		},
		r && e.api_token && {
			id: "network-api-token",
			label: J("settings:accessToken.title"),
			content: /* @__PURE__ */ (0, $.jsx)(tp, {
				initial: e.api_token,
				mode: r.mode,
				receipt: t
			})
		},
		e.certificate && {
			id: "network-certificate",
			label: J("settings:certificateTrust.title"),
			content: /* @__PURE__ */ (0, $.jsx)(ip, { initial: e.certificate })
		},
		e.tunnel && {
			id: "network-tunnel",
			label: J("settings:remoteAccess.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Pp, {
				revision: e.revision,
				initial: e.tunnel,
				receipt: t,
				blocked: a
			})
		},
		e.peach_proxy && {
			id: "peachProxy",
			label: J("settings:peachProxy.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Lp, {
				initial: e.peach_proxy,
				receipt: t
			})
		},
		e.network?.xchina_flaresolverr && {
			id: "xchinaFlareSolverr",
			label: J("settings:xchinaFlareSolverr.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Ip, {
				initial: e.network.xchina_flaresolverr,
				receipt: t
			})
		}
	] })] });
}
function Ip({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.enabled), [o, s] = (0, Z.useState)(""), c = Y();
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		id: "xchinaFlareSolverr",
		title: J("settings:xchinaFlareSolverr.title"),
		onSubmit: (e) => {
			e.preventDefault(), c.run("save", (e) => W("/api/configuration/xchina-flaresolverr", {
				enabled: i,
				endpoint: o
			}, "POST", e), (e) => {
				r(e), s(""), t(J("settings:xchinaFlareSolverr.saved"));
			});
		},
		children: [
			/* @__PURE__ */ (0, $.jsxs)(hn, { children: [/* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:xchinaFlareSolverr.externalSolver"),
				children: /* @__PURE__ */ (0, $.jsx)(Un, {
					"aria-label": J("settings:xchinaFlareSolverr.enable"),
					isSelected: i,
					onChange: a
				})
			}), i ? /* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:xchinaFlareSolverr.endpoint"),
				children: /* @__PURE__ */ (0, $.jsx)(R, {
					id: "xchinaFlareSolverrEndpoint",
					type: "password",
					label: J("settings:xchinaFlareSolverr.endpointLabel"),
					autoComplete: "off",
					spellCheck: "false",
					value: o,
					onChange: s,
					placeholder: n.endpoint_saved ? J("settings:xchinaFlareSolverr.savedLeaveBlank") : "http://flaresolverr:8191/v1"
				})
			}) : null] }),
			/* @__PURE__ */ (0, $.jsxs)(H, {
				divided: !0,
				children: [/* @__PURE__ */ (0, $.jsx)(z, {
					tone: "neutral",
					title: J("settings:xchinaFlareSolverr.whenToUse"),
					children: J("settings:xchinaFlareSolverr.help")
				}), c.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: c.error }) : null]
			}),
			/* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
				type: "submit",
				...G(c.busy === "save"),
				children: J("settings:shared.saveSettings")
			}) })
		]
	});
}
function Lp({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.mode), [o, s] = (0, Z.useState)(e.website_mode ?? "environment"), [c, l] = (0, Z.useState)(""), u = Y(), d = ml(), f = () => {
		if (i !== "proxy" || !c && n.proxy_saved) return "";
		let e = c.trim(), t = /^(?:https?|socks5h?):\/\/([^/?#\s]+)\/?$/i.exec(e)?.[1];
		if (t && /:\d+$/.test(t)) try {
			if (new URL(e).hostname && Number(t.split(":").at(-1)) > 0) return "";
		} catch {}
		return q("errors.peachProxy.addressInvalid", "");
	};
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "proxy",
		title: J("settings:peachProxy.title"),
		onSubmit: (e) => {
			e.preventDefault(), d.check(e.currentTarget, { peachProxyAddress: f() }) && u.run("save", (e) => W("/api/configuration/peach-proxy", {
				mode: i,
				proxy: c,
				website_mode: o
			}, "POST", e), (e) => {
				r(e), l(""), t(J("settings:shared.settingsSaved"));
			});
		},
		children: [
			/* @__PURE__ */ (0, $.jsxs)(hn, { children: [/* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:peachProxy.mode"),
				description: J("settings:peachProxy.modeHelp"),
				children: /* @__PURE__ */ (0, $.jsx)(Dp, {
					mode: i,
					onChange: (e) => {
						a(e), d.clear();
					}
				})
			}), /* @__PURE__ */ (0, $.jsx)(V, {
				label: J("settings:peachProxy.website"),
				description: J("settings:peachProxy.websiteHelp"),
				children: /* @__PURE__ */ (0, $.jsx)(Dp, {
					website: !0,
					mode: o,
					onChange: s
				})
			})] }),
			i === "proxy" || n.needs_selection || u.error ? /* @__PURE__ */ (0, $.jsxs)(H, {
				divided: !0,
				children: [
					i === "proxy" ? /* @__PURE__ */ (0, $.jsx)(Op, {
						id: "peachProxyAddress",
						value: c,
						saved: n.proxy_saved,
						error: d.errors.peachProxyAddress,
						onBlur: () => {
							c && d.update("peachProxyAddress", f());
						},
						onChange: (e) => {
							l(e), d.update("peachProxyAddress");
						}
					}) : null,
					n.needs_selection ? /* @__PURE__ */ (0, $.jsx)(z, {
						tone: "warning",
						title: J("settings:peachProxy.chooseMode"),
						children: J("settings:peachProxy.modeConflict")
					}) : null,
					u.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: u.error }) : null
				]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
				type: "submit",
				...G(u.busy === "save"),
				children: J("settings:shared.saveSettings")
			}) })
		]
	});
}
// src/react/follow-manage/credentials.tsx
var Rp = J("follow:sourceCredentials.clearBody"), zp = J("follow:sourceCredentials.worldReadable"), Bp = [Mt, jt];
function Vp(e, t) {
	return (e.shared_fields || []).includes(t) ? J("follow:sourceCredentials.fromSharedHint") : e.fields.includes(t) ? J("follow:sourceCredentials.savedHint") : J("follow:sourceCredentials.notSet");
}
function Hp({ row: e }) {
	if (hr(e)) return /* @__PURE__ */ (0, $.jsx)(lt, {
		variant: "caption",
		color: "lime",
		children: J("follow:sourceCredentials.configured")
	});
	let t = e.requirement === "required" ? "yellow" : e.requirement === "blocked" ? "rose" : "neutral";
	return /* @__PURE__ */ (0, $.jsx)(lt, {
		variant: "caption",
		color: t,
		children: $e[e.requirement] || ""
	});
}
function Up({ row: e, readOnly: t, open: n, toast: r }) {
	let [i, a] = (0, Z.useState)({}), [o, s] = (0, Z.useState)(""), c = hr(e), l = e.browser_login === !0 && !t, u = Ua(Ha(e.provider), l && n, Bp), d = l ? u.data?.available : !1;
	(0, Z.useEffect)(() => {
		if (!n || d === void 0 || !e.browser_login) return;
		let t = Ci("credentials"), r = new Set(Array.isArray(t?.browserLogin) ? t.browserLogin : []);
		r.has(e.provider) !== d && (d ? r.add(e.provider) : r.delete(e.provider), Si("credentials", {
			done: t?.done ?? [],
			browserLogin: [...r]
		}));
	}, [
		n,
		d,
		e.browser_login,
		e.provider
	]);
	let f = aa({
		mutationFn: (t) => ki(e.provider, t),
		onSuccess: (e, t) => {
			if (e.note) s(q(e.note_code ?? "", e.note));
			else {
				s(""), a({});
				for (let e of Bp) yi.invalidateQueries({
					queryKey: e,
					exact: !0
				});
				r(Object.keys(t).length ? J("follow:sourceCredentials.saved") : J("follow:sourceCredentials.cleared"));
			}
		},
		onError: (e) => s(K(e))
	}), p = () => {
		if (u.busy) return;
		let e = Object.fromEntries(Object.entries(i).map(([e, t]) => [e, t.trim()]).filter(([, e]) => e));
		Object.keys(e).length ? f.mutate(e) : s(J("follow:sourceCredentials.nothingEntered"));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, $.jsxs)(L, { children: [dr(e, "why"), e.where ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [" ", /* @__PURE__ */ (0, $.jsx)(At, {
				href: e.where,
				children: J("follow:sourceCredentials.getCredentials")
			})] }) : null] }),
			d ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("div", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsx)(Ba, {
					login: u,
					disabled: f.isPending,
					onStart: () => s("")
				})
			}), /* @__PURE__ */ (0, $.jsx)(Va, {
				login: u,
				saved: c
			})] }) : null,
			/* @__PURE__ */ (0, $.jsxs)(za, {
				available: d,
				children: [
					e.howto ? /* @__PURE__ */ (0, $.jsx)(L, { children: dr(e, "howto") }) : null,
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex w-full flex-col gap-3",
						children: (e.needs || []).map((n) => /* @__PURE__ */ (0, $.jsx)(R, {
							type: "password",
							label: n,
							placeholder: Vp(e, n),
							autoComplete: "off",
							spellCheck: "false",
							isDisabled: t || u.busy,
							value: i[n] || "",
							onChange: (e) => a({
								...i,
								[n]: e
							}),
							className: "w-full min-w-0"
						}, n))
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [c ? /* @__PURE__ */ (0, $.jsx)(N, {
							variant: "secondary",
							disabled: t,
							...G(f.isPending || u.busy),
							onClick: () => void pr({
								title: J("follow:sourceCredentials.clearTitle"),
								body: Rp,
								confirmLabel: J("follow:sourceCredentials.clearTitle"),
								danger: !0,
								holdToConfirm: !0,
								onConfirm: () => f.mutateAsync({})
							}),
							children: J("follow:shared.clear")
						}) : null, /* @__PURE__ */ (0, $.jsx)(N, {
							variant: "primary",
							disabled: t,
							...G(f.isPending || u.busy),
							onClick: p,
							children: J("follow:shared.saveSettings")
						})]
					})
				]
			}),
			o || u.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: o || u.error }) : null,
			(e.shared_fields || []).length ? /* @__PURE__ */ (0, $.jsx)(L, { children: J("follow:sourceCredentials.sharedFieldsHint", {
				count: e.shared_fields.length,
				fields: ri(e.shared_fields)
			}) }) : null,
			e.path ? /* @__PURE__ */ (0, $.jsx)(Ct, {
				summary: J("follow:sourceCredentials.credentialsFile"),
				children: /* @__PURE__ */ (0, $.jsx)(on, {
					path: e.path,
					className: "font-mono text-caption-1-regular text-text-tertiary",
					onRevealed: r
				})
			}) : null
		]
	});
}
var Wp = (e) => e.requirement === "required" && !hr(e), Gp = (e) => `credential-${e}`;
function Kp({ row: e, readOnly: t, open: n, onOpen: r, toast: i }) {
	let a = /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {
				className: "inline-flex size-3.5 shrink-0 items-center justify-center",
				children: /* @__PURE__ */ (0, $.jsx)(Wa, { provider: e.provider })
			}),
			/* @__PURE__ */ (0, $.jsx)("b", {
				className: "min-w-0 text-body-medium wrap-anywhere text-text-primary",
				children: e.provider_label
			}),
			/* @__PURE__ */ (0, $.jsx)(Hp, { row: e }),
			e.missing.map((e) => /* @__PURE__ */ (0, $.jsx)(lt, {
				variant: "caption",
				color: "rose",
				children: J("follow:sourceCredentials.missingField", { field: e })
			}, e))
		]
	});
	return e.requirement === "none" || e.requirement === "blocked" ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-wrap items-center gap-3 border-b border-separator-border px-6 py-5 last:border-b-0 max-sm:px-4",
		children: [a, e.requirement === "blocked" ? /* @__PURE__ */ (0, $.jsx)(L, { children: dr(e, "why") }) : null]
	}) : /* @__PURE__ */ (0, $.jsxs)("div", {
		id: Gp(e.provider),
		tabIndex: -1,
		"data-credential-provider": e.provider,
		className: "flex scroll-mt-20 flex-col gap-2 border-b border-separator-border px-6 py-5 outline-none last:border-b-0 max-sm:px-4",
		children: [
			a,
			/* @__PURE__ */ (0, $.jsx)(Ct, {
				summary: hr(e) ? J("follow:sourceCredentials.editCredentials") : J("follow:sourceCredentials.enterCredentials"),
				isOpen: n,
				onOpenChange: r,
				children: /* @__PURE__ */ (0, $.jsx)(Up, {
					row: e,
					readOnly: t,
					open: n,
					toast: i
				})
			}),
			e.world_readable ? /* @__PURE__ */ (0, $.jsx)(z, {
				tone: "error",
				title: J("follow:sourceCredentials.permissionsTooOpen"),
				children: zp
			}) : null
		]
	});
}
function qp({ data: e, readOnly: t, toast: n, embedded: r = !1 }) {
	let i = e.providers || [], a = i.filter(Wp), [o, s] = (0, Z.useState)({}), c = i.filter((e) => !(e.provider in o));
	c.length && s({
		...o,
		...Object.fromEntries(c.map((e) => [e.provider, Wp(e)]))
	});
	let l = (e) => o[e.provider] ?? Wp(e), u = (e, t) => s((n) => ({
		...n,
		[e]: t
	})), d = () => {
		let e = a[0];
		e && (u(e.provider, !0), requestAnimationFrame(() => {
			let t = document.getElementById(Gp(e.provider));
			if (!t) return;
			let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			t.scrollIntoView({
				behavior: n ? "auto" : "smooth",
				block: "start"
			}), t.focus({ preventScroll: !0 });
		}));
	};
	if ((0, Z.useEffect)(() => {
		Si("credentials", {
			...Ci("credentials"),
			done: i.filter(hr).map((e) => e.provider)
		});
	}, [e]), !i.length) return /* @__PURE__ */ (0, $.jsx)(Dt, {
		size: "compact",
		icon: ur,
		title: J("follow:sourceCredentials.emptyTitle")
	});
	let f = a.length ? /* @__PURE__ */ (0, $.jsx)(Ra, {
		color: "yellow",
		onPress: d,
		label: J("follow:sourceCredentials.goToPending", { count: a.length }),
		children: J("follow:sourceCredentials.pendingCount", { count: a.length })
	}) : null, p = /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: [
		{
			title: J("follow:sourceCredentials.groupSupported"),
			rows: i.filter((e) => e.requirement !== "none" && e.requirement !== "blocked")
		},
		{
			title: J("follow:sourceCredentials.groupNotNeeded"),
			rows: i.filter((e) => e.requirement === "none")
		},
		{
			title: J("follow:sourceCredentials.groupUnsupported"),
			rows: i.filter((e) => e.requirement === "blocked")
		}
	].filter((e) => e.rows.length).map((e) => /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": e.title,
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)("h4", {
			className: "text-body-medium text-text-secondary",
			children: e.title
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			className: or({
				variant: "outlined",
				padding: "none",
				className: "flex flex-col overflow-hidden"
			}),
			children: e.rows.map((e) => /* @__PURE__ */ (0, $.jsx)(Kp, {
				row: e,
				readOnly: t,
				toast: n,
				open: l(e),
				onOpen: (t) => u(e.provider, t)
			}, e.provider))
		})]
	}, e.title)) });
	return r ? /* @__PURE__ */ (0, $.jsx)(B, {
		guide: "credentials",
		title: J("follow:sourceCredentials.sectionTitle"),
		aside: f || void 0,
		children: /* @__PURE__ */ (0, $.jsx)(H, { children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex flex-col gap-4",
			children: p
		}) })
	}) : /* @__PURE__ */ (0, $.jsxs)("div", {
		className: or({
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, $.jsx)("h3", {
				className: "mr-auto text-title-2-medium text-text-primary",
				children: J("follow:sourceCredentials.sectionTitle")
			}), f]
		}), p]
	});
}
// src/react/settings/entry-links-settings.tsx
function Jp(e) {
	let t = e.host.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
	if (!t) return "";
	let n = t.length > 100 ? "errors.entryLinks.hostTooLong" : /^[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+$/i.test(t) ? "" : "errors.entryLinks.hostShape";
	return n ? q(n, "", {
		site: e.label,
		limit: 100,
		example: e.default_host
	}) : "";
}
function Yp({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.sites), i = Y(), a = ml(), o = (e, t) => r((n) => n.map((n) => n.key === e ? {
		...n,
		host: t
	} : n));
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "entry-links",
		title: J("settings:entryLinks.title"),
		onSubmit: (e) => {
			if (e.preventDefault(), !a.check(e.currentTarget, Object.fromEntries(n.map((e) => [e.key, Jp(e)])))) return;
			let o = { sites: Object.fromEntries(n.map((e) => [e.key, { host: e.host }])) };
			i.run("save", (e) => W("/api/configuration/entry-links", o, "POST", e), (e) => {
				r(e.sites), t(J("settings:shared.settingsSaved"));
			});
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(H, { children: [
			/* @__PURE__ */ (0, $.jsx)(L, { children: Tt }),
			n.map((e) => /* @__PURE__ */ (0, $.jsx)(R, {
				id: `entry-link-${e.key}`,
				label: /* @__PURE__ */ (0, $.jsx)(Rn, {
					site: e.key,
					label: J("settings:entryLinks.siteAddress", { site: e.label })
				}),
				autoComplete: "off",
				maxLength: 100,
				value: e.host,
				placeholder: e.default_host,
				"data-settings-field": e.key,
				isInvalid: !!a.errors[e.key],
				onChange: (t) => {
					o(e.key, t), a.update(e.key);
				},
				onBlur: () => a.update(e.key, Jp(e)),
				validationBehavior: "aria",
				hint: a.errors[e.key] || Et
			}, e.key)),
			i.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: i.error }) : null
		] }), /* @__PURE__ */ (0, $.jsx)(I, { children: /* @__PURE__ */ (0, $.jsx)(N, {
			type: "submit",
			...G(i.busy === "save"),
			children: J("settings:shared.saveSettings")
		}) })]
	});
}
// src/react/settings/indexer-settings.tsx
var Xp = "/api/configuration/indexers", Zp = [
	"name",
	"url",
	"api_key"
], Qp = (e, t) => `${e.key}-${t}`;
function $p(e, t) {
	let n = t.trim();
	if (e === "name") return n.length > 80 ? q("errors.resourceSearch.invalidIndexerName", "") : "";
	if (e === "api_key") return n.length > 512 || /\s/.test(n) ? q("errors.resourceSearch.invalidApiKey", "") : "";
	if (n.length <= 2048 && /^https?:\/\/[^/?#@\\\s]+/i.test(n) && !/[?#\\\s]/.test(n)) try {
		let e = new globalThis.URL(n);
		if (e.hostname && e.port !== "0" && !e.username && !e.password) return "";
	} catch {}
	return q("errors.resourceSearch.endpointFormat", "");
}
function em({ receipt: e }) {
	let t = X({
		queryKey: ["indexers"],
		queryFn: ({ signal: e }) => U(Xp, e),
		refetchOnMount: "always"
	});
	return t.error ? /* @__PURE__ */ (0, $.jsx)(dn, {
		titleKey: "settings:indexers.loadFailed",
		query: t
	}) : t.isFetching ? /* @__PURE__ */ (0, $.jsx)(Cn, {
		label: J("settings:indexers.loading"),
		html: Jr
	}) : t.data ? /* @__PURE__ */ (0, $.jsx)(rm, {
		initial: t.data,
		receipt: e
	}) : null;
}
function tm(e) {
	try {
		return new globalThis.URL(e).host;
	} catch {
		return e;
	}
}
function nm({ row: e, index: t }) {
	let n = [
		e.url ? tm(e.url) : J("settings:indexers.noUrl"),
		e.enabled ? J("settings:shared.enabled") : J("settings:shared.disabled"),
		e.api_key_set ? J("settings:indexers.apiKeySaved") : e.api_key ? J("settings:indexers.apiKeyUnsaved") : J("settings:indexers.noApiKey")
	];
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-baseline gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "shrink-0 text-text-primary",
			children: e.name || tm(e.url) || J("settings:indexers.defaultName", { index: t + 1 })
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "truncate text-body-2-regular text-text-secondary",
			children: n.join(" · ")
		})]
	});
}
function rm({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.indexers), [i, a] = (0, Z.useState)({}), o = ml(), s = Y();
	(0, Z.useEffect)(() => {
		Si("indexers", { open: e.indexers.map((e) => !e.url) });
	}, [e]);
	let c = (e, t) => r((n) => n.map((n) => n.key === e ? {
		...n,
		...t
	} : n)), l = (e, t) => {
		let n = Qp(e, t), r = e[t] ?? "";
		return {
			"data-settings-field": n,
			value: r,
			isInvalid: !!o.errors[n],
			validationBehavior: "aria",
			hint: o.errors[n],
			onChange: (r) => {
				c(e.key, { [t]: r }), o.update(n);
			},
			onBlur: () => {
				r && o.update(n, $p(t, r));
			}
		};
	};
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		guide: "indexers",
		title: J("settings:indexers.title"),
		onSubmit: (e) => {
			e.preventDefault();
			let i = {}, c = {};
			for (let e of n) for (let t of Zp) {
				let n = $p(t, e[t] ?? "");
				n && (i[Qp(e, t)] = n, c[e.key] = !0);
			}
			o.check(e.currentTarget, i) ? s.run("save", (e) => W(Xp, { indexers: n }, "POST", e), (e) => {
				r(e.indexers), t(J("settings:indexers.saved"));
			}) : a((e) => ({
				...e,
				...c
			}));
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(H, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(Ct, {
				summary: J("settings:indexers.connectHelp"),
				children: /* @__PURE__ */ (0, $.jsxs)(L, { children: [
					J("settings:indexers.helpText"),
					" ",
					/* @__PURE__ */ (0, $.jsx)(At, {
						href: wi("guide/RESOURCE_SEARCH.md"),
						children: J("settings:indexers.setupGuide")
					})
				] })
			}), n.map((n, o) => /* @__PURE__ */ (0, $.jsx)("div", {
				className: "min-w-0 border-t border-separator-border pt-2",
				children: /* @__PURE__ */ (0, $.jsx)(Ct, {
					isOpen: i[n.key] ?? !e.indexers.some((e) => e.key === n.key && e.url),
					onOpenChange: (e) => a((t) => ({
						...t,
						[n.key]: e
					})),
					summary: /* @__PURE__ */ (0, $.jsx)(nm, {
						row: n,
						index: o
					}),
					children: /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex min-w-0 flex-col gap-4",
						children: [
							/* @__PURE__ */ (0, $.jsx)(R, {
								label: J("settings:shared.name"),
								"aria-label": J("settings:indexers.nameLabel", { index: o + 1 }),
								maxLength: 80,
								placeholder: n.url ? tm(n.url) : J("settings:shared.endpointNameHint"),
								isDisabled: !!s.busy,
								...l(n, "name")
							}),
							/* @__PURE__ */ (0, $.jsx)(R, {
								label: J("settings:indexers.torznabUrl"),
								"aria-label": J("settings:indexers.torznabUrlLabel", { index: o + 1 }),
								type: "url",
								autoComplete: "off",
								placeholder: J("settings:indexers.urlPlaceholder"),
								isDisabled: !!s.busy,
								...l(n, "url")
							}),
							/* @__PURE__ */ (0, $.jsxs)("div", {
								className: "flex min-w-0 flex-col gap-2",
								children: [/* @__PURE__ */ (0, $.jsx)(R, {
									label: "API key",
									"aria-label": J("settings:indexers.apiKeyLabel", { index: o + 1 }),
									type: "password",
									autoComplete: "new-password",
									placeholder: n.api_key_set ? J("settings:shared.savedLeaveBlank") : void 0,
									isDisabled: !!s.busy,
									...l(n, "api_key")
								}), n.api_key_set ? /* @__PURE__ */ (0, $.jsx)(N, {
									className: "self-start",
									type: "button",
									variant: "secondary",
									size: "small",
									disabled: !!s.busy,
									onClick: () => void s.run("removeKey", (e) => W(Xp, {
										action: "remove_api_key",
										key: n.key
									}, "POST", e), () => {
										c(n.key, { api_key_set: !1 }), t(J("settings:indexers.keyRemoved"));
									}),
									children: J("settings:indexers.clearApiKey")
								}) : null]
							}),
							/* @__PURE__ */ (0, $.jsxs)("div", {
								className: "flex min-h-10 items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, $.jsx)(Un, {
									isSelected: n.enabled,
									isDisabled: !!s.busy,
									onChange: (e) => c(n.key, { enabled: e }),
									children: J("settings:shared.enable")
								}), /* @__PURE__ */ (0, $.jsx)(N, {
									variant: "secondary",
									type: "button",
									size: "small",
									leadingIcon: St,
									disabled: !!s.busy,
									"aria-label": J("settings:indexers.removeLabel", { index: o + 1 }),
									onClick: () => r((e) => e.filter((e) => e.key !== n.key)),
									children: J("settings:shared.remove")
								})]
							})
						]
					})
				})
			}, n.key))]
		}), s.error ? /* @__PURE__ */ (0, $.jsx)(P, { children: s.error }) : null] }), /* @__PURE__ */ (0, $.jsxs)(I, { children: [/* @__PURE__ */ (0, $.jsx)(N, {
			variant: "secondary",
			type: "button",
			disabled: !!s.busy || n.length >= e.max_indexers,
			onClick: () => r([...n, {
				key: bi(),
				name: "",
				url: "",
				enabled: !0,
				api_key_set: !1
			}]),
			children: J("settings:indexers.add")
		}), /* @__PURE__ */ (0, $.jsx)(N, {
			type: "submit",
			...G(s.busy === "save"),
			children: J("settings:shared.saveSettings")
		})] })]
	});
}
// src/react/settings/scraping-browser-settings.tsx
var im = ["window", "headless"], am = (e) => J(e === "headless" ? "settings:scrapingBrowser.headless" : "settings:scrapingBrowser.window");
function om(e) {
	let t = X({
		queryKey: _n,
		queryFn: ({ signal: e }) => Er(e),
		enabled: e,
		refetchOnMount: "always"
	}), n = t.data?.browser_available;
	return (0, Z.useEffect)(() => {
		n !== void 0 && Si("scrapingBrowser", { available: n });
	}, [n]), t;
}
function sm({ sources: e, receipt: t }) {
	let n = aa({
		mutationFn: (e) => W(vn, { browser_mode: e }),
		onSuccess: (e) => {
			yi.setQueryData(_n, (t) => t && {
				...t,
				browser_mode: e.browser_mode
			}), t(J("settings:shared.settingsSaved"));
		}
	}, yi), r = n.error || e.error;
	return !e.data?.browser_available && !r ? null : /* @__PURE__ */ (0, $.jsxs)(B, {
		title: J("settings:scrapingBrowser.title"),
		children: [e.data?.browser_available ? /* @__PURE__ */ (0, $.jsx)(hn, { children: /* @__PURE__ */ (0, $.jsx)(V, {
			label: J("settings:scrapingBrowser.mode"),
			description: J("settings:scrapingBrowser.modeHelp"),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: "scrapingBrowserModeSetting",
				className: "shrink-0",
				children: /* @__PURE__ */ (0, $.jsx)(An, {
					"aria-label": J("settings:scrapingBrowser.mode"),
					selectedKey: e.data?.browser_mode ?? "window",
					isDisabled: n.isPending,
					onSelectionChange: (e) => {
						e !== null && n.mutate(String(e));
					},
					children: im.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
						id: e,
						children: am(e)
					}, e))
				})
			})
		}) }) : null, r ? /* @__PURE__ */ (0, $.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(P, { children: K(r) })
		}) : null]
	});
}
// src/react/settings/want-search-settings.tsx
var cm = [
	1,
	3,
	7,
	14,
	30
], lm = [
	1,
	3,
	5,
	10,
	0
], um = (e) => e === 1 ? J("settings:wantSearch.daily") : J("settings:wantSearch.everyDays", { count: e }), dm = (e) => e === 0 ? J("settings:wantSearch.never") : J("settings:wantSearch.attempts", { count: e });
function fm({ receipt: e }) {
	let t = X({
		queryKey: xn,
		queryFn: ({ signal: e }) => Tr(e),
		refetchOnMount: "always"
	}), n = da("want-search"), r = !t.data || n.isPending, i = (t) => n.mutate(t, { onSuccess: () => e(J("settings:shared.settingsSaved")) }), a = n.error || t.error;
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		title: J("settings:wantSearch.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(hn, { children: [/* @__PURE__ */ (0, $.jsx)(V, {
			label: J("settings:wantSearch.interval"),
			description: J("settings:wantSearch.intervalHelp"),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: "wantStaleSearchDaysSetting",
				className: "shrink-0",
				children: /* @__PURE__ */ (0, $.jsx)(An, {
					"aria-label": J("settings:wantSearch.interval"),
					selectedKey: String(t.data?.wantStaleSearchDays ?? 7),
					isDisabled: r,
					onSelectionChange: (e) => {
						e !== null && i({ wantStaleSearchDays: Number(e) });
					},
					children: cm.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
						id: String(e),
						children: um(e)
					}, e))
				})
			})
		}), /* @__PURE__ */ (0, $.jsx)(V, {
			label: J("settings:wantSearch.giveUp"),
			description: J("settings:wantSearch.giveUpHelp"),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: "wantStaleAttemptLimitSetting",
				className: "shrink-0",
				children: /* @__PURE__ */ (0, $.jsx)(An, {
					"aria-label": J("settings:wantSearch.giveUp"),
					selectedKey: String(t.data?.wantStaleAttemptLimit ?? 3),
					isDisabled: r,
					onSelectionChange: (e) => {
						e !== null && i({ wantStaleAttemptLimit: Number(e) });
					},
					children: lm.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
						id: String(e),
						children: dm(e)
					}, e))
				})
			})
		})] }), a ? /* @__PURE__ */ (0, $.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(P, { children: K(a) })
		}) : null]
	});
}
// src/react/settings/cover-fallback-settings.tsx
function pm({ receipt: e }) {
	let t = X({
		queryKey: xn,
		queryFn: ({ signal: e }) => Tr(e),
		refetchOnMount: "always"
	}), n = da("cover-fallback"), r = n.error || t.error;
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		title: J("settings:coverFallback.title"),
		children: [/* @__PURE__ */ (0, $.jsx)(hn, { children: /* @__PURE__ */ (0, $.jsx)(V, {
			label: J("settings:coverFallback.javdb"),
			description: J("settings:coverFallback.javdbHelp"),
			children: /* @__PURE__ */ (0, $.jsx)(Un, {
				"aria-label": J("settings:coverFallback.javdb"),
				isSelected: t.data?.javdbCoverFallback === !0,
				isDisabled: !t.data || n.isPending,
				onChange: (t) => n.mutate({ javdbCoverFallback: t }, { onSuccess: () => e(J("settings:shared.settingsSaved")) })
			})
		}) }), r ? /* @__PURE__ */ (0, $.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(P, { children: K(r) })
		}) : null]
	});
}
// src/react/settings/source-settings.tsx
function mm({ data: e, receipt: t, active: n, issues: r }) {
	let i = om(n), a = X({
		queryKey: Mt,
		queryFn: ({ signal: e }) => Sr(e),
		enabled: n,
		refetchOnMount: "always"
	});
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [r, /* @__PURE__ */ (0, $.jsx)(rl, { entries: [
		{
			id: "sources-credentials",
			label: J("follow:sourceCredentials.sectionTitle"),
			content: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("div", {
				"data-guide-target": "sources",
				children: /* @__PURE__ */ (0, $.jsx)(qe, {
					href: "/sources",
					variant: "secondary",
					children: J("settings:sourceSettings.sourcesLink")
				})
			}), a.data ? /* @__PURE__ */ (0, $.jsx)(qp, {
				data: a.data,
				readOnly: !!e.ledger_read_only,
				toast: t,
				embedded: !0
			}) : a.error ? /* @__PURE__ */ (0, $.jsx)(dn, {
				titleKey: "settings:sourceSettings.credentialsFailed",
				query: a
			}) : n ? /* @__PURE__ */ (0, $.jsx)(Cn, {
				label: J("settings:sourceSettings.loadingCredentials"),
				html: gr
			}) : null] })
		},
		{
			id: "sources-follow-fetch",
			label: J("settings:followFetch.title"),
			content: /* @__PURE__ */ (0, $.jsx)(mf, { receipt: t })
		},
		(i.data?.browser_available || i.isError) && {
			id: "sources-scraping-browser",
			label: J("settings:scrapingBrowser.title"),
			content: /* @__PURE__ */ (0, $.jsx)(sm, {
				sources: i,
				receipt: t
			})
		},
		{
			id: "sources-covers",
			label: J("settings:coverFallback.title"),
			content: /* @__PURE__ */ (0, $.jsx)(pm, { receipt: t })
		},
		e.entry_links && {
			id: "sources-entry-links",
			label: J("settings:entryLinks.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Yp, {
				initial: e.entry_links,
				receipt: t
			})
		},
		{
			id: "sources-indexers",
			label: J("settings:indexers.title"),
			content: /* @__PURE__ */ (0, $.jsx)(em, { receipt: t })
		},
		{
			id: "sources-want-search",
			label: J("settings:wantSearch.title"),
			content: /* @__PURE__ */ (0, $.jsx)(fm, { receipt: t })
		}
	] })] });
}
// src/react/settings/configuration-panel.ts
var hm = "flex flex-col gap-6";
function gm(e) {
	return {
		className: e.active ? `${hm} ui-board-group-active` : hm,
		"data-board-group": String(e.index),
		id: e.id,
		role: "tabpanel",
		"aria-labelledby": e.labelledBy
	};
}
// src/react/settings/configuration-shape.ts
function _m(e) {
	let t = e.downloads;
	if (!t) return null;
	let n = t.media_sources ?? [];
	return {
		cloud: !!t.config.clouddrive_address || n.some((e) => Je.includes(e)),
		has115: n.includes("115"),
		pikpak: n.includes("pikpak"),
		pikpakRoots: t.pikpak_roots.length > 0,
		pikpakLoggedIn: t.pikpak.logged_in,
		browserLogin: t.pikpak_browser.available,
		localDownload: !0,
		localFolderPicker: _l(t.qbittorrent?.address ?? "")
	};
}
function vm(e) {
	let t = e.tunnel;
	return {
		port: !!(e.editable && e.port_editable !== !1),
		addresses: e.network ? 1 + Number(!!(e.network.lan_url || e.network.ip_url)) + Number(!!(e.network.lan_url && e.network.ip_url)) : 0,
		networkEditable: !!e.network?.editable,
		lan: e.network?.host === "0.0.0.0",
		proxyAddress: e.peach_proxy?.mode === "proxy" || !!e.peach_proxy?.needs_selection,
		access: e.access?.mode ?? "",
		apiToken: !!(e.access && e.api_token),
		tunnelNamed: !!t?.named_available,
		tunnelNamedMode: !!(t?.named_available && t.mode === "named"),
		tunnelNote: !!(t && (!t.available || t.state === "starting" || t.state === "running" && t.url))
	};
}
function ym(e) {
	let t = e.updates, n = e.update_job?.state ?? "idle", r = !t || t.state === "unchecked" && !t.checked_at && n === "idle", i = +!!t?.package_kind + (r ? 0 : +!!t?.checked_at + (t?.state === "unchecked" ? 0 : 1) + (n === "idle" ? 0 : 1)), a = e.storage, o = e.automatic_updates;
	return {
		automatic: !!o?.available,
		autoDownload: !!o?.download_available,
		startup: !!e.startup?.available,
		desktopShortcut: !!(e.startup?.available && e.windows),
		relocate: !!a?.relocation.available,
		releaseFacts: t?.package_kind ? 5 : 4,
		releaseNotes: i,
		startupNote: !!e.startup?.message,
		desktopNote: !!e.startup?.desktop_message,
		storage: !!a,
		storageRows: a?.usage?.categories.length ?? 0,
		storageNotes: a && !a.relocation.available ? 1 : 0,
		reporting: !!e.remote_reporting,
		reportingIdle: !(!e.remote_reporting || e.remote_reporting.available),
		sharingIdle: !(!e.library_sharing || e.library_sharing.available),
		facts: e.facts.map((e) => e.term),
		uninstall: !!e.uninstall,
		uninstallHelp: !!e.uninstall?.available
	};
}
// src/react/settings/configuration-page.tsx
function bm({ receipt: e, reopenTutorial: t, section: n = "", diagnostics: r }) {
	let i = X({
		queryKey: Xe,
		queryFn: ({ signal: e }) => xr(e)
	}), a = i.data;
	return a ? /* @__PURE__ */ (0, $.jsx)(wm, {
		data: a,
		receipt: e,
		reopenTutorial: t,
		section: n,
		diagnostics: r,
		refreshing: i.isFetching,
		reload: () => {
			i.refetch({ cancelRefetch: !1 });
		}
	}) : /* @__PURE__ */ (0, $.jsx)("div", {
		className: "ui-configpage",
		children: /* @__PURE__ */ (0, $.jsx)(z, {
			tone: "error",
			title: J("settings:configurationPage.loadFailedTitle"),
			children: i.error ? K(i.error) : J("settings:configurationPage.loadFailed")
		})
	});
}
function xm({ data: e, sections: t, reload: n, refreshing: r }) {
	return /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: t.map((t) => {
		let i = e.section_errors?.[t];
		return i ? /* @__PURE__ */ (0, $.jsx)(z, {
			tone: "error",
			title: i.title,
			action: /* @__PURE__ */ (0, $.jsx)(N, {
				variant: "secondary",
				size: "small",
				onClick: n,
				...G(r),
				children: J("settings:shared.reload")
			}),
			children: i.message
		}, t) : null;
	}) });
}
var Sm = "(max-width:1100px)", Cm = 0;
function wm({ data: e, receipt: t, reopenTutorial: n, section: r, diagnostics: i, reload: a, refreshing: o }) {
	let [s] = (0, Z.useState)(() => `board-tabs-${++Cm}`), [c, l] = (0, Z.useState)(r), u = (0, Z.useRef)(null), d = (0, Z.useRef)(null), f = (0, Z.useRef)(c);
	(0, Z.useEffect)(() => {
		l(r);
	}, [r]), (0, Z.useEffect)(() => {
		let t = _m(e);
		t && Si("downloads", t), Si("network", vm(e)), Si("maintenance", ym(e));
	}, [e]), (0, Z.useLayoutEffect)(() => {
		let e = d.current, t = u.current, n = () => t.style.setProperty("--settings-nav-height", `${e.offsetHeight}px`);
		n();
		let r = new ResizeObserver(n);
		return r.observe(e), () => r.disconnect();
	}, []), (0, Z.useLayoutEffect)(() => {
		if (f.current === c) return;
		f.current = c;
		let e = u.current?.querySelector(".ui-board-local-nav"), t = u.current?.querySelector(".ui-board-group-active");
		if (!e || !t) return;
		let n = parseFloat(getComputedStyle(e).top);
		if (!Number.isFinite(n) || e.getBoundingClientRect().top > n + 1) return;
		let r = matchMedia(Sm).matches ? e.getBoundingClientRect().bottom + 8 : n;
		window.scrollTo(0, Math.max(0, window.scrollY + t.getBoundingClientRect().top - r));
	}, [c]);
	let p = (e) => {
		l(e), Bi(zi(e), {
			replace: !0,
			state: fi.navigation.location.state
		});
	}, [m, h] = (0, Z.useState)(() => matchMedia(Sm).matches);
	(0, Z.useEffect)(() => {
		let e = matchMedia(Sm), t = () => h(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let g = {
		data: e,
		receipt: t
	}, _ = (t) => /* @__PURE__ */ (0, $.jsx)(xm, {
		data: e,
		sections: t,
		reload: a,
		refreshing: o
	}), v = [
		"peach_proxy",
		"access",
		"tunnel",
		"push_discovery",
		...e.editable && e.port_editable !== !1 ? ["media_sources"] : []
	], y = !!(e.peach_proxy || e.access || e.tunnel || e.editable && e.port_editable !== !1 || v.some((t) => e.section_errors?.[t])), b = e.downloads, x = [
		{
			id: "library",
			title: Ze.library,
			body: (e) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [_([
				"media_sources",
				"library_count",
				"mount_dependencies"
			]), /* @__PURE__ */ (0, $.jsx)(Kf, {
				...g,
				active: e
			})] })
		},
		{
			id: "sources",
			title: Ze.subscriptions,
			body: (e) => /* @__PURE__ */ (0, $.jsx)(mm, {
				...g,
				active: e,
				issues: _(["entry_links"])
			})
		},
		{
			id: "ai",
			title: Ze.ai,
			body: (e) => /* @__PURE__ */ (0, $.jsx)(Ve, {
				active: e,
				receipt: t
			})
		},
		...b || e.section_errors?.downloads ? [{
			id: "downloads",
			title: Ze.downloads,
			body: (e) => /* @__PURE__ */ (0, $.jsx)(Vl, {
				initial: b,
				receipt: t,
				active: e,
				issues: _(["downloads"])
			})
		}] : [],
		...y ? [{
			id: "network",
			title: Ze.network,
			body: () => /* @__PURE__ */ (0, $.jsx)(Fp, {
				...g,
				issues: _(v)
			})
		}] : [],
		{
			id: "maintenance",
			title: Ze.maintenance,
			body: (e) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [_([
				"startup",
				"uninstall",
				"storage",
				"remote_reporting",
				"library_sharing",
				"updates",
				"update_job",
				"automatic_updates",
				"facts"
			]), /* @__PURE__ */ (0, $.jsx)(Ud, {
				...g,
				active: e,
				reopenTutorial: n
			})] })
		},
		{
			id: "diagnostics",
			title: Ze.diagnostics,
			body: (e) => e ? i : void 0
		}
	], S = Math.max(0, x.findIndex((e) => e.title === ji(c)));
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		ref: u,
		className: "ui-configpage",
		children: [/* @__PURE__ */ (0, $.jsx)("div", {
			ref: d,
			className: "ui-board-local-nav",
			"data-section-nav": "",
			children: /* @__PURE__ */ (0, $.jsx)(zn, {
				group: "configuration",
				label: J("settings:configurationPage.sectionsLabel"),
				value: x[S].id,
				tabs: x.map(({ id: e, title: t }) => ({
					value: e,
					label: t
				})),
				sectionItems: !0,
				panelPrefix: s,
				orientation: m ? "horizontal" : "vertical",
				className: "",
				onChange: (e) => p(x.find((t) => t.id === e).title)
			})
		}), x.map(({ id: e, title: t, body: n }, r) => {
			let i = {
				index: r,
				id: `${s}-panel-${e}`,
				labelledBy: `${s}-tab-${e}`,
				active: r === S
			}, a = fr(e);
			return /* @__PURE__ */ (0, $.jsxs)("div", {
				...gm(i),
				children: [/* @__PURE__ */ (0, $.jsxs)("header", {
					className: "flex min-w-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)("h2", {
						className: "text-title-2-medium text-text-primary",
						"data-copy-key": `navigation.configurationSections.${e === "sources" ? "feeds" : e}`,
						children: t
					}), /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary select-text",
						"data-copy-key": "settings." + a,
						children: J("settings:" + a)
					})]
				}), n(i.active)]
			}, e);
		})]
	});
}
export { bm as ConfigurationPage };

//# debugId=3d0bd78e-6c8c-4712-81d6-34880bb1595e