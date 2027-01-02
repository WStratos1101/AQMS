// Transpiled by AQMS Roslyn AST Transpiler from Story/TowerOfDoom.cs

var TowerOfDoom = globalThis.TowerOfDoom = class TowerOfDoom {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.TowerProgress();
    Core.SetOptions(false);
  }
  TowerProgress(Floor = 10) {
    if (!(Bot.Quests.Tree || []).some((x => (x.ID === (3474 + Floor))))) {
      Bot.Quests.Load(3475, 3476, 3477, 3478, 3479, 3480, 3481, 3482, 3483, 3484);
    }
    if (Core.isCompletedBefore((3474 + Floor))) {
      return;
    }
    if (((Floor !== 1) && !Core.isCompletedBefore((3474 + ((Floor - 1)))))) {
      this.TowerProgress((Floor - 1));
    }
    Bot.Quests.UpdateQuest((3474 + Floor));
    Core.Logger(`Tower of Doom ${Floor}`);
    Core.EquipClass(ClassType.Solo);
    Core.EnsureAccept((3474 + Floor));
    Core.Join(((Floor === 1) ? "towerofdoom" : `towerofdoom${Floor}`), "r10", "Left");
    let mob = ((Bot.Monsters.MapMonsters || []).find((m => (m.Cell === "r10"))) ?? null);
    Core.KillMonster(((Floor === 1) ? "towerofdoom" : `towerofdoom${Floor}`), "r10", "Left", mob.Name, `${mob.Name} Defeated`);
    Core.EnsureComplete((3474 + Floor));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TowerOfDoom();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
