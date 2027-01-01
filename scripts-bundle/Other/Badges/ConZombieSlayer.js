// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/ConZombieSlayer.cs
if (typeof Include === "function") Include("CoreStory.js");

var ConZombieSlayer = globalThis.ConZombieSlayer = class ConZombieSlayer {
  constructor() {
    this.badge = "ConZombie Slayer";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasAchievement(74)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.Logger(`Doing Artix quest for ${this.badge} badge`);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(3135, "vendorbooths", "Ravin\u0027 Skelly");
    if (!this.Story.QuestProgression(3136)) {
      Core.EnsureAccept(3136);
      Core.HuntMonster("battlecon", "Cosplay Zombie", "Con Survival Guide", false);
      Core.HuntMonster("battlecon", "Cosplay Zombie", "Water Bottle", false);
      Core.HuntMonster("battlecon", "Cosplay Zombie", "Hoopy Frood brand Towel", false);
      Core.HuntMonster("battlecon", "Cosplay Zombie", "Event Schedule", false);
      Core.HuntMonster("battlecon", "Cosplay Zombie", "Xtra-Strength Energy Potion", false);
      Core.HuntMonster("battlecon", "Cosplay Zombie", "Anti-Con Rot Sanitation Device", false);
      Core.EnsureComplete(3136);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(3137, "battlecon", "BrutalCorn");
    this.Story.MapItemQuest(3138, "battlecon", Core.FromTo(2129, 2138));
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(3141, "artistalley", "Ravin\u0027 Skelly");
    if (Core.IsMember) {
      this.Story.KillQuest(3143, "artistalley", "Battle Odor");
    }
    Core.EnsureAccept(3144);
    while ((!Bot.ShouldStop() && !Core.HasAchievement(74))) {
      if ((Bot.Map.Name() !== "battlecon")) {
        Core.Join("battlecon");
      }
      if ((Bot.Player.Cell() !== "a2")) {
        Core.Jump("a2", "left");
      }
      Bot.Combat.Attack("*");
      Core.Sleep();
    }
    Core.AbandonQuest(3144);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ConZombieSlayer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
