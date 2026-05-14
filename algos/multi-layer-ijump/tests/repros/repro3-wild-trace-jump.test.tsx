import type { SimpleRouteJson } from "autorouting-dataset/lib/solver-utils/SimpleRouteJson"
import type { AnyCircuitElement } from "circuit-json"
import { expect, test } from "bun:test"
import { convertCircuitJsonToPcbSvg } from "circuit-to-svg"
import { MultilayerIjump } from "../../MultilayerIjump"

const input: SimpleRouteJson = {
  minTraceWidth: 0.1,
  layerCount: 2,
  bounds: { minX: -8, maxX: 4, minY: -22, maxY: -10 },
  obstacles: [
    {
      type: "oval",
      layers: ["top", "inner1", "inner2", "bottom"],
      center: { x: -4.325, y: -18.594 },
      width: 1.2,
      height: 2,
      connectedTo: ["pcb_plated_hole_2"],
    },
    {
      type: "rect",
      layers: ["top"],
      center: { x: -4.49, y: -15 },
      width: 0.54,
      height: 0.64,
      connectedTo: ["pcb_smtpad_109", "source_trace_19"],
    },
    {
      type: "rect",
      layers: ["top"],
      center: { x: -5.51, y: -12 },
      width: 0.54,
      height: 0.64,
      connectedTo: ["pcb_smtpad_110", "source_trace_20"],
    },
    {
      type: "rect",
      layers: ["top"],
      center: { x: -4.49, y: -12 },
      width: 0.54,
      height: 0.64,
      connectedTo: ["pcb_smtpad_111", "source_trace_21"],
    },
  ],
  connections: [
    {
      name: "source_trace_18",
      pointsToConnect: [
        { x: -5.51, y: -15, layer: "top", pcb_port_id: "pcb_port_108" },
        { x: -1.25, y: -17.551, layer: "top", pcb_port_id: "pcb_port_5" },
      ],
    },
    {
      name: "source_trace_20",
      pointsToConnect: [
        { x: -5.51, y: -12, layer: "top", pcb_port_id: "pcb_port_110" },
        { x: 1.75, y: -17.551, layer: "top", pcb_port_id: "pcb_port_11" },
      ],
    },
  ],
}

const fixtureCircuitJson: AnyCircuitElement[] = [
  {
    type: "pcb_board",
    pcb_board_id: "pcb_board_0",
    center: { x: -2, y: -16 },
    width: 12,
    height: 12,
  },
  {
    type: "pcb_plated_hole",
    pcb_plated_hole_id: "pcb_plated_hole_2",
    pcb_component_id: "pcb_component_0",
    outer_width: 1.2,
    outer_height: 2,
    hole_width: 0.8,
    hole_height: 1.6,
    shape: "pill",
    port_hints: ["anchor"],
    x: -4.325,
    y: -18.594,
    layers: ["top", "bottom"],
    ccw_rotation: 0,
  },
  {
    type: "pcb_smtpad",
    pcb_smtpad_id: "pcb_smtpad_108",
    pcb_component_id: "pcb_component_9",
    pcb_port_id: "pcb_port_108",
    layer: "top",
    shape: "rect",
    width: 0.54,
    height: 0.64,
    port_hints: ["left"],
    x: -5.51,
    y: -15,
  },
  {
    type: "pcb_smtpad",
    pcb_smtpad_id: "pcb_smtpad_109",
    pcb_component_id: "pcb_component_9",
    pcb_port_id: "pcb_port_109",
    layer: "top",
    shape: "rect",
    width: 0.54,
    height: 0.64,
    port_hints: ["right"],
    x: -4.49,
    y: -15,
  },
  {
    type: "pcb_smtpad",
    pcb_smtpad_id: "pcb_smtpad_110",
    pcb_component_id: "pcb_component_10",
    pcb_port_id: "pcb_port_110",
    layer: "top",
    shape: "rect",
    width: 0.54,
    height: 0.64,
    port_hints: ["left"],
    x: -5.51,
    y: -12,
  },
  {
    type: "pcb_smtpad",
    pcb_smtpad_id: "pcb_smtpad_111",
    pcb_component_id: "pcb_component_10",
    pcb_port_id: "pcb_port_111",
    layer: "top",
    shape: "rect",
    width: 0.54,
    height: 0.64,
    port_hints: ["right"],
    x: -4.49,
    y: -12,
  },
  {
    type: "pcb_smtpad",
    pcb_smtpad_id: "pcb_smtpad_5",
    pcb_component_id: "pcb_component_0",
    pcb_port_id: "pcb_port_5",
    layer: "top",
    shape: "rect",
    width: 0.3,
    height: 1.3,
    port_hints: ["A5"],
    x: -1.25,
    y: -17.551,
  },
  {
    type: "pcb_smtpad",
    pcb_smtpad_id: "pcb_smtpad_11",
    pcb_component_id: "pcb_component_0",
    pcb_port_id: "pcb_port_11",
    layer: "top",
    shape: "rect",
    width: 0.3,
    height: 1.3,
    port_hints: ["B5"],
    x: 1.75,
    y: -17.551,
  },
]

test("repro3 multi-layer ijump creates wild trace jump", () => {
  const autorouter = new MultilayerIjump({ input, debug: true })
  const solution = autorouter.solveAndMapToTraces()

  expect(solution).toHaveLength(2)
  expect(
    convertCircuitJsonToPcbSvg(fixtureCircuitJson.concat(solution as any)),
  ).toMatchSvgSnapshot(import.meta.path)
})
