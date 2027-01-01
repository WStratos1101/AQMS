// Transpiled by AQMS Roslyn AST Transpiler from Dailies/FriendshipDailies.cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Friendship.js");

var FriendshipDailies = globalThis.FriendshipDailies = class FriendshipDailies {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get FR() { return __singleton("Friendship"); }
  set FR(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(this.Daily.frGiftNames.Concat(this.Daily.frRewards) || [])));
    Core.SetOptions();
    this.doFriendShipDailies();
  }
  doFriendShipDailies() {
    this.FR.CompleteStory();
    this.Daily.Friendships();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FriendshipDailies();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
