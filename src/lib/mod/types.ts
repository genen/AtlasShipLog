export interface GeneratedFile {
  path: string;
  contents: string;
  kind: "xml" | "text";
}

export const MOD_ID = "atlas_ship_log";
export const WORKSHOP_ID = "ws_3797847100";
export const WORKSHOP_URL =
  "https://steamcommunity.com/sharedfiles/filedetails/?id=3797847100";
export const MOD_NAME = "Atlas Ship Log";
export const MOD_VERSION = 176;
export const MOD_VERSION_LABEL = "1.76";
/** In-game confirmed-good builds. 1.64: player-name filename. 1.65: SafeName. 1.73: Enable Ship Log pause. 1.75: delayed Boot after save-load reset. 1.76: skip Defence/Defense Drones. Restore from src/lib/mod/v164/, v165/, v173/, v175/, v176/ or STABLE_atlas_ship_log_v1.*.zip */
export const STABLE_VERSIONS = [164, 165, 173, 175, 176] as const;
export const STABLE_VERSION = 176;
export const STABLE_VERSION_LABEL = "1.76";
export const MOD_AUTHOR = "Atlas Rand Gaming";
export const LOG_DIR = "AtlasShipLog";
export const LOG_FILE_PREFIX = "AtlasShipLog_";
export const SN_APIS_ID = "ws_2042901274";
export const SN_APIS_STEAM = "https://steamcommunity.com/sharedfiles/filedetails/?id=2042901274";
export const SN_APIS_NEXUS = "https://www.nexusmods.com/x4foundations/mods/503";
