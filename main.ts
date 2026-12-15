const{readdirSync:D,readFileSync:R,writeFileSync:W}=require('fs')
for(const f of D('/input'))W('/output/'+f.replace(/in$/,'out'),R('/input/'+f,'utf8').replace(/.*\n/,'').replace(/(\w)\1*/g,m=>m.length+m[0]))
