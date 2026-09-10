const fs = require('fs');
let seeder = fs.readFileSync('quickbite-backend/src/main/java/com/abhishek/quickbite_backend/config/DataSeeder.java', 'utf8');
const replacement = fs.readFileSync('DataSeederGen.txt', 'utf8');

const regex = /jdbcTemplate\.execute\("INSERT INTO menu_items[\s\S]*?(?=\s*\/\/ Fix sequence)/;
seeder = seeder.replace(regex, replacement + '\n');
fs.writeFileSync('quickbite-backend/src/main/java/com/abhishek/quickbite_backend/config/DataSeeder.java', seeder);
console.log("Updated DataSeeder!");
