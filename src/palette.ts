import { type BrowserElement, type Surface, Palette } from "@visuallyjs/browser-ui";
import { NODE_TYPES } from "./node-types";

export function configurePalette(paletteContainer: BrowserElement, surface: Surface) {
    new Palette(surface, {
        source: paletteContainer,
        contentTemplate: `
            <r-each in="nodeTypes" key="type">
                <div data-vjs-type="{{type}}" title="Drag to add new" class="vjs-callflow-palette-item">
                    <div class="vjs-callflow-node-icon"></div>
                    {{ label }}
                </div>
            </r-each>
        `,
        data: { nodeTypes: NODE_TYPES },
        dataGenerator: (el: BrowserElement) => {
            const type = el.getAttribute("data-vjs-type")
            const nodeType = NODE_TYPES.find(nt => nt.type === type)
            const base: any = Object.assign({ type }, JSON.parse(JSON.stringify(nodeType?.payload || {})))
            return base
        }
    })
}
