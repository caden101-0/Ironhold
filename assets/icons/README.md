# Icons

One picture per file. To change the art, replace the file and keep the same name
(`.svg` or `.png`, any size, square works best). If a file is missing the game
falls back to its built-in placeholder.

- `units/` - one per unit: marine, rocket, sniper, hero, hog, tank, rtruck, hunter, heavy, mortar, heli, gunship, bomber
- `upgrades/` - armor, weapons, speed (shown for infantry, vehicle and air upgrades), targeting
- `misc/` - tech (base upgrade), supply (supply pad), reinforce, veteran

The mapping from game item to file is `iconFile()` in `js/09-controller.js`.
- `buildings/` - base, reactor, barracks, depot, airpad (supply pad uses `misc/supply`)
