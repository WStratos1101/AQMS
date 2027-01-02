// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/MergeTemplateHelperV3.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Tools/ForDevelopers/CaseStorage.js");
if (typeof Include === "function") Include("Tools/ForDevelopers/GeneratorHelpers/DropPacketCollector.js");
if (typeof Include === "function") Include("Tools/ForDevelopers/GeneratorHelpers/LocationSwfQuestReader.js");
if (typeof Include === "function") Include("Tools/ForDevelopers/GeneratorHelpers/QuestPacketCollector.js");

var MergeTemplateHelperV3 = globalThis.MergeTemplateHelperV3 = class MergeTemplateHelperV3 {
  constructor() {
    this.OptionsStorage = "MergeTemplateHelperV3";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions(true);
    try {
      this.Generate();
    } catch (ex) {
      Core.Logger(`Generation failed: ${ex}`, true);
    } finally {
      Core.SetOptions(false);
    }
  }
  Generate() {
    if ((((__c => __c == null ? null : __c.Get("regenerateExisting"))(Bot.Config)) ?? false)) {
      let regenerationIgnoreCaseStorage = (((__c => __c == null ? null : __c.Get("ignoreCaseStorage"))(Bot.Config)) ?? false);
      this.RegenerateExisting(regenerationIgnoreCaseStorage);
      return;
    }
    let map = String(String(((((__c => __c == null ? null : __c.Get("location"))(Bot.Config)) ?? "")) || "").trim() || "").toLowerCase();
    let requestedShopID = (((__c => __c == null ? null : __c.Get("shopID"))(Bot.Config)) ?? 0);
    let ignoreCaseStorage = (((__c => __c == null ? null : __c.Get("ignoreCaseStorage"))(Bot.Config)) ?? false);
    if ((!(map) || String(map).trim().length === 0)) {
      throw __singleton("InvalidOperationException");
    }
    Core.Join(map);
    if (!Bot.Wait.ForMapLoad(map)) {
      throw __singleton("InvalidOperationException");
    }
    let location = __singleton("LocationSwfQuestReader").ReadCurrentMap();
    let shopIDs = ((requestedShopID > 0) ? [requestedShopID] : location.ShopIDs);
    if ((shopIDs.length === 0)) {
      throw __singleton("InvalidOperationException");
    }
    let monsters = __singleton("DropPacketCollector").Collect();
    let mapQuests = this.LoadMapQuests(location.QuestIDs);
    let outputs = [];
    for (const shopID of __iter(shopIDs.Distinct().OrderBy((id => id)))) {
      let output = this.GenerateShop(map, shopID, monsters, mapQuests, location.MapObjectsByQuest, ignoreCaseStorage);
      if ((output != null)) {
        (outputs.push(output));
      }
    }
    if ((outputs.length === 0)) {
      throw __singleton("InvalidOperationException");
    }
    Core.Logger(`Generated ${outputs.length} merge template(s):\n${(outputs || []).join("\n")}`);
    if (((outputs.length === 1) && File.Exists(outputs[0]))) {
      Process.Start(({ UseShellExecute: true }));
    } else {
      let outputDirectory = Path.Combine(ClientFileSources.SkuaScriptsDIR, "WIP");
      Process.Start(({ UseShellExecute: true }));
    }
  }
  RegenerateExisting(ignoreCaseStorage) {
    let shopID = null;
    Core.Logger("Select an existing merge script to regenerate.");
    let path = this.SelectExistingMergeScript();
    if (Bot.ShouldStop()) {
      Core.Logger("Regeneration stopped.");
      return;
    }
    if ((!(path) || String(path).trim().length === 0)) {
      Core.Logger("Regeneration cancelled; no file was selected.");
      return;
    }
    Core.Logger(`Selected ${Path.GetFileName(path)}. Validating merge script...`);
    let scriptsDirectory = Path.GetFullPath(ClientFileSources.SkuaScriptsDIR);
    let selectedPath = Path.GetFullPath(path);
    let relativePath = Path.GetRelativePath(scriptsDirectory, selectedPath);
    if ((((((Path.GetExtension(selectedPath).Equals(".cs", StringComparison.OrdinalIgnoreCase) === false) || (relativePath === "..")) || String(relativePath || "").toLowerCase().startsWith(String((".." + Path.DirectorySeparatorChar) || "").toLowerCase())) || Path.IsPathRooted(relativePath)) || !File.Exists(selectedPath))) {
      throw __singleton("InvalidOperationException");
    }
    let existingContent = File.ReadAllText(selectedPath);
    let mergeCall = Regex.Match(existingContent, "Adv\\.StartBuyAllMerge\\s*\\(\\s*\u0022(?\u003Cmap\u003E(?:\\\\.|[^\u0022])*)\u0022\\s*,\\s*(?\u003CshopID\u003E\\d\u002B)", RegexOptions.CultureInvariant);
    if (((!mergeCall.Success || !int.TryParse(mergeCall.Groups["shopID"].Value, null)) || (shopID <= 0))) {
      throw __singleton("InvalidOperationException");
    }
    let map = String(String(mergeCall.Groups["map"].Value || "").trim() || "").toLowerCase();
    if ((!(map) || String(map).trim().length === 0)) {
      throw __singleton("InvalidOperationException");
    }
    Core.Logger(`Joining /${map} to regenerate ${Path.GetFileName(selectedPath)} (shop ${shopID})...`);
    Core.Join(map);
    if (!Bot.Wait.ForMapLoad(map)) {
      throw __singleton("InvalidOperationException");
    }
    Core.Logger(`Loaded /${map}. Reading its location SWF...`);
    let location = __singleton("LocationSwfQuestReader").ReadCurrentMap();
    Core.Logger(`Read location SWF: ${location.ShopIDs.length} shop(s), ${location.QuestIDs.length} quest(s).`);
    if (!(location.ShopIDs || []).includes(shopID)) {
      Core.Logger(`Shop ${shopID} was not listed in the current location SWF; attempting to load it directly.`);
    }
    Core.Logger("Collecting monster drops. This may take several seconds...");
    let monsters = __singleton("DropPacketCollector").Collect();
    Core.Logger(`Collected drops for ${monsters.length} monster(s).`);
    Core.Logger(`Loading ${location.QuestIDs.length} map quest(s)...`);
    let mapQuests = this.LoadMapQuests(location.QuestIDs);
    Core.Logger(`Loaded ${mapQuests.length} map quest(s). Generating updated merge template...`);
    let output = this.GenerateShop(map, shopID, monsters, mapQuests, location.MapObjectsByQuest, ignoreCaseStorage, selectedPath);
    if ((output == null)) {
      throw __singleton("InvalidOperationException");
    }
    Core.Logger(`Successfully regenerated ${Path.GetFileName(selectedPath)}. Existing custom code outside generated sections was retained.`);
    Process.Start(({ UseShellExecute: true }));
  }
  SelectExistingMergeScript() {
    let fileDialog = Ioc.Default.GetRequiredService();
    let pickerTask = __singleton("TaskCompletionSource");
    let pickerThread = ({ IsBackground: true, Name: "Merge Script File Picker" });
    pickerThread.SetApartmentState(ApartmentState.STA);
    pickerThread.Start();
    while (!pickerTask.Task.IsCompleted) {
      if (Bot.ShouldStop()) {
        Core.Logger("Stop requested while the merge-script picker was open. The script will stop without waiting for the picker.");
        return null;
      }
      Core.Sleep();
    }
    return pickerTask.Task.GetAwaiter().GetResult();
  }
  LoadMapQuests(questIDs) {
    let result = [];
    let collector = __singleton("QuestPacketCollector");
    for (const questID of __iter((questIDs || []).filter((id => (id > 0))).Distinct())) {
      Core.Logger(`Capturing quest ${questID} from its getQuests packet.`);
      try {
        (result.push(collector.Load(questID)));
      } catch (_err) {
        Core.Logger(`Skipping quest ${questID}: no getQuests packet/QData was returned.`);
        continue;
      }
      Core.Sleep();
    }
    return result;
  }
  GenerateShop(map, shopID, monsters, mapQuests, mapObjectsByQuest, ignoreCaseStorage, existingFilePath = null) {
    let target = null;
    let predecessor = null;
    let switchOpen = null;
    let switchClose = null;
    let allShopItems = Array.from((Core.GetShopItems(map, shopID).GroupBy((item => item.ID)) || []).map((group => ((group || [])[0] ?? null))) || []);
    let shopItems = Array.from((allShopItems || []).filter((item => (item.Requirements != null))) || []);
    if ((shopItems.length === 0)) {
      Core.Logger(`Skipping non-merge shop ${(Bot.Shops.Name ?? String(shopID))} [${shopID}].`);
      return null;
    }
    let shopItemIDs = (allShopItems || []).map((item => item.ID)).ToHashSet();
    let ingredients = Array.from(((shopItems.SelectMany((item => item.Requirements)) || []).filter((item => !(shopItemIDs || []).includes(item.ID))).GroupBy((item => item.ID)) || []).map((group => ((group || [])[0] ?? null))).OrderBy((item => item.Name)) || []);
    let shopName = (Bot.Shops.Name ?? `Shop ${shopID}`);
    let displayName = (this.CleanShopName(shopName) + " Merge");
    let className = this.Identifier(shopName);
    let context = __singleton("GenerationContext");
    let cases = [];
    let unlocks = [];
    let inspectedUnlockQuests = [];
    for (const ingredient of __iter(ingredients)) {
      let rewardQuest = this.FindRewardQuest(ingredient, mapQuests);
      if ((rewardQuest != null)) {
        this.CollectQuestUnlocks(rewardQuest, context, inspectedUnlockQuests, unlocks);
      }
    }
    let lines = ["/*", `name: ${displayName}`, `description: Farms the ${displayName} [${shopID}] in /${map}.`, `tags: ${map}, merge, ${(String(String(displayName || "").toLowerCase() || "").split(" ") || []).join(", ")}`, "*/", "//cs_include Scripts/CoreBots.cs", "//cs_include Scripts/CoreFarms.cs", "//cs_include Scripts/CoreAdvanced.cs", "using Skua.Core.Interfaces;", "using Skua.Core.Models.Items;", "using Skua.Core.Options;", "", `public class ${className}`, "{", "    private IScriptInterface Bot =\u003E IScriptInterface.Instance;", "    private CoreBots Core =\u003E CoreBots.Instance;", "    private static CoreFarms Farm { get =\u003E _Farm ??= new CoreFarms(); set =\u003E _Farm = value; }", "    private static CoreFarms _Farm;", "    private static CoreAdvanced Adv { get =\u003E _Adv ??= new CoreAdvanced(); set =\u003E _Adv = value; }", "    private static CoreAdvanced _Adv;", "    private static CoreAdvanced sAdv { get =\u003E _sAdv ??= new CoreAdvanced(); set =\u003E _sAdv = value; }", "    private static CoreAdvanced _sAdv;", "", "    public bool DontPreconfigure = true;", "    public List\u003CIOption\u003E Generic = sAdv.MergeOptions;", "    public string[] MultiOptions = { \u0022Generic\u0022, \u0022Select\u0022 };", "    public string OptionsStorage = sAdv.OptionsStorage;", "    private bool dontStopMissingIng = false;", "", "    public void ScriptMain(IScriptInterface Bot)", "    {", "        Core.BankingBlackList.AddRange(["];
    for (const _item of __iter(unlocks.DistinctBy((unlock => unlock.Target.ID)).OrderBy((unlock => unlock.Target.ID)))) {
      (lines.push(`        // FILL_QUEST_UNLOCK: Add the story call that completes "${this.Escape(predecessor.Name)}" [${predecessor.ID}] to unlock "${this.Escape(target.Name)}" [${target.ID}].`));
    }
    (lines.push(...([`        Adv.StartBuyAllMerge("${map}", ${shopID}, findIngredients, buyOnlyThis, buyMode: buyMode);`, "", "        void findIngredients()", "        {", "            ItemBase req = Adv.externalItem;", "            int quant = Adv.externalQuant;", "            if (req == null)", "                return;", "", "            switch (req.Name)", "            {"] || [])));
    for (const group of __iter(cases.GroupBy((value => value.Body)))) {
      for (const generatedCase of __iter(group.OrderBy((value => value.Label)))) {
        let provenance = (generatedCase.FromCaseStorage ? " // #FROM CASE STORAGE" : "");
        (lines.push(`                case "${this.Escape(generatedCase.Label)}":${provenance}`));
      }
      (lines.push(...(String(String(group.Key || "").replaceAll("\r", "") || "").split("\n") || [])));
    }
    (lines.push(...(["                default:", "                    bool shouldStop = !Adv.matsOnly || !dontStopMissingIng;", "                    Core.Logger($\u0022The bot hasn\u0027t been taught how to get {req.Name}.\u0022, messageBox: shouldStop, stopBot: shouldStop);", "                    break;", "            }", "        }", "    }", "", "    public List\u003CIOption\u003E Select =", "    ["] || [])));
    (lines.push(...((shopItems || []).map((item => `        new Option<bool>("${item.ID}", "${this.Escape(item.Name)}", "Mode: [select] only\\nShould the bot buy \\"${this.Escape(item.Name)}\\" ?", false),`)) || [])));
    (lines.push(...(["    ];", "}"] || [])));
    let generatedContent = (lines || []).join("\n");
    let outputPath = "";
    if ((existingFilePath != null)) {
      (outputPath = existingFilePath);
      let existingContent = File.ReadAllText(existingFilePath);
      void (this.FindSwitchBounds(existingContent));
      if ((((switchOpen < 0) || (switchClose < 0)) || !(existingContent || []).includes("public List\u003CIOption\u003E Select"))) {
        throw __singleton("InvalidOperationException");
      }
      let mergedContent = this.MergeExistingFile(existingContent, generatedContent);
      let backupPath = (existingFilePath + ".bak");
      if (!File.Exists(backupPath)) {
        File.Copy(existingFilePath, backupPath);
      }
      let temporaryPath = (existingFilePath + ".regen.tmp");
      File.WriteAllText(temporaryPath, mergedContent);
      File.Copy(temporaryPath, existingFilePath, true);
      File.Delete(temporaryPath);
      this.ReportUnresolvedCases(mergedContent, existingFilePath);
    } else {
      let outputDirectory = Path.Combine(ClientFileSources.SkuaScriptsDIR, "WIP");
      Directory.CreateDirectory(outputDirectory);
      (outputPath = Path.Combine(outputDirectory, (className + ".cs")));
      Core.WriteFile(outputPath, []);
    }
    return outputPath;
  }
  ReportUnresolvedCases(content, filePath) {
    let acquisitionMatches = Regex.Matches(content, "(?m)^\\\\s*//\\\\s*FILL_ACQUISITION:\\\\s*(?\u003Cdetails\u003E.\u002B?)\\\\s*$", RegexOptions.CultureInvariant);
    let questUnlockMatches = Regex.Matches(content, "(?m)^\\\\s*//\\\\s*FILL_QUEST_UNLOCK:\\\\s*(?\u003Cdetails\u003E.\u002B?)\\\\s*$", RegexOptions.CultureInvariant);
    if (((acquisitionMatches.length === 0) && (questUnlockMatches.length === 0))) {
      Core.Logger("Regeneration complete. No acquisition or quest-unlock placeholders remain.");
      return;
    }
    let unresolved = [];
    if ((acquisitionMatches.length > 0)) {
      (unresolved.push(`INGREDIENT CASES (${acquisitionMatches.length}):`));
      (unresolved.push(...((acquisitionMatches || []).map((match => ("\u2022 " + String(match.Groups["details"].Value || "").trim()))).Distinct(StringComparer.OrdinalIgnoreCase) || [])));
    }
    if ((questUnlockMatches.length > 0)) {
      if ((unresolved.length > 0)) {
        (unresolved.push(""));
      }
      (unresolved.push(`QUEST UNLOCKS (${questUnlockMatches.length}):`));
      (unresolved.push(...((questUnlockMatches || []).map((match => ("\u2022 " + String(match.Groups["details"].Value || "").trim()))).Distinct(StringComparer.OrdinalIgnoreCase) || [])));
    }
    let message = `Regenerated ${Path.GetFileName(filePath)}, but manual work remains:\n\n${(unresolved || []).join("\\n")}`;
    Core.Logger(message, true);
  }
  MergeExistingFile(existingContent, generatedContent) {
    let result = existingContent;
    let metadataKeys = ["name", "description", "tags"];
    for (const key of __iter(metadataKeys)) {
      let generatedMetadata = Regex.Match(generatedContent, `(?m)^\\s*${key}:\\s*.*$`, RegexOptions.CultureInvariant);
      if (!generatedMetadata.Success) {
        continue;
      }
      let existingMetadata = Regex.Match(result, `(?m)^\\s*${key}:\\s*.*$`, RegexOptions.CultureInvariant);
      if (existingMetadata.Success) {
        (result = result.Remove(existingMetadata.Index, existingMetadata.length).Insert(existingMetadata.Index, generatedMetadata.Value));
      }
    }
    let generatedClass = Regex.Match(generatedContent, "(?m)^\\s*public\\s\u002Bclass\\s\u002B\\w\u002B");
    let existingClass = Regex.Match(result, "(?m)^\\s*public\\s\u002Bclass\\s\u002B\\w\u002B");
    if ((generatedClass.Success && existingClass.Success)) {
      (result = result.Remove(existingClass.Index, existingClass.length).Insert(existingClass.Index, generatedClass.Value));
    }
    (result = this.ReplaceGeneratedSwitch(result, generatedContent));
    (result = this.ReplaceSelectOptions(result, generatedContent));
    return result;
  }
  ReplaceGeneratedSwitch(existingContent, generatedContent) {
    let ExistingOpen = null;
    let ExistingClose = null;
    let GeneratedOpen = null;
    let GeneratedClose = null;
    let pendingLabel = null;
    let pendingLine = null;
    let oldBody = null;
    void (this.FindSwitchBounds(existingContent));
    void (this.FindSwitchBounds(generatedContent));
    if (((((ExistingOpen < 0) || (ExistingClose < 0)) || (GeneratedOpen < 0)) || (GeneratedClose < 0))) {
      return existingContent;
    }
    let existingBody = (existingContent || []).slice(((ExistingOpen + 1)), ExistingClose);
    let generatedBody = (generatedContent || []).slice(((GeneratedOpen + 1)), GeneratedClose);
    let oldCaseBodies = this.ExtractCaseBodies(existingBody);
    let generatedDefault = Regex.Match(generatedBody, "(?m)^[ \\t]*default\\s*:", RegexOptions.CultureInvariant);
    let generatedCasesEnd = (generatedDefault.Success ? generatedDefault.Index : generatedBody.length);
    let generatedLabels = Regex.Matches(generatedBody, "(?m)^[ \\t]*case\\s\u002B\u0022(?\u003Clabel\u003E(?:\\\\.|[^\u0022])*)\u0022\\s*:", RegexOptions.CultureInvariant);
    if ((generatedLabels.length === 0)) {
      return existingContent;
    }
    let prefix = (generatedBody || []).slice(0, generatedLabels[0].Index);
    let suffix = (generatedBody || []).slice(generatedCasesEnd);
    let refreshedCases = [];
    let pendingLabels = [];
    for (let i = 0; (i < generatedLabels.length); i++) {
      let labelMatch = generatedLabels[i];
      let lineEnd = generatedBody.IndexOf("\n", (labelMatch.Index + labelMatch.length));
      let segmentStart = ((lineEnd < 0) ? (labelMatch.Index + labelMatch.length) : (lineEnd + 1));
      let segmentEnd = (((i + 1) < generatedLabels.length) ? generatedLabels[(i + 1)].Index : generatedCasesEnd);
      let segment = (generatedBody || []).slice(segmentStart, segmentEnd);
      let label = String(String(labelMatch.Groups["label"].Value || "").replaceAll("\\\u0022", "\u0022") || "").replaceAll("\\\\", "\\");
      let labelLine = (generatedBody || []).slice(labelMatch.Index, segmentStart);
      (pendingLabels.push([label, labelLine]));
      if ((!this.ContainsCaseCode(segment) && ((i + 1) < generatedLabels.length))) {
        continue;
      }
      for (const _item of __iter(pendingLabels)) {
        let body = (oldCaseBodies.TryGetValue(pendingLabel, null) ? oldBody : segment);
        (refreshedCases.push((pendingLine + body)));
      }
      pendingLabels.Clear();
    }
    let generatedLabelsSet = (generatedLabels || []).map((label => String(String(label.Groups["label"].Value || "").replaceAll("\\\u0022", "\u0022") || "").replaceAll("\\\\", "\\"))).ToHashSet(StringComparer.OrdinalIgnoreCase);
    let existingLabels = Regex.Matches(existingBody, "(?m)^[ \\t]*case\\s\u002B\u0022(?\u003Clabel\u003E(?:\\\\.|[^\u0022])*)\u0022\\s*:", RegexOptions.CultureInvariant);
    let existingDefault = Regex.Match(existingBody, "(?m)^[ \\t]*default\\s*:", RegexOptions.CultureInvariant);
    let existingCasesEnd = (existingDefault.Success ? existingDefault.Index : existingBody.length);
    let preservedCases = [];
    for (let i = 0; (i < existingLabels.length); i++) {
      let labelMatch = existingLabels[i];
      let label = String(String(labelMatch.Groups["label"].Value || "").replaceAll("\\\u0022", "\u0022") || "").replaceAll("\\\\", "\\");
      if ((generatedLabelsSet || []).includes(label)) {
        continue;
      }
      let lineEnd = existingBody.IndexOf("\n", (labelMatch.Index + labelMatch.length));
      let segmentStart = ((lineEnd < 0) ? (labelMatch.Index + labelMatch.length) : (lineEnd + 1));
      let segmentEnd = (((i + 1) < existingLabels.length) ? existingLabels[(i + 1)].Index : existingCasesEnd);
      (preservedCases.push((existingBody || []).slice(labelMatch.Index, segmentEnd)));
    }
    let regionDirectives = Array.from((Regex.Matches(existingBody, "(?m)^[ \\t]*#(?:region|endregion)\\b[^\\r\\n]*") || []).map((match => String(match.Value || "").trim())) || []);
    let mergedBody = (((prefix + (refreshedCases || []).join("")) + (preservedCases || []).join("")) + suffix);
    if ((regionDirectives.length > 0)) {
      (mergedBody = (((mergedBody.TrimEnd() + "\n") + (regionDirectives || []).join("\n")) + "\n"));
    }
    return existingContent.Remove((ExistingOpen + 1), ((ExistingClose - ExistingOpen) - 1)).Insert((ExistingOpen + 1), mergedBody);
  }
  ExtractCaseBodies(switchBody) {
    let result = [];
    let labels = Regex.Matches(switchBody, "(?m)^[ \\t]*case\\s\u002B\u0022(?\u003Clabel\u003E(?:\\\\.|[^\u0022])*)\u0022\\s*:", RegexOptions.CultureInvariant);
    let defaultMatch = Regex.Match(switchBody, "(?m)^[ \\t]*default\\s*:", RegexOptions.CultureInvariant);
    let casesEnd = ((defaultMatch.Success && (((labels.length === 0) || (defaultMatch.Index > labels[0].Index)))) ? defaultMatch.Index : switchBody.length);
    let pendingLabels = [];
    for (let i = 0; (i < labels.length); i++) {
      let label = labels[i];
      let lineEnd = switchBody.IndexOf("\n", (label.Index + label.length));
      let start = ((lineEnd < 0) ? (label.Index + label.length) : (lineEnd + 1));
      let end = (((i + 1) < labels.length) ? labels[(i + 1)].Index : casesEnd);
      let body = (switchBody || []).slice(start, end);
      (pendingLabels.push(String(String(label.Groups["label"].Value || "").replaceAll("\\\u0022", "\u0022") || "").replaceAll("\\\\", "\\")));
      if ((!this.ContainsCaseCode(body) && ((i + 1) < labels.length))) {
        continue;
      }
      for (const pending of __iter(pendingLabels)) {
        (result[pending] = body);
      }
      pendingLabels.Clear();
    }
    return result;
  }
  ContainsCaseCode(value) {
    let withoutComments = String(Regex || "").replaceAll(value, "(?m)//.*$");
    return !(!(withoutComments) || String(withoutComments).trim().length === 0);
  }
  FindSwitchBounds(content) {
    let match = Regex.Match(content, "\\bswitch\\s*\\(\\s*req\\.Name\\s*\\)", RegexOptions.CultureInvariant);
    if (!match.Success) {
      return [-1, -1];
    }
    let open = content.IndexOf("{", (match.Index + match.length));
    if ((open < 0)) {
      return [-1, -1];
    }
    let close = this.FindMatchingDelimiter(content, open, "{", "}");
    return [open, close];
  }
  ReplaceSelectOptions(existingContent, generatedContent) {
    let existingStart = existingContent.IndexOf("public List\u003CIOption\u003E Select", StringComparison.Ordinal);
    let generatedStart = generatedContent.IndexOf("public List\u003CIOption\u003E Select", StringComparison.Ordinal);
    if (((existingStart < 0) || (generatedStart < 0))) {
      return existingContent;
    }
    let existingEquals = existingContent.IndexOf("=", existingStart);
    let generatedEquals = generatedContent.IndexOf("=", generatedStart);
    let existingOpen = this.FindInitializerOpen(existingContent, (existingEquals + 1));
    let generatedOpen = this.FindInitializerOpen(generatedContent, (generatedEquals + 1));
    if (((existingOpen < 0) || (generatedOpen < 0))) {
      return existingContent;
    }
    let existingOpenChar = existingContent[existingOpen];
    let generatedOpenChar = generatedContent[generatedOpen];
    let existingCloseChar = ((existingOpenChar === "[") ? "]" : "}");
    let generatedCloseChar = ((generatedOpenChar === "[") ? "]" : "}");
    let existingClose = this.FindMatchingDelimiter(existingContent, existingOpen, existingOpenChar, existingCloseChar);
    let generatedClose = this.FindMatchingDelimiter(generatedContent, generatedOpen, generatedOpenChar, generatedCloseChar);
    if (((existingClose < 0) || (generatedClose < 0))) {
      return existingContent;
    }
    let existingEnd = (existingClose + 1);
    while (((existingEnd < existingContent.length) && char.IsWhiteSpace(existingContent[existingEnd]))) {
      existingEnd++;
    }
    if (((existingEnd < existingContent.length) && (existingContent[existingEnd] === ";"))) {
      existingEnd++;
    }
    let generatedEnd = (generatedClose + 1);
    while (((generatedEnd < generatedContent.length) && char.IsWhiteSpace(generatedContent[generatedEnd]))) {
      generatedEnd++;
    }
    if (((generatedEnd < generatedContent.length) && (generatedContent[generatedEnd] === ";"))) {
      generatedEnd++;
    }
    let generatedSection = (generatedContent || []).slice(generatedStart, generatedEnd);
    let existingSection = (existingContent || []).slice(existingStart, existingEnd);
    let generatedOptionIDs = (Regex.Matches(generatedSection, "new\\s\u002BOption\u003Cbool\u003E\\(\\s*\u0022(?\u003Cid\u003E[^\u0022]\u002B)\u0022", RegexOptions.CultureInvariant) || []).map((match => match.Groups["id"].Value)).ToHashSet(StringComparer.OrdinalIgnoreCase);
    let existingOptions = Regex.Matches(existingSection, "(?m)^[ \\t]*(?:new\\s\u002B)?Option\u003Cbool\u003E\\(\\s*\u0022(?\u003Cid\u003E[^\u0022]\u002B)\u0022[^\\r\\n]*", RegexOptions.CultureInvariant);
    let preservedOptions = [];
    for (const option of __iter(existingOptions)) {
      if (!(generatedOptionIDs || []).includes(option.Groups["id"].Value)) {
        (preservedOptions.push(String(option.Value || "").trim()));
      }
    }
    if ((preservedOptions.length > 0)) {
      let closingBracket = generatedSection.LastIndexOf("]");
      if ((closingBracket >= 0)) {
        let optionsText = ((preservedOptions || []).map((option => (("        " + option) + ","))) || []).join("\n");
        (generatedSection = generatedSection.Insert(closingBracket, (optionsText + "\n")));
      }
    }
    return existingContent.Remove(existingStart, (existingEnd - existingStart)).Insert(existingStart, generatedSection);
  }
  FindInitializerOpen(content, start) {
    for (let i = Math.Max(0, start); (i < content.length); i++) {
      if (((content[i] === "[") || (content[i] === "{"))) {
        return i;
      }
    }
    return -1;
  }
  FindMatchingDelimiter(content, start, open, close) {
    let depth = 0;
    let inString = false;
    let inCharacter = false;
    let inLineComment = false;
    let inBlockComment = false;
    let escaped = false;
    for (let i = start; (i < content.length); i++) {
      let current = content[i];
      let next = (((i + 1) < content.length) ? content[(i + 1)] : "\u0000");
      if (inLineComment) {
        if ((current === "\n")) {
          (inLineComment = false);
        }
        continue;
      }
      if (inBlockComment) {
        if (((current === "*") && (next === "/"))) {
          (inBlockComment = false);
          i++;
        }
        continue;
      }
      if ((inString || inCharacter)) {
        if (escaped) {
          (escaped = false);
        } else {
          if ((current === "\\")) {
            (escaped = true);
          } else {
            if ((inString && (current === "\u0022"))) {
              (inString = false);
            } else {
              if ((inCharacter && (current === "\u0027"))) {
                (inCharacter = false);
              }
            }
          }
        }
        continue;
      }
      if (((current === "/") && (next === "/"))) {
        (inLineComment = true);
        i++;
      } else {
        if (((current === "/") && (next === "*"))) {
          (inBlockComment = true);
          i++;
        } else {
          if ((current === "\u0022")) {
            (inString = true);
          } else {
            if ((current === "\u0027")) {
              (inCharacter = true);
            } else {
              if ((current === open)) {
                depth++;
              } else {
                if (((current === close) && (--depth === 0))) {
                  return i;
                }
              }
            }
          }
        }
      }
    }
    return -1;
  }
  GenerateCase(ingredient, context) {
    let knownCase = null;
    if (this.IsGoldVoucher(ingredient)) {
      return __singleton("GeneratedCase");
    }
    let monster = this.FindMonster(ingredient, context.Monsters);
    if ((monster != null)) {
      return __singleton("GeneratedCase");
    }
    let rewardQuest = this.FindRewardQuest(ingredient, context.MapQuests);
    if ((rewardQuest != null)) {
      return __singleton("GeneratedCase");
    }
    if (((!context.IgnoreCaseStorage && CaseStorage.Cases.TryGetValue(ingredient.Name, null)) && (knownCase != null))) {
      return __singleton("GeneratedCase");
    }
    return __singleton("GeneratedCase");
  }
  FindRewardQuest(ingredient, mapQuests) {
    return (((mapQuests || []).filter((quest => (((((__c => __c == null ? null : (__c || []).some((reward => ((reward != null) && (((reward.ID === ingredient.ID) || (String(reward.Name || "").toLowerCase() === String(ingredient.Name || "").toLowerCase())))))))(quest.SimpleRewards)) === true)) || ((((__c => __c == null ? null : (__c || []).some((reward => ((reward != null) && (((reward.ID === ingredient.ID) || (String(reward.Name || "").toLowerCase() === String(ingredient.Name || "").toLowerCase())))))))(quest.Rewards)) === true))))).OrderBy((quest => ((quest.Slot === -1) ? 1 : 0))).ThenBy((quest => quest.Value)).ThenBy((quest => quest.ID)) || [])[0] ?? null);
  }
  GenerateQuestRewardBody(target, context) {
    let lines = ["                    Core.FarmingLogger(req.Name, quant);"];
    let registeredQuestIDs = [];
    this.CollectRegisteredQuests(target, context, registeredQuestIDs, []);
    if ((registeredQuestIDs.length > 0)) {
      for (const quest of __iter((context.MapQuests || []).filter((quest => (registeredQuestIDs || []).includes(quest.ID))))) {
        for (const requirement of __iter((quest.AcceptRequirements ?? []))) {
          this.EmitRequirement(lines, requirement, quest, context, [], "                    ", null);
        }
      }
      (lines.push(`                    Core.RegisterQuests(${(this.BuildRegisteredQuestArguments(registeredQuestIDs, context.MapQuests) || []).join(", ")});`));
    }
    (lines.push("                    while (!Bot.ShouldExit \u0026\u0026 !Core.CheckInventory(req.ID, quant))"));
    (lines.push("                    {"));
    if ((registeredQuestIDs || []).includes(target.ID)) {
      this.EmitQuestRequirements(lines, target, context, [target.ID], "                        ", registeredQuestIDs);
    } else {
      this.EmitQuestAttempt(lines, target, context, [], "                        ", "req.ID", registeredQuestIDs);
    }
    (lines.push("                        Bot.Wait.ForPickup(req.Name);"));
    (lines.push("                    }"));
    if ((registeredQuestIDs.length > 0)) {
      (lines.push("                    Core.CancelRegisteredQuests();"));
    }
    (lines.push("                    break;"));
    return (lines || []).join("\n");
  }
  BuildRegisteredQuestArguments(registeredQuestIDs, mapQuests) {
    let _arguments = [];
    let handled = [];
    for (const quest of __iter((mapQuests || []).filter((quest => (registeredQuestIDs || []).includes(quest.ID))).OrderBy((quest => quest.ID)))) {
      if (!(handled.push(quest.ID))) {
        continue;
      }
      let counterpart = ((mapQuests || []).find((candidate => (((((((candidate.ID !== quest.ID) && !quest.Once) && !candidate.Once) && (candidate.Slot === quest.Slot)) && (candidate.Value === quest.Value)) && (candidate.Upgrade !== quest.Upgrade)) && this.RewardsOverlap(quest, candidate)))) ?? null);
      if ((counterpart == null)) {
        (_arguments.push(String(quest.ID)));
        continue;
      }
      (handled.push(counterpart.ID));
      let member = (quest.Upgrade ? quest : counterpart);
      let regular = (quest.Upgrade ? counterpart : quest);
      (_arguments.push(`Core.IsMember ? ${member.ID} : ${regular.ID}`));
    }
    return _arguments;
  }
  RewardsOverlap(left, right) {
    let leftIDs = ((((left.SimpleRewards ?? [])) || []).filter((reward => ((reward != null) && (reward.ID > 0)))) || []).map((reward => reward.ID)).Concat(((((left.Rewards ?? [])) || []).filter((reward => ((reward != null) && (reward.ID > 0)))) || []).map((reward => reward.ID))).ToHashSet();
    if ((((right.SimpleRewards ?? [])) || []).some((reward => ((reward != null) && (leftIDs || []).includes(reward.ID))))) {
      return true;
    }
    return (((right.Rewards ?? [])) || []).some((reward => ((reward != null) && (leftIDs || []).includes(reward.ID))));
  }
  CollectRegisteredQuests(quest, context, registered, visited) {
    if (!(visited.push(quest.ID))) {
      return;
    }
    if (!QuestPacketCollector.HasChoiceRewards(quest)) {
      (registered.push(quest.ID));
    }
    for (const requirement of __iter(((quest.AcceptRequirements ?? [])).Concat((quest.Requirements ?? [])))) {
      let dependency = this.FindRewardQuest(requirement, context.MapQuests);
      if ((dependency != null)) {
        this.CollectRegisteredQuests(dependency, context, registered, visited);
      }
    }
  }
  CollectQuestUnlocks(quest, context, visited, unlocks) {
    if (!(visited.push(quest.ID))) {
      return;
    }
    let predecessor = (((context.MapQuests || []).filter((candidate => (((((quest.Slot !== -1) && (candidate.Slot === quest.Slot)) && candidate.Once) && (candidate.ID !== quest.ID)) && (((candidate.Value < quest.Value) || ((!quest.Once && (candidate.Value === quest.Value)))))))).OrderByDescending((candidate => candidate.Value)).ThenByDescending((candidate => candidate.ID)) || [])[0] ?? null);
    if ((predecessor != null)) {
      (unlocks.push([quest, predecessor]));
    }
    for (const requirement of __iter(((quest.AcceptRequirements ?? [])).Concat((quest.Requirements ?? [])))) {
      let dependency = this.FindRewardQuest(requirement, context.MapQuests);
      if ((dependency != null)) {
        this.CollectQuestUnlocks(dependency, context, visited, unlocks);
      }
    }
  }
  EmitQuestAttempt(lines, quest, context, questStack, indent, rewardExpression = null, registeredQuestIDs = null) {
    if (!(questStack.push(quest.ID))) {
      (lines.push(`${indent}Core.Logger("Recursive quest dependency detected at ${this.Escape(quest.Name)} [${quest.ID}].", messageBox: true, stopBot: true);`));
      return;
    }
    for (const requirement of __iter((quest.AcceptRequirements ?? []))) {
      this.EmitRequirement(lines, requirement, quest, context, questStack, indent, registeredQuestIDs);
    }
    (lines.push(`${indent}Core.EnsureAccept(${quest.ID});`));
    this.EmitQuestRequirements(lines, quest, context, questStack, indent, registeredQuestIDs);
    let reward = (((rewardExpression != null) && QuestPacketCollector.HasChoiceRewards(quest)) ? `, ${rewardExpression}` : "");
    (lines.push(`${indent}Core.EnsureComplete(${quest.ID}${reward});`));
    questStack.Remove(quest.ID);
  }
  EmitQuestRequirements(lines, quest, context, questStack, indent, registeredQuestIDs) {
    let ids = null;
    let mapObjectID = null;
    let requirement = null;
    let monster = null;
    let requirements = (quest.Requirements ?? []);
    let mapObjects = (context.MapObjectsByQuest.TryGetValue(quest.ID, null) ? ids : []);
    let unresolved = [];
    let mapObjectByItem = ((mapObjects.length >= unresolved.length) ? (unresolved || []).map(((requirement, index) => [requirement.ID, mapObjects[index]])).GroupBy((pair => pair.ID)).ToDictionary((group => group.Key), (group => ((group || [])[0] ?? null).Item2)) : []);
    let hunts = Array.from(((((requirements || []).filter((requirement => !mapObjectByItem.ContainsKey(requirement.ID))) || []).map((requirement => [requirement, this.FindMonster(requirement, context.Monsters)])) || []).filter((entry => (entry.Monster != null))) || []).map((entry => [entry.Requirement, entry.Monster])) || []);
    for (const requirement of __iter(requirements)) {
      if (mapObjectByItem.TryGetValue(requirement.ID, null)) {
        (lines.push(`${indent}Core.GetMapItem(${mapObjectID}, ${Math.Max(1, requirement.Quantity)}, "${context.Map}"); // ${this.EscapeComment(requirement.Name)}`));
        continue;
      }
      if ((hunts || []).some((hunt => (hunt.Requirement.ID === requirement.ID)))) {
        continue;
      }
      this.EmitRequirement(lines, requirement, quest, context, questStack, indent, registeredQuestIDs);
    }
    for (const classType of __iter(["Solo", "Farm"])) {
      let group = Array.from((hunts || []).filter((hunt => (this.MonsterClass(hunt.Monster) === classType))) || []);
      if ((group.length === 0)) {
        continue;
      }
      (lines.push(`${indent}Core.EquipClass(ClassType.${classType});`));
      for (const _item of __iter(group)) {
        let quantity = Math.Max(1, requirement.Quantity);
        let temp = (requirement.Temp ? "" : ", isTemp: false");
        (lines.push(`${indent}Core.HuntMonster("${context.Map}", "${this.Escape(monster.MonsterName)}", "${this.Escape(requirement.Name)}", ${quantity}${temp});`));
      }
    }
  }
  CanResolveWithoutMapObject(requirement, context) {
    return (((context.ShopItemIDs || []).includes(requirement.ID) || (this.FindMonster(requirement, context.Monsters) != null)) || (this.FindRewardQuest(requirement, context.MapQuests) != null));
  }
  EmitRequirement(lines, requirement, owner, context, questStack, indent, registeredQuestIDs = null) {
    let quantity = Math.Max(1, requirement.Quantity);
    if (this.IsGoldVoucher(requirement)) {
      (lines.push(`${indent}Farm.Voucher("${this.Escape(requirement.Name)}", ${quantity});`));
      return;
    }
    if ((context.ShopItemIDs || []).includes(requirement.ID)) {
      (lines.push(`${indent}Adv.BuyItem("${context.Map}", ${context.ShopID}, ${requirement.ID}, ${quantity}); // ${this.EscapeComment(requirement.Name)}`));
      return;
    }
    let monster = this.FindMonster(requirement, context.Monsters);
    if ((monster != null)) {
      let temp = (requirement.Temp ? "" : ", isTemp: false");
      (lines.push(`${indent}Core.HuntMonster("${context.Map}", "${this.Escape(monster.MonsterName)}", "${this.Escape(requirement.Name)}", ${quantity}${temp});`));
      return;
    }
    let dependency = this.FindRewardQuest(requirement, context.MapQuests);
    if ((dependency != null)) {
      (lines.push(`${indent}while (!Bot.ShouldExit && !Core.CheckInventory(${requirement.ID}, ${quantity})) // ${this.EscapeComment(requirement.Name)}`));
      (lines.push(`${indent}{{`));
      if ((((__c => __c == null ? null : (__c || []).includes(dependency.ID))(registeredQuestIDs)) === true)) {
        if (!(questStack.push(dependency.ID))) {
          (lines.push(`${indent}    Core.Logger("Recursive quest dependency detected at ${this.Escape(dependency.Name)} [${dependency.ID}].", messageBox: true, stopBot: true);`));
        } else {
          this.EmitQuestRequirements(lines, dependency, context, questStack, (indent + "    "), registeredQuestIDs);
          questStack.Remove(dependency.ID);
        }
      } else {
        this.EmitQuestAttempt(lines, dependency, context, questStack, (indent + "    "), String(requirement.ID), registeredQuestIDs);
      }
      (lines.push(`${indent}    Bot.Wait.ForPickup(${requirement.ID});`));
      (lines.push(`${indent}}}`));
      return;
    }
    (lines.push(`${indent}Core.Logger("Cannot automate ${this.Escape(requirement.Name)} [${requirement.ID}] for ${this.Escape(owner.Name)} [${owner.ID}] from this map.", messageBox: true, stopBot: true);`));
  }
  FindMonster(ingredient, monsters) {
    return (((monsters || []).filter((monster => (monster.Items || []).some((item => ((item != null) && (((item.ID === ingredient.ID) || (String(item.Name || "").toLowerCase() === String(ingredient.Name || "").toLowerCase())))))))).OrderBy((monster => monster.MaxHP)) || [])[0] ?? null);
  }
  MonsterClass(monster) {
    return ((monster.MonMapIDs.length === 1) ? "Solo" : "Farm");
  }
  ExtractStoredCaseBody(value) {
    let lines = [];
    let bodyStart = 0;
    while (((bodyStart < lines.length) && String(lines[bodyStart].TrimStart() || "").toLowerCase().startsWith(String("case " || "").toLowerCase()))) {
      bodyStart++;
    }
    return ((lines || []).slice(bodyStart) || []).join("\n");
  }
  CleanShopName(value) {
    for (const remove of __iter(["Merge", "merge", "Shop", "shop", ",", "\u0027", "\u2019", "-", "_"])) {
      (value = String(value || "").replaceAll(remove, ""));
    }
    return (String(value || "").split(" ") || []).join(" ");
  }
  Identifier(value) {
    let result = ({});
    if ((!(result) || String(result).trim().length === 0)) {
      return "GeneratedMergeShop";
    }
    if (char.IsDigit(result[0])) {
      let numberWord = ((result[0] === "0") ? "Zero" : ((result[0] === "1") ? "One" : ((result[0] === "2") ? "Two" : ((result[0] === "3") ? "Three" : ((result[0] === "4") ? "Four" : ((result[0] === "5") ? "Five" : ((result[0] === "6") ? "Six" : ((result[0] === "7") ? "Seven" : ((result[0] === "8") ? "Eight" : ((result[0] === "9") ? "Nine" : ""))))))))));
      (result = (numberWord + (result || []).slice(1)));
    }
    return (String(result || "").toLowerCase().endsWith(String("Shop" || "").toLowerCase()) ? result : (result + "Shop"));
  }
  Escape(value) {
    return String(String(value || "").replaceAll("\\", "\\\\") || "").replaceAll("\u0022", "\\\u0022");
  }
  EscapeComment(value) {
    return String(String(value || "").replaceAll("\r", " ") || "").replaceAll("\n", " ");
  }
  IsGoldVoucher(item) {
    return (((__c => __c == null ? null : (__c || []).includes("Gold Voucher"))(item.Name)) === true);
  }
};
MergeTemplateHelperV3.MergeExistingFile = (...__a) => __singleton("MergeTemplateHelperV3").MergeExistingFile(...__a);
MergeTemplateHelperV3.ReplaceGeneratedSwitch = (...__a) => __singleton("MergeTemplateHelperV3").ReplaceGeneratedSwitch(...__a);
MergeTemplateHelperV3.ExtractCaseBodies = (...__a) => __singleton("MergeTemplateHelperV3").ExtractCaseBodies(...__a);
MergeTemplateHelperV3.ContainsCaseCode = (...__a) => __singleton("MergeTemplateHelperV3").ContainsCaseCode(...__a);
MergeTemplateHelperV3.FindSwitchBounds = (...__a) => __singleton("MergeTemplateHelperV3").FindSwitchBounds(...__a);
MergeTemplateHelperV3.ReplaceSelectOptions = (...__a) => __singleton("MergeTemplateHelperV3").ReplaceSelectOptions(...__a);
MergeTemplateHelperV3.FindInitializerOpen = (...__a) => __singleton("MergeTemplateHelperV3").FindInitializerOpen(...__a);
MergeTemplateHelperV3.FindMatchingDelimiter = (...__a) => __singleton("MergeTemplateHelperV3").FindMatchingDelimiter(...__a);
MergeTemplateHelperV3.GenerateCase = (...__a) => __singleton("MergeTemplateHelperV3").GenerateCase(...__a);
MergeTemplateHelperV3.FindRewardQuest = (...__a) => __singleton("MergeTemplateHelperV3").FindRewardQuest(...__a);
MergeTemplateHelperV3.GenerateQuestRewardBody = (...__a) => __singleton("MergeTemplateHelperV3").GenerateQuestRewardBody(...__a);
MergeTemplateHelperV3.BuildRegisteredQuestArguments = (...__a) => __singleton("MergeTemplateHelperV3").BuildRegisteredQuestArguments(...__a);
MergeTemplateHelperV3.RewardsOverlap = (...__a) => __singleton("MergeTemplateHelperV3").RewardsOverlap(...__a);
MergeTemplateHelperV3.CollectRegisteredQuests = (...__a) => __singleton("MergeTemplateHelperV3").CollectRegisteredQuests(...__a);
MergeTemplateHelperV3.CollectQuestUnlocks = (...__a) => __singleton("MergeTemplateHelperV3").CollectQuestUnlocks(...__a);
MergeTemplateHelperV3.EmitQuestAttempt = (...__a) => __singleton("MergeTemplateHelperV3").EmitQuestAttempt(...__a);
MergeTemplateHelperV3.EmitQuestRequirements = (...__a) => __singleton("MergeTemplateHelperV3").EmitQuestRequirements(...__a);
MergeTemplateHelperV3.CanResolveWithoutMapObject = (...__a) => __singleton("MergeTemplateHelperV3").CanResolveWithoutMapObject(...__a);
MergeTemplateHelperV3.EmitRequirement = (...__a) => __singleton("MergeTemplateHelperV3").EmitRequirement(...__a);
MergeTemplateHelperV3.FindMonster = (...__a) => __singleton("MergeTemplateHelperV3").FindMonster(...__a);
MergeTemplateHelperV3.MonsterClass = (...__a) => __singleton("MergeTemplateHelperV3").MonsterClass(...__a);
MergeTemplateHelperV3.ExtractStoredCaseBody = (...__a) => __singleton("MergeTemplateHelperV3").ExtractStoredCaseBody(...__a);
MergeTemplateHelperV3.CleanShopName = (...__a) => __singleton("MergeTemplateHelperV3").CleanShopName(...__a);
MergeTemplateHelperV3.Identifier = (...__a) => __singleton("MergeTemplateHelperV3").Identifier(...__a);
MergeTemplateHelperV3.Escape = (...__a) => __singleton("MergeTemplateHelperV3").Escape(...__a);
MergeTemplateHelperV3.EscapeComment = (...__a) => __singleton("MergeTemplateHelperV3").EscapeComment(...__a);
MergeTemplateHelperV3.IsGoldVoucher = (...__a) => __singleton("MergeTemplateHelperV3").IsGoldVoucher(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MergeTemplateHelperV3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
