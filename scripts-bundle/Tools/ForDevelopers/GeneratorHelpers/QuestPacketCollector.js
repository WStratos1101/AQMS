// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/GeneratorHelpers/QuestPacketCollector.cs
if (typeof Include === "function") Include("Tools/ForDevelopers/GeneratorHelpers/GenerateSupportUtils.js");

var QuestPacketCollector = globalThis.QuestPacketCollector = class QuestPacketCollector {
  constructor() {
    this.ChoiceRewardQuestIDs = [];
    this.Bot = Bot;
  }
  HasChoiceRewards(quest) {
    return ((this.ChoiceRewardQuestIDs || []).includes(quest.ID) || (((__c => __c == null ? null : (__c || []).some((reward => ((reward != null) && (reward.Type === 2)))))(quest.SimpleRewards)) === true));
  }
  Load(questID, timeoutSeconds = 10) {
    const __self = this;
    let token = null;
    let array = null;
    if ((questID <= 0)) {
      throw __singleton("ArgumentOutOfRangeException");
    }
    let questToken = null;
    let received = __singleton("ManualResetEventSlim");
    function Listener(packet) {
      try {
        let root = (((token = packet) != null) ? token : JToken.FromObject(packet));
        let data = (root["params"]?.["dataObj"]);
        let command = (((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["cmd"])))(data)) ?? "");
        if (((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["type"])))(root["params"])) !== "json") || (((command !== "getQuests") && (command !== "getQuests2"))))) {
          return;
        }
        let quests = (data?.["quests"]);
        let match = (quests?.[String(questID)]);
        if (((match == null) && ((array = quests) != null))) {
          (match = ((array || []).find((candidate => (((__c => __c == null ? null : ((__c => __c == null ? null : __c.Value())(__c["QuestID"])))(candidate)) === questID))) ?? null));
        }
        if (((match == null) || (match.Type === JTokenType.Null))) {
          return;
        }
        (questToken = match.DeepClone());
        received.Set();
      } catch (_err) {
      }
    }
    (Bot.Events.ExtensionPacketReceived += Listener);
    try {
      let deadline = DateTime.UtcNow.AddSeconds(Math.Max(1, timeoutSeconds));
      while (((!Bot.ShouldStop() && !received.IsSet) && (DateTime.UtcNow < deadline))) {
        Bot.Send.Packet(`%xt%zm%getQuests%${Bot.Map.RoomID}%${questID}%`);
        received.Wait(1000);
      }
    } finally {
      (Bot.Events.ExtensionPacketReceived -= Listener);
    }
    if ((questToken == null)) {
      throw __singleton("TimeoutException");
    }
    let quest = questToken.ToObject();
    if ((quest == null)) {
      throw __singleton("InvalidOperationException");
    }
    (quest.ID = questID);
    (quest.AcceptRequirements = this.ParseItems(questToken["oReqd"]));
    this.SetRequirements(quest, this.ParseRequirements(questToken));
    if (this.HasEntries((questToken["oRewards"]?.["itemsC"]))) {
      (this.ChoiceRewardQuestIDs.push(questID));
    }
    return quest;
  }
  FromData(data) {
    const __self = this;
    let requirements = (data.Requirements ?? []);
    let raw = ({ null: data.ID, null: data.Slot, null: data.Value, null: data.Name, null: "", null: "", null: (data.Once ? "1" : "0"), null: data.Field, null: data.Index, null: (data.Upgrade ? "1" : "0"), null: data.Level, null: data.RequiredClassID, null: data.RequiredClassPoints, null: data.RequiredFactionId, null: data.RequiredFactionRep, null: data.Gold, null: data.XP, null: ItemsByID((data.AcceptRequirements ?? [])), null: ItemsByID(requirements), null: __singleton("JArray") });
    let quest = (raw.ToObject() ?? (() => { throw __singleton("InvalidOperationException"); })());
    (quest.AcceptRequirements = (data.AcceptRequirements ?? []));
    this.SetRequirements(quest, requirements);
    (quest.Rewards = (data.Rewards ?? []));
    (quest.SimpleRewards = (data.SimpleRewards ?? []));
    if ((quest.SimpleRewards || []).some((reward => ((reward != null) && (reward.Type === 2))))) {
      (this.ChoiceRewardQuestIDs.push(quest.ID));
    }
    return quest;
    function ItemsByID(items) {
      return [];
    }
  }
  ParseRequirements(questToken) {
    let quantity = null;
    let requirements = this.ParseItems(questToken["oItems"]);
    let quantities = this.ReadTurninQuantities(questToken["turnin"]);
    for (const item of __iter(requirements)) {
      if (quantities.TryGetValue(item.ID, null)) {
        (item.Quantity = quantity);
      }
    }
    return requirements;
  }
  ParseItems(source) {
    let id = null;
    let token = null;
    let keyedID = null;
    let obj = null;
    let array = null;
    let values = (((obj = source) != null) ? (obj.Properties() || []).map((property => [property.Value, (int.TryParse(property.Name, null) ? id : 0)])) : (((array = source) != null) ? (array || []).map((token => [token, 0])) : Enumerable.Empty()));
    let result = [];
    for (const _item of __iter(values)) {
      let item = token.ToObject();
      if ((item == null)) {
        continue;
      }
      if ((item.ID <= 0)) {
        (item.ID = keyedID);
      }
      if ((item.ID > 0)) {
        (result.push(item));
      }
    }
    return result;
  }
  ReadTurninQuantities(source) {
    let array = null;
    let obj = null;
    let values = (((array = source) != null) ? array.Children() : (((obj = source) != null) ? (obj.Properties() || []).map((property => property.Value)) : Enumerable.Empty()));
    let result = ({});
    for (const value of __iter(values)) {
      let id = GeneratorSupportUtils.ReadInt(value, "ItemID", "ID", "iItemID");
      let quantity = GeneratorSupportUtils.ReadInt(value, "iQty", "Quantity", "Qty");
      if ((id > 0)) {
        (result[id] = Math.Max(1, quantity));
      }
    }
    return result;
  }
  HasEntries(value) {
    let obj = null;
    let array = null;
    return (((obj = value) != null) ? obj.HasValues : (((array = value) != null) ? (array.length > 0) : false));
  }
  SetRequirements(quest, requirements) {
    let cache = "Quest".GetField("_reqCache", (BindingFlags.Instance | BindingFlags.NonPublic));
    if ((cache == null)) {
      throw __singleton("InvalidOperationException");
    }
    cache.SetValue(quest, requirements);
  }
};
QuestPacketCollector.HasChoiceRewards = (...__a) => __singleton("QuestPacketCollector").HasChoiceRewards(...__a);
QuestPacketCollector.FromData = (...__a) => __singleton("QuestPacketCollector").FromData(...__a);
QuestPacketCollector.ParseRequirements = (...__a) => __singleton("QuestPacketCollector").ParseRequirements(...__a);
QuestPacketCollector.ParseItems = (...__a) => __singleton("QuestPacketCollector").ParseItems(...__a);
QuestPacketCollector.ReadTurninQuantities = (...__a) => __singleton("QuestPacketCollector").ReadTurninQuantities(...__a);
QuestPacketCollector.HasEntries = (...__a) => __singleton("QuestPacketCollector").HasEntries(...__a);
QuestPacketCollector.SetRequirements = (...__a) => __singleton("QuestPacketCollector").SetRequirements(...__a);

