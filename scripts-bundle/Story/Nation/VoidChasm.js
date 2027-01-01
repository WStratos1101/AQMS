// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/VoidChasm.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");

var VoidChasm = globalThis.VoidChasm = class VoidChasm {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get VR() { return __singleton("VoidRefuge"); }
  set VR(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(9552)) {
      return;
    }
    this.VR.Storyline();
    this.Story.PreLoad(this);
    this.Story.KillQuest(9543, "voidchasm", "Paladin Ascendant");
    this.Story.KillQuest(9544, "voidchasm", "Nation Outrider");
    if (!this.Story.QuestProgression(9545)) {
      Core.EnsureAccept(9545);
      Core.GetMapItem(12619, 6, "voidchasm");
      Core.HuntMonster("voidchasm", "Paladin Ascendant", "Alberic Seal", 3);
      Core.EnsureComplete(9545);
    }
    this.Story.MapItemQuest(9546, "voidchasm", [12620, 12621]);
    if (!this.Story.QuestProgression(9547)) {
      Core.EnsureAccept(9547);
      Core.GetMapItem(12622, 1, "voidchasm");
      Core.HuntMonster("voidchasm", "Nation Outrider", "Outrider\u0027s Keepsake", 4);
      Core.EnsureComplete(9547);
    }
    this.Story.KillQuest(9548, "voidchasm", "Void Fang");
    if (!this.Story.QuestProgression(9549)) {
      Core.EnsureAccept(9549);
      Core.GetMapItems([[12623, 1], [12627, 1], [12628, 1]], "voidchasm");
      Core.HuntMonster("voidchasm", "The Hushed", "Phantom\u0027s Sigh", 5);
      Core.EnsureComplete(9549);
    }
    if (!this.Story.QuestProgression(9550)) {
      Core.EnsureAccept(9550);
      Core.GetMapItem(12624, 4, "voidchasm");
      Core.HuntMonster("voidchasm", "The Hushed", "Blank Contract", 3);
      Core.HuntMonster("voidchasm", "Void Fang", "Fiendish Sinew", 6);
      Core.EnsureComplete(9550);
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(9551)) {
      Core.EnsureAccept(9551);
      Core.GetMapItems([[12625, 1], [12626, 1]], "voidchasm");
      Core.HuntMonster("voidchasm", "Carnage", "Voided Blood Sample", 1);
      Core.EnsureComplete(9551);
    }
    this.Story.KillQuest(9552, "voidchasm", "Carcano");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidChasm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
