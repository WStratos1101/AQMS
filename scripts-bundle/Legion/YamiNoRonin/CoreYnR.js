// Transpiled by AQMS Roslyn AST Transpiler from Legion/YamiNoRonin/CoreYnR.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Legion/SwordMaster.js");

var CoreYnR = globalThis.CoreYnR = class CoreYnR {
  constructor() {
    this.nonLegion = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get SOW() { return __singleton("CoreSoW"); }
  set SOW(_v) {}
  get SM() { return __singleton("SwordMaster"); }
  set SM(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  GetYnR(rankUpClass = true) {
    if (Core.CheckInventory(53841)) {
      return;
    }
    Core.AddDrop("Yami no Ronin");
    Core.EnsureAccept(7408);
    this.BlademasterSwordScroll();
    this.YokaiSwordScroll();
    Core.EnsureComplete(7408);
    Bot.Wait.ForPickup("Yami no Ronin");
    if (rankUpClass) {
      this.Adv.RankUpClass("Yami no Ronin");
    }
  }
  YokaiSwordScroll() {
    if (Core.CheckInventory("Yokai Sword Scroll")) {
      return;
    }
    this.SOW.DarkAlly();
    Core.FarmingLogger("Yokai Sword Scroll", 1);
    Core.AddDrop("Yami no Ronin Katana", "Yokai Sword Scroll");
    Core.EnsureAccept(7445);
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("shadowfortress", "r12", "Top", "*", "Perfect Orochi Scales", 888, false);
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("shadowrealmpast", "Enter", "Spawn", "*", "Darkened Essence", 600, false);
    this.Adv.BuyItem("akiba", 131, "Oni Skull Charm");
    if (!Core.CheckInventory("Shadow Blade Katana")) {
      this.Yami(10);
      this.FoldedSteel();
      this.Adv.BuyItem("underworld", 238, "Platinum Paragon Medal", 15);
      this.Adv.BuyItem("underworld", 577, "Shadow Katana Blade", 1);
    }
    Core.EnsureComplete(7445);
  }
  Yami(quant = 10) {
    if (Core.CheckInventory("Yami", quant)) {
      return;
    }
    this.SOW.DarkAlly();
    Core.FarmingLogger("Yami", quant);
    Core.AddDrop("Yami");
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(7409);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Yami", quant))) {
      Core.KillMonster("darkally", "r2", "Left", "*", "Dark Wisp", 444, false);
      Bot.Wait.ForPickup("Yami");
    }
    Core.CancelRegisteredQuests();
  }
  FoldedSteel() {
    if (Core.CheckInventory("Folded Steel")) {
      return;
    }
    Core.Logger("Checking which method to use");
    if (!Core.isCompletedBefore(793)) {
      (this.nonLegion = true);
    } else {
      (this.nonLegion = false);
    }
    Core.FarmingLogger("Folded Steel", 1);
    Core.AddDrop("Folded Steel");
    Core.EnsureAccept(7444);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("fotia", "Amia the Cult Leader", "Eternity Flame", 1, false);
    Core.HuntMonster("shadowfortress", "Jaaku", "Shadow Katana Blueprint", 1, false);
    if (!Core.CheckInventory("Obsidian Rock", 108)) {
      if (this.nonLegion) {
        this.Legion.ObsidianRock(108);
      } else {
        this.Legion.SoulForgeHammer();
        this.Legion.FarmLegionToken(220);
        Core.BuyItem("underworld", 577, "Obsidian Rock", 108);
      }
    }
    this.FlameForgedMetal(13);
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("doomvaultb", "r26", "Left", "Undead Raxgore", "Weapon Imprint", 15, false);
    Core.EnsureComplete(7444);
  }
  FlameForgedMetal(quant = 13) {
    if (Core.CheckInventory("Flame-Forged Metal", quant)) {
      return;
    }
    Core.FarmingLogger("Flame-Forged Metal", quant);
    Core.AddDrop("Flame-Forged Metal");
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(6975);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Flame-Forged Metal", quant))) {
      Core.HuntMonster("Underworld", "Frozen Pyromancer", "Stolen Flame", 1, true);
      Bot.Wait.ForPickup("Flame-Forged Metal");
    }
    Core.CancelRegisteredQuests();
  }
  BlademasterSwordScroll(nonLegion = false) {
    if (Core.CheckInventory("Blademaster Sword Scroll")) {
      return;
    }
    Core.Logger("Checking which method to use");
    if (!Core.isCompletedBefore(793)) {
      (nonLegion = true);
    } else {
      (nonLegion = false);
    }
    this.SOW.DarkAlly();
    Core.FarmingLogger("Blademaster Sword Scroll", 1);
    Core.AddDrop("Blademaster Sword Scroll");
    Core.EquipClass(ClassType.Solo);
    if (nonLegion) {
      Core.EnsureAccept(7410);
      Core.Logger("Using Non-Legion variant for the Blademaster Sword Scroll");
      Core.EquipClass(ClassType.Dodge);
      Core.KillMonster("frozenlair", "r3", "Left", "Legion Lich Lord", "Sapphire Orb", 26, false, true);
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("Judgement", "r10a", "Spawn", "Ultra Aeacus", "Aeacus Empowered", 100, false, true);
      Core.HuntMonster("darkally", "Underfiend", "Traitor\u0027s Tract", 250, false);
      Core.HuntMonster("shadowsong", "Oh\u0027Garr", "Ogre Titan\u0027s Resonance", 250, false);
      Core.HuntMonster("shadowgrove", "Titan Shadow Dragonlord", "Shadow Dragonlord\u0027s Shroud", 250, false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("evilwardage", "Blade Master", "Discipline", false);
      this.Legion.DagePvP(400, 50, 1000);
      Core.EnsureComplete(7410);
    } else {
      Core.Logger("Using Legion variant for the Blademaster Sword Scroll");
      Core.EnsureAccept(7443);
      Core.EquipClass(ClassType.Dodge);
      Core.KillMonster("frozenlair", "r3", "Left", "Legion Lich Lord", "Sapphire Orb", 13, false, true);
      this.Legion.FarmLegionToken(17500);
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("Judgement", "r10a", "Spawn", "Ultra Aeacus", "Aeacus Empowered", 50, false, true);
      if (!Core.CheckInventory("Meditation")) {
        Core.AddDrop("Meditation");
        let m_questID = -1;
        if (Core.CheckInventory(22933)) {
          Core.Logger("Using LT BladeMaster for Meditation");
          (m_questID = 7412);
          this.Adv.RankUpClass("BladeMaster");
        } else {
          if (Core.CheckInventory(22859)) {
            Core.Logger("Using AC BladeMaster for Meditation");
            (m_questID = 7411);
            this.Adv.RankUpClass("BladeMaster");
          } else {
            if (Core.CheckInventory(53836)) {
              Core.Logger("Using AC SwordMaster for Meditation");
              (m_questID = 7413);
              this.Adv.RankUpClass("SwordMaster");
            } else {
              Core.Logger("Using LT SwordMaster for Meditation");
              if (!Core.CheckInventory("SwordMaster")) {
                Core.Logger("Farming LT SwordMaster for Meditation");
                this.SM.GetSwordMaster();
              }
              (m_questID = 7414);
              this.Adv.RankUpClass("SwordMaster");
            }
          }
        }
        Core.EquipClass(ClassType.Solo);
        Core.EnsureAccept(m_questID);
        this.Legion.BoneSigil(1);
        Core.EnsureComplete(m_questID);
        Bot.Wait.ForPickup("Meditation");
      }
      Core.EnsureComplete(7443);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreYnR();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
