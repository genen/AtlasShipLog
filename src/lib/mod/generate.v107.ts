import {
  MOD_AUTHOR,
  MOD_ID,
  MOD_NAME,
  MOD_VERSION,
  type GeneratedFile,
} from "./types";

function esc(value: string) {
  return value
    .replace(/&/g, "\u0026amp;")
    .replace(/</g, "\u0026lt;")
    .replace(/>/g, "\u0026gt;")
    .replace(/"/g, "\u0026quot;");
}

export const SAMPLE_CSV = [
  "datetime,ship_name,ship_id,station_name,station_id,cargo_fill_pct",
  '2026-09-05 14:02:11,"Mercury Vanguard",KHK-441,"Argon Prime Wharf",ARG-101,62',
  '2026-09-05 14:18:08,"Mercury Vanguard",KHK-441,"Hatikvah\'s Choice I Trading Station",HAT-218,91',
  '2026-09-05 14:18:44,"Miner One",QWZ-019,"Black Hole Sun IV Ore Refinery",TEL-330,100',
].join("\n");

const MD_XML = "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<mdscript name=\"ship_log\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:noNamespaceSchemaLocation=\"md.xsd\">\n  <cues>\n\n    <library name=\"ResolveStation\" purpose=\"run_actions\">\n      <params>\n        <param name=\"ship\"/>\n        <param name=\"hint\" default=\"null\"/>\n      </params>\n      <actions>\n        <set_value name=\"$result\" exact=\"null\"/>\n        <do_if value=\"@$hint.isclass.station\">\n          <set_value name=\"$result\" exact=\"$hint\"/>\n        </do_if>\n        <do_elseif value=\"@$hint.container.isclass.station\">\n          <set_value name=\"$result\" exact=\"$hint.container\"/>\n        </do_elseif>\n        <do_elseif value=\"@$ship.container.isclass.station\">\n          <set_value name=\"$result\" exact=\"$ship.container\"/>\n        </do_elseif>\n        <do_elseif value=\"@$ship.container.container.isclass.station\">\n          <set_value name=\"$result\" exact=\"$ship.container.container\"/>\n        </do_elseif>\n        <do_elseif value=\"@$ship.container.container.container.isclass.station\">\n          <set_value name=\"$result\" exact=\"$ship.container.container.container\"/>\n        </do_elseif>\n        <do_elseif value=\"@$ship.dock.container.isclass.station\">\n          <set_value name=\"$result\" exact=\"$ship.dock.container\"/>\n        </do_elseif>\n      </actions>\n    </library>\n\n    <library name=\"IsLoggableShip\" purpose=\"run_actions\">\n      <params>\n        <param name=\"ship\"/>\n      </params>\n      <actions>\n        <set_value name=\"$result\" exact=\"0\"/>\n        <do_if value=\"@$ship.isclass.ship and @$ship.isplayerowned and (not @$ship.isclass.ship_xs) and @$ship.isoperational\">\n          <set_value name=\"$result\" exact=\"1\"/>\n        </do_if>\n      </actions>\n    </library>\n\n    <library name=\"OpenLog\" purpose=\"run_actions\">\n      <actions>\n        <do_if value=\"md.ship_log.Log.$Enabled and (not md.ship_log.Log.$FileName?)\">\n          <set_value name=\"md.ship_log.Log.$FileName\" exact=\"'Ship Log ' + player.systemtime.{'%Y-%m-%d %H-%M-%S'} + '.csv'\"/>\n          <debug_to_file name=\"md.ship_log.Log.$FileName\" directory=\"'ShipLog'\" output=\"false\" append=\"true\" text=\"'datetime,ship_name,ship_id,station_name,station_id,cargo_fill_pct'\"/>\n        </do_if>\n      </actions>\n    </library>\n\n    <library name=\"WriteRow\" purpose=\"run_actions\">\n      <params>\n        <param name=\"ship\"/>\n        <param name=\"station\"/>\n      </params>\n      <actions>\n        <do_if value=\"md.ship_log.Log.$Enabled and md.ship_log.Log.$FileName? and $ship and $station and @$ship.idcode and @$station.idcode\">\n          <set_value name=\"$id\" exact=\"$ship.idcode\"/>\n          <do_if value=\"(not md.ship_log.Log.$DockedAt.{$id}?) or (md.ship_log.Log.$DockedAt.{$id} != $station.idcode)\">\n            <set_value name=\"md.ship_log.Log.$DockedAt.{$id}\" exact=\"$station.idcode\"/>\n            <set_value name=\"$cap\" exact=\"if @$ship.cargo.capacity.all then $ship.cargo.capacity.all else 0\"/>\n            <set_value name=\"$free\" exact=\"if @$ship.cargo.free.all then $ship.cargo.free.all else 0\"/>\n            <set_value name=\"$fill\" exact=\"if $cap gt 0 then (($cap - $free) * 100) / $cap else 0\"/>\n            <set_value name=\"$dt\" exact=\"player.systemtime.{'%Y-%m-%d %H:%M:%S'}\"/>\n            <set_value name=\"$sname\" exact=\"if @$ship.knownname then $ship.knownname else $ship.name\"/>\n            <set_value name=\"$tname\" exact=\"if @$station.knownname then $station.knownname else $station.name\"/>\n            <set_value name=\"$line\" exact=\"$dt + ',' + '&quot;' + $sname + '&quot;,' + $ship.idcode + ',' + '&quot;' + $tname + '&quot;,' + $station.idcode + ',' + $fill\"/>\n            <debug_to_file name=\"md.ship_log.Log.$FileName\" directory=\"'ShipLog'\" output=\"false\" append=\"true\" text=\"$line\"/>\n          </do_if>\n        </do_if>\n      </actions>\n    </library>\n\n    <library name=\"SeedDocked\" purpose=\"run_actions\">\n      <params>\n        <param name=\"ship\"/>\n      </params>\n      <actions>\n        <run_actions ref=\"IsLoggableShip\" result=\"$ok\">\n          <param name=\"ship\" value=\"$ship\"/>\n        </run_actions>\n        <do_if value=\"$ok\">\n          <add_to_group group=\"md.ship_log.Log.$playerShips\" object=\"$ship\"/>\n          <run_actions ref=\"ResolveStation\" result=\"$station\">\n            <param name=\"ship\" value=\"$ship\"/>\n          </run_actions>\n          <do_if value=\"$station and @$station.idcode\">\n            <set_value name=\"md.ship_log.Log.$DockedAt.{$ship.idcode}\" exact=\"$station.idcode\"/>\n          </do_if>\n        </do_if>\n      </actions>\n    </library>\n\n    <library name=\"LogDock\" purpose=\"run_actions\">\n      <params>\n        <param name=\"ship\"/>\n        <param name=\"hint\" default=\"null\"/>\n      </params>\n      <actions>\n        <run_actions ref=\"IsLoggableShip\" result=\"$ok\">\n          <param name=\"ship\" value=\"$ship\"/>\n        </run_actions>\n        <do_if value=\"$ok\">\n          <add_to_group group=\"md.ship_log.Log.$playerShips\" object=\"$ship\"/>\n          <run_actions ref=\"OpenLog\"/>\n          <run_actions ref=\"ResolveStation\" result=\"$station\">\n            <param name=\"ship\" value=\"$ship\"/>\n            <param name=\"hint\" value=\"$hint\"/>\n          </run_actions>\n          <do_if value=\"$station\">\n            <run_actions ref=\"WriteRow\">\n              <param name=\"ship\" value=\"$ship\"/>\n              <param name=\"station\" value=\"$station\"/>\n            </run_actions>\n          </do_if>\n        </do_if>\n      </actions>\n    </library>\n\n    <cue name=\"Log\" namespace=\"this\">\n      <actions>\n        <create_group groupname=\"$playerShips\"/>\n        <set_value name=\"$DockedAt\" exact=\"table[]\"/>\n        <set_value name=\"$Enabled\" exact=\"1\"/>\n      </actions>\n    </cue>\n\n\n\n    <cue name=\"Boot\" checkinterval=\"2s\">\n      <conditions>\n        <check_value value=\"(not md.ship_log.Log.$Started107) and player.galaxy\"/>\n      </conditions>\n      <actions>\n        <set_value name=\"md.ship_log.Log.$Started107\" exact=\"1\"/>\n        <set_value name=\"md.ship_log.Log.$Ready\" exact=\"1\"/>\n        <set_value name=\"md.ship_log.Log.$Enabled\" exact=\"1\"/>\n        <do_if value=\"md.ship_log.Log.$FileName?\">\n          <remove_value name=\"md.ship_log.Log.$FileName\"/>\n        </do_if>\n        <find_object owner=\"faction.player\" class=\"class.ship\" groupname=\"md.ship_log.Log.$playerShips\" space=\"player.galaxy\" multiple=\"true\" recursive=\"true\" checkoperational=\"true\"/>\n        <do_all exact=\"md.ship_log.Log.$playerShips.count\" counter=\"$i\">\n          <run_actions ref=\"SeedDocked\">\n            <param name=\"ship\" value=\"md.ship_log.Log.$playerShips.{$i}\"/>\n          </run_actions>\n        </do_all>\n        <run_actions ref=\"OpenLog\"/>\n      </actions>\n    </cue>\n\n    <cue name=\"OnClaimed\" instantiate=\"true\">\n      <conditions>\n        <event_player_owned_claimed_object/>\n      </conditions>\n      <actions>\n        <do_if value=\"@event.param.isclass.ship\">\n          <add_to_group group=\"md.ship_log.Log.$playerShips\" object=\"event.param\"/>\n        </do_if>\n      </actions>\n    </cue>\n\n    <cue name=\"OnOwner\" instantiate=\"true\">\n      <conditions>\n        <check_all>\n          <event_object_changed_owner space=\"player.galaxy\"/>\n          <check_value value=\"@event.param.isplayerowned\"/>\n          <check_value value=\"@event.param.isclass.ship\"/>\n        </check_all>\n      </conditions>\n      <actions>\n        <add_to_group group=\"md.ship_log.Log.$playerShips\" object=\"event.param\"/>\n      </actions>\n    </cue>\n\n    <cue name=\"OnDocked\" instantiate=\"true\">\n      <conditions>\n        <check_all>\n          <event_object_docked group=\"md.ship_log.Log.$playerShips\"/>\n          <check_value value=\"md.ship_log.Log.$Enabled\"/>\n        </check_all>\n      </conditions>\n      <actions>\n        <set_value name=\"$ship\" exact=\"if @event.object.isclass.ship then event.object else event.param\"/>\n        <do_if value=\"not @$ship.isclass.ship\">\n          <set_value name=\"$ship\" exact=\"event.param\"/>\n        </do_if>\n        <run_actions ref=\"LogDock\">\n          <param name=\"ship\" value=\"$ship\"/>\n          <param name=\"hint\" value=\"event.param2\"/>\n        </run_actions>\n      </actions>\n    </cue>\n\n    <cue name=\"OnUndocked\" instantiate=\"true\">\n      <conditions>\n        <event_object_undocked group=\"md.ship_log.Log.$playerShips\"/>\n      </conditions>\n      <actions>\n        <set_value name=\"$ship\" exact=\"if @event.object.isclass.ship then event.object else event.param\"/>\n        <do_if value=\"not @$ship.isclass.ship\">\n          <set_value name=\"$ship\" exact=\"event.param\"/>\n        </do_if>\n        <do_if value=\"@$ship.idcode and md.ship_log.Log.$DockedAt.{$ship.idcode}?\">\n          <remove_value name=\"md.ship_log.Log.$DockedAt.{$ship.idcode}\"/>\n        </do_if>\n      </actions>\n    </cue>\n\n    <cue name=\"ScanDocks\" checkinterval=\"5s\">\n      <conditions>\n        <check_value value=\"md.ship_log.Log.$Enabled and md.ship_log.Log.$Ready\"/>\n      </conditions>\n      <actions>\n        <do_if value=\"md.ship_log.Log.$scan?\">\n          <remove_value name=\"md.ship_log.Log.$scan\"/>\n        </do_if>\n        <create_group groupname=\"md.ship_log.Log.$scan\"/>\n        <find_object owner=\"faction.player\" class=\"class.ship\" groupname=\"md.ship_log.Log.$scan\" space=\"player.galaxy\" multiple=\"true\" recursive=\"true\" checkoperational=\"true\"/>\n        <run_actions ref=\"OpenLog\"/>\n        <do_all exact=\"md.ship_log.Log.$scan.count\" counter=\"$i\">\n          <set_value name=\"$ship\" exact=\"md.ship_log.Log.$scan.{$i}\"/>\n          <run_actions ref=\"IsLoggableShip\" result=\"$ok\">\n            <param name=\"ship\" value=\"$ship\"/>\n          </run_actions>\n          <do_if value=\"$ok\">\n            <add_to_group group=\"md.ship_log.Log.$playerShips\" object=\"$ship\"/>\n            <do_if value=\"@$ship.isdocked\">\n              <run_actions ref=\"LogDock\">\n                <param name=\"ship\" value=\"$ship\"/>\n              </run_actions>\n            </do_if>\n            <do_elseif value=\"@$ship.idcode and md.ship_log.Log.$DockedAt.{$ship.idcode}?\">\n              <remove_value name=\"md.ship_log.Log.$DockedAt.{$ship.idcode}\"/>\n            </do_elseif>\n          </do_if>\n        </do_all>\n      </actions>\n    </cue>\n\n  </cues>\n</mdscript>\n";

function contentXml() {
  const description = [
    "Writes a CSV ship log every time a player-owned ship docks at a station.",
    "One file per play session. Rows: real-world time, ship name and id, station name and id, cargo fill percent.",
    "Requires the Steam launch option -scriptlogfiles. No in-game UI. Safe to remove (save=0).",
  ].join("\u0026#10;");

  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    "<content",
    '  id="' + MOD_ID + '"',
    '  name="' + esc(MOD_NAME) + '"',
    '  author="' + esc(MOD_AUTHOR) + '"',
    '  version="' + String(MOD_VERSION) + '"',
    '  date="2026-09-06"',
    '  save="0"',
    '  enabled="1"',
    '  description="' + description + '">',
    '  <dependency version="700"/>',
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

function readme() {
  return [
    "Ship Log 1.07",
    "=============",
    "",
    "Version 1.00 with Sir Nukes and the Extension Options toggle removed.",
    "No in-game UI. Logging is always on while the extension is enabled.",
    "",
    "Requires Steam launch option: -scriptlogfiles",
    "",
    "Install: delete old extensions\\ship_log, extract this folder there.",
    "",
    "Log: Documents\\Egosoft\\X4\\<id>\\logs\\ShipLog\\Ship Log YYYY-MM-DD HH-MM-SS.csv",
    "",
  ].join("\n");
}

export function generateMod(): GeneratedFile[] {
  return [
    { path: "content.xml", contents: contentXml(), kind: "xml" },
    { path: "md/ship_log.xml", contents: MD_XML, kind: "xml" },
    { path: "readme.txt", contents: readme(), kind: "text" },
  ];
}

export function fileTree(files: GeneratedFile[] = generateMod()): string {
  const lines = [MOD_ID + "/", ...files.map((f) => "  " + f.path)];
  return lines.join("\n");
}
