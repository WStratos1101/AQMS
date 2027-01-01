// Transpiled by AQMS Roslyn AST Transpiler from Other/TheConquerorOfGlacera.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Other/Classes/FrostSpiritReaver.js");
if (typeof Include === "function") Include("Story/Glacera.js");

var TheConquerorOfGlacera = globalThis.TheConquerorOfGlacera = class TheConquerorOfGlacera {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get IWP() { return __singleton("GlaceraStory"); }
  set IWP(_v) {}
  get FSR() { return __singleton("FrostSpiritReaver"); }
  set FSR(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuest();
    Core.SetOptions(false);
  }
  DoQuest() {
    if (Core.CheckInventory(Core.QuestRewards(9492))) {
      return;
    }
    Core.HuntMonster("northstar", "Karok The Fallen", "Karok Companion", false);
    Core.EnsureAccept(9492);
    Core.AddDrop("Rime Token", "Glaceran Gem", "Ice Chunk", "Glaceran Attunement");
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("battlegroundd", "r2", "Left", "*", "Rime Token", 200, false);
    if (!Core.CheckInventory("Glaceran Gem", 500)) {
      this.IWP.IceWindPass();
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(5597, 5598);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Glaceran Gem", 500))) {
        while ((!Bot.ShouldStop() && (Bot.Map.Name() !== "icewindwar"))) {
          Core.Join("icewindwar");
          Core.Sleep();
        }
        while ((!Bot.ShouldStop() && (Bot.Player.Cell() !== "r2"))) {
          Core.Jump("r2");
          Core.Sleep();
        }
        for (const mob of __iter((Bot.Monsters.CurrentAvailableMonsters || []).filter((m => (m.Cell === "r2"))))) {
          Bot.Combat.Kill(mob.MapID);
          if (Core.CheckInventory("Glaceran Gem", 500)) {
            break;
          }
        }
      }
      Core.CancelRegisteredQuests();
      Bot.Wait.ForPickup("Glaceran Gem");
    }
    Core.KillMonster("northmountain", "r3", "Left", "*", "Ice Chunk", 600, false);
    this.FSR.GlaceranAttunement(10);
    Core.EquipClass(ClassType.Farm);
    Core.Unbank("Rime Token", "Glaceran Gem", "Ice Chunk", "Glaceran Attunement");
    Core.EnsureComplete(9492);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheConquerorOfGlacera();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
