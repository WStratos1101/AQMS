// Transpiled by AQMS Roslyn AST Transpiler from Story/LordsofChaos/ChoasFinaleBonus[Mem]/KillerCatacombs[Mem].cs
if (typeof Include === "function") Include("CoreStory.js");

var KillerCatacombs = globalThis.KillerCatacombs = class KillerCatacombs {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.KillerCatacombs_Line();
    Core.SetOptions(false);
  }
  KillerCatacombs_Line() {
    if (Core.isCompletedBefore(3679)) {
      return;
    }
    if (!Core.IsMember) {
      Core.Logger("You need to be a member for complete this questline.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3660, "killercatacombs", "Tomb Robber ");
    this.Story.KillQuest(3661, "killercatacombs", "Tomb Robber ");
    this.Story.KillQuest(3662, "killercatacombs", "Ravenous Maw");
    this.Story.KillQuest(3663, "killercatacombs", "Ravenous Maw");
    this.Story.MapItemQuest(3664, "killercatacombs", 2762, 8);
    this.Story.KillQuest(3665, "killercatacombs", "Sundered Darkblood ");
    this.Story.MapItemQuest(3666, "killercatacombs", 2761, 3);
    this.Story.KillQuest(3666, "killercatacombs", "Sundered Darkblood ");
    this.Story.KillQuest(3667, "killercatacombs", "Starved Maw ");
    this.Story.KillQuest(3668, "killercatacombs", "Sundered Darkblood ");
    this.Story.KillQuest(3669, "killercatacombs", "Ravenous Maw");
    if (!this.Story.QuestProgression(3670)) {
      Core.EnsureAccept(3670);
      Core.HuntMonster("killercatacombs", "Starved Maw ", "Starved Maw Defeated", 10);
      Core.HuntMonster("killercatacombs", "Ravenous Maw", "Ravenous Maw Defeated", 10);
      Core.EnsureComplete(3670);
    }
    this.Story.KillQuest(3671, "killercatacombs", "Living Armor ");
    this.Story.KillQuest(3672, "killercatacombs", "Living Armor ");
    if (!this.Story.QuestProgression(3673)) {
      Core.EnsureAccept(3673);
      Core.HuntMonster("killercatacombs", "Starved Maw ", "Starved Maw Defeated", 10);
      Core.HuntMonster("killercatacombs", "Ravenous Maw", "Ravenous Maw Defeated", 10);
      Core.HuntMonster("killercatacombs", "Living Armor ", "Living Armor Defeated", 10);
      Core.EnsureComplete(3673);
    }
    this.Story.KillQuest(3674, "killercatacombs", "Living Armor ");
    if (!this.Story.QuestProgression(3675)) {
      Core.EnsureAccept(3675);
      Core.HuntMonster("killercatacombs", "Ravenous Maw", "Ravenous Maw Defeated", 15);
      Core.HuntMonster("killercatacombs", "Starved Maw ", "Starved Maw Defeated", 15);
      Core.HuntMonster("killercatacombs", "Living Armor ", "Living Armor Defeated", 15);
      Core.EnsureComplete(3675);
    }
    this.Story.MapItemQuest(3676, "killercatacombs", 2763, 10);
    this.Story.KillQuest(3676, "killercatacombs", "Living Armor");
    if (!this.Story.QuestProgression(3677)) {
      Core.EnsureAccept(3677);
      Core.HuntMonster("killercatacombs", "Unstable Spirit Orb ", "Unstable Spirit Ousted", 10);
      Core.HuntMonster("killercatacombs", "Living Armor ", "Living Armor Defeated", 20);
      Core.HuntMonster("killercatacombs", "Sundered Darkblood ", "Sundered Darkblood Defeated", 10);
      Core.EnsureComplete(3677);
    }
    if (!this.Story.QuestProgression(3678)) {
      Core.EnsureAccept(3678);
      Core.HuntMonsterMapID("killercatacombs", 73, "Dracolich Slain");
      Core.EnsureComplete(3678);
    }
    if (!this.Story.QuestProgression(3679)) {
      Core.EnsureAccept(3679);
      Core.HuntMonsterMapID("killercatacombs", 74, "Dracolich Necromancer Ended");
      Core.EnsureComplete(3679);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KillerCatacombs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
