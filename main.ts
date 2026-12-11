import { mkdirSync, writeFileSync } from 'node:fs';

const recipe = `Brown Butter Honey Donuts (makes 12)
Dough: 500g bread flour, 60g sugar, 7g instant yeast, 5g salt, 240ml warm milk (40C), 2 eggs, 60g soft butter, 1 tsp vanilla.
Glaze: 120g butter, 200g powdered sugar, 3 tbsp honey, 2 tbsp milk, pinch of salt.
1. Whisk flour, sugar, yeast, salt. Add milk, eggs, vanilla; knead 5 min. Work in butter; knead 5 more min until smooth and elastic.
2. Cover, rise 1 hour until doubled. Roll to 1.5cm thick, cut 8cm rings with 3cm holes. Rest on floured tray 30 min.
3. Heat oil to 175C. Fry 3-4 at a time, 60-75 seconds per side, until deep golden. Drain on a rack 5 min.
4. Brown the glaze butter 3 min until nutty; whisk in sugar, honey, milk, salt until glossy.
5. Dip warm donuts face-down in glaze, let set 10 min. Eat within hours: crisp shell, pillowy middle, toffee-honey finish.`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', recipe);
