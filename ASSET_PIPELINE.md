# Ironhold asset pipeline (quality standard v1)

Standard models: HSA Marine (infantry) and HSA Battle Tank (vehicle). Every new asset should match their detail, parts and behaviour.

## Where things are (all in index.html)
- Hi-detail kit: mergeHi (merged vertex colour geometry, camo, baked underside shading), soldierGeoHi (Marine), tankDetail (Tank).
- Vehicle system: defVeh, wheelAt, muzzleAt, exhaustAt, subTurret, setVehDmg, vehFx, launchParts.
- Viewer ("Models" button): Wireframe, Damage, Detail (hi/low), Anim, Zoom, Export GLB, Load GLB, Use in game.

## Option A: build in code (current method)
Add a defVeh('id', (g,c)=>{...}) builder. Use c.paint / c.accent for team colour so damage and faction swaps work. Add tankDetail-style merged detail meshes into userData.detail so they hide when far.

## Option B: build in Blender, import as GLB
1. Model in Blender. Forward is +Z, up is +Y, origin at ground level centre, 1 unit about 1 metre scaled to match the game (a tank is about 9 long).
2. Name objects: turret, wheel_1.., rotor_1.., exhaust_1.., muzzle_1.. (empties are fine).
3. Name team colour materials exactly Paint (main) and Accent (trim). They are swapped per faction and damage.
4. Export: File > Export > glTF 2.0 (.glb), Apply Modifiers on, Y up.
5. In the game: Models > Load GLB, check it, then Use in game. (Session only; it is not saved after reload.)
Tip: Models > Export GLB gives a starting file from any current model to open in Blender.

## Budgets
Marine hi about 1600 tris (lo about 400). Tank hi about 4900 tris with detail, about 2800 without. Hi detail shows only when the camera is close.
