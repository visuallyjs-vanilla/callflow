import './index.css'

import renderOptions from "./render-options";
import {createSurface} from "@visuallyjs/browser-ui"
import modelOptions from "./model-options.ts";
import {configurePalette} from "./palette.ts";
import {CallflowInspector} from "./inspector.ts";

const app = document.querySelector<HTMLDivElement>('.vjs-callflow')!
const canvas = app.querySelector<HTMLDivElement>('.vjs-callflow-canvas')!
const palette = app.querySelector<HTMLDivElement>('.vjs-callflow-palette')!
const inspector = app.querySelector<HTMLDivElement>('.vjs-callflow-inspector-container')!

const surface = createSurface(canvas, renderOptions, modelOptions)

configurePalette(palette, surface)
new CallflowInspector(surface, inspector)

surface.model.load({
    url:"/callflow.json"
})

