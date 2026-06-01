import { 
    EVENT_TAP, 
    type BrowserElement, 
    DEFAULT, 
    OVERLAY_VISIBILITY_HOVER, 
    PlainArrowOverlay,
    AnchorLocations,
    type NodeEventCallbackPayload,
    type PortEventCallbackPayload,
    type ViewSpec
} from "@visuallyjs/browser-ui";
import {
    SELECTABLE,
    TYPE_CALL_FORWARD,
    TYPE_CONDITIONS,
    TYPE_KEYPAD_ENTRY,
    TYPE_REQUEST,
    TYPE_SET_VARIABLES
} from "./constants";
import { nodeTemplates } from "./node-templates";

/**
 * View options map node/group types to the template used to render them and to various aspects of the given vertex type's
 * behaviour. They also allow you to map edge types to edge appearance and behaviour, although for simple config
 * you can use the `edges` render option in place of an edge mapping a view (see render-options).
 */
const viewOptions:ViewSpec<BrowserElement> = {
    nodes: {
        // abstract parent mapping with an event binding to the TAP event - user taps a node
        // and it is set as the Toolkit's current selection.
        [SELECTABLE]: {
            events: {
                [EVENT_TAP]: (p: NodeEventCallbackPayload<BrowserElement>) => {
                    p.model.setSelection(p.obj)
                }
            }
        },
        [DEFAULT]: {
            // The default mapping uses nodeTemplates.default. If there is no other mapping found for a node this
            // one is used.
            parent: SELECTABLE,
            template: nodeTemplates.default
        },
        // Some more complex nodes have their own templates...
        [TYPE_SET_VARIABLES]: {
            parent: SELECTABLE,
            template: nodeTemplates[TYPE_SET_VARIABLES]
        },
        [TYPE_REQUEST]: {
            parent: SELECTABLE,
            template: nodeTemplates[TYPE_REQUEST]
        },
        [TYPE_KEYPAD_ENTRY]: {
            parent: SELECTABLE,
            template: nodeTemplates[TYPE_KEYPAD_ENTRY]
        },
        [TYPE_CONDITIONS]: {
            parent: SELECTABLE,
            template: nodeTemplates[TYPE_CONDITIONS]
        },
        [TYPE_CALL_FORWARD]: {
            parent: SELECTABLE,
            template: nodeTemplates[TYPE_CALL_FORWARD]
        }
    },
    edges: {
        [DEFAULT]: {
            // edges have a delete button that is visible on hover (although on
            // a touch device visuallyjs will ensure it is always visible)
            deleteButton: OVERLAY_VISIBILITY_HOVER,
            targetMarker: {
                // show a plain arrow at the end of each edge.
                type: PlainArrowOverlay.type,
                options: {
                    width: 10,
                    length: 10
                }
            }
        }
    }
}

export default viewOptions
