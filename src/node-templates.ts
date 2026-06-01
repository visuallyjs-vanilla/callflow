import { 
    TYPE_CALL_FORWARD, 
    TYPE_CONDITIONS, 
    TYPE_KEYPAD_ENTRY, 
    TYPE_REQUEST, 
    TYPE_SET_VARIABLES,
    ALL_KEYS
} from "./constants"

export const nodeTemplates = {
    // Default template for nodes like Play Audio
    default: `
        <div class="vjs-callflow-node" data-vjs-target="true">
            <div class="vjs-callflow-delete"></div>
            <div class="vjs-callflow-label">
                <div class="vjs-callflow-node-icon"></div>
                {{#label}}
            </div>
            <r-if test="text">
                <div class="vjs-callflow-node-text">{{text}}</div>
            </r-if>
            <div class="vjs-callflow-connect" data-vjs-source="true"></div>
        </div>
    `,

    [TYPE_SET_VARIABLES]: `
        <div class="vjs-callflow-node" data-vjs-target="true">
            <div class="vjs-callflow-delete"></div>
            <div class="vjs-callflow-label">
                <div class="vjs-callflow-node-icon"></div>
                Set Variables
            </div>
            <r-each in="variables" key="id">
                <div class="vjs-callflow-variable">
                    <span class="vjs-callflow-variable-name">{{name}}</span>
                    =
                    <span class="vjs-callflow-variable-value">{{value}}</span>
                </div>
            </r-each>
            <div class="vjs-callflow-connect" data-vjs-source="true"></div>
        </div>
    `,

    [TYPE_REQUEST]: `
        <div class="vjs-callflow-node" data-vjs-target="true">
            <div class="vjs-callflow-delete"></div>
            <div class="vjs-callflow-label">
                <div class="vjs-callflow-node-icon"></div>
                Request
            </div>
            <div class="vjs-callflow-request-url">
                {{url}}
            </div>
            <div class="vjs-callflow-request-port" data-vjs-port="condition">
                <span>condition</span>
                <div class="vjs-callflow-connect" data-vjs-source="true"></div>
            </div>
            <div class="vjs-callflow-request-port" data-vjs-port="else">
                <span>Else</span>
                <div class="vjs-callflow-connect vjs-callflow-fail-path" data-vjs-source="true"></div>
            </div>
            <div class="vjs-callflow-request-port" data-vjs-port="failure">
                <span>Failure</span>
                <div class="vjs-callflow-connect vjs-callflow-fail-path" data-vjs-source="true"></div>
            </div>
        </div>
    `,

    [TYPE_KEYPAD_ENTRY]: `
        <div class="vjs-callflow-node" data-vjs-target="true">
            <div class="vjs-callflow-delete"></div>
            <div class="vjs-callflow-label">
                <div class="vjs-callflow-node-icon"></div>
                Keypad Entry
            </div>
            <div class="vjs-callflow-keypad">
                ${ALL_KEYS.map(k => `
                    <div class="vjs-callflow-keypad-key" data-vjs-port="${k}">
                        <span>${k}</span>
                        <div class="vjs-callflow-connect" data-vjs-source="true"></div>
                    </div>
                `).join('')}
            </div>
        </div>
    `,

    [TYPE_CONDITIONS]: `
        <div class="vjs-callflow-node" data-vjs-target="true">
            <div class="vjs-callflow-delete"></div>
            <div class="vjs-callflow-label">
                <div class="vjs-callflow-node-icon"></div>
                Conditions
                <div class="vjs-callflow-add-condition">+</div>
            </div>
            <r-each in="conditions" key="id">
                <div class="vjs-callflow-condition" data-vjs-port="{{id}}">
                    <span title="{{value}}">{{value}}</span>
                    <div class="vjs-callflow-connect" data-vjs-source="true"></div>
                    <r-if test="value != 'Else'">
                        <div class="vjs-edge-delete"></div>
                    </r-if>
                </div>
            </r-each>
        </div>
    `,

    [TYPE_CALL_FORWARD]: `
        <div class="vjs-callflow-node" data-vjs-target="true">
            <div class="vjs-callflow-delete"></div>
            <div class="vjs-callflow-label">
                <div class="vjs-callflow-node-icon"></div>
                Forward to Phone
            </div>
            <r-if test="number != null">
                <div class="vjs-callflow-node-text">{{number}}</div>
            </r-if>
            <div class="vjs-callflow-condition" data-vjs-port="success">
                Success
                <div class="vjs-callflow-connect" data-vjs-source="true"></div>
            </div>
            <div class="vjs-callflow-condition" data-vjs-port="no-answer">
                No Answer
                <div class="vjs-callflow-connect vjs-callflow-fail-path" data-vjs-source="true"></div>
            </div>
            <div class="vjs-callflow-condition" data-vjs-port="busy">
                Busy
                <div class="vjs-callflow-connect vjs-callflow-fail-path" data-vjs-source="true"></div>
            </div>
            <div class="vjs-callflow-condition" data-vjs-port="decline">
                Decline
                <div class="vjs-callflow-connect vjs-callflow-fail-path" data-vjs-source="true"></div>
            </div>
            <div class="vjs-callflow-condition" data-vjs-port="error">
                Error
                <div class="vjs-callflow-connect vjs-callflow-fail-path" data-vjs-source="true"></div>
            </div>
        </div>
    `
}
