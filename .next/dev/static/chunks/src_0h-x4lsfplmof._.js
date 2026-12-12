(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/WardrobeHero.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>WardrobeHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/wardrobe.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function WardrobeHero() {
    _s();
    const [cur, setCur] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [displayCur, setDisplayCur] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isSwapping, setIsSwapping] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isDetail, setIsDetail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const frameRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const railSvgRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const navRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const floorShadowRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const garmentsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const garmentElsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const leftIndexRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const infoRuleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const viewDetailsBtnRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pagerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const footerTagRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const hintBarRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const detailPanelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const panelBoxRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const photoRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const tabBtnRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    // Mutable refs for 60fps imperative rail/hover/animation state
    const curRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const hoverSlotRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(-1);
    const isDetailRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const isMobileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const frameScaleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(1);
    const reducedMotionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const lastStepTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const wheelAccumRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const swapTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const detailAnimTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const clickFollowTimersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const exitingPiecesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const touchStartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0,
        handled: false
    });
    const layout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[layout]": ()=>{
            const activeCur = curRef.current;
            const frontItem = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ITEMS"][activeCur];
            if (floorShadowRef.current) {
                floorShadowRef.current.style.top = `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["railY"])(352) + frontItem.h * 0.93 - 26}px`;
            }
            for(let i = 0; i < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ITEMS"].length; i++){
                const el = garmentElsRef.current[i];
                if (!el) continue;
                const item = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ITEMS"][i];
                if (exitingPiecesRef.current.has(i)) {
                    const xOff = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["slotX"])(-1.3);
                    const sOff = 0.93;
                    const tx = xOff - (item.hookX - item.x);
                    const ty = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["railY"])(xOff) - 9 * sOff;
                    el.style.zIndex = '110';
                    el.style.opacity = '0';
                    el.style.filter = 'none';
                    el.style.transform = `translate(${tx}px, ${ty}px) rotate(0deg) scale(${sOff})`;
                    continue;
                }
                const slot = (i - activeCur + 12) % 12;
                let xPos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["slotX"])(slot);
                let s = slot === 0 ? 0.93 : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scaleForX"])(xPos);
                let dx = 0;
                let dy = 0;
                let rot = 0;
                let opacity = 1;
                let filter = 'none';
                if (isDetailRef.current && slot > 0) {
                    xPos = 352 + (xPos - 352) * 0.36;
                    s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scaleForX"])(xPos);
                    opacity = 0.62;
                    filter = 'blur(7px) saturate(.55) brightness(1.04)';
                } else if (!isDetailRef.current && hoverSlotRef.current > 0) {
                    if (slot === hoverSlotRef.current) {
                        dx = 38 * s;
                        dy = 6;
                        rot = -6;
                        s = s * 1.035;
                    } else if (slot > hoverSlotRef.current) {
                        dx = 18 * s;
                    }
                }
                const tx = xPos - (item.hookX - item.x) + dx;
                const ty = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["railY"])(xPos) - 9 * s + dy;
                el.style.zIndex = String(100 - slot);
                el.style.opacity = String(opacity);
                el.style.filter = filter;
                el.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${s})`;
            }
        }
    }["WardrobeHero.useCallback[layout]"], []);
    const updatePanelPhotos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[updatePanelPhotos]": (targetCur)=>{
            const box = panelBoxRef.current;
            if (!box) return;
            const boxW = box.clientWidth || 270;
            const boxH = box.clientHeight || 470;
            const item = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ITEMS"][targetCur];
            const [p0, p1, p2] = photoRefs.current;
            if (!p0 || !p1 || !p2) return;
            if (targetCur === 0) {
                const s0 = boxW / 990;
                const h0 = Math.round(1007 * s0);
                p0.style.width = `${boxW}px`;
                p0.style.height = `${h0}px`;
                p0.style.left = '0px';
                p0.style.top = `${Math.round((boxH - h0) / 2)}px`;
                p0.style.backgroundImage = `url(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_SMOCK"]})`;
                p0.style.backgroundSize = `${2048 * s0}px ${2048 * s0}px`;
                p0.style.backgroundPosition = '0px 0px';
                const sCover = Math.max(boxW, boxH) / 995;
                const bgSize = `${2048 * sCover}px ${2048 * sCover}px`;
                p1.style.width = `${boxW}px`;
                p1.style.height = `${boxH}px`;
                p1.style.left = '0px';
                p1.style.top = '0px';
                p1.style.backgroundImage = `url(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_SMOCK"]})`;
                p1.style.backgroundSize = bgSize;
                p1.style.backgroundPosition = `${(boxW - 995 * sCover) / 2 - 6 * sCover}px ${(boxH - 995 * sCover) / 2 - 1047 * sCover}px`;
                p2.style.width = `${boxW}px`;
                p2.style.height = `${boxH}px`;
                p2.style.left = '0px';
                p2.style.top = '0px';
                p2.style.backgroundImage = `url(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_SMOCK"]})`;
                p2.style.backgroundSize = bgSize;
                p2.style.backgroundPosition = `${(boxW - 995 * sCover) / 2 - 1047 * sCover}px ${(boxH - 995 * sCover) / 2 - 6 * sCover}px`;
            } else {
                const s0 = Math.min(boxW * 0.9 / item.w, boxH * 0.88 / item.h);
                const pw = item.w * s0;
                const ph = item.h * s0;
                p0.style.width = `${pw}px`;
                p0.style.height = `${ph}px`;
                p0.style.left = `${(boxW - pw) / 2}px`;
                p0.style.top = `${(boxH - ph) / 2}px`;
                p0.style.backgroundImage = `url(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_SPRITE"]})`;
                p0.style.backgroundSize = `${3312 * s0}px ${2480 * s0}px`;
                p0.style.backgroundPosition = `${-item.x * s0}px ${-item.y * s0}px`;
                const col = targetCur % 4;
                const row = Math.floor(targetCur / 4);
                const applyGridCell = {
                    "WardrobeHero.useCallback[updatePanelPhotos].applyGridCell": (photoEl, sheetUrl, cols, rows)=>{
                        const [x0, x1] = cols[col];
                        const [y0, y1] = rows[row];
                        const cx = x0 + 6;
                        const cy = y0 + 6;
                        const cw = x1 - x0 - 12;
                        const ch = y1 - y0 - 12;
                        const sc = Math.max(boxW / cw, boxH / ch);
                        photoEl.style.width = `${boxW}px`;
                        photoEl.style.height = `${boxH}px`;
                        photoEl.style.left = '0px';
                        photoEl.style.top = '0px';
                        photoEl.style.backgroundImage = `url(${sheetUrl})`;
                        photoEl.style.backgroundSize = `${3312 * sc}px ${2480 * sc}px`;
                        photoEl.style.backgroundPosition = `${(boxW - cw * sc) / 2 - cx * sc}px ${(boxH - ch * sc) / 2 - cy * sc}px`;
                    }
                }["WardrobeHero.useCallback[updatePanelPhotos].applyGridCell"];
                applyGridCell(p1, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_FABRIC"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FAB_COLS"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FAB_ROWS"]);
                applyGridCell(p2, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_DETAIL"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DET_COLS"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DET_ROWS"]);
            }
        }
    }["WardrobeHero.useCallback[updatePanelPhotos]"], []);
    const clearClickFollow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[clearClickFollow]": ()=>{
            clickFollowTimersRef.current.forEach({
                "WardrobeHero.useCallback[clearClickFollow]": (id)=>clearTimeout(id)
            }["WardrobeHero.useCallback[clearClickFollow]"]);
            clickFollowTimersRef.current = [];
        }
    }["WardrobeHero.useCallback[clearClickFollow]"], []);
    const triggerTextSwap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[triggerTextSwap]": (nextCur)=>{
            if (reducedMotionRef.current) {
                setDisplayCur(nextCur);
                return;
            }
            if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
            setIsSwapping(true);
            swapTimerRef.current = setTimeout({
                "WardrobeHero.useCallback[triggerTextSwap]": ()=>{
                    setDisplayCur(nextCur);
                    setIsSwapping(false);
                }
            }["WardrobeHero.useCallback[triggerTextSwap]"], 140);
        }
    }["WardrobeHero.useCallback[triggerTextSwap]"], []);
    const stepForward = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[stepForward]": (fromUser = true)=>{
            if (fromUser) clearClickFollow();
            hoverSlotRef.current = -1;
            if (stageRef.current) stageRef.current.style.cursor = '';
            const oldFront = curRef.current;
            const nextCur = (oldFront + 1) % 12;
            curRef.current = nextCur;
            setCur(nextCur);
            if (!reducedMotionRef.current) {
                exitingPiecesRef.current.add(oldFront);
                layout();
                setTimeout({
                    "WardrobeHero.useCallback[stepForward]": ()=>{
                        exitingPiecesRef.current.delete(oldFront);
                        const el = garmentElsRef.current[oldFront];
                        if (el) {
                            el.classList.add('no-trans');
                            layout();
                            el.style.opacity = '0';
                            void el.offsetWidth;
                            el.classList.remove('no-trans');
                        }
                        layout();
                    }
                }["WardrobeHero.useCallback[stepForward]"], 360);
            } else {
                layout();
            }
            triggerTextSwap(nextCur);
            if (isDetailRef.current) updatePanelPhotos(nextCur);
        }
    }["WardrobeHero.useCallback[stepForward]"], [
        clearClickFollow,
        layout,
        triggerTextSwap,
        updatePanelPhotos
    ]);
    const stepBackward = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[stepBackward]": ()=>{
            clearClickFollow();
            hoverSlotRef.current = -1;
            if (stageRef.current) stageRef.current.style.cursor = '';
            const incoming = (curRef.current - 1 + 12) % 12;
            curRef.current = incoming;
            setCur(incoming);
            if (!reducedMotionRef.current) {
                const el = garmentElsRef.current[incoming];
                const item = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ITEMS"][incoming];
                if (el) {
                    const xOff = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["slotX"])(-1.3);
                    const sOff = 0.93;
                    el.classList.add('no-trans');
                    el.style.zIndex = '120';
                    el.style.opacity = '0';
                    el.style.filter = 'none';
                    el.style.transform = `translate(${xOff - (item.hookX - item.x)}px, ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["railY"])(xOff) - 9 * sOff}px) rotate(0deg) scale(${sOff})`;
                    void el.offsetWidth;
                    el.classList.remove('no-trans');
                }
            }
            layout();
            triggerTextSwap(incoming);
            if (isDetailRef.current) updatePanelPhotos(incoming);
        }
    }["WardrobeHero.useCallback[stepBackward]"], [
        clearClickFollow,
        layout,
        triggerTextSwap,
        updatePanelPhotos
    ]);
    const throttledStep = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[throttledStep]": (dir)=>{
            const now = performance.now();
            if (now - lastStepTimeRef.current < 95) return;
            lastStepTimeRef.current = now;
            if (dir > 0) stepForward(true);
            else stepBackward();
        }
    }["WardrobeHero.useCallback[throttledStep]"], [
        stepBackward,
        stepForward
    ]);
    const openDetail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[openDetail]": ()=>{
            if (isDetailRef.current) return;
            clearClickFollow();
            hoverSlotRef.current = -1;
            if (stageRef.current) stageRef.current.style.cursor = '';
            isDetailRef.current = true;
            setIsDetail(true);
            setActiveTab(0);
            if (!reducedMotionRef.current && garmentsRef.current) {
                if (detailAnimTimerRef.current) clearTimeout(detailAnimTimerRef.current);
                garmentsRef.current.classList.add('detail-anim');
                detailAnimTimerRef.current = setTimeout({
                    "WardrobeHero.useCallback[openDetail]": ()=>{
                        garmentsRef.current?.classList.remove('detail-anim');
                    }
                }["WardrobeHero.useCallback[openDetail]"], 760);
            }
            document.body.classList.add('detail');
            layout();
            requestAnimationFrame({
                "WardrobeHero.useCallback[openDetail]": ()=>{
                    updatePanelPhotos(curRef.current);
                    if (isMobileRef.current && detailPanelRef.current) {
                        detailPanelRef.current.scrollIntoView({
                            behavior: reducedMotionRef.current ? 'auto' : 'smooth',
                            block: 'start'
                        });
                    }
                }
            }["WardrobeHero.useCallback[openDetail]"]);
        }
    }["WardrobeHero.useCallback[openDetail]"], [
        clearClickFollow,
        layout,
        updatePanelPhotos
    ]);
    const closeDetail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[closeDetail]": ()=>{
            if (!isDetailRef.current) return;
            isDetailRef.current = false;
            setIsDetail(false);
            if (!reducedMotionRef.current && garmentsRef.current) {
                if (detailAnimTimerRef.current) clearTimeout(detailAnimTimerRef.current);
                garmentsRef.current.classList.add('detail-anim');
                detailAnimTimerRef.current = setTimeout({
                    "WardrobeHero.useCallback[closeDetail]": ()=>{
                        garmentsRef.current?.classList.remove('detail-anim');
                    }
                }["WardrobeHero.useCallback[closeDetail]"], 760);
            }
            document.body.classList.remove('detail');
            layout();
        }
    }["WardrobeHero.useCallback[closeDetail]"], [
        layout
    ]);
    const hitTest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[hitTest]": (clientX, clientY)=>{
            const frame = frameRef.current;
            if (!frame) return null;
            const rect = frame.getBoundingClientRect();
            const px = (clientX - rect.left) / frameScaleRef.current;
            const py = (clientY - rect.top) / frameScaleRef.current;
            const activeCur = curRef.current;
            const front = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ITEMS"][activeCur];
            const fX = 352;
            const fS = 0.93;
            const fLeft = fX - (front.hookX - front.x) * fS;
            const fRight = fX + (front.x + front.w - front.hookX) * fS;
            const fTop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["railY"])(fX) - 9 * fS;
            const fBottom = fTop + front.h * fS;
            if (px >= fLeft + 30 && px <= fRight - 20 && py >= fTop + 60 && py <= fBottom) {
                return {
                    type: 'front',
                    slot: 0
                };
            }
            if (isDetailRef.current) return null;
            for(let s = 1; s < 12; s++){
                const idx = (activeCur + s) % 12;
                const item = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ITEMS"][idx];
                const xPos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["slotX"])(s);
                const sc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scaleForX"])(xPos);
                const right = xPos + (item.x + item.w - item.hookX) * sc;
                if (right - 6 >= px) {
                    const top = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["railY"])(xPos) - 9 * sc;
                    const bottom = top + item.h * sc;
                    if (py >= top + 40 && py <= bottom - 10 && px > fRight - 20) {
                        return {
                            type: 'rail',
                            slot: s
                        };
                    }
                    return null;
                }
            }
            return null;
        }
    }["WardrobeHero.useCallback[hitTest]"], []);
    const handleStageTap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WardrobeHero.useCallback[handleStageTap]": (clientX, clientY)=>{
            const hit = hitTest(clientX, clientY);
            if (!hit) return;
            if (hit.type === 'front') {
                if (isDetailRef.current) closeDetail();
                else openDetail();
            } else if (hit.type === 'rail') {
                clearClickFollow();
                hoverSlotRef.current = hit.slot;
                layout();
                const steps = hit.slot;
                const startTimer = setTimeout({
                    "WardrobeHero.useCallback[handleStageTap].startTimer": ()=>{
                        for(let s = 0; s < steps; s++){
                            const t = setTimeout({
                                "WardrobeHero.useCallback[handleStageTap].startTimer.t": ()=>stepForward(false)
                            }["WardrobeHero.useCallback[handleStageTap].startTimer.t"], s * 120);
                            clickFollowTimersRef.current.push(t);
                        }
                    }
                }["WardrobeHero.useCallback[handleStageTap].startTimer"], 260);
                clickFollowTimersRef.current.push(startTimer);
            }
        }
    }["WardrobeHero.useCallback[handleStageTap]"], [
        clearClickFollow,
        closeDetail,
        hitTest,
        layout,
        openDetail,
        stepForward
    ]);
    // Initialize, resize, preload, opening animation, and global listeners
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WardrobeHero.useEffect": ()=>{
            reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const canHover = window.matchMedia('(hover: hover)').matches;
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_SPRITE"],
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_SMOCK"],
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_FABRIC"],
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_DETAIL"]
            ].forEach({
                "WardrobeHero.useEffect": (src)=>{
                    const img = new Image();
                    img.src = src;
                }
            }["WardrobeHero.useEffect"]);
            const handleResize = {
                "WardrobeHero.useEffect.handleResize": ()=>{
                    const vw = window.innerWidth;
                    const vh = window.innerHeight;
                    const ns = Math.max(0.62, Math.min(1, vw / 1440));
                    document.documentElement.style.setProperty('--ns', String(ns));
                    const nowMobile = vw <= 820;
                    if (nowMobile !== isMobileRef.current) {
                        isMobileRef.current = nowMobile;
                        setIsMobile(nowMobile);
                    }
                    const frame = frameRef.current;
                    const stage = stageRef.current;
                    if (frame && stage) {
                        if (nowMobile) {
                            const stageH = stage.clientHeight || Math.max(430, vh * 0.64);
                            const sc = stageH / 780;
                            frameScaleRef.current = sc;
                            const left = Math.min(0, Math.max(vw - 1100 * sc, (vw - 760 * sc) / 2 - 40 * sc));
                            const top = -stageH / 2 - 20 * sc;
                            frame.style.left = '0px';
                            frame.style.top = '50%';
                            frame.style.transform = `translate(${left}px, ${top}px) scale(${sc})`;
                        } else {
                            const sc = Math.min(Math.max(vw / 1440, vh / 900), vh / 870, vw / 1380);
                            frameScaleRef.current = sc;
                            frame.style.left = '50%';
                            frame.style.top = '50%';
                            frame.style.transform = `translate(${-720 * sc}px, ${-450 * sc}px) scale(${sc})`;
                        }
                    }
                    if (isDetailRef.current) {
                        requestAnimationFrame({
                            "WardrobeHero.useEffect.handleResize": ()=>updatePanelPhotos(curRef.current)
                        }["WardrobeHero.useEffect.handleResize"]);
                    }
                }
            }["WardrobeHero.useEffect.handleResize"];
            handleResize();
            layout();
            updatePanelPhotos(0);
            // Opening animation
            const failsafe = setTimeout({
                "WardrobeHero.useEffect.failsafe": ()=>document.documentElement.classList.remove('pre')
            }["WardrobeHero.useEffect.failsafe"], 4000);
            if (document.documentElement.classList.contains('pre') && !reducedMotionRef.current) {
                const ease = 'cubic-bezier(.2,.75,.2,1)';
                document.documentElement.classList.remove('pre');
                railSvgRef.current?.animate([
                    {
                        opacity: 0,
                        clipPath: 'inset(0 100% 0 0)'
                    },
                    {
                        opacity: 1,
                        clipPath: 'inset(0 0% 0 0)'
                    }
                ], {
                    duration: 1000,
                    delay: 100,
                    easing: ease,
                    fill: 'backwards'
                });
                navRef.current?.animate([
                    {
                        opacity: 0
                    },
                    {
                        opacity: 1
                    }
                ], {
                    duration: 900,
                    delay: 200,
                    easing: ease,
                    fill: 'backwards'
                });
                floorShadowRef.current?.animate([
                    {
                        opacity: 0
                    },
                    {
                        opacity: 1
                    }
                ], {
                    duration: 900,
                    delay: 250,
                    easing: ease,
                    fill: 'backwards'
                });
                for(let slot = 0; slot < 12; slot++){
                    const el = garmentElsRef.current[(curRef.current + slot) % 12];
                    el?.animate([
                        {
                            opacity: 0,
                            translate: '0px -14px'
                        },
                        {
                            opacity: 1,
                            translate: '0px 0px'
                        }
                    ], {
                        duration: 900,
                        delay: 250 + slot * 35,
                        easing: ease,
                        fill: 'backwards'
                    });
                }
                const revealLines = Array.from(document.querySelectorAll('.reveal-line'));
                revealLines.forEach({
                    "WardrobeHero.useEffect": (line, idx)=>{
                        line.animate([
                            {
                                transform: 'translateY(105%)',
                                opacity: 0
                            },
                            {
                                transform: 'translateY(0%)',
                                opacity: 1
                            }
                        ], {
                            duration: 1000,
                            delay: 650 + idx * 70,
                            easing: ease,
                            fill: 'backwards'
                        });
                    }
                }["WardrobeHero.useEffect"]);
                [
                    leftIndexRef.current,
                    infoRuleRef.current,
                    viewDetailsBtnRef.current,
                    pagerRef.current,
                    footerTagRef.current,
                    hintBarRef.current
                ].forEach({
                    "WardrobeHero.useEffect": (el, idx)=>{
                        el?.animate([
                            {
                                opacity: 0
                            },
                            {
                                opacity: 1
                            }
                        ], {
                            duration: 900,
                            delay: 900 + idx * 70,
                            easing: ease,
                            fill: 'backwards'
                        });
                    }
                }["WardrobeHero.useEffect"]);
            } else {
                document.documentElement.classList.remove('pre');
            }
            const onWheel = {
                "WardrobeHero.useEffect.onWheel": (e)=>{
                    if (isMobileRef.current) return;
                    e.preventDefault();
                    wheelAccumRef.current += e.deltaY + e.deltaX;
                    if (Math.abs(wheelAccumRef.current) >= 40) {
                        const dir = wheelAccumRef.current > 0 ? 1 : -1;
                        wheelAccumRef.current = 0;
                        throttledStep(dir);
                    }
                }
            }["WardrobeHero.useEffect.onWheel"];
            const onKeyDown = {
                "WardrobeHero.useEffect.onKeyDown": (e)=>{
                    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                        e.preventDefault();
                        throttledStep(1);
                    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        throttledStep(-1);
                    } else if (e.key === 'Escape' && isDetailRef.current) {
                        closeDetail();
                    }
                }
            }["WardrobeHero.useEffect.onKeyDown"];
            const stage = stageRef.current;
            const onMouseMove = {
                "WardrobeHero.useEffect.onMouseMove": (e)=>{
                    if (!canHover || isMobileRef.current || isDetailRef.current || !stage) return;
                    if (e.target?.closest('.frame-ui > *')) {
                        if (hoverSlotRef.current !== -1) {
                            hoverSlotRef.current = -1;
                            stage.style.cursor = '';
                            layout();
                        }
                        return;
                    }
                    const hit = hitTest(e.clientX, e.clientY);
                    if (!hit) {
                        stage.style.cursor = '';
                        if (hoverSlotRef.current !== -1) {
                            hoverSlotRef.current = -1;
                            layout();
                        }
                        return;
                    }
                    stage.style.cursor = 'pointer';
                    const nextHover = hit.type === 'rail' ? hit.slot : -1;
                    if (nextHover !== hoverSlotRef.current) {
                        hoverSlotRef.current = nextHover;
                        layout();
                    }
                }
            }["WardrobeHero.useEffect.onMouseMove"];
            const onMouseLeave = {
                "WardrobeHero.useEffect.onMouseLeave": ()=>{
                    if (hoverSlotRef.current !== -1 && stage) {
                        hoverSlotRef.current = -1;
                        stage.style.cursor = '';
                        layout();
                    }
                }
            }["WardrobeHero.useEffect.onMouseLeave"];
            window.addEventListener('resize', handleResize);
            window.addEventListener('wheel', onWheel, {
                passive: false
            });
            window.addEventListener('keydown', onKeyDown);
            stage?.addEventListener('mousemove', onMouseMove);
            stage?.addEventListener('mouseleave', onMouseLeave);
            return ({
                "WardrobeHero.useEffect": ()=>{
                    clearTimeout(failsafe);
                    document.body.classList.remove('detail');
                    window.removeEventListener('resize', handleResize);
                    window.removeEventListener('wheel', onWheel);
                    window.removeEventListener('keydown', onKeyDown);
                    stage?.removeEventListener('mousemove', onMouseMove);
                    stage?.removeEventListener('mouseleave', onMouseLeave);
                }
            })["WardrobeHero.useEffect"];
        }
    }["WardrobeHero.useEffect"], [
        closeDetail,
        hitTest,
        layout,
        throttledStep,
        updatePanelPhotos
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WardrobeHero.useEffect": ()=>{
            if (isDetail) {
                requestAnimationFrame({
                    "WardrobeHero.useEffect": ()=>updatePanelPhotos(cur)
                }["WardrobeHero.useEffect"]);
            }
        }
    }["WardrobeHero.useEffect"], [
        cur,
        isDetail,
        isMobile,
        updatePanelPhotos
    ]);
    const item = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ITEMS"][displayCur];
    const counterStr = `${String(displayCur + 1).padStart(2, '0')} / 12`;
    const indexStr = String(cur + 1).padStart(2, '0');
    const swapClass = `swap-item${isSwapping ? ' swapping' : ''}`;
    const infoAndPanel = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "info-col",
                "aria-live": "polite",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "reveal-mask",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "counter reveal-line",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: swapClass,
                                children: counterStr
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 618,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/WardrobeHero.tsx",
                            lineNumber: 617,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 616,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "product-title",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "reveal-mask title-line",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `reveal-line ${swapClass}`,
                                    children: item.t1
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 624,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 623,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "reveal-mask title-line",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `reveal-line ${swapClass}`,
                                    children: item.t2
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 627,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 626,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 622,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "info-rule",
                        ref: infoRuleRef
                    }, void 0, false, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 631,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "product-desc",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "reveal-mask desc-line",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `reveal-line ${swapClass}`,
                                    children: item.d1
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 635,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 634,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "reveal-mask desc-line",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `reveal-line ${swapClass}`,
                                    children: item.d2
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 638,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 637,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 633,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                        className: "specs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "reveal-mask",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "spec-row reveal-line",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            className: "spec-label",
                                            children: "MATERIAL"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 645,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            className: `spec-value ${swapClass}`,
                                            children: item.mat
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 646,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 644,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 643,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "reveal-mask",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "spec-row reveal-line",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            className: "spec-label",
                                            children: "COLOUR"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 651,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            className: `spec-value ${swapClass}`,
                                            children: item.col
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 652,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 650,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 649,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "reveal-mask",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "spec-row reveal-line",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            className: "spec-label",
                                            children: "SIZE"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 657,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            className: `spec-value ${swapClass}`,
                                            children: item.size
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 658,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 656,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 655,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 642,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "view-details-btn",
                        ref: viewDetailsBtnRef,
                        onClick: openDetail,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "VIEW DETAILS"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 669,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                width: "10",
                                height: "10",
                                viewBox: "0 0 10 10",
                                fill: "none",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M1.5 8.5L8.5 1.5M8.5 1.5H2.5M8.5 1.5V7.5",
                                    stroke: "currentColor",
                                    strokeWidth: "1"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 671,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 670,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 663,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/WardrobeHero.tsx",
                lineNumber: 615,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pager",
                ref: pagerRef,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "pager-btn",
                        "aria-label": "Previous garment",
                        onClick: ()=>throttledStep(-1),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "36",
                            height: "12",
                            viewBox: "0 0 36 12",
                            fill: "none",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M35 6H2M2 6L7 1.5M2 6L7 10.5",
                                stroke: "currentColor",
                                strokeWidth: "1"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 684,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/WardrobeHero.tsx",
                            lineNumber: 683,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 677,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `pager-counter ${swapClass}`,
                        children: counterStr
                    }, void 0, false, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 687,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "pager-btn",
                        "aria-label": "Next garment",
                        onClick: ()=>throttledStep(1),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "36",
                            height: "12",
                            viewBox: "0 0 36 12",
                            fill: "none",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M1 6H34M34 6L29 1.5M34 6L29 10.5",
                                stroke: "currentColor",
                                strokeWidth: "1"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 695,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/WardrobeHero.tsx",
                            lineNumber: 694,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 688,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/WardrobeHero.tsx",
                lineNumber: 676,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "detail-panel",
                ref: detailPanelRef,
                "aria-label": "Garment details",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "back-btn",
                        onClick: closeDetail,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "BACK TO COLLECTION"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 702,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                width: "9",
                                height: "9",
                                viewBox: "0 0 9 9",
                                fill: "none",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M1 1L8 8M8 1L1 8",
                                    stroke: "currentColor",
                                    strokeWidth: "1"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 704,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 703,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 701,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel-meta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TABS"][activeTab].name
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 709,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TABS"][activeTab].count
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 710,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 708,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel-tabs",
                        role: "tablist",
                        "aria-label": "Detail views",
                        children: [
                            '01 / ON HANGER',
                            '02 / FABRIC',
                            '03 / DETAIL'
                        ].map((label, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "panel-tab",
                                role: "tab",
                                id: `tabBtn${idx}`,
                                "aria-selected": activeTab === idx,
                                tabIndex: activeTab === idx ? 0 : -1,
                                ref: (el)=>{
                                    tabBtnRefs.current[idx] = el;
                                },
                                onClick: ()=>setActiveTab(idx),
                                onKeyDown: (e)=>{
                                    let nextIdx = null;
                                    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % 3;
                                    else if (e.key === 'ArrowLeft') nextIdx = (idx + 2) % 3;
                                    else if (e.key === 'Home') nextIdx = 0;
                                    else if (e.key === 'End') nextIdx = 2;
                                    if (nextIdx !== null) {
                                        e.preventDefault();
                                        setActiveTab(nextIdx);
                                        tabBtnRefs.current[nextIdx]?.focus();
                                    }
                                },
                                children: label
                            }, label, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 715,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 713,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel-box",
                        ref: panelBoxRef,
                        children: [
                            0,
                            1,
                            2
                        ].map((idx)=>{
                            const active = activeTab === idx;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `panel-layer${active ? ' active' : ''}`,
                                role: "tabpanel",
                                "aria-labelledby": `tabBtn${idx}`,
                                hidden: !active,
                                tabIndex: active ? 0 : undefined,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "panel-photo",
                                    ref: (el)=>{
                                        photoRefs.current[idx] = el;
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 757,
                                    columnNumber: 17
                                }, this)
                            }, idx, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 749,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 745,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "panel-caption",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TABS"][activeTab].caption
                    }, void 0, false, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 768,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel-scroll-track",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "panel-scroll-thumb",
                            style: {
                                top: `${activeTab * 200}px`
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/WardrobeHero.tsx",
                            lineNumber: 771,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 770,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/WardrobeHero.tsx",
                lineNumber: 700,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/WardrobeHero.tsx",
        lineNumber: 614,
        columnNumber: 5
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wall",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/WardrobeHero.tsx",
                lineNumber: 779,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "nav",
                ref: navRef,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "nav-logo",
                        children: "HINA"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 782,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "nav-center",
                        "aria-label": "Primary",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#clothing",
                                className: "nav-active",
                                children: "CLOTHING"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 786,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "nav-label",
                                children: "ACCESSORY"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 789,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "nav-label",
                                children: "JOURNAL"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 790,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "nav-label",
                                children: "ABOUT"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 791,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 785,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "nav-right",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "nav-search",
                                children: "SEARCH"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 794,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "nav-menu-btn",
                                "aria-label": "Menu",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "MENU"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/WardrobeHero.tsx",
                                        lineNumber: 796,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "burger",
                                        "aria-hidden": "true",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                                lineNumber: 798,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                                lineNumber: 799,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                                lineNumber: 800,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/WardrobeHero.tsx",
                                        lineNumber: 797,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                lineNumber: 795,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WardrobeHero.tsx",
                        lineNumber: 793,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/WardrobeHero.tsx",
                lineNumber: 781,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "stage",
                ref: stageRef,
                onTouchStart: (e)=>{
                    if (e.touches.length !== 1) return;
                    touchStartRef.current = {
                        x: e.touches[0].clientX,
                        y: e.touches[0].clientY,
                        handled: false
                    };
                },
                onTouchEnd: (e)=>{
                    if (e.changedTouches.length !== 1) return;
                    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
                    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
                    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
                        touchStartRef.current.handled = true;
                        throttledStep(dx < 0 ? 1 : -1);
                    } else if (Math.abs(dx) < 12 && Math.abs(dy) < 12 && !e.target?.closest('.frame-ui > *')) {
                        touchStartRef.current.handled = true;
                        handleStageTap(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
                    }
                },
                onClick: (e)=>{
                    if (touchStartRef.current.handled) {
                        touchStartRef.current.handled = false;
                        return;
                    }
                    if (e.target?.closest('.frame-ui > *')) return;
                    handleStageTap(e.clientX, e.clientY);
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "frame",
                    ref: frameRef,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            className: "rail-svg",
                            ref: railSvgRef,
                            viewBox: "0 0 1440 900",
                            "aria-hidden": "true",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                        id: "railGrad",
                                        x1: "0",
                                        y1: "0",
                                        x2: "0",
                                        y2: "1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "0%",
                                                stopColor: "#FFFFFF"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                                lineNumber: 846,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "55%",
                                                stopColor: "#F3F1F5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                                lineNumber: 847,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "100%",
                                                stopColor: "#C9C5D0"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                                lineNumber: 848,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/WardrobeHero.tsx",
                                        lineNumber: 845,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 844,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                                    points: "250,-55.28 1062,471.61 1065,477.01 250,-37.28",
                                    fill: "url(#railGrad)"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 851,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/WardrobeHero.tsx",
                            lineNumber: 843,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "floor-shadow",
                            ref: floorShadowRef,
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/WardrobeHero.tsx",
                            lineNumber: 854,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "garments",
                            ref: garmentsRef,
                            "aria-hidden": "true",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ITEMS"].map((g, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "garment",
                                    ref: (el)=>{
                                        garmentElsRef.current[i] = el;
                                    },
                                    style: {
                                        width: `${g.w}px`,
                                        height: `${g.h}px`,
                                        backgroundImage: `url(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wardrobe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHEET_SPRITE"]})`,
                                        backgroundPosition: `${-g.x}px ${-g.y}px`,
                                        transformOrigin: `${g.hookX - g.x}px 0px`
                                    }
                                }, `${g.t1}-${g.t2}`, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 858,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/WardrobeHero.tsx",
                            lineNumber: 856,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "frame-ui",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "left-index",
                                    ref: leftIndexRef,
                                    "aria-hidden": "true",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: indexStr
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 877,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "index-track",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "index-fill",
                                                style: {
                                                    transform: `scaleY(${(cur + 1) / 12})`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                                lineNumber: 879,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 878,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "index-total",
                                            children: "12"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 881,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 876,
                                    columnNumber: 13
                                }, this),
                                !isMobile && infoAndPanel,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "footer-tag",
                                    ref: footerTagRef,
                                    children: "HINA · LITTLE WARDROBE | 07"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 886,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "hint-bar",
                                    ref: hintBarRef,
                                    "aria-hidden": "true",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "CLICK TO PEEK"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 890,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "20",
                                            height: "10",
                                            viewBox: "0 0 20 10",
                                            fill: "none",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M2 5H18M2 5L5 2M2 5L5 8M18 5L15 2M18 5L15 8",
                                                stroke: "currentColor",
                                                strokeWidth: "1"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/WardrobeHero.tsx",
                                                lineNumber: 892,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 891,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "CLICK AGAIN TO FOLLOW"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WardrobeHero.tsx",
                                            lineNumber: 898,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/WardrobeHero.tsx",
                                    lineNumber: 889,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/WardrobeHero.tsx",
                            lineNumber: 875,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/WardrobeHero.tsx",
                    lineNumber: 842,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/WardrobeHero.tsx",
                lineNumber: 806,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "mobile-info",
                children: isMobile && infoAndPanel
            }, void 0, false, {
                fileName: "[project]/src/components/WardrobeHero.tsx",
                lineNumber: 904,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/WardrobeHero.tsx",
        lineNumber: 778,
        columnNumber: 5
    }, this);
}
_s(WardrobeHero, "CODClM8tdBZh7jIEnlQHey2qC4c=");
_c = WardrobeHero;
var _c;
__turbopack_context__.k.register(_c, "WardrobeHero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/wardrobe.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DET_COLS",
    ()=>DET_COLS,
    "DET_ROWS",
    ()=>DET_ROWS,
    "FAB_COLS",
    ()=>FAB_COLS,
    "FAB_ROWS",
    ()=>FAB_ROWS,
    "ITEMS",
    ()=>ITEMS,
    "SCALE_TABLE",
    ()=>SCALE_TABLE,
    "SHEET_DETAIL",
    ()=>SHEET_DETAIL,
    "SHEET_FABRIC",
    ()=>SHEET_FABRIC,
    "SHEET_SMOCK",
    ()=>SHEET_SMOCK,
    "SHEET_SPRITE",
    ()=>SHEET_SPRITE,
    "SLOT_X",
    ()=>SLOT_X,
    "TABS",
    ()=>TABS,
    "railY",
    ()=>railY,
    "scaleForX",
    ()=>scaleForX,
    "slotX",
    ()=>slotX
]);
const proxy = (url, w)=>`https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(url)}&w=${w}&q=85`;
const SHEET_SPRITE = proxy('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_121624_09fa35c4-680e-46a5-b6a9-8acd429bce67.png', 3312);
const SHEET_SMOCK = proxy('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_121448_68442996-20c3-4f65-8f3d-56d2b6df8152.png', 2048);
const SHEET_FABRIC = proxy('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_132947_dc18692c-66e4-447b-a11e-167b3bcadefb.png', 3312);
const SHEET_DETAIL = proxy('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_132948_27322be0-e8d1-436a-a229-09ef6371cb98.png', 3312);
const ITEMS = [
    {
        x: 120,
        y: 54,
        w: 560,
        h: 742,
        hookX: 404,
        t1: 'SMOCK',
        t2: 'DRESS',
        d1: 'Soft brushed cotton with hand',
        d2: 'smocking. Made for play and naps.',
        mat: 'ORGANIC COTTON',
        col: 'PERIWINKLE / BLUSH / CLOUD',
        size: '2Y / 4Y / 6Y'
    },
    {
        x: 982,
        y: 56,
        w: 508,
        h: 708,
        hookX: 1244,
        t1: 'MUSLIN',
        t2: 'DRESS',
        d1: 'Airy double gauze with little',
        d2: 'flutter sleeves for warm days.',
        mat: 'COTTON MUSLIN',
        col: 'CLOUD WHITE',
        size: '2Y / 4Y / 6Y'
    },
    {
        x: 1792,
        y: 62,
        w: 558,
        h: 588,
        hookX: 2067,
        t1: 'POINTELLE',
        t2: 'CARDIGAN',
        d1: 'Fine pointelle knit with wooden',
        d2: 'buttons. Light and easy to layer.',
        mat: 'COTTON KNIT',
        col: 'BLUSH',
        size: '1Y / 2Y / 4Y'
    },
    {
        x: 2638,
        y: 54,
        w: 514,
        h: 726,
        hookX: 2893,
        t1: 'DENIM',
        t2: 'DUNGAREE',
        d1: 'Washed soft denim with a full',
        d2: 'skirt and adjustable straps.',
        mat: 'COTTON DENIM',
        col: 'PERIWINKLE WASH',
        size: '2Y / 4Y / 6Y'
    },
    {
        x: 110,
        y: 865,
        w: 596,
        h: 652,
        hookX: 406,
        t1: 'RUFFLE',
        t2: 'BLOUSE',
        d1: 'Crinkled cotton with a wide',
        d2: 'ruffle collar and puff sleeves.',
        mat: 'COTTON CRINKLE',
        col: 'LILAC GREY',
        size: '2Y / 4Y / 6Y'
    },
    {
        x: 938,
        y: 869,
        w: 610,
        h: 650,
        hookX: 1234,
        t1: 'BRODERIE',
        t2: 'SMOCK',
        d1: 'Broderie anglaise with frilled',
        d2: 'shoulders and a roomy cut.',
        mat: 'COTTON BRODERIE',
        col: 'CLOUD WHITE',
        size: '2Y / 4Y / 6Y'
    },
    {
        x: 1844,
        y: 855,
        w: 456,
        h: 718,
        hookX: 2067,
        t1: 'LINEN',
        t2: 'PINAFORE',
        d1: 'Washed linen with button straps',
        d2: 'and two deep patch pockets.',
        mat: 'LINEN 100%',
        col: 'BLUSH',
        size: '2Y / 4Y / 6Y'
    },
    {
        x: 2614,
        y: 861,
        w: 570,
        h: 630,
        hookX: 2895,
        t1: 'SOFT KNIT',
        t2: 'JUMPER',
        d1: 'Open-stitch cotton knit with a',
        d2: 'gentle, easy round neck.',
        mat: 'COTTON KNIT',
        col: 'PERIWINKLE',
        size: '1Y / 2Y / 4Y'
    },
    {
        x: 112,
        y: 1661,
        w: 592,
        h: 712,
        hookX: 407,
        t1: 'FRILL',
        t2: 'DRESS',
        d1: 'Pintucked cotton with frilled',
        d2: 'shoulders and elastic cuffs.',
        mat: 'ORGANIC COTTON',
        col: 'CLOUD WHITE',
        size: '2Y / 4Y / 6Y'
    },
    {
        x: 996,
        y: 1661,
        w: 492,
        h: 716,
        hookX: 1237,
        t1: 'POCKET',
        t2: 'PINAFORE',
        d1: 'Soft twill with frilled straps',
        d2: 'and pockets for small treasures.',
        mat: 'COTTON TWILL',
        col: 'LILAC GREY',
        size: '2Y / 4Y / 6Y'
    },
    {
        x: 1832,
        y: 1663,
        w: 478,
        h: 714,
        hookX: 2067,
        t1: 'GINGHAM',
        t2: 'DRESS',
        d1: 'Smocked gingham with short',
        d2: 'puff sleeves for sunny days.',
        mat: 'COTTON GINGHAM',
        col: 'BLUSH / CREAM',
        size: '2Y / 4Y / 6Y'
    },
    {
        x: 2682,
        y: 1673,
        w: 434,
        h: 630,
        hookX: 2894,
        t1: 'QUILTED',
        t2: 'VEST',
        d1: 'Lightly quilted with wooden',
        d2: 'buttons. Warm, never bulky.',
        mat: 'COTTON QUILT',
        col: 'PALE PERIWINKLE',
        size: '1Y / 2Y / 4Y'
    }
];
const FAB_COLS = [
    [
        0,
        805
    ],
    [
        836,
        1638
    ],
    [
        1668,
        2476
    ],
    [
        2506,
        3311
    ]
];
const FAB_ROWS = [
    [
        0,
        803
    ],
    [
        834,
        1633
    ],
    [
        1664,
        2479
    ]
];
const DET_COLS = [
    [
        0,
        811
    ],
    [
        842,
        1640
    ],
    [
        1671,
        2470
    ],
    [
        2501,
        3311
    ]
];
const DET_ROWS = [
    [
        0,
        804
    ],
    [
        835,
        1635
    ],
    [
        1668,
        2479
    ]
];
const SLOT_X = [
    352,
    440,
    505,
    565,
    620,
    670,
    716,
    758,
    796,
    831,
    863,
    893
];
const SCALE_TABLE = [
    [
        352,
        0.94
    ],
    [
        435,
        0.905
    ],
    [
        545,
        0.83
    ],
    [
        670,
        0.70
    ],
    [
        778,
        0.57
    ],
    [
        878,
        0.445
    ],
    [
        958,
        0.33
    ],
    [
        1045,
        0.19
    ]
];
const TABS = [
    {
        name: 'ON HANGER',
        count: '01 / 03',
        caption: 'Hung on a little wooden hanger.'
    },
    {
        name: 'FABRIC',
        count: '02 / 03',
        caption: 'Soft to the touch, washed for comfort.'
    },
    {
        name: 'DETAIL',
        count: '03 / 03',
        caption: 'Small touches, sewn to last.'
    }
];
function railY(x) {
    return 5 + 0.641 * (x - 330);
}
function slotX(slot) {
    if (slot < 0) return 352 + slot * 120;
    if (slot >= 11) return SLOT_X[11];
    const i = Math.floor(slot);
    const f = slot - i;
    return SLOT_X[i] + (SLOT_X[i + 1] - SLOT_X[i]) * f;
}
function scaleForX(x) {
    if (x <= SCALE_TABLE[0][0]) return SCALE_TABLE[0][1];
    for(let i = 1; i < SCALE_TABLE.length; i++){
        const [x1, s1] = SCALE_TABLE[i];
        if (x <= x1) {
            const [x0, s0] = SCALE_TABLE[i - 1];
            return s0 + (x - x0) / (x1 - x0) * (s1 - s0);
        }
    }
    return SCALE_TABLE[SCALE_TABLE.length - 1][1];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_0h-x4lsfplmof._.js.map