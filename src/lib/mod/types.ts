export interface GeneratedFile {
  path: string;
  contents: string;
  kind: "xml" | "text";
}

export const MOD_ID = "atlas_ship_log";
export const MOD_NAME = "Atlas Ship Log";
export const MOD_VERSION = 173;
export const MOD_VERSION_LABEL = "1.73";
/** In-game confirmed-good builds. 1.64: player-name filename, $AtlasFile, instantiate dock/leave, 1000-row rotate, no SafeName. 1.65: same plus SafeName filename sanitizing. Restore from src/lib/mod/v164/ or v165/, or STABLE_atlas_ship_log_v1.64.zip / v1.65.zip */
export const STABLE_VERSIONS = [164, 165] as const;
export const STABLE_VERSION = 165;
export const STABLE_VERSION_LABEL = "1.65";
export const MOD_AUTHOR = "Atlas Rand Gaming";
export const LOG_DIR = "AtlasShipLog";
export const LOG_FILE_PREFIX = "AtlasShipLog_";
export const SN_APIS_ID = "ws_2042901274";
export const SN_APIS_STEAM = "https://steamcommunity.com/sharedfiles/filedetails/?id=2042901274";
export const SN_APIS_NEXUS = "https://www.nexusmods.com/x4foundations/mods/503";
