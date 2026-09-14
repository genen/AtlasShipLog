Atlas Ship Log 1.76
===================

Created and copyright by Atlas Rand Gaming
https://www.youtube.com/@atlasrandgaming
Copyright (c) 2026 Atlas Rand Gaming. All rights reserved.

CSV: logs\AtlasShipLog\<player name>ShipLog_YYYY-MM-DD_HH-MM-SS.csv
datetime,ship_id,ship_name,station_name,station_id,cargo_volume,action,docked
docked is 1 on dock, 0 on leave.

Tracks player-owned S/M/L/XL ships only. Skips XS and Defence/Defense Drones.
Requires Steam launch option -scriptlogfiles.
Starts a new CSV every 1000 dock/leave rows.
Requires Sir Nukes Mod Support APIs (ws_2042901274).
Steam Workshop: https://steamcommunity.com/sharedfiles/filedetails/?id=3797847100
Extension Options: Enable Ship Log. Off pauses dock/leave rows. Saved on/off is read at Boot; CSV is ship rows only.
Loading a save pauses writes and resets Boot; Boot starts 0.5s later so reset_cue cannot kill the new listeners.
