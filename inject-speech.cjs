// inject-speech.cjs — run after "npx cap add android", before "npx cap sync android"
const fs   = require('fs');
const path = require('path');

const base = path.join(__dirname, 'android');
if(!fs.existsSync(base)){ console.error('❌ Run "npx cap add android" first!'); process.exit(1); }

function findFile(dir,name){
  if(!fs.existsSync(dir)) return null;
  for(const f of fs.readdirSync(dir,{withFileTypes:true})){
    if(f.isDirectory()){ const r=findFile(path.join(dir,f.name),name); if(r) return r; }
    else if(f.name===name) return path.join(dir,f.name);
  }
  return null;
}

const mainPath = findFile(path.join(base,'app','src','main','java'),'MainActivity.java');
if(!mainPath){ console.error('❌ MainActivity.java not found'); process.exit(1); }
console.log('📄 MainActivity:', mainPath);

const manifestPath = path.join(base,'app','src','main','AndroidManifest.xml');
let manifest = fs.readFileSync(manifestPath,'utf8');
const perms = [
  '    <uses-permission android:name="android.permission.RECORD_AUDIO" />',
  '    <uses-permission android:name="android.permission.INTERNET" />',
  '    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />',
];
let changed=false;
perms.forEach(p=>{
  if(!manifest.includes(p.trim())){
    manifest=manifest.replace('<application', p+'\n    <application');
    console.log('✅ Added:', p.trim());
    changed=true;
  }
});
if(!manifest.includes('android:hardwareAccelerated="true"')){
  manifest=manifest.replace('android:exported="true">','android:exported="true"\n            android:hardwareAccelerated="true">');
  changed=true;
}
if(changed) fs.writeFileSync(manifestPath,manifest);
console.log('✅ AndroidManifest patched\n');
console.log('Now run:');
console.log('  npx cap sync android');
console.log('  npx cap open android');
