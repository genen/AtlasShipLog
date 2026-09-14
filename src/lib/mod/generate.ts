import {
  LOG_DIR,
  MOD_AUTHOR,
  MOD_ID,
  MOD_NAME,
  MOD_VERSION,
  SN_APIS_ID,
  WORKSHOP_ID,
  type GeneratedFile,
} from "./types";

function esc(value: string) {
  return value
    .replace(/&/g, "\u0026amp;")
    .replace(/</g, "\u0026lt;")
    .replace(/>/g, "\u0026gt;")
    .replace(/"/g, "\u0026quot;");
}

export const SAMPLE_CSV = ["2026-09-06 03:05:00"].join("\n");

function contentXml() {
  const description = [
    "Logs player-owned ship dock and undock events to a CSV file.",
    "Created and copyright Atlas Rand Gaming.",
    "Requires Steam launch option -scriptlogfiles.",
  ].join("\u0026#10;");

  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    "<!--",
    "  Atlas Ship Log",
    "  Created and copyright by Atlas Rand Gaming",
    "  https://www.youtube.com/@atlasrandgaming",
    "  Copyright (c) 2026 Atlas Rand Gaming. All rights reserved.",
    "-->",
    "<content",
    '  id="' + WORKSHOP_ID + '"',
    '  name="' + esc(MOD_NAME) + '"',
    '  author="' + esc(MOD_AUTHOR) + '"',
    '  version="' + String(MOD_VERSION) + '"',
    '  date="2026-09-06"',
    '  save="0"',
    '  enabled="1"',
    '  sync="false"',
    '  description="' + description + '">',
    '  <dependency version="700"/>',
    '  <dependency id="' +
      SN_APIS_ID +
      '" optional="false" name="Mod Support APIs"/>',
    '  <text language="44" name="' +
      esc(MOD_NAME) +
      '" description="' +
      description +
      '" author="' +
      esc(MOD_AUTHOR) +
      '"/>',
    "</content>",
    "",
  ].join("\n");
}

function mdXml() {
  const q = "&" + "quot;";
  const cols =
    "datetime,ship_id,ship_name,station_name,station_id,cargo_volume,action,docked";
  const line =
    "$clock + ',' + $code + ',' + '" +
    q +
    "' + $shipname + '" +
    q +
    ",' + '" +
    q +
    "' + $stopname + '" +
    q +
    ",' + $stopcode + ',' + $vol + ',' + $kind + ',' + if $kind == 'dock' then 1 else 0";
  const fileExpr =
    "$who + 'ShipLog_' + player.systemtime.{'%Y-%m-%d_%H-%M-%S'} + '.csv'";

  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    "<!--",
    "  Atlas Ship Log",
    "  Created and copyright by Atlas Rand Gaming",
    "  https://www.youtube.com/@atlasrandgaming",
    "  Copyright (c) 2026 Atlas Rand Gaming. All rights reserved.",
    "  Player-owned S/M/L/XL ships: dock and leave rows in logs/" +
      LOG_DIR +
      "/*.csv",
    "-->",
    '<mdscript name="' +
      MOD_ID +
      '" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="md.xsd">',
    "  <cues>",
    '    <library name="PickStop" purpose="run_actions">',
    "      <params>",
    '        <param name="node"/>',
    "      </params>",
    "      <actions>",
    '        <set_value name="$result" exact="null"/>',
    '        <set_value name="$cur" exact="$node"/>',
    '        <do_all exact="12" counter="$i">',
    '          <do_if value="$result or (not $cur)">',
    "            <break/>",
    "          </do_if>",
    '          <do_if value="@$cur.isclass.station">',
    '            <set_value name="$result" exact="$cur"/>',
    "            <break/>",
    "          </do_if>",
    '          <do_elseif value="@$cur.isclass.buildstorage and @$cur.base">',
    '            <set_value name="$cur" exact="$cur.base"/>',
    "          </do_elseif>",
    '          <do_elseif value="@$cur.idcode and (not @$cur.isclass.ship)">',
    '            <set_value name="$result" exact="$cur"/>',
    "            <break/>",
    "          </do_elseif>",
    '          <do_elseif value="@$cur.station">',
    '            <set_value name="$cur" exact="$cur.station"/>',
    "          </do_elseif>",
    '          <do_elseif value="@$cur.container">',
    '            <set_value name="$cur" exact="$cur.container"/>',
    "          </do_elseif>",
    '          <do_elseif value="@$cur.parent">',
    '            <set_value name="$cur" exact="$cur.parent"/>',
    "          </do_elseif>",
    '          <do_elseif value="@$cur.base">',
    '            <set_value name="$cur" exact="$cur.base"/>',
    "          </do_elseif>",
    '          <do_elseif value="@$cur.buyer.isclass.station">',
    '            <set_value name="$cur" exact="$cur.buyer"/>',
    "          </do_elseif>",
    '          <do_elseif value="@$cur.seller.isclass.station">',
    '            <set_value name="$cur" exact="$cur.seller"/>',
    "          </do_elseif>",
    "          <do_else>",
    "            <break/>",
    "          </do_else>",
    "        </do_all>",
    "      </actions>",
    "    </library>",
    "",
    '    <cue name="Hold" namespace="this">',
    "      <actions>",
    '        <set_value name="$on" exact="1"/>',
    '        <set_value name="$reloading" exact="0"/>',
    "      </actions>",
    "    </cue>",
    "",
    '    <cue name="OnReload" instantiate="true">',
    "      <conditions>",
    "        <check_any>",
    '          <event_cue_signalled cue="md.Setup.Start"/>',
    "          <event_game_loaded/>",
    "          <event_game_started/>",
    "        </check_any>",
    "      </conditions>",
    "      <actions>",
    '        <do_if value="md.' +
      MOD_ID +
      '.Hold.$reloading">',
    '          <cancel_cue cue="this"/>',
    "        </do_if>",
    "        <do_else>",
    '          <set_value name="md.' +
      MOD_ID +
      '.Hold.$reloading" exact="1"/>',
    '          <set_value name="md.' +
      MOD_ID +
      '.Hold.$on" exact="0"/>',
    '          <set_value name="md.' +
      MOD_ID +
      '.Hold.$booted" exact="0"/>',
    '          <reset_cue cue="md.' +
      MOD_ID +
      '.Boot"/>',
    '          <signal_cue_instantly cue="md.' +
      MOD_ID +
      '.StartBoot"/>',
    '          <cancel_cue cue="this"/>',
    "        </do_else>",
    "      </actions>",
    "    </cue>",
    "",
    '    <cue name="StartBoot" instantiate="true">',
    "      <conditions>",
    "        <event_cue_signalled/>",
    "      </conditions>",
    '      <delay exact="0.5s"/>',
    "      <actions>",
    '        <force_cue cue="md.' +
      MOD_ID +
      '.Boot"/>',
    '        <set_value name="md.' +
      MOD_ID +
      '.Hold.$reloading" exact="0"/>',
    '        <cancel_cue cue="this"/>',
    "      </actions>",
    "    </cue>",
    "",
    '    <cue name="Boot" instantiate="true" namespace="this">',
    "      <conditions>",
    "        <event_cue_signalled/>",
    "      </conditions>",
    "      <actions>",
    '        <run_actions ref="md.Simple_Menu_Options.Read_Value" result="$opt">',
    "          <param name=\"id\" value=\"'atlas_ship_log_enable'\"/>",
    "        </run_actions>",
    '        <do_if value="($opt == 0) or ($opt == 1)">',
    '          <set_value name="md.' +
      MOD_ID +
      '.Hold.$on" exact="$opt"/>',
    "        </do_if>",
    "        <do_else>",
    '          <set_value name="md.' +
      MOD_ID +
      '.Hold.$on" exact="1"/>',
    "        </do_else>",
    '        <set_value name="md.' +
      MOD_ID +
      '.Hold.$booted" exact="1"/>',
    '        <set_value name="md.' +
      MOD_ID +
      '.Hold.$seen" exact="table[]"/>',
    "        <set_value name=\"$who\" exact=\"if @player.knownname then player.knownname else if @player.name then player.name else 'Player'\"/>",
    "        <set_value name=\"md." +
      MOD_ID +
      ".Hold.$AtlasFile\" exact=\"" +
      fileExpr +
      '"/>',
    '        <set_value name="$at" exact="table[]"/>',
    '        <set_value name="$label" exact="table[]"/>',
    '        <set_value name="$count" exact="0"/>',
    '        <create_group groupname="$stops"/>',
    '        <find_object class="class.station" groupname="$stops" space="player.galaxy" multiple="true" recursive="true" checkoperational="true"/>',
    "        <debug_to_file name=\"md." +
      MOD_ID +
      ".Hold.$AtlasFile\" directory=\"'" +
      LOG_DIR +
      "'\" text=\"'" +
      cols +
      "'\" output=\"false\" append=\"true\" chance=\"100\"/>",
    "      </actions>",
    "      <cues>",
    '        <cue name="OnDocked" instantiate="true">',
    "          <conditions>",
    '            <event_object_docked_at group="parent.$stops"/>',
    "          </conditions>",
    "          <actions>",
    '            <do_if value="md.' +
      MOD_ID +
      '.Hold.$on">',
    '            <set_value name="$boat" exact="null"/>',
    '            <do_if value="@event.param.isclass.ship and @event.param.isplayerowned">',
    '              <set_value name="$boat" exact="event.param"/>',
    "            </do_if>",
    '            <do_elseif value="@event.object.isclass.ship and @event.object.isplayerowned">',
    '              <set_value name="$boat" exact="event.object"/>',
    "            </do_elseif>",
    '            <do_elseif value="@event.param2.isclass.ship and @event.param2.isplayerowned">',
    '              <set_value name="$boat" exact="event.param2"/>',
    "            </do_elseif>",
    '            <do_if value="$boat and @$boat.idcode and (not @$boat.isclass.ship_xs) and (not (@$boat.knownname == \'Defence Drone\')) and (not (@$boat.name == \'Defence Drone\')) and (not (@$boat.knownname == \'Defense Drone\')) and (not (@$boat.name == \'Defense Drone\'))">',
    "            <set_value name=\"$clock\" exact=\"player.systemtime.{'%Y-%m-%d %H:%M:%S'}\"/>",
    '            <set_value name="$code" exact="if @$boat.idcode then $boat.idcode else \'unknown\'"/>',
    '            <set_value name="$shipname" exact="if @$boat.knownname then $boat.knownname else if @$boat.name then $boat.name else \'unknown\'"/>',
    '            <set_value name="$hold" exact="if @$boat.cargo.capacity.all then $boat.cargo.capacity.all else 0"/>',
    '            <set_value name="$open" exact="if @$boat.cargo.free.all then $boat.cargo.free.all else 0"/>',
    '            <set_value name="$vol" exact="if $hold gt 0 then $hold - $open else 0"/>',
    '            <set_value name="$stop" exact="null"/>',
    '            <do_if value="@event.object">',
    '              <run_actions ref="PickStop" result="$stop">',
    '                <param name="node" value="event.object"/>',
    "              </run_actions>",
    "            </do_if>",
    '            <do_if value="(not $stop) and @event.param">',
    '              <run_actions ref="PickStop" result="$stop">',
    '                <param name="node" value="event.param"/>',
    "              </run_actions>",
    "            </do_if>",
    '            <do_if value="(not $stop) and @event.param2">',
    '              <run_actions ref="PickStop" result="$stop">',
    '                <param name="node" value="event.param2"/>',
    "              </run_actions>",
    "            </do_if>",
    '            <do_if value="(not $stop) and @$boat.parkedat">',
    '              <run_actions ref="PickStop" result="$stop">',
    '                <param name="node" value="$boat.parkedat"/>',
    "              </run_actions>",
    "            </do_if>",
    '            <do_if value="(not $stop) and @$boat.dock">',
    '              <run_actions ref="PickStop" result="$stop">',
    '                <param name="node" value="$boat.dock"/>',
    "              </run_actions>",
    "            </do_if>",
    '            <do_if value="(not $stop) and @$boat.container">',
    '              <run_actions ref="PickStop" result="$stop">',
    '                <param name="node" value="$boat.container"/>',
    "              </run_actions>",
    "            </do_if>",
    "            <set_value name=\"$stopcode\" exact=\"if @$stop.idcode then $stop.idcode else 'unknown'\"/>",
    "            <set_value name=\"$stopname\" exact=\"if @$stop.knownname then $stop.knownname else if @$stop.debugname then $stop.debugname else 'unknown'\"/>",
    '            <do_if value="$stopcode == \'unknown\'">',
    '              <do_if value="@event.object.idcode and (event.object.idcode != $code)">',
    '                <set_value name="$stopcode" exact="event.object.idcode"/>',
    "                <set_value name=\"$stopname\" exact=\"if @event.object.knownname then event.object.knownname else if @event.object.debugname then event.object.debugname else if @event.object.name then event.object.name else 'unknown'\"/>",
    "              </do_if>",
    '              <do_elseif value="@event.param.idcode and (event.param.idcode != $code)">',
    '                <set_value name="$stopcode" exact="event.param.idcode"/>',
    "                <set_value name=\"$stopname\" exact=\"if @event.param.knownname then event.param.knownname else if @event.param.debugname then event.param.debugname else if @event.param.name then event.param.name else 'unknown'\"/>",
    "              </do_elseif>",
    "              <do_else>",
    "                <set_value name=\"$stopname\" exact=\"if @event.object.debugname then event.object.debugname else if @event.object.name then event.object.name else 'unknown'\"/>",
    "              </do_else>",
    "            </do_if>",
    "            <set_value name=\"$kind\" exact=\"'dock'\"/>",
    '            <set_value name="parent.$at.{$code}" exact="$stopcode"/>',
    '            <set_value name="parent.$label.{$code}" exact="$stopname"/>',
    '            <set_value name="$blob" exact="' + line + '"/>',
    '            <set_value name="$key" exact="$clock + \'|\' + $code + \'|\' + $kind + \'|\' + $stopcode"/>',
    '            <do_if value="not md.' +
      MOD_ID +
      '.Hold.$seen.{$key}?">',
    '              <set_value name="md.' +
      MOD_ID +
      '.Hold.$seen.{$key}" exact="1"/>',
    "            <debug_to_file name=\"md." +
      MOD_ID +
      ".Hold.$AtlasFile\" directory=\"'" +
      LOG_DIR +
      "'\" text=\"$blob\" output=\"false\" append=\"true\" chance=\"100\"/>",
    '            <set_value name="parent.$count" exact="parent.$count + 1"/>',
    '            <do_if value="parent.$count ge 1000">',
    "              <set_value name=\"md." +
      MOD_ID +
      ".Hold.$AtlasFile\" exact=\"parent.$who + 'ShipLog_' + player.systemtime.{'%Y-%m-%d_%H-%M-%S'} + '.csv'\"/>",
    '              <set_value name="parent.$count" exact="0"/>',
    "              <debug_to_file name=\"md." +
      MOD_ID +
      ".Hold.$AtlasFile\" directory=\"'" +
      LOG_DIR +
      "'\" text=\"'" +
      cols +
      "'\" output=\"false\" append=\"true\" chance=\"100\"/>",
    "            </do_if>",
    "            </do_if>",
    "            </do_if>",
    "            </do_if>",
    "          </actions>",
    "        </cue>",
    '        <cue name="OnUndocked" instantiate="true">',
    "          <conditions>",
    '            <event_object_undocked_from group="parent.$stops"/>',
    "          </conditions>",
    "          <actions>",
    '            <do_if value="md.' +
      MOD_ID +
      '.Hold.$on">',
    '            <set_value name="$boat" exact="null"/>',
    '            <do_if value="@event.param.isclass.ship and @event.param.isplayerowned">',
    '              <set_value name="$boat" exact="event.param"/>',
    "            </do_if>",
    '            <do_elseif value="@event.object.isclass.ship and @event.object.isplayerowned">',
    '              <set_value name="$boat" exact="event.object"/>',
    "            </do_elseif>",
    '            <do_elseif value="@event.param2.isclass.ship and @event.param2.isplayerowned">',
    '              <set_value name="$boat" exact="event.param2"/>',
    "            </do_elseif>",
    '            <do_if value="$boat and @$boat.idcode and (not @$boat.isclass.ship_xs) and (not (@$boat.knownname == \'Defence Drone\')) and (not (@$boat.name == \'Defence Drone\')) and (not (@$boat.knownname == \'Defense Drone\')) and (not (@$boat.name == \'Defense Drone\'))">',
    "            <set_value name=\"$clock\" exact=\"player.systemtime.{'%Y-%m-%d %H:%M:%S'}\"/>",
    '            <set_value name="$code" exact="if @$boat.idcode then $boat.idcode else \'unknown\'"/>',
    '            <set_value name="$shipname" exact="if @$boat.knownname then $boat.knownname else if @$boat.name then $boat.name else \'unknown\'"/>',
    '            <set_value name="$hold" exact="if @$boat.cargo.capacity.all then $boat.cargo.capacity.all else 0"/>',
    '            <set_value name="$open" exact="if @$boat.cargo.free.all then $boat.cargo.free.all else 0"/>',
    '            <set_value name="$vol" exact="if $hold gt 0 then $hold - $open else 0"/>',
    '            <set_value name="$stop" exact="null"/>',
    '            <do_if value="@event.object">',
    '              <run_actions ref="PickStop" result="$stop">',
    '                <param name="node" value="event.object"/>',
    "              </run_actions>",
    "            </do_if>",
    '            <do_if value="(not $stop) and @event.param">',
    '              <run_actions ref="PickStop" result="$stop">',
    '                <param name="node" value="event.param"/>',
    "              </run_actions>",
    "            </do_if>",
    "            <set_value name=\"$stopcode\" exact=\"if @$stop.idcode then $stop.idcode else 'unknown'\"/>",
    "            <set_value name=\"$stopname\" exact=\"if @$stop.knownname then $stop.knownname else if @$stop.debugname then $stop.debugname else 'unknown'\"/>",
    '            <do_if value="(not $stop) and parent.$at.{$code}?">',
    '              <set_value name="$stopcode" exact="parent.$at.{$code}"/>',
    '              <set_value name="$stopname" exact="parent.$label.{$code}"/>',
    "            </do_if>",
    '            <do_if value="$stopcode == \'unknown\'">',
    '              <do_if value="@event.object.idcode and (event.object.idcode != $code)">',
    '                <set_value name="$stopcode" exact="event.object.idcode"/>',
    "                <set_value name=\"$stopname\" exact=\"if @event.object.knownname then event.object.knownname else if @event.object.debugname then event.object.debugname else if @event.object.name then event.object.name else 'unknown'\"/>",
    "              </do_if>",
    '              <do_elseif value="@event.param.idcode and (event.param.idcode != $code)">',
    '                <set_value name="$stopcode" exact="event.param.idcode"/>',
    "                <set_value name=\"$stopname\" exact=\"if @event.param.knownname then event.param.knownname else if @event.param.debugname then event.param.debugname else if @event.param.name then event.param.name else 'unknown'\"/>",
    "              </do_elseif>",
    "              <do_else>",
    "                <set_value name=\"$stopname\" exact=\"if @event.object.debugname then event.object.debugname else if @event.object.name then event.object.name else 'unknown'\"/>",
    "              </do_else>",
    "            </do_if>",
    "            <set_value name=\"$kind\" exact=\"'leave'\"/>",
    '            <remove_value name="parent.$at.{$code}"/>',
    '            <remove_value name="parent.$label.{$code}"/>',
    '            <set_value name="$blob" exact="' + line + '"/>',
    '            <set_value name="$key" exact="$clock + \'|\' + $code + \'|\' + $kind + \'|\' + $stopcode"/>',
    '            <do_if value="not md.' +
      MOD_ID +
      '.Hold.$seen.{$key}?">',
    '              <set_value name="md.' +
      MOD_ID +
      '.Hold.$seen.{$key}" exact="1"/>',
    "            <debug_to_file name=\"md." +
      MOD_ID +
      ".Hold.$AtlasFile\" directory=\"'" +
      LOG_DIR +
      "'\" text=\"$blob\" output=\"false\" append=\"true\" chance=\"100\"/>",
    '            <set_value name="parent.$count" exact="parent.$count + 1"/>',
    '            <do_if value="parent.$count ge 1000">',
    "              <set_value name=\"md." +
      MOD_ID +
      ".Hold.$AtlasFile\" exact=\"parent.$who + 'ShipLog_' + player.systemtime.{'%Y-%m-%d_%H-%M-%S'} + '.csv'\"/>",
    '              <set_value name="parent.$count" exact="0"/>',
    "              <debug_to_file name=\"md." +
      MOD_ID +
      ".Hold.$AtlasFile\" directory=\"'" +
      LOG_DIR +
      "'\" text=\"'" +
      cols +
      "'\" output=\"false\" append=\"true\" chance=\"100\"/>",
    "            </do_if>",
    "            </do_if>",
    "            </do_if>",
    "            </do_if>",
    "          </actions>",
    "        </cue>",
    "      </cues>",
    "    </cue>",
    "",
    '    <cue name="RegisterSwitch" instantiate="true">',
    "      <conditions>",
    '        <event_cue_signalled cue="md.Simple_Menu_Options.Reloaded"/>',
    "      </conditions>",
    "      <actions>",
    '        <signal_cue_instantly cue="md.Simple_Menu_Options.Register_Option" param="table[ $id = \'atlas_ship_log_enable\', $name = \'Enable Ship Log\', $category = \'Atlas Ship Log\', $mouseover = \'When off, dock and leave rows are not written.\', $default = 1, $type = \'button\', $skip_initial_callback = 0, $callback = OnSwitch ]"/>',
    "      </actions>",
    "    </cue>",
    "",
    '    <cue name="OnSwitch" instantiate="true">',
    "      <conditions>",
    "        <event_cue_signalled/>",
    "      </conditions>",
    "      <actions>",
    "          <set_value name=\"$v\" exact=\"if event.param.$value? then event.param.$value else event.param\"/>",
    '        <set_value name="md.' +
      MOD_ID +
      '.Hold.$on" exact="$v"/>',
    "      </actions>",
    "    </cue>",
    "  </cues>",
    "</mdscript>",
    "",
  ].join("\n");
}

function readme() {
  return [
    "Atlas Ship Log 1.76",
    "===================",
    "",
    "Created and copyright by Atlas Rand Gaming",
    "https://www.youtube.com/@atlasrandgaming",
    "Copyright (c) 2026 Atlas Rand Gaming. All rights reserved.",
    "",
    "CSV: logs\\" + LOG_DIR + "\\<player name>ShipLog_YYYY-MM-DD_HH-MM-SS.csv",
    "datetime,ship_id,ship_name,station_name,station_id,cargo_volume,action,docked",
    "docked is 1 on dock, 0 on leave.",
    "",
    "Tracks player-owned S/M/L/XL ships only. Skips XS and Defence/Defense Drones.",
    "Requires Steam launch option -scriptlogfiles.",
    "Starts a new CSV every 1000 dock/leave rows.",
    "Requires Sir Nukes Mod Support APIs (ws_2042901274).",
    "Steam Workshop: https://steamcommunity.com/sharedfiles/filedetails/?id=3797847100",
    "Extension Options: Enable Ship Log. Off pauses dock/leave rows. Saved on/off is read at Boot; CSV is ship rows only.",
    "Loading a save pauses writes and resets Boot; Boot starts 0.5s later so reset_cue cannot kill the new listeners.",
    "",
  ].join("\n");
}

export function generateMod(): GeneratedFile[] {
  return [
    { path: "content.xml", contents: contentXml(), kind: "xml" },
    { path: "md/" + MOD_ID + ".xml", contents: mdXml(), kind: "xml" },
    { path: "readme.txt", contents: readme(), kind: "text" },
  ];
}

export function fileTree(files: GeneratedFile[] = generateMod()): string {
  const lines = [MOD_ID + "/", ...files.map((f) => "  " + f.path)];
  return lines.join("\n");
}
