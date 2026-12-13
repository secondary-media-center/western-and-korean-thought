import type {
  DisplayMode,
  EraDefinition,
  Theorist,
  ThreadId,
  TraditionId,
} from '../types/theory';
import { groupTheoristsByEra } from './theoryGraph';

export const LUMINOUS_THREAD_COLORS: Record<ThreadId, string> = {
  'reality-hyperreality': '#F3E3B1',
  mimesis: '#6495ED',
  'form-sign': '#4CC9A0',
  'power-history': '#E06D5A',
  'psyche-subject': '#B388EB',
  'reader-play': '#E5B454',
  'body-media': '#4DB8C4',
  'gender-identity': '#F27EA9',
  'race-empire': '#F0935B',
  'nature-ecology': '#6FD17A',
  'ethics-value': '#C7A97B',
  'aesthetics-sublime': '#A7A6F5',
  'world-translation': '#5CC9E6',
};

export interface CanvasNodeLayout {
  id: string;
  theorist: Theorist;
  tradition: TraditionId;
  x: number;
  y: number;
  eraIndex: number;
  radius: number;
  primaryColor: string;
  labelPlacement?: 'above' | 'below';
}

export interface RectBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/**
 * Estimates the conservative screen-space bounding boxes (sigil circle + label stack)
 * for a thinker node in Regular Screen (horizontal) mode so layout and tests guarantee zero overlap.
 */
export function getRegularNodeBoxes(
  node: Pick<CanvasNodeLayout, 'x' | 'y' | 'radius' | 'theorist' | 'labelPlacement'>
): { sigil: RectBox; label: RectBox } {
  const nativeLen = node.theorist.nativeName?.length ?? 0;
  const nameLen = node.theorist.name.length;
  const lifeLen = node.theorist.lifespan.length;
  const subLineLen = nativeLen > 0 ? nameLen + lifeLen + 3 : lifeLen;
  const labelW = Math.max(126, nativeLen * 20, nameLen * 11.2, subLineLen * 7.1);
  const halfW = labelW / 2 + 8;
  const sigilPad = node.radius + 10;

  const sigil: RectBox = {
    left: node.x - sigilPad,
    right: node.x + sigilPad,
    top: node.y - sigilPad,
    bottom: node.y + sigilPad,
  };

  const placeAbove = (node.labelPlacement ?? 'below') === 'above';
  const label: RectBox = placeAbove
    ? {
        left: node.x - halfW,
        right: node.x + halfW,
        top: node.y - (node.radius + 78),
        bottom: node.y - (node.radius + 12),
      }
    : {
        left: node.x - halfW,
        right: node.x + halfW,
        top: node.y + (node.radius + 12),
        bottom: node.y + (node.radius + 78),
      };

  return { sigil, label };
}

function boxesOverlap(a: RectBox, b: RectBox, pad = 0): boolean {
  return !(
    a.right + pad <= b.left ||
    b.right + pad <= a.left ||
    a.bottom + pad <= b.top ||
    b.bottom + pad <= a.top
  );
}

export interface CanvasEraMarker {
  era: EraDefinition;
  axisPos: number; // y in sero vertical mode, x in regular horizontal mode
}

export interface WorldLayout {
  mode: DisplayMode;
  width: number;
  height: number;
  westCenterAxis: number; // centerX of Western column (sero) or centerY of Western river (regular)
  eastCenterAxis: number; // centerX of Korean column (sero) or centerY of Korean river (regular)
  nodes: CanvasNodeLayout[];
  nodeMap: Map<string, CanvasNodeLayout>;
  eraMarkers: CanvasEraMarker[];
  threadLaneOffsets: Record<ThreadId, number>;
}

export interface CameraState {
  x: number; // world center x currently at viewport center
  y: number; // world center y currently at viewport center
  zoom: number;
}

export interface CubicCurve {
  x0: number;
  y0: number;
  cx1: number;
  cy1: number;
  cx2: number;
  cy2: number;
  x1: number;
  y1: number;
}

// Reality, Truth & Hyperreality sits at exact center (index 6), flanked symmetrically by 6 foundational and 6 expanded strands
export const THREAD_LANE_ORDER: ThreadId[] = [
  'mimesis',
  'form-sign',
  'power-history',
  'psyche-subject',
  'reader-play',
  'body-media',
  'reality-hyperreality',
  'gender-identity',
  'race-empire',
  'nature-ecology',
  'ethics-value',
  'aesthetics-sublime',
  'world-translation',
];

export function computeWorldLayout(
  theorists: Theorist[],
  eras: EraDefinition[],
  mode: DisplayMode
): WorldLayout {
  const grouped = groupTheoristsByEra(theorists, eras);
  const nodes: CanvasNodeLayout[] = [];
  const eraMarkers: CanvasEraMarker[] = [];

  if (mode === 'sero') {
    // Dual-tradition vertical monolith:
    // Western thread occupies left loom (centerX = 440), Korean thread occupies right loom (centerX = 1280),
    // synchronized horizontally across shared Era Meridians and linked by luminous East-West Bridges across x = 860.
    const width = 1720;
    const westCenterX = 440;
    const eastCenterX = 1280;
    const laneSpread = 28;
    const threadLaneOffsets = {} as Record<ThreadId, number>;
    THREAD_LANE_ORDER.forEach((th, i) => {
      threadLaneOffsets[th] = westCenterX + (i - 6) * laneSpread;
    });

    let cursorY = 185;
    const eraGap = 116;
    const itemStepY = 128;
    let westGlobalIdx = 0;
    let koreanGlobalIdx = 0;

    grouped.forEach(({ era, items }, eraIdx) => {
      const westItems = items.filter((t) => (t.tradition ?? 'western') === 'western');
      const koreanItems = items.filter((t) => t.tradition === 'korean');

      const eraStartY = cursorY;
      eraMarkers.push({ era, axisPos: cursorY - 58 });

      westItems.forEach((t) => {
        const laneAvg =
          t.threads.reduce((acc, th) => acc + threadLaneOffsets[th], 0) / t.threads.length;
        const isRealityCore = t.threads[0] === 'reality-hyperreality';
        const side = westGlobalIdx % 2 === 0 ? -1 : 1;
        const targetX = isRealityCore
          ? westCenterX + side * 46 + (laneAvg - westCenterX) * 0.25
          : westCenterX + side * 96 + (laneAvg - westCenterX) * 0.36;
        const clampedX = Math.max(305, Math.min(560, targetX));

        nodes.push({
          id: t.id,
          theorist: t,
          tradition: 'western',
          x: Math.round(clampedX),
          y: cursorY,
          eraIndex: eraIdx,
          radius: 28,
          primaryColor: LUMINOUS_THREAD_COLORS[t.threads[0]],
        });

        cursorY += itemStepY;
        westGlobalIdx += 1;
      });

      const eraEndY = Math.max(eraStartY + itemStepY * 2, cursorY - itemStepY);

      // Synchronize Korean thinkers directly beside the same historical epoch
      if (koreanItems.length > 0) {
        const span = Math.max(220, eraEndY - eraStartY);
        const pad = koreanItems.length > 1 ? Math.min(64, span * 0.08) : 0;

        koreanItems.forEach((t, kIdx) => {
          const y =
            koreanItems.length === 1
              ? Math.round((eraStartY + eraEndY) / 2)
              : Math.round(
                  eraStartY +
                    pad +
                    (kIdx / (koreanItems.length - 1)) * Math.max(120, span - 2 * pad)
                );

          const laneDelta =
            t.threads.reduce((acc, th) => acc + (threadLaneOffsets[th] - westCenterX), 0) /
            t.threads.length;
          const isRealityCore = t.threads[0] === 'reality-hyperreality';
          const side = koreanGlobalIdx % 2 === 0 ? -1 : 1;
          const targetX = isRealityCore
            ? eastCenterX + side * 46 + laneDelta * 0.25
            : eastCenterX + side * 96 + laneDelta * 0.36;
          const clampedX = Math.max(1160, Math.min(1415, targetX));

          nodes.push({
            id: t.id,
            theorist: t,
            tradition: 'korean',
            x: Math.round(clampedX),
            y,
            eraIndex: eraIdx,
            radius: 28,
            primaryColor: LUMINOUS_THREAD_COLORS[t.threads[0]],
          });

          koreanGlobalIdx += 1;
        });
      }

      cursorY += eraGap;
    });

    const rawHeight = cursorY + 140;
    const rawMidY = rawHeight / 2;
    const nucleusSanctuary = 380;
    nodes.forEach((n) => {
      if (n.y >= rawMidY) n.y += nucleusSanctuary;
    });
    eraMarkers.forEach((m) => {
      if (m.axisPos >= rawMidY) m.axisPos += nucleusSanctuary;
    });

    const height = rawHeight + nucleusSanctuary;
    return {
      mode,
      width,
      height,
      westCenterAxis: westCenterX,
      eastCenterAxis: eastCenterX,
      nodes,
      nodeMap: new Map(nodes.map((n) => [n.id, n])),
      eraMarkers,
      threadLaneOffsets,
    };
  }

  // Regular Screen: sweeping dual horizontal rivers flowing left (Antiquity) to right (Present):
  // Western literary theory flows across the upper river (centerY = 445),
  // Korean thought flows parallel below across the lower river (centerY = 1205),
  // separated by the luminous central equator (y = 810) and linked vertically by East-West Bridges.
  const height = 1620;
  const westCenterY = 445;
  const eastCenterY = 1205;
  const laneSpread = 32;
  const threadLaneOffsets = {} as Record<ThreadId, number>;
  THREAD_LANE_ORDER.forEach((th, i) => {
    threadLaneOffsets[th] = westCenterY + (i - 6) * laneSpread;
  });

  const ERA_HEADER_SAFE_TOP = 146;
  const WEST_SAFE_BOTTOM = 730;
  const KOREAN_SAFE_TOP = 892;
  const BOTTOM_SAFE_MAX = height - 48;

  let cursorX = 250;
  const eraGap = 230;
  const baseStepX = 204;
  const tierOffsets = [-128, 114, -62, 158];
  let westGlobalIdx = 0;
  let koreanGlobalIdx = 0;

  const isSlotClear = (
    candX: number,
    candY: number,
    radius: number,
    theorist: Theorist,
    placement: 'above' | 'below',
    minTop: number,
    maxBottom: number
  ): boolean => {
    const candBoxes = getRegularNodeBoxes({
      x: candX,
      y: candY,
      radius,
      theorist,
      labelPlacement: placement,
    });
    if (candBoxes.label.top < minTop || candBoxes.sigil.top < minTop) {
      return false;
    }
    if (candBoxes.label.bottom > maxBottom || candBoxes.sigil.bottom > maxBottom) {
      return false;
    }
    const nearby = nodes.filter((prev) => Math.abs(candX - prev.x) < 480);
    for (const prev of nearby) {
      const prevBoxes = getRegularNodeBoxes(prev);
      if (
        boxesOverlap(candBoxes.label, prevBoxes.label, 14) ||
        boxesOverlap(candBoxes.label, prevBoxes.sigil, 12) ||
        boxesOverlap(candBoxes.sigil, prevBoxes.label, 12) ||
        boxesOverlap(candBoxes.sigil, prevBoxes.sigil, 18)
      ) {
        return false;
      }
    }
    return true;
  };

  grouped.forEach(({ era, items }, eraIdx) => {
    const westItems = items.filter((t) => (t.tradition ?? 'western') === 'western');
    const koreanItems = items.filter((t) => t.tradition === 'korean');

    const eraStartX = cursorX;
    eraMarkers.push({ era, axisPos: cursorX - 104 });

    westItems.forEach((t) => {
      const longNameBonus = Math.max(0, (t.name.length - 17) * 6.5);
      if (westGlobalIdx > 0 && longNameBonus > 0) {
        cursorX += Math.round(longNameBonus * 0.55);
      }

      const laneAvg =
        t.threads.reduce((acc, th) => acc + threadLaneOffsets[th], 0) / t.threads.length;
      const isRealityCore = t.threads[0] === 'reality-hyperreality';
      const tierWave = tierOffsets[westGlobalIdx % tierOffsets.length];
      const idealY = isRealityCore
        ? westCenterY + (westGlobalIdx % 2 === 0 ? -74 : 74)
        : westCenterY * 0.48 + laneAvg * 0.52 + tierWave * 0.62;
      const clampedIdealY = Math.round(Math.max(245, Math.min(WEST_SAFE_BOTTOM - 105, idealY)));
      const idealPlacement: 'above' | 'below' = clampedIdealY < westCenterY ? 'above' : 'below';

      const radius = 26;
      let chosenY = clampedIdealY;
      let chosenPlacement: 'above' | 'below' = idealPlacement;
      let resolved = false;

      const yOffsets = [0, -38, 38, -78, 78, -118, 118, -158, 158, -198, 198, -238, 238];
      const placementOrder: Array<'above' | 'below'> =
        idealPlacement === 'above' ? ['above', 'below'] : ['below', 'above'];

      for (const dy of yOffsets) {
        for (const placement of placementOrder) {
          const candY = Math.round(
            Math.max(210, Math.min(WEST_SAFE_BOTTOM - 95, clampedIdealY + dy))
          );
          if (
            isSlotClear(cursorX, candY, radius, t, placement, ERA_HEADER_SAFE_TOP, WEST_SAFE_BOTTOM)
          ) {
            chosenY = candY;
            chosenPlacement = placement;
            resolved = true;
            break;
          }
        }
        if (resolved) break;
      }

      while (!resolved) {
        cursorX += 44;
        for (const placement of placementOrder) {
          if (
            isSlotClear(
              cursorX,
              clampedIdealY,
              radius,
              t,
              placement,
              ERA_HEADER_SAFE_TOP,
              WEST_SAFE_BOTTOM
            )
          ) {
            chosenY = clampedIdealY;
            chosenPlacement = placement;
            resolved = true;
            break;
          }
        }
      }

      nodes.push({
        id: t.id,
        theorist: t,
        tradition: 'western',
        x: cursorX,
        y: chosenY,
        eraIndex: eraIdx,
        radius,
        primaryColor: LUMINOUS_THREAD_COLORS[t.threads[0]],
        labelPlacement: chosenPlacement,
      });

      cursorX += baseStepX + Math.round(longNameBonus * 0.65);
      westGlobalIdx += 1;
    });

    const eraEndX = Math.max(eraStartX + 460, cursorX - baseStepX);

    // Place Korean thinkers synchronously across the same era's horizontal span in the lower river
    if (koreanItems.length > 0) {
      const spanX = Math.max(440, eraEndX - eraStartX);
      const insetX = koreanItems.length > 1 ? Math.min(70, spanX * 0.08) : 0;

      koreanItems.forEach((t, kIdx) => {
        let candX =
          koreanItems.length === 1
            ? Math.round((eraStartX + eraEndX) / 2)
            : Math.round(
                eraStartX +
                  insetX +
                  (kIdx / (koreanItems.length - 1)) * Math.max(360, spanX - 2 * insetX)
              );

        const laneDelta =
          t.threads.reduce((acc, th) => acc + (threadLaneOffsets[th] - westCenterY), 0) /
          t.threads.length;
        const tierWave = tierOffsets[koreanGlobalIdx % tierOffsets.length];
        const idealY = eastCenterY + laneDelta * 0.45 + tierWave * 0.68;
        const clampedIdealY = Math.round(
          Math.max(KOREAN_SAFE_TOP + 108, Math.min(BOTTOM_SAFE_MAX - 108, idealY))
        );
        const idealPlacement: 'above' | 'below' = clampedIdealY < eastCenterY ? 'above' : 'below';

        const radius = 26;
        let chosenY = clampedIdealY;
        let chosenPlacement: 'above' | 'below' = idealPlacement;
        let resolved = false;

        const yOffsets = [0, -40, 40, -82, 82, -124, 124, -166, 166, -210, 210];
        const placementOrder: Array<'above' | 'below'> =
          idealPlacement === 'above' ? ['above', 'below'] : ['below', 'above'];

        for (const dy of yOffsets) {
          for (const placement of placementOrder) {
            const candY = Math.round(
              Math.max(KOREAN_SAFE_TOP + 96, Math.min(BOTTOM_SAFE_MAX - 96, clampedIdealY + dy))
            );
            if (isSlotClear(candX, candY, radius, t, placement, KOREAN_SAFE_TOP, BOTTOM_SAFE_MAX)) {
              chosenY = candY;
              chosenPlacement = placement;
              resolved = true;
              break;
            }
          }
          if (resolved) break;
        }

        while (!resolved) {
          candX += 48;
          for (const placement of placementOrder) {
            if (
              isSlotClear(
                candX,
                clampedIdealY,
                radius,
                t,
                placement,
                KOREAN_SAFE_TOP,
                BOTTOM_SAFE_MAX
              )
            ) {
              chosenY = clampedIdealY;
              chosenPlacement = placement;
              resolved = true;
              break;
            }
          }
        }

        nodes.push({
          id: t.id,
          theorist: t,
          tradition: 'korean',
          x: candX,
          y: chosenY,
          eraIndex: eraIdx,
          radius,
          primaryColor: LUMINOUS_THREAD_COLORS[t.threads[0]],
          labelPlacement: chosenPlacement,
        });

        koreanGlobalIdx += 1;
      });
    }

    cursorX = Math.max(cursorX, eraEndX + baseStepX) + eraGap;
  });

  const rawWidth = cursorX + 200;
  const rawMidX = rawWidth / 2;
  // Generous sanctuary clears both the central Nucleus Astrolabe rings and adjacent thinker labels
  const nucleusSanctuary = 520;
  nodes.forEach((n) => {
    if (n.x >= rawMidX) n.x += nucleusSanctuary;
  });
  eraMarkers.forEach((m) => {
    if (m.axisPos >= rawMidX) m.axisPos += nucleusSanctuary;
  });

  const width = rawWidth + nucleusSanctuary;
  return {
    mode,
    width,
    height,
    westCenterAxis: westCenterY,
    eastCenterAxis: eastCenterY,
    nodes,
    nodeMap: new Map(nodes.map((n) => [n.id, n])),
    eraMarkers,
    threadLaneOffsets,
  };
}

export function getEdgeCurve(
  src: { x: number; y: number },
  dst: { x: number; y: number },
  mode: DisplayMode
): CubicCurve {
  if (mode === 'sero') {
    const dy = dst.y - src.y;
    const pull = Math.max(85, Math.abs(dy) * 0.45);
    return {
      x0: src.x,
      y0: src.y,
      cx1: src.x,
      cy1: src.y + pull,
      cx2: dst.x,
      cy2: dst.y - pull,
      x1: dst.x,
      y1: dst.y,
    };
  }

  const dx = dst.x - src.x;
  const pull = Math.max(90, Math.abs(dx) * 0.45);
  return {
    x0: src.x,
    y0: src.y,
    cx1: src.x + pull,
    cy1: src.y,
    cx2: dst.x - pull,
    cy2: dst.y,
    x1: dst.x,
    y1: dst.y,
  };
}

/**
 * Generates a graceful luminous bridge curve spanning the central East-West meridian
 * between a Western thinker and a Korean thinker.
 */
export function getCrossBridgeCurve(
  west: { x: number; y: number },
  east: { x: number; y: number },
  mode: DisplayMode
): CubicCurve {
  if (mode === 'sero') {
    const dx = east.x - west.x;
    const pull = Math.max(160, Math.abs(dx) * 0.42);
    return {
      x0: west.x,
      y0: west.y,
      cx1: west.x + pull,
      cy1: west.y,
      cx2: east.x - pull,
      cy2: east.y,
      x1: east.x,
      y1: east.y,
    };
  }

  const dy = east.y - west.y;
  const pull = Math.max(160, Math.abs(dy) * 0.42);
  return {
    x0: west.x,
    y0: west.y,
    cx1: west.x,
    cy1: west.y + pull,
    cx2: east.x,
    cy2: east.y - pull,
    x1: east.x,
    y1: east.y,
  };
}

export function sampleCubicBezier(curve: CubicCurve, t: number): { x: number; y: number } {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x: uuu * curve.x0 + 3 * uu * t * curve.cx1 + 3 * u * tt * curve.cx2 + ttt * curve.x1,
    y: uuu * curve.y0 + 3 * uu * t * curve.cy1 + 3 * u * tt * curve.cy2 + ttt * curve.y1,
  };
}

export interface ThreadedStrandGeometry {
  threadId: ThreadId;
  tradition?: TraditionId;
  pathD: string;
  anchors: Array<{ id: string; x: number; y: number }>;
}

/**
 * Builds a smooth calligraphic ribbon path that physically threads through every philosopher node
 * belonging to `threadId` (optionally scoped to `'western'` or `'korean'`) in chronological order.
 */
export function buildThreadedStrandPath(
  threadId: ThreadId,
  layout: WorldLayout,
  strandIndex: number,
  tradition?: TraditionId
): ThreadedStrandGeometry {
  const isCentral = threadId === 'reality-hyperreality';
  const belonging = layout.nodes
    .filter(
      (n) =>
        n.theorist.threads.includes(threadId) &&
        (!tradition || n.tradition === tradition)
    )
    .sort((a, b) => (layout.mode === 'sero' ? a.y - b.y : a.x - b.x));

  const anchors = belonging.map((n) => ({ id: n.id, x: n.x, y: n.y }));

  if (belonging.length === 0) {
    return { threadId, tradition, pathD: '', anchors };
  }

  const nucleusX = layout.width / 2;
  const nucleusY = layout.height / 2;

  const waypoints: Array<{ x: number; y: number }> = [];
  let insertedNucleus = false;

  for (const node of belonging) {
    if (isCentral && !insertedNucleus) {
      const pastCenter = layout.mode === 'sero' ? node.y > nucleusY : node.x > nucleusX;
      if (pastCenter) {
        waypoints.push({ x: nucleusX, y: nucleusY });
        insertedNucleus = true;
      }
    }
    waypoints.push({ x: node.x, y: node.y });
  }
  if (isCentral && !insertedNucleus) {
    waypoints.push({ x: nucleusX, y: nucleusY });
  }

  const lateralOffset = isCentral ? 0 : ((strandIndex % 7) - 3) * 8;

  const segments: string[] = [
    `M ${waypoints[0].x.toFixed(1)} ${waypoints[0].y.toFixed(1)}`,
  ];

  for (let i = 0; i < waypoints.length - 1; i++) {
    const p0 = waypoints[i];
    const p1 = waypoints[i + 1];

    if (layout.mode === 'sero') {
      const dy = p1.y - p0.y;
      const pull = Math.min(220, Math.max(48, Math.abs(dy) * 0.44));
      const cx1 = p0.x + lateralOffset;
      const cy1 = p0.y + pull;
      const cx2 = p1.x + lateralOffset;
      const cy2 = p1.y - pull;
      segments.push(
        `C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${p1.x.toFixed(
          1
        )} ${p1.y.toFixed(1)}`
      );
    } else {
      const dx = p1.x - p0.x;
      const pull = Math.min(240, Math.max(52, Math.abs(dx) * 0.44));
      const cx1 = p0.x + pull;
      const cy1 = p0.y + lateralOffset;
      const cx2 = p1.x - pull;
      const cy2 = p1.y + lateralOffset;
      segments.push(
        `C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${p1.x.toFixed(
          1
        )} ${p1.y.toFixed(1)}`
      );
    }
  }

  return {
    threadId,
    tradition,
    pathD: segments.join(' '),
    anchors,
  };
}

export function screenToWorld(
  screenX: number,
  screenY: number,
  viewportW: number,
  viewportH: number,
  camera: CameraState
): { x: number; y: number } {
  return {
    x: (screenX - viewportW / 2) / camera.zoom + camera.x,
    y: (screenY - viewportH / 2) / camera.zoom + camera.y,
  };
}

export function findNodeAtWorldPoint(
  nodes: CanvasNodeLayout[],
  worldX: number,
  worldY: number,
  hitPadding = 16
): CanvasNodeLayout | null {
  let closest: CanvasNodeLayout | null = null;
  let bestDistSq = Infinity;

  for (const node of nodes) {
    const dx = worldX - node.x;
    const dy = worldY - node.y;
    const r = node.radius + hitPadding;
    const distSq = dx * dx + dy * dy;
    if (distSq <= r * r && distSq < bestDistSq) {
      bestDistSq = distSq;
      closest = node;
    }
  }
  return closest;
}

export function clampCamera(
  camera: CameraState,
  layout: WorldLayout
): CameraState {
  const zoom = Math.max(0.28, Math.min(1.65, camera.zoom));
  const padX = layout.mode === 'sero' ? 240 : 280;
  const padY = layout.mode === 'sero' ? 280 : 220;

  return {
    zoom,
    x: Math.max(-padX, Math.min(layout.width + padX, camera.x)),
    y: Math.max(-padY, Math.min(layout.height + padY, camera.y)),
  };
}

/**
 * Smoothly scales zoom around a specific screen coordinate (cursor or viewport center),
 * keeping the exact world point beneath that coordinate stationary.
 */
export function zoomCameraAroundPoint(
  camera: CameraState,
  scaleFactor: number,
  anchorScreenX: number,
  anchorScreenY: number,
  viewportW: number,
  viewportH: number,
  layout: WorldLayout
): CameraState {
  const worldBefore = screenToWorld(anchorScreenX, anchorScreenY, viewportW, viewportH, camera);
  const nextZoom = Math.max(0.28, Math.min(1.65, camera.zoom * scaleFactor));
  const nextX = worldBefore.x - (anchorScreenX - viewportW / 2) / nextZoom;
  const nextY = worldBefore.y - (anchorScreenY - viewportH / 2) / nextZoom;

  return clampCamera(
    {
      x: nextX,
      y: nextY,
      zoom: nextZoom,
    },
    layout
  );
}

export function getDefaultCamera(
  layout: WorldLayout,
  viewportW: number,
  viewportH: number,
  focusNodeId?: string
): CameraState {
  const target = focusNodeId ? layout.nodeMap.get(focusNodeId) : layout.nodes[0];

  if (layout.mode === 'sero') {
    // Fit both the Western (left) and Korean (right) parallel looms cleanly inside desktop & 4K Sero displays
    const fitWidthZoom = (viewportW * 0.94) / layout.width;
    const zoom =
      viewportW >= 1024
        ? Math.min(0.84, Math.max(0.56, fitWidthZoom))
        : Math.min(0.82, Math.max(0.32, fitWidthZoom));
    return clampCamera(
      {
        x: layout.width / 2,
        y: target ? target.y + 125 : 380,
        zoom: Math.max(0.3, Math.min(1.0, zoom)),
      },
      layout
    );
  }

  // Regular Screen dual horizontal rivers: fit both Western (upper) & Korean (lower) rivers simultaneously
  const fitHeightZoom = (viewportH * 0.88) / layout.height;
  const zoom = Math.min(0.84, Math.max(0.46, fitHeightZoom));
  return clampCamera(
    {
      x: target ? target.x + 280 : 620,
      y: layout.height / 2,
      zoom,
    },
    layout
  );
}
