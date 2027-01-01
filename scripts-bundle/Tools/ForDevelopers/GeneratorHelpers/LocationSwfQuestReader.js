// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/GeneratorHelpers/LocationSwfQuestReader.cs
if (typeof Include === "function") Include("Tools/ForDevelopers/GeneratorHelpers/GenerateSupportUtils.js");

var LocationSwfQuestReader = globalThis.LocationSwfQuestReader = class LocationSwfQuestReader {
  constructor() {
    this.Bot = Bot;
  }
  ReadCurrentMapQuestIDs() {
    return this.ReadCurrentMap().QuestIDs;
  }
  ReadCurrentMap() {
    let work = Path.Combine(Path.GetTempPath(), ("skua-location-" + String(Guid.NewGuid())));
    let _export = Path.Combine(work, "source");
    Directory.CreateDirectory(work);
    try {
      let swf = this.AcquireSwf(work);
      this.ExportScripts(swf, _export);
      return this.ExtractQuestData(_export);
    } finally {
      try {
        Directory.Delete(work, true);
      } catch (_err) {
      }
    }
  }
  AcquireSwf(work) {
    let cached = Bot.Map.FilePath;
    if (!(!(cached) || String(cached).trim().length === 0)) {
      let local = String(cached || "").split("?")[0];
      if (File.Exists(local)) {
        return local;
      }
    }
    let file = (Bot.Flash.GetGameObject("world.strMapFileName") ?? (Bot.Map.FileName ?? ""));
    (file = String(String(file || "").trim() || "").trim());
    if ((!(file) || String(file).trim().length === 0)) {
      throw __singleton("InvalidOperationException");
    }
    let urls = [];
    this.AddUrl(urls, cached);
    this.AddUrl(urls, Bot.Flash.GetGameObject("world.ldr_map.contentLoaderInfo.url"));
    let gameFilePath = Bot.Flash.GetGameObject("sFilePath");
    if (!(!(gameFilePath) || String(gameFilePath).trim().length === 0)) {
      this.AddUrl(urls, this.CombineMapUrl(gameFilePath, file));
    }
    this.AddUrl(urls, file);
    this.AddUrl(urls, this.CombineMapUrl("https://game.aq.com/game/gamefiles/", file));
    this.AddUrl(urls, this.CombineMapUrl("http://game.aq.com/game/gamefiles/", file));
    let output = Path.Combine(work, "location.swf");
    let handler = ({ AutomaticDecompression: DecompressionMethods.All, AllowAutoRedirect: true });
    let client = ({ Timeout: TimeSpan.FromSeconds(30) });
    client.DefaultRequestHeaders.UserAgent.ParseAdd(("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " + "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"));
    (client.DefaultRequestHeaders.Accept.push(__singleton("MediaTypeWithQualityHeaderValue")));
    (client.DefaultRequestHeaders.Accept.push(__singleton("MediaTypeWithQualityHeaderValue")));
    (client.DefaultRequestHeaders.Accept.push(__singleton("MediaTypeWithQualityHeaderValue")));
    client.DefaultRequestHeaders.AcceptLanguage.ParseAdd("en-US,en;q=0.9");
    let failures = [];
    for (const url of __iter(urls)) {
      try {
        let request = __singleton("HttpRequestMessage");
        (request.Headers.Referrer = this.GetReferrer(url));
        let response = client.Send(request);
        if (!response.IsSuccessStatusCode) {
          (failures.push(`${url} -> ${response.StatusCode} ${response.ReasonPhrase}`));
          continue;
        }
        let data = response.Content.ReadAsByteArrayAsync().GetAwaiter().GetResult();
        if (((data.length < 8) || !this.IsSwf(data))) {
          (failures.push(`${url} -> response was not a SWF (${data.length} bytes)`));
          continue;
        }
        File.WriteAllBytes(output, data);
        return output;
      } catch (ex) {
        (failures.push(`${url} -> ${ex.Message}`));
      }
    }
    throw __singleton("InvalidOperationException");
  }
  AddUrl(urls, value) {
    let uri = null;
    (value = ((__c => __c == null ? null : String(String(__c || "").trim() || "").trim())(value)));
    if ((((!(value) || String(value).trim().length === 0) || !Uri.TryCreate(value, UriKind.Absolute, null)) || (((uri.Scheme !== Uri.UriSchemeHttp) && (uri.Scheme !== Uri.UriSchemeHttps))))) {
      return;
    }
    if (!(urls || []).includes(value)) {
      (urls.push(value));
    }
  }
  CombineMapUrl(basePath, file) {
    let absolute = null;
    (file = String(String(String(file || "").trim() || "").trim() || "").replaceAll("\\", "/"));
    if ((Uri.TryCreate(file, UriKind.Absolute, null) && (((absolute.Scheme === Uri.UriSchemeHttp) || (absolute.Scheme === Uri.UriSchemeHttps))))) {
      return file;
    }
    let maps = file.IndexOf("maps/", StringComparison.OrdinalIgnoreCase);
    if ((maps >= 0)) {
      (file = (file || []).slice(((maps + 5))));
    }
    return ((basePath.TrimEnd("/") + "/maps/") + file.TrimStart("/"));
  }
  GetReferrer(url) {
    let uri = null;
    if (!Uri.TryCreate(url, UriKind.Absolute, null)) {
      return null;
    }
    return __singleton("Uri");
  }
  IsSwf(data) {
    return ((((((data[0] === "F") || (data[0] === "C")) || (data[0] === "Z"))) && (data[1] === "W")) && (data[2] === "S"));
  }
  ResolveFfdec() {
    let fromEnv = Environment.GetEnvironmentVariable("FFDEC_PATH");
    if ((!(!(fromEnv) || String(fromEnv).trim().length === 0) && File.Exists(fromEnv))) {
      return fromEnv;
    }
    let localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
    let programFiles = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
    let programFilesX86 = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86);
    let candidates = [Path.Combine(localAppData, "Programs", "FFDec", "ffdec-cli.exe"), Path.Combine(programFiles, "FFDec", "ffdec-cli.exe"), Path.Combine(programFilesX86, "FFDec", "ffdec-cli.exe"), Path.Combine(localAppData, "Programs", "FFDec", "ffdec.exe"), Path.Combine(programFiles, "FFDec", "ffdec.exe"), Path.Combine(programFilesX86, "FFDec", "ffdec.exe"), Path.Combine(localAppData, "Skua", "Tools", "FFDec", "ffdec-cli.exe"), Path.Combine(localAppData, "Skua", "Tools", "FFDec", "ffdec.exe")];
    for (const candidate of __iter(candidates)) {
      if (File.Exists(candidate)) {
        return candidate;
      }
    }
    let version = "26.4.0";
    let downloadUrl = `https://github.com/jindrapetrik/jpexs-decompiler/releases/download/version${version}/ffdec_${version}.zip`;
    let installDirectory = Path.Combine(localAppData, "Skua", "Tools", "FFDec");
    let choice = System.Windows.Forms.MessageBox.Show((("FFDec is required to read this map\u0027s SWF data, but it is not installed.\n\n" + "Would you like Skua to download and install the official FFDec portable package?\n\n") + "This installs it only for your Windows user; no administrator access is required."), "FFDec Required", System.Windows.Forms.MessageBoxButtons.YesNo, System.Windows.Forms.MessageBoxIcon.Question);
    if ((choice !== System.Windows.Forms.DialogResult.Yes)) {
      throw __singleton("OperationCanceledException");
    }
    let temporaryZip = Path.Combine(Path.GetTempPath(), `ffdec_${version}_${Guid.NewGuid()}.zip`);
    let temporaryDirectory = Path.Combine(Path.GetTempPath(), `ffdec_${Guid.NewGuid()}`);
    try {
      let client = ({ Timeout: TimeSpan.FromMinutes(5) });
      client.DefaultRequestHeaders.UserAgent.ParseAdd("Skua-MergeTemplateHelper/1.0");
      let archive = client.GetByteArrayAsync(downloadUrl).GetAwaiter().GetResult();
      File.WriteAllBytes(temporaryZip, archive);
      Directory.CreateDirectory(temporaryDirectory);
      let extractionScript = Path.Combine(temporaryDirectory, "extract-ffdec.ps1");
      File.WriteAllText(extractionScript, (("param([string]$ArchivePath, [string]$DestinationPath)\r\n" + "$ErrorActionPreference = \u0027Stop\u0027\r\n") + "Expand-Archive -LiteralPath $ArchivePath -DestinationPath $DestinationPath -Force\r\n"));
      let extraction = ({ UseShellExecute: false, CreateNoWindow: true });
      (extraction.ArgumentList.push("-NoProfile"));
      (extraction.ArgumentList.push("-NonInteractive"));
      (extraction.ArgumentList.push("-ExecutionPolicy"));
      (extraction.ArgumentList.push("Bypass"));
      (extraction.ArgumentList.push("-File"));
      (extraction.ArgumentList.push(extractionScript));
      (extraction.ArgumentList.push(temporaryZip));
      (extraction.ArgumentList.push(temporaryDirectory));
      let process = (Process.Start(extraction) ?? (() => { throw __singleton("InvalidOperationException"); })());
      if (!process.WaitForExit(120000)) {
        process.Kill(true);
        throw __singleton("TimeoutException");
      }
      if ((process.ExitCode !== 0)) {
        throw __singleton("InvalidOperationException");
      }
      let executable = (((Directory.GetFiles(temporaryDirectory, "ffdec-cli.exe", SearchOption.AllDirectories) || [])[0] ?? null) ?? ((Directory.GetFiles(temporaryDirectory, "ffdec.exe", SearchOption.AllDirectories) || [])[0] ?? null));
      if ((executable == null)) {
        throw __singleton("FileNotFoundException");
      }
      if (Directory.Exists(installDirectory)) {
        Directory.Delete(installDirectory, true);
      }
      Directory.CreateDirectory(installDirectory);
      for (const directory of __iter(Directory.GetDirectories(temporaryDirectory, "*", SearchOption.AllDirectories))) {
        Directory.CreateDirectory(String(directory || "").replaceAll(temporaryDirectory, installDirectory));
      }
      for (const file of __iter(Directory.GetFiles(temporaryDirectory, "*", SearchOption.AllDirectories))) {
        let destination = String(file || "").replaceAll(temporaryDirectory, installDirectory);
        Directory.CreateDirectory(Path.GetDirectoryName(destination));
        File.Copy(file, destination, true);
      }
      let installedExecutable = Path.Combine(installDirectory, Path.GetRelativePath(temporaryDirectory, executable));
      if (!File.Exists(installedExecutable)) {
        throw __singleton("FileNotFoundException");
      }
      System.Windows.Forms.MessageBox.Show(`FFDec ${version} was installed successfully. The merge regeneration will now continue.`, "FFDec Installed", System.Windows.Forms.MessageBoxButtons.OK, System.Windows.Forms.MessageBoxIcon.Information);
      return installedExecutable;
    } catch (ex) {
      throw __singleton("InvalidOperationException");
    } finally {
      try {
        if (File.Exists(temporaryZip)) {
          File.Delete(temporaryZip);
        }
      } catch (_err) {
      }
      try {
        if (Directory.Exists(temporaryDirectory)) {
          Directory.Delete(temporaryDirectory, true);
        }
      } catch (_err) {
      }
    }
  }
  ExportScripts(swf, output) {
    let ffdec = this.ResolveFfdec();
    if (!File.Exists(ffdec)) {
      throw __singleton("FileNotFoundException");
    }
    let start = ({ UseShellExecute: false, CreateNoWindow: true });
    (start.ArgumentList.push("-onerror"));
    (start.ArgumentList.push("ignore"));
    (start.ArgumentList.push("-export"));
    (start.ArgumentList.push("script"));
    (start.ArgumentList.push(output));
    (start.ArgumentList.push(swf));
    let process = (Process.Start(start) ?? (() => { throw __singleton("InvalidOperationException"); })());
    if (!process.WaitForExit(120000)) {
      process.Kill(true);
      throw __singleton("TimeoutException");
    }
    if (((process.ExitCode !== 0) || !Directory.Exists(output))) {
      throw __singleton("InvalidOperationException");
    }
  }
  ExtractQuestData(directory) {
    let shopID = null;
    let questID = null;
    let objectID = null;
    let objects = null;
    let id = null;
    let value = null;
    let values = null;
    let instance = null;
    let objectIDs = null;
    let questIDs = null;
    let sources = Array.from((Directory.GetFiles(directory, "*.as", SearchOption.AllDirectories) || []).map((file => [file, File.ReadAllText(file)])) || []);
    let ids = [];
    let shopIDs = [];
    for (const entry of __iter(sources)) {
      this.AddLists(entry.Source, "(?:strQuests|strTurnIns)\\s*=\\s*\u0022(?\u003Cids\u003E[\\d,\\s]\u002B)\u0022", ids);
      this.AddLists(entry.Source, "showQuestList\\s*\\([^,]\u002B,\\s*\u0022(?\u003Cids\u003E[\\d,\\s]\u002B)\u0022", ids);
      this.AddLists(entry.Source, "showQuests?\\s*\\(\\s*(?\u003Cids\u003E\\d\u002B)", ids);
      if ((entry.Source || []).includes("showQuestList")) {
        this.AddLists(entry.Source, "strString\\s*=\\s*\u0022(?\u003Cids\u003E[\\d,\\s]\u002B)\u0022", ids);
      }
      for (const shop of __iter(Regex.Matches(entry.Source, "(?:sendLoadShopRequest|loadShop|showShop|openShop|loadMergeShop)\\s*\\(\\s*(?\u003Cid\u003E\\d\u002B)|\\.(?:intShop|shopID)\\s*=\\s*(?\u003Cid\u003E\\d\u002B)", RegexOptions.IgnoreCase))) {
        if ((int.TryParse(shop.Groups["id"].Value, null) && (shopID > 0))) {
          (shopIDs.push(shopID));
        }
      }
      let shopComponents = (Regex.Matches(entry.Source, "(?\u003Cinstance\u003E(?:this\\.)?\\w\u002B)\\.strAction\\s*=\\s*\u0022(?:Item|Merge) Shop\u0022", RegexOptions.IgnoreCase) || []).map((match => match.Groups["instance"].Value)).ToHashSet(StringComparer.Ordinal);
      for (const componentID of __iter(Regex.Matches(entry.Source, "(?\u003Cinstance\u003E(?:this\\.)?\\w\u002B)\\.intID\\s*=\\s*(?\u003Cid\u003E\\d\u002B)", RegexOptions.IgnoreCase))) {
        if ((((shopComponents || []).includes(componentID.Groups["instance"].Value) && int.TryParse(componentID.Groups["id"].Value, null)) && (shopID > 1))) {
          (shopIDs.push(shopID));
        }
      }
    }
    let mapObjects = ({});
    let questGuard = __singleton("Regex");
    let getMapObject = __singleton("Regex");
    for (const entry of __iter(sources)) {
      for (const guard of __iter(questGuard.Matches(entry.Source))) {
        if ((!int.TryParse(guard.Groups["quest"].Value, null) || !(ids || []).includes(questID))) {
          continue;
        }
        let open = entry.Source.IndexOf("{", (guard.Index + guard.length));
        if (((open < 0) || ((open - ((guard.Index + guard.length))) > 500))) {
          continue;
        }
        let close = GeneratorSupportUtils.FindClosingBrace(entry.Source, open);
        if ((close < 0)) {
          continue;
        }
        let body = (entry.Source || []).slice(open, ((close + 1)));
        for (const call of __iter(getMapObject.Matches(body))) {
          if ((!int.TryParse(call.Groups["object"].Value, null) || (objectID <= 0))) {
            continue;
          }
          if (!mapObjects.TryGetValue(questID, null)) {
            (mapObjects[questID] = (objects = []));
          }
          (objects.push(objectID));
        }
      }
      let fileQuestIDs = Array.from(((questGuard.Matches(entry.Source) || []).map((match => (int.TryParse(match.Groups["quest"].Value, null) ? id : 0))) || []).filter((id => ((id > 0) && (ids || []).includes(id)))).Distinct() || []);
      if ((fileQuestIDs.length === 1)) {
        for (const objectID of __iter(((getMapObject.Matches(entry.Source) || []).map((match => (int.TryParse(match.Groups["object"].Value, null) ? id : 0))) || []).filter((id => (id > 0))))) {
          if (!mapObjects.TryGetValue(fileQuestIDs[0], null)) {
            (mapObjects[fileQuestIDs[0]] = (objects = []));
          }
          (objects.push(objectID));
        }
      }
      let componentMapItems = ({});
      let componentQuests = ({});
      let mapItemComponents = (Regex.Matches(entry.Source, "(?\u003Cinstance\u003E(?:this\\.)?\\w\u002B)\\.strAction\\s*=\\s*[\u0027\u0022](?:get\\s*map\\s*item|map\\s*item|quest\\s*item)[\u0027\u0022]", RegexOptions.IgnoreCase) || []).map((match => match.Groups["instance"].Value)).ToHashSet(StringComparer.Ordinal);
      for (const assignment of __iter(Regex.Matches(entry.Source, "(?\u003Cinstance\u003E(?:this\\.)?\\w\u002B)\\.(?\u003Cproperty\u003EmapItem|intID|intQuest)\\s*=\\s*(?:int\\s*\\(\\s*)?[\u0027\u0022]?(?\u003Cvalue\u003E\\d\u002B)[\u0027\u0022]?", RegexOptions.IgnoreCase))) {
        if ((!int.TryParse(assignment.Groups["value"].Value, null) || (value <= 0))) {
          continue;
        }
        let instance = assignment.Groups["instance"].Value;
        let property = assignment.Groups["property"].Value;
        let target = (property.Equals("intQuest", StringComparison.OrdinalIgnoreCase) ? componentQuests : ((property.Equals("mapItem", StringComparison.OrdinalIgnoreCase) || ((property.Equals("intID", StringComparison.OrdinalIgnoreCase) && (mapItemComponents || []).includes(instance)))) ? componentMapItems : null));
        if ((target == null)) {
          continue;
        }
        if ((ReferenceEquals(target, componentMapItems) && (value <= 1))) {
          continue;
        }
        if (!target.TryGetValue(instance, null)) {
          (target[instance] = (values = []));
        }
        (values.push(value));
      }
      for (const _item of __iter(componentMapItems)) {
        if (!componentQuests.TryGetValue(instance, null)) {
          continue;
        }
        for (const questID of __iter((questIDs || []).filter(ids.Contains))) {
          for (const objectID of __iter(objectIDs)) {
            if (!mapObjects.TryGetValue(questID, null)) {
              (mapObjects[questID] = (objects = []));
            }
            (objects.push(objectID));
          }
        }
      }
    }
    return __singleton("LocationQuestData");
  }
  AddLists(source, pattern, ids) {
    let id = null;
    for (const match of __iter(Regex.Matches(source, pattern, RegexOptions.IgnoreCase))) {
      for (const value of __iter(String(match.Groups["ids"].Value || "").split(","))) {
        if (int.TryParse(String(value || "").trim(), null)) {
          (ids.push(id));
        }
      }
    }
  }
};
LocationSwfQuestReader.AddUrl = (...__a) => __singleton("LocationSwfQuestReader").AddUrl(...__a);
LocationSwfQuestReader.CombineMapUrl = (...__a) => __singleton("LocationSwfQuestReader").CombineMapUrl(...__a);
LocationSwfQuestReader.GetReferrer = (...__a) => __singleton("LocationSwfQuestReader").GetReferrer(...__a);
LocationSwfQuestReader.IsSwf = (...__a) => __singleton("LocationSwfQuestReader").IsSwf(...__a);
LocationSwfQuestReader.ResolveFfdec = (...__a) => __singleton("LocationSwfQuestReader").ResolveFfdec(...__a);
LocationSwfQuestReader.ExportScripts = (...__a) => __singleton("LocationSwfQuestReader").ExportScripts(...__a);
LocationSwfQuestReader.ExtractQuestData = (...__a) => __singleton("LocationSwfQuestReader").ExtractQuestData(...__a);
LocationSwfQuestReader.AddLists = (...__a) => __singleton("LocationSwfQuestReader").AddLists(...__a);

