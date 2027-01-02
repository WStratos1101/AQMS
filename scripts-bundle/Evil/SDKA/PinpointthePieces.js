// Transpiled by AQMS Roslyn AST Transpiler from Evil/SDKA/PinpointthePieces.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("CoreStory.js");

var PinpointIDs = globalThis.PinpointIDs = { Dagger: 2181, Blade: 2182, Broadsword: 2183, Scythe: 2184, Mace: 2185, Bow: 2186 };
var PinpointthePieces_Any = globalThis.PinpointthePieces_Any = class PinpointthePieces_Any {
  constructor() {
    this.OptionStorage = "Pinpoint_the_Pieces";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Pinpoint();
    Core.SetOptions(false);
  }
  Pinpoint() {
    Core.EquipClass(ClassType.Farm);
    let questID = (((__c => __c == null ? null : __c.Get("questID"))(Bot.Config)) ?? PinpointIDs.Dagger);
    let QuestRewards = [];
    for (const reward of __iter(QuestRewards)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(reward.ID, reward.MaxStack))) {
        this.SDKA.PinpointthePieces(questID, [reward.Name], [reward.MaxStack]);
      }
    }
  }
};
PinpointthePieces_Any.PinpointIDs = PinpointIDs;
PinpointthePieces_Any.prototype.PinpointIDs = PinpointIDs;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PinpointthePieces_Any();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
