// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/CaseStorage.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CaseStorage = globalThis.CaseStorage = class CaseStorage {
  constructor() {
    this.Cases = ({});
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.RunCore();
  }
  TryGetCase(itemName, logic) {
    return this.Cases.TryGetValue(itemName, logic);
  }
  GetCaseWithValues(itemName, reqName, quant, map, monster, drop) {
    let logic = null;
    if ((!this.TryGetCase(itemName, null) || (!(logic) || String(logic).trim().length === 0))) {
      return "";
    }
    return String(String(String(String(String(logic || "").replaceAll("{reqName}", reqName) || "").replaceAll("{quant}", String(quant)) || "").replaceAll("{map}", map) || "").replaceAll("{monster}", monster) || "").replaceAll("{drop}", drop);
  }
};
CaseStorage.TryGetCase = (...__a) => __singleton("CaseStorage").TryGetCase(...__a);
CaseStorage.GetCaseWithValues = (...__a) => __singleton("CaseStorage").GetCaseWithValues(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CaseStorage();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
