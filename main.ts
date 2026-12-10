F=require('fs'),{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,i=F.readdirSync(I)[0],t=F.readFileSync(I+'/'+i,'utf8').replace(/.*\n/,'')
F.writeFileSync(O+'/'+i.slice(0,-2)+'out',t.replace(/(.)\1*/g,m=>m.length+m[0]))
