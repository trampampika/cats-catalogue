const fs = require('fs');
const path = require('path');

const typeRegex = /^\s*(export\s+)?(interface|type|enum)\s+/;

function walkDir(dir, callback) {
    if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        if (f === 'node_modules' || f === 'dist' || f === 'build' || f === 'types-dump') return;
        if (isDirectory) {
            walkDir(dirPath, callback);
        } else if (f.endsWith('.ts') || f.endsWith('.tsx')) {
            callback(path.join(dir, f));
        }
    });
}

let output = '';
let filesProcessed = 0;

walkDir('./src', (filePath) => {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    let inTypeBlock = false;
    let braceCount = 0;
    let currentBlock = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        if (!inTypeBlock && typeRegex.test(line)) {
            inTypeBlock = true;
            currentBlock.push(`\n// ====== ${filePath} ======`);
        }

        if (inTypeBlock) {
            currentBlock.push(line);
            braceCount += (line.match(/{/g) || []).length;
            braceCount -= (line.match(/}/g) || []).length;
            
            if ((braceCount <= 0 && currentBlock.some(l => l.includes('{'))) || 
                (!line.includes('{') && typeRegex.test(line) && line.trim().endsWith(';'))) {
                output += currentBlock.join('\n') + '\n';
                inTypeBlock = false;
                braceCount = 0;
                currentBlock = [];
                filesProcessed++;
            }
        }
    }
});

fs.writeFileSync('all-project-types.txt', output, 'utf8');
console.log(`✅ Готово! Обработано файлов с типами: ${filesProcessed}`);
console.log(`📄 Результат сохранен в: all-project-types.txt`);
