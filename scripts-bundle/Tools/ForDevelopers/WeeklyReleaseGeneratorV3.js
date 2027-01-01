// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/WeeklyReleaseGeneratorV3.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Tools/ForDevelopers/GeneratorHelpers/DropPacketCollector.js");
if (typeof Include === "function") Include("Tools/ForDevelopers/GeneratorHelpers/LocationSwfQuestReader.js");
if (typeof Include === "function") Include("Tools/ForDevelopers/GeneratorHelpers/QuestPacketCollector.js");
if (typeof Include === "function") Include("Tools/ForDevelopers/GeneratorHelpers/GenerateSupportUtils.js");

var WeeklyReleaseGeneratorV3 = globalThis.WeeklyReleaseGeneratorV3 = class WeeklyReleaseGeneratorV3 {
  constructor() {
    this.OptionsStorage = "WeeklyReleaseGeneratorV3";
    this.DontPreconfigure = true;
    this.Options = [({}), ({})];
    this.MapItemKeywords = ["click", "talk", "find", "read", "investigate"];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    ((__c => __c == null ? null : __c.Configure())(Bot.Config));
    Core.SetOptions(true);
    try {
      this.Generate();
    } catch (ex) {
      Core.Logger(`Generation failed: ${ex.Message}`, true);
    } finally {
      Core.SetOptions(false);
    }
  }
  Generate() {
    let useCurrentMap = (((__c => __c == null ? null : __c.Get("UseCurrentMap"))(Bot.Config)) ?? true);
    let map = "";
    if ((useCurrentMap && !(!((Bot.Map?.Name)) || String((Bot.Map?.Name)).trim().length === 0))) {
      (map = String(String(Bot.Map.Name() || "").trim() || "").toLowerCase());
    } else {
      (map = String(String(((((__c => __c == null ? null : __c.Get("MapName"))(Bot.Config)) ?? "")) || "").trim() || "").toLowerCase());
    }
    if ((!(map) || String(map).trim().length === 0)) {
      throw __singleton("InvalidOperationException");
    }
    if (!Bot.Map.Name().Equals(map, StringComparison.OrdinalIgnoreCase)) {
      Core.Join(map);
      if (!Bot.Wait.ForMapLoad(map)) {
        throw __singleton("InvalidOperationException");
      }
    }
    let location = __singleton("LocationSwfQuestReader").ReadCurrentMap();
    let questIDs = location.QuestIDs;
    if ((questIDs.length === 0)) {
      throw __singleton("InvalidOperationException");
    }
    let allQuests = this.LoadLocalQuestCatalog();
    let mapQuests = this.LoadMapQuests(questIDs);
    if ((mapQuests.length === 0)) {
      throw __singleton("InvalidOperationException");
    }
    let loadedMapQuestIDs = (mapQuests || []).map((quest => quest.ID)).ToHashSet();
    allQuests.RemoveAll((quest => (loadedMapQuestIDs || []).includes(quest.ID)));
    (allQuests.push(...(mapQuests || [])));
    let monsters = __singleton("DropPacketCollector").Collect();
    let scriptSources = this.LoadScriptSources();
    let existingMapItems = this.FindExistingMapItems(mapQuests, scriptSources);
    let repeatableQuests = Array.from((mapQuests.DistinctBy((quest => quest.ID)) || []).filter((quest => ((quest.Slot === -1) && !quest.Once))).OrderBy((quest => quest.Value)).ThenBy((quest => quest.ID)) || []);
    let storyQuests = Array.from((mapQuests.DistinctBy((quest => quest.ID)) || []).filter((quest => (quest.Slot !== -1))).OrderBy((quest => quest.Slot)).ThenBy((quest => quest.Value)).ThenBy((quest => quest.ID)) || []);
    if (((storyQuests.length === 0) && (repeatableQuests.length === 0))) {
      throw __singleton("InvalidOperationException");
    }
    let outputDirectory = Path.Combine(ClientFileSources.SkuaScriptsDIR, "WIP");
    Directory.CreateDirectory(outputDirectory);
    let mapIdentifier = this.MapIdentifier(map);
    let stalePattern = `^${Regex.Escape(mapIdentifier)}(\\d+)?(Repeatables)?\\.cs$`;
    for (const stale of __iter((Directory.GetFiles(outputDirectory, `${mapIdentifier}*.cs`) || []).filter((file => Regex.IsMatch(Path.GetFileName(file), stalePattern, RegexOptions.IgnoreCase))))) {
      File.Delete(stale);
    }
    let outputs = [];
    let currentMapQuestIDs = (mapQuests || []).map((quest => quest.ID)).ToHashSet();
    if ((storyQuests.length > 0)) {
      let predecessor = (((allQuests || []).filter((quest => ((quest.Slot === storyQuests[0].Slot) && (quest.Value < storyQuests[0].Value)))).OrderByDescending((quest => quest.Value)).ThenByDescending((quest => quest.Once)).ThenByDescending((quest => quest.ID)) || [])[0] ?? null);
      let dependency = ((predecessor == null) ? null : this.FindDependency(predecessor, currentMapQuestIDs, allQuests, scriptSources));
      let className = mapIdentifier;
      let path = Path.Combine(outputDirectory, (className + ".cs"));
      Core.WriteFile(path, this.BuildStory(className, map, storyQuests, monsters, location.MapObjectsByQuest, existingMapItems, predecessor, dependency));
      (outputs.push(path));
    }
    if ((repeatableQuests.length > 0)) {
      let repeatablesClassName = `${mapIdentifier}Repeatables`;
      let repeatablesPath = Path.Combine(outputDirectory, (repeatablesClassName + ".cs"));
      Core.WriteFile(repeatablesPath, this.BuildStory(repeatablesClassName, map, repeatableQuests, monsters, location.MapObjectsByQuest, existingMapItems, null, null, true));
      (outputs.push(repeatablesPath));
    }
    Core.Logger(`Generated ${outputs.length} quest file(s):\n${(outputs || []).join("\n")}`);
    Process.Start(({ UseShellExecute: true }));
  }
  LoadLocalQuestCatalog() {
    if (!File.Exists(ClientFileSources.SkuaQuestsFile)) {
      Core.Logger("QuestData.json was not found; map quests will be loaded from the game one at a time.");
      return [];
    }
    try {
      return Array.from((((JsonConvert.DeserializeObject(File.ReadAllText(ClientFileSources.SkuaQuestsFile)) ?? [])) || []).map(QuestPacketCollector.FromData) || []);
    } catch (ex) {
      Core.Logger(`QuestData.json could not be read (${ex.Message}); map quests will be loaded from the game one at a time.`);
      return [];
    }
  }
  LoadMapQuests(questIDs) {
    let quests = [];
    let failed = [];
    let collector = __singleton("QuestPacketCollector");
    for (const questID of __iter((questIDs || []).filter((id => (id > 0))).Distinct())) {
      try {
        let loadedQuest = collector.Load(questID);
        (quests.push(loadedQuest));
        let reqCount = ((loadedQuest.Requirements?.Count) ?? 0);
        let rwdCount = ((loadedQuest.Rewards?.Count) ?? 0);
        Core.Logger(`Captured quest '${loadedQuest.Name}' [${loadedQuest.ID}] (Slot: ${loadedQuest.Slot}, Value: ${loadedQuest.Value} | Req: ${reqCount}, Rwd: ${rwdCount})`);
      } catch (_err) {
        Core.Logger(`Skipping Quest [${questID}]: no getQuests packet/QData was returned.`);
      }
    }
    if ((failed.length > 0)) {
      throw __singleton("InvalidOperationException");
    }
    return quests;
  }
  LoadScriptSources() {
    let scripts = ClientFileSources.SkuaScriptsDIR;
    return [];
  }
  FindExistingMapItems(quests, scriptSources) {
    let nextID = null;
    let id = null;
    let mapItemID = null;
    let result = ({});
    for (const quest of __iter(quests)) {
      let found = [];
      for (const script of __iter(scriptSources)) {
        let source = script.Content;
        for (const questReference of __iter(Regex.Matches(source, `\\b${quest.ID}\\b`))) {
          let end = Math.Min(source.length, (questReference.Index + 2500));
          for (const nextQuest of __iter(Regex.Matches((source || []).slice(((questReference.Index + questReference.length)), end), "\\b(?:Test|EnsureAccept|HuntMonsterQuest|MapItemQuest|ChainQuest)\\s*\\(\\s*(?\u003Cid\u003E\\d\u002B)"))) {
            if ((int.TryParse(nextQuest.Groups["id"].Value, null) && (nextID !== quest.ID))) {
              (end = ((questReference.Index + questReference.length) + nextQuest.Index));
              break;
            }
          }
          let region = (source || []).slice(questReference.Index, end);
          for (const call of __iter(Regex.Matches(region, `\\bMapItemQuest\\s*\\(\\s*${quest.ID}\\s*,\\s*"(?<map>[^"]+)"\\s*,\\s*(?:(?:new\\s*\\[\\s*\\]\\s*)?\\{{(?<ids>[\\d,\\s]+)\\}}|(?<id>\\d+))`))) {
            let ids = (call.Groups["ids"].Success ? (String(call.Groups["ids"].Value || "").split(",") || []).map((value => (int.TryParse(String(value || "").trim(), null) ? id : 0))) : [(int.TryParse(call.Groups["id"].Value, null) ? id : 0)]);
            for (const mapItemID of __iter((ids || []).filter((id => (id > 0))))) {
              if ((found || []).some((item => (item.ID === mapItemID)))) {
                continue;
              }
              (found.push(__singleton("MapItemSource")));
            }
          }
          for (const call of __iter(Regex.Matches(region, "\\bGetMapItem\\s*\\(\\s*(?\u003Cid\u003E\\d\u002B)(?\u003Cargs\u003E[^)]*)\\)"))) {
            if (((!int.TryParse(call.Groups["id"].Value, null) || (mapItemID <= 0)) || (found || []).some((item => (item.ID === mapItemID))))) {
              continue;
            }
            let strings = Regex.Matches(call.Groups["args"].Value, "\u0022(?\u003Cvalue\u003E[^\u0022]\u002B)\u0022");
            let knownMap = ((strings.length === 0) ? "" : strings[(strings.length - (1))].Groups["value"].Value);
            (found.push(__singleton("MapItemSource")));
          }
        }
      }
      if ((found.length > 0)) {
        (result[quest.ID] = found);
      }
    }
    return result;
  }
  BuildStory(className, map, quests, monsters, mapObjectsByQuest, existingMapItemsByQuest, predecessor, dependency, repeatables = false, part = null) {
    let gate = ((((quests || []).filter((quest => quest.Once)).OrderByDescending((quest => quest.Slot)).ThenByDescending((quest => quest.Value)).ThenByDescending((quest => quest.ID)) || [])[0] ?? null) ?? ((quests.OrderByDescending((quest => quest.Slot)).ThenByDescending((quest => quest.Value)).ThenByDescending((quest => quest.ID)) || [])[0] ?? null));
    let usedMonsters = Array.from(((quests.SelectMany((quest => (((quest.Requirements ?? [])) || []).map((requirement => this.FindDropMonster(requirement, quest.ID, quest.Name, monsters))))) || []).filter((monster => (monster != null))) || []).map((monster => monster)).DistinctBy((monster => monster.MonsterID)).OrderBy((monster => monster.MonsterName)).ThenBy((monster => monster.MonsterID)) || []);
    let namedMonsters = [];
    let monsterIndexes = (usedMonsters || []).filter((monster => !this.IsMonsterNameAmbiguous(monster, usedMonsters))).ToDictionary((monster => monster.MonsterID), (monster => namedMonsters.FindIndex((named => named.MonsterName.Equals(monster.MonsterName, StringComparison.OrdinalIgnoreCase)))));
    let displayMap = CultureInfo.InvariantCulture.TextInfo.ToTitleCase(map);
    let label = (repeatables ? `${displayMap} Repeatable Quests` : displayMap);
    let lines = ["/*", `name: ${label}`, (repeatables ? `description: Completes repeatable non-slotted quests found in /${map}.` : `description: Completes the quest chain in /${map}.`), `tags: ${map}, story, quests, ${String(className || "").toLowerCase()}`, "*/", "//cs_include Scripts/CoreBots.cs", "//cs_include Scripts/CoreStory.cs"];
    if ((dependency != null)) {
      (lines.push(`//cs_include Scripts/${dependency.IncludePath}`));
    }
    (lines.push(...(["using Skua.Core.Interfaces;", "", `public class ${className}`, "{", "    private IScriptInterface Bot =\u003E IScriptInterface.Instance;", "    private CoreBots Core =\u003E CoreBots.Instance;", "    private static CoreStory Story { get =\u003E _Story ??= new CoreStory(); set =\u003E _Story = value; }", "    private static CoreStory _Story;"] || [])));
    if ((dependency != null)) {
      (lines.push(`    private static ${dependency.ClassName} Prerequisite {{ get => _Prerequisite ??= new ${dependency.ClassName}(); set => _Prerequisite = value; }}`));
      (lines.push(`    private static ${dependency.ClassName} _Prerequisite;`));
    }
    (lines.push(...(["", "    public void ScriptMain(IScriptInterface Bot)", "    {", "        Core.SetOptions();", "        Storyline();", "        Core.SetOptions(false);", "    }", "", "    public void Storyline()", "    {"] || [])));
    if (!repeatables) {
      (lines.push(`        if (Core.isCompletedBefore(${gate.ID}))`));
      (lines.push("            return;"));
      (lines.push(""));
    }
    if ((dependency != null)) {
      (lines.push(`        Prerequisite.${dependency.MethodName}();`));
      (lines.push(""));
    } else {
      if ((predecessor != null)) {
        (lines.push(`        if (!Core.isCompletedBefore(${predecessor.ID}))`));
        (lines.push("        {"));
        (lines.push(`            Core.Logger("Complete prerequisite quest ${this.Escape(predecessor.Name)} [${predecessor.ID}] first.", messageBox: true, stopBot: true);`));
        (lines.push("            return;"));
        (lines.push("        }"));
        (lines.push(""));
      }
    }
    (lines.push("        Story.PreLoad(this);"));
    if ((!repeatables && (namedMonsters.length > 0))) {
      (lines.push(""));
      (lines.push("        string[] UseableMonsters ="));
      (lines.push("        ["));
      (lines.push(...((namedMonsters || []).map(((monster, index) => `            "${this.Escape(monster.MonsterName)}", // UseableMonsters[${index}]`)) || [])));
      (lines.push("        ];"));
    }
    for (const quest of __iter(quests.OrderBy((quest => quest.Slot)).ThenBy((quest => quest.Value)).ThenByDescending((quest => quest.Once)).ThenBy((quest => quest.ID)))) {
      this.AddQuest(lines, quest, map, monsters, mapObjectsByQuest, existingMapItemsByQuest, monsterIndexes, usedMonsters, repeatables);
    }
    (lines.push(...(["    }", "}"] || [])));
    return [];
  }
  AddQuest(lines, quest, map, monsters, mapObjectsByQuest, existingMapItemsByQuest, monsterIndexes, usedMonsters, inlineMonsterNames) {
    let objects = null;
    let existing = null;
    let requirements = (quest.Requirements ?? []);
    let acceptRequirements = (quest.AcceptRequirements ?? []);
    let localDrops = Array.from((requirements || []).map((requirement => this.FindDropMonster(requirement, quest.ID, quest.Name, monsters))) || []);
    let mapObjects = (mapObjectsByQuest.TryGetValue(quest.ID, null) ? objects : []);
    let currentMapItems = [];
    let knownMapItems = [];
    if ((existingMapItemsByQuest.TryGetValue(quest.ID, null) && (existing != null))) {
      (knownMapItems.push(...((existing || []).filter((item => (knownMapItems || []).every((known => (known.ID !== item.ID))))) || [])));
    }
    let nonlocalIndexes = [];
    let likelyMapItemIndexes = Array.from((nonlocalIndexes || []).filter((index => this.IsMapItem(requirements[index]))) || []);
    let mappedIndexes = this.MatchMapItemIndexes(currentMapItems.length, likelyMapItemIndexes, nonlocalIndexes);
    let selectedMapItems = currentMapItems;
    if ((mappedIndexes.length === 0)) {
      (mappedIndexes = this.MatchMapItemIndexes(knownMapItems.length, likelyMapItemIndexes, nonlocalIndexes));
      (selectedMapItems = knownMapItems);
    }
    (lines.push(""));
    (lines.push(`        // ${quest.ID} | ${this.EscapeComment(quest.Name)}`));
    let questBodyStart = lines.length;
    if (((requirements.length > 0) && (acceptRequirements.length > 0))) {
      (lines.push("        if ("));
      for (let index = 0; (index < acceptRequirements.length); index++) {
        let requirement = acceptRequirements[index];
        let quantity = Math.Max(1, requirement.Quantity);
        let check = `!Core.CheckInventory(${requirement.ID}, ${quantity})`;
        let delimiter = ((index === (acceptRequirements.length - 1)) ? "" : " ||");
        (lines.push(`            ${check}${delimiter} // ${this.EscapeComment(requirement.Name)}`));
      }
      (lines.push("        )"));
      (lines.push("        {"));
      (lines.push(`            Core.Logger("Missing accept requirements for ${this.Escape(quest.Name)} [${quest.ID}].", messageBox: true, stopBot: true);`));
      (lines.push("            return;"));
      (lines.push("        }"));
    }
    if ((requirements.length === 0)) {
      (lines.push(`        Story.ChainQuest(${quest.ID});`));
    } else {
      let accepted = false;
      let currentMapHelperCompletesQuest = false;
      if ((mappedIndexes.length > 0)) {
        let acquisitions = Array.from((mappedIndexes || []).map(((requirementIndex, index) => [selectedMapItems[index], requirements[requirementIndex]])) || []);
        let currentMapAcquisitions = Array.from((acquisitions || []).filter((acquisition => acquisition.Source.CurrentMapVerified)) || []);
        if ((currentMapAcquisitions.length > 0)) {
          let quantities = Array.from((currentMapAcquisitions || []).map((acquisition => Math.Max(1, acquisition.Requirement.Quantity))) || []);
          if (((quantities.Distinct() || []).length === 1)) {
            let ids = ((currentMapAcquisitions.length === 1) ? String(currentMapAcquisitions[0].Source.ID) : `[${((currentMapAcquisitions || []).map((acquisition => acquisition.Source.ID)) || []).join(", ")}]`);
            let amount = ((quantities[0] === 1) ? "" : `, ${quantities[0]}`);
            (lines.push(`        Story.MapItemQuest(${quest.ID}, "${map}", ${ids}${amount});`));
          } else {
            let items = ((currentMapAcquisitions || []).map((acquisition => `(${acquisition.Source.ID}, ${Math.Max(1, acquisition.Requirement.Quantity)}, "${map}")`)) || []).join(", ");
            (lines.push(`        Story.MapItemQuest(${quest.ID}, [${items}]);`));
          }
          (accepted = true);
        }
        let offMapAcquisitions = Array.from((acquisitions || []).filter((acquisition => !acquisition.Source.CurrentMapVerified)) || []);
        if (((offMapAcquisitions.length > 0) && !accepted)) {
          (lines.push(`        Core.EnsureAccept(${quest.ID});`));
          (accepted = true);
        }
        for (const acquisition of __iter(offMapAcquisitions)) {
          (lines.push(`        Core.GetMapItem(${acquisition.Source.ID}, ${Math.Max(1, acquisition.Requirement.Quantity)}, "FILL_LOCATION"); // ${this.EscapeComment(acquisition.Requirement.Name)}`));
        }
        (currentMapHelperCompletesQuest = (((currentMapAcquisitions.length > 0) && (offMapAcquisitions.length === 0)) && (mappedIndexes.length === requirements.length)));
      }
      let unresolvedIndexes = [];
      let unresolvedMapItemIndexes = [];
      if ((unresolvedMapItemIndexes.length > 0)) {
        let missing = ((unresolvedMapItemIndexes || []).map((index => `${requirements[index].Name} [${requirements[index].ID}]`)) || []).join(", ");
        throw __singleton("InvalidOperationException");
      }
      let huntIndexes = [];
      if ((huntIndexes.length === 0)) {
        if (!currentMapHelperCompletesQuest) {
          (lines.push(`        Core.EnsureComplete(${quest.ID});`));
        }
        /* [skipped: GotoStatement] */
      }
      let hasAmbiguousTarget = (huntIndexes || []).some((index => ((localDrops[index] != null) && this.IsMonsterNameAmbiguous(localDrops[index], usedMonsters))));
      let needsExplicitHunt = (hasAmbiguousTarget || (huntIndexes || []).some((index => (localDrops[index] == null))));
      if (needsExplicitHunt) {
        if (!accepted) {
          (lines.push(`        Core.EnsureAccept(${quest.ID});`));
          (accepted = true);
        }
        this.EmitExplicitHunts(lines, quest, requirements, localDrops, huntIndexes, map, usedMonsters);
        (lines.push(`        Core.EnsureComplete(${quest.ID});`));
        /* [skipped: GotoStatement] */
      }
      let orderedIndexes = [];
      let monsterNames = Array.from((orderedIndexes || []).map((index => { let local = localDrops[index]; return (inlineMonsterNames ? `"${this.Escape(local.MonsterName)}"` : `UseableMonsters[${monsterIndexes[local.MonsterID]}]`);  })) || []);
      let sameMonster = (((orderedIndexes || []).map((index => localDrops[index].MonsterID)).Distinct() || []).length === 1);
      if (sameMonster) {
        let itemSummary = ((orderedIndexes || []).map((index => `${this.EscapeComment(requirements[index].Name)} x${Math.Max(1, requirements[index].Quantity)}`)) || []).join(", ");
        (lines.push(`        Story.KillQuest(${quest.ID}, "${map}", ${monsterNames[0]}); // ${itemSummary}`));
      } else {
        if (!accepted) {
          (lines.push(`        Core.EnsureAccept(${quest.ID});`));
        }
        for (let position = 0; (position < orderedIndexes.length); position++) {
          let index = orderedIndexes[position];
          let requirement = requirements[index];
          let quantity = String(Math.Max(1, requirement.Quantity));
          let permanence = "";
          if (!requirement.Temp) {
            (permanence = ", isTemp: false");
          }
          (lines.push(`        Core.HuntMonster("${map}", ${monsterNames[position]}, "${this.Escape(requirement.Name)}", ${quantity}${permanence});`));
        }
        (lines.push(`        Core.EnsureComplete(${quest.ID});`));
      }
    }
    lines.Insert(questBodyStart, `        if (!Story.QuestProgression(${quest.ID}))`);
    lines.Insert((questBodyStart + 1), "        {");
    for (let index = (questBodyStart + 2); (index < lines.length); index++) {
      (lines[index] = ("    " + lines[index]));
    }
    (lines.push("        }"));
  }
  MatchMapItemIndexes(mapItemCount, likelyMapItemIndexes, nonlocalIndexes) {
    return ((mapItemCount > 0) ? [] : ((mapItemCount > 0) ? [] : []));
  }
  EmitExplicitHunts(lines, quest, requirements, localDrops, huntIndexes, map, usedMonsters) {
    for (const classType of __iter(["Solo", "Farm"])) {
      let group = [];
      if ((group.length === 0)) {
        continue;
      }
      (lines.push(`        Core.EquipClass(ClassType.${classType});`));
      for (const index of __iter(group)) {
        let requirement = requirements[index];
        let local = localDrops[index];
        let quantity = String(Math.Max(1, requirement.Quantity));
        let permanence = (requirement.Temp ? "" : ", isTemp: false");
        if (this.IsMonsterNameAmbiguous(local, usedMonsters)) {
          (lines.push(`        Core.HuntMonsterMapID("${map}", Bot.Monsters.MapMonsters.First(monster => monster.ID == ${local.MonsterID}).MapID, "${this.Escape(requirement.Name)}", ${quantity}${permanence});`));
        } else {
          (lines.push(`        Core.HuntMonster("${map}", "${this.Escape(local.MonsterName)}", "${this.Escape(requirement.Name)}", ${quantity}${permanence});`));
        }
      }
    }
    let unresolvedDropIndexes = [];
    if ((unresolvedDropIndexes.length > 0)) {
      let missing = ((unresolvedDropIndexes || []).map((index => `${requirements[index].Name} [${requirements[index].ID}]`)) || []).join(", ");
      CoreBots.Instance.Logger(`Unresolved drop monster(s) for quest ${quest.Name} [${quest.ID}]: ${missing}. FILL_LOCATION / FILL_MONSTER emitted.`, true);
    }
    for (const index of __iter(unresolvedDropIndexes)) {
      let requirement = requirements[index];
      let quantity = String(Math.Max(1, requirement.Quantity));
      let permanence = (requirement.Temp ? "" : ", isTemp: false");
      (lines.push(`        // TODO: resolve drop source for ${this.EscapeComment(requirement.Name)} [${requirement.ID}]`));
      (lines.push(`        Core.HuntMonster("FILL_LOCATION", "FILL_MONSTER", "${this.Escape(requirement.Name)}", ${quantity}${permanence});`));
    }
  }
  IsMapItem(requirement) {
    return (this.MapItemKeywords || []).some((keyword => (((requirement.Name ?? "")) || []).includes(keyword)));
  }
  HasOnlyOptionalArguments(_arguments) {
    let args = String(_arguments || "").trim();
    return ((args.length === 0) || (String(args || "").split(",") || []).every((arg => ((arg || []).includes("=") || String(arg.TrimStart() || "").toLowerCase().startsWith(String("params " || "").toLowerCase())))));
  }
  FindDependency(predecessor, currentMapQuestIDs, allQuests, scriptSources) {
    let candidates = [];
    let sameSlotQuests = Array.from((allQuests || []).filter((quest => (quest.Slot === predecessor.Slot))) || []);
    for (const script of __iter(scriptSources)) {
      let source = script.Content;
      if (!Regex.IsMatch(source, `\\b${predecessor.ID}\\b`)) {
        continue;
      }
      let classMatch = Regex.Match(source, "public\\s\u002Bclass\\s\u002B(?\u003Cname\u003E\\w\u002B)");
      if (!classMatch.Success) {
        continue;
      }
      for (const method of __iter(Regex.Matches(source, "public\\s\u002Bvoid\\s\u002B(?\u003Cname\u003E\\w\u002B)\\s*\\((?\u003Cargs\u003E[^)]*)\\)\\s*\\{"))) {
        if (!this.HasOnlyOptionalArguments(method.Groups["args"].Value)) {
          continue;
        }
        let end = GeneratorSupportUtils.FindClosingBrace(source, ((method.Index + method.length) - 1));
        if ((end < 0)) {
          continue;
        }
        let body = (source || []).slice(method.Index, ((end + 1)));
        if (!Regex.IsMatch(body, `\\b${predecessor.ID}\\b`)) {
          continue;
        }
        if (!Regex.IsMatch(body, `isCompletedBefore\\s*\\(\\s*${predecessor.ID}\\s*\\)`)) {
          continue;
        }
        if ((currentMapQuestIDs || []).some((id => Regex.IsMatch(body, `\\b${id}\\b`)))) {
          continue;
        }
        let referencedSlotQuests = Array.from((sameSlotQuests || []).filter((quest => Regex.IsMatch(body, `\\b${quest.ID}\\b`))) || []);
        if ((((referencedSlotQuests.length === 0) || (referencedSlotQuests.Max((quest => quest.Value)) !== predecessor.Value)) || (referencedSlotQuests || []).some((quest => (quest.Value > predecessor.Value))))) {
          continue;
        }
        let score = 100;
        if (String(Path.GetFileName(script.RelativePath) || "").toLowerCase().startsWith(String("Core" || "").toLowerCase())) {
          (score += 20);
        }
        (candidates.push([__singleton("Dependency"), score]));
      }
    }
    return (((candidates.OrderByDescending((candidate => candidate.Score)) || []).map((candidate => candidate.Dependency)) || [])[0] ?? null);
  }
  FindDropMonster(requirement, questID, questName, monsters) {
    let exactMatches = Array.from(((monsters || []).map((monster => [monster, ((monster.Items || []).filter((item => (item.ID === requirement.ID))) || []).map((item => this.QuestAssociation(item, questID, questName))).DefaultIfEmpty(0).Max()])) || []).filter((candidate => (candidate.Monster.Items || []).some((item => (item.ID === requirement.ID))))) || []);
    if ((exactMatches.length > 0)) {
      let associatedMatches = Array.from((exactMatches || []).filter((candidate => (candidate.Association > 0))) || []);
      return ((((((associatedMatches.length > 0) ? associatedMatches : exactMatches)).OrderByDescending((candidate => candidate.Association)).ThenByDescending((candidate => candidate.Monster.MonMapIDs.length)).ThenBy((candidate => candidate.Monster.MaxHP)).ThenBy((candidate => candidate.Monster.MonsterID)) || []).map((candidate => candidate.Monster)) || [])[0] ?? null);
    }
    let questMatches = Array.from((monsters || []).filter((monster => (monster.Items || []).some((item => (this.QuestAssociation(item, questID, questName) > 0))))).DistinctBy((monster => monster.MonsterID)) || []);
    return ((questMatches.length === 1) ? questMatches[0] : null);
  }
  QuestAssociation(item, questID, questName) {
    let questIDText = String(questID);
    if ((item.QuestObjectives || []).some((value => (value.Equals(questIDText, StringComparison.OrdinalIgnoreCase) || value.Equals(questName, StringComparison.OrdinalIgnoreCase))))) {
      return 2;
    }
    if ((item.QuestGated || []).some((value => (value.Equals(questIDText, StringComparison.OrdinalIgnoreCase) || value.Equals(questName, StringComparison.OrdinalIgnoreCase))))) {
      return 1;
    }
    return 0;
  }
  IsMonsterNameAmbiguous(monster, usedMonsters) {
    let sameName = [];
    if ((sameName.length <= 1)) {
      return false;
    }
    let firstDrops = [];
    return (sameName.Skip(1) || []).some((candidate => !firstDrops.SetEquals((candidate.Items || []).map((item => item.ID)))));
  }
  ClassType(monster) {
    return ((monster.MonMapIDs.length === 1) ? "Solo" : "Farm");
  }
  MapIdentifier(map) {
    let result = ({});
    if ((result.length === 0)) {
      (result = "Map");
    }
    (result = (String(char || "").toUpperCase() + (result || []).slice(1)));
    return (char.IsDigit(result[0]) ? ("Map" + result) : result);
  }
  Escape(value) {
    return String(String(value || "").replaceAll("\\", "\\\\") || "").replaceAll("\u0022", "\\\u0022");
  }
  EscapeComment(value) {
    return String(String(value || "").replaceAll("\r", " ") || "").replaceAll("\n", " ");
  }
};
WeeklyReleaseGeneratorV3.LoadScriptSources = (...__a) => __singleton("WeeklyReleaseGeneratorV3").LoadScriptSources(...__a);
WeeklyReleaseGeneratorV3.FindExistingMapItems = (...__a) => __singleton("WeeklyReleaseGeneratorV3").FindExistingMapItems(...__a);
WeeklyReleaseGeneratorV3.AddQuest = (...__a) => __singleton("WeeklyReleaseGeneratorV3").AddQuest(...__a);
WeeklyReleaseGeneratorV3.MatchMapItemIndexes = (...__a) => __singleton("WeeklyReleaseGeneratorV3").MatchMapItemIndexes(...__a);
WeeklyReleaseGeneratorV3.EmitExplicitHunts = (...__a) => __singleton("WeeklyReleaseGeneratorV3").EmitExplicitHunts(...__a);
WeeklyReleaseGeneratorV3.IsMapItem = (...__a) => __singleton("WeeklyReleaseGeneratorV3").IsMapItem(...__a);
WeeklyReleaseGeneratorV3.HasOnlyOptionalArguments = (...__a) => __singleton("WeeklyReleaseGeneratorV3").HasOnlyOptionalArguments(...__a);
WeeklyReleaseGeneratorV3.FindDependency = (...__a) => __singleton("WeeklyReleaseGeneratorV3").FindDependency(...__a);
WeeklyReleaseGeneratorV3.FindDropMonster = (...__a) => __singleton("WeeklyReleaseGeneratorV3").FindDropMonster(...__a);
WeeklyReleaseGeneratorV3.QuestAssociation = (...__a) => __singleton("WeeklyReleaseGeneratorV3").QuestAssociation(...__a);
WeeklyReleaseGeneratorV3.IsMonsterNameAmbiguous = (...__a) => __singleton("WeeklyReleaseGeneratorV3").IsMonsterNameAmbiguous(...__a);
WeeklyReleaseGeneratorV3.ClassType = (...__a) => __singleton("WeeklyReleaseGeneratorV3").ClassType(...__a);
WeeklyReleaseGeneratorV3.MapIdentifier = (...__a) => __singleton("WeeklyReleaseGeneratorV3").MapIdentifier(...__a);
WeeklyReleaseGeneratorV3.Escape = (...__a) => __singleton("WeeklyReleaseGeneratorV3").Escape(...__a);
WeeklyReleaseGeneratorV3.EscapeComment = (...__a) => __singleton("WeeklyReleaseGeneratorV3").EscapeComment(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WeeklyReleaseGeneratorV3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
