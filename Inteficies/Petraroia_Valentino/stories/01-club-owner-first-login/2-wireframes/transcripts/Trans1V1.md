# User story for club owner login

**Session ID:** ses_d9e222ddbffe9zqFE2UFI2K6wW
**Created:** 10/12/2026, 22:30:56
**Updated:** 10/12/2026, 22:36:55

---

## User

Titulo del chat: Story 1 v1
Crea un user stories con el título: As a club owner, I want to log in for the fist time using a one-time link sent to my email inbox.

Restricciones de vista:
- Vista de móvil
- Cada pantalla tiene que tener un título
- Comentarios en un post-it fuera de la pantalla pero cerca
- Flechas para seguir la navegabilidad de color azul, si hay que hacer clic en un botón para pasar a la ventana la flecha sale DE ESE BOTÓN
- Si hay alguna ventana de error, va con una linea roja y debajo de la ventana con el error marcado, también en rojo.
- Mantener un diseño estilo mockup, letra arial, sin logos, dejar un recuadro con una X dónde debería ir, los botones en gris, fondo en blanco.
- Tiene que estar en ingles

Pasos el User Story:
- El link desde el que empieza el US llega al correo una vez este ha sido verificado, cuando el correo ha sido verificado le lleva a la ventana para hacer el log in, en esta su correo ya está escrito pero pide una contraseña con 15 caracteres, uno de estos en mayúscula y que contenga un simbolo.
- Pedimos información del Sports Club -> NIF, Legal Name, Adress, phone number.
- Al confirmar la información nos lleva al dashboard inicial. 
En figcraft

---

## Assistant

_Thinking:_



Voy a crear en FigCraft un flujo de onboarding móvil en inglés: acceso desde el enlace verificado del email, creación de contraseña, datos del club y dashboard. Mantendré el estilo wireframe solicitado y marcaré la navegación con flechas azules.

**Tool: execute**

**Input:**
```json
{
  "code": "const r = await search({query:\"figcraft document inspect screenshot create node command list\", namespace:\"figcraft\", limit:10}); return r"
}
```

{"items":[{"path":"tools.figcraft.screenshot","description":"Look at the design: renders the given layers (or the whole current page, with its background) to PNG and returns it as image content, plus its size and the scale used. The image is scaled down to fit `maxSize` pixels. With `window: true` (or a window id from `inspect_ui`'s `windows`) and an attached app, captures that app window including the UI instead.","signature":"tools.figcraft.screenshot({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Layers to render (default: the whole current page) */\n  ids?: Array<number | string>,\n  /** Largest side in pixels (default 1600). @integer @minimum 0 */\n  maxSize?: number,\n  /** Requested scale (default 1; reduced to fit maxSize) */\n  scale?: number,\n  /**\n   * Capture the app window: true for the one in front, or a window id (attached app only; headless renders the page)\n   */\n  window?: boolean | number,\n}): Promise<unknown>"},{"path":"tools.figcraft.create_node","description":"Create a layer (engine `node.create`) and return its id and inspected properties. Coordinates are page units, y down; x/y are relative to the parent frame (the page when there is none, so then they are page coordinates; groups don't count). Inside an auto-layout frame the position is decided by the layout. The new layer becomes the selection. `warnings` reports a fontFamily that isn't installed (with where to get it) or a fontStyle that draws in another face. `fields` / `outline` shrink the returned layer as they do for get_node; the layer is created either way.","signature":"tools.figcraft.create_node({\n  /**\n   * Layers to make inside this one in the same call and undo step: each takes these same keys except parent (and select), including its own children. The result's `children` mirrors the tree ([{id, children?}, ...]), so a batch step can name any of them with a field path such as children/1/id. A refused child is named by its place (children[1].children[0]: ...) and nothing is made\n   */\n  children?: Array<{}>,\n  /** For type vector: close the path */\n  closed?: boolean,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /**\n   * Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.\n   */\n  fields?: Array<\"absolute\" | \"absoluteBounds\" | \"annotations\" | \"arc\" | \"background\" | \"blend\" | \"board\" | \"booleanOperation\" | \"boundVariables\" | \"brush\" | \"characters\" | \"childCount\" | \"children\" | \"clip\" | \"codeLinks\" | \"componentProperties\" | \"componentPropertyDefinitions\" | \"constraints\" | \"cornerRadius\" | \"cornerStyle\" | \"cornerSmoothing\" | \"dashCap\" | \"dashes\" | \"description\" | \"devChanged\" | \"devNote\" | \"devResources\" | \"devStatus\" | \"effects\" | \"endCap\" | \"exports\" | \"exposedInstance\" | \"features\" | \"fills\" | \"flows\" | \"fontFamily\" | \"fontSize\" | \"fontStyle\" | \"fontWeight\" | \"fontVariations\" | \"gridCell\" | \"grids\" | \"hangingList\" | \"hangingPunctuation\" | \"height\" | \"id\" | \"innerRadius\" | \"interactions\" | \"isMask\" | \"layout\" | \"leadingTrim\" | \"letterSpacing\" | \"lineDirections\" | \"lineHeight\" | \"lineIndentations\" | \"lineTypes\" | \"lineWrapStyles\" | \"listSpacing\" | \"listStartOffsets\" | \"listStyle\" | \"locked\" | \"mainComponent\" | \"mainComponentName\" | \"maskType\" | \"maxHeight\" | \"maxLines\" | \"maxWidth\" | \"measurements\" | \"minHeight\" | \"minWidth\" | \"miterAngle\" | \"name\" | \"opacity\" | \"operandOperation\" | \"overrides\" | \"paragraphIndent\" | \"paragraphSpacing\" | \"pluginData\" | \"pointCount\" | \"propertyReferences\" | \"rotation\" | \"sectionContentsHidden\" | \"segments\" | \"sizing\" | \"slot\" | \"startCap\" | \"strokeAlign\" | \"strokeJoin\" | \"strokeSides\" | \"strokeWeight\" | \"strokes\" | \"styledRuns\" | \"styles\" | \"textAlign\" | \"textAlignVertical\" | \"textAutoResize\" | \"textCase\" | \"textDecoration\" | \"textDecorationColor\" | \"textDecorationOffset\" | \"textDecorationSkipInk\" | \"textDecorationStyle\" | \"textDecorationThickness\" | \"textDirection\" | \"textPath\" | \"textPosition\" | \"textStyleChanges\" | \"textStyleRanges\" | \"type\" | \"variableModes\" | \"vertices\" | \"visible\" | \"width\" | \"widthProfile\" | \"wordBreak\" | \"wrapStyle\" | \"x\" | \"y\">,\n  /** Height (default 100; ignored for lines/arrows and auto-height text) */\n  height?: number,\n  /** Z-index among the parent's children (default: on top). @integer @minimum 0 */\n  index?: number,\n  /** Layer name */\n  name?: string,\n  /**\n   * Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.\n   */\n  outline?: boolean,\n  /** Parent frame/group/component id (default: the current page) */\n  parent?: number | string,\n  /**\n   * SVG path data, for type vector (e.g. \"M0 0 L100 0 L50 80 Z\"); its coordinates are kept relative to x/y, so a path that doesn't start at 0,0 is offset by its own box\n   */\n  path?: string,\n  /** For type vector, instead of path: the points [[x, y], ...] */\n  points?: Array<Array<number>>,\n  /**\n   * Any set_properties keys applied at creation, e.g. {\"fill\":\"#3366FF\",\"cornerRadius\":12,\"fontSize\":24,\"layout\":\"vertical\",\"gap\":8,\"padding\":16}\n   */\n  props?: {},\n  /** Select the new layer (default true) */\n  select?: boolean,\n  /** Characters, for type text */\n  text?: string,\n  /** Layer type */\n  type: \"frame\" | \"rectangle\" | \"ellipse\" | \"polygon\" | \"star\" | \"line\" | \"arrow\" | \"text\" | \"vector\" | \"section\" | \"component\" | \"slice\",\n  /**\n   * Width (default 100; text hugs its content unless width is set, which makes it wrap; for a vector with path, width/height scale the path, one alone keeping its proportion, and without them the path's own box is used)\n   */\n  width?: number,\n  /**\n   * Left, relative to the parent frame (default 0). For a vector with `path` or `points`, x/y move their own origin instead: data whose box starts at (30, 0) makes a layer whose left is x + 30. Start the path at 0,0 to place its left edge at x, or set x afterwards with set_properties (which moves the left edge)\n   */\n  x?: number,\n  /**\n   * Top, relative to the parent frame (default 0). For a vector with `path` or `points`, their own top is added, as for x\n   */\n  y?: number,\n}): Promise<unknown>"},{"path":"tools.figcraft.run_command","description":"Execute one FigCraft command by id with JSON params (ids and params from list_commands). Mutating commands are one undo step each; a failing command leaves the document unchanged. Examples: {\"command\":\"align.left\",\"params\":{\"ids\":[3,4]}}, {\"command\":\"layout.add\",\"params\":{\"ids\":[2],\"direction\":\"vertical\"}}, {\"command\":\"style.create\",\"params\":{\"type\":\"paint\",\"name\":\"Brand/Primary\",\"from\":5}}. Returns the command's result (creation commands return {\"id\"}). Programmatic calls never open dialogs.","signature":"tools.figcraft.run_command({\n  /** Command id, e.g. node.create, align.left, component.create, file.export */\n  command: string,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Command parameters (see list_commands) */\n  params?: {},\n}): Promise<unknown>"},{"path":"tools.figcraft.batch","description":"Run several commands in order as ONE undo step (engine `command.batch`). By default (onError: \"abort\"), if any command fails, everything is rolled back and the error names the failing step; success returns an array of the results in order. With onError: \"continue\", a failed step is rolled back on its own, the later steps still run, the call is not an error, and the array instead holds one {step, command, ok, result} or {step, command, ok, error} object per step; a reference to a failed step fails that step too. A later step can use what an earlier step returned: name a step with \"as\": \"card\", then anywhere in a later step's params {\"$ref\": \"card\"} stands for the `id` in its result ({\"$step\": n} does the same by zero-based position). Add \"field\" for another part of the result: a key or a slash path, e.g. {\"$ref\": \"copy\", \"field\": \"ids/0\"} for the first id edit.duplicate returned (with \"map\": true it also returns `map`, each original id → its copy, so \"field\": \"map/3\" is the copy of layer 3). Any object with a `$ref` or `$step` key is a reference. Example: [{\"command\":\"node.create\",\"as\":\"card\",\"params\":{\"type\":\"frame\"}}, {\"command\":\"node.create\",\"params\":{\"type\":\"text\",\"text\":\"Hi\",\"parent\":{\"$ref\":\"card\"}}}] builds a frame and a text inside it in one call.","signature":"tools.figcraft.batch({\n  /** Steps to run. @minItems 1 */\n  commands: Array<{\n      /** Name for this step, unique in the batch; later steps use its result with {\"$ref\": name} */\n      as?: string,\n      /** Command id */\n      command: string,\n      params?: {},\n    }>,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Undo history label (default \"Batch\") */\n  label?: string,\n  /**\n   * abort (default) rolls back the whole batch on the first failure; continue rolls back only the failed step, runs the rest and returns one {step, command, ok, result|error} object per step\n   */\n  onError?: \"abort\" | \"continue\",\n}): Promise<unknown>"},{"path":"tools.figcraft.get_node","description":"One layer as JSON (same fields as inspect_document) with its children to `depth`. A subtree too large for one message is reported at a shallower depth, or with a window of the children, and a `truncated` object says so and gives the `offset` to ask for next.","signature":"tools.figcraft.get_node({\n  /** Child depth (default 1). @integer @minimum 0 */\n  depth?: number,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /**\n   * Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.\n   */\n  fields?: Array<\"absolute\" | \"absoluteBounds\" | \"annotations\" | \"arc\" | \"background\" | \"blend\" | \"board\" | \"booleanOperation\" | \"boundVariables\" | \"brush\" | \"characters\" | \"childCount\" | \"children\" | \"clip\" | \"codeLinks\" | \"componentProperties\" | \"componentPropertyDefinitions\" | \"constraints\" | \"cornerRadius\" | \"cornerStyle\" | \"cornerSmoothing\" | \"dashCap\" | \"dashes\" | \"description\" | \"devChanged\" | \"devNote\" | \"devResources\" | \"devStatus\" | \"effects\" | \"endCap\" | \"exports\" | \"exposedInstance\" | \"features\" | \"fills\" | \"flows\" | \"fontFamily\" | \"fontSize\" | \"fontStyle\" | \"fontWeight\" | \"fontVariations\" | \"gridCell\" | \"grids\" | \"hangingList\" | \"hangingPunctuation\" | \"height\" | \"id\" | \"innerRadius\" | \"interactions\" | \"isMask\" | \"layout\" | \"leadingTrim\" | \"letterSpacing\" | \"lineDirections\" | \"lineHeight\" | \"lineIndentations\" | \"lineTypes\" | \"lineWrapStyles\" | \"listSpacing\" | \"listStartOffsets\" | \"listStyle\" | \"locked\" | \"mainComponent\" | \"mainComponentName\" | \"maskType\" | \"maxHeight\" | \"maxLines\" | \"maxWidth\" | \"measurements\" | \"minHeight\" | \"minWidth\" | \"miterAngle\" | \"name\" | \"opacity\" | \"operandOperation\" | \"overrides\" | \"paragraphIndent\" | \"paragraphSpacing\" | \"pluginData\" | \"pointCount\" | \"propertyReferences\" | \"rotation\" | \"sectionContentsHidden\" | \"segments\" | \"sizing\" | \"slot\" | \"startCap\" | \"strokeAlign\" | \"strokeJoin\" | \"strokeSides\" | \"strokeWeight\" | \"strokes\" | \"styledRuns\" | \"styles\" | \"textAlign\" | \"textAlignVertical\" | \"textAutoResize\" | \"textCase\" | \"textDecoration\" | \"textDecorationColor\" | \"textDecorationOffset\" | \"textDecorationSkipInk\" | \"textDecorationStyle\" | \"textDecorationThickness\" | \"textDirection\" | \"textPath\" | \"textPosition\" | \"textStyleChanges\" | \"textStyleRanges\" | \"type\" | \"variableModes\" | \"vertices\" | \"visible\" | \"width\" | \"widthProfile\" | \"wordBreak\" | \"wrapStyle\" | \"x\" | \"y\">,\n  /** Layer id */\n  id: number | string,\n  /**\n   * Largest response to send, in bytes of the whole JSON-RPC message (default 8388608, which fits the usual 10 MiB client buffer); 1024 of it is kept for the envelope and the request id\n   * @integer @minimum 0\n   */\n  maxBytes?: number,\n  /**\n   * First child to report (default 0), for reading a node with more children than fit in one message\n   * @integer @minimum 0\n   */\n  offset?: number,\n  /**\n   * Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.\n   */\n  outline?: boolean,\n}): Promise<unknown>"},{"path":"tools.figcraft.inspect_document","description":"The active document as JSON: name, path, dirty flag, current page, selection, the current page's layer tree (id, name, type, x/y relative to the parent frame (groups don't count), width, height, absoluteBounds in page coordinates, fills, strokes, effects, cornerRadius, layout, sizing, text properties, component links, overrides, bound variables), other pages summarised, styles, variable count and the undo history. Use it to verify every change. Each level of `depth` multiplies the response, and `allPages` multiplies it again: on a large document the tree is reported at a shallower depth than asked for, with a `truncated` object saying so. Use get_node to read one subtree deeply instead.","signature":"tools.figcraft.inspect_document({\n  /** Expand every page, not only the current one */\n  allPages?: boolean,\n  /** Tree depth for the current page (default 4). @integer @minimum 0 */\n  depth?: number,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /**\n   * Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.\n   */\n  fields?: Array<\"absolute\" | \"absoluteBounds\" | \"annotations\" | \"arc\" | \"background\" | \"blend\" | \"board\" | \"booleanOperation\" | \"boundVariables\" | \"brush\" | \"characters\" | \"childCount\" | \"children\" | \"clip\" | \"codeLinks\" | \"componentProperties\" | \"componentPropertyDefinitions\" | \"constraints\" | \"cornerRadius\" | \"cornerStyle\" | \"cornerSmoothing\" | \"dashCap\" | \"dashes\" | \"description\" | \"devChanged\" | \"devNote\" | \"devResources\" | \"devStatus\" | \"effects\" | \"endCap\" | \"exports\" | \"exposedInstance\" | \"features\" | \"fills\" | \"flows\" | \"fontFamily\" | \"fontSize\" | \"fontStyle\" | \"fontWeight\" | \"fontVariations\" | \"gridCell\" | \"grids\" | \"hangingList\" | \"hangingPunctuation\" | \"height\" | \"id\" | \"innerRadius\" | \"interactions\" | \"isMask\" | \"layout\" | \"leadingTrim\" | \"letterSpacing\" | \"lineDirections\" | \"lineHeight\" | \"lineIndentations\" | \"lineTypes\" | \"lineWrapStyles\" | \"listSpacing\" | \"listStartOffsets\" | \"listStyle\" | \"locked\" | \"mainComponent\" | \"mainComponentName\" | \"maskType\" | \"maxHeight\" | \"maxLines\" | \"maxWidth\" | \"measurements\" | \"minHeight\" | \"minWidth\" | \"miterAngle\" | \"name\" | \"opacity\" | \"operandOperation\" | \"overrides\" | \"paragraphIndent\" | \"paragraphSpacing\" | \"pluginData\" | \"pointCount\" | \"propertyReferences\" | \"rotation\" | \"sectionContentsHidden\" | \"segments\" | \"sizing\" | \"slot\" | \"startCap\" | \"strokeAlign\" | \"strokeJoin\" | \"strokeSides\" | \"strokeWeight\" | \"strokes\" | \"styledRuns\" | \"styles\" | \"textAlign\" | \"textAlignVertical\" | \"textAutoResize\" | \"textCase\" | \"textDecoration\" | \"textDecorationColor\" | \"textDecorationOffset\" | \"textDecorationSkipInk\" | \"textDecorationStyle\" | \"textDecorationThickness\" | \"textDirection\" | \"textPath\" | \"textPosition\" | \"textStyleChanges\" | \"textStyleRanges\" | \"type\" | \"variableModes\" | \"vertices\" | \"visible\" | \"width\" | \"widthProfile\" | \"wordBreak\" | \"wrapStyle\" | \"x\" | \"y\">,\n  /**\n   * Largest response to send, in bytes of the whole JSON-RPC message (default 8388608, which fits the usual 10 MiB client buffer); 1024 of it is kept for the envelope and the request id\n   * @integer @minimum 0\n   */\n  maxBytes?: number,\n  /**\n   * Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.\n   */\n  outline?: boolean,\n}): Promise<unknown>"},{"path":"tools.figcraft.list_commands","description":"List FigCraft commands: id, label, menu path, shortcut, whether it is undoable, and a parameter description. Every menu item, panel action and shortcut is a command; run one with run_command (or several as one undo step with batch). Most commands act on `ids` when given, else on the selection. Use `filter` to narrow (e.g. \"align\", \"layout\", \"variable\", \"style\", \"component\", \"proto\"). `brief: true` leaves the parameter docs out (a fraction of the size) and matches `filter` against the id, label and menu path only; read one command's parameters from the figcraft://command/{id} resource or by filtering on its id.","signature":"tools.figcraft.list_commands({\n  /** One line per command without parameter docs */\n  brief?: boolean,\n  /** Case-insensitive substring matched against id, label, menu path and (unless brief) parameter docs */\n  filter?: string,\n}): Promise<unknown>"},{"path":"tools.figcraft.undo","description":"Undo the last change (one command, batch or gesture). Returns {undone: bool}.","signature":"tools.figcraft.undo({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n}): Promise<unknown>"},{"path":"tools.figcraft.set_properties","description":"Set properties on one or more layers as one undo step (engine `node.set`). Keys: name, visible, locked, opacity (0-1), blend, x, y (relative to the parent frame; groups don't count), width, height, rotation (degrees), absoluteRotation (degrees on the page), fill (colour) / fills (array of paints: \"#hex\" or {\"type\":\"solid\",\"color\":\"#hex\"} or {\"type\":\"linearGradient\",\"stops\":[\"#hex\",\"#hex\"]} or stops [{\"position\":0..1,\"color\":\"#hex\"}], optional from/to handles in the unit box; radialGradient too), stroke / strokes, strokeWeight, strokeAlign (inside|center|outside), cornerRadius (n or [tl,tr,br,bl]), effects (array, e.g. {\"type\":\"dropShadow\",\"color\":\"#00000040\",\"offset\":[0,4],\"radius\":8}), clip, layout (null|horizontal|vertical|grid), gap, padding (n or [t,r,b,l]), mainAlign (min|center|max|spaceBetween|spaceAround|spaceEvenly), crossAlign, wrap, contentAlign (auto|spaceBetween: wrapped lines), sizingH / sizingV (fixed|hug|fill), constraints {horizontal, vertical}, characters, fontFamily, fontStyle, fontSize, lineHeight, letterSpacing, textAlign, textAutoResize. Auto layout keys (gap, padding, mainAlign, crossAlign, wrap, …) apply to frames, components and instances only: other layers among the ids are skipped and named in `warnings`, and with none that can take them the call is an error. A fontFamily that isn't installed draws in a fallback font, and `warnings` says so and where to get it. A fontStyle draws in the family's nearest face; `warnings` says when that face has another weight or slant than the name asks for. Run list_commands with filter \"node.set\" for the full list. Unknown keys are an error. Returns the updated layers (up to 20); `fields` / `outline` shrink them as they do for get_node.","signature":"tools.figcraft.set_properties({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /**\n   * Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.\n   */\n  fields?: Array<\"absolute\" | \"absoluteBounds\" | \"annotations\" | \"arc\" | \"background\" | \"blend\" | \"board\" | \"booleanOperation\" | \"boundVariables\" | \"brush\" | \"characters\" | \"childCount\" | \"children\" | \"clip\" | \"codeLinks\" | \"componentProperties\" | \"componentPropertyDefinitions\" | \"constraints\" | \"cornerRadius\" | \"cornerStyle\" | \"cornerSmoothing\" | \"dashCap\" | \"dashes\" | \"description\" | \"devChanged\" | \"devNote\" | \"devResources\" | \"devStatus\" | \"effects\" | \"endCap\" | \"exports\" | \"exposedInstance\" | \"features\" | \"fills\" | \"flows\" | \"fontFamily\" | \"fontSize\" | \"fontStyle\" | \"fontWeight\" | \"fontVariations\" | \"gridCell\" | \"grids\" | \"hangingList\" | \"hangingPunctuation\" | \"height\" | \"id\" | \"innerRadius\" | \"interactions\" | \"isMask\" | \"layout\" | \"leadingTrim\" | \"letterSpacing\" | \"lineDirections\" | \"lineHeight\" | \"lineIndentations\" | \"lineTypes\" | \"lineWrapStyles\" | \"listSpacing\" | \"listStartOffsets\" | \"listStyle\" | \"locked\" | \"mainComponent\" | \"mainComponentName\" | \"maskType\" | \"maxHeight\" | \"maxLines\" | \"maxWidth\" | \"measurements\" | \"minHeight\" | \"minWidth\" | \"miterAngle\" | \"name\" | \"opacity\" | \"operandOperation\" | \"overrides\" | \"paragraphIndent\" | \"paragraphSpacing\" | \"pluginData\" | \"pointCount\" | \"propertyReferences\" | \"rotation\" | \"sectionContentsHidden\" | \"segments\" | \"sizing\" | \"slot\" | \"startCap\" | \"strokeAlign\" | \"strokeJoin\" | \"strokeSides\" | \"strokeWeight\" | \"strokes\" | \"styledRuns\" | \"styles\" | \"textAlign\" | \"textAlignVertical\" | \"textAutoResize\" | \"textCase\" | \"textDecoration\" | \"textDecorationColor\" | \"textDecorationOffset\" | \"textDecorationSkipInk\" | \"textDecorationStyle\" | \"textDecorationThickness\" | \"textDirection\" | \"textPath\" | \"textPosition\" | \"textStyleChanges\" | \"textStyleRanges\" | \"type\" | \"variableModes\" | \"vertices\" | \"visible\" | \"width\" | \"widthProfile\" | \"wordBreak\" | \"wrapStyle\" | \"x\" | \"y\">,\n  /** Layer ids (default: the selection) */\n  ids?: Array<number | string>,\n  /**\n   * Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.\n   */\n  outline?: boolean,\n  /** Property values to set */\n  props: {},\n}): Promise<unknown>"},{"path":"tools.figcraft.inspect_ui","description":"UI state: current tool, view (zoom, centre), status, panels, timings and the app's windows (`windows`: id, title, files) when attached to the app; headless reports the session status.","signature":"tools.figcraft.inspect_ui(): Promise<unknown>"}],"remaining":15,"next":{"offset":10}}

---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "const r = await tools.figcraft.inspect_document({depth:2}); return r"
}
```

Error: this FigCraft control channel needs its token: send `"token"` with the first request, read from the token file the app wrote (docs/control-protocol.md)
    at <program>:1:17

---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "const r = search({query:\"figcraft token file control protocol token\", limit:10}); return r"
}
```

{"items":[{"path":"tools.figcraft.open_file","description":"Open a .figcraft or .json document (FigCraft or REST API file JSON), a .fig, .sketch or .xd file (best effort, with `warnings` for what wasn't imported; .sketch from Sketch 48 or newer, .xd from Adobe XD), an .svg (becomes vectors) or an image (becomes an image layer) as the active document. Returns the new document's summary.","signature":"tools.figcraft.open_file({\n  /** File path */\n  path: string,\n  /**\n   * A file that is already open: read it again from disk into its tab (refused while the tab has unsaved changes). Without it, the result says `stale: true` when the file changed on disk since the tab read or saved it\n   */\n  reload?: boolean,\n  /**\n   * REST API file JSON only: the local variables JSON (`GET /v1/files/:key/variables/local`) as a path or the JSON object. Default: `<name>.variables.json` or `variables.json` next to the file.\n   */\n  variables?: unknown,\n}): Promise<unknown>"},{"path":"tools.figcraft.save_file","description":"Save the active document as a .figcraft file. `path` is required the first time (an untitled document has no path); later saves reuse it. A `path` ending in .fig writes an experimental .fig export copy instead and leaves the document's own path and unsaved changes alone.","signature":"tools.figcraft.save_file({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Output .figcraft path, or a .fig path for an experimental export copy */\n  path?: string,\n}): Promise<unknown>"},{"path":"tools.figcraft.export_assets","description":"Write the selection's images and vectors into `dir` (relative to where this server runs) as files named by their content, and say where they went. Images are the file's original bytes, never re-encoded; each result says if it is `original`, `vector` or `rendered`, and lists `adjustments` a layer applies that aren't in the file. Exporting again writes nothing new. `dryRun` lists them without writing.","signature":"tools.figcraft.export_assets({\n  /** Folder to write to, absolute or relative to where this server runs (required unless dryRun) */\n  dir?: string,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** List the files without writing them */\n  dryRun?: boolean,\n  /** Layers (default the selection, else the page) */\n  ids?: Array<number | string>,\n}): Promise<unknown>"},{"path":"tools.figcraft.export","description":"Export layers (default: the selection, else every top-level layer of the current page) as png, jpg, svg, webp, pdf or xml (an Android Vector Drawable, with `warnings` for what it changed or left out, per `vdCompat`) at `scale`, or the whole file as `fig` (experimental: written from public format knowledge, with `warnings` for what was left out; other apps may not open every file) (PDF: with `bleed`, `cropMarks`, `bleedMarks` and `cmyk` for print; options `contentsOnly`, `includeBoundingBox`, and for SVG `svgOutlineText`, `svgIdAttribute`, `svgSimplifyStroke`; for XML `svgIdAttribute` and `vdCompat`; for png, jpg and webp `colorProfile`). With `path` the file is written there (absolute path recommended) and the result says where. Without `path`: png/jpg/webp come back as an image content block, svg as text, xml as text followed by `{format, warnings}`, other formats as base64 `data`.","signature":"tools.figcraft.export({\n  /** PDF: bleed around each page, in points or as a length like `3mm` or `0.125in` */\n  bleed?: number | string,\n  /** PDF: bleed marks */\n  bleedMarks?: boolean,\n  /** PDF: CMYK colour instead of RGB */\n  cmyk?: boolean,\n  /**\n   * PNG, JPG and WebP: the color profile of the file (default sameAsFile: the document's); colors are converted and out-of-gamut ones clip. SVG, XML and RGB PDF output are always sRGB; PDF with cmyk is DeviceCMYK\n   */\n  colorProfile?: \"sameAsFile\" | \"srgb\" | \"displayP3\",\n  /** Only the layers themselves (default true); false also draws every other layer that shows in their area */\n  contentsOnly?: boolean,\n  /** PDF: crop marks */\n  cropMarks?: boolean,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Format (default png, or from the path's extension) */\n  format?: \"png\" | \"jpg\" | \"svg\" | \"webp\" | \"pdf\" | \"xml\" | \"fig\",\n  /** Layers to export (several are composited into one image) */\n  ids?: Array<number | string>,\n  /** Export the layers' own boxes, cutting off shadows and outside strokes (default false) */\n  includeBoundingBox?: boolean,\n  /** Output file path */\n  path?: string,\n  /** JPG: the encoder's quality, 1 (smallest file) to 100; default 90. @integer @minimum 1 @maximum 100 */\n  quality?: number,\n  /** Pixel scale for raster formats (default 1, max 64) */\n  scale?: number,\n  /** Instead of `scale`: `2x`, or a width or height in pixels like `512w` / `512h` */\n  size?: string,\n  /** SVG: layer names as unique `id` attributes (default false) */\n  svgIdAttribute?: boolean,\n  /** SVG: text as outlines (default true); false keeps `<text>` elements */\n  svgOutlineText?: boolean,\n  /** SVG: strokes as `stroke` attributes where exact (default true); false writes outlines */\n  svgSimplifyStroke?: boolean,\n  /**\n   * XML: what a Vector Drawable can't draw exactly is approximated with a warning (bestEffort, default), left out with a warning (exact), or written as far as it maps without warnings (ignore: overlapping layer opacity dropped, even-odd fills kept as fillType=evenOdd, diamond gradients left out)\n   */\n  vdCompat?: \"bestEffort\" | \"exact\" | \"ignore\",\n}): Promise<unknown>"},{"path":"tools.figcraft.agent_folders","description":"Where this app opens and saves files for agents. Put files the app should open in read_folder (or a folder below it) and find what it saves in write_folder. Both are usually the app's agent folder in Documents/ArtCraft/Agents; the person may have set others. null means the app has no such folder now.","signature":"tools.figcraft.agent_folders(): Promise<unknown>"},{"path":"tools.figcraft.inspect_ui","description":"UI state: current tool, view (zoom, centre), status, panels, timings and the app's windows (`windows`: id, title, files) when attached to the app; headless reports the session status.","signature":"tools.figcraft.inspect_ui(): Promise<unknown>"},{"path":"tools.figcraft.component_mappings","description":"Which code component each design component is: its import, code name, source file, a ready snippet, its properties and variants, and which design values need translating. Check this before writing a component: reuse a mapped one, never recreate it. `unmapped` lists those with no code component yet.","signature":"tools.figcraft.component_mappings({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Layers: the components they are, use or hold (default every component in the file) */\n  ids?: Array<number | string>,\n  /** The code repository, to check each link's source file is there (default where this server runs) */\n  root?: string,\n  /** Only components without a mapping */\n  unmapped?: boolean,\n}): Promise<unknown>"},{"path":"tools.generate_video","description":"Generates a video from a prompt, optionally starting or ending on given images and guided by reference images, videos or audio.\nOnly call this when the user asks for a video: videos are slow and expensive.\nIt runs in the background, and you are notified with every saved file when it finishes. Never poll, sleep, or check for the file while you wait.","signature":"tools.generate_video({\n  /**\n   * What happens in the video. Describe the subject, action, camera movement, style and, when sound is on, any dialogue or sound.\n   * @minLength 1\n   */\n  prompt: string,\n  /**\n   * Image the video starts on exactly. A local file path (relative to the session directory or absolute) or an http(s) URL.\n   * @minLength 1\n   */\n  start?: string,\n  /** Image the video ends on exactly. A local file path or an http(s) URL. @minLength 1 */\n  end?: string,\n  /**\n   * Images, videos or audio that guide the subject, style, motion or voice without being shown as-is. Local file paths or http(s) URLs.\n   * @minItems 1\n   * Each item: @minLength 1\n   */\n  references?: Array<string>,\n  /** Length in seconds. @integer @exclusiveMinimum 0 */\n  duration?: number,\n  /** Aspect ratio as \"width:height\", such as \"16:9\" or \"9:16\", or \"auto\" to follow the start image. */\n  aspect?: string,\n  /** Output resolution, such as \"480p\", \"720p\", \"1080p\" or \"4k\". */\n  resolution?: string,\n  /** Whether the video has generated sound. Unset uses the model's default. */\n  sound?: boolean,\n  /**\n   * NEVER set this unless the user explicitly asks for a particular video model. The value is written as \"providerID/modelID\". Do not guess the ID: look it up with the models tool using type: \"video\", filtering to your own provider first.\n   */\n  model?: string,\n  /**\n   * Where to save the video, relative to the session directory or absolute, usually ending in .mp4. An existing file is overwritten. Further videos from the same job go next to it with -1, -2, … before the extension. Defaults to a new file in the session's temp folder.\n   */\n  path?: string,\n}): Promise<string>"},{"path":"tools.opencode.read_mcp_resource","description":"Read one MCP resource by server and URI. Not for local files. Always return the full contents rather than slicing or filtering them; oversized output is truncated automatically and the full content is saved to a file you can read. Images and PDFs are shown to you directly.","signature":"tools.opencode.read_mcp_resource({\n  /** The server field of the discovered resource. */\n  server: string,\n  /** Exact resource URI from discovery, an expanded uriTemplate, or the user. */\n  uri: string,\n}): Promise<{\n  server: string,\n  uri: string,\n  contents: Array<{\n        type: \"text\",\n        uri: string,\n        text: string,\n        mimeType?: string,\n        _meta?: {},\n      } | {\n        type: \"blob\",\n        uri: string,\n        blob: string,\n        mimeType?: string,\n        _meta?: {},\n      }>,\n}>"},{"path":"tools.figcraft.compare_design","description":"Compare a capture you made of the built page with a frame, on this computer. Size the browser to the `viewport` it returns (the frame's size in CSS pixels), capture the page to a file, and call this again. It names the layers that differ, largest first and each on the deepest layer it belongs to, as a position, colour or content difference with the expected and actual colours and any offset. A layer is listed once at least 2% of its own pixels differ, so an empty list doesn't mean every pixel matches. Fix those; don't aim for a pixel score, because fonts and antialiasing always differ a little between renderers.","signature":"tools.figcraft.compare_design({\n  /** Device pixels per CSS pixel (default from the widths) */\n  density?: number,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** The frame, component or instance (default the first selected layer; any other kind of layer is refused) */\n  id?: number | string,\n  /** The capture: a PNG, JPEG or WebP file, absolute or relative to where this server runs */\n  image: string,\n  /** How different a pixel must be to count, out of 255 (default 24) */\n  tolerance?: number,\n}): Promise<unknown>"}],"remaining":19,"next":{"offset":10}}

---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "const r=await tools.figcraft.agent_folders(); return r"
}
```

Error: this FigCraft control channel needs its token: send `"token"` with the first request, read from the token file the app wrote (docs/control-protocol.md)
    at <program>:1:15

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "Get-ChildItem -Path $HOME -Filter control-protocol.md -Recurse -ErrorAction SilentlyContinue | Select-Object -First 10 -ExpandProperty FullName",
  "timeout": 120000
}
```

(no output, exit code 0)

---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "const r=search({query:\"figcraft://document\",limit:5}); return r"
}
```

{"items":[{"path":"tools.figcraft.save_file","description":"Save the active document as a .figcraft file. `path` is required the first time (an untitled document has no path); later saves reuse it. A `path` ending in .fig writes an experimental .fig export copy instead and leaves the document's own path and unsaved changes alone.","signature":"tools.figcraft.save_file({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Output .figcraft path, or a .fig path for an experimental export copy */\n  path?: string,\n}): Promise<unknown>"},{"path":"tools.figcraft.open_file","description":"Open a .figcraft or .json document (FigCraft or REST API file JSON), a .fig, .sketch or .xd file (best effort, with `warnings` for what wasn't imported; .sketch from Sketch 48 or newer, .xd from Adobe XD), an .svg (becomes vectors) or an image (becomes an image layer) as the active document. Returns the new document's summary.","signature":"tools.figcraft.open_file({\n  /** File path */\n  path: string,\n  /**\n   * A file that is already open: read it again from disk into its tab (refused while the tab has unsaved changes). Without it, the result says `stale: true` when the file changed on disk since the tab read or saved it\n   */\n  reload?: boolean,\n  /**\n   * REST API file JSON only: the local variables JSON (`GET /v1/files/:key/variables/local`) as a path or the JSON object. Default: `<name>.variables.json` or `variables.json` next to the file.\n   */\n  variables?: unknown,\n}): Promise<unknown>"},{"path":"tools.figcraft.inspect_document","description":"The active document as JSON: name, path, dirty flag, current page, selection, the current page's layer tree (id, name, type, x/y relative to the parent frame (groups don't count), width, height, absoluteBounds in page coordinates, fills, strokes, effects, cornerRadius, layout, sizing, text properties, component links, overrides, bound variables), other pages summarised, styles, variable count and the undo history. Use it to verify every change. Each level of `depth` multiplies the response, and `allPages` multiplies it again: on a large document the tree is reported at a shallower depth than asked for, with a `truncated` object saying so. Use get_node to read one subtree deeply instead.","signature":"tools.figcraft.inspect_document({\n  /** Expand every page, not only the current one */\n  allPages?: boolean,\n  /** Tree depth for the current page (default 4). @integer @minimum 0 */\n  depth?: number,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /**\n   * Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.\n   */\n  fields?: Array<\"absolute\" | \"absoluteBounds\" | \"annotations\" | \"arc\" | \"background\" | \"blend\" | \"board\" | \"booleanOperation\" | \"boundVariables\" | \"brush\" | \"characters\" | \"childCount\" | \"children\" | \"clip\" | \"codeLinks\" | \"componentProperties\" | \"componentPropertyDefinitions\" | \"constraints\" | \"cornerRadius\" | \"cornerStyle\" | \"cornerSmoothing\" | \"dashCap\" | \"dashes\" | \"description\" | \"devChanged\" | \"devNote\" | \"devResources\" | \"devStatus\" | \"effects\" | \"endCap\" | \"exports\" | \"exposedInstance\" | \"features\" | \"fills\" | \"flows\" | \"fontFamily\" | \"fontSize\" | \"fontStyle\" | \"fontWeight\" | \"fontVariations\" | \"gridCell\" | \"grids\" | \"hangingList\" | \"hangingPunctuation\" | \"height\" | \"id\" | \"innerRadius\" | \"interactions\" | \"isMask\" | \"layout\" | \"leadingTrim\" | \"letterSpacing\" | \"lineDirections\" | \"lineHeight\" | \"lineIndentations\" | \"lineTypes\" | \"lineWrapStyles\" | \"listSpacing\" | \"listStartOffsets\" | \"listStyle\" | \"locked\" | \"mainComponent\" | \"mainComponentName\" | \"maskType\" | \"maxHeight\" | \"maxLines\" | \"maxWidth\" | \"measurements\" | \"minHeight\" | \"minWidth\" | \"miterAngle\" | \"name\" | \"opacity\" | \"operandOperation\" | \"overrides\" | \"paragraphIndent\" | \"paragraphSpacing\" | \"pluginData\" | \"pointCount\" | \"propertyReferences\" | \"rotation\" | \"sectionContentsHidden\" | \"segments\" | \"sizing\" | \"slot\" | \"startCap\" | \"strokeAlign\" | \"strokeJoin\" | \"strokeSides\" | \"strokeWeight\" | \"strokes\" | \"styledRuns\" | \"styles\" | \"textAlign\" | \"textAlignVertical\" | \"textAutoResize\" | \"textCase\" | \"textDecoration\" | \"textDecorationColor\" | \"textDecorationOffset\" | \"textDecorationSkipInk\" | \"textDecorationStyle\" | \"textDecorationThickness\" | \"textDirection\" | \"textPath\" | \"textPosition\" | \"textStyleChanges\" | \"textStyleRanges\" | \"type\" | \"variableModes\" | \"vertices\" | \"visible\" | \"width\" | \"widthProfile\" | \"wordBreak\" | \"wrapStyle\" | \"x\" | \"y\">,\n  /**\n   * Largest response to send, in bytes of the whole JSON-RPC message (default 8388608, which fits the usual 10 MiB client buffer); 1024 of it is kept for the envelope and the request id\n   * @integer @minimum 0\n   */\n  maxBytes?: number,\n  /**\n   * Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.\n   */\n  outline?: boolean,\n}): Promise<unknown>"},{"path":"tools.figcraft.run_command","description":"Execute one FigCraft command by id with JSON params (ids and params from list_commands). Mutating commands are one undo step each; a failing command leaves the document unchanged. Examples: {\"command\":\"align.left\",\"params\":{\"ids\":[3,4]}}, {\"command\":\"layout.add\",\"params\":{\"ids\":[2],\"direction\":\"vertical\"}}, {\"command\":\"style.create\",\"params\":{\"type\":\"paint\",\"name\":\"Brand/Primary\",\"from\":5}}. Returns the command's result (creation commands return {\"id\"}). Programmatic calls never open dialogs.","signature":"tools.figcraft.run_command({\n  /** Command id, e.g. node.create, align.left, component.create, file.export */\n  command: string,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Command parameters (see list_commands) */\n  params?: {},\n}): Promise<unknown>"},{"path":"tools.figcraft.redo","description":"Redo the last undone change. Returns {redone: bool}.","signature":"tools.figcraft.redo({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n}): Promise<unknown>"}],"remaining":21,"next":{"offset":5}}

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "Get-ChildItem -Path 'C:\\Programación\\DAM2\\Inteficies\\Surname_Name' -Recurse -Filter control-protocol.md -ErrorAction SilentlyContinue | Select-Object -First 10 -ExpandProperty FullName; Get-ChildItem -Path $env:LOCALAPPDATA -Directory -ErrorAction SilentlyContinue | Where-Object Name -Match 'Fig|ArtCraft' | Select-Object -ExpandProperty FullName",
  "timeout": 120000
}
```

(no output, exit code 0)

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "Get-ChildItem -Path 'C:\\Users\\valen\\AppData\\Local\\Temp\\opencode' -Force | Select-Object Name,FullName,Mode",
  "timeout": 120000
}
```


[32;1mName                  [0m[32;1m FullName                                                         [0m[32;1m Mode[0m
[32;1m----                  [0m [32;1m--------                                                         [0m [32;1m----[0m
build_story1.ps1       C:\Users\valen\AppData\Local\Temp\opencode\build_story1.ps1       -a---
build_storyboard.js    C:\Users\valen\AppData\Local\Temp\opencode\build_storyboard.js    -a---
story-1-v1-preview.png C:\Users\valen\AppData\Local\Temp\opencode\story-1-v1-preview.png -a---
story-1-v1.json        C:\Users\valen\AppData\Local\Temp\opencode\story-1-v1.json        -a---



---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "Get-ChildItem -Path 'C:\\Users\\valen\\AppData\\Roaming','C:\\Users\\valen\\AppData\\Local' -Filter control-protocol.md -Recurse -ErrorAction SilentlyContinue | Select-Object -First 10 -ExpandProperty FullName",
  "timeout": 120000
}
```

(no output)
Exit code: 1

---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "return search({query:\"MCP resource list\", namespace:\"opencode\",limit:5})"
}
```

{"items":[{"path":"tools.opencode.list_mcp_resources","description":"List documents, records, and other data exposed by MCP servers. Use this when the user refers to something that is not a local file, such as a URI with a custom scheme, then load a match with read_mcp_resource. Each entry names the server to read it from. Templates are resources addressed by a parameter such as a record ID; fill in the uriTemplate placeholders before reading.","signature":"tools.opencode.list_mcp_resources({\n  /** MCP server name as configured. Omit to list every server. */\n  server?: string,\n}): Promise<{\n  resources: Array<{\n      server: string,\n      name: string,\n      uri: string,\n      description?: string,\n      mimeType?: string,\n    }>,\n  templates: Array<{\n      server: string,\n      name: string,\n      uriTemplate: string,\n      description?: string,\n      mimeType?: string,\n    }>,\n}>"},{"path":"tools.opencode.list_mcp_events","description":"List the events an MCP server sends. Use one as an automation's event trigger.","signature":"tools.opencode.list_mcp_events({\n  /** MCP server name as configured */\n  server: string,\n}): Promise<{\n  events: Array<{\n      server: string,\n      event: string,\n      description?: string | null,\n      args?: {} | null,\n      data?: {} | null,\n    }>,\n}>"},{"path":"tools.opencode.read_mcp_resource","description":"Read one MCP resource by server and URI. Not for local files. Always return the full contents rather than slicing or filtering them; oversized output is truncated automatically and the full content is saved to a file you can read. Images and PDFs are shown to you directly.","signature":"tools.opencode.read_mcp_resource({\n  /** The server field of the discovered resource. */\n  server: string,\n  /** Exact resource URI from discovery, an expanded uriTemplate, or the user. */\n  uri: string,\n}): Promise<{\n  server: string,\n  uri: string,\n  contents: Array<{\n        type: \"text\",\n        uri: string,\n        text: string,\n        mimeType?: string,\n        _meta?: {},\n      } | {\n        type: \"blob\",\n        uri: string,\n        blob: string,\n        mimeType?: string,\n        _meta?: {},\n      }>,\n}>"},{"path":"tools.opencode.worktree_list","description":"List a repository's worktrees.","signature":"tools.opencode.worktree_list(): Promise<{\n  worktrees: Array<{\n      directory: string,\n      strategy?: string,\n    }>,\n}>"},{"path":"tools.opencode.models","description":"Search the models available to use. Use this to turn a model name the user mentions into an exact reference for a tool that takes a model. Check your own provider first. Prefer the standard offering unless the user explicitly requests another tier. Use the listed pricing to compare costs when available; missing pricing does not mean free.","signature":"tools.opencode.models({\n  /** Text to search for in model names and IDs. */\n  query?: string,\n  /** Provider ID or name to filter by. Try your own provider first. */\n  provider?: string,\n  /**\n   * Which kind of model to list. Defaults to \"chat\".\n   * \"chat\": a language model (LLM). Powers sessions, agents and subagents, and can call tools.\n   * \"image\": generates or edits images from a prompt. It can't chat or call tools.\n   * \"video\": generates videos from a prompt. It can't chat or call tools.\n   * \"decision\": a classifier that answers questions with probabilities, for the classify tool. It can't chat or call tools.\n   */\n  type?: \"chat\" | \"image\" | \"video\" | \"decision\",\n  /** Include older versions of each model family. By default only the newest version is listed. */\n  all?: boolean,\n  /** Maximum number of models to return. Defaults to 20. @integer @minimum 1 @maximum 100 */\n  limit?: number,\n  /** Number of models to skip, for paging through results. @integer @minimum 0 */\n  offset?: number,\n}): Promise<{\n  /** Number of matching models across all pages. @integer */\n  total: number,\n  /** Offset of the next page, or null on the last page. */\n  next: number | null,\n  /** Matching models grouped by provider. Your own provider comes first. */\n  providers: Array<{\n      id: string,\n      name: string,\n      /** Newest first. */\n      models: Array<{\n          /** providerID/modelID */\n          id: string,\n          name: string,\n          /** Release date as a Unix timestamp in milliseconds, or 0 when unknown. */\n          released: number,\n          variants: Array<string>,\n          /** Pricing in USD per million tokens. */\n          cost: Array<{\n              tier?: {\n                type: \"context\",\n                /** @integer */\n                size: number,\n              },\n              input: number,\n              output: number,\n              cache: {\n                read: number,\n                write: number,\n              },\n            }>,\n          status: \"alpha\" | \"beta\" | \"deprecated\" | \"active\",\n        }>,\n    }>,\n}>"}],"remaining":5,"next":{"offset":5}}

---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "return await tools.opencode.list_mcp_resources({server:\"figcraft\"})"
}
```

{"resources":[{"server":"figcraft","name":"commands","uri":"figcraft://commands","description":"Every FigCraft command with label, menu, shortcut and parameter docs.","mimeType":"application/json"},{"server":"figcraft","name":"comments","uri":"figcraft://comments","description":"Every open comment thread on every page, as JSON (the same objects as comment.list).","mimeType":"application/json"},{"server":"figcraft","name":"document","uri":"figcraft://document","description":"The active document as JSON (current page's layer tree, pages, styles, selection, history), like inspect_document.","mimeType":"application/json"}],"templates":[{"server":"figcraft","name":"command","uriTemplate":"figcraft://command/{id}","description":"One command's label, menu path, shortcut and parameter docs, e.g. figcraft://command/layout.add.","mimeType":"application/json"},{"server":"figcraft","name":"node","uriTemplate":"figcraft://node/{id}","description":"One layer and its children (depth 2) as JSON.","mimeType":"application/json"}]}

---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "return await tools.opencode.read_mcp_resource({server:\"figcraft\",uri:\"figcraft://document\"})"
}
```

Error: this FigCraft control channel needs its token: send `"token"` with the first request, read from the token file the app wrote (docs/control-protocol.md)
    at <program>:1:14

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "Get-ChildItem -Path 'C:\\Users\\valen\\AppData\\Local\\Temp','C:\\Users\\valen\\Documents','C:\\Users\\valen\\AppData\\Roaming' -File -Recurse -ErrorAction SilentlyContinue | Where-Object { $_.Name -match 'token|control' -or $_.FullName -match 'figcraft|artcraft' } | Select-Object -First 40 -ExpandProperty FullName",
  "timeout": 120000
}
```

C:\Users\valen\AppData\Roaming\.minecraft\webcache2\Default\Network\Trust Tokens
C:\Users\valen\AppData\Roaming\.minecraft\webcache2\Default\Network\Trust Tokens-journal
C:\Users\valen\AppData\Roaming\beekeeper-studio\Network\Trust Tokens
C:\Users\valen\AppData\Roaming\beekeeper-studio\Network\Trust Tokens-journal
C:\Users\valen\AppData\Roaming\Code\Network\Trust Tokens
C:\Users\valen\AppData\Roaming\Code\Network\Trust Tokens-journal
C:\Users\valen\AppData\Roaming\Code\Partitions\vscode-browser\Network\Trust Tokens
C:\Users\valen\AppData\Roaming\Code\Partitions\vscode-browser\Network\Trust Tokens-journal
C:\Users\valen\AppData\Roaming\Code\User\globalStorage\ms-dotnettools.vscode-dotnet-runtime\.dotnet\9.0.23~arm64~aspnetcore\shared\Microsoft.AspNetCore.App\9.0.23\Microsoft.AspNetCore.Authentication.BearerToken.dll
C:\Users\valen\AppData\Roaming\Code\User\globalStorage\ms-dotnettools.vscode-dotnet-runtime\.dotnet\9.0.23~arm64~aspnetcore\shared\Microsoft.NETCore.App\9.0.23\System.IO.FileSystem.AccessControl.dll
C:\Users\valen\AppData\Roaming\Code\User\globalStorage\ms-dotnettools.vscode-dotnet-runtime\.dotnet\9.0.23~arm64~aspnetcore\shared\Microsoft.NETCore.App\9.0.23\System.IO.Pipes.AccessControl.dll
C:\Users\valen\AppData\Roaming\Code\User\globalStorage\ms-dotnettools.vscode-dotnet-runtime\.dotnet\9.0.23~arm64~aspnetcore\shared\Microsoft.NETCore.App\9.0.23\System.Security.AccessControl.dll
C:\Users\valen\AppData\Roaming\DBeaverData\workspace6\.metadata\.plugins\org.eclipse.swt\EBWebView\Default\Vpn Tokens
C:\Users\valen\AppData\Roaming\DBeaverData\workspace6\.metadata\.plugins\org.eclipse.swt\EBWebView\Default\Vpn Tokens-journal
C:\Users\valen\AppData\Roaming\DBeaverData\workspace6\.metadata\.plugins\org.eclipse.swt\EBWebView\Default\Network\Trust Tokens
C:\Users\valen\AppData\Roaming\DBeaverData\workspace6\.metadata\.plugins\org.eclipse.swt\EBWebView\Default\Network\Trust Tokens-journal
C:\Users\valen\AppData\Roaming\discord\Network\Trust Tokens
C:\Users\valen\AppData\Roaming\discord\Network\Trust Tokens-journal
C:\Users\valen\AppData\Roaming\Docker Desktop\Network\Trust Tokens
C:\Users\valen\AppData\Roaming\Docker Desktop\Network\Trust Tokens-journal
C:\Users\valen\AppData\Roaming\FigCraft\state.json
C:\Users\valen\AppData\Roaming\FigCraft\control\7979.pid
C:\Users\valen\AppData\Roaming\FigCraft\control\7979.token
C:\Users\valen\AppData\Roaming\FigCraft\Recovery\3296\lock
C:\Users\valen\AppData\Roaming\Microsoft\Installer\{8974560D-7720-4862-877B-8A0B4299CA36}\FigcraftIcon.exe
C:\Users\valen\AppData\Roaming\Microsoft\Windows\Recent\story-01-wireframes-v1.figcraft.lnk
C:\Users\valen\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\FigCraft.lnk
C:\Users\valen\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\System Tools\Control Panel.lnk
C:\Users\valen\AppData\Roaming\ModrinthApp\meta\java_versions\zulu17.64.17-ca-jre17.0.18-win_x64\legal\jdk.crypto.cryptoki\pkcs11cryptotoken.md
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\dist\oracle\src\oracle\tokenStats.js
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\dist\src\oracle\tokenEstimate.js
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\dist\src\oracle\tokenStats.js
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\dist\src\oracle\tokenStringifier.js
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\node_modules\@anthropic-ai\tokenizer\dist\cjs\tests\tokenizers.test.d.ts
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\node_modules\@anthropic-ai\tokenizer\dist\cjs\tests\tokenizers.test.d.ts.map
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\node_modules\@anthropic-ai\tokenizer\dist\cjs\tests\tokenizers.test.js
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\node_modules\@anthropic-ai\tokenizer\dist\cjs\tests\tokenizers.test.js.map
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\node_modules\@anthropic-ai\tokenizer\tests\tokenizers.test.ts
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\node_modules\@google\generative-ai\dist\server\src\methods\count-tokens.d.ts
C:\Users\valen\AppData\Roaming\npm\node_modules\@steipete\oracle\node_modules\@google\generative-ai\dist\src\methods\count-tokens.d.ts


---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "Get-Content 'C:\\Users\\valen\\AppData\\Roaming\\FigCraft\\control\\7979.token' -Raw",
  "timeout": 120000
}
```

77e0265421bafc80d5646994f8f6745956a9954b29876c468c608fe0de66f954



---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "return await tools.figcraft.inspect_document({token:\"77e0265421bafc80d5646994f8f6745956a9954b29876c468c608fe0de66f954\",depth:2})"
}
```

Error: unknown argument `token` (it takes allPages, depth, document, fields, maxBytes, outline)
    at <program>:1:14

---

## Assistant

_Thinking:_



_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "Get-Content 'C:\\Users\\valen\\AppData\\Roaming\\FigCraft\\state.json' -Raw; Get-ChildItem 'C:\\Users\\valen\\AppData\\Local\\Programs' -Directory | Select-Object -ExpandProperty FullName",
  "timeout": 120000
}
```

{"prefs":{"auto_save":false,"board_grid":{"contrast":1.0,"major":5,"size":1.0,"spacing":24.0,"style":"dots"},"contrast_aaa":false,"file_views":[{"page":1,"pages":[{"cx":1107.1509075276736,"cy":1717.4375272177492,"page":1,"zoom":0.14290340547022817}],"path":"C:\\Programaci�n\\DAM2\\Inteficies\\Petraroia_Valentino\\stories\\01-club-owner-first-login\\2-wireframes\\iterations\\story-01-wireframes-v1.figcraft"},{"page":1,"pages":[{"cx":1592.811546966943,"cy":1108.289050220257,"page":1,"zoom":0.19207918211723365}],"path":"C:\\Programaci�n\\DAM2\\Inteficies\\Surname_Name\\storyboard-first-users.figcraft"},{"page":1,"pages":[{"cx":1647.2009853860222,"cy":1290.6625694213271,"page":1,"zoom":0.24659695989991157}],"path":"C:\\Programaci�n\\DAM2\\Inteficies\\Surname_Name\\stories\\02-your-story\\2-wireframes\\final\\story-02-club-owner-first-users.figcraft"}],"getting_started_dismissed":false,"highlight_on_hover":true,"home_order":"desc","home_sort":"modified","invert_zoom":false,"invite_links":null,"keep_tool":false,"language":"system","link_notice_skipped":false,"live_drag":true,"nav_bar_auto_hide":false,"nudge_big":10.0,"nudge_small":1.0,"number_keys_opacity":true,"pages_height":null,"panel_widths":[240.0,240.0],"plugins":[],"publish_server":"wss://collab.craftapps.dev/","recent_files":["C:\\Programaci�n\\DAM2\\Inteficies\\Petraroia_Valentino\\stories\\01-club-owner-first-login\\2-wireframes\\iterations\\story-01-wireframes-v1.figcraft","C:\\Programaci�n\\DAM2\\Inteficies\\Surname_Name\\storyboard-first-users.figcraft","C:\\Programaci�n\\DAM2\\Inteficies\\Surname_Name\\stories\\02-your-story\\2-wireframes\\final\\story-02-club-owner-first-users.figcraft","C:\\Users\\valen\\Downloads\\sn2-diver-undc-front.png"],"reduce_motion":false,"rename_duplicates":false,"scroll_wheel_zoom":false,"session":{"windows":[{"front":0,"fullscreen":false,"leftCollapsed":false,"leftTab":"file","maximized":true,"monitor":[0.0,0.0,1440.0,810.0],"panelWidths":[240.0,240.0],"rect":[171.5,171.5,1440.0,810.0],"rightTab":"design","tabs":[]}]},"show_dimensions":true,"start_on_home":false,"theme":"system","ui_scale":1.0,"user_name":"valentino boludu","was_default_name":false,"wheel_steps_fields":false}}
C:\Users\valen\AppData\Local\Programs\ArtCraft
C:\Users\valen\AppData\Local\Programs\Beekeeper Studio
C:\Users\valen\AppData\Local\Programs\Common
C:\Users\valen\AppData\Local\Programs\Ollama
C:\Users\valen\AppData\Local\Programs\Python


---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "Get-ChildItem 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft' -Recurse -Filter control-protocol.md -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName; Get-ChildItem 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft' -Force | Select-Object Name,FullName,Mode",
  "timeout": 120000
}
```


[32;1mName    [0m[32;1m FullName                                               [0m[32;1m Mode[0m
[32;1m----    [0m [32;1m--------                                               [0m [32;1m----[0m
FigCraft C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft d----



---

## Assistant

**Tool: shell**

**Input:**
```json
{
  "command": "Get-ChildItem 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft' -Force | Select-Object Name,FullName,Mode",
  "timeout": 120000
}
```


[32;1mName                        [0m[32;1m FullName                                                                            [0m[32;1m Mode[0m
[32;1m----                        [0m [32;1m--------                                                                            [0m [32;1m----[0m
figcraft-cli.exe             C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\figcraft-cli.exe             -a---
figcraft.exe                 C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\figcraft.exe                 -a---
NOTICE                       C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\NOTICE                       -a---
OFL-biz-ud-mincho.txt        C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-biz-ud-mincho.txt        -a---
OFL-biz-ud-pgothic.txt       C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-biz-ud-pgothic.txt       -a---
OFL-caladea.txt              C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-caladea.txt              -a---
OFL-carlito.txt              C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-carlito.txt              -a---
OFL-inter.txt                C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-inter.txt                -a---
OFL-lato.txt                 C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-lato.txt                 -a---
OFL-liberation-mono.txt      C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-liberation-mono.txt      -a---
OFL-liberation-sans.txt      C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-liberation-sans.txt      -a---
OFL-liberation-serif.txt     C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-liberation-serif.txt     -a---
OFL-lxgw-wenkai-lite.txt     C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-lxgw-wenkai-lite.txt     -a---
OFL-merriweather.txt         C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-merriweather.txt         -a---
OFL-montserrat.txt           C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-montserrat.txt           -a---
OFL-nanum-gothic.txt         C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-nanum-gothic.txt         -a---
OFL-noto-sans-arabic.txt     C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-noto-sans-arabic.txt     -a---
OFL-noto-sans-cjk-sc.txt     C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-noto-sans-cjk-sc.txt     -a---
OFL-noto-sans-devanagari.txt C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-noto-sans-devanagari.txt -a---
OFL-noto-sans-georgian.txt   C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-noto-sans-georgian.txt   -a---
OFL-noto-sans-hebrew.txt     C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-noto-sans-hebrew.txt     -a---
OFL-noto-sans-symbols-2.txt  C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-noto-sans-symbols-2.txt  -a---
OFL-noto-sans-symbols.txt    C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-noto-sans-symbols.txt    -a---
OFL-noto-sans-thai.txt       C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-noto-sans-thai.txt       -a---
OFL-nunito-sans.txt          C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-nunito-sans.txt          -a---
OFL-open-sans.txt            C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-open-sans.txt            -a---
OFL-playfair-display.txt     C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-playfair-display.txt     -a---
OFL-poppins.txt              C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-poppins.txt              -a---
OFL-roboto.txt               C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-roboto.txt               -a---
OFL-shippori-mincho.txt      C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-shippori-mincho.txt      -a---
OFL-source-sans-3.txt        C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-source-sans-3.txt        -a---
OFL-source-serif-4.txt       C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\OFL-source-serif-4.txt       -a---



---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "& 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe' --help",
  "timeout": 120000
}
```

FigCraft without a window

Files: .figcraft (native), .penpot (Penpot 2.x), .json (FigCraft or REST API file JSON), .fig (best effort; `info` lists what wasn't imported), .sketch (Sketch 48 or newer, best effort), .xd (Adobe XD, best effort), .svg, .png/.jpg/.webp/.gif/.bmp (open as an image layer), camera raw files such as .rw2, .cr2, .cr3, .nef, .arw, .raf, .orf and .dng (developed as shot into an image layer).

Usage: figcraft-cli [OPTIONS] <COMMAND>

Commands:
  info      Pages, node counts, top-level frames, style/variable/image counts
  diff      Compare what two files hold, counted by kind (exit 1 when a count differs)
  export    Export frames, a layer or the whole file
  convert   Convert by extension (.figcraft, .json, .svg, .png, .jpg, .webp, .pdf, .fig, .penpot)
  render    Render the whole page with its background as png, jpg or webp
  run       Run a script of commands in a headless session, one JSON result line per step
  commands  List every command with its label, shortcut, undoable flag (*) and parameters
  mcp       Serve MCP on stdio: the open app, headless, or attached to a running app
  plugin    Publish plugins to a server's plugin directory
  connect   Publish a code repository's component mappings (code connect) to a design file
  perf      Measure the hot paths on synthetic documents and print Markdown tables
  help      Print this message or the help of the given subcommand(s)

Options:
      --no-system-fonts
          Lay text out with the fonts built into FigCraft only, for renders that match on every machine (FIGCRAFT_NO_SYSTEM_FONTS=1 does the same). Otherwise installed fonts are indexed the first time text is laid out, as in the app
          
          [env: FIGCRAFT_NO_SYSTEM_FONTS=]

  -h, --help
          Print help (see a summary with '-h')

  -V, --version
          Print version

Exit status:
  0  success
  1  a command failed
  2  usage error

A process ended by a signal exits 128 + the signal number (130 for Ctrl-C), as in the shell.

See docs/cli.md and docs/mcp.md.


---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "& 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe' mcp --help",
  "timeout": 120000
}
```

Serve MCP on stdio: the open app, headless, or attached to a running app

While the ArtCraft Launcher's AI agents switch lets agents use FigCraft, each call goes to the open FigCraft window (started when it is closed), otherwise to a session without a window, which uses the automation roots or else the agent folders. Without the switch, the automation roots confine the headless session's file access and are required. A server started with --attach is confined by the app it attaches to: start that app with `figcraft --control PORT` and the same roots.

Usage: figcraft-cli mcp [OPTIONS]

Options:
      --attach <PORT>
          Deprecated, goes in a future release: plain `mcp` finds the open window while the ArtCraft Launcher lets agents use FigCraft. Attaches to the app started with `figcraft --control PORT`; a bare port means 127.0.0.1:PORT. Refuses the automation roots

      --no-system-fonts
          Lay text out with the fonts built into FigCraft only, for renders that match on every machine (FIGCRAFT_NO_SYSTEM_FONTS=1 does the same). Otherwise installed fonts are indexed the first time text is laid out, as in the app
          
          [env: FIGCRAFT_NO_SYSTEM_FONTS=]

      --headless
          Never use the open app: a session without a window, confined to the automation roots

      --when-closed <launch|headless|error>
          While agents may use FigCraft but it is closed: start it, serve a headless session, or fail (default: the app's When FigCraft is closed setting)

      --timeout <SECONDS>
          How long the attached app may take over each request, in seconds (1–600; default 60)

      --automation-allow-server <URL>
          Allow a confined headless MCP session to join links on this server and publish to it (repeatable)

      --automation-read-root <DIR>
          Confine file access: a folder that may be read (repeatable; it must exist)

      --automation-write-root <DIR>
          Confine file access: a folder that may be read and written (repeatable; it must exist)

  -h, --help
          Print help (see a summary with '-h')

  -V, --version
          Print version


---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "const r=await tools.websearch({query:\"FigCraft docs/control-protocol.md 7979.token\"}); return r"
}
```

Error: Unknown tool 'websearch'.
    at <program>:1:15
Use search to find available tools.

---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "const u='http://127.0.0.1:7979/'; const r=await fetch(u); return {status:r.status,headers:[...r.headers.entries()],text:(await r.text()).slice(0,2000)}"
}
```

TypeError: Malformed_HTTP_Response fetching "http://127.0.0.1:7979/". For more information, pass `verbose: true` in the second argument to fetch()
    at <program>:1:49

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "$p=Get-Content 'C:\\Users\\valen\\AppData\\Roaming\\FigCraft\\control\\7979.pid'; Get-CimInstance Win32_Process -Filter \"ProcessId = $p\" | Select-Object ProcessId,Name,CommandLine | Format-List",
  "timeout": 120000
}
```


[32;1mProcessId   : [0m3296
[32;1mName        : [0mfigcraft.exe
[32;1mCommandLine : [0m"C:\Users\valen\AppData\Local\Programs\ArtCraft\FigCraft\figcraft.exe" --control 7979 
              --automation-read-root C:\Programaci�n\DAM2\Inteficies\Surname_Name --automation-write-root 
              C:\Programaci�n\DAM2\Inteficies\Surname_Name



---

## Assistant

_Thinking:_



**Tool: websearch**

**Input:**
```json
{
  "query": "\"control-protocol.md\" FigCraft GitHub"
}
```

Web search request failed (HTTP 402)

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "& 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe' run --help; & 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe' commands --help",
  "timeout": 120000
}
```

Run a script of commands in a headless session, one JSON result line per step

The script is a JSON array (or JSON lines) of {"command": id, "params": {...}}, run as one all-or-nothing undo step.

Usage: figcraft-cli run [OPTIONS] <SCRIPT.json|SCRIPT.jsonl>

Arguments:
  <SCRIPT.json|SCRIPT.jsonl>
          The script to run

Options:
      --in <FILE>
          Open this file first instead of a new document

      --no-system-fonts
          Lay text out with the fonts built into FigCraft only, for renders that match on every machine (FIGCRAFT_NO_SYSTEM_FONTS=1 does the same). Otherwise installed fonts are indexed the first time text is laid out, as in the app
          
          [env: FIGCRAFT_NO_SYSTEM_FONTS=]

      --out <FILE>
          Save the result here, by extension

      --in-place
          Allow --out to be the --in file, replacing it

      --strict
          Write nothing and fail (exit 1, listing why) when --out would leave out or change content. For .fig and .penpot, which report what they can't hold, and .figcraft, which holds everything

      --automation-read-root <DIR>
          Confine file access: a folder that may be read (repeatable; it must exist)

      --automation-write-root <DIR>
          Confine file access: a folder that may be read and written (repeatable; it must exist)

  -h, --help
          Print help (see a summary with '-h')

  -V, --version
          Print version
List every command with its label, shortcut, undoable flag (*) and parameters

Usage: figcraft-cli commands [OPTIONS]

Options:
      --json             Print JSON
      --no-system-fonts  Lay text out with the fonts built into FigCraft only, for renders that match on every machine (FIGCRAFT_NO_SYSTEM_FONTS=1 does the same). Otherwise installed fonts are indexed the first time text is laid out, as in the app [env: FIGCRAFT_NO_SYSTEM_FONTS=]
      --filter <TEXT>    Only the commands whose id, label or parameters contain this text
  -h, --help             Print help
  -V, --version          Print version


---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "Get-ChildItem -Path 'C:\\Users\\valen','C:\\Program Files','C:\\Program Files (x86)' -Filter control-protocol.md -Recurse -ErrorAction SilentlyContinue | Select-Object -First 20 -ExpandProperty FullName",
  "timeout": 120000
}
```

(no output)
Exit code: 1

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "Get-NetTCPConnection -LocalPort 7979 -State Listen -ErrorAction SilentlyContinue | Select-Object LocalAddress,LocalPort,OwningProcess",
  "timeout": 120000
}
```


[32;1mLocalAddress[0m[32;1m LocalPort[0m[32;1m OwningProcess[0m
[32;1m------------[0m [32;1m---------[0m [32;1m-------------[0m
127.0.0.1         7979          3296



---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "try { Invoke-WebRequest 'http://127.0.0.1:7979/' -Method Get -TimeoutSec 5 | Select-Object StatusCode,Content } catch { $_.Exception.Message; if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode; (New-Object IO.StreamReader($_.Exception.Response.GetResponseStream())).ReadToEnd() } }",
  "timeout": 120000
}
```

An error occurred while sending the request.


---

## Assistant

_Thinking:_



_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "& 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe' info 'C:\\Programación\\DAM2\\Inteficies\\Surname_Name\\storyboard-first-users.figcraft'",
  "timeout": 120000
}
```

C:\Programación\DAM2\Inteficies\Surname_Name\storyboard-first-users.figcraft — storyboard-first-users (520 nodes, 0 styles, 0 variables, 0 images)
page 1 "Page 1": 519 nodes, 1 top-level
  2 FRAME "storyboard-first-users" 4040.0×2424.0


---

## Assistant

_Thinking:_



**Tool: execute**

**Input:**
```json
{
  "code": "return search({query:\"figcraft token authenticate control\",namespace:\"figcraft\",limit:30})"
}
```

{"items":[{"path":"tools.figcraft.open_file","description":"Open a .figcraft or .json document (FigCraft or REST API file JSON), a .fig, .sketch or .xd file (best effort, with `warnings` for what wasn't imported; .sketch from Sketch 48 or newer, .xd from Adobe XD), an .svg (becomes vectors) or an image (becomes an image layer) as the active document. Returns the new document's summary.","signature":"tools.figcraft.open_file({\n  /** File path */\n  path: string,\n  /**\n   * A file that is already open: read it again from disk into its tab (refused while the tab has unsaved changes). Without it, the result says `stale: true` when the file changed on disk since the tab read or saved it\n   */\n  reload?: boolean,\n  /**\n   * REST API file JSON only: the local variables JSON (`GET /v1/files/:key/variables/local`) as a path or the JSON object. Default: `<name>.variables.json` or `variables.json` next to the file.\n   */\n  variables?: unknown,\n}): Promise<unknown>"},{"path":"tools.figcraft.batch","description":"Run several commands in order as ONE undo step (engine `command.batch`). By default (onError: \"abort\"), if any command fails, everything is rolled back and the error names the failing step; success returns an array of the results in order. With onError: \"continue\", a failed step is rolled back on its own, the later steps still run, the call is not an error, and the array instead holds one {step, command, ok, result} or {step, command, ok, error} object per step; a reference to a failed step fails that step too. A later step can use what an earlier step returned: name a step with \"as\": \"card\", then anywhere in a later step's params {\"$ref\": \"card\"} stands for the `id` in its result ({\"$step\": n} does the same by zero-based position). Add \"field\" for another part of the result: a key or a slash path, e.g. {\"$ref\": \"copy\", \"field\": \"ids/0\"} for the first id edit.duplicate returned (with \"map\": true it also returns `map`, each original id → its copy, so \"field\": \"map/3\" is the copy of layer 3). Any object with a `$ref` or `$step` key is a reference. Example: [{\"command\":\"node.create\",\"as\":\"card\",\"params\":{\"type\":\"frame\"}}, {\"command\":\"node.create\",\"params\":{\"type\":\"text\",\"text\":\"Hi\",\"parent\":{\"$ref\":\"card\"}}}] builds a frame and a text inside it in one call.","signature":"tools.figcraft.batch({\n  /** Steps to run. @minItems 1 */\n  commands: Array<{\n      /** Name for this step, unique in the batch; later steps use its result with {\"$ref\": name} */\n      as?: string,\n      /** Command id */\n      command: string,\n      params?: {},\n    }>,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Undo history label (default \"Batch\") */\n  label?: string,\n  /**\n   * abort (default) rolls back the whole batch on the first failure; continue rolls back only the failed step, runs the rest and returns one {step, command, ok, result|error} object per step\n   */\n  onError?: \"abort\" | \"continue\",\n}): Promise<unknown>"},{"path":"tools.figcraft.export","description":"Export layers (default: the selection, else every top-level layer of the current page) as png, jpg, svg, webp, pdf or xml (an Android Vector Drawable, with `warnings` for what it changed or left out, per `vdCompat`) at `scale`, or the whole file as `fig` (experimental: written from public format knowledge, with `warnings` for what was left out; other apps may not open every file) (PDF: with `bleed`, `cropMarks`, `bleedMarks` and `cmyk` for print; options `contentsOnly`, `includeBoundingBox`, and for SVG `svgOutlineText`, `svgIdAttribute`, `svgSimplifyStroke`; for XML `svgIdAttribute` and `vdCompat`; for png, jpg and webp `colorProfile`). With `path` the file is written there (absolute path recommended) and the result says where. Without `path`: png/jpg/webp come back as an image content block, svg as text, xml as text followed by `{format, warnings}`, other formats as base64 `data`.","signature":"tools.figcraft.export({\n  /** PDF: bleed around each page, in points or as a length like `3mm` or `0.125in` */\n  bleed?: number | string,\n  /** PDF: bleed marks */\n  bleedMarks?: boolean,\n  /** PDF: CMYK colour instead of RGB */\n  cmyk?: boolean,\n  /**\n   * PNG, JPG and WebP: the color profile of the file (default sameAsFile: the document's); colors are converted and out-of-gamut ones clip. SVG, XML and RGB PDF output are always sRGB; PDF with cmyk is DeviceCMYK\n   */\n  colorProfile?: \"sameAsFile\" | \"srgb\" | \"displayP3\",\n  /** Only the layers themselves (default true); false also draws every other layer that shows in their area */\n  contentsOnly?: boolean,\n  /** PDF: crop marks */\n  cropMarks?: boolean,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Format (default png, or from the path's extension) */\n  format?: \"png\" | \"jpg\" | \"svg\" | \"webp\" | \"pdf\" | \"xml\" | \"fig\",\n  /** Layers to export (several are composited into one image) */\n  ids?: Array<number | string>,\n  /** Export the layers' own boxes, cutting off shadows and outside strokes (default false) */\n  includeBoundingBox?: boolean,\n  /** Output file path */\n  path?: string,\n  /** JPG: the encoder's quality, 1 (smallest file) to 100; default 90. @integer @minimum 1 @maximum 100 */\n  quality?: number,\n  /** Pixel scale for raster formats (default 1, max 64) */\n  scale?: number,\n  /** Instead of `scale`: `2x`, or a width or height in pixels like `512w` / `512h` */\n  size?: string,\n  /** SVG: layer names as unique `id` attributes (default false) */\n  svgIdAttribute?: boolean,\n  /** SVG: text as outlines (default true); false keeps `<text>` elements */\n  svgOutlineText?: boolean,\n  /** SVG: strokes as `stroke` attributes where exact (default true); false writes outlines */\n  svgSimplifyStroke?: boolean,\n  /**\n   * XML: what a Vector Drawable can't draw exactly is approximated with a warning (bestEffort, default), left out with a warning (exact), or written as far as it maps without warnings (ignore: overlapping layer opacity dropped, even-odd fills kept as fillType=evenOdd, diamond gradients left out)\n   */\n  vdCompat?: \"bestEffort\" | \"exact\" | \"ignore\",\n}): Promise<unknown>"},{"path":"tools.figcraft.key","description":"Press a key or shortcut as if typed on the canvas: a menu shortcut (e.g. {\"key\":\"G\",\"cmd\":true} groups, {\"key\":\"A\",\"alt\":true,\"shift\":false} …), a tool key (R, O, T, F, V…), Escape, Delete, Enter, arrows (nudge; shift = big nudge). While editing text, keys go to the text editor (Backspace, Delete, Left, Right, Home, End, Enter, Escape, SelectAll).","signature":"tools.figcraft.key({\n  /** Alt/Option */\n  alt?: boolean,\n  /** Cmd/Ctrl */\n  cmd?: boolean,\n  /** Ctrl (the Control key on macOS) */\n  ctrl?: boolean,\n  /** Key name: a letter/digit, Escape, Delete, Backspace, Enter, ArrowLeft… */\n  key: string,\n  /** Shift */\n  shift?: boolean,\n}): Promise<unknown>"},{"path":"tools.figcraft.pointer","description":"Drive the canvas with the mouse in page coordinates, exactly as a user would with the current tool: click to select, drag to move/resize/marquee, or draw with a shape tool (set `tool` first, e.g. {\"tool\":\"rectangle\",\"kind\":\"drag\",\"x\":0,\"y\":0,\"to\":[200,100]}). `double` on a text layer starts editing it. Returns the selection and tool.","signature":"tools.figcraft.pointer({\n  /** Alt/Option held */\n  alt?: boolean,\n  /** Cmd (macOS) / Ctrl held */\n  cmd?: boolean,\n  /** Ctrl held (the Control key on macOS) */\n  ctrl?: boolean,\n  /** Gesture (default click) */\n  kind?: \"click\" | \"double\" | \"drag\" | \"down\" | \"move\" | \"up\" | \"hover\",\n  /** Pen pressure 0-1 (the Pencil records it as the stroke's width profile; a drag starts with it) */\n  pressure?: number,\n  /** Pen pressure 0-1 at a drag's end (interpolated along it) */\n  pressureTo?: number,\n  /** Shift held */\n  shift?: boolean,\n  /** Intermediate move events for drag (default 8). @integer @minimum 0 */\n  steps?: number,\n  /** Drag end [x, y] (page). @minItems 2 @maxItems 2 */\n  to?: Array<number>,\n  /**\n   * Tool to choose first: move|scale|hand|frame|section|slice|rectangle|line|arrow|ellipse|polygon|star|pen|pencil|text|comment|annotation\n   */\n  tool?: string,\n  /** Page x */\n  x: number,\n  /** Page y */\n  y: number,\n}): Promise<unknown>"},{"path":"tools.figcraft.redo","description":"Redo the last undone change. Returns {redone: bool}.","signature":"tools.figcraft.redo({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n}): Promise<unknown>"},{"path":"tools.figcraft.screenshot","description":"Look at the design: renders the given layers (or the whole current page, with its background) to PNG and returns it as image content, plus its size and the scale used. The image is scaled down to fit `maxSize` pixels. With `window: true` (or a window id from `inspect_ui`'s `windows`) and an attached app, captures that app window including the UI instead.","signature":"tools.figcraft.screenshot({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Layers to render (default: the whole current page) */\n  ids?: Array<number | string>,\n  /** Largest side in pixels (default 1600). @integer @minimum 0 */\n  maxSize?: number,\n  /** Requested scale (default 1; reduced to fit maxSize) */\n  scale?: number,\n  /**\n   * Capture the app window: true for the one in front, or a window id (attached app only; headless renders the page)\n   */\n  window?: boolean | number,\n}): Promise<unknown>"},{"path":"tools.figcraft.select","description":"Replace the selection with `ids` (switching to their page). An empty array deselects everything. Most commands act on the selection when no `ids` are passed.","signature":"tools.figcraft.select({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Layer ids to select */\n  ids: Array<number | string>,\n}): Promise<unknown>"},{"path":"tools.figcraft.undo","description":"Undo the last change (one command, batch or gesture). Returns {undone: bool}.","signature":"tools.figcraft.undo({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n}): Promise<unknown>"},{"path":"tools.figcraft.list_commands","description":"List FigCraft commands: id, label, menu path, shortcut, whether it is undoable, and a parameter description. Every menu item, panel action and shortcut is a command; run one with run_command (or several as one undo step with batch). Most commands act on `ids` when given, else on the selection. Use `filter` to narrow (e.g. \"align\", \"layout\", \"variable\", \"style\", \"component\", \"proto\"). `brief: true` leaves the parameter docs out (a fraction of the size) and matches `filter` against the id, label and menu path only; read one command's parameters from the figcraft://command/{id} resource or by filtering on its id.","signature":"tools.figcraft.list_commands({\n  /** One line per command without parameter docs */\n  brief?: boolean,\n  /** Case-insensitive substring matched against id, label, menu path and (unless brief) parameter docs */\n  filter?: string,\n}): Promise<unknown>"},{"path":"tools.figcraft.save_file","description":"Save the active document as a .figcraft file. `path` is required the first time (an untitled document has no path); later saves reuse it. A `path` ending in .fig writes an experimental .fig export copy instead and leaves the document's own path and unsaved changes alone.","signature":"tools.figcraft.save_file({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Output .figcraft path, or a .fig path for an experimental export copy */\n  path?: string,\n}): Promise<unknown>"},{"path":"tools.figcraft.sync_mappings","description":"Apply a code repository's figcraft.connect.json to the open design (`import`, one undo step), or write the design's mappings to it (`export`, keeping its other keys and the links of components this design doesn't have). Run `import` first when component_mappings shows less than the repository should have.","signature":"tools.figcraft.sync_mappings({\n  /** import: file to design. export: design to file */\n  direction: \"import\" | \"export\",\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** The file (default figcraft.connect.json where this server runs) */\n  path?: string,\n}): Promise<unknown>"},{"path":"tools.figcraft.run_command","description":"Execute one FigCraft command by id with JSON params (ids and params from list_commands). Mutating commands are one undo step each; a failing command leaves the document unchanged. Examples: {\"command\":\"align.left\",\"params\":{\"ids\":[3,4]}}, {\"command\":\"layout.add\",\"params\":{\"ids\":[2],\"direction\":\"vertical\"}}, {\"command\":\"style.create\",\"params\":{\"type\":\"paint\",\"name\":\"Brand/Primary\",\"from\":5}}. Returns the command's result (creation commands return {\"id\"}). Programmatic calls never open dialogs.","signature":"tools.figcraft.run_command({\n  /** Command id, e.g. node.create, align.left, component.create, file.export */\n  command: string,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Command parameters (see list_commands) */\n  params?: {},\n}): Promise<unknown>"},{"path":"tools.figcraft.wait_for_changes","description":"Wait for new comment events in the attached FigCraft app. Returns pending events immediately; otherwise waits up to `timeoutMs` (default 20000, max 25000). Call it again with the returned `cursor` to keep watching. Headless returns immediately (no other writer). Events carry a sequence number, kind, document and a small payload (for comments, the thread id).","signature":"tools.figcraft.wait_for_changes({\n  /** Return events after this cursor (default 0). @integer @minimum 0 */\n  after?: number,\n  /** Most events to return (default 100, max 1000). @integer @minimum 0 */\n  limit?: number,\n  /** Longest wait in milliseconds (default 20000, max 25000). @integer @minimum 0 */\n  timeoutMs?: number,\n  /** Event topics (default [\"comments\"]; document events are not emitted yet) */\n  topics?: Array<\"comments\" | \"document\" | \"all\">,\n}): Promise<unknown>"},{"path":"tools.figcraft.agent_folders","description":"Where this app opens and saves files for agents. Put files the app should open in read_folder (or a folder below it) and find what it saves in write_folder. Both are usually the app's agent folder in Documents/ArtCraft/Agents; the person may have set others. null means the app has no such folder now.","signature":"tools.figcraft.agent_folders(): Promise<unknown>"},{"path":"tools.figcraft.compare_design","description":"Compare a capture you made of the built page with a frame, on this computer. Size the browser to the `viewport` it returns (the frame's size in CSS pixels), capture the page to a file, and call this again. It names the layers that differ, largest first and each on the deepest layer it belongs to, as a position, colour or content difference with the expected and actual colours and any offset. A layer is listed once at least 2% of its own pixels differ, so an empty list doesn't mean every pixel matches. Fix those; don't aim for a pixel score, because fonts and antialiasing always differ a little between renderers.","signature":"tools.figcraft.compare_design({\n  /** Device pixels per CSS pixel (default from the widths) */\n  density?: number,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** The frame, component or instance (default the first selected layer; any other kind of layer is refused) */\n  id?: number | string,\n  /** The capture: a PNG, JPEG or WebP file, absolute or relative to where this server runs */\n  image: string,\n  /** How different a pixel must be to count, out of 255 (default 24) */\n  tolerance?: number,\n}): Promise<unknown>"},{"path":"tools.figcraft.component_mappings","description":"Which code component each design component is: its import, code name, source file, a ready snippet, its properties and variants, and which design values need translating. Check this before writing a component: reuse a mapped one, never recreate it. `unmapped` lists those with no code component yet.","signature":"tools.figcraft.component_mappings({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Layers: the components they are, use or hold (default every component in the file) */\n  ids?: Array<number | string>,\n  /** The code repository, to check each link's source file is there (default where this server runs) */\n  root?: string,\n  /** Only components without a mapping */\n  unmapped?: boolean,\n}): Promise<unknown>"},{"path":"tools.figcraft.create_node","description":"Create a layer (engine `node.create`) and return its id and inspected properties. Coordinates are page units, y down; x/y are relative to the parent frame (the page when there is none, so then they are page coordinates; groups don't count). Inside an auto-layout frame the position is decided by the layout. The new layer becomes the selection. `warnings` reports a fontFamily that isn't installed (with where to get it) or a fontStyle that draws in another face. `fields` / `outline` shrink the returned layer as they do for get_node; the layer is created either way.","signature":"tools.figcraft.create_node({\n  /**\n   * Layers to make inside this one in the same call and undo step: each takes these same keys except parent (and select), including its own children. The result's `children` mirrors the tree ([{id, children?}, ...]), so a batch step can name any of them with a field path such as children/1/id. A refused child is named by its place (children[1].children[0]: ...) and nothing is made\n   */\n  children?: Array<{}>,\n  /** For type vector: close the path */\n  closed?: boolean,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /**\n   * Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.\n   */\n  fields?: Array<\"absolute\" | \"absoluteBounds\" | \"annotations\" | \"arc\" | \"background\" | \"blend\" | \"board\" | \"booleanOperation\" | \"boundVariables\" | \"brush\" | \"characters\" | \"childCount\" | \"children\" | \"clip\" | \"codeLinks\" | \"componentProperties\" | \"componentPropertyDefinitions\" | \"constraints\" | \"cornerRadius\" | \"cornerStyle\" | \"cornerSmoothing\" | \"dashCap\" | \"dashes\" | \"description\" | \"devChanged\" | \"devNote\" | \"devResources\" | \"devStatus\" | \"effects\" | \"endCap\" | \"exports\" | \"exposedInstance\" | \"features\" | \"fills\" | \"flows\" | \"fontFamily\" | \"fontSize\" | \"fontStyle\" | \"fontWeight\" | \"fontVariations\" | \"gridCell\" | \"grids\" | \"hangingList\" | \"hangingPunctuation\" | \"height\" | \"id\" | \"innerRadius\" | \"interactions\" | \"isMask\" | \"layout\" | \"leadingTrim\" | \"letterSpacing\" | \"lineDirections\" | \"lineHeight\" | \"lineIndentations\" | \"lineTypes\" | \"lineWrapStyles\" | \"listSpacing\" | \"listStartOffsets\" | \"listStyle\" | \"locked\" | \"mainComponent\" | \"mainComponentName\" | \"maskType\" | \"maxHeight\" | \"maxLines\" | \"maxWidth\" | \"measurements\" | \"minHeight\" | \"minWidth\" | \"miterAngle\" | \"name\" | \"opacity\" | \"operandOperation\" | \"overrides\" | \"paragraphIndent\" | \"paragraphSpacing\" | \"pluginData\" | \"pointCount\" | \"propertyReferences\" | \"rotation\" | \"sectionContentsHidden\" | \"segments\" | \"sizing\" | \"slot\" | \"startCap\" | \"strokeAlign\" | \"strokeJoin\" | \"strokeSides\" | \"strokeWeight\" | \"strokes\" | \"styledRuns\" | \"styles\" | \"textAlign\" | \"textAlignVertical\" | \"textAutoResize\" | \"textCase\" | \"textDecoration\" | \"textDecorationColor\" | \"textDecorationOffset\" | \"textDecorationSkipInk\" | \"textDecorationStyle\" | \"textDecorationThickness\" | \"textDirection\" | \"textPath\" | \"textPosition\" | \"textStyleChanges\" | \"textStyleRanges\" | \"type\" | \"variableModes\" | \"vertices\" | \"visible\" | \"width\" | \"widthProfile\" | \"wordBreak\" | \"wrapStyle\" | \"x\" | \"y\">,\n  /** Height (default 100; ignored for lines/arrows and auto-height text) */\n  height?: number,\n  /** Z-index among the parent's children (default: on top). @integer @minimum 0 */\n  index?: number,\n  /** Layer name */\n  name?: string,\n  /**\n   * Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.\n   */\n  outline?: boolean,\n  /** Parent frame/group/component id (default: the current page) */\n  parent?: number | string,\n  /**\n   * SVG path data, for type vector (e.g. \"M0 0 L100 0 L50 80 Z\"); its coordinates are kept relative to x/y, so a path that doesn't start at 0,0 is offset by its own box\n   */\n  path?: string,\n  /** For type vector, instead of path: the points [[x, y], ...] */\n  points?: Array<Array<number>>,\n  /**\n   * Any set_properties keys applied at creation, e.g. {\"fill\":\"#3366FF\",\"cornerRadius\":12,\"fontSize\":24,\"layout\":\"vertical\",\"gap\":8,\"padding\":16}\n   */\n  props?: {},\n  /** Select the new layer (default true) */\n  select?: boolean,\n  /** Characters, for type text */\n  text?: string,\n  /** Layer type */\n  type: \"frame\" | \"rectangle\" | \"ellipse\" | \"polygon\" | \"star\" | \"line\" | \"arrow\" | \"text\" | \"vector\" | \"section\" | \"component\" | \"slice\",\n  /**\n   * Width (default 100; text hugs its content unless width is set, which makes it wrap; for a vector with path, width/height scale the path, one alone keeping its proportion, and without them the path's own box is used)\n   */\n  width?: number,\n  /**\n   * Left, relative to the parent frame (default 0). For a vector with `path` or `points`, x/y move their own origin instead: data whose box starts at (30, 0) makes a layer whose left is x + 30. Start the path at 0,0 to place its left edge at x, or set x afterwards with set_properties (which moves the left edge)\n   */\n  x?: number,\n  /**\n   * Top, relative to the parent frame (default 0). For a vector with `path` or `points`, their own top is added, as for x\n   */\n  y?: number,\n}): Promise<unknown>"},{"path":"tools.figcraft.design_context","description":"Everything needed to build a design, in one read: the selection (or `ids`, or `scope`) as a tree where each layer separates `explicit` values the designer set, `derived` ones layout worked out and `unsupported` ones CSS can't say directly, plus the variables, styles, components, fonts and assets it uses and what the design leaves `missing`. Implement connected instances with their `code`, never by rebuilding their layers. Large trees come back with `truncated`: ask again for the parts you need.","signature":"tools.figcraft.design_context({\n  /** How deep the tree goes (default 32). @integer @minimum 0 */\n  depth?: number,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** Layers (default the selection) */\n  ids?: Array<number | string>,\n  /** The largest message your client reads (default 8 MiB): fewer layers come back to fit. @integer @minimum 0 */\n  maxBytes?: number,\n  /** Most layers in the tree (default 2000). @integer @minimum 0 */\n  maxNodes?: number,\n  /** What to read without ids (default the selection, or the page when nothing is selected) */\n  scope?: \"selection\" | \"page\" | \"document\",\n}): Promise<unknown>"},{"path":"tools.figcraft.export_assets","description":"Write the selection's images and vectors into `dir` (relative to where this server runs) as files named by their content, and say where they went. Images are the file's original bytes, never re-encoded; each result says if it is `original`, `vector` or `rendered`, and lists `adjustments` a layer applies that aren't in the file. Exporting again writes nothing new. `dryRun` lists them without writing.","signature":"tools.figcraft.export_assets({\n  /** Folder to write to, absolute or relative to where this server runs (required unless dryRun) */\n  dir?: string,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /** List the files without writing them */\n  dryRun?: boolean,\n  /** Layers (default the selection, else the page) */\n  ids?: Array<number | string>,\n}): Promise<unknown>"},{"path":"tools.figcraft.get_node","description":"One layer as JSON (same fields as inspect_document) with its children to `depth`. A subtree too large for one message is reported at a shallower depth, or with a window of the children, and a `truncated` object says so and gives the `offset` to ask for next.","signature":"tools.figcraft.get_node({\n  /** Child depth (default 1). @integer @minimum 0 */\n  depth?: number,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /**\n   * Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.\n   */\n  fields?: Array<\"absolute\" | \"absoluteBounds\" | \"annotations\" | \"arc\" | \"background\" | \"blend\" | \"board\" | \"booleanOperation\" | \"boundVariables\" | \"brush\" | \"characters\" | \"childCount\" | \"children\" | \"clip\" | \"codeLinks\" | \"componentProperties\" | \"componentPropertyDefinitions\" | \"constraints\" | \"cornerRadius\" | \"cornerStyle\" | \"cornerSmoothing\" | \"dashCap\" | \"dashes\" | \"description\" | \"devChanged\" | \"devNote\" | \"devResources\" | \"devStatus\" | \"effects\" | \"endCap\" | \"exports\" | \"exposedInstance\" | \"features\" | \"fills\" | \"flows\" | \"fontFamily\" | \"fontSize\" | \"fontStyle\" | \"fontWeight\" | \"fontVariations\" | \"gridCell\" | \"grids\" | \"hangingList\" | \"hangingPunctuation\" | \"height\" | \"id\" | \"innerRadius\" | \"interactions\" | \"isMask\" | \"layout\" | \"leadingTrim\" | \"letterSpacing\" | \"lineDirections\" | \"lineHeight\" | \"lineIndentations\" | \"lineTypes\" | \"lineWrapStyles\" | \"listSpacing\" | \"listStartOffsets\" | \"listStyle\" | \"locked\" | \"mainComponent\" | \"mainComponentName\" | \"maskType\" | \"maxHeight\" | \"maxLines\" | \"maxWidth\" | \"measurements\" | \"minHeight\" | \"minWidth\" | \"miterAngle\" | \"name\" | \"opacity\" | \"operandOperation\" | \"overrides\" | \"paragraphIndent\" | \"paragraphSpacing\" | \"pluginData\" | \"pointCount\" | \"propertyReferences\" | \"rotation\" | \"sectionContentsHidden\" | \"segments\" | \"sizing\" | \"slot\" | \"startCap\" | \"strokeAlign\" | \"strokeJoin\" | \"strokeSides\" | \"strokeWeight\" | \"strokes\" | \"styledRuns\" | \"styles\" | \"textAlign\" | \"textAlignVertical\" | \"textAutoResize\" | \"textCase\" | \"textDecoration\" | \"textDecorationColor\" | \"textDecorationOffset\" | \"textDecorationSkipInk\" | \"textDecorationStyle\" | \"textDecorationThickness\" | \"textDirection\" | \"textPath\" | \"textPosition\" | \"textStyleChanges\" | \"textStyleRanges\" | \"type\" | \"variableModes\" | \"vertices\" | \"visible\" | \"width\" | \"widthProfile\" | \"wordBreak\" | \"wrapStyle\" | \"x\" | \"y\">,\n  /** Layer id */\n  id: number | string,\n  /**\n   * Largest response to send, in bytes of the whole JSON-RPC message (default 8388608, which fits the usual 10 MiB client buffer); 1024 of it is kept for the envelope and the request id\n   * @integer @minimum 0\n   */\n  maxBytes?: number,\n  /**\n   * First child to report (default 0), for reading a node with more children than fit in one message\n   * @integer @minimum 0\n   */\n  offset?: number,\n  /**\n   * Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.\n   */\n  outline?: boolean,\n}): Promise<unknown>"},{"path":"tools.figcraft.inspect_document","description":"The active document as JSON: name, path, dirty flag, current page, selection, the current page's layer tree (id, name, type, x/y relative to the parent frame (groups don't count), width, height, absoluteBounds in page coordinates, fills, strokes, effects, cornerRadius, layout, sizing, text properties, component links, overrides, bound variables), other pages summarised, styles, variable count and the undo history. Use it to verify every change. Each level of `depth` multiplies the response, and `allPages` multiplies it again: on a large document the tree is reported at a shallower depth than asked for, with a `truncated` object saying so. Use get_node to read one subtree deeply instead.","signature":"tools.figcraft.inspect_document({\n  /** Expand every page, not only the current one */\n  allPages?: boolean,\n  /** Tree depth for the current page (default 4). @integer @minimum 0 */\n  depth?: number,\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /**\n   * Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.\n   */\n  fields?: Array<\"absolute\" | \"absoluteBounds\" | \"annotations\" | \"arc\" | \"background\" | \"blend\" | \"board\" | \"booleanOperation\" | \"boundVariables\" | \"brush\" | \"characters\" | \"childCount\" | \"children\" | \"clip\" | \"codeLinks\" | \"componentProperties\" | \"componentPropertyDefinitions\" | \"constraints\" | \"cornerRadius\" | \"cornerStyle\" | \"cornerSmoothing\" | \"dashCap\" | \"dashes\" | \"description\" | \"devChanged\" | \"devNote\" | \"devResources\" | \"devStatus\" | \"effects\" | \"endCap\" | \"exports\" | \"exposedInstance\" | \"features\" | \"fills\" | \"flows\" | \"fontFamily\" | \"fontSize\" | \"fontStyle\" | \"fontWeight\" | \"fontVariations\" | \"gridCell\" | \"grids\" | \"hangingList\" | \"hangingPunctuation\" | \"height\" | \"id\" | \"innerRadius\" | \"interactions\" | \"isMask\" | \"layout\" | \"leadingTrim\" | \"letterSpacing\" | \"lineDirections\" | \"lineHeight\" | \"lineIndentations\" | \"lineTypes\" | \"lineWrapStyles\" | \"listSpacing\" | \"listStartOffsets\" | \"listStyle\" | \"locked\" | \"mainComponent\" | \"mainComponentName\" | \"maskType\" | \"maxHeight\" | \"maxLines\" | \"maxWidth\" | \"measurements\" | \"minHeight\" | \"minWidth\" | \"miterAngle\" | \"name\" | \"opacity\" | \"operandOperation\" | \"overrides\" | \"paragraphIndent\" | \"paragraphSpacing\" | \"pluginData\" | \"pointCount\" | \"propertyReferences\" | \"rotation\" | \"sectionContentsHidden\" | \"segments\" | \"sizing\" | \"slot\" | \"startCap\" | \"strokeAlign\" | \"strokeJoin\" | \"strokeSides\" | \"strokeWeight\" | \"strokes\" | \"styledRuns\" | \"styles\" | \"textAlign\" | \"textAlignVertical\" | \"textAutoResize\" | \"textCase\" | \"textDecoration\" | \"textDecorationColor\" | \"textDecorationOffset\" | \"textDecorationSkipInk\" | \"textDecorationStyle\" | \"textDecorationThickness\" | \"textDirection\" | \"textPath\" | \"textPosition\" | \"textStyleChanges\" | \"textStyleRanges\" | \"type\" | \"variableModes\" | \"vertices\" | \"visible\" | \"width\" | \"widthProfile\" | \"wordBreak\" | \"wrapStyle\" | \"x\" | \"y\">,\n  /**\n   * Largest response to send, in bytes of the whole JSON-RPC message (default 8388608, which fits the usual 10 MiB client buffer); 1024 of it is kept for the envelope and the request id\n   * @integer @minimum 0\n   */\n  maxBytes?: number,\n  /**\n   * Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.\n   */\n  outline?: boolean,\n}): Promise<unknown>"},{"path":"tools.figcraft.inspect_ui","description":"UI state: current tool, view (zoom, centre), status, panels, timings and the app's windows (`windows`: id, title, files) when attached to the app; headless reports the session status.","signature":"tools.figcraft.inspect_ui(): Promise<unknown>"},{"path":"tools.figcraft.set_properties","description":"Set properties on one or more layers as one undo step (engine `node.set`). Keys: name, visible, locked, opacity (0-1), blend, x, y (relative to the parent frame; groups don't count), width, height, rotation (degrees), absoluteRotation (degrees on the page), fill (colour) / fills (array of paints: \"#hex\" or {\"type\":\"solid\",\"color\":\"#hex\"} or {\"type\":\"linearGradient\",\"stops\":[\"#hex\",\"#hex\"]} or stops [{\"position\":0..1,\"color\":\"#hex\"}], optional from/to handles in the unit box; radialGradient too), stroke / strokes, strokeWeight, strokeAlign (inside|center|outside), cornerRadius (n or [tl,tr,br,bl]), effects (array, e.g. {\"type\":\"dropShadow\",\"color\":\"#00000040\",\"offset\":[0,4],\"radius\":8}), clip, layout (null|horizontal|vertical|grid), gap, padding (n or [t,r,b,l]), mainAlign (min|center|max|spaceBetween|spaceAround|spaceEvenly), crossAlign, wrap, contentAlign (auto|spaceBetween: wrapped lines), sizingH / sizingV (fixed|hug|fill), constraints {horizontal, vertical}, characters, fontFamily, fontStyle, fontSize, lineHeight, letterSpacing, textAlign, textAutoResize. Auto layout keys (gap, padding, mainAlign, crossAlign, wrap, …) apply to frames, components and instances only: other layers among the ids are skipped and named in `warnings`, and with none that can take them the call is an error. A fontFamily that isn't installed draws in a fallback font, and `warnings` says so and where to get it. A fontStyle draws in the family's nearest face; `warnings` says when that face has another weight or slant than the name asks for. Run list_commands with filter \"node.set\" for the full list. Unknown keys are an error. Returns the updated layers (up to 20); `fields` / `outline` shrink them as they do for get_node.","signature":"tools.figcraft.set_properties({\n  /**\n   * The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front\n   */\n  document?: number | string,\n  /**\n   * Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.\n   */\n  fields?: Array<\"absolute\" | \"absoluteBounds\" | \"annotations\" | \"arc\" | \"background\" | \"blend\" | \"board\" | \"booleanOperation\" | \"boundVariables\" | \"brush\" | \"characters\" | \"childCount\" | \"children\" | \"clip\" | \"codeLinks\" | \"componentProperties\" | \"componentPropertyDefinitions\" | \"constraints\" | \"cornerRadius\" | \"cornerStyle\" | \"cornerSmoothing\" | \"dashCap\" | \"dashes\" | \"description\" | \"devChanged\" | \"devNote\" | \"devResources\" | \"devStatus\" | \"effects\" | \"endCap\" | \"exports\" | \"exposedInstance\" | \"features\" | \"fills\" | \"flows\" | \"fontFamily\" | \"fontSize\" | \"fontStyle\" | \"fontWeight\" | \"fontVariations\" | \"gridCell\" | \"grids\" | \"hangingList\" | \"hangingPunctuation\" | \"height\" | \"id\" | \"innerRadius\" | \"interactions\" | \"isMask\" | \"layout\" | \"leadingTrim\" | \"letterSpacing\" | \"lineDirections\" | \"lineHeight\" | \"lineIndentations\" | \"lineTypes\" | \"lineWrapStyles\" | \"listSpacing\" | \"listStartOffsets\" | \"listStyle\" | \"locked\" | \"mainComponent\" | \"mainComponentName\" | \"maskType\" | \"maxHeight\" | \"maxLines\" | \"maxWidth\" | \"measurements\" | \"minHeight\" | \"minWidth\" | \"miterAngle\" | \"name\" | \"opacity\" | \"operandOperation\" | \"overrides\" | \"paragraphIndent\" | \"paragraphSpacing\" | \"pluginData\" | \"pointCount\" | \"propertyReferences\" | \"rotation\" | \"sectionContentsHidden\" | \"segments\" | \"sizing\" | \"slot\" | \"startCap\" | \"strokeAlign\" | \"strokeJoin\" | \"strokeSides\" | \"strokeWeight\" | \"strokes\" | \"styledRuns\" | \"styles\" | \"textAlign\" | \"textAlignVertical\" | \"textAutoResize\" | \"textCase\" | \"textDecoration\" | \"textDecorationColor\" | \"textDecorationOffset\" | \"textDecorationSkipInk\" | \"textDecorationStyle\" | \"textDecorationThickness\" | \"textDirection\" | \"textPath\" | \"textPosition\" | \"textStyleChanges\" | \"textStyleRanges\" | \"type\" | \"variableModes\" | \"vertices\" | \"visible\" | \"width\" | \"widthProfile\" | \"wordBreak\" | \"wrapStyle\" | \"x\" | \"y\">,\n  /** Layer ids (default: the selection) */\n  ids?: Array<number | string>,\n  /**\n   * Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.\n   */\n  outline?: boolean,\n  /** Property values to set */\n  props: {},\n}): Promise<unknown>"},{"path":"tools.figcraft.type_text","description":"Type into a text layer. With `id`, starts editing that layer with all of its text selected (so the typed text replaces it), types, then stops editing. Without `id`, types at the caret of the text currently being edited (after a double-click with pointer, or after drawing with the text tool).","signature":"tools.figcraft.type_text({\n  /** Text layer to replace the contents of */\n  id?: number | string,\n  /** Text to type (\\n for a new line) */\n  text: string,\n}): Promise<unknown>"}],"remaining":0,"next":null}

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "$exe='C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe'; $input=@('{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"initialize\",\"params\":{\"protocolVersion\":\"2025-03-26\",\"capabilities\":{},\"clientInfo\":{\"name\":\"test\",\"version\":\"1\"}}}','{\"jsonrpc\":\"2.0\",\"method\":\"notifications/initialized\"}','{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/list\",\"params\":{}}'); $input | & $exe mcp --attach 7979",
  "timeout": 120000
}
```

figcraft-cli: `mcp --attach` is deprecated and goes in a future release: plain `figcraft-cli mcp` finds the open FigCraft window while the ArtCraft Launcher lets agents use it
figcraft MCP server (attached to the FigCraft app at 127.0.0.1:7979) on stdio
{"id":1,"jsonrpc":"2.0","result":{"capabilities":{"prompts":{"listChanged":false},"resources":{"listChanged":false,"subscribe":false},"tools":{"listChanged":false}},"instructions":"FigCraft is an interface design tool: pages hold frames, groups, shapes, text, components and instances, with auto layout, styles, variables and prototyping. Coordinates are page units (1 unit = 1 px at 100% zoom), x right and y DOWN. create_node and set_properties take x/y RELATIVE TO THE PARENT (the page when there is no parent, so page coordinates); inspect_document reports both x/y relative to the parent frame (groups don't count) and absoluteBounds in page coordinates. Children of an auto-layout frame are positioned by the layout (set layout, gap, padding, mainAlign, crossAlign, sizingH/sizingV instead). Every menu item, panel action and shortcut is a command: find ids and params with list_commands (use a filter) and run them with run_command, or several as one undo step with batch. Commands act on `ids` when given, else on the selection; new layers become the selection. Colours are \"#RRGGBB\" or \"#RRGGBBAA\". Repeated UI (buttons, inputs, cards, list rows, tab bars, icons) is a component: build it once, make it one with component.create (or create_node type component), then place every other copy with instance.create {component, parent?, x?, y?} instead of duplicating layers, so every copy follows its main component. States and sizes are variants of one set: name the mains Property=value (State=Default, State=Hover) and run component.combineVariants on them; component.addVariant {id} adds one more. What changes from copy to copy is a component property: component.addProperty {id, name, type: text|boolean|instanceSwap, layer} on the component (on the set once its variants are combined, then component.bindProperty {layer, property} for each other variant's layer), and instance.setProperties {ids, properties} sets it on each copy. get_node shows whether a layer is an instance and of which main. Verify your work: inspect_document / get_node return the layer tree as JSON (check sizes, fills, layout, overrides), and screenshot returns a PNG of the page or of given layers to look at. undo/redo step through history. Comments: comment.list returns threads (text, anchor node id, frame, page, x/y, replies); fix open ones, reply with what changed, then resolve (a reply reopens a thread). To react to new feedback, call wait_for_changes {after, timeoutMs} and pass the returned cursor back. Design review: design.audit {scope} reports spacing, radii, type, colour, contrast, copy and naming findings with severities; design.fix repairs the fixable ones as one undo step; design.rules lists the rules and presets; design.configure {preset, grid, radii, brand, disabled} sets the file's design system, and design.assert {failOn, minScore} is a read-only CI gate. Resources: figcraft://document, figcraft://node/{id}, figcraft://command/{id}, figcraft://comments. A layer link the user copied (Copy link to selection, Cmd/Ctrl+L: figcraft://node/{id}) works wherever a layer id goes, and as that layer's resource. prompts/list has workflows, including fix_comments, design_review and implement_design (build the selected design in a codebase). Backend: attached to the FigCraft app at 127.0.0.1:7979.","protocolVersion":"2025-03-26","serverInfo":{"name":"figcraft","title":"FigCraft","version":"0.20.0"}}}
{"id":2,"jsonrpc":"2.0","result":{"tools":[{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":true,"title":"List commands"},"description":"List FigCraft commands: id, label, menu path, shortcut, whether it is undoable, and a parameter description. Every menu item, panel action and shortcut is a command; run one with run_command (or several as one undo step with batch). Most commands act on `ids` when given, else on the selection. Use `filter` to narrow (e.g. \"align\", \"layout\", \"variable\", \"style\", \"component\", \"proto\"). `brief: true` leaves the parameter docs out (a fraction of the size) and matches `filter` against the id, label and menu path only; read one command's parameters from the figcraft://command/{id} resource or by filtering on its id.","inputSchema":{"properties":{"brief":{"description":"One line per command without parameter docs","type":"boolean"},"filter":{"description":"Case-insensitive substring matched against id, label, menu path and (unless brief) parameter docs","type":"string"}},"type":"object"},"name":"list_commands","title":"List commands"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Run command"},"description":"Execute one FigCraft command by id with JSON params (ids and params from list_commands). Mutating commands are one undo step each; a failing command leaves the document unchanged. Examples: {\"command\":\"align.left\",\"params\":{\"ids\":[3,4]}}, {\"command\":\"layout.add\",\"params\":{\"ids\":[2],\"direction\":\"vertical\"}}, {\"command\":\"style.create\",\"params\":{\"type\":\"paint\",\"name\":\"Brand/Primary\",\"from\":5}}. Returns the command's result (creation commands return {\"id\"}). Programmatic calls never open dialogs.","inputSchema":{"properties":{"command":{"description":"Command id, e.g. node.create, align.left, component.create, file.export","type":"string"},"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"params":{"description":"Command parameters (see list_commands)","type":"object"}},"required":["command"],"type":"object"},"name":"run_command","title":"Run command"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Run commands as one step"},"description":"Run several commands in order as ONE undo step (engine `command.batch`). By default (onError: \"abort\"), if any command fails, everything is rolled back and the error names the failing step; success returns an array of the results in order. With onError: \"continue\", a failed step is rolled back on its own, the later steps still run, the call is not an error, and the array instead holds one {step, command, ok, result} or {step, command, ok, error} object per step; a reference to a failed step fails that step too. A later step can use what an earlier step returned: name a step with \"as\": \"card\", then anywhere in a later step's params {\"$ref\": \"card\"} stands for the `id` in its result ({\"$step\": n} does the same by zero-based position). Add \"field\" for another part of the result: a key or a slash path, e.g. {\"$ref\": \"copy\", \"field\": \"ids/0\"} for the first id edit.duplicate returned (with \"map\": true it also returns `map`, each original id → its copy, so \"field\": \"map/3\" is the copy of layer 3). Any object with a `$ref` or `$step` key is a reference. Example: [{\"command\":\"node.create\",\"as\":\"card\",\"params\":{\"type\":\"frame\"}}, {\"command\":\"node.create\",\"params\":{\"type\":\"text\",\"text\":\"Hi\",\"parent\":{\"$ref\":\"card\"}}}] builds a frame and a text inside it in one call.","inputSchema":{"properties":{"commands":{"description":"Steps to run","items":{"properties":{"as":{"description":"Name for this step, unique in the batch; later steps use its result with {\"$ref\": name}","type":"string"},"command":{"description":"Command id","type":"string"},"params":{"type":"object"}},"required":["command"],"type":"object"},"minItems":1,"type":"array"},"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"label":{"description":"Undo history label (default \"Batch\")","type":"string"},"onError":{"description":"abort (default) rolls back the whole batch on the first failure; continue rolls back only the failed step, runs the rest and returns one {step, command, ok, result|error} object per step","enum":["abort","continue"],"type":"string"}},"required":["commands"],"type":"object"},"name":"batch","title":"Run commands as one step"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Create layer"},"description":"Create a layer (engine `node.create`) and return its id and inspected properties. Coordinates are page units, y down; x/y are relative to the parent frame (the page when there is none, so then they are page coordinates; groups don't count). Inside an auto-layout frame the position is decided by the layout. The new layer becomes the selection. `warnings` reports a fontFamily that isn't installed (with where to get it) or a fontStyle that draws in another face. `fields` / `outline` shrink the returned layer as they do for get_node; the layer is created either way.","inputSchema":{"properties":{"children":{"description":"Layers to make inside this one in the same call and undo step: each takes these same keys except parent (and select), including its own children. The result's `children` mirrors the tree ([{id, children?}, ...]), so a batch step can name any of them with a field path such as children/1/id. A refused child is named by its place (children[1].children[0]: ...) and nothing is made","items":{"type":"object"},"type":"array"},"closed":{"description":"For type vector: close the path","type":"boolean"},"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"fields":{"description":"Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.","items":{"enum":["absolute","absoluteBounds","annotations","arc","background","blend","board","booleanOperation","boundVariables","brush","characters","childCount","children","clip","codeLinks","componentProperties","componentPropertyDefinitions","constraints","cornerRadius","cornerStyle","cornerSmoothing","dashCap","dashes","description","devChanged","devNote","devResources","devStatus","effects","endCap","exports","exposedInstance","features","fills","flows","fontFamily","fontSize","fontStyle","fontWeight","fontVariations","gridCell","grids","hangingList","hangingPunctuation","height","id","innerRadius","interactions","isMask","layout","leadingTrim","letterSpacing","lineDirections","lineHeight","lineIndentations","lineTypes","lineWrapStyles","listSpacing","listStartOffsets","listStyle","locked","mainComponent","mainComponentName","maskType","maxHeight","maxLines","maxWidth","measurements","minHeight","minWidth","miterAngle","name","opacity","operandOperation","overrides","paragraphIndent","paragraphSpacing","pluginData","pointCount","propertyReferences","rotation","sectionContentsHidden","segments","sizing","slot","startCap","strokeAlign","strokeJoin","strokeSides","strokeWeight","strokes","styledRuns","styles","textAlign","textAlignVertical","textAutoResize","textCase","textDecoration","textDecorationColor","textDecorationOffset","textDecorationSkipInk","textDecorationStyle","textDecorationThickness","textDirection","textPath","textPosition","textStyleChanges","textStyleRanges","type","variableModes","vertices","visible","width","widthProfile","wordBreak","wrapStyle","x","y"],"type":"string"},"type":"array"},"height":{"description":"Height (default 100; ignored for lines/arrows and auto-height text)","type":"number"},"index":{"description":"Z-index among the parent's children (default: on top)","minimum":0,"type":"integer"},"name":{"description":"Layer name","type":"string"},"outline":{"description":"Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.","type":"boolean"},"parent":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"Parent frame/group/component id (default: the current page)"},"path":{"description":"SVG path data, for type vector (e.g. \"M0 0 L100 0 L50 80 Z\"); its coordinates are kept relative to x/y, so a path that doesn't start at 0,0 is offset by its own box","type":"string"},"points":{"description":"For type vector, instead of path: the points [[x, y], ...]","items":{"items":{"type":"number"},"type":"array"},"type":"array"},"props":{"description":"Any set_properties keys applied at creation, e.g. {\"fill\":\"#3366FF\",\"cornerRadius\":12,\"fontSize\":24,\"layout\":\"vertical\",\"gap\":8,\"padding\":16}","type":"object"},"select":{"description":"Select the new layer (default true)","type":"boolean"},"text":{"description":"Characters, for type text","type":"string"},"type":{"description":"Layer type","enum":["frame","rectangle","ellipse","polygon","star","line","arrow","text","vector","section","component","slice"],"type":"string"},"width":{"description":"Width (default 100; text hugs its content unless width is set, which makes it wrap; for a vector with path, width/height scale the path, one alone keeping its proportion, and without them the path's own box is used)","type":"number"},"x":{"description":"Left, relative to the parent frame (default 0). For a vector with `path` or `points`, x/y move their own origin instead: data whose box starts at (30, 0) makes a layer whose left is x + 30. Start the path at 0,0 to place its left edge at x, or set x afterwards with set_properties (which moves the left edge)","type":"number"},"y":{"description":"Top, relative to the parent frame (default 0). For a vector with `path` or `points`, their own top is added, as for x","type":"number"}},"required":["type"],"type":"object"},"name":"create_node","title":"Create layer"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Set properties"},"description":"Set properties on one or more layers as one undo step (engine `node.set`). Keys: name, visible, locked, opacity (0-1), blend, x, y (relative to the parent frame; groups don't count), width, height, rotation (degrees), absoluteRotation (degrees on the page), fill (colour) / fills (array of paints: \"#hex\" or {\"type\":\"solid\",\"color\":\"#hex\"} or {\"type\":\"linearGradient\",\"stops\":[\"#hex\",\"#hex\"]} or stops [{\"position\":0..1,\"color\":\"#hex\"}], optional from/to handles in the unit box; radialGradient too), stroke / strokes, strokeWeight, strokeAlign (inside|center|outside), cornerRadius (n or [tl,tr,br,bl]), effects (array, e.g. {\"type\":\"dropShadow\",\"color\":\"#00000040\",\"offset\":[0,4],\"radius\":8}), clip, layout (null|horizontal|vertical|grid), gap, padding (n or [t,r,b,l]), mainAlign (min|center|max|spaceBetween|spaceAround|spaceEvenly), crossAlign, wrap, contentAlign (auto|spaceBetween: wrapped lines), sizingH / sizingV (fixed|hug|fill), constraints {horizontal, vertical}, characters, fontFamily, fontStyle, fontSize, lineHeight, letterSpacing, textAlign, textAutoResize. Auto layout keys (gap, padding, mainAlign, crossAlign, wrap, …) apply to frames, components and instances only: other layers among the ids are skipped and named in `warnings`, and with none that can take them the call is an error. A fontFamily that isn't installed draws in a fallback font, and `warnings` says so and where to get it. A fontStyle draws in the family's nearest face; `warnings` says when that face has another weight or slant than the name asks for. Run list_commands with filter \"node.set\" for the full list. Unknown keys are an error. Returns the updated layers (up to 20); `fields` / `outline` shrink them as they do for get_node.","inputSchema":{"properties":{"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"fields":{"description":"Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.","items":{"enum":["absolute","absoluteBounds","annotations","arc","background","blend","board","booleanOperation","boundVariables","brush","characters","childCount","children","clip","codeLinks","componentProperties","componentPropertyDefinitions","constraints","cornerRadius","cornerStyle","cornerSmoothing","dashCap","dashes","description","devChanged","devNote","devResources","devStatus","effects","endCap","exports","exposedInstance","features","fills","flows","fontFamily","fontSize","fontStyle","fontWeight","fontVariations","gridCell","grids","hangingList","hangingPunctuation","height","id","innerRadius","interactions","isMask","layout","leadingTrim","letterSpacing","lineDirections","lineHeight","lineIndentations","lineTypes","lineWrapStyles","listSpacing","listStartOffsets","listStyle","locked","mainComponent","mainComponentName","maskType","maxHeight","maxLines","maxWidth","measurements","minHeight","minWidth","miterAngle","name","opacity","operandOperation","overrides","paragraphIndent","paragraphSpacing","pluginData","pointCount","propertyReferences","rotation","sectionContentsHidden","segments","sizing","slot","startCap","strokeAlign","strokeJoin","strokeSides","strokeWeight","strokes","styledRuns","styles","textAlign","textAlignVertical","textAutoResize","textCase","textDecoration","textDecorationColor","textDecorationOffset","textDecorationSkipInk","textDecorationStyle","textDecorationThickness","textDirection","textPath","textPosition","textStyleChanges","textStyleRanges","type","variableModes","vertices","visible","width","widthProfile","wordBreak","wrapStyle","x","y"],"type":"string"},"type":"array"},"ids":{"description":"Layer ids (default: the selection)","items":{"anyOf":[{"type":"integer"},{"type":"string"}]},"type":"array"},"outline":{"description":"Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.","type":"boolean"},"props":{"description":"Property values to set","type":"object"}},"required":["props"],"type":"object"},"name":"set_properties","title":"Set properties"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":true,"title":"Inspect document"},"description":"The active document as JSON: name, path, dirty flag, current page, selection, the current page's layer tree (id, name, type, x/y relative to the parent frame (groups don't count), width, height, absoluteBounds in page coordinates, fills, strokes, effects, cornerRadius, layout, sizing, text properties, component links, overrides, bound variables), other pages summarised, styles, variable count and the undo history. Use it to verify every change. Each level of `depth` multiplies the response, and `allPages` multiplies it again: on a large document the tree is reported at a shallower depth than asked for, with a `truncated` object saying so. Use get_node to read one subtree deeply instead.","inputSchema":{"properties":{"allPages":{"description":"Expand every page, not only the current one","type":"boolean"},"depth":{"description":"Tree depth for the current page (default 4)","minimum":0,"type":"integer"},"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"fields":{"description":"Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.","items":{"enum":["absolute","absoluteBounds","annotations","arc","background","blend","board","booleanOperation","boundVariables","brush","characters","childCount","children","clip","codeLinks","componentProperties","componentPropertyDefinitions","constraints","cornerRadius","cornerStyle","cornerSmoothing","dashCap","dashes","description","devChanged","devNote","devResources","devStatus","effects","endCap","exports","exposedInstance","features","fills","flows","fontFamily","fontSize","fontStyle","fontWeight","fontVariations","gridCell","grids","hangingList","hangingPunctuation","height","id","innerRadius","interactions","isMask","layout","leadingTrim","letterSpacing","lineDirections","lineHeight","lineIndentations","lineTypes","lineWrapStyles","listSpacing","listStartOffsets","listStyle","locked","mainComponent","mainComponentName","maskType","maxHeight","maxLines","maxWidth","measurements","minHeight","minWidth","miterAngle","name","opacity","operandOperation","overrides","paragraphIndent","paragraphSpacing","pluginData","pointCount","propertyReferences","rotation","sectionContentsHidden","segments","sizing","slot","startCap","strokeAlign","strokeJoin","strokeSides","strokeWeight","strokes","styledRuns","styles","textAlign","textAlignVertical","textAutoResize","textCase","textDecoration","textDecorationColor","textDecorationOffset","textDecorationSkipInk","textDecorationStyle","textDecorationThickness","textDirection","textPath","textPosition","textStyleChanges","textStyleRanges","type","variableModes","vertices","visible","width","widthProfile","wordBreak","wrapStyle","x","y"],"type":"string"},"type":"array"},"maxBytes":{"description":"Largest response to send, in bytes of the whole JSON-RPC message (default 8388608, which fits the usual 10 MiB client buffer); 1024 of it is kept for the envelope and the request id","minimum":0,"type":"integer"},"outline":{"description":"Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.","type":"boolean"}},"type":"object"},"name":"inspect_document","title":"Inspect document"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":true,"title":"Get layer"},"description":"One layer as JSON (same fields as inspect_document) with its children to `depth`. A subtree too large for one message is reported at a shallower depth, or with a window of the children, and a `truncated` object says so and gives the `offset` to ask for next.","inputSchema":{"properties":{"depth":{"description":"Child depth (default 1)","minimum":0,"type":"integer"},"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"fields":{"description":"Exact, case-sensitive top-level node keys to include at every level, pages too (e.g. name, type, x, fills, characters, pluginData). Omit for all properties; [] keeps only ids and structure. id, children, childCount and the transport's truncated marker are always kept. Selecting visible emits an explicit boolean for every node. Unknown keys are an error.","items":{"enum":["absolute","absoluteBounds","annotations","arc","background","blend","board","booleanOperation","boundVariables","brush","characters","childCount","children","clip","codeLinks","componentProperties","componentPropertyDefinitions","constraints","cornerRadius","cornerStyle","cornerSmoothing","dashCap","dashes","description","devChanged","devNote","devResources","devStatus","effects","endCap","exports","exposedInstance","features","fills","flows","fontFamily","fontSize","fontStyle","fontWeight","fontVariations","gridCell","grids","hangingList","hangingPunctuation","height","id","innerRadius","interactions","isMask","layout","leadingTrim","letterSpacing","lineDirections","lineHeight","lineIndentations","lineTypes","lineWrapStyles","listSpacing","listStartOffsets","listStyle","locked","mainComponent","mainComponentName","maskType","maxHeight","maxLines","maxWidth","measurements","minHeight","minWidth","miterAngle","name","opacity","operandOperation","overrides","paragraphIndent","paragraphSpacing","pluginData","pointCount","propertyReferences","rotation","sectionContentsHidden","segments","sizing","slot","startCap","strokeAlign","strokeJoin","strokeSides","strokeWeight","strokes","styledRuns","styles","textAlign","textAlignVertical","textAutoResize","textCase","textDecoration","textDecorationColor","textDecorationOffset","textDecorationSkipInk","textDecorationStyle","textDecorationThickness","textDirection","textPath","textPosition","textStyleChanges","textStyleRanges","type","variableModes","vertices","visible","width","widthProfile","wordBreak","wrapStyle","x","y"],"type":"string"},"type":"array"},"id":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"Layer id"},"maxBytes":{"description":"Largest response to send, in bytes of the whole JSON-RPC message (default 8388608, which fits the usual 10 MiB client buffer); 1024 of it is kept for the envelope and the request id","minimum":0,"type":"integer"},"offset":{"description":"First child to report (default 0), for reading a node with more children than fit in one message","minimum":0,"type":"integer"},"outline":{"description":"Compact tree: id, name, type, characters (first 120 characters, then ... only if longer), mainComponentName and explicit visible booleans, plus structure. Cannot combine true with fields; false permits fields.","type":"boolean"}},"required":["id"],"type":"object"},"name":"get_node","title":"Get layer"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":true,"title":"Design context"},"description":"Everything needed to build a design, in one read: the selection (or `ids`, or `scope`) as a tree where each layer separates `explicit` values the designer set, `derived` ones layout worked out and `unsupported` ones CSS can't say directly, plus the variables, styles, components, fonts and assets it uses and what the design leaves `missing`. Implement connected instances with their `code`, never by rebuilding their layers. Large trees come back with `truncated`: ask again for the parts you need.","inputSchema":{"properties":{"depth":{"description":"How deep the tree goes (default 32)","minimum":0,"type":"integer"},"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"ids":{"description":"Layers (default the selection)","items":{"anyOf":[{"type":"integer"},{"type":"string"}]},"type":"array"},"maxBytes":{"description":"The largest message your client reads (default 8 MiB): fewer layers come back to fit","minimum":0,"type":"integer"},"maxNodes":{"description":"Most layers in the tree (default 2000)","minimum":0,"type":"integer"},"scope":{"description":"What to read without ids (default the selection, or the page when nothing is selected)","enum":["selection","page","document"],"type":"string"}},"type":"object"},"name":"design_context","title":"Design context"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Export assets"},"description":"Write the selection's images and vectors into `dir` (relative to where this server runs) as files named by their content, and say where they went. Images are the file's original bytes, never re-encoded; each result says if it is `original`, `vector` or `rendered`, and lists `adjustments` a layer applies that aren't in the file. Exporting again writes nothing new. `dryRun` lists them without writing.","inputSchema":{"properties":{"dir":{"description":"Folder to write to, absolute or relative to where this server runs (required unless dryRun)","type":"string"},"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"dryRun":{"description":"List the files without writing them","type":"boolean"},"ids":{"description":"Layers (default the selection, else the page)","items":{"anyOf":[{"type":"integer"},{"type":"string"}]},"type":"array"}},"type":"object"},"name":"export_assets","title":"Export assets"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":true,"title":"Compare with the design"},"description":"Compare a capture you made of the built page with a frame, on this computer. Size the browser to the `viewport` it returns (the frame's size in CSS pixels), capture the page to a file, and call this again. It names the layers that differ, largest first and each on the deepest layer it belongs to, as a position, colour or content difference with the expected and actual colours and any offset. A layer is listed once at least 2% of its own pixels differ, so an empty list doesn't mean every pixel matches. Fix those; don't aim for a pixel score, because fonts and antialiasing always differ a little between renderers.","inputSchema":{"properties":{"density":{"description":"Device pixels per CSS pixel (default from the widths)","type":"number"},"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"id":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The frame, component or instance (default the first selected layer; any other kind of layer is refused)"},"image":{"description":"The capture: a PNG, JPEG or WebP file, absolute or relative to where this server runs","type":"string"},"tolerance":{"description":"How different a pixel must be to count, out of 255 (default 24)","type":"number"}},"required":["image"],"type":"object"},"name":"compare_design","title":"Compare with the design"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":true,"title":"Component mappings"},"description":"Which code component each design component is: its import, code name, source file, a ready snippet, its properties and variants, and which design values need translating. Check this before writing a component: reuse a mapped one, never recreate it. `unmapped` lists those with no code component yet.","inputSchema":{"properties":{"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"ids":{"description":"Layers: the components they are, use or hold (default every component in the file)","items":{"anyOf":[{"type":"integer"},{"type":"string"}]},"type":"array"},"root":{"description":"The code repository, to check each link's source file is there (default where this server runs)","type":"string"},"unmapped":{"description":"Only components without a mapping","type":"boolean"}},"type":"object"},"name":"component_mappings","title":"Component mappings"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Sync mappings with a repository"},"description":"Apply a code repository's figcraft.connect.json to the open design (`import`, one undo step), or write the design's mappings to it (`export`, keeping its other keys and the links of components this design doesn't have). Run `import` first when component_mappings shows less than the repository should have.","inputSchema":{"properties":{"direction":{"description":"import: file to design. export: design to file","enum":["import","export"],"type":"string"},"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"path":{"description":"The file (default figcraft.connect.json where this server runs)","type":"string"}},"required":["direction"],"type":"object"},"name":"sync_mappings","title":"Sync mappings with a repository"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Select layers"},"description":"Replace the selection with `ids` (switching to their page). An empty array deselects everything. Most commands act on the selection when no `ids` are passed.","inputSchema":{"properties":{"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"ids":{"description":"Layer ids to select","items":{"anyOf":[{"type":"integer"},{"type":"string"}]},"type":"array"}},"required":["ids"],"type":"object"},"name":"select","title":"Select layers"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Export"},"description":"Export layers (default: the selection, else every top-level layer of the current page) as png, jpg, svg, webp, pdf or xml (an Android Vector Drawable, with `warnings` for what it changed or left out, per `vdCompat`) at `scale`, or the whole file as `fig` (experimental: written from public format knowledge, with `warnings` for what was left out; other apps may not open every file) (PDF: with `bleed`, `cropMarks`, `bleedMarks` and `cmyk` for print; options `contentsOnly`, `includeBoundingBox`, and for SVG `svgOutlineText`, `svgIdAttribute`, `svgSimplifyStroke`; for XML `svgIdAttribute` and `vdCompat`; for png, jpg and webp `colorProfile`). With `path` the file is written there (absolute path recommended) and the result says where. Without `path`: png/jpg/webp come back as an image content block, svg as text, xml as text followed by `{format, warnings}`, other formats as base64 `data`.","inputSchema":{"properties":{"bleed":{"description":"PDF: bleed around each page, in points or as a length like `3mm` or `0.125in`","type":["number","string"]},"bleedMarks":{"description":"PDF: bleed marks","type":"boolean"},"cmyk":{"description":"PDF: CMYK colour instead of RGB","type":"boolean"},"colorProfile":{"description":"PNG, JPG and WebP: the color profile of the file (default sameAsFile: the document's); colors are converted and out-of-gamut ones clip. SVG, XML and RGB PDF output are always sRGB; PDF with cmyk is DeviceCMYK","enum":["sameAsFile","srgb","displayP3"],"type":"string"},"contentsOnly":{"description":"Only the layers themselves (default true); false also draws every other layer that shows in their area","type":"boolean"},"cropMarks":{"description":"PDF: crop marks","type":"boolean"},"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"format":{"description":"Format (default png, or from the path's extension)","enum":["png","jpg","svg","webp","pdf","xml","fig"],"type":"string"},"ids":{"description":"Layers to export (several are composited into one image)","items":{"anyOf":[{"type":"integer"},{"type":"string"}]},"type":"array"},"includeBoundingBox":{"description":"Export the layers' own boxes, cutting off shadows and outside strokes (default false)","type":"boolean"},"path":{"description":"Output file path","type":"string"},"quality":{"description":"JPG: the encoder's quality, 1 (smallest file) to 100; default 90","maximum":100,"minimum":1,"type":"integer"},"scale":{"description":"Pixel scale for raster formats (default 1, max 64)","type":"number"},"size":{"description":"Instead of `scale`: `2x`, or a width or height in pixels like `512w` / `512h`","type":"string"},"svgIdAttribute":{"description":"SVG: layer names as unique `id` attributes (default false)","type":"boolean"},"svgOutlineText":{"description":"SVG: text as outlines (default true); false keeps `<text>` elements","type":"boolean"},"svgSimplifyStroke":{"description":"SVG: strokes as `stroke` attributes where exact (default true); false writes outlines","type":"boolean"},"vdCompat":{"description":"XML: what a Vector Drawable can't draw exactly is approximated with a warning (bestEffort, default), left out with a warning (exact), or written as far as it maps without warnings (ignore: overlapping layer opacity dropped, even-odd fills kept as fillType=evenOdd, diamond gradients left out)","enum":["bestEffort","exact","ignore"],"type":"string"}},"type":"object"},"name":"export","title":"Export"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":true,"title":"Screenshot"},"description":"Look at the design: renders the given layers (or the whole current page, with its background) to PNG and returns it as image content, plus its size and the scale used. The image is scaled down to fit `maxSize` pixels. With `window: true` (or a window id from `inspect_ui`'s `windows`) and an attached app, captures that app window including the UI instead.","inputSchema":{"properties":{"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"ids":{"description":"Layers to render (default: the whole current page)","items":{"anyOf":[{"type":"integer"},{"type":"string"}]},"type":"array"},"maxSize":{"description":"Largest side in pixels (default 1600)","minimum":0,"type":"integer"},"scale":{"description":"Requested scale (default 1; reduced to fit maxSize)","type":"number"},"window":{"anyOf":[{"type":"boolean"},{"type":"integer"}],"description":"Capture the app window: true for the one in front, or a window id (attached app only; headless renders the page)"}},"type":"object"},"name":"screenshot","title":"Screenshot"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Open file"},"description":"Open a .figcraft or .json document (FigCraft or REST API file JSON), a .fig, .sketch or .xd file (best effort, with `warnings` for what wasn't imported; .sketch from Sketch 48 or newer, .xd from Adobe XD), an .svg (becomes vectors) or an image (becomes an image layer) as the active document. Returns the new document's summary.","inputSchema":{"properties":{"path":{"description":"File path","type":"string"},"reload":{"description":"A file that is already open: read it again from disk into its tab (refused while the tab has unsaved changes). Without it, the result says `stale: true` when the file changed on disk since the tab read or saved it","type":"boolean"},"variables":{"description":"REST API file JSON only: the local variables JSON (`GET /v1/files/:key/variables/local`) as a path or the JSON object. Default: `<name>.variables.json` or `variables.json` next to the file."}},"required":["path"],"type":"object"},"name":"open_file","title":"Open file"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Save file"},"description":"Save the active document as a .figcraft file. `path` is required the first time (an untitled document has no path); later saves reuse it. A `path` ending in .fig writes an experimental .fig export copy instead and leaves the document's own path and unsaved changes alone.","inputSchema":{"properties":{"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"},"path":{"description":"Output .figcraft path, or a .fig path for an experimental export copy","type":"string"}},"type":"object"},"name":"save_file","title":"Save file"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Undo"},"description":"Undo the last change (one command, batch or gesture). Returns {undone: bool}.","inputSchema":{"properties":{"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"}},"type":"object"},"name":"undo","title":"Undo"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Redo"},"description":"Redo the last undone change. Returns {redone: bool}.","inputSchema":{"properties":{"document":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"The open file to act on: its `id` (from run_command doc.list, or the `document` open_file and inspect_document return) or its path. Default: the file in front. Reads and edits keep the front tab; explicit file/tab switches and proto.present/proto.preview show the requested file. With an attached app, a screenshot of the window needs the file in front"}},"type":"object"},"name":"redo","title":"Redo"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Pointer gesture"},"description":"Drive the canvas with the mouse in page coordinates, exactly as a user would with the current tool: click to select, drag to move/resize/marquee, or draw with a shape tool (set `tool` first, e.g. {\"tool\":\"rectangle\",\"kind\":\"drag\",\"x\":0,\"y\":0,\"to\":[200,100]}). `double` on a text layer starts editing it. Returns the selection and tool.","inputSchema":{"properties":{"alt":{"description":"Alt/Option held","type":"boolean"},"cmd":{"description":"Cmd (macOS) / Ctrl held","type":"boolean"},"ctrl":{"description":"Ctrl held (the Control key on macOS)","type":"boolean"},"kind":{"description":"Gesture (default click)","enum":["click","double","drag","down","move","up","hover"],"type":"string"},"pressure":{"description":"Pen pressure 0-1 (the Pencil records it as the stroke's width profile; a drag starts with it)","type":"number"},"pressureTo":{"description":"Pen pressure 0-1 at a drag's end (interpolated along it)","type":"number"},"shift":{"description":"Shift held","type":"boolean"},"steps":{"description":"Intermediate move events for drag (default 8)","minimum":0,"type":"integer"},"to":{"description":"Drag end [x, y] (page)","items":{"type":"number"},"maxItems":2,"minItems":2,"type":"array"},"tool":{"description":"Tool to choose first: move|scale|hand|frame|section|slice|rectangle|line|arrow|ellipse|polygon|star|pen|pencil|text|comment|annotation","type":"string"},"x":{"description":"Page x","type":"number"},"y":{"description":"Page y","type":"number"}},"required":["x","y"],"type":"object"},"name":"pointer","title":"Pointer gesture"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Press key"},"description":"Press a key or shortcut as if typed on the canvas: a menu shortcut (e.g. {\"key\":\"G\",\"cmd\":true} groups, {\"key\":\"A\",\"alt\":true,\"shift\":false} …), a tool key (R, O, T, F, V…), Escape, Delete, Enter, arrows (nudge; shift = big nudge). While editing text, keys go to the text editor (Backspace, Delete, Left, Right, Home, End, Enter, Escape, SelectAll).","inputSchema":{"properties":{"alt":{"description":"Alt/Option","type":"boolean"},"cmd":{"description":"Cmd/Ctrl","type":"boolean"},"ctrl":{"description":"Ctrl (the Control key on macOS)","type":"boolean"},"key":{"description":"Key name: a letter/digit, Escape, Delete, Backspace, Enter, ArrowLeft…","type":"string"},"shift":{"description":"Shift","type":"boolean"}},"required":["key"],"type":"object"},"name":"key","title":"Press key"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":false,"title":"Type text"},"description":"Type into a text layer. With `id`, starts editing that layer with all of its text selected (so the typed text replaces it), types, then stops editing. Without `id`, types at the caret of the text currently being edited (after a double-click with pointer, or after drawing with the text tool).","inputSchema":{"properties":{"id":{"anyOf":[{"type":"integer"},{"type":"string"}],"description":"Text layer to replace the contents of"},"text":{"description":"Text to type (\\n for a new line)","type":"string"}},"required":["text"],"type":"object"},"name":"type_text","title":"Type text"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":true,"title":"Inspect UI"},"description":"UI state: current tool, view (zoom, centre), status, panels, timings and the app's windows (`windows`: id, title, files) when attached to the app; headless reports the session status.","inputSchema":{"properties":{},"type":"object"},"name":"inspect_ui","title":"Inspect UI"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":true,"title":"Wait for changes"},"description":"Wait for new comment events in the attached FigCraft app. Returns pending events immediately; otherwise waits up to `timeoutMs` (default 20000, max 25000). Call it again with the returned `cursor` to keep watching. Headless returns immediately (no other writer). Events carry a sequence number, kind, document and a small payload (for comments, the thread id).","inputSchema":{"properties":{"after":{"description":"Return events after this cursor (default 0)","minimum":0,"type":"integer"},"limit":{"description":"Most events to return (default 100, max 1000)","minimum":0,"type":"integer"},"timeoutMs":{"description":"Longest wait in milliseconds (default 20000, max 25000)","minimum":0,"type":"integer"},"topics":{"description":"Event topics (default [\"comments\"]; document events are not emitted yet)","items":{"enum":["comments","document","all"],"type":"string"},"type":"array"}},"type":"object"},"name":"wait_for_changes","title":"Wait for changes"},{"annotations":{"destructiveHint":false,"openWorldHint":false,"readOnlyHint":true,"title":"Agent folders"},"description":"Where this app opens and saves files for agents. Put files the app should open in read_folder (or a folder below it) and find what it saves in write_folder. Both are usually the app's agent folder in Documents/ArtCraft/Agents; the person may have set others. null means the app has no such folder now.","inputSchema":{"properties":{},"type":"object"},"name":"agent_folders","title":"Agent folders"}]}}


---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "$exe='C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe'; $input=@('{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"initialize\",\"params\":{\"protocolVersion\":\"2025-03-26\",\"capabilities\":{},\"clientInfo\":{\"name\":\"test\",\"version\":\"1\"}}}','{\"jsonrpc\":\"2.0\",\"method\":\"notifications/initialized\"}','{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"inspect_document\",\"arguments\":{\"depth\":1}}}'); $input | & $exe mcp --attach 7979",
  "timeout": 120000
}
```

figcraft-cli: `mcp --attach` is deprecated and goes in a future release: plain `figcraft-cli mcp` finds the open FigCraft window while the ArtCraft Launcher lets agents use it
figcraft MCP server (attached to the FigCraft app at 127.0.0.1:7979) on stdio
{"id":1,"jsonrpc":"2.0","result":{"capabilities":{"prompts":{"listChanged":false},"resources":{"listChanged":false,"subscribe":false},"tools":{"listChanged":false}},"instructions":"FigCraft is an interface design tool: pages hold frames, groups, shapes, text, components and instances, with auto layout, styles, variables and prototyping. Coordinates are page units (1 unit = 1 px at 100% zoom), x right and y DOWN. create_node and set_properties take x/y RELATIVE TO THE PARENT (the page when there is no parent, so page coordinates); inspect_document reports both x/y relative to the parent frame (groups don't count) and absoluteBounds in page coordinates. Children of an auto-layout frame are positioned by the layout (set layout, gap, padding, mainAlign, crossAlign, sizingH/sizingV instead). Every menu item, panel action and shortcut is a command: find ids and params with list_commands (use a filter) and run them with run_command, or several as one undo step with batch. Commands act on `ids` when given, else on the selection; new layers become the selection. Colours are \"#RRGGBB\" or \"#RRGGBBAA\". Repeated UI (buttons, inputs, cards, list rows, tab bars, icons) is a component: build it once, make it one with component.create (or create_node type component), then place every other copy with instance.create {component, parent?, x?, y?} instead of duplicating layers, so every copy follows its main component. States and sizes are variants of one set: name the mains Property=value (State=Default, State=Hover) and run component.combineVariants on them; component.addVariant {id} adds one more. What changes from copy to copy is a component property: component.addProperty {id, name, type: text|boolean|instanceSwap, layer} on the component (on the set once its variants are combined, then component.bindProperty {layer, property} for each other variant's layer), and instance.setProperties {ids, properties} sets it on each copy. get_node shows whether a layer is an instance and of which main. Verify your work: inspect_document / get_node return the layer tree as JSON (check sizes, fills, layout, overrides), and screenshot returns a PNG of the page or of given layers to look at. undo/redo step through history. Comments: comment.list returns threads (text, anchor node id, frame, page, x/y, replies); fix open ones, reply with what changed, then resolve (a reply reopens a thread). To react to new feedback, call wait_for_changes {after, timeoutMs} and pass the returned cursor back. Design review: design.audit {scope} reports spacing, radii, type, colour, contrast, copy and naming findings with severities; design.fix repairs the fixable ones as one undo step; design.rules lists the rules and presets; design.configure {preset, grid, radii, brand, disabled} sets the file's design system, and design.assert {failOn, minScore} is a read-only CI gate. Resources: figcraft://document, figcraft://node/{id}, figcraft://command/{id}, figcraft://comments. A layer link the user copied (Copy link to selection, Cmd/Ctrl+L: figcraft://node/{id}) works wherever a layer id goes, and as that layer's resource. prompts/list has workflows, including fix_comments, design_review and implement_design (build the selected design in a codebase). Backend: attached to the FigCraft app at 127.0.0.1:7979.","protocolVersion":"2025-03-26","serverInfo":{"name":"figcraft","title":"FigCraft","version":"0.20.0"}}}
{"id":2,"jsonrpc":"2.0","result":{"content":[{"text":"{\"colorProfile\":\"srgb\",\"currentPage\":1,\"dirty\":false,\"history\":{\"redo\":0,\"undo\":[]},\"id\":1,\"images\":0,\"kind\":\"design\",\"name\":\"Untitled\",\"pages\":[{\"background\":\"#1E1E1E\",\"id\":1,\"name\":\"Page 1\",\"type\":\"PAGE\"}],\"path\":null,\"selection\":[],\"styles\":[],\"textEdit\":null,\"variables\":0}","type":"text"}],"isError":false}}


---

## Assistant

_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



_Thinking:_



El documento abierto en FigCraft está vacío, así que crearé un archivo nuevo sin tocar los storyboards existentes. El flujo tendrá cuatro pantallas móviles (email, primer acceso, datos del club y dashboard), notas adhesivas fuera de cada pantalla y un estado de contraseña inválida con borde/llamada en rojo.

**Tool: write**

**Input:**
```json
{
  "path": "C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\build_story1_v1_figcraft.ps1",
  "content": "$ErrorActionPreference = 'Stop'\n$exe = 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe'\n$target = 'C:\\Programación\\DAM2\\Inteficies\\Surname_Name\\Story 1 v1.figcraft'\n\nfunction Txt($name, $text, $x, $y, $w, $h, $size = 14, $color = '#222222', $style = 'Regular') {\n    return @{ type = 'text'; name = $name; text = $text; x = $x; y = $y; width = $w; height = $h; props = @{ fontFamily = 'Arial'; fontSize = $size; fontStyle = $style; fill = $color } }\n}\nfunction Box($name, $x, $y, $w, $h, $fill = '#FFFFFF', $stroke = '#999999', $weight = 1, $radius = 4) {\n    return @{ type = 'rectangle'; name = $name; x = $x; y = $y; width = $w; height = $h; props = @{ fill = $fill; stroke = $stroke; strokeWeight = $weight; cornerRadius = $radius } }\n}\nfunction Button($name, $label, $x, $y, $w = 306, $h = 48) {\n    return @{ type = 'frame'; name = $name; x = $x; y = $y; width = $w; height = $h; props = @{ fill = '#D9D9D9'; stroke = '#888888'; strokeWeight = 1; cornerRadius = 4 }; children = @(\n        (Txt \"$name label\" $label 18 13 ($w - 36) 22 15 '#222222' 'Bold')\n    ) }\n}\nfunction LogoPlaceholder {\n    return @(\n        (Box 'Logo placeholder' 22 24 42 42 '#FFFFFF' '#555555' 1 0),\n        (Txt 'Logo placeholder X' 'X' 22 31 42 28 18 '#222222' 'Bold')\n    )\n}\nfunction Phone($name, $x, $children) {\n    return @{ type = 'frame'; name = $name; x = $x; y = 170; width = 350; height = 740; props = @{ fill = '#FFFFFF'; stroke = '#777777'; strokeWeight = 2; cornerRadius = 18 }; children = $children }\n}\nfunction Note($name, $x, $body) {\n    return @{ type = 'frame'; name = $name; x = $x; y = 940; width = 350; height = 150; props = @{ fill = '#FFF2A6'; stroke = '#B7A84E'; strokeWeight = 1; cornerRadius = 2 }; children = @(\n        (Txt \"$name heading\" 'COMMENT' 16 14 310 22 12 '#333333' 'Bold'),\n        (Txt \"$name text\" $body 16 42 318 96 13 '#333333' 'Regular')\n    ) }\n}\n\n$s1 = @()\n$s1 += LogoPlaceholder\n$s1 += Txt 'S1 screen id' 'S1 · EMAIL INBOX' 22 77 306 18 11 '#666666' 'Bold'\n$s1 += Txt 'S1 title' 'One-time link received' 22 108 306 56 24 '#222222' 'Bold'\n$s1 += Txt 'S1 subtitle' 'Your email is verified. Use the secure link below to start your first login.' 22 172 306 58 14 '#444444' 'Regular'\n$s1 += @{ type = 'frame'; name = 'S1 email message'; x = 22; y = 260; width = 306; height = 220; props = @{ fill = '#F7F7F7'; stroke = '#B0B0B0'; strokeWeight = 1; cornerRadius = 4 }; children = @(\n    (Txt 'S1 sender' 'FROM: Club access' 14 14 278 22 12 '#555555' 'Bold'),\n    (Txt 'S1 recipient' 'TO: club.owner@example.com' 14 44 278 22 12 '#555555' 'Regular'),\n    (Txt 'S1 email copy' 'Your email has been verified. Continue to set up your club account.' 14 82 278 58 14 '#222222' 'Regular')\n) }\n$s1 += Button 'S1 open one-time link button' 'Open one-time link' 22 540\n$s1 += Txt 'S1 expiry note' 'This link can only be used once.' 22 604 306 36 12 '#666666' 'Regular'\n$s1 += Txt 'S1 help' 'If you did not request this link, ignore this email.' 22 656 306 42 12 '#666666' 'Regular'\n\n$s2 = @()\n$s2 += LogoPlaceholder\n$s2 += Txt 'S2 screen id' 'S2 · FIRST-TIME LOGIN' 22 77 306 18 11 '#666666' 'Bold'\n$s2 += Txt 'S2 title' 'First-time login' 22 108 306 42 24 '#222222' 'Bold'\n$s2 += Txt 'S2 intro' 'Create a password to finish setting up your account.' 22 158 306 44 14 '#444444' 'Regular'\n$s2 += Txt 'S2 email label' 'Email address' 22 218 306 20 13 '#333333' 'Bold'\n$s2 += Box 'S2 email field' 22 242 306 46 '#FFFFFF' '#888888' 1 3\n$s2 += Txt 'S2 email value' 'club.owner@example.com' 34 254 280 24 14 '#444444' 'Regular'\n$s2 += Txt 'S2 password label' 'Password' 22 316 306 20 13 '#333333' 'Bold'\n$s2 += Box 'S2 password field' 22 340 306 46 '#FFFFFF' '#888888' 1 3\n$s2 += Txt 'S2 password placeholder' 'Enter password' 34 352 280 24 14 '#777777' 'Regular'\n$s2 += Txt 'S2 password rules' 'At least 15 characters, including 1 uppercase letter and 1 symbol.' 22 398 306 48 13 '#444444' 'Regular'\n$s2 += Button 'S2 continue button' 'Continue' 22 540\n$s2 += Txt 'S2 help' 'Your email is pre-filled from the verified link.' 22 604 306 38 12 '#666666' 'Regular'\n\n$s3 = @()\n$s3 += LogoPlaceholder\n$s3 += Txt 'S3 screen id' 'S3 · CLUB SETUP' 22 77 306 18 11 '#666666' 'Bold'\n$s3 += Txt 'S3 title' 'Sports Club details' 22 108 306 42 23 '#222222' 'Bold'\n$s3 += Txt 'S3 intro' 'Tell us about your sports club.' 22 158 306 28 14 '#444444' 'Regular'\n$s3 += Txt 'S3 NIF label' 'NIF' 22 198 306 18 13 '#333333' 'Bold'\n$s3 += Box 'S3 NIF field' 22 220 306 42 '#FFFFFF' '#888888' 1 3\n$s3 += Txt 'S3 NIF placeholder' 'Enter NIF' 34 231 280 22 14 '#777777' 'Regular'\n$s3 += Txt 'S3 legal name label' 'Legal Name' 22 274 306 18 13 '#333333' 'Bold'\n$s3 += Box 'S3 legal name field' 22 296 306 42 '#FFFFFF' '#888888' 1 3\n$s3 += Txt 'S3 legal name placeholder' 'Enter legal name' 34 307 280 22 14 '#777777' 'Regular'\n$s3 += Txt 'S3 address label' 'Address' 22 350 306 18 13 '#333333' 'Bold'\n$s3 += Box 'S3 address field' 22 372 306 42 '#FFFFFF' '#888888' 1 3\n$s3 += Txt 'S3 address placeholder' 'Enter address' 34 383 280 22 14 '#777777' 'Regular'\n$s3 += Txt 'S3 phone label' 'Phone number' 22 426 306 18 13 '#333333' 'Bold'\n$s3 += Box 'S3 phone field' 22 448 306 42 '#FFFFFF' '#888888' 1 3\n$s3 += Txt 'S3 phone placeholder' 'Enter phone number' 34 459 280 22 14 '#777777' 'Regular'\n$s3 += Button 'S3 confirm details button' 'Confirm details' 22 540\n\n$s4 = @()\n$s4 += LogoPlaceholder\n$s4 += Txt 'S4 screen id' 'S4 · HOME' 22 77 306 18 11 '#666666' 'Bold'\n$s4 += Txt 'S4 title' 'Dashboard' 22 108 306 42 25 '#222222' 'Bold'\n$s4 += Txt 'S4 welcome' 'Welcome, Club Owner' 22 170 306 30 17 '#333333' 'Bold'\n$s4 += Txt 'S4 status' 'Your club account is ready.' 22 208 306 28 14 '#555555' 'Regular'\n$s4 += @{ type = 'frame'; name = 'S4 overview card'; x = 22; y = 260; width = 306; height = 112; props = @{ fill = '#F7F7F7'; stroke = '#B0B0B0'; strokeWeight = 1; cornerRadius = 4 }; children = @(\n    (Txt 'S4 overview title' 'Club overview' 16 14 274 22 14 '#333333' 'Bold'),\n    (Txt 'S4 overview body' 'Members     0\\nTraining sessions     0' 16 46 274 54 13 '#444444' 'Regular')\n) }\n$s4 += @{ type = 'frame'; name = 'S4 next steps card'; x = 22; y = 394; width = 306; height = 104; props = @{ fill = '#FFFFFF'; stroke = '#B0B0B0'; strokeWeight = 1; cornerRadius = 4 }; children = @(\n    (Txt 'S4 next steps title' 'Next steps' 16 14 274 22 14 '#333333' 'Bold'),\n    (Txt 'S4 next steps body' 'Invite your team\\nCreate your first training session' 16 44 274 48 13 '#444444' 'Regular')\n) }\n\n$e1 = @{ type = 'frame'; name = 'E1 · Invalid password error window'; x = 500; y = 1140; width = 350; height = 230; props = @{ fill = '#FFFFFF'; stroke = '#D93025'; strokeWeight = 2; cornerRadius = 8 }; children = @(\n    (Txt 'E1 screen title' 'E1 · Invalid password' 20 20 310 30 19 '#222222' 'Bold'),\n    (Txt 'E1 error message' 'Password does not meet the requirements.' 20 72 310 42 14 '#222222' 'Regular'),\n    (Txt 'E1 requirements' 'Use at least 15 characters, 1 uppercase letter and 1 symbol.' 20 120 310 48 13 '#444444' 'Regular'),\n    (Button 'E1 try again button' 'Try again' 20 170 310 42)\n) }\n\n$children = @()\n$children += Txt 'Storyboard title' 'Story 1 v1 — First-time club owner login' 60 34 1680 38 27 '#222222' 'Bold'\n$children += Txt 'User story' 'As a club owner, I want to log in for the first time using a one-time link sent to my email inbox.' 60 82 1680 30 15 '#444444' 'Regular'\n$children += Phone 'S1 · Email inbox' 70 $s1\n$children += Phone 'S2 · First-time login' 500 $s2\n$children += Phone 'S3 · Sports Club details' 930 $s3\n$children += Phone 'S4 · Dashboard' 1360 $s4\n$children += @{ type = 'arrow'; name = 'S1 link button → S2'; x = 398; y = 734; width = 102; height = 1; props = @{ stroke = '#2F80ED'; strokeWeight = 3 } }\n$children += @{ type = 'arrow'; name = 'S2 continue button → S3'; x = 828; y = 734; width = 102; height = 1; props = @{ stroke = '#2F80ED'; strokeWeight = 3 } }\n$children += @{ type = 'arrow'; name = 'S3 confirm button → S4'; x = 1258; y = 734; width = 102; height = 1; props = @{ stroke = '#2F80ED'; strokeWeight = 3 } }\n$children += Note 'S1 comment — verified email entry' 70 'The email has already been verified. This one-time link arrives in the club owner’s inbox.'\n$children += Note 'S2 comment — password rules' 500 'Email is pre-filled. Require 15+ characters, one uppercase letter and one symbol.'\n$children += Note 'S3 comment — club data' 930 'Collect the required club identity and contact details before continuing.'\n$children += Note 'S4 comment — completion' 1360 'Confirming the club details opens the initial dashboard.'\n$children += $e1\n$children += Box 'E1 red error underline' 500 1380 350 3 '#D93025' '#D93025' 0 0\n$children += Txt 'E1 red error callout' 'ERROR STATE — validation fails; stay on the password step.' 500 1392 350 34 12 '#D93025' 'Bold'\n\n$root = @{ type = 'frame'; name = 'Story 1 v1'; x = 0; y = 0; width = 1800; height = 1450; props = @{ fill = '#FFFFFF'; stroke = '#D0D0D0'; strokeWeight = 1 }; children = $children; select = $false }\n$requests = @(\n    @{ jsonrpc = '2.0'; id = 1; method = 'initialize'; params = @{ protocolVersion = '2025-03-26'; capabilities = @{}; clientInfo = @{ name = 'story-1-v1-builder'; version = '1.0' } } },\n    @{ jsonrpc = '2.0'; method = 'notifications/initialized' },\n    @{ jsonrpc = '2.0'; id = 2; method = 'tools/call'; params = @{ name = 'create_node'; arguments = $root } },\n    @{ jsonrpc = '2.0'; id = 3; method = 'tools/call'; params = @{ name = 'save_file'; arguments = @{ path = $target } } }\n)\n$lines = $requests | ForEach-Object { ConvertTo-Json -InputObject $_ -Depth 100 -Compress }\n$lines | & $exe mcp --attach 7979\n"
}
```

Created file successfully: C:/Users/valen/AppData/Local/Temp/opencode/build_story1_v1_figcraft.ps1

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "& 'C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\build_story1_v1_figcraft.ps1'",
  "timeout": 120000
}
```

[31;1mParserError: [0mC:\Users\valen\AppData\Local\Temp\opencode\build_story1_v1_figcraft.ps1:125[0m
[31;1m[0m[36;1mLine |[0m
[31;1m[0m[36;1m[36;1m 125 | [0m . ; params = @{ name = 'save_file[36;1m'; arguments = @{ path = $target } } }[0m
[31;1m[0m[36;1m[36;1m[0m[36;1m[0m[36;1m     | [31;1m                                  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~[0m
[31;1m[0m[36;1m[36;1m[0m[36;1m[0m[36;1m[31;1m[31;1m[36;1m     | [31;1mThe string is missing the terminator: '.[0m

Exit code: 1

---

## Assistant

_Thinking:_



**Tool: read**

**Input:**
```json
{
  "path": "C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\build_story1_v1_figcraft.ps1",
  "offset": 105,
  "limit": 25
}
```

Read file C:\Users\valen\AppData\Local\Temp\opencode\build_story1_v1_figcraft.ps1, lines 105-128
105: $children += Phone 'S1 · Email inbox' 70 $s1
106: $children += Phone 'S2 · First-time login' 500 $s2
107: $children += Phone 'S3 · Sports Club details' 930 $s3
108: $children += Phone 'S4 · Dashboard' 1360 $s4
109: $children += @{ type = 'arrow'; name = 'S1 link button → S2'; x = 398; y = 734; width = 102; height = 1; props = @{ stroke = '#2F80ED'; strokeWeight = 3 } }
110: $children += @{ type = 'arrow'; name = 'S2 continue button → S3'; x = 828; y = 734; width = 102; height = 1; props = @{ stroke = '#2F80ED'; strokeWeight = 3 } }
111: $children += @{ type = 'arrow'; name = 'S3 confirm button → S4'; x = 1258; y = 734; width = 102; height = 1; props = @{ stroke = '#2F80ED'; strokeWeight = 3 } }
112: $children += Note 'S1 comment — verified email entry' 70 'The email has already been verified. This one-time link arrives in the club owner’s inbox.'
113: $children += Note 'S2 comment — password rules' 500 'Email is pre-filled. Require 15+ characters, one uppercase letter and one symbol.'
114: $children += Note 'S3 comment — club data' 930 'Collect the required club identity and contact details before continuing.'
115: $children += Note 'S4 comment — completion' 1360 'Confirming the club details opens the initial dashboard.'
116: $children += $e1
117: $children += Box 'E1 red error underline' 500 1380 350 3 '#D93025' '#D93025' 0 0
118: $children += Txt 'E1 red error callout' 'ERROR STATE — validation fails; stay on the password step.' 500 1392 350 34 12 '#D93025' 'Bold'
119: 
120: $root = @{ type = 'frame'; name = 'Story 1 v1'; x = 0; y = 0; width = 1800; height = 1450; props = @{ fill = '#FFFFFF'; stroke = '#D0D0D0'; strokeWeight = 1 }; children = $children; select = $false }
121: $requests = @(
122:     @{ jsonrpc = '2.0'; id = 1; method = 'initialize'; params = @{ protocolVersion = '2025-03-26'; capabilities = @{}; clientInfo = @{ name = 'story-1-v1-builder'; version = '1.0' } } },
123:     @{ jsonrpc = '2.0'; method = 'notifications/initialized' },
124:     @{ jsonrpc = '2.0'; id = 2; method = 'tools/call'; params = @{ name = 'create_node'; arguments = $root } },
125:     @{ jsonrpc = '2.0'; id = 3; method = 'tools/call'; params = @{ name = 'save_file'; arguments = @{ path = $target } } }
126: )
127: $lines = $requests | ForEach-Object { ConvertTo-Json -InputObject $_ -Depth 100 -Compress }
128: $lines | & $exe mcp --attach 7979

---

## Assistant

_Thinking:_



**Tool: edit**

**Input:**
```json
{
  "path": "C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\build_story1_v1_figcraft.ps1",
  "oldString": "$children += Note 'S1 comment — verified email entry' 70 'The email has already been verified. This one-time link arrives in the club owner’s inbox.'",
  "newString": "$children += Note 'S1 comment — verified email entry' 70 \"The email has already been verified. This one-time link arrives in the club owner's inbox.\""
}
```

Edited C:/Users/valen/AppData/Local/Temp/opencode/build_story1_v1_figcraft.ps1 (1 replacement)

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "& 'C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\build_story1_v1_figcraft.ps1'",
  "timeout": 120000
}
```

figcraft-cli: `mcp --attach` is deprecated and goes in a future release: plain `figcraft-cli mcp` finds the open FigCraft window while the ArtCraft Launcher lets agents use it
figcraft MCP server (attached to the FigCraft app at 127.0.0.1:7979) on stdio
{"id":1,"jsonrpc":"2.0","result":{"capabilities":{"prompts":{"listChanged":false},"resources":{"listChanged":false,"subscribe":false},"tools":{"listChanged":false}},"instructions":"FigCraft is an interface design tool: pages hold frames, groups, shapes, text, components and instances, with auto layout, styles, variables and prototyping. Coordinates are page units (1 unit = 1 px at 100% zoom), x right and y DOWN. create_node and set_properties take x/y RELATIVE TO THE PARENT (the page when there is no parent, so page coordinates); inspect_document reports both x/y relative to the parent frame (groups don't count) and absoluteBounds in page coordinates. Children of an auto-layout frame are positioned by the layout (set layout, gap, padding, mainAlign, crossAlign, sizingH/sizingV instead). Every menu item, panel action and shortcut is a command: find ids and params with list_commands (use a filter) and run them with run_command, or several as one undo step with batch. Commands act on `ids` when given, else on the selection; new layers become the selection. Colours are \"#RRGGBB\" or \"#RRGGBBAA\". Repeated UI (buttons, inputs, cards, list rows, tab bars, icons) is a component: build it once, make it one with component.create (or create_node type component), then place every other copy with instance.create {component, parent?, x?, y?} instead of duplicating layers, so every copy follows its main component. States and sizes are variants of one set: name the mains Property=value (State=Default, State=Hover) and run component.combineVariants on them; component.addVariant {id} adds one more. What changes from copy to copy is a component property: component.addProperty {id, name, type: text|boolean|instanceSwap, layer} on the component (on the set once its variants are combined, then component.bindProperty {layer, property} for each other variant's layer), and instance.setProperties {ids, properties} sets it on each copy. get_node shows whether a layer is an instance and of which main. Verify your work: inspect_document / get_node return the layer tree as JSON (check sizes, fills, layout, overrides), and screenshot returns a PNG of the page or of given layers to look at. undo/redo step through history. Comments: comment.list returns threads (text, anchor node id, frame, page, x/y, replies); fix open ones, reply with what changed, then resolve (a reply reopens a thread). To react to new feedback, call wait_for_changes {after, timeoutMs} and pass the returned cursor back. Design review: design.audit {scope} reports spacing, radii, type, colour, contrast, copy and naming findings with severities; design.fix repairs the fixable ones as one undo step; design.rules lists the rules and presets; design.configure {preset, grid, radii, brand, disabled} sets the file's design system, and design.assert {failOn, minScore} is a read-only CI gate. Resources: figcraft://document, figcraft://node/{id}, figcraft://command/{id}, figcraft://comments. A layer link the user copied (Copy link to selection, Cmd/Ctrl+L: figcraft://node/{id}) works wherever a layer id goes, and as that layer's resource. prompts/list has workflows, including fix_comments, design_review and implement_design (build the selected design in a codebase). Backend: attached to the FigCraft app at 127.0.0.1:7979.","protocolVersion":"2025-03-26","serverInfo":{"name":"figcraft","title":"FigCraft","version":"0.20.0"}}}
{"id":2,"jsonrpc":"2.0","result":{"content":[{"text":"{\"children\":[{\"id\":3},{\"id\":4},{\"children\":[{\"id\":6},{\"id\":7},{\"id\":8},{\"id\":9},{\"id\":10},{\"children\":[{\"id\":12},{\"id\":13},{\"id\":14}],\"id\":11},{\"children\":[{\"id\":16}],\"id\":15},{\"id\":17},{\"id\":18}],\"id\":5},{\"children\":[{\"id\":20},{\"id\":21},{\"id\":22},{\"id\":23},{\"id\":24},{\"id\":25},{\"id\":26},{\"id\":27},{\"id\":28},{\"id\":29},{\"id\":30},{\"id\":31},{\"children\":[{\"id\":33}],\"id\":32},{\"id\":34}],\"id\":19},{\"children\":[{\"id\":36},{\"id\":37},{\"id\":38},{\"id\":39},{\"id\":40},{\"id\":41},{\"id\":42},{\"id\":43},{\"id\":44},{\"id\":45},{\"id\":46},{\"id\":47},{\"id\":48},{\"id\":49},{\"id\":50},{\"id\":51},{\"id\":52},{\"children\":[{\"id\":54}],\"id\":53}],\"id\":35},{\"children\":[{\"id\":56},{\"id\":57},{\"id\":58},{\"id\":59},{\"id\":60},{\"id\":61},{\"children\":[{\"id\":63},{\"id\":64}],\"id\":62},{\"children\":[{\"id\":66},{\"id\":67}],\"id\":65}],\"id\":55},{\"id\":68},{\"id\":69},{\"id\":70},{\"children\":[{\"id\":72},{\"id\":73}],\"id\":71},{\"children\":[{\"id\":75},{\"id\":76}],\"id\":74},{\"children\":[{\"id\":78},{\"id\":79}],\"id\":77},{\"children\":[{\"id\":81},{\"id\":82}],\"id\":80},{\"children\":[{\"id\":84},{\"id\":85},{\"id\":86},{\"children\":[{\"id\":88}],\"id\":87}],\"id\":83},{\"id\":89},{\"id\":90}],\"id\":2,\"node\":{\"absoluteBounds\":{\"height\":1450.0,\"width\":1800.0,\"x\":0.0,\"y\":0.0},\"childCount\":16,\"clip\":true,\"fills\":[{\"color\":\"#FFFFFF\",\"type\":\"solid\"}],\"height\":1450.0,\"id\":2,\"name\":\"Story 1 v1\",\"strokeAlign\":\"inside\",\"strokeWeight\":1.0,\"strokes\":[{\"color\":\"#D0D0D0\",\"type\":\"solid\"}],\"type\":\"FRAME\",\"width\":1800.0,\"x\":0.0,\"y\":0.0}}","type":"text"}],"isError":false}}
{"id":3,"jsonrpc":"2.0","result":{"content":[{"text":"{\"bytes\":22432,\"path\":\"C:\\\\Programación\\\\DAM2\\\\Inteficies\\\\Surname_Name\\\\Story 1 v1.figcraft\"}","type":"text"}],"isError":false}}


---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "& 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe' render --help",
  "timeout": 120000
}
```

Render the whole page with its background as png, jpg or webp

Usage: figcraft-cli render [OPTIONS] --out <OUT.png> <FILE>

Arguments:
  <FILE>  The document to read

Options:
      --no-system-fonts              Lay text out with the fonts built into FigCraft only, for renders that match on every machine (FIGCRAFT_NO_SYSTEM_FONTS=1 does the same). Otherwise installed fonts are indexed the first time text is laid out, as in the app [env: FIGCRAFT_NO_SYSTEM_FONTS=]
  -o, --out <OUT.png>                The image to write
      --scale <N>                    Raster scale, in (0, 64]: 2 or 2x [default: 1]
      --page <NAME>                  The page to render (default the first non-divider page)
      --automation-read-root <DIR>   Confine file access: a folder that may be read (repeatable; it must exist)
      --automation-write-root <DIR>  Confine file access: a folder that may be read and written (repeatable; it must exist)
  -h, --help                         Print help
  -V, --version                      Print version


---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "& 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe' render 'C:\\Programación\\DAM2\\Inteficies\\Surname_Name\\Story 1 v1.figcraft' --out 'C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\story-1-v1-review.png'",
  "timeout": 120000
}
```

C:\Users\valen\AppData\Local\Temp\opencode\story-1-v1-review.png (1800×1450)


---

## Assistant

**Tool: read**

**Input:**
```json
{
  "path": "C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\story-1-v1-review.png"
}
```

Image read successfully
C:\Users\valen\AppData\Local\Temp\opencode\story-1-v1-review.png

---

## Assistant

_Thinking:_



_Thinking:_



**Tool: edit**

**Input:**
```json
{
  "path": "C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\build_story1_v1_figcraft.ps1",
  "oldString": "(Txt 'S4 overview body' 'Members     0\\nTraining sessions     0' 16 46 274 54 13 '#444444' 'Regular')",
  "newString": "(Txt 'S4 overview body' \"Members     0`nTraining sessions     0\" 16 46 274 54 13 '#444444' 'Regular')"
}
```

Edited C:/Users/valen/AppData/Local/Temp/opencode/build_story1_v1_figcraft.ps1 (1 replacement)

---

## Assistant

**Tool: edit**

**Input:**
```json
{
  "path": "C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\build_story1_v1_figcraft.ps1",
  "oldString": "(Txt 'S4 next steps body' 'Invite your team\\nCreate your first training session' 16 44 274 48 13 '#444444' 'Regular')",
  "newString": "(Txt 'S4 next steps body' \"Invite your team`nCreate your first training session\" 16 44 274 48 13 '#444444' 'Regular')"
}
```

Edited C:/Users/valen/AppData/Local/Temp/opencode/build_story1_v1_figcraft.ps1 (1 replacement)

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "$exe='C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe'; $set=@{ids=@(64,67);props=@{characters=\"Members     0`nTraining sessions     0\"}}; $set2=@{ids=@(66,67);props=@{characters=\"Invite your team`nCreate your first training session\"}}; $requests=@(@{jsonrpc='2.0';id=1;method='initialize';params=@{protocolVersion='2025-03-26';capabilities=@{};clientInfo=@{name='story-1-v1-fix';version='1'}}},@{jsonrpc='2.0';method='notifications/initialized'},@{jsonrpc='2.0';id=2;method='tools/call';params=@{name='set_properties';arguments=$set}},@{jsonrpc='2.0';id=3;method='tools/call';params=@{name='set_properties';arguments=$set2}},@{jsonrpc='2.0';id=4;method='tools/call';params=@{name='save_file';arguments=@{path='C:\\Programación\\DAM2\\Inteficies\\Surname_Name\\Story 1 v1.figcraft'}}}); $requests | ForEach-Object { ConvertTo-Json -InputObject $_ -Depth 100 -Compress } | & $exe mcp --attach 7979",
  "timeout": 120000
}
```

figcraft-cli: `mcp --attach` is deprecated and goes in a future release: plain `figcraft-cli mcp` finds the open FigCraft window while the ArtCraft Launcher lets agents use it
figcraft MCP server (attached to the FigCraft app at 127.0.0.1:7979) on stdio
{"id":1,"jsonrpc":"2.0","result":{"capabilities":{"prompts":{"listChanged":false},"resources":{"listChanged":false,"subscribe":false},"tools":{"listChanged":false}},"instructions":"FigCraft is an interface design tool: pages hold frames, groups, shapes, text, components and instances, with auto layout, styles, variables and prototyping. Coordinates are page units (1 unit = 1 px at 100% zoom), x right and y DOWN. create_node and set_properties take x/y RELATIVE TO THE PARENT (the page when there is no parent, so page coordinates); inspect_document reports both x/y relative to the parent frame (groups don't count) and absoluteBounds in page coordinates. Children of an auto-layout frame are positioned by the layout (set layout, gap, padding, mainAlign, crossAlign, sizingH/sizingV instead). Every menu item, panel action and shortcut is a command: find ids and params with list_commands (use a filter) and run them with run_command, or several as one undo step with batch. Commands act on `ids` when given, else on the selection; new layers become the selection. Colours are \"#RRGGBB\" or \"#RRGGBBAA\". Repeated UI (buttons, inputs, cards, list rows, tab bars, icons) is a component: build it once, make it one with component.create (or create_node type component), then place every other copy with instance.create {component, parent?, x?, y?} instead of duplicating layers, so every copy follows its main component. States and sizes are variants of one set: name the mains Property=value (State=Default, State=Hover) and run component.combineVariants on them; component.addVariant {id} adds one more. What changes from copy to copy is a component property: component.addProperty {id, name, type: text|boolean|instanceSwap, layer} on the component (on the set once its variants are combined, then component.bindProperty {layer, property} for each other variant's layer), and instance.setProperties {ids, properties} sets it on each copy. get_node shows whether a layer is an instance and of which main. Verify your work: inspect_document / get_node return the layer tree as JSON (check sizes, fills, layout, overrides), and screenshot returns a PNG of the page or of given layers to look at. undo/redo step through history. Comments: comment.list returns threads (text, anchor node id, frame, page, x/y, replies); fix open ones, reply with what changed, then resolve (a reply reopens a thread). To react to new feedback, call wait_for_changes {after, timeoutMs} and pass the returned cursor back. Design review: design.audit {scope} reports spacing, radii, type, colour, contrast, copy and naming findings with severities; design.fix repairs the fixable ones as one undo step; design.rules lists the rules and presets; design.configure {preset, grid, radii, brand, disabled} sets the file's design system, and design.assert {failOn, minScore} is a read-only CI gate. Resources: figcraft://document, figcraft://node/{id}, figcraft://command/{id}, figcraft://comments. A layer link the user copied (Copy link to selection, Cmd/Ctrl+L: figcraft://node/{id}) works wherever a layer id goes, and as that layer's resource. prompts/list has workflows, including fix_comments, design_review and implement_design (build the selected design in a codebase). Backend: attached to the FigCraft app at 127.0.0.1:7979.","protocolVersion":"2025-03-26","serverInfo":{"name":"figcraft","title":"FigCraft","version":"0.20.0"}}}
{"id":2,"jsonrpc":"2.0","result":{"content":[{"text":"{\"nodes\":[{\"absoluteBounds\":{\"height\":30.0,\"width\":274.0,\"x\":1398.0,\"y\":476.0},\"characters\":\"Members     0\\nTraining sessions     0\",\"constraints\":{\"horizontal\":\"left\",\"vertical\":\"top\"},\"fills\":[{\"color\":\"#444444\",\"type\":\"solid\"}],\"fontFamily\":\"Arial\",\"fontSize\":13.0,\"fontStyle\":\"Regular\",\"fontWeight\":400,\"height\":30.0,\"id\":64,\"letterSpacing\":\"0%\",\"lineHeight\":\"Auto\",\"name\":\"S4 overview body\",\"overrides\":[\"characters\"],\"sizing\":{\"horizontal\":\"fixed\",\"vertical\":\"hug\"},\"textAlign\":\"left\",\"textAutoResize\":\"height\",\"type\":\"TEXT\",\"width\":274.0,\"wordBreak\":\"normal\",\"x\":16.0,\"y\":46.0},{\"absoluteBounds\":{\"height\":30.0,\"width\":274.0,\"x\":1398.0,\"y\":608.0},\"characters\":\"Members     0\\nTraining sessions     0\",\"constraints\":{\"horizontal\":\"left\",\"vertical\":\"top\"},\"fills\":[{\"color\":\"#444444\",\"type\":\"solid\"}],\"fontFamily\":\"Arial\",\"fontSize\":13.0,\"fontStyle\":\"Regular\",\"fontWeight\":400,\"height\":30.0,\"id\":67,\"letterSpacing\":\"0%\",\"lineHeight\":\"Auto\",\"name\":\"S4 next steps body\",\"overrides\":[\"characters\"],\"sizing\":{\"horizontal\":\"fixed\",\"vertical\":\"hug\"},\"textAlign\":\"left\",\"textAutoResize\":\"height\",\"type\":\"TEXT\",\"width\":274.0,\"wordBreak\":\"normal\",\"x\":16.0,\"y\":44.0}],\"ok\":true}","type":"text"}],"isError":false}}
{"id":3,"jsonrpc":"2.0","result":{"content":[{"text":"{\"nodes\":[{\"absoluteBounds\":{\"height\":32.0,\"width\":274.0,\"x\":1398.0,\"y\":578.0},\"characters\":\"Invite your team\\nCreate your first training session\",\"constraints\":{\"horizontal\":\"left\",\"vertical\":\"top\"},\"fills\":[{\"color\":\"#333333\",\"type\":\"solid\"}],\"fontFamily\":\"Arial\",\"fontSize\":14.0,\"fontStyle\":\"Bold\",\"fontWeight\":700,\"height\":32.0,\"id\":66,\"letterSpacing\":\"0%\",\"lineHeight\":\"Auto\",\"name\":\"S4 next steps title\",\"overrides\":[\"characters\"],\"sizing\":{\"horizontal\":\"fixed\",\"vertical\":\"hug\"},\"textAlign\":\"left\",\"textAutoResize\":\"height\",\"type\":\"TEXT\",\"width\":274.0,\"wordBreak\":\"normal\",\"x\":16.0,\"y\":14.0},{\"absoluteBounds\":{\"height\":30.0,\"width\":274.0,\"x\":1398.0,\"y\":608.0},\"characters\":\"Invite your team\\nCreate your first training session\",\"constraints\":{\"horizontal\":\"left\",\"vertical\":\"top\"},\"fills\":[{\"color\":\"#444444\",\"type\":\"solid\"}],\"fontFamily\":\"Arial\",\"fontSize\":13.0,\"fontStyle\":\"Regular\",\"fontWeight\":400,\"height\":30.0,\"id\":67,\"letterSpacing\":\"0%\",\"lineHeight\":\"Auto\",\"name\":\"S4 next steps body\",\"overrides\":[\"characters\"],\"sizing\":{\"horizontal\":\"fixed\",\"vertical\":\"hug\"},\"textAlign\":\"left\",\"textAutoResize\":\"height\",\"type\":\"TEXT\",\"width\":274.0,\"wordBreak\":\"normal\",\"x\":16.0,\"y\":44.0}],\"ok\":true}","type":"text"}],"isError":false}}
{"id":4,"jsonrpc":"2.0","result":{"content":[{"text":"{\"bytes\":22703,\"path\":\"C:\\\\Programación\\\\DAM2\\\\Inteficies\\\\Surname_Name\\\\Story 1 v1.figcraft\"}","type":"text"}],"isError":false}}


---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "$exe='C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe'; $a=@{ids=@(66);props=@{characters='Next steps'}}; $b=@{ids=@(67);props=@{characters=\"Invite your team`nCreate your first training session\"}}; $requests=@(@{jsonrpc='2.0';id=1;method='initialize';params=@{protocolVersion='2025-03-26';capabilities=@{};clientInfo=@{name='story-1-v1-fix';version='1'}}},@{jsonrpc='2.0';method='notifications/initialized'},@{jsonrpc='2.0';id=2;method='tools/call';params=@{name='set_properties';arguments=$a}},@{jsonrpc='2.0';id=3;method='tools/call';params=@{name='set_properties';arguments=$b}},@{jsonrpc='2.0';id=4;method='tools/call';params=@{name='save_file';arguments=@{path='C:\\Programación\\DAM2\\Inteficies\\Surname_Name\\Story 1 v1.figcraft'}}}); $requests | ForEach-Object { ConvertTo-Json -InputObject $_ -Depth 100 -Compress } | & $exe mcp --attach 7979",
  "timeout": 120000
}
```

figcraft-cli: `mcp --attach` is deprecated and goes in a future release: plain `figcraft-cli mcp` finds the open FigCraft window while the ArtCraft Launcher lets agents use it
figcraft MCP server (attached to the FigCraft app at 127.0.0.1:7979) on stdio
{"id":1,"jsonrpc":"2.0","result":{"capabilities":{"prompts":{"listChanged":false},"resources":{"listChanged":false,"subscribe":false},"tools":{"listChanged":false}},"instructions":"FigCraft is an interface design tool: pages hold frames, groups, shapes, text, components and instances, with auto layout, styles, variables and prototyping. Coordinates are page units (1 unit = 1 px at 100% zoom), x right and y DOWN. create_node and set_properties take x/y RELATIVE TO THE PARENT (the page when there is no parent, so page coordinates); inspect_document reports both x/y relative to the parent frame (groups don't count) and absoluteBounds in page coordinates. Children of an auto-layout frame are positioned by the layout (set layout, gap, padding, mainAlign, crossAlign, sizingH/sizingV instead). Every menu item, panel action and shortcut is a command: find ids and params with list_commands (use a filter) and run them with run_command, or several as one undo step with batch. Commands act on `ids` when given, else on the selection; new layers become the selection. Colours are \"#RRGGBB\" or \"#RRGGBBAA\". Repeated UI (buttons, inputs, cards, list rows, tab bars, icons) is a component: build it once, make it one with component.create (or create_node type component), then place every other copy with instance.create {component, parent?, x?, y?} instead of duplicating layers, so every copy follows its main component. States and sizes are variants of one set: name the mains Property=value (State=Default, State=Hover) and run component.combineVariants on them; component.addVariant {id} adds one more. What changes from copy to copy is a component property: component.addProperty {id, name, type: text|boolean|instanceSwap, layer} on the component (on the set once its variants are combined, then component.bindProperty {layer, property} for each other variant's layer), and instance.setProperties {ids, properties} sets it on each copy. get_node shows whether a layer is an instance and of which main. Verify your work: inspect_document / get_node return the layer tree as JSON (check sizes, fills, layout, overrides), and screenshot returns a PNG of the page or of given layers to look at. undo/redo step through history. Comments: comment.list returns threads (text, anchor node id, frame, page, x/y, replies); fix open ones, reply with what changed, then resolve (a reply reopens a thread). To react to new feedback, call wait_for_changes {after, timeoutMs} and pass the returned cursor back. Design review: design.audit {scope} reports spacing, radii, type, colour, contrast, copy and naming findings with severities; design.fix repairs the fixable ones as one undo step; design.rules lists the rules and presets; design.configure {preset, grid, radii, brand, disabled} sets the file's design system, and design.assert {failOn, minScore} is a read-only CI gate. Resources: figcraft://document, figcraft://node/{id}, figcraft://command/{id}, figcraft://comments. A layer link the user copied (Copy link to selection, Cmd/Ctrl+L: figcraft://node/{id}) works wherever a layer id goes, and as that layer's resource. prompts/list has workflows, including fix_comments, design_review and implement_design (build the selected design in a codebase). Backend: attached to the FigCraft app at 127.0.0.1:7979.","protocolVersion":"2025-03-26","serverInfo":{"name":"figcraft","title":"FigCraft","version":"0.20.0"}}}
{"id":2,"jsonrpc":"2.0","result":{"content":[{"text":"{\"nodes\":[{\"absoluteBounds\":{\"height\":16.0,\"width\":274.0,\"x\":1398.0,\"y\":578.0},\"characters\":\"Next steps\",\"constraints\":{\"horizontal\":\"left\",\"vertical\":\"top\"},\"fills\":[{\"color\":\"#333333\",\"type\":\"solid\"}],\"fontFamily\":\"Arial\",\"fontSize\":14.0,\"fontStyle\":\"Bold\",\"fontWeight\":700,\"height\":16.0,\"id\":66,\"letterSpacing\":\"0%\",\"lineHeight\":\"Auto\",\"name\":\"S4 next steps title\",\"overrides\":[\"characters\"],\"sizing\":{\"horizontal\":\"fixed\",\"vertical\":\"hug\"},\"textAlign\":\"left\",\"textAutoResize\":\"height\",\"type\":\"TEXT\",\"width\":274.0,\"wordBreak\":\"normal\",\"x\":16.0,\"y\":14.0}],\"ok\":true}","type":"text"}],"isError":false}}
{"id":3,"jsonrpc":"2.0","result":{"content":[{"text":"{\"nodes\":[{\"absoluteBounds\":{\"height\":30.0,\"width\":274.0,\"x\":1398.0,\"y\":608.0},\"characters\":\"Invite your team\\nCreate your first training session\",\"constraints\":{\"horizontal\":\"left\",\"vertical\":\"top\"},\"fills\":[{\"color\":\"#444444\",\"type\":\"solid\"}],\"fontFamily\":\"Arial\",\"fontSize\":13.0,\"fontStyle\":\"Regular\",\"fontWeight\":400,\"height\":30.0,\"id\":67,\"letterSpacing\":\"0%\",\"lineHeight\":\"Auto\",\"name\":\"S4 next steps body\",\"overrides\":[\"characters\"],\"sizing\":{\"horizontal\":\"fixed\",\"vertical\":\"hug\"},\"textAlign\":\"left\",\"textAutoResize\":\"height\",\"type\":\"TEXT\",\"width\":274.0,\"wordBreak\":\"normal\",\"x\":16.0,\"y\":44.0}],\"ok\":true}","type":"text"}],"isError":false}}
{"id":4,"jsonrpc":"2.0","result":{"content":[{"text":"{\"bytes\":22473,\"path\":\"C:\\\\Programación\\\\DAM2\\\\Inteficies\\\\Surname_Name\\\\Story 1 v1.figcraft\"}","type":"text"}],"isError":false}}


---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "& 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe' render 'C:\\Programación\\DAM2\\Inteficies\\Surname_Name\\Story 1 v1.figcraft' --out 'C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\story-1-v1-review.png'",
  "timeout": 120000
}
```

C:\Users\valen\AppData\Local\Temp\opencode\story-1-v1-review.png (1800×1450)


---

## Assistant

**Tool: read**

**Input:**
```json
{
  "path": "C:\\Users\\valen\\AppData\\Local\\Temp\\opencode\\story-1-v1-review.png"
}
```

Image read successfully
C:\Users\valen\AppData\Local\Temp\opencode\story-1-v1-review.png

---

## Assistant

_Thinking:_



**Tool: shell**

**Input:**
```json
{
  "command": "& 'C:\\Users\\valen\\AppData\\Local\\Programs\\ArtCraft\\FigCraft\\figcraft-cli.exe' info 'C:\\Programación\\DAM2\\Inteficies\\Surname_Name\\Story 1 v1.figcraft'",
  "timeout": 120000
}
```

C:\Programación\DAM2\Inteficies\Surname_Name\Story 1 v1.figcraft — Story 1 v1 (90 nodes, 0 styles, 0 variables, 0 images)
page 1 "Page 1": 89 nodes, 1 top-level
  2 FRAME "Story 1 v1" 1800.0×1450.0


---

## Assistant

_Thinking:_



Creé y guardé el storyboard en FigCraft: **[Story 1 v1.figcraft](C:\Programación\DAM2\Inteficies\Surname_Name\Story%201%20v1.figcraft)**.

Incluye el flujo móvil en inglés: **email con el enlace de un solo uso → primer acceso con email pre-rellenado y contraseña → datos del Sports Club → dashboard inicial**. Añadí notas adhesivas fuera de las pantallas, flechas azules desde los botones, placeholders con una X y el estado de contraseña inválida con borde y llamada en rojo.

Corregí *“fist”* a *“first”* en el título de la user story.
