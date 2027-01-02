// Transpiled by AQMS Roslyn AST Transpiler from Ultras/Various/KillMasakado.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");

var KillMasakado = globalThis.KillMasakado = class KillMasakado {
  constructor() {
    this.counterAttackTriggered = false;
    this.lastCounterAttack = DateTime.MinValue;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Kill();
    Core.SetOptions(false);
  }
  Kill() {
    if (!Core.CheckInventory("Legion Revenant")) {
      Core.Logger("You need to own the Legion Revenant class to use this script.");
      return;
    }
    if (!this.Adv.uPraxis()) {
      Core.Logger("You **HAVE** to have the Praxis enhancement to kill Masakado with this script.");
      return;
    }
    if ((!this.Adv.uPenitence() || !this.Adv.uPneuma())) {
      Core.Logger("You need to have the Penitence cape and Pneuma helm enhancements to kill Masakado with this script.");
      return;
    }
    Core.OneTimeMessage("Warning", "This script will use the Legion revenant class, and enhance it the way it\u0027s required to to kill the boss");
    Bot.Quests.UpdateQuest(10294);
    this.KilltheGuy("victormatsuri", "r8", "Left", "Masakado", ["Masakado prepares a counter attack!"], "Infinite Farm", 9999, false, true);
  }
  KilltheGuy(map, cell, pad, monster, auraNames, item = null, quant = 1, isTemp = false, log = true, ItemToUse = 0, SafeItem = 0, cancellationToken = null) {
    const __self = this;
    if (((item != null) && ((isTemp ? Bot.TempInv.Contains(item, quant) : Core.CheckInventory(item, quant))))) {
      return;
    }
    this.Adv.GearStore(true);
    Core.Equip("Legion Revenant");
    this.Adv.EnhanceEquipped(EnhancementType.Wizard, CapeSpecial.Penitence, HelmSpecial.Pneuma, WeaponSpecial.Praxis);
    let lastAuraTrigger = DateTime.MinValue;
    let auraCooldown = TimeSpan.FromSeconds(0);
    (monster = String(monster || "").trim().FormatForCompare());
    (this.counterAttackTriggered = false);
    (this.lastCounterAttack = DateTime.MinValue);
    (Bot.Events.ExtensionPacketReceived += AuraListener);
    if ((ItemToUse > 0)) {
      let fallbackPotion = 1749;
      let equipSafe = ((SafeItem > 0) ? SafeItem : fallbackPotion);
      if (!Core.CheckInventory(equipSafe)) {
        this.Adv.BuyItem("embersea", 1100, fallbackPotion, 10, 1, 17966);
      }
      EquipRetry(equipSafe);
      Core.Equip(ItemToUse);
    }
    if ((item == null)) {
      if (log) {
        Core.Logger(`Killing ${monster}`);
      }
      Bot.Combat.Kill(monster);
    } else {
      if (!isTemp) {
        Core.AddDrop(item);
      }
      if (log) {
        Core.FarmingLogger(item, quant);
      }
      while (((!Bot.ShouldStop() && !Core.CheckInventory(item, quant)) && !cancellationToken.IsCancellationRequested)) {
        while (((!Bot.ShouldStop() && !Bot.Player.Alive()) && !cancellationToken.IsCancellationRequested)) {
          Bot.Sleep(500);
        }
        if ((Bot.Map.Name() !== map)) {
          Core.Join(map, cell, pad);
        }
        if ((Bot.Player.Cell() !== cell)) {
          Core.Jump(cell, pad);
        }
        if (!this.counterAttackTriggered) {
          Bot.Combat.Attack(monster);
        }
        Bot.Sleep(500);
        if ((this.counterAttackTriggered && (((DateTime.Now - this.lastCounterAttack)).TotalSeconds < 5))) {
          if (((Bot.Player.Target == null) || (Bot.Player.Target.Name !== "Masakado"))) {
            Bot.Combat.Attack("Masakado");
          }
          Bot.Sleep(1000);
          Bot.Skills.UseSkill(3);
          Bot.Sleep(3000);
          Bot.Skills.UseSkill(3);
          (this.counterAttackTriggered = false);
        }
        if ((isTemp ? Bot.TempInv.Contains(item, quant) : ((Bot.Inventory.Contains(item, quant) || Bot.Bank.Contains(item, quant))))) {
          break;
        }
      }
    }
    (Bot.Events.ExtensionPacketReceived -= AuraListener);
    this.Adv.GearStore(true, true);
    function AuraListener(packet) {
      if (cancellationToken.IsCancellationRequested) {
        return;
      }
      if (((packet["params"]?.type) !== "json")) {
        return;
      }
      let data = (packet["params"]?.dataObj);
      if (((data == null) || (((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "ct"))) {
        return;
      }
      let anims = (data?.anims);
      if ((anims == null)) {
        return;
      }
      for (const a of __iter(anims)) {
        let auraName = ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["msg"])))(a));
        if (((!(auraName) || String(auraName).trim().length === 0) || !(auraNames || []).includes(auraName))) {
          continue;
        }
        if (((DateTime.Now - lastAuraTrigger) < auraCooldown)) {
          continue;
        }
        (lastAuraTrigger = DateTime.Now);
        (__self.counterAttackTriggered = true);
        (__self.lastCounterAttack = DateTime.Now);
        break;
      }
    }
    function EquipRetry(id) {
      Core.Equip(id);
      Bot.Wait.ForTrue((() => Bot.Inventory.IsEquipped(id)), 20);
      Bot.Sleep(2000);
      Core.Equip(id);
      Bot.Sleep(2000);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KillMasakado();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
