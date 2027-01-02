// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/ArchMage/CoreArchMage.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Farm/BuyScrolls.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");
if (typeof Include === "function") Include("ShadowsOfWar/CoreSoWMats.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/DarkCarnax.js");

var CoreArchMage = globalThis.CoreArchMage = class CoreArchMage {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "ArchMage";
    this.Options = [({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.lastMove = DateTime.MinValue;
    this.moveCooldown = TimeSpan.FromSeconds(2);
    this.currentZone = "";
    this.RequiredItems = ["ArchMage", "Providence", "Mystic Scribing Kit", "Prismatic Ether", "Arcane Locus", "Unbound Tome", "Book of Magus", "Book of Fire", "Book of Ice", "Book of Aether", "Book of Arcana", "Arcane Sigil", "Archmage"];
    this.BossDrops = ["Void Essentia", "Vital Exanima", "Everlight Flame", "Calamitous Ruin", "The Mortal Coil", "The Divine Will", "Insatiable Hunger", "Undying Resolve", "Elemental Binding"];
    this.Cosmetics = ["Arcane Sigil", "Arcane Floating Sigil", "Sheathed Archmage\u0027s Staff", "Archmage\u0027s Cowl", "Archmage\u0027s Cowl and Locks", "Archmage\u0027s Staff", "Archmage\u0027s Robes", "Divine Mantle", "Divine Veil", "Divine Veil and Locks", "Prismatic Floating Sigil", "Sheathed Providence", "Prismatic Sigil", "Astral Mantle"];
    this.army = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  get moveTask() { return __singleton("Task"); }
  set moveTask(_v) {}
  get moveTaskCts() { return __singleton("CancellationTokenSource"); }
  set moveTaskCts(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Scroll() { return __singleton("BuyScrolls"); }
  set Scroll(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get QOM() { return __singleton("CoreQOM"); }
  set QOM(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  get SOWM() { return __singleton("CoreSoWMats"); }
  set SOWM(_v) {}
  get NSOD() { return __singleton("CoreNSOD"); }
  set NSOD(_v) {}
  get DCS() { return __singleton("DarkCarnaxStory"); }
  set DCS(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(Array.from(this.RequiredItems.Concat(this.BossDrops) || []) || [])));
    Core.SetOptions();
    this.GetAM();
    Core.SetOptions(false);
  }
  GetAM(rankUpClass = true) {
    let cosmetics = Bot.Config.Get("cosmetics");
    let lumina = Bot.Config.Get("lumina_elementi");
    (this.army = Bot.Config.Get("army"));
    if (Core.CheckInventory("ArchMage", false)) {
      if (!lumina) {
        if (!cosmetics) {
          Core.Logger("You own \u0022ArchMage\u0022, farm complete.");
          return;
        } else {
          if (Core.CheckInventory(this.Cosmetics, false)) {
            Core.Logger("You own \u0022ArchMage\u0022 and the extra cometics, farm complete.");
            return;
          }
        }
      } else {
        if (Core.CheckInventory("Providence", false)) {
          if (!cosmetics) {
            Core.Logger("You own \u0022ArchMage\u0022 and \u0022Providence\u0022, farm complete.");
            return;
          } else {
            if (Core.CheckInventory(this.Cosmetics, false)) {
              Core.Logger("You own \u0022ArchMage\u0022, \u0022Providence\u0022, and the extra cometics, farm complete.");
              return;
            }
          }
        }
      }
    }
    if (this.army) {
      Core.Logger("Armying Set to True, Please have all accounts logged in and Following this Acc using the Tools \u003E Butler.cs");
    }
    Bot.Drops.Add(Array.from(this.RequiredItems.Concat(this.BossDrops).Concat(this.Cosmetics) || []));
    Core.Logger("The bot will now farm all requierments for ArchMage");
    this.SoW.CompleteCoreSoW();
    if (!Core.isCompletedBefore(9126)) {
      Core.Logger("Quests must be completed upto 9126 (9123 \u003E 9126) manualy as they require a dodge class.", true);
    }
    this.QOM.TheReshaper();
    this.Farm.SpellCraftingREP();
    this.Farm.EmberseaREP();
    this.Farm.ChaosREP();
    this.Farm.GoodREP();
    this.Farm.EvilREP();
    this.Farm.EtherStormREP();
    this.Farm.LoremasterREP();
    this.Farm.Experience(100);
    Core.Logger("Requirements complete");
    if (!Core.CheckInventory("ArchMage")) {
      Core.EnsureAccept(8918);
      Core.Logger(`ArchMage: Cosmetics = ${cosmetics}`);
      this.BookOfMagus();
      this.BookOfFire(cosmetics);
      this.BookOfIce(cosmetics);
      this.BookOfAether(cosmetics);
      this.BookOfArcana(cosmetics);
      Core.ToBank(this.Cosmetics);
      this.BossItemCheck(250, "Elemental Binding");
      Core.Unbank("Book of Magus", "Book of Fire", "Book of Ice", "Book of Aether", "Book of Arcana", "Elemental Binding");
      Core.EnsureComplete(8918);
      Bot.Wait.ForPickup("ArchMage");
      Core.ToBank(this.Cosmetics);
      if (rankUpClass) {
        this.Adv.RankUpClass("ArchMage");
      }
    }
    if (lumina) {
      this.LuminaElementi();
    }
  }
  LuminaElementi(standalone = false, Extras = false) {
    let GetCosmetics = (Bot.Config.Get("cosmetics") || (Extras === true));
    if (((standalone || GetCosmetics) ? Core.CheckInventory(Array.from((Core.EnsureLoad(8919).Rewards || []).map((x => x.ID)) || []), false) : Core.CheckInventory("Providence"))) {
      return;
    }
    if (!Bot.Quests.IsUnlocked(8919)) {
      this.GetAM(false);
    }
    Core.AddDrop("Providence");
    Core.EnsureAccept(8919);
    Core.Logger("Doing the extra quest for the 51% weapon \u0022Providence\u0022");
    this.UnboundTome((Core.CheckInventory("Book of Arcana") ? 30 : 31));
    this.BookOfArcana();
    this.BossItemCheck(2500, "Elemental Binding");
    this.SOWM.PrismaticSeams(2000);
    this.UnboundThread(100);
    for (const Enh of __iter([[71629, 43050], [70752, 42601]])) {
      if (Core.CheckInventory(Enh.ItemID)) {
        continue;
      }
      this.Adv.BuyItem("forge", 2142, Enh.ItemID, Enh.ShopItemID);
    }
    Core.EnsureComplete(8919);
    Bot.Wait.ForPickup("Providence");
    Core.Logger("Weapon obtained: \u0022Providence\u0022 [51% damage to all]");
  }
  BookOfMagus() {
    if (Core.CheckInventory("Book of Magus")) {
      return;
    }
    Core.FarmingLogger("Book of Magus", 1);
    this.UnboundTome(1);
    Core.EnsureAccept(8913);
    this.BLOD.GetBlindingWeapon(WeaponOfDestiny.Mace);
    this.BLOD.BrilliantAura(200);
    this.Scroll.BuyScroll(Scrolls.Mystify, 50);
    this.SOWM.PrismaticSeams(250);
    Core.HuntMonster("noxustower", "Lightguard Caster", "Mortal Essence", 100, false);
    Core.HuntMonster("portalmazec", "Pactagonal Knight", "Orthogonal Energy", 150, false);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("timeinn", "Ezrajal", "Celestial Magia", 50, false);
    Core.EnsureComplete(8913);
    Bot.Wait.ForPickup("Book of Magus");
    Core.ToBank(this.BLOD.BLoDItems);
  }
  BookOfFire(Extras = false) {
    let GetCosmetics = (Bot.Config.Get("cosmetics") || (Extras === true));
    if ((GetCosmetics ? Core.CheckInventory(Array.from((Core.EnsureLoad(8914).Rewards || []).map((x => x.ID)) || []), false) : Core.CheckInventory("Book of Fire"))) {
      return;
    }
    Core.FarmingLogger("Book of Fire", 1);
    this.UnboundTome(1);
    Core.EnsureAccept(8914);
    this.Scroll.BuyScroll(Scrolls.FireStorm, 50);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("fireavatar", "Shadefire Cavalry", "ShadowFire Wisps", 200, false);
    Core.HuntMonster("fotia", "Femme Cult Worshiper", "Spark of Life", 200, false);
    Core.HuntMonster("mafic", "Living Fire", "Emblazoned Basalt", 200, false);
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("underlair", "r6", "Left", "Void Draconian", "Dense Dragon Crystal", 200, false);
    Core.EnsureComplete(8914);
    Bot.Wait.ForPickup("Book of Fire");
    Core.ToBank(this.Cosmetics);
  }
  BookOfIce(Extras = false) {
    let GetCosmetics = (Bot.Config.Get("cosmetics") || (Extras === true));
    if ((GetCosmetics ? Core.CheckInventory(Array.from((Core.EnsureLoad(8915).Rewards || []).map((x => x.ID)) || []), false) : Core.CheckInventory("Book of Ice"))) {
      return;
    }
    Core.FarmingLogger("Book of Ice", 1);
    this.UnboundTome(1);
    Core.EnsureAccept(8915);
    this.Scroll.BuyScroll(Scrolls.Frostbite, 50);
    Core.AddDrop("Ice Diamond");
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Ice Diamond", 100);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Ice Diamond", 100))) {
      Core.EnsureAccept(7279);
      Core.KillMonster("kingcoal", "r1", "Left", "*", "Frozen Coal", 10, false);
      Core.EnsureComplete(7279);
      Bot.Wait.ForPickup("Ice Diamond");
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("icepike", "Chained Kezeroth", "Rimeblossom", 100, false);
    Core.HuntMonster("icepike", "Karok The Fallen", "Starlit Frost", 100, false);
    Core.HuntMonster("icedungeon", "Shade of Kyanos", "Temporal Floe", 100, false);
    Core.EnsureComplete(8915);
    Bot.Wait.ForPickup("Book of Ice");
    Core.ToBank(this.Cosmetics);
  }
  BookOfAether(Extras = false) {
    let GetCosmetics = (Bot.Config.Get("cosmetics") || (Extras === true));
    if ((GetCosmetics ? Core.CheckInventory(Array.from((Core.EnsureLoad(8916).Rewards || []).map((x => x.ID)) || []), false) : Core.CheckInventory("Book of Aether"))) {
      return;
    }
    Core.FarmingLogger("Book of Aether", 1);
    this.BossItemCheck(1, "Void Essentia", "Vital Exanima", "Everlight Flame");
    this.UnboundTome(1);
    Core.EnsureAccept(8916);
    this.Scroll.BuyScroll(Scrolls.Eclipse, 50);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("streamwar", "Second Speaker", "A Fragment of the Beginning", false);
    Core.EnsureComplete(8916);
    Bot.Wait.ForPickup("Book of Aether");
    Core.ToBank(this.Cosmetics);
  }
  BookOfArcana(Extras = false) {
    let GetCosmetics = (Bot.Config.Get("cosmetics") || (Extras === true));
    if ((GetCosmetics ? Core.CheckInventory(Array.from((Core.EnsureLoad(8917).Rewards || []).map((x => x.ID)) || []), false) : Core.CheckInventory("Book of Arcana"))) {
      return;
    }
    Core.FarmingLogger("Book of Arcana", 1);
    this.BossItemCheck(1, "The Mortal Coil", "The Divine Will", "Insatiable Hunger", "Undying Resolve", "Calamitous Ruin");
    this.UnboundTome(1);
    Core.EnsureAccept(8917);
    this.Scroll.BuyScroll(Scrolls.EtherealCurse, 50);
    Core.EnsureComplete(8917);
    Bot.Wait.ForPickup("Book of Arcana");
    Core.ToBank(this.Cosmetics);
  }
  MysticScribingKit(quant = 99) {
    if (Core.CheckInventory(73327, quant)) {
      Core.Logger(`Mystic Scribing Kit: ${Core.dynamicQuant("Mystic Scribing Kit", false)}/${quant}`);
      return;
    }
    Core.FarmingLogger("Mystic Scribing Kit", quant);
    Core.AddDrop(73327);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(73327, quant))) {
      Core.EnsureAccept(8909);
      Core.EquipClass(ClassType.Farm);
      Core.FarmingLogger("Mystic Quills", 49);
      Core.FarmingLogger("Mystic Shards", 49);
      if (!Core.isCompletedBefore(3052)) {
        Core.EnsureAccept(3052);
        Core.GetMapItems([[1921, 1], [1922, 1], [1923, 1], [1924, 1]], "dragonrune");
        Core.EnsureComplete(3052);
      }
      while ((!Bot.ShouldStop() && !Core.CheckInventory(["Mystic Shards", "Mystic Quills"], 49))) {
        Core.EnsureAccept(3050);
        Core.HuntMonster("gilead", "Water Elemental", "Water Core", false);
        Core.HuntMonster("gilead", "Fire Elemental", "Fire Core", false);
        Core.HuntMonster("gilead", "Wind Elemental", "Air Core", false);
        Core.HuntMonster("gilead", "Earth Elemental", "Earth Core", false);
        Core.HuntMonster("gilead", "Mana Elemental", "Mana Core", false);
        Core.EnsureComplete(3050);
      }
      Core.EquipClass(ClassType.Solo);
      if (!Core.CheckInventory("Semiramis Feather")) {
        Core.AddDrop("Semiramis Feather");
        Core.EnsureAccept(6286);
        Core.KillMonster("guardiantree", "r12", "Left", "Terrane", "Terrane Defeated");
        Core.EnsureComplete(6286);
        Bot.Wait.ForPickup("Semiramis Feather");
      }
      Core.HuntMonster("deepchaos", "Kathool", "Mystic Ink", false);
      Core.EnsureComplete(8909);
      Bot.Wait.ForPickup("Mystic Scribing Kit");
    }
  }
  PrismaticEther(quant = 99) {
    if (Core.CheckInventory(73333, quant)) {
      Core.Logger(`Prismatic Ether: ${Core.dynamicQuant("Prismatic Ether", false)}/${quant}`);
      return;
    }
    if (!Bot.Quests.IsUnlocked(8910)) {
      this.MysticScribingKit(1);
    }
    Core.FarmingLogger("Prismatic Ether", quant);
    Core.AddDrop(73333);
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(73333, quant))) {
      Core.EnsureAccept(8910);
      Core.KillMonster("fiendshard", "r9", "Left", 15, "Infernal Ether", false);
      Core.HuntMonster("celestialarenad", "Aranx", "Celestial Ether", false);
      Core.HuntMonster("eternalchaos", "Eternal Drakath", "Chaotic Ether", false);
      Core.KillMonster("shadowattack", "Boss", "Left", "Death", "Mortal Ether", false);
      Core.HuntMonster("gaiazor", "Gaiazor", "Vital Ether", false);
      Core.EnsureComplete(8910);
      Bot.Wait.ForPickup("Prismatic Ether");
    }
  }
  ArcaneLocus(quant = 99) {
    if (Core.CheckInventory(73339, quant)) {
      Core.Logger(`Arcane Locus: ${Core.dynamicQuant("Arcane Locus", false)}/${quant}`);
      return;
    }
    if (!Bot.Quests.IsUnlocked(8911)) {
      this.PrismaticEther(1);
    }
    Core.FarmingLogger("Arcane Locus", quant);
    Core.AddDrop(73339);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(73339, quant))) {
      Core.EnsureAccept(8911);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("natatorium", "Anglerfish", "Sea Locus", false);
      Core.EquipClass(ClassType.Solo);
      Core.Sleep(2500);
      Core.Logger("cutscene happens when joining some maps, give the bot a sec to realise its not broke :P");
      Core.Sleep(2500);
      Core.KillMonster("skytower", "r13", "Bottom", "*", "Sky Locus", false);
      Core.HuntMonster("elemental", "Mana Golem", "Prime Locus Attunement", 30, false);
      Core.HuntMonster("ectocave", "Ektorax", "Earth Locus", false);
      Core.HuntMonster("drakonnan", "Drakonnan", "Fire Locus", false);
      Core.EnsureComplete(8911);
      Bot.Wait.ForPickup(73339);
    }
  }
  UnboundTome(quant = 36) {
    if (Core.CheckInventory("Unbound Tome", quant)) {
      return;
    }
    if (!Bot.Quests.IsUnlocked(8912)) {
      this.ArcaneLocus(1);
    }
    let current = Bot.Inventory.GetQuantity("Unbound Tome");
    let remaining = (quant - current);
    Core.FarmingLogger("Unbound Tome", quant);
    this.MysticScribingKit(remaining);
    this.PrismaticEther(remaining);
    this.ArcaneLocus(remaining);
    Core.AddDrop("Unbound Tome");
    while (((!Bot.ShouldStop() && Core.CheckInventory(["Mystic Scribing Kit", "Prismatic Ether", "Arcane Locus"])) && !Core.CheckInventory("Unbound Tome", quant))) {
      Core.EnsureAccept(8912);
      this.Farm.DragonRunestone(30);
      this.Adv.BuyItem("darkthronehub", 1308, "Exalted Paladin Seal");
      this.Adv.BuyItem("shadowfall", 89, "Forsaken Doom Seal");
      Core.EnsureComplete(8912);
      Bot.Wait.ForPickup("Unbound Tome");
    }
  }
  UnboundThread(quant = 100) {
    if (Core.CheckInventory("Unbound Thread", quant)) {
      return;
    }
    Core.RegisterQuests(8869);
    Core.AddDrop("Unbound Thread");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Unbound Thread", quant))) {
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("DeadLines", "Frenzied Mana", "Captured Mana", 8);
      Core.HuntMonster("DeadLines", "Shadowfall Warrior", "Armor Scrap", 8);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("DeadLines", "Eternal Dragon", "Eternal Dragon Scale");
    }
    Bot.Wait.ForPickup("Unbound Thread");
    Core.CancelRegisteredQuests();
  }
  BossItemCheck(quant = 1, Items) {
    const __self = this;
    for (const item of __iter(Items)) {
      if (Core.CheckInventory(item, quant)) {
        continue;
      }
      switch (item) {
        case "Void Essentia":
          this.NSOD.VoidAuras(75);
          Core.EquipClass(ClassType.Solo);
          if (!Core.CheckInventory("Void Essence", 25)) {
            Core.Logger("This has been changed you need 25x \u0060Void Essence\u0060 from \u0022Flibbitiestgibbet\u0022");
            return;
          }
          this.Adv.BuyItem("thevoid", 1406, item);
          break;
        case "Vital Exanima":
          this.Adv.GearStore(true);
          Core.UseBossClass();
          Core.KillMonster("dage", "Boss", "Right", "Dage the Evil", item, false);
          this.Adv.GearStore(true, true);
          break;
        case "Everlight Flame":
          this.Adv.GearStore(true);
          Core.UseBossClass();
          Core.KillMonster("fireavatar", "r9", "Left", "Avatar Tyndarius", item, false);
          this.Adv.GearStore(true, true);
          this.Adv.GearStore(true, true);
          break;
        case "Calamitous Ruin":
          if (Core.CheckInventory("Calamitous Ruin")) {
            return;
          }
          this.FarmDarkCarnax(!this.army);
          break;
        case "The Mortal Coil":
          this.Adv.GearStore(true);
          Core.EquipClass(ClassType.Dodge);
          Core.KillMonster("tercessuinotlim", "Boss2", "Right", "Nulgath", item, false);
          this.Adv.GearStore(true, true);
          this.Adv.GearStore(true, true);
          break;
        case "The Divine Will":
          Core.EquipClass(ClassType.Dodge);
          Item("celestialpast", "Azalith", item, quant);
          break;
        case "Insatiable Hunger":
          Item("voidnightbane", "Nightbane", item, quant);
          break;
        case "Undying Resolve":
          Bot.Quests.UpdateQuest(8732);
          Item("theworld", "Encore Darkon", item, quant);
          break;
        case "Elemental Binding":
          Item("archmage", "Prismata", item, quant);
          break;
      }
    }
    function Item(map, monster, item, quant, EquipBestClassType = true) {
      if (__self.army) {
        Core.HuntMonster(map, monster, item, quant, false, EquipBestClassType);
      } else {
        Core.Logger(`${item} x${quant} not found, it can be farmed (with an army) from "${monster}" in /${String(map || "").toLowerCase()}`, true);
      }
    }
  }
  MoveNightmareCarnax(zone) {
    let zoneLower = (((__c => __c == null ? null : String(__c || "").toLowerCase())(zone)) ?? "");
    if ((((zoneLower === this.currentZone) || ((DateTime.Now - this.lastMove) < this.moveCooldown)) || ((this.moveTask != null)))) {
      return;
    }
    (this.currentZone = zoneLower);
    (this.lastMove = DateTime.Now);
    (this.moveTask = Task.Run((() => { try {   Task.Delay(300, ((this.moveTaskCts?.Token) ?? null));   let y = Bot.Random.Next(380, 475);   let x = ((zoneLower === "a") ? Bot.Random.Next(600, 931) : ((zoneLower === "b") ? Bot.Random.Next(25, 326) : Bot.Random.Next(325, 601)));   Bot.Player.WalkTo(x, y);   Task.Delay(2500, ((this.moveTaskCts?.Token) ?? null)); } catch (_err) { }  }), ((this.moveTaskCts?.Token) ?? null)));
  }
  FarmDarkCarnax(attemptSolo = true) {
    if (Core.CheckInventory("Calamitous Ruin")) {
      return;
    }
    this.DCS.Storyline();
    Core.AddDrop("Synthetic Viscera");
    Core.Jump("Boss", "Left");
    Bot.Player.SetSpawnPoint();
    Core.RegisterQuests(8872);
    (Bot.Options.AttackWithoutTarget = true);
    (Bot.Events.RunToArea += this.MoveNightmareCarnax);
    (this.moveTaskCts = __singleton("CancellationTokenSource"));
    if (attemptSolo) {
      if (Core.CheckInventory("Dragon of Time")) {
        Core.Equip("Dragon of Time");
        Bot.Skills.StartAdvanced("3|2|4|2|1|2", 250, SkillUseMode.WaitForCooldown);
      } else {
        if (Core.CheckInventory("Healer (Rare)")) {
          Bot.Skills.StartAdvanced("Healer (Rare)", true, ClassUseMode.Base);
        } else {
          if (Core.CheckInventory("Healer")) {
            Bot.Skills.StartAdvanced("Healer", true, ClassUseMode.Base);
          } else {
            Core.EquipClass(ClassType.Solo);
          }
        }
      }
      this.Adv.GearStore(true);
      this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Elysium);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Calamitous Ruin"))) {
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
        Bot.Sleep(1000);
      }
      if ((Bot.Map.Name() !== "DarkCarnax")) {
        Core.Join("DarkCarnax", "Boss", "Right");
      }
      if ((Bot.Player.Cell() !== "Boss")) {
        Core.Jump("Boss", "Right");
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack("*");
      } else {
        Bot.Wait.ForMonsterDeath();
        Bot.Combat.CancelTarget();
      }
    }
    Core.CancelRegisteredQuests();
    (Bot.Options.AttackWithoutTarget = false);
    this.Adv.GearStore(true, true);
    (Bot.Events.RunToArea -= this.MoveNightmareCarnax);
    ((__c => __c == null ? null : __c.Cancel())(this.moveTaskCts));
    ((__c => __c == null ? null : __c.Dispose())(this.moveTaskCts));
    (this.moveTaskCts = null);
    (this.moveTask = null);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreArchMage();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
