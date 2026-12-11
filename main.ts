import { mkdirSync, writeFileSync } from 'node:fs';

// Brown butter honey donuts: a soft yeasted ring with a nutty, glossy glaze.
// The two things that decide the result are dough temperature and oil
// temperature, so both are called out explicitly below.
const recipe = `Brown Butter Honey Donuts (makes 12)

Dough: 500g bread flour, 60g sugar, 7g instant yeast, 5g salt,
240ml warm milk (40C, warm not hot or the yeast dies), 2 eggs,
60g soft butter, 1 tsp vanilla.
Glaze: 120g butter, 200g powdered sugar, 3 tbsp honey,
2 tbsp milk, pinch of salt.

1. Whisk flour, sugar, yeast and salt. Add milk, eggs and vanilla;
   knead 5 minutes. Work in the butter and knead 5 more minutes
   until smooth, elastic and pulling away from the bowl.
2. Cover and rise 1 hour, until doubled. Roll to 1.5cm thick and
   cut 8cm rings with 3cm holes. Rest on a floured tray 30 minutes.
3. Heat oil to 175C and hold it there: cooler oil makes greasy
   donuts, hotter oil browns them before the middle cooks.
   Fry 3-4 at a time, 60-75 seconds per side, until deep golden.
   Drain on a rack 5 minutes.
4. Brown the glaze butter about 3 minutes, swirling, until the
   milk solids turn amber and smell nutty. Off the heat, whisk in
   sugar, honey, milk and salt until glossy and pourable.
5. Dip warm donuts face-down in the glaze, lift, let the excess
   drip, and set 10 minutes. Eat within hours: crisp shell,
   pillowy middle, toffee-honey finish.

Troubleshooting: dense donuts mean the dough was under-proofed or
the milk was too hot; a pale, oily crust means the oil was too cool.`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', recipe);
