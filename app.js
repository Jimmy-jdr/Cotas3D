var db=Object.create;var tg=Object.defineProperty;var hb=Object.getOwnPropertyDescriptor;var fb=Object.getOwnPropertyNames;var pb=Object.getPrototypeOf,mb=Object.prototype.hasOwnProperty;var ma=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var gb=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of fb(e))!mb.call(n,a)&&a!==t&&tg(n,a,{get:()=>e[a],enumerable:!(i=hb(e,a))||i.enumerable});return n};var xb=(n,e,t)=>(t=n!=null?db(pb(n)):{},gb(e||!n||!n.__esModule?tg(t,"default",{value:n,enumerable:!0}):t,n));var Cf=ma((i3,sx)=>{sx.exports={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8}});var cx=ma((a3,lx)=>{var hS=Cf();function ox(n){this.mode=hS.MODE_8BIT_BYTE,this.data=n}ox.prototype={getLength:function(){return this.data.length},write:function(n){for(var e=0;e<this.data.length;e++)n.put(this.data.charCodeAt(e),8)}};lx.exports=ox});var Rf=ma((r3,ux)=>{var ea={glog:function(n){if(n<1)throw new Error("glog("+n+")");return ea.LOG_TABLE[n]},gexp:function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return ea.EXP_TABLE[n]},EXP_TABLE:new Array(256),LOG_TABLE:new Array(256)};for(pn=0;pn<8;pn++)ea.EXP_TABLE[pn]=1<<pn;var pn;for(pn=8;pn<256;pn++)ea.EXP_TABLE[pn]=ea.EXP_TABLE[pn-4]^ea.EXP_TABLE[pn-5]^ea.EXP_TABLE[pn-6]^ea.EXP_TABLE[pn-8];var pn;for(pn=0;pn<255;pn++)ea.LOG_TABLE[ea.EXP_TABLE[pn]]=pn;var pn;ux.exports=ea});var If=ma((s3,dx)=>{var os=Rf();function ru(n,e){if(n.length===void 0)throw new Error(n.length+"/"+e);for(var t=0;t<n.length&&n[t]===0;)t++;this.num=new Array(n.length-t+e);for(var i=0;i<n.length-t;i++)this.num[i]=n[i+t]}ru.prototype={get:function(n){return this.num[n]},getLength:function(){return this.num.length},multiply:function(n){for(var e=new Array(this.getLength()+n.getLength()-1),t=0;t<this.getLength();t++)for(var i=0;i<n.getLength();i++)e[t+i]^=os.gexp(os.glog(this.get(t))+os.glog(n.get(i)));return new ru(e,0)},mod:function(n){if(this.getLength()-n.getLength()<0)return this;for(var e=os.glog(this.get(0))-os.glog(n.get(0)),t=new Array(this.getLength()),i=0;i<this.getLength();i++)t[i]=this.get(i);for(var a=0;a<n.getLength();a++)t[a]^=os.gexp(os.glog(n.get(a))+e);return new ru(t,0).mod(n)}};dx.exports=ru});var fx=ma((o3,hx)=>{hx.exports={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7}});var gx=ma((l3,mx)=>{var Fi=Cf(),px=If(),fS=Rf(),mr=fx(),Pn={PATTERN_POSITION_TABLE:[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],G15:1335,G18:7973,G15_MASK:21522,getBCHTypeInfo:function(n){for(var e=n<<10;Pn.getBCHDigit(e)-Pn.getBCHDigit(Pn.G15)>=0;)e^=Pn.G15<<Pn.getBCHDigit(e)-Pn.getBCHDigit(Pn.G15);return(n<<10|e)^Pn.G15_MASK},getBCHTypeNumber:function(n){for(var e=n<<12;Pn.getBCHDigit(e)-Pn.getBCHDigit(Pn.G18)>=0;)e^=Pn.G18<<Pn.getBCHDigit(e)-Pn.getBCHDigit(Pn.G18);return n<<12|e},getBCHDigit:function(n){for(var e=0;n!==0;)e++,n>>>=1;return e},getPatternPosition:function(n){return Pn.PATTERN_POSITION_TABLE[n-1]},getMask:function(n,e,t){switch(n){case mr.PATTERN000:return(e+t)%2===0;case mr.PATTERN001:return e%2===0;case mr.PATTERN010:return t%3===0;case mr.PATTERN011:return(e+t)%3===0;case mr.PATTERN100:return(Math.floor(e/2)+Math.floor(t/3))%2===0;case mr.PATTERN101:return e*t%2+e*t%3===0;case mr.PATTERN110:return(e*t%2+e*t%3)%2===0;case mr.PATTERN111:return(e*t%3+(e+t)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}},getErrorCorrectPolynomial:function(n){for(var e=new px([1],0),t=0;t<n;t++)e=e.multiply(new px([1,fS.gexp(t)],0));return e},getLengthInBits:function(n,e){if(1<=e&&e<10)switch(n){case Fi.MODE_NUMBER:return 10;case Fi.MODE_ALPHA_NUM:return 9;case Fi.MODE_8BIT_BYTE:return 8;case Fi.MODE_KANJI:return 8;default:throw new Error("mode:"+n)}else if(e<27)switch(n){case Fi.MODE_NUMBER:return 12;case Fi.MODE_ALPHA_NUM:return 11;case Fi.MODE_8BIT_BYTE:return 16;case Fi.MODE_KANJI:return 10;default:throw new Error("mode:"+n)}else if(e<41)switch(n){case Fi.MODE_NUMBER:return 14;case Fi.MODE_ALPHA_NUM:return 13;case Fi.MODE_8BIT_BYTE:return 16;case Fi.MODE_KANJI:return 12;default:throw new Error("mode:"+n)}else throw new Error("type:"+e)},getLostPoint:function(n){var e=n.getModuleCount(),t=0,i=0,a=0;for(i=0;i<e;i++)for(a=0;a<e;a++){for(var r=0,s=n.isDark(i,a),o=-1;o<=1;o++)if(!(i+o<0||e<=i+o))for(var l=-1;l<=1;l++)a+l<0||e<=a+l||o===0&&l===0||s===n.isDark(i+o,a+l)&&r++;r>5&&(t+=3+r-5)}for(i=0;i<e-1;i++)for(a=0;a<e-1;a++){var c=0;n.isDark(i,a)&&c++,n.isDark(i+1,a)&&c++,n.isDark(i,a+1)&&c++,n.isDark(i+1,a+1)&&c++,(c===0||c===4)&&(t+=3)}for(i=0;i<e;i++)for(a=0;a<e-6;a++)n.isDark(i,a)&&!n.isDark(i,a+1)&&n.isDark(i,a+2)&&n.isDark(i,a+3)&&n.isDark(i,a+4)&&!n.isDark(i,a+5)&&n.isDark(i,a+6)&&(t+=40);for(a=0;a<e;a++)for(i=0;i<e-6;i++)n.isDark(i,a)&&!n.isDark(i+1,a)&&n.isDark(i+2,a)&&n.isDark(i+3,a)&&n.isDark(i+4,a)&&!n.isDark(i+5,a)&&n.isDark(i+6,a)&&(t+=40);var u=0;for(a=0;a<e;a++)for(i=0;i<e;i++)n.isDark(i,a)&&u++;var d=Math.abs(100*u/e/e-50)/5;return t+=d*10,t}};mx.exports=Pn});var yx=ma((c3,xx)=>{xx.exports={L:1,M:0,Q:3,H:2}});var _x=ma((u3,vx)=>{var su=yx();function va(n,e){this.totalCount=n,this.dataCount=e}va.RS_BLOCK_TABLE=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]];va.getRSBlocks=function(n,e){var t=va.getRsBlockTable(n,e);if(t===void 0)throw new Error("bad rs block @ typeNumber:"+n+"/errorCorrectLevel:"+e);for(var i=t.length/3,a=[],r=0;r<i;r++)for(var s=t[r*3+0],o=t[r*3+1],l=t[r*3+2],c=0;c<s;c++)a.push(new va(o,l));return a};va.getRsBlockTable=function(n,e){switch(e){case su.L:return va.RS_BLOCK_TABLE[(n-1)*4+0];case su.M:return va.RS_BLOCK_TABLE[(n-1)*4+1];case su.Q:return va.RS_BLOCK_TABLE[(n-1)*4+2];case su.H:return va.RS_BLOCK_TABLE[(n-1)*4+3];default:return}};vx.exports=va});var Mx=ma((d3,Sx)=>{function bx(){this.buffer=[],this.length=0}bx.prototype={get:function(n){var e=Math.floor(n/8);return(this.buffer[e]>>>7-n%8&1)==1},put:function(n,e){for(var t=0;t<e;t++)this.putBit((n>>>e-t-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(n){var e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),n&&(this.buffer[e]|=128>>>this.length%8),this.length++}};Sx.exports=bx});var wx=ma((h3,Tx)=>{var pS=cx(),gr=gx(),mS=If(),Ax=_x(),Ex=Mx();function _a(n,e){this.typeNumber=n,this.errorCorrectLevel=e,this.modules=null,this.moduleCount=0,this.dataCache=null,this.dataList=[]}_a.prototype={addData:function(n){var e=new pS(n);this.dataList.push(e),this.dataCache=null},isDark:function(n,e){if(n<0||this.moduleCount<=n||e<0||this.moduleCount<=e)throw new Error(n+","+e);return this.modules[n][e]},getModuleCount:function(){return this.moduleCount},make:function(){if(this.typeNumber<1){var n=1;for(n=1;n<40;n++){for(var e=Ax.getRSBlocks(n,this.errorCorrectLevel),t=new Ex,i=0,a=0;a<e.length;a++)i+=e[a].dataCount;for(var r=0;r<this.dataList.length;r++){var s=this.dataList[r];t.put(s.mode,4),t.put(s.getLength(),gr.getLengthInBits(s.mode,n)),s.write(t)}if(t.getLengthInBits()<=i*8)break}this.typeNumber=n}this.makeImpl(!1,this.getBestMaskPattern())},makeImpl:function(n,e){this.moduleCount=this.typeNumber*4+17,this.modules=new Array(this.moduleCount);for(var t=0;t<this.moduleCount;t++){this.modules[t]=new Array(this.moduleCount);for(var i=0;i<this.moduleCount;i++)this.modules[t][i]=null}this.setupPositionProbePattern(0,0),this.setupPositionProbePattern(this.moduleCount-7,0),this.setupPositionProbePattern(0,this.moduleCount-7),this.setupPositionAdjustPattern(),this.setupTimingPattern(),this.setupTypeInfo(n,e),this.typeNumber>=7&&this.setupTypeNumber(n),this.dataCache===null&&(this.dataCache=_a.createData(this.typeNumber,this.errorCorrectLevel,this.dataList)),this.mapData(this.dataCache,e)},setupPositionProbePattern:function(n,e){for(var t=-1;t<=7;t++)if(!(n+t<=-1||this.moduleCount<=n+t))for(var i=-1;i<=7;i++)e+i<=-1||this.moduleCount<=e+i||(0<=t&&t<=6&&(i===0||i===6)||0<=i&&i<=6&&(t===0||t===6)||2<=t&&t<=4&&2<=i&&i<=4?this.modules[n+t][e+i]=!0:this.modules[n+t][e+i]=!1)},getBestMaskPattern:function(){for(var n=0,e=0,t=0;t<8;t++){this.makeImpl(!0,t);var i=gr.getLostPoint(this);(t===0||n>i)&&(n=i,e=t)}return e},createMovieClip:function(n,e,t){var i=n.createEmptyMovieClip(e,t),a=1;this.make();for(var r=0;r<this.modules.length;r++)for(var s=r*a,o=0;o<this.modules[r].length;o++){var l=o*a,c=this.modules[r][o];c&&(i.beginFill(0,100),i.moveTo(l,s),i.lineTo(l+a,s),i.lineTo(l+a,s+a),i.lineTo(l,s+a),i.endFill())}return i},setupTimingPattern:function(){for(var n=8;n<this.moduleCount-8;n++)this.modules[n][6]===null&&(this.modules[n][6]=n%2===0);for(var e=8;e<this.moduleCount-8;e++)this.modules[6][e]===null&&(this.modules[6][e]=e%2===0)},setupPositionAdjustPattern:function(){for(var n=gr.getPatternPosition(this.typeNumber),e=0;e<n.length;e++)for(var t=0;t<n.length;t++){var i=n[e],a=n[t];if(this.modules[i][a]===null)for(var r=-2;r<=2;r++)for(var s=-2;s<=2;s++)Math.abs(r)===2||Math.abs(s)===2||r===0&&s===0?this.modules[i+r][a+s]=!0:this.modules[i+r][a+s]=!1}},setupTypeNumber:function(n){for(var e=gr.getBCHTypeNumber(this.typeNumber),t,i=0;i<18;i++)t=!n&&(e>>i&1)===1,this.modules[Math.floor(i/3)][i%3+this.moduleCount-8-3]=t;for(var a=0;a<18;a++)t=!n&&(e>>a&1)===1,this.modules[a%3+this.moduleCount-8-3][Math.floor(a/3)]=t},setupTypeInfo:function(n,e){for(var t=this.errorCorrectLevel<<3|e,i=gr.getBCHTypeInfo(t),a,r=0;r<15;r++)a=!n&&(i>>r&1)===1,r<6?this.modules[r][8]=a:r<8?this.modules[r+1][8]=a:this.modules[this.moduleCount-15+r][8]=a;for(var s=0;s<15;s++)a=!n&&(i>>s&1)===1,s<8?this.modules[8][this.moduleCount-s-1]=a:s<9?this.modules[8][15-s-1+1]=a:this.modules[8][15-s-1]=a;this.modules[this.moduleCount-8][8]=!n},mapData:function(n,e){for(var t=-1,i=this.moduleCount-1,a=7,r=0,s=this.moduleCount-1;s>0;s-=2)for(s===6&&s--;;){for(var o=0;o<2;o++)if(this.modules[i][s-o]===null){var l=!1;r<n.length&&(l=(n[r]>>>a&1)===1);var c=gr.getMask(e,i,s-o);c&&(l=!l),this.modules[i][s-o]=l,a--,a===-1&&(r++,a=7)}if(i+=t,i<0||this.moduleCount<=i){i-=t,t=-t;break}}}};_a.PAD0=236;_a.PAD1=17;_a.createData=function(n,e,t){for(var i=Ax.getRSBlocks(n,e),a=new Ex,r=0;r<t.length;r++){var s=t[r];a.put(s.mode,4),a.put(s.getLength(),gr.getLengthInBits(s.mode,n)),s.write(a)}for(var o=0,l=0;l<i.length;l++)o+=i[l].dataCount;if(a.getLengthInBits()>o*8)throw new Error("code length overflow. ("+a.getLengthInBits()+">"+o*8+")");for(a.getLengthInBits()+4<=o*8&&a.put(0,4);a.getLengthInBits()%8!==0;)a.putBit(!1);for(;!(a.getLengthInBits()>=o*8||(a.put(_a.PAD0,8),a.getLengthInBits()>=o*8));)a.put(_a.PAD1,8);return _a.createBytes(a,i)};_a.createBytes=function(n,e){for(var t=0,i=0,a=0,r=new Array(e.length),s=new Array(e.length),o=0;o<e.length;o++){var l=e[o].dataCount,c=e[o].totalCount-l;i=Math.max(i,l),a=Math.max(a,c),r[o]=new Array(l);for(var u=0;u<r[o].length;u++)r[o][u]=255&n.buffer[u+t];t+=l;var d=gr.getErrorCorrectPolynomial(c),p=new mS(r[o],d.getLength()-1),f=p.mod(d);s[o]=new Array(d.getLength()-1);for(var m=0;m<s[o].length;m++){var x=m+f.getLength()-s[o].length;s[o][m]=x>=0?f.get(x):0}}for(var h=0,g=0;g<e.length;g++)h+=e[g].totalCount;for(var y=new Array(h),S=0,_=0;_<i;_++)for(var M=0;M<e.length;M++)_<r[M].length&&(y[S++]=r[M][_]);for(var C=0;C<a;C++)for(var v=0;v<e.length;v++)C<s[v].length&&(y[S++]=s[v][C]);return y};Tx.exports=_a});import{iniciarActualizacion as JC,iniciarConexion as KC}from"./js/taller-local.js";var yb=new Intl.NumberFormat("es-ES",{maximumFractionDigits:6,useGrouping:!1}),le=n=>Number.isFinite(n)?yb.format(n):"sin valor";function Ke(n,e){let t=new Error(e);throw t.campos=n.split(" "),t}var xt=(n,e)=>({...n,antes:n.max,max:e}),Wt=1e3;var ng={0:[1303,135,-29,1167,1520],1:[1303,225,0,1114,1493],2:[1303,150,0,1098,1520],3:[1303,156,-29,1139,1520],4:[1303,100,0,1188,1493],5:[1303,158,-29,1124,1493],6:[1303,143,-29,1174,1520],7:[1303,168,0,1128,1493],8:[1303,139,-29,1163,1520],9:[1303,129,-29,1159,1520]," ":[651],"-":[739,100,479,639,643],".":[651,219,0,430,254],A:[1401,16,0,1384,1493],B:[1405,201,0,1260,1493],C:[1430,115,-29,1319,1520],D:[1577,201,0,1456,1493],E:[1294,201,0,1163,1493],F:[1178,201,0,1059,1493],G:[1587,115,-29,1419,1520],H:[1540,201,0,1339,1493],I:[604,201,0,403,1493],J:[604,-106,-410,403,1493],K:[1343,201,0,1386,1493],L:[1141,201,0,1130,1493],M:[1767,201,0,1567,1493],N:[1532,201,0,1331,1493],O:[1612,115,-29,1497,1520],P:[1235,201,0,1165,1493],Q:[1612,115,-264,1497,1520],R:[1423,201,0,1364,1493],S:[1300,135,-29,1186,1520],T:[1251,-6,0,1257,1493],U:[1499,178,-29,1321,1493],V:[1401,16,0,1384,1493],W:[2025,68,0,1958,1493],X:[1403,61,0,1339,1493],Y:[1251,-4,0,1255,1493],Z:[1403,92,0,1311,1493],a:[1255,123,-29,1069,1147],b:[1300,186,-29,1188,1556],c:[1126,113,-29,999,1147],d:[1300,113,-29,1114,1556],e:[1260,113,-29,1151,1147],f:[721,47,0,760,1556],g:[1300,113,-426,1114,1147],h:[1298,186,0,1124,1556],i:[569,193,0,377,1556],j:[569,-37,-426,377,1556],k:[1186,186,0,1180,1556],l:[569,193,0,377,1556],m:[1995,186,0,1821,1147],n:[1298,186,0,1124,1147],o:[1253,113,-29,1141,1147],p:[1300,186,-426,1188,1147],q:[1300,113,-426,1114,1147],r:[842,186,0,842,1147],s:[1067,111,-29,967,1147],t:[803,55,0,754,1438],u:[1298,174,-29,1112,1147],v:[1212,61,0,1151,1120],w:[1675,86,0,1589,1120],x:[1212,59,0,1145,1120],y:[1212,61,-426,1151,1120],z:[1075,88,0,987,1120],\u00C1:[1401,16,0,1384,1899],\u00C9:[1294,201,0,1163,1899],\u00CD:[604,162,0,543,1899],\u00D1:[1532,201,0,1331,1886],\u00D3:[1612,115,-29,1497,1899],\u00DA:[1499,178,-29,1321,1899],\u00DC:[1499,178,-29,1321,1870],\u00E1:[1255,123,-29,1069,1638],\u00E9:[1260,113,-29,1151,1638],\u00ED:[569,144,0,623,1638],\u00F1:[1298,186,0,1124,1591],\u00F3:[1253,113,-29,1141,1638],\u00FA:[1298,174,-29,1112,1638],\u00FC:[1298,174,-29,1112,1552]};function Os(n,e){let t=0,i=1/0,a=1/0,r=-1/0,s=-1/0;for(let l of n){let[c,u,d,p,f]=ng[l]||[0];u!==void 0&&(i=Math.min(i,t+u),a=Math.min(a,d),r=Math.max(r,t+p),s=Math.max(s,f)),t+=c}if(i===1/0)return{w:0,l:0,cx:0,cy:0};let o=e/2048;return{w:(r-i)*o,l:(s-a)*o,cx:(i+r)/2*o,cy:(a+s)/2*o}}var vb={0:[612612.08,651.5,-69.96,1560.96],1:[476928],2:[565043.66],3:[580890.65],4:[518899.36,519,-40.96,1533.96],5:[604592.6],6:[613279.71,676,-69.96,1560.96],7:[440757],8:[669727.72,651.5,-69.96,1560.96],9:[611979.62,627,-69.96,1560.96]," ":[0],"-":[88396],".":[53594],A:[574815.91,700.5,-40.96,1533.96],B:[751562.82,712,-40.96,1533.96],C:[574210.24],D:[739112.42,823,-40.96,1533.96],E:[677796],F:[513746],G:[757369.9],H:[727952],I:[301586],J:[414058.35],K:[688893.5],L:[425176],M:[977835],N:[860252],O:[718007.49,806,-69.96,1560.96],P:[557586.63,677.5,-40.96,1533.96],Q:[780162.5,806,-304.96,1560.96],R:[692416.95,677.5,-40.96,1533.96],S:[647860.18],T:[483279],U:[675089.44],V:[596971],W:[10611835e-1],X:[618713],Y:[462700],Z:[682092],a:[476056.95,596,-69.96,1187.96],b:[598723.95,684,-69.96,1596.96],c:[383705.32],d:[596594.75,616.5,-69.96,1596.96],e:[475138.39,639,-69.96,1187.96],f:[394336.59],g:[637494.93,616.5,-466.96,1187.96],h:[571921.21],i:[248952],j:[347266.97],k:[552545],l:[286304],m:[771490.53],n:[491261.21],o:[473197.45,626.5,-69.96,1187.96],p:[596873.95,684,-466.96,1187.96],q:[594754.75,616.5,-466.96,1187.96],r:[287681.98],s:[453836.82],t:[383888.52],u:[490559.21],v:[421400],w:[732337],x:[456615.5],y:[512590.77],z:[446145],\u00C1:[619431.91,700.5,-40.96,1533.96],\u00C9:[722412],\u00CD:[346202],\u00D1:[953265.21],\u00D3:[762623.49,806,-69.96,1560.96],\u00DA:[719705.44],\u00DC:[757507.44],\u00E1:[542232.95,596,-69.96,1187.96],\u00E9:[541314.39,639,-69.96,1187.96],\u00ED:[272256],\u00F1:[602879.68],\u00F3:[539373.45,626.5,-69.96,1187.96],\u00FA:[556735.21],\u00FC:[572571.21]};function Jo(n,e){let t=e/2048,i=[],a=0,r=0;for(let s of n){let[o,l,c,u]=vb[s]||[0];r+=o*t*t,l!==void 0&&i.push({x:(a+l)*t,y:(c+u)/2*t,w:e/10,l:(u-c)*t}),a+=ng[s]?.[0]??0}return{tiras:i,area:r}}var ts=8,Li=45,Ko="En una pared, m\xE1s de "+Li+"\xB0 desde la vertical dejar\xEDa el borde de arriba en el aire y el pl\xE1stico se descolgar\xEDa al imprimir.",ag=n=>Math.abs(n.reduce((e,[t,i],a)=>{let[r,s]=n[(a+1)%n.length];return e+(t*s-r*i)/2},0)),Us=n=>n.reduce((e,t)=>e+ag(t),0);function Fs(n,e,t,i,a,r=1e-9){let s=a*Math.PI/180,o=Math.cos(s),l=Math.sin(s),c=t+i,u=Math.floor((n*Math.abs(o)+e*Math.abs(l)+i)/c+r),d=.5*Math.min(t,n,e)**2,p=[],f=(m,x,h)=>m.flatMap((g,y)=>{let S=m[(y+1)%m.length],_=h*(g[0]*o-g[1]*l-x),M=h*(S[0]*o-S[1]*l-x),C=_/(_-M);return[..._>=0?[g]:[],..._*M<0?[[g[0]+(S[0]-g[0])*C,g[1]+(S[1]-g[1])*C]]:[]]});for(let m=0;m<u;m++){let x=(m-(u-1)/2)*c,h=[[-n/2,-e/2],[n/2,-e/2],[n/2,e/2],[-n/2,e/2]];h=f(h,x-t/2,1),h=h.length?f(h,x+t/2,-1):h,h=h.filter((g,y)=>{let S=h[(y+1)%h.length];return Math.hypot(g[0]-S[0],g[1]-S[1])>1e-4}),h.length>2&&ag(h)>=d&&p.push(h)}return p}function _b(n,e,t,i){let a=e.wall,r=e.gap;if(n==="termica"){let c=Math.max(e.boardW,e.sensorL)+18+2*a,u=e.fasten==="A presi\xF3n"?a+r+2.4:a+e.pilotD+3.8;return{w:e.sensorW+13,l:c-2*u}}if(e.closure!=="Tornillos")return{w:t-2*(a+r+2.2),l:i-2*(a+r+2.2)};let s=Number(e.screw.slice(1)),o=e.insert==="Inserto t\xE9rmico"?e.insertD:s*.82,l=Math.max(o/2+1.5,3);return{w:t-2*(a+1),l:i-2*(a+2*l+.6)}}function bb(n,e){let t=Os(n,1);return t.w?Math.floor(Math.min(Math.max(e.w,e.l)/t.w,Math.min(e.w,e.l)/t.l)*10+1e-6)/10:0}function Sb(n,e,t,i){let a=bb(n,t);a<ts&&Ke(i,"\xAB"+n+"\xBB no cabe calado en la tapa: la letra m\xE1s peque\xF1a que se imprime bien es de "+ts+" mm. Usa menos letras o agranda la caja."),e>a+1e-9&&Ke(i,"\xAB"+n+"\xBB de "+le(e)+" mm no cabe calado en la tapa. El tama\xF1o m\xE1ximo es "+le(a)+" mm.")}var Mb=n=>n.grille==="Texto"||n.vent==="Texto";function Qo(n,e,t,i){Mb(e)&&Sb(e.vent_text,e.ventSize,_b(n,e,t,i),"vent_text ventSize")}function rg(n,e){if(n==="termica"){let t=e.opening,i=e.sensorL-3,a=Math.max(1,Math.floor(e.sensorW/(t+2.4))),r=Math.max(1,Math.floor(i/(t+2.4)));return{tapa:e.grille==="Ranuras"?Us(ig(n,e)):e.grille==="Texto"?Jo(e.vent_text,e.ventSize).area:a*r*t*t*(e.grille==="Agujeros"?Math.PI/4:Math.sqrt(3)/2),paredes:Us(Fs(14,5,2,2,e.wallA,0))+Us(Fs(14,6,2,2,e.wallA,0))}}return{tapa:e.vent==="Texto"?Jo(e.vent_text,e.ventSize).area:e.vent==="Ranuras"?Us(ig(n,e,e.width)):0}}var ig=(n,e,t)=>n==="termica"?Fs(e.sensorW,e.sensorL-3,e.opening,2,e.ventA,e.ventA?1e-9:0):Fs(10,t*.3,2,2,e.ventA);var gt=(n,e,t,i,a,r,s=.1)=>({id:n,label:e,value:t,min:i,max:a,step:s,help:r}),el=(n,e,t)=>({id:n,label:e,value:t[0],choices:t}),Ab=gt("wall","Espesor de pared",2,1.6,3.2,"Tambi\xE9n define el espesor de las tapas."),sg=gt("gap","Holgura por lado",.3,.1,.7,"Comprueba el ajuste con una probeta del mismo material.",.05),og=[{id:"termica",name:"Caja ESP32 + DHT22",level:4,goal:"Separar el sensor del calor del ESP32 y medir el efecto de una c\xE1mara de aire.",params:[{...xt(gt("boxH","Altura de la caja",24,24,100,"Se ajusta sola a la placa. Si pones m\xE1s, los apoyos, las pesta\xF1as y la ventana USB suben en proporci\xF3n."),Wt),nueva:!0},gt("boardL","Largo de la placa ESP32",52,40,65,"DevKit de 30 pines. Mide el cuerpo, sin el cable."),gt("boardW","Ancho de la placa ESP32",28,20,36,"Comprueba el apoyo en los bordes y el espacio para los pines."),gt("boardH","Altura sobre el apoyo de la placa",10,5,19,"Incluye el componente m\xE1s alto."),gt("stand","Altura de apoyo sobre el fondo",6,3,12,"Deja espacio bajo la placa para sus soldaduras."),{...el("hold","Sujeci\xF3n de la placa",["Bridas","Pesta\xF1as"]),nueva:!0},{...gt("boardT","Grosor de la placa",1.6,.8,2.4,"Mide solo la placa, sin componentes."),nueva:!0},{...gt("tabW","Ancho de cada pesta\xF1a",4,3,8,"Hay dos, en las esquinas del extremo contrario al USB. No deben tocar el m\xF3dulo de la antena."),nueva:!0},{...gt("tabT","Grosor de la pesta\xF1a",1,.8,2,"M\xE1s grosor sujeta m\xE1s y cuesta m\xE1s doblarla."),nueva:!0},{...gt("tabHook","Cu\xE1nto pisa el gancho",.6,.3,1,"Lo que entra sobre el borde de la placa.",.05),nueva:!0},gt("sensorL","Largo del cuerpo del sensor",25.3,18,42,"Excluye los terminales. Mide tambi\xE9n el m\xF3dulo si lo usas."),gt("sensorW","Ancho del sensor",15.4,11,25,"El sensor descansa en una cuna abierta hacia el paso de cable."),gt("sensorH","Altura del sensor",7.8,5,16,"Mide sobre el plano de apoyo."),Ab,sg,gt("air","C\xE1mara de aire",3,1.5,8,"Distancia entre caras interiores de los dos tabiques."),gt("pass","Ancho del paso inferior de hilos",5,3,10,"Paso entre compartimentos. Mant\xE9n la secci\xF3n que requieren los hilos."),gt("usbW","Ancho de ventana USB-C",12,8,18,"Mide el cuerpo del enchufe que debe atravesar la pared."),gt("usbH","Alto de ventana USB-C",6,4,10,"Incluye la holgura de inserci\xF3n."),gt("usbZ","Centro USB sobre el apoyo",3,1,7,"Distancia vertical entre el asiento de la placa y el eje del conector."),gt("usbY","Descentrado lateral del USB",0,-4,4,"Cero centra el conector en el ancho de la placa."),el("gland","Paso exterior adicional",["Cerrado","Pasacables"]),gt("glandD","Di\xE1metro de montaje del pasacables",8,5,12,"Usa la ficha de tu pasacables."),el("grille","Rejilla del sensor",["Ranuras","Hex\xE1gonos","Agujeros","Texto"]),gt("opening","Abertura libre de rejilla",3,1.5,5,"Ancho de ranura, di\xE1metro o distancia entre caras del hex\xE1gono."),{...gt("ventA","\xC1ngulo de las ranuras de la tapa (\xB0)",0,-90,90,"La tapa se imprime tumbada y admite cualquier \xE1ngulo.",.5),nueva:!0},{id:"vent_text",label:"Texto calado",value:"AIRE",help:"De 1 a 12 letras o cifras. El aire pasa por ellas. En pantalla se ve al rev\xE9s porque la tapa se imprime boca abajo.",nueva:!0},{...gt("ventSize","Tama\xF1o del texto calado",10,8,100,"Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},{...gt("wallA","\xC1ngulo de las ranuras de las paredes (\xB0)",0,-Li,Li,"Desde la vertical. Con m\xE1s de "+Li+"\xB0 el pl\xE1stico se descolgar\xEDa al imprimir.",.5),motivo:Ko,nueva:!0},el("fasten","Cierre de la tapa superior",["M3 con insertos","A presi\xF3n"]),gt("pilotD","Taladro para inserto M3",4,3.5,5,"Adapta di\xE1metro y profundidad al inserto real."),gt("pilotL","Profundidad de alojamiento",6,4,10,"Incluye la reserva de profundidad indicada por el fabricante."),el("mount","Fijaci\xF3n mural",["Orejetas","Sin orejetas"]),{id:"mark",label:"Texto grabado opcional",value:"",help:"Hasta 12 letras o cifras. Deja en blanco para omitirlo."}]},{id:"garita",name:"Garita de platos para DHT22",level:4,goal:"Estudiar c\xF3mo el sol, la ventilaci\xF3n y la separaci\xF3n entre platos afectan a la lectura.",params:[xt(gt("dia","Di\xE1metro exterior de los platos",72,64,100,"Incluye el alero. El techo cubre la c\xE1mara por arriba."),400),gt("count","Platos intermedios",4,2,7,"Se generan las piezas de la base al techo.",1),gt("spacing","Paso vertical entre platos",10,8,18,"Distancia entre planos hom\xF3logos consecutivos del conjunto montado."),gt("skirt","Desnivel del alero",5,3,8,"Una pendiente descendente protege la abertura lateral."),gt("thick","Espesor axial de cada plato",1.8,1.4,2.8,"Espesor medido en vertical."),gt("rod","Di\xE1metro de paso para tres varillas",3.5,3.2,4.2,"Paso libre para el montaje con tres varillas M3.")]},{id:"carril",name:"Soporte con clip para carril DIN",level:4,goal:"Ajustar la retenci\xF3n de un clip a las alas de un perfil TH 35 y ensayar su repetibilidad.",params:[gt("rail","Ancho real entre alas",35,34.5,35.5,"Mide el perfil TH 35 de la pr\xE1ctica."),gt("lip","Espesor real del ala",1,.7,1.6,"Mide la chapa en el borde de enganche."),sg,gt("arm","Longitud libre hasta el asiento",9,7,14,"Longitud entre el dorso y la superficie de apoyo del ala."),gt("spring","Espesor de la patilla",1.8,1.2,2.8,"Ensaya el material y la orientaci\xF3n que vas a utilizar."),gt("catch","Solape del diente",1.2,.6,1.8,"Penetraci\xF3n respecto al borde nominal del ala."),xt(gt("width","Ancho axial del clip",18,12,32,"En la placa de impresi\xF3n corresponde a la altura Z."),Wt)]}];function Zi(n){let e=n.wall,t=n.gap,i=e+n.boardL+8,a=i+2*e+n.air,r=a+n.sensorW+15+e,s=Math.max(n.boardW+18,n.sensorL+18)+2*e,o=Math.max(e+n.stand+n.boardH+2*e+6,e+n.sensorH+8,24),l=Math.max(o,n.boxH);return{W:r,D:s,H:l,H0:o,stand:n.stand*l/o,divide:i,chamberEnd:a,boardX:e+t,boardY:(s-n.boardW)/2,sensorX:a+7,sensorY:(s-n.sensorL)/2}}function lg(n){let{boardX:e,boardY:t,stand:i}=Zi(n),a=n.wall,r=n.gap+n.tabHook,s=e+n.boardL+n.gap,o=a+i+n.boardT+.1+n.tabHook,l=o+.4+2*r,c=s+n.tabT,u=o-a;return{ys:[t+.5,t+n.boardW-.5-n.tabW],bend:150*n.tabT*n.tabHook/u**2,profile:[[s,a],[s,o-r],[s-r,o],[s-r,o+.4],[s,l],[c,l],[c,a+.8],[c+.8,a]]}}var Eb={PLA:1.5,PETG:2.5,"ABS/ASA":2};function ef(n,e){if(n.hold!=="Pesta\xF1as")return"";let{bend:t}=lg(n),i=Eb[e];return i?t>i?"Las pesta\xF1as se doblan un "+le(t)+" % al encajar la placa. En "+e+" conviene no pasar del "+le(i)+" %: sube los apoyos o reduce el grosor o el gancho.":"":"En TPU las pesta\xF1as ceden demasiado y no sujetan la placa. Usa bridas u otro material."}function cg(n,e){if(n==="termica"){(typeof e.mark!="string"||!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{0,12}$/.test(e.mark))&&Ke("mark","La marca admite hasta 12 letras, cifras, espacios o guiones. Longitud introducida: "+(e.mark?.length??0)+".");let t=Zi(e).stand+e.usbZ-e.usbH/2;if(t<.8&&Ke("stand usbZ usbH","Bajo la ventana USB quedan "+le(t)+" mm. Deben quedar al menos 0,8 mm."),e.hold==="Pesta\xF1as"){let{bend:i}=lg(e);i>4&&Ke("tabT tabHook stand boardT","Las pesta\xF1as se doblar\xEDan un "+le(i)+" % y se partir\xEDan. El m\xE1ximo es 4 %: sube los apoyos o reduce el grosor o el gancho.")}Qo(n,e)}n==="garita"&&e.spacing<=e.thick+e.skirt+.8&&Ke("spacing thick skirt","Para dejar ventilaci\xF3n, el paso de "+le(e.spacing)+" mm debe superar "+le(e.thick+e.skirt+.8)+" mm (espesor + desnivel + 0,8 mm).")}var Tb="Envolvente docente orientativa; medir el ejemplar.";function _n(n,e,t,i,a,r=[],s=0,o=Tb){let l=s>0,c=s||Math.min(8,i-1);return{id:n,name:e,w:t,d:i,h:a,holes:r,port:c,portH:Math.min(4,a),portZ:0,portY:i/2,keep:l?12:8,window:l,source:o}}var Bs=(n,e,t=2.5)=>[[t,t],[n-t,t],[t,e-t],[n-t,e-t]],hi=[_n("esp30","ESP32 DevKit V1 \xB7 30 pines USB-C",52,28,10,Bs(52,28),10),_n("esp38","ESP32 \xB7 38 pines",55,28,11,Bs(55,28),10),_n("c3","ESP32-C3 SuperMini",22.5,18,6,[],10),_n("uno","Arduino Uno R3",68.6,53.4,16,[[13.97,2.54],[66.04,7.62],[66.04,35.56],[15.24,50.8]],13,"Arduino UNO R3 \xB7 docs.arduino.cc/hardware/uno-rev3 \xB7 verificar conectores y variante."),_n("nano","Arduino Nano cl\xE1sico",45,18,9,[],9,"Arduino Nano \xB7 docs.arduino.cc/hardware/nano \xB7 verificar altura y conector."),_n("pico","Raspberry Pi Pico",51,21,6,[[2,4.8],[49,4.8],[2,16.2],[49,16.2]],9,"Raspberry Pi Pico datasheet \xB7 verificar montaje y salientes."),_n("dht22","DHT22 suelto",25,15.1,7.7),_n("dht22m","DHT22 en m\xF3dulo",38,16,10),_n("dht11","DHT11",15.5,12,5.5),_n("bme","BME280 \xB7 m\xF3dulo",15,12,4),_n("relay1","Rel\xE9 de un canal",43,17,19,Bs(43,17),12),_n("relay2","Rel\xE9 de dos canales",50,38,20,Bs(50,38),20),_n("lcd","LCD 16\xD72 con I2C",80,36,22,Bs(80,36,2.5)),_n("oled","OLED 0,96 pulgadas \xB7 m\xF3dulo",27,27,5,Bs(27,27,2)),_n("switch","Pulsador de 12 mm \xB7 envolvente",14,14,23),_n("led","LED de 5 mm \xB7 con pesta\xF1a",6,6,9),_n("terminal","Borne de dos v\xEDas",10.16,8,10,[],8),_n("jack","Jack DC de panel",15,12,12,[],9),_n("cell","18650 con portapilas individual",77,21,22,[],0)];function tl(n){(!n||typeof n.name!="string"||!n.name.trim()||n.name.length>80)&&Ke("name","Indica un nombre de 1 a 80 caracteres."),(typeof n.source!="string"||n.source.length>300)&&Ke("source","La procedencia debe ser un texto de hasta 300 caracteres.");let e={w:"Largo",d:"Ancho",h:"Altura",port:"Ancho del conector",portH:"Alto del conector",portY:"Centro Y",portZ:"Altura de la base",keep:"Espacio para cable"};for(let[a,r]of Object.entries(e)){let s=["w","d","h"].includes(a)?1:0;(!Number.isFinite(n[a])||n[a]<s||n[a]>300)&&Ke(a,r+": "+le(n[a])+". El intervalo permitido es de "+s+" a 300 mm.")}n.port>n.d&&Ke("port d","El conector de "+le(n.port)+" mm supera el ancho del componente de "+le(n.d)+" mm.");let t=n.portY-n.port/2,i=n.portY+n.port/2;(t<0||i>n.d)&&Ke("portY port d","El conector ocupa desde "+le(t)+" hasta "+le(i)+" mm. Debe quedar entre 0 y "+le(n.d)+" mm."),n.port&&n.portH<=0&&Ke("portH port","Para un conector de ancho "+le(n.port)+" mm, la altura debe superar 0 mm."),n.port&&n.portZ+n.portH>n.h&&Ke("portH portZ h","El conector alcanza "+le(n.portZ+n.portH)+" mm. La altura disponible es "+le(n.h)+" mm."),(!Array.isArray(n.holes)||n.holes.length>12)&&Ke("holes","La ficha admite hasta 12 centros de montaje.");for(let[a,r]of n.holes.entries())(!Array.isArray(r)||r.length!==2||!r.every(Number.isFinite)||r[0]<0||r[0]>n.w||r[1]<0||r[1]>n.d)&&Ke("holes","Centro "+(a+1)+" ("+le(r?.[0])+", "+le(r?.[1])+"). X debe estar entre 0 y "+le(n.w)+" mm e Y entre 0 y "+le(n.d)+" mm.")}var Fa=()=>({component:structuredClone(hi[0]),x:0,y:0,turn:0});function Ni(n,e,t){if(!Array.isArray(n)||!n.length||n.length>12)throw Error("Coloca entre uno y doce componentes.");let i=n.map(c=>{let u=c.component;tl(u),[0,90,180,270].includes(c.turn)||Ke("turn","Giro de "+le(c.turn)+"\xB0. Elige 0, 90, 180 o 270\xB0.");for(let p of["x","y"])(!Number.isFinite(c[p])||Math.abs(c[p])>250)&&Ke(p,"Posici\xF3n "+p.toUpperCase()+" de "+le(c[p])+" mm. El intervalo es de \u2212250 a 250 mm.");let d=c.turn%180!==0;return{...c,w:d?u.d:u.w,d:d?u.w:u.d}}),a=Math.min(...i.map(c=>c.x)),r=Math.min(...i.map(c=>c.y)),s=Math.max(...i.map(c=>c.x+c.w))-a+2*(t+e),o=Math.max(...i.map(c=>c.y+c.d))-r+2*(t+e),l=i.map(c=>{let u=c.component,d=c.x-a+t+e,p=c.y-r+t+e;function f(m,x){let h={0:[m,x],90:[u.d-x,m],180:[u.w-m,u.d-x],270:[x,u.w-m]}[c.turn];return[d+h[0],p+h[1]]}return{...c,x:d,y:p,holes:u.holes.map(m=>f(...m)),socket:f(0,u.portY)}});return{W:s,D:o,parts:l}}function ug(n){let e=[];for(let t of n.parts)for(let i of n.parts){if(t===i)continue;let a=(u,d,p,f)=>u<i.x+i.w&&u+p>i.x&&d<i.y+i.d&&d+f>i.y;if(a(t.x,t.y,t.w,t.d)){n.parts.indexOf(t)<n.parts.indexOf(i)&&e.push(t.component.name+" y "+i.component.name+" se solapan.");continue}let[r,s]=t.socket,o=t.component,l=o.keep,c={0:[r-l,s-o.port/2,l,o.port],90:[r-o.port/2,s-l,o.port,l],180:[r,s-o.port/2,l,o.port],270:[r-o.port/2,s,o.port,l]}[t.turn];l&&a(...c)&&e.push(i.component.name+" invade el espacio del cable de "+o.name+".")}return e}function tf(n){let e=n.module,t=Number(n.pressure)*Math.PI/180,i=e*(n.teeth+n.mate)/2,a=r=>Math.sqrt((e*(r+2)/2)**2-(e*r*Math.cos(t)/2)**2);return{distance:i,ratio:n.mate/n.teeth,contact:(a(n.teeth)+a(n.mate)-i*Math.sin(t))/(Math.PI*e*Math.cos(t)),minTeeth:Math.ceil(2/Math.sin(t)**2-1e-9)}}function dg(n){let e=tf(n);return"Pareja de m\xF3dulo "+n.module+" mm y presi\xF3n "+n.pressure+"\xB0. Relaci\xF3n z\u2082/z\u2081 = "+e.ratio.toFixed(3)+"; distancia nominal entre ejes "+e.distance.toFixed(2)+" mm; relaci\xF3n de contacto transversal ideal "+e.contact.toFixed(2)+". Las ruedas se exportan separadas para imprimir."}var At=(n,e,t,i,a,r=.1,s="")=>({id:n,label:e,value:t,min:i,max:a,step:r,help:s}),dr=(n,e,t,i)=>({id:n,label:e,value:t,choices:i}),Uc=xt(At("width","Ancho",40,20,120),Wt),Fc=xt(At("length","Longitud",60,30,160),Wt),Bc=xt(At("height","Altura",30,16,80),Wt),ns=At("wall","Espesor de pared",2,1.2,4),nl=At("gap","Holgura por lado",.25,.1,.8,.05),hg=[dr("closure","Cierre","Labio",["Labio","Pesta\xF1as","Tornillos"]),dr("screw","Tornillo","M3",["M2","M2.5","M3"]),dr("insert","Alojamiento","Piloto pl\xE1stico",["Piloto pl\xE1stico","Inserto t\xE9rmico"]),At("insertD","Taladro para inserto seg\xFAn ficha",4.1,2,6),At("insertL","Profundidad para inserto",5,2,9),dr("vent","Ventilaci\xF3n","Ranuras",["Ranuras","Texto","Cerrada"]),{...At("ventA","\xC1ngulo de las ranuras (\xB0)",0,-90,90,.5,"La tapa se imprime tumbada y admite cualquier \xE1ngulo."),nueva:!0},{id:"vent_text",label:"Texto calado",value:"AIRE",help:"De 1 a 12 letras o cifras. El aire pasa por ellas. En pantalla se ve al rev\xE9s porque la tapa se imprime boca abajo.",nueva:!0},{...At("ventSize","Tama\xF1o del texto calado",10,8,100,.1,"Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},dr("mount","Montaje exterior","Sin orejetas",["Sin orejetas","Orejetas","Bocallaves"])];function ur(n,e,t,i,a){return{id:n,name:e,level:t,goal:i,params:a}}var fg=[ur("escuadra","Soporte en L con nervio",2,"Distribuir la carga con un nervio y ajustar la fijaci\xF3n mediante colisos.",[Fc,Uc,Bc,ns,At("slot","Ancho del coliso",4,2,6)]),ur("abrazadera","Abrazadera para tubo",2,"Relacionar di\xE1metro, abertura y flexibilidad de la abrazadera.",[xt(At("tube","Di\xE1metro del tubo",18,6,50),Wt),xt(At("width","Ancho axial",10,4,25),Wt),xt(ns,10),nl]),ur("organizador","Organizador",2,"Distribuir el espacio \xFAtil descontando paredes y divisores.",[Fc,Uc,Bc,ns,xt(At("cols","Columnas",3,1,6,1),10),xt(At("rows","Filas",2,1,5,1),10)]),ur("corredera","Caja con tapa deslizante",2,"Ajustar las gu\xEDas y la holgura de una tapa.",[Fc,Uc,Bc,ns,nl]),ur("caja","Caja con tapa configurable",3,"Comparar cierre por labio, presi\xF3n o tornillos y escoger el montaje.",[Fc,Uc,Bc,ns,nl,...hg,dr("pcb","Postes de PCB","Sin postes",["Sin postes","Cuatro postes"]),xt(At("pitchX","Paso entre postes X",30,6,130),Wt),xt(At("pitchY","Paso entre postes Y",20,6,90),Wt),xt(At("stand","Altura del poste",5,2,12),60),At("pilot","Taladro piloto PCB",2,1,3),xt(At("window","Ventana lateral \xB7 ancho (0 = cerrada)",0,0,60),400),xt(At("windowH","Altura de ventana",5,2,25),400)]),ur("carcasa","Carcasa de componentes",3,"Dimensionar la envolvente, los apoyos y el acceso a los conectores.",[ns,nl,xt(At("margin","Margen libre de montaje",8,3,25),200),xt(At("stand","Altura de los postes PCB",5,3,12),60),At("pilot","Di\xE1metro piloto de los postes PCB",2,1,3),xt(At("headroom","Espacio libre sobre el componente",4,2,20),400),...hg]),ur("bisagra","Bisagra print-in-place",3,"Separar eje y casquillo para imprimir una articulaci\xF3n cautiva.",[xt(At("height","Longitud de la articulaci\xF3n",24,15,50),Wt),xt(At("leaf","Ancho de cada hoja",18,10,35),400),At("pin","Di\xE1metro del eje",5,3,9),ns,nl]),ur("engranaje","Engranajes rectos",3,"Relacionar m\xF3dulo, dientes, \xE1ngulo de presi\xF3n y distancia entre ejes.",[At("module","M\xF3dulo (mm)",1.5,.8,3,.1),At("teeth","Dientes del pi\xF1\xF3n",20,12,50,1),At("mate","Dientes de la rueda",30,12,60,1),dr("pressure","\xC1ngulo de presi\xF3n (\xB0)","20",["20","25"]),At("lash","Juego tangencial total en el primitivo",.15,0,.45,.05),xt(At("height","Ancho de dentado",6,3,20),200),At("shaft","Di\xE1metro del eje",5,2,12),dr("key","Forma del alojamiento","Circular",["Circular","Eje en D","Chavetero"]),At("keyW","Ancho del chavetero",2,1,4),At("keyD","Profundidad de chavetero / plano D",1,.3,2)])];var nf={250:Wt,240:Wt,150:Wt,120:Wt/2},ft=(n,e,t,i,a,r,s)=>{let o={id:n,label:e,value:t,min:i,max:a,step:.1,alias:r,help:s};return nf[a]?{...xt(o,nf[a]),...i===-a?{min:-nf[a]}:{}}:o},cf=(n,e,t,i,a,r,s)=>({id:n,label:e,value:t,min:i,max:a,step:1,alias:r,help:s}),yi=(n,e,t,i)=>({id:n,label:e,value:t[0],choices:t,help:i}),Hs=(n,e,t)=>[yi(n,e,["Sin borde","Redondeo","Chafl\xE1n"]),ft(n+"R",e+" \xB7 tama\xF1o",1,.2,60,t)],pg=(n,e,t,i,a)=>({id:n,label:e,value:t,alias:i,help:a}),il=(n,e="Altura",t="Distancia entre la cara inferior y la superior.")=>ft("height",e,n,.6,150,"Altura",t),af=Hs("top","Borde superior","BordeSuperior"),zc=Hs("bottom","Borde inferior","BordeInferior"),rf=ft("length","Largo",80,5,250,"Largo","Medida en X."),mg=ft("width","Ancho",50,5,250,"Ancho","Medida en Y."),sf=n=>[yi("end","Fondo",["Pasante","Ciego"]),ft("depth","Profundidad",2,.2,250,"Profundidad",n)],zs=[ft("x","Posici\xF3n X del centro",20,-250,250,"PosicionX"),ft("y","Posici\xF3n Y del centro",15,-250,250,"PosicionY")],of=ft("margin","Margen hasta el centro",8,.5,120,"Margen","Distancia de cada borde al centro."),kc=[cf("cols","Repetir en X",1,1,10,"Columnas"),ft("px","Paso X",15,.8,240,"PasoX","Distancia entre centros."),cf("rows","Repetir en Y",1,1,10,"Filas"),ft("py","Paso Y",15,.8,240,"PasoY","Distancia entre centros.")],Gn={},hr={height:1},al=n=>({o:[Gn,Gn,n],u:[1,0,0],v:[0,1,0]}),rl=(n,e,t,i)=>({o:[...n,Gn],u:e,v:[0,0,1],rect:[Gn,Gn,t,hr],fondo:i}),gg=(n,e)=>({Frontal:rl([Gn,Gn],[1,0,0],{length:1},e),Trasera:rl([{length:1},{width:1}],[-1,0,0],{length:1},e),Izquierda:rl([Gn,{width:1}],[0,-1,0],{width:1},n),Derecha:rl([{length:1},Gn],[0,1,0],{width:1},n)}),wb=n=>{let e=s=>Math.round(s*1e15)/1e15,t=(270+60*n)*Math.PI/180,i=[e(Math.cos(t)),e(Math.sin(t))],a=[-i[1],i[0],0],r=1/Math.sqrt(3);return rl([0,1].map(s=>({flat:e(i[s]/2-a[s]*r/2)})),a,{flat:r},{flat:1})},Ki={Placa:{Superior:{...al(hr),rect:[Gn,Gn,{length:1},{width:1}],fondo:hr},...gg({length:1},{width:1})},Cilindro:{Superior:{...al(hr),fondo:hr}},Hex\u00E1gono:{Superior:{...al(hr),fondo:hr},...Object.fromEntries([0,1,2,3,4,5].map(n=>["Lado "+(n+1),wb(n)]))},"Perfil en L":{"Ala horizontal":{...al({wall:1}),rect:[Gn,Gn,{length:1},{width:1,wall:-1}],fondo:{wall:1}},"Ala vertical":{o:[Gn,{width:1,wall:-1},Gn],u:[1,0,0],v:[0,0,1],rect:[Gn,{wall:1},{length:1},hr],fondo:{wall:1}}},"Caja abierta":{Suelo:{...al({floor:1}),rect:[{wall:1},{wall:1},{length:1,wall:-1},{width:1,wall:-1}],fondo:{floor:1}},...gg({wall:1},{wall:1})}},ks=yi("face","Cara",[...new Set(Object.values(Ki).flatMap(Object.keys))]),Gs=yi("place","Colocaci\xF3n",["Centrado","Desde los bordes","En las esquinas","Desde el centro","En c\xEDrculo"]),jt={maxOperaciones:20,maxAgujeros:200,pared:.4,anguloPared:Li,motivoAngulo:Ko,letraCalada:ts,caras:Ki,bases:{Placa:[rf,mg,il(5),...Hs("corner","Esquinas","Esquinas"),...af,...zc],Cilindro:[ft("outer","Di\xE1metro exterior",50,5,250,"DiametroExterior","Mide de borde a borde pasando por el centro."),il(5),...af,...zc],Hex\u00E1gono:[ft("flat","Entre caras",40,5,250,"EntreCaras","Distancia entre dos lados opuestos."),il(10),...af,...zc],"Perfil en L":[{...rf,value:60},ft("width","Ala horizontal",40,5,250,"Ancho","Desde la cara trasera hasta el borde delantero."),{...il(40,"Ala vertical","Desde la cara inferior hasta arriba."),min:5},ft("wall","Espesor",4,.8,50,"Espesor"),...Hs("inner","\xC1ngulo interior","AnguloInterior"),...Hs("corner","Puntas de las alas","Esquinas")],"Caja abierta":[rf,mg,{...il(30),min:5},ft("wall","Espesor de las paredes",2,.8,50,"Espesor"),ft("floor","Espesor del suelo",2,.8,50,"Suelo"),...Hs("corner","Esquinas","Esquinas"),...zc]},operaciones:{Taladro:[ks,ft("d","Di\xE1metro",5,.5,150,"Diametro"),...sf("Desde la cara."),yi("seat","Boca",["Sin avellanar","Avellanado"],"El avellanado es c\xF3nico, a 90\xB0."),ft("sink","Di\xE1metro del avellanado",9,.6,150,"Avellanado"),Gs,...zs,of,ft("pcd","Di\xE1metro del c\xEDrculo de centros",30,1,240,"CirculoCentros"),cf("count","N\xFAmero de taladros",4,2,36,"Numero"),...kc],Hueco:[ks,ft("w","Medida en X",20,.5,240,"MedidaX"),ft("l","Medida en Y",10,.5,240,"MedidaY"),yi("shape","Extremos",["Rectos","Redondeados"]),...sf("Desde la cara."),Gs,...zs,of,...kc],Rejilla:[ks,ft("w","Medida en X",40,2,240,"MedidaX"),ft("l","Medida en Y",20,2,240,"MedidaY"),yi("mesh","Dibujo",["Ranuras","Agujeros","Texto"]),yi("dir","Sentido de las ranuras",["A lo largo de Y","A lo largo de X"]),ft("opening","Abertura",2.5,.4,20,"Abertura"),ft("bar","Separaci\xF3n entre aberturas",2,.4,20,"Separacion"),{...ft("ang","\xC1ngulo de las ranuras (\xB0)",0,-90,90,"Angulo","Desde la vertical de la cara."),step:.5,nueva:!0},{...pg("text","Texto calado","AIRE","Texto","De 1 a 12 letras, cifras, espacios o guiones. El aire pasa por ellas."),nueva:!0},{...ft("size","Tama\xF1o del texto calado",10,ts,100,"Tamano","Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},Gs,...zs],Saliente:[ks,yi("form","Forma",["Rectangular","Cil\xEDndrico"]),ft("w","Medida en X",20,.8,240,"MedidaX"),ft("l","Medida en Y",10,.8,240,"MedidaY"),ft("d","Di\xE1metro",8,.8,150,"Diametro"),ft("rise","Altura del saliente",5,.2,150,"AlturaSaliente"),yi("bore","Interior",["Macizo","Con taladro"]),ft("bd","Di\xE1metro del taladro",3,.5,150,"DiametroInterior"),...sf("Desde lo alto del saliente."),Gs,...zs,of,...kc],Texto:[ks,pg("text","Texto","Texto","Texto","De 1 a 12 letras, cifras, espacios o guiones."),ft("size","Tama\xF1o de letra",10,3,100,"Tamano"),yi("mode","Acabado",["En relieve","Grabado"]),ft("carve","Altura o profundidad",.8,.2,20,"Relieve"),Gs,...zs],Pesta\u00F1a:[ks,yi("look","Gancho hacia",["Izquierda","Derecha","Delante","Detr\xE1s"],"El gancho mira hacia la placa. Pon la pesta\xF1a en el extremo contrario al conector."),ft("under","Altura de los apoyos",6,1,100,"AlturaApoyos","Desde la cara hasta la parte de abajo de la placa. Si cambias los apoyos, cambia tambi\xE9n esta cota."),ft("board","Grosor de la placa",1.6,.4,20,"GrosorPlaca","Mide solo la placa, sin componentes."),ft("tw","Ancho de la pesta\xF1a",4,2,60,"AnchoPestana"),ft("tt","Grosor de la pesta\xF1a",1,.8,5,"GrosorPestana","M\xE1s grosor sujeta m\xE1s y cuesta m\xE1s doblarla."),{...ft("hook","Cu\xE1nto pisa el gancho",.6,.3,2,"Gancho","Lo que entra sobre el borde de la placa."),step:.05},{...ft("gap","Holgura con la placa",.3,.05,.8,"Holgura","Separaci\xF3n entre la pesta\xF1a y el borde de la placa."),step:.05},Gs,...zs.map(n=>({...n,label:n.label.replace(" del centro","")})),...kc]}},Wc={Taladro:"Taladro",Hueco:"Hueco o ranura",Rejilla:"Rejilla",Saliente:"Saliente",Texto:"Texto",Pesta\u00F1a:"Pesta\xF1a"},tt=(n,e)=>"op"+n+"_"+e,qc=(n,e)=>Ki[n][e]?.v[2]===1,Cb={rect:["Centrado","Desde los bordes","En las esquinas"],redonda:["Centrado","Desde el centro","En c\xEDrculo"]},ga=(n,e)=>Object.keys(Ki[n]).filter(t=>e!=="Pesta\xF1a"||!qc(n,t));function df(n,e,t){let i=Object.hasOwn(Ki[n],t)&&!Ki[n][t].rect;return Cb[i?"redonda":"rect"].filter(a=>!(a==="En c\xEDrculo"&&e!=="Taladro")&&!(a==="En las esquinas"&&["Rejilla","Texto","Pesta\xF1a"].includes(e)))}function en(n){return Object.keys(n).map(e=>/^op([1-9]\d{0,3})_type$/.exec(e)?.[1]).filter(Boolean).map(Number).sort((e,t)=>e-t)}function Hn(n,e){let t={n:e,type:n[tt(e,"type")]};for(let i of jt.operaciones[t.type]||[])t[i.id]=n[tt(e,i.id)];return t}var qt=(n,e)=>(Wc[n[tt(e,"type")]]||"Operaci\xF3n")+" "+e,vg={Izquierda:[1,0],Derecha:[-1,0],Delante:[0,1],Detr\u00E1s:[0,-1]};function Xc(n){let e=n.gap+n.hook,t=n.under+n.board+.1+n.hook,i=t+.4+2*e,a=n.gap+n.tt;return{fuera:vg[n.look],alto:i,desde:-n.hook,hasta:a+Math.max(.8,n.hook),dobla:150*n.tt*n.hook/t**2,perfil:[[n.gap,0],[n.gap,t-e],[-n.hook,t],[-n.hook,t+.4],[n.gap,i],[a,i],[a,.8],[a+.8,0]]}}function Rb(n,e,t){if(n[tt(e,"type")]==="Pesta\xF1a"){let a=vg[n[tt(e,"look")]]?.[t==="x"?0:1];return(n[tt(e,"place")]==="Desde el centro"?"Desde el centro de la pieza":t==="x"?"Desde el borde izquierdo de la pieza":"Desde el borde delantero de la pieza")+(a?" hasta el borde de la placa.":" hasta el centro de la pesta\xF1a.")}if(n[tt(e,"place")]==="Desde el centro")return"Desde el centro de la pieza.";let i=Ki[n.base][n[tt(e,"face")]];return t==="x"?"Desde el borde izquierdo"+(i?.v[2]===1?", mirando la cara de frente.":"."):i?.v[2]===1?"Desde la cara inferior de la pieza.":"Desde el borde delantero."}function Vs(n){Object.hasOwn(jt.bases,n?.base)||Ke("base","Elige una base: "+Object.keys(jt.bases).join(", ")+".");let e=[{...yi("base","Base",Object.keys(jt.bases)),value:"Placa"},...jt.bases[n.base]];for(let t of en(n)){let i=n[tt(t,"type")];Object.hasOwn(jt.operaciones,i)||Ke(tt(t,"type"),"Operaci\xF3n desconocida: "+String(i).slice(0,40)+".");let a=qt(n,t);e.push({id:tt(t,"type"),label:a+" \xB7 Tipo",value:i,choices:[i]});for(let r of jt.operaciones[i])e.push({...r,id:tt(t,r.id),label:a+" \xB7 "+r.label,corto:r.label,n:t,...r.id==="face"?{choices:ga(n.base,i),value:ga(n.base)[0]}:{},...r.id==="place"?{choices:df(n.base,i,n[tt(t,"face")]??ga(n.base)[0])}:{},...r.id==="x"||r.id==="y"?{help:Rb(n,t,r.id)}:{},...r.id==="ang"&&qc(n.base,n[tt(t,"face")])?{min:-Li,max:Li,motivo:Ko}:{}})}return e}function xa(n,e){let t=/^op(\d+)_(.+)$/.exec(e);if(!t)return!/^(corner|top|bottom|inner)R$/.test(e)||n[e.slice(0,-1)]!=="Sin borde";let i=Hn(n,+t[1]),a=t[2],r=i.place==="Centrado"||i.place.startsWith("Desde");if(a==="type")return!1;if(a==="face")return ga(n.base,i.type).length>1;if(a==="end")return i.type!=="Saliente"||i.bore==="Con taladro";if(a==="depth")return i.end==="Ciego"&&xa(n,tt(i.n,"end"));if(a==="bd")return i.bore==="Con taladro";if(i.type==="Saliente"&&(a==="w"||a==="l"))return i.form==="Rectangular";if(i.type==="Saliente"&&a==="d")return i.form==="Cil\xEDndrico";if(a==="sink")return i.seat==="Avellanado";if(a==="x"||a==="y")return i.place.startsWith("Desde");if(a==="margin")return i.place==="En las esquinas";if(a==="pcd"||a==="count")return i.place==="En c\xEDrculo";if(a==="cols"||a==="rows")return r;if(a==="px")return r&&i.cols>1;if(a==="py")return r&&i.rows>1;if(i.type==="Rejilla"){if(["w","l","opening","bar"].includes(a))return i.mesh!=="Texto";if(a==="text"||a==="size")return i.mesh==="Texto";if(a==="dir")return i.mesh==="Ranuras"&&i.dir==="A lo largo de X";if(a==="ang")return i.mesh==="Ranuras"&&i.dir!=="A lo largo de X"}return!0}var jc=()=>Object.fromEntries([["base","Placa"],...jt.bases.Placa.map(n=>[n.id,n.value])]);function Ws(n){return Object.fromEntries(Vs(n).map(e=>[e.id,Object.hasOwn(n,e.id)?n[e.id]:e.value]))}function _g(n){return Object.fromEntries(Vs(n).filter(e=>e.id==="base"||e.id.endsWith("_type")||n[e.id]!==e.value).map(e=>[e.id,n[e.id]]))}var xg=["Placa","Cilindro","Hex\xE1gono"];function ol(n,e){let t={...n,base:e};(!xg.includes(e)||!xg.includes(n.base))&&delete t.height;for(let i of en(n))ga(e,n[tt(i,"type")]).includes(n[tt(i,"face")])||Object.assign(t,bg({...t,[tt(i,"face")]:ga(e)[0]},i)),df(e,n[tt(i,"type")],t[tt(i,"face")]).includes(n[tt(i,"place")])||(t[tt(i,"place")]="Centrado");return en(n).reduce((i,a)=>Hc(i,a)?hf(i,a):i,Ws(t))}function bg(n,e){if(n[tt(e,"type")]!=="Rejilla"||!qc(n.base,n[tt(e,"face")]))return n;let t=n[tt(e,"dir")]==="A lo largo de X"?0:n[tt(e,"ang")]??0;return{...n,[tt(e,"dir")]:"A lo largo de Y",[tt(e,"ang")]:Math.max(-Li,Math.min(Li,t))}}function Sg(n,e,t){let i=bg({...n,[tt(e,"face")]:t},e);return df(n.base,n[tt(e,"type")],t).includes(n[tt(e,"place")])||(i[tt(e,"place")]="Centrado"),Hc(i,e)?hf(i,e):i}var Hc=(n,e)=>{try{return wg(n,e),!1}catch{return!0}},Ib=Array.from({length:49},(n,e)=>[e%7+1,Math.floor(e/7)+1]).sort((n,e)=>Math.hypot(n[0]-4,n[1]-4)-Math.hypot(e[0]-4,e[1]-4));function hf(n,e){let t=n[tt(e,"type")],i=Hn(n,e),a=is(n,i),r=jt.operaciones[t],[s,o]=Eg(a),l=2*Gc(n,i,s,o)*(a.rect?1:.7)-2,[c,u,d,p]=a.rect||[-l/2,-l/2,l/2,l/2],f=a.rect?"Desde los bordes":"Desde el centro",m=n;for(let x of[1,.7,.45,.3]){let h={...n,[tt(e,"place")]:"Centrado"},g=l*x,y=(S,_)=>{let M=r.find(C=>C.id===S);M&&(h[tt(e,S)]=Math.max(M.min,Math.min(h[tt(e,S)],_<10?Math.floor(_*10)/10:Math.floor(_))))};for(let S of["cols","rows"])tt(e,S)in h&&(h[tt(e,S)]=1);if(y("d",g*.6),y("tw",g*.6),y("sink",g*.8),y("w",g*.8),y("l",g*.5),y("opening",g*.2),y("bar",g*.2),y("depth",a.fondo/2),y("carve",a.fondo/2),i.mesh==="Texto"&&y("size",Math.min(g*.6,h[tt(e,"size")]*g*.9/Ui(h,Hn(h,e))[0].w)),t==="Saliente"&&y("bd",Math.min(h[tt(e,"d")],h[tt(e,"w")],h[tt(e,"l")])/2),t==="Texto"&&y("size",Math.min(g*.6,h[tt(e,"size")]*g*.9/Ui(h,Hn(h,e))[0].w)),m=x===1?h:m,!Hc(h,e))return h;h[tt(e,"place")]=f;for(let[S,_]of Ib)if(h[tt(e,"x")]=Math.round((c+(d-c)*S/8)*10)/10,h[tt(e,"y")]=Math.round((u+(p-u)*_/8)*10)/10,!Hc(h,e))return h}return m}var ff=n=>JSON.stringify(Vs(n).filter(e=>xa(n,e.id)).map(e=>[e.id,e.choices,/(^base|_face)$/.test(e.id)?n[e.id]:0]));function Mg(n,e){return Object.fromEntries(Object.entries(n).filter(([t])=>!t.startsWith("op"+e+"_")))}function Ag(n,e,t=0){let i=Math.max(t,0,...en(n))+1,a=Ws({...n,[tt(i,"type")]:e});return{values:hf(a,i),n:i}}var lf=(n,e)=>Object.entries(e).reduce((t,[i,a])=>t+a*n[i],0);function is(n,e){let{o:t,u:i,v:a,rect:r,fondo:s}=Ki[n.base][e.face];return{o:t.map(o=>lf(n,o)),u:i,v:a,n:[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]],rect:r?.map(o=>lf(n,o)),fondo:lf(n,s)}}var Pb=(n,e,t,i=0)=>[0,1,2].map(a=>n.o[a]+n.u[a]*e+n.v[a]*t+n.n[a]*i),Eg=n=>n.rect?[(n.rect[0]+n.rect[2])/2,(n.rect[1]+n.rect[3])/2]:[0,0];function Vc(n,e){let t=is(n,e),[i,a]=Eg(t);if(e.place==="En las esquinas"){let c=e.margin,[u,d,p,f]=t.rect;return[[u+c,d+c],[p-c,d+c],[p-c,f-c],[u+c,f-c]]}if(e.place==="En c\xEDrculo")return Array.from({length:e.count},(c,u)=>[e.pcd/2*Math.cos(2*Math.PI*u/e.count),e.pcd/2*Math.sin(2*Math.PI*u/e.count)]);let r=e.cols??1,s=e.rows??1,o=e.place==="Centrado",l=[];for(let c=0;c<s;c++)for(let u=0;u<r;u++)l.push([o?i+(u-(r-1)/2)*(e.px??0):e.x+u*(e.px??0),o?a+(c-(s-1)/2)*(e.py??0):e.y+c*(e.py??0)]);return l}function pf(n){let e=r=>Math.floor((r+n.bar)/(n.opening+n.bar)+1e-9),t=n.opening+n.bar,i=[],a=(r,s)=>(r-(s-1)/2)*t;if(n.mesh==="Agujeros"){let r=e(n.w),s=e(n.l);for(let o=0;o<s;o++)for(let l=0;l<r;l++)i.push({x:a(l,r),y:a(o,s),r:n.opening/2})}else if(n.ang&&n.dir==="A lo largo de Y")for(let r of Fs(n.w,n.l,n.opening,n.bar,n.ang))i.push({p:r});else if(n.dir==="A lo largo de Y"){let r=e(n.w);for(let s=0;s<r;s++)i.push({x:a(s,r),y:0,w:n.opening,l:n.l})}else{let r=e(n.l);for(let s=0;s<r;s++)i.push({x:0,y:a(s,r),w:n.w,l:n.opening})}return i}var Ji=n=>n.type==="Saliente"||n.type==="Pesta\xF1a"||n.type==="Texto"&&n.mode==="En relieve",Oi=(n,e)=>n[e]!==void 0&&n[e]!=="Sin borde"?n[e+"R"]:0;function Gc(n,e,t,i,a=!Ji(e)){let{base:r,face:s}=e.face===void 0?{}:{base:n.base,face:e.face},o=Oi(n,"top"),l=Oi(n,"bottom"),c=Oi(n,"corner"),u=Oi(n,"inner"),d=is(n,e),p=e.type==="Texto"?e.carve:e.end==="Ciego"?e.depth-(e.type==="Saliente"?e.rise:0):1/0,f=a&&p>d.fondo-l?l:0,m=e.type==="Saliente"&&a?0:o,x=(y,S,_,M)=>Math.min(t-y,_-t,i-S,M-i),h=(y,S,_,M,C=!0,v=!0)=>{let A=x(y,S,_,M),B=Math.min(t-y,_-t);for(let[P,U]of[[C,i-S],[v,M-i]])P&&c&&(n.corner==="Chafl\xE1n"?A=Math.min(A,(B+U-c)/Math.SQRT2):B<c&&U<c&&(A=Math.min(A,c-Math.hypot(c-B,c-U))));return A};if(r==="Perfil en L")return s==="Ala horizontal"?h(0,0,n.length,n.width-n.wall-u,!0,!1):h(0,n.wall+u,n.length,n.height,!1,!0);if(s==="Suelo")return Math.min(x(...d.rect),a?h(0,0,n.length,n.width)-f:1/0);if(s==="Superior"){let y=Math.max(m,f);return r==="Placa"?h(0,0,n.length,n.width)-y:r==="Cilindro"?n.outer/2-y-Math.hypot(t,i):Math.min(...[0,1,2,3,4,5].map(S=>{let _=(30+60*S)*Math.PI/180;return n.flat/2-t*Math.cos(_)-i*Math.sin(_)}))-y}let g=Math.max(c,n.wall??0);return x(g,Math.max(l,n.floor??0),d.rect[2]-g,n.height-o)}function Ui(n,e){if(e.type==="Pesta\xF1a"){let{fuera:[i,a],desde:r,hasta:s}=Xc(e),o=(r+s)/2,l=s-r;return Vc(n,e).map(([c,u])=>({x:c+i*o,y:u+a*o,w:i?l:e.tw,l:i?e.tw:l}))}let t=e.type==="Taladro"?{r:(e.seat==="Avellanado"?Math.max(e.sink,e.d):e.d)/2}:e.form==="Cil\xEDndrico"?{r:e.d/2}:e.type==="Texto"||e.mesh==="Texto"?Os(e.text,e.size):{w:e.w,l:e.l};return Vc(n,e).map(([i,a])=>({x:i,y:a,...t}))}var sl=(n,e,t,i)=>i!==void 0?Gc(n,e,t.x,t.y,!0)-i:t.r!==void 0?Gc(n,e,t.x,t.y)-t.r:Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,r])=>Gc(n,e,t.x+a*t.w/2,t.y+r*t.l/2))),uf=(n,e)=>{let t=Math.abs(n.x-e.x)-(n.r?0:n.w/2)-(e.r?0:e.w/2),i=Math.abs(n.y-e.y)-(n.r?0:n.l/2)-(e.r?0:e.l/2);return(t>0||i>0?Math.hypot(Math.max(t,0),Math.max(i,0)):Math.max(t,i))-(n.r||0)-(e.r||0)},mf=n=>n.type==="Texto"||n.mesh==="Texto"?n.text.length:n.type==="Rejilla"?pf(n).length:n.place==="En las esquinas"?4:n.place==="En c\xEDrculo"?n.count:n.cols*n.rows;function Db(n,e,t){if(n.base!=="Perfil en L"||e.face===t.face)return!1;e.face==="Ala vertical"&&([e,t]=[t,e]);let{pared:i}=jt,a=s=>s.type==="Texto"?s.carve:s.type==="Pesta\xF1a"?Xc(s).alto:s.rise,r=s=>s.r?[s.r,s.r]:[s.w/2,s.l/2];return Ui(n,e).some(s=>{let[o,l]=r(s);return Ui(n,t).some(c=>{let[u,d]=r(c);return Math.abs(s.x-c.x)-o-u<i&&n.width-n.wall-a(t)-(s.y+l)<i&&c.y-d-(n.wall+a(e))<i})})}function Lb(n,e){let t=r=>{let s={...e,size:r/10};return sl(n,s,Ui(n,s)[0])>=jt.pared-1e-9},i=0,a=Math.round(e.size*10);for(;a-i>1;){let r=i+a>>1;t(r)?i=r:a=r}return i/10}var Nb=n=>n.mesh==="Texto"?Jo(n.text,n.size).area:pf(n).reduce((e,t)=>e+(t.r?Math.PI*t.r**2:t.p?Us([t.p]):t.w*t.l),0),Tg=(n,e)=>(t,i)=>Ke(t.split(" ").map(a=>a.startsWith("=")?a.slice(1):tt(e,a)).join(" "),qt(n,e)+". "+i);function Ob(n){let{pared:e}=jt,t=n.base==="Perfil en L",i=n.base==="Caja abierta",a={Cilindro:"outer",Hex\u00E1gono:"flat"}[n.base]||"length width",r=Math.min(...a.split(" ").map(p=>n[p])),s=p=>Oi(n,p)>0,o=p=>le(Math.max(0,Math.floor(p*10+1e-6)/10)),l=(p,f,m,x)=>{s(p)&&n[p+"R"]>m+1e-9&&Ke(p+"R "+x,f+": "+le(n[p+"R"])+" mm no cabe. El m\xE1ximo es "+o(m)+" mm.")},c=(p,f,m,x)=>{n[p]>m+1e-9&&Ke(p+" "+x,f+": "+le(n[p])+" mm no cabe. El m\xE1ximo es "+o(m)+" mm.")};if(t){let p=Math.min(n.width,n.height)-n.wall;c("wall","Espesor",Math.min(n.width,n.height)-1,"width height"),l("inner","\xC1ngulo interior",p-e,"width height wall"),l("corner","Puntas de las alas",Math.min(n.length/2,p)-e,"length width height wall"),Oi(n,"inner")+Oi(n,"corner")>p-e+1e-9&&Ke("innerR cornerR","El \xE1ngulo interior y las puntas de las alas suman "+le(Oi(n,"inner")+Oi(n,"corner"))+" mm. El m\xE1ximo es "+o(p-e)+" mm.");return}let u=(p,f,m)=>n[p]==="Chafl\xE1n"?f+m-Math.SQRT2*e:f+m-e+Math.sqrt(2*(f-e)*(m-e));i&&(c("wall","Espesor de las paredes",(r-1)/2,a),c("floor","Espesor del suelo",n.height-1,"height"),l("corner","Esquinas",u("corner",n.wall,n.wall),"wall")),n.corner!==void 0&&l("corner","Esquinas",r/2-e,a);for(let[p,f]of[["top","Borde superior"],["bottom","Borde inferior"]])if(l(p,f,Math.min(r/2-e,n.height-e),a+" height"),s(p)&&s("corner")){let m=n.corner==="Chafl\xE1n"?Math.min(n.cornerR,Math.floor((r-2*n.cornerR-.1)/.8285*10+1e-6)/10):n[p]==="Chafl\xE1n"?Math.round((n.cornerR-.1)*10)/10:n.cornerR;n[p+"R"]>m+1e-9&&Ke(p+"R cornerR",f+": "+le(n[p+"R"])+" mm no cabe. Con esquinas de "+le(n.cornerR)+" mm, el m\xE1ximo es "+le(m)+" mm.")}if(i){let p=Oi(n,"corner"),f=n.wall,m=n.corner==="Chafl\xE1n"?Math.min(f,(2*f-p)/Math.SQRT2):p>f?p-Math.SQRT2*(p-f):f;l("bottom","Borde inferior",u("bottom",Math.max(m,e),n.floor),"wall floor")}let d=Oi(n,"top")+Oi(n,"bottom");d>n.height-e+1e-9&&Ke("topR bottomR height","Los bordes superior e inferior suman "+le(d)+" mm. Deben dejar al menos "+le(e)+" mm de los "+le(n.height)+" mm de altura.")}var yg=4,Ub={PLA:1.5,PETG:2.5,"ABS/ASA":2};function wg(n,e){let{pared:t}=jt,i=Hn(n,e),a=Tg(n,e),r=is(n,i),s=" ="+Object.keys(Ki[n.base][i.face].fondo).join(" ="),o=i.type!=="Saliente"||i.bore==="Con taladro",l=r.fondo+(i.type==="Saliente"?i.rise:0),c=(r.rect?Object.keys(Ki[n.base][i.face].rect[2]).concat(Object.keys(Ki[n.base][i.face].rect[3])):[n.base==="Cilindro"?"outer":"flat"]).map(m=>" ="+m).join("");if(o&&i.end==="Ciego"&&i.depth>l-t+1e-9&&a("depth"+s,"La profundidad debe dejar "+le(t)+" mm de fondo. El m\xE1ximo es "+le(Math.max(0,l-t))+" mm."),i.type==="Texto"&&i.mode==="Grabado"&&i.carve>r.fondo-t+1e-9&&a("carve"+s,"El grabado debe dejar "+le(t)+" mm de fondo. El m\xE1ximo es "+le(Math.max(0,r.fondo-t))+" mm."),i.seat==="Avellanado"){i.sink<=i.d&&a("sink d","El avellanado de "+le(i.sink)+" mm debe ser mayor que el taladro de "+le(i.d)+" mm.");let m=i.end==="Ciego"?i.depth:r.fondo;(i.sink-i.d)/2>=m-1e-6&&a("sink d depth"+s,"El avellanado llega a "+le((i.sink-i.d)/2)+" mm de profundidad y debe quedar por encima de "+le(m)+" mm.")}if(i.type==="Pesta\xF1a"){let{dobla:m}=Xc(i);m>yg&&a("tt hook under board","La pesta\xF1a se doblar\xEDa un "+le(Number(m.toFixed(1)))+" % y se partir\xEDa. El m\xE1ximo es "+yg+" %: sube los apoyos o reduce el grosor o el gancho.")}let u=Ui(n,i),d=u[0],p=d.r?2*d.r:d.w,f=d.r?2*d.r:d.l;if(i.bore==="Con taladro"&&i.bd>Math.min(p,f)-2*t+1e-9&&a("bd "+(d.r?"d":"w l"),"El taladro de "+le(i.bd)+" mm debe dejar "+le(t)+" mm de pared en el saliente."),i.type==="Rejilla"){let m=i.ang*Math.PI/180,x=i.mesh==="Agujeros"?Math.min(i.w,i.l):i.dir==="A lo largo de X"?i.l:i.w*Math.abs(Math.cos(m))+i.l*Math.abs(Math.sin(m));i.mesh!=="Texto"&&(i.opening>x+1e-9||!pf(i).length)&&a("opening w l","La abertura de "+le(i.opening)+" mm no cabe en la rejilla.")}else if(i.place==="En c\xEDrculo"){let m=i.pcd*Math.sin(Math.PI/i.count);m<p+t&&a("pcd count d","Los taladros se tocan: hay "+le(Number(m.toFixed(2)))+" mm entre centros y hacen falta "+le(p+t)+" mm.")}else i.place==="En las esquinas"?Math.min(r.rect[2]-r.rect[0]-2*i.margin-p,r.rect[3]-r.rect[1]-2*i.margin-f)<t-1e-9&&a("margin"+c,"Los de las esquinas se tocan. Reduce el margen."):(i.cols>1&&i.px<p+t-1e-9&&a("px cols","El paso X debe ser de al menos "+le(p+t)+" mm para que no se toquen."),i.rows>1&&i.py<f+t-1e-9&&a("py rows","El paso Y debe ser de al menos "+le(f+t)+" mm para que no se toquen."));if(Math.min(...u.map(m=>i.bore==="Con taladro"?Math.min(sl(n,i,m),sl(n,i,m,i.bd/2)):sl(n,i,m)))<t-1e-9){let m=i.place==="En las esquinas"?"margin":i.place==="En c\xEDrculo"?"pcd":i.place==="Centrado"?d.r?"d":i.type==="Texto"?"size":i.type==="Pesta\xF1a"?"tw look":"w l":"x y";if(i.mesh==="Texto"){let x=Lb(n,i);a("text size x y"+c,x<ts?"\xAB"+i.text+"\xBB no cabe calado ah\xED: la letra m\xE1s peque\xF1a que se imprime bien es de "+ts+" mm. Usa menos letras, otra posici\xF3n o una cara mayor.":"\xAB"+i.text+"\xBB de "+le(i.size)+" mm no cabe calado ah\xED. El tama\xF1o m\xE1ximo es "+le(x)+" mm.")}a(m+c,"No cabe en la cara: debe quedar a "+le(t)+" mm o m\xE1s del borde.")}for(let m of en(n)){if(m===e)continue;let x=Hn(n,m);!Ji(i)&&!Ji(x)||(x.face===i.face?Ui(n,x).some(h=>u.some(g=>uf(g,h)<t-1e-9)):Ji(i)&&Ji(x)&&Db(n,i,x))&&a(i.place==="En las esquinas"?"margin":i.place==="Centrado"?"place":"x y","Se cruza con \xAB"+qt(n,m)+"\xBB. Deja al menos "+le(t)+" mm entre las dos.")}}function Cg(n){let{maxOperaciones:e,maxAgujeros:t}=jt,i=en(n);Ob(n),i.length>e&&Ke("base","La pieza admite "+e+" operaciones y tiene "+i.length+".");let a=0;for(let r of i)wg(n,r),a+=mf(Hn(n,r)),a>t&&Tg(n,r)("cols rows count opening bar","La pieza admite "+t+" formas repetidas en total y con esta operaci\xF3n suma "+a+".")}function Rg(n,e){if(!en(n).includes(e))return[];let t=Hn(n,e),i=is(n,t),a=Ui(n,t),[r]=a,s=r.r?2*r.r:r.w,o=r.r?2*r.r:r.l,l=r.r||t.shape==="Redondeados"?Math.min(s,o)/2:0,c=l?Array.from({length:48},(u,d)=>{let p=2*Math.PI*(d+.5)/48,f=Math.cos(p),m=Math.sin(p);return[l*f+Math.sign(f)*(s/2-l),l*m+Math.sign(m)*(o/2-l)]}):[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,d])=>[u*s/2,d*o/2]);return a.map(({x:u,y:d})=>c.map(([p,f])=>Pb(i,u+p,d+f)))}function Ig(n,e,t="PLA"){let i=2*e,a=[],r=[],s=en(n).map(l=>({n:l,o:Hn(n,l)})),o=l=>l>1e-6&&l<i-1e-9;for(let[l,c]of[["wall","Espesor"],["floor","Suelo"]])o(n[l])&&a.push(c+": "+le(n[l])+" mm es una pared fina.");return s.forEach(({n:l,o:c},u)=>{let d=Ui(n,c);if(o(Math.min(...d.map(p=>sl(n,c,p))))&&a.push(qt(n,l)+": queda una pared fina hasta el borde."),c.type==="Rejilla"&&qc(n.base,c.face)&&(c.mesh==="Ranuras"&&c.dir==="A lo largo de X"&&r.push(qt(n,l)+": en una pared, las ranuras horizontales pueden descolgarse al imprimir. Elige \xABA lo largo de Y\xBB para girarlas hasta "+Li+"\xB0."),c.mesh==="Texto"&&c.size>25&&r.push(qt(n,l)+": con letras de m\xE1s de 25 mm en una pared, los trazos horizontales quedan en el aire y pueden descolgarse.")),c.type==="Pesta\xF1a"){let{dobla:p}=Xc(c),f=Ub[t];o(c.tt)&&a.push(qt(n,l)+": "+le(c.tt)+" mm es una pesta\xF1a fina."),f?p>f&&r.push(qt(n,l)+": se dobla un "+le(Number(p.toFixed(1)))+" % al encajar la placa. En "+t+" conviene no pasar del "+le(f)+" %: sube los apoyos o reduce el grosor o el gancho."):r.push(qt(n,l)+": en TPU cede demasiado y no sujeta la placa. Usa otro material.")}c.type==="Rejilla"&&c.mesh!=="Texto"&&o(c.bar)&&a.push(qt(n,l)+": la separaci\xF3n es menor que dos pasadas de boquilla."),c.type!=="Rejilla"&&!Ji(c)&&d.length>1&&o(uf(d[0],d[1]))&&a.push(qt(n,l)+": queda una pared fina entre sus agujeros.");for(let p of s.slice(u+1))p.o.face===c.face&&Ui(n,p.o).some(f=>d.some(m=>o(uf(m,f))))&&a.push(qt(n,l)+" y "+qt(n,p.n)+": queda una pared fina entre las dos.")}),[...a.map(l=>l+" Se recomienda "+le(i)+" mm o m\xE1s con esta boquilla."),...r]}function qs(n,e){let t=Hn(n,e),i={Centrado:"en el centro","Desde los bordes":"X "+le(t.x)+", Y "+le(t.y),"Desde el centro":"X "+le(t.x)+", Y "+le(t.y),"En las esquinas":"4 esquinas, a "+le(t.margin)+" mm","En c\xEDrculo":t.count+" en c\xEDrculo de \xD8 "+le(t.pcd)}[t.place],a=t.type==="Texto"||t.mesh==="Texto"?"\xAB"+t.text+"\xBB "+le(t.size)+" mm":t.type==="Pesta\xF1a"?"gancho hacia "+{Izquierda:"la izquierda",Derecha:"la derecha",Delante:"delante",Detr\u00E1s:"detr\xE1s"}[t.look]+" \xB7 placa de "+le(t.board)+" a "+le(t.under)+" mm de alto":t.type==="Taladro"||t.form==="Cil\xEDndrico"?"\xD8 "+le(t.d):le(t.w)+" \xD7 "+le(t.l),r=t.place!=="En las esquinas"&&t.place!=="En c\xEDrculo"&&t.cols*t.rows>1?" \xB7 "+t.cols+" \xD7 "+t.rows:"",s=t.type==="Pesta\xF1a"?" \xB7 ancho "+le(t.tw):Ji(t)?" \xB7 alto "+le(t.rise??t.carve):t.type==="Texto"?" \xB7 grabado "+le(t.carve):t.end==="Ciego"?" \xB7 prof. "+le(t.depth):"",o=t.type==="Rejilla"?(t.mesh==="Ranuras"&&t.ang&&t.dir!=="A lo largo de X"?" \xB7 "+le(t.ang)+"\xB0":"")+" \xB7 paso de aire "+le(Math.round(Nb(t)))+" mm\xB2":"";return a+o+s+r+" \xB7 "+(ga(n.base,t.type).length>1&&t.face!==ga(n.base)[0]?t.face.toLowerCase()+", ":"")+i}var Fb={id:"libre",name:"Pieza nueva",goal:"Dise\xF1ar una pieza propia a partir de una base y sus operaciones.",level:1},Pg=n=>({...Fb,params:Vs(n??jc())});var Jn=(n,e,t,i,a,r,s=.1)=>({id:n,label:e,value:t,min:i,max:a,step:s,help:r}),Dg=xt(Jn("outer","Di\xE1metro exterior",22,6,100,"Mide de borde a borde pasando por el centro."),Wt),Yc=xt(Jn("bore","Di\xE1metro del taladro",6,1,60,"Comprueba el agujero con las mordazas interiores."),Wt),as=xt(Jn("height","Altura",12,1,70,"Distancia entre las dos caras de apoyo."),Wt),fr=(n,e,t,i)=>({id:n,name:e,goal:t,params:i,level:1}),wn=[fr("casquillo","Casquillo","Distinguir di\xE1metro, espesor radial y longitud.",[Dg,Yc,as]),fr("arandela","Arandela","Relacionar los dos di\xE1metros con la superficie de apoyo.",[Dg,Yc,{...as,value:2}]),fr("hex","Distanciador hexagonal","Distinguir la medida entre caras de la medida entre v\xE9rtices.",[xt(Jn("flat","Distancia entre caras",12,4,55,"Es la abertura nominal de la llave."),Wt),Yc,as]),fr("placa","Placa perforada","Distribuir una matriz y comprobar el avellanado a 90\xB0.",[xt(Jn("cols","Columnas",3,1,6,"N\xFAmero de centros en X.",1),8),xt(Jn("rows","Filas",2,1,6,"N\xFAmero de centros en Y.",1),8),xt(Jn("pitch","Paso entre centros",15,5,35,"Separaci\xF3n en ambos ejes."),Wt),{...Yc,value:4},xt(Jn("sink","Di\xE1metro de avellanado",8,2,25,"Di\xE1metro superior del asiento c\xF3nico."),200),{...as,value:4}]),fr("llavero","Llavero","Comparar texto a\xF1adido y material retirado.",[{id:"text",label:"Inscripci\xF3n",value:"FP",help:"De 1 a 12 letras o cifras."},{id:"mode",label:"Acabado",value:"Relieve",choices:["Relieve","Grabado"]},xt(Jn("font","Tama\xF1o de letra",8,4,15,"Altura tipogr\xE1fica nominal."),100),{...as,value:3},Jn("depth","Altura o profundidad del texto",.6,.2,2,"Usa un m\xFAltiplo de la altura de capa.")]),fr("viga","Probeta de flexi\xF3n","Contrastar la flecha calculada con la de una barra impresa.",[xt(Jn("length","Longitud total",120,20,300,"Reserva material para el empotramiento o el apoyo."),Wt),xt(Jn("width","Ancho",20,3,60,"Dimensi\xF3n de la secci\xF3n perpendicular al canto."),Wt),{...as,value:10}]),fr("puente","Probeta de puentes y voladizos","Comparar una luz libre y una cara inclinada con la impresi\xF3n real.",[Jn("span","Luz del puente",25,5,60,"Distancia libre entre pilares."),{...as,label:"Altura libre",value:12,min:6,max:30,antes:30},Jn("angle","\xC1ngulo desde la vertical (\xB0)",45,15,65,"Inclinaci\xF3n de la cara externa.",1)]),...fg,...og,fr("calibre","Galga de holguras","Comparar diez encajes con un pasador de \xD8 5 mm.",[Jn("height","Espesor de la galga",4,2,8,"Imprime la galga y el pasador en la misma placa.")])],hn=(n,e)=>n==="libre"?Pg(e):wn.find(t=>t.id===n);function Xs(n){return Object.fromEntries(n.params.map(e=>[e.id,e.value]))}var $c=(n,e)=>({...Object.fromEntries(n.params.filter(t=>t.nueva).map(t=>[t.id,t.value])),...e});function Lg(n,e){for(let i of n.params){let a=e[i.id];typeof i.value=="number"&&(Number.isFinite(a)||Ke(i.id,"Revisa "+i.label+". Introduce un n\xFAmero entre "+le(i.min)+" y "+le(i.max)+"."),(a<i.min||a>i.max)&&Ke(i.id,"Revisa "+i.label+". Valor introducido: "+le(a)+". El intervalo permitido es de "+le(i.min)+" a "+le(i.max)+"."+(i.motivo?" "+i.motivo:"")),i.step===1&&!Number.isInteger(a)&&Ke(i.id,i.label+" requiere un entero. Has indicado "+le(a)+".")),i.choices&&!i.choices.includes(a)&&Ke(i.id,i.label+". Elige "+i.choices.join(" / ")+"."),/(^|_)text$/.test(i.id)&&(typeof a!="string"||!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{1,12}$/.test(a)||!a.trim())&&Ke(i.id,n.id!=="llavero"?i.label+" admite de 1 a 12 letras, cifras, espacios o guiones y debe contener alg\xFAn car\xE1cter visible.":"La inscripci\xF3n admite de 1 a 12 letras, cifras, espacios o guiones y debe contener alg\xFAn car\xE1cter visible. Longitud introducida: "+(a?.length??0)+".")}if(n.id==="libre")return Cg(e);cg(n.id,e);let t=e.outer??e.flat;if(t<=e.bore&&Ke("bore "+(e.outer===void 0?"flat":"outer"),"El taladro de "+le(e.bore)+" mm debe ser menor que la dimensi\xF3n exterior de "+le(t)+" mm."),n.id==="placa"){e.sink<e.bore&&Ke("sink bore","El avellanado de "+le(e.sink)+" mm debe medir al menos "+le(e.bore)+" mm, el di\xE1metro del taladro."),e.sink>=e.pitch&&Ke("sink pitch","El avellanado de "+le(e.sink)+" mm debe ser menor que el paso de "+le(e.pitch)+" mm para separar los asientos.");let i=(e.sink-e.bore)/2;i>=e.height&&Ke("sink bore height","El asiento alcanza "+le(i)+" mm de profundidad y el espesor es "+le(e.height)+" mm. Debe quedar un tramo cil\xEDndrico.")}e.mode==="Grabado"&&e.depth>=e.height&&Ke("depth height mode","El grabado de "+le(e.depth)+" mm debe ser menos profundo que el espesor de "+le(e.height)+" mm.")}var Kn={puenteLibre:10,puente:20,repisa:1.5,soporte:10,isla:.5,apoyo:5,vuelco:.025,separacion:5},gf=.05,xf=.25,Ng=Math.SQRT1_2+.0125,yf={"+Z":[0,0,1],"-Z":[0,0,-1],"+Y":[0,1,0],"-Y":[0,-1,0],"+X":[1,0,0],"-X":[-1,0,0]},ll="+Z",Bb=n=>[Math.cos(n*Math.PI/180),Math.sin(n*Math.PI/180),0],vf={"30\xB0":30,"210\xB0":210,"150\xB0":150,"330\xB0":330},zb=n=>Object.hasOwn(yf,n)?yf[n]:Object.hasOwn(vf,n)?Bb(vf[n]):null,kb=(n,e)=>[...Object.keys(yf),...n==="libre"&&e?.base==="Hex\xE1gono"?Object.keys(vf):[]],Gb={"+Z":"inferior","-Z":"superior","+Y":"frontal","-Y":"trasera","+X":"izquierda","-X":"derecha"},Hb={"+Z":"inferior","-Z":"superior","+Y":"lado 1","150\xB0":"lado 2","210\xB0":"lado 3","-Y":"lado 4","330\xB0":"lado 5","30\xB0":"lado 6","+X":"arista izquierda","-X":"arista derecha"},Fg=(n,e,t)=>(e==="libre"&&t?.base==="Hex\xE1gono"?Hb:Gb)[n],Bg=n=>n==="bisagra",cl=n=>["bisagra","puente"].includes(n)?"siempre":n==="viga"?"ensayo":"",Vb={carril:["+Z","-Z"],abrazadera:["+Z","-Z"]},_f=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Og=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function Jc(n){let e=zb(n),t=e[2]<-.5||e[0]<-1e-9||Math.abs(e[0])<1e-9&&e[1]<-.5,i=t?e.map(s=>-s||0):e,a=i[2]>.5?[1,0,0]:(s=>s.map(o=>o/Math.hypot(...s)))(_f([0,0,1],i)),r=_f(i,a);return t?[a,r.map(s=>-s||0),e]:[a,r,i]}var Wb=[["+Z","-Z"],["+Y","-Y"],["+X","-X"],["30\xB0","210\xB0"],["330\xB0","150\xB0"]];function qb({vertices:n,normals:e,triangles:t}){let i=new Uint8Array(t.length/3);for(let a=0;a<t.length;a+=3){let[r,s,o]=[t[a]*3,t[a+1]*3,t[a+2]*3],l=_f([n[s]-n[r],n[s+1]-n[r+1],n[s+2]-n[r+2]],[n[o]-n[r],n[o+1]-n[r+1],n[o+2]-n[r+2]]),c=Math.hypot(...l);c>1e-12&&[r,s,o].every(u=>(l[0]*e[u]+l[1]*e[u+1]+l[2]*e[u+2])/c/Math.hypot(e[u],e[u+1],e[u+2])>.99999)&&(i[a/3]=1)}return i}function Xb(n){let e=n.reduce((u,d)=>u+d.vertices.length,0),t=n.reduce((u,d)=>u+d.triangles.length,0),i=new Float64Array(e),a=new Uint32Array(t),r=new Uint8Array(t/3),s=0,o=0;for(let u of n){i.set(u.vertices,s);for(let d=0;d<u.triangles.length;d++)a[o+d]=u.triangles[d]+s/3;r.set(u.planas||qb(u),o/3),s+=u.vertices.length,o+=u.triangles.length}let l=0,c=[0,0,0];for(let u=0;u<t;u+=3){let[d,p,f]=[a[u]*3,a[u+1]*3,a[u+2]*3],m=(i[d]*(i[p+1]*i[f+2]-i[p+2]*i[f+1])+i[d+1]*(i[p+2]*i[f]-i[p]*i[f+2])+i[d+2]*(i[p]*i[f+1]-i[p+1]*i[f]))/6;l+=m;for(let x=0;x<3;x++)c[x]+=m*(i[d+x]+i[p+x]+i[f+x])/4}return{V:i,T:a,plana:r,volumen:l,centro:c.map(u=>u/l)}}function Kc(n,e){let t=new Float64Array(n.length),[i,a,r]=e;for(let s=0;s<n.length;s+=3){let o=n[s],l=n[s+1],c=n[s+2];t[s]=i[0]*o+i[1]*l+i[2]*c,t[s+1]=a[0]*o+a[1]*l+a[2]*c,t[s+2]=r[0]*o+r[1]*l+r[2]*c}return t}function jb(n){let e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(let i=0;i<n.length;i+=3)for(let a=0;a<3;a++){let r=n[i+a];r<e[a]&&(e[a]=r),r>t[a]&&(t[a]=r)}return{lo:e,hi:t,tam:t.map((i,a)=>i-e[a])}}var Yb=n=>n<=64?.25:.5*Math.ceil(n/260);function $b(n,{T:e,plana:t},i){let{lo:a,hi:r,tam:s}=jb(n),o=Yb(Math.max(s[0],s[1])),l=Math.ceil(s[0]/o-1e-6)+2,c=Math.ceil(s[1]/o-1e-6)+2,u=(a[0]+r[0])/2-(l-1)*o/2,d=(a[1]+r[1])/2-(c-1)*o/2,p=65536,f=0,m=new Uint32Array(p),x=new Float32Array(p),h=new Float32Array(p),g=new Uint8Array(p),y=()=>{let w=(L,z)=>{let I=new L(p*2);return I.set(z),I};m=w(Uint32Array,m),x=w(Float32Array,x),h=w(Float32Array,h),g=w(Uint8Array,g),p*=2},S=new Uint32Array(l*c+1);for(let w=0;w<e.length;w+=3){let L=e[w]*3,z=e[w+1]*3,I=e[w+2]*3,X=n[L],G=n[L+1],W=n[L+2],Z=n[z]-X,ne=n[z+1]-G,ue=n[z+2]-W,E=n[I]-X,D=n[I+1]-G,V=n[I+2]-W,K=ne*V-ue*D,J=ue*E-Z*V,re=Z*D-ne*E,Ae=Math.hypot(K,J,re);if(Ae<1e-12||Math.abs(re)<1e-7*Ae)continue;let Ce=n[z+1],Le=n[I+1],Be=Math.min(G,Ce,Le),me=Math.max(G,Ce,Le);for(let ve=Math.max(0,Math.ceil((Be-d)/o));ve<c;ve++){let be=d+ve*o;if(be>me)break;let De=1/0,Re=-1/0;for(let Q=0;Q<3;Q++){let de=Q===0?L:Q===1?z:I,Se=Q===0?z:Q===1?I:L;if(n[de+1]>be==n[Se+1]>be)continue;if(n[de+1]>n[Se+1]||n[de+1]===n[Se+1]&&n[de]>n[Se]){let ke=de;de=Se,Se=ke}let ye=n[de]+(n[Se]-n[de])*(be-n[de+1])/(n[Se+1]-n[de+1]);ye<De&&(De=ye),ye>Re&&(Re=ye)}if(Re!==-1/0)for(let Q=Math.max(0,Math.ceil((De-u)/o));Q<l;Q++){let de=u+Q*o;if(de>=Re)break;f===p&&y();let Se=ve*l+Q;m[f]=Se,x[f]=W-(K*(de-X)+J*(be-G))/re-a[2],h[f]=re/Ae,g[f]=t[w/3],f++,S[Se+1]++}}}for(let w=0;w<l*c;w++)S[w+1]+=S[w];let _=new Uint32Array(f),M=S.slice(0,l*c);for(let w=0;w<f;w++){let L=M[m[w]]++,z=S[m[w]];for(;L>z&&(x[_[L-1]]>x[w]||x[_[L-1]]===x[w]&&h[_[L-1]]>0&&h[w]<0);)_[L]=_[L-1],L--;_[L]=w}let C=new Uint32Array(l*c+1),v=new Float32Array(f),A=new Float32Array(f),B=new Float32Array(f),P=new Float32Array(f),U=new Uint8Array(f),j=new Uint8Array(f),O=0;for(let w=0;w<l*c;w++){C[w]=O;let L=0;for(let z=S[w];z<S[w+1];z++){let I=_[z];h[I]<0?L++===0&&(i&&O>C[w]&&x[I]-A[O-1]<=i?O--:(v[O]=x[I],B[O]=-h[I],U[O]=g[I])):L&&--L===0&&(A[O]=x[I],P[O]=h[I],j[O]=g[I],O++)}}return C[l*c]=O,{nx:l,ny:c,ox:u,oy:d,paso:o,tam:s,lo:a,ini:C,n:O,z0:v,z1:A,n0:B,n1:P,p0:U,p1:j}}var Ug=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];function Zb(n,e,t){let{nx:i,ny:a,paso:r,ini:s,n:o}=n,l=n.tam[2],c=new Float32Array(o),u=new Float32Array(o),d=new Float32Array(o),p=new Uint8Array(o);if(!e)c.set(n.z0.subarray(0,o)),u.set(n.z1.subarray(0,o)),d.set(n.n0.subarray(0,o)),p.set(n.p0.subarray(0,o));else for(let O=0;O<i*a;O++)for(let w=s[O],L=s[O+1]-1;w<s[O+1];w++,L--)c[w]=l-n.z1[L],u[w]=l-n.z0[L],d[w]=n.n1[L],p[w]=n.p1[L];let f=Ug.map(([O,w])=>{let L=new Float32Array(o),z=O+w*i,I=(O&&w?Math.SQRT2:1)*r,X=1.2*I+gf,G=z>0;for(let W=0;W<i*a;W++){let Z=G?i*a-1-W:W;for(let ne=s[Z];ne<s[Z+1];ne++){let ue=c[ne];if(ue<=xf)continue;let E=Math.max(ue-I,xf),D=Z+z,V=-1,K=X,J=!1;for(let re=s[D];re<s[D+1];re++){if(c[re]<=E+.001&&u[re]>E){J=!0;break}let Ae=Math.abs(c[re]-ue);Ae<=K&&(K=Ae,V=re)}L[ne]=J?I/2:V<0?-I/2:L[V]>0?L[V]+I:L[V]-I}}return L}),m=r*r,x=e?-1:1,h=0,g=0,y=0,S=0,_=0,M=0,C=1/0,v=0,A=[],B=new Map,P=new Uint8Array(o);for(let O=0;O<a;O++)for(let w=O*i,L=0;L<i;L++,w++)for(let z=s[w];z<s[w+1];z++){let I=c[z];if(I<=xf){if(I<=gf&&p[z]&&d[z]>.9999){M++;let Z=n.ox+L*r,ne=x*(n.oy+O*r),ue=B.get(ne);ue?(Z<ue[0]&&(ue[0]=Z),Z>ue[1]&&(ue[1]=Z)):B.set(ne,[Z,Z])}continue}let X=!0;for(let Z of f)if(Z[z]>0){X=!1;break}if(X&&(P[z]=1),d[z]<=Ng)continue;let G=1/0,W=1/0;for(let Z=0;Z<8;Z+=2){let ne=f[Z][z],ue=f[Z+1][z],E=Math.abs(ne)+Math.abs(ue);ne>0&&ue>0?E<G&&(G=E):(ne>0||ue>0)&&E<W&&(W=E)}G<=Kn.puente+.01?(g++,G>S&&(S=G)):W<=Kn.repisa+.01?y++:(h++,I<C&&(C=I),I>v&&(v=I),A.push(n.ox+L*r,x*(n.oy+O*r),I))}for(let O=0;O<i*a;O++)for(let w=s[O];w<s[O+1];w++)if(P[w]===1){let L=[[O,w]];P[w]=2;let z=!1,I=0;for(;I<L.length;){let[X,G]=L[I++];for(let[W,Z]of Ug){let ne=X+W+Z*i,ue=1.2*(W&&Z?Math.SQRT2:1)*r+gf;for(let E=s[ne];E<s[ne+1];E++)Math.abs(c[E]-c[G])<=ue&&(P[E]?P[E]===1&&(P[E]=2,L.push([ne,E])):z=!0)}}if(!z){_+=L.length;for(let[X,G]of L)if(d[G]<=Ng){let W=X%i,Z=(X-W)/i,ne=c[G];ne<C&&(C=ne),ne>v&&(v=ne),A.push(n.ox+W*r,x*(n.oy+Z*r),ne)}}}let U=[t[0],t[1]],j=Jb(B,U);return{tam:n.tam.slice(),paso:r,suelo:e?-n.lo[2]-l:n.lo[2],soporte:h*m,isla:_*m,puente:g*m,repisa:y*m,luz:S,apoyo:M*m,...j,bajo:A.length?C:null,alto:A.length?v:null,zona:Float32Array.from(A)}}var zg=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]);function kg(n){let e=n.sort((i,a)=>i[0]-a[0]||i[1]-a[1]),t=i=>{let a=[];for(let r of i){for(;a.length>1&&zg(a.at(-2),a.at(-1),r)<=1e-9;)a.pop();a.push(r)}return a.pop(),a};return[...t(e),...t([...e].reverse())]}function Jb(n,e){let t=kg([...n].flatMap(([a,[r,s]])=>r===s?[[r,a]]:[[r,a],[s,a]]));if(t.length<3)return{margen:-1};let i=1/0;return t.forEach((a,r)=>{let s=t[(r+1)%t.length];i=Math.min(i,zg(a,s,e)/Math.hypot(s[0]-a[0],s[1]-a[1]))}),{margen:i}}function Kb(n,e,t=0){let i={};for(let[a,r]of Wb){if(!e.includes(a)&&!e.includes(r))continue;let s=Jc(a),o=Kc(n.V,s),l=$b(o,n,t);for(let[c,u]of[[a,!1],[r,!0]])if(e.includes(c)){let d=Jc(c),p=[Og(d[0],n.centro),Og(d[1],n.centro)];i[c]={clave:c,...Zb(l,u,p)}}}return Object.fromEntries(e.map(a=>[a,i[a]]))}var ya=n=>n.soporte>=Kn.soporte||n.isla>=Kn.isla?Math.max(n.soporte,n.isla):0,Ys=n=>!ya(n)&&n.soporte>=1,Gg=n=>n.apoyo>=Kn.apoyo&&n.margen>=Kn.vuelco*n.tam[2],bf=n=>n.tam[2]>=60&&n.tam[2]>4*Math.min(n.tam[0],n.tam[1]);function js(n,[e,t],i=0){let a=r=>{let[s,o,l,c]=Zc(n,r);return l-s<=e+.001&&c-o<=t+.001};if(a(i))return i;if(a(i+90))return(i+90)%360;for(let r=1;r<90;r++)for(let s of[i+r,i-r])if(a(s))return(s+360)%360;return null}function Zc(n,e){let t=e*Math.PI/180,i=e%90?Math.cos(t):Math.round(Math.cos(t)),a=e%90?Math.sin(t):Math.round(Math.sin(t)),r=1/0,s=1/0,o=-1/0,l=-1/0;for(let[c,u]of n){let d=c*i-u*a,p=c*a+u*i;d<r&&(r=d),d>o&&(o=d),p<s&&(s=p),p>l&&(l=p)}return[r,s,o,l]}var Sf=(n,e)=>[[0,0],[n,0],[n,e],[0,e]];function Qb(n,{cabe:e=()=>!0,carga:t=null}={}){let i=n[ll],a=p=>p.some(f=>f===i),r=Object.values(n),s=[],o=(p,f)=>{!f.length||f.length===r.length||(a(r)&&!a(f)&&s.push(p),r=f)};o("cabe",r.filter(e)),o("vuelca",r.filter(Gg));let l=r.filter(p=>!ya(p));if(l.length)o("soportes",l);else if(a(r)){let p=r.filter(m=>ya(m)<ya(i)/2&&m.apoyo>=i.apoyo/2),f=Math.min(...p.map(ya));o("menos",p.length?p.filter(m=>ya(m)<=f*1.1):[i])}else{let p=Math.min(...r.map(ya));o("menos",r.filter(f=>ya(f)<=p*1.1))}o("estrecha",r.filter(p=>!bf(p))),t&&o("carga",r.filter(p=>t.includes(p.clave)));let c=Math.min(...r.map(p=>p.puente)),u=Math.max(5,.02*i.tam[0]*i.tam[1]);o("puentes",r.filter(p=>p.puente<=c+u||p===i&&(p.luz<=Kn.puenteLibre+.01||p.puente<=2*c)));let d=Math.min(...r.map(p=>p.tam[2]));return o("altura",r.filter(p=>p.tam[2]<=d+Math.max(.5,.1*d))),{clave:a(r)?ll:r[0].clave,motivo:s[0]||""}}var eS=(n,e)=>Bg(n)?[{nombre:"Bisagra montada",mallas:e.map((t,i)=>i)}]:e.map((t,i)=>({nombre:t,mallas:[i]}));function Hg(n,e,t){return eS(n,t.map(i=>i.name)).map(i=>{let a=Xb(i.mallas.map(s=>t[s])),r=cl(n)==="siempre"?[ll]:kb(n,e);return{...i,...a,medidas:Kb(a,r,Bg(n)?1:0),contornos:{}}})}var Qc=(n,e)=>n.contornos[e]||=kg((t=>{let i=[];for(let a=0;a<t.length;a+=3)i.push([t[a],t[a+1]]);return i})(Kc(n.V,Jc(e))));function Vg(n,{id:e,values:t,bed:i,rotation:a=0,postura:r}){let s=(l,c)=>c.tam[2]<=i[2]+.001&&(js(Sf(c.tam[0],c.tam[1]),i,a)!==null||js(Qc(l,c.clave),i,a)!==null),o=n.map(l=>{let{clave:c,motivo:u}=cl(e)?{clave:ll,motivo:""}:Qb(l.medidas,{cabe:m=>s(l,m),carga:Vb[e]}),d=cl(e)!=="siempre"&&r?.find(m=>m.cuerpo===l.nombre)?.arriba,p=Object.hasOwn(l.medidas,d||"")?d:c,f=l.medidas[p];return{nombre:l.nombre,mallas:l.mallas,clave:p,recomendada:c,manual:p!==c,motivo:u,cabe:s(l,f),giro:Jc(p),medidas:Object.values(l.medidas).map(({zona:m,...x})=>({...x,cabe:s(l,x),sostiene:Gg(x),pide:ya(x)})),zona:ya(f)||Ys(f)?f.zona:null,volumen:l.volumen}});return{cuerpos:o,...tS(n,o,i,a)}}function tS(n,e,t,i=0){let[a,r]=t,s=Kn.separacion,o=[],l=e.map((x,h)=>{let g=Qc(n[h],x.clave),y=x.cabe?js(g,t,i):null;return y===null&&o.push(h),{i:h,puntos:g,z:n[h].medidas[x.clave].suelo,giros:y===null?[i%360]:[y,...js(g,t,(y+90)%360)===(y+90)%360?[(y+90)%360]:[]]}}),c=(x,h,g,y)=>{let[S,_]=Zc(x.puntos,h);return{cuerpo:x.i,giro:h,x:g-S,y:y-_,z:-x.z||0}};if(!o.length&&e.every(x=>x.clave===ll)&&l.every(x=>x.giros[0]===i%360)){let x=l.map(_=>Zc(_.puntos,i)),h=[0,1].map(_=>Math.min(...x.map(M=>M[_]))).concat([2,3].map(_=>Math.max(...x.map(M=>M[_])))),g=h[2]-h[0],y=h[3]-h[1],S=(_,M)=>_[0]-M[2]>=s-.05||M[0]-_[2]>=s-.05||_[1]-M[3]>=s-.05||M[1]-_[3]>=s-.05;if(g<=a+.001&&y<=r+.001&&x.every((_,M)=>x.every((C,v)=>v<=M||S(_,C))))return{placas:[l.map((_,M)=>c(_,i%360,(a-g)/2+x[M][0]-h[0],(r-y)/2+x[M][1]-h[1]))],fuera:o}}let u=x=>e[x.i].nombre,d=l.filter(x=>!o.includes(x.i)),p=null,f=(x,h)=>{let[g,y,S,_]=Zc(x.puntos,h);return[S-g,_-y]};for(let x of[h=>h.giros[0],h=>h.giros.at(-1),h=>h.giros.toSorted((g,y)=>f(h,g)[1]-f(h,y)[1])[0],h=>h.giros.toSorted((g,y)=>f(h,g)[0]-f(h,y)[0])[0]]){let h=d.map(y=>{let S=x(y),[_,M]=f(y,S);return{d:y,g:S,w:_,h:M}}).sort((y,S)=>S.h-y.h||S.w-y.w||(u(y.d)<u(S.d)?-1:1)),g=[];for(let y of h){let S=!1;for(let _ of g){for(let M of _)if(M.ancho+s+y.w<=a+.001&&y.h<=M.h+1e-6){M.ancho+=s+y.w,M.l.push(y),S=!0;break}if(!S&&_.reduce((M,C)=>M+C.h+s,0)+y.h<=r+.001&&(_.push({h:y.h,ancho:y.w,l:[y]}),S=!0),S)break}S||g.push([{h:y.h,ancho:y.w,l:[y]}])}(!p||g.length<p.length)&&(p=g)}let m=p.map(x=>{let h=(r-x.reduce((g,y)=>g+y.h+s,-s))/2;return x.flatMap(g=>{let y=(a-g.ancho)/2,S=g.l.map(_=>{let M=c(_.d,_.g,y,h+(g.h-_.h)/2);return y+=_.w+s,M});return h+=g.h+s,S})});for(let x of o){let h=l[x],g=h.giros[0],[y,S]=f(h,g);m.push([c(h,g,(a-y)/2,(r-S)/2)])}return{placas:m,fuera:o}}function Mf({vertices:n,triangles:e,normals:t,name:i},a,r){let s=r.giro*Math.PI/180,o=r.giro%90?Math.cos(s):Math.round(Math.cos(s)),l=r.giro%90?Math.sin(s):Math.round(Math.sin(s)),[c,u,d]=a.giro,p=[c.map((x,h)=>x*o-u[h]*l),c.map((x,h)=>x*l+u[h]*o),d],f=[r.x,r.y,r.z],m=Kc(n,p);for(let x=0;x<m.length;x++){let h=x%3,g=m[x]+f[h];m[x]=h===2&&Math.abs(g)<.001?0:g}return{name:i,vertices:m,triangles:e,...t?{normals:Kc(t,p)}:{},giro:p,origen:f}}var fn=(n,e,t,i=!1)=>({s:[n,e,t],redonda:i}),eu=n=>[fn(n.length,n.width,n.height)],Wg=n=>({...n,lados:!0}),qg=n=>n.mount==="Orejetas"?16:0,nS={casquillo:n=>[fn(n.outer,n.outer,n.height,!0)],arandela:n=>[fn(n.outer,n.outer,n.height,!0)],hex:n=>[Wg(fn(n.flat,2*n.flat/Math.sqrt(3),n.height))],placa:n=>[fn(n.cols*n.pitch,n.rows*n.pitch,n.height)],llavero:n=>{let e=Os(n.text,n.font);return[fn(e.w+14,Math.max(12,e.l+6),n.height+(n.mode==="Relieve"?n.depth:0))]},viga:eu,escuadra:eu,organizador:eu,corredera:eu,puente:n=>[fn(n.span+8+n.height*Math.tan(n.angle*Math.PI/180),10,n.height+4)],abrazadera:n=>{let e=n.tube/2+n.gap,t=e+n.wall;return[fn(2*t,t+Math.sqrt(t*t-(.55*e)**2),n.width)]},caja:n=>[fn(n.length+qg(n),n.width,n.height)],carcasa:(n,e)=>{let t=Ni(e||[Fa()],n.margin,n.wall);return[fn(t.W+qg(n),t.D,n.wall+n.stand+Math.max(...t.parts.map(i=>i.component.h))+n.headroom)]},bisagra:n=>{let e=n.pin/2+n.gap+n.wall;return[fn(2*(e+n.leaf)+n.gap,2*e,n.height)]},engranaje:n=>[n.teeth,n.mate].map(e=>fn(n.module*(e+2),n.module*(e+2),n.height,!0)),termica:n=>{let{W:e,D:t,H:i}=Zi(n);return[fn(e,t+(n.mount==="Orejetas"?17:0),i)]},garita:n=>[fn(n.dia,n.dia,Math.max(n.spacing,n.skirt+n.thick),!0)],carril:n=>[fn(n.rail+2*(n.gap+n.spring),2.8+n.arm+n.lip+n.gap+2.6,n.width)],calibre:n=>[fn(62,25,n.height+.4),fn(5,5,n.height+7,!0)],libre:n=>[n.base==="Cilindro"?fn(n.outer,n.outer,n.height,!0):Wg(n.base==="Hex\xE1gono"?fn(2*n.flat/Math.sqrt(3),n.flat,n.height):fn(n.length,n.width,n.height))]},iS=(n,e,t)=>nS[n](e,t);function Xg({s:[n,e,t],redonda:i,lados:a},r){let s=(o,l,c)=>c<=r[2]+1e-6&&(i?Math.max(o,l)<=Math.min(r[0],r[1])+1e-6:js(Sf(o,l),r)!==null);return s(n,e,t)||!!a&&(s(n,t,e)||s(e,t,n))}var Ef=(n,e)=>iS(n.id,{...n.values,...e},n.placements),Af=(n,e)=>Ef(n,e).flatMap(t=>t.s);function Tf(n,e){if(typeof n.max!="number"||!Object.hasOwn(e.values,n.id))return n.max;let t=Math.round((n.max-n.min)/n.step),i=c=>Math.round((n.min+c*n.step)*1e6)/1e6,a=Ef(e,{[n.id]:n.min}),r=a.map(c=>Xg(c,e.bed)),s=c=>Ef(e,{[n.id]:c}).every((u,d)=>r[d]?Xg(u,e.bed):u.s.every((p,f)=>p<=e.bed[f]+1e-6||p<=a[d].s[f]+1e-6));if(s(n.max))return n.max;let o=0,l=t;for(;l-o>1;){let c=o+l>>1;s(i(c))?o=c:l=c}return i(o)}function jg(n,e,t,i){let a=Math.ceil(Math.max(...Af(e,{})));return Af(e,{[n.id]:n.max}).some((s,o)=>Math.abs(s-Af(e,{[n.id]:n.min})[o])>1e-6)?{min:n.min,max:t}:{min:Math.min(i,Math.max(n.min,-a)),max:Math.max(i,Math.min(t,Math.max(a,n.min+n.step)))}}var Yg=n=>"Es lo que cabe en la cama de "+(n.plate==="Personalizada"?"tu impresora":"la "+n.plate)+", de "+n.bed.map(le).join(" \xD7 ")+" mm, girando la pieza si hace falta. Las dem\xE1s cotas tambi\xE9n cuentan.",$g=n=>hn(n.id,n.values).params.some(e=>e.antes!==void 0&&Math.abs(n.values[e.id])>e.antes);var pr=n=>le(Math.round(n*10)/10)+" mm",ul=n=>le(Math.round(n))+" mm\xB2",Kg=(n,e)=>{let t=Fg(n,e.id,e.values);return t.startsWith("lado")||t.startsWith("arista")?"el "+t:"la cara "+t},Zg=(n,e)=>"Apoyada en "+Kg(n,e).replace("el arista","la arista"),tu={cabe:"porque as\xED cabe en la impresora",vuelca:"porque en la postura del dise\xF1o se caer\xEDa",soportes:"porque no necesita soportes",menos:"porque necesita menos soporte",estrecha:"porque en la postura del dise\xF1o queda alta y estrecha",carga:"porque as\xED las capas resisten mejor la carga",altura:"porque queda m\xE1s baja y tarda menos"},nu="Es una pieza alta y estrecha: puede despegarse al imprimir. A\xF1ade un borde de adherencia.",Jg=n=>(n.alto-n.bajo<1?"a "+pr(n.bajo):"entre "+le(Math.round(n.bajo*10)/10)+" y "+pr(n.alto))+" de altura";function aS(n,e){let t=n.medidas.find(c=>c.clave===n.clave),i=n.medidas.find(c=>c.clave==="+Z"),a=[],r=cl(e.id),s="bien",o=c=>{s="mal",a.push(c)},l=c=>{s==="bien"&&(s="aviso"),a.push(c)};if(r==="siempre"&&e.id==="puente")return a.push("Postura fija: sus voladizos son el ensayo. Impr\xEDmela sin soportes."),t.cabe||o("No cabe en la impresora."),t.sostiene||l("Se apoya en poca superficie. A\xF1ade un borde de adherencia."),{estado:s,frases:a};if(t.cabe||o(n.medidas.some(c=>c.cabe)?"En esta postura no cabe en la impresora.":"No cabe en la impresora en ninguna postura."),r==="siempre"?a.push("Se imprime montada, de una vez y sin girar. La holgura entre sus piezas no lleva soportes."):r==="ensayo"?(n.manual?l:c=>a.push(c))(n.manual?"Has cambiado lo que mide el ensayo: la fuerza ya no act\xFAa igual sobre las capas.":"La postura forma parte del ensayo."):n.manual&&a.push(Zg(n.clave,e)+". La has cambiado a mano."),!t.sostiene&&t.cabe&&(n.manual&&n.medidas.some(c=>c.cabe&&c.sostiene)?o:l)(n.manual?"As\xED no se sostiene: se caer\xEDa al imprimir.":"Se apoya en poca superficie. A\xF1ade un borde de adherencia."),t.pide){l("Necesita soportes: "+ul(t.pide)+", "+Jg(t)+". Es la zona naranja de la vista.");let c=n.medidas.filter(d=>d.cabe&&d.sostiene);c.some(d=>!d.pide)?n.manual&&a.push("La postura recomendada no los necesita."):n.medidas.length>1&&a.push("Ninguna postura los evita"+(c.every(d=>d.pide>=t.pide*.95)?"; esta es la que menos pide.":n.manual?".":"; las que piden menos se apoyan peor o apenas mejoran."));let u=rS(n,e);u&&a.push(u)}else if(!r&&!n.manual&&t.cabe){let c=Ys(t),u=n.motivo==="puentes"?"porque evita un puente de "+pr(i.luz):tu[n.motivo]||tu.soportes;a.push(Zg(n.clave,e)+" "+(c&&u===tu.soportes?"porque casi no necesita soportes":u)+"."+(u===tu.soportes?n.motivo==="soportes"?" En la postura del dise\xF1o pedir\xEDa "+ul(i.pide)+".":"":c?"":" No necesita soportes."))}else Ys(t)||a.push("No necesita soportes.");return Ys(t)&&l("Quedan "+ul(t.soporte)+" en el aire, "+Jg(t)+": m\xEDralos en la previsualizaci\xF3n de Bambu Studio."),t.luz>Kn.puenteLibre+.01&&l("Tiene un puente de "+pr(t.luz)+": m\xEDralo en la previsualizaci\xF3n de Bambu Studio."),bf(t)&&l(nu),{estado:s,frases:a}}function rS(n,e){let t=e.values;if(e.id==="garita"){let c=Math.ceil(t.thick+8.81);return"Con un desnivel del alero de 8 mm"+(t.spacing<t.thick+8.81?" y un paso vertical de "+c+" mm":"")+" no har\xEDan falta."}if(e.id==="caja")return t.window>Kn.puente?"Con una ventana de "+Kn.puente+" mm de ancho o menos no har\xEDan falta.":"";if(e.id==="termica")return"Ninguna cota los evita: son las dos repisas donde se apoya la tapa interior.";if(e.id!=="libre"||!n.zona)return"";let i=[];for(let c=0;c<n.zona.length;c+=3*Math.max(1,Math.floor(n.zona.length/3e3)))i.push(sS(n,n.zona[c],n.zona[c+1],n.zona[c+2]));let a={cuantos:0};for(let c of en(t)){let u=Hn(t,c),d=is(t,u),p=Ui(t,u),f=u.rise??u.carve??(u.type==="Pesta\xF1a"?1e3:0),m=Ji(u)?[0,f]:[-1e4,0],x=i.filter(h=>{let g=h.map((M,C)=>M-d.o[C]),[y,S,_]=[d.u,d.v,d.n].map(M=>M[0]*g[0]+M[1]*g[1]+M[2]*g[2]);return _>=m[0]-1&&_<=m[1]+1&&p.some(M=>Math.abs(y-M.x)<=(M.r??M.w/2)+1&&Math.abs(S-M.y)<=(M.r??M.l/2)+1)}).length;x>a.cuantos&&(a={cuantos:x,n:c,o:u})}if((t.bottom==="Redondeo"&&i.filter(c=>c[2]<=t.bottomR).length)>a.cuantos)return n.clave==="+Z"?"Los pide el redondeo del borde inferior: con un chafl\xE1n no har\xEDan falta ah\xED.":"Los pide el redondeo del borde inferior (ahora "+pr(t.bottomR)+"). Se reducen con menos tama\xF1o.";if(a.cuantos<i.length/4)return"";let{o:s,n:o}=a,l="Los pide sobre todo \xAB"+qt(t,o)+"\xBB. ";return s.type==="Pesta\xF1a"?l+"Se reducen con un gancho menor o cambiando la pesta\xF1a de cara.":s.type==="Texto"&&!Ji(s)||!Ji(s)?l+"Se reducen con un hueco m\xE1s estrecho: hasta "+Kn.puente+" mm se salva como puente.":l+"Se reducen con menos altura (ahora "+pr(s.rise??s.carve)+"): hasta "+le(Kn.repisa)+" mm no hacen falta."}function sS(n,e,t,i){let a=n.medidas.find(s=>s.clave===n.clave),r=i+a.suelo;return[0,1,2].map(s=>n.giro[0][s]*e+n.giro[1][s]*t+n.giro[2][s]*r)}function oS(n){return[...n.cabe?n.sostiene?[n.pide?"soportes "+ul(n.pide):Ys(n)?ul(n.soporte)+" en el aire":n.luz>Kn.puenteLibre+.01?"puente de "+pr(n.luz):"sin soportes"]:["no se sostiene"]:["no cabe"],pr(n.tam[2])+" de alto"].join(" \xB7 ")}function lS(n,e,t){if(t!=="X1 / P1")return!1;let i=[[0,0],[18,0],[18,28],[0,28]];return n.some(a=>{let r=a.giro*Math.PI/180,s=Math.cos(r),o=Math.sin(r),l=e[a.cuerpo].map(([u,d])=>[u*s-d*o+a.x,u*o+d*s+a.y]);return[[1,0],[0,1],...l.map((u,d)=>{let p=l[(d+1)%l.length];return[p[1]-u[1],u[0]-p[0]]})].every(([u,d])=>{let p=l.map(([m,x])=>m*u+x*d),f=i.map(([m,x])=>m*u+x*d);return Math.min(...p)<Math.max(...f)-1e-6&&Math.min(...f)<Math.max(...p)-1e-6})})}function Qg(n,e){let t=Vg(n,e),i=t.cuerpos.map((a,r)=>Qc(n[r],a.clave));for(let a of t.cuerpos){a.texto=aS(a,e);for(let r of a.medidas)r.resumen=oS(r),r.cara=Kg(r.clave,e)}for(let a of t.placas.flat())!t.fuera.includes(a.cuerpo)&&a.giro!==(e.rotation||0)%360&&t.cuerpos[a.cuerpo].texto.frases.push("Girada "+le(a.giro)+"\xB0 sobre la cama para que quepa.");return t.esquinas=t.placas.map(a=>lS(a,i,e.plate)),t}var Ot=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i},cS={bien:["\u2713","Bien"],aviso:["\u25B2","Atenci\xF3n"],mal:["\u2717","Problema"]};function ex({host:n,cambiar:e,verPlaca:t,verZona:i}){let a=Ot("section","para-imprimir");a.id="paraImprimir",a.setAttribute("aria-labelledby","tituloImprimir");let r=Ot("h3",void 0,"Para imprimir"),s=Ot("div","placas"),o=Ot("button",void 0,"\u2039"),l=Ot("strong"),c=Ot("button",void 0,"\u203A"),u=Ot("div");r.id="tituloImprimir",o.setAttribute("aria-label","Placa anterior"),c.setAttribute("aria-label","Placa siguiente"),l.setAttribute("role","status"),o.onclick=()=>t(-1),c.onclick=()=>t(1),s.append(o,l,c);let d=Ot("div","cabecera");d.append(r,s),a.append(d,u),n.append(a);let p="";function f(){a.setAttribute("aria-busy","true"),s.hidden=!0,u.replaceChildren(Ot("p",void 0,"Buscando la mejor postura\u2026"))}function m(g,y){let S=document.activeElement?.closest?.("#paraImprimir")&&document.activeElement.dataset.foco;a.setAttribute("aria-busy","false"),s.hidden=g.placas.length<2,l.textContent="Placa "+(y+1)+" de "+g.placas.length,o.disabled=y===0,c.disabled=y===g.placas.length-1;let _=[];for(let M of g.placas[y]){let C=g.cuerpos[M.cuerpo],v=_.find(A=>A.c.clave===C.clave&&A.c.texto.frases.join()===C.texto.frases.join()&&A.c.medidas.every((B,P)=>B.resumen===C.medidas[P].resumen));v?v.nombres.push(C.nombre):_.push({c:C,nombres:[C.nombre]})}u.replaceChildren(..._.map(M=>h(M,g)),...g.esquinas[y]?[x("Ocupa la esquina delantera izquierda, de 18 \xD7 28 mm, donde la X1 y la P1 no imprimen. Mu\xE9vela o g\xEDrala en Bambu Studio.")]:[]),S&&u.querySelector('[data-foco="'+CSS.escape(S)+'"]')?.focus()}let x=g=>Ot("p","aviso-cota",g);function h({c:g,nombres:y},S){y.sort((w,L)=>w.localeCompare(L,"es",{numeric:!0}));let _=Ot("div","postura"),M=y.length>1?y.slice(0,-1).join(", ")+" y "+y.at(-1):y[0],[C,v]=cS[g.texto.estado],[A,...B]=g.texto.frases;_.dataset.estado=g.texto.estado;let P=Ot("div","actions"),U;S.cuerpos.length>1&&_.append(Ot("h4",void 0,M));let j=Ot("p","titular"),O=Ot("span","marca",C);if(O.setAttribute("role","img"),O.setAttribute("aria-label",v),j.append(O,Ot("span",void 0,A)),_.append(j),B.length&&_.append(Ot("p","detalle",B.join(" "))),g.zona){let w=Ot("button",void 0,"Ver la zona");w.dataset.foco="zona-"+y[0],w.onclick=i,P.append(w)}if(g.medidas.length>1){let w=Ot("details"),L=Ot("summary",void 0,"Comparar y cambiar la postura"),z=Ot("fieldset"),I=Ot("legend",void 0,"Cara que va sobre la cama");L.dataset.foco="abrir-"+y[0],w.open=p===y[0],w.ontoggle=()=>{w.isConnected&&(p=w.open?y[0]:p===y[0]?"":p)},z.append(I);for(let X of g.medidas){let G=Ot("label"),W=Ot("input"),Z=Ot("span",void 0,X.cara.replace(/^(la cara|el arista|el) /,"").replace(/^./,ue=>ue.toUpperCase())),ne=Ot("small",void 0,X.resumen);W.type="radio",W.name="postura-"+y[0],W.checked=X.clave===g.clave,W.dataset.foco="p-"+y[0]+X.clave,W.onchange=()=>e(y,X.clave===g.recomendada?null:X.clave),X.clave===g.recomendada&&Z.append(Ot("em",void 0," \xB7 recomendada")),G.append(W,Z,ne),z.append(G)}if(w.append(L,z),g.manual){let X=Ot("button",void 0,"Volver a la recomendada");X.dataset.foco="abrir-"+y[0],X.onclick=()=>e(y,null),P.append(X)}U=w}return P.childElementCount&&_.append(P),U&&_.append(U),_}return{esperar:f,mostrar:m}}var Qi={"X1 / P1":[256,256,256],A1:[256,256,256],"A1 mini":[180,180,180],"H2D \xB7 una boquilla":[325,320,325]},nx=1e5,uS=new Set(["rows","cols","teeth","mate","count"]);function rs(n){let e=n.id.replace(/^op\d+_/,"");return["angle","pressure","ventA","wallA","ang"].includes(e)?"deg":uS.has(e)?"1":typeof n.value=="number"?"mm":null}function ix(n){return{schema:1,units:"mm",templateRevision:1,id:n.id,values:Xs(n),...n.id==="carcasa"?{placements:[Fa()]}:{},plate:"X1 / P1",bed:[...Qi["X1 / P1"]],rotation:0,tolerance:.2,nozzle:.4,layer:.2,material:"PLA"}}var dl=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),iu=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t;function tn(n,e,t){if(!n)throw new Error(e+" \xB7 "+t)}function dS(n,e){if(n==="caja"&&Qo(n,e,e.length,e.width),n==="caja"&&e.pcb==="Cuatro postes"){let t=e.length-2*e.wall-5,i=e.width-2*e.wall-5;e.pitchX>t&&Ke("pitchX length wall pcb","El paso X de "+le(e.pitchX)+" mm supera los "+le(t)+" mm disponibles para los postes."),e.pitchY>i&&Ke("pitchY width wall pcb","El paso Y de "+le(e.pitchY)+" mm supera los "+le(i)+" mm disponibles para los postes."),e.wall+e.stand+3>=e.height&&Ke("stand height wall pcb","Fondo, poste y reserva suman "+le(e.wall+e.stand+3)+" mm. Deben quedar por debajo de "+le(e.height)+" mm.")}if(n==="caja"&&e.window>0&&(e.window>=e.width-2*e.wall&&Ke("window width wall","La ventana de "+le(e.window)+" mm debe ser menor que el ancho interior de "+le(e.width-2*e.wall)+" mm."),e.windowH>e.height-3*e.wall&&Ke("windowH height wall window","La altura de ventana es "+le(e.windowH)+" mm. El m\xE1ximo con este fondo y paredes es "+le(e.height-3*e.wall)+" mm.")),n==="engranaje"){let t=Math.min(e.teeth,e.mate),i=tf(e).minTeeth;t<i&&Ke("teeth mate pressure","La rueda menor tiene "+t+" dientes. Con "+e.pressure+"\xB0 se necesitan al menos "+i+".");let a=e.shaft/2,r=a+(e.key==="Chavetero"?e.keyD:0)+1,s=e.module*(t/2-1.25);r>=s&&Ke("shaft keyD key module teeth mate","El alojamiento necesita "+le(r)+" mm de radio. Debe quedar por debajo del radio de pie de "+le(s)+" mm."),e.key==="Eje en D"&&e.keyD>=a&&Ke("keyD shaft key","El plano D de "+le(e.keyD)+" mm debe ser menos profundo que el radio del eje de "+le(a)+" mm.")}}var tx=n=>typeof n=="string"&&!!hn(n);function fi(n){if(tn(dl(n),"Dise\xF1o","Se esperaba un objeto JSON de Cotas3D."),n.format==="cotas3d-reto-1")throw new Error("Has elegido un reto docente. \xC1brelo en Ejercicios o elige el JSON de una pieza.");n.pieza_id!==void 0&&(tn(tx(n.id)&&n.cad==="freecad"&&typeof n.pieza_id=="string"&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(n.pieza_id),"pieza_id","Identidad CAD no v\xE1lida."),tn(n.revision_cad===void 0||Number.isInteger(n.revision_cad)&&n.revision_cad>=0,"revision_cad","Revisi\xF3n CAD no v\xE1lida.")),tn(n.schema===1,"schema","Se admite la versi\xF3n 1 del formato de dise\xF1o."),tn(n.units===void 0||n.units==="mm","units","Las longitudes del dise\xF1o deben expresarse en mm."),tn(n.templateRevision===void 0||n.templateRevision===1,"templateRevision","Revisi\xF3n geom\xE9trica desconocida."),tn(tx(n.id),"id","Plantilla desconocida. Elige una de las 19 plantillas o una pieza nueva."),tn(dl(n.values),"values","Faltan las cotas de la plantilla.");let e=hn(n.id,n.values);n={...n,values:$c(e,n.values)};for(let t of e.params){let i=n.values[t.id],a="values."+t.id;tn(Object.hasOwn(n.values,t.id),a,"Falta "+t.label+".")}if(Lg(e,n.values),dS(e.id,n.values),tn(typeof n.plate=="string"&&(Object.hasOwn(Qi,n.plate)||n.plate==="Personalizada"),"plate","Impresora desconocida."),tn(Array.isArray(n.bed)&&n.bed.length===3&&n.bed.every(t=>iu(t,10,1e3)),"bed","Indica tres dimensiones entre 10 y 1000 mm."),tn(iu(n.rotation,0,360),"rotation","El giro de impresi\xF3n debe estar entre 0 y 360\xB0."),tn(iu(n.tolerance,0,1),"tolerance","La holgura diametral debe estar entre 0 y 1 mm."),tn([.2,.4,.6,.8].includes(n.nozzle),"nozzle","Selecciona una boquilla de 0.2, 0.4, 0.6 o 0.8 mm."),tn(iu(n.layer,.05,.6),"layer","Indica una altura de capa entre 0.05 y 0.6 mm."),tn(["PLA","PETG","ABS/ASA","TPU"].includes(n.material),"material","Material de impresi\xF3n desconocido."),n.postura!==void 0&&(tn(Array.isArray(n.postura)&&n.postura.length<=40&&n.postura.every(t=>dl(t)&&typeof t.cuerpo=="string"&&t.cuerpo.length>0&&t.cuerpo.length<=60&&typeof t.arriba=="string"&&/^([+-][XYZ]|(30|150|210|330)°)$/.test(t.arriba)),"postura","La postura de impresi\xF3n no es v\xE1lida."),n.postura=n.postura.map(({cuerpo:t,arriba:i})=>({cuerpo:t,arriba:i}))),n.id==="carcasa"){tn(Array.isArray(n.placements),"placements","Falta la lista de componentes medidos.");for(let[a,r]of n.placements.entries()){tn(dl(r)&&dl(r.component),"placements["+a+"]","Falta la ficha del componente.");let s=r.component;tn(s.id===void 0||typeof s.id=="string","placements["+a+"].component.id","El identificador debe ser texto."),tn(s.window===void 0||typeof s.window=="boolean","placements["+a+"].component.window","Usa verdadero o falso.")}let{W:t,D:i}=Ni(n.placements,n.values.margin,n.values.wall);Qo(n.id,n.values,t,i)}return{...n,...n.id==="libre"?{values:Ws(n.values)}:{},bed:[...Qi[n.plate]??n.bed]}}function ax(n){tn(new TextEncoder().encode(n).length<=nx,"Archivo","El dise\xF1o supera 100 kB.");let e;try{e=JSON.parse(n.replace(/^\uFEFF/,""))}catch{throw new Error("El archivo no contiene JSON v\xE1lido. Comprueba que se ha descargado completo.")}return fi(e)}function wf(n){let e=fi(n),t=JSON.stringify({...e,units:"mm",templateRevision:1},null,2);return tn(new TextEncoder().encode(t).length<=nx,"Archivo","El dise\xF1o supera 100 kB al guardarse."),t}import{PROJECT as rx}from"./js/config.js";var au=/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(rx.goatCounterSite);function ss(n,e=!0){if(!au||!navigator.onLine||navigator.doNotTrack==="1")return;let t=new URLSearchParams({p:n,e:e?"1":"0",rnd:String(Math.random())}),i=new Image;i.referrerPolicy="no-referrer",i.src="https://"+rx.goatCounterSite+".goatcounter.com/count?"+t}var Cx=xb(wx(),1);var Rx=["plate","rotation","layer","nozzle","material","tolerance"];function Ix(n,e){let t=hn(n.id,n.values),i=n.id==="libre"?_g(n.values):Object.fromEntries(t.params.filter(o=>n.values[o.id]!==o.value).map(o=>[o.id,n.values[o.id]])),a={id:n.id,values:i,...Object.fromEntries(Rx.map(o=>[o,n[o]]))};n.pieza_id&&n.cad&&(a.pieza_id=n.pieza_id,a.cad=n.cad,Number.isInteger(n.revision_cad)&&(a.revision_cad=n.revision_cad)),n.analysis&&(a.analysis=ou(n.analysis)),n.plate==="Personalizada"&&(a.bed=n.bed),n.id==="carcasa"&&(a.placements=n.placements),n.postura&&(a.postura=n.postura);let r=new TextEncoder().encode(JSON.stringify(a));if(r.length>9e3)throw Error("El dise\xF1o es demasiado grande para un enlace. Comp\xE1rtelo en JSON.");let s=new URL("./",e);return s.hash="d1="+btoa(String.fromCharCode(...r)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,""),s.href}function ou(n){return Object.fromEntries(["up","fill","loops","density","flow","delay","skins","L","a","b","h","F","target","support","mat","axis","designMaterial"].filter(t=>typeof n?.[t]=="string"&&n[t].length<=40).map(t=>[t,n[t]]))}function Px(n,e,t){if(!n.startsWith("#d1="))return null;if(n.length>12100)throw Error("El enlace supera el tama\xF1o admitido.");let i=atob(n.slice(4).replaceAll("-","+").replaceAll("_","/")),a=JSON.parse(new TextDecoder().decode(Uint8Array.from(i,o=>o.charCodeAt(0)))),r=typeof a.id=="string"&&hn(a.id);if(!r)throw Error("Plantilla desconocida.");let s=e(r);s.values=a.id==="libre"?Ws(a.values):Object.fromEntries(r.params.map(o=>[o.id,a.values?.[o.id]??o.value]));for(let o of Rx)Object.hasOwn(a,o)&&(s[o]=a[o]);return a.pieza_id&&(s.pieza_id=a.pieza_id,s.cad=a.cad,a.origen==="creacion_cad"&&(s.cotas_cad={...s.values}),Number.isInteger(a.revision_cad)&&(s.revision_cad=a.revision_cad)),a.analysis&&(s.analysis=ou(a.analysis)),s.plate==="Personalizada"&&(s.bed=a.bed),r.id==="carcasa"&&(s.placements=a.placements),Object.hasOwn(a,"postura")&&(s.postura=a.postura),t(s)}function lu(n,e){let t=new Cx.default(-1,1);t.addData(e),t.make();let i=t.getModuleCount(),a=5;n.width=n.height=(i+8)*a;let r=n.getContext("2d");r.fillStyle="white",r.fillRect(0,0,n.width,n.height),r.fillStyle="#11282c";for(let s=0;s<i;s++)for(let o=0;o<i;o++)t.isDark(s,o)&&r.fillRect((o+4)*a,(s+4)*a,a,a)}import{PROJECT as Wm}from"./js/config.js";var Pf={CONTORNO:.5,OCULTAS:.25,EJES:.18,COTAS:.25,CORTE:.5,RAYADO:.18,ROTULO:.25,MARCO:.5},cu={OCULTAS:[2,1],EJES:[6,1,1,1]},je=n=>Number(n.toFixed(3)).toLocaleString("es-ES",{maximumFractionDigits:3,useGrouping:!1}),uu=n=>n>=1?n+":1":"1:"+Math.round(1/n);function du(n,e,t){let i=t.format==="A3",a=t.orient==="Vertical",r=(i?[420,297]:[297,210])[a?1:0],s=(i?[420,297]:[297,210])[a?0:1],[[o,l,c],[u,d,p]]=n.bounds,f=u-o,m=d-l,x=p-c,h=e.values,g=e.id,y=t.side,S=f+(y?m:0),_=E=>S*E+(y?66:42)<=r-30&&(m+x)*E+62<=s-60,M=t.scale==="auto"?[10,5,2,1,.5,.2,.1,.05].find(_):Number(t.scale);if(!M||!_(M))throw Error("Las vistas no caben a esa escala. Usa escala autom\xE1tica, cambia de orientaci\xF3n o elige A3.");let C=[],v=(E,D,V="COTAS")=>C.push({kind:"line",a:E,b:D,layer:V}),A=(E,D,V,K=3,J="ROTULO")=>C.push({kind:"text",a:[E,D],value:String(V),size:K,layer:J}),B=(E,D,V,K,J)=>{v([E,D],[E+V,D],J),v([E+V,D],[E+V,D+K],J),v([E+V,D+K],[E,D+K],J),v([E,D+K],[E,D],J)},P=20+(r-30-S*M-(y?30:0))/2+(y?m*M+30:0),U=56+(s-60-(m+x)*M-62)/2+10,j=U+m*M+30,O=(E,D)=>[P+(E-o)*M,U+(D-l)*M],w=(E,D)=>[P+(E-o)*M,j+(D-c)*M];function L(E,D){for(let V of["OCULTAS","CONTORNO"])for(let K of n.views[E])K.layer!==V||V==="OCULTAS"&&!t.hidden||(K.kind==="line"?v(D(...K.a),D(...K.b),V):C.push({kind:"circle",layer:V,c:D(...K.c),r:K.r*M}))}function z(E,D,V){v(E,[E[0]+1.65*D+.44*V,E[1]+1.65*V-.44*D]),v(E,[E[0]+1.65*D-.44*V,E[1]+1.65*V+.44*D])}function I(E,D,V,K,J){let re=V+K,Ae=Math.sign(K);for(let Ce of[E,D])v([Ce,V+Ae],[Ce,re+Ae]);v([E,re],[D,re]),z([E,re],1,0),z([D,re],-1,0),A((E+D)/2-J.length*.8,re+1,J,2.8,"COTAS")}function X(E,D,V,K,J){let re=E+K,Ae=Math.sign(K);for(let Ce of[D,V])v([E+Ae,Ce],[re+Ae,Ce]);v([re,D],[re,V]),z([re,D],0,1),z([re,V],0,-1),A(re+1,(D+V)/2+.5,J,2.8,"COTAS")}let G=[],W=g==="placa",Z=g==="calibre"&&t.index===1,ne=["arandela","casquillo"].includes(g)||Z||g==="libre"&&h.base==="Cilindro";if(L("top",O),W){let E=Array.from({length:h.cols},(K,J)=>(J+.5)*h.pitch),D=(h.sink-h.bore)/2;for(let K=0;K<=E.length;K++){let J=E[K-1],re=E[K],Ae=[[J===void 0?0:J+h.bore/2,0],[re===void 0?f:re-h.bore/2,0],[re===void 0?f:re-h.bore/2,h.height-D],[re===void 0?f:re-h.sink/2,h.height],[J===void 0?0:J+h.sink/2,h.height],[J===void 0?0:J+h.bore/2,h.height-D]].map(Le=>w(...Le));for(let Le=0;Le<Ae.length;Le++)v(Ae[Le],Ae[(Le+1)%Ae.length],"CONTORNO");let Ce=Ae.map(([Le,Be])=>Be-Le);for(let Le=Math.ceil(Math.min(...Ce)/2.8)*2.8;Le<Math.max(...Ce);Le+=2.8){let Be=[];Ae.forEach((me,ve)=>{let be=Ae[(ve+1)%Ae.length],De=me[1]-me[0]-Le,Re=be[1]-be[0]-Le;if(De>0!=Re>0){let Q=De/(De-Re);Be.push(me.map((de,Se)=>de+Q*(be[Se]-de)))}}),Be.length>=2&&v(Be[0],Be[1],"RAYADO")}}for(let K of E){let[J]=O(K,0);v([J,j-1.5],[J,j+x*M+1.5],"EJES"),v([J,U-1],[J,U+m*M+1],"EJES")}for(let K=0;K<h.rows;K++){let[,J]=O(0,(K+.5)*h.pitch);v([P-1,J],[P+f*M+1,J],"EJES")}let V=O(0,h.pitch/2)[1];for(let K of[P-6,P+f*M+6])v([K,V-5],[K,V],"CORTE"),z([K,V],0,-1),A(K-1,V-9,"A");v([P-7,V],[P-1,V],"CORTE"),v([P+f*M+1,V],[P+f*M+7,V],"CORTE"),G.push(h.cols+" \xD7 "+h.rows+" taladros pasantes \xD8"+je(h.bore)+(D>0?" \xB7 avellanado \xD8"+je(h.sink)+" \xD7 90\xB0":""),"Primer centro X/Y: "+je(h.pitch/2)+" / "+je(h.pitch/2)+" mm desde izquierda y base de planta.","Paso X/Y: "+je(h.pitch)+" mm entre centros consecutivos.")}else L("front",w);if(W){let E=h.pitch*M,D=P+E/2,V=P+(h.cols-.5)*E;E>=12&&(I(P,D,U,-5,je(h.pitch/2)),h.cols>1&&I(D,D+E,U,-5,je(h.pitch)));let K=V-h.bore*M/2,J=V+h.bore*M/2;J-K>=9&&I(K,J,j,-6,"\xD8"+je(h.bore)),h.sink>h.bore&&h.sink*M>=10&&I(V-h.sink*M/2,V+h.sink*M/2,j+x*M,6,"\xD8"+je(h.sink))}if(y){let E=P-30-m*M;L("side",(D,V)=>[E+(D-l)*M,j+(V-c)*M]),A(E,j+x*M+5,"Perfil derecho",2.7)}if(A(P,j+x*M+(W?13:5),W?"Corte A-A":"Alzado",2.7),A(P,U+m*M+4,"Planta",2.7),X(P+f*M,j,j+x*M,5,je(x)),ne?(I(P,P+f*M,j,-7,"\xD8"+je(f)),g!=="libre"&&G.push(Z?"Pasador cil\xEDndrico de la galga.":"Taladro central pasante \xD8"+je(h.bore)+" mm.")):g==="hex"?(Math.abs(f-h.flat)<.001?I(P,P+f*M,U+m*M/2,-m*M/2-6,je(h.flat)):Math.abs(m-h.flat)<.001&&X(P+f*M/2,U,U+m*M,f*M/2+5,je(h.flat)),G.push("Hex\xE1gono regular \xB7 entre caras "+je(h.flat)+" mm.","Taladro central pasante \xD8"+je(h.bore)+" mm.")):(I(P,P+f*M,U,W&&h.pitch*M>=12?-12:-7,je(f)),X(P+f*M,U,U+m*M,W?10:5,je(m))),ne||g==="hex"){let E=P+f*M/2,D=U+m*M/2;v([E,U-2],[E,U+m*M+2],"EJES"),v([P-2,D],[P+f*M+2,D],"EJES")}if(g==="llavero"&&G.push("Taladro \xD84 pasante; centro a 4 mm del borde izquierdo y a media anchura.","Texto: "+h.text+" \xB7 "+h.mode.toLowerCase()+" "+je(h.depth)+" mm \xB7 cuerpo "+je(h.height)+" mm.","DejaVu Sans, tama\xF1o nominal "+je(h.font)+" mm; inicio del contorno a X=10 mm, centrado en Y."),g==="calibre"&&!Z&&G.push("Centros desde esquina inferior izquierda: X=7+12i (i=0\u20264); Y=7+12j (j=0,1).","\xD8 taladro = 5 + marca (mm); marcas 0,05 a 0,50 en orden de fila inferior a superior.","Base "+je(h.height)+" mm; marcas en relieve 0,4 mm."),["caja","carcasa","corredera"].includes(g)&&G.push("Pared "+je(h.wall)+" mm; holgura por lado "+je(h.gap)+" mm.",h.closure?"Cierre: "+h.closure+(h.closure==="Tornillos"?" "+h.screw+" \xB7 "+h.insert:"")+"; montaje: "+h.mount+".":"Tapa guiada por los dos laterales."),g==="engranaje"&&G.push("Dentado recto \xB7 m\xF3dulo "+je(h.module)+" mm \xB7 "+(t.index?h.mate:h.teeth)+" dientes \xB7 \xE1ngulo de presi\xF3n "+h.pressure+"\xB0.","Eje nominal \xD8"+je(h.shaft)+" mm \xB7 "+h.key+"; juego tangencial de la pareja "+je(h.lash)+" mm."),g==="bisagra"&&G.push("Eje \xD8"+je(h.pin)+" mm; juego radial y separaci\xF3n axial por extremo "+je(h.gap)+" mm."),g==="abrazadera"&&G.push("Tubo \xD8"+je(h.tube)+" mm; asiento \xD8"+je(h.tube+2*h.gap)+" mm; pared "+je(h.wall)+" mm."),g==="organizador"&&G.push(h.cols+" columnas \xD7 "+h.rows+" filas; divisores y base "+je(h.wall)+" mm."),g==="escuadra"&&G.push("Dos colisos de ancho "+je(h.slot)+" mm; nervio y alas de espesor "+je(h.wall)+" mm."),g==="puente"&&G.push("Luz "+je(h.span)+" mm; altura libre "+je(h.height)+" mm; cara inclinada "+je(h.angle)+"\xB0 desde la vertical.","Pilares de 4 mm; base y tablero de 2 mm; profundidad 10 mm."),g==="termica"&&G.push(...t.index===0?["C\xE1mara entre tabiques "+je(h.air)+" mm \xB7 paso de hilos "+je(h.pass)+" \xD7 3,5 mm.","Ventana USB "+je(h.usbW)+" \xD7 "+je(h.usbH)+" mm.",...h.hold==="Pesta\xF1as"?["Placa fijada con dos pesta\xF1as de "+je(h.tabW)+" \xD7 "+je(h.tabT)+" mm \xB7 gancho "+je(h.tabHook)+" mm."]:[]]:t.index===1?[h.grille==="Texto"?"Ventilaci\xF3n con texto calado \xAB"+h.vent_text+"\xBB de "+je(h.ventSize)+" mm.":"Rejilla de "+h.grille.toLowerCase()+" \xB7 abertura "+je(h.opening)+" mm"+(h.grille==="Ranuras"&&h.ventA?" \xB7 "+je(h.ventA)+"\xB0":"")+".","Cierre "+h.fasten+"."]:["Tapa interior independiente \xB7 espesor "+je(h.wall)+" mm."]),g==="garita"&&G.push("Tres pasos \xD8"+je(h.rod)+" mm a 120\xB0 sobre c\xEDrculo \xD8"+je(h.dia-23)+" mm.","Conjunto: "+h.count+" platos intermedios \xB7 paso vertical "+je(h.spacing)+" mm."),g==="carril"&&G.push("Carril medido "+je(h.rail)+" mm \xB7 ala "+je(h.lip)+" mm.","Holgura por lado "+je(h.gap)+" mm \xB7 solape del diente "+je(h.catch)+" mm."),g==="libre"){let E=[["inner","\xE1ngulo interior"],["corner",h.base==="Perfil en L"?"puntas de las alas":"esquinas"],["top","borde superior"],["bottom","borde inferior"]].filter(([K])=>h[K]&&h[K]!=="Sin borde").map(([K,J])=>h[K].toLowerCase()+" de "+je(h[K+"R"])+" mm en "+J),V=[...h.wall===void 0?[]:["Espesor "+je(h.wall)+" mm"+(h.floor===void 0?"":" \xB7 suelo "+je(h.floor)+" mm")+"."],...E.length?["Bordes: "+E.join("; ")+"."]:[],...en(h).map(K=>qt(h,K)+": "+qs(h,K)+".")];G.push(...V.length>4?[...V.slice(0,3),"Hay "+(V.length-3)+" operaciones m\xE1s, con todas sus cotas en la ficha t\xE9cnica."]:V)}g==="viga"&&G.push("Secci\xF3n rectangular constante."),B(20,10,r-30,s-20,"MARCO");let ue=r-10;return v([20,47],[ue,47],"MARCO"),G.forEach((E,D)=>A(23,43-D*3.4,E,2.45)),v([20,31],[ue,31],"MARCO"),v([20,20],[ue,20],"ROTULO"),A(23,25,n.name,3.6),A(r*.56,25,t.format+" \xB7 "+uu(M)+" \xB7 mm \xB7 Primer diedro",3),A(23,15.7,"Autor: "+(t.author||"\u2014")+"   Grupo: "+(t.group||"\u2014"),2.6),A(23,11.8,"Material: "+(t.material||e.material)+"   Rev.: "+t.revision+"   Fecha: "+t.date,2.5),A(r*.56,15.7,"Tol. generales: "+(t.tolerance||"sin especificar"),2.45),{W:r,H:s,s:M,list:C}}var Dx=`  0
SECTION
  2
HEADER
  9
$ACADVER
  1
AC1024
  9
$ACADMAINTVER
 70
6
  9
$DWGCODEPAGE
  3
ANSI_1252
  9
$LASTSAVEDBY
  1
ezdxf
  9
$INSBASE
 10
0.0
 20
0.0
 30
0.0
  9
$EXTMIN
 10
1e+20
 20
1e+20
 30
1e+20
  9
$EXTMAX
 10
-1e+20
 20
-1e+20
 30
-1e+20
  9
$LIMMIN
 10
0.0
 20
0.0
  9
$LIMMAX
 10
420.0
 20
297.0
  9
$ORTHOMODE
 70
0
  9
$REGENMODE
 70
1
  9
$FILLMODE
 70
1
  9
$QTEXTMODE
 70
0
  9
$MIRRTEXT
 70
1
  9
$LTSCALE
 40
1.0
  9
$ATTMODE
 70
1
  9
$TEXTSIZE
 40
2.5
  9
$TRACEWID
 40
1.0
  9
$TEXTSTYLE
  7
Standard
  9
$CLAYER
  8
0
  9
$CELTYPE
  6
ByLayer
  9
$CECOLOR
 62
256
  9
$CELTSCALE
 40
1.0
  9
$DISPSILH
 70
0
  9
$DIMSCALE
 40
1.0
  9
$DIMASZ
 40
2.5
  9
$DIMEXO
 40
0.625
  9
$DIMDLI
 40
3.75
  9
$DIMRND
 40
0.0
  9
$DIMDLE
 40
0.0
  9
$DIMEXE
 40
1.25
  9
$DIMTP
 40
0.0
  9
$DIMTM
 40
0.0
  9
$DIMTXT
 40
2.5
  9
$DIMCEN
 40
2.5
  9
$DIMTSZ
 40
0.0
  9
$DIMTOL
 70
0
  9
$DIMLIM
 70
0
  9
$DIMTIH
 70
0
  9
$DIMTOH
 70
0
  9
$DIMSE1
 70
0
  9
$DIMSE2
 70
0
  9
$DIMTAD
 70
1
  9
$DIMZIN
 70
8
  9
$DIMBLK
  1

  9
$DIMASO
 70
1
  9
$DIMSHO
 70
1
  9
$DIMPOST
  1

  9
$DIMAPOST
  1

  9
$DIMALT
 70
0
  9
$DIMALTD
 70
3
  9
$DIMALTF
 40
0.03937007874
  9
$DIMLFAC
 40
1.0
  9
$DIMTOFL
 70
1
  9
$DIMTVP
 40
0.0
  9
$DIMTIX
 70
0
  9
$DIMSOXD
 70
0
  9
$DIMSAH
 70
0
  9
$DIMBLK1
  1

  9
$DIMBLK2
  1

  9
$DIMSTYLE
  2
ISO-25
  9
$DIMCLRD
 70
0
  9
$DIMCLRE
 70
0
  9
$DIMCLRT
 70
0
  9
$DIMTFAC
 40
1.0
  9
$DIMGAP
 40
0.625
  9
$DIMJUST
 70
0
  9
$DIMSD1
 70
0
  9
$DIMSD2
 70
0
  9
$DIMTOLJ
 70
0
  9
$DIMTZIN
 70
8
  9
$DIMALTZ
 70
0
  9
$DIMALTTZ
 70
0
  9
$DIMUPT
 70
0
  9
$DIMDEC
 70
2
  9
$DIMTDEC
 70
2
  9
$DIMALTU
 70
2
  9
$DIMALTTD
 70
3
  9
$DIMTXSTY
  7
Standard
  9
$DIMAUNIT
 70
0
  9
$DIMADEC
 70
0
  9
$DIMALTRND
 40
0.0
  9
$DIMAZIN
 70
0
  9
$DIMDSEP
 70
44
  9
$DIMATFIT
 70
3
  9
$DIMFRAC
 70
0
  9
$DIMLDRBLK
  1

  9
$DIMLUNIT
 70
2
  9
$DIMLWD
 70
-2
  9
$DIMLWE
 70
-2
  9
$DIMTMOVE
 70
0
  9
$DIMFXL
 40
1.0
  9
$DIMFXLON
 70
0
  9
$DIMJOGANG
 40
0.785398163397
  9
$DIMTFILL
 70
0
  9
$DIMTFILLCLR
 70
0
  9
$DIMARCSYM
 70
0
  9
$DIMLTYPE
  6

  9
$DIMLTEX1
  6

  9
$DIMLTEX2
  6

  9
$DIMTXTDIRECTION
 70
0
  9
$LUNITS
 70
2
  9
$LUPREC
 70
4
  9
$SKETCHINC
 40
1.0
  9
$FILLETRAD
 40
10.0
  9
$AUNITS
 70
0
  9
$AUPREC
 70
2
  9
$MENU
  1
.
  9
$ELEVATION
 40
0.0
  9
$PELEVATION
 40
0.0
  9
$THICKNESS
 40
0.0
  9
$LIMCHECK
 70
0
  9
$CHAMFERA
 40
0.0
  9
$CHAMFERB
 40
0.0
  9
$CHAMFERC
 40
0.0
  9
$CHAMFERD
 40
0.0
  9
$SKPOLY
 70
0
  9
$TDCREATE
 40
2461374.462349537
  9
$TDUCREATE
 40
2458532.153996898
  9
$TDUPDATE
 40
2461374.462349537
  9
$TDUUPDATE
 40
2458532.1544311
  9
$TDINDWG
 40
0.0
  9
$TDUSRTIMER
 40
0.0
  9
$USRTIMER
 70
1
  9
$ANGBASE
 50
0.0
  9
$ANGDIR
 70
0
  9
$PDMODE
 70
0
  9
$PDSIZE
 40
0.0
  9
$PLINEWID
 40
0.0
  9
$SPLFRAME
 70
0
  9
$SPLINETYPE
 70
6
  9
$SPLINESEGS
 70
8
  9
$HANDSEED
  5
__SEED__
  9
$SURFTAB1
 70
6
  9
$SURFTAB2
 70
6
  9
$SURFTYPE
 70
6
  9
$SURFU
 70
6
  9
$SURFV
 70
6
  9
$UCSBASE
  2

  9
$UCSNAME
  2

  9
$UCSORG
 10
0.0
 20
0.0
 30
0.0
  9
$UCSXDIR
 10
1.0
 20
0.0
 30
0.0
  9
$UCSYDIR
 10
0.0
 20
1.0
 30
0.0
  9
$UCSORTHOREF
  2

  9
$UCSORTHOVIEW
 70
0
  9
$UCSORGTOP
 10
0.0
 20
0.0
 30
0.0
  9
$UCSORGBOTTOM
 10
0.0
 20
0.0
 30
0.0
  9
$UCSORGLEFT
 10
0.0
 20
0.0
 30
0.0
  9
$UCSORGRIGHT
 10
0.0
 20
0.0
 30
0.0
  9
$UCSORGFRONT
 10
0.0
 20
0.0
 30
0.0
  9
$UCSORGBACK
 10
0.0
 20
0.0
 30
0.0
  9
$PUCSBASE
  2

  9
$PUCSNAME
  2

  9
$PUCSORG
 10
0.0
 20
0.0
 30
0.0
  9
$PUCSXDIR
 10
1.0
 20
0.0
 30
0.0
  9
$PUCSYDIR
 10
0.0
 20
1.0
 30
0.0
  9
$PUCSORTHOREF
  2

  9
$PUCSORTHOVIEW
 70
0
  9
$PUCSORGTOP
 10
0.0
 20
0.0
 30
0.0
  9
$PUCSORGBOTTOM
 10
0.0
 20
0.0
 30
0.0
  9
$PUCSORGLEFT
 10
0.0
 20
0.0
 30
0.0
  9
$PUCSORGRIGHT
 10
0.0
 20
0.0
 30
0.0
  9
$PUCSORGFRONT
 10
0.0
 20
0.0
 30
0.0
  9
$PUCSORGBACK
 10
0.0
 20
0.0
 30
0.0
  9
$USERI1
 70
0
  9
$USERI2
 70
0
  9
$USERI3
 70
0
  9
$USERI4
 70
0
  9
$USERI5
 70
0
  9
$USERR1
 40
0.0
  9
$USERR2
 40
0.0
  9
$USERR3
 40
0.0
  9
$USERR4
 40
0.0
  9
$USERR5
 40
0.0
  9
$WORLDVIEW
 70
1
  9
$SHADEDGE
 70
3
  9
$SHADEDIF
 70
70
  9
$TILEMODE
 70
1
  9
$MAXACTVP
 70
64
  9
$PINSBASE
 10
0.0
 20
0.0
 30
0.0
  9
$PLIMCHECK
 70
0
  9
$PEXTMIN
 10
1e+20
 20
1e+20
 30
1e+20
  9
$PEXTMAX
 10
-1e+20
 20
-1e+20
 30
-1e+20
  9
$PLIMMIN
 10
0.0
 20
0.0
  9
$PLIMMAX
 10
420.0
 20
297.0
  9
$UNITMODE
 70
0
  9
$VISRETAIN
 70
1
  9
$PLINEGEN
 70
0
  9
$PSLTSCALE
 70
1
  9
$TREEDEPTH
 70
3020
  9
$CMLSTYLE
  2
Standard
  9
$CMLJUST
 70
0
  9
$CMLSCALE
 40
20.0
  9
$PROXYGRAPHICS
 70
1
  9
$MEASUREMENT
 70
1
  9
$CELWEIGHT
370
-1
  9
$ENDCAPS
280
0
  9
$JOINSTYLE
280
0
  9
$LWDISPLAY
290
0
  9
$INSUNITS
 70
4
  9
$HYPERLINKBASE
  1

  9
$STYLESHEET
  1

  9
$XEDIT
290
1
  9
$CEPSNTYPE
380
0
  9
$PSTYLEMODE
290
1
  9
$FINGERPRINTGUID
  2
{9D6B9628-F4F7-402A-AA15-3F5435575959}
  9
$VERSIONGUID
  2
{F630165C-1815-4A78-B5B9-536BBF6E3D8F}
  9
$EXTNAMES
290
1
  9
$PSVPSCALE
 40
0.0
  9
$OLESTARTUP
290
0
  9
$SORTENTS
280
127
  9
$INDEXCTL
280
0
  9
$HIDETEXT
280
1
  9
$XCLIPFRAME
280
1
  9
$HALOGAP
280
0
  9
$OBSCOLOR
 70
257
  9
$OBSLTYPE
280
0
  9
$INTERSECTIONDISPLAY
280
0
  9
$INTERSECTIONCOLOR
 70
257
  9
$DIMASSOC
280
2
  9
$PROJECTNAME
  1

  9
$CAMERADISPLAY
290
0
  9
$LENSLENGTH
 40
50.0
  9
$CAMERAHEIGHT
 40
0.0
  9
$STEPSPERSEC
 40
24.0
  9
$STEPSIZE
 40
100.0
  9
$3DDWFPREC
 40
2.0
  9
$PSOLWIDTH
 40
0.005
  9
$PSOLHEIGHT
 40
0.08
  9
$LOFTANG1
 40
1.570796326795
  9
$LOFTANG2
 40
1.570796326795
  9
$LOFTMAG1
 40
0.0
  9
$LOFTMAG2
 40
0.0
  9
$LOFTPARAM
 70
7
  9
$LOFTNORMALS
280
1
  9
$LATITUDE
 40
37.795
  9
$LONGITUDE
 40
-122.394
  9
$NORTHDIRECTION
 40
0.0
  9
$TIMEZONE
 70
-8000
  9
$LIGHTGLYPHDISPLAY
280
1
  9
$TILEMODELIGHTSYNCH
280
1
  9
$CMATERIAL
347
20
  9
$SOLIDHIST
280
0
  9
$SHOWHIST
280
1
  9
$DWFFRAME
280
2
  9
$DGNFRAME
280
2
  9
$REALWORLDSCALE
290
1
  9
$INTERFERECOLOR
 62
256
  9
$CSHADOW
280
0
  9
$SHADOWPLANELOCATION
 40
0.0
  0
ENDSEC
  0
SECTION
  2
CLASSES
  0
CLASS
  1
ACDBDICTIONARYWDFLT
  2
AcDbDictionaryWithDefault
  3
ObjectDBX Classes
 90
0
 91
0
280
0
281
0
  0
CLASS
  1
SUN
  2
AcDbSun
  3
SCENEOE
 90
1153
 91
0
280
0
281
0
  0
CLASS
  1
VISUALSTYLE
  2
AcDbVisualStyle
  3
ObjectDBX Classes
 90
4095
 91
0
280
0
281
0
  0
CLASS
  1
MATERIAL
  2
AcDbMaterial
  3
ObjectDBX Classes
 90
1153
 91
0
280
0
281
0
  0
CLASS
  1
SCALE
  2
AcDbScale
  3
ObjectDBX Classes
 90
1153
 91
0
280
0
281
0
  0
CLASS
  1
TABLESTYLE
  2
AcDbTableStyle
  3
ObjectDBX Classes
 90
4095
 91
0
280
0
281
0
  0
CLASS
  1
MLEADERSTYLE
  2
AcDbMLeaderStyle
  3
ACDB_MLEADERSTYLE_CLASS
 90
4095
 91
0
280
0
281
0
  0
CLASS
  1
DICTIONARYVAR
  2
AcDbDictionaryVar
  3
ObjectDBX Classes
 90
0
 91
0
280
0
281
0
  0
CLASS
  1
CELLSTYLEMAP
  2
AcDbCellStyleMap
  3
ObjectDBX Classes
 90
1152
 91
0
280
0
281
0
  0
CLASS
  1
MENTALRAYRENDERSETTINGS
  2
AcDbMentalRayRenderSettings
  3
SCENEOE
 90
1024
 91
0
280
0
281
0
  0
CLASS
  1
ACDBDETAILVIEWSTYLE
  2
AcDbDetailViewStyle
  3
ObjectDBX Classes
 90
1025
 91
0
280
0
281
0
  0
CLASS
  1
ACDBSECTIONVIEWSTYLE
  2
AcDbSectionViewStyle
  3
ObjectDBX Classes
 90
1025
 91
0
280
0
281
0
  0
CLASS
  1
RASTERVARIABLES
  2
AcDbRasterVariables
  3
ISM
 90
0
 91
0
280
0
281
0
  0
CLASS
  1
ACDBPLACEHOLDER
  2
AcDbPlaceHolder
  3
ObjectDBX Classes
 90
0
 91
0
280
0
281
0
  0
CLASS
  1
LAYOUT
  2
AcDbLayout
  3
ObjectDBX Classes
 90
0
 91
0
280
0
281
0
  0
ENDSEC
  0
SECTION
  2
TABLES
  0
TABLE
  2
VPORT
  5
8
330
0
100
AcDbSymbolTable
 70
1
  0
VPORT
  5
23
330
8
100
AcDbSymbolTableRecord
100
AcDbViewportTableRecord
  2
*Active
 70
0
 10
0.0
 20
0.0
 11
1.0
 21
1.0
 12
0.0
 22
0.0
 13
0.0
 23
0.0
 14
0.5
 24
0.5
 15
0.5
 25
0.5
 16
0.0
 26
0.0
 36
1.0
 17
0.0
 27
0.0
 37
0.0
 40
1000.0
 41
1.34
 42
50.0
 43
0.0
 44
0.0
 50
0.0
 51
0.0
 71
0
 72
1000
 73
1
 74
3
 75
0
 76
0
 77
0
 78
0
281
0
 65
0
146
0.0
  0
ENDTAB
  0
TABLE
  2
LTYPE
  5
2
330
0
100
AcDbSymbolTable
 70
5
  0
LTYPE
  5
24
330
2
100
AcDbSymbolTableRecord
100
AcDbLinetypeTableRecord
  2
ByBlock
 70
0
  3

 72
65
 73
0
 40
0.0
  0
LTYPE
  5
25
330
2
100
AcDbSymbolTableRecord
100
AcDbLinetypeTableRecord
  2
ByLayer
 70
0
  3

 72
65
 73
0
 40
0.0
  0
LTYPE
  5
26
330
2
100
AcDbSymbolTableRecord
100
AcDbLinetypeTableRecord
  2
Continuous
 70
0
  3

 72
65
 73
0
 40
0.0
  0
LTYPE
  5
30
330
2
100
AcDbSymbolTableRecord
100
AcDbLinetypeTableRecord
  2
OCULTA
 70
0
  3

 72
65
 73
2
 40
3.0
 49
2.0
 74
0
 49
-1.0
 74
0
  0
LTYPE
  5
32
330
2
100
AcDbSymbolTableRecord
100
AcDbLinetypeTableRecord
  2
EJE
 70
0
  3

 72
65
 73
4
 40
9.0
 49
6.0
 74
0
 49
-1.0
 74
0
 49
1.0
 74
0
 49
-1.0
 74
0
  0
ENDTAB
  0
TABLE
  2
LAYER
  5
1
330
0
100
AcDbSymbolTable
 70
10
  0
LAYER
  5
27
330
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
  2
0
 70
0
 62
7
  6
Continuous
370
-3
390
13
347
21
  0
LAYER
  5
28
330
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
  2
Defpoints
 70
0
 62
7
  6
Continuous
290
0
370
-3
390
13
347
21
  0
LAYER
  5
2F
330
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
  2
CONTORNO
 70
0
 62
7
  6
Continuous
370
50
390
13
347
21
  0
LAYER
  5
31
330
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
  2
OCULTAS
 70
0
 62
7
  6
OCULTA
370
25
390
13
347
21
  0
LAYER
  5
33
330
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
  2
EJES
 70
0
 62
7
  6
EJE
370
18
390
13
347
21
  0
LAYER
  5
34
330
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
  2
COTAS
 70
0
 62
7
  6
Continuous
370
25
390
13
347
21
  0
LAYER
  5
35
330
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
  2
CORTE
 70
0
 62
7
  6
Continuous
370
50
390
13
347
21
  0
LAYER
  5
36
330
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
  2
RAYADO
 70
0
 62
7
  6
Continuous
370
18
390
13
347
21
  0
LAYER
  5
37
330
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
  2
ROTULO
 70
0
 62
7
  6
Continuous
370
25
390
13
347
21
  0
LAYER
  5
38
330
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
  2
MARCO
 70
0
 62
7
  6
Continuous
370
50
390
13
347
21
  0
ENDTAB
  0
TABLE
  2
STYLE
  5
5
330
0
100
AcDbSymbolTable
 70
1
  0
STYLE
  5
29
330
5
100
AcDbSymbolTableRecord
100
AcDbTextStyleTableRecord
  2
Standard
 70
0
 40
0.0
 41
1.0
 50
0.0
 71
0
 42
2.5
  3
txt
  4

  0
ENDTAB
  0
TABLE
  2
VIEW
  5
7
330
0
100
AcDbSymbolTable
 70
0
  0
ENDTAB
  0
TABLE
  2
UCS
  5
6
330
0
100
AcDbSymbolTable
 70
0
  0
ENDTAB
  0
TABLE
  2
APPID
  5
3
330
0
100
AcDbSymbolTable
 70
3
  0
APPID
  5
2A
330
3
100
AcDbSymbolTableRecord
100
AcDbRegAppTableRecord
  2
ACAD
 70
0
  0
APPID
  5
3A
330
3
100
AcDbSymbolTableRecord
100
AcDbRegAppTableRecord
  2
HATCHBACKGROUNDCOLOR
 70
0
  0
APPID
  5
3B
330
3
100
AcDbSymbolTableRecord
100
AcDbRegAppTableRecord
  2
EZDXF
 70
0
  0
ENDTAB
  0
TABLE
  2
DIMSTYLE
  5
4
330
0
100
AcDbSymbolTable
 70
1
100
AcDbDimStyleTable
  0
DIMSTYLE
105
2B
330
4
100
AcDbSymbolTableRecord
100
AcDbDimStyleTableRecord
  2
Standard
 70
0
 40
1.0
 41
2.5
 42
0.625
 43
3.75
 44
1.25
 45
0.0
 46
0.0
 47
0.0
 48
0.0
 49
2.5
140
2.5
141
2.5
142
0.0
143
0.03937007874
144
1.0
145
0.0
146
1.0
147
0.625
148
0.0
 69
0
 70
0
 71
0
 72
0
 73
0
 74
0
 75
0
 76
0
 77
1
 78
8
 79
3
170
0
171
3
172
1
173
0
174
0
175
0
176
0
177
0
178
0
179
2
271
2
272
2
273
2
274
3
275
0
276
0
277
2
278
44
279
0
280
0
281
0
282
0
283
0
284
8
285
0
286
0
288
0
289
3
290
0
371
-2
372
-2
  0
ENDTAB
  0
TABLE
  2
BLOCK_RECORD
  5
9
330
0
100
AcDbSymbolTable
 70
2
  0
BLOCK_RECORD
  5
17
330
9
100
AcDbSymbolTableRecord
100
AcDbBlockTableRecord
  2
*Model_Space
340
1A
 70
0
280
1
281
0
  0
BLOCK_RECORD
  5
1B
330
9
100
AcDbSymbolTableRecord
100
AcDbBlockTableRecord
  2
*Paper_Space
340
1E
 70
0
280
1
281
0
  0
ENDTAB
  0
ENDSEC
  0
SECTION
  2
BLOCKS
  0
BLOCK
  5
18
330
17
100
AcDbEntity
  8
0
100
AcDbBlockBegin
  2
*Model_Space
 70
0
 10
0.0
 20
0.0
 30
0.0
  3
*Model_Space
  1

  0
ENDBLK
  5
19
330
17
100
AcDbEntity
  8
0
100
AcDbBlockEnd
  0
BLOCK
  5
1C
330
1B
100
AcDbEntity
  8
0
100
AcDbBlockBegin
  2
*Paper_Space
 70
0
 10
0.0
 20
0.0
 30
0.0
  3
*Paper_Space
  1

  0
ENDBLK
  5
1D
330
1B
100
AcDbEntity
  8
0
100
AcDbBlockEnd
  0
ENDSEC
  0
SECTION
  2
ENTITIES
__ENTITIES__  0
ENDSEC
  0
SECTION
  2
OBJECTS
  0
DICTIONARY
  5
A
330
0
100
AcDbDictionary
281
1
  3
ACAD_COLOR
350
B
  3
ACAD_GROUP
350
C
  3
ACAD_LAYOUT
350
D
  3
ACAD_MATERIAL
350
E
  3
ACAD_MLEADERSTYLE
350
F
  3
ACAD_MLINESTYLE
350
10
  3
ACAD_PLOTSETTINGS
350
11
  3
ACAD_PLOTSTYLENAME
350
12
  3
ACAD_SCALELIST
350
14
  3
ACAD_TABLESTYLE
350
15
  3
ACAD_VISUALSTYLE
350
16
  3
EZDXF_META
350
2D
  0
DICTIONARY
  5
B
330
A
100
AcDbDictionary
281
1
  0
DICTIONARY
  5
C
330
A
100
AcDbDictionary
281
1
  0
DICTIONARY
  5
D
330
A
100
AcDbDictionary
281
1
  3
Model
350
1A
  3
Layout1
350
1E
  0
DICTIONARY
  5
E
330
A
100
AcDbDictionary
281
1
  3
ByBlock
350
1F
  3
ByLayer
350
20
  3
Global
350
21
  0
DICTIONARY
  5
F
330
A
100
AcDbDictionary
281
1
  3
Standard
350
2C
  0
DICTIONARY
  5
10
330
A
100
AcDbDictionary
281
1
  3
Standard
350
22
  0
DICTIONARY
  5
11
330
A
100
AcDbDictionary
281
1
  0
ACDBDICTIONARYWDFLT
  5
12
330
A
100
AcDbDictionary
281
1
  3
Normal
350
13
100
AcDbDictionaryWithDefault
340
13
  0
ACDBPLACEHOLDER
  5
13
330
12
  0
DICTIONARY
  5
14
330
A
100
AcDbDictionary
281
1
  0
DICTIONARY
  5
15
330
A
100
AcDbDictionary
281
1
  0
DICTIONARY
  5
16
330
A
100
AcDbDictionary
281
1
  0
LAYOUT
  5
1A
330
D
100
AcDbPlotSettings
  1

  4
A3
  6

 40
7.5
 41
20.0
 42
7.5
 43
20.0
 44
420.0
 45
297.0
 46
0.0
 47
0.0
 48
0.0
 49
0.0
140
0.0
141
0.0
142
1.0
143
1.0
 70
1024
 72
1
 73
0
 74
5
  7

 75
16
 76
0
 77
2
 78
300
147
1.0
148
0.0
149
0.0
100
AcDbLayout
  1
Model
 70
1
 71
0
 10
0.0
 20
0.0
 11
420.0
 21
297.0
 12
0.0
 22
0.0
 32
0.0
 14
1e+20
 24
1e+20
 34
1e+20
 15
-1e+20
 25
-1e+20
 35
-1e+20
146
0.0
 13
0.0
 23
0.0
 33
0.0
 16
1.0
 26
0.0
 36
0.0
 17
0.0
 27
1.0
 37
0.0
 76
1
330
17
  0
LAYOUT
  5
1E
330
D
100
AcDbPlotSettings
  1

  4
A3
  6

 40
7.5
 41
20.0
 42
7.5
 43
20.0
 44
420.0
 45
297.0
 46
0.0
 47
0.0
 48
0.0
 49
0.0
140
0.0
141
0.0
142
1.0
143
1.0
 70
0
 72
1
 73
0
 74
5
  7

 75
16
 76
0
 77
2
 78
300
147
1.0
148
0.0
149
0.0
100
AcDbLayout
  1
Layout1
 70
1
 71
1
 10
0.0
 20
0.0
 11
420.0
 21
297.0
 12
0.0
 22
0.0
 32
0.0
 14
1e+20
 24
1e+20
 34
1e+20
 15
-1e+20
 25
-1e+20
 35
-1e+20
146
0.0
 13
0.0
 23
0.0
 33
0.0
 16
1.0
 26
0.0
 36
0.0
 17
0.0
 27
1.0
 37
0.0
 76
1
330
1B
  0
MATERIAL
  5
1F
102
{ACAD_REACTORS
330
E
102
}
330
E
100
AcDbMaterial
  1
ByBlock
  2

 70
0
 40
1.0
 71
1
 41
1.0
 91
-1023410177
 42
1.0
 72
1
  3

 73
1
 74
1
 75
1
 44
0.5
 73
0
 45
1.0
 46
1.0
 77
1
  4

 78
1
 79
1
170
1
 48
1.0
171
1
  6

172
1
173
1
174
1
140
1.0
141
1.0
175
1
  7

176
1
177
1
178
1
143
1.0
179
1
  8

270
1
271
1
272
1
145
1.0
146
1.0
273
1
  9

274
1
275
1
276
1
 42
1.0
 72
1
  3

 73
1
 74
1
 75
1
 94
63
  0
MATERIAL
  5
20
102
{ACAD_REACTORS
330
E
102
}
330
E
100
AcDbMaterial
  1
ByLayer
  2

 70
0
 40
1.0
 71
1
 41
1.0
 91
-1023410177
 42
1.0
 72
1
  3

 73
1
 74
1
 75
1
 44
0.5
 73
0
 45
1.0
 46
1.0
 77
1
  4

 78
1
 79
1
170
1
 48
1.0
171
1
  6

172
1
173
1
174
1
140
1.0
141
1.0
175
1
  7

176
1
177
1
178
1
143
1.0
179
1
  8

270
1
271
1
272
1
145
1.0
146
1.0
273
1
  9

274
1
275
1
276
1
 42
1.0
 72
1
  3

 73
1
 74
1
 75
1
 94
63
  0
MATERIAL
  5
21
102
{ACAD_REACTORS
330
E
102
}
330
E
100
AcDbMaterial
  1
Global
  2

 70
0
 40
1.0
 71
1
 41
1.0
 91
-1023410177
 42
1.0
 72
1
  3

 73
1
 74
1
 75
1
 44
0.5
 73
0
 45
1.0
 46
1.0
 77
1
  4

 78
1
 79
1
170
1
 48
1.0
171
1
  6

172
1
173
1
174
1
140
1.0
141
1.0
175
1
  7

176
1
177
1
178
1
143
1.0
179
1
  8

270
1
271
1
272
1
145
1.0
146
1.0
273
1
  9

274
1
275
1
276
1
 42
1.0
 72
1
  3

 73
1
 74
1
 75
1
 94
63
  0
MLINESTYLE
  5
22
102
{ACAD_REACTORS
330
10
102
}
330
10
100
AcDbMlineStyle
  2
Standard
 70
0
  3

 62
256
 51
90.0
 52
90.0
 71
2
 49
0.5
 62
256
  6
BYLAYER
 49
-0.5
 62
256
  6
BYLAYER
  0
MLEADERSTYLE
  5
2C
102
{ACAD_REACTORS
330
F
102
}
330
F
100
AcDbMLeaderStyle
179
2
170
2
171
1
172
0
 90
2
 40
0.0
 41
0.0
173
1
 91
-1056964608
 92
-2
290
1
 42
2.0
291
1
 43
8.0
  3
Standard
 44
4.0
300

342
29
174
1
175
1
176
0
178
1
 93
-1056964608
 45
4.0
292
0
297
0
 46
4.0
 94
-1056964608
 47
1.0
 49
1.0
140
1.0
294
1
141
0.0
177
0
142
1.0
295
0
296
0
143
3.75
271
0
272
9
273
9
  0
DICTIONARY
  5
2D
330
A
100
AcDbDictionary
280
1
281
1
  3
CREATED_BY_EZDXF
350
2E
  3
WRITTEN_BY_EZDXF
350
3C
  0
DICTIONARYVAR
  5
2E
330
2D
100
DictionaryVariables
280
0
  1
1.4.5 @ 2026-11-29T10:05:47.920843+00:00
  0
DICTIONARYVAR
  5
3C
330
2D
100
DictionaryVariables
280
0
  1
1.4.5 @ 2026-11-29T10:05:47.921589+00:00
  0
ENDSEC
  0
EOF
`;var xS=n=>String(n).replace(/[<>&"]/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[e]),Ba=n=>Number(n.toFixed(5));function Lx({W:n,H:e,list:t}){let i=t.map(a=>{let r='stroke="#15272c" stroke-width="'+Pf[a.layer]+'" fill="none"'+(cu[a.layer]?' stroke-dasharray="'+cu[a.layer].join(" ")+'"':"");return a.kind==="line"?"<line "+r+' x1="'+a.a[0]+'" y1="'+(e-a.a[1])+'" x2="'+a.b[0]+'" y2="'+(e-a.b[1])+'"/>':a.kind==="circle"?"<circle "+r+' cx="'+a.c[0]+'" cy="'+(e-a.c[1])+'" r="'+a.r+'"/>':'<text x="'+a.a[0]+'" y="'+(e-a.a[1])+'" font-family="Arial,sans-serif" font-size="'+a.size+'">'+xS(a.value)+"</text>"});return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+n+" "+e+'" role="img" aria-label="Plano de fabricaci\xF3n"><rect width="100%" height="100%" fill="white"/>'+i.join("")+"</svg>"}function Df({s:n,list:e}){let t=65536,i=[];for(let a of e){let o=function(l,c){s.push(l,Ba(c[0]/n),l+10,Ba(c[1]/n),l+20,0)},r=a.kind.toUpperCase(),s=[0,r,5,(t++).toString(16),330,"17",100,"AcDbEntity",8,a.layer,48,1/n];r==="LINE"?(s.push(100,"AcDbLine"),o(10,a.a),o(11,a.b)):r==="CIRCLE"?(s.push(100,"AcDbCircle"),o(10,a.c),s.push(40,Ba(a.r/n))):(s.push(100,"AcDbText"),o(10,a.a),s.push(40,Ba(a.size/n),1,a.value.replace(/[\r\n]/g," "),100,"AcDbText")),i.push(s.join(`
`)+`
`)}return new Blob([Dx.replace("__SEED__",t.toString(16)).replace("__ENTITIES__",()=>i.join(""))],{type:"application/dxf"})}function yS(n){let e={"\u2014":151,"\u2013":150,"\u2026":133,"\u20AC":128,"\u2018":145,"\u2019":146,"\u201C":147,"\u201D":148,"\u2022":149};return Array.from(n,t=>"\\"+(e[t]??(t.charCodeAt(0)<256?t.charCodeAt(0):63)).toString(8).padStart(3,"0")).join("")}function vS({list:n}){let e=2.834645669291339,t=[e+" 0 0 "+e+" 0 0 cm"],i,a=r=>r.map(Ba).join(" ");for(let r of n){if(r.kind==="image"){t.push("q "+a([r.w,0])+" 0 "+Ba(r.h)+" "+a(r.a)+" cm /Im"+r.id+" Do Q");continue}if(i!==r.layer&&(i=r.layer,t.push(Pf[i]+" w ["+(cu[i]||[]).join(" ")+"] 0 d")),r.kind==="line")t.push(a(r.a)+" m "+a(r.b)+" l S");else if(r.kind==="text")t.push("BT /F1 "+r.size+" Tf "+a(r.a)+" Td ("+yS(r.value)+") Tj ET");else{let[s,o]=r.c,l=r.r,c=l*.5522847498;t.push(a([s+l,o])+" m");for(let u of[[s+l,o+c,s+c,o+l,s,o+l],[s-c,o+l,s-l,o+c,s-l,o],[s-l,o-c,s-c,o-l,s,o-l],[s+c,o-l,s+l,o-c,s+l,o]])t.push(u.map(Ba).join(" ")+" c");t.push("S")}}return t.join(`
`)+`
`}function ls(n,e){let t=n.map((u,d)=>4+2*d+" 0 R").join(" "),i=n.flatMap(u=>u.list.filter(d=>d.kind==="image")),a=3+2*n.length;i.forEach((u,d)=>u.id=d+1);let s=["<< /Type /Catalog /Pages 2 0 R"+(e?" /Names << /EmbeddedFiles << /Names [("+e.nombre+") "+(a+i.length+2)+" 0 R] >> >>":"")+" >>","<< /Type /Pages /Count "+n.length+" /Kids ["+t+"] >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"];for(let u of n){let d=vS(u),p=72/25.4,f=u.list.filter(m=>m.kind==="image").map(m=>"/Im"+m.id+" "+(a+m.id)+" 0 R").join(" ");s.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+Ba(u.W*p)+" "+Ba(u.H*p)+"] /Resources << /Font << /F1 3 0 R >>"+(f?" /XObject << "+f+" >>":"")+" >> /Contents "+(s.length+2)+" 0 R >>","<< /Length "+d.length+` >>
stream
`+d+"endstream")}for(let{jpeg:u,px:d}of i){let p=Array.from(u,f=>f.toString(16).padStart(2,"0")).join("")+">";s.push("<< /Type /XObject /Subtype /Image /Width "+d[0]+" /Height "+d[1]+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter [/ASCIIHexDecode /DCTDecode] /Length "+p.length+` >>
stream
`+p+`
endstream`)}if(e){let{nombre:u,texto:d}=e;s.push("<< /Type /EmbeddedFile /Subtype /application#2Fjson /Length "+d.length+" /Params << /Size "+d.length+` >> >>
stream
`+d+`
endstream`,"<< /Type /Filespec /F ("+u+") /UF ("+u+") /EF << /F "+(s.length+1)+" 0 R >> >>")}let o=e?`%PDF-1.7
`:`%PDF-1.4
`,l=[0];for(let[u,d]of s.entries())l.push(o.length),o+=u+1+` 0 obj
`+d+`
endobj
`;let c=o.length;return o+=`xref
0 `+(s.length+1)+`
0000000000 65535 f 
`+l.slice(1).map(u=>String(u).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<< /Size `+(s.length+1)+` /Root 1 0 R >>
startxref
`+c+`
%%EOF
`,new Blob([o],{type:"application/pdf"})}var Lf=n=>ls([n]);function $s(n,e){let t=[],i,a;function r(d,p,f,m){i.list.push({kind:"text",layer:"ROTULO",a:[d,p],value:f,size:m})}function s(){i={W:210,H:297,list:[]},t.push(i),r(15,280,n,6),r(15,11,e(t.length),3),a=265}function o(d,p=3.5,f=72){let m=String(d).replaceAll("\u03C3","sigma").replaceAll("\u03B4","flecha").replaceAll("\u0394","desv. ").replaceAll("\u2248","aprox. ").replaceAll("\u2212","-").replaceAll("\u2074","^4").replaceAll("\u03C0","pi").replaceAll("\u2264","<=").replaceAll("\u2265",">=");for(let x of m.split(/\n+/)){let h="";for(let g of x.match(/\S{1,63}/g)||[])h.length+g.length>f&&(a<24&&s(),r(15,a,h,p),a-=6,h=""),h+=(h?" ":"")+g;h&&(a<24&&s(),r(15,a,h,p),a-=6)}}function l(d){a<42&&s(),a-=3,o(d,4.6)}function c(d,p,f){let m=f*p[1]/p[0];return i.list.push({kind:"image",a:[195-f,271-m],w:f,h:m,jpeg:d,px:p}),271-m}function u(d){a=Math.min(a,d)}return{pages:t,start:s,line:o,heading:l,imagen:c,bajar:u}}function hu(n,e,t,i,a){if(!Number.isFinite(n)||n<=0||!Number.isFinite(e)||e<=0)throw Error("Introduce una medida positiva en mm.");if(t===null!=(i===null))throw Error("Completa los dos l\xEDmites o deja ambos vac\xEDos.");if(t!==null&&(!Number.isFinite(t)||!Number.isFinite(i)||t<0||i<t))throw Error("Revisa el intervalo de aceptaci\xF3n.");if(a!==null&&(!Number.isFinite(a)||a<=0))throw Error("Introduce una incertidumbre expandida positiva o deja el campo vac\xEDo.");let r=e-n,s=1e-9,o="Sin l\xEDmites de aceptaci\xF3n";return t!==null&&(a===null?o=e>=t-s&&e<=i+s?"Dentro de l\xEDmites (lectura)":"Fuera de l\xEDmites (lectura)":e-a>=t-s&&e+a<=i+s?o="Intervalo de medida dentro de l\xEDmites":e+a<t-s||e-a>i+s?o="Intervalo de medida fuera de l\xEDmites":o="Indeterminado por incertidumbre"),{delta:r,absolute:Math.abs(r),relative:100*r/n,decision:o}}function Nx(n,e){let t=n.values,i=[];function a(o,l,c,u,d,p="XY",f="longitud",m=0){i.push({key:o,label:l,n:c,a:u,b:d,plane:p,kind:f,part:m})}function r(o,l,c,u,d,p="agujero",f=0){a(o,l,c,[u-c/2,d],[u+c/2,d],"XY",p,f)}function s(o,l=0){a("height","Altura / espesor del cuerpo",o,[l,0],[l,o],"XZ","altura")}if(["casquillo","arandela","hex"].includes(n.id)){if(r("bore","Di\xE1metro interior",t.bore,0,0),t.outer)r("outer","Di\xE1metro exterior",t.outer,0,0,"exterior");else{let o=e[0].vertices.filter((p,f)=>f%3===0),l=1/0,c=-1/0;for(let p of o)l=Math.min(l,p),c=Math.max(c,p);let u=t.flat/2,d=Math.abs(c-l-t.flat)<.01;a("flat","Distancia entre caras",t.flat,d?[-u,0]:[0,-u],d?[u,0]:[0,u],"XY","exterior")}s(t.height)}if(n.id==="placa"){let o=t.pitch*t.cols,l=t.pitch*t.rows,c=t.pitch/2;a("length","Longitud X",o,[0,0],[o,0]),a("width","Anchura Y",l,[0,0],[0,l]),r("bore","Taladro pasante \xB7 medir por la cara inferior",t.bore,c,c),t.cols>1&&a("pitch","Paso X entre centros",t.pitch,[c,c],[c+t.pitch,c]),s(t.height)}if(n.id==="viga"&&(a("length","Longitud",t.length,[0,0],[t.length,0]),a("width","Ancho",t.width,[0,0],[0,t.width]),s(t.height)),n.id==="llavero"){let o=-1/0;for(let l=1;l<e[0].vertices.length;l+=3)o=Math.max(o,e[0].vertices[l]);r("bore","Agujero del llavero",4,4,o/2),s(t.height)}if(n.id==="libre"){t.base==="Hex\xE1gono"?a("flat","Distancia entre caras",t.flat,[0,-t.flat/2],[0,t.flat/2]):t.base!=="Cilindro"?(a("length","Largo",t.length,[0,t.width/2],[t.length,t.width/2]),a("width","Ancho",t.width,[t.length/2,0],[t.length/2,t.width])):r("outer","Di\xE1metro exterior",t.outer,0,0,"exterior"),t.base==="Perfil en L"&&a("wall","Espesor",t.wall,[0,0],[0,t.wall],"XZ","altura"),s(t.height);for(let o of en(t).filter(l=>t["op"+l+"_face"]===ga(t.base)[0])){let l=Hn(t,o),[c,u]=Vc(t,l)[0],d=qt(t,o);l.type==="Taladro"&&r("op"+o+"_d",d+" \xB7 di\xE1metro",l.d,c,u),l.type==="Hueco"&&(a("op"+o+"_w",d+" \xB7 medida en X",l.w,[c-l.w/2,u],[c+l.w/2,u],"XY","interior"),a("op"+o+"_l",d+" \xB7 medida en Y",l.l,[c,u-l.l/2],[c,u+l.l/2],"XY","interior")),l.type==="Saliente"&&l.form==="Cil\xEDndrico"?r("op"+o+"_d",d+" \xB7 di\xE1metro",l.d,c,u,"exterior"):l.type==="Saliente"&&(a("op"+o+"_w",d+" \xB7 medida en X",l.w,[c-l.w/2,u],[c+l.w/2,u]),a("op"+o+"_l",d+" \xB7 medida en Y",l.l,[c,u-l.l/2],[c,u+l.l/2]))}}if(n.id==="puente"&&(a("span","Luz libre entre pilares",t.span,[4,4],[4+t.span,4],"XZ","interior"),a("clear","Altura libre bajo el tablero",t.height,[5,2],[5,t.height+2],"XZ","altura")),n.id==="calibre"){r("pin","Di\xE1metro del pasador",5,69,12,"exterior",1);for(let o=0;o<10;o++){let l=(o+1)*.05;r("hole"+o,"Agujero \xB7 marca "+l.toFixed(2).replace(".",","),5+l,7+o%5*12,7+Math.floor(o/5)*12)}s(t.height)}if(n.id==="organizador"&&a("bay","Luz del primer compartimento X",t.cols===1?t.length-2*t.wall:t.length/t.cols-1.5*t.wall,[t.wall,t.wall],[t.cols===1?t.length-t.wall:t.length/t.cols-t.wall/2,t.wall],"XY","interior"),["carcasa","caja","corredera"].includes(n.id)&&a("wall","Pared del cuerpo",t.wall,[0,t.wall+1],[t.wall,t.wall+1],"XY","exterior"),n.id==="abrazadera"&&r("inner","Di\xE1metro interior de asiento",t.tube+2*t.gap,0,0),n.id==="escuadra"&&a("slot","Ancho del coliso",t.slot,[t.length*.5,t.width*.23-t.slot/2],[t.length*.5,t.width*.23+t.slot/2],"XY","interior"),n.id==="engranaje"&&a("face","Ancho de dentado",t.height,[0,0],[0,t.height],"XZ","altura"),n.id==="bisagra"&&a("leafspan","Longitud axial",t.height,[0,0],[0,t.height],"XZ","altura"),n.id==="termica"){let{divide:o,D:l}=Zi(t),c=o+t.wall;a("air","Separaci\xF3n entre tabiques",t.air,[c,l*.3],[c+t.air,l*.3],"XY","interior"),a("pass","Ancho del paso de hilos",t.pass,[c,l/2-t.pass/2],[c,l/2+t.pass/2],"XY","interior")}if(n.id==="garita"&&(r("rod","Paso de varilla en la base",t.rod,t.dia/2-11.5,0),a("pitchZ","Altura del plato con separador",t.spacing,[t.dia+4,0],[t.dia+4,t.spacing],"XZ","altura",1)),n.id==="carril"){let o=t.rail/2+t.gap,l=2.8+t.arm+.3;a("jaw","Luz interior entre patillas",2*o,[-o,l],[o,l],"XY","interior"),a("tips","Boca entre dientes",t.rail-2*t.catch,[-t.rail/2+t.catch,l+t.lip+t.gap],[t.rail/2-t.catch,l+t.lip+t.gap],"XY","interior")}if(!i.length||n.placements||["organizador","caja","corredera","escuadra","bisagra","engranaje","abrazadera","termica","garita","carril"].includes(n.id))for(let[o,l]of e.entries()){let c=[1/0,1/0,1/0],u=[-1/0,-1/0,-1/0];for(let d=0;d<l.vertices.length;d++){let p=d%3;c[p]=Math.min(c[p],l.vertices[d]),u[p]=Math.max(u[p],l.vertices[d])}a("ancho"+o,l.name+" \xB7 extensi\xF3n X",u[0]-c[0],[c[0],(c[1]+u[1])/2],[u[0],(c[1]+u[1])/2],"XY","longitud",o),a("alto"+o,l.name+" \xB7 altura Z",u[2]-c[2],[c[0],c[2]],[c[0],u[2]],"XZ","altura",o)}return i}import{PROJECT as nC}from"./js/config.js";var Xt=Uint8Array,vi=Uint16Array,qf=Int32Array,fu=new Xt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),pu=new Xt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),zf=new Xt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),kx=function(n,e){for(var t=new vi(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var a=new qf(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)a[r]=r-t[i]<<5|i;return{b:t,r:a}},Gx=kx(fu,2),Hx=Gx.b,kf=Gx.r;Hx[28]=258,kf[258]=28;var Vx=kx(pu,0),_S=Vx.b,Ox=Vx.r,Gf=new vi(32768);for(It=0;It<32768;++It)za=(It&43690)>>1|(It&21845)<<1,za=(za&52428)>>2|(za&13107)<<2,za=(za&61680)>>4|(za&3855)<<4,Gf[It]=((za&65280)>>8|(za&255)<<8)>>1;var za,It,Sa=(function(n,e,t){for(var i=n.length,a=0,r=new vi(e);a<i;++a)n[a]&&++r[n[a]-1];var s=new vi(e);for(a=1;a<e;++a)s[a]=s[a-1]+r[a-1]<<1;var o;if(t){o=new vi(1<<e);var l=15-e;for(a=0;a<i;++a)if(n[a])for(var c=a<<4|n[a],u=e-n[a],d=s[n[a]-1]++<<u,p=d|(1<<u)-1;d<=p;++d)o[Gf[d]>>l]=c}else for(o=new vi(i),a=0;a<i;++a)n[a]&&(o[a]=Gf[s[n[a]-1]++]>>15-n[a]);return o}),yr=new Xt(288);for(It=0;It<144;++It)yr[It]=8;var It;for(It=144;It<256;++It)yr[It]=9;var It;for(It=256;It<280;++It)yr[It]=7;var It;for(It=280;It<288;++It)yr[It]=8;var It,pl=new Xt(32);for(It=0;It<32;++It)pl[It]=5;var It,bS=Sa(yr,9,0),SS=Sa(yr,9,1),MS=Sa(pl,5,0),AS=Sa(pl,5,1),Nf=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ta=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Of=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Xf=function(n){return(n+7)/8|0},xr=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Xt(n.subarray(e,t))};var ES=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ln=function(n,e,t){var i=new Error(e||ES[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ln),!t)throw i;return i},Wx=function(n,e,t,i){var a=n.length,r=i?i.length:0;if(!a||e.f&&!e.l)return t||new Xt(0);var s=!t,o=s||e.i!=2,l=e.i;s&&(t=new Xt(a*3));var c=function(Ce){var Le=t.length;if(Ce>Le){var Be=new Xt(Math.max(Le*2,Ce));Be.set(t),t=Be}},u=e.f||0,d=e.p||0,p=e.b||0,f=e.l,m=e.d,x=e.m,h=e.n,g=a*8;do{if(!f){u=ta(n,d,1);var y=ta(n,d+1,3);if(d+=3,y)if(y==1)f=SS,m=AS,x=9,h=5;else if(y==2){var C=ta(n,d,31)+257,v=ta(n,d+10,15)+4,A=C+ta(n,d+5,31)+1;d+=14;for(var B=new Xt(A),P=new Xt(19),U=0;U<v;++U)P[zf[U]]=ta(n,d+U*3,7);d+=v*3;for(var j=Nf(P),O=(1<<j)-1,w=Sa(P,j,1),U=0;U<A;){var L=w[ta(n,d,O)];d+=L&15;var S=L>>4;if(S<16)B[U++]=S;else{var z=0,I=0;for(S==16?(I=3+ta(n,d,3),d+=2,z=B[U-1]):S==17?(I=3+ta(n,d,7),d+=3):S==18&&(I=11+ta(n,d,127),d+=7);I--;)B[U++]=z}}var X=B.subarray(0,C),G=B.subarray(C);x=Nf(X),h=Nf(G),f=Sa(X,x,1),m=Sa(G,h,1)}else ln(1);else{var S=Xf(d)+4,_=n[S-4]|n[S-3]<<8,M=S+_;if(M>a){l&&ln(0);break}o&&c(p+_),t.set(n.subarray(S,M),p),e.b=p+=_,e.p=d=M*8,e.f=u;continue}if(d>g){l&&ln(0);break}}o&&c(p+131072);for(var W=(1<<x)-1,Z=(1<<h)-1,ne=d;;ne=d){var z=f[Of(n,d)&W],ue=z>>4;if(d+=z&15,d>g){l&&ln(0);break}if(z||ln(2),ue<256)t[p++]=ue;else if(ue==256){ne=d,f=null;break}else{var E=ue-254;if(ue>264){var U=ue-257,D=fu[U];E=ta(n,d,(1<<D)-1)+Hx[U],d+=D}var V=m[Of(n,d)&Z],K=V>>4;V||ln(3),d+=V&15;var G=_S[K];if(K>3){var D=pu[K];G+=Of(n,d)&(1<<D)-1,d+=D}if(d>g){l&&ln(0);break}o&&c(p+131072);var J=p+E;if(p<G){var re=r-G,Ae=Math.min(G,J);for(re+p<0&&ln(3);p<Ae;++p)t[p]=i[re+p]}for(;p<J;++p)t[p]=t[p-G]}}e.l=f,e.p=ne,e.b=p,e.f=u,f&&(u=1,e.m=x,e.d=m,e.n=h)}while(!u);return p!=t.length&&s?xr(t,0,p):t.subarray(0,p)},ka=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},hl=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Uf=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var a=t.length,r=t.slice();if(!a)return{t:Xx,l:0};if(a==1){var s=new Xt(t[0].s+1);return s[t[0].s]=1,{t:s,l:1}}t.sort(function(M,C){return M.f-C.f}),t.push({s:-1,f:25001});var o=t[0],l=t[1],c=0,u=1,d=2;for(t[0]={s:-1,f:o.f+l.f,l:o,r:l};u!=a-1;)o=t[t[c].f<t[d].f?c++:d++],l=t[c!=u&&t[c].f<t[d].f?c++:d++],t[u++]={s:-1,f:o.f+l.f,l:o,r:l};for(var p=r[0].s,i=1;i<a;++i)r[i].s>p&&(p=r[i].s);var f=new vi(p+1),m=Hf(t[u-1],f,0);if(m>e){var i=0,x=0,h=m-e,g=1<<h;for(r.sort(function(C,v){return f[v.s]-f[C.s]||C.f-v.f});i<a;++i){var y=r[i].s;if(f[y]>e)x+=g-(1<<m-f[y]),f[y]=e;else break}for(x>>=h;x>0;){var S=r[i].s;f[S]<e?x-=1<<e-f[S]++-1:++i}for(;i>=0&&x;--i){var _=r[i].s;f[_]==e&&(--f[_],++x)}m=e}return{t:new Xt(f),l:m}},Hf=function(n,e,t){return n.s==-1?Math.max(Hf(n.l,e,t+1),Hf(n.r,e,t+1)):e[n.s]=t},Ux=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new vi(++e),i=0,a=n[0],r=1,s=function(l){t[i++]=l},o=1;o<=e;++o)if(n[o]==a&&o!=e)++r;else{if(!a&&r>2){for(;r>138;r-=138)s(32754);r>2&&(s(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(s(a),--r;r>6;r-=6)s(8304);r>2&&(s(r-3<<5|8208),r=0)}for(;r--;)s(a);r=1,a=n[o]}return{c:t.subarray(0,i),n:e}},fl=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},qx=function(n,e,t){var i=t.length,a=Xf(e+2);n[a]=i&255,n[a+1]=i>>8,n[a+2]=n[a]^255,n[a+3]=n[a+1]^255;for(var r=0;r<i;++r)n[a+r+4]=t[r];return(a+4+i)*8},Fx=function(n,e,t,i,a,r,s,o,l,c,u){ka(e,u++,t),++a[256];for(var d=Uf(a,15),p=d.t,f=d.l,m=Uf(r,15),x=m.t,h=m.l,g=Ux(p),y=g.c,S=g.n,_=Ux(x),M=_.c,C=_.n,v=new vi(19),A=0;A<y.length;++A)++v[y[A]&31];for(var A=0;A<M.length;++A)++v[M[A]&31];for(var B=Uf(v,7),P=B.t,U=B.l,j=19;j>4&&!P[zf[j-1]];--j);var O=c+5<<3,w=fl(a,yr)+fl(r,pl)+s,L=fl(a,p)+fl(r,x)+s+14+3*j+fl(v,P)+2*v[16]+3*v[17]+7*v[18];if(l>=0&&O<=w&&O<=L)return qx(e,u,n.subarray(l,l+c));var z,I,X,G;if(ka(e,u,1+(L<w)),u+=2,L<w){z=Sa(p,f,0),I=p,X=Sa(x,h,0),G=x;var W=Sa(P,U,0);ka(e,u,S-257),ka(e,u+5,C-1),ka(e,u+10,j-4),u+=14;for(var A=0;A<j;++A)ka(e,u+3*A,P[zf[A]]);u+=3*j;for(var Z=[y,M],ne=0;ne<2;++ne)for(var ue=Z[ne],A=0;A<ue.length;++A){var E=ue[A]&31;ka(e,u,W[E]),u+=P[E],E>15&&(ka(e,u,ue[A]>>5&127),u+=ue[A]>>12)}}else z=bS,I=yr,X=MS,G=pl;for(var A=0;A<o;++A){var D=i[A];if(D>255){var E=D>>18&31;hl(e,u,z[E+257]),u+=I[E+257],E>7&&(ka(e,u,D>>23&31),u+=fu[E]);var V=D&31;hl(e,u,X[V]),u+=G[V],V>3&&(hl(e,u,D>>5&8191),u+=pu[V])}else hl(e,u,z[D]),u+=I[D]}return hl(e,u,z[256]),u+I[256]},TS=new qf([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Xx=new Xt(0),wS=function(n,e,t,i,a,r){var s=r.z||n.length,o=new Xt(i+s+5*(1+Math.ceil(s/7e3))+a),l=o.subarray(i,o.length-a),c=r.l,u=(r.r||0)&7;if(e){u&&(l[0]=r.r>>3);for(var d=TS[e-1],p=d>>13,f=d&8191,m=(1<<t)-1,x=r.p||new vi(32768),h=r.h||new vi(m+1),g=Math.ceil(t/3),y=2*g,S=function(me){return(n[me]^n[me+1]<<g^n[me+2]<<y)&m},_=new qf(25e3),M=new vi(288),C=new vi(32),v=0,A=0,B=r.i||0,P=0,U=r.w||0,j=0;B+2<s;++B){var O=S(B),w=B&32767,L=h[O];if(x[w]=L,h[O]=w,U<=B){var z=s-B;if((v>7e3||P>24576)&&(z>423||!c)){u=Fx(n,l,0,_,M,C,A,P,j,B-j,u),P=v=A=0,j=B;for(var I=0;I<286;++I)M[I]=0;for(var I=0;I<30;++I)C[I]=0}var X=2,G=0,W=f,Z=w-L&32767;if(z>2&&O==S(B-Z))for(var ne=Math.min(p,z)-1,ue=Math.min(32767,B),E=Math.min(258,z);Z<=ue&&--W&&w!=L;){if(n[B+X]==n[B+X-Z]){for(var D=0;D<E&&n[B+D]==n[B+D-Z];++D);if(D>X){if(X=D,G=Z,D>ne)break;for(var V=Math.min(Z,D-2),K=0,I=0;I<V;++I){var J=B-Z+I&32767,re=x[J],Ae=J-re&32767;Ae>K&&(K=Ae,L=J)}}}w=L,L=x[w],Z+=w-L&32767}if(G){_[P++]=268435456|kf[X]<<18|Ox[G];var Ce=kf[X]&31,Le=Ox[G]&31;A+=fu[Ce]+pu[Le],++M[257+Ce],++C[Le],U=B+X,++v}else _[P++]=n[B],++M[n[B]]}}for(B=Math.max(B,U);B<s;++B)_[P++]=n[B],++M[n[B]];u=Fx(n,l,c,_,M,C,A,P,j,B-j,u),c||(r.r=u&7|l[u/8|0]<<3,u-=7,r.h=h,r.p=x,r.i=B,r.w=U)}else{for(var B=r.w||0;B<s+c;B+=65535){var Be=B+65535;Be>=s&&(l[u/8|0]=c,Be=s),u=qx(l,u+1,n.subarray(B,Be))}r.i=s}return xr(o,0,i+Xf(u)+a)},CS=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),RS=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=CS[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var IS=function(n,e,t,i,a){if(!a&&(a={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),s=new Xt(r.length+n.length);s.set(r),s.set(n,r.length),n=s,a.w=r.length}return wS(n,e.level==null?6:e.level,e.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,a)},jx=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var ba=function(n,e){return n[e]|n[e+1]<<8},Bi=function(n,e){return(n[e]|n[e+1]<<8|n[e+2]<<16|n[e+3]<<24)>>>0},Ff=function(n,e){return Bi(n,e)+Bi(n,e+4)*4294967296},Dn=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var PS=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&ln(6,"invalid zlib data"),(n[1]>>5&1)==+!e&&ln(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function jf(n,e){return IS(n,e||{},0,0)}var Bf=(function(){function n(e,t){typeof e=="function"&&(t=e,e={}),this.ondata=t;var i=e&&e.dictionary&&e.dictionary.subarray(-32768);this.s={i:0,b:i?i.length:0},this.o=new Xt(32768),this.p=new Xt(0),i&&this.o.set(i)}return n.prototype.e=function(e){if(this.ondata||ln(5),this.d&&ln(4),!this.p.length)this.p=e;else if(e.length){var t=new Xt(this.p.length+e.length);t.set(this.p),t.set(e,this.p.length),this.p=t}},n.prototype.c=function(e){this.s.i=+(this.d=e||!1);var t=this.s.b,i=Wx(this.p,this.s,this.o);this.ondata(xr(i,t,this.s.b),this.d),this.o=xr(i,this.s.b-32768),this.s.b=this.o.length,this.p=xr(this.p,this.s.p/8|0),this.s.p&=7},n.prototype.push=function(e,t){this.e(e),this.c(t)},n})();function Yf(n,e){return Wx(n,{i:2},e&&e.out,e&&e.dictionary)}var Yx=(function(){function n(e,t){Bf.call(this,e,t),this.v=e&&e.dictionary?2:1}return n.prototype.push=function(e,t){if(Bf.prototype.e.call(this,e),this.v){if(this.p.length<6&&!t)return;this.p=this.p.subarray(PS(this.p,this.v-1)),this.v=0}t&&(this.p.length<4&&ln(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),Bf.prototype.c.call(this,t)},n})();var $x=function(n,e,t,i){for(var a in n){var r=n[a],s=e+a,o=i;Array.isArray(r)&&(o=jx(i,r[1]),r=r[0]),ArrayBuffer.isView(r)?t[s]=[r,o]:(t[s+="/"]=[new Xt(0),o],$x(r,s,t,i))}},Bx=typeof TextEncoder<"u"&&new TextEncoder,Vf=typeof TextDecoder<"u"&&new TextDecoder,DS=0;try{Vf.decode(Xx,{stream:!0}),DS=1}catch{}var LS=function(n){for(var e="",t=0;;){var i=n[t++],a=(i>127)+(i>223)+(i>239);if(t+a>n.length)return{s:e,r:xr(n,t-1)};a?a==3?(i=((i&15)<<18|(n[t++]&63)<<12|(n[t++]&63)<<6|n[t++]&63)-65536,e+=String.fromCharCode(55296|i>>10,56320|i&1023)):a&1?e+=String.fromCharCode((i&31)<<6|n[t++]&63):e+=String.fromCharCode((i&15)<<12|(n[t++]&63)<<6|n[t++]&63):e+=String.fromCharCode(i)}};function Zs(n,e){if(e){for(var t=new Xt(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(Bx)return Bx.encode(n);for(var a=n.length,r=new Xt(n.length+(n.length>>1)),s=0,o=function(u){r[s++]=u},i=0;i<a;++i){if(s+5>r.length){var l=new Xt(s+8+(a-i<<1));l.set(r),r=l}var c=n.charCodeAt(i);c<128||e?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|n.charCodeAt(++i)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return xr(r,0,s)}function NS(n,e){if(e){for(var t="",i=0;i<n.length;i+=16384)t+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return t}else{if(Vf)return Vf.decode(n);var a=LS(n),r=a.s,t=a.r;return t.length&&ln(8),r}}var OS=function(n,e){return e+30+ba(n,e+26)+ba(n,e+28)},US=function(n,e,t){var i=ba(n,e+28),a=ba(n,e+30),r=NS(n.subarray(e+46,e+46+i),!(ba(n,e+8)&2048)),s=e+46+i,o=FS(n,s,a,t,Bi(n,e+20),Bi(n,e+24),Bi(n,e+42)),l=o[0],c=o[1],u=o[2];return[ba(n,e+10),l,c,r,s+a+ba(n,e+32),u]},FS=function(n,e,t,i,a,r,s){var o=a==4294967295,l=r==4294967295,c=s==4294967295,u=e+t,d=o+l+c;if(i&&d){for(;e+4<u;e+=4+ba(n,e+2))if(ba(n,e)==1)return[o?Ff(n,e+4+8*l):a,l?Ff(n,e+4):r,c?Ff(n,e+4+8*(l+o)):s,1];i<2&&ln(13)}return[a,r,s,0]},Wf=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&ln(9),e+=i+4}return e},zx=function(n,e,t,i,a,r,s,o){var l=i.length,c=t.extra,u=o&&o.length,d=Wf(c);Dn(n,e,s!=null?33639248:67324752),e+=4,s!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=a&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var p=new Date(t.mtime==null?Date.now():t.mtime),f=p.getFullYear()-1980;if((f<0||f>119)&&ln(10),Dn(n,e,f<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),e+=4,r!=-1&&(Dn(n,e,t.crc),Dn(n,e+4,r<0?-r-2:r),Dn(n,e+8,t.size)),Dn(n,e+12,l),Dn(n,e+14,d),e+=16,s!=null&&(Dn(n,e,u),Dn(n,e+6,t.attrs),Dn(n,e+10,s),e+=14),n.set(i,e),e+=l,d)for(var m in c){var x=c[m],h=x.length;Dn(n,e,+m),Dn(n,e+2,h),n.set(x,e+4),e+=4+h}return u&&(n.set(o,e),e+=u),e},BS=function(n,e,t,i,a){Dn(n,e,101010256),Dn(n,e+8,t),Dn(n,e+10,t),Dn(n,e+12,i),Dn(n,e+16,a)};function ml(n,e){e||(e={});var t={},i=[];$x(n,"",t,e);var a=0,r=0;for(var s in t){var o=t[s],l=o[0],c=o[1],u=c.level==0?0:8,d=Zs(s),p=d.length,f=c.comment,m=f&&Zs(f),x=m&&m.length,h=Wf(c.extra);p>65535&&ln(11);var g=u?jf(l,c):l,y=g.length,S=RS();S.p(l),i.push(jx(c,{size:l.length,crc:S.d(),c:g,f:d,m,u:p!=s.length||m&&f.length!=x,o:a,compression:u})),a+=30+p+h+y,r+=76+2*(p+h)+(x||0)+y}for(var _=new Xt(r+22),M=a,C=r-a,v=0;v<i.length;++v){var d=i[v];zx(_,d.o,d,d.f,d.u,d.c.length);var A=30+d.f.length+Wf(d.extra);_.set(d.c,d.o+A),zx(_,a,d,d.f,d.u,d.c.length,d.o,d.m),a+=16+A+(d.m?d.m.length:0)}return BS(_,a,i.length,C,M),_}function $f(n,e){for(var t={},i=n.length-22;Bi(n,i)!=101010256;--i)(!i||n.length-i>65558)&&ln(13);var a=ba(n,i+8);if(!a)return{};var r=Bi(n,i+16),s=Bi(n,i-20)==117853008;if(s){var o=Bi(n,i-12);s=Bi(n,o)==101075792,s&&(a=Bi(n,o+32),r=Bi(n,o+48))}for(var l=e&&e.filter,c=0;c<a;++c){var u=US(n,r,s),d=u[0],p=u[1],f=u[2],m=u[3],x=u[4],h=u[5],g=OS(n,h);r=x,(!l||l({name:m,size:p,originalSize:f,compression:d}))&&(d?d==8?t[m]=Yf(n.subarray(g,g+p),{out:new Xt(f)}):ln(14,"unknown compression type "+d):t[m]=xr(n,g,g+p))}return t}var Lr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Iy=0,Pp=1,Py=2;var Ql=1,Dy=2,Ro=3,Or=0,ri=1,Un=2,vs=0,Io=1,Dp=2,Lp=3,Np=4,Ly=5;var _s=100,Ny=101,Oy=102,Uy=103,Fy=104,By=200,zy=201,ky=202,Gy=203,Op=204,Up=205,Hy=206,Vy=207,Wy=208,qy=209,Xy=210,jy=211,Yy=212,$y=213,Zy=214,Gu=0,Hu=1,Vu=2,ho=3,Wu=4,qu=5,Xu=6,ju=7,Fp=0,Jy=1,Ky=2,Ea=0,Bp=1,zp=2,kp=3,Gp=4,Hp=5,Vp=6,Wp=7;var qp=300,bs=301,Po=302,bd=303,Sd=304,fo=1e3,ki=1001,po=1002,gn=1003,Md=1004;var Ss=1005;var Ln=1006,Do=1007;var sa=1008;var pi=1009,Xp=1010,jp=1011,Lo=1012,Ad=1013,oa=1014,la=1015,ca=1016,Ed=1017,Td=1018,Ms=1020,Yp=35902,$p=35899,Zp=1021,Jp=1022,Ei=1023,ja=1026,Qa=1027,Kp=1028,wd=1029,Ur=1030,Cd=1031;var Rd=1033,ec=33776,tc=33777,nc=33778,ic=33779,Id=35840,Pd=35841,Dd=35842,Ld=35843,Nd=36196,Od=37492,Ud=37496,Fd=37488,Bd=37489,ac=37490,zd=37491,kd=37808,Gd=37809,Hd=37810,Vd=37811,Wd=37812,qd=37813,Xd=37814,jd=37815,Yd=37816,$d=37817,Zd=37818,Jd=37819,Kd=37820,Qd=37821,eh=36492,th=36494,nh=36495,ih=36283,ah=36284,rc=36285,rh=36286;var ps=2300,mo=2301,zu=2302,_p=2303,bp=2400,Sp=2401,Mp=2402;var Qy=3200;var sh=0,ev=1,ua="",Qn="srgb",wl="srgb-linear",Cl="linear",Lt="srgb";var ku=7680;var tv=519,nv=512,iv=513,av=514,Qp=515,rv=516,sv=517,em=518,tm=519,ov=35044;var nm="300 es",Gi=2e3,go=2001;function zS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function kS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Rl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lv(){let n=Rl("canvas");return n.style.display="block",n}var Zx={},xo=null;function im(...n){let e="THREE."+n.shift();xo?xo("log",e,...n):console.log(e,...n)}function cv(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=cv(n);let e="THREE."+n.shift();if(xo)xo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=cv(n);let e="THREE."+n.shift();if(xo)xo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Sl(...n){let e=n.join(" ");e in Zx||(Zx[e]=!0,Je(...n))}function uv(n,e,t){return new Promise(function(i,a){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var dv={[Gu]:Gu,[Vu]:Xu,[Wu]:Wu,[ho]:qu,[Hu]:Hu,[Xu]:Vu,[ju]:ju,[qu]:ho},ra=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jx=1234567,Ml=Math.PI/180,yo=180/Math.PI;function As(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function am(n,e){return(n%e+e)%e}function GS(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function HS(n,e,t){return n!==e?(t-n)/(e-n):0}function Al(n,e,t){return(1-t)*n+t*e}function VS(n,e,t,i){return Al(n,e,1-Math.exp(-t*i))}function WS(n,e=1){return e-Math.abs(am(n,e*2)-e)}function qS(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function XS(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jS(n,e){return n+Math.floor(Math.random()*(e-n+1))}function YS(n,e){return n+Math.random()*(e-n)}function $S(n){return n*(.5-Math.random())}function ZS(n){n!==void 0&&(Jx=n);let e=Jx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function JS(n){return n*Ml}function KS(n){return n*yo}function QS(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function eM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tM(n,e,t,i,a){let r=Math.cos,s=Math.sin,o=r(t/2),l=s(t/2),c=r((e+i)/2),u=s((e+i)/2),d=r((e-i)/2),p=s((e-i)/2),f=r((i-e)/2),m=s((i-e)/2);switch(a){case"XYX":n.set(o*u,l*d,l*p,o*c);break;case"YZY":n.set(l*p,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*p,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*u,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function sm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hv(n,e){if(e.constructor===Float32Array)return n;let t=sm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function fv(n,e){if(e.constructor===Float32Array)return n;let t=sm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Es={DEG2RAD:Ml,RAD2DEG:yo,generateUUID:As,clamp:pt,euclideanModulo:am,mapLinear:GS,inverseLerp:HS,lerp:Al,damp:VS,pingpong:WS,smoothstep:qS,smootherstep:XS,randInt:jS,randFloat:YS,randFloatSpread:$S,seededRandom:ZS,degToRad:JS,radToDeg:KS,isPowerOfTwo:QS,ceilPowerOfTwo:eM,floorPowerOfTwo:rm,setQuaternionFromProperEuler:tM,normalize:fv,denormalize:hv},Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*a+e.x,this.y=r*a+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,s,o){let l=i[a+0],c=i[a+1],u=i[a+2],d=i[a+3],p=r[s+0],f=r[s+1],m=r[s+2],x=r[s+3];if(d!==x||l!==p||c!==f||u!==m){let h=l*p+c*f+u*m+d*x;h<0&&(p=-p,f=-f,m=-m,x=-x,h=-h);let g=1-o;if(h<.9995){let y=Math.acos(h),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+p*o,c=c*g+f*o,u=u*g+m*o,d=d*g+x*o}else{l=l*g+p*o,c=c*g+f*o,u=u*g+m*o,d=d*g+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,a,r,s){let o=i[a],l=i[a+1],c=i[a+2],u=i[a+3],d=r[s],p=r[s+1],f=r[s+2],m=r[s+3];return e[t]=o*m+u*d+l*f-c*p,e[t+1]=l*m+u*p+c*d-o*f,e[t+2]=c*m+u*f+o*p-l*d,e[t+3]=u*m-o*d-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(a/2),d=o(r/2),p=l(i/2),f=l(a/2),m=l(r/2);switch(s){case"XYZ":this._x=p*u*d+c*f*m,this._y=c*f*d-p*u*m,this._z=c*u*m+p*f*d,this._w=c*u*d-p*f*m;break;case"YXZ":this._x=p*u*d+c*f*m,this._y=c*f*d-p*u*m,this._z=c*u*m-p*f*d,this._w=c*u*d+p*f*m;break;case"ZXY":this._x=p*u*d-c*f*m,this._y=c*f*d+p*u*m,this._z=c*u*m+p*f*d,this._w=c*u*d-p*f*m;break;case"ZYX":this._x=p*u*d-c*f*m,this._y=c*f*d+p*u*m,this._z=c*u*m-p*f*d,this._w=c*u*d+p*f*m;break;case"YZX":this._x=p*u*d+c*f*m,this._y=c*f*d+p*u*m,this._z=c*u*m-p*f*d,this._w=c*u*d-p*f*m;break;case"XZY":this._x=p*u*d-c*f*m,this._y=c*f*d-p*u*m,this._z=c*u*m+p*f*d,this._w=c*u*d+p*f*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],p=i+o+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(s-a)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(a+s)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(a+s)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(s-a)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+a*c-r*l,this._y=a*u+s*l+r*o-i*c,this._z=r*u+s*c+i*l-a*o,this._w=s*u-i*o-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,r=-r,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kx.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*i),u=2*(o*t-r*a),d=2*(r*i-s*t);return this.x=t+l*c+s*d-o*u,this.y=i+l*u+o*c-r*d,this.z=a+l*d+r*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-r*o,this.y=r*s-i*l,this.z=i*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zf.copy(this).projectOnVector(e),this.sub(Zf)}reflect(e){return this.sub(Zf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zf=new $,Kx=new ii,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,r,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,c)}set(e,t,i,a,r,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],f=i[5],m=i[8],x=a[0],h=a[3],g=a[6],y=a[1],S=a[4],_=a[7],M=a[2],C=a[5],v=a[8];return r[0]=s*x+o*y+l*M,r[3]=s*h+o*S+l*C,r[6]=s*g+o*_+l*v,r[1]=c*x+u*y+d*M,r[4]=c*h+u*S+d*C,r[7]=c*g+u*_+d*v,r[2]=p*x+f*y+m*M,r[5]=p*h+f*S+m*C,r[8]=p*g+f*_+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*r*u+i*o*l+a*r*c-a*s*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*s-o*c,p=o*l-u*r,f=c*r-s*l,m=t*d+i*p+a*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(a*c-u*i)*x,e[2]=(o*i-a*s)*x,e[3]=p*x,e[4]=(u*t-a*l)*x,e[5]=(a*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(s*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Sl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jf.makeScale(e,t)),this}rotate(e){return Sl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jf.makeRotation(-e)),this}translate(e,t){return Sl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jf=new it,Qx=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ey=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nM(){let n={enabled:!0,workingColorSpace:wl,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===Lt&&(a.r=Xa(a.r),a.g=Xa(a.g),a.b=Xa(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Lt&&(a.r=uo(a.r),a.g=uo(a.g),a.b=uo(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ua?Cl:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wl]:{primaries:e,whitePoint:i,transfer:Cl,toXYZ:Qx,fromXYZ:ey,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:Qx,fromXYZ:ey,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),n}var St=nM();function Xa(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Js,vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Js===void 0&&(Js=Rl("canvas")),Js.width=e.width,Js.height=e.height;let a=Js.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Js}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=Xa(r[s]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xa(t[i]/255)*255):t[i]=Xa(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},iM=0,Ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:iM++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(Kf(a[s].image)):r.push(Kf(a[s]))}else r=Kf(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function Kf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var aM=0,Qf=new $,ai=class n extends ra{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ki,a=ki,r=Ln,s=sa,o=Ei,l=pi,c=n.DEFAULT_ANISOTROPY,u=ua){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=As(),this.name="",this.source=new Ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qf).x}get height(){return this.source.getSize(Qf).y}get depth(){return this.source.getSize(Qf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fo:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fo:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=qp;ai.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,l=e.elements,c=l[0],u=l[4],d=l[8],p=l[1],f=l[5],m=l[9],x=l[2],h=l[6],g=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(m-h)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(m+h)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(f+1)/2,M=(g+1)/2,C=(u+p)/4,v=(d+x)/4,A=(m+h)/4;return S>_&&S>M?S<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(S),a=C/i,r=v/i):_>M?_<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(_),i=C/a,r=A/a):M<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(M),i=v/r,a=A/r),this.set(i,a,r,t),this}let y=Math.sqrt((h-m)*(h-m)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(h-m)/y,this.y=(d-x)/y,this.z=(p-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yu=class extends ra{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let a=i.count;for(let r=0;r<a;r++)this.textures[r]=new ai({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Ya(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends Yu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Il=class extends ai{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=gn,this.minFilter=gn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $u=class extends ai{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=gn,this.minFilter=gn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,a,r,s,o,l,c,u,d,p,f,m,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,c,u,d,p,f,m,x,h)}set(e,t,i,a,r,s,o,l,c,u,d,p,f,m,x,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=a,g[1]=r,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=p,g[3]=f,g[7]=m,g[11]=x,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),s=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,r=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=s*u,f=s*d,m=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=p-x*c,t[9]=-o*l,t[2]=x-p*c,t[6]=m+f*c,t[10]=s*l}else if(e.order==="YXZ"){let p=l*u,f=l*d,m=c*u,x=c*d;t[0]=p+x*o,t[4]=m*o-f,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-o,t[2]=f*o-m,t[6]=x+p*o,t[10]=s*l}else if(e.order==="ZXY"){let p=l*u,f=l*d,m=c*u,x=c*d;t[0]=p-x*o,t[4]=-s*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=s*u,t[9]=x-p*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let p=s*u,f=s*d,m=o*u,x=o*d;t[0]=l*u,t[4]=m*c-f,t[8]=p*c+x,t[1]=l*d,t[5]=x*c+p,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let p=s*l,f=s*c,m=o*l,x=o*c;t[0]=l*u,t[4]=x-p*d,t[8]=m*d+f,t[1]=d,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+m,t[10]=p-x*d}else if(e.order==="XZY"){let p=s*l,f=s*c,m=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=p*d+x,t[5]=s*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=x*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rM,e,sM)}lookAt(e,t,i){let a=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),vr.crossVectors(i,_i),vr.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),vr.crossVectors(i,_i)),vr.normalize(),mu.crossVectors(_i,vr),a[0]=vr.x,a[4]=mu.x,a[8]=_i.x,a[1]=vr.y,a[5]=mu.y,a[9]=_i.y,a[2]=vr.z,a[6]=mu.z,a[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],f=i[13],m=i[2],x=i[6],h=i[10],g=i[14],y=i[3],S=i[7],_=i[11],M=i[15],C=a[0],v=a[4],A=a[8],B=a[12],P=a[1],U=a[5],j=a[9],O=a[13],w=a[2],L=a[6],z=a[10],I=a[14],X=a[3],G=a[7],W=a[11],Z=a[15];return r[0]=s*C+o*P+l*w+c*X,r[4]=s*v+o*U+l*L+c*G,r[8]=s*A+o*j+l*z+c*W,r[12]=s*B+o*O+l*I+c*Z,r[1]=u*C+d*P+p*w+f*X,r[5]=u*v+d*U+p*L+f*G,r[9]=u*A+d*j+p*z+f*W,r[13]=u*B+d*O+p*I+f*Z,r[2]=m*C+x*P+h*w+g*X,r[6]=m*v+x*U+h*L+g*G,r[10]=m*A+x*j+h*z+g*W,r[14]=m*B+x*O+h*I+g*Z,r[3]=y*C+S*P+_*w+M*X,r[7]=y*v+S*U+_*L+M*G,r[11]=y*A+S*j+_*z+M*W,r[15]=y*B+S*O+_*I+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],p=e[10],f=e[14],m=e[3],x=e[7],h=e[11],g=e[15],y=l*f-c*p,S=o*f-c*d,_=o*p-l*d,M=s*f-c*u,C=s*p-l*u,v=s*d-o*u;return t*(x*y-h*S+g*_)-i*(m*y-h*M+g*C)+a*(m*S-x*M+g*v)-r*(m*_-x*C+h*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-i*(r*u-o*l)+a*(r*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],p=e[10],f=e[11],m=e[12],x=e[13],h=e[14],g=e[15],y=t*o-i*s,S=t*l-a*s,_=t*c-r*s,M=i*l-a*o,C=i*c-r*o,v=a*c-r*l,A=u*x-d*m,B=u*h-p*m,P=u*g-f*m,U=d*h-p*x,j=d*g-f*x,O=p*g-f*h,w=y*O-S*j+_*U+M*P-C*B+v*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/w;return e[0]=(o*O-l*j+c*U)*L,e[1]=(a*j-i*O-r*U)*L,e[2]=(x*v-h*C+g*M)*L,e[3]=(p*C-d*v-f*M)*L,e[4]=(l*P-s*O-c*B)*L,e[5]=(t*O-a*P+r*B)*L,e[6]=(h*_-m*v-g*S)*L,e[7]=(u*v-p*_+f*S)*L,e[8]=(s*j-o*P+c*A)*L,e[9]=(i*P-t*j-r*A)*L,e[10]=(m*C-x*_+g*y)*L,e[11]=(d*_-u*C-f*y)*L,e[12]=(o*B-s*U-l*A)*L,e[13]=(t*U-i*B+a*A)*L,e[14]=(x*S-m*M-h*y)*L,e[15]=(u*M-d*S+p*y)*L,this}scale(e){let t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),r=1-i,s=e.x,o=e.y,l=e.z,c=r*s,u=r*o;return this.set(c*s+i,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+i,u*l-a*s,0,c*l-a*o,u*l+a*s,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,s){return this.set(1,i,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,u=s+s,d=o+o,p=r*c,f=r*u,m=r*d,x=s*u,h=s*d,g=o*d,y=l*c,S=l*u,_=l*d,M=i.x,C=i.y,v=i.z;return a[0]=(1-(x+g))*M,a[1]=(f+_)*M,a[2]=(m-S)*M,a[3]=0,a[4]=(f-_)*C,a[5]=(1-(p+g))*C,a[6]=(h+y)*C,a[7]=0,a[8]=(m+S)*v,a[9]=(h-y)*v,a[10]=(1-(p+x))*v,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let s=Ks.set(a[0],a[1],a[2]).length(),o=Ks.set(a[4],a[5],a[6]).length(),l=Ks.set(a[8],a[9],a[10]).length();r<0&&(s=-s),na.copy(this);let c=1/s,u=1/o,d=1/l;return na.elements[0]*=c,na.elements[1]*=c,na.elements[2]*=c,na.elements[4]*=u,na.elements[5]*=u,na.elements[6]*=u,na.elements[8]*=d,na.elements[9]*=d,na.elements[10]*=d,t.setFromRotationMatrix(na),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,a,r,s,o=Gi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-a),p=(t+e)/(t-e),f=(i+a)/(i-a),m,x;if(l)m=r/(s-r),x=s*r/(s-r);else if(o===Gi)m=-(s+r)/(s-r),x=-2*s*r/(s-r);else if(o===go)m=-s/(s-r),x=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,r,s,o=Gi,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-a),p=-(t+e)/(t-e),f=-(i+a)/(i-a),m,x;if(l)m=1/(s-r),x=s/(s-r);else if(o===Gi)m=-2/(s-r),x=-(s+r)/(s-r);else if(o===go)m=-1/(s-r),x=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ks=new $,na=new Tt,rM=new $(0,0,0),sM=new $(1,1,1),vr=new $,mu=new $,_i=new $,ty=new Tt,ny=new ii,$a=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],u=a[9],d=a[2],p=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ty.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ty,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ny.setFromEuler(this),this.setFromQuaternion(ny,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$a.DEFAULT_ORDER="XYZ";var Pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},oM=0,iy=new $,Qs=new ii,Ga=new Tt,gu=new $,gl=new $,lM=new $,cM=new ii,ay=new $(1,0,0),ry=new $(0,1,0),sy=new $(0,0,1),oy={type:"added"},uM={type:"removed"},eo={type:"childadded",child:null},ep={type:"childremoved",child:null},Nn=class n extends ra{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new $,t=new $a,i=new ii,a=new $(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Tt},normalMatrix:{value:new it}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(ay,e)}rotateY(e){return this.rotateOnAxis(ry,e)}rotateZ(e){return this.rotateOnAxis(sy,e)}translateOnAxis(e,t){return iy.copy(e).applyQuaternion(this.quaternion),this.position.add(iy.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ay,e)}translateY(e){return this.translateOnAxis(ry,e)}translateZ(e){return this.translateOnAxis(sy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ga.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gu.copy(e):gu.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ga.lookAt(gl,gu,this.up):Ga.lookAt(gu,gl,this.up),this.quaternion.setFromRotationMatrix(Ga),a&&(Ga.extractRotation(a.matrixWorld),Qs.setFromRotationMatrix(Ga),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oy),eo.child=e,this.dispatchEvent(eo),eo.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uM),ep.child=e,this.dispatchEvent(ep),ep.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oy),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,lM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,cM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*a,r[13]+=i-r[1]*t-r[5]*i-r[9]*a,r[14]+=a-r[2]*t-r[6]*i-r[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),p=s(e.skeletons),f=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=a,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nn.DEFAULT_UP=new $(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dM={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let x of e.hand.values()){let h=t.getJointPose(x,i),g=this._getHandJoint(c,x);h!==null&&(g.matrix.fromArray(h.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=h.radius),g.visible=h!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&p>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dM)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},xu={h:0,s:0,l:0};function tp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var dt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=St.workingColorSpace){if(e=am(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=tp(s,r,e+1/3),this.g=tp(s,r,e),this.b=tp(s,r,e-1/3)}return St.colorSpaceToWorking(this,a),this}setStyle(e,t=Qn){function i(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qn){let i=pv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xa(e.r),this.g=Xa(e.g),this.b=Xa(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return St.workingToColorSpace(Wn.copy(this),e),Math.round(pt(Wn.r*255,0,255))*65536+Math.round(pt(Wn.g*255,0,255))*256+Math.round(pt(Wn.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Wn.copy(this),t);let i=Wn.r,a=Wn.g,r=Wn.b,s=Math.max(i,a,r),o=Math.min(i,a,r),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=u<=.5?d/(s+o):d/(2-s-o),s){case i:l=(a-r)/d+(a<r?6:0);break;case a:l=(r-i)/d+2;break;case r:l=(i-a)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Qn){St.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,i=Wn.g,a=Wn.b;return e!==Qn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(xu);let i=Al(_r.h,xu.h,t),a=Al(_r.s,xu.s,t),r=Al(_r.l,xu.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new dt;dt.NAMES=pv;var Er=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $a,this.environmentIntensity=1,this.environmentRotation=new $a,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ia=new $,Ha=new $,np=new $,Va=new $,to=new $,no=new $,ly=new $,ip=new $,ap=new $,rp=new $,sp=new $t,op=new $t,lp=new $t,Ar=class n{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),ia.subVectors(e,t),a.cross(ia);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){ia.subVectors(a,t),Ha.subVectors(i,t),np.subVectors(e,t);let s=ia.dot(ia),o=ia.dot(Ha),l=ia.dot(np),c=Ha.dot(Ha),u=Ha.dot(np),d=s*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(c*l-o*u)*p,m=(s*u-o*l)*p;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Va)===null?!1:Va.x>=0&&Va.y>=0&&Va.x+Va.y<=1}static getInterpolation(e,t,i,a,r,s,o,l){return this.getBarycoord(e,t,i,a,Va)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Va.x),l.addScaledVector(s,Va.y),l.addScaledVector(o,Va.z),l)}static getInterpolatedAttribute(e,t,i,a,r,s){return sp.setScalar(0),op.setScalar(0),lp.setScalar(0),sp.fromBufferAttribute(e,t),op.fromBufferAttribute(e,i),lp.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(sp,r.x),s.addScaledVector(op,r.y),s.addScaledVector(lp,r.z),s}static isFrontFacing(e,t,i,a){return ia.subVectors(i,t),Ha.subVectors(e,t),ia.cross(Ha).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ia.subVectors(this.c,this.b),Ha.subVectors(this.a,this.b),ia.cross(Ha).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,r=this.c,s,o;to.subVectors(a,i),no.subVectors(r,i),ip.subVectors(e,i);let l=to.dot(ip),c=no.dot(ip);if(l<=0&&c<=0)return t.copy(i);ap.subVectors(e,a);let u=to.dot(ap),d=no.dot(ap);if(u>=0&&d<=u)return t.copy(a);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(i).addScaledVector(to,s);rp.subVectors(e,r);let f=to.dot(rp),m=no.dot(rp);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(no,o);let h=u*m-f*d;if(h<=0&&d-u>=0&&f-m>=0)return ly.subVectors(r,a),o=(d-u)/(d-u+(f-m)),t.copy(a).addScaledVector(ly,o);let g=1/(h+x+p);return s=x*g,o=p*g,t.copy(i).addScaledVector(to,s).addScaledVector(no,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hi=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(aa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(aa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=aa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,aa):aa.fromBufferAttribute(r,s),aa.applyMatrix4(e.matrixWorld),this.expandByPoint(aa);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yu.copy(i.boundingBox)),yu.applyMatrix4(e.matrixWorld),this.union(yu)}let a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,aa),aa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xl),vu.subVectors(this.max,xl),io.subVectors(e.a,xl),ao.subVectors(e.b,xl),ro.subVectors(e.c,xl),br.subVectors(ao,io),Sr.subVectors(ro,ao),cs.subVectors(io,ro);let t=[0,-br.z,br.y,0,-Sr.z,Sr.y,0,-cs.z,cs.y,br.z,0,-br.x,Sr.z,0,-Sr.x,cs.z,0,-cs.x,-br.y,br.x,0,-Sr.y,Sr.x,0,-cs.y,cs.x,0];return!cp(t,io,ao,ro,vu)||(t=[1,0,0,0,1,0,0,0,1],!cp(t,io,ao,ro,vu))?!1:(_u.crossVectors(br,Sr),t=[_u.x,_u.y,_u.z],cp(t,io,ao,ro,vu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,aa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(aa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wa=[new $,new $,new $,new $,new $,new $,new $,new $],aa=new $,yu=new Hi,io=new $,ao=new $,ro=new $,br=new $,Sr=new $,cs=new $,xl=new $,vu=new $,_u=new $,us=new $;function cp(n,e,t,i,a){for(let r=0,s=n.length-3;r<=s;r+=3){us.fromArray(n,r);let o=a.x*Math.abs(us.x)+a.y*Math.abs(us.y)+a.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),u=i.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var mn=new $,bu=new Pe,hM=0,sn=class extends ra{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ov,this.updateRanges=[],this.gpuType=la,this.version=0,this._normalizationScale=e!==void 0?sm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bu.fromBufferAttribute(this,t),bu.applyMatrix3(e),this.setXY(t,bu.x,bu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hv(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fv(e,this.array)}};var Dl=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ll=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Yt=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},fM=new Hi,yl=new $,up=new $,ms=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):fM.setFromPoints(e).getCenter(i);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yl.subVectors(e,this.center);let t=yl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(yl,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(up.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yl.copy(e.center).add(up)),this.expandByPoint(yl.copy(e.center).sub(up))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pM=0,zi=new Tt,dp=new Nn,so=new $,bi=new Hi,vl=new Hi,Cn=new $,Rn=class n extends ra{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zS(e)?Ll:Dl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,t,i){return zi.makeTranslation(e,t,i),this.applyMatrix4(zi),this}scale(e,t,i){return zi.makeScale(e,t,i),this.applyMatrix4(zi),this}lookAt(e){return dp.lookAt(e),dp.updateMatrix(),this.applyMatrix4(dp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,r=e.length;a<r;a++){let s=e[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let r=t[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];vl.setFromBufferAttribute(o),this.morphTargetsRelative?(Cn.addVectors(bi.min,vl.min),bi.expandByPoint(Cn),Cn.addVectors(bi.max,vl.max),bi.expandByPoint(Cn)):(bi.expandByPoint(vl.min),bi.expandByPoint(vl.max))}bi.getCenter(i);let a=0;for(let r=0,s=e.count;r<s;r++)Cn.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared(Cn));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Cn.fromBufferAttribute(o,c),l&&(so.fromBufferAttribute(e,c),Cn.add(so)),a=Math.max(a,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,r=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new $,l[B]=new $;let u=new $,d=new $,p=new $,f=new Pe,m=new Pe,x=new Pe,h=new $,g=new $;function y(B,P,U){c[B]=c[P]=c[U]=1,u.fromBufferAttribute(i,B),d.fromBufferAttribute(i,P),p.fromBufferAttribute(i,U),f.fromBufferAttribute(r,B),m.fromBufferAttribute(r,P),x.fromBufferAttribute(r,U),d.sub(u),p.sub(u),m.sub(f),x.sub(f);let j=1/(m.x*x.y-x.x*m.y);isFinite(j)&&(h.copy(d).multiplyScalar(x.y).addScaledVector(p,-m.y).multiplyScalar(j),g.copy(p).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(j),o[B].add(h),o[P].add(h),o[U].add(h),l[B].add(g),l[P].add(g),l[U].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let B=0,P=S.length;B<P;++B){let U=S[B],j=U.start,O=U.count;for(let w=j,L=j+O;w<L;w+=3)y(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let _=new $,M=new $,C=new $,v=new $;function A(B){C.fromBufferAttribute(a,B),v.copy(C);let P=o[B];_.copy(P),_.sub(C.multiplyScalar(C.dot(P))).normalize(),M.crossVectors(v,P);let j=M.dot(l[B])<0?-1:1;s.setXYZW(B,_.x,_.y,_.z,j)}for(let B=0,P=i.count;B<P;++B)c[B]&&A(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let a=new $,r=new $,s=new $,o=new $,l=new $,c=new $,u=new $,d=new $;if(e)for(let p=0,f=e.count;p<f;p+=3){let m=e.getX(p+0),x=e.getX(p+1),h=e.getX(p+2);a.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,h),u.subVectors(s,r),d.subVectors(a,r),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,h),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)a.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),u.subVectors(s,r),d.subVectors(a,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,p=new c.constructor(l.length*u),f=0,m=0;for(let x=0,h=l.length;x<h;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let g=0;g<u;g++)p[m++]=c[f++]}return new sn(p,u,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let p=c[u],f=e(p,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(a[l]=u,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hp=new $,mM=new $,gM=new it,ei=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=hp.subVectors(i,t).cross(mM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(hp),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gM.getNormalMatrix(e),a=this.coplanarPoint(hp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xM=0,Za=class extends ra{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=As(),this.name="",this.type="Material",this.blending=Io,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Op,this.blendDst=Up,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ku,this.stencilZFail=ku,this.stencilZPass=ku,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(t){let r=a(e.textures),s=a(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qa=new $,fp=new $,Su=new $,Mu=new $,gs=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qa.copy(this.origin).addScaledVector(this.direction,t),qa.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){fp.copy(e).add(t).multiplyScalar(.5),Su.copy(t).sub(e).normalize(),Mu.copy(this.origin).sub(fp);let r=e.distanceTo(t)*.5,s=-this.direction.dot(Su),o=Mu.dot(this.direction),l=-Mu.dot(Su),c=Mu.lengthSq(),u=Math.abs(1-s*s),d,p,f,m;if(u>0)if(d=s*l-o,p=s*o-l,m=r*u,d>=0)if(p>=-m)if(p<=m){let x=1/u;d*=x,p*=x,f=d*(d+s*p+2*o)+p*(s*d+p+2*l)+c}else p=r,d=Math.max(0,-(s*p+o)),f=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(s*p+o)),f=-d*d+p*(p+2*l)+c;else p<=-m?(d=Math.max(0,-(-s*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c):p<=m?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(d=Math.max(0,-(s*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c);else p=s>0?-r:r,d=Math.max(0,-(s*p+o)),f=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(fp).addScaledVector(Su,p),f}intersectSphere(e,t){if(e.radius<0)return null;qa.subVectors(e.center,this.origin);let i=qa.dot(this.direction),a=qa.dot(qa)-i*i,r=e.radius*e.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,s,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,a=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,a=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,s=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,s=(e.min.y-p.y)*u),i>s||r>a||((r>i||isNaN(i))&&(i=r),(s<a||isNaN(a))&&(a=s),d>=0?(o=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,qa)!==null}intersectTriangle(e,t,i,a,r){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-s.x,p=e.y-s.y,f=e.z-s.z,m=t.x-s.x,x=t.y-s.y,h=t.z-s.z,g=i.x-s.x,y=i.y-s.y,S=i.z-s.z,_=Math.abs(l),M=Math.abs(c),C=Math.abs(u),v,A,B,P,U,j,O,w,L,z,I,X;if(_>=M&&_>=C?(B=l,j=d,L=m,X=g,l>=0?(v=c,A=u,P=p,U=f,O=x,w=h,z=y,I=S):(v=u,A=c,P=f,U=p,O=h,w=x,z=S,I=y)):M>=C?(B=c,j=p,L=x,X=y,c>=0?(v=u,A=l,P=f,U=d,O=h,w=m,z=S,I=g):(v=l,A=u,P=d,U=f,O=m,w=h,z=g,I=S)):(B=u,j=f,L=h,X=S,u>=0?(v=l,A=c,P=d,U=p,O=m,w=x,z=g,I=y):(v=c,A=l,P=p,U=d,O=x,w=m,z=y,I=g)),B===0)return null;let G=v/B,W=A/B,Z=1/B,ne=P-G*j,ue=U-W*j,E=O-G*L,D=w-W*L,V=z-G*X,K=I-W*X,J=V*D-K*E,re=ne*K-ue*V,Ae=E*ue-D*ne;if(a){if(J<0||re<0||Ae<0)return null}else if((J<0||re<0||Ae<0)&&(J>0||re>0||Ae>0))return null;let Ce=J+re+Ae;if(Ce===0)return null;let Le=Z*(J*j+re*L+Ae*X);return(Ce>0?Le<0:Le>0)?null:this.at(Le/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bo=class extends Za{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $a,this.combine=Fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cy=new Tt,ds=new gs,Au=new ms,uy=new $,Eu=new $,Tu=new $,wu=new $,pp=new $,Cu=new $,dy=new $,Ru=new $,On=class extends Nn{constructor(e=new Rn,t=new bo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(r&&o){Cu.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(pp.fromBufferAttribute(d,e),s?Cu.addScaledVector(pp,u):Cu.addScaledVector(pp.sub(t),u))}t.add(Cu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Au.copy(i.boundingSphere),Au.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(Au.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Au,uy)===null||ds.origin.distanceToSquared(uy)>(e.far-e.near)**2))&&(cy.copy(r).invert(),ds.copy(e.ray).applyMatrix4(cy),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,x=p.length;m<x;m++){let h=p[m],g=s[h.materialIndex],y=Math.max(h.start,f.start),S=Math.min(o.count,Math.min(h.start+h.count,f.start+f.count));for(let _=y,M=S;_<M;_+=3){let C=o.getX(_),v=o.getX(_+1),A=o.getX(_+2);a=Iu(this,g,e,i,c,u,d,C,v,A),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=h.materialIndex,t.push(a))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let h=m,g=x;h<g;h+=3){let y=o.getX(h),S=o.getX(h+1),_=o.getX(h+2);a=Iu(this,s,e,i,c,u,d,y,S,_),a&&(a.faceIndex=Math.floor(h/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,x=p.length;m<x;m++){let h=p[m],g=s[h.materialIndex],y=Math.max(h.start,f.start),S=Math.min(l.count,Math.min(h.start+h.count,f.start+f.count));for(let _=y,M=S;_<M;_+=3){let C=_,v=_+1,A=_+2;a=Iu(this,g,e,i,c,u,d,C,v,A),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=h.materialIndex,t.push(a))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let h=m,g=x;h<g;h+=3){let y=h,S=h+1,_=h+2;a=Iu(this,s,e,i,c,u,d,y,S,_),a&&(a.faceIndex=Math.floor(h/3),t.push(a))}}}};function yM(n,e,t,i,a,r,s,o){let l;if(e.side===ri?l=i.intersectTriangle(s,r,a,!0,o):l=i.intersectTriangle(a,r,s,e.side===Or,o),l===null)return null;Ru.copy(o),Ru.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ru);return c<t.near||c>t.far?null:{distance:c,point:Ru.clone(),object:n}}function Iu(n,e,t,i,a,r,s,o,l,c){n.getVertexPosition(o,Eu),n.getVertexPosition(l,Tu),n.getVertexPosition(c,wu);let u=yM(n,e,t,i,Eu,Tu,wu,dy);if(u){let d=new $;Ar.getBarycoord(dy,Eu,Tu,wu,d),a&&(u.uv=Ar.getInterpolatedAttribute(a,o,l,c,d,new Pe)),r&&(u.uv1=Ar.getInterpolatedAttribute(r,o,l,c,d,new Pe)),s&&(u.normal=Ar.getInterpolatedAttribute(s,o,l,c,d,new $),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new $,materialIndex:0};Ar.getNormal(Eu,Tu,wu,p.normal),u.face=p,u.barycoord=d}return u}var Zu=class extends ai{constructor(e=null,t=1,i=1,a,r,s,o,l,c=gn,u=gn,d,p){super(null,s,o,l,c,u,a,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=new ms,vM=new Pe(.5,.5),Pu=new $,Tr=class{constructor(e=new ei,t=new ei,i=new ei,a=new ei,r=new ei,s=new ei){this.planes=[e,t,i,a,r,s]}set(e,t,i,a,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi,i=!1){let a=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],f=r[7],m=r[8],x=r[9],h=r[10],g=r[11],y=r[12],S=r[13],_=r[14],M=r[15];if(a[0].setComponents(c-s,f-u,g-m,M-y).normalize(),a[1].setComponents(c+s,f+u,g+m,M+y).normalize(),a[2].setComponents(c+o,f+d,g+x,M+S).normalize(),a[3].setComponents(c-o,f-d,g-x,M-S).normalize(),i)a[4].setComponents(l,p,h,_).normalize(),a[5].setComponents(c-l,f-p,g-h,M-_).normalize();else if(a[4].setComponents(c-l,f-p,g-h,M-_).normalize(),t===Gi)a[5].setComponents(c+l,f+p,g+h,M+_).normalize();else if(t===go)a[5].setComponents(l,p,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=vM.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(Pu.x=a.normal.x>0?e.max.x:e.min.x,Pu.y=a.normal.y>0?e.max.y:e.min.y,Pu.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Pu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hy=new Tt,Ju=class n{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let r=t[a];hy.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[a]===void 0&&(i[a]=new Tr),i[a].setFromProjectionMatrix(hy,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new Tr),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var wr=class extends Za{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ku=new $,Qu=new $,fy=new Tt,_l=new gs,Du=new ms,mp=new $,py=new $,So=class extends Nn{constructor(e=new Rn,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let a=1,r=t.count;a<r;a++)Ku.fromBufferAttribute(t,a-1),Qu.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=Ku.distanceTo(Qu);e.setAttribute("lineDistance",new Yt(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,r=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Du.copy(i.boundingSphere),Du.applyMatrix4(a),Du.radius+=r,e.ray.intersectsSphere(Du)===!1)return;fy.copy(a).invert(),_l.copy(e.ray).applyMatrix4(fy);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let f=Math.max(0,s.start),m=Math.min(u.count,s.start+s.count);for(let x=f,h=m-1;x<h;x+=c){let g=u.getX(x),y=u.getX(x+1),S=Lu(this,e,_l,l,g,y,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(m-1),h=u.getX(f),g=Lu(this,e,_l,l,x,h,m-1);g&&t.push(g)}}else{let f=Math.max(0,s.start),m=Math.min(p.count,s.start+s.count);for(let x=f,h=m-1;x<h;x+=c){let g=Lu(this,e,_l,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Lu(this,e,_l,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lu(n,e,t,i,a,r,s){let o=n.geometry.attributes.position;if(Ku.fromBufferAttribute(o,a),Qu.fromBufferAttribute(o,r),t.distanceSqToSegment(Ku,Qu,mp,py)>i)return;mp.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(mp);if(!(c<e.near||c>e.far))return{distance:c,point:py.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var my=new $,gy=new $,Mo=class extends So{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let a=0,r=t.count;a<r;a+=2)my.fromBufferAttribute(t,a),gy.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+my.distanceTo(gy);e.setAttribute("lineDistance",new Yt(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cr=class extends ai{constructor(e=[],t,i,a,r,s,o,l,c,u,d,p){super(null,s,o,l,c,u,a,r,d,p),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Nl=class extends ai{constructor(e=[],t=bs,i,a,r,s,o,l,c,u){super(e,t,i,a,r,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ja=class extends ai{constructor(e,t,i=oa,a,r,s,o=gn,l=gn,c,u=ja,d=1){if(u!==ja&&u!==Qa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,a,r,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ol=class extends Ja{constructor(e,t=oa,i=bs,a,r,s=gn,o=gn,l,c=ja){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,a,r,s,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ul=class extends ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rr=class n extends Rn{constructor(e=1,t=1,i=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],u=[],d=[],p=0,f=0;m("z","y","x",-1,-1,i,t,e,s,r,0),m("z","y","x",1,-1,i,t,-e,s,r,1),m("x","z","y",1,1,e,i,t,a,s,2),m("x","z","y",1,-1,e,i,-t,a,s,3),m("x","y","z",1,-1,e,t,i,a,r,4),m("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2));function m(x,h,g,y,S,_,M,C,v,A,B){let P=_/v,U=M/A,j=_/2,O=M/2,w=C/2,L=v+1,z=A+1,I=0,X=0,G=new $;for(let W=0;W<z;W++){let Z=W*U-O;for(let ne=0;ne<L;ne++){let ue=ne*P-j;G[x]=ue*y,G[h]=Z*S,G[g]=w,c.push(G.x,G.y,G.z),G[x]=0,G[h]=0,G[g]=C>0?1:-1,u.push(G.x,G.y,G.z),d.push(ne/v),d.push(1-W/A),I+=1}}for(let W=0;W<A;W++)for(let Z=0;Z<v;Z++){let ne=p+Z+L*W,ue=p+Z+L*(W+1),E=p+(Z+1)+L*(W+1),D=p+(Z+1)+L*W;l.push(ne,ue,D),l.push(ue,E,D),X+=6}o.addGroup(f,X,B),f+=X,p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,a=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),r+=i.distanceTo(a),t.push(r),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),a=0,r=i.length,s;t?s=t:s=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),c=i[a]-s,c<0)o=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,i[a]===s)return a/(r-1);let u=i[a],p=i[a+1]-u,f=(s-u)/p;return(a+f)/(r-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);let s=this.getPoint(a),o=this.getPoint(r),l=t||(s.isVector2?new Pe:new $);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new $,a=[],r=[],s=[],o=new $,l=new Tt;for(let f=0;f<=e;f++){let m=f/e;a[f]=this.getTangentAt(m,new $)}r[0]=new $,s[0]=new $;let c=Number.MAX_VALUE,u=Math.abs(a[0].x),d=Math.abs(a[0].y),p=Math.abs(a[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(a[0],i).normalize(),r[0].crossVectors(a[0],o),s[0].crossVectors(a[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(a[f-1],a[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(pt(a[f-1].dot(a[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}s[f].crossVectors(a[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,a[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(a[m],f*m)),s[m].crossVectors(a[m],r[m])}return{tangents:a,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ao=class extends Mi{constructor(e=0,t=0,i=1,a=1,r=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let i=t,a=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(s?r=0:r=a),this.aClockwise===!0&&!s&&(r===a?r=-a:r=r-a);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*d+this.aX,c=p*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ed=class extends Ao{constructor(e,t,i,a,r,s){super(e,t,i,i,a,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function om(){let n=0,e=0,t=0,i=0;function a(r,s,o,l){n=r,e=o,t=-3*r+3*s-2*o-l,i=2*r-2*s+o+l}return{initCatmullRom:function(r,s,o,l,c){a(s,o,c*(o-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,o,l,c,u,d){let p=(s-r)/c-(o-r)/(c+u)+(o-s)/u,f=(o-s)/u-(l-s)/(u+d)+(l-o)/d;p*=u,f*=u,a(s,o,p,f)},calc:function(r){let s=r*r,o=s*r;return n+e*r+t*s+i*o}}}var xy=new $,yy=new $,gp=new om,xp=new om,yp=new om,td=class extends Mi{constructor(e=[],t=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=a}getPoint(e,t=new $){let i=t,a=this.points,r=a.length,s=(r-(this.closed?0:1))*e,o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=a[(o-1)%r]:(yy.subVectors(a[0],a[1]).add(a[0]),c=yy);let d=a[o%r],p=a[(o+1)%r];if(this.closed||o+2<r?u=a[(o+2)%r]:(xy.subVectors(a[r-1],a[r-2]).add(a[r-1]),u=xy),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(p),f),h=Math.pow(p.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),h<1e-4&&(h=x),gp.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,m,x,h),xp.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,m,x,h),yp.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,m,x,h)}else this.curveType==="catmullrom"&&(gp.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),xp.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),yp.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return i.set(gp.calc(l),xp.calc(l),yp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new $().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vy(n,e,t,i,a){let r=(i-e)*.5,s=(a-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+s)*l+(-3*t+3*i-2*r-s)*o+r*n+t}function _M(n,e){let t=1-n;return t*t*e}function bM(n,e){return 2*(1-n)*n*e}function SM(n,e){return n*n*e}function El(n,e,t,i){return _M(n,e)+bM(n,t)+SM(n,i)}function MM(n,e){let t=1-n;return t*t*t*e}function AM(n,e){let t=1-n;return 3*t*t*n*e}function EM(n,e){return 3*(1-n)*n*n*e}function TM(n,e){return n*n*n*e}function Tl(n,e,t,i,a){return MM(n,e)+AM(n,t)+EM(n,i)+TM(n,a)}var Fl=class extends Mi{constructor(e=new Pe,t=new Pe,i=new Pe,a=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new Pe){let i=t,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return i.set(Tl(e,a.x,r.x,s.x,o.x),Tl(e,a.y,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nd=class extends Mi{constructor(e=new $,t=new $,i=new $,a=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new $){let i=t,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return i.set(Tl(e,a.x,r.x,s.x,o.x),Tl(e,a.y,r.y,s.y,o.y),Tl(e,a.z,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bl=class extends Mi{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends Mi{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends Mi{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){let i=t,a=this.v0,r=this.v1,s=this.v2;return i.set(El(e,a.x,r.x,s.x),El(e,a.y,r.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends Mi{constructor(e=new $,t=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new $){let i=t,a=this.v0,r=this.v1,s=this.v2;return i.set(El(e,a.x,r.x,s.x),El(e,a.y,r.y,s.y),El(e,a.z,r.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let i=t,a=this.points,r=(a.length-1)*e,s=Math.floor(r),o=r-s,l=a[s===0?s:s-1],c=a[s],u=a[s>a.length-2?a.length-1:s+1],d=a[s>a.length-3?a.length-1:s+2];return i.set(vy(o,l.x,c.x,u.x,d.x),vy(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new Pe().fromArray(a))}return this}},Ap=Object.freeze({__proto__:null,ArcCurve:ed,CatmullRomCurve3:td,CubicBezierCurve:Fl,CubicBezierCurve3:nd,EllipseCurve:Ao,LineCurve:Bl,LineCurve3:id,QuadraticBezierCurve:zl,QuadraticBezierCurve3:ad,SplineCurve:kl}),rd=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ap[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),a=this.getCurveLengths(),r=0;for(;r<a.length;){if(a[r]>=i){let s=a[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,a=this.curves.length;i<a;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let a=0,r=this.curves;a<r.length;a++){let s=r[a],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(new Ap[a.type]().fromJSON(a))}return this.cacheLengths=null,this}},xs=class extends rd{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Bl(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,a){let r=new zl(this.currentPoint.clone(),new Pe(e,t),new Pe(i,a));return this.curves.push(r),this.currentPoint.set(i,a),this}bezierCurveTo(e,t,i,a,r,s){let o=new Fl(this.currentPoint.clone(),new Pe(e,t),new Pe(i,a),new Pe(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new kl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,a,r,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,a,r,s),this}absarc(e,t,i,a,r,s){return this.absellipse(e,t,i,i,a,r,s),this}ellipse(e,t,i,a,r,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,a,r,s,o,l),this}absellipse(e,t,i,a,r,s,o,l){let c=new Ao(e,t,i,a,r,s,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Eo=class extends xs{constructor(e){super(e),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,a=this.holes.length;i<a;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(new xs().fromJSON(a))}return this}};function wM(n,e,t=2){let i=e&&e.length,a=i?e[0]*t:n.length,r=mv(n,0,a,t,!0),s=[];if(!r||r.next===r.prev)return s;let o,l,c;if(i&&(r=DM(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let p=t;p<a;p+=t){let f=n[p],m=n[p+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Gl(r,s,t,o,l,c,0),s}function mv(n,e,t,i,a){let r;if(a===VM(n,e,t,i)>0)for(let s=e;s<t;s+=i)r=_y(s/i|0,n[s],n[s+1],r);else for(let s=t-i;s>=e;s-=i)r=_y(s/i|0,n[s],n[s+1],r);return r&&To(r,r.next)&&(Vl(r),r=r.next),r}function ys(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(To(t,t.next)||nn(t.prev,t,t.next)===0)){if(Vl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Gl(n,e,t,i,a,r,s){if(!n)return;!s&&r&&FM(n,i,a,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?RM(n,i,a,r):CM(n)){e.push(l.i,n.i,c.i),Vl(n),n=c.next,o=c.next;continue}if(n=c,n===o){s?s===1?(n=IM(ys(n),e),Gl(n,e,t,i,a,r,2)):s===2&&PM(n,e,t,i,a,r):Gl(ys(n),e,t,i,a,r,1);break}}}function CM(n){let e=n.prev,t=n,i=n.next;if(nn(e,t,i)>=0)return!1;let a=e.x,r=t.x,s=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(a,r,s),d=Math.min(o,l,c),p=Math.max(a,r,s),f=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=p&&m.y>=d&&m.y<=f&&bl(a,o,r,l,s,c,m.x,m.y)&&nn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function RM(n,e,t,i){let a=n.prev,r=n,s=n.next;if(nn(a,r,s)>=0)return!1;let o=a.x,l=r.x,c=s.x,u=a.y,d=r.y,p=s.y,f=Math.min(o,l,c),m=Math.min(u,d,p),x=Math.max(o,l,c),h=Math.max(u,d,p),g=Ep(f,m,e,t,i),y=Ep(x,h,e,t,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=g&&_&&_.z<=y;){if(S.x>=f&&S.x<=x&&S.y>=m&&S.y<=h&&S!==a&&S!==s&&bl(o,u,l,d,c,p,S.x,S.y)&&nn(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=h&&_!==a&&_!==s&&bl(o,u,l,d,c,p,_.x,_.y)&&nn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=x&&S.y>=m&&S.y<=h&&S!==a&&S!==s&&bl(o,u,l,d,c,p,S.x,S.y)&&nn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=h&&_!==a&&_!==s&&bl(o,u,l,d,c,p,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function IM(n,e){let t=n;do{let i=t.prev,a=t.next.next;!To(i,a)&&xv(i,t,t.next,a)&&Hl(i,a)&&Hl(a,i)&&(e.push(i.i,t.i,a.i),Vl(t),Vl(t.next),t=n=a),t=t.next}while(t!==n);return ys(t)}function PM(n,e,t,i,a,r){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&kM(s,o)){let l=yv(s,o);s=ys(s,s.next),l=ys(l,l.next),Gl(s,e,t,i,a,r,0),Gl(l,e,t,i,a,r,0);return}o=o.next}s=s.next}while(s!==n)}function DM(n,e,t,i){let a=[];for(let r=0,s=e.length;r<s;r++){let o=e[r]*i,l=r<s-1?e[r+1]*i:n.length,c=mv(n,o,l,i,!1);c===c.next&&(c.steiner=!0),a.push(zM(c))}a.sort(LM);for(let r=0;r<a.length;r++)t=NM(a[r],t);return t}function LM(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=i-a}return t}function NM(n,e){let t=OM(n,e);if(!t)return e;let i=yv(t,n);return ys(i,i.next),ys(t,t.next)}function OM(n,e){let t=e,i=n.x,a=n.y,r=-1/0,s;if(To(n,t))return t;do{if(To(n,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,s=t.x<t.next.x?t:t.next,d===i))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0;t=s;do{if(i>=t.x&&t.x>=l&&i!==t.x&&gv(a<c?i:r,a,l,c,a<c?r:i,a,t.x,t.y)){let d=Math.abs(a-t.y)/(i-t.x);Hl(t,n)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&UM(s,t)))&&(s=t,u=d)}t=t.next}while(t!==o);return s}function UM(n,e){return nn(n.prev,n,e.prev)<0&&nn(e.next,n,n.next)<0}function FM(n,e,t,i){let a=n;do a.z===0&&(a.z=Ep(a.x,a.y,e,t,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==n);a.prevZ.nextZ=null,a.prevZ=null,BM(a)}function BM(n){let e,t=1;do{let i=n,a;n=null;let r=null;for(e=0;i;){e++;let s=i,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||i.z<=s.z)?(a=i,i=i.nextZ,o--):(a=s,s=s.nextZ,l--),r?r.nextZ=a:n=a,a.prevZ=r,r=a;i=s}r.nextZ=null,t*=2}while(e>1);return n}function Ep(n,e,t,i,a){return n=(n-t)*a|0,e=(e-i)*a|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zM(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function gv(n,e,t,i,a,r,s,o){return(a-s)*(e-o)>=(n-s)*(r-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(r-o)>=(a-s)*(i-o)}function bl(n,e,t,i,a,r,s,o){return!(n===s&&e===o)&&gv(n,e,t,i,a,r,s,o)}function kM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!GM(n,e)&&(Hl(n,e)&&Hl(e,n)&&HM(n,e)&&(nn(n.prev,n,e.prev)||nn(n,e.prev,e))||To(n,e)&&nn(n.prev,n,n.next)>0&&nn(e.prev,e,e.next)>0)}function nn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function To(n,e){return n.x===e.x&&n.y===e.y}function xv(n,e,t,i){let a=Ou(nn(n,e,t)),r=Ou(nn(n,e,i)),s=Ou(nn(t,i,n)),o=Ou(nn(t,i,e));return!!(a!==r&&s!==o||a===0&&Nu(n,t,e)||r===0&&Nu(n,i,e)||s===0&&Nu(t,n,i)||o===0&&Nu(t,e,i))}function Nu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ou(n){return n>0?1:n<0?-1:0}function GM(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&xv(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Hl(n,e){return nn(n.prev,n,n.next)<0?nn(n,e,n.next)>=0&&nn(n,n.prev,e)>=0:nn(n,e,n.prev)<0||nn(n,n.next,e)<0}function HM(n,e){let t=n,i=!1,a=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&a<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function yv(n,e){let t=Tp(n.i,n.x,n.y),i=Tp(e.i,e.x,e.y),a=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=a,a.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function _y(n,e,t,i){let a=Tp(n,e,t);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Vl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Tp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function VM(n,e,t,i){let a=0;for(let r=e,s=t-i;r<t;r+=i)a+=(n[s]-n[r])*(n[r+1]+n[s+1]),s=r;return a}var wp=class{static triangulate(e,t,i=2){return wM(e,t,i)}},fs=class n{static area(e){let t=e.length,i=0;for(let a=t-1,r=0;r<t;a=r++)i+=e[a].x*e[r].y-e[r].x*e[a].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],a=[],r=[];by(e),Sy(i,e);let s=e.length;t.forEach(by);for(let l=0;l<t.length;l++)a.push(s),s+=t[l].length,Sy(i,t[l]);let o=wp.triangulate(i,a);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function by(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Sy(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Wl=class n extends Rn{constructor(e=new Eo([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,a=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];s(c)}this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:WM,S,_=!1,M,C,v,A;if(g){S=g.getSpacedPoints(u),_=!0,p=!1;let me=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(u,me),C=new $,v=new $,A=new $}p||(h=0,f=0,m=0,x=0);let B=o.extractPoints(c),P=B.shape,U=B.holes;if(!fs.isClockWise(P)){P=P.reverse();for(let me=0,ve=U.length;me<ve;me++){let be=U[me];fs.isClockWise(be)&&(U[me]=be.reverse())}}function O(me){let be=10000000000000001e-36,De=me[0];for(let Re=1;Re<=me.length;Re++){let Q=Re%me.length,de=me[Q],Se=de.x-De.x,ye=de.y-De.y,ke=Se*Se+ye*ye,H=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(De.x),Math.abs(De.y)),rt=be*H*H;if(ke<=rt){me.splice(Q,1),Re--;continue}De=de}}O(P),U.forEach(O);let w=U.length,L=P;for(let me=0;me<w;me++){let ve=U[me];P=P.concat(ve)}function z(me,ve,be){return ve||nt("ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(ve,be)}let I=P.length;function X(me,ve,be){let De,Re,Q,de=me.x-ve.x,Se=me.y-ve.y,ye=be.x-me.x,ke=be.y-me.y,H=de*de+Se*Se,rt=de*ke-Se*ye;if(Math.abs(rt)>Number.EPSILON){let $e=Math.sqrt(H),ht=Math.sqrt(ye*ye+ke*ke),Ie=ve.x-Se/$e,Ht=ve.y+de/$e,Ze=be.x-ke/ht,Qe=be.y+ye/ht,T=((Ze-Ie)*ke-(Qe-Ht)*ye)/(de*ke-Se*ye);De=Ie+de*T-me.x,Re=Ht+Se*T-me.y;let b=De*De+Re*Re;if(b<=2)return new Pe(De,Re);Q=Math.sqrt(b/2)}else{let $e=!1;de>Number.EPSILON?ye>Number.EPSILON&&($e=!0):de<-Number.EPSILON?ye<-Number.EPSILON&&($e=!0):Math.sign(Se)===Math.sign(ke)&&($e=!0),$e?(De=-Se,Re=de,Q=Math.sqrt(H)):(De=de,Re=Se,Q=Math.sqrt(H/2))}return new Pe(De/Q,Re/Q)}let G=[];for(let me=0,ve=L.length,be=ve-1,De=me+1;me<ve;me++,be++,De++)be===ve&&(be=0),De===ve&&(De=0),G[me]=X(L[me],L[be],L[De]);let W=[],Z,ne=G.concat();for(let me=0,ve=w;me<ve;me++){let be=U[me];Z=[];for(let De=0,Re=be.length,Q=Re-1,de=De+1;De<Re;De++,Q++,de++)Q===Re&&(Q=0),de===Re&&(de=0),Z[De]=X(be[De],be[Q],be[de]);W.push(Z),ne=ne.concat(Z)}let ue;if(h===0)ue=fs.triangulateShape(L,U);else{let me=[],ve=[];for(let be=0;be<h;be++){let De=be/h,Re=f*Math.cos(De*Math.PI/2),Q=m*Math.sin(De*Math.PI/2)+x;for(let de=0,Se=L.length;de<Se;de++){let ye=z(L[de],G[de],Q);re(ye.x,ye.y,-Re),De===0&&me.push(ye)}for(let de=0,Se=w;de<Se;de++){let ye=U[de];Z=W[de];let ke=[];for(let H=0,rt=ye.length;H<rt;H++){let $e=z(ye[H],Z[H],Q);re($e.x,$e.y,-Re),De===0&&ke.push($e)}De===0&&ve.push(ke)}}ue=fs.triangulateShape(me,ve)}let E=ue.length,D=m+x;for(let me=0;me<I;me++){let ve=p?z(P[me],ne[me],D):P[me];_?(v.copy(M.normals[0]).multiplyScalar(ve.x),C.copy(M.binormals[0]).multiplyScalar(ve.y),A.copy(S[0]).add(v).add(C),re(A.x,A.y,A.z)):re(ve.x,ve.y,0)}for(let me=1;me<=u;me++)for(let ve=0;ve<I;ve++){let be=p?z(P[ve],ne[ve],D):P[ve];_?(v.copy(M.normals[me]).multiplyScalar(be.x),C.copy(M.binormals[me]).multiplyScalar(be.y),A.copy(S[me]).add(v).add(C),re(A.x,A.y,A.z)):re(be.x,be.y,d/u*me)}for(let me=h-1;me>=0;me--){let ve=me/h,be=f*Math.cos(ve*Math.PI/2),De=m*Math.sin(ve*Math.PI/2)+x;for(let Re=0,Q=L.length;Re<Q;Re++){let de=z(L[Re],G[Re],De);re(de.x,de.y,d+be)}for(let Re=0,Q=U.length;Re<Q;Re++){let de=U[Re];Z=W[Re];for(let Se=0,ye=de.length;Se<ye;Se++){let ke=z(de[Se],Z[Se],De);_?re(ke.x,ke.y+S[u-1].y,S[u-1].x+be):re(ke.x,ke.y,d+be)}}}V(),K();function V(){let me=a.length/3;if(p){let ve=0,be=I*ve;for(let De=0;De<E;De++){let Re=ue[De];Ae(Re[2]+be,Re[1]+be,Re[0]+be)}ve=u+h*2,be=I*ve;for(let De=0;De<E;De++){let Re=ue[De];Ae(Re[0]+be,Re[1]+be,Re[2]+be)}}else{for(let ve=0;ve<E;ve++){let be=ue[ve];Ae(be[2],be[1],be[0])}for(let ve=0;ve<E;ve++){let be=ue[ve];Ae(be[0]+I*u,be[1]+I*u,be[2]+I*u)}}i.addGroup(me,a.length/3-me,0)}function K(){let me=a.length/3,ve=0;J(L,ve),ve+=L.length;for(let be=0,De=U.length;be<De;be++){let Re=U[be];J(Re,ve),ve+=Re.length}i.addGroup(me,a.length/3-me,1)}function J(me,ve){let be=me.length;for(;--be>=0;){let De=be,Re=be-1;Re<0&&(Re=me.length-1);for(let Q=0,de=u+h*2;Q<de;Q++){let Se=I*Q,ye=I*(Q+1),ke=ve+De+Se,H=ve+Re+Se,rt=ve+Re+ye,$e=ve+De+ye;Ce(ke,H,rt,$e)}}}function re(me,ve,be){l.push(me),l.push(ve),l.push(be)}function Ae(me,ve,be){Le(me),Le(ve),Le(be);let De=a.length/3,Re=y.generateTopUV(i,a,De-3,De-2,De-1);Be(Re[0]),Be(Re[1]),Be(Re[2])}function Ce(me,ve,be,De){Le(me),Le(ve),Le(De),Le(ve),Le(be),Le(De);let Re=a.length/3,Q=y.generateSideWallUV(i,a,Re-6,Re-3,Re-2,Re-1);Be(Q[0]),Be(Q[1]),Be(Q[3]),Be(Q[1]),Be(Q[2]),Be(Q[3])}function Le(me){a.push(l[me*3+0]),a.push(l[me*3+1]),a.push(l[me*3+2])}function Be(me){r.push(me.x),r.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return qM(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Ap[a.type]().fromJSON(a)),new n(i,e.options)}},WM={generateTopUV:function(n,e,t,i,a){let r=e[t*3],s=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[a*3],u=e[a*3+1];return[new Pe(r,s),new Pe(o,l),new Pe(c,u)]},generateSideWallUV:function(n,e,t,i,a,r){let s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],p=e[a*3],f=e[a*3+1],m=e[a*3+2],x=e[r*3],h=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(s-c)?[new Pe(s,1-l),new Pe(c,1-d),new Pe(p,1-m),new Pe(x,1-g)]:[new Pe(o,1-l),new Pe(u,1-d),new Pe(f,1-m),new Pe(h,1-g)]}};function qM(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,a=n.length;i<a;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ql=class n extends Rn{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let r=e/2,s=t/2,o=Math.floor(i),l=Math.floor(a),c=o+1,u=l+1,d=e/o,p=t/l,f=[],m=[],x=[],h=[];for(let g=0;g<u;g++){let y=g*p-s;for(let S=0;S<c;S++){let _=S*d-r;m.push(_,-y,0),x.push(0,0,1),h.push(S/o),h.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+c*g,_=y+c*(g+1),M=y+1+c*(g+1),C=y+1+c*g;f.push(S,_,C),f.push(_,M,C)}this.setIndex(f),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ts(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(My(a))a.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(My(a[0])){let r=[];for(let s=0,o=a.length;s<o;s++)r[s]=a[s].clone();e[t][i]=r}else e[t][i]=a.slice();else e[t][i]=a}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=Ts(n[t]);for(let a in i)e[a]=i[a]}return e}function My(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function XM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var vv={clone:Ts,merge:qn},jM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,YM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Aa=class extends Za{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jM,this.fragmentShader=YM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=XM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new dt().setHex(a.value);break;case"v2":this.uniforms[i].value=new Pe().fromArray(a.value);break;case"v3":this.uniforms[i].value=new $().fromArray(a.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(a.value);break;case"m3":this.uniforms[i].value=new it().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Tt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sd=class extends Aa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ka=class extends Za{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $a,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var od=class extends Za{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ld=class extends Za{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Uu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ir=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];n:{e:{let s;t:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=a,a=t[++i],e<a)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=r,r=t[--i-1],e>=r)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=i[r+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cd=class extends Ir{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bp,endingEnd:bp}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,s=e+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case Sp:r=e,o=2*t-i;break;case Mp:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sp:s=e,l=2*i-t;break;case Mp:s=1,l=i+a[1]-a[0];break;default:s=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=s*u}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(i-t)/(a-t),x=m*m,h=x*m,g=-p*h+2*p*x-p*m,y=(1+p)*h+(-1.5-2*p)*x+(-.5+p)*m+1,S=(-1-f)*h+(1.5+f)*x+.5*m,_=f*h-f*x;for(let M=0;M!==o;++M)r[M]=g*s[u+M]+y*s[c+M]+S*s[l+M]+_*s[d+M];return r}},ud=class extends Ir{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(a-t),d=1-u;for(let p=0;p!==o;++p)r[p]=s[c+p]*d+s[l+p]*u;return r}},dd=class extends Ir{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},hd=class extends Ir{interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-t)/(a-t),x=1-m;for(let h=0;h!==o;++h)r[h]=s[c+h]*x+s[l+h]*m;return r}let p=o*2,f=e-1;for(let m=0;m!==o;++m){let x=s[c+m],h=s[l+m],g=f*p+m*2,y=d[g],S=d[g+1],_=e*p+m*2,M=u[_],C=u[_+1],v=ZM(i,t,y,M,a);r[m]=_v(v,x,S,C,h)}return r}};function _v(n,e,t,i,a){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*a}function $M(n,e,t,i,a){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(a-i)}function ZM(n,e,t,i,a){let r=(n-e)/(a-e);for(let s=0;s<8;s++){let o=_v(r,e,t,i,a)-n;if(Math.abs(o)<1e-10)break;let l=$M(r,e,t,i,a);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ai=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),Uu(e.settings)&&(i.settings={inTangents:oo(e.settings.inTangents,Array),outTangents:oo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case zu:t=this.InterpolantFactoryMethodSmooth;break;case _p:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return zu;case this.InterpolantFactoryMethodBezier:return _p}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;Uu(this.settings)&&(Ay(this.settings.inTangents,e),Ay(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;Uu(this.settings)&&(Ey(this.settings.inTangents,e),Ey(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,r=0,s=a-1;for(;r!==a&&i[r]<e;)++r;for(;s!==-1&&i[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=i.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){nt("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(a!==void 0&&kS(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===zu,r=e.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(a)l=!0;else{let d=o*i,p=d-i,f=d+i;for(let m=0;m!==i;++m){let x=t[d+m];if(x!==t[p+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let d=o*i,p=s*i;for(let f=0;f!==i;++f)t[p+f]=t[d+f]}++s}}if(r>0){e[s]=e[r];for(let o=r*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,Uu(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Ay(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ey(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=mo;var Pr=class extends Ai{constructor(e,t,i){super(e,t,i)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=ps;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends Ai{constructor(e,t,i,a){super(e,t,i,a)}};fd.prototype.ValueTypeName="color";var pd=class extends Ai{constructor(e,t,i,a){super(e,t,i,a)}};pd.prototype.ValueTypeName="number";var md=class extends Ir{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(a-t),c=e*o;for(let u=c+o;c!==u;c+=4)ii.slerpFlat(r,0,s,c-o,s,c,l);return r}},Xl=class extends Ai{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new md(this.times,this.values,this.getValueSize(),e)}};Xl.prototype.ValueTypeName="quaternion";Xl.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends Ai{constructor(e,t,i){super(e,t,i)}};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=ps;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends Ai{constructor(e,t,i,a){super(e,t,i,a)}};gd.prototype.ValueTypeName="vector";var xd=class{constructor(e,t,i){let a=this,r=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&a.onStart!==void 0&&a.onStart(u,s,o),r=!0},this.itemEnd=function(u){s++,a.onProgress!==void 0&&a.onProgress(u,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bv=new xd,yd=class{constructor(e){this.manager=e!==void 0?e:bv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yd.DEFAULT_MATERIAL_NAME="__DEFAULT";var jl=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yl=class extends jl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vp=new Tt,Ty=new $,wy=new $,vd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ty.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ty),wy.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wy),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(vp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,s=a?a.z/r.x:1,o=a?a.w/r.y:1,l=a?a.x/r.x:0,c=a?a.y/r.y:0;e.coordinateSystem===go||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fu=new $,Bu=new ii,Ma=new $,$l=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fu,Bu,Ma),Ma.x===1&&Ma.y===1&&Ma.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fu,Bu,Ma.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fu,Bu,Ma),Ma.x===1&&Ma.y===1&&Ma.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fu,Bu,Ma.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mr=new $,Cy=new Pe,Ry=new Pe,ti=class extends $l{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Cy,Ry),t.subVectors(Ry,Cy)}setViewOffset(e,t,i,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ml*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,t-=s.offsetY*i/c,a*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zl=class extends $l{constructor(e=-1,t=1,i=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,s=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cp=class extends vd{constructor(){super(new Zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jl=class extends jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Cp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var lo=-90,co=1,wo=class extends Nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new ti(lo,co,e,t);a.layers=this.layers,this.add(a);let r=new ti(lo,co,e,t);r.layers=this.layers,this.add(r);let s=new ti(lo,co,e,t);s.layers=this.layers,this.add(s);let o=new ti(lo,co,e,t);o.layers=this.layers,this.add(o);let l=new ti(lo,co,e,t);l.layers=this.layers,this.add(l);let c=new ti(lo,co,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,s,o,l]=t;for(let c of t)this.remove(c);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===go)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,c,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,a),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,a),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,a),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,p,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},_d=class extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cm="\\[\\]\\.:\\/",JM=new RegExp("["+cm+"]","g"),um="[^"+cm+"]",KM="[^"+cm.replace("\\.","")+"]",QM=/((?:WC+[\/:])*)/.source.replace("WC",um),eA=/(WCOD+)?/.source.replace("WCOD",KM),tA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",um),nA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",um),iA=new RegExp("^"+QM+eA+tA+nA+"$"),aA=["material","materials","bones","map"],Rp=class{constructor(e,t,i){let a=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(JM,"")}static parseTrackName(e){let t=iA.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);aA.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[a];if(s===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Rp;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w3=new Float32Array(1);var Co=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ip=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=a,this}};var Kl=class extends ra{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function dm(n,e,t,i){let a=rA(i);switch(t){case Zp:return n*e;case Kp:return n*e/a.components*a.byteLength;case wd:return n*e/a.components*a.byteLength;case Ur:return n*e*2/a.components*a.byteLength;case Cd:return n*e*2/a.components*a.byteLength;case Jp:return n*e*3/a.components*a.byteLength;case Ei:return n*e*4/a.components*a.byteLength;case Rd:return n*e*4/a.components*a.byteLength;case ec:case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pd:case Ld:return Math.max(n,16)*Math.max(e,8)/4;case Id:case Dd:return Math.max(n,8)*Math.max(e,8)/2;case Nd:case Od:case Fd:case Bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ud:case ac:case zd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Yd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $d:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case eh:case th:case nh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ih:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rc:case rh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rA(n){switch(n){case pi:case Xp:return{byteLength:1,components:1};case Lo:case jp:case ca:return{byteLength:2,components:1};case Ed:case Td:return{byteLength:2,components:4};case oa:case Ad:case la:return{byteLength:4,components:1};case Yp:case $p:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vv(){let n=null,e=!1,t=null,i=null;function a(r,s){i=n.requestAnimationFrame(a),t(r,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function sA(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<d.length;f++){let m=d[p],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++p,d[p]=x)}d.length=p+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:r,update:s}}var oA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lA=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fA=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mA=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,gA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vA=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_A=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bA=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,SA=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,MA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,AA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,EA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,TA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,CA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,RA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,IA=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,PA=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,DA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,UA="gl_FragColor = linearToOutputTexel( gl_FragColor );",FA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,BA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kA=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,GA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,VA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jA=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,YA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$A=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZA=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,JA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,KA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,QA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,aE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,oE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_E=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ME=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,EE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,TE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,RE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,IE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,PE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,NE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,UE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,FE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,VE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,WE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,XE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,YE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$E=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ZE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,eT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,aT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,fT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,gT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_T=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ST=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,MT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ET=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,CT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,PT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,OT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,UT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,FT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,BT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mt={alphahash_fragment:oA,alphahash_pars_fragment:lA,alphamap_fragment:cA,alphamap_pars_fragment:uA,alphatest_fragment:dA,alphatest_pars_fragment:hA,aomap_fragment:fA,aomap_pars_fragment:pA,batching_pars_vertex:mA,batching_vertex:gA,begin_vertex:xA,beginnormal_vertex:yA,bsdfs:vA,iridescence_fragment:_A,bumpmap_pars_fragment:bA,clipping_planes_fragment:SA,clipping_planes_pars_fragment:MA,clipping_planes_pars_vertex:AA,clipping_planes_vertex:EA,color_fragment:TA,color_pars_fragment:wA,color_pars_vertex:CA,color_vertex:RA,common:IA,defaultnormal_vertex:PA,displacementmap_pars_vertex:DA,displacementmap_vertex:LA,emissivemap_fragment:NA,emissivemap_pars_fragment:OA,colorspace_fragment:UA,colorspace_pars_fragment:FA,envmap_fragment:BA,envmap_common_pars_fragment:zA,envmap_pars_fragment:kA,envmap_pars_vertex:GA,envmap_physical_pars_fragment:KA,envmap_vertex:HA,fog_vertex:VA,fog_pars_vertex:WA,fog_fragment:qA,fog_pars_fragment:XA,gradientmap_pars_fragment:jA,lightmap_pars_fragment:YA,lights_lambert_fragment:$A,lights_lambert_pars_fragment:ZA,lights_pars_begin:JA,lights_toon_fragment:QA,lights_toon_pars_fragment:eE,lights_phong_fragment:tE,lights_phong_pars_fragment:nE,lights_physical_fragment:iE,lights_physical_pars_fragment:aE,lights_fragment_begin:rE,lights_fragment_maps:sE,lights_fragment_end:oE,lightprobes_pars_fragment:lE,logdepthbuf_fragment:cE,logdepthbuf_pars_fragment:uE,logdepthbuf_pars_vertex:dE,logdepthbuf_vertex:hE,map_fragment:fE,map_pars_fragment:pE,map_particle_fragment:mE,map_particle_pars_fragment:gE,metalnessmap_fragment:xE,metalnessmap_pars_fragment:yE,morphinstance_vertex:vE,morphcolor_vertex:_E,morphnormal_vertex:bE,morphtarget_pars_vertex:SE,morphtarget_vertex:ME,normal_fragment_begin:AE,normal_fragment_maps:EE,normal_pars_fragment:TE,normal_pars_vertex:wE,normal_vertex:CE,normalmap_pars_fragment:RE,clearcoat_normal_fragment_begin:IE,clearcoat_normal_fragment_maps:PE,clearcoat_pars_fragment:DE,iridescence_pars_fragment:LE,opaque_fragment:NE,packing:OE,premultiplied_alpha_fragment:UE,project_vertex:FE,dithering_fragment:BE,dithering_pars_fragment:zE,roughnessmap_fragment:kE,roughnessmap_pars_fragment:GE,shadowmap_pars_fragment:HE,shadowmap_pars_vertex:VE,shadowmap_vertex:WE,shadowmask_pars_fragment:qE,skinbase_vertex:XE,skinning_pars_vertex:jE,skinning_vertex:YE,skinnormal_vertex:$E,specularmap_fragment:ZE,specularmap_pars_fragment:JE,tonemapping_fragment:KE,tonemapping_pars_fragment:QE,transmission_fragment:eT,transmission_pars_fragment:tT,uv_pars_fragment:nT,uv_pars_vertex:iT,uv_vertex:aT,worldpos_vertex:rT,background_vert:sT,background_frag:oT,backgroundCube_vert:lT,backgroundCube_frag:cT,cube_vert:uT,cube_frag:dT,depth_vert:hT,depth_frag:fT,distance_vert:pT,distance_frag:mT,equirect_vert:gT,equirect_frag:xT,linedashed_vert:yT,linedashed_frag:vT,meshbasic_vert:_T,meshbasic_frag:bT,meshlambert_vert:ST,meshlambert_frag:MT,meshmatcap_vert:AT,meshmatcap_frag:ET,meshnormal_vert:TT,meshnormal_frag:wT,meshphong_vert:CT,meshphong_frag:RT,meshphysical_vert:IT,meshphysical_frag:PT,meshtoon_vert:DT,meshtoon_frag:LT,points_vert:NT,points_frag:OT,shadow_vert:UT,shadow_frag:FT,sprite_vert:BT,sprite_frag:zT},Fe={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},wa={basic:{uniforms:qn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:qn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:qn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:qn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:qn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new dt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:qn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:qn([Fe.points,Fe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:qn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:qn([Fe.common,Fe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:qn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:qn([Fe.sprite,Fe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:qn([Fe.common,Fe.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:qn([Fe.lights,Fe.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};wa.physical={uniforms:qn([wa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var oh={r:0,b:0,g:0},kT=new Tt,Wv=new it;Wv.set(-1,0,0,0,1,0,0,0,1);function GT(n,e,t,i,a,r){let s=new dt(0),o=a===!0?0:1,l,c,u=null,d=0,p=null;function f(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let _=y.backgroundBlurriness>0;S=e.get(S,_)}return S}function m(y){let S=!1,_=f(y);_===null?h(s,o):_&&_.isColor&&(h(_,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,S){let _=f(S);_&&_.isCubeTexture?(c===void 0&&(c=new On(new Rr(1,1,1),new Aa({name:"BackgroundCubeMaterial",uniforms:Ts(wa.backgroundCube.uniforms),vertexShader:wa.backgroundCube.vertexShader,fragmentShader:wa.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kT.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wv),c.material.toneMapped=St.getTransfer(_.colorSpace)!==Lt,(u!==_||d!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new On(new ql(2,2),new Aa({name:"BackgroundMaterial",uniforms:Ts(wa.background.uniforms),vertexShader:wa.background.vertexShader,fragmentShader:wa.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=St.getTransfer(_.colorSpace)!==Lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,S){y.getRGB(oh,lm(n)),t.buffers.color.setClear(oh.r,oh.g,oh.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,S=1){s.set(y),o=S,h(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,h(s,o)},render:m,addToRenderList:x,dispose:g}}function HT(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=p(null),r=a,s=!1;function o(U,j,O,w,L){let z=!1,I=d(U,w,O,j);r!==I&&(r=I,c(r.object)),z=f(U,w,O,L),z&&m(U,w,O,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(z||s)&&(s=!1,_(U,j,O,w),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,j,O,w){let L=w.wireframe===!0,z=i[j.id];z===void 0&&(z={},i[j.id]=z);let I=U.isInstancedMesh===!0?U.id:0,X=z[I];X===void 0&&(X={},z[I]=X);let G=X[O.id];G===void 0&&(G={},X[O.id]=G);let W=G[L];return W===void 0&&(W=p(l()),G[L]=W),W}function p(U){let j=[],O=[],w=[];for(let L=0;L<t;L++)j[L]=0,O[L]=0,w[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:O,attributeDivisors:w,object:U,attributes:{},index:null}}function f(U,j,O,w){let L=r.attributes,z=j.attributes,I=0,X=O.getAttributes();for(let G in X)if(X[G].location>=0){let Z=L[G],ne=z[G];if(ne===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor)),Z===void 0||Z.attribute!==ne||ne&&Z.data!==ne.data)return!0;I++}return r.attributesNum!==I||r.index!==w}function m(U,j,O,w){let L={},z=j.attributes,I=0,X=O.getAttributes();for(let G in X)if(X[G].location>=0){let Z=z[G];Z===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));let ne={};ne.attribute=Z,Z&&Z.data&&(ne.data=Z.data),L[G]=ne,I++}r.attributes=L,r.attributesNum=I,r.index=w}function x(){let U=r.newAttributes;for(let j=0,O=U.length;j<O;j++)U[j]=0}function h(U){g(U,0)}function g(U,j){let O=r.newAttributes,w=r.enabledAttributes,L=r.attributeDivisors;O[U]=1,w[U]===0&&(n.enableVertexAttribArray(U),w[U]=1),L[U]!==j&&(n.vertexAttribDivisor(U,j),L[U]=j)}function y(){let U=r.newAttributes,j=r.enabledAttributes;for(let O=0,w=j.length;O<w;O++)j[O]!==U[O]&&(n.disableVertexAttribArray(O),j[O]=0)}function S(U,j,O,w,L,z,I){I===!0?n.vertexAttribIPointer(U,j,O,L,z):n.vertexAttribPointer(U,j,O,w,L,z)}function _(U,j,O,w){x();let L=w.attributes,z=O.getAttributes(),I=j.defaultAttributeValues;for(let X in z){let G=z[X];if(G.location>=0){let W=L[X];if(W===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),W!==void 0){let Z=W.normalized,ne=W.itemSize,ue=e.get(W);if(ue===void 0)continue;let E=ue.buffer,D=ue.type,V=ue.bytesPerElement,K=D===n.INT||D===n.UNSIGNED_INT||W.gpuType===Ad;if(W.isInterleavedBufferAttribute){let J=W.data,re=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ae=W.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Ce=0;Ce<G.locationSize;Ce++)g(G.location+Ce,J.meshPerAttribute);U.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)h(G.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,E);for(let Ce=0;Ce<G.locationSize;Ce++)S(G.location+Ce,ne/G.locationSize,D,Z,re*V,(Ae+ne/G.locationSize*Ce)*V,K)}else{if(W.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)g(G.location+J,W.meshPerAttribute);U.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let J=0;J<G.locationSize;J++)h(G.location+J);n.bindBuffer(n.ARRAY_BUFFER,E);for(let J=0;J<G.locationSize;J++)S(G.location+J,ne/G.locationSize,D,Z,ne*V,ne/G.locationSize*J*V,K)}}else if(I!==void 0){let Z=I[X];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(G.location,Z);break;case 3:n.vertexAttrib3fv(G.location,Z);break;case 4:n.vertexAttrib4fv(G.location,Z);break;default:n.vertexAttrib1fv(G.location,Z)}}}}y()}function M(){B();for(let U in i){let j=i[U];for(let O in j){let w=j[O];for(let L in w){let z=w[L];for(let I in z)u(z[I].object),delete z[I];delete w[L]}}delete i[U]}}function C(U){if(i[U.id]===void 0)return;let j=i[U.id];for(let O in j){let w=j[O];for(let L in w){let z=w[L];for(let I in z)u(z[I].object),delete z[I];delete w[L]}}delete i[U.id]}function v(U){for(let j in i){let O=i[j];for(let w in O){let L=O[w];if(L[U.id]===void 0)continue;let z=L[U.id];for(let I in z)u(z[I].object),delete z[I];delete L[U.id]}}}function A(U){for(let j in i){let O=i[j],w=U.isInstancedMesh===!0?U.id:0,L=O[w];if(L!==void 0){for(let z in L){let I=L[z];for(let X in I)u(I[X].object),delete I[X];delete L[z]}delete O[w],Object.keys(O).length===0&&delete i[j]}}}function B(){P(),s=!0,r!==a&&(r=a,c(r.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:B,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:C,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:h,disableUnusedAttributes:y}}function VT(n,e,t){let i;function a(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let f=0;f<u;f++)p+=c[f];t.update(p,i,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function WT(n,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(v){return!(v!==Ei&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===ca&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==pi&&v!==la&&!A&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:h,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:M,samples:C}}function qT(n){let e=this,t=null,i=0,a=!1,r=!1,s=new ei,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||i!==0||a;return a=p,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,f){let m=d.clippingPlanes,x=d.clipIntersection,h=d.clipShadows,g=n.get(d);if(!a||m===null||m.length===0||r&&!h)r?u(null):c();else{let y=r?0:i,S=y*4,_=g.clippingState||null;l.value=_,_=u(m,p,S,f);for(let M=0;M!==S;++M)_[M]=t[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,f,m){let x=d!==null?d.length:0,h=null;if(x!==0){if(h=l.value,m!==!0||h===null){let g=f+x*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(h===null||h.length<g)&&(h=new Float32Array(g));for(let S=0,_=f;S!==x;++S,_+=4)s.copy(d[S]).applyMatrix4(y,o),s.normal.toArray(h,_),h[_+3]=s.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,h}}var lc=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Nl(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Rr(5,5,5),r=new Aa({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:vs});r.uniforms.tEquirect.value=t;let s=new On(a,r),o=t.minFilter;return t.minFilter===sa&&(t.minFilter=Ln),new wo(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,a);e.setRenderTarget(r)}},Sv=256,XT=3,jT=20,qv=256,Xv=16,YT=3,$T=new $,ZT=new dt,ch=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wo(1,10,null),this._boxMesh=new On(new Rr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,r={}){let{size:s=256,position:o=$T}=r,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(ZT));let h=new wo(i,a,u);return h.position.copy(o),h.update(l,e),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ev(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Av(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sv,rm(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===Po?this._setSize(e.image.length===0?Sv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Mv(e,!1,!1),i=Math.log2(e)-XT;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),r.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bs||e.mapping===Po?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ev()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Av()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=JT(),this._integrationMaterial=KT());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xv);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-YT)r.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(qv*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=QT());let i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(r,0,i)}};function Mv(n,e,t){return new lc(n,{minFilter:sa,generateMipmaps:e,type:ca,colorSpace:wl,depthBuffer:t})}function cc(n,e,t){return new Aa({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:ri,blending:vs,depthTest:!1,depthWrite:!1})}function JT(){return cc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function KT(){return cc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function QT(){return cc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Av(){return cc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ev(){return cc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ew(n){let e=new WeakMap,t=new WeakMap,i=null;function a(p,f=!1){return p==null?null:f?s(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===bd||f===Sd)if(e.has(p)){let m=e.get(p).texture;return o(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let x=new lc(m.height);return x.fromEquirectangularTexture(n,p),e.set(p,x),p.addEventListener("dispose",c),o(x.texture,p.mapping)}else return null}}return p}function s(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,m=f===bd||f===Sd,x=f===bs||f===Po;if(m||x){let h=t.get(p),g=h!==void 0?h.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return i===null&&(i=new ch(n)),h=m?i.fromEquirectangular(p,h):i.fromCubemap(p,h),h.texture.pmremVersion=p.pmremVersion,t.set(p,h),h.texture;if(h!==void 0)return h.texture;{let y=p.image;return m&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new ch(n)),h=m?i.fromEquirectangular(p):i.fromCubemap(p),h.texture.pmremVersion=p.pmremVersion,t.set(p,h),p.addEventListener("dispose",u),h.texture):null}}}return p}function o(p,f){return f===bd?p.mapping=bs:f===Sd&&(p.mapping=Po),p}function l(p){let f=0,m=6;for(let x=0;x<m;x++)p[x]!==void 0&&f++;return f===m}function c(p){let f=p.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(p){let f=p.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function tw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Sl("WebGLRenderer: "+i+" extension not supported."),a}}}function nw(n,e,t,i){let a={},r=new WeakMap,s=new FinalizationRegistry(m=>delete a[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let h in m.attributes)e.remove(m.attributes[h]);m.removeEventListener("dispose",o),delete a[m.id],s.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return a[x.id]!==void 0||(x.addEventListener("dispose",o),a[x.id]=new WeakRef(x),s.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let h in x)e.update(x[h],n.ARRAY_BUFFER)}function d(m){let x=m.index,h=m.attributes.position,g=0;if(h===void 0)return;let y=x!==null?x.array.length:h.array.length/3-1,S=h.count>=65535?Ll:Dl,_=new S(Math.ceil(y/3)*6,1),M=_.array;if(x!==null){let v=x.array;g=x.version;for(let A=0,B=0;A<y;A+=3){let P=v[A+0],U=v[A+1],j=v[A+2];M[B++]=P,M[B++]=U,M[B++]=U,M[B++]=j,M[B++]=j,M[B++]=P}}else{g=h.version;for(let v=0,A=0;v<y;v+=3){let B=v+0,P=v+1,U=v+2;M[A++]=B,M[A++]=P,M[A++]=P,M[A++]=U,M[A++]=U,M[A++]=B}}_.version=g;let C=r.get(m);C&&e.remove(C),r.set(m,_)}function p(m){let x=r.get(m);if(x){let h=m.index;h!==null&&x.version<h.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in a){let x=a[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:p,dispose:f}}function iw(n,e,t){let i;function a(d){i=d}let r,s;function o(d){r=d.type,s=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*s),t.update(p,i,1)}function c(d,p,f){f!==0&&(n.drawElementsInstanced(i,p,r,d*s,f),t.update(p,i,f))}function u(d,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,f);let x=0;for(let h=0;h<f;h++)x+=p[h];t.update(x,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function aw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function rw(n,e,t){let i=new WeakMap,a=new $t;function r(s,o,l){let c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==d){let B=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",B)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let _=o.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*M*4*d),v=new Il(C,_,M,d);v.type=la,v.needsUpdate=!0;let A=S*4;for(let P=0;P<d;P++){let U=h[P],j=g[P],O=y[P],w=_*M*4*P;for(let L=0;L<U.count;L++){let z=L*A;f===!0&&(a.fromBufferAttribute(U,L),C[w+z+0]=a.x,C[w+z+1]=a.y,C[w+z+2]=a.z,C[w+z+3]=0),m===!0&&(a.fromBufferAttribute(j,L),C[w+z+4]=a.x,C[w+z+5]=a.y,C[w+z+6]=a.z,C[w+z+7]=0),x===!0&&(a.fromBufferAttribute(O,L),C[w+z+8]=a.x,C[w+z+9]=a.y,C[w+z+10]=a.z,C[w+z+11]=O.itemSize===4?a.w:1)}}p={count:d,texture:v,size:new Pe(_,M)},i.set(o,p),o.addEventListener("dispose",B)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function sw(n,e,t,i,a){let r=new WeakMap;function s(c){let u=a.render.frame,d=c.geometry,p=e.get(c,d);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return p}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}var ow={[Bp]:"LINEAR_TONE_MAPPING",[zp]:"REINHARD_TONE_MAPPING",[kp]:"CINEON_TONE_MAPPING",[Gp]:"ACES_FILMIC_TONE_MAPPING",[Vp]:"AGX_TONE_MAPPING",[Wp]:"NEUTRAL_TONE_MAPPING",[Hp]:"CUSTOM_TONE_MAPPING"};function lw(n,e,t,i,a,r){let s=new Si(e,t,{type:n,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Rn;u.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let d=new sd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new On(u,d),f=new Zl(-1,1,1,-1,0,1),m=null,x=null,h=!1,g,y=null,S=[],_=!1;this.setSize=function(M,C){s.setSize(M,C),o!==null&&o.setSize(M,C),l!==null&&l.setSize(M,C);for(let v=0;v<S.length;v++){let A=S[v];A.setSize&&A.setSize(M,C)}},this.setEffects=function(M){S=M,_=S.length>0&&S[0].isRenderPass===!0;let C=s.width,v=s.height;S.length>0&&o===null&&(o=new Si(C,v,{type:ca,depthBuffer:!1,stencilBuffer:!1}),l=new Si(C,v,{type:ca,depthBuffer:!1,stencilBuffer:!1}));let A=a===!0&&S.some(B=>B.needsDepthTexture===!0);A!==(s.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ja(C,v),r===!0&&(c.format=Qa,c.type=Ms)),s.dispose(),s.depthTexture=A?c:null,s.resolveDepthBuffer=A,s.storeMultisampledDepthBuffer=A);for(let B=0;B<S.length;B++){let P=S[B];P.setSize&&P.setSize(C,v),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,C){if(h||M.toneMapping===Ea&&S.length===0)return!1;if(y=C,C!==null){let v=C.width,A=C.height;(s.width!==v||s.height!==A)&&this.setSize(v,A)}return _===!1&&M.setRenderTarget(s),g=M.toneMapping,M.toneMapping=Ea,!0},this.hasRenderPass=function(){return _},this.end=function(M,C){M.toneMapping=g,h=!0;let v=s,A=o;for(let B=0;B<S.length;B++){let P=S[B];P.enabled!==!1&&(P.render(M,A,v,C),P.needsSwap!==!1&&(v=A,A=A===o?l:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,d.defines={},St.getTransfer(m)===Lt&&(d.defines.SRGB_TRANSFER="");let B=ow[x];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(y),M.render(p,f),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var jv=new ai,Yv=new Ja(1,1),$v=new Ol(1),Zv=new Il,Jv=new $u,Kv=new Nl,Tv=[],wv=[],Cv=new Float32Array(16),Rv=new Float32Array(9),Iv=new Float32Array(4);function Oo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,r=Tv[a];if(r===void 0&&(r=new Float32Array(a),Tv[a]=r),e!==0){i.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(r,o)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dh(n,e){let t=wv[e];t===void 0&&(t=new Int32Array(e),wv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function uw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function fw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,i))return;Iv.set(i),n.uniformMatrix2fv(this.addr,!1,Iv),Sn(t,i)}}function pw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,i))return;Rv.set(i),n.uniformMatrix3fv(this.addr,!1,Rv),Sn(t,i)}}function mw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,i))return;Cv.set(i),n.uniformMatrix4fv(this.addr,!1,Cv),Sn(t,i)}}function gw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function yw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function _w(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function Sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function Mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function hh(n){return n.version===0&&(n.compareFunction=tm,n.needsUpdate=!0),n}function Aw(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?r=hh(Yv):r=jv,t.setTexture2D(e||r,a)}function Ew(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Jv,a)}function Tw(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hh($v):r=Kv,t.setTextureCube(e||r,a)}function ww(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Zv,a)}function Cw(n){switch(n){case 5126:return cw;case 35664:return uw;case 35665:return dw;case 35666:return hw;case 35674:return fw;case 35675:return pw;case 35676:return mw;case 5124:case 35670:return gw;case 35667:case 35671:return xw;case 35668:case 35672:return yw;case 35669:case 35673:return vw;case 5125:return _w;case 36294:return bw;case 36295:return Sw;case 36296:return Mw;case 35678:case 36198:case 36298:case 36306:case 35682:return Aw;case 35679:case 36299:case 36307:return Ew;case 35680:case 36300:case 36308:case 36293:return Tw;case 36289:case 36303:case 36311:case 36292:return ww}}function Rw(n,e){n.uniform1fv(this.addr,e)}function Iw(n,e){let t=Oo(e,this.size,2);n.uniform2fv(this.addr,t)}function Pw(n,e){let t=Oo(e,this.size,3);n.uniform3fv(this.addr,t)}function Dw(n,e){let t=Oo(e,this.size,4);n.uniform4fv(this.addr,t)}function Lw(n,e){let t=Oo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Nw(n,e){let t=Oo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ow(n,e){let t=Oo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Uw(n,e){n.uniform1iv(this.addr,e)}function Fw(n,e){n.uniform2iv(this.addr,e)}function Bw(n,e){n.uniform3iv(this.addr,e)}function zw(n,e){n.uniform4iv(this.addr,e)}function kw(n,e){n.uniform1uiv(this.addr,e)}function Gw(n,e){n.uniform2uiv(this.addr,e)}function Hw(n,e){n.uniform3uiv(this.addr,e)}function Vw(n,e){n.uniform4uiv(this.addr,e)}function Ww(n,e,t){let i=this.cache,a=e.length,r=dh(t,a);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let s;this.type===n.SAMPLER_2D_SHADOW?s=hh(Yv):s=jv;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||s,r[o])}function qw(n,e,t){let i=this.cache,a=e.length,r=dh(t,a);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||Jv,r[s])}function Xw(n,e,t){let i=this.cache,a=e.length,r=dh(t,a);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=hh($v):s=Kv;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||s,r[o])}function jw(n,e,t){let i=this.cache,a=e.length,r=dh(t,a);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||Zv,r[s])}function Yw(n){switch(n){case 5126:return Rw;case 35664:return Iw;case 35665:return Pw;case 35666:return Dw;case 35674:return Lw;case 35675:return Nw;case 35676:return Ow;case 5124:case 35670:return Uw;case 35667:case 35671:return Fw;case 35668:case 35672:return Bw;case 35669:case 35673:return zw;case 5125:return kw;case 36294:return Gw;case 36295:return Hw;case 36296:return Vw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ww;case 35679:case 36299:case 36307:return qw;case 35680:case 36300:case 36308:case 36293:return Xw;case 36289:case 36303:case 36311:case 36292:return jw}}var pm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cw(t.type)}},mm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yw(t.type)}},gm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(e,t[o.id],i)}}},hm=/(\w+)(\])?(\[|\.)?/g;function Pv(n,e){n.seq.push(e),n.map[e.id]=e}function $w(n,e,t){let i=n.name,a=i.length;for(hm.lastIndex=0;;){let r=hm.exec(i),s=hm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){Pv(t,c===void 0?new pm(o,n,e):new mm(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new gm(o),Pv(t,d)),t=d}}}var No=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);$w(o,l,this)}let a=[],r=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,s=t.length;r!==s;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let s=e[a];s.id in t&&i.push(s)}return i}};function Dv(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zw=37297,Jw=0;function Kw(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var Lv=new it;function Qw(n){St._getMatrix(Lv,St.workingColorSpace,n);let e=`mat3( ${Lv.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case Cl:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nv(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Kw(n.getShaderSource(e),o)}else return r}function e2(n,e){let t=Qw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t2={[Bp]:"Linear",[zp]:"Reinhard",[kp]:"Cineon",[Gp]:"ACESFilmic",[Vp]:"AgX",[Wp]:"Neutral",[Hp]:"Custom"};function n2(n,e){let t=t2[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lh=new $;function i2(){St.getLuminanceCoefficients(lh);let n=lh.x.toFixed(4),e=lh.y.toFixed(4),t=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oc).join(`
`)}function r2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function s2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=n.getActiveAttrib(e,a),s=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function oc(n){return n!==""}function Ov(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function xm(n){return n.replace(o2,l2)}function l2(n,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xm(t)}var c2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fv(n){return n.replace(c2,u2)}function u2(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Bv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var d2={[Ql]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};function h2(n){return d2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f2={[Po]:"ENVMAP_MODE_REFRACTION"};function p2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":f2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m2={[Fp]:"ENVMAP_BLENDING_MULTIPLY",[Jy]:"ENVMAP_BLENDING_MIX",[Ky]:"ENVMAP_BLENDING_ADD"};function g2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":m2[n.combine]||"ENVMAP_BLENDING_NONE"}function x2(n,e,t,i){let a=n.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,l=h2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=p2(t),d=g2(t),p=a2(t),f=r2(r),m=a.createProgram(),x,h,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oc).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oc).join(`
`),h.length>0&&(h+=`
`)):(x=[Bv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oc).join(`
`),h=[Bv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ea?"#define TONE_MAPPING":"",t.toneMapping!==Ea?mt.tonemapping_pars_fragment:"",t.toneMapping!==Ea?n2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,e2("linearToOutputTexel",t.outputColorSpace),i2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oc).join(`
`)),s=xm(s),s=Ov(s,t),s=Uv(s,t),o=xm(o),o=Ov(o,t),o=Uv(o,t),s=Fv(s),o=Fv(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",t.glslVersion===nm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=g+x+s,S=g+h+o,_=Dv(a,a.VERTEX_SHADER,y),M=Dv(a,a.FRAGMENT_SHADER,S);a.attachShader(m,_),a.attachShader(m,M),t.index0AttributeName!==void 0?a.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function C(P){if(n.debug.checkShaderErrors){let U=a.getProgramInfoLog(m)||"",j=a.getShaderInfoLog(_)||"",O=a.getShaderInfoLog(M)||"",w=U.trim(),L=j.trim(),z=O.trim(),I=!0,X=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,m,_,M);else{let G=Nv(a,_,"vertex"),W=Nv(a,M,"fragment");nt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+w+`
`+G+`
`+W)}else w!==""?Je("WebGLProgram: Program Info Log:",w):(L===""||z==="")&&(X=!1);X&&(P.diagnostics={runnable:I,programLog:w,vertexShader:{log:L,prefix:x},fragmentShader:{log:z,prefix:h}})}a.deleteShader(_),a.deleteShader(M),v=new No(a,m),A=s2(a,m)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=a.getProgramParameter(m,Zw)),B},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jw++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=M,this}var y2=0,ym=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vm(e),t.set(e,i)),i}},vm=class{constructor(e){this.id=y2++,this.code=e,this.usedTimes=0}};function v2(n){return n===Ur||n===ac||n===rc}function _2(n,e,t,i,a,r){let s=new Pl,o=new ym,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,A,B,P,U,j){let O=P.fog,w=U.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,I=e.get(v.envMap||L,z),X=p[v.type],G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&Je("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let W=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,Z=W!==void 0?W.length:0,ne=0;w.morphAttributes.position!==void 0&&(ne=1),w.morphAttributes.normal!==void 0&&(ne=2),w.morphAttributes.color!==void 0&&(ne=3);let ue,E,D,V;if(X){let Ue=wa[X];ue=Ue.vertexShader,E=Ue.fragmentShader}else{ue=v.vertexShader,E=v.fragmentShader;let Ue=o.getVertexShaderStage(v),Mt=o.getFragmentShaderStage(v);o.update(v,Ue,Mt),D=Ue.id,V=Mt.id}let K=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),re=U.isInstancedMesh===!0,Ae=U.isBatchedMesh===!0,Ce=!!v.map,Le=!!v.matcap,Be=!!I,me=Be&&I.isPMREMTexture===!0,ve=!!v.aoMap,be=!!v.lightMap,De=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,Q=!!v.displacementMap,de=!!v.emissiveMap,Se=!!v.metalnessMap,ye=!!v.roughnessMap,ke=v.anisotropy>0,H=v.clearcoat>0,rt=v.diffuseRoughness>0,$e=v.dispersion>0,ht=v.retroreflectivity>0,Ie=v.iridescence>0,Ht=v.sheen>0,Ze=v.transmission>0,Qe=ke&&!!v.anisotropyMap,T=H&&!!v.clearcoatMap,b=H&&!!v.clearcoatNormalMap,F=H&&!!v.clearcoatRoughnessMap,ee=rt&&!!v.diffuseRoughnessMap,ae=Ie&&!!v.iridescenceMap,pe=Ie&&!!v.iridescenceThicknessMap,xe=Ht&&!!v.sheenColorMap,q=Ht&&!!v.sheenRoughnessMap,ie=!!v.specularMap,_e=!!v.specularColorMap,k=!!v.specularIntensityMap,he=Ze&&!!v.transmissionMap,oe=Ze&&!!v.thicknessMap,Me=!!v.gradientMap,Ee=!!v.alphaMap,Te=v.alphaTest>0,qe=!!v.alphaHash,st=!!v.extensions,we=Ea;v.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(we=n.toneMapping);let Ye=me?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,lt={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:ue,fragmentShader:E,defines:v.defines,customVertexShaderID:D,customFragmentShaderID:V,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Ae,batchingColor:Ae&&U._colorsTexture!==null,instancing:re,instancingColor:re&&U.instanceColor!==null,instancingMorph:re&&U.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:Le,envMap:Be,envMapMode:Be&&I.mapping,envMapPMREM:me,envMapMaxLod:me?Ye.length-1:null,envMapSize:me?Ye[0].width:null,aoMap:ve,lightMap:be,bumpMap:De,normalMap:Re,displacementMap:Q,emissiveMap:de,normalMapObjectSpace:Re&&v.normalMapType===ev,normalMapTangentSpace:Re&&v.normalMapType===sh,packedNormalMap:Re&&v.normalMapType===sh&&v2(v.normalMap.format),metalnessMap:Se,roughnessMap:ye,anisotropy:ke,anisotropyMap:Qe,clearcoat:H,clearcoatMap:T,clearcoatNormalMap:b,clearcoatRoughnessMap:F,diffuseRoughness:rt,diffuseRoughnessMap:ee,dispersion:$e,retroreflection:ht,iridescence:Ie,iridescenceMap:ae,iridescenceThicknessMap:pe,sheen:Ht,sheenColorMap:xe,sheenRoughnessMap:q,specularMap:ie,specularColorMap:_e,specularIntensityMap:k,transmission:Ze,transmissionMap:he,thicknessMap:oe,gradientMap:Me,opaque:v.transparent===!1&&v.blending===Io&&v.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Te,alphaHash:qe,combine:v.combine,mapUv:Ce&&f(v.map.channel),aoMapUv:ve&&f(v.aoMap.channel),lightMapUv:be&&f(v.lightMap.channel),bumpMapUv:De&&f(v.bumpMap.channel),normalMapUv:Re&&f(v.normalMap.channel),displacementMapUv:Q&&f(v.displacementMap.channel),emissiveMapUv:de&&f(v.emissiveMap.channel),metalnessMapUv:Se&&f(v.metalnessMap.channel),roughnessMapUv:ye&&f(v.roughnessMap.channel),anisotropyMapUv:Qe&&f(v.anisotropyMap.channel),clearcoatMapUv:T&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(v.sheenRoughnessMap.channel),specularMapUv:ie&&f(v.specularMap.channel),specularColorMapUv:_e&&f(v.specularColorMap.channel),specularIntensityMapUv:k&&f(v.specularIntensityMap.channel),transmissionMapUv:he&&f(v.transmissionMap.channel),thicknessMapUv:oe&&f(v.thicknessMap.channel),alphaMapUv:Ee&&f(v.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Re||ke),vertexNormals:!!w.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!w.attributes.uv&&(Ce||Ee),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||w.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ne,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:j.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&St.getTransfer(v.map.colorSpace)===Lt,decodeVideoTextureEmissive:de&&v.emissiveMap.isVideoTexture===!0&&St.getTransfer(v.emissiveMap.colorSpace)===Lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Un,flipSided:v.side===ri,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function x(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)A.push(B),A.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(h(A,v),g(A,v),A.push(n.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function h(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function g(v,A){s.disableAll(),A.instancing&&s.enable(0),A.instancingColor&&s.enable(1),A.instancingMorph&&s.enable(2),A.matcap&&s.enable(3),A.envMap&&s.enable(4),A.normalMapObjectSpace&&s.enable(5),A.normalMapTangentSpace&&s.enable(6),A.clearcoat&&s.enable(7),A.iridescence&&s.enable(8),A.alphaTest&&s.enable(9),A.vertexColors&&s.enable(10),A.vertexAlphas&&s.enable(11),A.vertexUv1s&&s.enable(12),A.vertexUv2s&&s.enable(13),A.vertexUv3s&&s.enable(14),A.vertexTangents&&s.enable(15),A.anisotropy&&s.enable(16),A.alphaHash&&s.enable(17),A.batching&&s.enable(18),A.dispersion&&s.enable(19),A.retroreflection&&s.enable(24),A.diffuseRoughness&&s.enable(25),A.batchingColor&&s.enable(20),A.gradientMap&&s.enable(21),A.packedNormalMap&&s.enable(22),A.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.reversedDepthBuffer&&s.enable(4),A.skinning&&s.enable(5),A.morphTargets&&s.enable(6),A.morphNormals&&s.enable(7),A.morphColors&&s.enable(8),A.premultipliedAlpha&&s.enable(9),A.shadowMapEnabled&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),A.decodeVideoTextureEmissive&&s.enable(20),A.alphaToCoverage&&s.enable(21),A.numLightProbeGrids>0&&s.enable(22),A.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function y(v){let A=p[v.type],B;if(A){let P=wa[A];B=vv.clone(P.uniforms)}else B=v.uniforms;return B}function S(v,A){let B=u.get(A);return B!==void 0?++B.usedTimes:(B=new x2(n,A,v,a),c.push(B),u.set(A,B)),B}function _(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function C(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:C}}function b2(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function a(s,o,l){n.get(s)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function S2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function kv(){let n=[],e=0,t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function s(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,m,x,h,g){let y=n[e];return y===void 0?(y={id:p.id,object:p,geometry:f,material:m,materialVariant:s(p),groupOrder:x,renderOrder:p.renderOrder,z:h,group:g},n[e]=y):(y.id=p.id,y.object=p,y.geometry=f,y.material=m,y.materialVariant=s(p),y.groupOrder=x,y.renderOrder=p.renderOrder,y.z=h,y.group=g),e++,y}function l(p,f,m,x,h,g,y){y.reversedDepth===!0&&(h=-h);let S=o(p,f,m,x,h,g);m.transmission>0?i.push(S):m.transparent===!0?a.push(S):t.push(S)}function c(p,f,m,x,h,g){let y=o(p,f,m,x,h,g);m.transmission>0?i.unshift(y):m.transparent===!0?a.unshift(y):t.unshift(y)}function u(p,f){t.length>1&&t.sort(p||S2),i.length>1&&i.sort(f||zv),a.length>1&&a.sort(f||zv)}function d(){for(let p=e,f=n.length;p<f;p++){let m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:l,unshift:c,finish:d,sort:u}}function M2(){let n=new WeakMap;function e(i,a){let r=n.get(i),s;return r===void 0?(s=new kv,n.set(i,[s])):a>=r.length?(s=new kv,r.push(s)):s=r[a],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function A2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new dt};break;case"SpotLight":t={position:new $,direction:new $,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function E2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var T2=0;function w2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function C2(n){let e=new A2,t=E2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let a=new $,r=new Tt,s=new Tt;function o(c){let u=0,d=0,p=0;for(let j=0;j<9;j++)i.probe[j].set(0,0,0);let f=0,m=0,x=0,h=0,g=0,y=0,S=0,_=0,M=0,C=0,v=0,A=0,B=0,P=0;c.sort(w2);for(let j=0,O=c.length;j<O;j++){let w=c[j],L=w.color,z=w.intensity,I=w.distance,X=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Ur?X=w.shadow.map.texture:X=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=L.r*z,d+=L.g*z,p+=L.b*z;else if(w.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(w.sh.coefficients[G],z);P++}else if(w.isSunLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let W=w.shadow,Z=t.get(w);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=X;let ne=W.getViewportCount();for(let ue=0;ue<ne;ue++)i.sunShadowMatrix[x+ue]=W.getMatrix(ue),i.sunShadowCascade[x+ue]=W._cascadeData[ue];x+=ne,m++}i.sun[f]=G,f++}else if(w.isDirectionalLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let W=w.shadow,Z=t.get(w);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.directionalShadow[h]=Z,i.directionalShadowMap[h]=X,i.directionalShadowMatrix[h]=w.shadow.matrix,M++}i.directional[h]=G,h++}else if(w.isSpotLight){let G=e.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(L).multiplyScalar(z),G.distance=I,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,i.spot[y]=G;let W=w.shadow;if(w.map&&(i.spotLightMap[A]=w.map,A++,W.updateMatrices(w),w.castShadow&&B++),i.spotLightMatrix[y]=W.matrix,w.castShadow){let Z=t.get(w);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=X,v++}y++}else if(w.isRectAreaLight){let G=e.get(w);G.color.copy(L).multiplyScalar(z),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),i.rectArea[S]=G,S++}else if(w.isPointLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let W=w.shadow,Z=t.get(w);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=w.shadow.matrix,C++}i.point[g]=G,g++}else if(w.isHemisphereLight){let G=e.get(w);G.skyColor.copy(w.color).multiplyScalar(z),G.groundColor.copy(w.groundColor).multiplyScalar(z),i.hemi[_]=G,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let U=i.hash;(U.sunLength!==f||U.directionalLength!==h||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==S||U.hemiLength!==_||U.numSunShadows!==m||U.numDirectionalShadows!==M||U.numPointShadows!==C||U.numSpotShadows!==v||U.numSpotMaps!==A||U.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=h,i.spot.length=y,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+A-B,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=P,U.sunLength=f,U.directionalLength=h,U.pointLength=g,U.spotLength=y,U.rectAreaLength=S,U.hemiLength=_,U.numSunShadows=m,U.numDirectionalShadows=M,U.numPointShadows=C,U.numSpotShadows=v,U.numSpotMaps=A,U.numLightProbes=P,i.version=T2++)}function l(c,u){let d=0,p=0,f=0,m=0,x=0,h=0,g=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let _=c[y];if(_.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let M=i.directional[p];M.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(g),p++}else if(_.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),s.identity(),r.copy(_.matrixWorld),r.premultiply(g),s.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),x++}else if(_.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let M=i.hemi[h];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),h++}}}return{setup:o,setupView:l,state:i}}function Gv(n){let e=new C2(n),t=[],i=[],a=[];function r(d){u.camera=d,t.length=0,i.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),a.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function R2(n){let e=new WeakMap;function t(a,r=0){let s=e.get(a),o;return s===void 0?(o=new Gv(n),e.set(a,[o])):r>=s.length?(o=new Gv(n),s.push(o)):o=s[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var I2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,D2=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],L2=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Hv=new Tt,sc=new $,fm=new $;function N2(n,e,t){let i=new Tr,a=new Pe,r=new Pe,s=new $t,o=new od,l=new ld,c={},u=t.maxTextureSize,d={[Or]:ri,[ri]:Or,[Un]:Un},p=new Aa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:I2,fragmentShader:P2}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new Rn;m.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new On(m,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let g=this.type;this.render=function(C,v,A){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||C.length===0)return;this.type===Dy&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ql);let B=n.getRenderTarget(),P=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),j=n.state;j.setBlending(vs),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let O=g!==this.type;O&&v.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(L=>L.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,L=C.length;w<L;w++){let z=C[w],I=z.shadow;if(I===void 0){Je("WebGLShadowMap:",z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;a.copy(I.mapSize);let X=I.getFrameExtents();a.multiply(X),r.copy(I.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(r.x=Math.floor(u/X.x),a.x=r.x*X.x,I.mapSize.x=r.x),a.y>u&&(r.y=Math.floor(u/X.y),a.y=r.y*X.y,I.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=G,I.map===null||O===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Ro){if(z.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Si(a.x,a.y,{format:Ur,type:ca,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),I.map.texture.name=z.name+".shadowMap",I.map.depthTexture=new Ja(a.x,a.y,la),I.map.depthTexture.name=z.name+".shadowMapDepth",I.map.depthTexture.format=ja,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=gn,I.map.depthTexture.magFilter=gn}else z.isPointLight?(I.map=new lc(a.x),I.map.depthTexture=new Ol(a.x,oa)):(I.map=new Si(a.x,a.y),I.map.depthTexture=new Ja(a.x,a.y,oa)),I.map.depthTexture.name=z.name+".shadowMap",I.map.depthTexture.format=ja,this.type===Ql?(I.map.depthTexture.compareFunction=G?em:Qp,I.map.depthTexture.minFilter=Ln,I.map.depthTexture.magFilter=Ln):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=gn,I.map.depthTexture.magFilter=gn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==a.x||I.map.height!==a.y)&&I.map.setSize(a.x,a.y);let W=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();z.isPointLight!==!0&&I.updateMatrices(z,A);let Z=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:A.layers;for(let ne=0;ne<W;ne++){let ue=I.getCamera(ne);if(z.isPointLight){let E=I.camera,D=I.matrix,V=z.distance||E.far;V!==E.far&&(E.far=V,E.updateProjectionMatrix()),sc.setFromMatrixPosition(z.matrixWorld),E.position.copy(sc),fm.copy(E.position),fm.add(D2[ne]),E.up.copy(L2[ne]),E.lookAt(fm),E.updateMatrixWorld(),D.makeTranslation(-sc.x,-sc.y,-sc.z),Hv.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Hv,E.coordinateSystem,E.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(I.map),n.clear());let E=I.getViewport(ne);s.set(r.x*E.x,r.y*E.y,r.x*E.z,r.y*E.w),j.viewport(s)}i=I.getFrustum(ne),_(v,A,ue,z,Z,this.type)}I.isPointLightShadow!==!0&&this.type===Ro&&y(I,A),I.needsUpdate=!1}g=this.type,h.needsUpdate=!1,n.setRenderTarget(B,P,U)};function y(C,v){let A=e.update(x);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new Si(a.x,a.y,{format:Ur,type:ca}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),p.uniforms.shadow_pass.value=C.map.depthTexture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(v,null,A,p,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(v,null,A,f,x,null)}function S(C,v,A,B){let P=null,U=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)P=U;else if(P=A.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let j=P.uuid,O=v.uuid,w=c[j];w===void 0&&(w={},c[j]=w);let L=w[O];L===void 0&&(L=P.clone(),w[O]=L,v.addEventListener("dispose",M)),P=L}if(P.visible=v.visible,P.wireframe=v.wireframe,B===Ro?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:d[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let j=n.properties.get(P);j.light=A}return P}function _(C,v,A,B,P,U){if(C.visible===!1)return;if(C.layers.test(P)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&U===Ro)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let w=e.update(C),L=C.material;if(Array.isArray(L)){let z=w.groups;for(let I=0,X=z.length;I<X;I++){let G=z[I],W=L[G.materialIndex];if(W&&W.visible){let Z=S(C,W,B,U);C.onBeforeShadow(n,C,v,A,w,Z,G),n.renderBufferDirect(A,null,w,Z,C,G),C.onAfterShadow(n,C,v,A,w,Z,G)}}}else if(L.visible){let z=S(C,L,B,U);C.onBeforeShadow(n,C,v,A,w,z,null),n.renderBufferDirect(A,null,w,z,C,null),C.onAfterShadow(n,C,v,A,w,z,null)}}let O=C.children;for(let w=0,L=O.length;w<L;w++)_(O[w],v,A,B,P,U)}function M(C){C.target.removeEventListener("dispose",M);for(let A in c){let B=c[A],P=C.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}function O2(n,e){function t(){let k=!1,he=new $t,oe=null,Me=new $t(0,0,0,0);return{setMask:function(Ee){oe!==Ee&&!k&&(n.colorMask(Ee,Ee,Ee,Ee),oe=Ee)},setLocked:function(Ee){k=Ee},setClear:function(Ee,Te,qe,st,we){we===!0&&(Ee*=st,Te*=st,qe*=st),he.set(Ee,Te,qe,st),Me.equals(he)===!1&&(n.clearColor(Ee,Te,qe,st),Me.copy(he))},reset:function(){k=!1,oe=null,Me.set(-1,0,0,0)}}}function i(){let k=!1,he=!1,oe=null,Me=null,Ee=null;return{setReversed:function(Te){if(he!==Te){let qe=e.get("EXT_clip_control");Te?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),he=Te;let st=Ee;Ee=null,this.setClear(st)}},getReversed:function(){return he},setTest:function(Te){Te?J(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!k&&(n.depthMask(Te),oe=Te)},setFunc:function(Te){if(he&&(Te=dv[Te]),Me!==Te){switch(Te){case Gu:n.depthFunc(n.NEVER);break;case Hu:n.depthFunc(n.ALWAYS);break;case Vu:n.depthFunc(n.LESS);break;case ho:n.depthFunc(n.LEQUAL);break;case Wu:n.depthFunc(n.EQUAL);break;case qu:n.depthFunc(n.GEQUAL);break;case Xu:n.depthFunc(n.GREATER);break;case ju:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Te}},setLocked:function(Te){k=Te},setClear:function(Te){Ee!==Te&&(Ee=Te,he&&(Te=1-Te),n.clearDepth(Te))},reset:function(){k=!1,oe=null,Me=null,Ee=null,he=!1}}}function a(){let k=!1,he=null,oe=null,Me=null,Ee=null,Te=null,qe=null,st=null,we=null;return{setTest:function(Ye){k||(Ye?J(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(Ye){he!==Ye&&!k&&(n.stencilMask(Ye),he=Ye)},setFunc:function(Ye,lt,Ue){(oe!==Ye||Me!==lt||Ee!==Ue)&&(n.stencilFunc(Ye,lt,Ue),oe=Ye,Me=lt,Ee=Ue)},setOp:function(Ye,lt,Ue){(Te!==Ye||qe!==lt||st!==Ue)&&(n.stencilOp(Ye,lt,Ue),Te=Ye,qe=lt,st=Ue)},setLocked:function(Ye){k=Ye},setClear:function(Ye){we!==Ye&&(n.clearStencil(Ye),we=Ye)},reset:function(){k=!1,he=null,oe=null,Me=null,Ee=null,Te=null,qe=null,st=null,we=null}}}let r=new t,s=new i,o=new a,l={},c=new WeakMap,u={},d={},p={},f=new WeakMap,m=[],x=null,h=!1,g=null,y=null,S=null,_=null,M=null,C=null,v=null,A=new dt(0,0,0),B=0,P=!1,U=null,j=null,O=null,w=null,L=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,X=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),I=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),I=X>=2);let W=null,Z={},ne=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),E=new $t().fromArray(ne),D=new $t().fromArray(ue);function V(k,he,oe,Me){let Ee=new Uint8Array(4),Te=n.createTexture();n.bindTexture(k,Te),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<oe;qe++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(he+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Te}let K={};K[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),J(n.DEPTH_TEST),s.setFunc(ho),De(!1),Re(Pp),J(n.CULL_FACE),ve(vs);function J(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function re(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Ae(k,he){return p[k]!==he?(n.bindFramebuffer(k,he),p[k]=he,k===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=he),k===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Ce(k,he){let oe=m,Me=!1;if(k){oe=f.get(he),oe===void 0&&(oe=[],f.set(he,oe));let Ee=k.textures;if(oe.length!==Ee.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,qe=Ee.length;Te<qe;Te++)oe[Te]=n.COLOR_ATTACHMENT0+Te;oe.length=Ee.length,Me=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(oe)}function Le(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let Be={[_s]:n.FUNC_ADD,[Ny]:n.FUNC_SUBTRACT,[Oy]:n.FUNC_REVERSE_SUBTRACT};Be[Uy]=n.MIN,Be[Fy]=n.MAX;let me={[By]:n.ZERO,[zy]:n.ONE,[ky]:n.SRC_COLOR,[Op]:n.SRC_ALPHA,[Xy]:n.SRC_ALPHA_SATURATE,[Wy]:n.DST_COLOR,[Hy]:n.DST_ALPHA,[Gy]:n.ONE_MINUS_SRC_COLOR,[Up]:n.ONE_MINUS_SRC_ALPHA,[qy]:n.ONE_MINUS_DST_COLOR,[Vy]:n.ONE_MINUS_DST_ALPHA,[jy]:n.CONSTANT_COLOR,[Yy]:n.ONE_MINUS_CONSTANT_COLOR,[$y]:n.CONSTANT_ALPHA,[Zy]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(k,he,oe,Me,Ee,Te,qe,st,we,Ye){if(k===vs){h===!0&&(re(n.BLEND),h=!1);return}if(h===!1&&(J(n.BLEND),h=!0),k!==Ly){if(k!==g||Ye!==P){if((y!==_s||M!==_s)&&(n.blendEquation(n.FUNC_ADD),y=_s,M=_s),Ye)switch(k){case Io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dp:n.blendFunc(n.ONE,n.ONE);break;case Lp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Np:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",k);break}else switch(k){case Io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dp:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lp:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Np:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",k);break}S=null,_=null,C=null,v=null,A.set(0,0,0),B=0,g=k,P=Ye}return}Ee=Ee||he,Te=Te||oe,qe=qe||Me,(he!==y||Ee!==M)&&(n.blendEquationSeparate(Be[he],Be[Ee]),y=he,M=Ee),(oe!==S||Me!==_||Te!==C||qe!==v)&&(n.blendFuncSeparate(me[oe],me[Me],me[Te],me[qe]),S=oe,_=Me,C=Te,v=qe),(st.equals(A)===!1||we!==B)&&(n.blendColor(st.r,st.g,st.b,we),A.copy(st),B=we),g=k,P=!1}function be(k,he){k.side===Un?re(n.CULL_FACE):J(n.CULL_FACE);let oe=k.side===ri;he&&(oe=!oe),De(oe),k.blending===Io&&k.transparent===!1?ve(vs):ve(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),r.setMask(k.colorWrite);let Me=k.stencilWrite;o.setTest(Me),Me&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),de(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(k){U!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),U=k)}function Re(k){k!==Iy?(J(n.CULL_FACE),k!==j&&(k===Pp?n.cullFace(n.BACK):k===Py?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),j=k}function Q(k){k!==O&&(I&&n.lineWidth(k),O=k)}function de(k,he,oe){k?(J(n.POLYGON_OFFSET_FILL),(w!==he||L!==oe)&&(w=he,L=oe,s.getReversed()&&(he=-he,oe=-oe),n.polygonOffset(he,oe))):re(n.POLYGON_OFFSET_FILL)}function Se(k){k?J(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function ye(k){k===void 0&&(k=n.TEXTURE0+z-1),W!==k&&(n.activeTexture(k),W=k)}function ke(k,he,oe){oe===void 0&&(W===null?oe=n.TEXTURE0+z-1:oe=W);let Me=Z[oe];Me===void 0&&(Me={type:void 0,texture:void 0},Z[oe]=Me),(Me.type!==k||Me.texture!==he)&&(W!==oe&&(n.activeTexture(oe),W=oe),n.bindTexture(k,he||K[k]),Me.type=k,Me.texture=he)}function H(){let k=Z[W];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function rt(){try{n.compressedTexImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function $e(){try{n.compressedTexImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function ht(){try{n.texSubImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function Ie(){try{n.texSubImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function Ht(){try{n.compressedTexSubImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function Ze(){try{n.compressedTexSubImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function Qe(){try{n.texStorage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function T(){try{n.texStorage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function b(){try{n.texImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function F(){try{n.texImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function ee(k){return d[k]!==void 0?d[k]:n.getParameter(k)}function ae(k,he){d[k]!==he&&(n.pixelStorei(k,he),d[k]=he)}function pe(k){E.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),E.copy(k))}function xe(k){D.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),D.copy(k))}function q(k,he){let oe=c.get(he);oe===void 0&&(oe=new WeakMap,c.set(he,oe));let Me=oe.get(k);Me===void 0&&(Me=n.getUniformBlockIndex(he,k.name),n.uniformBlockBinding(he,Me,Me),oe.set(k,Me))}function ie(k,he,oe){let Ee=c.get(he).get(k);l[Ee]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,oe),l[Ee]=oe)}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},W=null,Z={},p={},l={},f=new WeakMap,m=[],x=null,h=!1,g=null,y=null,S=null,_=null,M=null,C=null,v=null,A=new dt(0,0,0),B=0,P=!1,U=null,j=null,O=null,w=null,L=null,E.set(0,0,n.canvas.width,n.canvas.height),D.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:J,disable:re,bindFramebuffer:Ae,drawBuffers:Ce,useProgram:Le,setBlending:ve,setMaterial:be,setFlipSided:De,setCullFace:Re,setLineWidth:Q,setPolygonOffset:de,setScissorTest:Se,activeTexture:ye,bindTexture:ke,unbindTexture:H,compressedTexImage2D:rt,compressedTexImage3D:$e,texImage2D:b,texImage3D:F,pixelStorei:ae,getParameter:ee,updateUBOMapping:q,uniformBlockBinding:ie,texStorage2D:Qe,texStorage3D:T,texSubImage2D:ht,texSubImage3D:Ie,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Ze,scissor:pe,viewport:xe,reset:_e}}function U2(n,e,t,i,a,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap,d=new Set,p,f=new WeakMap,m=new Set,x=new FinalizationRegistry(T=>m.delete(T)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return h?new OffscreenCanvas(T,b):Rl("canvas")}function y(T,b,F){let ee=1,ae=Qe(T);if((ae.width>F||ae.height>F)&&(ee=F/Math.max(ae.width,ae.height)),ee<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let pe=Math.floor(ee*ae.width),xe=Math.floor(ee*ae.height);p===void 0&&(p=g(pe,xe));let q=b?g(pe,xe):p;return q.width=pe,q.height=xe,q.getContext("2d").drawImage(T,0,0,pe,xe),Je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+pe+"x"+xe+")."),q}else return"data"in T&&Je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),T;return T}function S(T){return T.generateMipmaps}function _(T){n.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(T,b,F,ee,ae,pe=!1){if(T!==null){if(n[T]!==void 0)return n[T];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let xe;ee&&(xe=e.get("EXT_texture_norm16"),xe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=b;if(b===n.RED&&(F===n.FLOAT&&(q=n.R32F),F===n.HALF_FLOAT&&(q=n.R16F),F===n.UNSIGNED_BYTE&&(q=n.R8),F===n.UNSIGNED_SHORT&&xe&&(q=xe.R16_EXT),F===n.SHORT&&xe&&(q=xe.R16_SNORM_EXT)),b===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.R8UI),F===n.UNSIGNED_SHORT&&(q=n.R16UI),F===n.UNSIGNED_INT&&(q=n.R32UI),F===n.BYTE&&(q=n.R8I),F===n.SHORT&&(q=n.R16I),F===n.INT&&(q=n.R32I)),b===n.RG&&(F===n.FLOAT&&(q=n.RG32F),F===n.HALF_FLOAT&&(q=n.RG16F),F===n.UNSIGNED_BYTE&&(q=n.RG8),F===n.UNSIGNED_SHORT&&xe&&(q=xe.RG16_EXT),F===n.SHORT&&xe&&(q=xe.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.RG8UI),F===n.UNSIGNED_SHORT&&(q=n.RG16UI),F===n.UNSIGNED_INT&&(q=n.RG32UI),F===n.BYTE&&(q=n.RG8I),F===n.SHORT&&(q=n.RG16I),F===n.INT&&(q=n.RG32I)),b===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.RGB8UI),F===n.UNSIGNED_SHORT&&(q=n.RGB16UI),F===n.UNSIGNED_INT&&(q=n.RGB32UI),F===n.BYTE&&(q=n.RGB8I),F===n.SHORT&&(q=n.RGB16I),F===n.INT&&(q=n.RGB32I)),b===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),F===n.UNSIGNED_INT&&(q=n.RGBA32UI),F===n.BYTE&&(q=n.RGBA8I),F===n.SHORT&&(q=n.RGBA16I),F===n.INT&&(q=n.RGBA32I)),b===n.RGB&&(F===n.UNSIGNED_SHORT&&xe&&(q=xe.RGB16_EXT),F===n.SHORT&&xe&&(q=xe.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),b===n.RGBA){let ie=pe?Cl:St.getTransfer(ae);F===n.FLOAT&&(q=n.RGBA32F),F===n.HALF_FLOAT&&(q=n.RGBA16F),F===n.UNSIGNED_BYTE&&(q=ie===Lt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&xe&&(q=xe.RGBA16_EXT),F===n.SHORT&&xe&&(q=xe.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(T,b){let F;return T?b===null||b===oa||b===Ms?F=n.DEPTH24_STENCIL8:b===la?F=n.DEPTH32F_STENCIL8:b===Lo&&(F=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===oa||b===Ms?F=n.DEPTH_COMPONENT24:b===la?F=n.DEPTH_COMPONENT32F:b===Lo&&(F=n.DEPTH_COMPONENT16),F}function A(T,b){return S(T)===!0||T.isFramebufferTexture&&T.minFilter!==gn&&T.minFilter!==Ln?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function B(T){let b=new WeakRef(T);i.get(T).__ref=b,m.add(b),x.register(T,b,b)}function P(T){let b=i.get(T).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function U(T){O(T.target)}function j(T){w(T.target)}function O(T){T.removeEventListener("dispose",U),P(T),z(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function w(T){T.removeEventListener("dispose",j),P(T),X(T)}function L(){for(let T of m){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?w(b):O(b))}m.clear(),d.clear()}function z(T){let b=i.get(T);if(b.__webglInit===void 0)return;let F=T.source,ee=f.get(F);if(ee){let ae=ee[b.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&I(T),Object.keys(ee).length===0&&f.delete(F)}i.remove(T)}function I(T){let b=i.get(T);n.deleteTexture(b.__webglTexture);let F=T.source,ee=f.get(F);delete ee[b.__cacheKey],s.memory.textures--}function X(T){let b=i.get(T);b.__depthDisposeCallback&&b.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&O(F),T.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(b.__webglFramebuffer[ae]))for(let pe=0;pe<b.__webglFramebuffer[ae].length;pe++)n.deleteFramebuffer(b.__webglFramebuffer[ae][pe]);else n.deleteFramebuffer(b.__webglFramebuffer[ae]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ae])}else{if(Array.isArray(b.__webglFramebuffer))for(let ae=0;ae<b.__webglFramebuffer.length;ae++)n.deleteFramebuffer(b.__webglFramebuffer[ae]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ae=0;ae<b.__webglColorRenderbuffer.length;ae++)b.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ae]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ee=T.textures;for(let ae=0,pe=ee.length;ae<pe;ae++){let xe=i.get(ee[ae]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),s.memory.textures--),i.remove(ee[ae])}i.remove(T)}let G=0;function W(){G=0}function Z(){return G}function ne(T){G=T}function ue(){let T=G;return T>=a.maxTextures&&Je("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+a.maxTextures),G+=1,T}function E(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.mipmapsAutoUpdate),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function D(T,b){let F=i.get(T);if(T.isVideoTexture&&Ht(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let ee=T.image;if(ee===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{be(F,T,b);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+b)}function V(T,b){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){be(F,T,b);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+b)}function K(T,b){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){be(F,T,b);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+b)}function J(T,b){let F=i.get(T);if(T.version>0&&F.__version!==T.version){De(F,T,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+b)}let re={[fo]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[po]:n.MIRRORED_REPEAT},Ae={[gn]:n.NEAREST,[Md]:n.NEAREST_MIPMAP_NEAREST,[Ss]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[Do]:n.LINEAR_MIPMAP_NEAREST,[sa]:n.LINEAR_MIPMAP_LINEAR},Ce={[nv]:n.NEVER,[tm]:n.ALWAYS,[iv]:n.LESS,[Qp]:n.LEQUAL,[av]:n.EQUAL,[em]:n.GEQUAL,[rv]:n.GREATER,[sv]:n.NOTEQUAL};function Le(T,b){if(b.type===la&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ln||b.magFilter===Do||b.magFilter===Ss||b.magFilter===sa||b.minFilter===Ln||b.minFilter===Do||b.minFilter===Ss||b.minFilter===sa)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,re[b.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,re[b.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,re[b.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Ae[b.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Ae[b.minFilter]),b.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==Ss&&b.minFilter!==sa||b.type===la&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Be(T,b){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",U),B(b));let ee=b.source,ae=f.get(ee);ae===void 0&&(ae={},f.set(ee,ae));let pe=E(b);if(pe!==T.__cacheKey){ae[pe]===void 0&&(ae[pe]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,F=!0),ae[pe].usedTimes++;let xe=ae[T.__cacheKey];xe!==void 0&&(ae[T.__cacheKey].usedTimes--,xe.usedTimes===0&&I(b)),T.__cacheKey=pe,T.__webglTexture=ae[pe].texture}return F}function me(T,b,F){return Math.floor(Math.floor(T/F)/b)}function ve(T,b,F,ee){let pe=T.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,F,ee,b.data);else{pe.sort((k,he)=>k.start-he.start);let xe=0;for(let k=1;k<pe.length;k++){let he=pe[xe],oe=pe[k],Me=he.start+he.count,Ee=me(oe.start,b.width,4),Te=me(he.start,b.width,4);oe.start<=Me+1&&Ee===Te&&me(oe.start+oe.count-1,b.width,4)===Ee?he.count=Math.max(he.count,oe.start+oe.count-he.start):(++xe,pe[xe]=oe)}pe.length=xe+1;let q=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let k=0,he=pe.length;k<he;k++){let oe=pe[k],Me=Math.floor(oe.start/4),Ee=Math.ceil(oe.count/4),Te=Me%b.width,qe=Math.floor(Me/b.width),st=Ee,we=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(n.TEXTURE_2D,0,Te,qe,st,we,F,ee,b.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function be(T,b,F){let ee=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=n.TEXTURE_3D);let ae=Be(T,b),pe=b.source;t.bindTexture(ee,T.__webglTexture,n.TEXTURE0+F);let xe=i.get(pe);if(pe.version!==xe.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let we=St.getPrimaries(St.workingColorSpace),Ye=b.colorSpace===ua?null:St.getPrimaries(b.colorSpace),lt=b.colorSpace===ua||we===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let ie=y(b.image,!1,a.maxTextureSize);ie=Ze(b,ie);let _e=r.convert(b.format,b.colorSpace),k=r.convert(b.type),he=C(b.internalFormat,_e,k,b.normalized,b.colorSpace,b.isVideoTexture);Le(ee,b);let oe,Me=b.mipmaps,Ee=b.isVideoTexture!==!0,Te=xe.__version===void 0||ae===!0,qe=pe.dataReady,st=A(b,ie);if(b.isDepthTexture)he=v(b.format===Qa,b.type),Te&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,he,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,he,ie.width,ie.height,0,_e,k,null));else if(b.isDataTexture)if(Me.length>0){Ee&&Te&&t.texStorage2D(n.TEXTURE_2D,st,he,Me[0].width,Me[0].height);for(let we=0,Ye=Me.length;we<Ye;we++)oe=Me[we],Ee?qe&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,oe.width,oe.height,_e,k,oe.data):t.texImage2D(n.TEXTURE_2D,we,he,oe.width,oe.height,0,_e,k,oe.data);b.generateMipmaps=!1}else Ee?(Te&&t.texStorage2D(n.TEXTURE_2D,st,he,ie.width,ie.height),qe&&ve(b,ie,_e,k)):t.texImage2D(n.TEXTURE_2D,0,he,ie.width,ie.height,0,_e,k,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ee&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,he,Me[0].width,Me[0].height,ie.depth);for(let we=0,Ye=Me.length;we<Ye;we++)if(oe=Me[we],b.format!==Ei)if(_e!==null)if(Ee){if(qe)if(b.layerUpdates.size>0){let lt=dm(oe.width,oe.height,b.format,b.type);for(let Ue of b.layerUpdates){let Mt=oe.data.subarray(Ue*lt/oe.data.BYTES_PER_ELEMENT,(Ue+1)*lt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,Ue,oe.width,oe.height,1,_e,Mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,oe.width,oe.height,ie.depth,_e,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,he,oe.width,oe.height,ie.depth,0,oe.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?qe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,oe.width,oe.height,ie.depth,_e,k,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,he,oe.width,oe.height,ie.depth,0,_e,k,oe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ee&&Te&&t.texStorage2D(n.TEXTURE_2D,st,he,Me[0].width,Me[0].height);for(let we=0,Ye=Me.length;we<Ye;we++)oe=Me[we],b.format!==Ei?_e!==null?Ee?qe&&t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,oe.width,oe.height,_e,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,we,he,oe.width,oe.height,0,oe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?qe&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,oe.width,oe.height,_e,k,oe.data):t.texImage2D(n.TEXTURE_2D,we,he,oe.width,oe.height,0,_e,k,oe.data)}else if(b.isDataArrayTexture)if(Ee){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,he,ie.width,ie.height,ie.depth),qe)if(b.layerUpdates.size>0){let we=dm(ie.width,ie.height,b.format,b.type);for(let Ye of b.layerUpdates){let lt=ie.data.subarray(Ye*we/ie.data.BYTES_PER_ELEMENT,(Ye+1)*we/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ye,ie.width,ie.height,1,_e,k,lt)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,_e,k,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,he,ie.width,ie.height,ie.depth,0,_e,k,ie.data);else if(b.isData3DTexture)Ee?(Te&&t.texStorage3D(n.TEXTURE_3D,st,he,ie.width,ie.height,ie.depth),qe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,_e,k,ie.data)):t.texImage3D(n.TEXTURE_3D,0,he,ie.width,ie.height,ie.depth,0,_e,k,ie.data);else if(b.isFramebufferTexture){if(Te)if(Ee)t.texStorage2D(n.TEXTURE_2D,st,he,ie.width,ie.height);else{let we=ie.width,Ye=ie.height;for(let lt=0;lt<st;lt++)t.texImage2D(n.TEXTURE_2D,lt,he,we,Ye,0,_e,k,null),we>>=1,Ye>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let we=n.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),ie.parentNode!==we){we.appendChild(ie),d.add(b),we.onpaint=Ye=>{let lt=Ye.changedElements;for(let Ue of d)lt.includes(Ue.image)&&(Ue.needsUpdate=!0)},we.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{let lt=n.RGBA,Ue=n.RGBA,Mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,lt,Ue,Mt,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Ee&&Te){let we=Qe(Me[0]);t.texStorage2D(n.TEXTURE_2D,st,he,we.width,we.height)}for(let we=0,Ye=Me.length;we<Ye;we++)oe=Me[we],Ee?qe&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,_e,k,oe):t.texImage2D(n.TEXTURE_2D,we,he,_e,k,oe);b.generateMipmaps=!1}else if(Ee){if(Te){let we=Qe(ie);t.texStorage2D(n.TEXTURE_2D,st,he,we.width,we.height)}qe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,k,ie)}else t.texImage2D(n.TEXTURE_2D,0,he,_e,k,ie);S(b)&&b.mipmapsAutoUpdate===!0&&_(ee),xe.__version=pe.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function De(T,b,F){if(b.image.length!==6)return;let ee=Be(T,b),ae=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+F);let pe=i.get(ae);if(ae.version!==pe.__version||ee===!0){t.activeTexture(n.TEXTURE0+F);let xe=St.getPrimaries(St.workingColorSpace),q=b.colorSpace===ua?null:St.getPrimaries(b.colorSpace),ie=b.colorSpace===ua||xe===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,k=b.image[0]&&b.image[0].isDataTexture,he=[];for(let Ue=0;Ue<6;Ue++)!_e&&!k?he[Ue]=y(b.image[Ue],!0,a.maxCubemapSize):he[Ue]=k?b.image[Ue].image:b.image[Ue],he[Ue]=Ze(b,he[Ue]);let oe=he[0],Me=r.convert(b.format,b.colorSpace),Ee=r.convert(b.type),Te=C(b.internalFormat,Me,Ee,b.normalized,b.colorSpace),qe=b.isVideoTexture!==!0,st=pe.__version===void 0||ee===!0,we=ae.dataReady,Ye=A(b,oe);Le(n.TEXTURE_CUBE_MAP,b);let lt;if(b.isDepthTexture){if(Te=v(b.format===Qa,b.type),st)if(qe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,oe.width,oe.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Te,oe.width,oe.height,0,Me,Ee,null)}else if(_e){qe&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,Te,oe.width,oe.height);for(let Ue=0;Ue<6;Ue++){lt=he[Ue].mipmaps;for(let Mt=0;Mt<lt.length;Mt++){let un=lt[Mt];b.format!==Ei?Me!==null?qe?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Mt,0,0,un.width,un.height,Me,un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Mt,Te,un.width,un.height,0,un.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Mt,0,0,un.width,un.height,Me,Ee,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Mt,Te,un.width,un.height,0,Me,Ee,un.data)}}}else{if(lt=b.mipmaps,qe&&st){lt.length>0&&Ye++;let Ue=Qe(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,Te,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(k){qe?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,he[Ue].width,he[Ue].height,Me,Ee,he[Ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Te,he[Ue].width,he[Ue].height,0,Me,Ee,he[Ue].data);for(let Mt=0;Mt<lt.length;Mt++){let Di=lt[Mt].image[Ue].image;qe?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Mt+1,0,0,Di.width,Di.height,Me,Ee,Di.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Mt+1,Te,Di.width,Di.height,0,Me,Ee,Di.data)}}else{qe?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Me,Ee,he[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Te,Me,Ee,he[Ue]);for(let Mt=0;Mt<lt.length;Mt++){let un=lt[Mt];qe?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Mt+1,0,0,Me,Ee,un.image[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Mt+1,Te,Me,Ee,un.image[Ue])}}}S(b)&&b.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),pe.__version=ae.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Re(T,b,F,ee,ae,pe){let xe=r.convert(F.format,F.colorSpace),q=r.convert(F.type),ie=C(F.internalFormat,xe,q,F.normalized,F.colorSpace),_e=i.get(b),k=i.get(F);if(k.__renderTarget=b,!_e.__hasExternalTextures){let he=Math.max(1,b.width>>pe),oe=Math.max(1,b.height>>pe);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,pe,ie,he,oe,b.depth,0,xe,q,null):t.texImage2D(ae,pe,ie,he,oe,0,xe,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ie(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ae,k.__webglTexture,0,ht(b)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ae,k.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(T,b,F){if(n.bindRenderbuffer(n.RENDERBUFFER,T),b.depthBuffer){let ee=b.depthTexture,ae=ee&&ee.isDepthTexture?ee.type:null,pe=v(b.stencilBuffer,ae),xe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ie(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(b),pe,b.width,b.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(b),pe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,pe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,T)}else{let ee=b.textures;for(let ae=0;ae<ee.length;ae++){let pe=ee[ae],xe=r.convert(pe.format,pe.colorSpace),q=r.convert(pe.type),ie=C(pe.internalFormat,xe,q,pe.normalized,pe.colorSpace);Ie(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(b),ie,b.width,b.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(b),ie,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ie,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(T,b,F){let ee=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(b.depthTexture);ae.__renderTarget=b;let pe=ee?b.depthTexture.image[0]:b.depthTexture.image;(!ae.__webglTexture||pe.width!==b.width||pe.height!==b.height)&&(pe.width=b.width,pe.height=b.height,b.depthTexture.needsUpdate=!0),ee?J(b.depthTexture,0):D(b.depthTexture,0);let xe=ae.__webglTexture,q=ht(b),ie=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,_e=b.depthTexture.format===Qa?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===ja)Ie(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ie,xe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ie,xe,0);else if(b.depthTexture.format===Qa)Ie(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ie,xe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ie,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(T){let b=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let ee=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",ae)};ee.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=ee}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(F)for(let ee=0;ee<6;ee++)de(b.__webglFramebuffer[ee],T,ee);else T.texture.mipmaps.length>0?de(b.__webglFramebuffer[0],T,0):de(b.__webglFramebuffer,T,0);else if(F){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=n.createRenderbuffer(),Q(b.__webglDepthbuffer[ee],T,!1);else{let ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,pe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Q(b.__webglDepthbuffer,T,!1);else{let ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(T,b,F){let ee=i.get(T);b!==void 0&&Re(ee.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Se(T)}function ke(T){let b=T.texture,F=i.get(T),ee=i.get(b);T.addEventListener("dispose",j),B(T);let ae=T.textures,pe=T.isWebGLCubeRenderTarget===!0,xe=ae.length>1;if(xe||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=b.version,s.memory.textures++),pe){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(b.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let ie=0;ie<b.mipmaps.length;ie++)F.__webglFramebuffer[q][ie]=n.createFramebuffer()}else F.__webglFramebuffer[q]=n.createFramebuffer()}else{if(b.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<b.mipmaps.length;q++)F.__webglFramebuffer[q]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(xe)for(let q=0,ie=ae.length;q<ie;q++){let _e=i.get(ae[q]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&Ie(T)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<ae.length;q++){let ie=ae[q];F.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let _e=r.convert(ie.format,ie.colorSpace),k=r.convert(ie.type),he=C(ie.internalFormat,_e,k,ie.normalized,ie.colorSpace,T.isXRRenderTarget===!0),oe=ht(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,he,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,F.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Le(n.TEXTURE_CUBE_MAP,b);for(let q=0;q<6;q++)if(b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)Re(F.__webglFramebuffer[q][ie],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ie);else Re(F.__webglFramebuffer[q],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);S(b)?_(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let q=0,ie=ae.length;q<ie;q++){let _e=ae[q],k=i.get(_e),he=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(he=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,k.__webglTexture),Le(he,_e),Re(F.__webglFramebuffer,T,_e,n.COLOR_ATTACHMENT0+q,he,0),S(_e)&&_(he)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(q=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,ee.__webglTexture),Le(q,b),b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)Re(F.__webglFramebuffer[ie],T,b,n.COLOR_ATTACHMENT0,q,ie);else Re(F.__webglFramebuffer,T,b,n.COLOR_ATTACHMENT0,q,0);S(b)?_(q):b.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Se(T)}function H(T){let b=T.textures;for(let F=0,ee=b.length;F<ee;F++){let ae=b[F];if(S(ae)&&ae.mipmapsAutoUpdate===!0){let pe=M(T),xe=i.get(ae).__webglTexture;t.bindTexture(pe,xe),_(pe),t.unbindTexture()}}}let rt=[];function $e(T){if(T.samples>0){if(Ie(T)===!1){let b=T.textures,F=T.width,ee=T.height,ae=n.COLOR_BUFFER_BIT,pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(T),q=b.length>1;if(q)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let k=i.get(b[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,F,ee,0,0,F,ee,ae,n.NEAREST),l===!0&&(rt.length=0,rt.push(n.COLOR_ATTACHMENT0+_e),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&rt.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let k=i.get(b[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let b=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ht(T){return Math.min(a.maxSamples,T.samples)}function Ie(T){let b=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ht(T){let b=s.render.frame;u.get(T)!==b&&(u.set(T,b),T.update())}function Ze(T,b){let F=T.colorSpace,ee=T.format,ae=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==wl&&F!==ua&&(St.getTransfer(F)===Lt?(ee!==Ei||ae!==pi)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",F)),b}function Qe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=W,this.getTextureUnits=Z,this.setTextureUnits=ne,this.setTexture2D=D,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=J,this.rebindTextures=ye,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Ie,this.dispose=L}function F2(n,e){function t(i,a=ua){let r,s=St.getTransfer(a);if(i===pi)return n.UNSIGNED_BYTE;if(i===Ed)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Td)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$p)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xp)return n.BYTE;if(i===jp)return n.SHORT;if(i===Lo)return n.UNSIGNED_SHORT;if(i===Ad)return n.INT;if(i===oa)return n.UNSIGNED_INT;if(i===la)return n.FLOAT;if(i===ca)return n.HALF_FLOAT;if(i===Zp)return n.ALPHA;if(i===Jp)return n.RGB;if(i===Ei)return n.RGBA;if(i===ja)return n.DEPTH_COMPONENT;if(i===Qa)return n.DEPTH_STENCIL;if(i===Kp)return n.RED;if(i===wd)return n.RED_INTEGER;if(i===Ur)return n.RG;if(i===Cd)return n.RG_INTEGER;if(i===Rd)return n.RGBA_INTEGER;if(i===ec||i===tc||i===nc||i===ic)if(s===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Id||i===Pd||i===Dd||i===Ld)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Id)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ld)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nd||i===Od||i===Ud||i===Fd||i===Bd||i===ac||i===zd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nd||i===Od)return s===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ud)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fd)return r.COMPRESSED_R11_EAC;if(i===Bd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ac)return r.COMPRESSED_RG11_EAC;if(i===zd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kd||i===Gd||i===Hd||i===Vd||i===Wd||i===qd||i===Xd||i===jd||i===Yd||i===$d||i===Zd||i===Jd||i===Kd||i===Qd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$d)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qd)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eh||i===th||i===nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===eh)return s===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ih||i===ah||i===rc||i===rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ih)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ms?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var B2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_m=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ul(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Aa({vertexShader:B2,fragmentShader:z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new On(new ql(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bm=class extends ra{constructor(e,t){super();let i=this,a=null,r=1,s=null,o="local-floor",l=1,c=null,u=null,d=null,p=null,f=null,m=null,x=typeof XRWebGLBinding<"u",h=new _m,g={},y=t.getContextAttributes(),S=null,_=null,M=[],C=[],v=new Pe,A=null,B=null,P=new ti;P.viewport=new $t;let U=new ti;U.viewport=new $t;let j=[P,U],O=new _d,w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let D=M[E];return D===void 0&&(D=new _o,M[E]=D),D.getTargetRaySpace()},this.getControllerGrip=function(E){let D=M[E];return D===void 0&&(D=new _o,M[E]=D),D.getGripSpace()},this.getHand=function(E){let D=M[E];return D===void 0&&(D=new _o,M[E]=D),D.getHandSpace()};function z(E){let D=C.indexOf(E.inputSource);if(D===-1)return;let V=M[D];V!==void 0&&(V.update(E.inputSource,E.frame,c||s),V.dispatchEvent({type:E.type,data:E.inputSource}))}function I(){a.removeEventListener("select",z),a.removeEventListener("selectstart",z),a.removeEventListener("selectend",z),a.removeEventListener("squeeze",z),a.removeEventListener("squeezestart",z),a.removeEventListener("squeezeend",z),a.removeEventListener("end",I),a.removeEventListener("inputsourceschange",X);for(let E=0;E<M.length;E++){let D=C[E];D!==null&&(C[E]=null,M[E].disconnect(D))}w=null,L=null,h.reset();for(let E in g)delete g[E];if(e.setRenderTarget(S),f=null,p=null,d=null,a=null,_=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),B!==null){let E=B.camera;E.fov=B.fov,E.zoom=B.zoom,E.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){o=E,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return m},this.getSession=function(){return a},this.setSession=async function(E){if(a=E,a!==null){if(S=e.getRenderTarget(),a.addEventListener("select",z),a.addEventListener("selectstart",z),a.addEventListener("selectend",z),a.addEventListener("squeeze",z),a.addEventListener("squeezestart",z),a.addEventListener("squeezeend",z),a.addEventListener("end",I),a.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,K=null,J=null;y.depth&&(J=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=y.stencil?Qa:ja,K=y.stencil?Ms:oa);let re={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(re),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new Si(p.textureWidth,p.textureHeight,{format:Ei,type:pi,depthTexture:new Ja(p.textureWidth,p.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let V={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(a,t,V),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Si(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),ue.setContext(a),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function X(E){for(let D=0;D<E.removed.length;D++){let V=E.removed[D],K=C.indexOf(V);K>=0&&(C[K]=null,M[K].disconnect(V))}for(let D=0;D<E.added.length;D++){let V=E.added[D],K=C.indexOf(V);if(K===-1){for(let re=0;re<M.length;re++)if(re>=C.length){C.push(V),K=re;break}else if(C[re]===null){C[re]=V,K=re;break}if(K===-1)break}let J=M[K];J&&J.connect(V)}}function G(E,D){D===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(D.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(a===null)return;let D=E.near,V=E.far;h.texture!==null&&(h.depthNear>0&&(D=h.depthNear),h.depthFar>0&&(V=h.depthFar)),O.near=U.near=P.near=D,O.far=U.far=P.far=V,(w!==O.near||L!==O.far)&&(a.updateRenderState({depthNear:O.near,depthFar:O.far}),w=O.near,L=O.far),O.layers.mask=E.layers.mask|6,P.layers.mask=O.layers.mask&-5,U.layers.mask=O.layers.mask&-3;let K=E.parent,J=O.cameras;G(O,K);for(let re=0;re<J.length;re++)G(J[re],K);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),B===null&&E.isPerspectiveCamera&&(B={camera:E,fov:E.fov,zoom:E.zoom}),W(E,O,K)};function W(E,D,V){V===null?E.matrix.copy(D.matrixWorld):(E.matrix.copy(V.matrixWorld),E.matrix.invert(),E.matrix.multiply(D.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(D.projectionMatrix),E.projectionMatrixInverse.copy(D.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=yo*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(E){l=E,p!==null&&(p.fixedFoveation=E),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=E)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(E){return g[E]};let Z=null;function ne(E,D){if(u=D.getViewerPose(c||s),m=D,u!==null){let V=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let K=!1;V.length!==O.cameras.length&&(O.cameras.length=0,K=!0);for(let Ce=0;Ce<V.length;Ce++){let Le=V[Ce],Be=null;if(f!==null)Be=f.getViewport(Le);else{let ve=d.getViewSubImage(p,Le);Be=ve.viewport,Ce===0&&(e.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(_))}let me=j[Ce];me===void 0&&(me=new ti,me.layers.enable(Ce),me.viewport=new $t,j[Ce]=me),me.matrix.fromArray(Le.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Le.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Be.x,Be.y,Be.width,Be.height),Ce===0&&(O.matrix.copy(me.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),K===!0&&O.cameras.push(me)}let J=a.enabledFeatures;if(J&&J.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Ce=d.getDepthInformation(V[0]);Ce&&Ce.isValid&&Ce.texture&&h.init(Ce,a.renderState)}if(J&&J.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Ce=0;Ce<V.length;Ce++){let Le=V[Ce].camera;if(Le){let Be=g[Le];Be||(Be=new Ul,g[Le]=Be);let me=d.getCameraImage(Le);Be.sourceTexture=me}}}}for(let V=0;V<M.length;V++){let K=C[V],J=M[V];K!==null&&J!==void 0&&J.update(K,D,c||s)}Z&&Z(E,D),D.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:D}),m=null}let ue=new Vv;ue.setAnimationLoop(ne),this.setAnimationLoop=function(E){Z=E},this.dispose=function(){}}},k2=new Tt,Qv=new it;Qv.set(-1,0,0,0,1,0,0,0,1);function G2(n,e){function t(h,g){h.matrixAutoUpdate===!0&&h.updateMatrix(),g.value.copy(h.matrix)}function i(h,g){g.color.getRGB(h.fogColor.value,lm(n)),g.isFog?(h.fogNear.value=g.near,h.fogFar.value=g.far):g.isFogExp2&&(h.fogDensity.value=g.density)}function a(h,g,y,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(h,g):g.isMeshLambertMaterial?(r(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(h,g),d(h,g)):g.isMeshPhongMaterial?(r(h,g),u(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(h,g),p(h,g),g.isMeshPhysicalMaterial&&f(h,g,_)):g.isMeshMatcapMaterial?(r(h,g),m(h,g)):g.isMeshDepthMaterial?r(h,g):g.isMeshDistanceMaterial?(r(h,g),x(h,g)):g.isMeshNormalMaterial?r(h,g):g.isLineBasicMaterial?(s(h,g),g.isLineDashedMaterial&&o(h,g)):g.isPointsMaterial?l(h,g,y,S):g.isSpriteMaterial?c(h,g):g.isShadowMaterial?(h.color.value.copy(g.color),h.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(h,g){h.opacity.value=g.opacity,g.color&&h.diffuse.value.copy(g.color),g.emissive&&h.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.bumpMap&&(h.bumpMap.value=g.bumpMap,t(g.bumpMap,h.bumpMapTransform),h.bumpScale.value=g.bumpScale,g.side===ri&&(h.bumpScale.value*=-1)),g.normalMap&&(h.normalMap.value=g.normalMap,t(g.normalMap,h.normalMapTransform),h.normalScale.value.copy(g.normalScale),g.side===ri&&h.normalScale.value.negate()),g.displacementMap&&(h.displacementMap.value=g.displacementMap,t(g.displacementMap,h.displacementMapTransform),h.displacementScale.value=g.displacementScale,h.displacementBias.value=g.displacementBias),g.emissiveMap&&(h.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,h.emissiveMapTransform)),g.specularMap&&(h.specularMap.value=g.specularMap,t(g.specularMap,h.specularMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,_=y.envMapRotation;S&&(h.envMap.value=S,h.envMapRotation.value.setFromMatrix4(k2.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Qv),h.reflectivity.value=g.reflectivity,h.ior.value=g.ior,h.refractionRatio.value=g.refractionRatio),g.lightMap&&(h.lightMap.value=g.lightMap,h.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,h.lightMapTransform)),g.aoMap&&(h.aoMap.value=g.aoMap,h.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,h.aoMapTransform))}function s(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform))}function o(h,g){h.dashSize.value=g.dashSize,h.totalSize.value=g.dashSize+g.gapSize,h.scale.value=g.scale}function l(h,g,y,S){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.size.value=g.size*y,h.scale.value=S*.5,g.map&&(h.map.value=g.map,t(g.map,h.uvTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function c(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.rotation.value=g.rotation,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function u(h,g){h.specular.value.copy(g.specular),h.shininess.value=Math.max(g.shininess,1e-4)}function d(h,g){g.gradientMap&&(h.gradientMap.value=g.gradientMap)}function p(h,g){h.metalness.value=g.metalness,g.metalnessMap&&(h.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,h.metalnessMapTransform)),h.roughness.value=g.roughness,g.roughnessMap&&(h.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,h.roughnessMapTransform)),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)}function f(h,g,y){h.ior.value=g.ior,g.diffuseRoughness>0&&(h.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),g.sheen>0&&(h.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),h.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(h.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,h.sheenColorMapTransform)),g.sheenRoughnessMap&&(h.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,h.sheenRoughnessMapTransform))),g.clearcoat>0&&(h.clearcoat.value=g.clearcoat,h.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(h.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,h.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(h.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ri&&h.clearcoatNormalScale.value.negate())),g.dispersion>0&&(h.dispersion.value=g.dispersion),g.retroreflectivity>0&&(h.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(h.iridescence.value=g.iridescence,h.iridescenceIOR.value=g.iridescenceIOR,h.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(h.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,h.iridescenceMapTransform)),g.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),g.transmission>0&&(h.transmission.value=g.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(h.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,h.transmissionMapTransform)),h.thickness.value=g.thickness,g.thicknessMap&&(h.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=g.attenuationDistance,h.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(h.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(h.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=g.specularIntensity,h.specularColor.value.copy(g.specularColor),g.specularColorMap&&(h.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,h.specularColorMapTransform)),g.specularIntensityMap&&(h.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,g){g.matcap&&(h.matcap.value=g.matcap)}function x(h,g){let y=e.get(g).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function H2(n,e,t,i){let a={},r={};function s(y,S){let _=S.program;i.uniformBlockBinding(y,_,a[y.id])}function o(y,S){let _=a[y.id];_===void 0&&(m(y),_=l(y),a[y.id]=_,y.addEventListener("dispose",h));let M=S.program;i.updateUBOMapping(y,M);let C=e.render.frame;r[y.id]!==C&&(c(y),r[y.id]=C)}function l(y){let S=n.createBuffer(),_=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,M),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=a[y.id],_=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let C=0,v=_.length;C<v;C++){let A=_[C];if(Array.isArray(A))for(let B=0,P=A.length;B<P;B++)u(A[B],C,B,M);else u(A,C,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,S,_,M){if(p(y,S,_,M)===!0){let C=y.__offset,v=y.value;if(Array.isArray(v)){let A=0;for(let B=0;B<v.length;B++){let P=v[B],U=x(P,!0);d(P,y.__data,A),A+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,y.__data)}}function d(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function p(y,S,_,M){let C=y.value,v=S+"_"+_;if(Array.isArray(C)){M[v]===void 0&&(M[v]=[]);let A=M[v],B=!1;for(let P=0;P<C.length;P++)f(C[P],A,P)===!0&&(B=!0);return B}return f(C,M,v)}function f(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let M=S[_];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function m(y){let S=y.uniforms,_=0,M=16;for(let v=0,A=S.length;v<A;v++){let B=Array.isArray(S[v])?S[v]:[S[v]];for(let P=0,U=B.length;P<U;P++){let j=B[P],O=Array.isArray(j.value)?j.value:[j.value],w=Array.isArray(S[v])||Array.isArray(j.value),L=_;for(let I=0,X=O.length;I<X;I++){let G=O[I],W=x(G,w),Z=_%M,ne=Z%W.boundary,ue=Z+ne;_+=ne,ue!==0&&M-ue<W.storage&&(_+=M-ue),I===0&&(L=_),_+=W.storage}let z=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new z((_-L)/Float32Array.BYTES_PER_ELEMENT),j.__offset=L}}let C=_%M;return C>0&&(_+=M-C),y.__size=_,y.__cache={},this}function x(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function h(y){let S=y.target;S.removeEventListener("dispose",h),n.deleteBuffer(a[S.id]),delete a[S.id],delete r[S.id]}function g(){for(let y in a)n.deleteBuffer(a[y]);a={},r={}}return{bind:s,update:o,dispose:g}}var V2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ta=null;function W2(){return Ta===null&&(Ta=new Zu(V2,16,16,Ur,ca),Ta.name="DFG_LUT",Ta.minFilter=Ln,Ta.magFilter=Ln,Ta.wrapS=ki,Ta.wrapT=ki,Ta.generateMipmaps=!1,Ta.needsUpdate=!0),Ta}var uh=class{constructor(e={}){let{canvas:t=lv(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:f=pi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;let x=f,h=new Set([Rd,Cd,wd]),g=new Set([pi,oa,Lo,Ms,Ed,Td]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,C=null,v=[],A=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ea,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,j=null,O=null,w=null,L=null;this._outputColorSpace=Qn;let z=0,I=0,X=null,G=-1,W=null,Z=new $t,ne=new $t,ue=null,E=new dt(0),D=0,V=t.width,K=t.height,J=1,re=null,Ae=null,Ce=new $t(0,0,V,K),Le=new $t(0,0,V,K),Be=!1,me=new Tr,ve=new Ju,be=!1,De=!1,Re=new Tt,Q=new $,de=new $t,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function ke(){return X===null?J:1}let H=i;function rt(R,Y){return t.getContext(R,Y)}let $e,ht,Ie,Ht,Ze,Qe,T,b,F,ee,ae,pe,xe,q,ie,_e,k,he,oe,Me,Ee,Te,qe;try{let R={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),H===null){let Y="webgl2";if(H=rt(Y,R),H===null)throw rt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(R){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),nt("WebGLRenderer: "+R.message),R}function st(){$e=new tw(H),$e.init(),Ee=new F2(H,$e),ht=new WT(H,$e,e,Ee),Ie=new O2(H,$e),ht.reversedDepthBuffer&&p&&Ie.buffers.depth.setReversed(!0),O=H.createFramebuffer(),w=H.createFramebuffer(),L=H.createFramebuffer(),Ht=new aw(H),Ze=new b2,Qe=new U2(H,$e,Ie,Ze,ht,Ee,Ht),T=new ew(P),b=new sA(H),Te=new HT(H,b),F=new nw(H,b,Ht,Te),ee=new sw(H,F,b,Te,Ht),he=new rw(H,ht,Qe),ie=new qT(Ze),ae=new _2(P,T,$e,ht,Te,ie),pe=new G2(P,Ze),xe=new M2,q=new R2($e),k=new GT(P,T,Ie,ee,m,l),_e=new N2(P,ee,ht),qe=new H2(H,Ht,ht,Ie),oe=new VT(H,$e,Ht),Me=new iw(H,$e,Ht),Ht.programs=ae.programs,P.capabilities=ht,P.extensions=$e,P.properties=Ze,P.renderLists=xe,P.shadowMap=_e,P.state=Ie,P.info=Ht}x!==pi&&(B=new lw(x,t.width,t.height,o,a,r));let we=new bm(P,H);this.xr=we,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=$e.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=$e.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(V,K,!1))},this.getSize=function(R){return R.set(V,K)},this.setSize=function(R,Y,fe=!0){if(we.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,K=Y,t.width=Math.floor(R*J),t.height=Math.floor(Y*J),fe===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(V*J,K*J).floor()},this.setDrawingBufferSize=function(R,Y,fe){V=R,K=Y,J=fe,t.width=Math.floor(R*fe),t.height=Math.floor(Y*fe),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(x===pi){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(Ce)},this.setViewport=function(R,Y,fe,se){R.isVector4?Ce.set(R.x,R.y,R.z,R.w):Ce.set(R,Y,fe,se),Ie.viewport(Z.copy(Ce).multiplyScalar(ke()).round())},this.getScissor=function(R){return R.copy(Le)},this.setScissor=function(R,Y,fe,se){R.isVector4?Le.set(R.x,R.y,R.z,R.w):Le.set(R,Y,fe,se),Ie.scissor(ne.copy(Le).multiplyScalar(ke()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(R){Ie.setScissorTest(Be=R)},this.setOpaqueSort=function(R){re=R},this.setTransparentSort=function(R){Ae=R},this.getClearColor=function(R){return R.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,fe=!0){let se=0;if(R){let ce=!1;if(X!==null){let Oe=X.texture.format;ce=h.has(Oe)}if(ce){let Oe=X.texture.type,Ge=g.has(Oe),Ne=k.getClearColor(),ze=k.getClearAlpha(),Xe=Ne.r,ct=Ne.g,_t=Ne.b;Ge?(y[0]=Xe,y[1]=ct,y[2]=_t,y[3]=ze,H.clearBufferuiv(H.COLOR,0,y)):(S[0]=Xe,S[1]=ct,S[2]=_t,S[3]=ze,H.clearBufferiv(H.COLOR,0,S))}else se|=H.COLOR_BUFFER_BIT}Y&&(se|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(se|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&H.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),j=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),k.dispose(),xe.dispose(),q.dispose(),Qe.dispose(),Ze.dispose(),T.dispose(),ee.dispose(),F.dispose(),Te.dispose(),qe.dispose(),ae.dispose(),we.dispose(),we.removeEventListener("sessionstart",rn),we.removeEventListener("sessionend",kt),vn.stop()};function Ye(R){R.preventDefault(),im("WebGLRenderer: Context Lost."),U=!0}function lt(){im("WebGLRenderer: Context Restored."),U=!1;let R=Ht.autoReset,Y=_e.enabled,fe=_e.autoUpdate,se=_e.needsUpdate,ce=_e.type;st(),Ht.autoReset=R,_e.enabled=Y,_e.autoUpdate=fe,_e.needsUpdate=se,_e.type=ce}function Ue(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Mt(R){let Y=R.target;Y.removeEventListener("dispose",Mt),un(Y)}function un(R){Di(R),Ze.remove(R)}function Di(R){let Y=Ze.get(R).programs;Y!==void 0&&(Y.forEach(function(fe){ae.releaseProgram(fe)}),R.isShaderMaterial&&ae.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,fe,se,ce,Oe){Y===null&&(Y=Se);let Ge=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,Ne=lb(R,Y,fe,se,ce);Ie.setMaterial(se,Ge);let ze=fe.index,Xe=1;if(se.wireframe===!0){if(ze=F.getWireframeAttribute(fe),ze===void 0)return;Xe=2}let ct=fe.drawRange,_t=fe.attributes.position,He=ct.start*Xe,bt=(ct.start+ct.count)*Xe;Oe!==null&&(He=Math.max(He,Oe.start*Xe),bt=Math.min(bt,(Oe.start+Oe.count)*Xe)),ze!==null?(He=Math.max(He,0),bt=Math.min(bt,ze.count)):_t!=null&&(He=Math.max(He,0),bt=Math.min(bt,_t.count));let dn=bt-He;if(dn<0||dn===1/0)return;Te.setup(ce,se,Ne,fe,ze);let Gt,Bt=oe;if(ze!==null&&(Gt=b.get(ze),Bt=Me,Bt.setIndex(Gt)),ce.isMesh)se.wireframe===!0?(Ie.setLineWidth(se.wireframeLinewidth*ke()),Bt.setMode(H.LINES)):Bt.setMode(H.TRIANGLES);else if(ce.isLine){let zn=se.linewidth;zn===void 0&&(zn=1),Ie.setLineWidth(zn*ke()),ce.isLineSegments?Bt.setMode(H.LINES):ce.isLineLoop?Bt.setMode(H.LINE_LOOP):Bt.setMode(H.LINE_STRIP)}else ce.isPoints?Bt.setMode(H.POINTS):ce.isSprite&&Bt.setMode(H.TRIANGLES);if(ce.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Bt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let zn=ce._multiDrawStarts,Ve=ce._multiDrawCounts,Zn=ce._multiDrawCount,Rt=ze?b.get(ze).bytesPerElement:1,Qr=Ze.get(se).currentProgram.getUniforms();for(let kn=0;kn<Zn;kn++)Qr.setValue(H,"_gl_DrawID",kn),Bt.render(zn[kn]/Rt,Ve[kn])}else if(ce.isInstancedMesh)Bt.renderInstances(He,dn,ce.count);else if(fe.isInstancedBufferGeometry){let zn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ve=Math.min(fe.instanceCount,zn);Bt.renderInstances(He,dn,Ve)}else Bt.render(He,dn)};function et(R,Y,fe,se){j!==null&&R.isNodeMaterial&&j.setObject(se,R),be===!0&&ie.setState(R,fe,!1),R.transparent===!0&&R.side===Un&&R.forceSinglePass===!1?(R.side=ri,R.needsUpdate=!0,Kr(R,Y,se),R.side=Or,R.needsUpdate=!0,Kr(R,Y,se),R.side=Un):Kr(R,Y,se)}this.compile=function(R,Y,fe=null){fe===null&&(fe=R),j!==null&&j.renderStart(R,Y,fe),C=q.get(fe),C.init(Y),A.push(C),fe.traverseVisible(function(ce){ce.isLight&&ce.layers.test(Y.layers)&&(C.pushLight(ce),ce.castShadow&&C.pushShadow(ce))}),R!==fe&&R.traverseVisible(function(ce){ce.isLight&&ce.layers.test(Y.layers)&&(C.pushLight(ce),ce.castShadow&&C.pushShadow(ce))}),C.setupLights(),j!==null&&j.updateLights(C.state.lightsArray),De=this.localClippingEnabled,be=ie.init(this.clippingPlanes,De),be===!0&&ie.setGlobalState(this.clippingPlanes,Y),j!==null&&_e.render(C.state.shadowsArray,fe,Y);let se=new Set;return R.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Oe=ce.material;if(Oe)if(Array.isArray(Oe))for(let Ge=0;Ge<Oe.length;Ge++){let Ne=Oe[Ge];et(Ne,fe,Y,ce),se.add(Ne)}else et(Oe,fe,Y,ce),se.add(Oe)}),C=A.pop(),j!==null&&j.renderEnd(),se},this.compileAsync=function(R,Y,fe=null){let se=this.compile(R,Y,fe);return new Promise(ce=>{function Oe(){if(se.forEach(function(Ge){let ze=Ze.get(Ge).currentProgram;(ze===void 0||ze.isReady())&&se.delete(Ge)}),se.size===0){ce(R);return}setTimeout(Oe,10)}$e.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Ft=null;function Vt(R){Ft&&Ft(R)}function rn(){vn.stop()}function kt(){vn.start()}let vn=new Vv;vn.setAnimationLoop(Vt),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(R){Ft=R,we.setAnimationLoop(R),R===null?vn.stop():vn.start()},we.addEventListener("sessionstart",rn),we.addEventListener("sessionend",kt),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;j!==null&&j.renderStart(R,Y);let fe=we.enabled===!0&&we.isPresenting===!0,se=B!==null&&(X===null||fe)&&B.begin(P,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(Y),Y=we.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,Y,X),C=q.get(R,A.length),C.init(Y),C.state.textureUnits=Qe.getTextureUnits(),A.push(C),Re.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ve.setFromArrayCamera(Y):me.setFromProjectionMatrix(Re,Gi,Y.reversedDepth),De=this.localClippingEnabled,be=ie.init(this.clippingPlanes,De),M=xe.get(R,v.length),M.init(),v.push(M),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let Ge=P.xr.getDepthSensingMesh();Ge!==null&&Oa(Ge,Y,-1/0,P.sortObjects)}Oa(R,Y,0,P.sortObjects),M.finish(),j!==null&&j.updateLights(C.state.lightsArray),P.sortObjects===!0&&M.sort(re,Ae),ye=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,ye&&k.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),be===!0&&ie.beginShadows();let ce=C.state.shadowsArray;if(_e.render(ce,R,Y),be===!0&&ie.endShadows(),(se&&B.hasRenderPass())===!1){let Ge=M.opaque,Ne=M.transmissive;if(C.setupLights(),Y.isArrayCamera){let ze=Y.cameras;if(Ne.length>0)for(let Xe=0,ct=ze.length;Xe<ct;Xe++){let _t=ze[Xe];Ns(Ge,Ne,R,_t)}ye&&k.render(R);for(let Xe=0,ct=ze.length;Xe<ct;Xe++){let _t=ze[Xe];Zr(M,R,_t,_t.viewport)}}else Ne.length>0&&Ns(Ge,Ne,R,Y),ye&&k.render(R),Zr(M,R,Y)}X!==null&&I===0&&(Qe.updateMultisampleRenderTarget(X),Qe.updateRenderTargetMipmap(X)),se&&B.end(P),R.isScene===!0&&R.onAfterRender(P,R,Y),Te.resetDefaultState(),G=-1,W=null,A.pop(),A.length>0?(C=A[A.length-1],Qe.setTextureUnits(C.state.textureUnits),be===!0&&ie.setGlobalState(P.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,j!==null&&j.renderEnd()};function Oa(R,Y,fe,se){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)C.pushLight(R),R.castShadow&&C.pushShadow(R);else if(R.isSprite){let Ge=Y.isArrayCamera?ve:me;if(!R.frustumCulled||R.intersectsFrustum(Ge)){se&&de.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Re);let Ne=ee.update(R),ze=R.material;ze.visible&&M.push(R,Ne,ze,fe,de.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){let Ge=Y.isArrayCamera?ve:me;if(!R.frustumCulled||R.intersectsFrustum(Ge)){let Ne=ee.update(R),ze=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),de.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),de.copy(Ne.boundingSphere.center)),de.applyMatrix4(R.matrixWorld).applyMatrix4(Re)),Array.isArray(ze)){let Xe=Ne.groups;for(let ct=0,_t=Xe.length;ct<_t;ct++){let He=Xe[ct],bt=ze[He.materialIndex];bt&&bt.visible&&M.push(R,Ne,bt,fe,de.z,He,Y)}}else ze.visible&&M.push(R,Ne,ze,fe,de.z,null,Y)}}}let Oe=R.children;for(let Ge=0,Ne=Oe.length;Ge<Ne;Ge++)Oa(Oe[Ge],Y,fe,se)}function Zr(R,Y,fe,se){let{opaque:ce,transmissive:Oe,transparent:Ge}=R;C.setupLightsView(fe),be===!0&&ie.setGlobalState(P.clippingPlanes,fe),se&&Ie.viewport(Z.copy(se)),ce.length>0&&Kt(ce,Y,fe),Oe.length>0&&Kt(Oe,Y,fe),Ge.length>0&&Kt(Ge,Y,fe),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Ns(R,Y,fe,se){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[se.id]===void 0){let He=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[se.id]=new Si(1,1,{generateMipmaps:!0,type:He?ca:pi,minFilter:sa,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Oe=C.state.transmissionRenderTarget[se.id],Ge=se.viewport||Z;Oe.setSize(Ge.z*P.transmissionResolutionScale,Ge.w*P.transmissionResolutionScale);let Ne=P.getRenderTarget(),ze=P.getActiveCubeFace(),Xe=P.getActiveMipmapLevel();P.setRenderTarget(Oe),P.getClearColor(E),D=P.getClearAlpha(),D<1&&P.setClearColor(16777215,.5),P.clear(),ye&&k.render(fe);let ct=P.toneMapping;P.toneMapping=Ea;let _t=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),C.setupLightsView(se),be===!0&&ie.setGlobalState(P.clippingPlanes,se),Kt(R,fe,se),Qe.updateMultisampleRenderTarget(Oe),Qe.updateRenderTargetMipmap(Oe),$e.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let bt=0,dn=Y.length;bt<dn;bt++){let Gt=Y[bt],{object:Bt,geometry:zn,material:Ve,group:Zn}=Gt;if(Ve.side===Un&&Bt.layers.test(se.layers)){let Rt=Ve.side;Ve.side=ri,Ve.needsUpdate=!0,Jr(Bt,fe,se,zn,Ve,Zn),Ve.side=Rt,Ve.needsUpdate=!0,He=!0}}He===!0&&(Qe.updateMultisampleRenderTarget(Oe),Qe.updateRenderTargetMipmap(Oe))}P.setRenderTarget(Ne,ze,Xe),P.setClearColor(E,D),_t!==void 0&&(se.viewport=_t),P.toneMapping=ct}function Kt(R,Y,fe){let se=Y.isScene===!0?Y.overrideMaterial:null;for(let ce=0,Oe=R.length;ce<Oe;ce++){let Ge=R[ce],{object:Ne,geometry:ze,group:Xe}=Ge,ct=Ge.material;ct.allowOverride===!0&&se!==null&&(ct=se),Ne.layers.test(fe.layers)&&Jr(Ne,Y,fe,ze,ct,Xe)}}function Jr(R,Y,fe,se,ce,Oe){j!==null&&ce.isNodeMaterial&&j.setObject(R,ce),R.onBeforeRender(P,Y,fe,se,ce,Oe),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ce.onBeforeRender(P,Y,fe,se,R,Oe),ce.transparent===!0&&ce.side===Un&&ce.forceSinglePass===!1?(ce.side=ri,ce.needsUpdate=!0,P.renderBufferDirect(fe,Y,se,ce,R,Oe),ce.side=Or,ce.needsUpdate=!0,P.renderBufferDirect(fe,Y,se,ce,R,Oe),ce.side=Un):P.renderBufferDirect(fe,Y,se,ce,R,Oe),R.onAfterRender(P,Y,fe,se,ce,Oe)}function Nc(R){let Y=0;for(let fe of R)fe.texture!==null&&Y++;return Y}function Kr(R,Y,fe){Y.isScene!==!0&&(Y=Se);let se=Ze.get(R),ce=C.state.lights,Oe=C.state.shadowsArray,Ge=ce.state.version,Ne=ae.getParameters(R,ce.state,Oe,Y,fe,C.state.lightProbeGridArray),ze=ae.getProgramCacheKey(Ne),Xe=se.programs;se.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,se.fog=Y.fog;let ct=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;se.envMap=T.get(R.envMap||se.environment,ct),se.envMapRotation=se.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",Mt),Xe=new Map,se.programs=Xe,se.programVariants=new Map);let _t=Xe.get(ze);if(_t!==void 0){if(se.currentProgram===_t&&se.lightsStateVersion===Ge)return K0(R,Ne),_t}else Ne.uniforms=ae.getUniforms(R),j!==null&&R.isNodeMaterial&&j.build(R,fe,Ne),R.onBeforeCompile(Ne,P),_t=ae.acquireProgram(Ne,ze),Xe.set(ze,_t),se.uniforms=Ne.uniforms;let He=se.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=ie.uniform),K0(R,Ne),se.needsLights=ub(R),se.lightsStateVersion=Ge,se.needsLights&&(He.ambientLightColor.value=ce.state.ambient,He.lightProbe.value=ce.state.probe,He.sunLights.value=ce.state.sun,He.sunLightShadows.value=ce.state.sunShadow,He.directionalLights.value=ce.state.directional,He.directionalLightShadows.value=ce.state.directionalShadow,He.spotLights.value=ce.state.spot,He.spotLightShadows.value=ce.state.spotShadow,He.rectAreaLights.value=ce.state.rectArea,He.ltc_1.value=ce.state.rectAreaLTC1,He.ltc_2.value=ce.state.rectAreaLTC2,He.pointLights.value=ce.state.point,He.pointLightShadows.value=ce.state.pointShadow,He.hemisphereLights.value=ce.state.hemi,He.sunShadowMatrix.value=ce.state.sunShadowMatrix,He.sunShadowCascade.value=ce.state.sunShadowCascade,He.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,He.spotLightMatrix.value=ce.state.spotLightMatrix,He.spotLightMap.value=ce.state.spotLightMap,He.pointShadowMatrix.value=ce.state.pointShadowMatrix),se.numLightProbeGrids=Nc(C.state.lightProbeGridArray),se.currentProgram=_t,se.uniformsList=null,_t}function ob(R,Y,fe,se,ce){let Oe=Ze.get(R),Ge=Oe.currentProgram.id+","+se+","+ce,Ne=Oe.programVariants.get(Ge);return Ne===void 0?(Ne=Kr(R,Y,fe),Oe.programVariants.set(Ge,Ne)):(Oe.currentProgram=Ne,Oe.uniformsList=null,Oe.outputColorSpace=se,Oe.toneMapping=ce),Ne}function J0(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=No.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function K0(R,Y){let fe=Ze.get(R);fe.outputColorSpace=Y.outputColorSpace,fe.batching=Y.batching,fe.batchingColor=Y.batchingColor,fe.instancing=Y.instancing,fe.instancingColor=Y.instancingColor,fe.instancingMorph=Y.instancingMorph,fe.skinning=Y.skinning,fe.morphTargets=Y.morphTargets,fe.morphNormals=Y.morphNormals,fe.morphColors=Y.morphColors,fe.morphTargetsCount=Y.morphTargetsCount,fe.numClippingPlanes=Y.numClippingPlanes,fe.numIntersection=Y.numClipIntersection,fe.vertexAlphas=Y.vertexAlphas,fe.vertexTangents=Y.vertexTangents,fe.toneMapping=Y.toneMapping}function lb(R,Y,fe,se,ce){Y.isScene!==!0&&(Y=Se),Qe.resetTextureUnits();let Oe=Y.fog,Ge=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?Y.environment:null,Ne=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:St.workingColorSpace,ze=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,Xe=T.get(se.envMap||Ge,ze),ct=se.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,_t=!!fe.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),He=!!fe.morphAttributes.position,bt=!!fe.morphAttributes.normal,dn=!!fe.morphAttributes.color,Gt=Ea;se.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Gt=P.toneMapping);let Bt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,zn=Bt!==void 0?Bt.length:0,Ve=Ze.get(se),Zn=C.state.lights;if(be===!0&&(De===!0||R!==W)){let Qt=R===W&&se.id===G;ie.setState(se,R,Qt)}let Rt=!1,Qr=!1;se.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Zn.state.version||ce.isBatchedMesh&&Ve.batching===!1||!ce.isBatchedMesh&&Ve.batching===!0||ce.isBatchedMesh&&Ve.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&Ve.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&Ve.instancing===!1||!ce.isInstancedMesh&&Ve.instancing===!0||ce.isSkinnedMesh&&Ve.skinning===!1||!ce.isSkinnedMesh&&Ve.skinning===!0||ce.isInstancedMesh&&Ve.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Ve.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Ve.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Ve.instancingMorph===!1&&ce.morphTexture!==null||Ve.envMap!==Xe||se.fog===!0&&Ve.fog!==Oe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ie.numPlanes||Ve.numIntersection!==ie.numIntersection)||Ve.vertexAlphas!==ct||Ve.vertexTangents!==_t||Ve.morphTargets!==He||Ve.morphNormals!==bt||Ve.morphColors!==dn||Ve.morphTargetsCount!==zn||Ve.numLightProbeGrids!==Nc(C.state.lightProbeGridArray)?Rt=!0:(Ve.outputColorSpace!==Ne||Ve.toneMapping!==Gt)&&(Qr=!0):(Rt=!0,Ve.__version=se.version);let kn=Ve.currentProgram;(Rt===!0||Qr===!0)&&(kn=Qr===!0?ob(se,Y,ce,Ne,Gt):Kr(se,Y,ce),j&&se.isNodeMaterial&&j.onUpdateProgram(se,kn,Ve));let Oc=!1,cr=!1,es=!1,Et=kn.getUniforms(),In=Ve.uniforms;if(Ie.useProgram(kn.program)&&(Oc=!0,cr=!0,es=!0),se.id!==G&&(G=se.id,cr=!0),Oc||W!==R){Ie.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Et.setValue(H,"projectionMatrix",R.projectionMatrix),Et.setValue(H,"viewMatrix",R.matrixWorldInverse);let Tn=Et.map.cameraPosition;Tn!==void 0&&Tn.setValue(H,Q.setFromMatrixPosition(R.matrixWorld)),ht.logarithmicDepthBuffer&&Et.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Et.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,cr=!0,es=!0)}if(Ve.needsLights&&(Zn.state.sunShadowMap.length>0&&Et.setValue(H,"sunShadowMap",Zn.state.sunShadowMap,Qe),Zn.state.directionalShadowMap.length>0&&Et.setValue(H,"directionalShadowMap",Zn.state.directionalShadowMap,Qe),Zn.state.spotShadowMap.length>0&&Et.setValue(H,"spotShadowMap",Zn.state.spotShadowMap,Qe),Zn.state.pointShadowMap.length>0&&Et.setValue(H,"pointShadowMap",Zn.state.pointShadowMap,Qe)),ce.isSkinnedMesh){Et.setOptional(H,ce,"bindMatrix"),Et.setOptional(H,ce,"bindMatrixInverse");let Qt=ce.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Et.setValue(H,"boneTexture",Qt.boneTexture,Qe))}ce.isBatchedMesh&&(Et.setOptional(H,ce,"batchingTexture"),Et.setValue(H,"batchingTexture",ce._matricesTexture,Qe),Et.setOptional(H,ce,"batchingIdTexture"),Et.setValue(H,"batchingIdTexture",ce._indirectTexture,Qe),Et.setOptional(H,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Et.setValue(H,"batchingColorTexture",ce._colorsTexture,Qe));let $i=fe.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&he.update(ce,fe,kn),(cr||Ve.receiveShadow!==ce.receiveShadow)&&(Ve.receiveShadow=ce.receiveShadow,Et.setValue(H,"receiveShadow",ce.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&Y.environment!==null&&(In.envMapIntensity.value=Y.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=W2()),cr){if(Et.setValue(H,"toneMappingExposure",P.toneMappingExposure),Ve.needsLights&&cb(In,es),Oe&&se.fog===!0&&pe.refreshFogUniforms(In,Oe),pe.refreshMaterialUniforms(In,se,J,K,C.state.transmissionRenderTarget[R.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Qt=_,Tn=0;for(let Ua of C.state.lightProbeGridArray)Ua.texture!==null&&(Qt.textures[Tn]=Ua.texture,Qt.min[Tn]=Ua.boundingBox.min,Qt.max[Tn]=Ua.boundingBox.max,Qt.resolution[Tn]=Ua.resolution,Tn++);for(let Ua in Qt)Qt[Ua].length=Tn;In.probesSH.value=Qt.textures,In.probesMin.value=Qt.min,In.probesMax.value=Qt.max,In.probesResolution.value=Qt.resolution}No.upload(H,J0(Ve),In,Qe)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(No.upload(H,J0(Ve),In,Qe),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Et.setValue(H,"center",ce.center),Et.setValue(H,"modelViewMatrix",ce.modelViewMatrix),Et.setValue(H,"normalMatrix",ce.normalMatrix),Et.setValue(H,"modelMatrix",ce.matrixWorld),se.uniformsGroups!==void 0){let Qt=se.uniformsGroups;for(let Tn=0,Ua=Qt.length;Tn<Ua;Tn++){let eg=Qt[Tn];qe.update(eg,kn),qe.bind(eg,kn)}}return kn}function cb(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function ub(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,Y,fe){let se=Ze.get(R);se.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ze.get(R.texture).__webglTexture=Y,Ze.get(R.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:fe,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let fe=Ze.get(R);fe.__webglFramebuffer=Y,fe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,fe=0){X=R,z=Y,I=fe;let se=null,ce=!1,Oe=!1;if(R){let Ne=Ze.get(R);if(Ne.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(H.FRAMEBUFFER,Ne.__webglFramebuffer),Z.copy(R.viewport),ne.copy(R.scissor),ue=R.scissorTest,Ie.viewport(Z),Ie.scissor(ne),Ie.setScissorTest(ue),G=-1;return}else if(Ne.__webglFramebuffer===void 0)Qe.setupRenderTarget(R);else if(Ne.__hasExternalTextures)Qe.rebindTextures(R,Ze.get(R.texture).__webglTexture,Ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ct=R.depthTexture;if(Ne.__boundDepthTexture!==ct){if(ct!==null&&Ze.has(ct)&&(R.width!==ct.image.width||R.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(R)}}let ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Oe=!0);let Xe=Ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[Y])?se=Xe[Y][fe]:se=Xe[Y],ce=!0):R.samples>0&&Qe.useMultisampledRTT(R)===!1?se=Ze.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?se=Xe[fe]:se=Xe,Z.copy(R.viewport),ne.copy(R.scissor),ue=R.scissorTest}else Z.copy(Ce).multiplyScalar(J).floor(),ne.copy(Le).multiplyScalar(J).floor(),ue=Be;if(fe!==0&&(se=O),Ie.bindFramebuffer(H.FRAMEBUFFER,se)&&Ie.drawBuffers(R,se),Ie.viewport(Z),Ie.scissor(ne),Ie.setScissorTest(ue),ce){let Ne=Ze.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ne.__webglTexture,fe)}else if(Oe){let Ne=Y;for(let ze=0;ze<R.textures.length;ze++){let Xe=Ze.get(R.textures[ze]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ze,Xe.__webglTexture,fe,Ne)}}else if(R!==null&&fe!==0){let Ne=Ze.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ne.__webglTexture,fe)}G=-1};function Q0(R){let Y=Ze.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=ht.textureFormatReadable(R.format),Y.__typeReadable=ht.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,fe,se,ce,Oe,Ge,Ne=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(ze=ze[Ge],Array.isArray(ze)&&(ze=ze[0])),ze){Ie.bindFramebuffer(H.FRAMEBUFFER,ze);try{let Xe=R.textures[Ne],ct=Xe.format,_t=Xe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let He=Q0(Xe);if(He.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-se&&fe>=0&&fe<=R.height-ce&&H.readPixels(Y,fe,se,ce,Ee.convert(ct),Ee.convert(_t),Oe)}finally{let Xe=X!==null?Ze.get(X).__webglFramebuffer:null;Ie.bindFramebuffer(H.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,Y,fe,se,ce,Oe,Ge,Ne=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(ze=ze[Ge],Array.isArray(ze)&&(ze=ze[0])),ze)if(Y>=0&&Y<=R.width-se&&fe>=0&&fe<=R.height-ce){Ie.bindFramebuffer(H.FRAMEBUFFER,ze);let Xe=R.textures[Ne],ct=Xe.format,_t=Xe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let He=Q0(Xe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.bufferData(H.PIXEL_PACK_BUFFER,Oe.byteLength,H.STREAM_READ),H.readPixels(Y,fe,se,ce,Ee.convert(ct),Ee.convert(_t),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let dn=X!==null?Ze.get(X).__webglFramebuffer:null;Ie.bindFramebuffer(H.FRAMEBUFFER,dn);let Gt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await uv(H,Gt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Oe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(bt),H.deleteSync(Gt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,fe=0){let se=Math.pow(2,-fe),ce=Math.floor(R.image.width*se),Oe=Math.floor(R.image.height*se),Ge=Y!==null?Y.x:0,Ne=Y!==null?Y.y:0;Qe.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,fe,0,0,Ge,Ne,ce,Oe),Ie.unbindTexture()},this.copyTextureToTexture=function(R,Y,fe=null,se=null,ce=0,Oe=0){let Ge,Ne,ze,Xe,ct,_t,He,bt,dn,Gt=R.isCompressedTexture?R.mipmaps[Oe]:R.image;if(fe!==null)Ge=fe.max.x-fe.min.x,Ne=fe.max.y-fe.min.y,ze=fe.isBox3?fe.max.z-fe.min.z:1,Xe=fe.min.x,ct=fe.min.y,_t=fe.isBox3?fe.min.z:0;else{let Et=Math.pow(2,-ce);Ge=Math.floor(Gt.width*Et),Ne=Math.floor(Gt.height*Et),R.isDataArrayTexture?ze=Gt.depth:R.isData3DTexture?ze=Math.floor(Gt.depth*Et):ze=1,Xe=0,ct=0,_t=0}se!==null?(He=se.x,bt=se.y,dn=se.z):(He=0,bt=0,dn=0);let Bt=Ee.convert(Y.format),zn=Ee.convert(Y.type),Ve;Y.isData3DTexture?(Qe.setTexture3D(Y,0),Ve=H.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Qe.setTexture2DArray(Y,0),Ve=H.TEXTURE_2D_ARRAY):(Qe.setTexture2D(Y,0),Ve=H.TEXTURE_2D),Ie.activeTexture(H.TEXTURE0),Ie.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ie.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ie.pixelStorei(H.UNPACK_ALIGNMENT,Y.unpackAlignment);let Zn=Ie.getParameter(H.UNPACK_ROW_LENGTH),Rt=Ie.getParameter(H.UNPACK_IMAGE_HEIGHT),Qr=Ie.getParameter(H.UNPACK_SKIP_PIXELS),kn=Ie.getParameter(H.UNPACK_SKIP_ROWS),Oc=Ie.getParameter(H.UNPACK_SKIP_IMAGES);Ie.pixelStorei(H.UNPACK_ROW_LENGTH,Gt.width),Ie.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Gt.height),Ie.pixelStorei(H.UNPACK_SKIP_PIXELS,Xe),Ie.pixelStorei(H.UNPACK_SKIP_ROWS,ct),Ie.pixelStorei(H.UNPACK_SKIP_IMAGES,_t);let cr=R.isDataArrayTexture||R.isData3DTexture,es=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let Et=Ze.get(R),In=Ze.get(Y),$i=Ze.get(Et.__renderTarget),Qt=Ze.get(In.__renderTarget);Ie.bindFramebuffer(H.READ_FRAMEBUFFER,$i.__webglFramebuffer),Ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Tn=0;Tn<ze;Tn++)cr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ze.get(R).__webglTexture,ce,_t+Tn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ze.get(Y).__webglTexture,Oe,dn+Tn)),H.blitFramebuffer(Xe,ct,Xe+Ge,ct+Ne,He,bt,He+Ge,bt+Ne,H.DEPTH_BUFFER_BIT,H.NEAREST);Ie.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ce!==0||R.isRenderTargetTexture||Ze.has(R)){let Et=Ze.get(R),In=Ze.get(Y);Ie.bindFramebuffer(H.READ_FRAMEBUFFER,w),Ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,L);for(let $i=0;$i<ze;$i++)cr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Et.__webglTexture,ce,_t+$i):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Et.__webglTexture,ce),es?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,In.__webglTexture,Oe,dn+$i):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,In.__webglTexture,Oe),ce!==0?H.blitFramebuffer(Xe,ct,Xe+Ge,ct+Ne,He,bt,He+Ge,bt+Ne,H.COLOR_BUFFER_BIT,H.NEAREST):es?H.copyTexSubImage3D(Ve,Oe,He,bt,dn+$i,Xe,ct,Ge,Ne):H.copyTexSubImage2D(Ve,Oe,He,bt,Xe,ct,Ge,Ne);Ie.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else es?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ve,Oe,He,bt,dn,Ge,Ne,ze,Bt,zn,Gt.data):Y.isCompressedArrayTexture?H.compressedTexSubImage3D(Ve,Oe,He,bt,dn,Ge,Ne,ze,Bt,Gt.data):H.texSubImage3D(Ve,Oe,He,bt,dn,Ge,Ne,ze,Bt,zn,Gt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Oe,He,bt,Ge,Ne,Bt,zn,Gt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Oe,He,bt,Gt.width,Gt.height,Bt,Gt.data):H.texSubImage2D(H.TEXTURE_2D,Oe,He,bt,Ge,Ne,Bt,zn,Gt);Ie.pixelStorei(H.UNPACK_ROW_LENGTH,Zn),Ie.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Rt),Ie.pixelStorei(H.UNPACK_SKIP_PIXELS,Qr),Ie.pixelStorei(H.UNPACK_SKIP_ROWS,kn),Ie.pixelStorei(H.UNPACK_SKIP_IMAGES,Oc),Oe===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&H.generateMipmap(Ve),Ie.unbindTexture()},this.initRenderTarget=function(R){Ze.get(R).__webglFramebuffer===void 0&&Qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Qe.setTextureCube(R,0):R.isData3DTexture?Qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Qe.setTexture2DArray(R,0):Qe.setTexture2D(R,0),Ie.unbindTexture()},this.resetState=function(){z=0,I=0,X=null,Ie.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var t1={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Fr=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new wm(e)}),this.register(function(e){return new Cm(e)}),this.register(function(e){return new Dm(e)}),this.register(function(e){return new Lm(e)}),this.register(function(e){return new Nm(e)}),this.register(function(e){return new Om(e)}),this.register(function(e){return new Rm(e)}),this.register(function(e){return new Im(e)}),this.register(function(e){return new Pm(e)}),this.register(function(e){return new Um(e)}),this.register(function(e){return new Fm(e)}),this.register(function(e){return new Bm(e)}),this.register(function(e){return new zm(e)}),this.register(function(e){return new km(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,a){let r=new Tm,s=[];for(let o=0,l=this.pluginCallbacks.length;o<l;o++)s.push(this.pluginCallbacks[o](r));r.setPlugins(s),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,a).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(a,r){i.parse(e,a,r,t)})}},vt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Mm="KHR_mesh_quantization",Ti={};Ti[gn]=vt.NEAREST;Ti[Md]=vt.NEAREST_MIPMAP_NEAREST;Ti[Ss]=vt.NEAREST_MIPMAP_LINEAR;Ti[Ln]=vt.LINEAR;Ti[Do]=vt.LINEAR_MIPMAP_NEAREST;Ti[sa]=vt.LINEAR_MIPMAP_LINEAR;Ti[ki]=vt.CLAMP_TO_EDGE;Ti[fo]=vt.REPEAT;Ti[po]=vt.MIRRORED_REPEAT;var n1={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},q2=new dt,i1=12,X2=1179937895,j2=2,a1=8,Y2=1313821514,$2=5130562;function er(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function Z2(n){return new TextEncoder().encode(n).buffer}function J2(n){return er(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function K2(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let a=e;a<e+t;a++)for(let r=0;r<n.itemSize;r++){let s;n.itemSize>4?s=n.array[a*n.itemSize+r]:(r===0?s=n.getX(a):r===1?s=n.getY(a):r===2?s=n.getZ(a):r===3&&(s=n.getW(a)),n.normalized===!0&&(s=Es.normalize(s,n.array))),i.min[r]=Math.min(i.min[r],s),i.max[r]=Math.max(i.max[r],s)}return i}function r1(n){return Math.ceil(n/4)*4}function Am(n,e=0){let t=r1(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let a=n.byteLength;a<t;a++)i[a]=e;return i.buffer}return n}function Em(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Q2(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var Tm=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r187"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let a=this,r=a.buffers,s=a.json;i=a.options;let o=a.extensionsUsed,l=a.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(o),d=Object.keys(l);if(u.length>0&&(s.extensionsUsed=u),d.length>0&&(s.extensionsRequired=d),s.buffers&&s.buffers.length>0&&(s.buffers[0].byteLength=c.size),i.copyright&&(s.asset.copyright=i.copyright),i.binary===!0){let p=new FileReader;p.readAsArrayBuffer(c),p.onloadend=function(){let f=Am(p.result),m=new DataView(new ArrayBuffer(a1));m.setUint32(0,f.byteLength,!0),m.setUint32(4,$2,!0);let x=Am(Z2(JSON.stringify(s)),32),h=new DataView(new ArrayBuffer(a1));h.setUint32(0,x.byteLength,!0),h.setUint32(4,Y2,!0);let g=new ArrayBuffer(i1),y=new DataView(g);y.setUint32(0,X2,!0),y.setUint32(4,j2,!0);let S=i1+h.byteLength+x.byteLength+m.byteLength+f.byteLength;y.setUint32(8,S,!0);let _=new Blob([g,h,x,m,f],{type:"application/octet-stream"}),M=new FileReader;M.readAsArrayBuffer(_),M.onloadend=function(){t(M.result)}}}else if(s.buffers&&s.buffers.length>0){let p=new FileReader;p.readAsDataURL(c),p.onloadend=function(){let f=p.result;s.buffers[0].uri=f,t(s)}}else t(s)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,a=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let s in r.gltfExtensions)t.extensions[s]=r.gltfExtensions[s],a[s]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let a=new Map;a.set(!0,this.uid++),a.set(!1,this.uid++),this.uids.set(e,a)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new $;for(let a=0,r=e.count;a<r;a++)if(Math.abs(i.fromBufferAttribute(e,a).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),a=new $;for(let r=0,s=i.count;r<s;r++)a.fromBufferAttribute(i,r),a.x===0&&a.y===0&&a.z===0?a.setX(1):a.normalize(),i.setXYZ(r,a.x,a.y,a.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,a={};(t.offset.x!==0||t.offset.y!==0)&&(a.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(a.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(a.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=a,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(f){return f.colorSpace===Qn?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Cr&&(e=await this.decompressTextureAsync(e)),t instanceof Cr&&(t=await this.decompressTextureAsync(t));let a=e?e.image:null,r=t?t.image:null,s=Math.max(a?a.width:0,r?r.width:0),o=Math.max(a?a.height:0,r?r.height:0),l=Em();l.width=s,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,s,o);let u=c.getImageData(0,0,s,o);if(a){c.drawImage(a,0,0,s,o);let f=i(e),m=c.getImageData(0,0,s,o).data;for(let x=2;x<m.length;x+=4)u.data[x]=f(m[x]/256)*256}if(r){c.drawImage(r,0,0,s,o);let f=i(t),m=c.getImageData(0,0,s,o).data;for(let x=1;x<m.length;x+=4)u.data[x]=f(m[x]/256)*256}c.putImageData(u,0,0);let p=(e||t).clone();return p.source=new Ya(l),p.colorSpace=ua,p.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),p}async buildNormalMapTextureAsync(e,t,i){e instanceof Cr&&(e=await this.decompressTextureAsync(e));let a=e.image,r=Em();r.width=a.width,r.height=a.height;let s=r.getContext("2d",{willReadFrequently:!0});s.drawImage(a,0,0,r.width,r.height);let o=s.getImageData(0,0,r.width,r.height),l=o.data;for(let u=0;u<l.length;u+=4)t&&(l[u+0]=255-l[u+0]),i&&(l[u+1]=255-l[u+1]);s.putImageData(o,0,0);let c=e.clone();return c.source=new Ya(r),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,a,r){let s=this.json;s.bufferViews||(s.bufferViews=[]);let o;switch(t){case vt.BYTE:case vt.UNSIGNED_BYTE:o=1;break;case vt.SHORT:case vt.UNSIGNED_SHORT:o=2;break;default:o=4}let l=e.itemSize*o;r===vt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=r1(a*l),u=new DataView(new ArrayBuffer(c)),d=0;for(let m=i;m<i+a;m++){for(let x=0;x<e.itemSize;x++){let h;e.itemSize>4?h=e.array[m*e.itemSize+x]:(x===0?h=e.getX(m):x===1?h=e.getY(m):x===2?h=e.getZ(m):x===3&&(h=e.getW(m)),e.normalized===!0&&(h=Es.normalize(h,e.array))),t===vt.FLOAT?u.setFloat32(d,h,!0):t===vt.INT?u.setInt32(d,h,!0):t===vt.UNSIGNED_INT?u.setUint32(d,h,!0):t===vt.SHORT?u.setInt16(d,h,!0):t===vt.UNSIGNED_SHORT?u.setUint16(d,h,!0):t===vt.BYTE?u.setInt8(d,h):t===vt.UNSIGNED_BYTE&&u.setUint8(d,h),d+=o}d%l!==0&&(d+=l-d%l)}let p={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(p.target=r),r===vt.ARRAY_BUFFER&&(p.byteStride=l),this.byteOffset+=c,s.bufferViews.push(p),{id:s.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(a){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let s=Am(r.result),o={buffer:t.processBuffer(s),byteOffset:t.byteOffset,byteLength:s.byteLength};t.byteOffset+=s.byteLength,a(i.bufferViews.push(o)-1)}})}processAccessor(e,t,i,a){let r=this.json,s={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=vt.FLOAT;else if(e.array.constructor===Int32Array)o=vt.INT;else if(e.array.constructor===Uint32Array)o=vt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=vt.SHORT;else if(e.array.constructor===Uint16Array)o=vt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=vt.BYTE;else if(e.array.constructor===Uint8Array)o=vt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(a===void 0||a===1/0)&&(a=e.count),a===0)return null;let l=K2(e,i,a),c;t!==void 0&&(c=e===t.index?vt.ELEMENT_ARRAY_BUFFER:vt.ARRAY_BUFFER);let u=this.processBufferView(e,o,i,a,c),d={bufferView:u.id,byteOffset:u.byteOffset,componentType:o,count:a,max:l.max,min:l.min,type:s[e.itemSize]};return e.normalized===!0&&(d.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(d)-1}processImage(e,t,i,a="image/png"){if(e!==null){let r=this,s=r.cache,o=r.json,l=r.options,c=r.pending;s.images.has(e)||s.images.set(e,{});let u=s.images.get(e),d=a+":flipY/"+i.toString();if(u[d]!==void 0)return u[d];o.images||(o.images=[]);let p={mimeType:a},f=Em();f.width=Math.min(e.width,l.maxTextureSize),f.height=Math.min(e.height,l.maxTextureSize);let m=f.getContext("2d",{willReadFrequently:!0});if(i===!0&&(m.translate(0,f.height),m.scale(1,-1)),e.data!==void 0){t!==Ei&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let h=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<h.length;g+=4)h[g+0]=e.data[g+0],h[g+1]=e.data[g+1],h[g+2]=e.data[g+2],h[g+3]=e.data[g+3];m.putImageData(new ImageData(h,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,f.width,f.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(Q2(f,a).then(h=>r.processBufferViewImage(h)).then(h=>{p.bufferView=h})):p.uri=vo.getDataURL(f,a);let x=o.images.push(p)-1;return u[d]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:Ti[e.magFilter],minFilter:Ti[e.minFilter],wrapS:Ti[e.wrapS],wrapT:Ti[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,a=this.cache,r=this.json;if(a.textures.has(e))return a.textures.get(e);r.textures||(r.textures=[]),e instanceof Cr&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let s=e.userData.mimeType,o=this.processImage(e.image,e.format,e.flipY,s),l={sampler:this.processSampler(e)};s==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:o},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=o,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(u){u.writeTexture&&await u.writeTexture(e,l)});let c=r.textures.push(l)-1;return a.textures.set(e,c),c}async processMaterialAsync(e,t){let i=this.cache,a=this.json,r=t!==void 0&&t.hasAttribute("tangent"),s=e.normalMap?e.uuid+":"+r:e.uuid;if(i.materials.has(s))return i.materials.get(s);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;a.materials||(a.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(er(l,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let u=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),d={index:await this.processTextureAsync(u),texCoord:u.channel};this.applyTextureTransform(d,u),o.pbrMetallicRoughness.metallicRoughnessTexture=d}if(e.map){let u={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(u,e.map),o.pbrMetallicRoughness.baseColorTexture=u}if(e.emissive){let u=e.emissive;if(Math.max(u.r,u.g,u.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let p={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(p,e.emissiveMap),o.emissiveTexture=p}}if(e.normalMap){let u=e.normalScale,d=u.x<0,p=r?u.y<0:u.y>0,f=e.normalMap;if(d||p){i.normalMaps.has(e.normalMap)===!1&&i.normalMaps.set(e.normalMap,{});let x=i.normalMaps.get(e.normalMap),h=`${d}:${p}`;x[h]===void 0&&(x[h]=await this.buildNormalMapTextureAsync(e.normalMap,d,p)),f=x[h]}let m={index:await this.processTextureAsync(f),texCoord:e.normalMap.channel};Math.abs(u.x)!==1&&(m.scale=Math.abs(u.x)),this.applyTextureTransform(m,e.normalMap),o.normalTexture=m}if(e.aoMap){let u={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(u.strength=e.aoMapIntensity),this.applyTextureTransform(u,e.aoMap),o.occlusionTexture=u}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===Un&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(u){u.writeMaterialAsync&&await u.writeMaterialAsync(e,o)});let c=a.materials.push(o)-1;return i.materials.set(s,c),c}async processMeshAsync(e){let t=this.cache,i=this.json,a=[e.geometry.uuid];if(Array.isArray(e.material))for(let _=0,M=e.material.length;_<M;_++)a.push(e.material[_].uuid);else a.push(e.material.uuid);let r=a.join(":");if(t.meshes.has(r))return t.meshes.get(r);let s=e.geometry,o;e.isLineSegments?o=vt.LINES:e.isLineLoop?o=vt.LINE_LOOP:e.isLine?o=vt.LINE_STRIP:e.isPoints?o=vt.POINTS:o=e.material.wireframe?vt.LINES:vt.TRIANGLES;let l={},c={},u=[],d=[],p={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=s.getAttribute("normal");f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),s.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let m=null;for(let _ in s.attributes){if(_.slice(0,5)==="morph")continue;let M=s.attributes[_];if(_=p[_]||_.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(_)&&!_.startsWith("_")&&(_="_"+_),t.attributes.has(this.getUID(M))){c[_]=t.attributes.get(this.getUID(M));continue}m=null;let v=M.array;_==="JOINTS_0"&&!(v instanceof Uint16Array)&&!(v instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=Fr.Utils.toTypedBufferAttribute(M,Uint16Array)):(v instanceof Uint32Array||v instanceof Int32Array)&&!_.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${_}" converted to type FLOAT.`),m=Fr.Utils.toTypedBufferAttribute(M,Float32Array));let A=this.processAccessor(m||M,s);A!==null&&(_.startsWith("_")||this.detectMeshQuantization(_,M),c[_]=A,t.attributes.set(this.getUID(M),A))}if(f!==void 0&&s.setAttribute("normal",f),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let _=[],M=[],C={};if(e.morphTargetDictionary!==void 0)for(let v in e.morphTargetDictionary)C[e.morphTargetDictionary[v]]=v;for(let v=0;v<e.morphTargetInfluences.length;++v){let A={},B=!1;for(let P in s.morphAttributes){if(P!=="position"&&P!=="normal"){B||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),B=!0);continue}let U=s.morphAttributes[P][v],j=P.toUpperCase(),O=s.attributes[P];if(t.attributes.has(this.getUID(U,!0))){A[j]=t.attributes.get(this.getUID(U,!0));continue}let w=U.clone();if(!s.morphTargetsRelative)for(let L=0,z=U.count;L<z;L++)for(let I=0;I<U.itemSize;I++)I===0&&w.setX(L,U.getX(L)-O.getX(L)),I===1&&w.setY(L,U.getY(L)-O.getY(L)),I===2&&w.setZ(L,U.getZ(L)-O.getZ(L)),I===3&&w.setW(L,U.getW(L)-O.getW(L));A[j]=this.processAccessor(w,s),t.attributes.set(this.getUID(O,!0),A[j])}d.push(A),_.push(e.morphTargetInfluences[v]),e.morphTargetDictionary!==void 0&&M.push(C[v])}l.weights=_,M.length>0&&(l.extras={},l.extras.targetNames=M)}let x=Array.isArray(e.material);if(x&&s.groups.length===0)return null;let h=!1;if(x&&s.index===null){let _=[];for(let M=0,C=s.attributes.position.count;M<C;M++)_[M]=M;s.setIndex(_),h=!0}let g=x?e.material:[e.material],y=x?s.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let _=0,M=y.length;_<M;_++){let C={mode:o,attributes:c};if(this.serializeUserData(s,C),d.length>0&&(C.targets=d),s.index!==null){let A=this.getUID(s.index);(y[_].start!==void 0||y[_].count!==void 0)&&(A+=":"+y[_].start+":"+y[_].count),t.attributes.has(A)?C.indices=t.attributes.get(A):(C.indices=this.processAccessor(s.index,s,y[_].start,y[_].count),t.attributes.set(A,C.indices)),C.indices===null&&delete C.indices}let v=await this.processMaterialAsync(g[y[_].materialIndex],s);v!==null&&(C.material=v),u.push(C)}h===!0&&s.setIndex(null),l.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(_){_.writeMesh&&_.writeMesh(e,l)});let S=i.meshes.push(l)-1;return t.meshes.set(r,S),S}detectMeshQuantization(e,t){if(this.extensionsUsed[Mm])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let a=e.split("_",1)[0];t1[a]&&t1[a].includes(i)&&(this.extensionsUsed[Mm]=!0,this.extensionsRequired[Mm]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,a={type:i?"orthographic":"perspective"};return i?a.orthographic={xmag:e.right,ymag:e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:a.perspective={aspectRatio:e.aspect,yfov:Es.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(a.name=e.type),t.cameras.push(a)-1}processAnimation(e,t){let i=this.json,a=this.nodeMap;i.animations||(i.animations=[]),e=Fr.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,s=[],o=[];for(let c=0;c<r.length;++c){let u=r[c],d=Dt.parseTrackName(u.name),p=Dt.findNode(t,d.nodeName),f=n1[d.propertyName];if(d.objectName==="bones"&&(p.isSkinnedMesh===!0?p=p.skeleton.getBoneByName(d.objectIndex):p=void 0),!p||!f){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let m=1,x=u.values.length/u.times.length;f===n1.morphTargetInfluences&&(x/=p.morphTargetInfluences.length);let h;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(h="CUBICSPLINE",x/=3):u.getInterpolation()===ps?h="STEP":h="LINEAR",o.push({input:this.processAccessor(new sn(u.times,m)),output:this.processAccessor(new sn(u.values,x)),interpolation:h}),s.push({sampler:o.length-1,target:{node:a.get(p),path:f}})}let l={name:e.name||"clip_"+i.animations.length,samplers:o,channels:s};return this.serializeUserData(e,l),i.animations.push(l),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,a=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let s=e.skeleton.bones[0];if(s===void 0)return null;let o=[],l=new Float32Array(r.bones.length*16),c=new Tt;for(let d=0;d<r.bones.length;++d)o.push(i.get(r.bones[d])),c.copy(r.boneInverses[d]),c.multiply(e.bindMatrix).toArray(l,d*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new sn(l,16)),joints:o,skeleton:i.get(s)}),a.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,a=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(i.trs){let o=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();er(o,[0,0,0,1])||(r.rotation=o),er(l,[0,0,0])||(r.translation=l),er(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),J2(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(r.mesh=o)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let s=t.nodes.push(r)-1;if(a.set(e,s),e.children.length>0){let o=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||i.onlyVisible===!1){let d=await this.processNodeAsync(u);d!==null&&o.push(d)}}o.length>0&&(r.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,r)}),s}async _processNodeWithPivotAsync(e){let t=this.json,i=this.options,a=this.nodeMap,r=e.pivot,s={},o=e.quaternion.toArray(),l=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],c=e.scale.toArray();er(o,[0,0,0,1])||(s.rotation=o),er(l,[0,0,0])||(s.translation=l),er(c,[1,1,1])||(s.scale=c),s.extras={pivot:r.toArray()},e.name!==""&&(s.name=String(e.name)),this.serializeUserData(e,s);let u=t.nodes.push(s)-1;a.set(e,u);let d={},p=[-r.x,-r.y,-r.z];if(er(p,[0,0,0])||(d.translation=p),e.isMesh||e.isLine||e.isPoints){let x=await this.processMeshAsync(e);x!==null&&(d.mesh=x)}else e.isCamera&&(d.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let m=[t.nodes.push(d)-1];if(e.children.length>0){let x=[];for(let h=0,g=e.children.length;h<g;h++){let y=e.children[h];if(y.visible||i.onlyVisible===!1){let S=await this.processNodeAsync(y);S!==null&&x.push(S)}}x.length>0&&(d.children=x)}return s.children=m,await this._invokeAllAsync(function(x){x.writeNode&&x.writeNode(e,s)}),u}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let a={};e.name!==""&&(a.name=e.name),t.scenes.push(a);let r=[];for(let s=0,o=e.children.length;s<o;s++){let l=e.children[s];if(l.visible||i.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(a.nodes=r),this.serializeUserData(e,a)}async processObjectsAsync(e){let t=new Er;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(a){a.beforeParse&&a.beforeParse(e)});let i=[];for(let a=0;a<e.length;a++)e[a]instanceof Er?await this.processSceneAsync(e[a]):i.push(e[a]);i.length>0&&await this.processObjectsAsync(i);for(let a=0;a<this.skins.length;++a)this.processSkin(this.skins[a]);if(e.length===1)for(let a=0;a<t.animations.length;++a)this.processAnimation(t.animations[a],e[0]);else for(let a=0;a<e.length;a++){let r=t.animations[a]||[];for(let s=0;s<r.length;++s)this.processAnimation(r[s],e[a])}await this._invokeAllAsync(function(a){a.afterParse&&a.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},wm=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,a=i.json,r=i.extensionsUsed,s={};e.name&&(s.name=e.name),s.color=e.color.toArray(),s.intensity=e.intensity,e.isDirectionalLight?s.type="directional":e.isPointLight?(s.type="point",e.distance>0&&(s.range=e.distance)):e.isSpotLight&&(s.type="spot",e.distance>0&&(s.range=e.distance),s.spot={},s.spot.innerConeAngle=(1-e.penumbra)*e.angle,s.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(a.extensions=a.extensions||{},a.extensions[this.name]={lights:[]},r[this.name]=!0);let o=a.extensions[this.name].lights;o.push(s),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},Cm=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let a=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},a[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Rm=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,a=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let s={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(s,e.clearcoatMap),r.clearcoatTexture=s}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let s={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(s,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=s}if(e.clearcoatNormalMap){let s={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(s.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(s,e.clearcoatNormalMap),r.clearcoatNormalTexture=s}t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},Im=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let a=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},Pm=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,a=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let s={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(s,e.iridescenceMap),r.iridescenceTexture=s}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let s={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(s,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=s}t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},Dm=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,a=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let s={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(s,e.transmissionMap),r.transmissionTexture=s}t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},Lm=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,a=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let s={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(s,e.thicknessMap),r.thicknessTexture=s}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},Nm=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let a=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},Om=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(q2)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,a=i.extensionsUsed,r={};if(e.specularIntensityMap){let s={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(s,e.specularIntensityMap),r.specularTexture=s}if(e.specularColorMap){let s={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(s,e.specularColorMap),r.specularColorTexture=s}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},Um=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,a=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let s={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(s,e.sheenRoughnessMap),r.sheenRoughnessTexture=s}if(e.sheenColorMap){let s={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(s,e.sheenColorMap),r.sheenColorTexture=s}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},Fm=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,a=i.extensionsUsed,r={};if(e.anisotropyMap){let s={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(s,e.anisotropyMap),r.anisotropyTexture=s}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},Bm=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let a=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},zm=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,a=i.extensionsUsed,r={};if(e.bumpMap){let s={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(s,e.bumpMap),r.bumpTexture=s}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},km=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,a=e,r=new Float32Array(a.count*3),s=new Float32Array(a.count*4),o=new Float32Array(a.count*3),l=new Tt,c=new $,u=new ii,d=new $;for(let f=0;f<a.count;f++)a.getMatrixAt(f,l),l.decompose(c,u,d),c.toArray(r,f*3),u.toArray(s,f*4),d.toArray(o,f*3);let p={TRANSLATION:i.processAccessor(new sn(r,3)),ROTATION:i.processAccessor(new sn(s,4)),SCALE:i.processAccessor(new sn(o,3))};a.instanceColor&&(p._COLOR_0=i.processAccessor(a.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:p},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};Fr.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),a=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),s=n.createInterpolant(new n.ValueBufferType(i)),o;if(n.times.length===0){a[0]=e;for(let l=0;l<i;l++)r[l]=0;o=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;a[0]=e,a.set(n.times,1),r.set(s.evaluate(e),0),r.set(n.values,i),o=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;a[a.length-1]=e,a.set(n.times,0),r.set(n.values,0),r.set(s.evaluate(e),n.values.length),o=a.length-1}else for(let l=0;l<n.times.length;l++){if(Math.abs(n.times[l]-e)<.001)return l;if(n.times[l]<e&&n.times[l+1]>e){a.set(n.times.slice(0,l+1),0),a[l+1]=e,a.set(n.times.slice(l+1),l+2),r.set(n.values.slice(0,(l+1)*i),0),r.set(s.evaluate(e),(l+1)*i),r.set(n.values.slice((l+1)*i),(l+2)*i),o=l+1;break}}return n.times=a,n.values=r,o},mergeMorphTargetTracks:function(n,e){let t=[],i={},a=n.tracks;for(let r=0;r<a.length;++r){let s=a[r],o=Dt.parseTrackName(s.name),l=Dt.findNode(e,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){t.push(s);continue}if(s.createInterpolant!==s.InterpolantFactoryMethodDiscrete&&s.createInterpolant!==s.InterpolantFactoryMethodLinear){if(s.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),s=s.clone(),s.setInterpolation(mo)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[o.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let d;if(i[l.uuid]===void 0){d=s.clone();let f=new d.ValueBufferType(c*d.times.length);for(let m=0;m<d.times.length;m++)f[m*c+u]=d.values[m];d.name=(o.nodeName||"")+".morphTargetInfluences",d.values=f,i[l.uuid]=d,t.push(d);continue}let p=s.createInterpolant(new s.ValueBufferType(1));d=i[l.uuid];for(let f=0;f<d.times.length;f++)d.values[f*c+u]=p.evaluate(d.times[f]);for(let f=0;f<s.times.length;f++){let m=this.insertKeyframe(d,s.times[f]);d.values[m*c+u]=s.values[f]}}return n.tracks=t,n},toTypedBufferAttribute:function(n,e){let t=new sn(new e(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return t.array.set(n.array),t;for(let i=0,a=n.count;i<a;i++)for(let r=0;r<n.itemSize;r++)t.setComponent(i,r,n.getComponent(i,r));return t}};function Gm(n){let e=n.reduce((a,r)=>a+r.triangles.length/3,0),t=new DataView(new ArrayBuffer(84+50*e)),i=84;t.setUint32(80,e,!0);for(let{vertices:a,triangles:r}of n)for(let s=0;s<r.length;s+=3){let[o,l,c]=[r[s]*3,r[s+1]*3,r[s+2]*3],u=[0,1,2].map(m=>a[l+m]-a[o+m]),d=[0,1,2].map(m=>a[c+m]-a[o+m]),p=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],f=Math.hypot(...p)||1;for(let m of[...p.map(x=>x/f),...[o,l,c].flatMap(x=>[a[x],a[x+1],a[x+2]])])t.setFloat32(i,m,!0),i+=4;i+=2}return new Blob([t.buffer])}var eC=({name:n,vertices:e,triangles:t,normals:i})=>{let a=new Rn;a.setAttribute("position",new Yt(e,3)),a.setAttribute("normal",new Yt(i,3)),a.setIndex(new sn(Uint32Array.from(t),1));let r=new On(a,new Ka({color:3583129,roughness:.58,metalness:.15,side:Un}));return r.name=n,r};async function s1(n){let e=new ni;e.add(...n.map(eC));let t=new Hi().setFromObject(e,!0),i=t.getCenter(new $);e.position.set(-i.x,-i.y,-t.min.z);let a=new ni;return a.add(e),a.scale.setScalar(.001),a.rotation.x=-Math.PI/2,a.updateMatrixWorld(!0),new Blob([await new Fr().parseAsync(a,{binary:!0})],{type:"model/gltf-binary"})}var tC=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Hm(n){let e=[];for(let a of n){let r=a.bloque!==void 0&&e.find(s=>s.bloque===a.bloque);r?r.l.push(a):e.push({bloque:a.bloque,name:a.nombreBloque??a.name,l:[a]})}let t=e.map(({name:a,l:r},s)=>{let o=[],l=[];for(let{vertices:c,triangles:u}of r){let d=new Map,p=[];for(let f=0;f<c.length;f+=3){let m=[c[f],c[f+1],c[f+2]].map(h=>(Math.abs(h)<5e-7?0:h).toFixed(6)),x=m.join(",");d.has(x)||(d.set(x,o.length),o.push('<vertex x="'+m[0]+'" y="'+m[1]+'" z="'+m[2]+'"/>')),p.push(d.get(x))}for(let f=0;f<u.length;f+=3){let[m,x,h]=[0,1,2].map(g=>p[u[f+g]]);m!==x&&x!==h&&m!==h&&l.push('<triangle v1="'+m+'" v2="'+x+'" v3="'+h+'"/>')}}return'<object type="model" id="'+(s+1)+'" name="'+tC(a)+'"><mesh><vertices>'+o.join("")+"</vertices><triangles>"+l.join("")+"</triangles></mesh></object>"}),i='<model unit="millimeter" xml:lang="es" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources>'+t.join("")+"</resources><build>"+t.map((a,r)=>'<item objectid="'+(r+1)+'"/>').join("")+"</build></model>";return new Blob([ml({"3D/3dmodel.model":Zs(i),"[Content_Types].xml":Zs('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),"_rels/.rels":Zs('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')})])}async function o1(n){let e={};for(let[t,i]of Object.entries(n))e[t]=new Uint8Array(await i.arrayBuffer());return new Blob([ml(e)])}function wi(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=e,t.click(),ss("descarga-"+e.split(".").pop().toLowerCase()),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}var at=n=>document.getElementById(n),Vm=nC.name+"-metrologia/",mi=(n,e=3)=>n.toLocaleString("es-ES",{maximumFractionDigits:e}),l1=n=>n.map(([e,t,i])=>"<label>"+t+'<input id="q-'+e+'" '+(i==="n"?'type="number" step="any" min="0"':'maxlength="70"')+"></label>").join("");at("calidad").querySelector("h1").insertAdjacentHTML("afterend",'<article><h2>Inspecci\xF3n dimensional</h2><label>Cota cr\xEDtica <select id="q-feature"></select></label><canvas id="q-part" width="640" height="230" aria-label="Vista de la pieza con la cota seleccionada"></canvas><p id="q-nominal"></p><div class="pinputs">'+l1([["m","Lectura del calibre (mm)","n"],["lo","L\xEDmite inferior (mm)","n"],["hi","L\xEDmite superior (mm)","n"],["u","Incertidumbre expandida U (mm, opcional)","n"]])+'</div><p id="q-result" role="status"></p><p id="q-correction"></p><h2>Perfil de impresi\xF3n</h2><label>Recuperar perfil <select id="q-profiles"></select></label><div class="pinputs">'+l1([["printer","Impresora / identificador"],["spool","Filamento / referencia"],["conditions","Condiciones (temperatura, orientaci\xF3n, etc.)"],["note","Observaci\xF3n de esta impresi\xF3n"]])+'</div><p id="q-process"></p><button id="q-save">Guardar medici\xF3n</button> <span id="q-status" role="status"></span></article>');at("calidad").insertAdjacentHTML("beforeend",'<article class="p2"><h2>Historial del perfil</h2><p id="q-series"></p><canvas id="q-plot" width="640" height="170" aria-label="Evoluci\xF3n de la desviaci\xF3n en mm"></canvas><div id="q-table"></div><button id="q-export">Descargar historial del perfil (JSON)</button><p><a href="./calidad.html">Gu\xEDa pr\xE1ctica de medici\xF3n y correcci\xF3n</a></p></article>');var si,u1=[],uc=[],Mn,c1="",d1,Br=[],tr=n=>at("q-"+n).value.trim();function ph(){return{plate:si.plate,material:si.material,printer:tr("printer"),filament:tr("spool"),conditions:tr("conditions"),nozzle:si.nozzle,layer:si.layer,rotation:si.rotation}}var zr=n=>JSON.stringify([n.plate,n.material,n.printer,n.filament,n.conditions,n.nozzle,n.layer,n.rotation]);function h1(){Br=[];try{for(let n=0;n<localStorage.length;n++){let e=localStorage.key(n);if(e?.startsWith(Vm))try{let t=JSON.parse(localStorage.getItem(e));t?.profile&&t.date&&Br.push(t)}catch{}}}catch{}Br.sort((n,e)=>n.date.localeCompare(e.date))}function Uo(){if(!si||!Mn)return;h1();let n=ph(),e=zr(n),t=new Map(Br.map(h=>[zr(h.profile),h.profile])),i=at("q-profiles");i.replaceChildren(new Option("Perfil de trabajo",""));for(let[h,g]of t)g.plate!==n.plate||g.material!==n.material||g.nozzle!==n.nozzle||g.layer!==n.layer||g.rotation!==n.rotation||i.add(new Option([g.printer,g.filament,g.conditions].filter(Boolean).join(" \xB7 "),h));i.value=t.has(e)?e:"";let a=Br.filter(h=>zr(h.profile)===e),r=a.filter(h=>h.type==="medida"&&h.template===si.id&&h.feature===Mn.key&&h.nominal===Mn.n),s=a.filter(h=>h.type==="encaje").at(-1);at("q-series").textContent="Serie de "+Mn.label+" \xB7 nominal "+mi(Mn.n)+" mm \xB7 "+r.length+" mediciones."+(s?" \xDAltima holgura elegida: "+mi(s.gap)+" mm.":"");let o=at("q-plot"),l=o.getContext("2d"),c=o.width,u=o.height;l.fillStyle="#122c32",l.fillRect(0,0,c,u);let d=r.slice(-40),p=d.reduce((h,g)=>Math.max(h,Math.abs(g.delta)),.01);l.font="15px sans-serif",l.fillStyle="#edf8f4",l.fillText("+ / \u2212 "+mi(p)+" mm",8,20),l.strokeStyle="#98b7af",l.beginPath(),l.moveTo(8,u/2),l.lineTo(c-8,u/2),l.stroke();let f=d.map((h,g)=>[20+(c-40)*g/Math.max(1,d.length-1),u/2-h.delta/p*(u/2-30)]);l.strokeStyle="#72d8c6",l.beginPath(),f.forEach(([h,g],y)=>y?l.lineTo(h,g):l.moveTo(h,g)),l.stroke(),l.fillStyle="#ffc66a";for(let[h,g]of f)l.beginPath(),l.arc(h,g,4,0,2*Math.PI),l.fill();let m=document.createElement("table");function x(h,g=!1){let y=m.insertRow();for(let S of h){let _=document.createElement(g?"th":"td");_.textContent=S,y.append(_)}}x(["Fecha","Cota / ensayo","Lectura (mm)","\u0394 (mm)","Resultado"],!0);for(let h of a.slice(-50).reverse())x([new Date(h.date).toLocaleString("es-ES"),h.label||"Ensayo de encaje",mi(h.measured??h.gap),h.type==="medida"?mi(h.delta):"\u2014",h.decision||"Holgura elegida"]);at("q-table").replaceChildren(m),at("q-export").disabled=!a.length}function f1(){let n=Mn,e=u1[n.part],t=n.plane==="XZ"?2:1,i=t===2?1:2,a=[],r=e.vertices,s=1/0,o=-1/0,l=1/0,c=-1/0;for(let h=0;h<r.length;h+=3){let g=r[h],y=r[h+t];s=Math.min(s,g),o=Math.max(o,g),l=Math.min(l,y),c=Math.max(c,y),a.push([g,y,r[h+i]])}let u=at("q-part"),d=u.getContext("2d"),p=Math.min((u.width-80)/Math.max(.01,o-s),(u.height-55)/Math.max(.01,c-l)),f=h=>[(h[0]-(s+o)/2)*p+u.width/2,u.height/2-(h[1]-(l+c)/2)*p];d.fillStyle="#e3efea",d.fillRect(0,0,u.width,u.height),d.fillStyle="#4fae9f";for(let h=0;h<e.triangles.length;h+=3){let g=f(a[e.triangles[h]]),y=f(a[e.triangles[h+1]]),S=f(a[e.triangles[h+2]]);d.beginPath(),d.moveTo(...g),d.lineTo(...y),d.lineTo(...S),d.closePath(),d.fill()}let m=f(n.a),x=f(n.b);d.strokeStyle="#883900",d.lineWidth=3,d.beginPath(),d.moveTo(...m),d.lineTo(...x),d.stroke();for(let h of[m,x])d.beginPath(),d.arc(...h,4,0,2*Math.PI),d.fillStyle="#883900",d.fill();at("q-nominal").textContent=n.label+" \xB7 "+mi(n.n)+" mm nominales \xB7 vista "+n.plane}function fh(n){if(at("q-"+n).validity.badInput)throw Error("Revisa el n\xFAmero introducido.");return tr(n)===""?null:at("q-"+n).valueAsNumber}function p1(){let n=Mn.n,e=fh("m"),t=fh("lo"),i=fh("hi"),a=fh("u");return{nominal:n,measured:e,low:t,high:i,U:a,...hu(n,e,t,i,a)}}function m1(){if(Mn){at("q-save").disabled=!0,at("q-correction").textContent="";try{let n=p1();at("q-result").textContent=n.decision+" \xB7 \u0394 "+mi(n.delta)+" mm \xB7 |\u0394| "+mi(n.absolute)+" mm \xB7 desviaci\xF3n relativa "+mi(n.relative)+" %.";let e="";!n.decision.toLowerCase().includes("dentro")&&!n.decision.startsWith("Indeterminado")&&n.absolute>1e-9&&(!n.U||n.absolute>n.U)&&(["agujero","exterior"].includes(Mn.kind)?e="Ensayo de correcci\xF3n XY en Bambu Studio: variar la compensaci\xF3n de "+(Mn.kind==="agujero"?"agujeros":"contorno exterior")+" en "+mi(-n.delta/2)+" mm por lado. Verifica con otra impresi\xF3n y mide tambi\xE9n la pieza de acoplamiento.":Mn.kind==="longitud"?e="Si varias longitudes del mismo eje confirman un sesgo proporcional, prueba un factor de escala de "+mi(100*n.nominal/n.measured)+" % respecto al tama\xF1o actual. Una lectura aislada no identifica contracci\xF3n.":e="Repite la medida y comprueba orientaci\xF3n y altura de capa antes de cambiar el proceso."),at("q-correction").textContent=e,at("q-save").disabled=!1}catch(n){at("q-result").textContent=n.message}}}function g1(n,e){if(!si||!tr("printer")||!tr("spool"))throw Error("Identifica la impresora y el filamento antes de guardar.");let t={type:n,date:new Date().toISOString(),profile:ph(),template:si.id,parameters:{...si.values},placements:si.placements,rotation:si.rotation,note:tr("note"),...e};try{localStorage.setItem(Vm+crypto.randomUUID(),JSON.stringify(t))}catch{throw Error("El navegador no ha podido guardar el registro. Comprueba el espacio disponible.")}si.qualityProfile=t.profile,d1?.(),Uo()}function x1(n){g1("encaje",{gap:n})}at("q-save").onclick=()=>{try{g1("medida",{feature:Mn.key,label:Mn.label,...p1()}),at("q-status").textContent="Medici\xF3n guardada.",at("q-save").disabled=!0}catch(n){at("q-status").textContent=n.message}};at("q-export").onclick=()=>wi(new Blob([JSON.stringify(Br.filter(n=>zr(n.profile)===zr(ph())),null,2)],{type:"application/json"}),"historial-calidad.json");var iC=at("calidad");iC.addEventListener("input",n=>{if(Mn){if(at("q-status").textContent="",n.target.id==="q-feature"){Mn=uc[+at("q-feature").value];for(let e of["m","lo","hi","u"])at("q-"+e).value="";f1(),Uo()}if(n.target.id==="q-profiles"&&tr("profiles")){let e=Br.find(t=>zr(t.profile)===tr("profiles"))?.profile;e&&(at("q-printer").value=e.printer,at("q-spool").value=e.filament,at("q-conditions").value=e.conditions,Uo())}["q-printer","q-spool","q-conditions"].includes(n.target.id)&&Uo(),m1()}});window.addEventListener("storage",n=>{n.key?.startsWith(Vm)&&Uo()});function y1(){Mn=null,si=null,at("q-save").disabled=at("applyGap").disabled=at("q-export").disabled=!0;for(let n of["q-nominal","q-result","q-correction","q-table","q-series","q-status"])at(n).replaceChildren();for(let n of["q-plot","q-part"]){let e=at(n);e.getContext("2d").clearRect(0,0,e.width,e.height)}}function v1(n,e,t){let i=JSON.stringify([n.id,n.values,n.plate,n.material,n.layer,n.nozzle,n.rotation]),a=c1;c1=i,si=n,u1=e,d1=t;let r=Mn?.key||at("q-feature").selectedOptions[0]?.dataset.key;uc=Nx(n,e);let s=at("q-feature");s.replaceChildren(),uc.forEach((c,u)=>{let d=new Option(c.label,u);d.dataset.key=c.key,s.add(d)});let o=uc.findIndex(c=>c.key===r);if(s.value=String(Math.max(0,o)),Mn=uc[+s.value],i!==a){for(let u of["m","lo","hi","u","note"])at("q-"+u).value="";at("q-status").textContent="";let c=n.qualityProfile||{};at("q-printer").value=c.plate===n.plate?c.printer:n.plate,at("q-spool").value=c.material===n.material?c.filament:n.material,at("q-conditions").value=c.conditions||""}at("q-process").textContent="Boquilla "+mi(n.nozzle)+" mm \xB7 capa "+mi(n.layer)+" mm \xB7 giro Z "+mi(n.rotation)+"\xB0.";let l=n.tolerance.toFixed(2);[...at("gap").options].some(c=>c.value===l)&&(at("gap").value=l),at("applyGap").disabled=!1,f1(),m1(),Uo()}var _1=()=>Mn;function b1(n){h1();let e=zr(ph());return Br.filter(t=>t.type==="medida"&&t.template===n.id&&zr(t.profile)===e&&Object.entries(n.values).every(([i,a])=>t.parameters?.[i]===a)&&JSON.stringify(t.placements)===JSON.stringify(n.placements))}var Vi=n=>document.getElementById(n),S1=n=>(document.body.dataset.oculta||"").split(" ").includes(n);function qm(n,e){let{pages:t,start:i,line:a,heading:r}=$s(Wm.name+"  /  Ficha t\xE9cnica",o=>Wm.author+"   |   v"+Wm.version+"   |   "+o);i(),a(e.name,5.4),a(new Date().toLocaleDateString("es-ES")+" \xB7 "+n.material+" \xB7 "+n.plate),r("Dise\xF1o y fabricaci\xF3n"),a(e.goal);for(let o of e.params.filter(l=>n.id!=="libre"||xa(n.values,l.id)))a(o.label+" = "+n.values[o.id]+(typeof o.value=="number"&&o.step!==1?" mm":""));for(let o of n.placements||[])a(o.component.name+" \xB7 "+[o.component.w,o.component.d,o.component.h].join(" \xD7 ")+" mm \xB7 posici\xF3n XY "+o.x+", "+o.y+" mm \xB7 giro "+o.turn+"\xB0");a("Placa "+n.bed.join(" \xD7 ")+" mm \xB7 giro "+n.rotation+"\xB0 \xB7 boquilla "+n.nozzle+" mm \xB7 capa "+n.layer+" mm \xB7 holgura global "+n.tolerance+" mm."),S1("tamano")?a("Envolvente: dato de la tarea."):a(Vi("dims").textContent),a(Vi("fit").textContent),a(Vi("phase5notes").textContent),r("Estimaci\xF3n de laminado"),a(S1("masa")?"Dato de la tarea: calc\xFAlalo t\xFA.":Vi("usage").textContent);for(let o of Vi("paraImprimir").querySelectorAll(".postura"))a([...o.querySelectorAll("h4,.titular>span:last-child,.detalle")].map(l=>l.textContent).join(". ").replaceAll("..","."));a("Relleno "+Vi("fill").value+" % \xB7 per\xEDmetros "+Vi("loops").value+" \xB7 densidad "+Vi("density").value+" g/cm\xB3 \xB7 caudal "+Vi("flow").value+" mm\xB3/s. Confirmar en Bambu Studio.");for(let o of Vi("warnings").children)a(o.textContent.replace(/Glosario$/,""));r("Modelo de flexi\xF3n"),a("Viga rectangular idealizada. Identifica y justifica la secci\xF3n antes de aplicar el resultado a la pieza."),a(Vi("verdict").textContent),a(Vi("steps").textContent),r("Control dimensional");let s=b1(n);s.length||a("Sin mediciones guardadas para este dise\xF1o y perfil de impresi\xF3n.");for(let o of s)a(o.date.slice(0,10)+" \xB7 "+o.label+" \xB7 nominal "+o.nominal+" mm \xB7 lectura "+o.measured+" mm \xB7 desviaci\xF3n "+Number(o.delta.toFixed(4))+" mm."),a("Error relativo "+Number(o.relative.toFixed(3))+" %."),a("L\xEDmites "+(o.low??"sin definir")+" / "+(o.high??"sin definir")+" mm \xB7 U "+(o.U??"sin indicar")+" mm \xB7 "+o.decision),a([o.profile.printer,o.profile.filament,o.profile.conditions,o.note].filter(Boolean).join(" \xB7 "));return t}var Xm=(n,e)=>ls([...n,...e]);var Xn=n=>document.getElementById(n),Ym=Xn("plano");Ym.innerHTML='<h1>Plano de fabricaci\xF3n</h1><article><div class="pinputs" id="sheetFields"></div><div class="actions"><label><input type="checkbox" id="sheetSide"> Perfil derecho</label><label><input type="checkbox" id="sheetHidden" checked> Aristas ocultas</label><button id="planPDF">Descargar PDF</button><button id="planDXF">Descargar DXF</button></div><p id="paperStatus" role="status"></p><div id="paper"></div><p><a href="./dibujo.html">C\xF3mo leer, imprimir y comprobar el plano</a></p></article>';var jm=new Date,aC=[jm.getFullYear(),String(jm.getMonth()+1).padStart(2,"0"),String(jm.getDate()).padStart(2,"0")].join("-"),$m=[["part","Pieza",[]],["format","Hoja",["A4","A3"]],["orient","Orientaci\xF3n",["Horizontal","Vertical"]],["scale","Escala",["auto","10","5","2","1","0.5","0.2","0.1","0.05"]],["author","Autor del plano",""],["group","Grupo",""],["material","Material del plano",""],["date","Fecha",aC],["revision","Revisi\xF3n","01"],["tolerance","Tol. generales \xB7 referencia y clase",""]],M1=(n,e,t)=>n.add(new Option(t,e));for(let[n,e,t]of $m){let i=document.createElement("label");i.textContent=e+" ";let a=Array.isArray(t),r=document.createElement(a?"select":"input");if(r.id="sheet-"+n,a)for(let s of t)M1(r,s,n==="scale"?s==="auto"?"Autom\xE1tica":uu(+s):s);else r.type=n==="date"?"date":"text",r.value=t,r.maxLength={author:24,group:10,tolerance:28,revision:8,material:18}[n]||24;i.append(r),Xn("sheetFields").append(i)}var Fo=null,ws,dc=-1,A1,E1,mh=-1,Zm=new Map,kr=n=>Xn("sheet-"+n),xh=()=>Number(kr("part").value);function yh(){return{...Object.fromEntries($m.slice(1).map(([n])=>[n,kr(n).value])),side:Xn("sheetSide").checked,hidden:Xn("sheetHidden").checked,index:xh()}}function gh(n){Fo=null,Xn("paper").replaceChildren(),Xn("planPDF").disabled=Xn("planDXF").disabled=!0,Xn("paperStatus").textContent=n}function Jm(){Zm.clear(),mh=-1,dc=-1,gh("Esperando al s\xF3lido CAD\u2026")}function hc(){if(Ym.hidden||dc<0)return;let n=xh(),e=Zm.get(n);if(!e){mh!==n&&(mh=n,gh("Calculando las vistas a partir del s\xF3lido\u2026"),A1(n));return}try{Fo=du(e,ws,yh()),Xn("paper").innerHTML=Lx(Fo),Xn("planPDF").disabled=Xn("planDXF").disabled=!1,Xn("paperStatus").textContent=e.name+" \xB7 "+uu(Fo.s)+" en papel \xB7 DXF en mm a tama\xF1o real"}catch(t){gh(t.message)}}function T1(n,e,t,i,a){ws=n,dc=e,A1=i,E1=a;let r=n.drawing||{};kr("part").replaceChildren(),t.forEach((s,o)=>M1(kr("part"),String(o),s)),kr("part").value=String(t[r.index]?r.index:0);for(let[s,,o]of $m.slice(1)){let l=typeof r[s]=="string"?r[s]:s==="material"?n.material:Array.isArray(o)?o[0]:o;kr(s).value=Array.isArray(o)&&!o.includes(l)?o[0]:l.slice(0,kr(s).maxLength>0?kr(s).maxLength:64)}Xn("sheetSide").checked=r.side===!0,Xn("sheetHidden").checked=r.hidden!==!1,hc()}function w1(n){if(n.rev===dc){if(n.error){xh()===n.index&&(mh=-1,gh(n.error));return}Zm.set(n.index,n.result),hc()}}Ym.addEventListener("input",()=>{dc<0||(ws.drawing=yh(),E1(),hc())});for(let[n,e,t]of[["planPDF",Lf,"pdf"],["planDXF",Df,"dxf"]])Xn(n).onclick=()=>{Fo&&wi(e(Fo),ws.id+"-pieza-"+(xh()+1)+"."+t)};Jm();function Km(n){let e={};return n.forEach((t,i)=>{let a=du(t,ws,{...yh(),index:i}),r=ws.id+"-pieza-"+(i+1);e[r+".pdf"]=Lf(a),e[r+".dxf"]=Df(a)}),e}var Qm=n=>n.map((e,t)=>du(e,ws,{...yh(),index:t,scale:"auto"}));function yt(n,e,t,i){return{q:n,options:e,answer:t,why:i}}var fc={casquillo:[yt("Un casquillo tiene \xD8 exterior 22 e interior 6 mm. \xBFCu\xE1nto mide su pared radial?",["16 mm","8 mm","14 mm"],1,"La diferencia entre di\xE1metros incluye dos paredes. (22 \u2212 6) / 2 = 8 mm."),yt("\xBFC\xF3mo medir\xEDas la longitud axial?",["Entre las caras de los extremos","Entre dos puntos del agujero","Desde el eje al borde"],0,"Las caras de los extremos delimitan la longitud en la direcci\xF3n del eje.")],arandela:[yt("Si el \xD8 exterior permanece fijo y agrandas el agujero, \xBFqu\xE9 ocurre con el \xE1rea plana de apoyo?",["Aumenta","Permanece constante","Disminuye"],2,"El \xE1rea anular vale \u03C0(D\xB2 \u2212 d\xB2)/4. Al aumentar d, queda menos superficie."),yt("\xBFQu\xE9 tres cotas definen una arandela plana conc\xE9ntrica sin otros detalles?",["Di\xE1metro, paso y m\xF3dulo","Di\xE1metro exterior, interior y espesor","Dos radios exteriores y per\xEDmetro"],1,"Los dos di\xE1metros definen la corona y el espesor su extensi\xF3n axial.")],hex:[yt("\xBFD\xF3nde se mide la abertura nominal para una llave fija?",["Entre caras planas opuestas","Entre v\xE9rtices opuestos","Entre el taladro y un v\xE9rtice"],0,"Las mordazas de la llave apoyan sobre dos caras paralelas."),yt("Para un hex\xE1gono regular de 12 mm entre caras, \xBFc\xF3mo es la distancia entre v\xE9rtices opuestos?",["Menor de 12 mm","Igual a 12 mm","Mayor de 12 mm"],2,"La distancia entre v\xE9rtices es 12 / cos(30\xB0), aproximadamente 13,86 mm.")],placa:[yt("Tres centros alineados con paso 15 mm: \xBFqu\xE9 distancia hay del primero al \xFAltimo?",["45 mm","30 mm","15 mm"],1,"Entre tres centros hay dos intervalos. 2 \xD7 15 = 30 mm."),yt("Un avellanado de 90\xB0 pasa de \xD84 a \xD88. \xBFCu\xE1l es su profundidad c\xF3nica?",["2 mm","4 mm","8 mm"],0,"El semi\xE1ngulo es 45\xB0. La profundidad coincide con el incremento de radio: (8 \u2212 4)/2 = 2 mm.")],llavero:[yt("\xBFC\xF3mo queda la inscripci\xF3n al elegir grabado?",["A trav\xE9s de todo el espesor en cualquier caso","Por encima de la cara","Por debajo de la cara original"],2,"La operaci\xF3n de corte crea un rebaje de la profundidad especificada."),yt("Con capas uniformes de 0,20 mm, \xBFa cu\xE1ntas capas corresponde un relieve de 0,60 mm?",["2","3","6"],1,"0,60 / 0,20 = 3. Revisa en el laminador que se hayan generado las trayectorias de las letras.")],viga:[yt("En un voladizo con carga puntual en el extremo, \xBFd\xF3nde es mayor el momento flector?",["En el empotramiento","En la punta libre","En el centro geom\xE9trico"],0,"El brazo de palanca de la fuerza es m\xE1ximo en el empotramiento."),yt("Se duplica el canto de una secci\xF3n rectangular maciza manteniendo su ancho. \xBFPor cu\xE1nto se multiplica la inercia a flexi\xF3n respecto al eje paralelo al ancho?",["2","4","8"],2,"I = b\xB7h\xB3/12. Al duplicar h, el factor es 2\xB3 = 8.")],puente:[yt("\xBFQu\xE9 cota representa la luz de un puente en la probeta?",["La altura del pilar","La distancia libre entre los apoyos","La longitud exterior del conjunto"],1,"La luz es el tramo que el filamento debe salvar entre apoyos."),yt("\xBFC\xF3mo comparar\xEDas dos luces libres?",["Cambiando solo la luz y conservando el perfil de impresi\xF3n","Cambiando tambi\xE9n filamento y temperatura","Imprimiendo cada una con una orientaci\xF3n desconocida"],0,"Mantener el resto de condiciones ayuda a atribuir la diferencia de flecha o acabado a la luz.")],calibre:[yt("Con pasador \xD85,00 y agujero \xD85,30, \xBFcu\xE1l es la holgura radial nominal?",["0,30 mm","0,60 mm","0,15 mm"],2,"La holgura diametral es 0,30 mm. Centrado el pasador, el juego por lado es 0,15 mm."),yt("\xBFC\xF3mo obtienes la holgura diametral real?",["Restando dos di\xE1metros nominales","Restando el \xD8 medido del pasador al \xD8 medido del agujero","Sumando las resoluciones de los instrumentos"],1,"Se comparan las dos superficies de acoplamiento fabricadas y se registran las condiciones de medida.")],escuadra:[yt("\xBFQu\xE9 ajuste permite el coliso durante el montaje?",["Desplazar el tornillo a lo largo de la ranura","Modificar su paso de rosca","Modificar su di\xE1metro"],0,"La ranura alargada admite varias posiciones del eje del tornillo antes del apriete."),yt("Al comparar dos soportes, \xBFqu\xE9 condici\xF3n debes igualar para estudiar el efecto del nervio en la flecha?",["Solo el color","Solo el nombre de la pieza","Carga, brazo, fijaci\xF3n y condiciones de impresi\xF3n"],2,"La rigidez aparente depende tambi\xE9n del empotramiento, material, orientaci\xF3n y distancia a la carga.")],abrazadera:[yt("Para un tubo \xD818 y 0,25 mm de juego radial, \xBFqu\xE9 di\xE1metro interior nominal corresponde?",["18,25 mm","18,50 mm","17,50 mm"],1,"El juego radial se suma en ambos lados: 18 + 2 \xD7 0,25 = 18,50 mm."),yt("\xBFQu\xE9 comprobar\xEDas tras varios montajes?",["Fuerza de retenci\xF3n y deformaci\xF3n residual","Solo el tiempo estimado","Solo el volumen CAD"],0,"Los ciclos pueden deformar la zona flexible y variar la fuerza necesaria para sujetar el tubo.")],organizador:[yt("\xBFCu\xE1ntos compartimentos se obtienen con tres columnas y dos filas completas?",["5","8","6"],2,"Cada una de las dos filas contiene tres compartimentos."),yt("Para repartir 60 mm interiores en tres huecos iguales con dos divisores de 3 mm, \xBFcu\xE1nto mide cada hueco?",["20 mm","18 mm","19 mm"],1,"Se descuentan los divisores y se reparte el resto: (60 \u2212 2 \xD7 3)/3 = 18 mm.")],corredera:[yt("La tapa entra pero se bloquea a medio recorrido. \xBFQu\xE9 medir\xEDas primero?",["Ancho libre de las gu\xEDas en varias posiciones y ancho de la tapa","Solo el alto de la caja","Solo el espesor del fondo"],0,"Una gu\xEDa puede estrecharse o deformarse en un punto concreto del recorrido."),yt("Una tapa de 30 mm se centra entre caras separadas 30,60 mm. \xBFQu\xE9 juego queda a cada lado?",["0,60 mm","1,20 mm","0,30 mm"],2,"Hay 0,60 mm en total y el centrado lo reparte entre ambos lados.")],caja:[yt("Para alojar un inserto t\xE9rmico M3, \xBFde d\xF3nde obtienes el di\xE1metro piloto?",["Siempre 3 mm","De la ficha del inserto concreto, seguido de una probeta","Siempre del di\xE1metro de la cabeza del tornillo"],1,"M3 identifica la rosca interior. El cuerpo exterior del inserto y el material condicionan el alojamiento."),yt("\xBFQu\xE9 medida permite situar los postes de una PCB?",["Distancia entre centros de sus agujeros y posici\xF3n respecto a una referencia","Solo el largo total de la placa","Solo el di\xE1metro de la broca"],0,"El patr\xF3n de centros define d\xF3nde coinciden los postes con la placa real.")],carcasa:[yt("La placa cabe, pero su cable no se puede enchufar. \xBFQu\xE9 falt\xF3 comprobar?",["El color del conector","El cociente largo/ancho","El volumen del enchufe y su trayectoria de inserci\xF3n"],2,"La ventana y la zona libre deben admitir el sobremolde, su recorrido y el cable."),yt("\xBFQu\xE9 dato usar\xEDas para ajustar la altura interior?",["Solo el espesor del circuito impreso","Altura del apoyo, componente m\xE1s alto y holgura superior","Solo el largo del cable"],1,"Se suman las alturas desde el fondo hasta el elemento m\xE1s alto y se reserva el espacio libre.")],bisagra:[yt("En una bisagra impresa en su posici\xF3n final, \xBFpor qu\xE9 se deja espacio entre eje y casquillo?",["Para separar las superficies que deben girar","Para que el eje sea m\xE1s largo","Para aumentar la superficie de fusi\xF3n entre ambos"],0,"La separaci\xF3n debe sobrevivir al laminado y a la impresi\xF3n para que las dos partes puedan moverse."),yt("\xBFQu\xE9 comprobar\xEDas en la previsualizaci\xF3n por capas?",["Solo cu\xE1ntos colores tiene","Solo la orientaci\xF3n del texto","Que el eje no quede unido accidentalmente al casquillo"],2,"Una trayectoria o soporte que ocupe el juego previsto puede bloquear el giro.")],engranaje:[yt("Un engranaje recto est\xE1ndar tiene m\xF3dulo 1,5 mm y 20 dientes. \xBFCu\xE1l es su di\xE1metro primitivo?",["20 mm","30 mm","33 mm"],1,"El di\xE1metro primitivo es m\xB7z = 1,5 \xD7 20 = 30 mm."),yt("\xBFQu\xE9 pareja de par\xE1metros debe coincidir en dos ruedas rectas evolventes est\xE1ndar para el engrane previsto?",["M\xF3dulo y \xE1ngulo de presi\xF3n","Solo di\xE1metro de eje y color","Solo n\xFAmero de dientes"],0,"El dentado debe ser compatible y la distancia entre centros debe corresponder a la pareja.")],termica:[yt("\xBFQu\xE9 comparaci\xF3n permite estudiar el efecto de separar el DHT22 del ESP32?",["Cambiar tambi\xE9n la carga del ESP32","Medir una sola vez sin referencia","Usar la misma carga y comparar las lecturas con una referencia ambiental"],2,"Las lecturas simult\xE1neas con una referencia y condiciones repetidas ayudan a distinguir el sesgo t\xE9rmico del cambio ambiental."),yt("Para un DHT22 en m\xF3dulo, \xBFqu\xE9 medir\xEDas antes de imprimir la cuna?",["\xDAnicamente la carcasa blanca","La envolvente de la PCB completa, sensor y terminales","\xDAnicamente el grosor de la tapa"],1,"La placa auxiliar y sus conectores pueden sobresalir del cuerpo del sensor.")],garita:[yt("\xBFC\xF3mo estudiar\xEDas el efecto de la separaci\xF3n de platos sobre la temperatura?",["Cambiando solo esa separaci\xF3n y registrando referencia y exposici\xF3n","Cambiando sensor, color y lugar a la vez","Comparando solo el peso de los platos"],0,"La exposici\xF3n, la ventilaci\xF3n y el color tambi\xE9n afectan al balance t\xE9rmico."),yt("\xBFQu\xE9 permiten los huecos laterales en la garita?",["Sellar el sensor","Fijar la temperatura a 20 \xB0C","Que circule aire alrededor del sensor"],2,"Los aleros aportan sombra y los huecos permiten que el sensor intercambie calor con el aire.")],carril:[yt("\xBFQu\xE9 dimensiones del carril afectan directamente al agarre del clip?",["La longitud total y su color","El ancho entre alas y el espesor de su borde","Solo la distancia entre taladros del carril"],1,"Los dientes se colocan respecto a los bordes de las alas y necesitan espacio para enganchar."),yt("\xBFQu\xE9 dos pruebas distinguir\xEDas en el banco?",["Extracci\xF3n perpendicular y deslizamiento longitudinal","Dos fotograf\xEDas desde el mismo lado","Dos medidas del largo de la impresora"],0,"Un clip puede retenerse al tirar hacia fuera y al mismo tiempo deslizarse a lo largo del carril.")]};var C1={format:"cotas3d-reto-1",title:"Aloja un Arduino Nano",task:"Prepara una carcasa para la ficha del Arduino Nano. Utiliza el cierre por labio y ajusta la pared y el juego lateral. Justifica c\xF3mo sujetar\xEDas la placa y c\xF3mo comprobar\xEDas el acceso al USB.",template:"carcasa",component:"nano",rules:[{metric:"wall",op:">=",target:1.6,variation:.2},{metric:"gap",op:"=",target:.5,variation:0},{metric:"mass",op:"<",target:20,variation:0}]};function Ca(n){let e=2166136261;for(let t of String(n).normalize("NFC").trim())e=Math.imul(e^t.codePointAt(0),16777619);return e>>>0}function vh(n){let e=wn.find(t=>t.id===n);return Object.fromEntries([...(e?.params||[]).filter(t=>typeof t.value=="number").map(t=>[t.id,t.label]),["mass","Masa estimada (g)"],...n==="viga"?[["safety","Coeficiente de seguridad en flexi\xF3n"]]:[]])}function Bo(n){let e=wn.find(t=>t.id===n?.template);if(n?.format!=="cotas3d-reto-1"||!e||typeof n.title!="string"||!n.title.trim()||n.title.length>100||typeof n.task!="string"||!n.task.trim()||n.task.length>1500)throw Error("Revisa el formato del reto, la plantilla, el t\xEDtulo y el enunciado.");if(n.component&&!(e.id==="carcasa"&&n.component==="nano"))throw Error("Componente de reto desconocido.");if(!Array.isArray(n.rules)||!n.rules.length||n.rules.length>12)throw Error("Define de uno a doce criterios.");for(let t of n.rules)if(!t||!Object.hasOwn(vh(e.id),t.metric)||![">=","<=",">","<","="].includes(t.op)||![t.target,t.variation].every(i=>Number.isFinite(i)&&Math.abs(i)<=1e6)||t.variation<0)throw Error("Criterio num\xE9rico no v\xE1lido.");return n}function R1(n,e){return n.rules.map((t,i)=>({...t,value:t.target+(Ca(e+"|"+n.title+"|"+i)%3-1)*t.variation}))}function I1(n,e,t){if(!Number.isFinite(n))return!1;let i=n-t,a=1e-8;return{"=":Math.abs(i)<=a,">=":i>=-a,"<=":i<=a,">":i>a,"<":i<-a}[e]===!0}var xn=(n,e=3)=>Number(n.toFixed(e)).toLocaleString("es-ES",{maximumFractionDigits:e,useGrouping:!1}),nr=(n,e,t,i,a)=>({label:n,value:e,tol:t,why:i,unit:a}),zo=(n,e,t,i)=>({label:n,options:e,correct:t,why:i});function P1(n,{s:e,a:t,f:i,t:a,code:r}){let s=Ca(r+"|"+e.id);if(n==="quiz"&&!fc[e.id])return{need:"placa",message:"La pieza nueva no tiene autoevaluaci\xF3n. Practica con la placa perforada."};if(n==="quiz")return{prompt:"Autoevaluaci\xF3n de "+a.name+".",items:fc[e.id].map(u=>zo(u.q,u.options,[u.answer],u.why))};if(n==="plano"){if(e.id!=="placa")return{need:"placa",message:"Este ejercicio utiliza la placa perforada. Abre la probeta para estudiar sus caras y el asiento del agujero."};let u=e.values,d=u.sink>u.bore;return{prompt:"Inspecciona la pieza en 3D. Para este ejercicio representa la matriz mirando perpendicularmente a la cara perforada y muestra el interior del taladro sin l\xEDneas ocultas. Datos: "+u.cols+" columnas, paso "+xn(u.pitch)+" mm, di\xE1metros "+xn(u.bore)+" y "+xn(u.sink)+" mm, asiento a 90\xB0 y medio paso hasta cada borde.",items:[zo("\xBFQu\xE9 dos representaciones cumplen ambas condiciones?",["Planta y corte axial por una fila","Solo isom\xE9trica","Dos perfiles exteriores"],[0],"La planta sit\xFAa los centros. Un corte por sus ejes muestra el perfil interior."),zo("\xBFQu\xE9 grupo de cotas define la repetici\xF3n de agujeros?",["Escala del papel y material","N\xFAmero de filas y columnas, pasos y posici\xF3n del primer centro","Solo di\xE1metro exterior del asiento"],[1],"Un di\xE1metro fija el tama\xF1o. Los pasos y la referencia a los bordes sit\xFAan los centros."),nr("Largo X de la placa",u.cols*u.pitch,.01,u.cols+" columnas \xD7 "+xn(u.pitch)+" mm de paso, con medio paso en cada borde.","mm"),nr(d?"Profundidad del avellanado a 90\xB0":"Profundidad de avellanado",(u.sink-u.bore)/2,.01,"A 90\xB0, profundidad = (\xD8 superior \u2212 \xD8 pasante)/2 = ("+xn(u.sink)+" \u2212 "+xn(u.bore)+")/2.","mm")]}}if(n==="calidad"){if(!i)return{message:"Espera a que est\xE9 lista la cota de inspecci\xF3n."};let u=Number(i.n.toFixed(3)),d=[-.12,-.08,-.04,.04,.08,.12][s%6],p=Number((u+d).toFixed(3));if(p<=0)return{message:"Elige una cota mayor en Ingenier\xEDa \u2192 Calidad."};let f=Math.max(0,u-.08),m=u+.08,x=hu(u,p,f,m,null);return{prompt:"Cota \xAB"+i.label+"\xBB. Nominal "+xn(u)+" mm. Lectura simulada "+xn(p)+" mm. Intervalo del ejercicio ["+xn(f)+", "+xn(m)+"] mm, l\xEDmites incluidos. Decide por lectura directa.",items:[nr("Desviaci\xF3n con signo",x.delta,.001,"\u0394 = lectura \u2212 nominal.","mm"),nr("Error relativo con signo",x.relative,.01,"100 \xD7 \u0394 / nominal.","%"),zo("Decisi\xF3n",["Dentro de l\xEDmites","Fuera de l\xEDmites"],[x.decision.startsWith("Dentro")?0:1],"Compara la lectura con ambos extremos. La aceptaci\xF3n con incertidumbre requiere otra regla."),zo("\xBFC\xF3mo decidir una compensaci\xF3n con esta primera lectura?",["Aplicar el error a todas las cotas como escala","Repetir la medida y contrastar el sesgo en otra pieza del mismo perfil","Cambiar el di\xE1metro de boquilla en el plano"],[1],"Comprueba repetibilidad, eje y tipo de cota antes de ensayar una compensaci\xF3n. Val\xEDdala con una segunda impresi\xF3n.")]}}if(!t)return{message:"Esperando una geometr\xEDa y ajustes de c\xE1lculo v\xE1lidos. Revisa los valores en Ingenier\xEDa \u2192 C\xE1lculos."};if(n==="ra")return{prompt:"Observa el dise\xF1o a escala 1:1. Estima la altura vertical total desde la placa hasta el punto m\xE1s alto. Puedes usar el visor 3D si tu dispositivo carece de RA.",items:[nr("Altura estimada",t.size[2],Math.max(1,t.size[2]*.1),"Se compara con la extensi\xF3n Z del modelo colocado en la placa.","mm")],estimate:!0};if(n==="fabricaci\xF3n"){let u=["X","Y","Z"],d=u.map(f=>t.risk[f]),p=Math.min(...d);return{prompt:"Inspecciona las tres orientaciones: c\xE1mbialas en Dise\xF1o, \xABPara imprimir\xBB, y recorre las capas en Fabricaci\xF3n. Predice cu\xE1l minimiza la suma de proyecciones de caras descendentes en riesgo. Se admite empate. Explica d\xF3nde pondr\xEDas soporte y qu\xE9 revisar\xEDas en Bambu Studio.",justify:!0,items:[zo("Eje vertical que elegir\xEDas",u,u.map((f,m)=>m).filter(f=>d[f]<=p+.01),"\xC1reas proyectadas: "+u.map((f,m)=>f+" = "+xn(d[m],2)+" mm\xB2").join(" \xB7 ")+". Se aceptan diferencias de hasta 0,01 mm\xB2. El laminador determina el soporte real.")]}}let o=t.beam;if(!o)return{message:"Revisa el caso de carga en Ingenier\xEDa \u2192 C\xE1lculos y vuelve a comprobar."};let l=o.mode==="cant",c=l?"F\xB7a":"F\xB7a\xB7(L\u2212a)/L";return{prompt:"Modelo de viga rectangular "+(l?"en voladizo":"biapoyada")+". L = "+o.L+" mm, a = "+o.a+" mm, F = "+o.F+" N, secci\xF3n b \xD7 h = "+o.b+" \xD7 "+o.h+" mm. Material "+o.material+" ("+o.axis+"), E = "+o.E+" MPa, R = "+o.R+" MPa. "+(o.infill===100?"Secci\xF3n maciza.":"Solo trabajan las pieles: espesor lateral "+xn(o.t)+" mm y por cara superior/inferior "+xn(o.skin)+" mm.")+" Usa las dimensiones y carga indicadas, tambi\xE9n cuando el dise\xF1o abierto sea otro tipo de pieza.",items:[nr("Momento m\xE1ximo",o.M,.05,"M = "+c+".","N\xB7mm"),nr("Tensi\xF3n m\xE1xima",o.stress,.01,"I = (bh\xB3 \u2212 b interior\xB7h interior\xB3)/12 para pieles, o bh\xB3/12 maciza. I = "+xn(o.I)+" mm\u2074. \u03C3 = Mh/(2I).","MPa"),nr("Flecha bajo la carga",o.deflection,.001,l?"\u03B4 = Fa\xB3/(3EI).":"\u03B4 = Fa\xB2(L\u2212a)\xB2/(3EIL).","mm"),nr("Coeficiente de seguridad",o.n,.01,"n = R/\u03C3. El resultado depende del modelo y la direcci\xF3n de impresi\xF3n.","")]}}function pc(n,e,t=0){let i=[],a=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0],s=t*Math.PI/180,o=Math.cos(s),l=Math.sin(s);for(let d of n){let p=[];for(let f=0;f<d.vertices.length;f+=3){let[m,x,h]=d.vertices.slice(f,f+3),g=e==="X"?[-h,x,m]:e==="Y"?[m,-h,x]:[m,x,h],y=[g[0]*o-g[1]*l,g[0]*l+g[1]*o,g[2]];p.push(y),y.forEach((S,_)=>{a[_]=Math.min(a[_],S),r[_]=Math.max(r[_],S)})}for(let f=0;f<d.triangles.length;f+=3){let m=d.triangles.slice(f,f+3).map(C=>p[C]),[x,h,g]=m,y=h.map((C,v)=>C-x[v]),S=g.map((C,v)=>C-x[v]),_=[y[1]*S[2]-y[2]*S[1],y[2]*S[0]-y[0]*S[2],y[0]*S[1]-y[1]*S[0]],M=Math.hypot(..._);M>1e-10&&i.push({p:m,area:M/2,nz:_[2]/M,mid:(x[2]+h[2]+g[2])/3})}}let c=0,u=0;for(let d of i)c+=d.area,d.over=d.mid>a[2]+.001&&d.nz<-Math.SQRT1_2-1e-6,d.over&&(u+=d.area*-d.nz);return{faces:i,area:c,risk:u,low:a,size:r.map((d,p)=>d-a[p])}}function _h(n,e,t,i,a,r,s,o,l){let c=Math.min(n,e*t*i),u=c+(n-c)*a/100;return{mass:u*r/1e3,metres:u/(Math.PI*(1.75/2)**2)/1e3,minutes:(u/s+o*l)/60}}function D1(n,e,t,i=!1,a=[]){let r=n.getContext("2d"),s=n.width,o=n.height;r.fillStyle="#102c32",r.fillRect(0,0,s,o);let l=Math.min((s-40)/Math.max(.1,e.size[0]),(o-40)/Math.max(.1,e.size[1])),c=u=>[(u[0]-e.low[0]-e.size[0]/2)*l+s/2,o/2-(u[1]-e.low[1]-e.size[1]/2)*l];for(let u of e.faces){let d=[];for(let p=0;p<3;p++){let f=u.p[p],m=u.p[(p+1)%3];if(f[2]>t==m[2]>t)continue;let x=(t-f[2])/(m[2]-f[2]);d.push(c(f.map((h,g)=>h+x*(m[g]-h))))}d.length===2&&(r.strokeStyle=u.over?"#ffc66a":i?"#ff8993":"#77ddc7",r.lineWidth=3,r.beginPath(),r.moveTo(...d[0]),r.lineTo(...d[1]),r.stroke())}for(let[u,d]of a)r.strokeStyle="#e485ff",r.lineWidth=2,r.beginPath(),r.moveTo(...c(u)),r.lineTo(...c(d)),r.stroke()}function L1(n,e,t){if(t<n.low[2])return[];function i(o){let l=[];for(let c of n.faces){let u=[];for(let d=0;d<3;d++){let p=c.p[d],f=c.p[(d+1)%3];if(p[2]>o==f[2]>o)continue;let m=(o-p[2])/(f[2]-p[2]);u.push([p[0]+m*(f[0]-p[0]),p[1]+m*(f[1]-p[1])])}u.length===2&&l.push(u)}return l}let a=i(e),r=i(t),s=[];for(let o=0;o<2;o++){let l=1-o,c=(d,p)=>d.filter(([f,m])=>f[l]>p!=m[l]>p).map(([f,m])=>f[o]+(m[o]-f[o])*(p-f[l])/(m[l]-f[l])).sort((f,m)=>f-m),u=Math.max(.3,n.size[l]/80);for(let d=n.low[l]+u/2;d<n.low[l]+n.size[l];d+=u){let p=c(a,d),f=c(r,d);for(let m=1;m+1<f.length;m+=2){let x=f[m],h=f[m+1];if(!(h-x<=20)){for(let g=0;g+1<p.length;g+=2)if(p[g]<x&&p[g+1]>h){s.push(o===0?[[x,d],[h,d]]:[[d,x],[d,h]]);break}}}}}return s}var Ra={PLA:{name:"Bambu PLA Basic",rho:1.24,XY:[2750,76],Z:[2370,59]},PETG:{name:"Bambu PETG HF",rho:1.28,XY:[2050,64],Z:[1810,48]},ABS:{name:"Bambu ABS",rho:1.05,XY:[1880,62],Z:[1590,39]}};function N1({L:n,a:e,b:t,h:i,F:a,t:r,skin:s,infill:o,axis:l,material:c,support:u}){if(![n,e,t,i,a,r,s,o].every(Number.isFinite)||Math.min(n,e,t,i,a,r,s)<=0||e>n||u==="simple"&&e===n||o<0||o>100)throw Error("Revisa las dimensiones y sit\xFAa la fuerza dentro del tramo cargado.");let[d,p]=Ra[c][l],f=t*i**3/12,m=Math.max(0,t-2*r)*Math.max(0,i-2*s)**3/12,x=o===100?f:f-m,h=u==="simple"?a*e*(n-e)/n:a*e,g=u==="simple"?a*e*e*(n-e)**2/(3*d*x*n):a*e**3/(3*d*x),y=h*i/(2*x);return{I:x,M:h,stress:y,deflection:g,n:p/y,E:d,R:p}}var We=n=>document.getElementById(n),yn=(n,e=2)=>n.toLocaleString("es-ES",{maximumFractionDigits:e}),Wi=(n,e,t,i,a,r)=>"<label>"+e+' <input id="'+n+'" type="number" value="'+t+'" min="'+i+'" max="'+a+'" step="'+r+'"></label>',jn=n=>We(n).valueAsNumber,e0=(n,e,t)=>"<label>"+e+' <select id="'+n+'">'+t.map(([i,a])=>'<option value="'+i+'">'+a+"</option>").join("")+"</select></label>",U1=We("fabricaci\xF3n"),i0=We("c\xE1lculos");U1.insertAdjacentHTML("beforeend",'<article class="p2"><h2>Secci\xF3n por capas</h2><p id="layerPlate"></p><canvas id="layerView" width="700" height="320"></canvas><div class="actions"><button id="play">Reproducir</button><label>Capa <input id="layerNo" type="range" min="1" value="1"></label><output id="layerText"></output></div><small>Contorno a media capa. Verde: secci\xF3n. \xC1mbar: cara descendente con inclinaci\xF3n superior a 45\xB0 respecto a la vertical. Violeta: candidato a puente superior a 20 mm entre apoyos. Rosa: pared nominal fina del casquillo o distanciador.</small></article><article class="p2"><h2>Comparar los tres ejes</h2><div id="comparison"></div><h2>Avisos y ajustes de laminado</h2><ul id="warnings"></ul></article>');i0.querySelector("article").innerHTML='<h2>Consumo estimado</h2><div class="pinputs">'+Wi("fill","Relleno (%)",20,0,100,1)+Wi("loops","Per\xEDmetros",3,1,15,1)+Wi("density","Densidad (g/cm\xB3)",1.24,.1,5,.01)+Wi("flow","Caudal medio (mm\xB3/s)",6,.1,60,.1)+Wi("delay","Tiempo auxiliar (s/capa)",2,0,120,.1)+'</div><p id="usage"></p><small>Confirma material, soportes y tiempo con la previsualizaci\xF3n de Bambu Studio.</small>';i0.insertAdjacentHTML("beforeend",'<article class="p2"><h2>\xBFAguanta?</h2><p>Modela el brazo recto de un soporte como una viga rectangular. Introduce las cotas de su secci\xF3n cr\xEDtica y la distancia hasta la carga. Ganchos curvos, abrazaderas, tornillos y concentraciones de tensi\xF3n requieren otro modelo.</p><div class="pinputs">'+e0("support","Apoyo",[["cant","Voladizo"],["simple","Biapoyada"]])+e0("mat","Filamento de referencia",Object.entries(Ra).map(([n,e])=>[n,e.name]))+e0("axis","Eje longitudinal de la viga",[["XY","Paralelo a las capas (XY)"],["Z","Perpendicular a las capas (Z)"]])+Wi("L","Longitud libre o luz L (mm)",100,1,1e3,.1)+Wi("a","Posici\xF3n de la carga a (mm)",50,.1,1e3,.1)+Wi("b","Ancho b (mm)",20,.1,500,.1)+Wi("h","Canto h (mm)",8,.1,500,.1)+Wi("F","Fuerza F (N)",10,.01,1e4,.01)+Wi("skins","Capas en cada cara superior e inferior",4,1,100,1)+Wi("target","Coeficiente objetivo del ejercicio",2,1,20,.1)+'</div><p id="verdict" role="status"></p><canvas id="momentPlot" width="740" height="100" style="width:100%;max-width:740px" aria-label="Momento flector a lo largo de la viga"></canvas><details><summary>Informe de c\xE1lculo paso a paso</summary><pre id="steps"></pre><button id="printBeam">Imprimir informe / Guardar PDF</button></details><p><a href="./metodo.html">M\xE9todo, l\xEDmites y referencias t\xE9cnicas</a></p></article>');var F1=["fill","loops","density","flow","delay","skins","L","a","b","h","F","target","support","mat","axis"],ko=null,a0=()=>ko,B1=()=>{};function rC(){Zt&&(Zt.analysis={...Zt.analysis?.up?{up:Zt.analysis.up}:{},...Object.fromEntries(F1.map(n=>[n,We(n).value])),designMaterial:Zt.material},B1())}var Zt,da,Go,t0,bh,n0=!1,O1;function Sh(){clearInterval(bh),bh=null,We("play").textContent="Reproducir"}var z1=()=>Go?.modelo||da.Z,sC=()=>(Go?.altos||[da.Z.size[2]]).reduce((n,e)=>n+Math.max(1,Math.ceil((e-1e-7)/Zt.layer)),0);function r0(){if(!da)return;let n=z1(),e=+We("layerNo").value,t=Zt.layer,i=(Math.min(e*t,n.size[2])+(e-1)*t)/2,a=L1(n,n.low[2]+i,n.low[2]+(e-1.5)*t);D1(We("layerView"),n,n.low[2]+i,n0,a),We("layerText").textContent=e+" / "+We("layerNo").max+" \xB7 Z "+yn(i)+" mm"+(a.length?" \xB7 Puente largo: revisa la direcci\xF3n de extrusi\xF3n y los soportes.":"")}function s0(){if(ko=null,We("momentPlot").getContext("2d").clearRect(0,0,740,100),!da)return;let n=z1(),e=c=>Math.max(1,Math.ceil((c.size[2]-1e-7)/Zt.layer));We("layerNo").max=e(n);let t=((Zt.values.outer??Zt.values.flat)-Zt.values.bore)/2;n0=Number.isFinite(t)&&t<2*Zt.nozzle,r0();let a=["fill","loops","density","flow","delay","skins","L","a","b","h","F","target"].find(c=>!We(c).validity.valid||!Number.isFinite(jn(c)));if(a){We("usage").textContent=We("verdict").textContent="Revisa el valor de "+We(a).parentElement.textContent.trim(),We("steps").textContent=We("comparison").textContent=We("warnings").textContent="";return}let r=(c,u)=>_h(t0,c.area,Zt.nozzle,jn("loops"),jn("fill"),jn("density"),jn("flow"),u,jn("delay")),s=r(da.Z,sC());ko={mass:s.mass,risk:Object.fromEntries(Object.entries(da).map(([c,u])=>[c,u.risk])),size:n.size},We("usage").textContent="Volumen CAD: "+yn(t0/1e3)+" cm\xB3 \xB7 Material: \u2248 "+yn(s.mass)+" g \xB7 Filamento \xD8 1,75: \u2248 "+yn(s.metres)+" m \xB7 Tiempo base: \u2248 "+yn(s.minutes,1)+" min.",We("comparison").innerHTML="<table><caption>Comparaci\xF3n para un esfuerzo longitudinal en X del modelo</caption><tr><th>Vertical</th><th>Proyecci\xF3n de caras en riesgo\xB9</th><th>Tiempo base</th><th>Flexi\xF3n de probeta\xB2</th></tr>"+Object.entries(da).map(([c,u])=>"<tr><td>"+c+"</td><td>"+yn(u.risk)+" mm\xB2</td><td>"+yn(r(u,e(u)).minutes,1)+" min</td><td>"+Ra[We("mat").value][c==="X"?"Z":"XY"][1]+" MPa</td></tr>").join("")+"</table><small>\xB9 Suma geom\xE9trica; puede contar proyecciones superpuestas. \xB2 Referencia del filamento seleccionado en C\xE1lculos. La tabla sirve para estudiar los tres ejes del modelo. La postura con la que se imprime est\xE1 en Dise\xF1o, \xABPara imprimir\xBB.</small>";let o=[];for(let{nombre:c,texto:u}of Go?.cuerpos||[])u.estado!=="bien"&&o.push((u.estado==="mal"?"Error \xB7 ":"Advertencia \xB7 ")+c+". "+u.frases.join(" "));n0&&o.push("Advertencia \xB7 Pared de "+yn(t)+" mm, inferior a dos di\xE1metros de boquilla. Aumenta el exterior o reduce el agujero."),Zt.values.depth&&Zt.values.depth<Zt.layer&&o.push("Advertencia \xB7 El detalle es menor que una capa. Aumenta su altura."),(Zt.tolerance<.05||Zt.tolerance>.5)&&o.push("Informaci\xF3n \xB7 Holgura fuera del intervalo de la galga. Mide una probeta espec\xEDfica."),o.push("Ajustes iniciales \xB7 "+jn("loops")+" per\xEDmetros y "+jn("fill")+" % de relleno. Valora brim cuando la base sea estrecha y soportes donde el laminador confirme zonas sin apoyo."),We("warnings").replaceChildren(...o.map(c=>{let u=document.createElement("li");u.textContent=c+" ";let d=document.createElement("a");return d.href="./docs/glosario.html#"+(c.toLowerCase().includes("pared")?"pared":c.includes("holgura")||c.includes("Holgura")?"holgura":/soportes|puente/.test(c)?"voladizo":"laminado"),d.textContent="Glosario",u.append(d),u}));let l=Object.fromEntries(["L","a","b","h","F"].map(c=>[c,jn(c)]));try{let c=jn("loops")*Zt.nozzle,u=jn("skins")*Zt.layer,d=We("support").value;if(Zt.id==="viga"&&l.L>Zt.values.length)throw Error("La luz libre supera la longitud f\xEDsica de la probeta.");let p=N1({...l,t:c,skin:u,infill:jn("fill"),axis:We("axis").value,material:We("mat").value,support:d});ko.beam={...p,...l,mode:d,axis:We("axis").value,material:We("mat").value,infill:jn("fill"),t:c,skin:u};let f=l.L/l.h<10||p.deflection/l.L>.05;ko.beam.withinModel=!f,We("verdict").textContent=(f?"Revisar hip\xF3tesis de esbeltez o peque\xF1a flecha":p.n>=jn("target")?"Cumple el margen del ejercicio en flexi\xF3n":"Margen insuficiente en flexi\xF3n")+" \xB7 n = "+yn(p.n)+" \xB7 \u03C3 = "+yn(p.stress)+" MPa \xB7 flecha bajo la carga = "+yn(p.deflection,3)+" mm.";let m=We("momentPlot").getContext("2d");m.fillStyle="#122c32",m.fillRect(0,0,740,100);for(let x=0;x<700;x++){let h=l.L*x/699,g=d==="simple"?l.F*(l.L-l.a)*h/l.L-l.F*Math.max(0,h-l.a):l.F*Math.max(0,l.a-h),y=Math.max(0,Math.min(1,g/p.M));m.fillStyle="hsl("+(158-150*y)+" 74% 58%)",m.fillRect(20+x,63-32*y,1,3+32*y)}m.fillStyle="white",m.font="16px sans-serif",m.fillText("Momento flector \xB7 m\xE1ximo "+yn(p.M)+" N\xB7mm",20,20),m.fillText("0 mm",20,91),m.fillText(yn(l.L)+" mm",650,91),We("steps").textContent=["1. "+Ra[We("mat").value].name+" \xB7 direcci\xF3n "+We("axis").value+" \xB7 E de flexi\xF3n = "+p.E+" MPa \xB7 resistencia de probeta R = "+p.R+" MPa.","2. L = "+l.L+" mm; a = "+l.a+" mm; F = "+l.F+" N; secci\xF3n b \xD7 h = "+l.b+" \xD7 "+l.h+" mm.","3. I exterior = bh\xB3/12. "+(jn("fill")===100?"Secci\xF3n maciza ideal.":"Solo trabajan las pieles continuas: se resta el rect\xE1ngulo interior. Pared lateral "+yn(c)+" mm; piel superior/inferior "+yn(u)+" mm.")+" I = "+yn(p.I)+" mm\u2074.","4. M m\xE1ximo = "+(d==="simple"?"Fa(L\u2212a)/L":"Fa")+" = "+yn(p.M)+" N\xB7mm.","5. \u03C3 m\xE1xima nominal = Mh/(2I) = "+yn(p.stress)+" MPa.","6. Flecha en a = "+(d==="simple"?"Fa\xB2(L\u2212a)\xB2/(3EIL)":"Fa\xB3/(3EI)")+" = "+yn(p.deflection,4)+" mm.","7. n = R/\u03C3 = "+yn(p.n)+". Objetivo docente = "+jn("target")+".",We("verdict").textContent,"Carga est\xE1tica, material el\xE1stico equivalente, secci\xF3n constante. El resultado excluye fatiga, fluencia, entallas y fallo de uniones."].join(`

`)}catch(c){We("verdict").textContent=c.message,We("steps").textContent=""}}We("printBeam").onclick=()=>{We("steps").textContent&&window.print()};We("layerNo").oninput=r0;We("play").onclick=()=>{if(bh){Sh();return}da&&(+We("layerNo").value>=+We("layerNo").max&&(We("layerNo").value=1),We("play").textContent="Pausar",bh=setInterval(()=>{if(U1.hidden||+We("layerNo").value>=+We("layerNo").max){Sh();return}We("layerNo").value=+We("layerNo").value+1,r0()},90))};i0.addEventListener("input",()=>{s0(),rC()});function k1(){ko=null,da=null,Go=null,Sh();for(let e of["layerPlate","comparison","usage","steps","warnings","layerText","verdict"])We(e).textContent="";let n=We("layerView");n.getContext("2d").clearRect(0,0,n.width,n.height)}function G1(n,e,t,i){if(B1=i,Go=null,Zt=n,t0=t,da=Object.fromEntries(["Z","X","Y"].map(a=>[a,pc(e,a,n.rotation)])),O1!==n.material){let a=n.material==="ABS/ASA"?"ABS":n.material;Ra[a]?(We("mat").value=a,We("density").value=Ra[a].rho):We("density").value="",We("density").parentElement.title="Confirma la densidad en la ficha de tu bobina.",O1=n.material}if(n.id==="viga"&&(We("b").value=n.values.width,We("h").value=n.values.height,n.analysis||(We("L").value=n.values.length-10,We("a").value=We("L").value)),n.analysis&&typeof n.analysis=="object")for(let a of F1){if(n.id==="viga"&&["b","h"].includes(a)||["density","mat"].includes(a)&&n.analysis.designMaterial!==n.material)continue;let r=n.analysis[a],s=We(a);typeof r!="string"||r.length>40||s.tagName==="SELECT"&&!Array.from(s.options).some(o=>o.value===r)||(s.value=r)}We("b").disabled=We("h").disabled=n.id==="viga",s0()}function H1(n,e,t,i){da&&(Sh(),Zt=n,Go={modelo:pc(i,"Z"),altos:e.placas.map(a=>Math.max(...a.map(r=>{let s=e.cuerpos[r.cuerpo];return s.medidas.find(o=>o.clave===s.clave).tam[2]}))),cuerpos:e.cuerpos},We("layerPlate").textContent=e.placas.length>1?"Placa "+(t+1)+" de "+e.placas.length+". C\xE1mbiala en Dise\xF1o, \xABPara imprimir\xBB.":"",We("layerNo").value=1,s0())}var Nt=n=>document.getElementById(n),oi=(n,e)=>{let t=document.createElement(n);return e!==void 0&&(t.textContent=e),t},V1={reto:"Reto de dise\xF1o",plano:"Vistas y cotas",resistencia:"Resistencia de materiales",calidad:"Control dimensional",fabricaci\u00F3n:"Orientaci\xF3n y soportes",ra:"Estimaci\xF3n en realidad aumentada",quiz:"Cuestionario de la plantilla"};function W1({abrirArchivo:n,getState:e,isValid:t,navigate:i,start:a,openAR:r,key:s}){let o=Nt("ejercicios");o.innerHTML='<h1>Ejercicios</h1><article><div class="pinputs"><label>Actividad<select id="study-kind"></select></label><label>C\xF3digo de variante<input id="study-code" maxlength="60" value="Aula" autocomplete="off"></label></div><p id="study-model"></p><h2 id="study-title"></h2><p id="study-prompt"></p><div class="actions" id="study-tools"></div><form id="study-form"><div id="study-answers"></div><button class="primary" id="study-check">Comprobar</button></form><div id="study-feedback" role="status"></div><div class="actions"><button id="study-retry" hidden>Volver a intentar</button></div></article><article><div class="actions"><label class="button">Abrir un reto JSON<input type="file" id="reto-import" accept=".json" hidden></label><button type="button" id="irTareas">Crear una tarea para clase</button></div><p id="reto-message" role="status"></p><p><a href="./docs/fase7.html">Gu\xEDa docente y actividades de ejemplo</a> \xB7 <a href="./docs/glosario.html">Glosario CAD y fabricaci\xF3n</a></p><p>Retos de ejemplo: <a href="./ejemplos/reto-nano.json" download>Carcasa Nano (JSON)</a> \xB7 <a href="./ejemplos/reto-viga.json" download>Probeta de flexi\xF3n (JSON)</a></p></article>';let l=Nt("study-kind"),c=Nt("study-code"),u=Nt("study-tools"),d=Nt("study-answers"),p=Nt("study-feedback"),f="Inicio",m=C1,x=!1,h=[],g=[],y=!1,S=!1;try{m=Bo(JSON.parse(localStorage.getItem(s+"-reto")))}catch{}for(let[O,w]of Object.entries(V1))l.add(new Option(w,O));let _=(O,w,L)=>{let z=oi("button",w);return z.type="button",z.onclick=L,O.append(z),z},M=(O,w)=>_(u,O,w);function C(O){x=O,Nt("exerciseToggle").setAttribute("aria-checked",String(O)),document.body.classList.toggle("exercise-active",O),document.body.dataset.lesson=O?l.value:"",Nt("exercise-return").hidden=!O}function v(O){l.value=O,C(!0),i("Ejercicios")}let A=oi("button","Volver al ejercicio");A.id="exercise-return",A.hidden=!0,A.onclick=()=>v(l.value),Nt("subsections").after(A);let B={Inicio:"reto",Dise\u00F1o:"reto",Fabricaci\u00F3n:"fabricaci\xF3n",C\u00E1lculos:"resistencia",Plano:"plano",Calidad:"calidad",Descargas:"quiz",Acerca:"quiz"};Nt("exerciseToggle").onclick=()=>{x?(C(!1),f==="Ejercicios"&&i("Dise\xF1o")):v(B[f]||l.value)};function P(){C(!0),d.replaceChildren(),p.replaceChildren(),u.replaceChildren(),h=[],g=[],y=!1,S=!1,Nt("study-retry").hidden=!0,Nt("study-check").hidden=!0;let O=e(),w=hn(O.id,O.values),L=l.value;if(Nt("study-model").textContent="Dise\xF1o abierto \xB7 "+w.name,Nt("study-title").textContent=L==="reto"?m.title:V1[L],!t()){Nt("study-prompt").textContent="Esperando un s\xF3lido v\xE1lido. Si hay un error de geometr\xEDa, revisa las cotas en Taller.";return}if(L==="reto"){let z=vh(m.template);g=R1(m,c.value),Nt("study-prompt").textContent=m.task;let I=oi("ul");for(let G of g)I.append(oi("li",z[G.metric]+" "+G.op+" "+xn(G.value)));m.component&&I.append(oi("li","Incluir la ficha Arduino Nano y utilizar cierre por labio.")),d.append(I);let X=wn.find(G=>G.id===m.template);if(M("Preparar dise\xF1o inicial \xB7 "+X.name,()=>a(X,m.component)),O.id!==X.id){d.append(oi("p","Para comprobar este reto abre la plantilla "+X.name+"."));return}M("Editar mi dise\xF1o",()=>i("Dise\xF1o")),y=!0}else{let z=P1(L,{s:O,t:w,a:a0(),f:_1(),code:c.value});if(Nt("study-prompt").textContent=z.prompt||z.message,z.need&&M("Abrir placa de pr\xE1ctica",()=>a(wn.find(I=>I.id===z.need))),!z.items){z.need||M("Revisar ajustes",()=>i(L==="calidad"?"Calidad":"C\xE1lculos"));return}L==="ra"&&M("Ver en realidad aumentada",r),["plano","ra","fabricaci\xF3n"].includes(L)&&M("Inspeccionar en 3D",()=>i("Dise\xF1o")),L==="fabricaci\xF3n"&&M("Examinar las capas",()=>i("Fabricaci\xF3n")),L==="resistencia"&&M("Ajustar el caso de carga",()=>i("C\xE1lculos")),L==="calidad"&&M("Elegir cota cr\xEDtica",()=>i("Calidad")),h=z.items,y=z.justify;for(let[I,X]of h.entries()){let G=oi("label",X.label+(X.unit?" ("+X.unit+")":"")),W=oi(X.options?"select":"input");X.options?(W.add(new Option("Elige una respuesta","")),X.options.forEach((Z,ne)=>W.add(new Option(Z,ne)))):(W.type="text",W.inputMode="decimal",G.append(oi("small",z.estimate?"Margen: 10 % o 1 mm, el mayor.":"Margen de correcci\xF3n: \xB1"+xn(X.tol)+" "+X.unit))),W.required=!0,W.id="respuesta-"+I,G.append(W),d.append(G)}}if(y){let z=oi("label","Justificaci\xF3n del montaje o del laminado (revisi\xF3n docente)"),I=oi("textarea");I.id="study-reason",I.required=!0,I.maxLength=1500,z.append(I),d.append(z)}S=!0,Nt("study-check").hidden=!1}function U(O){if(O.preventDefault(),!S||!t())return;let w=[],L=0,z=e();if(l.value==="reto"){let G=a0(),W=z.values,Z=vh(z.id),ne=g.map(ue=>{let E=ue.metric==="mass"?G?.mass:ue.metric==="safety"?G?.beam?.withinModel?G.beam.n:void 0:W[ue.metric];return[I1(E,ue.op,ue.value),Z[ue.metric]+": "+(Number.isFinite(E)?xn(E):"sin c\xE1lculo v\xE1lido")+" (objetivo "+ue.op+" "+xn(ue.value)+")."]});if(m.component){ne.push([W.closure==="Labio","Cierre por labio."]);let ue=hi.find(E=>E.id===m.component);ne.push([z.placements?.some(E=>E.component.id===ue.id&&["w","d","h"].every(D=>E.component[D]===ue[D])),"Ficha y envolvente de "+ue.name+"."])}for(let[ue,E]of ne)ue&&L++,w.push((ue?"Cumple. ":"Revisa. ")+E)}else for(let[G,W]of h.entries()){let Z=Nt("respuesta-"+G),ne=Z.value.trim(),ue=Number(ne.replace(",","."));if(!W.options&&(!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(ne)||!Number.isFinite(ue))){Z.focus(),p.textContent="Introduce un n\xFAmero v\xE1lido en \xAB"+W.label+"\xBB.";return}let E=W.options?W.correct.includes(ue):Math.abs(ue-W.value)<=W.tol+1e-9;E&&L++,w.push((E?"Correcto. ":"Revisa. ")+W.label+" \u2192 "+(W.options?W.correct.map(D=>W.options[D]).join(" / "):xn(W.value,5)+" "+W.unit)+". "+W.why)}p.replaceChildren(oi("h3",L+" de "+w.length+" criterios cumplidos"));let I=oi("ul");w.forEach(G=>I.append(oi("li",G))),p.append(I),y&&p.append(oi("p","Para la revisi\xF3n docente: "+Nt("study-reason").value));let X={plano:"Plano",resistencia:"C\xE1lculos",fabricaci\u00F3n:"Fabricaci\xF3n",calidad:"Calidad",ra:"Dise\xF1o",reto:"C\xE1lculos"}[l.value];X&&_(p,"Consultar resultados en "+X,()=>{C(!1),i(X)}),Nt("study-check").hidden=!0,Nt("study-retry").hidden=!1,d.querySelectorAll("input,select,textarea").forEach(G=>G.disabled=!0)}return Nt("study-form").onsubmit=U,l.onchange=P,c.oninput=P,Nt("study-retry").onclick=P,Nt("irTareas").onclick=()=>{i("Tareas");let O=Nt("tarea-editor");O.open=!0,O.querySelector("summary").focus()},Nt("reto-import").onchange=async O=>{let w=O.target.files[0];if(O.target.value="",!!w)try{Nt("reto-message").textContent="",await n(w)}catch(L){Nt("reto-message").textContent=L.message}},{opened(O){f=O,O==="Ejercicios"&&P()},changed(){o.hidden||P()},reto:O=>{m=O;try{localStorage.setItem(s+"-reto",JSON.stringify(O))}catch{}v("reto"),Nt("reto-message").textContent="Reto abierto: \xAB"+O.title+"\xBB."},get active(){return x}}}var Ct=n=>document.getElementById(n),X1="Cotas3D-componentes-v1";function q1(){try{return JSON.parse(localStorage.getItem(X1)||"[]").filter(n=>{try{return tl(n),!0}catch{return!1}})}catch{return[]}}function j1(n,e,t){let i=document.createElement("details");i.open=!0,i.id="componentPanel",Ct("fields").closest("details").before(i),i.innerHTML='<summary>Biblioteca y montaje</summary><p>Medidas orientativas; comprueba con el calibre tu modelo concreto.</p><label>Ficha <select id="catalogue"></select></label> <button id="addBoard">A\xF1adir a la caja</button><label>Componente colocado <select id="placed"></select></label><div class="pinputs" id="compFields"></div><div class="actions"><label><input type="checkbox" id="c-window"> Abrir la pared frente al conector</label><button id="applyBoard">Aplicar cambios</button><button id="removeBoard">Retirar</button><button id="newBoard">Nueva ficha</button><button id="saveBoard">Guardar como ficha propia</button><button id="exportBoard">Exportar ficha JSON</button><label class="button">Importar ficha JSON<input type="file" id="importBoard" accept=".json" hidden></label></div><p id="compMessage" role="status"></p>';let a=[["name","Modelo o variante"],["source","Fuente o medici\xF3n"],["w","Largo X (mm)"],["d","Ancho Y (mm)"],["h","Altura total (mm)"],["holes","Centros PCB (x,y; x,y) en mm"],["port","Ancho del conector (0 si no hay)"],["portH","Alto del conector"],["portY","Centro Y del conector"],["portZ","Altura de su base sobre el PCB"],["keep","Espacio para cable (mm)"],["x","Posici\xF3n X"],["y","Posici\xF3n Y"],["turn","Giro (0, 90, 180, 270\xB0)"]];for(let[x,h]of a){let g=document.createElement("label");g.textContent=h;let y=document.createElement("input");y.id="c-"+x,["name","source","holes"].includes(x)||(y.type="number",y.step="any");let S=document.createElement("small");S.className="field-error",S.id="error-c-"+x,y.setAttribute("aria-describedby",S.id),g.append(y,S),Ct("compFields").append(g)}let r=0,s=[];function o(){s=[...hi,...q1()],Ct("catalogue").replaceChildren(...s.map((x,h)=>new Option(x.name,h)))}function l(){t(!1),u();let x=n().placements?.[r]||Fa();Ct("c-window").checked=x.component.window!==!1;for(let[h]of a)Ct("c-"+h).value=h==="holes"?x.component.holes.map(g=>g.join(",")).join("; "):x[h]??x.component[h]}function c(){let x={id:"medido",window:Ct("c-window").checked},h={component:x};for(let[g]of a){let y=Ct("c-"+g);["x","y","turn"].includes(g)?h[g]=y.valueAsNumber:g==="holes"?x.holes=y.value.trim()?y.value.split(";").map(S=>S.trim().split(",").map(_=>_.trim()?Number(_):NaN)):[]:x[g]=y.type==="number"?y.valueAsNumber:y.value.trim()}return tl(x),Ni([h],8,2),h}function u(){for(let[x]of a)Ct("c-"+x).removeAttribute("aria-invalid"),Ct("error-c-"+x).textContent=""}let d;Ct("compFields").addEventListener("input",x=>{d=x.target.id.slice(2),t(!0)}),Ct("c-window").onchange=()=>t(!0);function p(x,h){Ct(x).onclick=()=>{u();try{h(),Ct("compMessage").textContent="Cambios registrados."}catch(g){Ct("compMessage").textContent=g.message;let y=g.campos?.includes(d)?d:g.campos?.[0];Ct("error-c-"+y)&&(Ct("error-c-"+y).textContent=g.message,Ct("c-"+y).setAttribute("aria-invalid","true"),Ct("c-"+y).focus())}}}function f(x){let h=n();Ni(x,h.values.margin,h.values.wall),e({...h,placements:x})}p("applyBoard",()=>{let x=[...n().placements];x[r]=c(),f(x)}),p("addBoard",()=>{let x=n().placements,h=s[+Ct("catalogue").value],g=Math.max(0,...x.map(y=>y.x+(y.turn%180?y.component.d:y.component.w)))+5;r=x.length,f([...x,{component:structuredClone(h),x:g,y:0,turn:0}])}),p("removeBoard",()=>{let x=n().placements.filter((h,g)=>g!==r);if(!x.length)throw Error("A\xF1ade otra ficha antes de retirar la \xFAltima.");r=0,f(x)});function m(x){tl(x);let h=q1().filter(g=>g.name!==x.name);h.push(x),localStorage.setItem(X1,JSON.stringify(h)),o(),Ct("catalogue").value=s.length-1}return Ct("newBoard").onclick=()=>{t(!0);let x={name:"",source:"Medici\xF3n con calibre",w:30,d:20,h:8,holes:"",port:0,portH:0,portY:10,portZ:0,keep:0,x:0,y:0,turn:0};for(let[h,g]of Object.entries(x))Ct("c-"+h).value=g;Ct("c-window").checked=!1,Ct("c-name").focus(),Ct("compMessage").textContent="Completa la ficha, gu\xE1rdala y pulsa A\xF1adir a la caja."},p("saveBoard",()=>m(c().component)),p("exportBoard",()=>wi(new Blob([JSON.stringify(c().component,null,2)],{type:"application/json"}),"componente.json")),Ct("importBoard").onchange=async x=>{try{let h=x.target.files[0];if(!h)return;if(h.size>5e4)throw Error("Ficha demasiado grande.");m(JSON.parse(await h.text())),Ct("compMessage").textContent="Ficha importada. Pulsa A\xF1adir a la caja."}catch(h){Ct("compMessage").textContent=h.message}x.target.value=""},Ct("placed").onchange=()=>{r=+Ct("placed").value,l()},o(),()=>{let x=n();i.hidden=x.id!=="carcasa",!i.hidden&&(r=Math.min(r,x.placements.length-1),Ct("placed").replaceChildren(...x.placements.map((h,g)=>new Option(g+1+". "+h.component.name,g))),Ct("placed").value=r,l())}}function Y1(n){let e=n.values,t=Ni(n.placements,e.margin,e.wall),i=ug(t);for(let a of t.parts){if(a.holes.length||i.push(a.component.name+": ficha sin agujeros de montaje; define una sujeci\xF3n compatible."),a.component.port&&a.component.window!==!1){let r={0:a.x,90:a.y,180:t.W-a.x-a.w,270:t.D-a.y-a.d}[a.turn];i.push(a.component.name+": distancia del conector al exterior "+r.toFixed(1)+" mm. Comprueba alcance del enchufe y acceso a la ventana.")}if(a.component.port&&a.component.window===!1){let[r,s]=a.socket,o=a.component;({0:r-e.wall,90:s-e.wall,180:t.W-e.wall-r,270:t.D-e.wall-s})[a.turn]<o.keep&&i.push(o.name+": la pared invade la reserva interior del cable; aumenta el margen.")}if(e.closure==="Tornillos"){let r=Number(e.screw.slice(1)),s=Math.max((e.insert==="Inserto t\xE9rmico"?e.insertD:r*.82)/2+1.5,3),o=e.wall+s-.4;for(let l of[o,t.W-o])for(let c of[o,t.D-o])Math.hypot(l-Math.max(a.x,Math.min(l,a.x+a.w)),c-Math.max(a.y,Math.min(c,a.y+a.d)))<s&&i.push(a.component.name+": un poste de cierre invade la envolvente; aumenta el margen.")}}return i}import{PROJECT as ui}from"./js/config.js";var Ci=(n,e,t)=>{let i=document.createElement(n);return e&&(i.textContent=e),t&&(i.className=t),i};function $1({host:n,getState:e,commit:t,field:i,marcar:a,avisar:r}){let s=null,o="",l=new Map,c=(h,g,y)=>{let S=Ci("button",h);return S.type="button",g&&S.setAttribute("aria-label",g),S.onclick=y,S},u=(h,g)=>i(h,{...g,label:(g.corto||g.label)+(typeof g.value=="number"&&g.step!==1&&!g.id.endsWith("_ang")?" (mm)":"")},e().values[g.id],(y,S)=>{g.id==="base"?y.values=ol(y.values,S):g.id.endsWith("_face")?y.values=Sg(y.values,g.n,S):y.values[g.id]=S});function d(){a(s===null?[]:Rg(e().values,s))}function p(){let h=e();for(let[y,S]of l)en(h.values).includes(y)&&(S.textContent=qs(h.values,y));let g=n.querySelector(".avisos-libre");g&&g.replaceChildren(...Ig(h.values,h.nozzle,h.material).map(y=>Ci("li",y)))}function f(h){n.querySelector(h)?.focus()}function m(h){let g=e();try{let{values:y,n:S}=Ag(g.values,h,g.ultima_operacion),_=s;if(s=S,!t({...g,values:y,ultima_operacion:S})){s=_;return}r(qt(y,S)+": "+qs(y,S)+". Ajusta sus cotas.");let M=n.querySelector('[data-operacion="'+S+'"]');M?.scrollIntoView({block:"nearest"}),M?.querySelector("input,select")?.focus({preventScroll:!0})}catch(y){r(y.message)}}function x(){let{values:h,...g}=e(),y=Vs(h),S=P=>xa(h,P.id);en(h).includes(s)||(s=null),n.replaceChildren(),l.clear();let _=(P,U)=>{let j=Ci("fieldset","","grupo-libre");j.append(Ci("legend",P)),n.append(j);for(let O of y.filter(w=>U(w)&&S(w)))u(j,O);return j},M=P=>/^(inner|corner|top|bottom)R?$/.test(P.id);_("Base",P=>!P.n&&!/^op/.test(P.id)&&!M(P)),_("Bordes",M);let C=_("Operaciones",()=>!1),v=Ci("ol","","operaciones");for(let P of en(h)){let U=Ci("li"),j=Ci("div","","operacion"),O=Ci("div"),w=Ci("small",qs(h,P));U.dataset.operacion=P,l.set(P,w),O.append(Ci("strong",qt(h,P)),w);let L=c(s===P?"Cerrar":"Editar",(s===P?"Cerrar ":"Editar ")+qt(h,P),()=>{s=s===P?null:P,x(),d(),f('[data-operacion="'+P+'"] button')});L.setAttribute("aria-expanded",String(s===P));let z=c("Quitar","Quitar "+qt(h,P),()=>{let I=qt(h,P);s===P&&(s=null);let X=e();t({...X,values:Mg(X.values,P),ultima_operacion:Math.max(X.ultima_operacion||0,...en(X.values))})&&(r("Has quitado \xAB"+I+"\xBB. Puedes recuperar la operaci\xF3n con Deshacer."),f(".anadir-libre button"))});if(j.append(O,L,z),U.append(j),s===P)for(let I of y.filter(X=>X.n===P&&S(X)))u(U,I);v.append(U)}en(h).length?C.append(v):C.append(Ci("p","Todav\xEDa no hay operaciones. A\xF1ade la primera:"));let A=Ci("div","","anadir-libre");A.setAttribute("role","group"),A.setAttribute("aria-label","A\xF1adir operaci\xF3n");for(let P of Object.keys(jt.operaciones)){let U=c("+ "+Wc[P],"A\xF1adir "+Wc[P].toLowerCase(),()=>m(P));U.disabled=en(h).length>=jt.maxOperaciones,A.append(U)}let B=Ci("ul","","avisos-libre");B.setAttribute("aria-label","Avisos de fabricaci\xF3n"),C.append(A,B),p()}return{dibujar:x,actualizar:p,se\u00F1alar:d}}var Z1={type:"change"},l0={type:"start"},K1={type:"end"},Mh=new gs,J1=new ei,oC=Math.cos(70*Es.DEG2RAD),An=new $,gi=2*Math.PI,Pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},o0=1e-6,Ah=class extends Kl{constructor(e,t=null){super(e,t),this.state=Pt.NONE,this.target=new $,this.cursor=new $,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Lr.ROTATE,MIDDLE:Lr.DOLLY,RIGHT:Lr.PAN},this.touches={ONE:Nr.ROTATE,TWO:Nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new $,this._lastQuaternion=new ii,this._lastTargetPosition=new $,this._quat=new ii().setFromUnitVectors(e.up,new $(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Co,this._sphericalDelta=new Co,this._scale=1,this._panOffset=new $,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new $,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cC.bind(this),this._onPointerDown=lC.bind(this),this._onPointerUp=uC.bind(this),this._onContextMenu=xC.bind(this),this._onMouseWheel=fC.bind(this),this._onKeyDown=pC.bind(this),this._onTouchStart=mC.bind(this),this._onTouchMove=gC.bind(this),this._onMouseDown=dC.bind(this),this._onMouseMove=hC.bind(this),this._interceptControlDown=yC.bind(this),this._interceptControlUp=vC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Z1),this.update(),this.state=Pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;An.copy(t).sub(this.target),An.applyQuaternion(this._quat),this._spherical.setFromVector3(An),this.autoRotate&&this.state===Pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=gi:i>Math.PI&&(i-=gi),a<-Math.PI?a+=gi:a>Math.PI&&(a-=gi),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=s!=this._spherical.radius}if(An.setFromSpherical(this._spherical),An.applyQuaternion(this._quatInverse),t.copy(this.target).add(An),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=An.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new $(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new $(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=An.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Mh.origin.copy(this.object.position),Mh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mh.direction))<oC?this.object.lookAt(this.target):(J1.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mh.intersectPlane(J1,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>o0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>o0||this._lastTargetPosition.distanceToSquared(this.target)>o0?(this.dispatchEvent(Z1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?gi/60*this.autoRotateSpeed*e:gi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){An.setFromMatrixColumn(t,0),An.multiplyScalar(-e),this._panOffset.add(An)}_panUp(e,t){this.screenSpacePanning===!0?An.setFromMatrixColumn(t,1):(An.setFromMatrixColumn(t,0),An.crossVectors(this.object.up,An)),An.multiplyScalar(e),this._panOffset.add(An)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let a=this.object.position;An.copy(a).sub(this.target);let r=An.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),a=e-i.left,r=t-i.top,s=i.width,o=i.height;this._mouse.x=a/s*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gi*this._rotateDelta.x/t.clientHeight),this._rotateUp(gi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(i,a)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,r=Math.sqrt(i*i+a*a);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),a=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(a,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gi*this._rotateDelta.x/t.clientHeight),this._rotateUp(gi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,r=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function lC(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cC(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function uC(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(K1),this.state=Pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function dC(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Lr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Pt.DOLLY;break;case Lr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pt.ROTATE}break;case Lr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pt.PAN}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(l0)}function hC(n){switch(this.state){case Pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function fC(n){this.enabled===!1||this.enableZoom===!1||this.state!==Pt.NONE||(n.preventDefault(),this.dispatchEvent(l0),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(K1))}function pC(n){this.enabled!==!1&&this._handleKeyDown(n)}function mC(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Nr.ROTATE:if(this.enableRotate===!1){this.state=Pt.NONE;break}this._handleTouchStartRotate(n),this.state=Pt.TOUCH_ROTATE;break;case Nr.PAN:if(this.enablePan===!1){this.state=Pt.NONE;break}this._handleTouchStartPan(n),this.state=Pt.TOUCH_PAN;break;default:this.state=Pt.NONE}break;case 2:switch(this.touches.TWO){case Nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Pt.TOUCH_DOLLY_PAN;break;case Nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Pt.TOUCH_DOLLY_ROTATE;break;default:this.state=Pt.NONE}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(l0)}function gC(n){switch(this._trackPointer(n),this.state){case Pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Pt.NONE}}function xC(n){this.enabled!==!1&&n.preventDefault()}function yC(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vC(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Eh(n){let e=new ni,t=new ni,i=new ni,a=new Er,r=new ti(34,1,.1,4e3);a.background=new dt(14938090),r.up.set(0,0,1),a.add(e,t,i),t.matrixAutoUpdate=!1;let s=new Ka({color:3583129,roughness:.58,metalness:.15,side:Un});a.add(new Yl(16777215,6983557,2));let o=new Jl(16777215,3);o.position.set(-40,-100,180),a.add(o);let l,c,u,d,p=[],f=new Hi,m=new $,x=new $;try{l=new uh({antialias:!0,preserveDrawingBuffer:!0}),l.setPixelRatio(Math.min(devicePixelRatio,2)),n.prepend(l.domElement),c=new Ah(r,l.domElement),c.addEventListener("change",h),new ResizeObserver(()=>{n.clientWidth&&(l.setSize(n.clientWidth,n.clientHeight),r.aspect=n.clientWidth/n.clientHeight,r.updateProjectionMatrix(),h())}).observe(n)}catch{n.append("Vista 3D no disponible. Puedes seguir editando y exportando.")}function h(){l?.render(a,r)}function g(O){O&&(O.removeFromParent(),O.geometry?.dispose(),O.material?.dispose())}function y(O="Isom\xE9trica"){if(!c)return;let w={Alzado:[0,-1,0],Planta:[0,-1e-4,1],Perfil:[1,0,0],Isom\u00E9trica:[1,-1.45,1.1],Debajo:[.8,-1.3,-.9]}[O];r.position.copy(x).addScaledVector(new $(...w).normalize(),Math.max(m.x,m.y,m.z,16)*2.9),c.target.copy(x),c.update(),h()}function S(O,w){for(let ne of e.children.slice())ne.geometry.dispose(),e.remove(ne);for(let ne of O){let ue=new Rn;ue.setAttribute("position",new Yt(ne.vertices,3)),ue.setAttribute("normal",new Yt(ne.normals,3)),ue.setIndex(ne.triangles);let E=new On(ue,s);E.name=ne.name,e.add(E)}p=O;let[L,z]=w.bed;g(u);let I=[];for(let ne=0;ne<L;ne+=10)I.push(ne,0,-.12,ne,z,-.12);for(let ne=0;ne<z;ne+=10)I.push(0,ne,-.12,L,ne,-.12);I.push(L,0,-.12,L,z,-.12,0,z,-.12,L,z,-.12);let X=new Rn;X.setAttribute("position",new Yt(I,3)),u=new Mo(X,new wr({color:11519933})),a.add(u);let G=new Tt().makeRotationZ(w.rotation*Math.PI/180);_(()=>G);let W=f.getCenter(new $),Z=new Tt().makeTranslation(L/2-W.x,z/2-W.y,-f.min.z).multiply(G);return _(()=>Z),y(),m.toArray()}function _(O){g(d),d=null;for(let L of i.children.slice())L.geometry.dispose(),L.material.dispose(),i.remove(L);f.makeEmpty(),e.children.forEach((L,z)=>{let I=O(z);L.visible=!!I,I&&(I.decompose(L.position,L.quaternion,L.scale),L.userData.z=L.position.z,L.updateMatrixWorld(!0),f.expandByObject(L,!0))});let w=O(0);t.visible=!!w,w&&(t.matrix.copy(w),t.matrixWorldNeedsUpdate=!0),f.getCenter(x),f.getSize(m)}function M(O,w){let L=O.placas[w],z=new Map;for(let I of L){let X=O.cuerpos[I.cuerpo];for(let G of X.mallas){let{giro:[W,Z,ne],origen:[ue,E,D]}=Mf({vertices:[],triangles:[]},X,I);z.set(G,new Tt().set(...W,ue,...Z,E,...ne,D,0,0,0,1))}}_(I=>z.get(I));for(let I of L){let X=O.cuerpos[I.cuerpo];if(!X.zona?.length)continue;let G=X.medidas.find(ue=>ue.clave===X.clave).paso/2,W=new Float32Array(X.zona.length*6);for(let ue=0,E=0;ue<X.zona.length;ue+=3)for(let[D,V]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])W[E++]=X.zona[ue]+D*G,W[E++]=X.zona[ue+1]+V*G,W[E++]=X.zona[ue+2]-.05;let Z=new Rn;Z.setAttribute("position",new sn(W,3));let ne=new On(Z,new bo({color:14705664,transparent:!0,opacity:.55,side:Un,depthTest:!1}));ne.renderOrder=5,ne.position.set(I.x,I.y,0),ne.rotation.z=I.giro*Math.PI/180,i.add(ne)}y()}let C=(O,w)=>O.placas[w].flatMap(L=>{let z=O.cuerpos[L.cuerpo];return z.mallas.map(I=>({...Mf(p[I],z,L),...z.mallas.length>1?{bloque:L.cuerpo,nombreBloque:z.nombre}:{}}))});function v(O,w){g(d),d=null;let L=e.children[0]?.geometry;if(!L||!w){h();return}L.computeBoundingBox();let z=L.boundingBox,I=z.getCenter(new $),X=I.clone();I.z=X.z=z.max.z+.5,O==="z"?(I.x=X.x=z.max.x+1,I.z=z.min.z,X.z=I.z+w):(I.x-=w/2,X.x+=w/2);let G=new Rn().setFromPoints([I,X]);d=new So(G,new wr({color:11030016,depthTest:!1})),d.renderOrder=10,t.add(d),h()}let A;function B(O){if(g(A),A=null,O?.length){let w=O.flatMap(z=>z.flatMap((I,X)=>[...I,...z[(X+1)%z.length]])),L=new Rn;L.setAttribute("position",new Yt(w,3)),A=new Mo(L,new wr({color:13650432,depthTest:!1})),A.renderOrder=11,t.add(A)}h()}let P=new ni;t.add(P);function U(O){for(let z of P.children.slice())z.geometry.dispose(),z.material.dispose(),P.remove(z);let w=O.values;function L(z,I,X,G,W,Z,ne,ue){let E=new Rr(G,W,Z),D=new Ka({color:ne,transparent:!0,opacity:ue}),V=new On(E,D);V.position.set(z+G/2,I+W/2,X+Z/2),P.add(V)}if(O.id==="termica"){let{boardX:z,boardY:I,sensorX:X,sensorY:G,stand:W}=Zi(w);L(z,I,w.wall+W,w.boardL,w.boardW,w.boardT,14194997,.9),L(z,I,w.wall+W+w.boardT,w.boardL,w.boardW,w.boardH-w.boardT,14855245,.25),L(X,G,w.wall,w.sensorW,w.sensorL,w.sensorH,5732783,.7)}if(O.id==="carcasa"){let z=Ni(O.placements,w.margin,w.wall);for(let I of z.parts){let X=I.component,G=w.wall+w.stand;if(I.holes.length){let W=new Eo;W.moveTo(I.x,I.y),W.lineTo(I.x+I.w,I.y),W.lineTo(I.x+I.w,I.y+I.d),W.lineTo(I.x,I.y+I.d),W.closePath();for(let[ue,E]of I.holes){let D=Math.min(1.3,ue-I.x,I.x+I.w-ue,E-I.y,I.y+I.d-E);if(D>.1){let V=new xs;V.absarc(ue,E,D,0,Math.PI*2,!0),W.holes.push(V)}}let Z=Math.min(1.6,X.h),ne=new On(new Wl(W,{depth:Z,bevelEnabled:!1}),new Ka({color:14194997}));ne.position.z=G,P.add(ne),X.h>Z&&L(I.x,I.y,G+Z,I.w,I.d,X.h-Z,16759890,.24)}else L(I.x,I.y,G,I.w,I.d,X.h,14194997,.65);if(X.port){let[W,Z]=I.socket,ne=X.port,ue=Math.min(3,I.w,I.d),E={0:[W,Z-ne/2,ue,ne],90:[W-ne/2,Z,ne,ue],180:[W-ue,Z-ne/2,ue,ne],270:[W-ne/2,Z-ue,ne,ue]}[I.turn];L(E[0],E[1],G+X.portZ,E[2],E[3],X.portH,5859190,1)}if(X.port&&X.keep){let[W,Z]=I.socket,ne=X.keep,ue=X.port,E={0:[W-ne,Z-ue/2,ne,ue],90:[W-ue/2,Z-ne,ue,ne],180:[W,Z-ue/2,ne,ue],270:[W-ue/2,Z,ue,ne]}[I.turn];L(E[0],E[1],G+X.portZ,E[2],E[3],X.portH,10314472,.35)}}}h()}function j(O,w){if(!l||f.isEmpty())return null;let L=l.getSize(new Pe),z=l.getPixelRatio(),I=r.clone(),X=s.clippingPlanes,G=[A,d,P].filter(W=>W?.visible);try{I.aspect=O/w,I.position.copy(x).addScaledVector(new $(1,-1.45,1.1).normalize(),Math.max(m.length(),16)/2/Math.sin(I.fov*Math.PI/360)*1.02),I.lookAt(x),I.updateProjectionMatrix();for(let Z of G)Z.visible=!1;s.clippingPlanes=[],l.setPixelRatio(1),l.setSize(O,w,!1),l.render(a,I);let W=l.domElement.toDataURL("image/jpeg",.85);return W.startsWith("data:image/jpeg")?{jpeg:Uint8Array.from(atob(W.split(",")[1]),Z=>Z.charCodeAt(0)),px:[O,w]}:null}finally{for(let W of G)W.visible=!0;s.clippingPlanes=X,l.setPixelRatio(z),l.setSize(L.x,L.y,!1),h()}}return{foto:j,update:S,colocar:M,piezas:C,outline:B,references:U,setCamera:y,highlight:v,explode(O){e.children.forEach((w,L)=>{w.position.z=(w.userData.z||0)+(O&&L?m.z*.8:0)}),e.updateMatrixWorld(!0),h()},transparent(O){s.transparent=O,s.opacity=O?.42:1,h()},section(O){l&&(l.localClippingEnabled=!0,s.clippingPlanes=O<1?[new ei(new $(0,0,-1),f.min.z+m.z*O)]:[],h())}}}import{PROJECT as g0}from"./js/config.js";var Hr="cotas3d-tarea-1",wt={bytes:1e5,titulo:100,enunciado:2e3,criterios:20,preguntas:20,pregunta:300,opciones:6,opcion:200,porque:300,respuesta:1500,valores:200,puntos:100,enlace:9e3},on={x:{nombre:"Medida total en X",unidad:"mm"},y:{nombre:"Medida total en Y",unidad:"mm"},z:{nombre:"Medida total en Z",unidad:"mm"},volumen:{nombre:"Volumen de la pieza",unidad:"cm\xB3"},masa:{nombre:"Masa estimada",unidad:"g"},maciza:{nombre:"Masa si fuera maciza",unidad:"g"}},h0=["x","y","z","volumen","masa"],_C=.1,ir={Taladro:{uno:"taladro",varios:"taladros",campo:"d",de:n=>"de "+n},Hueco:{uno:"hueco o ranura",varios:"huecos o ranuras",campo:"w",de:n=>"de "+n+" en X"},Rejilla:{uno:"rejilla",varios:"rejillas",campo:"opening",de:n=>"con aberturas de "+n},Saliente:{uno:"saliente",varios:"salientes",campo:"rise",de:n=>"de "+n+" de alto"},Texto:{uno:"texto",varios:"textos",campo:"size",de:n=>"con letra de "+n},Pesta\u00F1a:{uno:"pesta\xF1a",varios:"pesta\xF1as",campo:"board",de:n=>"para una placa de "+n}},Q1={"=":"",">=":"al menos ","<=":"como mucho "},mc=n=>Number(n.toFixed(6)),e_=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),ut=n=>{throw Error(n)},Gr=(n,e)=>le(n)+(e==="\xB0"?e:e?" "+e:""),a_=n=>({mm:"mm",deg:"\xB0"})[rs(n)]??"",Th=n=>{let e=ix(hn(n.pieza));return n.pieza==="libre"&&(e.values=ol(jc(),n.base)),{...e,analysis:{fill:"20",loops:"3",density:String(Ra.PLA.rho),designMaterial:"PLA"}}},Ii=n=>hn(n.pieza,n.pieza==="libre"?ol(jc(),n.base):void 0).params.filter(e=>e.id!=="base"&&(typeof e.value=="number"||e.choices)),Ia=n=>n.pieza==="libre"?"Pieza nueva \xB7 "+n.base:hn(n.pieza).name,Rs=(n,e)=>e.id===n.pieza&&(n.pieza!=="libre"||e.values.base===n.base);function Ri(n,e,t,{vacio:i=!1,lineas:a=!1}={}){typeof n!="string"&&ut(t+": falta el texto.");let r=n.normalize("NFC").replace(/\r\n?/g,`
`).replace(/\t/g," ").replace(a?/[^\P{C}\n]/gu:/\p{C}/gu,a?"":" ").trim();return!r&&!i&&ut(t+": falta el texto."),r.length>e&&ut(t+": tiene "+r.length+" caracteres y el m\xE1ximo es "+e+"."),r}var Ho=(n,e,t,i)=>Number.isFinite(n)&&n>=e&&n<=t?mc(n):ut(i+": "+(Number.isFinite(n)?le(n)+" no vale. ":"falta el n\xFAmero. ")+"Va de "+le(e)+" a "+le(t)+"."),r_=(n,e)=>{let t=Ho(n,0,wt.puntos,e+", puntos");return Math.round(t*100)/100};function c0(n,e,t,i,a){let r=(l,c)=>{let u=Ho(l,e,t,i+c);return a&&!Number.isInteger(u)&&ut(i+c+": tiene que ser un n\xFAmero entero."),u};if(n.min===void 0)return{valor:r(n.valor,"")};let s={min:r(n.min,", m\xEDnimo"),max:r(n.max,", m\xE1ximo"),paso:Ho(n.paso,a?1:.001,t-e,i+", paso")};a&&!Number.isInteger(s.paso)&&ut(i+", paso: tiene que ser un n\xFAmero entero."),s.max<=s.min&&ut(i+": el m\xE1ximo tiene que ser mayor que el m\xEDnimo.");let o=(s.max-s.min)/s.paso+1+1e-6;return o<2&&ut(i+": el paso es mayor que el intervalo."),o>=wt.valores+1&&ut(i+": salen m\xE1s de "+wt.valores+" valores. Pon un paso mayor."),s}var t_=(n,e,t=["=",">=","<="])=>t.includes(n.op)?n.op:ut(e+": elige una condici\xF3n.");function bC(n,e,t){let i="Criterio "+(t+1),a=r_(n?.puntos,i);switch(n.tipo){case"cota":{let r=Ii(e).find(s=>s.id===n.cota&&typeof s.value=="number");return r||ut(i+": esa cota no es de la pieza."),{tipo:"cota",cota:r.id,op:t_(n,i),...c0(n,r.min,r.max,i+", "+r.label,r.step===1),puntos:a}}case"opcion":{let r=Ii(e).find(s=>s.id===n.cota&&s.choices);return(!r||!r.choices.includes(n.valor))&&ut(i+": esa opci\xF3n no es de la pieza."),{tipo:"opcion",cota:r.id,valor:n.valor,puntos:a}}case"medida":return h0.includes(n.que)||ut(i+": elige qu\xE9 se mide."),{tipo:"medida",que:n.que,op:t_(n,i,on[n.que].unidad==="mm"?void 0:[">=","<="]),...c0(n,.01,1e4,i+", "+on[n.que].nombre),puntos:a};case"soportes":return{tipo:"soportes",puntos:a};case"cabe":return n.impresora!==""&&!Object.hasOwn(Qi,n.impresora)&&ut(i+": impresora desconocida."),{tipo:"cabe",impresora:n.impresora,puntos:a};case"operaciones":{(e.pieza!=="libre"||!Object.hasOwn(ir,n.operacion))&&ut(i+": esa operaci\xF3n solo existe en \xABPieza nueva\xBB.");let r=jt.operaciones[n.operacion].find(o=>o.id===ir[n.operacion].campo),s=Ho(n.cuantas,1,jt.maxAgujeros,i+", cu\xE1ntas");return Number.isInteger(s)||ut(i+", cu\xE1ntas: tiene que ser un n\xFAmero entero."),{tipo:"operaciones",operacion:n.operacion,cuantas:s,...n.valor===void 0&&n.min===void 0?{}:c0(n,r.min,r.max,i+", "+r.label),puntos:a}}case"componente":return(e.pieza!=="carcasa"||!hi.some(r=>r.id===n.componente))&&ut(i+": componente desconocido."),{tipo:"componente",componente:n.componente,puntos:a}}ut(i+": tipo desconocido.")}function SC(n,e){let t="Pregunta "+(e+1),i=r_(n?.puntos,t),a=Ri(n.texto,wt.pregunta,t);if(n.tipo==="abierta")return{tipo:"abierta",texto:a,puntos:i};if(n.tipo==="calculo")return Object.hasOwn(on,n.que)?{tipo:"calculo",texto:a,que:n.que,tolerancia:Ho(n.tolerancia,.1,50,t+", margen en %"),puntos:i}:ut(t+": elige qu\xE9 se calcula.");n.tipo!=="opcion"&&ut(t+": tipo desconocido."),(!Array.isArray(n.opciones)||n.opciones.length<2||n.opciones.length>wt.opciones)&&ut(t+": pon de 2 a "+wt.opciones+" opciones.");let r=n.opciones.map((s,o)=>Ri(s,wt.opcion,t+", opci\xF3n "+(o+1)));return n.correcta!==void 0&&!r[Number.isInteger(n.correcta)?n.correcta:-1]&&ut(t+": marca cu\xE1l es la correcta."),{tipo:"opcion",texto:a,opciones:r,...n.correcta===void 0?{}:{correcta:n.correcta},...n.porque?{porque:Ri(n.porque,wt.porque,t+", explicaci\xF3n")}:{},puntos:i}}var MC=n=>/^\d{4}-\d{2}-\d{2}$/.test(n)&&new Date(n+"T00:00:00Z").toJSON()?.slice(0,10)===n;function li(n){e_(n)||ut("El archivo no es una tarea de Cotas3D."),n.format!==Hr&&ut(typeof n.format=="string"&&n.format.startsWith("cotas3d-tarea-")?"Esta tarea se hizo con una versi\xF3n m\xE1s nueva de Cotas3D. Actualiza la p\xE1gina.":"El archivo no es una tarea de Cotas3D.");let e={format:Hr,titulo:Ri(n.titulo,wt.titulo,"T\xEDtulo"),enunciado:Ri(n.enunciado,wt.enunciado,"Enunciado",{lineas:!0}),pieza:n.pieza};n.pieza==="libre"?(Object.hasOwn(jt.bases,n.base)||ut("Elige la base de la pieza nueva."),e.base=n.base):wn.some(t=>t.id===n.pieza)||ut("Plantilla desconocida."),e.fecha=n.fecha||"",e.fecha&&!(typeof e.fecha=="string"&&MC(e.fecha))&&ut("La fecha no es v\xE1lida."),e.solucion=n.solucion===!0,n.alumnos!==void 0&&(e.alumnos=Ho(n.alumnos,1,999,"N\xFAmero de alumnos"),Number.isInteger(e.alumnos)||ut("N\xFAmero de alumnos: tiene que ser entero."));for(let[t,i,a]of[["criterios",wt.criterios,(r,s)=>bC(r,e,s)],["preguntas",wt.preguntas,SC]])(!Array.isArray(n[t])||n[t].length>i||!n[t].every(e_))&&ut("La tarea admite hasta "+i+" "+t+"."),e[t]=n[t].map(a);return!e.criterios.length&&!e.preguntas.length&&ut("A\xF1ade al menos un criterio o una pregunta."),e}function Is(n){n.length>wt.bytes&&ut("La tarea supera 100 kB.");let e;try{e=JSON.parse(n.replace(/^\uFEFF/,""))}catch{ut("El archivo est\xE1 da\xF1ado o no se ha descargado completo.")}return li(e)}var s_=n=>JSON.stringify(li(n),null,2);function f0(n){let e=n.preguntas.findIndex(t=>t.tipo==="opcion"&&t.correcta===void 0);return e>=0?"Pregunta "+(e+1)+": marca cu\xE1l es la correcta.":p0(n)>0?"":"Pon puntos en alg\xFAn criterio o pregunta."}var p0=n=>mc([...n.criterios,...n.preguntas].reduce((e,t)=>e+t.puntos,0)),o_=n=>({...n,preguntas:n.preguntas.map(({correcta:e,porque:t,...i})=>i)});function Vr({alumnos:n,...e}){return e.solucion?e:o_(e)}function qi({alumnos:n,...e}){let t=JSON.stringify(o_(e));return["a","b"].map(i=>Ca(i+t).toString(16).padStart(8,"0")).join("")}function l_(n,e){let t=jf(new TextEncoder().encode(JSON.stringify(Vr(li(n)))),{level:9});t.length>wt.enlace&&ut("La tarea no cabe en un enlace. Reparte el archivo.");let i=new URL("./",e);return i.hash="t1="+btoa(String.fromCharCode(...t)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,""),i.href}function c_(n){if(!n.startsWith("#t1="))return null;n.length>wt.enlace*4/3+100&&ut("El enlace supera el tama\xF1o admitido.");let e;try{e=new TextDecoder("utf-8",{fatal:!0}).decode(Yf(Uint8Array.from(atob(n.slice(4).replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0))))}catch{e=""}return e||ut("El enlace de la tarea est\xE1 incompleto. Pide que te lo env\xEDen otra vez."),Is(e)}var AC=new Set("adrian alba alberto alejandra alejandro alex alicia alvaro ana andrea andres angel angela antonio beatriz carla carlos carmen carolina celia claudia cristian cristina daniel daniela david diego elena emma eva fatima fernando francisco gabriel gonzalo guillermo hugo ignacio ines irene isabel ivan jaime javier jesus joaquin jorge jose juan julia laura leo lorena lucas lucia luis manuel marcos maria marina mario marta martin mateo miguel mohamed monica nerea nicolas noelia nuria oscar pablo patricia paula pedro pilar rafael raquel raul ruben samuel sandra santiago sara sergio silvia sofia teresa tomas valeria veronica victor victoria yolanda".split(" ")),Cs=n=>typeof n=="string"&&(/^[1-9]\d{0,2}$/.test(n)||/^(?=.*\p{L})[\p{L}\p{N}]{2,16}$/u.test(n)&&n===n.normalize("NFC").toLowerCase());function u_(n){let e=String(n??"").normalize("NFC").trim(),t=" Usa tu n\xFAmero de lista o una sola palabra que no diga qui\xE9n eres.";if(e||ut("Escribe tu n\xFAmero de lista o un alias."),/^\d+$/.test(e))return Cs(String(Number(e)))||ut("El n\xFAmero de lista va del 1 al 999."),String(Number(e));/^[xyz]?\d{7,8}[a-z]$/i.test(e)&&ut("Parece un documento de identidad."+t),e.includes("@")&&ut("Parece un correo."+t);let i=e.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();return(/^\p{L}+([\s.,_-]+\p{L}+)+$/u.test(e)||/^\p{Lu}\p{Ll}+\p{Lu}/u.test(e)||AC.has(i))&&ut("Parece un nombre."+t),Cs(e.toLowerCase())||ut("El alias es una sola palabra, de 2 a 16 letras o n\xFAmeros."),e.toLowerCase()}var Fn=n=>/^\d+$/.test(n)?"alumno "+n:"alias "+n,wh=n=>n.min===void 0?null:Array.from({length:Math.floor((n.max-n.min)/n.paso+1e-6)+1},(e,t)=>mc(n.min+t*n.paso)),gc=n=>n.criterios.reduce((e,t)=>e*BigInt(wh(t)?.length??1),1n),EC=(n,e)=>{for(;e;)[n,e]=[e,n%e];return n};function u0(n,e){let t=0n;for(let i=0,a=1n;a<e<<32n;i++,a<<=32n)t=t<<32n|BigInt(Ca(i+"|"+n));return t}var TC=n=>JSON.stringify([n.titulo,n.pieza,n.base??"",...n.criterios.filter(e=>e.min!==void 0).map(e=>[e.tipo,e.cota??e.que??e.operacion,e.min,e.max,e.paso])]),d0=(n,e)=>n.criterios.map(t=>{let i=wh(t);if(!i)return t.valor;let a=BigInt(i.length),r=Number(e%a);return e/=a,i[r]});function Vo(n,e){let t=gc(n);if(t===1n)return d0(n,0n);let i=TC(n),a=/^\d+$/.test(e)?BigInt(e):u0("alias|"+e+"|"+i,t),r=t/4n+u0("salto|"+i,t)%(t/2n+1n);for(;!r||EC(r,t)!==1n;)r++;return d0(n,(a*r+u0("origen|"+i,t))%t)}function wC(n,e){let t=Th(n),i=Ii(n),a={},r=null;n.criterios.forEach((s,o)=>{if(s.tipo!=="cota"&&s.tipo!=="opcion")return;let l=a[s.cota]??={a:-1/0,b:1/0,quien:[]},c=e[o];s.tipo==="opcion"?(l.fija!==void 0&&l.fija!==c&&(r??=[...l.quien,o]),l.fija=c):(s.op!=="<="&&(l.a=Math.max(l.a,c)),s.op!==">="&&(l.b=Math.min(l.b,c)),l.a>l.b+1e-9&&(r??=[...l.quien,o])),l.quien.push(o)});for(let[s,o]of Object.entries(a)){let l=i.find(c=>c.id===s);t.values[s]=o.fija??Math.min(o.b,Math.max(o.a,l.value))}return{diseno:t,choque:r}}function d_(n,e=1e3){let t=gc(n),i=t<=BigInt(e),a=i?Number(t):e,r=0,s="",o=null;for(let l=0;l<a;l++){let c=i?d0(n,BigInt(l)):Vo(n,String(l+1)),u=wC(n,c);if(u.choque){o??=u.choque,r++;continue}try{fi(u.diseno)}catch(d){r++,s||=n.criterios.map((p,f)=>p.min===void 0?"":Ps(n,p,c[f])).filter(Boolean).join(", ")+(s?"":": ")+d.message}}return{N:t,probadas:a,todas:i,malas:r,ejemplo:s.replace(/^: /,""),choque:o&&o.map(l=>l+1)}}function Ps(n,e,t){switch(e.tipo){case"cota":{let i=Ii(n).find(a=>a.id===e.cota);return i.label+": "+Q1[e.op]+Gr(t,a_(i))}case"opcion":return Ii(n).find(i=>i.id===e.cota).label+": "+t;case"medida":return on[e.que].nombre+": "+Q1[e.op]+Gr(t,on[e.que].unidad);case"soportes":return"Sin soportes";case"cabe":return e.impresora?"Cabe en la "+e.impresora:"Cabe en la impresora elegida";case"operaciones":{let i=ir[e.operacion];return"Al menos "+e.cuantas+" "+(e.cuantas===1?i.uno:i.varios)+(t===void 0?"":" "+i.de(Gr(t,"mm")))}case"componente":return"Lleva la ficha \xAB"+hi.find(i=>i.id===e.componente).name+"\xBB"}}function Wo(n,e){switch(e.tipo){case"cota":case"opcion":return Ii(n).find(t=>t.id===e.cota).label;case"medida":return on[e.que].nombre;case"soportes":return"Sin soportes";case"cabe":return"Cabe en la impresora";case"componente":return"Componente";case"operaciones":{let t=ir[e.operacion].varios;return t[0].toUpperCase()+t.slice(1)}}}function h_(n,e,t){if(e.tipo==="soportes")return"s\xED";if(e.tipo==="cabe")return e.impresora||"la elegida";if(e.tipo==="componente")return hi.find(a=>a.id===e.componente).name;let i=Ps(n,e,t);return e.tipo!=="operaciones"?i.slice(Wo(n,e).length+2):"al menos "+e.cuantas+(t===void 0?"":" "+ir[e.operacion].de(Gr(t,"mm")))}var n_=(n,e,t,i=1e-6)=>e==="="?Math.abs(n-t)<=i:e===">="?n>=t-i:n<=t+i,i_=new WeakMap,CC=n=>{let e=i_.get(n);if(!e){let{size:t,area:i}=pc(n,"Z");i_.set(n,e={size:t,area:i})}return e};function Ch(n,{meshes:e,volumen:t,medida:i}){let{size:a,area:r}=CC(e),[s,o,l]=(i??a).map(m=>Math.round(m*1e3)/1e3),c=n.analysis??{},u=Ra[n.material==="ABS/ASA"?"ABS":n.material],d=(m,x,h,g)=>{let y=c[m]===void 0?x:Number(c[m]);return c[m]!==""&&y>=h&&y<=g?y:NaN},p=c.density!==void 0&&(c.designMaterial??n.material)===n.material?d("density",0,.1,5):u?.rho??NaN,f=_h(t,r,n.nozzle,d("loops",3,1,15),d("fill",20,0,100),p,6,1,0).mass;return{x:s,y:o,z:l,volumen:t/1e3,masa:f,maciza:t/1e3*p}}function Rh(n){let e=n.cuerpos.map(t=>({c:t,m:t.medidas.find(i=>i.clave===t.clave)}));return{soporte:e.reduce((t,{m:i})=>t+i.pide,0),cabe:!n.fuera.length,seCae:e.some(({c:t,m:i})=>t.manual&&!i.sostiene)}}function Ds(n,e,t,i){let a=Vo(n,e),r=t.values,s=Rs(n,t);return n.criterios.map((o,l)=>{let c=(u,d="")=>({...o,dato:a[l],texto:Ps(n,o,a[l]),ok:u,ahora:d});if(!s)return c(!1,"la pieza abierta es otra");switch(o.tipo){case"cota":{let u=Ii(n).find(d=>d.id===o.cota);return Number.isFinite(r[o.cota])?c(n_(r[o.cota],o.op,a[l]),Gr(r[o.cota],a_(u))):c(!1)}case"opcion":return c(r[o.cota]===a[l],String(r[o.cota]??""));case"operaciones":{let u=ir[o.operacion],d=0;for(let p of en(r)){let f=Hn(r,p);f.type===o.operacion&&(a[l]===void 0||xa(r,"op"+p+"_"+u.campo)&&Math.abs(f[u.campo]-a[l])<1e-6)&&(d+=["Rejilla","Texto"].includes(f.type)?1:mf(f))}return c(d>=o.cuantas,String(d))}case"componente":{let u=hi.find(d=>d.id===o.componente);return c(!!t.placements?.some(d=>d.component.id===u.id&&["w","d","h"].every(p=>d.component[p]===u[p])))}case"medida":{let u=i?.[o.que];return u===void 0?c(null,"calculando"):Number.isFinite(u)?c(n_(u,o.op,a[l],o.op==="="?_C+1e-6:1e-6),Gr(Math.round(u*100)/100,on[o.que].unidad)):c(!1,"falta un dato en C\xE1lculos")}case"soportes":return i?.soporte===void 0?c(null,"calculando"):c(i.soporte===0&&!i.seCae,i.soporte?Gr(Math.max(1,Math.round(i.soporte)),"mm\xB2")+" con soporte":i.seCae?"as\xED no se sostiene":"");case"cabe":return o.impresora&&t.plate!==o.impresora?c(!1,t.plate):i?.cabe===void 0?c(null,"calculando"):c(i.cabe,i.cabe?t.plate:"no cabe")}})}function Ih(n){let e=String(n).trim();return/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(e)?Number(e.replace(",",".")):NaN}function xc(n,e){return(!Array.isArray(e)||e.length!==n.preguntas.length)&&ut("Las respuestas no corresponden a la tarea."),n.preguntas.map((t,i)=>{let a=e[i];return a===null||a===""?null:t.tipo==="opcion"?Number.isInteger(a)&&a>=0&&a<t.opciones.length?a:ut("Pregunta "+(i+1)+": respuesta no v\xE1lida."):Ri(a,t.tipo==="calculo"?30:wt.respuesta,"Pregunta "+(i+1),{vacio:!0,lineas:!0})||null})}var Pa=(n,e)=>e!=null&&(n.tipo==="calculo"?Number.isFinite(Ih(e)):e!==""),Ph=(n,e,t)=>n.preguntas.map((i,a)=>{let r=e[a],s=Pa(i,r);if(i.tipo==="abierta")return{respondida:s,ok:null,esperado:""};if(i.tipo==="opcion")return{respondida:s,ok:i.correcta===void 0?null:s&&r===i.correcta,esperado:i.correcta===void 0?"":i.opciones[i.correcta]};let o=t?.[i.que];return Number.isFinite(o)?{respondida:s,ok:s&&Math.abs(Ih(r)-o)<=Math.abs(o)*i.tolerancia/100+1e-9,esperado:Gr(Math.round(o*100)/100,on[i.que].unidad)}:{respondida:s,ok:null,esperado:""}});function f_(n){let e=[],t=[],i=Ii({pieza:n.template});for(let a of n.rules){let r=a.op==="="?"=":a.op[0]===">"?">=":"<=",s=a.variation?{min:mc(a.target-a.variation),max:mc(a.target+a.variation),paso:a.variation}:{valor:a.target},o=i.find(l=>l.id===a.metric);o?e.push({tipo:"cota",cota:o.id,op:r,...s,puntos:1}):a.metric==="mass"&&r!=="="?e.push({tipo:"medida",que:"masa",op:r,...s,puntos:1}):t.push(a.metric==="mass"?"la masa exacta":"el coeficiente de seguridad")}return n.component&&e.push({tipo:"componente",componente:n.component,puntos:1},{tipo:"opcion",cota:"closure",valor:"Labio",puntos:1}),{tarea:{format:Hr,titulo:n.title,enunciado:n.task,pieza:n.template,fecha:"",solucion:!1,criterios:e,preguntas:[{tipo:"abierta",texto:"Justifica tus decisiones de dise\xF1o.",puntos:1}]},fuera:t}}var p_={format:Hr,titulo:"Caja para sensor",enunciado:"Dise\xF1a una caja con tapa para un sensor. Respeta tus medidas, ajusta el resto para gastar poco material y comprueba que se imprime sin soportes.",pieza:"caja",fecha:"",solucion:!1,alumnos:30,criterios:[{tipo:"cota",cota:"length",op:"=",min:60,max:100,paso:5,puntos:2},{tipo:"cota",cota:"wall",op:"=",min:1.6,max:2.8,paso:.4,puntos:1},{tipo:"medida",que:"masa",op:"<=",valor:45,puntos:2},{tipo:"soportes",puntos:1}],preguntas:[{tipo:"calculo",texto:"Volumen de tu pieza, en cm\xB3.",que:"volumen",tolerancia:2,puntos:2},{tipo:"abierta",texto:"\xBFQu\xE9 cambiar\xEDas para gastar menos material sin que la caja pierda resistencia?",puntos:2}]};var g_="cotas3d-entrega-1",Wr='{"format":"cotas3d-entrega-',RC=1e7,x0=1e6,ha=n=>{throw Error(n)},yc=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),Dh=(n,e)=>Object.fromEntries(e.filter(t=>n?.[t]!==void 0).map(t=>[t,n[t]]));function Oh(n){(!yc(n)||!yc(n.values))&&ha("Falta el dise\xF1o.");let e=Dh(n,["schema","units","templateRevision","id","values","plate","bed","rotation","tolerance","nozzle","layer","material","postura"]);return n.id!=="libre"&&typeof n.id=="string"&&(e.values=Dh(n.values,(hn(n.id)?.params??[]).map(t=>t.id))),n.id==="carcasa"&&Array.isArray(n.placements)&&(e.placements=n.placements.map(t=>({component:Dh(t?.component,["id","name","w","d","h","holes","port","portH","portZ","portY","keep","window","source"]),...Dh(t,["x","y","turn"])}))),yc(n.analysis)&&(e.analysis=ou(n.analysis)),structuredClone(fi(e))}var qo=n=>["a","b"].map(e=>Ca(e+n).toString(16).padStart(8,"0")).join("");function x_({tarea:n,alias:e,respuestas:t,justificacion:i,diseno:a,vista:r,resultado:s},o=new Date){let l={format:g_,app:g0.version,fecha:o.toISOString().slice(0,19)+"Z",tarea:Vr(li(n)),alias:e,respuestas:xc(n,t),justificacion:Ri(i??"",wt.respuesta,"Justificaci\xF3n",{vacio:!0,lineas:!0}),diseno:Oh(a),vista:r===!0,resultado:s.map(c=>c??null)};return Cs(e)||ha("Falta el n\xFAmero de lista o el alias."),{...l,suma:qo(JSON.stringify(l))}}function IC(n){(!yc(n)||typeof n.format!="string"||!n.format.startsWith("cotas3d-entrega-"))&&ha("El archivo no es una entrega de Cotas3D."),n.format!==g_&&ha("Esta entrega se hizo con una versi\xF3n m\xE1s nueva de Cotas3D. Actualiza la p\xE1gina.");let{suma:e,...t}=n;return e!==qo(JSON.stringify(t))&&ha("La entrega est\xE1 da\xF1ada o se ha cambiado despu\xE9s de descargarla. Hay que volver a entregarla."),y0(li(n.tarea),n)}function y0(n,e){return(!yc(e)||!Cs(e.alias))&&ha("El n\xFAmero de lista o el alias no es v\xE1lido."),{tarea:n,alias:e.alias,respuestas:xc(n,e.respuestas),justificacion:Ri(e.justificacion,wt.respuesta,"Justificaci\xF3n",{vacio:!0,lineas:!0}),diseno:Oh(e.diseno),fecha:typeof e.fecha=="string"&&!Number.isNaN(Date.parse(e.fecha))?e.fecha:"",vista:e.vista===!0,resultado:Array.isArray(e.resultado)&&e.resultado.length===n.criterios.length?e.resultado.map(t=>typeof t=="boolean"?t:null):null}}var Uh=n=>Uint8Array.from(n,e=>e.charCodeAt(0)),m0=Uh("stream"),m_=Uh("endstream"),PC=Uh(" obj");function Lh(n,e,t){for(;(t=n.indexOf(e[0],t))>=0;t++){let i=1;for(;i<e.length&&n[t+i]===e[i];)i++;if(i===e.length)return t}return-1}function DC(n,e,t,i){for(;t>=i;t--){let a=0;for(;a<e.length&&n[t+a]===e[a];)a++;if(a===e.length)return t}return i}var Nh=n=>{let e="";for(let t of n)e+=String.fromCharCode(t);return e};function LC(n){let e=[],t=0,i=!1,a=new Yx(o=>{e.push(o),t+=o.length,t>x0&&(i=!0),e.length&&t>=Wr.length&&e.reduce((l,c)=>l.length<Wr.length?l+Nh(c.subarray(0,Wr.length)):l,"").slice(0,Wr.length)!==Wr&&(i=!0)});try{for(let o=0;o<n.length&&!i;o+=2048)a.push(n.subarray(o,o+2048),o+2048>=n.length)}catch{if(t<Wr.length)return null}if(i)return null;let r=new Uint8Array(t),s=0;for(let o of e)r.set(o,s),s+=o.length;return r}function NC(n){let e=null;for(let t=Lh(n,m0,0);t>=0;){let i=t+m0.length;n[i]===13&&i++,n[i]===10&&i++;let a=Lh(n,m_,i);if(a<0)break;let r=Nh(n.subarray(DC(n,PC,t,Math.max(0,t-3e3)),t)),s=/\/Filter\s*(\[[^\]]*\]|\/\w+)/.exec(r)?.[1].replace(/[[\]\s]/g,"")??"",o=n.subarray(i,a);s==="/FlateDecode"||s==="/Fl"?o=LC(o):s&&(o=null),o&&o.length<=x0&&Nh(o.subarray(0,Wr.length))===Wr&&(e=o),t=Lh(n,m0,a+m_.length)}if(e)return new TextDecoder().decode(e).trimEnd();Lh(n,Uh("/Encrypt"),0)>=0&&ha("El PDF est\xE1 protegido y no se pueden leer sus datos. Hay que entregar el archivo que descarga Cotas3D."),ha("Este PDF no lleva los datos de la entrega. Suele pasar al imprimirlo o exportarlo de nuevo. Hay que entregar el archivo que descarga Cotas3D.")}function Fh(n){n.length>RC&&ha("El archivo supera 10 MB.");let e=Nh(n.subarray(0,1024)).includes("%PDF-")?NC(n):n.length<=x0?new TextDecoder().decode(n).replace(/^\uFEFF/,""):ha("El archivo no es una entrega de Cotas3D."),t;try{t=JSON.parse(e)}catch{ha("El archivo est\xE1 da\xF1ado o no se ha descargado completo.")}return IC(t)}var ar=n=>{let[e,t,i]=n.split("-");return i+"/"+t+"/"+e},qr=n=>n.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,40).replace(/^-|-$/g,"")||"tarea",v0=n=>"tarea-"+qr(n.titulo),Xo=(n,e,t)=>n+"-"+qr(e.titulo)+"-"+(/^\d$/.test(t)?"0"+t:qr(t))+".pdf",_0=(n,e)=>Xo("entrega",n,e);function y_(n,e,t){let i=n.tarea,a=n.diseno,r=hn(a.id,a.values),{pages:s,start:o,line:l,heading:c,imagen:u,bajar:d}=$s("Entrega  /  "+Fn(n.alias),h=>"El dise\xF1o va dentro de este archivo: no lo cambies ni lo vuelvas a guardar   |   "+g0.name+" "+g0.version+"   |   "+h);o();let p=t?u(t.jpeg,t.px,72):null,f=t?44:72;l(i.titulo,5.4,t?28:44),l("Entregada el "+new Date(n.fecha).toLocaleString("es-ES",{dateStyle:"short",timeStyle:"short"})+(i.fecha?". Fecha orientativa: "+ar(i.fecha):""),3.5,f),l("Pieza: "+r.name+(a.id==="libre"?" \xB7 "+a.values.base:""),3.5,f),l(a.material+" \xB7 "+a.plate+" \xB7 capa "+le(a.layer)+" mm",3.5,f);let m=e.filter(h=>h.ok!==!0).length+i.preguntas.filter((h,g)=>!Pa(h,n.respuestas[g])).length;l(m?"Sin terminar: "+(m===1?"falta 1 cosa.":"faltan "+m+" cosas."):"Completa: cumple los criterios y responde a todo.",3.5,f),n.vista&&l("Entregada despu\xE9s de ver la soluci\xF3n.",3.5,f),p&&d(p-8),e.length&&(c("Criterios"),e.forEach((h,g)=>l(g+1+". "+(h.ok?"Cumple. ":"No cumple. ")+h.texto+(h.ahora&&!h.ok?" (tiene "+h.ahora+")":"")+"."))),i.preguntas.length&&(c("Preguntas"),i.preguntas.forEach((h,g)=>{let y=n.respuestas[g],S=e.length+g+1;l(S+". "+h.texto),l(Pa(h,y)?"Respuesta: "+(h.tipo==="opcion"?h.opciones[y]:y+(h.tipo==="calculo"?" "+on[h.que].unidad:"")):"Sin responder.")})),c("Justificaci\xF3n"),l(n.justificacion||"Sin escribir."),c("Dise\xF1o entregado");for(let h of r.params.filter(g=>a.id!=="libre"||xa(a.values,g.id)))l(h.label+" = "+(typeof h.value=="number"?le(a.values[h.id])+({mm:" mm",deg:"\xB0"}[rs(h)]??""):a.values[h.id]));for(let h of a.placements??[])l(h.component.name+" \xB7 "+[h.component.w,h.component.d,h.component.h].map(le).join(" \xD7 ")+" mm");c("Enunciado"),l(i.enunciado);let x=JSON.stringify(n).replaceAll("stream","str\\u0065am").replace(/[\u007f-\uffff]/g,h=>"\\u"+h.charCodeAt(0).toString(16).padStart(4,"0"));return ls(s,{nombre:"cotas3d-entrega.json",texto:x})}function N(n,e={},...t){let i=document.createElement(n);for(let[a,r]of Object.entries(e))r==null||r===!1||(a==="texto"?i.textContent=r:a==="clase"?i.className=r:/^(aria-|data-|role$|for$)/.test(a)?i.setAttribute(a,r):i[a]=r);return i.append(...t.flat().filter(a=>a!=null&&a!==!1)),i}var ot=(n,e,t={})=>N("button",{type:"button",texto:n,onclick:e,...t});function Da(n,e,t,i,a="No"){let r=document.activeElement,s=()=>{l.remove(),r?.isConnected&&r.focus()};n.querySelector(":scope>.pregunta")?.remove();let o=ot(a,s),l=N("div",{clase:"pregunta",role:"group","aria-label":e},N("p",{texto:e}),N("div",{clase:"actions"},ot(t,()=>{l.remove(),i()}),o));l.onkeydown=c=>{c.key==="Escape"&&s()},n.append(l),o.focus()}var v_="Cotas3D-tarea/borrador",Ut=n=>document.getElementById(n),Bh=n=>Number.isFinite(n)?n:null,zh=()=>({format:Hr,titulo:"",enunciado:"",pieza:"caja",fecha:"",solucion:!1,alumnos:30,criterios:[],preguntas:[]}),b0={calculo:"de c\xE1lculo",opcion:"de cuestionario",abierta:"abierta"};function __({host:n,probar:e,repartida:t}){let i=zh(),a,r=(E,D,V)=>{let K=N("label",{},E,D);if(V){let J=N("small",{texto:V});K.append(J)}return K},s=(E,D,V,K)=>function(){let J=V(this);J===void 0?delete E[D]:E[D]=J,K&&K(),w()},o=(E,D,V={})=>N("input",{type:"number",step:"any",inputMode:"decimal",...V,value:E[D]??"",oninput:s(E,D,K=>Bh(K.valueAsNumber))}),l=(E,D,V,K)=>N(K?"textarea":"input",{maxLength:V,value:E[D]??"",oninput:s(E,D,J=>J.value)});function c(E,D,V){let K=N("select",{onchange:V});for(let J of D)Array.isArray(J[1])?K.append(N("optgroup",{label:J[0]},J[1].map(([re,Ae])=>new Option(Ae,re)))):K.add(new Option(J[1],J[0]));return K.value=E,K}n.append(N("p",{texto:"Prepara la tarea, rep\xE1rtela con un enlace o un QR y cada alumno recibir\xE1 sus propios datos. Se guarda sola en este navegador."}),N("div",{clase:"pinputs",id:"tarea-cabecera"}),N("h3",{texto:"Criterios"}),N("p",{clase:"nota",texto:"La app los comprueba en la pieza. Un valor puede ser igual para todos o distinto por alumno."}),N("div",{id:"tarea-criterios"}),N("div",{clase:"actions"},ot("+ Criterio",()=>B("criterios",m(p())),{id:"tarea-mas-criterio"})),N("h3",{texto:"Preguntas"}),N("div",{id:"tarea-preguntas"}),N("div",{clase:"actions",id:"tarea-mas"},...Object.keys(b0).map(E=>ot("+ Pregunta "+b0[E],()=>B("preguntas",M(E)),{"data-tipo":E}))),N("div",{id:"tarea-banco"}),N("p",{id:"tarea-total"}),N("div",{id:"tarea-revision",role:"status"}),N("details",{id:"tarea-tabla",ontoggle(){this.open&&G()}},N("summary",{texto:"Ver los datos de cada alumno"}),N("div")),N("div",{clase:"actions"},r("Probar como alumno",N("input",{id:"tarea-numero",type:"number",min:1,max:999,step:1,value:7})),ot("Probar",()=>{let E=X();if(!E)return;let D=Ut("tarea-numero").valueAsNumber;if(!(Number.isInteger(D)&&D>=1&&D<=999)){u("El n\xFAmero de alumno va del 1 al 999."),Ut("tarea-numero").focus();return}e(Vr(E),String(D))},{id:"tarea-probar"})),N("div",{clase:"actions"},ot("Compartir",ne,{id:"tarea-compartir",clase:"primary"}),ot("Guardar copia del profesor",Z,{id:"tarea-copia"}),N("label",{clase:"button"},"Abrir tarea o reto",N("input",{type:"file",id:"tarea-abrir",accept:".json,application/json",hidden:!0,onchange:ue})),ot("Nueva",()=>Da(Ut("tarea-pie"),"Se borra el borrador de este editor. \xBFSeguir?","S\xED, empezar otra",()=>{O(zh()),Ut("tarea-titulo").focus()}),{id:"tarea-nueva"})),N("div",{id:"tarea-pie"},N("p",{id:"tarea-mensaje",role:"status"})),N("div",{id:"tarea-reparto",hidden:!0}));let u=E=>{Ut("tarea-mensaje").textContent=E},d=()=>({pieza:i.pieza,base:i.base}),p=()=>"cota:"+Ii(d()).find(E=>typeof E.value=="number").id,f=E=>E.tipo+(E.cota||E.que||E.operacion||E.componente?":"+(E.cota||E.que||E.operacion||E.componente):"");function m(E,D=1){let[V,K]=E.split(":"),J=Ii(d()).find(re=>re.id===K);return{tipo:V,...{cota:()=>({cota:K,op:"=",valor:J.value}),opcion:()=>({cota:K,valor:J.choices[0]}),medida:()=>({que:K,op:"<=",valor:on[K].unidad==="mm"?100:25}),soportes:()=>({}),cabe:()=>({impresora:""}),operaciones:()=>({operacion:K,cuantas:K==="Taladro"?4:1}),componente:()=>({componente:K})}[V](),puntos:D}}function x(){let E=Ii(d());return[["Cotas",E.filter(D=>typeof D.value=="number").map(D=>["cota:"+D.id,D.label])],["Opciones",E.filter(D=>D.choices).map(D=>["opcion:"+D.id,D.label])],["Medidas de la pieza",h0.map(D=>["medida:"+D,on[D].nombre])],["Impresi\xF3n",[["soportes","Sin soportes"],["cabe","Cabe en la impresora"]]],...i.pieza==="libre"?[["Operaciones",Object.entries(ir).map(([D,V])=>["operaciones:"+D,"N\xFAmero de "+V.varios])]]:[],...i.pieza==="carcasa"?[["Componentes",hi.map(D=>["componente:"+D.id,D.name])]]:[]].filter(D=>D[1].length)}function h(E,D,V,K,{libre:J,nombre:re="Valor"}={}){let Ae=K?" ("+K+")":"",Ce=E.min!==void 0?"propio":E.valor===void 0&&J?"":"igual",Le=me=>{let ve=Bh(E.valor)??Bh(E.min)??D.value;if(delete E.valor,delete E.min,delete E.max,delete E.paso,me==="igual"&&(E.valor=ve),me==="propio"){let be=Re=>Number(Re.toFixed(4)),De=D.step===1?Math.max(1,Math.round(ve/10)):ve>=20?5:ve>=8?1:Math.max(D.step||.1,.2);E.min=be(Math.max(D.min,ve-2*De)),E.max=be(Math.min(D.max,E.min+4*De)),E.paso=be(De)}V(),w()},Be=[r("Para qui\xE9n",c(Ce,[...J?[["","Cualquier medida"]]:[],["igual","Igual para todos"],["propio","Distinto por alumno"]],me=>Le(me.target.value)))];return Ce==="igual"&&Be.push(r(re+Ae,o(E,"valor",{min:D.min,max:D.max}))),Ce==="propio"&&Be.push(r("Desde"+Ae,o(E,"min",{min:D.min,max:D.max})),r("Hasta"+Ae,o(E,"max",{min:D.min,max:D.max})),r("De cu\xE1nto en cu\xE1nto"+Ae,o(E,"paso",{min:0}))),Be}let g=[["=","Exactamente"],[">=","Al menos"],["<=","Como mucho"]];function y(E,D,V,K){let J=(E==="criterios"?"Criterio ":"Pregunta ")+(D+1);return N("fieldset",{clase:"pinputs fila-tarea","data-fila":J},N("legend",{texto:J+(E==="preguntas"?" \xB7 "+b0[i[E][D].tipo]:"")}),...V,r("Puntos",o(i[E][D],"puntos",{min:0,max:100})),ot("Quitar",K,{"aria-label":"Quitar "+J.toLowerCase(),clase:"quitar"}))}function S(E){let D=i.criterios[E],V=()=>{let re=Ut("tarea-criterios").children[E],Ae=[...re.querySelectorAll("select,input")].indexOf(document.activeElement);re.replaceWith(S(E)),Ae>=0&&Ut("tarea-criterios").children[E].querySelectorAll("select,input")[Ae]?.focus()},K=[r("Qu\xE9 se pide",c(f(D),x(),re=>{i.criterios[E]=m(re.target.value,D.puntos),V(),w()}))],J=Ii(d()).find(re=>re.id===D.cota);if(D.tipo==="cota"&&K.push(r("Condici\xF3n",c(D.op,g,s(D,"op",re=>re.value))),...h(D,J,V,/°/.test(J.label)||J.step===1?"":"mm")),D.tipo==="opcion"&&K.push(r("Tiene que ser",c(D.valor,J.choices.map(re=>[re,re]),s(D,"valor",re=>re.value)))),D.tipo==="medida"){let re=on[D.que];K.push(r("Condici\xF3n",c(D.op,re.unidad==="mm"?g:g.slice(1),s(D,"op",Ae=>Ae.value)),D.que==="masa"?"Con el relleno y los per\xEDmetros de C\xE1lculos.":re.unidad==="mm"?"Si hay varios cuerpos, mide el conjunto como se ve en la app.":""),...h(D,{value:25,min:.01,max:1e4,step:.1},V,re.unidad))}if(D.tipo==="cabe"&&K.push(r("Impresora",c(D.impresora,[["","La que elija el alumno"],...Object.keys(Qi).map(re=>[re,re])],s(D,"impresora",re=>re.value)))),D.tipo==="operaciones"){let re=jt.operaciones[D.operacion].find(Ae=>Ae.id===ir[D.operacion].campo);K.push(r("Cu\xE1ntos, al menos",o(D,"cuantas",{min:1,max:200,step:1})),...h(D,re,V,"mm",{libre:!0,nombre:re.label}))}return y("criterios",E,K,()=>P("criterios",E))}let _=E=>on[E].nombre+", en "+on[E].unidad+".",M=E=>({tipo:E,...{calculo:()=>({texto:_("volumen"),que:"volumen",tolerancia:2}),opcion:()=>({texto:"",opciones:["",""],porque:""}),abierta:()=>({texto:""})}[E](),puntos:1});function C(E){let D=i.preguntas[E],V=()=>Ut("tarea-preguntas").children[E].replaceWith(C(E)),K=[r("Pregunta",l(D,"texto",wt.pregunta,!0))];if(K[0].classList.add("ancho"),D.tipo==="calculo"&&K.push(r("La respuesta es",c(D.que,Object.entries(on).map(([J,re])=>[J,re.nombre+" ("+re.unidad+")"]),J=>{let re=D.texto===_(D.que);D.que=J.target.value,re&&(D.texto=_(D.que)),V(),Ut("tarea-preguntas").children[E].querySelector("select").focus(),w()}),"Se calcula con la pieza de cada alumno."),r("Margen \xB1 (%)",o(D,"tolerancia",{min:.1,max:50}))),D.tipo==="opcion"){let J="correcta-"+E,re=N("div",{clase:"ancho opciones",role:"group","aria-label":"Opciones. Marca la correcta"},N("p",{clase:"nota",texto:"Escribe las opciones y marca la correcta."}));D.opciones.forEach((Ce,Le)=>re.append(N("div",{clase:"opcion"},N("input",{type:"radio",name:J,checked:D.correcta===Le,"aria-label":"La correcta es la opci\xF3n "+(Le+1),onchange:()=>{D.correcta=Le,w()}}),N("input",{maxLength:wt.opcion,value:Ce,"aria-label":"Opci\xF3n "+(Le+1),oninput(){D.opciones[Le]=this.value,w()}}),D.opciones.length>2&&ot("\xD7",()=>{D.opciones.splice(Le,1),D.correcta===Le?delete D.correcta:D.correcta>Le&&D.correcta--,V(),w()},{"aria-label":"Quitar la opci\xF3n "+(Le+1)})))),D.opciones.length<wt.opciones&&re.append(ot("+ Opci\xF3n",()=>{D.opciones.push(""),V(),[...Ut("tarea-preguntas").children[E].querySelectorAll(".opcion input:not([type=radio])")].at(-1).focus(),w()}));let Ae=r("Explicaci\xF3n (opcional)",l(D,"porque",wt.porque));Ae.classList.add("ancho"),K.push(re,Ae)}return D.tipo==="abierta"&&K[0].append(N("small",{texto:"La punt\xFAas t\xFA al corregir."})),y("preguntas",E,K,()=>P("preguntas",E))}let v={criterios:S,preguntas:C},A=E=>Ut("tarea-"+E).replaceChildren(...i[E].map((D,V)=>v[E](V)));function B(E,D){if(i[E].length>=wt[E]){u("La tarea admite hasta "+wt[E]+" "+E+".");return}i[E].push(D);let V=v[E](i[E].length-1);Ut("tarea-"+E).append(V),V.querySelector("select,textarea,input")?.focus(),w()}function P(E,D){i[E].splice(D,1),A(E);let V=Ut("tarea-"+E).children;(V[Math.min(D,V.length-1)]?.querySelector(".quitar")??Ut(E==="criterios"?"tarea-mas-criterio":"tarea-mas").closest("button")??Ut("tarea-mas").firstChild).focus(),w()}function U(){let E=[["Plantillas",wn.map(re=>[re.id,re.name])],["Pieza nueva",Object.keys(jt.bases).map(re=>["libre:"+re,"Pieza nueva \xB7 "+re])]],D=c(i.pieza+(i.pieza==="libre"?":"+i.base:""),E,re=>{[i.pieza,i.base]=re.target.value.split(":"),i.base||delete i.base;let Ae=new Set(x().flatMap(Be=>Be[1].map(me=>me[0]))),Ce=i.criterios.length;i.criterios=i.criterios.filter(Be=>Ae.has(f(Be))),i.criterios=i.criterios.map(Be=>{try{return li({...zh(),titulo:"x",enunciado:"x",...d(),criterios:[Be]}),Be}catch{return Be.tipo==="cota"||Be.tipo==="opcion"?m(f(Be),Be.puntos):Be}}),A("criterios"),j();let Le=Ce-i.criterios.length;u(Le?"Se "+(Le===1?"ha quitado 1 criterio que no es":"han quitado "+Le+" criterios que no son")+" de esta pieza.":""),w()});D.id="tarea-pieza";let V=l(i,"titulo",wt.titulo),K=l(i,"enunciado",wt.enunciado,!0),J=r("Enunciado",K);V.id="tarea-titulo",K.id="tarea-enunciado",J.classList.add("ancho"),Ut("tarea-cabecera").replaceChildren(r("T\xEDtulo",V),r("Pieza",D),J,r("Fecha orientativa (opcional)",N("input",{id:"tarea-fecha",type:"date",value:i.fecha||"",oninput:s(i,"fecha",re=>re.value)}),"La app no cierra la entrega."),r("Alumnos en la clase",(()=>{let re=o(i,"alumnos",{min:1,max:999,step:1});return re.id="tarea-alumnos",re})()),N("label",{clase:"marcar"},N("input",{id:"tarea-solucion",type:"checkbox",checked:i.solucion===!0,onchange:s(i,"solucion",re=>re.checked)})," El alumno puede ver la soluci\xF3n despu\xE9s de entregar"))}function j(){let E=fc[i.pieza];Ut("tarea-banco").replaceChildren(...E?[r("A\xF1adir una pregunta del banco",c("",[["","Elige una\u2026"],...E.map((D,V)=>[V,D.q])],D=>{let V=E[D.target.value];D.target.value="",V&&B("preguntas",{tipo:"opcion",texto:V.q,opciones:[...V.options],correcta:V.answer,porque:V.why,puntos:1})}),"Tambi\xE9n salen en Ejercicios, con su respuesta.")]:[])}function O(E){i=structuredClone(E),U(),A("criterios"),A("preguntas"),j(),w()}function w(){try{localStorage.setItem(v_,JSON.stringify(i))}catch{}Ut("tarea-reparto").hidden=!0,Ut("tarea-tabla").open=!1;let E=[...i.criterios,...i.preguntas].reduce((D,V)=>D+(Bh(V.puntos)??0),0);Ut("tarea-total").textContent="Total: "+le(Math.round(E*100)/100)+(E===1?" punto":" puntos"),clearTimeout(a),a=setTimeout(I,300)}let L=(E,D)=>N("p",{clase:D,texto:E});function z(E){for(let K of n.querySelectorAll(".fila-tarea[data-mal]"))delete K.dataset.mal,K.removeAttribute("aria-describedby");let D=/^(?:Criterio|Pregunta) \d+/.exec(E)?.[0],V=D&&n.querySelector('[data-fila="'+D+'"]');return V&&(V.dataset.mal="si",V.setAttribute("aria-describedby","tarea-revision")),V}function I(){let E,D=Ut("tarea-revision");Ut("tarea-tabla").hidden=!0;try{E=li(i)}catch(Ce){return z(Ce.message),D.replaceChildren(L("\u2717 "+Ce.message,"aviso-cota")),null}let V=d_(E),K=E.alumnos??0,J=[],re=f0(E),Ae=V.N>999999n?"m\xE1s de un mill\xF3n de":le(Number(V.N));return z(re),V.choque&&J.push(L("\u2717 Los criterios "+V.choque.join(" y ")+" no se pueden cumplir a la vez.","aviso-cota")),re&&J.push(L("\u2717 "+re,"aviso-cota")),V.N===1n?J.push(L(E.criterios.length?"Todos los alumnos reciben los mismos datos.":"Sin criterios: solo hay preguntas.")):J.push(BigInt(K)>V.N?L("\u25B2 Hay "+Ae+" combinaciones para "+K+" alumnos: algunas se repetir\xE1n. Ampl\xEDa un intervalo o baja el paso.","aviso-cota"):L("\u2713 "+Ae+" combinaciones distintas. "+(V.N>999999n?"No se repite ninguna.":"Hasta "+Ae+" alumnos no se repite ninguna."))),V.malas&&!V.choque&&J.push(L("\u25B2 "+(V.N===1n?"La pieza no se puede construir con el resto de cotas como vienen. ":V.malas+" de "+(V.todas?"":"las primeras ")+V.probadas+" combinaciones no se pueden construir con el resto de cotas como vienen. ")+"El alumno tendr\xE1 que cambiar otras cotas, o ajusta t\xFA los valores. Ejemplo: "+V.ejemplo,"aviso-cota")),V.N>1n&&J.push(L("Los datos salen del t\xEDtulo, la pieza y los intervalos. Si los cambias despu\xE9s de repartirla, cambian para todos.","nota")),D.replaceChildren(...J),Ut("tarea-tabla").hidden=V.N===1n,V.choque||re?null:E}function X(){clearTimeout(a);let E=I();if(E)return u(""),E;u("Falta algo antes de seguir: mira los avisos de arriba.");let D=n.querySelector(".fila-tarea[data-mal]");return D?D.querySelector("select,textarea,input").focus():i.titulo.trim()?i.enunciado.trim()||Ut("tarea-enunciado").focus():Ut("tarea-titulo").focus(),null}function G(){let E;try{E=li(i)}catch{return}let D=E.criterios.map((K,J)=>[K,J]).filter(([K])=>K.min!==void 0),V=E.alumnos??30;D.length&&Ut("tarea-tabla").lastChild.replaceChildren(N("table",{},N("thead",{},N("tr",{},N("th",{texto:"Alumno",scope:"col"}),D.map(([,K])=>N("th",{texto:"Criterio "+(K+1),scope:"col"})))),N("tbody",{},Array.from({length:V},(K,J)=>{let re=Vo(E,String(J+1));return N("tr",{},N("th",{texto:J+1,scope:"row"}),D.map(([Ae,Ce])=>N("td",{texto:Ps(E,Ae,re[Ce])})))}))))}let W=E=>new Blob([E],{type:"application/json"});function Z(){let E;try{E=s_(i)}catch(D){u(D.message),z(D.message);return}wi(W(E),v0(i)+"-profesor.json"),t(li(i)),u("Copia del profesor guardada. Lleva las respuestas: no la repartas.")}function ne(){let E=X();if(!E)return;t(E);let D=Ut("tarea-reparto"),V=N("p",{role:"status",id:"tarea-reparto-nota"}),K=[N("h3",{texto:"Repartir la tarea"})],J="";try{J=l_(E,document.baseURI)}catch(Ae){K.push(N("p",{texto:Ae.message}))}if(J){let Ae=N("input",{id:"tarea-enlace",readOnly:!0,value:J}),Ce=N("canvas",{id:"tarea-qr","aria-label":"QR para abrir la tarea"});K.push(r("Enlace para el alumnado",Ae),N("div",{clase:"actions"},ot("Copiar enlace",async()=>{try{await navigator.clipboard.writeText(J),V.textContent="Enlace copiado."}catch{Ae.focus(),Ae.select(),V.textContent="Enlace seleccionado. Usa Copiar en el men\xFA del dispositivo."}},{id:"tarea-copiar"})));try{lu(Ce,J),K.push(Ce),J.length>900&&K.push(N("p",{clase:"nota",texto:"El QR lleva mucho texto y es muy denso: ens\xE9\xF1alo grande o usa el enlace."}))}catch{K.push(N("p",{texto:"La tarea es demasiado larga para un QR. Usa el enlace o el archivo."}))}}K.push(N("div",{clase:"actions"},ot("Descargar archivo para el alumnado",()=>{wi(W(JSON.stringify(Vr(E))),v0(E)+".json"),V.textContent="El alumno lo abre en Aula y descargas, \xABTareas\xBB."},{id:"tarea-archivo"})),V);let re=E.preguntas.some(Ae=>Ae.tipo==="opcion");K.push(N("p",{clase:"nota",texto:"La tarea queda en \xABCorregir entregas\xBB de este navegador. Guarda tambi\xE9n la copia del profesor: la necesitar\xE1s para corregir en otro."+(re&&!E.solucion?" El enlace no lleva las respuestas del cuestionario. ":" ")+"Sin servidor no hay secretos: quien sepa programar puede calcular lo que se pide."})),D.replaceChildren(...K),D.hidden=!1,u("Tarea lista para repartir."),D.scrollIntoView({block:"nearest"})}async function ue(E){let D=E.target.files[0];if(E.target.value="",!!D)try{if(D.size>wt.bytes)throw Error("La tarea supera 100 kB.");let V=await D.text(),K;try{K=JSON.parse(V.replace(/^\uFEFF/,""))?.format}catch{}if(K==="cotas3d-reto-1"){let{tarea:Ae,fuera:Ce}=f_(Bo(JSON.parse(V.replace(/^\uFEFF/,""))));O(Ae),u("Reto copiado a una tarea nueva: cada alumno tendr\xE1 datos distintos de los del reto."+(Ce.length?" No se ha podido copiar "+Ce.join(" ni ")+".":"")+" El reto original se sigue abriendo en Ejercicios.");return}let J=Is(V);O(J);let re=f0(J);u("Tarea abierta: "+Ia(J)+", "+le(gc(J)>999999n?999999:Number(gc(J)))+" combinaciones."+(re?" "+re:""))}catch(V){u(V.message)}}try{let E=JSON.parse(localStorage.getItem(v_));if(!E||E.format!==Hr||!Array.isArray(E.criterios)||!Array.isArray(E.preguntas))throw 0;O({...zh(),...E})}catch{for(let E of["criterios","preguntas"])Ut("tarea-"+E).replaceChildren();O(p_),u("Este es un ejemplo: c\xE1mbialo a tu gusto o pulsa \xABNueva\xBB.")}return{cargar:O}}import{PROJECT as S0}from"./js/config.js";var A0="cotas3d-aula-1",zt={archivos:300,archivo:1e7,zip:2e8,copia:6e7,comentario:2e3,clase:60,clases:60,tareas:500,versiones:3e3},Jt=n=>{throw Error(n)},Xr=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),vc=n=>Math.round(n*100)/100,OC=(n,e,t)=>Number.isInteger(n)&&n>=e&&n<=t,rr=n=>/^\d+$/.test(n),A_=(n,e)=>rr(n)&&rr(e)?n-e:rr(n)?-1:rr(e)?1:n.localeCompare(e,"es"),kh=n=>n[0]===80&&n[1]===75&&(n[2]===3&&n[3]===4||n[2]===5&&n[3]===6),E_=n=>/\/$|(^|\/)(__MACOSX\/|\._|\.DS_Store$|Thumbs\.db$|desktop\.ini$)/i.test(n);function*UC(n,e,t){n[6]&1&&Jt("El ZIP tiene contrase\xF1a. Descompr\xEDmelo y carga los archivos.");let i=[],a=0;try{$f(n,{filter(r){return i.push({n:a++,nombre:r.name,pesa:r.originalSize}),!1}})}catch{Jt("El ZIP est\xE1 da\xF1ado o no se ha descargado completo.")}i.some(r=>r.nombre==="[Content_Types].xml")&&Jt("No es una entrega: parece un 3MF o un documento de Office.");for(let r of i){if(E_(r.nombre))continue;if(++e.archivos>zt.archivos&&Jt("Hay m\xE1s de "+zt.archivos+" archivos. C\xE1rgalos en varias veces."),r.pesa>zt.archivo){yield{nombre:r.nombre,mensaje:"El archivo supera 10 MB."};continue}(e.bytes+=r.pesa)>zt.zip&&Jt("El ZIP descomprimido supera 200 MB. C\xE1rgalo por partes.");let s=null,o=0;try{s=Object.values($f(n,{filter:()=>o++===r.n}))[0]}catch{}if(!s||s.length!==r.pesa){yield{nombre:r.nombre,mensaje:"Est\xE1 da\xF1ado dentro del ZIP."};continue}yield*T_({nombre:r.nombre,bytes:s},e,t+1)}}function*T_({nombre:n,bytes:e},t,i){try{if(kh(e)){i>1&&Jt("Es un ZIP dentro de otro ZIP. Descompr\xEDmelo y c\xE1rgalo aparte."),yield*UC(e,t,i);return}let a=new TextDecoder("latin1").decode(e.subarray(0,1024));if(!a.includes("%PDF-")&&e.length<=1e6&&/^\s*(\xEF\xBB\xBF)?\s*\{/.test(a)){let r=new TextDecoder().decode(e).replace(/^\uFEFF/,""),s;try{s=JSON.parse(r)}catch{Jt("El archivo est\xE1 da\xF1ado o no se ha descargado completo.")}if(typeof s.format=="string"&&s.format.startsWith("cotas3d-tarea-")){yield{nombre:n,tarea:Is(r)};return}s.format===A0&&Jt("Es una copia de seguridad. \xC1brela en \xABCopia de seguridad y borrado\xBB."),s.schema!==void 0&&s.values&&Jt("Es un dise\xF1o suelto, no una entrega. El alumno tiene que pulsar \xABEntregar\xBB y subir el PDF.")}else a.includes("%PDF-")||Jt("No es una entrega. Tiene que ser el PDF que descarga \xABEntregar\xBB.");yield{nombre:n,entrega:Fh(e)}}catch(a){yield{nombre:n,mensaje:a.message}}}function*w_(n,e={archivos:0,bytes:0}){for(let t of n)if(!E_(t.nombre)){if(!kh(t.bytes)&&++e.archivos>zt.archivos){yield{nombre:t.nombre,mensaje:"Hay m\xE1s de "+zt.archivos+" archivos. C\xE1rgalos en varias veces."};return}if(t.bytes.length>(kh(t.bytes)?zt.zip:zt.archivo)){yield{nombre:t.nombre,mensaje:"El archivo supera "+(kh(t.bytes)?"200":"10")+" MB."};continue}yield*T_(t,e,0)}}function C_(n){let e=structuredClone(n[0].tarea);return e.preguntas.forEach((t,i)=>{t.tipo==="opcion"&&!n.every(a=>a.tarea.preguntas[i].correcta===t.correcta)&&(delete t.correcta,delete t.porque)}),e}var Hh=(n,e)=>({clase:n,huella:e,entregas:[],elegida:{}}),FC=(n,e,t)=>({id:R_(e),cargada:t,e,medidas:null,fallo:"",puntos:Array(n.criterios.length+n.preguntas.length).fill(null),nota:null,comentario:""}),E0=({tarea:n,...e})=>e,R_=n=>qo(JSON.stringify(E0(n)));function I_(n,e,t,i=Date.now()){let a=FC(n,E0(t),i);return e.entregas.some(r=>r.id===a.id)?!1:(e.entregas.push(a),delete e.elegida[t.alias],!0)}var BC=(n,e)=>n.cargada-e.cargada||(n.e.fecha<e.e.fecha?-1:n.e.fecha>e.e.fecha?1:0),Vh=(n,e)=>n.entregas.filter(t=>t.e.alias===e).sort(BC);function T0(n,e){let t=Vh(n,e);return t.find(i=>i.id===n.elegida[e])??t.at(-1)??null}function w0(n,e){let t=e.e,i=e.medidas??void 0,a=Rs(n,t.diseno),r=n.criterios.length,s=[...Ds(n,t.alias,t.diseno,i).map((u,d)=>({nombre:Wo(n,u),esperado:h_(n,u,u.dato),ok:a&&e.fallo&&u.ok===null?!1:u.ok,entregado:a?u.ok===null?e.fallo?"sin pieza":"sin comprobar":u.ahora||(u.ok?"s\xED":"no"):"otra pieza",puntos:u.puntos})),...Ph(n,t.respuestas,i).map((u,d)=>{let p=n.preguntas[d],f=t.respuestas[d],m=Pa(p,f);return{nombre:p.texto,pregunta:p.tipo,esperado:u.esperado,ok:p.tipo==="calculo"&&e.fallo?m&&null:m?u.ok:!1,entregado:m?p.tipo==="opcion"?p.opciones[f]:p.tipo==="calculo"?le(Ih(f))+" "+on[p.que].unidad:f:"sin responder",puntos:p.puntos}})];s.forEach((u,d)=>{u.propuesta=u.ok===!0?u.puntos:0,u.dados=e.puntos[d],u.valen=u.dados??u.propuesta,u.falta=u.puntos>0&&u.ok===null&&u.dados===null});let o=p0(n),l=vc(s.reduce((u,d)=>u+d.valen,0)),c=o?Math.min(10,vc(l/o*10)):null;return{filas:s,cumplidos:s.slice(0,r).filter(u=>u.ok===!0).length,criterios:r,puntos:l,max:o,propuesta:c,nota:e.nota??c,medida:!!(i||e.fallo)}}var zC=n=>n.criterios.flatMap((e,t)=>e.min!==void 0&&(e.tipo==="operaciones"||e.op==="=")?[t]:[]),b_=(n,e,t)=>n.length===1?e+" "+n[0]:t+" "+(n.length>3?n.slice(0,3).join(", ")+" y "+(n.length-3)+" m\xE1s":n.slice(0,-1).join(", ")+" y "+n.at(-1)),S_=n=>{let e=n.filter(rr),t=n.filter(i=>!rr(i));return[e.length&&b_(e,"del alumno","de los alumnos"),t.length&&b_(t,"del alias","de los alias")].filter(Boolean).join(" y ")},M0=n=>Array.isArray(n)?n.map(M0):Xr(n)?Object.fromEntries(Object.keys(n).sort().map(e=>[e,M0(n[e])])):n,M_=n=>JSON.stringify(M0([n.id,n.values,n.placements??null])),Gh=n=>{let e=new Date(n);return[e.getFullYear(),e.getMonth()+1,e.getDate()].map(t=>String(t).padStart(2,"0")).join("-")},Pi=(n,e,t)=>n+" "+(n===1?e:t);function jr(n,e,t){let i=[...new Set(t.entregas.map(m=>m.e.alias))],a=i.filter(rr),r=a.length>0||!i.length,s=[...new Set([...r?Array.from({length:e.alumnos},(m,x)=>String(x+1)):[],...i])].sort(A_),o=zC(n),l=new Map,c=m=>l.get(m)??(l.set(m,o.length?Vo(n,m):[]),l.get(m)),u=(m,x)=>o.every(h=>c(m)[h]===c(x)[h]),d=s.map(m=>{let x=T0(t,m);return{alias:m,x,ev:x&&w0(n,x),avisos:[]}}),p=d.filter(m=>m.x),f=new Map;for(let m of p){let x=M_(m.x.e.diseno);f.set(x,[...f.get(x)??[],m])}for(let m of p){let{alias:x,x:h,ev:g}=m,y=h.e,S=(A,B)=>m.avisos.push({tipo:A,texto:B}),_=Vh(t,x).length;if(Rs(n,y.diseno)||S("otra pieza","Ha entregado otra pieza: \xAB"+Ia({pieza:y.diseno.id,base:y.diseno.values.base})+"\xBB"),h.fallo?S("sin pieza","La pieza no se ha podido rehacer: "+h.fallo):g.medida||S("sin rehacer","Falta rehacer la pieza"),o.length&&o.some(A=>g.filas[A].ok===!1)&&Rs(n,y.diseno)){let A=o.filter(P=>n.criterios[P].tipo==="cota"),B=s.filter(P=>P!==x&&!u(x,P)&&A.every(U=>Math.abs(c(P)[U]-y.diseno.values[n.criterios[U].cota])<1e-6)).filter(P=>A.length===o.length||(U=>o.every(j=>U[j].ok===!0))(Ds(n,P,y.diseno,h.medidas??void 0)));B.length&&S("datos de otro","Su pieza cumple los datos "+S_(B)+", no los suyos")}let M=f.get(M_(y.diseno)).filter(A=>A!==m);if(M.length){let A=M.every(B=>u(x,B.alias));S(A?"igual":"id\xE9ntico","Dise\xF1o id\xE9ntico al "+S_(M.map(B=>B.alias))+(A?". Es normal: la tarea les pide lo mismo":""))}_>1&&S("repetida","Ha entregado "+_+" veces"),rr(x)&&+x>e.alumnos&&S("fuera de lista","La clase llega al "+e.alumnos),y.vista&&S("soluci\xF3n vista","Entregada despu\xE9s de ver la soluci\xF3n"),n.fecha&&y.fecha&&Gh(y.fecha)>n.fecha&&S("tarde","Entregada el "+ar(Gh(y.fecha))+", despu\xE9s de la fecha, seg\xFAn el reloj del alumno"),y.resultado&&g.medida&&!h.fallo&&n.criterios.some((A,B)=>y.resultado[B]!==null&&g.filas[B].ok!==null&&y.resultado[B]!==g.filas[B].ok)&&S("resultado distinto","Al alumno le sal\xEDa otro resultado en alg\xFAn criterio");let C=g.filas.filter(A=>A.falta&&A.pregunta==="abierta").length,v=g.filas.filter(A=>A.falta&&A.pregunta==="opcion").length;C&&S("por valorar","Falta valorar "+Pi(C,"pregunta abierta","preguntas abiertas")),v&&S("sin respuesta","No s\xE9 la respuesta correcta de "+Pi(v,"pregunta","preguntas")+": abre tu copia de la tarea o pon los puntos")}for(let m of d)m.x||m.avisos.push({tipo:"sin entrega",texto:"Sin entrega"});return d}var kC=n=>{if(typeof n=="number")return String(n).replace(".",",");let e=(/^\s*[=+\-@\t\r]/.test(n)?"'":"")+n;return/[";\n\r]/.test(e)?'"'+e.replaceAll('"','""')+'"':e};function P_(n,e){let t=(s,o)=>s.length>o?s.slice(0,o-1).trimEnd()+"\u2026":s,i=["Alias","Entregado","Fecha","Nota","Puntos","Puntos m\xE1ximos","Criterios cumplidos","Criterios",...n.criterios.map((s,o)=>"C"+(o+1)+" "+Wo(n,s)+" (m\xE1x. "+le(s.puntos)+")"),...n.preguntas.map((s,o)=>"P"+(o+1)+" "+t(s.texto,40)+" (m\xE1x. "+le(s.puntos)+")"),"Avisos","Comentario"],a=s=>Array(s).fill(""),r=e.map(({alias:s,x:o,ev:l,avisos:c})=>[rr(s)?+s:s,...o?["s\xED",o.e.fecha?ar(Gh(o.e.fecha)):"",l.nota??"",l.puntos,l.max,l.cumplidos,l.criterios,...l.filas.map(u=>u.falta?"":u.valen)]:["no",...a(6+n.criterios.length+n.preguntas.length)],c.map(u=>u.texto).join(". "),o?.comentario??""]);return"\uFEFF"+[i,...r].map(s=>s.map(kC).join(";")).join(`\r
`)+`\r
`}function C0(n,{alias:e,x:t,ev:i}){let{pages:a,start:r,line:s,heading:o}=$s("Correcci\xF3n  /  "+Fn(e),d=>S0.name+" "+S0.version+"   |   "+d),l=t.e;r(),s(n.titulo,5.4,44),s("Nota: "+(i.nota===null?"sin nota":le(i.nota)+" sobre 10")+"   ("+le(i.puntos)+" de "+le(i.max)+" puntos)",4.6,60),l.fecha&&s("Entregada el "+new Date(l.fecha).toLocaleString("es-ES",{dateStyle:"short",timeStyle:"short"})),t.comentario&&(o("Comentario"),s(t.comentario));let c=n.criterios.length,u=d=>d.falta?"Sin valorar":le(d.valen)+" de "+le(d.puntos);return c&&(o("Criterios"),i.filas.slice(0,c).forEach((d,p)=>s(p+1+". "+d.nombre+". Se pide: "+d.esperado+". Tu pieza: "+d.entregado+". Puntos: "+u(d)+"."))),i.filas.length>c&&(o("Preguntas"),i.filas.slice(c).forEach((d,p)=>{s(c+p+1+". "+d.nombre),s("Tu respuesta: "+d.entregado+(/[.!?…]$/.test(d.entregado)?"":".")+" Puntos: "+u(d)+"."),n.solucion&&d.esperado&&d.ok===!1&&s("Respuesta correcta: "+d.esperado+".")})),ls(a)}async function D_(n,e){let t={};for(let i of e){if(!i.x)continue;let a=Xo("comentarios",n,i.alias);for(let r=2;Object.hasOwn(t,a);r++)a=Xo("comentarios",n,i.alias).replace(/\.pdf$/,"-"+r+".pdf");t[a]=new Uint8Array(await C0(n,i).arrayBuffer())}return new Blob([ml(t)],{type:"application/zip"})}function L_(n,e,t){let i=e.filter(s=>s.clase===n.id&&s.entregas.length).map(s=>{let o=t.get(s.huella);return{h:s.huella,t:o.tarea,cuando:o.tarea.fecha||Gh(Math.min(...s.entregas.map(l=>l.cargada))),filas:jr(o.tarea,n,s)}}).sort((s,o)=>s.cuando<o.cuando?-1:s.cuando>o.cuando?1:s.t.titulo.localeCompare(o.t.titulo,"es")),a=[...new Set(i.flatMap(s=>s.filas.filter(o=>o.x).map(o=>o.alias)))].sort(A_),r=new Map;for(let s of i)for(let{x:o,ev:l}of s.filas)o&&l.filas.forEach(c=>{if(c.ok===null||c.pregunta==="abierta")return;let u=r.get(c.nombre)??{nombre:c.nombre,fallan:0,de:0,tareas:new Set};u.de++,u.fallan+=c.ok?0:1,u.tareas.add(s.h),r.set(c.nombre,u)});return{tareas:i.map(({h:s,t:o})=>({huella:s,titulo:o.titulo})),filas:a.map(s=>{let o=i.map(c=>{let u=c.filas.find(d=>d.alias===s);return u?.x?u.ev.nota:null}),l=o.filter(c=>c!==null);return{alias:s,notas:o,media:l.length?vc(l.reduce((c,u)=>c+u,0)/l.length):null}}),fallos:[...r.values()].filter(s=>s.fallan).map(s=>({...s,tareas:s.tareas.size})).sort((s,o)=>o.fallan/o.de-s.fallan/s.de||o.fallan-s.fallan||s.nombre.localeCompare(o.nombre,"es"))}}var N_=n=>Number.isFinite(n)&&n>=0?Math.floor(n):0;function _c(n){return(!Xr(n)||typeof n.id!="string"||!/^[a-z0-9]{1,24}$/.test(n.id)||!OC(n.alumnos,1,999))&&Jt("Una clase no es v\xE1lida."),{id:n.id,nombre:Ri(n.nombre,zt.clase,"Nombre de la clase"),alumnos:n.alumnos}}function R0(n){Xr(n)||Jt("Una tarea no es v\xE1lida.");let e=li(n.tarea);return{huella:qi(e),tarea:e,propia:n.propia===!0,creada:N_(n.creada)}}function GC(n){if(n==null)return null;Xr(n)||Jt("Las medidas de una entrega no son v\xE1lidas.");let e={};for(let t of[...Object.keys(on),"soporte"])e[t]=n[t]===null||Number.isNaN(n[t])?null:Number.isFinite(n[t])&&n[t]>=0?n[t]:Jt("Las medidas de una entrega no son v\xE1lidas.");return{...e,cabe:n.cabe===!0,seCae:n.seCae===!0}}var HC=n=>[...n.criterios,...n.preguntas].map(e=>e.puntos);function I0(n,e,t){(!Xr(n)||!e.has(n.clase)||!t.has(n.huella)||!Array.isArray(n.entregas)||n.entregas.length>zt.versiones)&&Jt("Una tabla de notas no es v\xE1lida.");let i=t.get(n.huella).tarea,a=HC(i),r=Hh(n.clase,n.huella),s=new Set;for(let o of n.entregas){(!Xr(o)||!Array.isArray(o.puntos)||o.puntos.length!==a.length||!o.puntos.every((u,d)=>u===null||Number.isFinite(u)&&u>=0&&u<=a[d])||!(o.nota===null||Number.isFinite(o.nota)&&o.nota>=0&&o.nota<=10))&&Jt("Los puntos de una entrega no son v\xE1lidos.");let l=E0(y0(i,o.e)),c=R_(l);s.has(c)||(s.add(c),r.entregas.push({id:c,cargada:N_(o.cargada),e:l,medidas:GC(o.medidas),fallo:Ri(o.fallo??"",500,"Entrega",{vacio:!0}),puntos:o.puntos.map(u=>u===null?null:vc(u)),nota:o.nota===null?null:vc(o.nota),comentario:Ri(o.comentario??"",zt.comentario,"Comentario",{vacio:!0,lineas:!0})}))}if(Xr(n.elegida))for(let o of r.entregas)n.elegida[o.e.alias]===o.id&&Object.hasOwn(n.elegida,o.e.alias)&&(r.elegida[o.e.alias]=o.id);return r}function O_({clases:n,tareas:e,tablas:t},i=new Date){let a={format:A0,app:S0.version,fecha:i.toISOString().slice(0,19)+"Z",clases:[...n.values()],tareas:[...e.values()],tablas:[...t.values()].filter(r=>r.entregas.length)};return JSON.stringify({...a,suma:qo(JSON.stringify(a))})}function U_(n){n.length>zt.copia&&Jt("La copia supera "+zt.copia/1e6+" MB.");let e;try{e=JSON.parse(n.replace(/^\uFEFF/,""))}catch{Jt("La copia est\xE1 da\xF1ada o no se ha descargado completa.")}(!Xr(e)||typeof e.format!="string"||!e.format.startsWith("cotas3d-aula-"))&&Jt("El archivo no es una copia de seguridad de \xABCorregir\xBB."),e.format!==A0&&Jt("Esta copia se hizo con una versi\xF3n m\xE1s nueva de Cotas3D. Actualiza la p\xE1gina.");let{suma:t,...i}=e;t!==qo(JSON.stringify(i))&&Jt("La copia est\xE1 da\xF1ada o se ha cambiado.");for(let[o,l]of[["clases",zt.clases],["tareas",zt.tareas],["tablas",zt.clases*zt.tareas]])(!Array.isArray(e[o])||e[o].length>l)&&Jt("La copia no es v\xE1lida.");let a=new Map(e.clases.map(o=>{let l=_c(o);return[l.id,l]})),r=new Map(e.tareas.map(o=>{let l=R0(o);return[l.huella,l]})),s=new Map;a.size!==e.clases.length&&Jt("La copia repite una clase.");for(let o of e.tablas){let l=I0(o,a,r),c=La(l.clase,l.huella);s.has(c)&&Jt("La copia repite una tabla de notas."),s.set(c,l)}return{clases:a,tareas:r,tablas:s,fecha:typeof e.fecha=="string"&&!Number.isNaN(Date.parse(e.fecha))?e.fecha:""}}var La=(n,e)=>n+"/"+e,bc=({clases:n,tablas:e})=>Pi(n.size,"clase","clases")+" y "+Pi([...e.values()].reduce((t,i)=>t+i.entregas.length,0),"entrega","entregas");var VC="Cotas3D-aula",Sc="datos",WC="Cotas3D-aula",P0=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});async function F_(n){let e=null;try{let r=indexedDB.open(VC,1);r.onupgradeneeded=()=>r.result.createObjectStore(Sc),e=await P0(r)}catch{}let t=null;try{t=new BroadcastChannel(WC),t.onmessage=()=>n?.()}catch{}async function i(r){if(!e)return!1;let s=e.transaction(Sc,"readwrite"),o=new Promise((l,c)=>{s.oncomplete=l,s.onerror=s.onabort=()=>c(s.error??Error("No se ha podido guardar."))});try{r(s.objectStore(Sc))}catch(l){try{s.abort()}catch{}throw await o.catch(()=>{}),l}return await o,t?.postMessage("cambio"),!0}let a=r=>[...[...r.clases.values()].map(s=>["c/"+s.id,s]),...[...r.tareas.values()].map(s=>["t/"+s.huella,s]),...[...r.tablas.values()].map(s=>["n/"+La(s.clase,s.huella),s])];return{guarda:!!e,async leer(){let r={clases:new Map,tareas:new Map,tablas:new Map,raros:0};if(!e)return r;let s=e.transaction(Sc).objectStore(Sc),[o,l]=await Promise.all([P0(s.getAllKeys()),P0(s.getAll())]),c=(u,d)=>o.forEach((p,f)=>{if(String(p).startsWith(u))try{d(l[f])}catch{r.raros++}});return c("c/",u=>{let d=_c(u);r.clases.set(d.id,d)}),c("t/",u=>{let d=R0(u);r.tareas.set(d.huella,d)}),c("n/",u=>{let d=I0(u,r.clases,r.tareas);r.tablas.set(La(d.clase,d.huella),d)}),r},clase:r=>i(s=>s.put(r,"c/"+r.id)),tarea:r=>i(s=>s.put(r,"t/"+r.huella)),tablas:r=>i(s=>{for(let o of r)s.put(o,"n/"+La(o.clase,o.huella))}),sustituir:r=>i(s=>{s.clear();for(let[o,l]of a(r))s.put(l,o)}),borrar:r=>i(s=>{for(let o of r)s.delete(o)})}}var qC=12e4,sr=class extends Error{};function B_(){let n=null,e=null,t=0,i=[],a=null,r=f=>{let m=new Worker(f,{type:"module"});return m.onerror=()=>o(new sr("No se ha podido abrir el n\xFAcleo CAD. Recarga la p\xE1gina.")),m};function s(){n?.terminate(),e?.terminate(),n=e=null}function o(f){let m=a;s(),m?.mal(f)}function l(f,m,x,h=qC){return new Promise((g,y)=>{let S=++t,_=setTimeout(()=>o(Error("La pieza tarda demasiado en calcularse.")),h),M=C=>v=>{clearTimeout(_),a=null,C(v)};a={mal:M(y)},f.onmessage=({data:C})=>{C.rev===S&&(C.type==="error"||C.error?a?.mal(Error(C.message??C.error)):a&&M(g)(C))},f.postMessage({...m,rev:S},x)})}async function c(f){n??=r("./js/engine.js");let{meshes:m,volume:x,medida:h}=await l(n,{type:"build",id:f.id,values:f.values,placements:f.placements});e??=r("./js/posturas.js");let g=m.map(B=>({name:B.name,vertices:Float64Array.from(B.vertices),normals:Float32Array.from(B.normals),triangles:Uint32Array.from(B.triangles)})),{id:y,values:S,bed:_,rotation:M,postura:C,plate:v}=f,A=await l(e,{mallas:g,diseno:{id:y,values:S,bed:_,rotation:M,postura:C,plate:v}},g.flatMap(B=>[B.vertices.buffer,B.normals.buffer,B.triangles.buffer]));return{meshes:m,impresion:A,medidas:{...Ch(f,{meshes:m,volumen:x,medida:h}),...Rh(A)}}}let u=!1,d;async function p(){if(!u){for(u=!0,clearTimeout(d);i.length;){let f=i.shift();if(f.sigue&&!f.sigue()){f.mal(new sr("Ya no hace falta."));continue}try{f.ok(await c(f.d))}catch(m){f.mal(m)}}u=!1,d=setTimeout(s,6e4)}}return{construir:(f,{antes:m=!1,sigue:x}={})=>new Promise((h,g)=>{i[m?"unshift":"push"]({d:f,ok:h,mal:g,sigue:x}),p()}),parar(){let f=i;i=[];for(let m of f)m.mal(new sr("Parado."));o(new sr("Parado."))}}}var z_="Cotas3D-aula",Wh=n=>n.replace(/(\d) (?=(?:mm|g|cm³)(?!\w))/g,"$1\xA0"),XC=()=>new Promise(n=>setTimeout(n)),jo=n=>n?new Date(n).toLocaleString("es-ES",{dateStyle:"short",timeStyle:"short"}):"sin fecha",jC=n=>n[0].toUpperCase()+n.slice(1),YC=new Map([[!0,["\u2713","Bien"]],[!1,["\u2717","Mal"]],[null,["\u25CB","Sin comprobar"]]]);function k_({host:n,save:e}){let t=null,i=null,a="",r="",s=null,o=new Map,l=[],c=!1,u=!1,d=!1,p=!1,f=null,m=0,x=null,h=B_(),g=T=>document.getElementById(T),y=T=>{try{localStorage.setItem(z_,JSON.stringify({...S(),...T}))}catch{}};function S(){try{let T=JSON.parse(localStorage.getItem(z_));return T&&typeof T=="object"?T:{}}catch{return{}}}let _=T=>{g("aula-mensaje").textContent=T},M=(T,b,F)=>N("label",{},T,b,F&&N("small",{texto:F})),C=(T,b,F={},ee="button")=>N("label",{clase:ee},T,N("input",{type:"file",hidden:!0,...F,onchange:ae=>{let pe=[...ae.target.files];ae.target.value="",pe.length&&b(pe)}})),v=()=>t.clases.get(a),A=()=>t.tareas.get(r)?.tarea,B=(T,b)=>t.tablas.get(La(T,b)),P=(T,b)=>B(T,b)?.entregas.length?b:[...t.tablas.values()].filter(F=>F.clase===T&&F.entregas.length).sort((F,ee)=>Math.max(...ee.entregas.map(ae=>ae.cargada))-Math.max(...F.entregas.map(ae=>ae.cargada)))[0]?.huella??(t.tareas.has(b)?b:[...t.tareas.values()].sort((F,ee)=>ee.creada-F.creada)[0]?.huella??""),U=()=>B(a,r)??Hh(a,r);async function j(T){try{if(await T(i)===!1)return}catch{g("aula-guardado").textContent="No se ha podido guardar en este navegador. Descarga una copia de seguridad antes de cerrar la p\xE1gina.",g("aula-guardado").classList.add("aviso-cota")}}let O=()=>"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);async function w(){if(t=await i.leer(),!t.clases.size){let b={id:O(),nombre:"Mi clase",alumnos:30};t.clases.set(b.id,b),t.raros||await j(F=>F.clase(b))}let T=S();t.clases.has(a)||(a=t.clases.has(T.clase)?T.clase:t.clases.keys().next().value),t.tareas.has(r)||(r=P(a,T.tarea))}let L=()=>x??=(async()=>{i=await F_(()=>{p=!0,z()}),await w()})();async function z(){!p||c||s||document.hidden||!n.open||(p=!1,await w(),ve())}document.addEventListener("visibilitychange",()=>{document.hidden?G():z()}),window.addEventListener("pagehide",()=>G());let I=new Set,X;function G(){if(clearTimeout(X),!I.size)return;let T=[...I];I=new Set,j(b=>b.tablas(T)).then(()=>{let b=g("aula-guardado-uno");b&&(b.textContent=i.guarda?"Guardado":"")})}function W(T){I.add(T);let b=g("aula-guardado-uno");b&&(b.textContent=""),clearTimeout(X),X=setTimeout(G,400)}async function Z(T,b=!0){await L();let F=qi(T),ee=t.tareas.get(F),ae={huella:F,tarea:T,propia:b||!!ee?.propia,creada:ee?.creada??Date.now()};if(ee?.propia&&!b)return F;t.tareas.set(F,ae),await j(xe=>xe.tarea(ae));let pe=v();return T.alumnos&&t.tareas.size===1&&!t.tablas.size&&pe.alumnos!==T.alumnos&&(pe.alumnos=T.alumnos,await j(xe=>xe.clase(pe))),B(a,r)?.entregas.length||(r=F),F}let ne=()=>(c&&_("Espera a que termine, o pulsa \xABParar\xBB."),!c),ue=()=>{u=d=!0,h.parar()};async function E(T,b){let F=new Map,ee=0;for(let ae of T){let pe=qi(ae.tarea),xe=B(a,pe);if(xe||(xe=Hh(a,pe),t.tablas.set(La(a,pe),xe)),xe.entregas.length>=zt.versiones)throw Error("Esta tabla ya tiene "+zt.versiones+" entregas. Crea otra clase.");I_(t.tareas.get(pe).tarea,xe,ae,b)?F.set(pe,(F.get(pe)??0)+1):ee++}return F.size&&await j(ae=>ae.tablas([...F.keys()].map(pe=>B(a,pe)))),{nuevas:F,repetidas:ee}}function D({nuevas:T,repetidas:b},F){let ee=[],ae=T.get(r)??0,pe=[...T.values()].reduce((xe,q)=>xe+q,0);pe&&ee.push(Pi(pe,"entrega nueva","entregas nuevas")+".");for(let[xe,q]of T)xe!==r&&ee.push((q===1?"1 es":q+" son")+" de \xAB"+t.tareas.get(xe).tarea.titulo+"\xBB"+(ae||F?" y "+(q===1?"est\xE1":"est\xE1n")+" en su tabla":"")+".");return b&&ee.push(Pi(b,"ya estaba cargada","ya estaban cargadas")+": no "+(b===1?"cambia":"cambian")+" nada."),ee}async function V(T){if(!ne())return;c=!0,ht(),Ae("Leyendo archivos\u2026");let b={archivos:0,bytes:0},F=[],ee=[],ae=Date.now(),pe=r,xe=l.length,q=0,ie=_e=>{l.some(k=>k.nombre===_e.nombre&&k.mensaje===_e.mensaje)||l.push({nombre:_e.nombre,mensaje:_e.mensaje})};try{for(let{nombre:oe,archivo:Me}of T){let Ee;try{if(Me.size>zt.zip)throw 0;Ee=new Uint8Array(await Me.arrayBuffer())}catch(Te){ie({nombre:oe,mensaje:Te===0?"El archivo supera 200 MB.":"No se ha podido leer el archivo."});continue}for(let Te of w_([{nombre:oe,bytes:Ee}],b))Te.entrega?F.push(Te.entrega):Te.tarea?ee.push(Te.tarea):ie(Te),++q%5===0&&(Ae("Leyendo archivos\u2026 "+q),await XC())}for(let oe of ee)await Z(oe);for(let oe of F){let Me=qi(oe.tarea);t.tareas.has(Me)||o.set(Me,[...o.get(Me)??[],oe])}let _e=F.filter(oe=>t.tareas.has(qi(oe.tarea)));for(let[oe,Me]of o)t.tareas.has(oe)&&(_e.push(...Me),o.delete(oe));let k=await E(_e,ae),he=[];k.nuevas.size&&!k.nuevas.get(r)?r=[...k.nuevas].sort((oe,Me)=>Me[1]-oe[1])[0][0]:!k.nuevas.size&&ee.length&&(r=qi(ee.at(-1))),he.push(...D(k,pe)),ee.length&&he.push(ee.length===1?"Tarea abierta: \xAB"+ee[0].titulo+"\xBB.":ee.length+" tareas abiertas."),ee.length&&o.size&&he.push("Esa copia no es la tarea de las entregas que esperan. Quiz\xE1 la cambiaste despu\xE9s de repartirla."),l.length>xe&&he.push(Pi(l.length-xe,"archivo no se ha podido usar","archivos no se han podido usar")+"."),!he.length&&!o.size&&he.push("No hay ninguna entrega en lo que has elegido."),me(),ve(),_(he.join(" "))}catch(_e){ve(),_(_e.message)}finally{c=!1,Ae("")}await Ce()}async function K(T){if(!ne())return;let b=o.get(T);o.delete(T),await Z(C_(b),!1),r=T;let F=await E(b,Date.now());me(),ve(),_(D(F,T).join(" ")),await Ce()}async function J(T){let b=[...T.items].map(pe=>pe.webkitGetAsEntry?.()).filter(Boolean),F=[...T.files].map(pe=>({nombre:pe.name,archivo:pe}));if(!b.some(pe=>pe.isDirectory))return F;let ee=[];async function ae(pe){if(ee.length>zt.archivos*3)return;if(pe.isFile){ee.push({nombre:pe.fullPath.slice(1),archivo:await new Promise((q,ie)=>pe.file(q,ie))});return}let xe=pe.createReader();for(;;){let q=await new Promise((ie,_e)=>xe.readEntries(ie,_e));if(!q.length)return;for(let ie of q)await ae(ie)}}for(let pe of b)await ae(pe);return ee}let re=T=>T?T.entregas.filter(b=>!b.medidas&&!b.fallo):[];function Ae(T,b){let F=g("aula-progreso");F.replaceChildren(...T?[N("span",{role:"status",texto:T}),b&&ot("Parar",b,{id:"aula-parar"})].filter(Boolean):[]),F.hidden=!T}async function Ce(){let T=B(a,r),b=re(T);if(c||!b.length)return;c=!0,u=d=!1;let F=0,ee="",ae=0,pe=()=>{u=!0,h.parar()};for(let xe of b){if(u)break;let q="Rehaciendo piezas\u2026 "+(F+1)+" de "+b.length,ie=g("aula-progreso").querySelector("span");ie&&F?ie.textContent=q:Ae(q,pe);try{xe.medidas=(await h.construir(xe.e.diseno)).medidas}catch(_e){if(_e instanceof sr){ee=u?"":_e.message;break}xe.fallo=_e.message.slice(0,500)}F++,W(T),performance.now()-ae>700&&!s&&(ye(),ae=performance.now())}G(),c=!1,Ae(""),!d&&(ke(),ee?_(ee):u&&_("Parado. Lo que ya estaba hecho se conserva."))}function Le(){let T=matchMedia("(pointer:fine)").matches,b=N("div",{id:"aula-zona",clase:"soltar"},N("p",{texto:(T?"Arrastra aqu\xED":"Elige")+" las entregas o el ZIP del aula virtual, sin descomprimir."}),N("div",{clase:"actions"},C("Elegir archivos",F=>V(F.map(ee=>({nombre:ee.name,archivo:ee}))),{id:"aula-archivos",multiple:!0},"button primary"),T&&"webkitdirectory"in document.createElement("input")&&C("Elegir una carpeta",F=>V(F.map(ee=>({nombre:ee.webkitRelativePath||ee.name,archivo:ee}))),{id:"aula-carpeta",webkitdirectory:!0})));b.ondragover=F=>{F.preventDefault(),b.dataset.encima="si"},b.ondragleave=()=>delete b.dataset.encima,b.ondrop=async F=>{F.preventDefault(),delete b.dataset.encima;try{V(await J(F.dataTransfer))}catch{_("No se ha podido leer lo que has soltado. Usa \xABElegir archivos\xBB.")}},Be.replaceChildren(N("p",{texto:"Carga las entregas de la clase: la app rehace cada pieza, comprueba los criterios de tu tarea y propone una nota. Todo se queda en este navegador."}),N("div",{clase:"pinputs",id:"aula-cabecera"}),N("div",{id:"aula-nombre"}),b,N("p",{id:"aula-mensaje",role:"status"}),N("p",{id:"aula-guardado",role:"status"}),N("div",{id:"aula-progreso",clase:"actions",hidden:!0}),N("div",{id:"aula-dudas"}),N("div",{id:"aula-malos"}),N("div",{id:"aula-tabla"}),N("div",{id:"aula-detalle",hidden:!0}),N("details",{id:"aula-seguimiento",ontoggle(){this.open&&Ht()}},N("summary",{texto:"Seguimiento de la clase"}),N("div")),N("details",{id:"aula-copias",ontoggle(){this.open&&Ze()}},N("summary",{texto:"Copia de seguridad y borrado"}),N("div"))),i.guarda?t.raros&&(g("aula-guardado").textContent="Hay "+Pi(t.raros,"dato guardado que esta versi\xF3n no entiende. No se ha borrado.","datos guardados que esta versi\xF3n no entiende. No se han borrado.")):(g("aula-guardado").textContent="Este navegador no deja guardar. Puedes corregir, pero descarga las notas y una copia antes de cerrar la p\xE1gina.",g("aula-guardado").classList.add("aviso-cota"))}let Be=N("div");n.append(N("summary",{texto:"Para el profesorado: corregir entregas"}),Be),n.addEventListener("toggle",async T=>{T.target!==n||!n.open||(await L(),g("aula-zona")||Le(),ve())});function me(){n.open=!0,g("aula-zona")||Le()}function ve(){g("aula-zona")&&(y({clase:a,tarea:r}),Re(),Q(),ke(),g("aula-seguimiento").open&&Ht(),g("aula-copias").open&&Ze())}function be(T,b){G(),a=T,r=b,ht(),_(""),ve()}function De(T,b,F){let ee=N("small",{clase:"field-error",role:"alert"}),ae=N("input",{id:"aula-nombre-campo",maxLength:zt.clase,value:b}),pe=()=>{g("aula-nombre").replaceChildren(),g("aula-clase").focus()},xe=N("form",{clase:"pregunta",onsubmit(q){q.preventDefault();try{F(_c({id:"x",nombre:ae.value,alumnos:1}).nombre),g("aula-nombre").replaceChildren()}catch{ee.textContent="Escribe un nombre para la clase.",ae.focus()}},onkeydown(q){q.key==="Escape"&&pe()}},M(T,ae),ee,N("div",{clase:"actions"},N("button",{type:"submit",clase:"primary",texto:"Guardar"}),ot("Cancelar",pe)));g("aula-nombre").replaceChildren(xe),ae.focus(),ae.select()}function Re(){let T=g("aula-cabecera").contains(document.activeElement)&&document.activeElement.id,b=v(),F=[...t.clases.values()].sort((q,ie)=>q.nombre.localeCompare(ie.nombre,"es",{numeric:!0})),ee=N("select",{id:"aula-clase",onchange(){this.value?be(this.value,P(this.value,r)):(this.value=a,De("Nombre de la clase nueva","",async q=>{let ie={id:O(),nombre:q,alumnos:30};t.clases.set(ie.id,ie),await j(_e=>_e.clase(ie)),be(ie.id,r),g("aula-alumnos").focus()}))}},F.map(q=>new Option(q.nombre,q.id)),t.clases.size<zt.clases&&new Option("+ Clase nueva\u2026",""));ee.value=a;let ae=N("input",{id:"aula-alumnos",type:"number",min:1,max:999,step:1,value:b.alumnos,onchange(){let q=this.valueAsNumber;if(!(Number.isInteger(q)&&q>=1&&q<=999)){this.value=b.alumnos,_("El n\xFAmero de alumnos va de 1 a 999.");return}b.alumnos=q,j(ie=>ie.clase(b)),ke()}}),pe=q=>new Set(B(a,q.huella)?.entregas.map(ie=>ie.e.alias)).size,xe=N("select",{id:"aula-tarea",onchange(){be(a,this.value)}},t.tareas.size?[...t.tareas.values()].sort((q,ie)=>ie.creada-q.creada).map(q=>new Option(q.tarea.titulo+" \xB7 "+(pe(q)?Pi(pe(q),"entrega","entregas"):"sin entregas")+([...t.tareas.values()].filter(ie=>ie.tarea.titulo===q.tarea.titulo).length>1?" \xB7 del "+jo(q.creada):""),q.huella)):new Option("Carga entregas o tu copia de la tarea",""));xe.value=r,xe.disabled=!t.tareas.size,g("aula-cabecera").replaceChildren(M("Clase",ee),M("Alumnos: del 1 al\u2026",ae),M("Tarea",xe),N("div",{clase:"actions"},ot("Cambiar nombre",()=>De("Nombre de la clase",b.nombre,q=>{b.nombre=q,j(ie=>ie.clase(b)),ve(),g("aula-clase").focus()}),{id:"aula-renombrar","aria-label":"Cambiar el nombre de la clase"}))),T&&g(T)?.focus()}function Q(){g("aula-dudas").replaceChildren(...[...o].map(([T,b])=>N("div",{clase:"pregunta",role:"group","data-duda":T},N("p",{texto:(b.length===1?"1 entrega es":b.length+" entregas son")+" de una tarea que no est\xE1 en este navegador: \xAB"+b[0].tarea.titulo+"\xBB. Abre tu copia del profesor para corregir con ella."}),N("div",{clase:"actions"},C("Abrir mi copia",F=>V(F.map(ee=>({nombre:ee.name,archivo:ee}))),{accept:".json,application/json"},"button primary"),ot("Usar la que traen las entregas",()=>K(T),{"data-usar":T}),ot("Descartar",()=>{o.delete(T),Q()})),N("small",{texto:"Si usas la que traen, comprueba antes que pide lo mismo que la tuya."})))),g("aula-malos").replaceChildren(...l.length?[N("div",{clase:"aviso-cota"},N("p",{},N("strong",{texto:l.length===1?"Un archivo no se ha podido usar":l.length+" archivos no se han podido usar"})),N("ul",{},l.map(T=>N("li",{},N("strong",{texto:T.nombre.split("/").slice(-2).join(" / ")}),": "+T.mensaje))),N("small",{texto:"Pide que la repitan. Esta lista no se guarda ni se exporta, porque puede llevar nombres."}),N("div",{clase:"actions"},ot("Quitar la lista",()=>{l=[],Q()},{id:"aula-quitar-malos"})))]:[])}let de=(T,b,F={})=>N(T==="cell"?"td":"th",{role:T,...T==="cell"?{}:{scope:T==="rowheader"?"row":"col"},...F},b),Se=T=>N("thead",{role:"rowgroup"},N("tr",{role:"row"},T.map(b=>de("columnheader",b))));function ye(){let T=A(),b=g("aula-tabla"),F=b.contains(document.activeElement)&&document.activeElement.dataset.foco;if(!T)return b.replaceChildren(),[];let ee=jr(T,v(),U()),ae=ee.filter(q=>q.x),pe=t.tareas.get(r),xe=re(B(a,r)).length;return b.replaceChildren(...[N("div",{clase:"cabeza-tarea"},N("h3",{texto:T.titulo}),N("span",{id:"aula-cuenta",texto:ae.length?Pi(ae.length,"entrega","entregas")+(ee.length>ae.length?" \xB7 "+(ee.length-ae.length===1?"falta 1":"faltan "+(ee.length-ae.length)):""):"Sin entregas"})),!pe.propia&&N("p",{clase:"aviso-cota",texto:"Esta tarea sale de las entregas, no de tu copia. Mira qu\xE9 pide antes de fiarte de las notas."}),N("details",{id:"aula-pide",open:!!g("aula-pide")?.open},N("summary",{texto:"Qu\xE9 pide la tarea"}),N("div",{},N("p",{texto:Ia(T)+(T.fecha?" \xB7 hasta el "+ar(T.fecha):"")}),N("p",{clase:"enunciado",texto:T.enunciado}),N("ul",{},T.criterios.map(q=>{let ie=wh(q);return N("li",{texto:Wh((ie?Wo(T,q)+": de "+le(q.min)+" a "+le(q.max)+", distinto por alumno":Ps(T,q,q.valor))+" \xB7 "+le(q.puntos)+(q.puntos===1?" punto":" puntos"))})}),T.preguntas.map(q=>N("li",{texto:q.texto+(q.tipo==="opcion"?" \xB7 Correcta: "+(q.correcta===void 0?"no se sabe":q.opciones[q.correcta]):"")+" \xB7 "+le(q.puntos)+(q.puntos===1?" punto":" puntos")}))))),...ae.length?[N("table",{role:"table","aria-label":"Notas de \xAB"+T.titulo+"\xBB"},Se(["Alias","Entrega","Criterios","Nota","Avisos"]),N("tbody",{role:"rowgroup"},ee.map(q=>N("tr",{role:"row","data-alias":q.alias,"data-hay":q.x?"si":"no"},de("rowheader",q.x?ot(q.alias,()=>Ie(q.alias),{"data-foco":q.alias,"aria-label":"Abrir la entrega de "+Fn(q.alias)}):q.alias),de("cell",q.x?"s\xED":"no",{clase:"c-entrega"}),de("cell",q.x?q.ev.medida?q.ev.cumplidos+" de "+q.ev.criterios:"\u2026":"",{clase:"c-criterios"}),de("cell",q.x&&q.ev.medida&&q.ev.nota!==null?le(q.ev.nota):"",{clase:"c-nota"}),de("cell",q.avisos.length?N("ul",{},q.avisos.map(ie=>N("li",{"data-aviso":ie.tipo,texto:ie.texto}))):"",{clase:"c-avisos"}))))),N("p",{clase:"nota",texto:"Un aviso no es una acusaci\xF3n: decides t\xFA. Toca un alias para ver su pieza y poner puntos."}),N("div",{clase:"actions"},xe>0&&!c&&ot("Rehacer "+(xe===1?"la pieza que falta":"las "+xe+" piezas que faltan"),Ce,{id:"aula-rehacer",clase:"primary"}),ot("Notas en CSV",rt,{id:"aula-csv"}),ot("Comentarios en PDF",$e,{id:"aula-pdf"}))]:[N("p",{texto:"A\xFAn no hay entregas de esta tarea en \xAB"+v().nombre+"\xBB."})]].filter(Boolean)),F&&b.querySelector('[data-foco="'+F+'"]')?.focus({preventScroll:!0}),ee}function ke(){if(s){if(T0(U(),s))return;ht()}ye()}let H=T=>{let b=T.filter(F=>F.x&&(!F.ev.medida||F.ev.filas.some(ee=>ee.falta))).length;return b?" Ojo: "+(b===1?"1 entrega tiene":b+" entregas tienen")+" algo sin valorar, y su nota no lo cuenta.":""};function rt(){let T=A(),b=jr(T,v(),U());e(new Blob([P_(T,b)],{type:"text/csv;charset=utf-8"}),"notas-"+qr(v().nombre)+"-"+qr(T.titulo)+".csv"),_("Notas descargadas."+H(b))}async function $e(){let T=A(),b=jr(T,v(),U());e(await D_(T,b),"comentarios-"+qr(v().nombre)+"-"+qr(T.titulo)+".zip"),_("Un PDF por alumno, dentro de un ZIP. Los avisos no salen."+H(b))}function ht(T){if(!s)return;G();let b=s;if(s=null,m++,g("aula-detalle").hidden=!0,g("aula-detalle").replaceChildren(),g("aula-tabla").hidden=!1,g("aula-zona").hidden=!1,g("aula-cabecera").hidden=!1,T){ye();let F=g("aula-tabla").querySelector('[data-foco="'+b+'"]');F?.focus({preventScroll:!0}),F?.scrollIntoView({block:"center"})}}function Ie(T){G(),s=T;let b=++m,F=A(),ee=B(a,r),ae=jr(F,v(),ee).filter(et=>et.x),pe=ae.findIndex(et=>et.alias===T),xe=ae[pe],{x:q}=xe,ie=Vh(ee,T),_e=g("aula-detalle");g("aula-tabla").hidden=!0,g("aula-zona").hidden=!0,g("aula-cabecera").hidden=!0,_e.hidden=!1,_("");let k=N("h3",{texto:jC(Fn(T)),tabIndex:-1}),he=f?.host??N("div",{clase:"aula-vista",role:"img","aria-label":"Pieza entregada, en 3D"}),oe=N("p",{id:"aula-pieza",clase:"nota",role:"status",texto:"Rehaciendo la pieza\u2026"}),Me=N("div",{clase:"actions",hidden:!0}),Ee=(et,Ft,Vt,rn)=>ot(Ft,()=>{Ie(ae[et].alias),g(rn)?.focus()},{id:rn,"aria-label":Vt,disabled:!ae[et]}),Te=N("ul",{clase:"aula-avisos"}),qe=N("p",{id:"aula-suma"}),st=N("input",{id:"aula-nota",type:"number",inputMode:"decimal",step:"any",min:0,max:10,value:q.nota??"","aria-describedby":"aula-suma aula-nota-mal"}),we=N("small",{id:"aula-nota-mal",clase:"field-error"}),Ye=q.puntos.map((et,Ft)=>Ue(Ft));function lt(et,Ft,Vt){let rn=et.valueAsNumber,kt=et.value===""&&!et.validity.badInput,vn=kt||rn>=0&&rn<=Ft;return et.toggleAttribute("aria-invalid",!1),vn||et.setAttribute("aria-invalid","true"),Vt.textContent=vn?"":"De 0 a "+le(Ft)+".",vn?kt?null:Math.round(rn*100)/100:void 0}st.oninput=()=>{let et=lt(st,10,we);et!==void 0&&(q.nota=et,W(ee),Mt())};function Ue(et){let Ft=[...F.criterios,...F.preguntas][et].puntos,Vt=N("small",{id:"aula-mal"+et,clase:"field-error"}),rn=N("input",{id:"aula-p"+et,type:"number",inputMode:"decimal",step:"any",min:0,max:Ft,"aria-describedby":"aula-mal"+et}),kt=N("span",{clase:"marca",role:"img"}),vn=de("rowheader",""),Oa=de("cell","",{"data-que":"Esperado"}),Zr=de("cell","",{"data-que":"Entregado"}),Ns=N("tr",{role:"row"},de("cell",kt,{clase:"c-marca"}),vn,Oa,Zr,de("cell",[N("span",{clase:"con-unidad"},rn,N("span",{texto:"/ "+le(Ft)})),Vt],{clase:"c-puntos"}));return rn.oninput=()=>{let Kt=lt(rn,Ft,Vt);if(Kt===void 0)return;let Jr=w0(F,q).filas[et];q.puntos[et]=Kt===null||Kt===Jr.propuesta&&Jr.ok!==null?null:Kt,W(ee),Mt()},{tr:Ns,poner(Kt,Jr){let[Nc,Kr]=YC.get(Kt.ok);Ns.dataset.ok=String(Kt.ok),kt.textContent=Kt.pregunta==="abierta"&&Kt.ok===null?"":Nc,kt.setAttribute("aria-label",Kt.pregunta==="abierta"&&Kt.ok===null?"La valoras t\xFA":Kr),vn.textContent=Kt.nombre,Oa.textContent=Wh(Kt.esperado),Zr.textContent=Wh(Kt.entregado),Ns.classList.toggle("larga",Kt.pregunta==="abierta"),rn.setAttribute("aria-label","Puntos de \xAB"+Kt.nombre+"\xBB, de 0 a "+le(Ft)),(Jr||document.activeElement!==rn)&&(rn.value=Kt.falta?"":Kt.valen)}}}function Mt(et){let Ft=jr(F,v(),ee).find(kt=>kt.alias===T),{ev:Vt}=Ft;Vt.filas.forEach((kt,vn)=>Ye[vn].poner(kt,et)),Te.replaceChildren(...Ft.avisos.map(kt=>N("li",{"data-aviso":kt.tipo,texto:kt.texto}))),Te.hidden=!Ft.avisos.length;let rn=Vt.filas.filter(kt=>kt.falta).length;return qe.replaceChildren(N("strong",{texto:le(Vt.puntos)+" de "+le(Vt.max)+" puntos. "}),"Nota propuesta: "+(Vt.propuesta===null?"ninguna, la tarea no tiene puntos":le(Vt.propuesta))+"."+(rn?" Falta valorar "+Pi(rn,"apartado","apartados")+".":"")),st.placeholder=Vt.propuesta===null?"":le(Vt.propuesta),Vt}let un=N("textarea",{id:"aula-comentario",maxLength:zt.comentario,value:q.comentario,oninput(){q.comentario=this.value.replace(/\r\n?/g,`
`),W(ee)}});_e.replaceChildren(...[N("div",{clase:"actions"},ot("\u2039 Volver a la tabla",()=>ht(!0),{id:"aula-volver"}),Ee(pe-1,"\u2039","Entrega anterior","aula-antes"),Ee(pe+1,"\u203A","Entrega siguiente","aula-despues"),N("small",{texto:pe+1+" de "+ae.length})),k,ie.length>1?M("Entrega que cuenta",(()=>{let et=N("select",{id:"aula-version",onchange(){ee.elegida[T]=this.value,this.value===ie.at(-1).id&&delete ee.elegida[T],W(ee),Ie(T),g("aula-version").focus()}},ie.map((Ft,Vt)=>new Option(jo(Ft.e.fecha)+(Vt===ie.length-1?" \xB7 la \xFAltima cargada":""),Ft.id)));return et.value=q.id,et})()):N("p",{clase:"nota",texto:"Entregada: "+jo(q.e.fecha)}),Te,N("div",{clase:"aula-dos"},N("div",{},he,Me,oe),N("div",{},N("table",{role:"table",clase:"aula-puntos","aria-label":"Puntos de "+Fn(T)},Se(["","Qu\xE9","Esperado","Entregado","Puntos"]),N("tbody",{role:"rowgroup"},Ye.map(et=>et.tr))))),N("h4",{texto:"Justificaci\xF3n"}),N("p",{clase:"enunciado cita",texto:q.e.justificacion||"Sin escribir."}),N("h4",{},N("label",{for:"aula-comentario",texto:"Comentario para el alumno"})),un,qe,N("div",{clase:"pinputs"},N("label",{},"Tu nota, de 0 a 10",st,we,N("small",{texto:"Vac\xEDa vale la propuesta."}))),N("p",{id:"aula-guardado-uno",clase:"nota",role:"status"}),N("div",{clase:"actions"},ot("PDF de comentarios",()=>{G(),e(C0(F,jr(F,v(),ee).find(et=>et.alias===T)),Xo("comentarios",F,T))},{id:"aula-pdf-uno"}),ot("Borrar esta entrega",()=>Da(_e,"Se borra esta entrega de "+Fn(T)+", con sus puntos y tu comentario. No se puede deshacer.","S\xED, borrar",()=>{ee.entregas=ee.entregas.filter(et=>et!==q),delete ee.elegida[T],W(ee),G(),ht(),ve(),_("Entrega borrada.")}),{id:"aula-borrar-una"}))].filter(Boolean));let Di=Mt(!0);k.focus({preventScroll:!0}),_e.scrollIntoView({block:"start"}),f??={host:he,...Eh(he)},he.dataset.vacia="si",h.construir(q.e.diseno,{antes:!0,sigue:()=>m===b}).then(et=>{if(q.medidas=et.medidas,q.fallo="",W(ee),m!==b)return;delete he.dataset.vacia,f.update(et.meshes,q.e.diseno);let Ft=0,Vt=et.impresion.placas.length,rn=Zr=>{Ft=Zr,f.colocar(et.impresion,Ft),Me.hidden=Vt<2,Me.replaceChildren(ot("Ver la placa "+((Ft+1)%Vt+1)+" de "+Vt,()=>rn((Ft+1)%Vt)))};rn(0);let kt=et.medidas,vn=q.e.diseno;oe.textContent=Wh([kt.x,kt.y,kt.z].map(le).join(" \xD7 ")+" mm \xB7 "+le(Math.round(kt.volumen*100)/100)+" cm\xB3"+(Number.isFinite(kt.masa)?" \xB7 "+le(Math.round(kt.masa*10)/10)+" g":"")+" \xB7 "+vn.material+" \xB7 "+vn.plate+"."+(kt.soporte?" En naranja, lo que pide soporte.":""));let Oa=Mt();Di.medida&&Oa.propuesta!==Di.propuesta&&oe.append(" Al rehacerla, la nota propuesta pasa de "+le(Di.propuesta)+" a "+le(Oa.propuesta)+".")}).catch(et=>{if(et instanceof sr){m===b&&(oe.textContent=et.message);return}q.medidas=null,q.fallo=et.message.slice(0,500),W(ee),m===b&&(oe.textContent="La pieza no se ha podido rehacer: "+et.message,Mt())})}function Ht(){let T=g("aula-seguimiento").querySelector("div"),b=L_(v(),[...t.tablas.values()],t.tareas);if(!b.filas.length){T.replaceChildren(N("p",{texto:"Aparecer\xE1 cuando cargues entregas en \xAB"+v().nombre+"\xBB."}));return}T.replaceChildren(N("p",{clase:"nota",texto:"Sale solo de las entregas que has cargado aqu\xED. No es un seguimiento en directo."}),N("h3",{texto:"Notas por alias"}),N("div",{clase:"desliza",tabIndex:0,role:"region","aria-label":"Notas por alias"},N("table",{},N("thead",{},N("tr",{},["Alias",...b.tareas.map(F=>F.titulo),"Media"].map(F=>N("th",{scope:"col",texto:F})))),N("tbody",{},b.filas.map(F=>N("tr",{},N("th",{scope:"row",texto:F.alias}),F.notas.map(ee=>N("td",{texto:ee===null?"\u2014":le(ee)})),N("td",{},N("strong",{texto:F.media===null?"\u2014":le(F.media)}))))))),N("p",{clase:"nota",texto:"La media solo cuenta lo entregado."}),N("h3",{texto:"Lo que m\xE1s falla"}),b.fallos.length?N("ol",{clase:"fallos"},b.fallos.slice(0,10).map(F=>N("li",{},N("span",{texto:F.nombre}),N("span",{texto:"falla en "+F.fallan+" de "+F.de+(F.tareas>1?", en "+F.tareas+" tareas":"")})))):N("p",{texto:"Nadie ha fallado ning\xFAn criterio."}))}function Ze(){let T=g("aula-copias").querySelector("div"),b=S().copia,F=v(),ee=A(),ae=B(a,r),pe=ae?.entregas.length??0,xe=[...t.tablas.values()].filter(k=>k.clase===a),q=[...t.tablas.values()].some(k=>k.huella===r&&k.entregas.length),ie=(k,he,oe,Me,Ee)=>ot(k,()=>Da(T,he,oe,async()=>{ue(),G(),ht(),await Me(),ve(),_("Borrado."),g("aula-copias").querySelector("summary").focus()}),Ee),_e=k=>{for(let he of k)t.tablas.delete(La(he.clase,he.huella)),I.delete(he);return k.map(he=>"n/"+La(he.clase,he.huella))};T.replaceChildren(...[N("p",{texto:"Las notas est\xE1n solo en este navegador. Safari puede borrarlas si pasas siete d\xEDas sin abrir esta p\xE1gina: guarda una copia al terminar de corregir."}),N("p",{id:"aula-ultima",texto:"\xDAltima copia en este navegador: "+(Number.isFinite(b)?jo(b):"ninguna")+"."}),N("div",{clase:"actions"},ot("Descargar copia de seguridad",()=>{G(),e(new Blob([O_(t)],{type:"application/json"}),"cotas3d-aula-"+new Date().toLocaleDateString("sv-SE")+".json"),y({copia:Date.now()}),g("aula-ultima").textContent="\xDAltima copia en este navegador: "+jo(Date.now())+"."},{id:"aula-copiar",clase:"primary"}),C("Restaurar una copia",k=>Qe(k[0]),{id:"aula-restaurar",accept:".json,application/json"})),N("p",{id:"aula-copia-aviso",role:"status"}),N("h4",{texto:"Borrar"}),N("div",{clase:"actions"},pe>0&&ie("Borrar las entregas de esta tabla","Se "+(pe===1?"borra 1 entrega":"borran "+pe+" entregas")+" de \xAB"+ee.titulo+"\xBB en \xAB"+F.nombre+"\xBB, con sus notas y comentarios. No se puede deshacer.","S\xED, borrar",()=>j(k=>k.borrar(_e([ae]))),{id:"aula-borrar-tabla"}),ee&&!q&&ie("Quitar esta tarea de la lista","Se quita \xAB"+ee.titulo+"\xBB. Para volver a corregirla har\xE1 falta tu copia del profesor.","S\xED, quitar",async()=>{let k=r,he=_e([...t.tablas.values()].filter(oe=>oe.huella===k));t.tareas.delete(k),r=P(a,""),await j(oe=>oe.borrar(["t/"+k,...he]))},{id:"aula-borrar-tarea"}),t.clases.size>1&&ie("Borrar esta clase","Se borra \xAB"+F.nombre+"\xBB con "+Pi(xe.reduce((k,he)=>k+he.entregas.length,0),"entrega","entregas")+". No se puede deshacer.","S\xED, borrar la clase",async()=>{let k=a,he=_e(xe);t.clases.delete(k),a=t.clases.keys().next().value,r=P(a,r),await j(oe=>oe.borrar(["c/"+k,...he]))},{id:"aula-borrar-clase"}),ie("Borrar todo","Se borra todo lo de \xABCorregir\xBB: "+bc(t)+". Las tareas del alumnado y tus dise\xF1os no se tocan. No se puede deshacer.","S\xED, borrar todo",async()=>{let k={id:O(),nombre:"Mi clase",alumnos:30};t={clases:new Map([[k.id,k]]),tareas:new Map,tablas:new Map,raros:0},I=new Set,a=k.id,r="",o=new Map,l=[],await j(he=>he.sustituir(t))},{id:"aula-borrar-todo"}))].filter(Boolean))}async function Qe(T){let b=g("aula-copia-aviso");b.textContent="";try{if(T.size>zt.copia)throw Error("La copia supera "+zt.copia/1e6+" MB.");let F=U_(await T.text());if(!F.clases.size)throw Error("La copia no tiene ninguna clase.");Da(g("aula-copias").querySelector("div"),"Esto sustituye lo que hay ahora ("+bc(t)+") por la copia del "+jo(F.fecha)+" ("+bc(F)+").","S\xED, restaurar",async()=>{ue(),clearTimeout(X),I=new Set,ht();try{await i.sustituir(F)}catch{g("aula-copia-aviso").textContent="No se ha podido guardar la copia. No ha cambiado nada.";return}t={clases:F.clases,tareas:F.tareas,tablas:F.tablas,raros:0};let[ee]=t.clases.keys();a=ee,r=P(ee,""),ve(),g("aula-copia-aviso").textContent="Copia restaurada: "+bc(t)+"."})}catch(F){b.textContent=F.message}}return{async repartida(T){await Z(T),!c&&!s&&ve()},get ocupada(){return n.open&&(c||!!s||o.size>0||l.length>0||I.size>0)}}}var Ac="Cotas3D-tarea/",D0=Ac+"activa",qh=Ac+"prueba",Mc=n=>n.replace(/(\d) (?=(?:mm|g|cm³)(?!\w))/g,"$1\xA0"),G_=n=>n!==null&&typeof n=="object",$C="S\xFAbelo a la tarea del aula virtual. No lo cambies ni lo vuelvas a guardar.";function Xh(n){let e=Math.max(0,Math.round((Date.now()-n)/1e3));return e<5?"ahora mismo":e<60?"hace "+Math.floor(e/5)*5+" s":e<3600?"hace "+Math.floor(e/60)+" min":e<86400?"hace "+Math.floor(e/3600)+" h":"el "+new Date(n).toLocaleDateString("es-ES")}function jh(n){try{let e=JSON.parse(localStorage.getItem(n));if(!G_(e)||!Cs(e.alias))return null;let t=li(e.tarea);return{llave:n,tarea:t,alias:e.alias,respuestas:xc(t,e.respuestas),justificacion:typeof e.justificacion=="string"?e.justificacion:"",diseno:e.diseno,guardado:Number(e.guardado)||0,vista:e.vista===!0,entregada:G_(e.entregada)?e.entregada:null}}catch{return null}}function ZC(){let n=[];try{for(let e=0;e<localStorage.length;e++){let t=localStorage.key(e);if(t.startsWith(Ac+"t/")){let i=jh(t);i&&n.push(i)}}}catch{}return n.sort((e,t)=>t.guardado-e.guardado)}function H_({host:n,barra:e,cuenta:t,navegar:i,estado:a,listo:r,medidas:s,ponerDiseno:o,volver:l,abrirArchivo:c,irA:u,foto:d,save:p}){let f=null,m=null,x=!0,h="",g,y=N("article",{id:"tarea-alumno"}),S=N("details",{id:"tarea-editor"},N("summary",{texto:"Para el profesorado: crear una tarea"})),_=N("details",{id:"aula"}),M=N("article",{},S,_);n.append(y,M);let C=k_({host:_,save:p});__({host:S,probar:L,repartida:Q=>{C.repartida(Q).catch(()=>{})}});let v=()=>f?.llave===qh;function A(){if(!f)return;f.guardado=Date.now();let{llave:Q,...de}=f;try{localStorage.setItem(Q,JSON.stringify(de)),localStorage.setItem(D0,Q),x=!0}catch{x=!1}B()}function B(){let Q=document.getElementById("tarea-guardado");!Q||!f||(Q.textContent=x?"Guardado "+Xh(f.guardado):"Este navegador no deja guardar. Descarga la entrega antes de cerrar la p\xE1gina.",Q.classList.toggle("aviso-cota",!x))}t.onclick=()=>{e.querySelector("details").open=!0,e.scrollIntoView({block:"start"}),e.querySelector("summary").focus({preventScroll:!0})},setInterval(()=>{f&&!n.hidden&&B()},5e3);let P=()=>Ca(JSON.stringify([f.respuestas,f.justificacion,Oh(a())]));function U(Q){f=Q,m=null,location.hash.startsWith("#t1=")&&history.replaceState(null,"",location.pathname+location.search),document.body.dataset.oculta=[...Z()].map(Se=>["x","y","z"].includes(Se)?"tamano":"masa").join(" ");let de=Q.diseno&&!o(Q.diseno);(!Q.diseno||de)&&o(Th(Q.tarea)),A(),J(),de&&(document.getElementById("tarea-aviso").textContent="La pieza guardada no se ha podido abrir y empieza de nuevo. Tus respuestas siguen aqu\xED.")}let j=(Q,de,Se)=>({llave:Se,tarea:Q,alias:de,respuestas:Q.preguntas.map(()=>null),justificacion:"",diseno:null,guardado:0,vista:!1,entregada:null}),O=(Q,de)=>Ac+"t/"+qi(Q)+"/"+de,w=(Q,de)=>{let Se=O(Q,de);U(jh(Se)??j(Q,de,Se)),i("Tareas"),I()};function L(Q,de){try{localStorage.removeItem(qh)}catch{}U(j(Q,de,qh)),i("Tareas"),I()}function z(Q){let de=v();try{localStorage.removeItem(D0),(Q||de)&&localStorage.removeItem(f.llave)}catch{}f=null,delete document.body.dataset.oculta,l(),J(),de?(S.open=!0,document.getElementById("tarea-probar").focus()):I()}let I=()=>{let Q=y.querySelector("h2");Q&&(Q.tabIndex=-1,Q.focus({preventScroll:!0})),window.scrollTo(0,0)};function X(Q){m=Vr(Q),J(),i("Tareas"),document.getElementById("tarea-alias")?.focus()}function G(Q){let de=O(Q.tarea,Q.alias),Se=jh(de),ye={...j(Q.tarea,Q.alias,de),respuestas:Q.respuestas,justificacion:Q.justificacion,diseno:Q.diseno,vista:Q.vista},ke=H=>{U(H),i("Tareas"),I()};if(i("Tareas"),!Se){ke(ye);return}Da(y,"Ya tienes guardado un trabajo de \xAB"+Q.tarea.titulo+"\xBB como "+Fn(Q.alias)+", "+Xh(Se.guardado)+". \xBFSustituirlo por el de la copia?","S\xED, usar la copia",()=>ke(ye),"No, conservar el guardado")}function W(){let Q=null;try{Q=localStorage.getItem(D0)}catch{}let de=Q&&(Q===qh||Q.startsWith(Ac+"t/"))?jh(Q):null;return de?U(de):J(),!!de}let Z=()=>new Set((f?.tarea.preguntas??[]).filter(Q=>Q.tipo==="calculo").map(Q=>Q.que));function ne(){let{tarea:Q,alias:de,respuestas:Se}=f,ye=Z(),ke=Rs(Q,a());return{suya:ke,lista:[...Ds(Q,de,a(),s()).map((H,rt)=>({clave:"c"+rt,criterio:H,texto:H.texto,ok:H.ok,ahora:!ke||H.ok===!0&&["cota","opcion"].includes(H.tipo)||H.tipo==="medida"&&ye.has(H.que)?"":H.ahora,ir:H.tipo==="cota"||H.tipo==="opcion"?"Ir a la cota":H.tipo==="cabe"?"Ir a la impresora":"Ir al dise\xF1o"})),...Q.preguntas.map((H,rt)=>({clave:"p"+rt,pregunta:rt,texto:H.texto,ok:Pa(H,Se[rt])?!0:void 0,ahora:Pa(H,Se[rt])?"":"sin responder",ir:"Responder"}))]}}let ue=new Map([[!0,["\u2713","Hecho"]],[!1,["\u2717","Falta"]],[null,["\u2026","Calculando"]],[void 0,["\u25CB","Falta"]]]);function E({suya:Q,lista:de}){let Se=N("ul",{clase:"faltas"},de.map(ye=>{let[ke,H]=ue.get(ye.ok);return N("li",{"data-ok":String(ye.ok)},N("span",{clase:"marca",role:"img","aria-label":H,texto:ke}),N("span",{},Mc(ye.texto),ye.ahora&&N("small",{texto:(ye.criterio&&ye.ok!==null&&/^[\d-]/.test(ye.ahora)?"ahora ":"")+Mc(ye.ahora)})),(ye.criterio?ye.ok===!1&&Q:ye.ok!==!0)?ot(ye.ir,()=>ye.criterio?u(ye.criterio):K(ye.pregunta),{"data-foco":ye.clave,"aria-label":ye.ir+": "+ye.texto}):null)}));return[...Q?[]:[N("div",{clase:"aviso-cota"},N("p",{texto:"La pieza abierta no es la de la tarea, que es \xAB"+Ia(f.tarea)+"\xBB."}),ot("Volver a la pieza de la tarea",()=>o(Th(f.tarea),!0),{"data-foco":"pieza"}))],Se]}let D=Q=>{let de=Q.filter(Se=>Se.ok!==!0).length;return de?"Te falta: "+de+" de "+Q.length:"Todo hecho: "+Q.length+" de "+Q.length};function V(){if(!f){e.hidden=!0;return}document.getElementById("tarea-entrega")?.childElementCount&&ve();let Q=ne(),de=JSON.stringify([f.llave,Q]);if(de===h)return;h=de;for(let ye of[e.querySelector(".lista"),document.getElementById("tarea-lista")]){if(!ye)continue;let ke=ye.contains(document.activeElement)&&document.activeElement.dataset.foco;ye.replaceChildren(...E(Q)),ke&&(ye.querySelector('[data-foco="'+ke+'"]')??ye.querySelector("button")??e.querySelector("summary")).focus()}for(let ye of[e.querySelector(".cuenta"),document.getElementById("tarea-cuenta")])ye&&ye.textContent!==D(Q.lista)&&(ye.textContent=D(Q.lista));let Se=Q.lista.filter(ye=>ye.ok!==!0).length;t.textContent=Se===1?"Falta 1":Se?"Faltan "+Se:"Hecho \u2713",t.setAttribute("aria-label",t.textContent+". Ver la lista de la tarea")}function K(Q){i("Tareas");let de=y.querySelector('[data-pregunta="'+Q+'"]');de?.scrollIntoView({block:"center"}),de?.querySelector("input,textarea")?.focus({preventScroll:!0})}function J(){if(h="",y.replaceChildren(...m?Le():f?me():Ce()),M.hidden=!!(f||m),e.hidden=!f,t.hidden=!f,f){let Q=e.querySelector("details")?.open??matchMedia("(min-width:801px)").matches;e.replaceChildren(N("details",{open:Q},N("summary",{},N("strong",{texto:(v()?"Prueba \xB7 ":"")+f.tarea.titulo})," \xB7 "+Fn(f.alias)+" \xB7 ",N("span",{clase:"cuenta",role:"status"})),N("div",{clase:"lista"}),ot("Ver la tarea y entregar",()=>{i("Tareas"),I()}))),V(),B()}}let re=Q=>N("label",{clase:"button"},Q,N("input",{type:"file",id:"tarea-archivo-alumno",accept:".json,.pdf,application/json,application/pdf",hidden:!0,onchange:async de=>{let Se=de.target.files[0];if(de.target.value="",!Se)return;let ye=document.getElementById("tarea-aviso");try{ye&&(ye.textContent=""),await c(Se)}catch(ke){let H=document.getElementById("tarea-aviso");H&&(H.textContent=ke.message)}}}));function Ae(Q,de){let Se=ZC().filter(Q);return Se.length?[N("h3",{texto:de}),N("ul",{clase:"guardados"},Se.map(ye=>{let ke=N("li",{},N("span",{},N("strong",{texto:ye.tarea.titulo}),N("small",{texto:Fn(ye.alias)+" \xB7 guardado "+Xh(ye.guardado)})),ot("Seguir",()=>{U(ye),I()},{clase:"primary","aria-label":"Seguir \xAB"+ye.tarea.titulo+"\xBB como "+Fn(ye.alias)}),ot("Borrar",()=>Da(ke,"Se borra de este equipo el trabajo de "+Fn(ye.alias)+". No se puede deshacer.","S\xED, borrar",()=>{try{localStorage.removeItem(ye.llave)}catch{}J(),I()}),{"aria-label":"Borrar \xAB"+ye.tarea.titulo+"\xBB de "+Fn(ye.alias)}));return ke}))]:[]}function Ce(){return[N("h2",{texto:"Hacer una tarea"}),N("p",{texto:"Abre el enlace o escanea el QR que te d\xE9 tu profesor. Si te ha dado un archivo, o quieres seguir desde una entrega tuya, \xE1brelo aqu\xED."}),N("div",{clase:"actions"},re("Abrir archivo")),N("p",{id:"tarea-aviso",role:"status"}),...Ae(()=>!0,"Guardadas en este equipo")]}function Le(){let Q=m,de=N("small",{id:"tarea-alias-error",clase:"field-error",role:"alert"}),Se=N("input",{id:"tarea-alias",maxLength:30,autocomplete:"off",autocapitalize:"none",spellcheck:!1,"aria-describedby":"tarea-alias-ayuda tarea-alias-error"});return[N("h2",{texto:Q.titulo}),N("p",{texto:Ia(Q)+(Q.fecha?" \xB7 hasta el "+ar(Q.fecha):"")}),...Ae(ye=>qi(ye.tarea)===qi(Q),"Sigue donde lo dejaste"),N("form",{onsubmit(ye){ye.preventDefault();try{w(Q,u_(Se.value))}catch(ke){de.textContent=ke.message,Se.setAttribute("aria-invalid","true"),Se.focus()}}},N("label",{for:"tarea-alias",texto:"Tu n\xFAmero de lista o un alias"}),N("small",{id:"tarea-alias-ayuda",texto:"No escribas tu nombre. Con el mismo n\xFAmero tendr\xE1s los mismos datos en cualquier dispositivo."}),Se,de,N("div",{clase:"actions"},N("button",{type:"submit",clase:"primary",texto:"Empezar"}),ot("Cancelar",()=>{m=null,history.replaceState(null,"",location.pathname+location.search),J(),I()}))),N("p",{id:"tarea-aviso",role:"status"})]}function Be(Q,de){let Se=f.respuestas[de],ye="tarea-r"+de,ke=H=>{f.respuestas[de]=H===""?null:H,A(),V()};if(Q.tipo==="opcion")return N("fieldset",{"data-pregunta":de},N("legend",{texto:de+1+". "+Q.texto}),Q.opciones.map((H,rt)=>N("label",{clase:"marcar"},N("input",{type:"radio",name:ye,checked:Se===rt,onchange:()=>ke(rt)})," "+H)));if(Q.tipo==="calculo"){let H=N("small",{id:ye+"-mal",clase:"field-error"}),rt=ht=>{let Ie=ht.trim()!==""&&!Pa(Q,ht);return H.textContent=Ie?"Escribe solo el n\xFAmero, por ejemplo 12,5.":"",Ie},$e=N("input",{id:ye,inputMode:"decimal",autocomplete:"off",maxLength:30,value:Se??"","aria-describedby":ye+"-mal",oninput(){ke(this.value)},onchange(){this.toggleAttribute("aria-invalid",!1),rt(this.value)&&this.setAttribute("aria-invalid","true")}});return N("div",{"data-pregunta":de},N("label",{for:ye,texto:de+1+". "+Q.texto}),N("span",{clase:"con-unidad"},$e,N("span",{texto:on[Q.que].unidad})),H)}return N("div",{"data-pregunta":de},N("label",{for:ye,texto:de+1+". "+Q.texto}),N("textarea",{id:ye,maxLength:wt.respuesta,value:Se??"",oninput(){ke(this.value)}}))}function me(){let{tarea:Q,alias:de}=f,Se=N("div",{id:"tarea-salida"});return[N("h2",{texto:(v()?"Prueba \xB7 ":"")+Q.titulo+" \xB7 "+Fn(de)}),N("p",{texto:Ia(Q)+(Q.fecha?" \xB7 hasta el "+ar(Q.fecha):"")}),N("p",{clase:"enunciado",texto:Q.enunciado}),N("div",{clase:"cabeza-tarea"},N("h3",{id:"tarea-cuenta"}),N("small",{id:"tarea-guardado"})),N("div",{id:"tarea-lista"}),N("div",{clase:"actions"},ot("Ir al dise\xF1o",()=>{i("Dise\xF1o"),window.scrollTo(0,0)},{id:"tarea-ir"})),...Q.preguntas.length?[N("h3",{texto:"Preguntas"}),...Q.preguntas.map(Be)]:[],N("h3",{},N("label",{for:"tarea-justificacion",texto:"Justificaci\xF3n"})),N("small",{id:"tarea-justificacion-ayuda",texto:"Explica por qu\xE9 has elegido estas medidas y esta postura de impresi\xF3n. La lee tu profesor."}),N("textarea",{id:"tarea-justificacion","aria-describedby":"tarea-justificacion-ayuda",maxLength:wt.respuesta,value:f.justificacion,oninput(){f.justificacion=this.value,A(),V()}}),N("div",{clase:"actions"},ot("Entregar",()=>{ve(),document.querySelector("#tarea-entrega button")?.focus()},{id:"tarea-entregar",clase:"primary"})),N("div",{id:"tarea-entrega"}),N("p",{id:"tarea-aviso",role:"status"}),N("div",{id:"tarea-resuelta"}),N("p",{clase:"nota",texto:"Tu trabajo est\xE1 solo en este navegador. Safari puede borrarlo si pasas siete d\xEDas sin abrir esta p\xE1gina. La entrega tambi\xE9n es tu copia: desc\xE1rgala y \xE1brela en \xABTareas\xBB para seguir, aqu\xED o en otro dispositivo."}),N("div",{clase:"actions"},ot(v()?"Salir de la prueba":"Salir de la tarea",()=>z(!1),{id:"tarea-salir"}),!v()&&ot("Borrar mi trabajo de este equipo",()=>Da(Se,"Se borran tus respuestas y tu pieza de este equipo. No se puede deshacer.","S\xED, borrar",()=>z(!0)),{id:"tarea-borrar"})),Se]}function ve(){let Q=document.getElementById("tarea-entrega"),{lista:de}=ne(),Se=de.filter($e=>$e.ok!==!0),ye=r()&&!de.some($e=>$e.ok===null),ke=Q.contains(document.activeElement),H=_0(f.tarea,f.alias),rt=f.entregada;Q.className="entrega",Q.replaceChildren(N("p",{},N("strong",{texto:H})),N("p",{texto:$C}),Se.length&&ye?N("div",{clase:"aviso-cota"},N("p",{texto:"A\xFAn te "+(Se.length===1?"falta 1 cosa":"faltan "+Se.length+" cosas")+". Puedes entregar as\xED."}),N("ul",{},Se.map($e=>N("li",{texto:Mc($e.texto)})))):"",rt?N("p",{texto:"Descargada "+Xh(rt.fecha)+(ye&&rt.firma!==P()?". Has hecho cambios despu\xE9s: desc\xE1rgala otra vez y vuelve a subirla.":".")}):"",N("div",{clase:"actions"},ot(ye?"Descargar":"Calculando la pieza\u2026",be,{clase:"primary",id:"tarea-descargar",disabled:!ye}),rt&&f.tarea.solucion?ot("Ver la soluci\xF3n",De,{id:"tarea-ver-solucion"}):""),rt&&f.tarea.solucion&&!f.vista?N("small",{texto:"Si entregas otra vez despu\xE9s de verla, la entrega lo dir\xE1."}):""),ke&&Q.querySelector("button:not(:disabled)")?.focus()}async function be(){let Q=document.getElementById("tarea-aviso");try{let{tarea:de,alias:Se,respuestas:ye,justificacion:ke,vista:H}=f,rt=a(),$e=Ds(de,Se,rt,s()),ht=x_({tarea:de,alias:Se,respuestas:ye,justificacion:ke,diseno:rt,vista:H,resultado:$e.map(Ie=>Ie.ok)});p(y_(ht,$e,d()),_0(de,Se)),f.entregada={fecha:Date.now(),firma:P()},A(),ve(),Q.textContent="Entrega descargada."}catch(de){Q.textContent=de.message}}function De(){f.vista=!0,A(),ve();let{tarea:Q,alias:de,respuestas:Se}=f,ye=s(),ke=N("h3",{texto:"Soluci\xF3n",tabIndex:-1});document.getElementById("tarea-resuelta").replaceChildren(ke,N("ul",{clase:"faltas"},Ds(Q,de,a(),ye).map(H=>N("li",{"data-ok":String(H.ok)},N("span",{clase:"marca",role:"img","aria-label":H.ok?"Bien":"Mal",texto:H.ok?"\u2713":"\u2717"}),N("span",{},Mc(H.texto),H.ahora&&N("small",{texto:"tu pieza: "+Mc(H.ahora)})))),Ph(Q,Se,ye).map((H,rt)=>{let $e=Q.preguntas[rt];return N("li",{"data-ok":String(H.ok)},N("span",{clase:"marca",role:"img","aria-label":H.ok===null?"La revisa tu profesor":H.ok?"Bien":"Mal",texto:H.ok===null?"\u25CB":H.ok?"\u2713":"\u2717"}),N("span",{},$e.texto,N("small",{texto:$e.tipo==="abierta"?"La punt\xFAa tu profesor.":H.esperado?"Respuesta: "+H.esperado+"."+($e.porque?" "+$e.porque:""):"La corrige tu profesor."})))}))),ke.focus()}return{avisar:Q=>{i("Tareas"),document.getElementById("tarea-aviso").textContent=Q},recuperar:W,abrirTarea:X,abrirEntrega:G,cambiado:V,abierta(Q){e.hidden=!f||Q==="Tareas",Q==="Tareas"&&!f&&!m&&J()},guardarDiseno(Q){return f?(f.diseno=Q,A(),V(),!0):!1},salir(){f&&z(!1)},get activa(){return!!f},get ocupada(){return!!m||S.open||C.ocupada}}}var te=n=>document.getElementById(n),En=n=>document.createElement(n),H0={Taller:["Inicio","Dise\xF1o"],Fabricaci\u00F3n:["Fabricaci\xF3n"],Ingenier\u00EDa:["C\xE1lculos","Plano","Calidad"],"Aula y descargas":["Descargas","Ejercicios","Tareas"],"Acerca de":["Acerca"]},$_={},L0=te("subsections"),Zo,Xi,Ec="Inicio";function Yn(n){Ec=n;for(let[e,t]of Object.entries(H0)){let i=t.includes(n),a=te("nav-"+e);i?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current");for(let r of t)te(r.toLowerCase()).hidden=r!==n;if(i){$_[e]=n,L0.replaceChildren(),L0.hidden=t.length===1;for(let r of t){let s=En("button");s.textContent=r,s.id="tab"+r,r===n&&s.setAttribute("aria-current","page"),s.onclick=()=>Yn(r),L0.append(s)}}}n==="Plano"&&hc(),Zo?.opened(n),Xi?.abierta(n)}for(let[n,e]of Object.entries(H0)){let t=En("button");t.id="nav-"+n,t.textContent=n,t.onclick=()=>Yn($_[n]||e[0]),document.querySelector("nav").append(t)}Yn("Inicio");document.title=ui.name;te("brand").alt=ui.name;document.querySelector("footer").textContent=ui.author+" \xB7 v"+ui.version+(au?" \xB7 Estad\xEDsticas an\xF3nimas":" \xB7 Estad\xEDsticas an\xF3nimas desactivadas");te("about").innerHTML='<h2>Proyecto personal</h2><p></p><p><a href="./licenses/licencia.html">Licencia completa CC BY-NC-ND 4.0</a> \xB7 <a href="./licenses/index.txt">Librer\xEDas y licencias</a></p><h2>Cotas3D 1.4.0</h2><p>Dise\xF1o m\xF3vil, exportaci\xF3n desde Dise\xF1o y creaci\xF3n de placas desde la IA. <a href="./intercambio/cierre-1.3.0.html">Gu\xEDa de la versi\xF3n registrada 1.3.0</a>. Edici\xF3n de placas desde la IA con simulaci\xF3n, medida del s\xF3lido, deshacer por pieza y guardado nativo. <a href="./docs/manual.html#crear">Ayuda del Taller</a> \xB7 <a href="./CHANGELOG.md">Historial completo</a></p><p>Registro Safe Creative pendiente. Las estad\xEDsticas est\xE1n desactivadas en esta entrega.</p>';te("about").querySelector("p").textContent=ui.author+" \xB7 "+ui.email;te("about").lastChild.textContent=(ui.safeCreative?"Registro Safe Creative: "+ui.safeCreative:"Registro Safe Creative pendiente.")+" "+(au?"Estad\xEDsticas an\xF3nimas con GoatCounter.":"Las estad\xEDsticas est\xE1n desactivadas.");var Jh=En("img");Jh.src="./icons/logo.svg";Jh.alt=ui.name;Jh.width=170;te("about").prepend(Jh);var Z_=En("p");Z_.textContent="Versi\xF3n "+ui.version+" \xB7 CC BY-NC-ND 4.0 \xB7 Proyecto personal e independiente. CAD con replicad y OpenCascade.js, visualizaci\xF3n con three.js, RA con model-viewer, archivos con fflate y QR con QRCode for JavaScript.";te("about").append(Z_);var V0=ui.name+"-design";function Ic(n){return{placements:n.id==="carcasa"?[Fa()]:void 0,schema:1,id:n.id,values:Xs(n),plate:"X1 / P1",bed:[256,256,256],rotation:0,tolerance:.2,nozzle:.4,layer:.2,material:"PLA"}}var ge=Ic(wn[0]);try{let n=localStorage.getItem(V0);n&&(ge=fi(JSON.parse(n)))}catch{}var U0="Cotas3D-recarga",F0;try{let n=JSON.parse(sessionStorage.getItem(U0));n&&(ge=fi(n.design),F0=n.page),sessionStorage.removeItem(U0)}catch{}var B0="",cn=null,fa=!1,Ls=!1,Tc=null,V_=null,Na=new Intl.NumberFormat("es-ES",{maximumFractionDigits:2}),Cc=null,ji=[],Yr=[],ci=0,di=!1,lr=null,Rc,or=[],z0=null,J_=!1,Yh,an=Eh(te("viewport")),$o=new Worker("./js/engine.js",{type:"module"}),W0=new Worker("./js/posturas.js",{type:"module"}),Bn=null,xi=0,K_=!1,N0=null;function $n(n){te("status").textContent=n}function Yo(){if(!Xi?.guardarDiseno(ge))try{localStorage.setItem(V0,JSON.stringify(ge))}catch{}}function $r(){return hn(ge.id,ge.values)}function pa(n,e=!0){try{fi(n)}catch(t){return $n(t.message),!1}return ji.push(structuredClone(ge)),ji.length>40&&ji.shift(),Yr=[],ge=n,Dc(e),!0}function QC(n){let e=structuredClone(ge);n(e),pa(e)}function Kh(n){Pc("cotas"),Zh=null;let e=Xs(n),{pieza_id:t,cad:i,revision_cad:a,cotas_cad:r,ultima_operacion:s,postura:o,...l}=ge;pa({...l,placements:n.id==="carcasa"?[Fa()]:void 0,id:n.id,values:e,rotation:0,drawing:{...ge.drawing,index:0,scale:"auto"}}),Yn("Dise\xF1o"),window.scrollTo(0,0)}var eR=j1(()=>ge,pa,n=>{fa=n,n?te("draftState").textContent="La ficha tiene cambios pendientes. Aplica los cambios para actualizar la pieza.":cn||(te("draftState").textContent=""),Yi()});for(let n of[hn("libre"),...[...wn].sort((e,t)=>e.level-t.level)]){let e=En("button");e.className="card",e.dataset.nivel=String(n.level);let t=En("img");t.src="./icons/"+n.id+(["viga","puente","libre"].includes(n.id)?".svg":".png"),t.alt="";let i=En("strong"),a=En("span");i.textContent=n.name,a.textContent=n.id==="libre"?"Elige una base y a\xF1ade taladros, huecos, rejillas y bordes.":"Nivel "+n.level+" \xB7 "+n.goal,e.append(t,i,a),e.onclick=()=>Kh(n),te("cards").append(e)}var Zh=null;function Pc(n){te("dise\xF1o").dataset.panel=n,te("verCotas").setAttribute("aria-pressed",String(n==="cotas")),te("verVista").setAttribute("aria-pressed",String(n==="vista"))}te("panelCotas").addEventListener("focusin",n=>{n.target.matches("input,select")&&(Zh=n.target)});te("verCotas").onclick=()=>{Pc("cotas"),Zh?.isConnected&&Zh.focus()};te("verVista").onclick=()=>{Pc("vista"),te("panelVista").scrollIntoView({block:"start"})};te("nivel").onchange=()=>{for(let n of te("cards").children)n.hidden=!!te("nivel").value&&n.dataset.nivel!==te("nivel").value};function Q_(){Yn("Dise\xF1o"),te("destinos").open=!1,te("conexionCad").open=!0,te("codigoFreeCAD").focus()}te("conexionCabecera").onclick=Q_;te("elegir").onclick=()=>{Yn("Inicio"),te("nivel").focus()};te("dimensionar").onclick=()=>{Pc("cotas"),(te("panelCotas").querySelector("[aria-invalid=true]")||te("fields").querySelector("input,select"))?.focus()};te("comprobar").onclick=()=>{Yn("C\xE1lculos"),te("nav-Ingenier\xEDa").focus()};te("irFabricacion").onclick=()=>{te("destinos").open=!1,Yn("Fabricaci\xF3n"),te("nav-Fabricaci\xF3n").focus()};te("irFreeCAD").onclick=Q_;te("irExportar").onclick=()=>{te("destinos").open=!1;let n=te("exports");(n.querySelector("button:not(:disabled)")||n.querySelector("summary")).focus()};te("example").onclick=()=>Kh(wn[3]);te("gauge").onclick=()=>Kh(wn.at(-1));for(let n=1;n<=10;n++)te("gap").add(new Option((n*.05).toFixed(2),(n*.05).toFixed(2)));te("bridge").onclick=()=>Kh(wn.find(n=>n.id==="puente"));te("applyGap").onclick=()=>{try{x1(+te("gap").value)}catch(n){$n(n.message);return}QC(n=>n.tolerance=+te("gap").value),$n("Holgura guardada en los ajustes del dise\xF1o.")};function $h(n,e,t,i,a){cn||(cn=structuredClone(ge)),i(cn,t);for(let l of document.querySelectorAll(".field .field-error"))l.textContent="";for(let l of document.querySelectorAll(".field [aria-invalid]"))l.removeAttribute("aria-invalid");try{let l=typeof e.min=="number"?Tf(e,{...cn,values:{...cn.values,[e.id]:ge.values[e.id]}}):e.max;if(l<e.max&&t>l&&t!==ge.values[e.id])throw Error(e.label+". Valor introducido: "+Na.format(t)+". El m\xE1ximo es "+Na.format(l)+". "+Yg(cn));if(typeof e.min=="number"&&(!Number.isFinite(t)||t<e.min||t>e.max))throw Error(e.label+". Valor introducido: "+(n.value||"vac\xEDo")+". Intervalo permitido: "+Na.format(e.min)+" a "+Na.format(l)+"."+(e.motivo?" "+e.motivo+" Vale para la pieza apoyada en su base.":""));fi(cn)}catch(l){let c=(l.campos?.includes(e.id)?e.id:l.campos?.find(u=>te("f-"+u)))||e.id;te("f-"+c)?.setAttribute("aria-invalid","true"),te("error-"+c)&&(te("error-"+c).textContent=l.message),te("draftState").textContent="Corrige la entrada. El visor conserva el \xFAltimo dise\xF1o v\xE1lido.",Yi();return}let r=JSON.stringify(cn)===JSON.stringify(ge);if(r&&(cn=null),te("draftState").textContent=a||r?"":"Confirma la cota con Intro o al salir del campo.",Yi(),!a||r)return;let s=cn,o=["pcb","window","closure","insert","key","gland","fasten","vent","grille"].some(l=>ge.values[l]!==s.values[l])||ge.plate!==s.plate||ge.id==="libre"&&ff(ge.values)!==ff(s.values)||ge.id==="termica"&&q_(ge)!==q_(s);pa(s,o)}var q0=new Map;function W_(n,e,t){let i=ge.values[n.id],a=Object.hasOwn(ge.values,n.id)&&typeof i=="number"&&rs(n)!=="deg",r=a?Tf(n,ge):n.max,s=a?jg(n,ge,r,i):n;e.min=n.min,e.max=r,t.min=Math.max(n.min,s.min),t.max=s.max,t.value=e.value}function wc(n,e,t,i){let a=En("div");a.className="field";let r=En("label"),s=En(e.choices?"select":"input");if(s.id="f-"+e.id,r.htmlFor=s.id,r.textContent=e.label,e.choices)for(let u of e.choices)s.add(new Option(u,u));else typeof t=="number"?(s.type="number",s.step=e.step):s.type="text";s.value=t;let o=()=>s.type==="number"?s.valueAsNumber:s.value,l=En("small");l.id="error-"+e.id,l.className="field-error",l.setAttribute("aria-live","polite"),s.setAttribute("aria-describedby",l.id),a.append(r,s);let c;if(s.type==="number"){c=En("input"),c.type="range",c.setAttribute("aria-label",e.label),c.setAttribute("aria-describedby",l.id),c.step=e.step,q0.set(e.id,()=>W_(e,s,c)),W_(e,s,c);let u=d=>{s.value=c.value,$h(s,e,s.valueAsNumber,i,d)};c.oninput=()=>u(!1),c.onchange=()=>u(!0),a.append(c)}if(s.oninput=()=>{c&&Number.isFinite(o())&&(c.value=o()),$h(s,e,o(),i,!1)},s.onchange=()=>$h(s,e,o(),i,!0),s.onkeydown=u=>{u.key==="Enter"&&cn&&(u.preventDefault(),$h(s,e,o(),i,!0))},e.help){let u=En("small");u.id="hint-"+e.id,u.textContent=e.help,a.append(u),s.setAttribute("aria-describedby",u.id+" "+l.id)}a.append(l),["height","outer","bore","flat"].includes(e.id)&&(a.onfocusin=()=>an.highlight(e.id==="height"?"z":"x",Number(s.value))),n.append(a)}var Qh=$1({host:te("fields"),getState:()=>ge,commit:pa,field:wc,marcar:an.outline,avisar:$n}),q_=n=>{let{H0:e,stand:t}=Zi(n.values);return JSON.stringify([e,t,n.values.hold,ef(n.values,n.material)])};function tR(n,e){let{H0:t,stand:i}=Zi(ge.values),a=Math.ceil(t*10-1e-6)/10,r=Math.max(a,ge.values.boxH),s="Esta placa necesita "+Na.format(a)+" mm. Si pones m\xE1s, los apoyos, las pesta\xF1as y la ventana USB suben en proporci\xF3n."+(r>a?" Ahora los apoyos miden "+Na.format(Math.round(i*100)/100)+" mm.":"");wc(n,{...e,min:a,label:e.label+" (mm)",help:s},r,(o,l)=>o.values.boxH=l<=a?e.min:l)}function X_(n){let e=En("p");e.className="paso-aire",e.id="pasoAire",n.append(e),eb()}function eb(){let n=te("pasoAire");if(!n)return;let{tapa:e,paredes:t}=rg(ge.id,ge.id==="carcasa"?{...ge.values,width:Ni(ge.placements,ge.values.margin,ge.values.wall).D}:ge.values);n.hidden=!e;let i=a=>Na.format(Math.round(a))+" mm\xB2";n.textContent="Paso de aire: "+i(e)+" en la tapa"+(t===void 0?".":" y "+i(t)+" en las paredes.")}var O0=new Set(["boardL"]);function nR(){eR();let n=$r();te("guide5").hidden=n.level!==2&&n.level!==3,te("guide6").hidden=n.level!==4,te("pieceName").textContent=n.name,te("goal").textContent=n.goal,te("fields").replaceChildren(),te("settings").replaceChildren(),q0.clear();let e=te("fields");n.id==="libre"?Qh.dibujar():an.outline();let t={boardL:"Alojamiento del ESP32",sensorL:"Alojamiento del sensor",wall:"Paredes y c\xE1mara de aire",usbW:"Conectores y cableado",grille:"Ventilaci\xF3n",fasten:"Cierre y montaje"};for(let a of n.id==="libre"?[]:n.params.filter(r=>!(r.id==="glandD"&&ge.values.gland!=="Pasacables"||["boardT","tabW","tabT","tabHook"].includes(r.id)&&ge.values.hold!=="Pesta\xF1as"||r.id==="opening"&&ge.values.grille==="Texto"||r.id==="ventA"&&(ge.values.grille??ge.values.vent)!=="Ranuras"||["vent_text","ventSize"].includes(r.id)&&(ge.values.grille??ge.values.vent)!=="Texto"||["pilotD","pilotL"].includes(r.id)&&ge.values.fasten!=="M3 con insertos"||["screw","insert"].includes(r.id)&&ge.values.closure!=="Tornillos"||["insertD","insertL"].includes(r.id)&&(ge.values.closure!=="Tornillos"||ge.values.insert!=="Inserto t\xE9rmico")||n.id==="caja"&&["pitchX","pitchY","pilot","stand"].includes(r.id)&&ge.values.pcb!=="Cuatro postes"||r.id==="windowH"&&!ge.values.window||r.id==="keyW"&&ge.values.key!=="Chavetero"||r.id==="keyD"&&ge.values.key==="Circular"))){if(a.id==="boxH"){tR(e,a);continue}if(n.id==="termica"&&t[a.id]){let s=En("details"),o=En("summary");o.textContent=t[a.id],s.append(o),s.open=O0.has(a.id),s.ontoggle=()=>{s.isConnected&&(s.open?O0.add(a.id):O0.delete(a.id))},te("fields").append(s),e=s}a.id==="mount"&&["caja","carcasa"].includes(n.id)&&X_(e),wc(e,{...a,label:a.label+(rs(a)==="mm"&&!a.label.includes("(mm)")?" (mm)":"")},ge.values[a.id],(s,o)=>s.values[a.id]=o);let r=a.id==="tabHook"&&ef(ge.values,ge.material);if(a.id==="wallA"&&X_(e),r){let s=En("p");s.className="aviso-cota",s.id="avisoPestana",s.textContent=r,e.append(s)}}let i=[{id:"plate",label:"Impresora",choices:[...Object.keys(Qi),"Personalizada"]},{id:"rotation",label:"Giro en placa (\xB0)",min:0,max:360,step:5},{id:"tolerance",label:"Holgura diametral global (mm)",min:0,max:1,step:.05},{id:"material",label:"Material",choices:["PLA","PETG","ABS/ASA","TPU"]},{id:"layer",label:"Altura de capa (mm)",min:.05,max:.6,step:.01},{id:"nozzle",label:"Boquilla (mm)",choices:[.2,.4,.6,.8]}];for(let a of i)wc(te("settings"),a,ge[a.id],(r,s)=>{r[a.id]=a.id==="nozzle"?Number(s):s,a.id==="plate"&&Qi[s]&&(r.bed=[...Qi[s]])});ge.plate==="Personalizada"&&["Ancho X","Fondo Y","Altura Z"].forEach((a,r)=>wc(te("settings"),{id:"bed"+r,label:a+" (mm)",min:10,max:1e3,step:1},ge.bed[r],(s,o)=>s.bed[r]=o)),te("undo").disabled=!ji.length,te("redo").disabled=!Yr.length}var X0;function Yi(){X0?.(ge.pieza_id);let n=!!cn||fa||!di;te("piezaCompartida").textContent=ge.pieza_id?"Pieza compartida \xB7 "+ge.pieza_id:"",te("recuperarCAD").hidden=!ge.pieza_id,te("recuperarCAD").disabled=n||Ls;for(let t of["makeShare","ficha","enviarFreeCAD"])te(t).disabled=n;te("enviarFreeCAD").disabled=n||te("enviarFreeCAD").dataset.enviando==="si",te("compatibilidadCad").textContent="El banco indica si puede recibir esta pieza con sus cotas. Si requiere STEP, podr\xE1s cancelar antes del env\xEDo.";for(let t of te("exports").querySelectorAll("[data-format]"))t.disabled=n||Ls||["3MF","ZIP","STL"].includes(t.dataset.format)&&!Bn||["3MF","ZIP"].includes(t.dataset.format)&&!J_;te("ar").disabled=n||!Bn;let e=Bn?.placas.length>1?" \xB7 placa "+(xi+1)+" de "+Bn.placas.length:"";te("exports").querySelector('[data-format="3MF"]').textContent=e?"3MF"+e:"3MF (Bambu)"}function iR(n){let e=n.map(a=>Math.round(a*100)/100);te("envelope").textContent=e.map(a=>Na.format(a)).join(" \xD7 ")+" mm";let t=["Largo","Ancho","Alto"],i=[];V_===ge.id&&Tc&&e.forEach((a,r)=>{a!==Tc[r]&&i.push(t[r]+" "+Na.format(Tc[r])+" \u2192 "+Na.format(a)+" mm")}),te("delta").textContent=i.join(" \xB7 "),Tc=e,V_=ge.id}function aR(n){J_=!n.fuera.length;let e=n.cuerpos.length>1,t=n.cuerpos[n.fuera[0]],a=[n.fuera.length?(e?n.fuera.map(r=>n.cuerpos[r].nombre).join(", ")+": ":"La pieza ")+"no cabe en la cama de "+ge.bed.join(" \xD7 ")+" mm. "+(t.manual?"Vuelve a la postura recomendada, cambia las cotas o elige otra impresora.":"Cambia las cotas o la impresora."):n.placas.length>1?"Las piezas no caben juntas en la cama: se reparten en "+n.placas.length+" placas, con un archivo para cada una.":"",n.cuerpos.some(r=>r.texto.frases.includes(nu))&&nu].filter(Boolean).join(" ");te("avisoCama").textContent=a,te("avisoCama").hidden=!a,te("fit").textContent=a||"Cabe en el volumen nominal de la impresora, en la postura de \xABPara imprimir\xBB."}function Dc(n=!0){if(cn=null,n&&(fa=!1),te("draftState").textContent=fa?"La ficha tiene cambios pendientes.":"",te("shareBox").hidden=!0,te("shareURL").value="",te("shareStatus").textContent=te("reportStatus").textContent="",te("phase5notes").textContent="",y1(),Jm(),k1(),ci++,di=!1,Zo?.changed(),Yi(),n){let e=/^f-/.test(document.activeElement?.id)&&document.activeElement.id;nR(),e&&te(e)?.focus({preventScroll:!0})}else{ge.id==="libre"&&Qh.actualizar(),eb();for(let e of q0.values())e();te("undo").disabled=!ji.length,te("redo").disabled=!Yr.length}te("envelope").textContent="Calculando\u2026",te("delta").textContent="",te("fit").textContent="Calculando\u2026",te("avisoCama").hidden=!0,$n("Preparando el s\xF3lido con OpenCascade\u2026"),$o.postMessage({type:"build",rev:ci,id:ge.id,values:ge.values,placements:ge.placements}),Yo()}$o.onmessage=({data:n})=>{if(n.type==="archiveSheets"){let e=Cc;if(Cc=null,!e)return;try{if(n.error||n.rev!==ci)throw Error(n.error||"El dise\xF1o ha cambiado. Repite la descarga.");e.resolve(e.convert(n.projects))}catch(t){e.reject(t)}return}if(n.type==="drawing"){w1(n);return}if(n.type==="step"&&lr){lr.resolve(n.blob),lr=null;return}if(n.type==="error"&&lr&&(lr.reject(Error(n.message)),lr=null),n.rev===ci){if(n.type==="error"){di=!1,te("envelope").textContent="Geometr\xEDa pendiente",te("draftState").textContent=n.message,Yi(),$n(n.message);return}if(n.type==="mesh"){or=n.meshes,z0={meshes:or,volumen:n.volume,medida:n.medida};let e=an.update(or,ge);Bn=null,xi=0,nb.esperar(),ge.id==="libre"&&Qh.se\u00F1alar(),te("explodeLabel").hidden=or.length<2,te("explode").checked=!1,te("section").value=100,an.section(1),iR(n.medida&&ge.rotation%90===0?ge.rotation%180?[n.medida[1],n.medida[0],n.medida[2]]:n.medida:e),v1(ge,or,Yo),T1(ge,ci,or.map(t=>t.name),t=>$o.postMessage({type:"drawing",rev:ci,index:t}),Yo),G1(ge,or,n.volume,Yo),an.references(ge),ab(!0),te("phase5notes").textContent=ge.id==="termica"?"El bloque \xE1mbar representa el DevKit y el azul el sensor. Mide tu ejemplar antes de imprimir. Las tapas est\xE1n dispuestas para impresi\xF3n.":ge.id==="garita"?"Imprime los platos con la cara plana en la cama. Para el montaje, invi\xE9rtelos y orienta sus aleros hacia abajo.":ge.id==="carril"?"Engancha el clip en un tramo de carril suelto y verifica la retenci\xF3n en banco.":ge.id==="carcasa"?Y1(ge).join(" "):ge.id==="engranaje"?dg(ge.values):"",di=!0,Zo?.changed(),Xi?.cambiado(),Yi(),$n(B0+"S\xF3lido listo \xB7 "+$r().name),B0=""}}};$o.onerror=()=>{di=!1,Yi(),$n("No se ha podido iniciar el n\xFAcleo CAD. Comprueba que los archivos JS y WASM est\xE1n publicados y recarga.")};te("undo").onclick=()=>{ji.length&&(Yr.push(ge),ge=ji.pop(),Dc())};te("redo").onclick=()=>{Yr.length&&(ji.push(ge),ge=Yr.pop(),Dc())};te("reset").onclick=()=>pa(Ic($r()));for(let n of["Isom\xE9trica","Alzado","Planta","Perfil"]){let e=En("button");e.textContent=n,e.onclick=()=>an.setCamera(n),te("views").append(e)}te("explode").onchange=n=>an.explode(n.target.checked);te("section").oninput=n=>an.section(+n.target.value/100);te("transparent").onchange=n=>an.transparent(n.target.checked);async function j0(n){if(n.size>1e7)throw Error("El archivo supera 10 MB.");let e=new Uint8Array(await n.arrayBuffer()),t=new TextDecoder().decode(e),i="";try{i=String(JSON.parse(t.replace(/^\uFEFF/,""))?.format??"")}catch{}if(t.slice(0,1024).includes("%PDF-")||i.startsWith("cotas3d-entrega-"))return Xi.abrirEntrega(Fh(e));if(i.startsWith("cotas3d-tarea-"))return Xi.abrirTarea(Is(t));if(i==="cotas3d-reto-1"){if(n.size>32e3)throw Error("El l\xEDmite del reto es 32 kB.");return Zo.reto(Bo(JSON.parse(t.replace(/^\uFEFF/,""))))}if(n.size>1e5)throw Error("El archivo de dise\xF1o supera 100 kB.");pa(ax(t)),Yn("Dise\xF1o")}te("import").onchange=async n=>{try{let e=n.target.files[0];e&&await j0(e)}catch(e){$n(e.message)}n.target.value=""};function tb(n=Km){if(Cc)throw Error("Hay una descarga en curso.");return new Promise((e,t)=>{Cc={resolve:e,reject:t,convert:n},$o.postMessage({type:"archiveSheets",rev:ci})})}function k0(){if(lr)throw Error("Ya hay una exportaci\xF3n STEP en curso.");return new Promise((n,e)=>{lr={resolve:n,reject:e},$o.postMessage({type:"step",rev:ci})})}for(let n of te("exports").querySelectorAll("[data-format]")){let e=n.dataset.format;n.onclick=async()=>{if(!(cn||fa||!di||Ls)){Ls=!0,Yi();try{an.explode(!1),te("explode").checked=!1;let t=ge.id,i=ci,a=Bn,r=a?.placas.length>1,s=u=>t+(r?"-placa-"+(u+1)+"-de-"+a.placas.length:""),o=t,l=new Blob([wf(ge)],{type:"application/json"}),c;if(e==="JSON")c=l;else if(e==="STL"||e==="3MF")c=(e==="STL"?Gm:Hm)(an.piezas(a,xi)),o=s(xi);else if(e==="STEP")c=await k0();else{let u={[t+".json"]:l,...Object.fromEntries(a.placas.flatMap((p,f)=>[[s(f)+".stl",Gm(an.piezas(a,f))],[s(f)+".3mf",Hm(an.piezas(a,f))]])),[t+".step"]:await k0()};if(ci!==i)throw Error("El dise\xF1o ha cambiado. Repite la descarga.");let d=qm(ge,$r());Object.assign(u,await tb(p=>({...Km(p),"ficha-tecnica.pdf":Xm(d,Qm(p))}))),c=await o1(u)}i===ci&&!cn&&!fa?(wi(c,o+"."+e.toLowerCase()),r&&o!==t&&rR(e)):$n("El dise\xF1o ha cambiado. Repite la descarga.")}catch(t){$n(t.message)}finally{Ls=!1,Yi()}}}}te("ar").onclick=async()=>{try{await import(new URL("./vendor/model-viewer.min.js",document.baseURI).href);let n=document.querySelector("model-viewer"),e=$r().level===1&&!["viga","puente","libre"].includes(ge.id)&&JSON.stringify(ge.values)===JSON.stringify(Xs($r()))&&ge.rotation===0;an.explode(!1),te("explode").checked=!1;let t=await s1(an.piezas(Bn,xi));Yh&&URL.revokeObjectURL(Yh),Yh=URL.createObjectURL(t),n.setAttribute("ar-modes",e?"webxr scene-viewer quick-look":"webxr quick-look"),n.src=e?"./models/"+ge.id+".glb":Yh,te("arDialog").showModal(),te("arStatus").textContent="Comprobando compatibilidad\u2026",n.addEventListener("load",()=>{te("arStatus").textContent=n.canActivateAR?"Pulsa el bot\xF3n de RA del visor.":"Este dispositivo o navegador solo admite la vista 3D."},{once:!0})}catch(n){$n("No se ha podido abrir la realidad aumentada. "+n.message)}};te("close").onclick=()=>te("arDialog").close();var G0;try{G0=localStorage.getItem(ui.name+"-theme")}catch{}document.body.classList.toggle("dark",G0?G0==="dark":matchMedia("(prefers-color-scheme:dark)").matches);te("theme").onclick=()=>{let n=document.body.classList.toggle("dark");try{localStorage.setItem(ui.name+"-theme",n?"dark":"light")}catch{}};function Y0(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone}function Lc(){te("install").hidden=!Rc||Y0()}window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Rc=n,Lc()});window.addEventListener("appinstalled",()=>{Rc=null,Lc()});matchMedia("(display-mode: standalone)").addEventListener("change",Lc);te("install").onclick=async()=>{let n=Rc;if(!(!n||Y0())){Rc=null,Lc();try{await n.prompt()}catch{te("installHelp").textContent="La instalaci\xF3n no est\xE1 disponible en este momento."}}};te("ficha").onclick=async()=>{if(!di)return;let n=ci;try{te("reportStatus").textContent="Preparando los planos y la ficha\u2026";let e=qm(ge,$r()),t=await tb(Qm);if(n!==ci)throw Error("Ha cambiado el dise\xF1o. Repite la descarga.");wi(Xm(e,t),ge.id+"-ficha.pdf"),te("reportStatus").textContent="Ficha generada."}catch(e){te("reportStatus").textContent=e.message}};te("makeShare").onclick=()=>{try{let n=Ix(ge,document.baseURI);te("shareURL").value=n,te("shareBox").hidden=!1,te("shareQR").hidden=!1;try{lu(te("shareQR"),n),te("shareStatus").textContent="Escanea el c\xF3digo o copia el enlace."}catch{te("shareQR").hidden=!0,te("shareStatus").textContent="El dise\xF1o supera la capacidad del QR. Puedes copiar el enlace."}}catch(n){te("shareBox").hidden=!0,te("shareStatus").textContent=n.message}};te("copyShare").onclick=async()=>{let n=te("shareURL");try{await navigator.clipboard.writeText(n.value),te("shareStatus").textContent="Enlace copiado."}catch{n.focus(),n.select(),te("shareStatus").textContent="Enlace seleccionado. Usa Copiar en el men\xFA del dispositivo."}};document.addEventListener("click",n=>{let e=n.target.closest?.("a[download]");e&&!e.href.startsWith("blob:")&&ss("descarga-"+(e.pathname.split(".").pop()||"archivo"))});ss("/");Y0()&&ss("apertura-instalada");window.addEventListener("appinstalled",()=>ss("instalacion"));var nb=ex({host:te("panelVista"),cambiar:sR,verPlaca:n=>Z0(xi+n),verZona:()=>{an.explode(!1),te("explode").checked=!1,an.setCamera("Debajo"),te("viewport").scrollIntoView({block:"center"})}}),ib=()=>{let{id:n,values:e,bed:t,rotation:i,postura:a,plate:r}=ge;return{id:n,values:e,bed:t,rotation:i,postura:a,plate:r}};function $0(n){try{(n||!N0)&&(N0=Hg(ge.id,ge.values,or)),rb(Qg(N0,ib()))}catch(e){$n("No se ha podido calcular la postura de impresi\xF3n. "+e.message)}}function ab(n){if(K_){$0(n);return}W0.postMessage({rev:ci,diseno:ib(),...n?{mallas:or.map(e=>({name:e.name,vertices:Float64Array.from(e.vertices),normals:Float32Array.from(e.normals),triangles:Uint32Array.from(e.triangles)}))}:{}})}W0.onmessage=({data:n})=>{if(n.rev===ci){if(n.error){$0(!0);return}rb(n)}};W0.onerror=()=>{K_=!0,di&&!Bn&&$0(!0)};function rb(n){Bn=n,xi=Math.min(xi,n.placas.length-1),aR(n),Z0(xi)}function Z0(n){xi=n,te("explode").checked=!1,an.colocar(Bn,n),an.section(+te("section").value/100),ge.id==="libre"&&Qh.se\u00F1alar(),nb.mostrar(Bn,n),H1(ge,Bn,n,an.piezas(Bn,n)),Yi(),Xi?.cambiado()}function rR(n){let e=Bn.placas.length,t=xi+1<e;$n(n+" de la placa "+(xi+1)+" de "+e+" descargado."+(t?" Se muestra la "+(xi+2)+": desc\xE1rgala tambi\xE9n.":"")),t&&Z0(xi+1)}function sR(n,e){let t=(ge.postura||[]).filter(r=>!n.includes(r.cuerpo)),{postura:i,...a}=ge;e&&t.push(...n.map(r=>({cuerpo:r,arriba:e}))),ji.push(structuredClone(ge)),ji.length>40&&ji.shift(),Yr=[],ge=t.length?{...a,postura:t}:a,te("undo").disabled=!1,te("redo").disabled=!0,te("shareBox").hidden=!0,te("shareURL").value="",te("shareStatus").textContent="",Yo(),ab(!1)}Zo=W1({abrirArchivo:j0,getState:()=>ge,isValid:()=>di&&!cn&&!fa,navigate:Yn,key:ui.name,openAR:()=>te("ar").click(),start:(n,e)=>{let t=Ic(n);e&&(t.placements=[{component:structuredClone(hi.find(i=>i.id===e)),x:0,y:0,turn:0}]),pa(t),Yn("Dise\xF1o"),window.scrollTo(0,0)}});function oR(){try{let n=localStorage.getItem(V0);if(n)return fi(JSON.parse(n))}catch{}return Ic(wn[0])}function j_(n,e){try{n=fi(n)}catch{return!1}return e?pa(n):(ji=[],Yr=[],Tc=null,ge=n,Dc(),!0)}function lR(n){Yn("Dise\xF1o");let e=n.tipo==="soportes"||n.tipo==="medida";Pc(e?"vista":"cotas");let t=n.tipo==="cota"||n.tipo==="opcion"?te("f-"+n.cota):n.tipo==="cabe"?te("f-plate"):n.tipo==="operaciones"?document.querySelector(".anadir-libre button"):n.tipo==="componente"?te("catalogue"):te(n.tipo==="soportes"?"paraImprimir":"dims");if(!t){$n("Esa cota aparece al activar la opci\xF3n de la que depende."),te("fields").scrollIntoView({block:"start"});return}for(let i=t.closest("details");i;i=i.parentElement.closest("details"))i.open=!0;t.scrollIntoView({block:e?"start":"center"}),e||t.focus({preventScroll:!0})}Xi=H_({host:te("tareas"),barra:te("tareaBarra"),cuenta:te("tareaCuenta"),navegar:Yn,estado:()=>ge,listo:()=>di&&!cn&&!fa&&!!Bn,ponerDiseno:j_,volver:()=>j_(oR()),abrirArchivo:j0,irA:lR,save:wi,medidas:()=>di&&z0?{...Ch(ge,z0),...Bn?Rh(Bn):{}}:null,foto:()=>(an.explode(!1),te("explode").checked=!1,an.foto(960,720))});function sb(){if(location.hash==="#aula-descargas")return Yn("Descargas"),history.replaceState(null,"",location.pathname+location.search),!0;if(location.hash.startsWith("#t1="))try{return Xi.abrirTarea(c_(location.hash)),!0}catch(n){return history.replaceState(null,"",location.pathname+location.search),Xi.avisar(n.message),!0}try{let n=Px(location.hash,Ic,fi);return n?(Xi.salir(),pa(n),Yn("Dise\xF1o"),history.replaceState(null,"",location.pathname+location.search),!0):!1}catch{let n="Enlace de dise\xF1o no v\xE1lido. Puedes cargar un dise\xF1o JSON. ";return di||(B0=n),$n(n),!1}}Lc();Xi.recuperar()||Dc();!sb()&&Object.values(H0).flat().includes(F0)&&Yn(F0);window.addEventListener("hashchange",sb);te("moreExports").addEventListener("keydown",n=>{n.key==="Escape"&&(te("moreExports").open=!1,te("moreExports").querySelector("summary").focus())});document.addEventListener("pointerdown",n=>{te("moreExports").contains(n.target)||(te("moreExports").open=!1)});JC(ui.version,()=>{if(document.activeElement?.matches("input,textarea,select,[contenteditable=true]")||cn||fa||Ls||Cc||lr||Zo.active||Xi.ocupada||!di||te("arDialog").open||Ec==="Calidad"||Ec==="C\xE1lculos"||Ec==="Plano"||te("resultadoFreeCAD").textContent==="Esperando a FreeCAD\u2026")return!1;try{return sessionStorage.setItem(U0,JSON.stringify({design:ge,page:Ec})),!0}catch{return!1}});var cR=KC(()=>{if(!di||cn||fa)throw Error("Espera a que el s\xF3lido sea v\xE1lido.");return wf(ge)},Yi,{step:k0,actual(){return ge},pasaDeAntes:$g,identificar(){return ge.pieza_id||(ge.pieza_id=crypto.randomUUID(),ge.cad="freecad",Y_()),ge.pieza_id},aceptar(n,e,t,i){if(ge.pieza_id!==n||cn||fa||Ls||!di)return!1;let a=(c,u)=>c&&u&&[...new Set([...Object.keys(c),...Object.keys(u)])].every(d=>!Object.hasOwn(ge.values,d)&&ge.id!=="libre"||c[d]===u[d]);if(!a(ge.values,t))return!1;let r=e.parametros,s=e.valores_taller??{cols:r.columnas,rows:r.filas,pitch:r.paso_mm,bore:r.taladro_mm,sink:r.avellanado_mm,height:r.altura_mm},o=ge.id==="libre"?s:$c($r(),s);if(!a(ge.values,o)&&!i&&!a(ge.values,ge.cotas_cad))return!1;let l={...ge,values:o,revision_cad:e.revision,cotas_cad:{...o}};return a(ge.values,o)?(ge=l,Y_(),!0):pa(l)}});X0=cR.avisar;X0(ge.pieza_id);function Y_(){Yo(),Yi()}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
