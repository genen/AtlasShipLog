Atlas Ship Log 1.64
===================

Created and copyright by Atlas Rand Gaming
https://www.youtube.com/@atlasrandgaming
Copyright (c) 2026 Atlas Rand Gaming. All rights reserved.

1.35 logging. Filename variable is $AtlasFile.
Starts a new CSV every 1000 dock/leave rows.
OnDocked/OnUndocked instantiate like 1.57 (that build wrote data).
CSV: logs\AtlasShipLog\<playername>ShipLog_YYYY-MM-DD_HH-MM-SS.csv
datetime,ship_id,ship_name,station_name,station_id,cargo_volume,action,docked
docked is 1 on dock, 0 on leave.

Tracks player-owned S/M/L/XL ships only.
Requires Steam launch option -scriptlogfiles.
