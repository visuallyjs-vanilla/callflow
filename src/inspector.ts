import {
    Base,
    isNode,
    isPort,
    VanillaInspector,
    Surface,
    uuid,
    Vertex
} from "@visuallyjs/browser-ui"

import {
    PROPERTY_TEXT,
    PROPERTY_URL,
    TYPE_CONDITIONS,
    PROPERTY_NUMBER,
    TYPE_CALL_FORWARD,
    TYPE_PLAY_AUDIO,
    TYPE_REQUEST,
    TYPE_SET_VARIABLES
} from "./constants"


const TMPL_PLAY_AUDIO = "tmplPlayAudio"
const TMPL_REQUEST = "tmplRequest"
const TMPL_CALL_FORWARD = "tmplCallForward"
const TMPL_SET_VARIABLES = "tmplSetVariables"
const TMPL_CONDITION = "tmplCondition"

const inspectorTemplates = {
    [TMPL_PLAY_AUDIO]: `
        <div class="vjs-callflow-inspector">
            <span>Text:</span>
            <textarea rows="10" cols="10" vjs-att="${PROPERTY_TEXT}" vjs-focus="true" placeholder="enter text to speak..."></textarea>
        </div>
    `,
    [TMPL_REQUEST]: `
        <div class="vjs-callflow-inspector">
            <span>URL:</span>
            <input type="text" vjs-att="${PROPERTY_URL}" vjs-focus="true" placeholder="enter request URL..." />
        </div>
    `,
    [TMPL_CALL_FORWARD]: `
        <div class="vjs-callflow-inspector">
            <span>Phone Number:</span>
            <input type="text" vjs-att="${PROPERTY_NUMBER}" vjs-focus="true" placeholder="enter phone number..." />
        </div>
    `,
    [TMPL_CONDITION]: `
        <div class="vjs-callflow-inspector">
            <span>Condition:</span>
            <input vjs-att="value" placeholder="enter condition..." vjs-focus="true" />
        </div>
    `,
    [TMPL_SET_VARIABLES]: `
        <div class="vjs-callflow-inspector">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Value</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    <r-each in="variables" key="id">
                        <tr>
                            <td><input value="{{name}}" type="text" data-id="{{id}}" class="vjs-variable-name-input" /></td>
                            <td><input value="{{value}}" type="text" data-id="{{id}}" class="vjs-variable-value-input" /></td>
                            <td><button class="vjs-variable-delete" data-id="{{id}}">✖</button></td>
                        </tr>
                    </r-each>
                    <tr>
                        <td colspan="2"><hr style="color:whitesmoke" /></td>
                    </tr>
                    <tr>
                        <td><input placeholder="new variable name" type="text" class="vjs-new-variable-name" /></td>
                        <td><input placeholder="new variable value" type="text" class="vjs-new-variable-value" /></td>
                        <td><button class="vjs-variable-add">+</button></td>
                    </tr>
                </tbody>
            </table>
            <div class="vjs-callflow-set-variables-buttons">
                <button class="vjs-save-variables">Save</button>
                <button class="vjs-cancel-inspector">Cancel</button>
            </div>
        </div>
    `
}

export class CallflowInspector extends VanillaInspector {

    constructor(surface: Surface, container: HTMLElement) {
        super({
            ui: surface as any,
            container,
            templateResolver: (obj: Base) => {
                let type = ""
                if (isNode(obj)) {
                    type = obj.type
                } else if (isPort(obj)) {
                    const portTypeMap: Record<string, string> = {
                        [TYPE_CONDITIONS]: "condition"
                    }
                    type = portTypeMap[obj.getParent().type] || ""
                }

                switch (type) {
                    case TYPE_PLAY_AUDIO: return inspectorTemplates[TMPL_PLAY_AUDIO]
                    case TYPE_REQUEST: return inspectorTemplates[TMPL_REQUEST]
                    case TYPE_CALL_FORWARD: return inspectorTemplates[TMPL_CALL_FORWARD]
                    case TYPE_SET_VARIABLES: return inspectorTemplates[TMPL_SET_VARIABLES]
                    case "condition": return inspectorTemplates[TMPL_CONDITION]
                    default: return ""
                }
            }
        })

        // Handle Set Variables interactions
        this.container.addEventListener("click", (e: MouseEvent) => {
            const target = e.target as HTMLElement
            const node = this.current[0] as Vertex | undefined
            if (!node) return

            if (target.classList.contains("vjs-variable-add")) {
                const nameInput = this.container.querySelector(".vjs-new-variable-name") as HTMLInputElement
                const valueInput = this.container.querySelector(".vjs-new-variable-value") as HTMLInputElement
                if (nameInput.value.length > 0 && valueInput.value.length > 0) {
                    const row = document.createElement('tr')
                    const id = uuid()
                    for (const [clazz, value] of [['vjs-variable-name-input', nameInput.value], ['vjs-variable-value-input', valueInput.value]]) {
                        const cell = document.createElement('td')
                        const input = document.createElement('input')
                        input.className = clazz; input.type = 'text'; input.value = value; input.dataset.id = id
                        cell.append(input); row.append(cell)
                    }
                    const cell = document.createElement('td'); const remove = document.createElement('button')
                    remove.className = 'vjs-variable-delete'; remove.dataset.id = id; remove.textContent = '✖'; cell.append(remove); row.append(cell)
                    const tbody = this.container.querySelector('tbody')!
                    tbody.insertBefore(row, tbody.children[tbody.children.length - 2])
                    nameInput.value = ''; valueInput.value = ''
                }
            } else if (target.classList.contains("vjs-variable-delete")) {
                target.closest('tr')?.remove()
            } else if (target.classList.contains("vjs-save-variables")) {
                const variables: Array<any> = []
                this.container.querySelectorAll("tbody tr").forEach((tr) => {
                    const nameInput = tr.querySelector(".vjs-variable-name-input") as HTMLInputElement
                    const valueInput = tr.querySelector(".vjs-variable-value-input") as HTMLInputElement
                    if (nameInput && valueInput) {
                        variables.push({
                            id: nameInput.getAttribute("data-id"),
                            name: nameInput.value,
                            value: valueInput.value
                        })
                    }
                })
                surface.model.updateNode(node, { variables })
                surface.model.clearSelection()
            } else if (target.classList.contains("vjs-cancel-inspector")) {
                surface.model.clearSelection()
            }
        })

    }

}
