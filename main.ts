f=require('fs')
f.readdirSync('/input').map(x=>f.writeFileSync('/output/'+x.slice(0,-2)+'out',f.readFileSync('/input/'+x,'utf8').replace(/.*\n/,'').replace(/(\w)\1*/g,m=>m.length+m[0])))
