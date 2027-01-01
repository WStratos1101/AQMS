// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/ShadowofDoom/CoreShadowofDoom.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreShadowofDoom = globalThis.CoreShadowofDoom = class CoreShadowofDoom {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get UMLotusTomb() { return this.__p_UMLotusTomb ?? []; }
  set UMLotusTomb(v) { this.__p_UMLotusTomb = v; }
  ScriptMain(bot) {
    Core.RunCore();
  }
  DoAll(ReturnEarly = false) {
    this.ShadowBattleon();
    this.Camlan(ReturnEarly);
    this.LotusTomb();
    this.ShadowDuat();
    this.HiddenDuat();
  }
  ShadowBattleon() {
    if (Core.isCompletedBefore(9427)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9422, "shadowbattleon", "Doomed Beast");
    this.Story.KillQuest(9423, "shadowbattleon", "Doomed Beast");
    this.Story.KillQuest(9424, "shadowbattleon", "Possessed Armor");
    this.Story.KillQuest(9425, "shadowbattleon", "Ouro Spawn");
    this.Story.KillQuest(9426, "shadowbattleon", "Tainted Wraith");
    this.Story.KillQuest(9427, "shadowbattleon", "Mysterious Stranger");
  }
  Camlan(ReturnEarly = false) {
    this.ShadowBattleon();
    if (Core.isCompletedBefore(9443)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Solo);
    Core.Logger("Cutscene will play, hunt will resume is a second.");
    this.Story.KillQuest(9433, "camlan", "Possessed Armor");
    if (!this.Story.QuestProgression(9434)) {
      Core.EnsureAccept(9434);
      Core.GetMapItems([[12249, 1], [12250, 1]], "camlan");
      Core.HuntMonster("camlan", "Ouro Spawn", "Serpent Tongue", 5);
      Core.EnsureComplete(9434);
    }
    if (!this.Story.QuestProgression(9435)) {
      Core.EnsureAccept(9435);
      Core.GetMapItem(12251, 1, "camlan");
      Core.HuntMonster("camlan", "Ouro Spawn", "Veiny Scale", 3);
      Core.HuntMonster("camlan", "Possessed Armor", "Black Steel", 3);
      Core.EnsureComplete(9435);
    }
    this.Story.KillQuest(9436, "camlan", "Tainted Wraith");
    this.Story.MapItemQuest(9437, "camlan", [12252, 12253, 12254]);
    this.Story.KillQuest(9438, "camlan", "Doomed Elf");
    if (!this.Story.QuestProgression(9439)) {
      Core.EnsureAccept(9439);
      Core.GetMapItems([[12255, 1], [12256, 1]], "camlan");
      Core.HuntMonster("camlan", "Ouro Spawn", "Spawn Eye", 2);
      Core.EnsureComplete(9439);
    }
    this.Story.KillQuest(9440, "camlan", "Doomed Elf");
    if (!this.Story.QuestProgression(9441)) {
      Core.EnsureAccept(9441);
      Core.HuntMonster("camlan", "Bellona", "Crushed Light Pendant");
      Core.HuntMonster("camlan", "Sleih", "Cracked Light Crystal");
      Core.EnsureComplete(9441);
    }
    Core.Logger("Good luck with this \u0022ultra\u0022!");
    this.Story.KillQuest(9442, "camlan", "Metamorphosis Maw");
    if (ReturnEarly) {
      return;
    }
    if (!this.Story.QuestProgression(9443)) {
      Core.EnsureAccept(9443);
      let needBellona = !Core.CheckInventory("Bellona\u0027s Edict of War");
      let needSleih = !Core.CheckInventory("Sleih\u0027s Changeling Records");
      while (((!Bot.ShouldStop() && needBellona) && needSleih)) {
        if ((Bot.Map.Name() !== "camlan")) {
          Core.Join("camlan");
        }
        if ((Bot.Player.Cell() !== "r9")) {
          Core.Jump("r9", "Let");
        }
        let bellona = ((__c => __c == null ? null : ((__c || []).find((m => (((m?.Alive) === true) && (m.MapID === 22)))) ?? null))(Bot.Monsters.CurrentAvailableMonsters));
        let sleih = ((__c => __c == null ? null : ((__c || []).find((m => (((m?.Alive) === true) && (m.MapID === 23)))) ?? null))(Bot.Monsters.CurrentAvailableMonsters));
        (needBellona = !Bot.TempInv.Contains("Bellona\u0027s Edict of War"));
        (needSleih = !Bot.TempInv.Contains("Sleih\u0027s Changeling Records"));
        if ((needBellona && (bellona != null))) {
          Bot.Combat.Attack(22);
        } else {
          if ((needSleih && (sleih != null))) {
            Bot.Combat.Attack(23);
          } else {
            if ((bellona != null)) {
              Bot.Combat.Attack(22);
            } else {
              if ((sleih != null)) {
                Bot.Combat.Attack(23);
              }
            }
          }
        }
        Bot.Sleep(200);
      }
      Core.HuntMonster("camlan", "Metamorphosis Maw", "Alchemic Snake Scale");
      Core.EnsureComplete(9443);
    }
  }
  LotusTomb() {
    if (Core.isCompletedBefore(9920)) {
      return;
    }
    this.Camlan(true);
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(9912)) {
      Core.HuntMonsterQuest(9912, ["lotustomb", this.UMLotusTomb[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9913)) {
      Core.EnsureAccept(9913);
      Core.GetMapItem(13731, 1, "lotustomb");
      Core.HuntMonster("lotustomb", "Umbral Armor", "Umbral Helmet", 6);
      Core.EnsureComplete(9913);
    }
    if (!this.Story.QuestProgression(9914)) {
      Core.HuntMonsterQuest(9914, ["lotustomb", this.UMLotusTomb[1], ClassType.Solo], ["lotustomb", this.UMLotusTomb[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9915)) {
      Core.HuntMonsterQuest(9915, ["lotustomb", this.UMLotusTomb[2], ClassType.Farm]);
    }
    this.Story.MapItemQuest(9916, "lotustomb", [13732, 13733]);
    if (!this.Story.QuestProgression(9917)) {
      Core.HuntMonsterQuest(9917, ["lotustomb", this.UMLotusTomb[3], ClassType.Farm]);
    }
    this.Story.MapItemQuest(9918, [[13734, 1, "lotustomb"], [13735, 6, "lotustomb"]]);
    if (!this.Story.QuestProgression(9919)) {
      Core.HuntMonsterQuest(9919, ["lotustomb", this.UMLotusTomb[2], ClassType.Farm], ["lotustomb", this.UMLotusTomb[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9920)) {
      Core.HuntMonsterQuest(9920, ["lotustomb", this.UMLotusTomb[4], ClassType.Solo]);
    }
  }
  ShadowDuat() {
    if (Core.isCompletedBefore(9943)) {
      return;
    }
    this.LotusTomb();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Umbral Serpent", "Umbral Tomb Hound", "Umbral Sphinx", "Royal Umbral Guard", "Apophis Chantress", "DoomKnight Dryden"];
    if (!this.Story.QuestProgression(9938)) {
      Core.HuntMonsterQuest(9938, ["shadowduat", UseableMonsters[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9940)) {
      Core.HuntMonsterQuest(9940, ["shadowduat", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9941)) {
      Core.HuntMonsterQuest(9941, ["shadowduat", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9942)) {
      Core.HuntMonsterQuest(9942, ["shadowduat", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9943)) {
      Core.HuntMonsterQuest(9943, ["shadowduat", UseableMonsters[5], ClassType.Solo]);
    }
  }
  HiddenDuat() {
    if (Core.isCompletedBefore(9964)) {
      return;
    }
    this.ShadowDuat();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Umbral Sphinx", "Depths of Isfet", "Umbral Royal Guard", "Royal Mummy", "Anubian Overseer", "Pharaoh Neith", "Umbral Chaos"];
    if (!this.Story.QuestProgression(9955)) {
      if (!this.Story.QuestProgression(9955)) {
        Core.EnsureAccept(9955);
        Core.GetMapItem(13812, 1, "hiddenduat");
        Core.HuntMonster("hiddenduat", "Umbral Sphinx", "Sphinx\u0027s Tail", 9);
        Core.EnsureComplete(9955);
      }
    }
    if (!this.Story.QuestProgression(9956)) {
      Core.HuntMonsterQuest(9956, ["hiddenduat", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9957)) {
      this.Story.MapItemQuest(9957, "hiddenduat", [13813, 13814]);
    }
    if (!this.Story.QuestProgression(9958)) {
      Core.EnsureAccept(9958);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("hiddenduat", "Umbral Sphinx", "Umbral Sphinx Resin", 3);
      Core.HuntMonster("hiddenduat", "Umbral Royal Guard", "Guard\u0027s Stomach", 3);
      Core.EnsureComplete(9958);
    }
    if (!this.Story.QuestProgression(9959)) {
      if (!this.Story.QuestProgression(9959)) {
        Core.EnsureAccept(9959);
        Core.GetMapItem(13815, 1, "hiddenduat");
        Core.HuntMonster("hiddenduat", "Royal Mummy", "Royal Bandages", 18);
        Core.EnsureComplete(9959);
      }
    }
    if (!this.Story.QuestProgression(9960)) {
      Core.HuntMonsterQuest(9960, ["hiddenduat", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9961)) {
      this.Story.MapItemQuest(9961, "hiddenduat", [13816, 13817]);
    }
    if (!this.Story.QuestProgression(9962)) {
      if (!this.Story.QuestProgression(9962)) {
        Core.EnsureAccept(9962);
        Core.GetMapItem(13818, 1, "hiddenduat");
        Core.HuntMonster("hiddenduat", "Anubian Overseer", "Anubian Crest", 3);
        Core.HuntMonster("hiddenduat", "Royal Mummy", "Mummy\u0027s Canopic Jar", 12);
        Core.EnsureComplete(9962);
      }
    }
    if (!this.Story.QuestProgression(9963)) {
      Core.HuntMonsterQuest(9963, ["hiddenduat", UseableMonsters[5], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9964)) {
      Core.HuntMonsterQuest(9964, ["hiddenduat", UseableMonsters[6], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreShadowofDoom();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
