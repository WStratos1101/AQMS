// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/Story/25HolidayHotel.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");

var HolidayHotel = globalThis.HolidayHotel = class HolidayHotel {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Frost() { return __singleton("CoreFrostvale"); }
  set Frost(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Frost.HolidayHotel();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HolidayHotel();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
