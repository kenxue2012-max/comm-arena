
const fs=require('fs'),p=require('path');
const ROOT=p.resolve(__dirname,'../..');
const html=fs.readFileSync(p.join(ROOT,'dist','index.html'),'utf-8');
const css=fs.readFileSync(p.join(ROOT,'dist','style.css'),'utf-8');
const bg=fs.readFileSync(p.join(ROOT,'dist','assets','bg.jpg')).toString('base64');
let s=html.replace('<link rel="stylesheet" href="./style.css">','<style>\n'+css+'\n</style>');
s=s.replace('./assets/bg.jpg','data:image/jpeg;base64,'+bg);
if(s.includes('./assets/'))throw new Error('external refs remain');
fs.writeFileSync(p.join(__dirname,'game.html'),s);
console.log('game.html:',(Buffer.byteLength(s)/1024).toFixed(1),'KB');
