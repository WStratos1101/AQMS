// Transpiled by AQMS Roslyn AST Transpiler from Story/Friendship.cs
if (typeof Include === "function") Include("CoreStory.js");

var Friendship = globalThis.Friendship = class Friendship {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CompleteStory();
  }
  CompleteStory() {
    const __self = this;
    if (Core.isCompletedBefore(9106)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(9099, "battleodium", 11202);
    this.Story.KillQuest(9100, "battleodium", "Diemond");
    this.Story.MapItemQuest(9101, "battleodium", 11203, 3);
    let waitForPacket = false;
    if (!this.Story.QuestProgression(9102)) {
      Core.EnsureAccept(9102);
      Core.Join("battleodium-100000");
      (Bot.Events.ExtensionPacketReceived += friendshipPacketReader);
      Core.JumpWait();
      while ((!Bot.ShouldStop() && !Bot.TempInv.Contains("Friendship Formed"))) {
        SendWaitedPacket(`%xt%zm%friendshipInfo%${Bot.Map.RoomID}%Maya%`);
        SendWaitedPacket(`%xt%zm%friendshipTalk%${Bot.Map.RoomID}%`);
        SendWaitedPacket(`%xt%zm%friendshipChoice%${Bot.Map.RoomID}%1%`);
      }
      (Bot.Events.ExtensionPacketReceived -= friendshipPacketReader);
      Core.EnsureComplete(9102);
    }
    if (!this.Story.QuestProgression(9103)) {
      Core.EnsureAccept(9103);
      Core.GetMapItem(11205, 1, "greyguard");
      Core.HuntMonster("greyguard", "Gloombloom", "Gloomy Monster", 1);
      Core.HuntMonster("greyguard", "Carcass Creeper", "Shadowy Monster", 1);
      Core.HuntMonster("greyguard", "Fearweaver", "Dim Monster", 1);
      Core.HuntMonster("greyguard", "Darkbark", "Dark Monster", 1);
      Core.HuntMonster("greyguard", "Twilighteeth", "Darker Monster", 1);
      Core.HuntMonster("greyguard", "Maulignant", "Darkest Monster", 1);
      Core.EnsureComplete(9103);
    }
    if (!this.Story.QuestProgression(9104)) {
      Core.EnsureAccept(9104);
      Core.Join("greyguard-100000");
      (Bot.Events.ExtensionPacketReceived += friendshipPacketReader);
      Core.JumpWait();
      while ((!Bot.ShouldStop() && !Bot.TempInv.Contains("Greyguard Friendship Formed"))) {
        SendWaitedPacket(`%xt%zm%friendshipInfo%${Bot.Map.RoomID}%Xing%`);
        SendWaitedPacket(`%xt%zm%friendshipTalk%${Bot.Map.RoomID}%`);
        SendWaitedPacket(`%xt%zm%friendshipChoice%${Bot.Map.RoomID}%1%`);
      }
      (Bot.Events.ExtensionPacketReceived -= friendshipPacketReader);
      Core.EnsureComplete(9104);
    }
    this.Story.KillQuest(9105, "greyguard", "Carcass Creeper");
    this.Story.KillQuest(9106, "greyguard", "Odium");
    function friendshipPacketReader(packet) {
      let type = packet["params"].type;
      let data = packet["params"].dataObj;
      if (((!(type == null)) && (type === "json"))) {
        let cmd = String(data.cmd);
        switch (cmd) {
          case "friendshipInfo":
          case "friendshipTalk":
          case "friendshipChoice":
            (waitForPacket = true);
            break;
        }
      }
    }
    function SendWaitedPacket(packet) {
      (waitForPacket = false);
      Bot.Send.Packet(packet);
      Bot.Wait.ForTrue((() => waitForPacket), 30);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Friendship();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
