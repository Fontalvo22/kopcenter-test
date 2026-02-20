"use client";

// Import Material 3 Web Components
// These must be imported client-side since they register custom elements in the browser
import "@material/web/button/filled-button.js";
import "@material/web/button/outlined-button.js";
import "@material/web/button/text-button.js";
import "@material/web/iconbutton/icon-button.js";
import "@material/web/textfield/outlined-text-field.js";
import "@material/web/icon/icon.js";
import "@material/web/dialog/dialog.js";
import "@material/web/progress/circular-progress.js";
import "@material/web/progress/linear-progress.js";
import "@material/web/chips/assist-chip.js";

export default function M3Imports() {
  // This component only exists to trigger the imports.
  // M3 web components register themselves globally when imported.
  return null;
}
