import {
  registerPlugin
} from "./chunk-L6YU2RW7.js";
import "./chunk-QHQP2P2Z.js";

// node_modules/@capacitor/action-sheet/dist/esm/definitions.js
var ActionSheetButtonStyle;
(function(ActionSheetButtonStyle2) {
  ActionSheetButtonStyle2["Default"] = "DEFAULT";
  ActionSheetButtonStyle2["Destructive"] = "DESTRUCTIVE";
  ActionSheetButtonStyle2["Cancel"] = "CANCEL";
})(ActionSheetButtonStyle || (ActionSheetButtonStyle = {}));
var ActionSheetOptionStyle = ActionSheetButtonStyle;

// node_modules/@capacitor/action-sheet/dist/esm/index.js
var ActionSheet = registerPlugin("ActionSheet", {
  web: () => import("./web-QE724UPP.js").then((m) => new m.ActionSheetWeb())
});
export {
  ActionSheet,
  ActionSheetButtonStyle,
  ActionSheetOptionStyle
};
//# sourceMappingURL=@capacitor_action-sheet.js.map
