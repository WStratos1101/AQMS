// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/Dark&WitchySetAndCursedJesterSet.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var DarkWitchyAndCurstedJester = globalThis.DarkWitchyAndCurstedJester = class DarkWitchyAndCurstedJester {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get CoreMogloween() { return __singleton("CoreMogloween"); }
  set CoreMogloween(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let RewardOptions = Array.from(Core.EnsureLoad(8375).Rewards || []);
    Bot.Drops.Add(Array.from((Core.EnsureLoad(8375).Rewards || []).map((x => x.ID)) || []));
    this.CoreMogloween.NecroCarnival();
    for (const item of __iter(RewardOptions)) {
      if (!Core.CheckInventory(item.ID, false)) {
        Core.FarmingLogger(`${item.Name}`, 1);
        Core.EnsureAccept(8375);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("necrocarnival", "Mooch Treeant", "Cherry Lemonade", 10, false);
        Core.HuntMonster("necrocarnival", "Gummy Tapeworm", "Crunchy Fried Clusters", 5, false);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("necrocarnival", "Deva", "Felt Patch", false);
        Core.EnsureComplete(8375, item.ID);
        Bot.Wait.ForPickup(item.ID);
      } else {
        Core.Logger(`${item.Name} Found`);
      }
      Core.ToBank(item.Name);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkWitchyAndCurstedJester();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
