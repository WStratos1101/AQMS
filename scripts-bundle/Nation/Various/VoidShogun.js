// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/VoidShogun.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var VoidShogun = globalThis.VoidShogun = class VoidShogun {
  constructor() {
    this.Rewards = ["Void Shogun", "Void Shogun Mask", "Void Shogun Helm", "Void Shogun Masked Helm", "Void Shogun Banner", "Void Shogun Runes", "Void Shogun Katana", "Void Shogun Naginata", "Mini Void Shogun", "Mini Void Shogun Battlepet", "Void Shogun Katanas on your Hip", "Dual Void Shogun Katanas"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    (Core.BankingBlackList.push(...(this.Rewards || [])));
    Core.SetOptions();
    this.GetShogun();
    Core.SetOptions(false);
  }
  GetShogun() {
    Core.AddDrop(this.Nation.bagDrops);
    Core.AddDrop(this.Rewards);
    Core.AddDrop("Void Voucher", "Dai Tengu Blade of Wind", "Orochi\u0027s Shadow");
    if (!Core.CheckInventory("Void Monk of Nulgath")) {
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("quibblehunt", "r2", "Left", "*", "Void Voucher", 500, false);
      Core.JumpWait();
      Core.BuyItem("quibblehunt", 1421, "Void Monk of Nulgath");
    }
    this.Farm.YokaiREP();
    this.Nation.FarmVoucher(false);
    for (const item of __iter(((Core.EnsureLoad(6484).Rewards || []).filter((x => ((x != null) && (this.Rewards || []).includes(x.Name)))) || []).map((x => x)))) {
      if (Core.CheckInventory(item.ID)) {
        Core.Logger(`Already have ${item}`);
        continue;
      }
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID, false))) {
        if (Core.CheckInventory(item.ID)) {
          Core.Logger(`Already have ${item}`);
          continue;
        }
        Core.EnsureAccept(6484);
        this.Nation.FarmUni13(1);
        this.Nation.FarmBloodGem(7);
        this.Nation.TheAssistant("Unidentified 24");
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("hachiko", "Dai Tengu", "Dai Tengu Blade of Wind", false);
        Core.HuntMonster("shogunwar", "Orochi", "Orochi\u0027s Shadow", false);
        Core.HuntMonster("necrocavern", "Shadowstone Support", "ShadowStone Rune");
        Core.EnsureComplete(6484, item.ID);
        Bot.Wait.ForPickup(item.ID);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidShogun();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
