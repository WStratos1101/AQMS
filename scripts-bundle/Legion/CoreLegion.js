// Transpiled by AQMS Roslyn AST Transpiler from Legion/CoreLegion.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var CoreLegion = globalThis.CoreLegion = class CoreLegion {
  constructor() {
    this.legionMedals = ["Legion Round 1 Medal", "Legion Round 2 Medal", "Legion Round 3 Medal", "Legion Round 4 Medal"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.RunCore();
  }
  EmblemofDage(quant = 500) {
    if (Core.CheckInventory("Emblem of Dage", quant)) {
      return;
    }
    if (!Core.CheckInventory("Legion Round 4 Medal")) {
      this.LegionRound4Medal();
    }
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Emblem of Dage", quant);
    Core.AddDrop("Legion Seal", "Gem of Mastery", "Emblem of Dage");
    Core.RegisterQuests(4742);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Emblem of Dage", quant))) {
      Core.HuntMonster("shadowblast", "Carnage", "Gem of Mastery", 1, false, false);
      Core.KillMonster("shadowblast", "r10", "Left", "*", "Legion Seal", 25, false);
      Bot.Wait.ForPickup("Emblem of Dage");
    }
    Core.CancelRegisteredQuests();
  }
  DarkToken(quant = 10000) {
    if (Core.CheckInventory(43266, quant)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.AddDrop(43266);
    Core.AddDrop("Dark Token");
    Core.FarmingLogger("Dark Token", quant);
    Core.RegisterQuests(6248, 6249, 6251);
    Core.KillMonster("seraphicwardage", "r3", "Left", "*", "Dark Token", quant, false);
    Core.CancelRegisteredQuests();
  }
  DiamondTokenofDage(quant = 300) {
    if (Core.CheckInventory("Diamond Token of Dage", quant)) {
      return;
    }
    if (!Core.CheckInventory("Legion Round 4 Medal")) {
      this.LegionRound4Medal();
    }
    if (!Core.CheckInventory("Legion Token", 50)) {
      this.FarmLegionToken(50);
    }
    Core.FarmingLogger("Diamond Token of Dage", quant);
    Core.AddDrop("Diamond Token of Dage", "Legion Token");
    Core.RegisterQuests(4743);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Diamond Token of Dage", quant))) {
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Defeated Makai", 25, false);
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("aqlesson", "Frame9", "Right", "Carnax", "Carnax Eye", true);
      Core.HuntMonster("deepchaos", "Kathool", "Kathool Tentacle", true);
      Core.HuntMonster("lair", "Red Dragon", "Red Dragon\u0027s Fang");
      Core.HuntMonster("bloodtitan", "Blood Titan", "Blood Titan\u0027s Blade", true);
      Core.KillMonster("dflesson", "r12", "Right", 29, 33257, true, true);
      for (const drop of __iter(["Legion Token", "Diamond Token of Dage"])) {
        Bot.Wait.ForPickup(drop);
      }
    }
    Core.CancelRegisteredQuests();
  }
  LegionRound4Medal() {
    if (Core.CheckInventory("Legion Round 4 Medal")) {
      return;
    }
    Core.AddDrop(this.legionMedals);
    Core.Logger("Aquiring \u0022Legion Round 4 Medal\u0022");
    if (!Core.CheckInventory("Legion Round 1 Medal")) {
      Core.EnsureAccept(4738);
      Core.HuntMonster("shadowblast", "Caesaristhedark", "Nation Rookie Defeated", 5, true);
      Core.HuntMonster("shadowblast", "Shadowrise Guard", "Shadowscythe Rookie Defeated", 5, true);
      Core.EnsureComplete(4738);
      Bot.Wait.ForDrop("Legion Round 1 Medal");
      Core.Logger("Medal 1 acquired");
    }
    if (Core.CheckInventory("Legion Round 2 Medal")) {
      Core.EnsureAccept(4739);
      Core.HuntMonster("shadowblast", "Carnage", "Nation Veteran Defeated", 7, true);
      Core.HuntMonster("shadowblast", "Doombringer", "Shadowscythe Veteran Defeated", 7, true);
      Core.EnsureComplete(4739);
      Bot.Wait.ForDrop("Legion Round 2 Medal");
      Core.Logger("Medal 2 acquired");
    }
    if (Core.CheckInventory("Legion Round 3 Medal")) {
      Core.EnsureAccept(4740);
      Core.HuntMonster("shadowblast", "Minotaurofwar", "Nation Elite Defeated", 10, true);
      Core.HuntMonster("shadowblast", "Draconic Doomknight", "Shadowscythe Elite Defeated", 10, true);
      Core.EnsureComplete(4740);
      Bot.Wait.ForDrop("Legion Round 3 Medal");
      Core.Logger("Medal 3 acquired");
    }
    if (Core.CheckInventory("Legion Round 4 Medal")) {
      Core.EnsureAccept(4741);
      Core.HuntMonster("shadowblast", "Thanatos", "Thanatos Vanquished", 1, true);
      Core.EnsureComplete(4741);
      Bot.Wait.ForDrop("Legion Round 4 Medal");
      Core.Logger("Medal 4 acquired");
    }
  }
  ApprovalAndFavor(quantApproval = 5000, quantFavor = 5000) {
    if ((Core.CheckInventory("Dage\u0027s Approval", quantApproval) && Core.CheckInventory("Dage\u0027s Favor", quantFavor))) {
      return;
    }
    Core.AddDrop("Dage\u0027s Approval", "Dage\u0027s Favor");
    Core.EquipClass(ClassType.Farm);
    let items = ({});
    for (const item of __iter(items)) {
      Core.KillMonster("underworld", "r16", "Left", "*", item.Key, item.Value, false);
    }
  }
  BoneSigil(quant = 1) {
    if (Core.CheckInventory("Bone Sigil", quant)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Bone Sigil", quant);
    Core.AddDrop("Bone Sigil");
    Core.RegisterQuests(6739);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Bone Sigil", quant))) {
      Core.HuntMonster("legionarena", "Legion Gladiator", "Legion Grunt Defeated", 5);
      Bot.Wait.ForPickup("Bone Sigil");
    }
    Core.CancelRegisteredQuests();
  }
  SoulForgeHammer() {
    if (Core.CheckInventory("SoulForge Hammer")) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("SoulForge Hammer");
    Core.EnsureAccept(2741);
    Core.HuntMonster("forest", "Zardman Grunt", "Zardman\u0027s StoneHammer", false);
    if (Core.CheckInventory(319)) {
      Core.BuyItem("swordhaven", 179, "Iron Hammer");
    } else {
      Core.HuntMonster("battleundera", "Skeletal Warrior", "Iron Hammer", false);
    }
    Core.HuntMonster("bludrut", "Rock Elemental", "Elemental Rock Hammer", false);
    Core.EnsureComplete(2741);
    Bot.Wait.ForPickup("SoulForge Hammer");
  }
  FarmLegionToken(quant = 50000) {
    if (Core.CheckInventory("Legion Token", quant)) {
      return;
    }
    this.JoinLegion();
    this.LTBrightParagon(quant);
    this.LTArcaneParagon(quant);
    this.LTShogunParagon(quant);
    this.LTFestiveParagonDracolichRider(quant);
    this.LTParagon(quant);
    this.LTMountedParagonPet(quant);
    this.LTThanatosParagon(quant);
    this.LTAscendedParagon(quant);
    this.LTDreadnaughtParagon(quant);
    this.LTHolidayParagon(quant);
    this.LTHardCoreParagon(quant);
    this.LTUW3017(quant);
    this.LTInfernalLegionBetrayal(quant);
    this.LTFirstClassEntertainment(quant, true, 4, true);
    this.LTDreadrock(quant);
  }
  LTHardCoreParagon(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("Hardcore Paragon Pet"))) {
      return;
    }
    (Core.BankingBlackList.push("Legion Token"));
    Core.EquipClass(ClassType.Solo);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop(Core.QuestRewards(3393, 3394));
    if (!Bot.Quests.IsDailyComplete(3394)) {
      Core.EnsureAccept(3394);
      Core.HuntMonster("chaosboss", "Ultra Chaos Warlord", "Chaorrupted Dark Fire", 20, false);
      Core.EnsureComplete(3394);
    }
    Core.RegisterQuests(3393);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.HuntMonster("doomvault", "Binky", "Dark Unicorn Rib", false);
    }
    Core.CancelRegisteredQuests();
    Core.ToBank(Core.QuestRewards(3393, 3394));
  }
  LTInfernalLegionBetrayal(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("Infernal Caladbolg"))) {
      return;
    }
    this.JoinLegion();
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token");
    Core.RegisterQuests((Core.CheckInventory("Shogun Paragon Pet") ? [3722, 5755] : [3722]));
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.HuntMonster("fotia", "Fotia Elemental", "Betrayer Extinguished", 5);
      Core.HuntMonster("evilwardage", "Dreadfiend of Nulgath", "Fiend Felled", 2);
    }
    Core.CancelRegisteredQuests();
  }
  LTUW3017(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("UW3017 Pet"))) {
      return;
    }
    this.JoinLegion();
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token");
    Core.RegisterQuests(5738);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.HuntMonster("underworld", "Bloodfiend", "Foreign Weapon", 20);
      Core.HuntMonster("underworld", "Bloodfiend", "Foreign Equipment", 20);
      Core.HuntMonster("underworld", "Bloodfiend", "Unknown Substance", 20);
    }
    Core.CancelRegisteredQuests();
  }
  LTHolidayParagon(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("Holiday Paragon Pet"))) {
      return;
    }
    this.JoinLegion();
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token");
    Core.RegisterQuests(3256);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.HuntMonster("prison", "King Alteon\u0027s Knight", "Spirit of Loyalty", 6);
      Core.HuntMonster("battlewedding", "Silver Knight", "Spirit of Love", 6);
      Core.HuntMonster("lycan", "Lycan Knight", "Spirit of Good Will", 6);
    }
    Core.CancelRegisteredQuests();
  }
  LTFestiveParagonDracolichRider(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("Festive Paragon Dracolich Rider"))) {
      return;
    }
    this.JoinLegion();
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token");
    Core.RegisterQuests(3968, 3969);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.KillMonster("frozenruins", "r1", "Left", "*");
      if (Core.CheckInventory("Legion Token", quant)) {
        break;
      }
    }
    Bot.Wait.ForPickup("Legion Token");
    Core.CancelRegisteredQuests();
  }
  LTBrightParagon(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("Bright Paragon Pet"))) {
      return;
    }
    this.JoinLegion();
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token", "Legion Token Pile");
    Core.RegisterQuests(4704, 4703);
    Core.ConfigureAggro();
    Core.KillMonster("brightfortress", "r3", "Right", "*", "Legion Token", quant, false);
    Core.ConfigureAggro(false);
    Core.CancelRegisteredQuests();
  }
  LTShogunParagon(quant = 50000, DoClearaPath = false, Logger = false) {
    let PetID = null;
    let MainQuestID = null;
    let SideQuestID = null;
    let questItem = null;
    let itemQuant = null;
    if (Core.CheckInventory("Legion Token", quant)) {
      Core.FarmingLogger("Legion Token", quant);
      return;
    }
    let questData = [[84900, 9649, 9648], [84899, 9646, 9645], [84965, 9663, 9662], [49926, 7073, 7072], [47578, 6750, 6749], [47614, 6756, 6754], [38792, 5756, 5754], [38621, 5755, 5753]];
    let ownedItemIds = [];
    void (((questData || []).find((q => (ownedItemIds || []).includes(q.PetID))) ?? null));
    if ((PetID === 0)) {
      Core.Logger("No Pet owned for \u0027Time for Some Spring Cleaning\u0027 or pet missing from our list");
      return;
    }
    let questList = [];
    let mainQuest = Core.EnsureLoad(MainQuestID);
    if ((mainQuest.ID === 0)) {
      Core.Logger(`MainQuestID ${MainQuestID} missing from QuestData.json!`, true);
      return;
    }
    (questList.push(mainQuest));
    if (DoClearaPath) {
      let sideQuest = Core.EnsureLoad(SideQuestID);
      if ((sideQuest.ID === 0)) {
        Core.Logger(`SideQuestID ${SideQuestID} missing from QuestData.json!`, true);
        return;
      }
      (questList.push(sideQuest));
    }
    for (const quest of __iter(questList)) {
      Core.AddDrop(Array.from(((quest.Rewards || []).filter((r => ((r != null) && (r.Quantity < r.MaxStack)))) || []).map((r => r.Name)).Distinct() || []));
    }
    Bot.Log(`✔️ Quest Pet Owned\nPetID: [${PetID}]\nQuestID(s): [${((questList || []).map((q => q.ID)) || []).join(", ")}]`);
    let requirements = [];
    for (const quest of __iter(questList)) {
      for (const req of __iter(quest.Requirements)) {
        if ((((req != null) && (req.ID !== 0)) && !requirements.ContainsKey(req.ID))) {
          (requirements[req.ID] = [req, req.Quantity]);
        }
      }
    }
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token");
    Core.RegisterQuests(Array.from((questList || []).map((q => q.ID)) || []));
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      for (const _item of __iter(requirements.Values)) {
        if (Bot.TempInv.Contains(questItem.Name, itemQuant)) {
          continue;
        }
        let femmeSoul = (questItem.Name === "Femme Cult Worshipper\u0027s Soul");
        Core.KillMonster("fotia", (femmeSoul ? "r5" : "Enter"), (femmeSoul ? "Left" : "Spawn"), (femmeSoul ? "Femme Cult Worshiper" : "*"), questItem.Name, itemQuant, Logger);
        if (Core.CheckInventory("Legion Token", quant)) {
          Core.Logger("Legion Tokens maxed!");
          break;
        }
      }
    }
    Core.CancelRegisteredQuests();
  }
  LTParagon(quant = 50000, FromStandAlone = false) {
    if (Core.CheckInventory("Legion Token", quant)) {
      return;
    }
    if (!Core.CheckInventory(11260)) {
      if (FromStandAlone) {
        Core.Logger("Missing \u0060Paragon Pet\u0060 (the pets actual name.. not just \u0007 paragon pet\u0022)");
      }
      return;
    }
    this.JoinLegion();
    Core.FarmingLogger("Legion Token", quant);
    Core.RegisterQuests(1703);
    Core.AddDrop("Legion Token");
    Core.AddDrop(300, 11189, 11190);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.KillMonster("lair", "End", "Right", "Red Dragon");
    }
    Core.CancelRegisteredQuests();
    Core.ToBank(11189, 11190);
  }
  LTFirstClassEntertainment(quant = 50000, onlyWithParty = false, partySize = 4, ReturnIfNoPeople = false) {
    if (Core.CheckInventory("Legion Token", quant)) {
      return;
    }
    this.JoinLegion();
    Core.Join("legionarena", true);
    if (((Bot.Map.PlayerCount < partySize) && onlyWithParty)) {
      Core.Join("legionarena", true, true);
      if ((ReturnIfNoPeople && (Bot.Map.PlayerCount < partySize))) {
        return;
      }
      while ((!Bot.ShouldStop() && (Bot.Map.PlayerCount < partySize))) {
        Bot.Sleep(500);
      }
      Core.Logger(`Party gathered [${Bot.Map.PlayerNames.length}/${partySize}]`);
    }
    Core.EquipClass(ClassType.Solo);
    Core.FarmingLogger("Legion Token", quant);
    Core.RegisterQuests(6743);
    Core.AddDrop("Legion Token");
    Core.KillMonster("legionarena", "Boss", "Left", "Legion Fiend Rider", "Legion Token", quant, false);
    Core.CancelRegisteredQuests();
  }
  LTDreadrock(quant = 50000) {
    if (Core.CheckInventory("Legion Token", quant)) {
      return;
    }
    this.JoinLegion();
    this.Adv.BuyItem("underworld", 216, "Undead Champion");
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.RegisterQuests(4849);
    Core.AddDrop("Legion Token");
    Core.KillMonster("dreadrock", "r3", "Bottom", "*", "Legion Token", quant, false);
    Core.CancelRegisteredQuests();
  }
  LTCastle(quant = 50000) {
    if ((!Core.CheckInventory("Legion Castle") || Core.CheckInventory("Legion Token", quant))) {
      return;
    }
    let rewards = Core.QuestRewards(6822);
    Core.AddDrop(rewards);
    Core.RegisterQuests(6822, 6742, 6743);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.KillMonster("legionarena", "r2", "Left", "*", "Challenger Slain", 12, Core.PrivateRooms);
      Core.KillMonster("legionarena", "Boss", "Left", "Legion Fiend Rider", "Legion Fiend Rider Slain", Core.PrivateRooms);
    }
    Core.CancelRegisteredQuests();
  }
  LTArcaneParagon(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("Arcane Paragon Pet"))) {
      return;
    }
    this.JoinLegion();
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token", "Granite Dracolich Soul", "Tempest Dracolich Soul", "Deluge Dracolich Soul", "Inferno Dracolich Soul");
    Core.RegisterQuests(4896);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.HuntMonster("dragonheart", "Granite Dracolich", "Granite Dracolich Soul", 4, false);
      Core.HuntMonster("dragonheart", "Tempest Dracolich", "Tempest Dracolich Soul", 4, false);
      Core.HuntMonster("dragonheart", "Inferno Dracolich", "Inferno Dracolich Soul", 4, false);
      Core.HuntMonster("dragonheart", "Deluge Dracolich", "Deluge Dracolich Soul", 4, false);
    }
    Core.CancelRegisteredQuests();
  }
  LTThanatosParagon(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("Thanatos Paragon Pet"))) {
      return;
    }
    this.JoinLegion();
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token");
    Core.RegisterQuests(4100);
    Core.KillMonster("dragonheart", "r6", "Right", "Zombie Dragon", "Legion Token", quant, false);
    Core.CancelRegisteredQuests();
  }
  LTDreadnaughtParagon(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("Paragon Dreadnaught Pet"))) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token");
    Core.RegisterQuests(5740, 5741);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.HuntMonster("laken", "Augmented Guard", "Stolen Guard", 5);
      Core.HuntMonster("laken", "Cyborg Dog", "Stolen Dog", 6);
      Core.HuntMonster("laken", "Mad Scientist", "Taken Axe", 10);
    }
    Core.CancelRegisteredQuests();
  }
  LTMountedParagonPet(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("Mounted Paragon Pet"))) {
      return;
    }
    this.JoinLegion();
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token");
    Core.RegisterQuests(5604);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.HuntMonster("frozentower", "Ice Wolf", "Giant Coal Lump", 10);
      Core.HuntMonster("frozentower", "Ice Wolf", "Small Coal Lump", 8);
    }
    Core.CancelRegisteredQuests();
  }
  LTAscendedParagon(quant = 50000) {
    if ((Core.CheckInventory("Legion Token", quant) || !Core.CheckInventory("Ascended Paragon Pet"))) {
      return;
    }
    this.JoinLegion();
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Legion Token", quant);
    Core.AddDrop("Legion Token");
    Core.RegisterQuests(2747);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Legion Token", quant))) {
      Core.HuntMonster("tournament", "Lord Brentan", "Lord Brentan\u0027s Regal Blade");
      Core.HuntMonster("tournament", "Roderick", "Roderick\u0027s Chaotic Bane");
      Core.HuntMonster("tournament", "Knight of Thorns", "Knight of Thorns\u0027 Sword");
      Core.HuntMonster("tournament", "Johann Wryce", "Platinum of Johann Wryce");
      Core.HuntMonster("tournament", "Khai Khaldun", "Khai Khaldun\u0027s Scimitar");
    }
    Core.CancelRegisteredQuests();
  }
  JoinLegion() {
    if (Core.isCompletedBefore(793)) {
      return;
    }
    let SellUW = Bot.ShowMessageBox("Do you want the bot to sell the \u0022Undead Warrior\u0022 armor after it has succesfully joined the legion. This will return 1080 AC to you", "Sell \u0022Undead Warrior\u0022?", true);
    if (!Core.isCompletedBefore(792)) {
      this.Farm.BludrutBrawlBoss(200);
    }
    if (!Core.CheckInventory("Undead Warrior")) {
      Core.BuyItem("underworld", 215, "Undead Warrior");
    }
    if (!Bot.Inventory.Contains("Undead Warrior")) {
      Core.Logger("Undead Warrior is required in inventory to start the Legion quests.", true);
      return;
    }
    if (!this.Story.QuestProgression(789)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(789);
      Core.HuntMonster("greenguardwest", "Black Knight", "Black Knight\u0027s Eternal Contract");
      Core.EnsureComplete(789);
    }
    if (!this.Story.QuestProgression(790)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(790);
      Core.HuntMonster("dwarfhold", "Chaos Drow", "Chaos Drow slain");
      Core.HuntMonster("swordhavenundead", "Skeletal Soldier", "Skeletal Soldier slain");
      Core.HuntMonster("pirates", "Fishman Soldier", "Fishman Soldier slain");
      Core.HuntMonster("willowcreek", "Dwakel Soldier", "Dwakel Soldier slain");
      Core.EnsureComplete(790);
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(791)) {
      Core.EnsureAccept(791);
      Core.HuntMonster("battleunderb", "Undead Champion", "Ravaged Champion Soul", 80, false);
      Core.EnsureComplete(791);
    }
    if (!this.Story.QuestProgression(792)) {
      this.Story.ChainQuest(792);
    }
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(793, "prison", "King Alteon\u0027s Knight");
    this.Adv.BuyItem("underworld", 216, "Undead Champion");
    if ((((SellUW === true) && Core.isCompletedBefore(792)) && Core.CheckInventory("Undead Champion"))) {
      Core.SellItem("Undead Warrior", true);
    }
    Core.Logger("You\u0027re now part of the legion! Hail... Dage?");
  }
  ObsidianRock(quant = 666) {
    if (Core.CheckInventory("Obsidian Rock", quant)) {
      return;
    }
    this.SoulForgeHammer();
    Core.EquipClass(ClassType.Farm);
    Core.AddDrop("Obsidian Rock");
    Core.Logger((!Core.IsMember ? "Using Non-Member Method" : "Using Members Method"));
    if (!Core.IsMember) {
      Bot.Quests.UpdateQuest(1542);
    }
    Core.RegisterQuests(2742);
    Core.KillMonster((Core.IsMember ? "hydra" : "firestorm"), (Core.IsMember ? "Rune2" : "r8"), (Core.IsMember ? "Right" : "Left"), (Core.IsMember ? "Fire Imp" : "Firestorm Hatchling"), "Obsidian Rock", quant, false, false);
    Bot.Wait.ForPickup("Obsidian Rock");
    Core.CancelRegisteredQuests();
  }
  DagePvP(trophyQuant = 4000, techniqueQuant = 1000, scrollQuant = 1000, canSoloBoss = true, enableDebug = false) {
    const __self = this;
    let _canSoloBoss = null;
    if (CheckInventoryCompletion()) {
      return;
    }
    (canSoloBoss = Core.CBOBool("PvP_SoloPvPBoss", null));
    Core.AddDrop("Legion Combat Trophy", "Technique Observed", "Sword Scroll Fragment");
    Core.EquipClass(ClassType.Solo);
    let exitAttempt = 0;
    if (enableDebug) {
      Core.DL_Enable();
    }
    (exitAttempt = 0);
    while ((!Bot.ShouldStop() && !CheckInventoryCompletion())) {
      LogFarmingProgress();
      Core.Join("dagepvp-999999", "Enter0", "Spawn");
      Core.PvPMove(1, "r2", 475, 269);
      Core.PvPMove(4, "r4", 963, 351);
      Core.PvPMove(7, "r5", 843, 189);
      Core.PvPMove(9, "r6", 937, 389);
      if ((scrollQuant > 0)) {
        FarmScrollArea();
      }
      if (((((trophyQuant === 0) || Core.CheckInventory("Legion Combat Trophy", trophyQuant))) && (((techniqueQuant === 0) || Core.CheckInventory("Technique Observed", techniqueQuant))))) {
        Exit("Enter0", exitAttempt);
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(12, "r12", 758, 338);
      if (!canSoloBoss) {
        Core.PVPKilling();
      }
      if ((!Bot.Player.Alive() || (Bot.Player.Cell() === "Enter0"))) {
        Core.DebugLogger(this, "You\u0027re dead stupid");
        Exit("Enter0", exitAttempt);
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(23, "r13", 933, 394);
      if (!canSoloBoss) {
        Core.PVPKilling();
      }
      if ((!Bot.Player.Alive() || (Bot.Player.Cell() === "Enter0"))) {
        Core.DebugLogger(this, "You\u0027re dead stupid");
        Exit("Enter0", exitAttempt);
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(25, "r14", 846, 181);
      if (!canSoloBoss) {
        Core.PVPKilling();
      }
      if ((!Bot.Player.Alive() || (Bot.Player.Cell() === "Enter0"))) {
        Core.DebugLogger(this, "You\u0027re dead stupid");
        Exit("Enter0", exitAttempt);
        /* [skipped: GotoStatement] */
      }
      Core.PvPMove(28, "r15", 941, 348);
      let startTrophy = Bot.Inventory.GetQuantity("Legion Combat Trophy");
      let startTechnique = Bot.Inventory.GetQuantity("Technique Observed");
      let startScroll = Bot.Inventory.GetQuantity("Sword Scroll Fragment");
      Bot.Combat.Kill(27);
      if ((!Bot.Player.Alive() || (Bot.Player.Cell() === "Enter0"))) {
        Core.DebugLogger(this, "You\u0027re dead stupid");
        Exit("Enter0", exitAttempt);
        /* [skipped: GotoStatement] */
      }
      Bot.Wait.ForDrop("Legion Combat Trophy", 40);
      Bot.Wait.ForPickup("Legion Combat Trophy");
      let trophyNow = Bot.Inventory.GetQuantity("Legion Combat Trophy");
      let techniqueNow = Bot.Inventory.GetQuantity("Technique Observed");
      let scrollNow = Bot.Inventory.GetQuantity("Sword Scroll Fragment");
      while ((((!Bot.ShouldStop() && (trophyNow <= startTrophy)) && (techniqueNow <= startTechnique)) && (scrollNow <= startScroll))) {
        Core.Sleep(500);
        (trophyNow = Bot.Inventory.GetQuantity("Legion Combat Trophy"));
        (techniqueNow = Bot.Inventory.GetQuantity("Technique Observed"));
        (scrollNow = Bot.Inventory.GetQuantity("Sword Scroll Fragment"));
      }
      LogFarmingProgress();
      Exit("Enter0", exitAttempt);
    }
    if ((Bot.Map.Name() === "dagepvp")) {
      Core.Join("Battleon-99999");
    }
    function LogFarmingProgress() {
      if ((trophyQuant > 0)) {
        Core.FarmingLogger("Legion Combat Trophy", trophyQuant);
      }
      if ((techniqueQuant > 0)) {
        Core.FarmingLogger("Technique Observed", techniqueQuant);
      }
      if ((scrollQuant > 0)) {
        Core.FarmingLogger("Sword Scroll Fragment", scrollQuant);
      }
    }
    function CheckInventoryCompletion() {
      return ((Core.CheckInventory("Legion Combat Trophy", trophyQuant) && Core.CheckInventory("Technique Observed", techniqueQuant)) && Core.CheckInventory("Sword Scroll Fragment", scrollQuant));
    }
    function FarmScrollArea() {
      if ((scrollQuant === 0)) {
        return;
      }
      Core.PvPMove(11, "r7", 513, 286);
      Core.PvPMove(15, "r10", 832, 347);
      Core.PVPKilling();
      if (!Bot.Player.Alive()) {
        Core.DebugLogger(__self, "You\u0027re dead stupid");
        Exit("Enter0", exitAttempt);
      }
      Core.PvPMove(20, "r11", 943, 391);
      Core.PVPKilling();
      if ((!Bot.Player.Alive() || (Bot.Player.Cell() === "Enter0"))) {
        Core.DebugLogger(__self, "You\u0027re dead stupid");
        Exit("Enter0", exitAttempt);
      }
      Core.PvPMove(21, "r10", 9, 397);
      if ((!Bot.Player.Alive() || (Bot.Player.Cell() === "Enter0"))) {
        Core.DebugLogger(__self, "You\u0027re dead stupid");
        Exit("Enter0", exitAttempt);
      }
      Core.PvPMove(19, "r7", 7, 392);
      Core.PvPMove(14, "r6", 482, 483);
    }
    function Exit(cell, exitAttempt) {
      let ExitAttempt = exitAttempt;
      let Death = 0;
      if (!Bot.Player.Alive()) {
        /* [skipped: GotoStatement] */
      } else {
        /* [skipped: GotoStatement] */
      }
      while ((!Bot.ShouldStop() && (Bot.Map.Name() !== "battleon"))) {
        Core.Logger(`Attempting Exit ${ExitAttempt++}.`);
        Bot.Combat.CancelTarget();
        Bot.Wait.ForCombatExit();
        Bot.Map.Join("battleon-999999");
        Core.Sleep(1500);
        if ((Bot.Map.Name() !== "battleon")) {
          Core.Logger("Failed!? HOW.. try agian");
        } else {
          Core.Logger("Successful!");
          (ExitAttempt = 0);
          break;
        }
      }
      Core.Logger(`Death: ${Death++}, resetting`);
      while (!Bot.ShouldStop()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 100);
        Core.Logger(`Attempting Death Exit ${ExitAttempt++}.`);
        Bot.Map.Join("battleon-999999");
        Bot.Wait.ForMapLoad("battleon");
        Core.Sleep(1500);
        if ((Bot.Map.Name() !== "battleon")) {
          Core.Logger("Failed!? HOW.. try agian");
        } else {
          Core.Logger("Successful!");
          (ExitAttempt = 0);
          (Death = 0);
          break;
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreLegion();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
