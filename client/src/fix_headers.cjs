const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/navin/Videos/v/resume-ai-builder/client/src/components/FormSections';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf-8');

  // Replace standard labels
  content = content.replace(
    /className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400"/g,
    'className="block text-luxury text-[10px] mb-2"'
  );
  content = content.replace(
    /className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400 flex items-center gap-1"/g,
    'className="block text-luxury text-[10px] mb-2 flex items-center gap-1"'
  );
  content = content.replace(
    /className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400"/g,
    'className="block text-luxury text-[10px] mb-2"'
  );
  
  // Replace standard accordion headers (the spans inside the card buttons)
  content = content.replace(
    /<span className="text-sm font-medium truncate">/g,
    '<span className="text-luxury text-[11px] truncate tracking-wider">'
  );

  /* DescriptionWithBullets inside */
  content = content.replace(
    /className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-\[11px\] font-semibold transition-all"/g,
    'className="flex items-center text-luxury gap-1.5 px-3 py-1.5 rounded-md text-[10px] transition-all"'
  );

  // Replace "Add" buttons secondary
  content = content.replace(
    /className="btn-secondary text-xs py-1.5 flex items-center gap-1"/g,
    'className="btn-secondary text-luxury text-[10px] py-1.5 flex items-center gap-1"'
  );
  
  // Personal Info inline style fixes
  if (file === 'PersonalInfo.jsx') {
    content = content.replace(
      /<label style={{[^}]+}}>{label}<\/label>/g,
      '<label className="block text-luxury text-[10px] mb-2" style={{ color: focused ? "#818cf8" : "rgba(255,255,255,0.6)", transition: "color 150ms" }}>{label}</label>'
    );
    content = content.replace(
      /<label style={{[^}]+}}>Professional Summary<\/label>/g,
      '<label className="block text-luxury text-[10px] mb-2" style={{ color: summaryFocused ? "#818cf8" : "rgba(255,255,255,0.6)", transition: "color 150ms" }}>Professional Summary</label>'
    );
  }

  fs.writeFileSync(filePath, content, 'utf-8');
});

console.log('Successfully swept all JSX files for legacy labels.');
