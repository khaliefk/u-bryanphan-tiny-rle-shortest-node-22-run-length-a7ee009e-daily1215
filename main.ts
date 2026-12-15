import{readdirSync as r,readFileSync as f,writeFileSync as w}from'fs'
let n=r('/input')[0],a=(''+f('/input/'+n)).split('\n'),o=[]
for(let i=1;a[i];i++){let s=a[i],e='',k=1
for(let j=1;j<=s.length;j++)s[j]==s[j-1]?k++:(e+=k+s[j-1],k=1)
o.push(e)}
w('/output/'+n.slice(0,-2)+'out',o.join('\n'))
