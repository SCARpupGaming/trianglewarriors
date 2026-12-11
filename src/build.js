// Builds ../index.html from template.html, embedding the Kenney Tiny Dungeon sheet.
const fs=require('fs'),p=require('path'),d=__dirname;
let t=fs.readFileSync(p.join(d,'template.html'),'utf8');
const sheet="'data:image/png;base64,"+fs.readFileSync(p.join(d,'tilemap_packed.png')).toString('base64')+"'";
if(!t.includes('/*SHEET*/'))throw new Error('marker missing');
t=t.replace('/*SHEET*/',()=>sheet);
fs.writeFileSync(p.join(d,'..','index.html'),t);console.log('built',t.length);
