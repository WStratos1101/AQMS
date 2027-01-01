// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/CoreDageBirthday.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreDageBirthday = globalThis.CoreDageBirthday = class CoreDageBirthday {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    Core.RunCore();
    Core.SetOptions(false);
  }
  DoAll() {
    if (!Core.isSeasonalMapActive("darkbirthday")) {
      return;
    }
    this.DarkPath();
    this.FutureLegion();
    this.Undervoid();
    this.LegionBarracks();
    this.CocytusBarracks();
    this.LegionTournament();
    this.Phlegethonarena();
    this.Reapfinals();
    Core.Logger("All Dage Birthday quests have been completed.");
  }
  DarkPath() {
    if (Core.isCompletedBefore(6234)) {
      return;
    }
    if (!Core.isSeasonalMapActive("darkpath")) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6220, "darkpath", "Dark Makai");
    this.Story.MapItemQuest(6221, "darkpath", 5663, 5);
    this.Story.KillQuest(6221, "darkpath", "Void Elemental");
    this.Story.MapItemQuest(6222, "darkpath", 5664);
    if (!this.Story.QuestProgression(6223)) {
      Core.EnsureAccept(6223);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(43068, 10))) {
        Core.KillMonster("darkpath", "r7", "Left", "Void Makai", false);
      }
      Core.EnsureComplete(6223);
    }
    this.Story.KillQuest(6224, "darkpath", "Void Elemental");
    this.Story.MapItemQuest(6225, "darkpath", 5665);
    if (!this.Story.QuestProgression(6226)) {
      Core.EnsureAccept(6226);
      Core.KillMonster("darkpath", "r7", "Left", "Void Makai", "Void Makai Slain", 10);
      Core.KillMonster("darkpath", "r8a", "Left", "Void Wyrm", "Key to the Vault");
      this.Story.MapItemQuest(6226, "darkpath", 5666);
      Bot.Wait.ForQuestComplete(6226);
      Bot.Wait.ForTrue((() => (String(Bot.Player.Cell() || "").toLowerCase() || []).includes("cut")), 20);
      Core.JumpWait();
    }
    this.Story.KillQuest(6227, "darkpath", "Wandering Soul");
    this.Story.MapItemQuest(6228, "darkpath", 5667);
    this.Story.KillQuest(6229, "darkpath", "Void Makai");
    this.Story.MapItemQuest(6230, "darkpath", 5668, 5);
    this.Story.KillQuest(6230, "darkpath", ["Void Makai", "Void Elemental"]);
    this.Story.MapItemQuest(6231, "darkpath", 5669);
    this.Story.MapItemQuest(6233, "voidvault", 5673);
    this.Story.KillQuest(6233, "voidvault", "Void Knight");
    this.Story.KillQuest(6234, "voidvault", "Zeph\u0027gorog");
  }
  FutureLegion() {
    if (Core.isCompletedBefore(5736)) {
      return;
    }
    if (!Core.isSeasonalMapActive("futurelegion")) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5724, "futurelegion", [5162, 5163, 5164]);
    this.Story.KillQuest(5724, "futurelegion", "UW3017 Gunner");
    this.Story.KillQuest(5725, "futurelegion", "UW3017 Gunner");
    this.Story.MapItemQuest(5726, "futurelegion", 5165);
    this.Story.KillQuest(5726, "futurelegion", "Commander Agravh");
    this.Story.MapItemQuest(5727, "futurelegion", 5166);
    this.Story.KillQuest(5727, "futurelegion", "Commander Uslaw");
    this.Story.MapItemQuest(5728, "futurelegion", 5167);
    this.Story.MapItemQuest(5729, "futurelegion", 5168);
    this.Story.KillQuest(5729, "futurelegion", "UW3017 Blaster");
    this.Story.KillQuest(5730, "futurelegion", "Commander Ozar");
    this.Story.KillQuest(5731, "futurelegion", "Commander Pavon");
    this.Story.MapItemQuest(5732, "futurelegion", 5169);
    this.Story.MapItemQuest(5733, "futurelegion", 5170, 7);
    this.Story.KillQuest(5733, "futurelegion", "SF3017 Gunner");
    this.Story.KillQuest(5734, "futurelegion", ["SF3017 Gunner", "SF3017 Blade"]);
    this.Story.MapItemQuest(5735, "futurelegion", 5171);
    this.Story.KillQuest(5736, "futurelegion", "Legionator");
  }
  Undervoid() {
    if (Core.isCompletedBefore(3406)) {
      return;
    }
    if (!Core.isSeasonalMapActive("undervoid")) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Hollowborn Soul Stealer");
    this.Story.KillQuest(3399, "underworld", "Dark Makai");
    this.Story.KillQuest(3400, "alliance", "Good Soldier");
    this.Story.KillQuest(3401, "alliance", "Chaorrupted Evil Soldier");
    this.Story.KillQuest(3402, "underworld", "Legion Fenrir");
    this.Story.KillQuest(3403, "undervoid", "Conquest");
    this.Story.KillQuest(3404, "undervoid", "War");
    this.Story.KillQuest(3405, "undervoid", "Famine");
    this.Story.KillQuest(3406, "undervoid", "Death");
  }
  LegionBarracks() {
    if (Core.isCompletedBefore(9619)) {
      return;
    }
    if (!Core.isSeasonalMapActive("legionbarracks")) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(9611, "legionbarracks", "Legion Evocator");
    this.Story.MapItemQuest(9612, "legionbarracks", 12774, 3);
    this.Story.KillQuest(9608, "legionbarracks", "Legion Knight");
    this.Story.KillQuest(9613, "legionbarracks", "Sullied Master");
    this.Story.KillQuest(9614, "legionbarracks", "Off-Duty Minos");
    this.Story.KillQuest(9615, "legionbarracks", "Enlightened Master");
    this.Story.MapItemQuest(9616, "legionbarracks", 12775);
    this.Story.KillQuest(9616, "legionbarracks", "Overdriven paladin");
    this.Story.KillQuest(9617, "legionbarracks", ["Legion Evocator", "Legion Knight"]);
    this.Story.MapItemQuest(9618, "legionbarracks", [12776, 12777]);
    if (!Core.isCompletedBefore(9619)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9619, "legionbarracks", "Paladin Arondight");
    }
  }
  CocytusBarracks() {
    if (Core.isCompletedBefore(9632)) {
      return;
    }
    if (!Core.isSeasonalMapActive("cocytusbarracks")) {
      return;
    }
    this.LegionBarracks();
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(9623, "cocytusbarracks", ["Legion Evocator", "Legion Knight"]);
    this.Story.MapItemQuest(9624, "cocytusbarracks", 12798, 6);
    this.Story.KillQuest(9625, "cocytusbarracks", "Overdriven Evocator");
    this.Story.KillQuest(9626, "cocytusbarracks", "Overdriven Knight");
    this.Story.MapItemQuest(9627, "cocytusbarracks", 12799);
    this.Story.KillQuest(9627, "cocytusbarracks", "Overdriven Paladin");
    this.Story.MapItemQuest(9628, "cocytusbarracks", 12800);
    this.Story.KillQuest(9628, "cocytusbarracks", ["Legion Evocator", "Legion Knight"]);
    this.Story.KillQuest(9629, "cocytusbarracks", ["Overdriven Knight", "Overdriven Evocator"]);
    this.Story.KillQuest(9630, "cocytusbarracks", "Mourner");
    this.Story.KillQuest(9631, "cocytusbarracks", "Cerberus Pup");
    if (!Core.isCompletedBefore(9632)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9632, "cocytusbarracks", "Maleagant");
    }
  }
  LegionTournament() {
    if ((Core.isCompletedBefore(10634) || !Core.isSeasonalMapActive("legiontournament"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Underworld Wolf", "Legion Gladiator", "Legion Willbreaker", "Legion Ritualist", "Deathwing", "The WarForge"];
    if (!this.Story.QuestProgression(10625)) {
      Core.HuntMonsterQuest(10625, ["legiontournament", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10626)) {
      Core.HuntMonsterQuest(10626, ["legiontournament", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10627)) {
      Core.EnsureAccept(10627);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("legiontournament", "Underworld Wolf", "Wolf Head", 5);
      Core.HuntMonster("legiontournament", "Legion Gladiator", "Gladiator Head", 10);
      Core.EnsureComplete(10627);
    }
    if (!this.Story.QuestProgression(10628)) {
      if (!this.Story.QuestProgression(10628)) {
        Core.EnsureAccept(10628);
        Core.GetMapItem(15584, 1, "legiontournament");
        Core.HuntMonster("legiontournament", "Legion Willbreaker", "Willbreaker\u0027s Gyve", 12);
        Core.EnsureComplete(10628);
      }
    }
    if (!this.Story.QuestProgression(10629)) {
      if (!this.Story.QuestProgression(10629)) {
        Core.EnsureAccept(10629);
        Core.GetMapItem(15585, 1, "legiontournament");
        Core.HuntMonster("legiontournament", "Legion Ritualist", "Ritualist\u0027s Barley Seed", 250);
        Core.EnsureComplete(10629);
      }
    }
    if (!this.Story.QuestProgression(10630)) {
      this.Story.MapItemQuest(10630, "legiontournament", 15586, 6);
    }
    if (!this.Story.QuestProgression(10631)) {
      Core.EquipClass(ClassType.Solo);
      if (!this.Story.QuestProgression(10631)) {
        Core.EnsureAccept(10631);
        Core.GetMapItem(15587, 1, "legiontournament");
        Core.HuntMonster("legiontournament", "Deathwing", "Deathwing Feather", 120);
        Core.EnsureComplete(10631);
      }
    }
    if (!this.Story.QuestProgression(10632)) {
      this.Story.MapItemQuest(10632, "legiontournament", 15588);
      this.Story.MapItemQuest(10632, "legiontournament", 15589);
    }
    if (!this.Story.QuestProgression(10633)) {
      Core.EnsureAccept(10633);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("legiontournament", "Legion Ritualist", "Famine\u0027s Gold", 12);
      Core.HuntMonster("legiontournament", "Deathwing", "Death\u0027s Pulse", 6);
      Core.EnsureComplete(10633);
    }
    if (!this.Story.QuestProgression(10634)) {
      Core.HuntMonsterQuest(10634, ["legiontournament", UseableMonsters[5], ClassType.Solo]);
    }
  }
  Phlegethonarena() {
    if ((Core.isCompletedBefore(10646) || !Core.isSeasonalMapActive("PhlegethonArena"))) {
      return;
    }
    this.LegionTournament();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Cerberus pup", "Legion Willbreaker", "Underworld Wolf", "Abyssal Underbeast", "Legion Guard", "Deathwings", "Underworld Wolf Warrior", "Devourer of Souls", "Rayce ", "Warped Revenant", "Horseman of Death"];
    if (!this.Story.QuestProgression(10637)) {
      Core.HuntMonsterQuest(10637, ["Phlegethonarena", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10638)) {
      Core.HuntMonsterQuest(10638, ["Phlegethonarena", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10639)) {
      this.Story.MapItemQuest(10639, "Phlegethonarena", 15610);
      Core.HuntMonsterQuest(10639, ["Phlegethonarena", UseableMonsters[1], ClassType.Farm], ["Phlegethonarena", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10640)) {
      Core.HuntMonsterQuest(10640, ["Phlegethonarena", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10641)) {
      Core.HuntMonsterQuest(10641, ["Phlegethonarena", UseableMonsters[6], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10642)) {
      this.Story.MapItemQuest(10642, "Phlegethonarena", 15611);
      Core.HuntMonsterQuest(10642, ["Phlegethonarena", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10643)) {
      Core.Logger("hey so appearntly this dude hits like a truck without the pot.. so use something like YNR for your dodge class in CBO");
      Core.HuntMonsterQuest(10643, ["Phlegethonarena", UseableMonsters[7], ClassType.Dodge]);
    }
    if (!this.Story.QuestProgression(10644)) {
      Core.HuntMonsterQuest(10644, ["Phlegethonarena", UseableMonsters[8], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10645)) {
      Core.EnsureAccept(10645);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("phlegethonarena", "Deathwings", "Deathwing Mask", 9);
      Core.HuntMonster("phlegethonarena", "Legion Guard", "Guard\u0027s Bribe", 6);
      Core.EnsureComplete(10645);
    }
    if (!this.Story.QuestProgression(10646)) {
      Core.HuntMonsterQuest(10646, ["Phlegethonarena", UseableMonsters[10], ClassType.Solo]);
    }
  }
  Reapfinals() {
    this.Phlegethonarena();
    if ((Core.isCompletedBefore(10663) || !Core.isSeasonalMapActive("ReapFinals"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Legion Gladiator", "Legion Knight", "Legion Willbreaker", "Deathwings", "Vulcar", "Seneschal", "Legion Ritualist", "Ritualist Leader", "The Crimson Rider", "Rhadamanthys", "Aeacus", "Minos", "Deimos", "Laken Clone 1.7", "Laken Clone 2.3", "The Black Rider", "General Vaughn"];
    if (!this.Story.QuestProgression(10654)) {
      Core.HuntMonsterQuest(10654, ["reapfinals", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10655)) {
      Core.HuntMonsterQuest(10655, ["reapfinals", UseableMonsters[5], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10656)) {
      Core.EnsureAccept(10656);
      this.Story.MapItemQuest(10656, "reapfinals", 15638);
      if ((Bot.Map.Name() !== "reapfinals")) {
        Core.Join("reapfinals");
      }
      if (((Bot.Player?.Cell) !== "Arena3")) {
        Core.Jump("Arena3");
      }
      let CultLeader = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 30))));
      while (((!Bot.ShouldStop() && (CultLeader != null)) && (CultLeader.State === 2))) {
        Core.KillMonster("reapfinals", "arena3", "Bottom", "Legion Ritualist");
        (CultLeader = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 30)))));
        if (((CultLeader != null) && (CultLeader.State !== 2))) {
          Core.KillMonster("reapfinals", "arena3", "Bottom", "Ritualist Leader");
          if (Bot.TempInv.Contains("Ritualist\u0027s Candle")) {
            Core.JumpWait();
            break;
          } else {
            /* [skipped: GotoStatement] */
          }
        }
      }
      Core.EnsureComplete(10656);
    }
    if (!this.Story.QuestProgression(10657)) {
      Core.HuntMonsterQuest(10657, ["reapfinals", UseableMonsters[8], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10658)) {
      Core.EnsureAccept(10658);
      Core.EquipClass(ClassType.Solo);
      if ((Bot.Map.Name() !== "reapfinals")) {
        Core.Join("reapfinals");
      }
      if (((Bot.Player?.Cell) !== "Arena5")) {
        Core.Jump("Arena5");
      }
      let Rhadamanthys = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 35))));
      let Minos = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 37))));
      let Aeacus = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 36))));
      while (!Bot.ShouldStop()) {
        if ((Bot.Map.Name() !== "reapfinals")) {
          Core.Join("reapfinals");
        }
        if (((Bot.Player?.Cell) !== "Arena5")) {
          Core.Jump("Arena5");
        }
        (Rhadamanthys = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 35)))));
        (Minos = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 37)))));
        (Aeacus = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 36)))));
        if (((Rhadamanthys != null) && Rhadamanthys.Alive)) {
          Bot.Combat.Attack("Rhadamanthys");
        } else {
          if (((Minos != null) && Minos.Alive)) {
            Bot.Combat.Attack("Minos");
          } else {
            Bot.Combat.Attack("Aeacus");
          }
        }
        Bot.Sleep(500);
        if (((Bot.TempInv.Contains("Minos Defeated") && Bot.TempInv.Contains("Rhadamanthys Defeated")) && Bot.TempInv.Contains("Aeacus Defeated"))) {
          Core.JumpWait();
          break;
        }
      }
      Core.EnsureComplete(10658);
    }
    if (!this.Story.QuestProgression(10659)) {
      Core.HuntMonsterQuest(10659, ["reapfinals", UseableMonsters[12], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10660)) {
      Core.EnsureAccept(10660);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("reapfinals", "Laken Clone 2.3", "Laken Clone 2.3 Defeated");
      Core.HuntMonster("reapfinals", "Laken Clone 1.7", "Laken Clone 1.7 Defeated");
      Core.EnsureComplete(10660);
    }
    if (!this.Story.QuestProgression(10661)) {
      this.Story.MapItemQuest(10661, "reapfinals", 15639, 2);
      this.Story.MapItemQuest(10661, "reapfinals", 15640);
    }
    if (!this.Story.QuestProgression(10662)) {
      this.Story.MapItemQuest(10662, "reapfinals", 15641, 8);
      Core.HuntMonsterQuest(10662, ["reapfinals", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10663)) {
      Core.HuntMonsterQuest(10663, ["reapfinals", UseableMonsters[16], ((!(Core.BossClass) || String(Core.BossClass).trim().length === 0) ? ClassType.Solo : ClassType.Boss)]);
      Core.EnsureAccept(10658);
      Core.EquipClass(ClassType.Solo);
      if ((Bot.Map.Name() !== "reapfinals")) {
        Core.Join("reapfinals");
      }
      if (((Bot.Player?.Cell) !== "Arena8")) {
        Core.Jump("Arena8", "Bottom");
      }
      let TheBlackRider = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 41))));
      let GeneralVaughn = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 42))));
      while (!Bot.ShouldStop()) {
        if ((Bot.Map.Name() !== "reapfinals")) {
          Core.Join("reapfinals");
        }
        if (((Bot.Player?.Cell) !== "Arena5")) {
          Core.Jump("Arena5");
        }
        (TheBlackRider = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 41)))));
        (GeneralVaughn = Bot.Monsters.CurrentAvailableMonsters.Find((x => ((x != null) && (x.MapID === 42)))));
        if (((GeneralVaughn != null) && GeneralVaughn.Alive)) {
          Bot.Combat.Attack(42);
        } else {
          Bot.Combat.Attack(41);
        }
        Bot.Sleep(500);
        if (Bot.TempInv.Contains(100145)) {
          Core.JumpWait();
          break;
        }
      }
      Core.EnsureComplete(10658);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreDageBirthday();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
