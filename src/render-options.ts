import {
    BackgroundPlugin,
    GeneratedGridBackground,
    AnchorLocations,
    CONNECTOR_TYPE_ORTHOGONAL,
    PLUGIN_TYPE_LINE_CROSSINGS,
    LassoPlugin,
    MiniviewPlugin,
    ControlsPlugin,
    EVENT_TAP, type ModelEventCallbackPayload, type VanillaSurfaceOptions, type ObjectData
} from "@visuallyjs/browser-ui";

import viewOptions from "./view-options.ts"
import {NODE_TYPES} from "./node-types.ts";

const renderOptions: VanillaSurfaceOptions = {

    // zoom content to fit on load
    zoomToFit:true,
    // allow user to right-click to inspect (in prod you probably want to leave this out)
    consumeRightClick:false,
    edges:{
        // paint a transparent outline around connectors, to make it easier to hover
        // to see the delete button.
        paintOutline:true,
        // anchors are always on the right edge of the source and the left edge of the target
        anchors:[AnchorLocations.Right, AnchorLocations.Left],
        // use an orthogonal connector with a 5px corner radius
        connector:{
            type:CONNECTOR_TYPE_ORTHOGONAL,
            options:{
                cornerRadius:5
            }
        }
    },
    // Plugins to use in the canvas.
    plugins:[
        LassoPlugin.type,
        {
            type:BackgroundPlugin.type,
            options:{
                type:GeneratedGridBackground.type
            }
        },
        {
            type:MiniviewPlugin.type,
            options:{
                container:document.querySelector<HTMLDivElement>('.vjs-miniview')!
            }
        },
        {
            type:ControlsPlugin.type,
            options:{
                container:document.querySelector<HTMLDivElement>('.vjs-controls')!
            }
        },
        PLUGIN_TYPE_LINE_CROSSINGS
    ],
    // mappings of edge/node types to appearance and behaviour
    view:viewOptions,
    // this macro gets the label to use for nodes by looking up the node type in the NODE_TYPES array.
    templateMacros:{
        "label":(d:ObjectData):string => {
            return NODE_TYPES.find(nt => nt.type ===d.type)!.label
        },
    },
    modelEvents:[
        {
            event: EVENT_TAP,
            selector: ".vjs-callflow-delete",
            callback: (mc: ModelEventCallbackPayload) => {
                mc.model.removeNode(mc.objectInfo.obj as any)
            }
        },
        {
            event: EVENT_TAP,
            selector: ".vjs-callflow-condition .vjs-edge-delete",
            callback: (mc: ModelEventCallbackPayload) => {
                const node = mc.objectInfo.obj as any
                const portId = mc.objectInfo.el.parentElement!.getAttribute("data-vjs-port")
                const port = node.getPort(portId)
                if (port != null) {
                    mc.model.removePort(port)
                }
            }
        },
        {
            event: EVENT_TAP,
            selector: ".vjs-callflow-add-condition",
            callback: (mc: ModelEventCallbackPayload) => {
                const node = mc.objectInfo.obj as any
                const order = (node.data.conditions || []).length
                const id = `${order}`
                mc.model.addNewPort(node, "condition", {
                    id,
                    order,
                    value: "New Condition"
                })
                setTimeout(() => {
                    const port = node.getPort(id)
                    if (port) {
                        mc.model.setSelection(port)
                    }
                })
            }
        },
        {
            event: EVENT_TAP,
            selector: ".vjs-callflow-condition span",
            callback: (mc: ModelEventCallbackPayload) => {
                const node = mc.objectInfo.obj as any
                const portId = mc.objectInfo.el.parentElement!.getAttribute("data-vjs-port")
                const port = node.getPort(portId)
                if (port != null) {
                    mc.model.setSelection(port)
                }
            }
        }
    ]
}

export default renderOptions
