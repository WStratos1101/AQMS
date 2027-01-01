// Transpiled by AQMS Roslyn AST Transpiler from Army/Classes/ArmyLR.cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var CheckType = globalThis.CheckType = { Bool: 1, Item: 2, ItemID: 3 };
var ArmyLR = globalThis.ArmyLR = class ArmyLR {
  constructor() {
    this.OptionsStorage = "Fill me in";
    this.DontPreconfigure = true;
    this.LRMaterials = ["Exalted Crown", "Revenant\u0027s Spellscroll", "Conquest Wreath", "Legion Revenant"];
    this.LF1 = ["Aeacus Empowered", "Tethered Soul", "Darkened Essence", "Dracolich Contract"];
    this.LF2 = ["Grim Cohort Conquered", "Ancient Cohort Conquered", "Pirate Cohort Conquered", "Battleon Cohort Conquered", "Mirror Cohort Conquered", "Darkblood Cohort Conquered", "Vampire Cohort Conquered", "Spirit Cohort Conquered", "Dragon Cohort Conquered", "Doomwood Cohort Conquered"];
    this.LF3 = ["Hooded Legion Cowl", "Legion Token", "Dage\u0027s Favor", "Emblem of Dage", "Diamond Token of Dage", "Dark Token"];
    this.Options = [this.sArmy.player1, this.sArmy.player2, this.sArmy.player3, this.sArmy.player4, this.sArmy.player5, this.sArmy.player6, this.sArmy.player7, this.sArmy.packetDelay, ({}), CoreBots.Instance.SkipOptions];
    this._revenantBaseRoom = -1;
    this.RevenantBaseRoomDefault = 1;
    this._rosterCheckedThisSession = false;
    this.C = Core;
    this.Bot = Bot;
    this.sCore = Core;
  }
  get Core() { return __singleton("CoreEngine"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get CLR() { return __singleton("CoreLegion"); }
  set CLR(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sArmy() { return __singleton("CoreArmyLite"); }
  set sArmy(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  ScriptMain(Bot) {
    (this.C.BankingBlackList.push(...(["add", "any", "drops", "needed"] || [])));
    (this.C.BankingBlackList.push(...(this.LRMaterials || [])));
    (this.C.BankingBlackList.push(...(this.LF1 || [])));
    (this.C.BankingBlackList.push(...(this.LF2 || [])));
    (this.C.BankingBlackList.push(...(this.LF3 || [])));
    this.C.SetOptions(true);
    (this.C.PrivateRooms = true);
    (this.C.PrivateRoomNumber = this.Army.getRoomNr());
    this.CLR.JoinLegion();
    this.GetLR();
    this.C.SetOptions(false);
  }
  LF1Items(quant = 0) {
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory("Revenant\u0027s Spellscroll", quant)), "Revenants_Spellscroll.Sync")) {
        Bot.Wait.ForPickup("Revenant\u0027s Spellscroll");
        (Bot.Options.AggroMonsters = false);
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        break;
      }
      this.C.EnsureAccept(6897);
      Bot.Quests.UpdateQuest(2060);
      this.ArmyHandler("judgement", [], "judgement_items", "r10a", CheckType.Item, "Aeacus Empowered", 50);
      this.ArmyHandler("revenant", [], "LF1_revenant", "r2", CheckType.Item, "Tethered Soul", 300);
      this.ArmyHandler("shadowrealmpast", [], "LF1_shadowrealmpast", "Enter", CheckType.Item, "Darkened Essence", 500);
      this.ArmyHandler("necrodungeon", [], "LF1_necrodungeon", "r22", CheckType.Item, "Dracolich Contract", 1000);
      this.C.EnsureComplete(6897);
      Bot.Wait.ForPickup("Revenant\u0027s Spellscroll");
    }
  }
  LF2Items(quant = 0) {
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory("Conquest Wreath", quant)), "Conquest_Wreath.Sync")) {
        Bot.Wait.ForPickup("Conquest Wreath");
        (Bot.Options.AggroMonsters = false);
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        break;
      }
      this.C.EnsureAccept(6898);
      this.ArmyHandler("doomvault", [], "LF2_doomvault", "r1", CheckType.Item, "Grim Cohort Conquered", 400);
      this.ArmyHandler("mummies", [], "LF2_mummies", "Enter", CheckType.Item, "Ancient Cohort Conquered", 400);
      this.ArmyHandler("wrath", [], "LF2_wrath", "r2", CheckType.Item, "Pirate Cohort Conquered", 400);
      this.ArmyHandler("doomwar", [], "LF2_doomwar", "r6", CheckType.Item, "Battleon Cohort Conquered", 400);
      this.ArmyHandler("overworld", [], "LF2_overworld", "Enter", CheckType.Item, "Mirror Cohort Conquered", 400);
      this.ArmyHandler("deathpits", [], "LF2_deathpits", "r1", CheckType.Item, "Darkblood Cohort Conquered", 400);
      this.ArmyHandler("maxius", [], "LF2_maxius", "r4", CheckType.Item, "Vampire Cohort Conquered", 400);
      this.ArmyHandler("curseshore", [], "LF2_curseshore", "Enter", CheckType.Item, "Spirit Cohort Conquered", 400);
      this.ArmyHandler("dragonbone", [], "LF2_dragonbone", "r2", CheckType.Item, "Dragon Cohort Conquered", 400);
      this.ArmyHandler("doomwood", [], "LF2_doomwood", "r3", CheckType.Item, "Doomwood Cohort Conquered", 400);
      Bot.Wait.ForPickup("Conquest Wreath");
      this.C.EnsureComplete(6898);
    }
  }
  LF3Items(quant = 0) {
    Core.Join("whitemap");
    this.C.FarmingLogger("Exalted Crown", quant);
    this.C.AddDrop(this.LF3);
    while (!Bot.ShouldStop()) {
      this.C.EnsureAccept(6899);
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory("Exalted Crown", quant)), "Exalted_Crown.Sync")) {
        Bot.Wait.ForPickup("Exalted Crown");
        (Bot.Options.AggroMonsters = false);
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        break;
      }
      this.Adv.BuyItem("underworld", 216, "Hooded Legion Cowl");
      this.ArmyDarkToken(100);
      if (Bot.Config.Get("UseFirstClassEntertainment")) {
        this.ArmyFirstClassEntertainment(4000);
      } else {
        this.ArmyLegionTokens(4000);
      }
      this.DiamondTokenofDage(30);
      this.ArmyEmblemOfDage(1);
      if (Bot.Quests.CanComplete(6899)) {
        Bot.Quests.Complete(6899);
        Bot.Wait.ForPickup("Exalted Crown");
      }
    }
    this.C.CancelRegisteredQuests();
  }
  GetLR() {
    this.C.AddDrop("Legion Revenant");
    this.C.EnsureAccept(6900);
    this.LF1Items(20);
    this.LF2Items(6);
    this.LF3Items(10);
    this.C.EnsureComplete(6900);
    Bot.Wait.ForPickup("Legion Revenant");
  }
  DagesFavor(quant) {
    this.ArmyHandler("evilwarnul", [], "LF4_dagefavor", "r2", CheckType.Item, "Dage\u0027s Favor", quant);
  }
  DiamondTokenofDage(quant = 300) {
    if (this.C.CheckInventory("Diamond Token of Dage", quant)) {
      return;
    }
    if (!this.C.CheckInventory("Legion Round 4 Medal")) {
      this.CLR.LegionRound4Medal();
    }
    if (!this.C.CheckInventory("Legion Token", 50)) {
      this.CLR.FarmLegionToken(50);
    }
    this.C.FarmingLogger("Diamond Token of Dage", quant);
    this.C.AddDrop("Diamond Token of Dage", "Legion Token");
    this.C.RegisterQuests(4743);
    while ((!Bot.ShouldStop() && !this.C.CheckInventory("Diamond Token of Dage", quant))) {
      this.ArmyHandler("tercessuinotlim", [], "Makai", "m2", CheckType.Item, "Defeated Makai", 25);
      this.ArmyHandler("aqlesson", [], "Carnax", "Frame9", CheckType.Item, "Carnax Eye", 1);
      this.ArmyHandler("deepchaos", [], "Kathool", "Frame4", CheckType.Item, "Kathool Tentacle", 1);
      this.ArmyHandler("lair", [], "Red_Dragon", "End", CheckType.Item, "Red Dragon\u0027s Fang", 1);
      this.ArmyHandler("bloodtitan", [], "Blood_Titan", "Enter", CheckType.Item, "Blood Titan\u0027s Blade", 1);
      this.ArmyHandler("dflesson", [], "Fluffys_Bones", "r12", CheckType.ItemID, null, 33257, 1);
    }
    this.C.CancelRegisteredQuests();
  }
  ArmyEmblemOfDage(quant) {
    this.ArmyHandler("shadowblast", [4742], "emblem_dage", "r12", CheckType.Item, "Emblem of Dage", quant);
  }
  ArmyLegionTokens(quant) {
    this.ArmyHandler("dreadrock", [4849], "legion_tokens", "r3", CheckType.Item, "Legion Token", quant);
  }
  ArmyFirstClassEntertainment(quant) {
    this.ArmyHandler("legionarena", [6743], "first_class_entertainment", "Boss", CheckType.Item, "Legion Token", quant);
  }
  ArmyDarkToken(quant) {
    this.ArmyHandler("seraphicwardage", [6248, 6249, 6251], "dark_token", "r3", CheckType.Item, "Dark Token", quant);
  }
  ArmyHandler(map, QuestIDs, WaitForArmysyncPath, AggroCell, checkType, Itemname = null, ItemID = null, quant = 0, condition = null) {
    let syncPath = this.Ultra.ResolveSyncPath(WaitForArmysyncPath);
    this.Ultra.ClearSyncFile(WaitForArmysyncPath);
    Bot.Sleep(2500);
    this.C.Logger(`Players in Curreny Army: ${this.sArmy.Players().length}`);
    if ((QuestIDs.length > 0)) {
      this.C.RegisterQuests(QuestIDs);
    }
    if ((Itemname != null)) {
      this.C.AddDrop(Itemname);
    } else {
      if ((ItemID != null)) {
        this.C.AddDrop(ItemID);
      }
    }
    if ((map === "revenant")) {
      this.C.GhostItem(47465, "Revenant Map Bypass", 1, false, Skua.Core.Models.Items.ItemCategory.Class, "Used to bypass the dark caster class requirement for the map \u0022Revenant\u0022");
      this.RevenantMapHandler();
    }
    if ((map === "mummies")) {
      Bot.Quests.UpdateQuest(4614);
    }
    Core.Join(map);
    this.C.Jump(AggroCell, "Left");
    if ((this.sArmy.Players().length > 1)) {
      this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), WaitForArmysyncPath);
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    let syncKey = ((checkType === CheckType.Item) ? `${Itemname}.Sync` : ((checkType === CheckType.ItemID) ? `${ItemID}.Sync` : ((checkType === CheckType.Bool) ? `${WaitForArmysyncPath}.Sync` : `${WaitForArmysyncPath}.Sync`)));
    let progressCheck = ((checkType === CheckType.Item) ? (() => this.C.CheckInventory(Itemname, quant)) : ((checkType === CheckType.ItemID) ? (() => this.C.CheckInventory(ItemID, quant)) : ((checkType === CheckType.Bool) ? condition : (() => { throw __singleton("ArgumentException"); })())));
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgressBool(progressCheck, syncKey)) {
        (Bot.Options.AggroMonsters = false);
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      Bot.Combat.Attack("*");
      Bot.Sleep(500);
    }
  }
  RevenantMapHandler() {
    let players = this.Army.Players();
    if (((players == null) || (players.length === 0))) {
      return;
    }
    if ((this._revenantBaseRoom === -1)) {
      (this._revenantBaseRoom = this.RevenantBaseRoomDefault);
    }
    if ((!(Bot.Player.Username()) || String(Bot.Player.Username()).trim().length === 0)) {
      return;
    }
    let currentPlayer = String(String(Bot.Player.Username() || "").toLowerCase() || "").trim();
    if (!this._rosterCheckedThisSession) {
      (this._rosterCheckedThisSession = true);
      if (!(players || []).includes(currentPlayer)) {
        Bot.Log((((`[RevenantMap] WARNING: '${currentPlayer}' not found in configured roster ` + `[${(players || []).join(", ")}]. Check the playerN entries in the shared cfg `) + `for typos, extra whitespace, or a missing entry for this account. `) + `This bot will NOT be assigned a room until this is fixed.`));
      } else {
        Bot.Log((`[RevenantMap] Roster check OK: '${currentPlayer}' found at index ` + `${Array.IndexOf(players, currentPlayer)} of ${players.length}.`));
      }
    }
    let playerIndex = Array.IndexOf(players, currentPlayer);
    if ((playerIndex < 0)) {
      return;
    }
    let roomOffset = (playerIndex / 3);
    let targetRoom = (this._revenantBaseRoom + roomOffset);
    if ((this.C.PrivateRoomNumber !== targetRoom)) {
      (this.C.PrivateRoomNumber = targetRoom);
    }
  }
};
ArmyLR.CheckType = CheckType;
ArmyLR.prototype.CheckType = CheckType;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyLR();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
