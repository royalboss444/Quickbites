const fs = require('fs');
let code = fs.readFileSync('src/data/restaurants.jsx', 'utf8');
code = code.replace(/export\s+default\s+restaurants;/g, '');
code += '\nmodule.exports = restaurants;';
fs.writeFileSync('restaurants_temp.cjs', code);

const data = require('./restaurants_temp.cjs');

let resultLines = [];
data.forEach(r => {
  r.menu.forEach(m => {
    // Escape single quotes for SQL
    const name = m.name.replace(/'/g, "''");
    const desc = m.description.replace(/'/g, "''");
    const cat = (m.category || '').replace(/'/g, "''");
    const img = (m.image || '').replace(/'/g, "''");
    
    resultLines.push(`"(${m.id}, ${r.id}, '${name}', ${m.price}, '${desc}', '${cat}', ${m.veg}, '${img}', ${m.bestseller || false})"`);
  });
});

const sql = `jdbcTemplate.execute("INSERT INTO menu_items (id, restaurant_id, name, price, description, category, is_veg, image, bestseller) VALUES " +\n` + resultLines.join(' + ", " +\n') + `);`;

fs.writeFileSync('DataSeederGen.txt', sql);
console.log("Done! Wrote DataSeederGen.txt");
