// Transpiled by AQMS Roslyn AST Transpiler from Story/IsleOfFotia/CoreIsleOfFotia.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreIsleOfFotia = globalThis.CoreIsleOfFotia = class CoreIsleOfFotia {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    Core.RunCore();
    Core.SetOptions(false);
  }
  CompleteALL() {
    this.Fotia();
    this.UnderRealm();
    this.Styx();
    this.Judgement();
    this.DageFortress();
  }
  Fotia() {
    let quest = null;
    if (Core.isCompletedBefore(2949)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(2942, "fotia", "Fotia Elemental");
    this.Story.KillQuest(2943, "Fotia", "Fotia Spirit");
    this.Story.KillQuest(2944, "Fotia", "Fotia Spirit");
    this.Story.KillQuest(2945, "Fotia", "Femme Cult Worshiper");
    this.Story.KillQuest(2946, "BattleUnderA", "Skeletal Fire Mage");
    this.Story.KillQuest(2947, "BattleUnderA", "Skeletal Ice Mage");
    if (!this.Story.QuestProgression(2948)) {
      Core.EnsureAccept(2948);
      Core.KillMonster("evilwarnul", "r2", "Down", "*", "Archfiend\u0027s Favor", 50, false);
      Core.EnsureComplete(2948);
    }
    if (!this.Story.QuestProgression(2949)) {
      Core.EnsureAccept(2949);
      this.Story.MapItemQuest(2949, "Fotia", 1838);
      Core.HuntMonster("Fotia", "Amia the Cult Leader", "Amia Defeated");
      Bot.Wait.ForCellChange("Cut2");
      if ((Bot.Player.Cell() === "r2")) {
        Core.JumpWait();
      }
      if (((Bot.Quests.TryGetQuest(2949, null) && (quest != null)) && quest.Active)) {
        Core.EnsureComplete(quest.ID);
        Bot.Wait.ForActionCooldown(Skua.Core.Models.GameActions.TryQuestComplete);
      } else {
        if ((quest != null)) {
          Bot.Wait.ForActionCooldown(Skua.Core.Models.GameActions.TryQuestComplete);
          Bot.Wait.ForQuestComplete(quest.ID);
        } else {
          Core.Logger("Quest not found, stopping bot.", true);
          return;
        }
      }
    }
  }
  UnderRealm() {
    if (Core.isCompletedBefore(3019)) {
      return;
    }
    this.Fotia();
    this.Story.PreLoad(this);
    this.Story.KillQuest(3010, "UnderRealm", "Underworld Soul");
    this.Story.KillQuest(3011, "UnderRealm", "Grief");
    this.Story.KillQuest(3012, "UnderRealm", "Anxiety");
    this.Story.KillQuest(3013, "UnderRealm", "Disease");
    this.Story.KillQuest(3014, "UnderRealm", "Old Age");
    this.Story.KillQuest(3015, "UnderRealm", "Fear");
    this.Story.KillQuest(3016, "UnderRealm", "Hunger");
    this.Story.KillQuest(3017, "UnderRealm", "Death");
    this.Story.KillQuest(3018, "UnderRealm", "Agony");
    this.Story.KillQuest(3019, "UnderRealm", "Sleep");
  }
  Styx() {
    if (Core.isCompletedBefore(3025)) {
      return;
    }
    this.UnderRealm();
    this.Story.PreLoad(this);
    this.Story.KillQuest(3022, "Styx", "Sullen Soul");
    this.Story.KillQuest(3023, "Styx", "Wrathful Soul");
    this.Story.KillQuest(3024, "Styx", "Styx Hydra");
    this.Story.KillQuest(3025, "Styx", "Cerberus");
  }
  Judgement() {
    if (Core.isCompletedBefore(3042)) {
      return;
    }
    this.Styx();
    this.Story.PreLoad(this);
    this.Story.KillQuest(3034, "Judgement", "Underworld Imp");
    this.Story.KillQuest(3035, "Judgement", "Raven");
    if (!this.Story.QuestProgression(3036)) {
      this.FlowerPower("Delivered Asphodel Flower", 8, true);
    }
    this.Story.MapItemQuest(3038, "Judgement", 1914);
    (Bot.Lite.DisableMonsterAnimation = true);
    this.Story.KillQuest(3039, "Judgement", "Rhadamanthys");
    this.Story.KillQuest(3040, "Judgement", "Minos");
    this.Story.KillQuest(3041, "Judgement", "Aeacus");
    this.Story.KillQuest(3042, "Judgement", "Ultra Aeacus");
    (Bot.Lite.DisableMonsterAnimation = false);
  }
  DageFortress(map = false) {
    if ((map && Core.CheckInventory("Palace Map"))) {
      return;
    }
    if ((Core.isCompletedBefore(4258) && !map)) {
      return;
    }
    this.Judgement();
    this.Story.PreLoad(this);
    this.Story.KillQuest(4249, "DageFortress", "Sullied Master");
    if (!this.Story.QuestProgression(4250)) {
      Core.EnsureAccept(4250);
      Core.GetMapItem(3406, 1, "DageFortress");
      Core.HuntMonster("dagefortress", "Tainted Seneschal", "Skeleton Key", 1);
      Core.EnsureComplete(4250);
    }
    if ((!this.Story.QuestProgression(4251) || ((map && !Core.CheckInventory("Compass Stone"))))) {
      this.CompassStone();
    }
    if (((map && !Core.CheckInventory("Palace Map")) || !this.Story.QuestProgression(4255))) {
      if (!map) {
        Core.EnsureAccept(4255);
      }
      this.CompassStone();
      this.PalaceMap();
      if (map) {
        return;
      }
      Core.EnsureComplete(4255);
    }
    this.Story.MapItemQuest(4256, "DageFortress", 3404);
    this.Story.KillQuest(4258, "DageFortress", "Grrrberus");
  }
  FlowerPower(item = null, quant = 1, isTemp = false) {
    Core.EnsureAccept(3036);
    while ((!Bot.ShouldStop() && ((isTemp ? !Bot.TempInv.Contains("Delivered Asphodel Flower", quant) : !Bot.Inventory.Contains("Delivered Asphodel Flower", quant))))) {
      if ((Bot.Map.Name() !== "judgement")) {
        Core.Join("judgement");
        Bot.Wait.ForActionCooldown(Skua.Core.Models.GameActions.Transfer);
      }
      if ((Bot.Player.Cell() !== "r5")) {
        Core.Jump("r5", "Left");
        Bot.Wait.ForCellChange("r5");
        Bot.Player.SetSpawnPoint();
      }
      for (const mob of __iter((Bot.Monsters.CurrentAvailableMonsters || []).filter((x => ((x != null) && String(x.Name || "").toLowerCase().endsWith(String("Mourner" || "").toLowerCase())))))) {
        Bot.Combat.Kill(mob);
        Bot.Wait.ForMonsterDeath();
        if ((isTemp ? Bot.TempInv.Contains("Delivered Asphodel Flower", quant) : Bot.Inventory.Contains("Delivered Asphodel Flower", quant))) {
          break;
        }
      }
    }
    Core.EnsureComplete(3036);
  }
  CompassStone() {
    if (Core.CheckInventory("Compass Stone")) {
      return;
    }
    Core.AddDrop("Compass Stone");
    Core.EnsureAccept(4251);
    Core.KillMonster("DageFortress", "r2", "Bottom", "Scorned Knight", "Compass Stone Piece Found");
    Core.GetMapItem(3405, 4, "DageFortress");
    Core.EnsureComplete(4251);
  }
  PalaceMap() {
    if (Core.CheckInventory("Palace Map")) {
      return;
    }
    let MapPieces = ["Left Map Piece", "Right Map Piece", "Center Map Piece"];
    Core.AddDrop(MapPieces);
    if (!Core.CheckInventory("Left Map Piece")) {
      Core.EnsureAccept(4252);
      Core.HuntMonster("DageFortress", "Scorned Knight", "Map Fragment");
      Core.EnsureComplete(4252);
      Bot.Wait.ForPickup("Left Map Piece");
    }
    if (!Core.CheckInventory("Right Map Piece")) {
      Core.EnsureAccept(4253);
      Core.HuntMonster("DageFortress", "Twisted Warrior", "Map Fragment", 3);
      Core.EnsureComplete(4253);
      Bot.Wait.ForPickup("Right Map Piece");
    }
    if (!Core.CheckInventory("Center Map Piece")) {
      Core.EnsureAccept(4254);
      Core.HuntMonster("DageFortress", "Leeched Legend", "Map Fragment", 5);
      Core.EnsureComplete(4254);
      Bot.Wait.ForPickup("Center Map Piece");
    }
    Core.BuyItem("DageFortress", 1144, "Palace Map");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreIsleOfFotia();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
