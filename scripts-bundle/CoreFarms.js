// Transpiled by AQMS Roslyn AST Transpiler from CoreFarms.cs

var AlchemyTraits = globalThis.AlchemyTraits = { Dam: 0, APw: 1, Luc: 2, Int: 3, SPw: 4, hOu: 5, hRe: 6, mRe: 7, End: 8, Eva: 9, Str: 10, Cri: 11, Dex: 12, Wis: 13, Hea: 14 };
var BoostIDs = globalThis.BoostIDs = { DailyXP60: 19189, XP20: 22448, XP60: 27552, DoomClass60: 19761, Class20: 22447, Class60: 27555, DoomREP60: 19762, REP20: 22449, REP60: 27553, DoomGold60: 19763, Gold20: 22450, Gold60: 27554 };
var AlchemyRunes = globalThis.AlchemyRunes = { Dragon: 0, Jera: 1, Uruz: 2, Fehu: 3, Gebo: 4 };
var MemberShipsIDS = globalThis.MemberShipsIDS = { Dwarfhold: 1317, Good: 1318, Evil: 1319, Yokai: 1320, Vampire: 1321, Lycan: 1322, Mythsong: 1323, Arcangrove: 1324, Sandsea: 1325, Skyguard: 1326, DoomWood: 1327, Troll: 1328, Horc: 1329, Etherstorm: 4340, ChronoSpan: 4341, Thunderforge: 4342, Swordhaven: 4343, Chaos: 4344, Northpointe: 4345, Embersea: 4346, Ravenloss: 4347 };
var CoreFarms = globalThis.CoreFarms = class CoreFarms {
  constructor() {
    this._alchemyCraftStarted = false;
    this._alchemyCraftCompleted = false;
    this._alchemyCraftFailed = false;
    this._alchemyLock = ({});
    this.AcceptablePvPAmulets = ["Mithril PvP Amulet \u002B15000", "Diamond PvP Amulet \u002B5500", "Platinum PvP Amulet \u002B5000"];
    this.MaxFactionRep = 302500;
    this.RepThresholds = [[1, 0], [2, 900], [3, 3600], [4, 10000], [5, 22500], [6, 44100], [7, 78400], [8, 129600], [9, 202500], [10, 302500]];
    this.canSoloInPvP = true;
    this.doGoldBoost = false;
    this.doClassBoost = false;
    this.doRepBoost = false;
    this.doExpBoost = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.RunCore();
  }
  ToggleBoost(type, enabled = true) {
    let _doGoldBoost = null;
    let _doClassBoost = null;
    let _doRepBoost = null;
    let _doExpBoost = null;
    if (enabled) {
      switch (type) {
        case BoostType.Gold:
          if ((((!Core.CBOBool("doGoldBoost", null) || !_doGoldBoost) || Bot.Boosts.UseGoldBoost) || (Bot.Player.Gold() >= 100000000))) {
            return;
          }
          Bot.Boosts.SetGoldBoostID();
          (Bot.Boosts.UseGoldBoost = true);
          Core.Logger("\uD83D\uDCB0 Gold boost activated!");
          break;
        case BoostType.Class:
          if ((((!Core.CBOBool("doClassBoost", null) || !_doClassBoost) || Bot.Boosts.UseClassBoost) || (Core.CheckClassRank(true) === 10))) {
            return;
          }
          Bot.Boosts.SetClassBoostID();
          (Bot.Boosts.UseClassBoost = true);
          Core.Logger("\uD83D\uDEE1\uFE0F Class boost activated!");
          break;
        case BoostType.Reputation:
          if (((!Core.CBOBool("doRepBoost", null) || !_doRepBoost) || Bot.Boosts.UseReputationBoost)) {
            return;
          }
          Bot.Boosts.SetReputationBoostID();
          (Bot.Boosts.UseReputationBoost = true);
          Core.Logger("\uD83C\uDFF0 Reputation boost activated!");
          break;
        case BoostType.Experience:
          if ((((!Core.CBOBool("doExpBoost", null) || !_doExpBoost) || Bot.Boosts.UseExperienceBoost) || (Bot.Player.Level() >= 100))) {
            return;
          }
          Bot.Boosts.SetExperienceBoostID();
          (Bot.Boosts.UseExperienceBoost = true);
          Core.Logger("\uD83D\uDCDA Experience boost activated!");
          break;
      }
      Bot.Boosts.Start();
    } else {
      switch (type) {
        case BoostType.Gold:
          (Bot.Boosts.UseGoldBoost = false);
          Core.Logger("\uD83D\uDCB0 Gold boost deactivated.");
          break;
        case BoostType.Class:
          (Bot.Boosts.UseClassBoost = false);
          Core.Logger("\uD83D\uDEE1\uFE0F Class boost deactivated.");
          break;
        case BoostType.Reputation:
          (Bot.Boosts.UseReputationBoost = false);
          Core.Logger("\uD83C\uDFF0 Reputation boost deactivated.");
          break;
        case BoostType.Experience:
          (Bot.Boosts.UseExperienceBoost = false);
          Core.Logger("\uD83D\uDCDA Experience boost deactivated.");
          break;
      }
      if ((((!Bot.Boosts.UseGoldBoost && !Bot.Boosts.UseClassBoost) && !Bot.Boosts.UseReputationBoost) && !Bot.Boosts.UseExperienceBoost)) {
        Bot.Boosts.Stop();
        Core.Logger("\uD83D\uDED1 All boosts stopped.");
      }
    }
  }
  Gold(quant = 100000000) {
    if ((Bot.Player.Gold() >= quant)) {
      return;
    }
    this.ToggleBoost(BoostType.Gold);
    this.HonorHall(quant);
    this.BattleGroundE(quant);
    this.BerserkerBunny(quant);
    this.ToggleBoost(BoostType.Gold, false);
  }
  HonorHall(goldQuant = 100000000) {
    if (((!Core.IsMember || (Bot.Player.Level() < 61)) || (Bot.Player.Gold() >= goldQuant))) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "honorhall");
    Core.Logger(`Farming ${goldQuant} gold using HonorHall Method`);
    Core.RegisterQuests(3992, 3993);
    while ((!Bot.ShouldStop() && (Bot.Player.Gold() < goldQuant))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("honorhall", "r1", "Center", "Ice Demon");
    }
    Core.CancelRegisteredQuests();
    Core.SavedState(false);
  }
  BattleGroundE(goldQuant = 100000000) {
    if (((Bot.Player.Level() < 61) || (Bot.Player.Gold() >= goldQuant))) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "battlegrounde");
    Core.Logger(`Farming ${goldQuant} gold using BattleGroundE Method`);
    Core.RegisterQuests(3991, 3992);
    while ((!Bot.ShouldStop() && (Bot.Player.Gold() < goldQuant))) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if ((Bot.Map.Name() !== "battlegrounde")) {
        Core.Join("battlegrounde", Core.PrivateRooms);
      }
      if ((Bot.Player.Cell() !== "r2")) {
        Core.Jump("r2", "center");
      }
      Core.CanWeAggro();
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack("*");
      }
      Core.Sleep();
    }
    Core.CancelRegisteredQuests();
    Core.SavedState(false);
  }
  BerserkerBunny(goldQuant = 100000000, sell = true) {
    if ((Bot.Player.Gold() >= goldQuant)) {
      return;
    }
    Core.AddDrop("Berserker Bunny");
    Core.EquipClass(ClassType.Solo);
    Core.Logger(`${Bot.Player.Gold()}/${goldQuant} Gold`, "BerserkerBunny Method");
    Core.SavedState(true, "greenguardwest");
    Core.RegisterQuests(236);
    while ((!Bot.ShouldStop() && (Bot.Player.Gold() < goldQuant))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("greenguardwest", "West12", "Up", "*");
      Core.SellItem("Berserker Bunny", true);
    }
    Core.CancelRegisteredQuests();
    Core.SavedState(false);
  }
  DarkWarLegion(goldQuant = 100000000) {
    if ((Bot.Player.Gold() >= goldQuant)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Gold);
    Core.SavedState(true, "darkwarlegion");
    Core.Logger(`Farming ${goldQuant}  using DarkWarLegion Method`);
    Core.RegisterQuests(8584, 8585);
    while ((!Bot.ShouldStop() && (Bot.Player.Gold() < goldQuant))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("darkwarlegion", "r2", "Left", "*", "Nation Badge", 5, false);
    }
    Core.CancelRegisteredQuests();
    Core.SavedState(false);
    this.ToggleBoost(BoostType.Gold, false);
  }
  Experience(level = 100, rankUpClass = false) {
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      return;
    }
    if (!rankUpClass) {
      Core.EquipClass(ClassType.Farm);
    }
    if (rankUpClass) {
      this.ToggleBoost(BoostType.Class);
    }
    this.ToggleBoost(BoostType.Experience);
    if (rankUpClass) {
      this.IcestormArena(level, rankUpClass);
    } else {
      if ((Bot.Player.Level() < 10)) {
        Core.Logger("Doing Oaklore \u0022Bone Berserker\u0022 Quest till level 10");
        Core.RegisterQuests(4007, 6257);
        while ((!Bot.ShouldStop() && (Bot.Player.Level() < Math.Min(10, level)))) {
          Core.KillMonster("oaklore", "r3", "Left", "Bone Berserker", false);
        }
        Core.CancelRegisteredQuests();
      }
      if (((Bot.Player.Level() >= level) && !rankUpClass)) {
        return;
      }
      if ((Bot.Player.Level() < 20)) {
        this.UndeadGiantUnlock();
        Core.Logger("Doing swordhavenundead \u0022Undead Giant\u0022 Quest till level 20");
        Core.RegisterQuests(178);
        while ((!Bot.ShouldStop() && (Bot.Player.Level() < Math.Min(20, level)))) {
          Core.KillMonster("swordhavenundead", "Gates", "Left", "Undead Giant", false);
        }
        Core.CancelRegisteredQuests();
      }
      if (((Bot.Player.Level() >= level) && !rankUpClass)) {
        return;
      }
      this.IcestormArena(level, rankUpClass);
    }
    if (rankUpClass) {
      this.ToggleBoost(BoostType.Class, false);
    }
    this.ToggleBoost(BoostType.Experience, false);
  }
  IcestormArena(level = 100, rankUpClass = false) {
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      return;
    }
    if (!rankUpClass) {
      Core.EquipClass(ClassType.Farm);
    }
    if (rankUpClass) {
      this.ToggleBoost(BoostType.Class);
    }
    Core.ToggleAggro(true);
    Core.SavedState(true, "icestormarena");
    if ((Bot.Player.Level() < 100)) {
      this.ToggleBoost(BoostType.Experience);
    }
    Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
    Bot.Log(`rankUpClass: ${rankUpClass}, CurrentClassRank: ${Bot.Player.CurrentClassRank}`);
    while ((!Bot.ShouldStop() && ((((((Bot.Player.Level() < 5) && rankUpClass) && (Bot.Player.CurrentClassRank < 10))) || ((!rankUpClass && (Bot.Player.Level() < 5))))))) {
      if (((Bot.Player.Level() >= level) && !rankUpClass)) {
        break;
      }
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
        if (Bot.Player.Alive()) {
          Core.ByPassCheck(["r4", "Bottom"]);
          Bot.Sleep(1000);
          Core.Jump("r4", "Bottom");
          Bot.Wait.ForCellChange("r4");
          break;
        } else {
          Bot.Sleep(1000);
        }
      }
      if ((Bot.Map.Name() !== "icestormarena")) {
        Core.Join("icestormarena", Core.PrivateRooms);
        Bot.Wait.ForMapLoad("icestormarena");
      }
      if ((Bot.Player.Cell() !== "r4")) {
        Core.Jump("r4", "Bottom");
        Bot.Wait.ForCellChange("r4");
      }
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
        Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
      }
      Core.CanWeAggro();
      Bot.Combat.Attack("*");
      Core.Sleep(200);
    }
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      /* [skipped: GotoStatement] */
    }
    Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
    while ((!Bot.ShouldStop() && (((((Bot.Player.Level() < 10) && rankUpClass) && (Bot.Player.CurrentClassRank !== 10)) || ((!rankUpClass && (Bot.Player.Level() >= 5)) && (Bot.Player.Level() < 10)))))) {
      if (((Bot.Player.Level() >= level) && !rankUpClass)) {
        break;
      }
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
        if (Bot.Player.Alive()) {
          Core.ByPassCheck(["r5", "Left"]);
          Bot.Sleep(1000);
          Core.Jump("r5", "Left");
          Bot.Wait.ForCellChange("r5");
          break;
        } else {
          Bot.Sleep(1000);
        }
      }
      if ((Bot.Map.Name() !== "icestormarena")) {
        Core.Join("icestormarena", Core.PrivateRooms);
        Bot.Wait.ForMapLoad("icestormarena");
      }
      if ((Bot.Player.Cell() !== "r5")) {
        Core.Jump("r5", "Left");
        Bot.Wait.ForCellChange("r5");
      }
      Core.CanWeAggro();
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
        Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
      }
      Bot.Combat.Attack("*");
      Core.Sleep(200);
    }
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      /* [skipped: GotoStatement] */
    }
    Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
    while ((!Bot.ShouldStop() && (((((Bot.Player.Level() < 20) && rankUpClass) && (Bot.Player.CurrentClassRank !== 10)) || ((!rankUpClass && (Bot.Player.Level() >= 10)) && (Bot.Player.Level() < 20)))))) {
      if (((Bot.Player.Level() >= level) && !rankUpClass)) {
        break;
      }
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
        if (Bot.Player.Alive()) {
          Core.ByPassCheck(["r6", "Left"]);
          Bot.Sleep(1000);
          Core.Jump("r6", "Left");
          Bot.Wait.ForCellChange("r6");
          break;
        } else {
          Bot.Sleep(1000);
        }
      }
      if ((Bot.Map.Name() !== "icestormarena")) {
        Core.Join("icestormarena", Core.PrivateRooms);
        Bot.Wait.ForMapLoad("icestormarena");
      }
      if ((Bot.Player.Cell() !== "r6")) {
        Core.Jump("r6", "Left");
        Bot.Wait.ForCellChange("r6");
      }
      Core.CanWeAggro();
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
        Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
      }
      Bot.Combat.Attack("*");
      Core.Sleep(200);
    }
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      /* [skipped: GotoStatement] */
    }
    Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
    if ((Bot.Player.Level() < 25)) {
      Core.RegisterQuests(6628);
      while ((!Bot.ShouldStop() && (((((Bot.Player.Level() < 25) && rankUpClass) && (Bot.Player.CurrentClassRank !== 10)) || ((!rankUpClass && (Bot.Player.Level() >= 20)) && (Bot.Player.Level() < 25)))))) {
        if (((Bot.Player.Level() >= level) && !rankUpClass)) {
          break;
        }
        while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
          if (Bot.Player.Alive()) {
            Core.ByPassCheck(["r7", "Left"]);
            Bot.Sleep(1000);
            Core.Jump("r7", "Left");
            Bot.Wait.ForCellChange("r7");
            break;
          } else {
            Bot.Sleep(1000);
          }
        }
        if ((Bot.Map.Name() !== "icestormarena")) {
          Core.Join("icestormarena", Core.PrivateRooms);
          Bot.Wait.ForMapLoad("icestormarena");
        }
        if ((Bot.Player.Cell() !== "r7")) {
          Core.Jump("r7", "Left");
          Bot.Wait.ForCellChange("r7");
        }
        Core.CanWeAggro();
        Bot.Combat.Attack("*");
        Core.Sleep(200);
      }
      Bot.Quests.UnregisterQuests(6628);
      Core.AbandonQuest(6628);
    }
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      /* [skipped: GotoStatement] */
    }
    Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
    while ((!Bot.ShouldStop() && (((((Bot.Player.Level() < 30) && rankUpClass) && (Bot.Player.CurrentClassRank !== 10)) || ((!rankUpClass && (Bot.Player.Level() >= 25)) && (Bot.Player.Level() < 30)))))) {
      if (((Bot.Player.Level() >= level) && !rankUpClass)) {
        break;
      }
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
        if (Bot.Player.Alive()) {
          Core.ByPassCheck(["r10", "Left"]);
          Bot.Sleep(1000);
          Core.Jump("r10", "Left");
          Bot.Wait.ForCellChange("r10");
          break;
        } else {
          Bot.Sleep(1000);
        }
      }
      if ((Bot.Map.Name() !== "icestormarena")) {
        Core.Join("icestormarena", Core.PrivateRooms);
        Bot.Wait.ForMapLoad("icestormarena");
      }
      if ((Bot.Player.Cell() !== "r10")) {
        Core.Jump("r10", "Left");
        Bot.Wait.ForCellChange("r10");
      }
      Core.CanWeAggro();
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
        Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
      }
      Bot.Combat.Attack("*");
      Core.Sleep(200);
    }
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      /* [skipped: GotoStatement] */
    }
    Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
    if (((Bot.Player.Level() >= 30) && (Bot.Player.Level() < 35))) {
      if (!rankUpClass) {
        Core.EquipClass(ClassType.Solo);
      }
      Core.RegisterQuests(6629);
      while ((!Bot.ShouldStop() && (((((Bot.Player.Level() < 35) && rankUpClass) && (Bot.Player.CurrentClassRank !== 10)) || ((!rankUpClass && (Bot.Player.Level() >= 30)) && (Bot.Player.Level() < 35)))))) {
        if (((Bot.Player.Level() >= level) && !rankUpClass)) {
          break;
        }
        while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
          if (Bot.Player.Alive()) {
            Core.ByPassCheck(["r11", "Left"]);
            Bot.Sleep(1000);
            Core.Jump("r11", "Left");
            Bot.Wait.ForCellChange("r11");
            break;
          } else {
            Bot.Sleep(1000);
          }
        }
        if ((Bot.Map.Name() !== "icestormarena")) {
          Core.Join("icestormarena", Core.PrivateRooms);
          Bot.Wait.ForMapLoad("icestormarena");
        }
        if ((Bot.Player.Cell() !== "r11")) {
          Core.Jump("r11", "Left");
          Bot.Wait.ForCellChange("r11");
        }
        Core.CanWeAggro();
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
          Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
        }
        Bot.Combat.Attack("*");
        Core.Sleep(200);
      }
      Bot.Quests.UnregisterQuests(6629);
      Core.AbandonQuest(6629);
    }
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      /* [skipped: GotoStatement] */
    }
    if (!rankUpClass) {
      Core.EquipClass(ClassType.Farm);
    }
    Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
    Core.RegisterQuests(6629);
    while ((!Bot.ShouldStop() && (((((Bot.Player.Level() < 50) && rankUpClass) && (Bot.Player.CurrentClassRank !== 10)) || ((!rankUpClass && (Bot.Player.Level() >= 35)) && (Bot.Player.Level() < 50)))))) {
      if (((Bot.Player.Level() >= level) && !rankUpClass)) {
        break;
      }
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
        if (((Bot.Player.Level() >= level) && !rankUpClass)) {
          break;
        }
        if (Bot.Player.Alive()) {
          Core.ByPassCheck(["r14", "Left"]);
          Bot.Sleep(1000);
          Core.Jump("r14", "Left");
          Bot.Wait.ForCellChange("r14");
          break;
        } else {
          Bot.Sleep(1000);
        }
      }
      if ((Bot.Map.Name() !== "icestormarena")) {
        Core.Join("icestormarena", Core.PrivateRooms);
        Bot.Wait.ForMapLoad("icestormarena");
      }
      if ((Bot.Player.Cell() !== "r11")) {
        Core.Jump("r11", "Left");
        Bot.Wait.ForCellChange("r11");
      }
      Core.CanWeAggro();
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
        Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
      }
      Bot.Combat.Attack("*");
      Core.Sleep(200);
    }
    Bot.Quests.UnregisterQuests(6629);
    Core.AbandonQuest(6629);
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      /* [skipped: GotoStatement] */
    }
    Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
    while ((!Bot.ShouldStop() && (((((Bot.Player.Level() < 61) && rankUpClass) && (Bot.Player.CurrentClassRank !== 10)) || ((!rankUpClass && (Bot.Player.Level() >= 50)) && (Bot.Player.Level() < 61)))))) {
      if (((Bot.Player.Level() >= level) && !rankUpClass)) {
        break;
      }
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
        if (Bot.Player.Alive()) {
          Core.ByPassCheck(["r16", "Left"]);
          Bot.Sleep(1000);
          Core.Jump("r16", "Left");
          Bot.Wait.ForCellChange("r16");
          break;
        } else {
          Bot.Sleep(1000);
        }
      }
      Core.CanWeAggro();
      if ((Bot.Map.Name() !== "icestormarena")) {
        Core.Join("icestormarena", Core.PrivateRooms);
        Bot.Wait.ForMapLoad("icestormarena");
      }
      if ((Bot.Player.Cell() !== "r16")) {
        Core.Jump("r16", "Left");
        Bot.Wait.ForCellChange("r16");
      }
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
        Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
      }
      Bot.Combat.Attack("*");
      Core.Sleep(200);
    }
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      /* [skipped: GotoStatement] */
    }
    Core.SavedState(false);
    Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
    if (((Bot.Player.Level() >= 61) && (Bot.Player.Level() < 75))) {
      if (rankUpClass) {
        while ((!Bot.ShouldStop() && (((((Bot.Player.Level() < 75) && rankUpClass) && (Bot.Player.CurrentClassRank !== 10)) || ((!rankUpClass && (Bot.Player.Level() >= 61)) && (Bot.Player.Level() < 75)))))) {
          if (((Bot.Player.Level() >= level) && (Bot.Player.CurrentClassRank === 10))) {
            break;
          }
          while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
            if (Bot.Player.Alive()) {
              Core.ByPassCheck(["r17", "Left"]);
              Bot.Sleep(1000);
              if ((Bot.Player.Cell() !== "r17")) {
                Core.Jump("r17", "Left");
              }
              break;
            } else {
              Bot.Sleep(1000);
            }
          }
          if ((Bot.Map.Name() !== "icestormarena")) {
            Core.Join("icestormarena", Core.PrivateRooms);
          }
          if ((Bot.Player.Cell() !== "r17")) {
            Core.Jump("r17", "Left");
          }
          Core.CanWeAggro();
          if (Core.CheckSaveState()) {
            Core.ExecuteSaveState();
            Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
          }
          Bot.Combat.Attack("*");
          Core.Sleep(200);
        }
      } else {
        if ((Bot.Player.Gold() < 100000000)) {
          this.ToggleBoost(BoostType.Gold);
        }
        Core.RegisterQuests(3991, 3992);
        Core.SavedState(true, "battlegrounde");
        while (((!Bot.ShouldStop() && (Bot.Player.Level() >= 61)) && (Bot.Player.Level() < 75))) {
          if (((Bot.Player.Level() >= level) && !rankUpClass)) {
            break;
          }
          if (!Bot.Player.Alive()) {
            Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
            Core.ByPassCheck(["r2", "center"]);
            continue;
          }
          if ((Bot.Map.Name() !== "battlegrounde")) {
            Core.Join("battlegrounde", Core.PrivateRooms);
          }
          if ((Bot.Player.Cell() !== "r2")) {
            Core.Jump("r2", "center");
          }
          Core.CanWeAggro();
          if (Core.CheckSaveState()) {
            Core.ExecuteSaveState();
            Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
          }
          if (!Bot.Player.HasTarget) {
            Bot.Combat.Attack("*");
          }
          Core.Sleep();
        }
        Bot.Quests.UnregisterQuests(3991, 3992);
        Core.AbandonQuest(3991, 3992);
        this.ToggleBoost(BoostType.Gold, false);
      }
    }
    Core.SavedState(false);
    if (((Bot.Player.Level() >= level) && !rankUpClass)) {
      /* [skipped: GotoStatement] */
    }
    Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
    Core.SavedState(true, "icestormunder");
    while ((!Bot.ShouldStop() && (((((Bot.Player.Level() <= level) && rankUpClass) && (Bot.Player.CurrentClassRank !== 10)) || (!rankUpClass && (Bot.Player.Level() <= level)))))) {
      if (((Bot.Player.Level() >= level) && !rankUpClass)) {
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        Bot.Sleep(1000);
        Core.ByPassCheck(["r2", "Top"]);
        continue;
      }
      if ((Bot.Map.Name() !== "icestormunder")) {
        Core.Join("icestormunder", Core.PrivateRooms);
        Bot.Wait.ForMapLoad("icestormunder");
      }
      if ((Bot.Player.Cell() !== "r2")) {
        Bot.Map.Jump("r2", "Top", false);
        Bot.Wait.ForCellChange("r2");
        Bot.Player.SetSpawnPoint();
      }
      Core.CanWeAggro();
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
        Core.ByPassCheck([Bot.Player.Cell(), Bot.Player.Pad()]);
      }
      Bot.Combat.Attack("*");
      Bot.Sleep(200);
    }
    Core.SavedState(false);
    (Bot.Options.AttackWithoutTarget = false);
    Core.ToggleAggro(false);
    Core.Jump();
    (Bot.Options.AggroMonsters = false);
    Core.JumpWait();
    Core.Rest();
    if (rankUpClass) {
      this.ToggleBoost(BoostType.Class, false);
    }
    this.ToggleBoost(BoostType.Experience, false);
  }
  SevenCirclesWar(level = 100, gold = 100000000) {
    if (((Bot.Player.Level() >= level) && (Bot.Player.Gold() >= gold))) {
      return;
    }
    if (!Core.isCompletedBefore(7985)) {
      Core.Logger("Please use Scripts/Story/Legion/SevenCircles(War).cs to use the SevenCircles method");
      return;
    }
    if ((Bot.Player.Level() < level)) {
      this.ToggleBoost(BoostType.Experience);
    }
    if ((Bot.Player.Gold() < gold)) {
      this.ToggleBoost(BoostType.Gold);
    }
    Core.AddDrop("Essence of Wrath", "Souls of Heresy");
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "sevencircleswar");
    Core.Logger(`Farming ${gold} gold using SCW Method`);
    Core.RegisterQuests(7980, 7981, 7985);
    while ((!Bot.ShouldStop() && (((level === 101) ? (Bot.Player.Gold() < gold) : (((Bot.Player.Level() < level) && (Bot.Player.Gold() < gold))))))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("sevencircleswar", "r9", "Left", "*", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Experience, false);
    this.ToggleBoost(BoostType.Gold, false);
    Core.SavedState(false);
  }
  FireWarxp(level) {
    if ((Bot.Player.Level() >= 60)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    if ((Bot.Player.Level() < level)) {
      this.ToggleBoost(BoostType.Experience);
    }
    Core.SavedState(true, "Firewar");
    Core.RegisterQuests(6294, 6295);
    while ((!Bot.ShouldStop() && (Bot.Player.Level() < level))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("Firewar", "r2", "Right", "*", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Experience, false);
    Core.SavedState(false);
  }
  BlackKnightOrb() {
    if (Core.CheckInventory("Black Knight Orb")) {
      return;
    }
    Core.AddDrop("Black Knight Orb");
    Core.EnsureAccept(318);
    Core.HuntMonster("well", "Gell Oh No", "Black Knight Leg Piece");
    Core.HuntMonster("greendragon", "Greenguard Dragon", "Black Knight Chest Piece");
    Core.HuntMonster("deathgazer", "Deathgazer", "Black Knight Shoulder Piece");
    Core.HuntMonster("trunk", "GreenGuard Basilisk", "Black Knight Arm Piece");
    Core.EnsureComplete(318);
    Bot.Wait.ForPickup("Black Knight Orb");
  }
  TheSecret4() {
    if (Core.CheckInventory("The Secret 4")) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.JumpWait();
    while ((!Bot.ShouldStop() && !Core.CheckInventory("The Secret 4"))) {
      while ((!Bot.ShouldStop() && (Bot.Map.Name() !== "bludrutbrawl"))) {
        Core.Sleep(5000);
        Core.JumpWait();
        Core.Join("bludrutbrawl", "Enter0", "Spawn");
      }
      Core.PvPMove(5, "Morale0C");
      Core.PvPMove(4, "Morale0B");
      Core.PvPMove(7, "Morale0A");
      Core.PvPMove(9, "Crosslower");
      Core.PvPMove(14, "Crossupper", 528, 255);
      Core.PvPMove(18, "Resource1A");
      Bot.Combat.Kill("(B) Defensive Restorer");
      if (Bot.Drops.Exists("The Secret 4")) {
        Bot.Drops.Pickup("The Secret 4");
        Bot.Wait.ForPickup("The Secret 4");
      }
      Core.PvPMove(20, "Resource1B");
      Bot.Combat.Kill("(B) Defensive Restorer");
      if (Bot.Drops.Exists("The Secret 4")) {
        Bot.Drops.Pickup("The Secret 4");
        Bot.Wait.ForPickup("The Secret 4");
      }
      while ((!Bot.ShouldStop() && (Bot.Map.Name() !== "battleon"))) {
        Core.Sleep(5000);
        Core.JumpWait();
        Core.Join("battleon");
      }
    }
  }
  BludrutBrawlBoss(item = "Combat Trophy", quant = 5000, canSoloBoss = true) {
    let killAds = null;
    if (Core.CheckInventory(item, quant)) {
      return;
    }
    if ((Bot.Map.Name() === "bludrutbrawl")) {
      Core.Logger("Started in PvP map. Joining whitemap first to avoid equipment issues.");
      Core.Join("whitemap");
    }
    let KillAds = Core.CBOBool("PvP_SoloPvPBoss", null);
    (KillAds = killAds);
    Core.Logger((`\`Kill Ads\` Enabled? ${KillAds}` + ((KillAds ? " This also kills the healers for an additional 3 trophies (10 total), but takes longer." : ""))));
    Core.AddDrop([item, "Combat Trophy", "The Secret 4", "Yoshino\u0027s Citrine"]);
    Core.EquipClass(ClassType.Solo);
    Core.FarmingLogger(item, quant);
    (Bot.Options.AggroAllMonsters = false);
    (Bot.Options.AggroMonsters = false);
    let amulet = ((this.AcceptablePvPAmulets || []).find((name => (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((i => ((i?.Name) === name))))) ?? null);
    if ((amulet != null)) {
      Core.Unbank(amulet);
      Core.Equip(amulet);
    }
    let random = new Random();
    let deathCount = 0;
    let exitAttempt = 0;
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      let restart = false;
      let currentTrophies = Bot.Inventory.GetQuantity("Combat Trophy");
      Core.Join("bludrutbrawl-999999", "Enter0", "Spawn");
      Bot.Wait.ForMapLoad("bludrutbrawl");
      if ((Bot.Map.Name() !== "bludrutbrawl")) {
        continue;
      }
      (currentTrophies = Bot.Inventory.GetQuantity("Combat Trophy"));
      Core.PvPMove(5, "Morale0C", random.Next(784, 862), random.Next(254, 274));
      Core.PvPMove(4, "Morale0B", random.Next(786, 850), random.Next(262, 287));
      Core.PvPMove(7, "Morale0A", random.Next(783, 857), random.Next(263, 293));
      Core.PvPMove(9, "Crosslower", random.Next(777, 857), random.Next(254, 290));
      if (KillAds) {
        let hasEquippedAmulet = (Bot.Inventory.Items || []).some((x => (((x != null) && x.Equipped) && (this.AcceptablePvPAmulets || []).includes(x.Name))));
        if (!hasEquippedAmulet) {
          Core.OneTimeMessage("Wheres your amulet retard?", "Hey ChuckleFuck, you forgot your amulet! So now you get to kill the minions.");
        }
        Core.PvPMove(14, "Crossupper", random.Next(399, 545), random.Next(255, 256));
        Core.PvPMove(18, "Resource1A", random.Next(786, 860), random.Next(255, 274));
        Core.PVPKilling();
        if (!Bot.Player.Alive()) {
          (restart = true);
        }
        if (restart) {
          /* [skipped: GotoStatement] */
        }
        Core.PvPMove(20, "Resource1B", random.Next(784, 852), random.Next(254, 293));
        Core.PVPKilling();
        if (!Bot.Player.Alive()) {
          (restart = true);
        }
        if (restart) {
          /* [skipped: GotoStatement] */
        }
        Core.PvPMove(21, "Resource1A", random.Next(123, 189), random.Next(262, 297));
        Core.PvPMove(19, "Crossupper", random.Next(122, 189), random.Next(258, 282));
        Core.PvPMove(17, "Crosslower", random.Next(439, 536), random.Next(467, 470));
      }
      Core.PvPMove(15, "Morale1A", random.Next(781, 858), random.Next(258, 290));
      Bot.Combat.Kill(13);
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(23, "Morale1B", random.Next(782, 850), random.Next(259, 276));
      Bot.Combat.Kill(14);
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(25, "Morale1C", random.Next(802, 865), random.Next(264, 286));
      Bot.Combat.Kill(15);
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(28, "Captain1", random.Next(430, 537), random.Next(254, 255));
      Bot.Combat.Kill(16);
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      Bot.Wait.ForTrue((() => (Bot.Drops.CurrentDrops || []).includes(item)), 40);
      Core.Sleep(1500);
      Bot.Wait.ForPickup(item, 40);
      let trophyTimer = System.Diagnostics.Stopwatch.StartNew();
      let updatedTrophies = currentTrophies;
      while ((((!Bot.ShouldStop() && Bot.Player.Alive()) && (updatedTrophies <= currentTrophies)) && (trophyTimer.Elapsed.TotalSeconds < 30))) {
        Core.Sleep(500);
        (updatedTrophies = Bot.Inventory.GetQuantity("Combat Trophy"));
      }
      trophyTimer.Stop();
      if ((updatedTrophies <= currentTrophies)) {
        Core.Logger("Combat Trophy reward was not detected within 30 seconds, restarting PvP");
      }
      Core.FarmingLogger(item, quant);
      if (Bot.ShouldStop()) {
        break;
      }
      while ((!Bot.ShouldStop() && (Bot.Map.Name() !== "battleon"))) {
        Bot.Combat.CancelTarget();
        Bot.Wait.ForCombatExit();
        Bot.Map.Join("battleon-999999");
        Bot.Wait.ForMapLoad("battleon");
      }
      continue;
      deathCount++;
      Core.Logger(`Death: ${deathCount}, resetting.`);
      while (!Bot.ShouldStop()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 100);
        if (!Bot.Player.Alive()) {
          continue;
        }
        Core.Logger(`Attempting Death Exit ${++exitAttempt}.`);
        Bot.Map.Join("battleon-999999");
        Bot.Wait.ForMapLoad("battleon");
        Core.Sleep(1500);
        if ((Bot.Map.Name() !== "battleon")) {
          Core.Logger("Failed!? HOW.. trying again.");
          continue;
        }
        Core.Logger("Successful!");
        break;
      }
    }
    for (const reward of __iter(["Yoshino\u0027s Citrine", "The Secret 4"])) {
      if (((item !== reward) && Bot.Inventory.Contains(reward))) {
        Core.ToBank(reward);
      }
    }
  }
  BattleUnderB(item = "Bone Dust", quant = 10000, isTemp = false) {
    if ((isTemp ? Bot.TempInv.Contains(item, quant) : Core.CheckInventory(item, quant))) {
      Core.FarmingLogger(item, quant);
      return;
    }
    if (((item === "Undead Energy") && !Core.isCompletedBefore(2084))) {
      Core.Logger("Making it so undead energy can drop..");
      if (!Core.isCompletedBefore(2066)) {
        Core.EnsureAccept(2066);
        Core.BuyItem("doomwood", 276, "Blinding Light of Destiny Handle");
        Core.EnsureComplete(2066);
      }
      Core.EquipClass(ClassType.Farm);
      if (!Core.isCompletedBefore(2067)) {
        Core.EnsureAccept(2067);
        Core.BuyItem("doomwood", 276, "Bonegrinder Medal");
        Core.EnsureComplete(2067);
      }
      if (!Core.isCompletedBefore(2082)) {
        Core.EnsureAccept(2082);
        Core.HuntMonster("battleunderb", "Skeleton Warrior", "Undead Essence", 25, false);
        Core.EnsureComplete(2082);
      }
      if (!Core.isCompletedBefore(2083)) {
        Core.EnsureAccept(2083);
        Core.HuntMonster("battleunderb", "Skeleton Warrior", "Bone Dust", 40, false);
        Core.EnsureComplete(2083);
      }
      if (!Core.isCompletedBefore(2084)) {
        Core.EnsureAccept(2084);
        this.BoneSomeDust(100);
        Core.HuntMonster("timevoid", "Ephemerite", "Celestial Compass");
        Core.EnsureComplete(2084);
      }
    }
    Core.AddDrop(item);
    Core.FarmingLogger(item, quant);
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("battleunderb", "Enter", "Spawn", "*", item, quant, isTemp, false);
  }
  BoneSomeDust(quant = 65000) {
    if (Core.CheckInventory("Spirit Orb", quant)) {
      return;
    }
    Core.AddDrop("Bone Dust", "Undead Essence", "Undead Energy", "Spirit Orb");
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Spirit Orb", quant);
    Core.RegisterQuests(2082, 2083);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Spirit Orb", quant))) {
      Core.KillMonster("battleunderb", "Enter", "Spawn", "*", false);
    }
    Core.CancelRegisteredQuests();
  }
  GetAllRanks(doDeathPit) {
    this.ToggleBoost(BoostType.Reputation);
    this.AegisREP();
    this.AlchemyREP();
    this.ArcangroveREP();
    this.BaconCatREP();
    if (Core.IsMember) {
      this.BeastMasterREP();
    }
    this.BlacksmithingREP();
    this.BladeofAweREP(false);
    if (Core.isSeasonalMapActive("birdswithharms")) {
      this.BrethwrenREP();
    }
    this.BrightoakREP();
    this.ChaosMilitiaREP();
    this.ChaosREP();
    this.ChronoSpanREP();
    this.CraggleRockREP();
    this.DiabolicalREP();
    this.DoomWoodREP();
    this.DreadfireREP();
    this.DreadrockREP();
    this.DruidGroveREP();
    this.DwarfholdREP();
    this.ElementalMasterREP();
    this.EmberseaREP();
    this.EternalREP();
    this.EtherStormREP();
    this.EvilREP();
    if (Core.isSeasonalMapActive("rainbow")) {
      this.FaerieCourtREP();
    }
    this.FishingREP();
    this.GlaceraREP();
    this.GoodREP();
    this.HollowbornREP();
    this.HorcREP();
    this.InfernalArmyREP();
    this.LoremasterREP();
    this.LycanREP();
    this.MonsterHunterREP();
    this.MysteriousDungeonREP();
    this.MythsongREP();
    this.NecroCryptREP();
    this.NorthpointeREP();
    this.PetTamerREP();
    this.RavenlossREP();
    this.SandseaREP();
    if (Core.IsMember) {
      this.SkyguardREP();
    }
    this.SomniaREP();
    this.SpellCraftingREP();
    this.SwordhavenREP();
    this.ThunderForgeREP();
    this.TreasureHunterREP();
    this.TrollREP();
    this.VampireREP();
    this.YewMountainsREP();
    this.YokaiREP();
    this.CarcossaCourtRep();
    this.SkyeREP();
    if (doDeathPit) {
      this.DeathPitBrawlREP();
      this.DeathPitArenaREP();
    }
    this.ToggleBoost(BoostType.Reputation, false);
  }
  CarcossaCourtRep(rank = 10) {
    if ((this.FactionRank("Carcossa Court") >= rank)) {
      return;
    }
    if (!([10810, 10811, 10812] || []).some(Bot.Quests.IsUnlocked)) {
      Core.Logger("*MUST* have completed the story atleast upto the \u0022Light and Lemming\u0022 Quest in //Templeofdoom");
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "templeofdoom");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    let currentQuests = [];
    let maxedQuests = false;
    while ((!Bot.ShouldStop() && (this.FactionRank("Carcossa Court") < rank))) {
      if (!maxedQuests) {
        let availableQuests = (Bot.Quests.IsUnlocked(10812) ? [10810, 10811, 10812] : (Bot.Quests.IsUnlocked(10811) ? [10810, 10811] : [10810]));
        if (!availableQuests.SequenceEqual(currentQuests)) {
          Core.CancelRegisteredQuests();
          Core.RegisterQuests(availableQuests);
          (currentQuests = availableQuests);
          Core.Logger(`Registered quests: ${(currentQuests || []).join(", ")}`);
        }
        if ((availableQuests.length === 3)) {
          (maxedQuests = true);
        }
      }
      Core.KillMonster("templeofdoom", "r7", "Bottom", "*");
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  AegisREP(rank = 10) {
    if ((this.FactionRank("Aegis") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "skytower");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(4900, 4910, 4914);
    while ((!Bot.ShouldStop() && (this.FactionRank("Aegis") < rank))) {
      Core.HuntMonster("skytower", "Seraphic Assassin", "Seraphic Assassin Dueled", 10, false);
      Core.HuntMonster("skytower", "Virtuous Warrior", "Warriors Dueled", 10, false);
      Core.HuntMonster("skytower", "Seraphic Assassin", "Assassins Handed To Them", 6, false);
      Core.HuntMonster("skytower", "Virtuous Warrior", "Warrior Butt Beaten", 6, false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  AlchemyPacket(reagent1, reagent2, rune = AlchemyRunes.Gebo, rank = 0, loop = true, modifier = "Moose", trait = AlchemyTraits.APw, item = null, quant = 1) {
    const __self = this;
    let reg1 = null;
    let reg2 = null;
    (Bot.Events.ExtensionPacketReceived += this.AlchemyPacketCheck);
    if ((((rank !== 0) && (this.FactionRank("Alchemy") < rank)) || (((item != null) && Core.CheckInventory(item, quant))))) {
      this.AlchemyREP(rank);
    }
    if ((!Core.CheckInventory(reagent1) || !Bot.Inventory.TryGetItem(reagent1, null))) {
      Core.Logger(("Something went wrong, you do not own " + reagent1), true, true);
      return;
    }
    if ((!Core.CheckInventory(reagent2) || !Bot.Inventory.TryGetItem(reagent2, null))) {
      Core.Logger(("Something went wrong, you do not own " + reagent2), true, true);
      return;
    }
    let reagentid1 = reg1.ID;
    let reagentid2 = reg2.ID;
    let QuantR1 = Bot.Inventory.GetQuantity(reg1.ID);
    let QuantR2 = Bot.Inventory.GetQuantity(reg2.ID);
    this.DragonRunestone(Math.Min(QuantR1, QuantR2));
    if (!Core.CheckInventory("Dragon Runestone")) {
      Core.Logger("Missing Dragon Runestone. Cannot continue alchemy!");
      return;
    }
    if ((reagent1 === "Dragon Scale")) {
      (reg1.ID = 11475);
    }
    Core.Logger(`Reagents: [${reagent1}], [${reagent2}].`);
    Core.Logger(`Rune: ${rune}.`);
    Core.Logger(`Modifier: ${modifier}.`);
    Core.Join("alchemy");
    let mixTimeMs = 16000;
    let i = 1;
    if (loop) {
      while ((!Bot.ShouldStop() && Core.CheckInventory([reagent1, reagent2, "Dragon Runestone"]))) {
        if ((!Core.CheckInventory([reagent1, reagent2, "Dragon Runestone"]) || (((item != null) && Core.CheckInventory(item, quant))))) {
          break;
        }
        if (!Packet()) {
          Core.Logger("Alchemy craft failed, stopping loop");
          if (!Core.CheckInventory([reagentid1, reagentid2])) {
            Core.Logger("We\u0027ve ran out of reagents.");
          }
          break;
        }
        Core.Logger(`Completed alchemy x${i++}`);
      }
    } else {
      Packet();
    }
    function Packet() {
      (__self._alchemyCraftStarted = false);
      (__self._alchemyCraftCompleted = false);
      (__self._alchemyCraftFailed = false);
      Core.SendPackets(`%xt%zm%crafting%1%alchStart%${reagentid1}%${reagentid2}%${rune}%1%${trait}%`);
      if (!__self.WaitForAlchemyFlag((() => (__self._alchemyCraftStarted || __self._alchemyCraftFailed)), 10000)) {
        Core.Logger("Failed to receive server craft start confirmation (10s timeout)");
        return false;
      }
      if (__self._alchemyCraftFailed) {
        return false;
      }
      Core.Logger(`Mixing for ${(mixTimeMs / 1000)} seconds before completion`);
      if ((__self.WaitForAlchemyFlag((() => __self._alchemyCraftFailed), mixTimeMs) || Bot.ShouldStop())) {
        return false;
      }
      Core.SendPackets("%xt%zm%crafting%1%alchDone%");
      let completed = __self.WaitForAlchemyFlag((() => (__self._alchemyCraftCompleted || __self._alchemyCraftFailed)), 10000);
      if (__self._alchemyCraftFailed) {
        return false;
      }
      if (completed) {
        if (__self._alchemyCraftCompleted) {
          Core.Logger("Server confirmed craft completion");
        }
        (__self._alchemyCraftStarted = false);
        (__self._alchemyCraftCompleted = false);
      } else {
        Core.Logger("Warning: Did not receive completion confirmation within 10s");
        return false;
      }
      Core.Sleep(500);
      return true;
    }
    (Bot.Events.ExtensionPacketReceived -= this.AlchemyPacketCheck);
  }
  WaitForAlchemyFlag(flagCheck, timeoutMs) {
    let elapsed = 0;
    let checkInterval = 100;
    while (((elapsed < timeoutMs) && !Bot.ShouldStop())) {
      if (flagCheck()) {
        return true;
      }
      Core.Sleep(checkInterval);
      (elapsed += checkInterval);
    }
    return false;
  }
  Voucher(Voucher, quant, shopName = null) {
    let parsed = null;
    if (Bot.Bank.Contains(Voucher)) {
      Core.Unbank(Voucher);
    }
    let current = Bot.Inventory.GetQuantity(Voucher);
    let needed = (quant - current);
    if ((needed <= 0)) {
      Bot.Log(`x${current}/${needed} Vouchers Owned`);
      return;
    }
    Core.Logger(`${Voucher} [Current: ${current}/${quant}] - Buying x${needed}`);
    let map = "";
    let shopID = 0;
    let VoucherID = 0;
    switch (Voucher) {
      case "Gold Voucher 500k":
        (VoucherID = 61043);
        (map = "alchemyacademy");
        (shopID = 2036);
        (shopName = "Gebo Shop");
        break;
      case "Gold Voucher 100k":
        (VoucherID = 62749);
        (map = "alchemyacademy");
        (shopID = 2036);
        (shopName = "Gebo Shop");
        break;
      case "Gold Voucher 200k":
        (VoucherID = 62748);
        (map = "titanattack");
        (shopID = 2149);
        (shopName = "Titan Attack Gear");
        break;
      case "Gold Voucher 25k":
        (VoucherID = 57304);
        (map = "timeportal");
        (shopID = 498);
        (shopName = "Alina\u0027s Wedding");
        break;
      case "Gold Voucher 7.5k":
        (VoucherID = 62747);
        (map = "alchemyacademy");
        (shopID = 2116);
        (shopName = "Fehu Shop");
        break;
      default:
        Core.Logger(`Invalid Gold Voucher: ${Voucher}`);
        return;
    }
    if ((Bot.Map.Name() !== map)) {
      Core.Join(map);
    }
    let retry = 0;
    while ((!Bot.ShouldStop() && (Bot.Shops.ID !== shopID))) {
      Bot.Shops.Load(shopID);
      Bot.Wait.ForActionCooldown(GameActions.LoadShop);
      Bot.Wait.ForTrue((() => (Bot.Shops.IsLoaded && (Bot.Shops.ID === shopID))), 20);
      Core.Sleep(1000);
      if (((Bot.Shops.ID === shopID) || (retry++ >= 20))) {
        break;
      }
    }
    let item = ((Bot.Shops.Items || []).find((x => ((x != null) && (x.ID === VoucherID)))) ?? null);
    if ((item == null)) {
      if ((retry < 5)) {
        retry++;
        /* [skipped: GotoStatement] */
      }
      Core.Logger(`Item "${Voucher}" not found in the shop.`);
      return;
    }
    let GOLD_CAP = 100000000;
    while ((!Bot.ShouldStop() && (needed > 0))) {
      if (((item?.Name) == null)) {
        break;
      }
      let maxStackBuy = Math.Min(needed, item.MaxStack);
      if ((maxStackBuy <= 0)) {
        break;
      }
      let lastSpaceIndex = item.Name.LastIndexOf(" ");
      let valuePart = ((lastSpaceIndex >= 0) ? (item.Name || []).slice(((lastSpaceIndex + 1))) : "");
      (valuePart = String(String(String(valuePart || "").toLowerCase() || "").replaceAll("k", "") || "").replaceAll(",", ""));
      let thousands = ((decimal.TryParse(valuePart, null) && (parsed > 0)) ? parsed : 100);
      let pricePerVoucher = Math.Round((thousands * 1000), MidpointRounding.AwayFromZero);
      let goldForBatch = (maxStackBuy * pricePerVoucher);
      let currentGold = Bot.Player.Gold();
      if ((currentGold < goldForBatch)) {
        let goldToFarm = Math.Min(GOLD_CAP, goldForBatch);
        this.Gold(goldToFarm);
      }
      (currentGold = Bot.Player.Gold());
      let affordable = (currentGold / pricePerVoucher);
      if ((affordable <= 0)) {
        continue;
      }
      let buyAmount = Math.Min(maxStackBuy, affordable);
      Core.BuyItem(map, shopID, item.Name, buyAmount);
      (needed -= buyAmount);
    }
  }
  DragonRunestone(quant = 100) {
    if (Core.CheckInventory("Dragon Runestone", quant)) {
      return;
    }
    Core.FarmingLogger("Dragon Runestone", quant);
    if ((Bot.Map.Name() !== "alchemyacademy")) {
      Core.Join("alchemyacademy");
    }
    this.Voucher("Gold Voucher 100k", quant);
    Core.BuyItem("alchemyacademy", 395, "Dragon Runestone", quant, 7679, 0);
  }
  AlchemyREP(rank = 10, goldMethod = true) {
    if ((this.FactionRank("Alchemy") >= rank)) {
      return;
    }
    Core.Logger("Start by Selling all items named dragon scale (there are 2...) sorta fucks it all up, if u have the wrong one");
    for (const item of __iter(["Dragon Scale", "Ice Vapor"])) {
      if (!Core.CheckInventory(item)) {
        continue;
      }
      Core.SellItem(item, true);
    }
    if (!Bot.Reputation.FactionList.Exists((f => (f.Name === "Alchemy")))) {
      Core.Logger("Getting Pre-Ranking XP");
      if (!Core.CheckInventory([11478, 11475, 7132])) {
        this.DragonRunestone(3);
        Core.BuyItem("alchemy", 397, 11475, 2, 1232);
        Core.BuyItem("alchemy", 397, 11478, 2, 1235);
      }
      Core.Join("alchemy");
      this.AlchemyPacket("Dragon Scale", "Ice Vapor", AlchemyRunes.Jera, CoreFarms.AlchemyTraits.hOu);
    }
    Core.AddDrop(11478, 11475, 7132);
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank} Alchemy`);
    let i = 1;
    while ((!Bot.ShouldStop() && (this.FactionRank("Alchemy") < rank))) {
      if (goldMethod) {
        if (!Core.CheckInventory([11475, 11478, 7132])) {
          this.DragonRunestone(20);
          Core.BuyItem("alchemy", 397, 11475, 10, 1232);
          Core.BuyItem("alchemy", 397, 11478, 10, 1235);
        }
        this.AlchemyPacket("Dragon Scale", "Ice Vapor", ((this.FactionRank("Alchemy") < 5) ? AlchemyRunes.Jera : ((this.FactionRank("Alchemy") < 8) ? AlchemyRunes.Fehu : AlchemyRunes.Gebo)), AlchemyTraits.hOu);
      } else {
        Core.EquipClass(ClassType.Farm);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(11475, 30))) {
          Core.KillMonster("lair", "Hole", "Center", "*", false);
        }
        Core.KillMonster("lair", "Enter", "Spawn", "*", "Ice Vapor", 30, false, false);
        this.DragonRunestone(30);
        this.AlchemyPacket("Dragon Scale", "Ice Vapor", ((this.FactionRank("Alchemy") < 5) ? AlchemyRunes.Jera : ((this.FactionRank("Alchemy") < 8) ? AlchemyRunes.Fehu : AlchemyRunes.Gebo)), AlchemyTraits.hOu);
      }
      Core.Logger(`Iteration ${i++} completed`);
    }
    this.ToggleBoost(BoostType.Reputation, false);
  }
  AlchemyPacketCheck(packet) {
    let type = (packet["params"]?.type);
    let data = (packet["params"]?.dataObj);
    if (((type === "json") && (data != null))) {
      let cmd = data.cmd;
      switch (cmd) {
        case "alchStart":
          (this._alchemyCraftStarted = (data.ok === 1));
          (this._alchemyCraftFailed = !this._alchemyCraftStarted);
          if (this._alchemyCraftStarted) {
            Core.Logger("Alchemy craft started (confirmed by server)");
          } else {
            Core.Logger(`Alchemy start rejected: ${data.msg}`);
          }
          break;
        case "alchDone":
          if ((data.ok !== 1)) {
            (this._alchemyCraftFailed = true);
            Core.Logger(`Alchemy craft rejected: ${data.msg}`);
          } else {
            if (!this._alchemyCraftCompleted) {
              (this._alchemyCraftCompleted = true);
              Core.Logger("Alchemy craft completed (confirmed by server)");
            }
          }
          break;
        case "alchError":
          (this._alchemyCraftStarted = false);
          (this._alchemyCraftCompleted = false);
          (this._alchemyCraftFailed = true);
          Core.Logger(`Alchemy error: ${(data.error ?? "Unknown error")}`);
          break;
      }
    }
  }
  ArcangroveREP(rank = 10) {
    if ((this.FactionRank("Arcangrove") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "arcangrove");
    this.ToggleBoost(BoostType.Reputation);
    Core.RegisterQuests(794, 795, 796, 797, 798, 799, 800, 801);
    while ((!Bot.ShouldStop() && (this.FactionRank("Arcangrove") < rank))) {
      for (let i = 0; (i < 10); i++) {
        Core.KillMonster("arcangrove", "LeftBack", "Left", "*", false);
      }
      for (let i = 0; (i < 10); i++) {
        Core.KillMonster("arcangrove", "RightBack", "Left", "*", false);
      }
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  BaconCatREP(rank = 10) {
    if ((this.FactionRank("BaconCat") >= rank)) {
      return;
    }
    if (!Bot.Quests.IsUnlocked(5120)) {
      Core.Logger(`Quest [5120] "Ziri Is Also Tough", has yet to be completed, please run "Farm/REP/BaconCatREP.cs"`, true);
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "baconcatlair");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(5112, 5120);
    while ((!Bot.ShouldStop() && (this.FactionRank("BaconCat") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("baconcatlair", "Ice Cream Shark", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  BeastMasterREP(rank = 10) {
    if ((this.FactionRank("BeastMaster") >= rank)) {
      return;
    }
    if (!Core.IsMember) {
      Core.Logger("Beast Master REP is Member-Only", true);
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.Experience(50);
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    while ((!Bot.ShouldStop() && (this.FactionRank("BeastMaster") < 3))) {
      Core.EnsureAccept(3754);
      Core.HuntMonster("boxes", "Sneevil", "Beast Crate", 6, false);
      Core.HuntMonster("pirates", "Fishwing", "Fish Scale", 6, false);
      Core.EnsureComplete(3754);
    }
    while ((!Bot.ShouldStop() && (this.FactionRank("BeastMaster") < 4))) {
      Core.EnsureAccept(3755);
      Core.HuntMonster("bamboo", "Tanuki", "Secret Scroll of Beast Commanding", 7, false);
      Core.HuntMonster("pines", "Pine Troll", "Troll\u0027s Treatise on Beasts", false);
      Core.EnsureComplete(3755);
    }
    while ((!Bot.ShouldStop() && (this.FactionRank("BeastMaster") < 6))) {
      Core.EnsureAccept(3756);
      Core.HuntMonster("mafic", "Living Fire", "Living Flame Core", 6, false);
      Core.HuntMonster("elemental", "Mana Imp", "Mana Manipulation Orb", 5, false);
      Core.EnsureComplete(3756);
    }
    Core.SavedState(true, "pyramid");
    while ((!Bot.ShouldStop() && (this.FactionRank("BeastMaster") < rank))) {
      Core.EnsureAccept(3757);
      Core.HuntMonster("pyramid", "Golden Scarab", "Gleaming Gems of Containment", 16, false);
      Core.HuntMonster("dreamnexus", "Solar Phoenix", "Bright Binding of Submission", 16, false);
      Core.EnsureComplete(3757);
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  BlacksmithingREP(rank = 10, UseGold = false, BulkFarmGold = false) {
    if ((this.FactionRank("Blacksmithing") >= rank)) {
      return;
    }
    this.ToggleBoost(BoostType.Reputation);
    Core.EquipClass(ClassType.Farm);
    Core.Logger(`Farming rank ${rank}`);
    if (UseGold) {
      Core.Logger("Using Gold Method");
      Core.SavedState(true, "alchemyacademy");
      Core.Unbank("Gold Voucher 500k");
      while ((!Bot.ShouldStop() && (this.FactionRank("Blacksmithing") < rank))) {
        Core.EnsureAccept(8737);
        let targetRep = ((this.RepThresholds || []).find((x => (x.Rank === Math.Clamp(rank, 1, 10)))) ?? null).RepRequired;
        let remainingRepXP = Math.Max(0, (targetRep - this.TotalFactionRep("Blacksmithing")));
        let itemsNeeded = Math.Max(1, (((remainingRepXP + 999)) / 1000));
        let currentQuantity = Bot.Inventory.GetQuantity("Gold Voucher 500k");
        Core.Logger(`Blacksmithing rep needed for rank ${rank}: ${remainingRepXP} (${itemsNeeded} vouchers, have ${currentQuantity})`);
        let toBuy = Math.Max(0, Math.Min((itemsNeeded - currentQuantity), Math.Min(200, (300 - currentQuantity))));
        if ((toBuy > 0)) {
          let affordable = (Bot.Player.Gold() / 500000);
          if ((affordable < 1)) {
            let chunk = Math.Min(toBuy, 20);
            Core.Logger(`Not enough gold for a voucher, farming ${(chunk * 500000)} gold`);
            this.Gold((chunk * 500000));
            (affordable = (Bot.Player.Gold() / 500000));
          }
          (toBuy = Math.Min(toBuy, affordable));
          if ((toBuy > 0)) {
            Core.BuyItem("alchemyacademy", 2036, "Gold Voucher 500k", (currentQuantity + toBuy));
          }
        }
        let turnIns = Math.Min(itemsNeeded, Bot.Inventory.GetQuantity("Gold Voucher 500k"));
        if ((turnIns > 0)) {
          Core.EnsureCompleteMulti(8737, turnIns);
        }
      }
      this.ToggleBoost(BoostType.Reputation, false);
      Core.SavedState(false);
      Core.Logger("Reputation boost deactivated and state saved.");
      return;
    }
    Core.Logger("Using Non-Gold Method");
    Core.RegisterQuests(2777);
    while (((!Bot.ShouldStop() && (this.FactionRank("Blacksmithing") < 4)) && !UseGold)) {
      Core.HuntMonster("greenguardeast", "Wolf", "Furry Lost Sock", 2, false);
      Core.HuntMonster("greenguardwest", "Slime", "Slimy Lost Sock", 5, false);
    }
    Core.CancelRegisteredQuests();
    Core.RegisterQuests(8736);
    Core.EquipClass(ClassType.Solo);
    while (((!Bot.ShouldStop() && (this.FactionRank("Blacksmithing") < rank)) && !UseGold)) {
      Core.HuntMonster("hydrachallenge", "Hydra Head 25", "Hydra Scale Piece", 75, false, false);
      Core.HuntMonster("maul", "Creature Creation", "Creature Shard", false, false);
      Core.HuntMonster("towerofdoom", "Dread Klunk", "Monster Trophy", 15, false, false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
  }
  BladeofAweREP(rank = 10, farmBoA = true) {
    this.UnlockBoA();
    let targetRank = ((farmBoA && !Core.CheckInventory(17585)) ? 6 : rank);
    if (((this.FactionRank("Blade of Awe") < targetRank) || ((farmBoA && (this.FactionRank("Blade of Awe") < rank))))) {
      Core.SavedState(true, "castleundead");
      Core.EquipClass(ClassType.Farm);
      Core.Logger(`Farming rank ${(((this.FactionRank("Blade of Awe") < targetRank) ? targetRank : rank))}`);
      Core.RegisterQuests(2935);
      while ((!Bot.ShouldStop() && (((this.FactionRank("Blade of Awe") < targetRank) || ((farmBoA && (this.FactionRank("Blade of Awe") < targetRank))))))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.KillMonster("castleundead", "Enter", "Left", "Skeletal Viking");
      }
      Core.CancelRegisteredQuests();
      Core.SavedState(false);
    }
    if ((farmBoA && !Core.CheckInventory(17585))) {
      Core.BuyItem("museum", 631, 17585);
    }
  }
  UnlockBoA() {
    if (Core.isCompletedBefore(2937)) {
      return;
    }
    if (!Core.isCompletedBefore(2933)) {
      Core.Logger(`Doing Quest: [2933] - "Find the Stonewrit!"`);
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(2933);
      Core.HuntMonster("j6", "Sketchy Dragon", "Stonewrit Found!", false);
      Core.EnsureComplete(2933);
      Core.Logger(`Completed Quest: [2933] - "Find the Stonewrit!"`);
    } else {
      Core.Logger(`Already Completed: [2933] - "Find the Stonewrit!"`);
    }
    if (!Core.isCompletedBefore(2934)) {
      Core.Logger(`Doing Quest: [2934] - "Find the Handle!"`);
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(2934);
      Core.HuntMonster("gilead", "Fire Elemental", "Handle Found!", false);
      Core.EnsureComplete(2934);
      Core.Logger(`Completed Quest: [2934] - "Find the Handle!"`);
    } else {
      Core.Logger(`Already Completed: [2934] - "Find the Handle!"`);
    }
    if (!Core.isCompletedBefore(2935)) {
      Core.Logger(`Doing Quest: [2935] - "Find the Hilt!"`);
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(2935);
      Core.HuntMonster("castleundead", "Skeletal Viking", "Hilt Found!", false);
      Core.EnsureComplete(2935);
      Core.Logger(`Completed Quest: [2935] - "Find the Hilt!"`);
    } else {
      Core.Logger(`Already Completed: [2935] - "Find the Hilt!"`);
    }
    if (!Core.isCompletedBefore(2936)) {
      Core.Logger(`Doing Quest: [2936] - "Find the Blade!"`);
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(2936);
      Core.HuntMonster("hydra", "Hydra Head", "Blade Found!", false);
      Core.EnsureComplete(2936);
      Core.Logger(`Completed Quest: [2936] - "Find the Blade!"`);
    } else {
      Core.Logger(`Already Completed: [2936] - "Find the Blade!"`);
    }
    if (!Core.isCompletedBefore(2937)) {
      Core.ResetQuest(2937);
      Core.Logger(`Doing Quest: [2937] - "Find the Runes!"`);
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(2937);
      Core.KillEscherion("Runes Found!");
      Core.EnsureComplete(2937);
      Core.Logger(`Completed Quest: [2937] - "Find the Runes!"`);
    } else {
      Core.Logger(`Already Completed: [2937] - "Find the Runes!"`);
    }
  }
  BrethwrenREP(rank = 10) {
    if (((this.FactionRank("Brethwren") >= rank) || !Core.isSeasonalMapActive("birdswithharms"))) {
      return;
    }
    if (!Bot.Quests.IsAvailable(8989)) {
      Core.Logger("Quest not avaible for farm, run the complete Birds With Harms storyline script.");
      return;
    }
    Core.SavedState(true, "birdswithharms");
    this.ToggleBoost(BoostType.Reputation);
    Core.EquipClass(ClassType.Farm);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(8989);
    while ((!Bot.ShouldStop() && (this.FactionRank("Brethwren") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("birdswithharms", "Turkonian", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  BrightoakREP(rank = 10) {
    if ((this.FactionRank("Brightoak") >= rank)) {
      return;
    }
    if (!Bot.Quests.IsAvailable(4667)) {
      Core.Logger("Quest not available for farm, do Brightoak saga till Elfhame [Unlocking the Guardian\u0027s Mouth]");
      return;
    }
    Core.SavedState(true, "elfhame");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    while ((!Bot.ShouldStop() && (this.FactionRank("Brightoak") < rank))) {
      if ((Bot.Map.Name() !== "elfhame")) {
        Core.Join("elfhame");
        Bot.Wait.ForMapLoad("elfhame");
      }
      if (!Bot.Quests.IsInProgress(4667)) {
        Bot.Quests.Accept(4667);
        Bot.Wait.ForQuestAccept(4667);
      }
      Bot.Map.GetMapItem(3984);
      while ((Bot.ShouldStop() && !Bot.TempInv.Contains("Puzzle Completed"))) {
        Core.Sleep();
      }
      if (Bot.Quests.CanComplete(4667)) {
        Bot.Quests.Complete(4667);
        Bot.Wait.ForQuestComplete(4667);
      }
      Core.Sleep();
    }
    Bot.Options.SkipCutscenes();
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  ChaosMilitiaREP(rank = 10) {
    if ((this.FactionRank("Chaos Militia") >= rank)) {
      return;
    }
    Core.SavedState(true, "citadel");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(5775);
    while ((!Bot.ShouldStop() && (this.FactionRank("Chaos Militia") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("citadel", "Inquisitor Guard", false);
    }
    Bot.Wait.ForQuestComplete(5775);
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  ChaosREP(rank = 10) {
    if ((this.FactionRank("Chaos") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "mountdoomskull");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(3594);
    while ((!Bot.ShouldStop() && (this.FactionRank("Chaos") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("mountdoomskull", "b1", "Left", "*", false);
    }
    Bot.Wait.ForQuestComplete(3594);
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  ChronoSpanREP(rank = 10) {
    if ((this.FactionRank("ChronoSpan") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.SavedState(true, "thespan");
    Core.RegisterQuests(2204);
    while ((!Bot.ShouldStop() && (this.FactionRank("ChronoSpan") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("thespan", "r6", "Left", "Moglin Ghost", "Tin of Ghost Dust", 2, false);
      Core.KillMonster("thespan", "r4", "Left", "Minx Fairy", "8 oz Fairy Glitter", 3, false);
      Core.KillMonster("thespan", "r4", "Left", "Tog", "Tog Fang", 4, false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  CraggleRockREP(rank = 10) {
    if ((this.FactionRank("CraggleRock") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.SavedState(true, "wanders");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.AddDrop("Empowered Voidstone");
    Core.RegisterQuests(7277);
    Core.Join("wanders");
    while ((!Bot.ShouldStop() && (this.FactionRank("CraggleRock") < rank))) {
      for (const mob of __iter((Bot.Monsters.MapMonsters || []).filter((x => (x.ID === 560))))) {
        while ((Bot.Player.Cell() !== mob.Cell)) {
          Core.Jump(mob.Cell, "Left");
          Core.Sleep();
        }
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Bot.Combat.Kill(mob.MapID);
        Core.Sleep();
        if ((this.FactionRank("CraggleRock") >= rank)) {
          break;
        }
      }
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
    Core.CancelRegisteredQuests();
  }
  DeathPitArenaREP(rank = 10) {
    if ((this.FactionRank("Death Pit Arena") >= rank)) {
      return;
    }
    if (!Bot.Quests.IsAvailable(5154)) {
      Core.Logger("Quest not available for farm, do the Death Pit Arena saga and unlock the quest [Pax Defeated]");
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.SavedState(true, "deathpit");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    while ((!Bot.ShouldStop() && (this.FactionRank("Death Pit Arena") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.EnsureAccept(5153);
      Core.HuntMonster("deathpit", "General Hun\u0027Gar", "General Hun\u0027Gar Defeated", false);
      Core.EnsureComplete(5153);
    }
    Bot.Wait.ForQuestComplete(5153);
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  DiabolicalREP(rank = 10) {
    if ((this.FactionRank("Diabolical") >= rank)) {
      return;
    }
    if (!Bot.Quests.IsUnlocked(7877)) {
      Core.EnsureAccept(7875);
      Core.HuntMonster("timevoid", "Unending Avatar", "Everlasting Scale");
      Core.EnsureComplete(7875);
      Core.EnsureAccept(7876);
      Core.HuntMonster(`twilightedge`, "ChaosWeaver Warrior", "Chaotic Arachnid\u0027s Flesh");
      Core.EnsureComplete(7876);
    }
    Core.EquipClass(ClassType.Solo);
    Core.SavedState(true, "mudluk");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    while ((!Bot.ShouldStop() && (this.FactionRank("Diabolical") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.EnsureAccept(7877);
      Core.HuntMonster("mudluk", "Tiger Leech", "Swamped Leech Tooth", false);
      Core.EnsureComplete(7877);
    }
    Bot.Wait.ForQuestComplete(7877);
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  SkyeREP(rank = 10) {
    if (!Core.isCompletedBefore(9125)) {
      Core.Logger("Quest \u0022Your Hero [9125]\u0022 Not complete (Run \u002209SeaVoice\u0022), cannot continue the rep");
      return;
    }
    if ((this.FactionRank("Skye") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "balemorale");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(9709, 9710, 9711, 9717);
    while ((!Bot.ShouldStop() && (this.FactionRank("Skye") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("balemorale", "r10", "Bottom", "*", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  DoomWoodREP(rank = 10) {
    if ((this.FactionRank("DoomWood") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "shadowfallwar");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(1151, 1152, 1153);
    while ((!Bot.ShouldStop() && (this.FactionRank("DoomWood") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("shadowfallwar", "Garden1", "Left", "*", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  DreadfireREP(rank = 10) {
    if ((this.FactionRank("Dreadfire") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "shadowfallwar");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(5697);
    while ((!Bot.ShouldStop() && (this.FactionRank("Dreadfire") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("dreadfire", "r13", "Bottom", "Arcane Crystal", false);
    }
    Bot.Wait.ForQuestComplete(5697);
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  DreadrockREP(rank = 10) {
    if ((this.FactionRank("Dreadrock") >= rank)) {
      return;
    }
    Core.AddDrop("Ghastly Dreadrock Blade");
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "dreadrock");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(4863, 4862, 4865, 4868);
    while ((!Bot.ShouldStop() && (this.FactionRank("Dreadrock") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("dreadrock", "r3", "Bottom", "*", false);
    }
    Bot.Wait.ForQuestComplete(4868);
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  DruidGroveREP(rank = 10) {
    if ((this.FactionRank("Druid Grove") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "bloodtusk");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(3049);
    while ((!Bot.ShouldStop() && (this.FactionRank("Druid Grove") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("bloodtusk", "Crystal-Rock", false);
    }
    Bot.Wait.ForQuestComplete(3049);
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  DwarfholdREP(rank = 10) {
    if ((this.FactionRank("Dwarfhold") >= rank)) {
      return;
    }
    if (!Bot.Quests.IsUnlocked(320)) {
      Core.EnsureAccept(319);
      Core.GetMapItem(56, 7, "tavern");
      Core.EnsureComplete(319);
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "pines");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    while ((!Bot.ShouldStop() && (this.FactionRank("Dwarfhold") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.EnsureAcceptmultiple([320, 321]);
      Core.KillMonster("pines", "Enter", "Right", "Pine Grizzly", "Bear Skin", 5, false);
      Core.KillMonster("pines", "Enter", "Right", "Red Shell Turtle", "Red Turtle Shell", 5, false);
      Core.EnsureComplete([320, 321]);
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  ElementalMasterREP(rank = 10) {
    if ((this.FactionRank("Elemental Master") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    if (!Core.isCompletedBefore(3052)) {
      Core.EnsureAccept(3052);
      Core.GetMapItem(1921, 1, "dragonrune");
      Core.GetMapItem(1922, 1, "dragonrune");
      Core.GetMapItem(1923, 1, "dragonrune");
      Core.GetMapItem(1924, 1, "dragonrune");
      Core.EnsureComplete(3052);
    }
    let elementalItems = ({});
    if ((!Bot.Quests.IsDailyComplete(3299) && Core.IsMember)) {
      Core.Logger("Doing daily first.");
      Core.EnsureAccept(3299);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("gilead", "Water Elemental", "Water Drop", 6);
      Core.HuntMonster("gilead", "Fire Elemental", "Flame", 6);
      Core.HuntMonster("gilead", "Wind Elemental", "Breeze", 6);
      Core.HuntMonster("gilead", "Earth Elemental", "Stone", 6);
      Core.EnsureComplete(3299);
    }
    Core.Logger((!Core.IsMember ? "Daily is mem only, Onto the Farm" : "Daily complete, onto the farm."));
    Core.SavedState(true, "gilead");
    while ((!Bot.ShouldStop() && (this.FactionRank("Elemental Master") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.EnsureAcceptmultiple([3050, 3298]);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonsterMulti("gilead", "Water Elemental", [["Water Core", 1, true], ["Water Drop", 5, true]], false);
      Core.HuntMonsterMulti("gilead", "Fire Elemental", [["Fire Core", 1, true], ["Flame", 5, true]], false);
      Core.HuntMonsterMulti("gilead", "Wind Elemental", [["Air Core", 1, true], ["Breeze", 5, true]], false);
      Core.HuntMonsterMulti("gilead", "Earth Elemental", [["Earth Core", 1, true], ["Stone", 5, true]], false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("gilead", "Mana Elemental", "Mana Core", false);
      Core.EnsureComplete([3050, 3298]);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  EmberseaREP(rank = 10) {
    if ((this.FactionRank("Embersea") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "fireforge");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    let DoEasyMethod = Core.isCompletedBefore(4080);
    Core.RegisterQuests((DoEasyMethod ? 4080 : 4228));
    if (DoEasyMethod) {
      while ((!Bot.ShouldStop() && (this.FactionRank("Embersea") < rank))) {
        if ((Bot.Map.Name() !== "Pyrewatch")) {
          Core.Join("Pyrewatch");
        }
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        if (!Bot.TempInv.Contains(28575, 4)) {
          Bot.Map.GetMapItem(3162);
        }
        Bot.Sleep(500);
      }
    } else {
      while ((!Bot.ShouldStop() && (this.FactionRank("Embersea") < rank))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.HuntMonsterMapID("fireforge", 4, false);
      }
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.CancelRegisteredQuests();
    Core.SavedState(false);
  }
  EternalREP(rank = 10) {
    if ((this.FactionRank("Eternal") >= rank)) {
      return;
    }
    if (!Bot.Quests.IsAvailable(5198)) {
      Core.Logger("Can\u0027t do farming quest [Sphynxes are Riddled with Gems] (/fourdpyramid)", true);
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "fourdpyramid");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    while ((!Bot.ShouldStop() && (this.FactionRank("Eternal") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.EnsureAccept(5198);
      Core.HuntMonsterMapID("fourdpyramid", 19, "White Gem", 2, false);
      Core.HuntMonsterMapID("fourdpyramid", 20, "Black Gem", 2, false);
      Core.EnsureComplete(5198);
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  EtherStormREP(rank = 10) {
    if ((this.FactionRank("Etherstorm") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "etherwardes");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(3494);
    while ((!Bot.ShouldStop() && (this.FactionRank("Etherstorm") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("waterstorm", "r5", "Left", "*");
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  EvilREP(rank = 10) {
    if ((this.FactionRank("Evil") >= rank)) {
      return;
    }
    Core.ChangeAlignment(Alignment.Evil);
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.SavedState(true, "swordhavenbridge");
    Core.RegisterQuests(364);
    while ((!Bot.ShouldStop() && (this.FactionRank("Evil") < 4))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("swordhavenbridge", "Slime", "Youthanize", false);
    }
    Core.CancelRegisteredQuests();
    Core.SavedState(false);
    Core.SavedState(true, (Core.IsMember ? "sleuthhound" : "castleundead"));
    Core.RegisterQuests(367);
    while ((!Bot.ShouldStop() && (this.FactionRank("Evil") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      if (Core.IsMember) {
        Core.EnsureAccept(366);
        Core.HuntMonster("sleuthhound", "Chair", "Chair", 4, false);
        Core.HuntMonster("sleuthhound", "Table", "Table", 2, false);
        Core.HuntMonster("sleuthhound", "Bookcase", "Bookcase", false);
        Core.EnsureComplete(366);
      } else {
        Core.KillMonster("castleundead", "Enter", "Left", "*");
      }
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
  }
  FishingREP(rank = 10, shouldDerp = false, trashBait = true, getBoosts = true) {
    const __self = this;
    if (((this.FactionRank("Fishing") >= rank) && !shouldDerp)) {
      if (trashBait) {
        Core.TrashCan("Fishing Bait", "Fishing Dynamite");
      }
      return;
    }
    if (!Bot.Reputation.FactionList.Exists((f => (f.Name === "Fishing")))) {
      Core.TrashCan(["Fishing Bait", "Fishing Dynamite"]);
      this.GetBaitandDynamite(0, 1);
    }
    let waitTimer = 3500;
    let successful = 1;
    let startingRep = this.FactionRep("Fishing");
    let currentRep = startingRep;
    let hitDerp = false;
    let derpFound = false;
    let receivedCastWait = false;
    let receivedCatchResult = false;
    Core.AddDrop("Fishing Bait", "Fishing Dynamite");
    Core.EquipClass(ClassType.Farm);
    Core.Logger(`Farming Fishing rank ${rank}`);
    (Bot.Events.ExtensionPacketReceived += FishingWaiter);
    try {
      while ((!Bot.ShouldStop() && ((shouldDerp || (this.FactionRank("Fishing") < rank))))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        if ((shouldDerp && ((Core.HasAchievement(14) || Core.HasWebBadge("Derp Moosefish"))))) {
          (derpFound = true);
          break;
        }
        this.GetBaitandDynamite(0, 50);
        Core.Join("fishing");
        Bot.Wait.ForCellChange("Enter");
        Bot.Wait.ForTrue((() => Bot.Player.IsLoggedIn()), 20);
        Core.Logger("Fishing With: Dynamite");
        while (((!Bot.ShouldStop() && Core.CheckInventory("Fishing Dynamite")) && ((shouldDerp || (this.FactionRank("Fishing") < rank))))) {
          (hitDerp = false);
          (receivedCastWait = false);
          (receivedCatchResult = false);
          Core.Sleep(1000);
          Core.Logger("Casting Dynamite...");
          Bot.Send.Packet("%xt%zm%FishCast%1%Dynamite%30%");
          if (!Bot.Wait.ForTrue((() => receivedCastWait), 10)) {
            Core.Logger("Timed out waiting for castWait packet.");
            continue;
          }
          Core.Logger(`Cast timer received: ${waitTimer}ms | Derp: ${hitDerp}`);
          Core.Sleep(waitTimer);
          if (shouldDerp) {
            Core.Sleep(1000);
          }
          Core.Logger(`Getting fish... Derp flag: ${String(String(hitDerp) || "").toLowerCase()}`);
          Bot.Send.Packet(`%xt%zm%getFish%1%${String(String(hitDerp) || "").toLowerCase()}%`);
          if (!Bot.Wait.ForTrue((() => receivedCatchResult), 10)) {
            Core.Logger("Timed out waiting for CatchResult; skipping result evaluation.");
            continue;
          }
          (currentRep = this.FactionRep("Fishing"));
          if ((shouldDerp && hitDerp)) {
            (derpFound = true);
            Core.Logger("Derp Moosefish detected!");
            break;
          }
          if ((rank <= 10)) {
            Core.Logger(`Dynamite cast completed [x${successful++}]`);
            (startingRep = currentRep);
          }
        }
        if (derpFound) {
          break;
        }
      }
    } finally {
      (Bot.Events.ExtensionPacketReceived -= FishingWaiter);
      if (trashBait) {
        Core.TrashCan(["Fishing Bait", "Fishing Dynamite"]);
      }
    }
    function FishingWaiter(packet) {
      let parameters = packet["params"];
      if ((parameters == null)) {
        return;
      }
      let type = (((__c => __c == null ? null : String(__c))(parameters.type)) ?? "");
      if ((type !== "json")) {
        return;
      }
      let data = parameters.dataObj;
      if ((data == null)) {
        return;
      }
      let cmd = (((__c => __c == null ? null : String(__c))(data.cmd)) ?? "");
      switch (cmd) {
        case "castWait":
          if ((!(data.wait == null))) {
            (waitTimer = parseInt(data.wait, 10));
          }
          (hitDerp = ((!(data.derp == null)) && Convert.ToBoolean(data.derp)));
          (receivedCastWait = true);
          Core.Logger(`Derp Moosefish: ${hitDerp}, CatchTimer: ${waitTimer}ms`);
          break;
        case "CatchResult":
          (receivedCatchResult = true);
          if ((data.catchResult == null)) {
            return;
          }
          for (const c of __iter(data.catchResult)) {
            if ((c == null)) {
              continue;
            }
            let action = (((__c => __c == null ? null : String(__c))(c["act"])) ?? "");
            if (!(!(action) || String(action).trim().length === 0)) {
              Core.Logger(action);
            }
            if ((!(c["myRep"] == null))) {
              let myRep = parseInt(c["myRep"], 10);
              if ((myRep !== 0)) {
                Core.Logger(`${myRep}`);
              }
            }
          }
          break;
      }
    }
  }
  GetBaitandDynamite(fishingBaitQuant, fishingDynamiteQuant) {
    const __self = this;
    if ((Core.CheckInventory("Fishing Bait", fishingBaitQuant) && Core.CheckInventory("Fishing Dynamite", fishingDynamiteQuant))) {
      return;
    }
    Core.RegisterQuests(1682);
    FarmItem("Fishing Bait", fishingBaitQuant, "greenguardwest", "West3", "Right", "Frogzard");
    FarmItem("Fishing Dynamite", fishingDynamiteQuant, "greenguardwest", "West4", "Right", "Slime");
    Core.CancelRegisteredQuests();
    Core.Logger("Returning to Fishing Map");
    function FarmItem(itemName, quantity, map, cell, pad, monster) {
      if ((quantity <= 0)) {
        return;
      }
      Core.KillMonster(map, cell, pad, monster, itemName, quantity, false);
      Bot.Wait.ForPickup(itemName);
    }
  }
  GetFish(itemID, quant, quest) {
    if (Core.CheckInventory(itemID, quant)) {
      return;
    }
    let reward = ((__c => __c == null ? null : __c.Rewards.Find((x => (x.ID === itemID))))(Core.EnsureLoad(quest)));
    if ((reward != null)) {
      Core.FarmingLogger(reward.Name, quant);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory(itemID, quant))) {
      if (!Core.CheckInventory("Fishing Dynamite")) {
        this.GetBaitandDynamite(0, 20);
      }
      Core.Join("fishing");
      while (((!Bot.ShouldStop() && Core.CheckInventory("Fishing Dynamite")) && !Core.CheckInventory(itemID, quant))) {
        let CurrentDynamiteQuant = Bot.Inventory.GetQuantity("Fishing Dynamite");
        Bot.Send.Packet(`%xt%zm%FishCast%1%Dynamite%30%`);
        Core.Sleep(3500);
        Bot.Wait.ForTrue((() => (CurrentDynamiteQuant === (CurrentDynamiteQuant - 1))), 20);
        Core.SendPackets(`%xt%zm%getFish%1%false`);
        Core.Logger(`Dynamite: ${Bot.Inventory.GetQuantity("Fishing Dynamite")} Fish: ${Bot.TempInv.GetQuantity(itemID)}/${quant}`);
      }
    }
  }
  DeathPitBrawlREP(rank = 10) {
    if ((this.FactionRank("Death Pit Brawl") >= rank)) {
      return;
    }
    Core.Logger(`Farming "DeathPitBrawlREP" rank ${rank}`);
    Core.AddDrop("Death Pit Token");
    Core.EquipClass(ClassType.Solo);
    this.ToggleBoost(BoostType.Reputation);
    Core.ToggleAggro(false);
    if (Core.isCompletedBefore(5157)) {
      Core.Logger("Checking if farm quests are unlocked--");
      if (!Core.isCompletedBefore(5155)) {
        Core.EnsureAccept(5155);
        this.DeathPitToken(1, true);
        Core.EnsureComplete(5155);
      }
      if (!Core.isCompletedBefore(5156)) {
        Core.EnsureAccept(5156);
        this.DeathPitToken(15, true);
        Core.EnsureComplete(5156);
      }
      if (!Core.isCompletedBefore(5157)) {
        Core.EnsureAccept(5157);
        this.DeathPitToken("Brawler Token", 3, true, true);
        this.DeathPitToken("Restorer Token", 4, true, true);
        Core.EnsureComplete(5157);
      }
    }
    Core.Logger("Rep Time");
    this.RunDeathPitBrawl();
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.ToggleAggro(true);
  }
  RunDeathPitBrawl(item = null, quant = 1, isTemp = false, rank = 10, canSoloBoss = true, ForStory = false) {
    const __self = this;
    let runTimer = __singleton("Stopwatch");
    if (!ForStory) {
      Core.RegisterQuests(Array.from(([5156, 5165] || []).filter(Bot.Quests.IsUnlocked) || []));
    }
    if ((Bot.Map.Name() === "deathpitbrawl")) {
      Core.Logger("Started in PvP map, warping to whitemap first.");
      Core.Join("whitemap");
    }
    let amulet = ((this.AcceptablePvPAmulets || []).find((name => (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((i => ((i?.Name) === name))))) ?? null);
    if ((amulet != null)) {
      Core.Unbank(amulet);
      Core.Equip(amulet);
    }
    if ((item != null)) {
      Core.FarmingLogger(item, quant, "RunDeathPitBrawl");
      if (!isTemp) {
        Core.AddDrop(item);
      }
    }
    let RunCount = 1;
    while (((!Bot.ShouldStop() && !ForStory) && (this.FactionRank("Death Pit Brawl") < rank))) {
      runTimer.Start();
      ExecuteOneBrawlRun();
      Core.Sleep(1500);
      runTimer.Stop();
      let ts = runTimer.Elapsed;
      Core.Logger(`Run #${RunCount++} completed in ${ts.Minutes}:${ts.Seconds}`);
      ReturnToBattleonAndRestart();
      runTimer.Reset();
      /* [skipped: GotoStatement] */
    }
    if ((item != null)) {
      if (((item === "Brawler Token") || (item === "Restorer Token"))) {
        (canSoloBoss = false);
      }
      while (((!Bot.ShouldStop() && isTemp) ? !Bot.TempInv.Contains(item, quant) : !Bot.Inventory.Contains(item, quant))) {
        let startQuant = (isTemp ? Bot.TempInv.GetQuantity(item) : Bot.Inventory.GetQuantity(item));
        ExecuteOneBrawlRun();
        Bot.Wait.ForTrue((() => (((isTemp ? Bot.TempInv.GetQuantity(item) : Bot.Inventory.GetQuantity(item))) > startQuant)), 40);
        let updatedQuant = (isTemp ? Bot.TempInv.GetQuantity(item) : Bot.Inventory.GetQuantity(item));
        Bot.Log(`Updating ${item} Quant`);
        while ((!Bot.ShouldStop() && (updatedQuant <= startQuant))) {
          Core.Sleep(500);
          (updatedQuant = (isTemp ? Bot.TempInv.GetQuantity(item) : Bot.Inventory.GetQuantity(item)));
          Bot.Sleep(500);
          Bot.Log(`${item} Quant Update Failed`);
        }
        Bot.Log(`${item} Quant Updated`);
        Core.FarmingLogger(item, quant);
        runTimer.Stop();
        let ts = runTimer.Elapsed;
        Core.Logger(`Run #${RunCount++} completed in ${ts.Minutes}:${ts.Seconds}`);
        runTimer.Reset();
        ReturnToBattleonAndRestart();
        /* [skipped: GotoStatement] */
      }
    }
    for (const reward of __iter(["Yoshino\u0027s Citrine", "The Secret 4"])) {
      if (((item !== reward) && Bot.Inventory.Contains(reward))) {
        Core.ToBank(reward);
      }
    }
    function ExecuteOneBrawlRun() {
      while ((!Bot.ShouldStop() && (Bot.Map.Name() !== "deathpitbrawl"))) {
        Bot.Map.Join("deathpitbrawl-999999", "Enter0", "Spawn", false);
        Bot.Wait.ForMapLoad("deathpitbrawl");
      }
      Core.PvPMove(5, "Morale0C", 228, 291);
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(4, "Morale0B", 936, 397);
      Core.PvPMove(7, "Morale0A", 946, 394);
      Core.PvPMove(9, "Crosslower", 948, 400);
      Core.PvPMove(14, "Crossupper", 903, 324);
      Core.PvPMove(18, "Resource1A", 482, 295);
      Core.PVPKilling();
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(20, "Resource1B", 938, 400);
      Core.PVPKilling();
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(21, "Resource1A", 9, 435);
      Core.PvPMove(19, "Crossupper", 461, 315);
      Core.PvPMove(17, "Crosslower", 54, 339);
      Core.PvPMove(15, "Morale1A", 509, 286);
      Core.PVPKilling();
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(23, "Morale1B", 941, 406);
      Core.PVPKilling();
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(25, "Morale1C", 938, 405);
      Core.PVPKilling();
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(28, "Captain1", 943, 404);
      Core.PVPKilling();
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      }
      return;
      while (!Bot.ShouldStop()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 100);
        Bot.Map.Join("battleon-100000", false);
        Bot.Wait.ForMapLoad("battleon");
        Core.Sleep(1500);
        return;
      }
    }
    function ReturnToBattleonAndRestart() {
      while ((!Bot.ShouldStop() && (Bot.Map.Name() !== "battleon"))) {
        Bot.Combat.CancelTarget();
        Bot.Map.Join("battleon-100000", false);
        Bot.Wait.ForMapLoad("battleon");
        if ((Bot.Map.Name() === "battleon")) {
          return;
        }
        Core.Sleep(1500);
      }
    }
  }
  DeathPitToken(item = "Death Pit Token", quant = 30, isTemp = false, ForStory = false) {
    if (Core.CheckInventory(item, quant)) {
      return;
    }
    this.RunDeathPitBrawl(item, quant, isTemp, 1, ForStory);
  }
  FaerieCourtREP(rank = 10) {
    if ((this.FactionRank("Faerie Court") >= rank)) {
      return;
    }
    Core.JumpWait();
    Bot.Map.Join("rainbow");
    if ((Bot.Map.Name() !== "rainbow")) {
      Core.Logger("Can\u0027t level FaerieCourt, as it\u0027s seasonal");
      return;
    }
    Core.Logger(`Farming rank ${rank}`);
    this.ToggleBoost(BoostType.Reputation);
    Core.SavedState(true, ((this.FactionRank("Faerie Court") < 8) ? "rainbow" : "faegrove"));
    Core.RegisterQuests(6775, 6779);
    while ((!Bot.ShouldStop() && (this.FactionRank("Faerie Court") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      if ((this.FactionRank("Faerie Court") < 8)) {
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("rainbow", "Lucky Harms", "Four Leaf Clover", 3, false);
      }
      if ((this.FactionRank("Faerie Court") >= 8)) {
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("faegrove", "Dark Sylphdrake", "Silver Sylph Feather", false);
      }
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  GlaceraREP(rank = 10) {
    if ((this.FactionRank("Glacera") >= rank)) {
      return;
    }
    if (!Core.isCompletedBefore(5601)) {
      Core.Logger("Farming Quests are not unlocked, Please run: \u0022Story/Glacera.cs\u0022");
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "icewindwar");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    if ((Core.FarmClass === "Generic")) {
      Core.Logger(("FarmClass not set in CBO (options \u003E corebot \u003E tab 2),\n" + "so you\u0027ll be getting *very* low Rep Rates without a multi-target class."));
    }
    Core.RegisterQuests(5597, 5598, 5599, 5600);
    while ((!Bot.ShouldStop() && (this.FactionRank("Glacera") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("icewindwar", "r5", "Left", "*", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  GoodREP(rank = 10) {
    if ((this.FactionRank("Good") >= rank)) {
      return;
    }
    Core.ChangeAlignment(Alignment.Good);
    Core.EquipClass(ClassType.Farm);
    if (!Core.isCompletedBefore(1955)) {
      Core.Logger("/PoisonForest story not complete! You\u0027ll be doing the lower reputation reward quest. (just run the GoodRep.cs it will complete the story for you, then come back to this)");
      Core.SavedState(true, (!Core.isCompletedBefore(1955) ? (((this.FactionRank("Good") < 4) ? "swordhavenbridge" : (!Core.IsMember ? "castleundead" : "sewer"))) : "PoisonForest"));
    }
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    if (Core.isCompletedBefore(1955)) {
      Core.RegisterQuests(1952);
      while ((!Bot.ShouldStop() && (this.FactionRank("Good") < rank))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.HuntMonster("PoisonForest", "Burning Loyalist");
      }
      Core.CancelRegisteredQuests();
    } else {
      Core.RegisterQuests(369);
      while ((!Bot.ShouldStop() && (this.FactionRank("Good") < 4))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.KillMonster("swordhavenbridge", "Bridge", "Left", "*");
      }
      Core.CancelRegisteredQuests();
      Core.RegisterQuests((Core.IsMember ? 371 : 372));
      while ((!Bot.ShouldStop() && (this.FactionRank("Good") < rank))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        if (!Core.IsMember) {
          Core.KillMonster("castleundead", "Enter", "Spawn", "*");
        } else {
          Core.KillMonster("sewer", "End", "Left", "Grumble");
        }
      }
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  HollowbornREP(rank = 10) {
    if ((this.FactionRank("Hollowborn") >= rank)) {
      return;
    }
    Core.AddDrop("Hollow Soul");
    Core.SavedState(true, "shadowrealm");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    let StoryProgress = Bot.Quests.IsUnlocked(9865);
    if (StoryProgress) {
      Core.RegisterQuests((Core.IsMember ? 10298 : 9865));
      Core.EquipClass(ClassType.Solo);
      while ((!Bot.ShouldStop() && (this.FactionRank("Hollowborn") < rank))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.KillMonster("neotower", "r6", "Left", "Vindicator Assassin", "Vindicated Blades");
        Core.KillMonster("neotower", "r7", "Right", "Vindicator BeastTamer", "Vindicated Chain");
        Core.KillMonster("neotower", "r10", "Right", "Vindicator Priest", "Vindicated Scripture");
        Bot.Wait.ForQuestComplete((Core.IsMember ? 10298 : 9865));
      }
    } else {
      Core.RegisterQuests(7553, 7555);
      Core.EquipClass(ClassType.Farm);
      while ((!Bot.ShouldStop() && (this.FactionRank("Hollowborn") < rank))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.KillMonster("shadowrealm", "r2", "Left", "Gargrowl", "Darkseed", 8, false);
        Core.KillMonster("shadowrealm", "r2", "Left", "Shadow Guardian", "Shadow Medallion", 5, false);
      }
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.CancelRegisteredQuests();
    Core.SavedState(false);
  }
  HorcREP(rank = 10) {
    if ((this.FactionRank("Horc") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "bloodtuskwar");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    while ((!Bot.ShouldStop() && (this.FactionRank("Horc") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.EnsureAccept(1265);
      Core.HuntMonster("bloodtuskwar", "Chaotic Lemurphant", "Chaorrupted Eye", 3, false);
      Core.HuntMonster("bloodtuskwar", "Chaotic Horcboar", "Chaorrupted Tentacle", 5, false);
      Core.HuntMonster("bloodtuskwar", "Chaotic Chinchilizard", "Chaorrupted Tusk", 5, false);
      Core.EnsureComplete(1265);
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  LoremasterREP(rank = 10) {
    if ((this.FactionRank("Loremaster") >= rank)) {
      return;
    }
    this.Experience(15);
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.EquipClass(ClassType.Farm);
    if (Core.IsMember) {
      Core.SavedState(true, "wardwarf");
      if ((this.FactionRank("Loremaster") < 3)) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.Logger("Geting r3 Loremaster rep for the member quests");
        Core.RegisterQuests(7505);
        while ((!Bot.ShouldStop() && (this.FactionRank("Loremaster") < 3))) {
          Core.HuntMonster("wardwarf", "Drow Assassin", "Poisoned Dagger", 4, false);
          Core.HuntMonster("wardwarf", "D\u0027wain Jonsen", "Scroll: Opportunity\u0027s Strike", false);
          Bot.Wait.ForActionCooldown(GameActions.TryQuestComplete);
          Bot.Wait.ForActionCooldown(GameActions.AcceptQuest);
          Bot.Wait.ForQuestAccept(7505);
        }
      }
      Core.SavedState(false);
      if (!Core.isCompletedBefore(3032)) {
        Core.Logger("Unlocking farming quest.");
        Core.EnsureAccept(3029);
        Core.KillMonster("druids", "r2", "Left", "Void Bear", "Voidstone", 6);
        Core.EnsureComplete(3029);
        Core.EnsureAccept(3030);
        Core.KillMonster("druids", "r6", "Left", "Void Larva", "Void Larvae Death Cry", 4);
        Core.EnsureComplete(3030);
        Core.EnsureAccept(3031);
        Core.KillMonster("druids", "r6", "Left", "Void Ghast", "Ghast\u0027s Death Cry", 4);
        Core.EnsureComplete(3031);
        Core.EnsureAccept(3032);
        Core.KillMonster("druids", "r5", "Left", "Young Void Giant", false);
        Core.EnsureComplete(3032);
      }
      Core.Logger("Member perquisite quests finished.");
      Core.SavedState(true, "druids");
      Core.EquipClass(ClassType.Solo);
      Core.RegisterQuests(3032);
      while ((!Bot.ShouldStop() && (this.FactionRank("Loremaster") < rank))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.KillMonster("druids", "r5", "Left", "Young Void Giant", false);
        Bot.Wait.ForActionCooldown(GameActions.TryQuestComplete);
        Bot.Wait.ForActionCooldown(GameActions.AcceptQuest);
        Bot.Wait.ForQuestAccept(3032);
      }
      Core.SavedState(false);
    } else {
      Core.RegisterQuests(7505);
      Core.SavedState(true, "whitemap");
      while ((!Bot.ShouldStop() && (this.FactionRank("Loremaster") < rank))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.HuntMonster("wardwarf", "Drow Assassin", "Poisoned Dagger", 4, false);
        Core.HuntMonster("wardwarf", "D\u0027wain Jonsen", "Scroll: Opportunity\u0027s Strike", false);
        Bot.Wait.ForActionCooldown(GameActions.TryQuestComplete);
        Bot.Wait.ForActionCooldown(GameActions.AcceptQuest);
        Bot.Wait.ForQuestAccept(7505);
      }
    }
    Bot.Quests.UnregisterQuests(3032, 7505);
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  LycanREP(rank = 10) {
    if ((this.FactionRank("Lycan") >= rank)) {
      return;
    }
    if (!Core.isCompletedBefore(537)) {
      Core.Logger("Can\u0027t do farming quest [Sanguine] (/lycan)", true);
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.SavedState(true, "lycan");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(537);
    while ((!Bot.ShouldStop() && (this.FactionRank("Lycan") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("lycan", "Sanguine", "Sanguine Mask", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  InfernalArmyREP(rank = 10) {
    if ((this.FactionRank("Infernal Army") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "dreadfire");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(5707);
    while ((!Bot.ShouldStop() && (this.FactionRank("Infernal Army") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("dreadfire", "r10", "Left", "Living Brimstone", "Living Brimstone Defeated", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  MonsterHunterREP(rank = 10) {
    if ((this.FactionRank("Monster Hunter") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(5849, 5850);
    if (!Core.isCompletedBefore(5850)) {
      Core.Logger("Unlocking farming quest.");
      Core.KillMonster("pilgrimage", "r5", "Left", "SpiderWing", "Spiderwing Captured", 4, false);
      Core.KillMonster("pilgrimage", "r5", "Left", "Urstrix", "Urstrix Captured", 4, false);
    }
    Core.SavedState(true, "pilgrimage");
    while ((!Bot.ShouldStop() && (this.FactionRank("Monster Hunter") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("pilgrimage", "r5", "Left", "SpiderWing", "Spiderwing Captured", 4, false);
      Core.KillMonster("pilgrimage", "r5", "Left", "Urstrix", "Urstrix Captured", 4, false);
      Core.KillMonster("pilgrimage", "r5", "Left", "Ravenous Parasite", "Ravenous Parasites Slain", 7, false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  MysteriousDungeonREP(rank = 10) {
    if ((this.FactionRank("Mysterious Dungeon") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    if (!Core.isCompletedBefore(5429)) {
      Core.EnsureAccept(5428);
      Core.GetMapItem(4803, 1, "cursedshop");
      Core.EnsureComplete(5428);
    }
    Core.SavedState(true, "cursedshop");
    Core.RegisterQuests(5429);
    while ((!Bot.ShouldStop() && (this.FactionRank("Mysterious Dungeon") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("cursedshop", "Antique Chair", "Antique Chair Defeated", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  MythsongREP(rank = 10) {
    if ((this.FactionRank("Mythsong") >= rank)) {
      return;
    }
    if (!Bot.Quests.IsUnlocked(4829)) {
      Core.Logger("Can\u0027t do farming quest (Do Lord of Chaos Kimberly)", true);
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "beehive");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(4829);
    while ((!Bot.ShouldStop() && (this.FactionRank("Mythsong") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("beehive", "Stinger", "Honey Gathered", 10, false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  NecroCryptREP(rank = 10) {
    if ((this.FactionRank("Necro Crypt") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "castleundead");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(3048);
    while ((!Bot.ShouldStop() && (this.FactionRank("Necro Crypt") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("castleundead", "Skeletal Viking", "Old Bone", 25, false);
    }
    Bot.Wait.ForQuestComplete(3048);
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  NorthpointeREP(rank = 10) {
    if ((this.FactionRank("Northpointe") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Reputation);
    Core.SavedState(true, "northpointe");
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(4027);
    while ((!Bot.ShouldStop() && (this.FactionRank("Northpointe") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("northpointe", "Grim Stalker", "Bunch of Sage", 10, false);
    }
    Bot.Wait.ForQuestComplete(4027);
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  PetTamerREP(rank = 10) {
    if ((this.FactionRank("Pet Tamer") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "greenguardwest");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(5261);
    while ((!Bot.ShouldStop() && (this.FactionRank("Pet Tamer") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("greenguardwest", "West7", "Down", "Mogzard", "Mogzard Captured", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  RavenlossREP(rank = 10) {
    if ((this.FactionRank("Ravenloss") >= rank)) {
      return;
    }
    if (!Bot.Quests.IsAvailable(3445)) {
      Core.Logger("Quest Locked Run: \u0022Story/RavenlossSaga.cs\u0022", true);
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "twilightedge");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(3445);
    while ((!Bot.ShouldStop() && (this.FactionRank("Ravenloss") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("twilightedge", "ChaosWeaver Mage", "ChaosWeaver Slain", 10, false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  SandseaREP(rank = 10) {
    if ((this.FactionRank("Sandsea") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "sandsea");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(916, 917, 919, 921, 922);
    while ((!Bot.ShouldStop() && (this.FactionRank("Sandsea") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.KillMonster("sandsea", "Enter", "Spawn", "*", false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
    Core.JumpWait();
  }
  SkyguardREP(rank = 10) {
    if ((this.FactionRank("Skyguard") >= rank)) {
      return;
    }
    if (!Core.IsMember) {
      Core.Logger("Skyguard REP is Member-Only", true);
      return;
    }
    this.MembershipDues(MemberShipsIDS.Skyguard, rank);
  }
  SomniaREP(rank = 10) {
    if ((this.FactionRank("Somnia") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "somnia");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    while ((!Bot.ShouldStop() && (this.FactionRank("Somnia") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.EnsureAcceptmultiple([7665, 7666, 7669]);
      Core.HuntMonster("somnia", "Nightspore", "Dream Truffle", 8, false);
      Core.HuntMonster("somnia", "Orpheum Elemental", "Orphium Ore", 8, false);
      Core.HuntMonster("somnia", "Dream Larva", "Dreamsilk", 5, false);
      Core.EnsureComplete(7665, 7666, 7669);
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  SpellCraftingREP(rank = 10) {
    if ((this.FactionRank("SpellCrafting") >= rank)) {
      return;
    }
    Core.AddDrop("Mystic Quills", "Mystic Parchment");
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    if ((this.FactionRank("SpellCrafting") === 0)) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.EnsureAccept(2260);
      Core.GetMapItem(1920, 1, "dragonrune");
      Core.HuntMonster("castleundead", "Skeletal Warrior", "Arcane Parchment", 13, false);
      Core.EnsureComplete(2260);
    }
    if ((this.FactionRank("SpellCrafting") < 4)) {
      Core.JoinSWF("mobius", "ChiralValley/town-Mobius-21Feb14.swf", "Slugfit", "Bottom");
      Core.HuntMonster("mobius", "Slugfit", "Mystic Quills", 10, false);
      Core.BuyItem("dragonrune", 549, "Ember Ink", 50);
      while (((!Bot.ShouldStop() && Core.CheckInventory("Ember Ink")) && (this.FactionRank("SpellCrafting") < 4))) {
        Core.ChainComplete(2299);
      }
    }
    Core.SavedState(true, "underworld");
    while ((!Bot.ShouldStop() && (this.FactionRank("SpellCrafting") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("underworld", "Skull Warrior", "Mystic Parchment", 10, false);
      Core.BuyItem("dragonrune", 549, "Hallow Ink", 50);
      while (((!Bot.ShouldStop() && Core.CheckInventory("Hallow Ink")) && (this.FactionRank("SpellCrafting") < rank))) {
        Core.ChainComplete(2322);
      }
    }
    Core.SellItem("Ember Ink", true);
    Core.SellItem("Hallow Ink", true);
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  SwordhavenREP(rank = 10) {
    if ((this.FactionRank("Swordhaven") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "castle");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    while ((!Bot.ShouldStop() && (this.FactionRank("Swordhaven") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.EnsureAcceptmultiple([3065, 3066, 3067, 3070, 3085, 3086, 3087]);
      Core.HuntMonster("castle", "Castle Spider", "Eradicated Arachnid", 10);
      Core.HuntMonster("castle", "Castle Spider", "Castle Spider Silk", 8);
      Core.HuntMonster("castle", "Castle Spider", "Castle Spider Silk Yarn", 2);
      Core.HuntMonster("castle", "Castle Wraith", "Castle Wraith Defeated", 10);
      Core.HuntMonster("castle", "Castle Wraith", "Jarred Wraith", 5);
      Core.HuntMonster("castle", "Castle Wraith", "Castle Wraith Wool", 2);
      Core.HuntMonster("castle", "Gargoyle", "Stony Plating", 6);
      Core.HuntMonster("castle", "Gargoyle", "Gargoyle Gems", 2);
      Core.HuntMonster("castle", "Dungeon Fiend", "Dungeon Fiend Hair Bow", 5);
      Core.HuntMonster("castle", "Dungeon Fiend", "Dungeon Fiend Bow Tie", 5);
      Core.HuntMonster("castle", "Dungeon Fiend", "Dungeon Fiend Textiles", 2);
      Core.EnsureComplete([3065, 3066, 3067, 3070, 3085, 3086, 3087]);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  ThunderForgeREP(rank = 10) {
    if ((this.FactionRank("ThunderForge") >= rank)) {
      return;
    }
    if (!Bot.Quests.IsAvailable(2733)) {
      Core.Logger("Quest not avaible for farm, do ThunderForge saga till Deathpits [The Chaos Eye of Vestis]");
      return;
    }
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.SavedState(true, "deathpits");
    if (!Core.IsMember) {
      Core.EquipClass(ClassType.Solo);
      Core.RegisterQuests(2733, 2734);
      while ((!Bot.ShouldStop() && (this.FactionRank("ThunderForge") < rank))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.HuntMonster("deathpits", "Wrathful Vestis", "Vestis\u0027s Chaos Eye", false);
      }
    } else {
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(2734, 2735, 2736, 2737);
      while ((!Bot.ShouldStop() && (this.FactionRank("ThunderForge") < rank))) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.HuntMonster("deathpits", "Rotting Darkblood", false);
      }
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  TreasureHunterREP(rank = 10) {
    if ((this.FactionRank("TreasureHunter") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "stalagbite");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(6593);
    while ((!Bot.ShouldStop() && (this.FactionRank("TreasureHunter") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("stalagbite", "Balboa", "Super Specific Rock", false);
      Bot.Wait.ForQuestComplete(6593);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  TrollREP(rank = 10) {
    if ((this.FactionRank("Troll") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.SavedState(true, "bloodtuskwar");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    while ((!Bot.ShouldStop() && (this.FactionRank("Troll") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.EnsureAccept(1263);
      Core.HuntMonster("bloodtuskwar", "Chaotic Lemurphant", "Chaorrupted Eye", 3, false);
      Core.HuntMonster("bloodtuskwar", "Chaotic Horcboar", "Chaorrupted Tentacle", 5, false);
      Core.HuntMonster("bloodtuskwar", "Chaotic Chinchilizard", "Chaorrupted Tusk", 5, false);
      Core.EnsureComplete(1263);
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  VampireREP(rank = 10) {
    if ((this.FactionRank("Vampire") >= rank)) {
      return;
    }
    if (!Bot.Quests.IsUnlocked(522)) {
      Core.Logger("Can\u0027t do farming quest [Twisted Paw] (/safiria)", true);
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.SavedState(true, "safiria");
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(522);
    Core.RemoveDrop("Old Moon");
    while ((!Bot.ShouldStop() && (this.FactionRank("Vampire") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("safiria", "Twisted Paw", "Twisted Paw\u0027s Head", false);
      Bot.Wait.ForActionCooldown(GameActions.TryQuestComplete);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  YewMountainsREP(rank = 10) {
    if ((this.FactionRank("Yew Mountains") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Reputation);
    Core.Logger(`Farming rank ${rank} for Yew Mountains`);
    Core.RegisterQuests((Core.IsMember ? [10345] : [10341, 10346]));
    Core.AddDrop(Array.from((Core.EnsureLoad(10342).Rewards || []).map((r => r.Name)).Concat((Core.EnsureLoad(10346).Rewards || []).map((r => r.Name))) || []));
    Core.Logger("Checking Daily Completion of \u0022Thelima Training | 10342\u0022");
    if (!Bot.Quests.IsDailyComplete(10342)) {
      Core.EnsureAccept(10342);
      Core.KillMonster("thelimacity", "r6", "Left", "*", "Thelima Soldiers Trained", 100, false);
      Core.EnsureComplete(10342);
    }
    while ((!Bot.ShouldStop() && (this.FactionRank("Yew Mountains") < rank))) {
      Core.KillMonster((!Core.IsMember ? "thelimacity" : "dwarfhold"), (!Core.IsMember ? "r6" : "New1"), (!Core.IsMember ? "Left" : "Right"), (!Core.IsMember ? "*" : "Gemrald"), false);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  YokaiREP(rank = 10) {
    if ((this.FactionRank("Yokai") >= rank)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.ToggleBoost(BoostType.Reputation);
    Core.SavedState(true, "dragonkoiz");
    Core.Logger(`Farming rank ${rank}`);
    Core.RegisterQuests(383);
    while ((!Bot.ShouldStop() && (this.FactionRank("Yokai") < rank))) {
      if (Core.CheckSaveState()) {
        Core.ExecuteSaveState();
      }
      Core.HuntMonster("dragonkoiz", "Pockey Chew", "Piece of Pockey", 3, false);
      Bot.Wait.ForActionCooldown(GameActions.TryQuestComplete);
    }
    Core.CancelRegisteredQuests();
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
  }
  SwagTokenA(quant = 100) {
    if (Core.CheckInventory("Super-Fan Swag Token A", quant)) {
      return;
    }
    Core.SavedState(true, (Core.IsMember ? "collectorlab" : "terrarium"));
    Core.FarmingLogger("Swag Token A", quant);
    Core.AddDrop("Super-Fan Swag Token A", "Super-Fan Swag Token B", "Super-Fan Swag Token C");
    if (!Core.IsMember) {
      Core.AddDrop("Super-Fan Swag Token D");
    }
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests((!Core.IsMember ? [1304, 1307] : [1310, 1312, 1313, 1314]));
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Super-Fan Swag Token A", quant))) {
      let dQuantity = Bot.Inventory.GetQuantity("Super-Fan Swag Token D");
      let cQuantity = Bot.Inventory.GetQuantity("Super-Fan Swag Token C");
      let bQuantity = Bot.Inventory.GetQuantity("Super-Fan Swag Token B");
      let aQuantity = Bot.Inventory.GetQuantity("Super-Fan Swag Token A");
      if (Core.IsMember) {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.KillMonster("collectorlab", "r2", "Left", "*", "Super-Fan Swag Token C", 200, false);
        Bot.Wait.ForPickup("Super-Fan Swag Token C");
      } else {
        if (Core.CheckSaveState()) {
          Core.ExecuteSaveState();
        }
        Core.KillMonster("terrarium", "Enter", "Spawn", "*", "Super-Fan Swag Token D", 500, false);
        Bot.Wait.ForPickup("Super-Fan Swag Token D");
      }
      this.HandleShopPurchases(Bot.Inventory.GetQuantity("Super-Fan Swag Token D"), Bot.Inventory.GetQuantity("Super-Fan Swag Token C"), Bot.Inventory.GetQuantity("Super-Fan Swag Token B"), Bot.Inventory.GetQuantity("Super-Fan Swag Token A"));
    }
    Core.CancelRegisteredQuests();
  }
  ShouldBuy(tokenType, currentQuantity, targetQuantity, maxQuantity, divisor) {
    if (this.ShopCheck()) {
      let quantityToBuy = (currentQuantity / divisor);
      if (((currentQuantity < targetQuantity) && ((quantityToBuy + currentQuantity) < maxQuantity))) {
        return true;
      }
    }
    return false;
  }
  ShopCheck() {
    Core.JumpWait();
    if ((Bot.Map.Name() !== "collection")) {
      Core.Join("Collection");
      Bot.Wait.ForMapLoad("Collection");
    }
    if ((Bot.Player.Cell() !== "Begin")) {
      Core.Jump("Begin");
      Bot.Wait.ForCellChange("Begin");
      Bot.Wait.ForCellChange("Enter");
    }
    let retry = 0;
    while ((!Bot.ShouldStop() && (Bot.Shops.ID !== 325))) {
      Bot.Shops.Load(325);
      Bot.Wait.ForActionCooldown(GameActions.LoadShop);
      Bot.Wait.ForTrue((() => (Bot.Shops.IsLoaded && (Bot.Shops.ID === 325))), 20);
      Core.Sleep(1000);
      if (((Bot.Shops.ID === 325) || (retry === 20))) {
        break;
      } else {
        retry++;
      }
    }
    (retry = 0);
    return (((Bot.Map.Name() === "collection") && Bot.Shops.IsLoaded) && (Bot.Shops.Name === "Super Fan Token Shop"));
  }
  HandleShopPurchases(dQuantity, cQuantity, bQuantity, aQuantity) {
    Core.Join("Collection");
    Bot.Wait.ForMapLoad("Collection");
    Bot.Wait.ForCellChange("Begin");
    Core.Sleep();
    let buyC = Math.Min((dQuantity / 10), (500 - cQuantity));
    if ((buyC > 0)) {
      Core.BuyItem("collection", 325, "Super-Fan Swag Token C", buyC);
      Bot.Wait.ForActionCooldown(GameActions.BuyItem);
      Bot.Wait.ForItemBuy();
    }
    Core.Sleep();
    let buyB = Math.Min((cQuantity / 10), (200 - bQuantity));
    if ((buyB > 0)) {
      Core.BuyItem("collection", 325, "Super-Fan Swag Token B", buyB);
      Bot.Wait.ForActionCooldown(GameActions.BuyItem);
      Bot.Wait.ForItemBuy();
    }
    Core.Sleep();
    let buyA = Math.Min((bQuantity / 20), (100 - aQuantity));
    if ((buyA > 0)) {
      Core.BuyItem("collection", 325, "Super-Fan Swag Token A", buyA);
      Bot.Wait.ForActionCooldown(GameActions.BuyItem);
      Bot.Wait.ForItemBuy();
    }
    Core.Sleep();
  }
  MembershipDues(faction, rank = 10) {
    if ((this.FactionRank(String(faction)) >= rank)) {
      return;
    }
    void 0;
    Core.Logger(`Membership Dues - Rep: ${faction} - Rank: ${rank}`);
    this.ToggleBoost(BoostType.Reputation);
    (Core.BankingBlackList.push(...(["Super-Fan Swag Token A", "Super-Fan Swag Token B", "Super-Fan Swag Token C", "Super-Fan Swag Token D"] || [])));
    while ((this.FactionRank(String(faction)) < rank)) {
      this.SwagTokenA((((this.RemainingFactionXp(String(faction)) / 5000)) + 1));
      Core.EnsureCompleteMulti(faction);
    }
    this.ToggleBoost(BoostType.Reputation, false);
    Core.SavedState(false);
    Bot.Options.SkipCutscenes();
  }
  FactionRank(faction) {
    if ((!(faction) || String(faction).trim().length === 0)) {
      return 0;
    }
    return Bot.Reputation.GetRank(faction);
  }
  FactionRep(faction) {
    return ((((Bot.Reputation.FactionList || []).find((f => (String(f.Name || "").toLowerCase() === String(faction || "").toLowerCase()))) ?? null)?.Rep) ?? 0);
  }
  RemainingFactionXp(faction) {
    if ((!(faction) || String(faction).trim().length === 0)) {
      return 302500;
    }
    if (((Bot.Reputation?.FactionList) == null)) {
      return 302500;
    }
    return ((((Bot.Reputation.FactionList || []).find((f => (String(f.Name || "").toLowerCase() === String(faction || "").toLowerCase()))) ?? null)?.RemainingRep) ?? 302500);
  }
  TotalFactionRep(faction) {
    if ((!(faction) || String(faction).trim().length === 0)) {
      return 0;
    }
    if (((Bot.Reputation?.FactionList) == null)) {
      return 0;
    }
    let factionObj = ((Bot.Reputation.FactionList || []).find((f => (String(f.Name || "").toLowerCase() === String(faction || "").toLowerCase()))) ?? null);
    if ((factionObj == null)) {
      return 0;
    }
    let rank = Math.Clamp(Bot.Reputation.GetRank(faction), 1, 10);
    let threshold = ((this.RepThresholds || []).find((x => (x.Rank === rank))) ?? null);
    if ((threshold == null)) {
      return 0;
    }
    return (threshold.RepRequired + factionObj.Rep);
  }
  RemainingFactionRepToMax(faction) {
    if ((!(faction) || String(faction).trim().length === 0)) {
      return this.MaxFactionRep;
    }
    if (((Bot.Reputation?.FactionList) == null)) {
      return this.MaxFactionRep;
    }
    let factionObj = ((Bot.Reputation.FactionList || []).find((f => (String(f.Name || "").toLowerCase() === String(faction || "").toLowerCase()))) ?? null);
    if ((factionObj == null)) {
      return this.MaxFactionRep;
    }
    let total = this.TotalFactionRep(faction);
    return Math.Max((this.MaxFactionRep - total), 0);
  }
  UndeadGiantUnlock() {
    if (!Core.isCompletedBefore(177)) {
      Core.Logger("Unlocking farm quest.");
      Core.EnsureAccept(183);
      Core.KillMonster("portalundead", "Enter", "Left", "Skeletal Fire Mage", "Defeated Fire Mage", 4, false);
      Core.EnsureComplete(183);
      Core.EnsureAccept(176);
      Core.HuntMonster("swordhavenundead", "Skeletal Soldier", "Slain Skeletal Soldier", 5, false);
      Core.EnsureComplete(176);
      Core.EnsureAccept(177);
      Core.HuntMonster("swordhavenundead", "Skeletal Ice Mage", "Frozen Bonehead", 6, false);
      Core.EnsureComplete(177);
    }
  }
  GetBoost(type, quantity = 1, doOnce = false) {
    let quest = (type.Equals("XP", StringComparison.OrdinalIgnoreCase) ? 1614 : 1615);
    let itemID = ((quest === 1614) ? 10850 : 10997);
    let boostName = ((quest === 1614) ? "XP Boost! (10 min)" : "REPUTATION Boost! (10 min)");
    let boostItem = ((__c => __c == null ? null : __c.Rewards.Find((x => (x.Name === boostName))))(Core.EnsureLoad(quest)));
    if ((((boostItem != null) && Core.CheckInventory(boostItem.Name, quantity)) && !doOnce)) {
      return;
    }
    Core.FarmingLogger(boostName, quantity);
    Core.AddDrop("Fishing Dynamite", ((boostItem?.Name) ?? boostName));
    Core.EquipClass(ClassType.Farm);
    if ((this.FactionRank("Fishing") < 2)) {
      Core.Logger("Fishing Rank 2 required for Boost farm quest.");
      this.FishingREP(2, false, false, false);
    }
    if (!Core.isCompletedBefore(1615)) {
      Core.EnsureAccept(1614);
      this.GetFish(10850, 30, 1614);
      Core.HuntMonster("Greenguardwest", "Slime", "Slime Sauce", false);
      Core.EnsureComplete(1614);
    }
    while ((!Bot.ShouldStop() && ((!Core.CheckInventory(boostName, quantity) || doOnce)))) {
      Core.EnsureAccept(quest);
      this.GetFish(itemID, ((quest === 1614) ? 30 : 5), quest);
      if ((quest === 1614)) {
        Core.KillMonster("greenguardwest", "West4", "Right", "Slime", "Slime Sauce");
      } else {
        Core.HuntMonster("Greenguardwest", "Frogzard", "Greenguard Seal", false);
      }
      Bot.Wait.ForPickup(((quest === 1614) ? "Slime Sauce" : "Greenguard Seal"));
      Core.EnsureComplete(quest);
    }
    if (!doOnce) {
      Core.TrashCan(["Fishing Bait", "Fishing Dynamite"]);
    }
  }
};
CoreFarms.AlchemyTraits = AlchemyTraits;
CoreFarms.prototype.AlchemyTraits = AlchemyTraits;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreFarms();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
