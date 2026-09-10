const fs = require('fs');
let code = fs.readFileSync('src/data/restaurants.jsx', 'utf8');

// Strip the export statement
code = code.replace(/export\s+\{\s*restaurants.*?\}[\s\S]*/g, '');
code = code.replace(/export\s+default\s+restaurants;/g, '');

const script = code + `
let resultLines = [];
restaurants.forEach(r => {
  if (r.menu) {
    r.menu.forEach(m => {
      const name = m.name ? m.name.replace(/'/g, "''") : "";
      const desc = m.description ? m.description.replace(/'/g, "''") : "";
      const cat = m.category ? m.category.replace(/'/g, "''") : "";
      const img = m.image ? m.image.replace(/'/g, "''") : "";
      const veg = m.veg ? true : false;
      const best = m.bestseller ? true : false;
      resultLines.push("\\"(" + m.id + ", " + r.id + ", '" + name + "', " + m.price + ", '" + desc + "', '" + cat + "', " + veg + ", '" + img + "', " + best + ")\\"");
    });
  }
});
const sql = 'jdbcTemplate.execute("INSERT INTO menu_items (id, restaurant_id, name, price, description, category, is_veg, image, bestseller) VALUES " +\\n' + resultLines.join(' + ", " +\\n') + ');';
fs.writeFileSync('DataSeederGen.txt', sql);
console.log("Success");
`;

eval(script);
