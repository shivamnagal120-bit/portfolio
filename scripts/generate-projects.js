
import fs from 'fs';
import path from 'path';

const assetsDir = 'public/assets';
const categories = fs.readdirSync(assetsDir).filter(f => fs.statSync(path.join(assetsDir, f)).isDirectory());

const projects = [];
let id = 1;

categories.forEach(category => {
    const categoryPath = path.join(assetsDir, category);
    
    function walkSync(currentPath, currentCategory) {
        const files = fs.readdirSync(currentPath);
        files.forEach(file => {
            const filePath = path.join(currentPath, file);
            if (fs.statSync(filePath).isDirectory()) {
                walkSync(filePath, currentCategory);
            } else {
                const ext = path.extname(file).toLowerCase();
                if (['.png', '.jpg', '.jpeg', '.svg', '.webp', '.pdf'].includes(ext)) {
                    // Normalize the path for public folder usage
                    const publicPath = filePath.replace(/^public/, '');
                    projects.push({
                        id: id++,
                        title: file.replace(ext, '').replace(/_/g, ' ').replace(/-/g, ' '),
                        category: currentCategory,
                        image: publicPath,
                        type: ext === '.pdf' ? 'pdf' : 'image'
                    });
                }
            }
        });
    }
    
    walkSync(categoryPath, category);
});

fs.writeFileSync('src/data/projects.js', `export const projects = ${JSON.stringify(projects, null, 2)};`);
console.log(`Generated ${projects.length} projects in src/data/projects.js`);
