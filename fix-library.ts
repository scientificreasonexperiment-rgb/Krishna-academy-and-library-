import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'src/pages/Library.tsx');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/>₹999</g, '>₹500<');
content = content.replace(/"Monthly Pass"/g, '"Single Shift Pass"');
content = content.replace(/"Perfect for short-term preparation"/g, '"Day or night shift preparation"');

content = content.replace(/>₹2,499</g, '>₹700<');
content = content.replace(/>\/3 months</g, '>/month<');
content = content.replace(/"Quarterly Pass"/g, '"Day & Night Pass"');
content = content.replace(/"Ideal for board \& comp. exams"/g, '"Full 24-hours access"');

content = content.replace(/>₹8,999</g, '>₹2,000<');
content = content.replace(/>\/year</g, '>/3 months<');
content = content.replace(/"Annual Pass"/g, '"Quarterly Pass"');

fs.writeFileSync(filePath, content);
console.log('Fixed Library.tsx');
