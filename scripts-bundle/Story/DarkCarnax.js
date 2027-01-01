// Transpiled by AQMS Roslyn AST Transpiler from Story/DarkCarnax.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DarkCarnaxStory = globalThis.DarkCarnaxStory = class DarkCarnaxStory {
  constructor() {
    this.currentCarnaxZone = "";
    this.lastCarnaxMove = DateTime.MinValue;
    this.CarnaxMoveCooldown = TimeSpan.FromSeconds(2);
    this.Bot = Bot;
    this.Core = Core;
  }
  get carnaxMovementTask() { return __singleton("Task"); }
  set carnaxMovementTask(_v) {}
  get carnaxMovementCts() { return __singleton("CancellationTokenSource"); }
  set carnaxMovementCts(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline(forUltra = false) {
    if (Core.isCompletedBefore((forUltra ? 8871 : 8872))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8870, "aqlesson", "Carnax");
    if (!this.Story.QuestProgression(8871)) {
      Core.EnsureAccept(8871);
      Core.HuntMonster("doomvault", "Binky", "Binky\u0027s Uni-horn", false);
      Core.HuntMonster("deadmoor", "Nightmare", "Nightmare Mane", false);
      Core.HuntMonster("somnia", "NightWyrm", "NightWyrm Chitin", false);
      Core.HuntMonster("fearhouse", "All Fears", "Sheer Horror", false);
      Core.EnsureComplete(8871);
    }
    if (forUltra) {
      return;
    }
    if (!this.Story.QuestProgression(8872)) {
      Core.Logger(`Doing Quest: [8872] - "The Last Stand"`);
      this.SyntheticViscera(1);
      Core.Logger(`Completed Quest: [8872] - "The Last Stand"`);
    } else {
      Core.Logger(`Already Completed: [8872] - "The Last Stand"`);
    }
  }
  SyntheticViscera(quant = 1000) {
    if (Core.CheckInventory("Synthetic Viscera", quant)) {
      return;
    }
    Core.AddDrop("Synthetic Viscera");
    Core.FarmingLogger("Synthetic Viscera", quant);
    (Bot.Options.AttackWithoutTarget = true);
    (Bot.Events.RunToArea += this.DarkCarnaxMove);
    (this.carnaxMovementCts = __singleton("CancellationTokenSource"));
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
    Core.RegisterQuests(8872);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Synthetic Viscera", quant))) {
      Core.KillMonster("DarkCarnax", "Boss", "Right", "Nightmare Carnax");
    }
    Core.CancelRegisteredQuests();
    (Bot.Options.AttackWithoutTarget = false);
    this.Adv.GearStore(true, true);
    (Bot.Events.RunToArea -= this.DarkCarnaxMove);
    ((__c => __c == null ? null : __c.Cancel())(this.carnaxMovementCts));
    ((__c => __c == null ? null : __c.Dispose())(this.carnaxMovementCts));
    (this.carnaxMovementCts = null);
    (this.carnaxMovementTask = null);
  }
  DarkCarnaxMove(zone) {
    let zoneLower = (((__c => __c == null ? null : String(__c || "").toLowerCase())(zone)) ?? "");
    if ((zoneLower === this.currentCarnaxZone)) {
      return;
    }
    if (((DateTime.Now - this.lastCarnaxMove) < this.CarnaxMoveCooldown)) {
      return;
    }
    (this.currentCarnaxZone = zoneLower);
    (this.lastCarnaxMove = DateTime.Now);
    if ((this.carnaxMovementTask != null)) {
      return;
    }
    (this.carnaxMovementTask = Task.Run((() => { try {   Task.Delay(Bot.Random.Next(1000, 1500), ((this.carnaxMovementCts?.Token) ?? null));   let y = Bot.Random.Next(380, 475);   let x = ((zoneLower === "a") ? Bot.Random.Next(600, 931) : ((zoneLower === "b") ? Bot.Random.Next(25, 326) : Bot.Random.Next(325, 601)));   Bot.Player.WalkTo(x, y);   Task.Delay(Bot.Random.Next(1500, 2500), ((this.carnaxMovementCts?.Token) ?? null)); } catch (_err) { }  }), ((this.carnaxMovementCts?.Token) ?? null)));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkCarnaxStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
