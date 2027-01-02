// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/SepulchuresDarkDoomBlade.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Other/Materials/DarknessShard.js");

var GetSDDB = globalThis.GetSDDB = class GetSDDB {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DS() { return __singleton("DarknessShard"); }
  set DS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetWeapon();
    Core.SetOptions(false);
  }
  GetWeapon() {
    if ((Core.CheckInventory("Sepulchure\u0027s Dark DoomBlade") || ((!Core.CheckInventory("Sepulchure\u0027s Dark DoomBlade") && !Core.CheckInventory("Sepulchure\u0027s Undead DoomBlade"))))) {
      Core.Logger("You already own this weapon or you don\u0027t have the required weapon (Sepulchure\u0027s Undead DoomBlade).");
      return;
    }
    Core.AddDrop(Core.QuestRewards(6397));
    Core.EnsureAccept(6397);
    Core.HuntMonster("ebondungeon", "Elite Dungeon Guard", "Doom Seal", 13, false);
    this.DS.GetShard(1);
    Core.EnsureComplete(6397);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GetSDDB();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
