// Transpiled by AQMS Roslyn AST Transpiler from Other/ShadowDragonDefender.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Extra/HatchTheEgg.js");
if (typeof Include === "function") Include("Other/MysteriousEgg.js");

var GetSDD = globalThis.GetSDD = class GetSDD {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Egg() { return __singleton("HatchTheEgg"); }
  set Egg(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.ShadowDragonDefender();
    Core.SetOptions(false);
  }
  ShadowDragonDefender() {
    if (Core.CheckInventory("Shadow Dragon Defender")) {
      return;
    }
    this.Egg.Hatch();
    Core.BuyItem("mysteriousegg", 1728, "Shadow Dragon Defender");
    Core.ToBank("Manticore Cub Pet");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GetSDD();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
