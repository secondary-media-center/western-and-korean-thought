import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { CROSS_TRADITION_BRIDGES, ERAS, THEORISTS, THREADS } from '../data/literaryTheoryData';
import type { DisplayMode, EraId, ThemeMode, ThreadIllumination } from '../types/theory';
import {
  buildThreadedStrandPath,
  type CameraState,
  clampCamera,
  computeWorldLayout,
  getCrossBridgeCurve,
  getDefaultCamera,
  getEdgeCurve,
  sampleCubicBezier,
  THREAD_LANE_ORDER,
  zoomCameraAroundPoint,
} from '../utils/canvasLayout';
import { getThemePalette } from '../utils/themePalette';
import { buildAllLineageEdges, getFullLineageReach } from '../utils/theoryGraph';
import { getActiveThreadId, getSilkThreadVisuals } from '../utils/threadState';
import { SigilSvg } from './SigilSvg';

export interface CanvasCommand {
  type: 'focusNode' | 'focusEra' | 'zoom' | 'fitAll';
  id?: string;
  eraId?: EraId;
  delta?: number;
  nonce: number;
}

interface LivingTheoryCanvasProps {
  displayMode: DisplayMode;
  themeMode: ThemeMode;
  selectedId: string;
  threadIllumination: ThreadIllumination;
  showStrandRibbons: boolean;
  bridgesSpotlight: boolean;
  matchingIds: Set<string>;
  isTouring: boolean;
  dossierOpen: boolean;
  command: CanvasCommand | null;
  onSelectTheorist: (id: string, openDossier?: boolean) => void;
  onUserInteract: () => void;
}

const NUCLEUS_RING_LABELS = [
  'ONTOLOGY',
  'EPISTEMOLOGY',
  'METAPHYSICS',
  'PHENOMENOLOGY',
  'AXIOLOGY',
  'HYPERREALITY',
] as const;

export function LivingTheoryCanvas({
  displayMode,
  themeMode,
  selectedId,
  threadIllumination,
  showStrandRibbons,
  bridgesSpotlight,
  matchingIds,
  isTouring,
  dossierOpen,
  command,
  onSelectTheorist,
  onUserInteract,
}: LivingTheoryCanvasProps) {
  const activeThreadId = getActiveThreadId(threadIllumination);
  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const [viewport, setViewport] = useState<{ w: number; h: number }>({ w: 1440, h: 840 });
  const viewportRef = useRef<{ w: number; h: number }>({ w: 1440, h: 840 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredBridgeId, setHoveredBridgeId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);

  const palette = getThemePalette(themeMode);

  const layout = useMemo(
    () => computeWorldLayout(THEORISTS, ERAS, displayMode),
    [displayMode]
  );
  const allEdges = useMemo(() => buildAllLineageEdges(THEORISTS), []);
  const reach = useMemo(
    () => getFullLineageReach(THEORISTS, selectedId),
    [selectedId]
  );

  const selectedNode = layout.nodeMap.get(selectedId);
  const selectedPrimaryColor = selectedNode
    ? palette.threadColors[selectedNode.theorist.threads[0]]
    : palette.accent;

  const selectedNodeRef = useRef(selectedNode);
  selectedNodeRef.current = selectedNode;
  const spotlightMetaRef = useRef({
    color: selectedPrimaryColor,
    alpha: palette.spotlightAlpha,
  });
  spotlightMetaRef.current = {
    color: selectedPrimaryColor,
    alpha: palette.spotlightAlpha,
  };

  const initialCamera = useMemo(
    () => getDefaultCamera(layout, 1440, 840, selectedIdRef.current),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const targetCamRef = useRef<CameraState>(initialCamera);
  const renderedCamRef = useRef<CameraState>(initialCamera);
  const rafIdRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);

  // Direct zero-rerender DOM update for 60-120fps silky smooth panning and logarithmic zooming
  const applyCameraToDom = useCallback((cam: CameraState) => {
    const vp = viewportRef.current;
    const vbW = vp.w / cam.zoom;
    const vbH = vp.h / cam.zoom;
    const vbX = cam.x - vbW / 2;
    const vbY = cam.y - vbH / 2;

    if (svgRef.current) {
      svgRef.current.setAttribute(
        'viewBox',
        `${vbX.toFixed(2)} ${vbY.toFixed(2)} ${vbW.toFixed(2)} ${vbH.toFixed(2)}`
      );
    }

    const tx = vp.w / 2 - cam.x * cam.zoom;
    const ty = vp.h / 2 - cam.y * cam.zoom;

    if (containerRef.current) {
      const gridStep = Math.max(48, 140 * cam.zoom);
      containerRef.current.style.backgroundSize = `${gridStep.toFixed(2)}px ${gridStep.toFixed(2)}px`;
      containerRef.current.style.backgroundPosition = `${tx.toFixed(2)}px ${ty.toFixed(2)}px`;
      containerRef.current.setAttribute('data-camera-x', cam.x.toFixed(1));
      containerRef.current.setAttribute('data-camera-y', cam.y.toFixed(1));
      containerRef.current.setAttribute('data-camera-zoom', cam.zoom.toFixed(3));
    }

    const sNode = selectedNodeRef.current;
    if (spotlightRef.current && sNode) {
      const { color, alpha } = spotlightMetaRef.current;
      const sx = sNode.x * cam.zoom + tx;
      const sy = sNode.y * cam.zoom + ty;
      spotlightRef.current.style.background = `radial-gradient(660px circle at ${sx.toFixed(
        1
      )}px ${sy.toFixed(1)}px, ${color}${alpha} 0%, ${color}0A 44%, transparent 74%)`;
    }
  }, []);

  // Frame-rate-independent exponential spring damping with logarithmic zoom interpolation
  const scheduleCameraLoop = useCallback(() => {
    if (rafIdRef.current !== 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isDraggingRef.current) {
      renderedCamRef.current = { ...targetCamRef.current };
      applyCameraToDom(renderedCamRef.current);
      return;
    }

    lastFrameTimeRef.current = 0;

    const step = (now: number) => {
      const elapsed =
        lastFrameTimeRef.current === 0 ? 0.0167 : (now - lastFrameTimeRef.current) / 1000;
      const dt = Math.min(0.25, Math.max(0.008, elapsed));
      lastFrameTimeRef.current = now;

      const curr = renderedCamRef.current;
      const target = targetCamRef.current;

      const dx = target.x - curr.x;
      const dy = target.y - curr.y;
      const dLogZoom = Math.log(target.zoom) - Math.log(curr.zoom);

      if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25 && Math.abs(dLogZoom) < 0.0005) {
        renderedCamRef.current = { ...target };
        applyCameraToDom(renderedCamRef.current);
        rafIdRef.current = 0;
        return;
      }

      // Exponential smoothing constant (~14/s): silky deceleration, zero jitter, 0% idle CPU
      const ease = 1 - Math.exp(-dt * 14);
      const nextCam: CameraState = {
        x: curr.x + dx * ease,
        y: curr.y + dy * ease,
        zoom: Math.exp(Math.log(curr.zoom) + dLogZoom * ease),
      };
      renderedCamRef.current = nextCam;
      applyCameraToDom(nextCam);
      rafIdRef.current = window.requestAnimationFrame(step);
    };

    rafIdRef.current = window.requestAnimationFrame(step);
  }, [applyCameraToDom]);

  const setCameraTarget = useCallback(
    (next: CameraState, immediate = false) => {
      targetCamRef.current = next;
      if (immediate) {
        if (rafIdRef.current !== 0) {
          window.cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = 0;
        }
        renderedCamRef.current = { ...next };
        applyCameraToDom(next);
      } else {
        scheduleCameraLoop();
      }
    },
    [applyCameraToDom, scheduleCameraLoop]
  );

  // Clean up any active RAF on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current !== 0) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, []);

  // Keep DOM viewBox & spotlight synced immediately after any React render without moving camera
  useLayoutEffect(() => {
    applyCameraToDom(renderedCamRef.current);
  });

  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    camStartX: number;
    camStartY: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    camStartX: 0,
    camStartY: 0,
  });

  // Track container dimensions accurately WITHOUT resetting or auto-centering the camera when panel opens/resizes
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const nextW = rect.width || 1440;
      const nextH = rect.height || 840;
      viewportRef.current = { w: nextW, h: nextH };
      setViewport({ w: nextW, h: nextH });
      applyCameraToDom(renderedCamRef.current);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyCameraToDom]);

  // Reset camera cleanly only when switching DisplayMode (Sero 9:16 <-> Regular horizontal)
  const prevLayoutModeRef = useRef<DisplayMode | null>(null);
  useEffect(() => {
    if (prevLayoutModeRef.current === layout.mode) return;
    prevLayoutModeRef.current = layout.mode;
    const vp = viewportRef.current;
    const nextCam = getDefaultCamera(layout, vp.w, vp.h, selectedIdRef.current);
    setCameraTarget(nextCam, true);
  }, [layout, setCameraTarget]);

  // Execute each explicit camera command (zoom, fitAll, focusEra, focusNode) exactly once
  const lastHandledNonceRef = useRef<number>(0);
  useEffect(() => {
    if (!command || command.nonce === lastHandledNonceRef.current) return;
    lastHandledNonceRef.current = command.nonce;
    const curr = targetCamRef.current;
    const vp = viewportRef.current;

    if (command.type === 'focusNode' && command.id) {
      const node = layout.nodeMap.get(command.id);
      if (!node) return;
      const fitWidthZoom = Math.min(0.84, Math.max(0.34, (vp.w * 0.94) / layout.width));
      const seroZoom = Math.max(curr.zoom, Math.min(0.76, fitWidthZoom));
      const regularZoom = Math.max(curr.zoom, 0.56);
      const fitsBothColumns = vp.w / seroZoom >= layout.width * 0.92;
      const fitsBothRivers = vp.h / regularZoom >= layout.height * 0.9;

      setCameraTarget(
        clampCamera(
          {
            x: layout.mode === 'sero' ? (fitsBothColumns ? layout.width / 2 : node.x) : node.x,
            y: layout.mode === 'sero' ? node.y : fitsBothRivers ? layout.height / 2 : node.y,
            zoom: layout.mode === 'sero' ? seroZoom : regularZoom,
          },
          layout
        )
      );
      return;
    }

    if (command.type === 'focusEra' && command.eraId) {
      const marker = layout.eraMarkers.find((m) => m.era.id === command.eraId);
      if (!marker) return;
      const maxPortraitZoom = Math.min(0.84, Math.max(0.38, (vp.w * 0.94) / layout.width));
      setCameraTarget(
        clampCamera(
          {
            x: layout.mode === 'sero' ? layout.width / 2 : marker.axisPos + 280,
            y: layout.mode === 'sero' ? marker.axisPos + 220 : layout.height / 2,
            zoom:
              layout.mode === 'sero'
                ? Math.min(curr.zoom, maxPortraitZoom)
                : Math.max(curr.zoom, 0.76),
          },
          layout
        )
      );
      return;
    }

    if (command.type === 'zoom' && typeof command.delta === 'number') {
      const scaleFactor = Math.exp(command.delta);
      const next = zoomCameraAroundPoint(
        curr,
        scaleFactor,
        vp.w / 2,
        vp.h / 2,
        vp.w,
        vp.h,
        layout
      );
      setCameraTarget(next);
      return;
    }

    if (command.type === 'fitAll') {
      if (layout.mode === 'sero') {
        const fitZoom = Math.min(0.68, Math.max(0.32, (vp.h - 140) / layout.height));
        setCameraTarget(clampCamera({ x: layout.width / 2, y: layout.height / 2, zoom: fitZoom }, layout));
        return;
      }
      const fitZoom = Math.min(0.64, Math.max(0.32, (vp.w - 100) / layout.width));
      setCameraTarget(clampCamera({ x: layout.width / 2, y: layout.height / 2, zoom: fitZoom }, layout));
    }
  }, [command, layout, setCameraTarget]);

  // Glide smoothly to active thinker only during Living Tour
  useEffect(() => {
    if (!isTouring) return;
    const node = layout.nodeMap.get(selectedId);
    if (!node) return;
    const vp = viewportRef.current;
    const maxPortraitZoom = Math.min(0.86, Math.max(0.38, (vp.w * 0.94) / layout.width));
    setCameraTarget(
      clampCamera(
        {
          x: layout.mode === 'sero' ? layout.width / 2 : node.x,
          y: layout.mode === 'sero' ? node.y : layout.height / 2,
          zoom: layout.mode === 'sero' ? maxPortraitZoom : 0.88,
        },
        layout
      )
    );
  }, [selectedId, isTouring, layout, setCameraTarget]);

  // Non-passive wheel listener for ultra-smooth cursor-anchored pinch/Ctrl+wheel zoom and fluid panning
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleNativeWheel = (e: WheelEvent) => {
      e.preventDefault();
      onUserInteract();

      const curr = targetCamRef.current;
      const rect = el.getBoundingClientRect();
      const vpW = rect.width || viewportRef.current.w;
      const vpH = rect.height || viewportRef.current.h;

      // Normalize deltaMode (pixels vs lines vs pages)
      const unitScale = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? 260 : 1;
      const dx = e.deltaX * unitScale;
      const dy = e.deltaY * unitScale;

      if (e.ctrlKey || e.metaKey || e.altKey) {
        const clamped = Math.max(-180, Math.min(180, dy));
        const scaleFactor = Math.exp(-clamped * 0.0034);
        const anchorX = e.clientX - rect.left;
        const anchorY = e.clientY - rect.top;
        const next = zoomCameraAroundPoint(curr, scaleFactor, anchorX, anchorY, vpW, vpH, layout);
        setCameraTarget(next);
        return;
      }

      if (displayMode === 'sero') {
        setCameraTarget(
          clampCamera(
            {
              ...curr,
              x: curr.x + dx / curr.zoom,
              y: curr.y + dy / curr.zoom,
            },
            layout
          )
        );
        return;
      }

      const dominant = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      setCameraTarget(
        clampCamera(
          {
            ...curr,
            x: curr.x + dominant / curr.zoom,
            y: curr.y + (Math.abs(dx) > Math.abs(dy) ? dy * 0.4 : 0) / curr.zoom,
          },
          layout
        )
      );
    };

    el.addEventListener('wheel', handleNativeWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleNativeWheel);
  }, [displayMode, layout, onUserInteract, setCameraTarget]);

  const centerAxis = layout.mode === 'sero' ? layout.width / 2 : layout.height / 2;
  const threadedStrands = useMemo(
    () =>
      (['western', 'korean'] as const).flatMap((tradition) =>
        THREADS.map((th, idx) => {
          const geom = buildThreadedStrandPath(th.id, layout, idx, tradition);
          return {
            key: `${tradition}-${th.id}`,
            id: th.id,
            tradition,
            color: palette.threadColors[th.id],
            d: geom.pathD,
            anchors: geom.anchors,
          };
        })
      ),
    [layout, palette.threadColors]
  );

  const activeFocusId = hoveredId ?? selectedId;
  const isNodeInLineage = (id: string) =>
    id === selectedId || reach.upstreamIds.has(id) || reach.downstreamIds.has(id);

  // Initial viewBox snapshot (kept smoothly updated via RAF DOM mutations in applyCameraToDom)
  const snapCam = renderedCamRef.current;
  const vbW = viewport.w / snapCam.zoom;
  const vbH = viewport.h / snapCam.zoom;
  const vbX = snapCam.x - vbW / 2;
  const vbY = snapCam.y - vbH / 2;
  const translateX = viewport.w / 2 - snapCam.x * snapCam.zoom;
  const translateY = viewport.h / 2 - snapCam.y * snapCam.zoom;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-node-trigger="true"]')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current.active = true;
    dragRef.current.moved = false;
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    dragRef.current.camStartX = renderedCamRef.current.x;
    dragRef.current.camStartY = renderedCamRef.current.y;
    isDraggingRef.current = true;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
      onUserInteract();
    }
    const zoom = renderedCamRef.current.zoom;
    const next = clampCamera(
      {
        zoom,
        x: dragRef.current.camStartX - dx / zoom,
        y: dragRef.current.camStartY - dy / zoom,
      },
      layout
    );
    setCameraTarget(next, true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current.active = false;
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  // Single click selects the thinker and opens/updates the docked right-side monograph WITHOUT centering the canvas
  const handleNodeClick = (id: string) => {
    onUserInteract();
    onSelectTheorist(id, true);
  };

  // Show subtle 9:16 Sero corner crop marks only when canvas is full-width (not docked split-view)
  const showSeroCropMarks =
    !dossierOpen && displayMode === 'sero' && viewport.w / Math.max(1, viewport.h) > 0.85;
  const cropTop = 62;
  const cropBottom = Math.max(cropTop + 200, viewport.h - (themeMode === 'colourful' ? 128 : 102));
  const cropH = cropBottom - cropTop;
  const cropW = Math.min(viewport.w - 48, cropH * (9 / 16));
  const cropLeft = (viewport.w - cropW) / 2;

  return (
    <div
      ref={containerRef}
      data-testid="living-theory-canvas"
      data-camera-x={snapCam.x.toFixed(1)}
      data-camera-y={snapCam.y.toFixed(1)}
      data-camera-zoom={snapCam.zoom.toFixed(3)}
      data-ribbons-visible={showStrandRibbons ? 'true' : 'false'}
      data-bridges-spotlight={bridgesSpotlight ? 'true' : 'false'}
      aria-label="Interactive full-screen East–West literary theory and Korean philosophy timeline observatory"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full h-full overflow-hidden select-none touch-none transition-colors duration-300 ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        backgroundColor: palette.canvasBg,
        backgroundImage: `linear-gradient(to right, ${palette.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${palette.gridLine} 1px, transparent 1px)`,
        backgroundSize: `${Math.max(48, 140 * snapCam.zoom)}px ${Math.max(48, 140 * snapCam.zoom)}px`,
        backgroundPosition: `${translateX}px ${translateY}px`,
      }}
    >
      {/* Subtle Ambient Atmospheric Spotlight centered behind active theorist */}
      {selectedNode && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(660px circle at ${
              selectedNode.x * snapCam.zoom + translateX
            }px ${
              selectedNode.y * snapCam.zoom + translateY
            }px, ${selectedPrimaryColor}${palette.spotlightAlpha} 0%, ${selectedPrimaryColor}0A 44%, transparent 74%)`,
          }}
        />
      )}

      {/* Viewport-Clipped Pure Vector Observatory */}
      <svg
        ref={svgRef}
        width={viewport.w}
        height={viewport.h}
        viewBox={`${vbX.toFixed(2)} ${vbY.toFixed(2)} ${vbW.toFixed(2)} ${vbH.toFixed(2)}`}
        className="block w-full h-full"
      >
        {/* 0. Purposeful Historical Epoch Pigment Wash Bands (visible in Colourful Mode) */}
        {palette.eraAuraOpacity > 0 && (
          <defs>
            {layout.eraMarkers.map((marker) => {
              const auraColor = palette.eraAuras[marker.era.id];
              if (!auraColor || auraColor === 'transparent') return null;
              return displayMode === 'sero' ? (
                <linearGradient
                  key={`grad-${marker.era.id}`}
                  id={`era-wash-${marker.era.id}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor={auraColor} stopOpacity={0} />
                  <stop offset="16%" stopColor={auraColor} stopOpacity={palette.eraAuraOpacity} />
                  <stop offset="84%" stopColor={auraColor} stopOpacity={palette.eraAuraOpacity} />
                  <stop offset="100%" stopColor={auraColor} stopOpacity={0} />
                </linearGradient>
              ) : (
                <linearGradient
                  key={`grad-${marker.era.id}`}
                  id={`era-wash-${marker.era.id}`}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor={auraColor} stopOpacity={0} />
                  <stop offset="14%" stopColor={auraColor} stopOpacity={palette.eraAuraOpacity} />
                  <stop offset="86%" stopColor={auraColor} stopOpacity={palette.eraAuraOpacity} />
                  <stop offset="100%" stopColor={auraColor} stopOpacity={0} />
                </linearGradient>
              );
            })}
          </defs>
        )}
        {palette.eraAuraOpacity > 0 &&
          layout.eraMarkers.map((marker, idx) => {
            const auraColor = palette.eraAuras[marker.era.id];
            if (!auraColor || auraColor === 'transparent') return null;
            const nextPos =
              layout.eraMarkers[idx + 1]?.axisPos ??
              (displayMode === 'sero' ? layout.height : layout.width);
            const bandSpan = Math.max(120, nextPos - marker.axisPos);

            return displayMode === 'sero' ? (
              <rect
                key={`aura-${marker.era.id}`}
                x={-160}
                y={marker.axisPos}
                width={layout.width + 320}
                height={bandSpan}
                fill={`url(#era-wash-${marker.era.id})`}
              />
            ) : (
              <rect
                key={`aura-${marker.era.id}`}
                x={marker.axisPos}
                y={-120}
                width={bandSpan}
                height={layout.height + 240}
                fill={`url(#era-wash-${marker.era.id})`}
              />
            );
          })}

        {/* 1. Philosopher-Threaded Conceptual Strand Ribbons — Parallel Western & Korean Looms */}
        {showStrandRibbons &&
          threadedStrands.map((sp) => {
            const visuals = getSilkThreadVisuals(
              threadIllumination,
              sp.id,
              palette.silkOpacity,
              palette.silkFocusedOpacity
            );
            if (visuals.opacity <= 0 || !sp.d) return null;
            const isSingleFocused = activeThreadId === sp.id;
            return (
              <g
                key={sp.key}
                data-silk-thread={sp.id}
                data-silk-tradition={sp.tradition}
                data-silk-opacity={visuals.opacity.toFixed(2)}
                data-anchor-count={sp.anchors.length}
              >
                {visuals.glowOpacity > 0 && (
                  <path
                    d={sp.d}
                    fill="none"
                    stroke={sp.color}
                    strokeWidth={visuals.glowWidth}
                    strokeOpacity={visuals.glowOpacity}
                    strokeLinecap="round"
                  />
                )}
                <path
                  d={sp.d}
                  fill="none"
                  stroke={sp.color}
                  strokeWidth={visuals.strokeWidth}
                  strokeOpacity={visuals.opacity}
                  strokeLinecap="round"
                />
                {/* Luminous collar anchors showing every philosopher physically threaded by this strand */}
                {isSingleFocused &&
                  sp.anchors.map((pt) => (
                    <circle
                      key={`anchor-${sp.key}-${pt.id}`}
                      cx={pt.x}
                      cy={pt.y}
                      r={36}
                      fill="none"
                      stroke={sp.color}
                      strokeWidth={1.35}
                      strokeOpacity={0.72}
                      strokeDasharray="3 4"
                    />
                  ))}
              </g>
            );
          })}

        {/* 1A. Parallel East–West Tradition Headers & Central Meridian Spine */}
        <g aria-hidden="true" data-testid="east-west-headers">
          {displayMode === 'sero' ? (
            <>
              {/* Subtle vertical East–West Meridian Spine broken around the Nucleus Astrolabe */}
              <line
                x1={layout.width / 2}
                y1={96}
                x2={layout.width / 2}
                y2={layout.height / 2 - 175}
                stroke={palette.bridgeColor}
                strokeOpacity={bridgesSpotlight ? 0.34 : 0.14}
                strokeWidth={1}
                strokeDasharray="3 7"
              />
              <line
                x1={layout.width / 2}
                y1={layout.height / 2 + 175}
                x2={layout.width / 2}
                y2={layout.height - 96}
                stroke={palette.bridgeColor}
                strokeOpacity={bridgesSpotlight ? 0.34 : 0.14}
                strokeWidth={1}
                strokeDasharray="3 7"
              />
              <text
                x={layout.westCenterAxis}
                y={82}
                textAnchor="middle"
                fill={palette.textPrimary}
                fillOpacity={0.86}
                stroke={palette.textHaloStroke}
                strokeWidth={5}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize="11.5"
                letterSpacing="2.4"
                fontFamily="IBM Plex Mono, monospace"
              >
                WESTERN LITERARY THEORY · PLATO → PRESENT
              </text>
              <text
                x={layout.eastCenterAxis}
                y={82}
                textAnchor="middle"
                fill={palette.koreanAccent}
                fillOpacity={0.94}
                stroke={palette.textHaloStroke}
                strokeWidth={5}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize="11.5"
                letterSpacing="2.2"
                fontFamily="IBM Plex Mono, Noto Serif KR, monospace"
              >
                KOREAN THOUGHT · 한국 사상 · 원효 → 현재
              </text>
            </>
          ) : (
            <>
              {/* Subtle horizontal East–West Equator Spine broken around the Nucleus Astrolabe */}
              <line
                x1={64}
                y1={layout.height / 2}
                x2={layout.width / 2 - 190}
                y2={layout.height / 2}
                stroke={palette.bridgeColor}
                strokeOpacity={bridgesSpotlight ? 0.38 : 0.18}
                strokeWidth={1}
                strokeDasharray="4 7"
              />
              <line
                x1={layout.width / 2 + 190}
                y1={layout.height / 2}
                x2={layout.width - 64}
                y2={layout.height / 2}
                stroke={palette.bridgeColor}
                strokeOpacity={bridgesSpotlight ? 0.38 : 0.18}
                strokeWidth={1}
                strokeDasharray="4 7"
              />
              <text
                x={76}
                y={136}
                textAnchor="start"
                fill={palette.textPrimary}
                fillOpacity={0.8}
                stroke={palette.textHaloStroke}
                strokeWidth={4}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize="10.5"
                letterSpacing="2.2"
                fontFamily="IBM Plex Mono, monospace"
              >
                WESTERN LITERARY THEORY · UPPER RIVER
              </text>
              <text
                x={76}
                y={layout.height / 2 - 10}
                textAnchor="start"
                fill={palette.bridgeColor}
                fillOpacity={bridgesSpotlight ? 0.95 : 0.72}
                stroke={palette.textHaloStroke}
                strokeWidth={4}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize="10"
                letterSpacing="2.1"
                fontFamily="IBM Plex Mono, Noto Serif KR, monospace"
              >
                EAST–WEST RESONANCE MERIDIAN · 동서 사상 교차
              </text>
              <text
                x={76}
                y={layout.height / 2 + 22}
                textAnchor="start"
                fill={palette.koreanAccent}
                fillOpacity={0.92}
                stroke={palette.textHaloStroke}
                strokeWidth={4}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize="10.5"
                letterSpacing="2.1"
                fontFamily="IBM Plex Mono, Noto Serif KR, monospace"
              >
                KOREAN THOUGHT · 한국 사상 · LOWER RIVER
              </text>
            </>
          )}
        </g>

        {/* 1B. The Philosophical Nucleus Astrolabe Core & 12 Radiating Conceptual Conduits */}
        {threadIllumination.kind !== 'off' &&
          (() => {
            const realityColor = palette.threadColors['reality-hyperreality'];
            const realityFocused =
              activeThreadId === 'reality-hyperreality' || threadIllumination.kind === 'all';
            const nucleusX = layout.width / 2;
            const nucleusY = layout.height / 2;
            const outerStrands = THREAD_LANE_ORDER.filter((id) => id !== 'reality-hyperreality');
            const coreR = displayMode === 'sero' ? 116 : 104;

            return (
              <g aria-hidden="true" data-testid="reality-central-axis">
                {/* Quiet architectural Nucleus title anchored at the origin of the central spine (Sero mode) */}
                {displayMode === 'sero' && (
                  <text
                    x={centerAxis}
                    y={52}
                    textAnchor="middle"
                    fill={realityColor}
                    fillOpacity={realityFocused ? 0.96 : 0.78}
                    stroke={palette.textHaloStroke}
                    strokeWidth={5}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    fontSize="9.5"
                    letterSpacing="2.2"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    THE PHILOSOPHICAL NUCLEUS · REALITY, TRUTH &amp; EXISTENCE
                  </text>
                )}

                {/* Central Philosophical Nucleus Astrolabe at geometric center of the canvas */}
                <g
                  data-testid="philosophical-nucleus-core"
                  transform={`translate(${nucleusX}, ${nucleusY})`}
                >
                  {/* 12 Symmetrical Luminous Radial Conduits fanning out evenly to both Western & Korean looms */}
                  {outerStrands.map((strandId, idx) => {
                    const strandColor = palette.threadColors[strandId];
                    const isStrandFocused =
                      realityFocused || activeThreadId === strandId;
                    const conduitOpacity = isStrandFocused ? 0.68 : 0.28;
                    const isFirstHalf = idx < 6;
                    const rank = isFirstHalf ? 5 - idx : idx - 6; // 0 (innermost) -> 5 (outermost)
                    const altSign = rank % 2 === 0 ? -1 : 1;

                    if (displayMode === 'sero') {
                      const xDir = isFirstHalf ? -1 : 1;
                      const targetDx = xDir * (175 + rank * 38);
                      // Fan gracefully across all four quadrants around the Nucleus perimeter
                      const departAngle =
                        (xDir < 0 ? Math.PI : 0) +
                        xDir * altSign * (0.24 + Math.floor(rank / 2) * 0.34);
                      const startX = Math.cos(departAngle) * 12;
                      const startY = Math.sin(departAngle) * 12;
                      const ctrl1X = Math.cos(departAngle) * (coreR * 0.85);
                      const ctrl1Y = Math.sin(departAngle) * (coreR * 0.85);
                      const targetDy = altSign * (52 + Math.floor(rank / 2) * 44);
                      const ctrl2X = targetDx * 0.78;
                      const ctrl2Y = targetDy;

                      return (
                        <g key={`conduit-${strandId}`}>
                          <path
                            d={`M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${ctrl1X.toFixed(
                              1
                            )} ${ctrl1Y.toFixed(1)}, ${ctrl2X.toFixed(1)} ${ctrl2Y.toFixed(
                              1
                            )}, ${targetDx.toFixed(1)} ${targetDy.toFixed(1)}`}
                            fill="none"
                            stroke={strandColor}
                            strokeWidth={isStrandFocused ? 1.55 : 1}
                            strokeOpacity={conduitOpacity}
                            strokeDasharray="4 4"
                          />
                          <circle
                            cx={targetDx}
                            cy={targetDy}
                            r={isStrandFocused ? 3.4 : 2.3}
                            fill={strandColor}
                            fillOpacity={isStrandFocused ? 0.92 : 0.52}
                          />
                        </g>
                      );
                    }

                    const yDir = isFirstHalf ? -1 : 1;
                    const targetDy = yDir * (165 + rank * 34);
                    const departAngle =
                      (yDir < 0 ? -Math.PI / 2 : Math.PI / 2) +
                      yDir * altSign * (0.24 + Math.floor(rank / 2) * 0.34);
                    const startX = Math.cos(departAngle) * 12;
                    const startY = Math.sin(departAngle) * 12;
                    const ctrl1X = Math.cos(departAngle) * (coreR * 0.85);
                    const ctrl1Y = Math.sin(departAngle) * (coreR * 0.85);
                    const targetDx = altSign * (68 + Math.floor(rank / 2) * 48);
                    const ctrl2X = targetDx;
                    const ctrl2Y = targetDy * 0.78;

                    return (
                      <g key={`conduit-${strandId}`}>
                        <path
                          d={`M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${ctrl1X.toFixed(
                            1
                          )} ${ctrl1Y.toFixed(1)}, ${ctrl2X.toFixed(1)} ${ctrl2Y.toFixed(
                            1
                          )}, ${targetDx.toFixed(1)} ${targetDy.toFixed(1)}`}
                          fill="none"
                          stroke={strandColor}
                          strokeWidth={isStrandFocused ? 1.55 : 1}
                          strokeOpacity={conduitOpacity}
                          strokeDasharray="4 4"
                        />
                        <circle
                          cx={targetDx}
                          cy={targetDy}
                          r={isStrandFocused ? 3.4 : 2.3}
                          fill={strandColor}
                          fillOpacity={isStrandFocused ? 0.92 : 0.52}
                        />
                      </g>
                    );
                  })}

                  {/* Concentric Astrolabe Rings */}
                  <circle
                    cx={0}
                    cy={0}
                    r={coreR + 28}
                    fill={realityColor}
                    fillOpacity={realityFocused ? 0.08 : 0.035}
                    stroke={realityColor}
                    strokeWidth={0.85}
                    strokeOpacity={realityFocused ? 0.42 : 0.18}
                    strokeDasharray="2 6"
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={coreR}
                    fill="none"
                    stroke={realityColor}
                    strokeWidth={realityFocused ? 1.65 : 1.1}
                    strokeOpacity={realityFocused ? 0.72 : 0.34}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={coreR * 0.66}
                    fill="none"
                    stroke={realityColor}
                    strokeWidth={0.95}
                    strokeOpacity={realityFocused ? 0.55 : 0.25}
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={10}
                    fill={realityColor}
                    fillOpacity={realityFocused ? 0.3 : 0.14}
                    stroke={realityColor}
                    strokeWidth={1.3}
                    strokeOpacity={realityFocused ? 0.92 : 0.55}
                  />

                  {/* Six Inscribed Philosophical Dimensions around the Nucleus Ring */}
                  {NUCLEUS_RING_LABELS.map((label, idx) => {
                    const angle = (idx * Math.PI) / 3 - Math.PI / 2;
                    const lx = Math.cos(angle) * (coreR + 18);
                    const ly = Math.sin(angle) * (coreR + 18);
                    const tx = Math.cos(angle) * coreR;
                    const ty = Math.sin(angle) * coreR;
                    return (
                      <g key={label}>
                        <circle
                          cx={tx}
                          cy={ty}
                          r={2.5}
                          fill={realityColor}
                          fillOpacity={realityFocused ? 0.9 : 0.48}
                        />
                        <text
                          x={lx}
                          y={ly + 3}
                          textAnchor="middle"
                          fill={realityColor}
                          fillOpacity={realityFocused ? 0.94 : 0.62}
                          stroke={palette.textHaloStroke}
                          strokeWidth={4}
                          strokeLinejoin="round"
                          paintOrder="stroke"
                          fontSize="8.5"
                          letterSpacing="1.6"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Crown & Open-Question Inscriptions */}
                  <text
                    x={0}
                    y={-(coreR + 46)}
                    textAnchor="middle"
                    fill={realityColor}
                    fillOpacity={realityFocused ? 0.96 : 0.76}
                    stroke={palette.textHaloStroke}
                    strokeWidth={5}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    fontSize="10.5"
                    letterSpacing="2.4"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    THE PHILOSOPHICAL NUCLEUS
                  </text>
                  <text
                    x={0}
                    y={coreR + 54}
                    textAnchor="middle"
                    fill={palette.textMuted}
                    fillOpacity={realityFocused ? 0.92 : 0.68}
                    stroke={palette.textHaloStroke}
                    strokeWidth={4}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    fontSize="8.5"
                    letterSpacing="1.8"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    PERCEIVED · UNDERSTOOD · REPRESENTED · CONSTRUCTED · SIMULATED
                  </text>
                </g>

                {/* Radiating cross-filaments linking Nucleus thinkers outward to every other strand they touch */}
                {layout.nodes
                  .filter((n) => n.theorist.threads.includes('reality-hyperreality'))
                  .map((node) => {
                    const isActiveNode = node.id === activeFocusId;
                    const otherThreads = node.theorist.threads.filter(
                      (th) => th !== 'reality-hyperreality'
                    );
                    if (!realityFocused && !isActiveNode) return null;

                    return (
                      <g key={`radiate-${node.id}`}>
                        {/* Anchor tick on the central Philosophical Nucleus spine */}
                        <circle
                          cx={displayMode === 'sero' ? centerAxis : node.x}
                          cy={displayMode === 'sero' ? node.y : centerAxis}
                          r={isActiveNode ? 4.2 : 3}
                          fill={realityColor}
                          fillOpacity={isActiveNode ? 0.95 : 0.72}
                        />
                        {otherThreads.map((th) => {
                          const targetLane = layout.threadLaneOffsets[th];
                          const strandColor = palette.threadColors[th];
                          if (displayMode === 'sero') {
                            const midX = (centerAxis + targetLane) / 2;
                            return (
                              <g key={`rad-${node.id}-${th}`}>
                                <path
                                  d={`M ${centerAxis} ${node.y} Q ${midX} ${node.y - 16}, ${targetLane} ${node.y}`}
                                  fill="none"
                                  stroke={strandColor}
                                  strokeWidth={isActiveNode ? 1.55 : 1.05}
                                  strokeOpacity={isActiveNode ? 0.68 : 0.36}
                                  strokeDasharray="3 4"
                                />
                                <circle
                                  cx={targetLane}
                                  cy={node.y}
                                  r={2.5}
                                  fill={strandColor}
                                  fillOpacity={isActiveNode ? 0.85 : 0.55}
                                />
                              </g>
                            );
                          }
                          const midY = (centerAxis + targetLane) / 2;
                          return (
                            <g key={`rad-${node.id}-${th}`}>
                              <path
                                d={`M ${node.x} ${centerAxis} Q ${node.x + 16} ${midY}, ${node.x} ${targetLane}`}
                                fill="none"
                                stroke={strandColor}
                                strokeWidth={isActiveNode ? 1.55 : 1.05}
                                strokeOpacity={isActiveNode ? 0.68 : 0.36}
                                strokeDasharray="3 4"
                              />
                              <circle
                                cx={node.x}
                                cy={targetLane}
                                r={2.5}
                                fill={strandColor}
                                fillOpacity={isActiveNode ? 0.85 : 0.55}
                              />
                            </g>
                          );
                        })}
                      </g>
                    );
                  })}
              </g>
            );
          })()}

        {/* 2. Era Epoch Meridians & Bilingual East–West Chronological Titles */}
        {layout.eraMarkers.map(({ era, axisPos }) => {
          const eraColor =
            themeMode === 'colourful' && palette.eraAuras[era.id] !== 'transparent'
              ? palette.eraAuras[era.id]
              : palette.textPrimary;

          return displayMode === 'sero' ? (
            <g key={era.id}>
              <line
                x1={52}
                y1={axisPos}
                x2={layout.width - 52}
                y2={axisPos}
                stroke={eraColor}
                strokeOpacity={themeMode === 'colourful' ? 0.45 : themeMode === 'light' ? 0.2 : 0.14}
                strokeWidth={themeMode === 'colourful' ? 1.5 : 1}
              />
              {/* Western Epoch Title & Span (Left) */}
              <text
                x={56}
                y={axisPos - 26}
                fill={palette.textMuted}
                fontSize="10.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {era.index} · WEST · {era.span.toUpperCase()}
              </text>
              <text
                x={56}
                y={axisPos - 7}
                textAnchor="start"
                fill={themeMode === 'colourful' ? eraColor : palette.textPrimary}
                fillOpacity={0.92}
                fontSize="21"
                fontWeight="500"
                fontFamily="Cormorant Garamond, Georgia, serif"
              >
                {era.name}
              </text>

              {/* Korean Epoch Title & Span (Right) */}
              {era.koreanEpochName && (
                <>
                  <text
                    x={layout.width - 56}
                    y={axisPos - 26}
                    textAnchor="end"
                    fill={palette.koreanAccent}
                    fillOpacity={0.85}
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    KOREA · {(era.koreanSpan ?? '').toUpperCase()}
                  </text>
                  <text
                    x={layout.width - 56}
                    y={axisPos - 7}
                    textAnchor="end"
                    fill={themeMode === 'colourful' ? eraColor : palette.textPrimary}
                    fillOpacity={0.92}
                    fontSize="21"
                    fontWeight="500"
                    fontFamily="Cormorant Garamond, Noto Serif KR, Georgia, serif"
                  >
                    {era.koreanEpochName}
                  </text>
                </>
              )}
            </g>
          ) : (
            <g key={era.id}>
              <line
                x1={axisPos}
                y1={56}
                x2={axisPos}
                y2={layout.height - 56}
                stroke={eraColor}
                strokeOpacity={themeMode === 'colourful' ? 0.45 : themeMode === 'light' ? 0.2 : 0.14}
                strokeWidth={themeMode === 'colourful' ? 1.5 : 1}
              />
              <text
                x={axisPos + 12}
                y={76}
                fill={palette.textMuted}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {era.index} · {era.span.toUpperCase()}
              </text>
              <text
                x={axisPos + 12}
                y={104}
                fill={themeMode === 'colourful' ? eraColor : palette.textPrimary}
                fillOpacity={0.94}
                fontSize="23"
                fontWeight="500"
                fontFamily="Cormorant Garamond, Georgia, serif"
              >
                {era.shortName}
              </text>
              {era.koreanEpochName && (
                <>
                  <text
                    x={axisPos + 12}
                    y={layout.height / 2 + 46}
                    fill={palette.koreanAccent}
                    fillOpacity={0.82}
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    KOREA · {(era.koreanSpan ?? '').toUpperCase()}
                  </text>
                  <text
                    x={axisPos + 12}
                    y={layout.height / 2 + 66}
                    fill={palette.textPrimary}
                    fillOpacity={0.86}
                    fontSize="17"
                    fontWeight="500"
                    fontFamily="Cormorant Garamond, Noto Serif KR, Georgia, serif"
                  >
                    {era.koreanEpochName}
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* 2B. Interactive East–West Resonance Bridges Spanning the Central Meridian */}
        <g data-testid="east-west-bridges-layer">
          {(() => {
            const placedLabels: Array<{ x: number; y: number; halfW: number; halfH: number }> = [];
            const collides = (cx: number, cy: number, halfW: number, halfH: number) =>
              placedLabels.some(
                (p) =>
                  Math.abs(cx - p.x) < halfW + p.halfW + 8 &&
                  Math.abs(cy - p.y) < halfH + p.halfH + 6
              );

            return CROSS_TRADITION_BRIDGES.map((bridge) => {
              const westNode = layout.nodeMap.get(bridge.westernId);
              const eastNode = layout.nodeMap.get(bridge.koreanId);
              if (!westNode || !eastNode) return null;

              const isDirect =
                bridge.westernId === activeFocusId ||
                bridge.koreanId === activeFocusId ||
                hoveredBridgeId === bridge.id;
              const isHighlighted = bridgesSpotlight || isDirect;

              const curve = getCrossBridgeCurve(westNode, eastNode, displayMode);
              const pathD = `M ${curve.x0} ${curve.y0} C ${curve.cx1} ${curve.cy1}, ${curve.cx2} ${curve.cy2}, ${curve.x1} ${curve.y1}`;

              const labelText = bridge.label;
              const pillW = Math.max(104, labelText.length * 6.4 + 20);
              const halfW = pillW / 2;
              const halfH = 10;

              let labelPt = sampleCubicBezier(curve, 0.5);
              if (isHighlighted) {
                const candidateTs = [0.5, 0.37, 0.63, 0.28, 0.72];
                let found = false;
                for (const t of candidateTs) {
                  const pt = sampleCubicBezier(curve, t);
                  if (!collides(pt.x, pt.y, halfW, halfH)) {
                    labelPt = pt;
                    found = true;
                    break;
                  }
                }
                if (!found) {
                  for (const offset of [26, -26, 52, -52]) {
                    const cy = labelPt.y + offset;
                    if (!collides(labelPt.x, cy, halfW, halfH)) {
                      labelPt = { x: labelPt.x, y: cy };
                      break;
                    }
                  }
                }
                placedLabels.push({ x: labelPt.x, y: labelPt.y, halfW, halfH });
              }

              const dash =
                bridge.kind === 'direct-dialogue'
                  ? undefined
                  : bridge.kind === 'contemporary-parallel'
                    ? '6 4'
                    : '2.5 4.5';

              const strokeOpacity = isDirect
                ? 0.94
                : bridgesSpotlight
                  ? 0.68
                  : themeMode === 'light'
                    ? 0.22
                    : 0.16;

              return (
                <g
                  key={bridge.id}
                  data-bridge-id={bridge.id}
                  data-bridge-highlighted={isHighlighted ? 'true' : 'false'}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredBridgeId(bridge.id)}
                  onMouseLeave={() =>
                    setHoveredBridgeId((curr) => (curr === bridge.id ? null : curr))
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    onUserInteract();
                    const targetId =
                      selectedId === bridge.westernId
                        ? bridge.koreanId
                        : selectedId === bridge.koreanId
                          ? bridge.westernId
                          : bridge.koreanId;
                    onSelectTheorist(targetId, true);
                  }}
                >
                  {/* Invisible wider hit target for easy hover/click */}
                  <path d={pathD} fill="none" stroke="transparent" strokeWidth={14} />

                  {isHighlighted && (
                    <path
                      d={pathD}
                      fill="none"
                      stroke={palette.bridgeColor}
                      strokeWidth={isDirect ? 5.2 : 3.4}
                      strokeOpacity={isDirect ? 0.2 : 0.11}
                      strokeLinecap="round"
                    />
                  )}

                  <path
                    d={pathD}
                    fill="none"
                    stroke={palette.bridgeColor}
                    strokeWidth={isDirect ? 2.2 : bridgesSpotlight ? 1.55 : 1.05}
                    strokeOpacity={strokeOpacity}
                    strokeDasharray={dash}
                  />

                  {isDirect && (
                    <path
                      d={pathD}
                      fill="none"
                      stroke={palette.sigilSelectedStroke}
                      strokeWidth={2.2}
                      strokeOpacity={themeMode === 'light' ? 0.72 : 0.85}
                      strokeLinecap="round"
                      strokeDasharray="18 160"
                      className="animate-thread-stream"
                    />
                  )}

                  {/* Collision-free East–West bridge plaque on spotlight or active endpoint */}
                  {isHighlighted && (
                    <g transform={`translate(${labelPt.x.toFixed(1)}, ${labelPt.y.toFixed(1)})`}>
                      <rect
                        x={-pillW / 2}
                        y={-10}
                        width={pillW}
                        height={20}
                        fill={palette.surfaceBg}
                        fillOpacity={0.95}
                        stroke={palette.bridgeColor}
                        strokeOpacity={isDirect ? 0.92 : 0.62}
                        strokeWidth={isDirect ? 1.15 : 0.85}
                      />
                      <text
                        x={0}
                        y={3.5}
                        textAnchor="middle"
                        fill={isDirect ? palette.textPrimary : palette.bridgeColor}
                        fontSize="9.5"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {labelText}
                      </text>
                    </g>
                  )}
                </g>
              );
            });
          })()}
        </g>

        {/* 3. Intellectual Lineage Bezier Curves + Luminous Flowing Thought Currents */}
        {allEdges.map((edge) => {
          const src = layout.nodeMap.get(edge.sourceId);
          const dst = layout.nodeMap.get(edge.targetId);
          if (!src || !dst) return null;

          const isDirect = edge.sourceId === activeFocusId || edge.targetId === activeFocusId;
          const isChain = isNodeInLineage(edge.sourceId) && isNodeInLineage(edge.targetId);
          const matchesThread =
            activeThreadId === null || edge.sharedThreads.includes(activeThreadId);

          const curve = getEdgeCurve(src, dst, displayMode);
          const pathD = `M ${curve.x0} ${curve.y0} C ${curve.cx1} ${curve.cy1}, ${curve.cx2} ${curve.cy2}, ${curve.x1} ${curve.y1}`;

          // In Colourful mode, every lineage curve color-codes its semantic relation (extends/ruptures/reframes)
          const baseColor =
            themeMode === 'colourful'
              ? palette.relationColors[edge.relation]
              : edge.relation === 'ruptures'
                ? palette.relationColors.ruptures
                : palette.threadColors[edge.sharedThreads[0]] ?? palette.accent;

          // When thicker strand ribbons are turned off, boost fine lineage filaments so moving animations shine cleanly
          const ribbonOffBoost = !showStrandRibbons ? 0.16 : 0;
          const opacity =
            threadIllumination.kind === 'off'
              ? isDirect
                ? 0.9
                : !showStrandRibbons
                  ? 0.24
                  : 0.08
              : threadIllumination.kind === 'all'
                ? isDirect
                  ? 0.98
                  : isChain
                    ? Math.min(0.88, 0.68 + ribbonOffBoost)
                    : Math.min(0.62, (themeMode === 'light' ? 0.44 : 0.36) + ribbonOffBoost)
                : !matchesThread
                  ? 0.04
                  : isDirect
                    ? 0.96
                    : isChain
                      ? Math.min(0.76, 0.52 + ribbonOffBoost)
                      : Math.min(0.42, (themeMode === 'light' ? 0.24 : 0.18) + ribbonOffBoost);

          const dash =
            edge.relation === 'ruptures'
              ? '7 5'
              : edge.relation === 'reframes'
                ? '2.5 5'
                : undefined;

          const mid = isDirect ? sampleCubicBezier(curve, 0.5) : null;
          const spanDist = Math.hypot(dst.x - src.x, dst.y - src.y);
          const showBadge =
            Boolean(mid) &&
            (Boolean(hoveredId) || spanDist < 420);

          const shouldAnimateStream =
            matchesThread && (isDirect || (!showStrandRibbons && isChain));

          return (
            <g key={`${edge.sourceId}-${edge.targetId}`}>
              <path
                d={pathD}
                fill="none"
                stroke={baseColor}
                strokeWidth={isDirect ? 2.5 : isChain ? 1.55 : 1.05}
                strokeOpacity={opacity}
                strokeDasharray={dash}
              />

              {/* Animated luminous light-current flowing along intellectual lineage curves */}
              {shouldAnimateStream && (
                <path
                  d={pathD}
                  fill="none"
                  stroke={themeMode === 'light' ? baseColor : palette.sigilSelectedStroke}
                  strokeWidth={isDirect ? 2.6 : 1.9}
                  strokeOpacity={
                    isDirect
                      ? themeMode === 'light'
                        ? 0.95
                        : 0.9
                      : themeMode === 'light'
                        ? 0.65
                        : 0.55
                  }
                  strokeLinecap="round"
                  strokeDasharray="24 196"
                  className="animate-thread-stream"
                />
              )}

              {/* Crisp relation caption on midpoint of non-colliding direct lineage edges */}
              {showBadge && mid && (
                <g transform={`translate(${mid.x}, ${mid.y})`}>
                  <rect
                    x={-30}
                    y={-9}
                    width={60}
                    height={18}
                    fill={palette.surfaceBg}
                    fillOpacity={0.96}
                    stroke={baseColor}
                    strokeOpacity={0.65}
                    strokeWidth={0.95}
                  />
                  <text
                    x={0}
                    y={3.5}
                    textAnchor="middle"
                    fill={palette.textPrimary}
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {edge.relation}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* 4. All 25 Interactive Philosophical Geometric Sigils & Sculptural Typography */}
        {layout.nodes.map((node) => {
          const isSelected = node.id === selectedId;
          const isHovered = node.id === hoveredId;
          const inChain = isNodeInLineage(node.id);
          const isMatch = matchingIds.has(node.id);

          const emphasis = !isMatch
            ? 0.2
            : isSelected || isHovered
              ? 1
              : threadIllumination.kind === 'all'
                ? 0.94
                : inChain
                  ? 0.88
                  : themeMode === 'light'
                    ? 0.78
                    : 0.65;

          const color =
            activeThreadId && node.theorist.threads.includes(activeThreadId)
              ? palette.threadColors[activeThreadId]
              : palette.threadColors[node.theorist.threads[0]];

          const r = isSelected
            ? node.radius * 1.18
            : isHovered
              ? node.radius * 1.08
              : node.radius;

          const columnCenter =
            node.tradition === 'korean' ? layout.eastCenterAxis : layout.westCenterAxis;
          const toRight = node.x >= columnCenter;
          const placeAbove = node.labelPlacement
            ? node.labelPlacement === 'above'
            : node.y < columnCenter;
          const showRegularWork = isSelected || isHovered;
          const regularLabelY = placeAbove
            ? -(r + (showRegularWork ? 72 : 38))
            : r + (showRegularWork ? 34 : 26);
          const firstWork = node.theorist.majorWorks[0]?.title ?? '';
          const shortWork = firstWork.length > 34 ? `${firstWork.slice(0, 32)}…` : firstWork;
          const primaryLabel = node.theorist.nativeName ?? node.theorist.name;
          const subLabel = node.theorist.nativeName
            ? `${node.theorist.name} · ${node.theorist.lifespan}`
            : node.theorist.lifespan;
          const isKorean = node.tradition === 'korean';

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              data-node-trigger="true"
              data-theorist-id={node.id}
              data-tradition={node.tradition}
              role="button"
              tabIndex={0}
              aria-label={`${
                node.theorist.nativeName
                  ? `${node.theorist.nativeName} (${node.theorist.name})`
                  : node.theorist.name
              }, ${node.theorist.lifespan}, ${node.theorist.movement} — open scholarly monograph`}
              aria-pressed={isSelected}
              onClick={(e) => {
                e.stopPropagation();
                handleNodeClick(node.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleNodeClick(node.id);
                }
              }}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId((curr) => (curr === node.id ? null : curr))}
              className="cursor-pointer focus:outline-none"
            >
              {/* Generous invisible hit circle for easy tapping/clicking */}
              <circle cx={0} cy={0} r={r + 16} fill="transparent" />

              <SigilSvg
                theoristId={node.id}
                radius={r}
                color={color}
                isSelected={isSelected}
                emphasis={emphasis}
                medallionFill={palette.medallionFill}
                medallionSelectedFill={palette.medallionSelectedFill}
                selectedStroke={palette.sigilSelectedStroke}
              />

              {/* Editorial typography with subtle background halo so labels stay crisp over threads */}
              {displayMode === 'sero' ? (
                <g
                  transform={`translate(${toRight ? r + 20 : -(r + 20)}, 0)`}
                  textAnchor={toRight ? 'start' : 'end'}
                  opacity={
                    !isMatch
                      ? 0.25
                      : isSelected || isHovered
                        ? 1
                        : inChain
                          ? 0.96
                          : themeMode === 'light'
                            ? 0.85
                            : 0.78
                  }
                  style={{ paintOrder: 'stroke' }}
                >
                  <text
                    y={-5}
                    fill={palette.textPrimary}
                    stroke={palette.textHaloStroke}
                    strokeWidth={5}
                    strokeLinejoin="round"
                    fontSize={isKorean ? (isSelected ? 22 : 19) : isSelected ? 25 : 21}
                    fontWeight={isSelected ? 600 : 500}
                    fontFamily={
                      isKorean
                        ? 'Noto Serif KR, Cormorant Garamond, Georgia, serif'
                        : 'Cormorant Garamond, Georgia, serif'
                    }
                  >
                    {primaryLabel}
                  </text>
                  <text
                    y={14}
                    fill={palette.textMuted}
                    stroke={palette.textHaloStroke}
                    strokeWidth={4}
                    strokeLinejoin="round"
                    fontSize={10.5}
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {subLabel}
                  </text>
                  {(isSelected || isHovered || inChain) && (
                    <text
                      y={32}
                      fill={color}
                      stroke={palette.textHaloStroke}
                      strokeWidth={4}
                      strokeLinejoin="round"
                      fontSize={14.5}
                      fontStyle="italic"
                      fontFamily="Cormorant Garamond, Georgia, serif"
                    >
                      {shortWork}
                    </text>
                  )}
                </g>
              ) : (
                <g
                  transform={`translate(0, ${regularLabelY})`}
                  textAnchor="middle"
                  opacity={
                    !isMatch
                      ? 0.25
                      : isSelected || isHovered
                        ? 1
                        : inChain
                          ? 0.96
                          : themeMode === 'light'
                            ? 0.88
                            : 0.82
                  }
                  style={{ paintOrder: 'stroke' }}
                >
                  <text
                    y={0}
                    fill={palette.textPrimary}
                    stroke={palette.textHaloStroke}
                    strokeWidth={5.5}
                    strokeLinejoin="round"
                    fontSize={isKorean ? (isSelected ? 20 : 18) : isSelected ? 22 : 19.5}
                    fontWeight={isSelected ? 600 : 500}
                    fontFamily={
                      isKorean
                        ? 'Noto Serif KR, Cormorant Garamond, Georgia, serif'
                        : 'Cormorant Garamond, Georgia, serif'
                    }
                  >
                    {primaryLabel}
                  </text>
                  <text
                    y={16.5}
                    fill={palette.textMuted}
                    stroke={palette.textHaloStroke}
                    strokeWidth={4}
                    strokeLinejoin="round"
                    fontSize={10}
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {subLabel}
                  </text>
                  {showRegularWork && (
                    <text
                      y={33.5}
                      fill={color}
                      stroke={palette.textHaloStroke}
                      strokeWidth={4}
                      strokeLinejoin="round"
                      fontSize={13.5}
                      fontStyle="italic"
                      fontFamily="Cormorant Garamond, Georgia, serif"
                    >
                      {shortWork}
                    </text>
                  )}
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* Whisper-subtle 9:16 Sero safe-zone framing ticks placed clearly between HUD rail and bottom dock */}
      {showSeroCropMarks && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <g stroke={palette.cropMarkColor} strokeOpacity={0.24} strokeWidth={1} fill="none">
            <path d={`M ${cropLeft} ${cropTop + 18} L ${cropLeft} ${cropTop} L ${cropLeft + 18} ${cropTop}`} />
            <path d={`M ${cropLeft + cropW - 18} ${cropTop} L ${cropLeft + cropW} ${cropTop} L ${cropLeft + cropW} ${cropTop + 18}`} />
            <path d={`M ${cropLeft} ${cropBottom - 18} L ${cropLeft} ${cropBottom} L ${cropLeft + 18} ${cropBottom}`} />
            <path d={`M ${cropLeft + cropW - 18} ${cropBottom} L ${cropLeft + cropW} ${cropBottom} L ${cropLeft + cropW} ${cropBottom - 18}`} />
          </g>
          <line
            x1={cropLeft}
            y1={cropTop + 18}
            x2={cropLeft}
            y2={cropBottom - 18}
            stroke={palette.cropMarkColor}
            strokeOpacity={0.07}
            strokeWidth={1}
          />
          <line
            x1={cropLeft + cropW}
            y1={cropTop + 18}
            x2={cropLeft + cropW}
            y2={cropBottom - 18}
            stroke={palette.cropMarkColor}
            strokeOpacity={0.07}
            strokeWidth={1}
          />
          <text
            x={cropLeft + cropW - 10}
            y={cropTop + 16}
            textAnchor="end"
            fill={palette.cropMarkColor}
            fillOpacity={0.44}
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
          >
            SERO 43″ · 2160×3840 · 9:16
          </text>
        </svg>
      )}
    </div>
  );
}
