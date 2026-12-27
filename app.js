var Yx=Object.create;var Kf=Object.defineProperty;var jx=Object.getOwnPropertyDescriptor;var $x=Object.getOwnPropertyNames;var Zx=Object.getPrototypeOf,Jx=Object.prototype.hasOwnProperty;var Ai=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Kx=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of $x(e))!Jx.call(n,s)&&s!==t&&Kf(n,s,{get:()=>e[s],enumerable:!(i=jx(e,s))||i.enumerable});return n};var Qx=(n,e,t)=>(t=n!=null?Yx(Zx(n)):{},Kx(e||!n||!n.__esModule?Kf(t,"default",{value:n,enumerable:!0}):t,n));var Qu=Ai((aE,Op)=>{Op.exports={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8}});var Bp=Ai((oE,Fp)=>{var M_=Qu();function Up(n){this.mode=M_.MODE_8BIT_BYTE,this.data=n}Up.prototype={getLength:function(){return this.data.length},write:function(n){for(var e=0;e<this.data.length;e++)n.put(this.data.charCodeAt(e),8)}};Fp.exports=Up});var eh=Ai((lE,zp)=>{var di={glog:function(n){if(n<1)throw new Error("glog("+n+")");return di.LOG_TABLE[n]},gexp:function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return di.EXP_TABLE[n]},EXP_TABLE:new Array(256),LOG_TABLE:new Array(256)};for(Gt=0;Gt<8;Gt++)di.EXP_TABLE[Gt]=1<<Gt;var Gt;for(Gt=8;Gt<256;Gt++)di.EXP_TABLE[Gt]=di.EXP_TABLE[Gt-4]^di.EXP_TABLE[Gt-5]^di.EXP_TABLE[Gt-6]^di.EXP_TABLE[Gt-8];var Gt;for(Gt=0;Gt<255;Gt++)di.LOG_TABLE[di.EXP_TABLE[Gt]]=Gt;var Gt;zp.exports=di});var th=Ai((cE,kp)=>{var js=eh();function ol(n,e){if(n.length===void 0)throw new Error(n.length+"/"+e);for(var t=0;t<n.length&&n[t]===0;)t++;this.num=new Array(n.length-t+e);for(var i=0;i<n.length-t;i++)this.num[i]=n[i+t]}ol.prototype={get:function(n){return this.num[n]},getLength:function(){return this.num.length},multiply:function(n){for(var e=new Array(this.getLength()+n.getLength()-1),t=0;t<this.getLength();t++)for(var i=0;i<n.getLength();i++)e[t+i]^=js.gexp(js.glog(this.get(t))+js.glog(n.get(i)));return new ol(e,0)},mod:function(n){if(this.getLength()-n.getLength()<0)return this;for(var e=js.glog(this.get(0))-js.glog(n.get(0)),t=new Array(this.getLength()),i=0;i<this.getLength();i++)t[i]=this.get(i);for(var s=0;s<n.getLength();s++)t[s]^=js.gexp(js.glog(n.get(s))+e);return new ol(t,0).mod(n)}};kp.exports=ol});var Hp=Ai((uE,Gp)=>{Gp.exports={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7}});var Xp=Ai((hE,Wp)=>{var ei=Qu(),Vp=th(),A_=eh(),hs=Hp(),rn={PATTERN_POSITION_TABLE:[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],G15:1335,G18:7973,G15_MASK:21522,getBCHTypeInfo:function(n){for(var e=n<<10;rn.getBCHDigit(e)-rn.getBCHDigit(rn.G15)>=0;)e^=rn.G15<<rn.getBCHDigit(e)-rn.getBCHDigit(rn.G15);return(n<<10|e)^rn.G15_MASK},getBCHTypeNumber:function(n){for(var e=n<<12;rn.getBCHDigit(e)-rn.getBCHDigit(rn.G18)>=0;)e^=rn.G18<<rn.getBCHDigit(e)-rn.getBCHDigit(rn.G18);return n<<12|e},getBCHDigit:function(n){for(var e=0;n!==0;)e++,n>>>=1;return e},getPatternPosition:function(n){return rn.PATTERN_POSITION_TABLE[n-1]},getMask:function(n,e,t){switch(n){case hs.PATTERN000:return(e+t)%2===0;case hs.PATTERN001:return e%2===0;case hs.PATTERN010:return t%3===0;case hs.PATTERN011:return(e+t)%3===0;case hs.PATTERN100:return(Math.floor(e/2)+Math.floor(t/3))%2===0;case hs.PATTERN101:return e*t%2+e*t%3===0;case hs.PATTERN110:return(e*t%2+e*t%3)%2===0;case hs.PATTERN111:return(e*t%3+(e+t)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}},getErrorCorrectPolynomial:function(n){for(var e=new Vp([1],0),t=0;t<n;t++)e=e.multiply(new Vp([1,A_.gexp(t)],0));return e},getLengthInBits:function(n,e){if(1<=e&&e<10)switch(n){case ei.MODE_NUMBER:return 10;case ei.MODE_ALPHA_NUM:return 9;case ei.MODE_8BIT_BYTE:return 8;case ei.MODE_KANJI:return 8;default:throw new Error("mode:"+n)}else if(e<27)switch(n){case ei.MODE_NUMBER:return 12;case ei.MODE_ALPHA_NUM:return 11;case ei.MODE_8BIT_BYTE:return 16;case ei.MODE_KANJI:return 10;default:throw new Error("mode:"+n)}else if(e<41)switch(n){case ei.MODE_NUMBER:return 14;case ei.MODE_ALPHA_NUM:return 13;case ei.MODE_8BIT_BYTE:return 16;case ei.MODE_KANJI:return 12;default:throw new Error("mode:"+n)}else throw new Error("type:"+e)},getLostPoint:function(n){var e=n.getModuleCount(),t=0,i=0,s=0;for(i=0;i<e;i++)for(s=0;s<e;s++){for(var r=0,a=n.isDark(i,s),o=-1;o<=1;o++)if(!(i+o<0||e<=i+o))for(var l=-1;l<=1;l++)s+l<0||e<=s+l||o===0&&l===0||a===n.isDark(i+o,s+l)&&r++;r>5&&(t+=3+r-5)}for(i=0;i<e-1;i++)for(s=0;s<e-1;s++){var c=0;n.isDark(i,s)&&c++,n.isDark(i+1,s)&&c++,n.isDark(i,s+1)&&c++,n.isDark(i+1,s+1)&&c++,(c===0||c===4)&&(t+=3)}for(i=0;i<e;i++)for(s=0;s<e-6;s++)n.isDark(i,s)&&!n.isDark(i,s+1)&&n.isDark(i,s+2)&&n.isDark(i,s+3)&&n.isDark(i,s+4)&&!n.isDark(i,s+5)&&n.isDark(i,s+6)&&(t+=40);for(s=0;s<e;s++)for(i=0;i<e-6;i++)n.isDark(i,s)&&!n.isDark(i+1,s)&&n.isDark(i+2,s)&&n.isDark(i+3,s)&&n.isDark(i+4,s)&&!n.isDark(i+5,s)&&n.isDark(i+6,s)&&(t+=40);var u=0;for(s=0;s<e;s++)for(i=0;i<e;i++)n.isDark(i,s)&&u++;var d=Math.abs(100*u/e/e-50)/5;return t+=d*10,t}};Wp.exports=rn});var Yp=Ai((dE,qp)=>{qp.exports={L:1,M:0,Q:3,H:2}});var $p=Ai((fE,jp)=>{var ll=Yp();function Ci(n,e){this.totalCount=n,this.dataCount=e}Ci.RS_BLOCK_TABLE=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]];Ci.getRSBlocks=function(n,e){var t=Ci.getRsBlockTable(n,e);if(t===void 0)throw new Error("bad rs block @ typeNumber:"+n+"/errorCorrectLevel:"+e);for(var i=t.length/3,s=[],r=0;r<i;r++)for(var a=t[r*3+0],o=t[r*3+1],l=t[r*3+2],c=0;c<a;c++)s.push(new Ci(o,l));return s};Ci.getRsBlockTable=function(n,e){switch(e){case ll.L:return Ci.RS_BLOCK_TABLE[(n-1)*4+0];case ll.M:return Ci.RS_BLOCK_TABLE[(n-1)*4+1];case ll.Q:return Ci.RS_BLOCK_TABLE[(n-1)*4+2];case ll.H:return Ci.RS_BLOCK_TABLE[(n-1)*4+3];default:return}};jp.exports=Ci});var Kp=Ai((pE,Jp)=>{function Zp(){this.buffer=[],this.length=0}Zp.prototype={get:function(n){var e=Math.floor(n/8);return(this.buffer[e]>>>7-n%8&1)==1},put:function(n,e){for(var t=0;t<e;t++)this.putBit((n>>>e-t-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(n){var e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),n&&(this.buffer[e]|=128>>>this.length%8),this.length++}};Jp.exports=Zp});var nm=Ai((mE,tm)=>{var E_=Bp(),ds=Xp(),T_=th(),Qp=$p(),em=Kp();function Ri(n,e){this.typeNumber=n,this.errorCorrectLevel=e,this.modules=null,this.moduleCount=0,this.dataCache=null,this.dataList=[]}Ri.prototype={addData:function(n){var e=new E_(n);this.dataList.push(e),this.dataCache=null},isDark:function(n,e){if(n<0||this.moduleCount<=n||e<0||this.moduleCount<=e)throw new Error(n+","+e);return this.modules[n][e]},getModuleCount:function(){return this.moduleCount},make:function(){if(this.typeNumber<1){var n=1;for(n=1;n<40;n++){for(var e=Qp.getRSBlocks(n,this.errorCorrectLevel),t=new em,i=0,s=0;s<e.length;s++)i+=e[s].dataCount;for(var r=0;r<this.dataList.length;r++){var a=this.dataList[r];t.put(a.mode,4),t.put(a.getLength(),ds.getLengthInBits(a.mode,n)),a.write(t)}if(t.getLengthInBits()<=i*8)break}this.typeNumber=n}this.makeImpl(!1,this.getBestMaskPattern())},makeImpl:function(n,e){this.moduleCount=this.typeNumber*4+17,this.modules=new Array(this.moduleCount);for(var t=0;t<this.moduleCount;t++){this.modules[t]=new Array(this.moduleCount);for(var i=0;i<this.moduleCount;i++)this.modules[t][i]=null}this.setupPositionProbePattern(0,0),this.setupPositionProbePattern(this.moduleCount-7,0),this.setupPositionProbePattern(0,this.moduleCount-7),this.setupPositionAdjustPattern(),this.setupTimingPattern(),this.setupTypeInfo(n,e),this.typeNumber>=7&&this.setupTypeNumber(n),this.dataCache===null&&(this.dataCache=Ri.createData(this.typeNumber,this.errorCorrectLevel,this.dataList)),this.mapData(this.dataCache,e)},setupPositionProbePattern:function(n,e){for(var t=-1;t<=7;t++)if(!(n+t<=-1||this.moduleCount<=n+t))for(var i=-1;i<=7;i++)e+i<=-1||this.moduleCount<=e+i||(0<=t&&t<=6&&(i===0||i===6)||0<=i&&i<=6&&(t===0||t===6)||2<=t&&t<=4&&2<=i&&i<=4?this.modules[n+t][e+i]=!0:this.modules[n+t][e+i]=!1)},getBestMaskPattern:function(){for(var n=0,e=0,t=0;t<8;t++){this.makeImpl(!0,t);var i=ds.getLostPoint(this);(t===0||n>i)&&(n=i,e=t)}return e},createMovieClip:function(n,e,t){var i=n.createEmptyMovieClip(e,t),s=1;this.make();for(var r=0;r<this.modules.length;r++)for(var a=r*s,o=0;o<this.modules[r].length;o++){var l=o*s,c=this.modules[r][o];c&&(i.beginFill(0,100),i.moveTo(l,a),i.lineTo(l+s,a),i.lineTo(l+s,a+s),i.lineTo(l,a+s),i.endFill())}return i},setupTimingPattern:function(){for(var n=8;n<this.moduleCount-8;n++)this.modules[n][6]===null&&(this.modules[n][6]=n%2===0);for(var e=8;e<this.moduleCount-8;e++)this.modules[6][e]===null&&(this.modules[6][e]=e%2===0)},setupPositionAdjustPattern:function(){for(var n=ds.getPatternPosition(this.typeNumber),e=0;e<n.length;e++)for(var t=0;t<n.length;t++){var i=n[e],s=n[t];if(this.modules[i][s]===null)for(var r=-2;r<=2;r++)for(var a=-2;a<=2;a++)Math.abs(r)===2||Math.abs(a)===2||r===0&&a===0?this.modules[i+r][s+a]=!0:this.modules[i+r][s+a]=!1}},setupTypeNumber:function(n){for(var e=ds.getBCHTypeNumber(this.typeNumber),t,i=0;i<18;i++)t=!n&&(e>>i&1)===1,this.modules[Math.floor(i/3)][i%3+this.moduleCount-8-3]=t;for(var s=0;s<18;s++)t=!n&&(e>>s&1)===1,this.modules[s%3+this.moduleCount-8-3][Math.floor(s/3)]=t},setupTypeInfo:function(n,e){for(var t=this.errorCorrectLevel<<3|e,i=ds.getBCHTypeInfo(t),s,r=0;r<15;r++)s=!n&&(i>>r&1)===1,r<6?this.modules[r][8]=s:r<8?this.modules[r+1][8]=s:this.modules[this.moduleCount-15+r][8]=s;for(var a=0;a<15;a++)s=!n&&(i>>a&1)===1,a<8?this.modules[8][this.moduleCount-a-1]=s:a<9?this.modules[8][15-a-1+1]=s:this.modules[8][15-a-1]=s;this.modules[this.moduleCount-8][8]=!n},mapData:function(n,e){for(var t=-1,i=this.moduleCount-1,s=7,r=0,a=this.moduleCount-1;a>0;a-=2)for(a===6&&a--;;){for(var o=0;o<2;o++)if(this.modules[i][a-o]===null){var l=!1;r<n.length&&(l=(n[r]>>>s&1)===1);var c=ds.getMask(e,i,a-o);c&&(l=!l),this.modules[i][a-o]=l,s--,s===-1&&(r++,s=7)}if(i+=t,i<0||this.moduleCount<=i){i-=t,t=-t;break}}}};Ri.PAD0=236;Ri.PAD1=17;Ri.createData=function(n,e,t){for(var i=Qp.getRSBlocks(n,e),s=new em,r=0;r<t.length;r++){var a=t[r];s.put(a.mode,4),s.put(a.getLength(),ds.getLengthInBits(a.mode,n)),a.write(s)}for(var o=0,l=0;l<i.length;l++)o+=i[l].dataCount;if(s.getLengthInBits()>o*8)throw new Error("code length overflow. ("+s.getLengthInBits()+">"+o*8+")");for(s.getLengthInBits()+4<=o*8&&s.put(0,4);s.getLengthInBits()%8!==0;)s.putBit(!1);for(;!(s.getLengthInBits()>=o*8||(s.put(Ri.PAD0,8),s.getLengthInBits()>=o*8));)s.put(Ri.PAD1,8);return Ri.createBytes(s,i)};Ri.createBytes=function(n,e){for(var t=0,i=0,s=0,r=new Array(e.length),a=new Array(e.length),o=0;o<e.length;o++){var l=e[o].dataCount,c=e[o].totalCount-l;i=Math.max(i,l),s=Math.max(s,c),r[o]=new Array(l);for(var u=0;u<r[o].length;u++)r[o][u]=255&n.buffer[u+t];t+=l;var d=ds.getErrorCorrectPolynomial(c),f=new T_(r[o],d.getLength()-1),p=f.mod(d);a[o]=new Array(d.getLength()-1);for(var g=0;g<a[o].length;g++){var x=g+p.getLength()-a[o].length;a[o][g]=x>=0?p.get(x):0}}for(var h=0,m=0;m<e.length;m++)h+=e[m].totalCount;for(var y=new Array(h),A=0,v=0;v<i;v++)for(var M=0;M<e.length;M++)v<r[M].length&&(y[A++]=r[M][v]);for(var w=0;w<s;w++)for(var _=0;_<e.length;_++)w<a[_].length&&(y[A++]=a[_][w]);return y};tm.exports=Ri});import{iniciarActualizacion as bA,iniciarConexion as SA}from"./js/taller-local.js";var e_=new Intl.NumberFormat("es-ES",{maximumFractionDigits:6,useGrouping:!1}),le=n=>Number.isFinite(n)?e_.format(n):"sin valor";function We(n,e){let t=new Error(e);throw t.campos=n.split(" "),t}var Qf={0:[1303,135,-29,1167,1520],1:[1303,225,0,1114,1493],2:[1303,150,0,1098,1520],3:[1303,156,-29,1139,1520],4:[1303,100,0,1188,1493],5:[1303,158,-29,1124,1493],6:[1303,143,-29,1174,1520],7:[1303,168,0,1128,1493],8:[1303,139,-29,1163,1520],9:[1303,129,-29,1159,1520]," ":[651],"-":[739,100,479,639,643],".":[651,219,0,430,254],A:[1401,16,0,1384,1493],B:[1405,201,0,1260,1493],C:[1430,115,-29,1319,1520],D:[1577,201,0,1456,1493],E:[1294,201,0,1163,1493],F:[1178,201,0,1059,1493],G:[1587,115,-29,1419,1520],H:[1540,201,0,1339,1493],I:[604,201,0,403,1493],J:[604,-106,-410,403,1493],K:[1343,201,0,1386,1493],L:[1141,201,0,1130,1493],M:[1767,201,0,1567,1493],N:[1532,201,0,1331,1493],O:[1612,115,-29,1497,1520],P:[1235,201,0,1165,1493],Q:[1612,115,-264,1497,1520],R:[1423,201,0,1364,1493],S:[1300,135,-29,1186,1520],T:[1251,-6,0,1257,1493],U:[1499,178,-29,1321,1493],V:[1401,16,0,1384,1493],W:[2025,68,0,1958,1493],X:[1403,61,0,1339,1493],Y:[1251,-4,0,1255,1493],Z:[1403,92,0,1311,1493],a:[1255,123,-29,1069,1147],b:[1300,186,-29,1188,1556],c:[1126,113,-29,999,1147],d:[1300,113,-29,1114,1556],e:[1260,113,-29,1151,1147],f:[721,47,0,760,1556],g:[1300,113,-426,1114,1147],h:[1298,186,0,1124,1556],i:[569,193,0,377,1556],j:[569,-37,-426,377,1556],k:[1186,186,0,1180,1556],l:[569,193,0,377,1556],m:[1995,186,0,1821,1147],n:[1298,186,0,1124,1147],o:[1253,113,-29,1141,1147],p:[1300,186,-426,1188,1147],q:[1300,113,-426,1114,1147],r:[842,186,0,842,1147],s:[1067,111,-29,967,1147],t:[803,55,0,754,1438],u:[1298,174,-29,1112,1147],v:[1212,61,0,1151,1120],w:[1675,86,0,1589,1120],x:[1212,59,0,1145,1120],y:[1212,61,-426,1151,1120],z:[1075,88,0,987,1120],\u00C1:[1401,16,0,1384,1899],\u00C9:[1294,201,0,1163,1899],\u00CD:[604,162,0,543,1899],\u00D1:[1532,201,0,1331,1886],\u00D3:[1612,115,-29,1497,1899],\u00DA:[1499,178,-29,1321,1899],\u00DC:[1499,178,-29,1321,1870],\u00E1:[1255,123,-29,1069,1638],\u00E9:[1260,113,-29,1151,1638],\u00ED:[569,144,0,623,1638],\u00F1:[1298,186,0,1124,1591],\u00F3:[1253,113,-29,1141,1638],\u00FA:[1298,174,-29,1112,1638],\u00FC:[1298,174,-29,1112,1552]};function Yo(n,e){let t=0,i=1/0,s=1/0,r=-1/0,a=-1/0;for(let l of n){let[c,u,d,f,p]=Qf[l]||[0];u!==void 0&&(i=Math.min(i,t+u),s=Math.min(s,d),r=Math.max(r,t+f),a=Math.max(a,p)),t+=c}if(i===1/0)return{w:0,l:0,cx:0,cy:0};let o=e/2048;return{w:(r-i)*o,l:(a-s)*o,cx:(i+r)/2*o,cy:(s+a)/2*o}}var t_={0:[612612.08,651.5,-69.96,1560.96],1:[476928],2:[565043.66],3:[580890.65],4:[518899.36,519,-40.96,1533.96],5:[604592.6],6:[613279.71,676,-69.96,1560.96],7:[440757],8:[669727.72,651.5,-69.96,1560.96],9:[611979.62,627,-69.96,1560.96]," ":[0],"-":[88396],".":[53594],A:[574815.91,700.5,-40.96,1533.96],B:[751562.82,712,-40.96,1533.96],C:[574210.24],D:[739112.42,823,-40.96,1533.96],E:[677796],F:[513746],G:[757369.9],H:[727952],I:[301586],J:[414058.35],K:[688893.5],L:[425176],M:[977835],N:[860252],O:[718007.49,806,-69.96,1560.96],P:[557586.63,677.5,-40.96,1533.96],Q:[780162.5,806,-304.96,1560.96],R:[692416.95,677.5,-40.96,1533.96],S:[647860.18],T:[483279],U:[675089.44],V:[596971],W:[10611835e-1],X:[618713],Y:[462700],Z:[682092],a:[476056.95,596,-69.96,1187.96],b:[598723.95,684,-69.96,1596.96],c:[383705.32],d:[596594.75,616.5,-69.96,1596.96],e:[475138.39,639,-69.96,1187.96],f:[394336.59],g:[637494.93,616.5,-466.96,1187.96],h:[571921.21],i:[248952],j:[347266.97],k:[552545],l:[286304],m:[771490.53],n:[491261.21],o:[473197.45,626.5,-69.96,1187.96],p:[596873.95,684,-466.96,1187.96],q:[594754.75,616.5,-466.96,1187.96],r:[287681.98],s:[453836.82],t:[383888.52],u:[490559.21],v:[421400],w:[732337],x:[456615.5],y:[512590.77],z:[446145],\u00C1:[619431.91,700.5,-40.96,1533.96],\u00C9:[722412],\u00CD:[346202],\u00D1:[953265.21],\u00D3:[762623.49,806,-69.96,1560.96],\u00DA:[719705.44],\u00DC:[757507.44],\u00E1:[542232.95,596,-69.96,1187.96],\u00E9:[541314.39,639,-69.96,1187.96],\u00ED:[272256],\u00F1:[602879.68],\u00F3:[539373.45,626.5,-69.96,1187.96],\u00FA:[556735.21],\u00FC:[572571.21]};function Sa(n,e){let t=e/2048,i=[],s=0,r=0;for(let a of n){let[o,l,c,u]=t_[a]||[0];r+=o*t*t,l!==void 0&&i.push({x:(s+l)*t,y:(c+u)/2*t,w:e/10,l:(u-c)*t}),s+=Qf[a]?.[0]??0}return{tiras:i,area:r}}var Hs=8,Zn=45,Ma="En una pared, m\xE1s de "+Zn+"\xB0 desde la vertical dejar\xEDa el borde de arriba en el aire y el pl\xE1stico se descolgar\xEDa al imprimir.",tp=n=>Math.abs(n.reduce((e,[t,i],s)=>{let[r,a]=n[(s+1)%n.length];return e+(t*a-r*i)/2},0)),_r=n=>n.reduce((e,t)=>e+tp(t),0);function yr(n,e,t,i,s,r=1e-9){let a=s*Math.PI/180,o=Math.cos(a),l=Math.sin(a),c=t+i,u=Math.floor((n*Math.abs(o)+e*Math.abs(l)+i)/c+r),d=.5*Math.min(t,n,e)**2,f=[],p=(g,x,h)=>g.flatMap((m,y)=>{let A=g[(y+1)%g.length],v=h*(m[0]*o-m[1]*l-x),M=h*(A[0]*o-A[1]*l-x),w=v/(v-M);return[...v>=0?[m]:[],...v*M<0?[[m[0]+(A[0]-m[0])*w,m[1]+(A[1]-m[1])*w]]:[]]});for(let g=0;g<u;g++){let x=(g-(u-1)/2)*c,h=[[-n/2,-e/2],[n/2,-e/2],[n/2,e/2],[-n/2,e/2]];h=p(h,x-t/2,1),h=h.length?p(h,x+t/2,-1):h,h=h.filter((m,y)=>{let A=h[(y+1)%h.length];return Math.hypot(m[0]-A[0],m[1]-A[1])>1e-4}),h.length>2&&tp(h)>=d&&f.push(h)}return f}function n_(n,e,t,i){let s=e.wall,r=e.gap;if(n==="termica"){let c=Math.max(e.boardW,e.sensorL)+18+2*s,u=e.fasten==="A presi\xF3n"?s+r+2.4:s+e.pilotD+3.8;return{w:e.sensorW+13,l:c-2*u}}if(e.closure!=="Tornillos")return{w:t-2*(s+r+2.2),l:i-2*(s+r+2.2)};let a=Number(e.screw.slice(1)),o=e.insert==="Inserto t\xE9rmico"?e.insertD:a*.82,l=Math.max(o/2+1.5,3);return{w:t-2*(s+1),l:i-2*(s+2*l+.6)}}function i_(n,e){let t=Yo(n,1);return t.w?Math.floor(Math.min(Math.max(e.w,e.l)/t.w,Math.min(e.w,e.l)/t.l)*10+1e-6)/10:0}function s_(n,e,t,i){let s=i_(n,t);s<Hs&&We(i,"\xAB"+n+"\xBB no cabe calado en la tapa: la letra m\xE1s peque\xF1a que se imprime bien es de "+Hs+" mm. Usa menos letras o agranda la caja."),e>s+1e-9&&We(i,"\xAB"+n+"\xBB de "+le(e)+" mm no cabe calado en la tapa. El tama\xF1o m\xE1ximo es "+le(s)+" mm.")}var r_=n=>n.grille==="Texto"||n.vent==="Texto";function Aa(n,e,t,i){r_(e)&&s_(e.vent_text,e.ventSize,n_(n,e,t,i),"vent_text ventSize")}function np(n,e){if(n==="termica"){let t=e.opening,i=e.sensorL-3,s=Math.max(1,Math.floor(e.sensorW/(t+2.4))),r=Math.max(1,Math.floor(i/(t+2.4)));return{tapa:e.grille==="Ranuras"?_r(ep(n,e)):e.grille==="Texto"?Sa(e.vent_text,e.ventSize).area:s*r*t*t*(e.grille==="Agujeros"?Math.PI/4:Math.sqrt(3)/2),paredes:_r(yr(14,5,2,2,e.wallA,0))+_r(yr(14,6,2,2,e.wallA,0))}}return{tapa:e.vent==="Texto"?Sa(e.vent_text,e.ventSize).area:e.vent==="Ranuras"?_r(ep(n,e,e.width)):0}}var ep=(n,e,t)=>n==="termica"?yr(e.sensorW,e.sensorL-3,e.opening,2,e.ventA,e.ventA?1e-9:0):yr(10,t*.3,2,2,e.ventA);var at=(n,e,t,i,s,r,a=.1)=>({id:n,label:e,value:t,min:i,max:s,step:a,help:r}),Ea=(n,e,t)=>({id:n,label:e,value:t[0],choices:t}),a_=at("wall","Espesor de pared",2,1.6,3.2,"Tambi\xE9n define el espesor de las tapas."),ip=at("gap","Holgura por lado",.3,.1,.7,"Comprueba el ajuste con una probeta del mismo material.",.05),sp=[{id:"termica",name:"Caja ESP32 + DHT22",level:4,goal:"Separar el sensor del calor del ESP32 y medir el efecto de una c\xE1mara de aire.",params:[{...at("boxH","Altura de la caja",24,24,100,"Se ajusta sola a la placa. Si pones m\xE1s, los apoyos, las pesta\xF1as y la ventana USB suben en proporci\xF3n."),nueva:!0},at("boardL","Largo de la placa ESP32",52,40,65,"DevKit de 30 pines. Mide el cuerpo, sin el cable."),at("boardW","Ancho de la placa ESP32",28,20,36,"Comprueba el apoyo en los bordes y el espacio para los pines."),at("boardH","Altura sobre el apoyo de la placa",10,5,19,"Incluye el componente m\xE1s alto."),at("stand","Altura de apoyo sobre el fondo",6,3,12,"Deja espacio bajo la placa para sus soldaduras."),{...Ea("hold","Sujeci\xF3n de la placa",["Bridas","Pesta\xF1as"]),nueva:!0},{...at("boardT","Grosor de la placa",1.6,.8,2.4,"Mide solo la placa, sin componentes."),nueva:!0},{...at("tabW","Ancho de cada pesta\xF1a",4,3,8,"Hay dos, en las esquinas del extremo contrario al USB. No deben tocar el m\xF3dulo de la antena."),nueva:!0},{...at("tabT","Grosor de la pesta\xF1a",1,.8,2,"M\xE1s grosor sujeta m\xE1s y cuesta m\xE1s doblarla."),nueva:!0},{...at("tabHook","Cu\xE1nto pisa el gancho",.6,.3,1,"Lo que entra sobre el borde de la placa.",.05),nueva:!0},at("sensorL","Largo del cuerpo del sensor",25.3,18,42,"Excluye los terminales. Mide tambi\xE9n el m\xF3dulo si lo usas."),at("sensorW","Ancho del sensor",15.4,11,25,"El sensor descansa en una cuna abierta hacia el paso de cable."),at("sensorH","Altura del sensor",7.8,5,16,"Mide sobre el plano de apoyo."),a_,ip,at("air","C\xE1mara de aire",3,1.5,8,"Distancia entre caras interiores de los dos tabiques."),at("pass","Ancho del paso inferior de hilos",5,3,10,"Paso entre compartimentos. Mant\xE9n la secci\xF3n que requieren los hilos."),at("usbW","Ancho de ventana USB-C",12,8,18,"Mide el cuerpo del enchufe que debe atravesar la pared."),at("usbH","Alto de ventana USB-C",6,4,10,"Incluye la holgura de inserci\xF3n."),at("usbZ","Centro USB sobre el apoyo",3,1,7,"Distancia vertical entre el asiento de la placa y el eje del conector."),at("usbY","Descentrado lateral del USB",0,-4,4,"Cero centra el conector en el ancho de la placa."),Ea("gland","Paso exterior adicional",["Cerrado","Pasacables"]),at("glandD","Di\xE1metro de montaje del pasacables",8,5,12,"Usa la ficha de tu pasacables."),Ea("grille","Rejilla del sensor",["Ranuras","Hex\xE1gonos","Agujeros","Texto"]),at("opening","Abertura libre de rejilla",3,1.5,5,"Ancho de ranura, di\xE1metro o distancia entre caras del hex\xE1gono."),{...at("ventA","\xC1ngulo de las ranuras de la tapa (\xB0)",0,-90,90,"La tapa se imprime tumbada y admite cualquier \xE1ngulo.",.5),nueva:!0},{id:"vent_text",label:"Texto calado",value:"AIRE",help:"De 1 a 12 letras o cifras. El aire pasa por ellas. En pantalla se ve al rev\xE9s porque la tapa se imprime boca abajo.",nueva:!0},{...at("ventSize","Tama\xF1o del texto calado",10,8,100,"Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},{...at("wallA","\xC1ngulo de las ranuras de las paredes (\xB0)",0,-Zn,Zn,"Desde la vertical. Con m\xE1s de "+Zn+"\xB0 el pl\xE1stico se descolgar\xEDa al imprimir.",.5),motivo:Ma,nueva:!0},Ea("fasten","Cierre de la tapa superior",["M3 con insertos","A presi\xF3n"]),at("pilotD","Taladro para inserto M3",4,3.5,5,"Adapta di\xE1metro y profundidad al inserto real."),at("pilotL","Profundidad de alojamiento",6,4,10,"Incluye la reserva de profundidad indicada por el fabricante."),Ea("mount","Fijaci\xF3n mural",["Orejetas","Sin orejetas"]),{id:"mark",label:"Texto grabado opcional",value:"",help:"Hasta 12 letras o cifras. Deja en blanco para omitirlo."}]},{id:"garita",name:"Garita de platos para DHT22",level:4,goal:"Estudiar c\xF3mo el sol, la ventilaci\xF3n y la separaci\xF3n entre platos afectan a la lectura.",params:[at("dia","Di\xE1metro exterior de los platos",72,64,100,"Incluye el alero. El techo cubre la c\xE1mara por arriba."),at("count","Platos intermedios",4,2,7,"Se generan las piezas de la base al techo.",1),at("spacing","Paso vertical entre platos",10,8,18,"Distancia entre planos hom\xF3logos consecutivos del conjunto montado."),at("skirt","Desnivel del alero",5,3,8,"Una pendiente descendente protege la abertura lateral."),at("thick","Espesor axial de cada plato",1.8,1.4,2.8,"Espesor medido en vertical."),at("rod","Di\xE1metro de paso para tres varillas",3.5,3.2,4.2,"Paso libre para el montaje con tres varillas M3.")]},{id:"carril",name:"Soporte con clip para carril DIN",level:4,goal:"Ajustar la retenci\xF3n de un clip a las alas de un perfil TH 35 y ensayar su repetibilidad.",params:[at("rail","Ancho real entre alas",35,34.5,35.5,"Mide el perfil TH 35 de la pr\xE1ctica."),at("lip","Espesor real del ala",1,.7,1.6,"Mide la chapa en el borde de enganche."),ip,at("arm","Longitud libre hasta el asiento",9,7,14,"Longitud entre el dorso y la superficie de apoyo del ala."),at("spring","Espesor de la patilla",1.8,1.2,2.8,"Ensaya el material y la orientaci\xF3n que vas a utilizar."),at("catch","Solape del diente",1.2,.6,1.8,"Penetraci\xF3n respecto al borde nominal del ala."),at("width","Ancho axial del clip",18,12,32,"En la placa de impresi\xF3n corresponde a la altura Z.")]}];function zi(n){let e=n.wall,t=n.gap,i=e+n.boardL+8,s=i+2*e+n.air,r=s+n.sensorW+15+e,a=Math.max(n.boardW+18,n.sensorL+18)+2*e,o=Math.max(e+n.stand+n.boardH+2*e+6,e+n.sensorH+8,24),l=Math.max(o,n.boxH);return{W:r,D:a,H:l,H0:o,stand:n.stand*l/o,divide:i,chamberEnd:s,boardX:e+t,boardY:(a-n.boardW)/2,sensorX:s+7,sensorY:(a-n.sensorL)/2}}function rp(n){let{boardX:e,boardY:t,stand:i}=zi(n),s=n.wall,r=n.gap+n.tabHook,a=e+n.boardL+n.gap,o=s+i+n.boardT+.1+n.tabHook,l=o+.4+2*r,c=a+n.tabT,u=o-s;return{ys:[t+.5,t+n.boardW-.5-n.tabW],bend:150*n.tabT*n.tabHook/u**2,profile:[[a,s],[a,o-r],[a-r,o],[a-r,o+.4],[a,l],[c,l],[c,s+.8],[c+.8,s]]}}var o_={PLA:1.5,PETG:2.5,"ABS/ASA":2};function Fu(n,e){if(n.hold!=="Pesta\xF1as")return"";let{bend:t}=rp(n),i=o_[e];return i?t>i?"Las pesta\xF1as se doblan un "+le(t)+" % al encajar la placa. En "+e+" conviene no pasar del "+le(i)+" %: sube los apoyos o reduce el grosor o el gancho.":"":"En TPU las pesta\xF1as ceden demasiado y no sujetan la placa. Usa bridas u otro material."}function ap(n,e){if(n==="termica"){(typeof e.mark!="string"||!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{0,12}$/.test(e.mark))&&We("mark","La marca admite hasta 12 letras, cifras, espacios o guiones. Longitud introducida: "+(e.mark?.length??0)+".");let t=zi(e).stand+e.usbZ-e.usbH/2;if(t<.8&&We("stand usbZ usbH","Bajo la ventana USB quedan "+le(t)+" mm. Deben quedar al menos 0,8 mm."),e.hold==="Pesta\xF1as"){let{bend:i}=rp(e);i>4&&We("tabT tabHook stand boardT","Las pesta\xF1as se doblar\xEDan un "+le(i)+" % y se partir\xEDan. El m\xE1ximo es 4 %: sube los apoyos o reduce el grosor o el gancho.")}Aa(n,e)}n==="garita"&&e.spacing<=e.thick+e.skirt+.8&&We("spacing thick skirt","Para dejar ventilaci\xF3n, el paso de "+le(e.spacing)+" mm debe superar "+le(e.thick+e.skirt+.8)+" mm (espesor + desnivel + 0,8 mm).")}var pt=(n,e,t,i,s,r=.1,a="")=>({id:n,label:e,value:t,min:i,max:s,step:r,help:a}),os=(n,e,t,i)=>({id:n,label:e,value:t,choices:i}),jo=pt("width","Ancho",40,20,120),$o=pt("length","Longitud",60,30,160),Zo=pt("height","Altura",30,16,80),Vs=pt("wall","Espesor de pared",2,1.2,4),Ta=pt("gap","Holgura por lado",.25,.1,.8,.05),op=[os("closure","Cierre","Labio",["Labio","Pesta\xF1as","Tornillos"]),os("screw","Tornillo","M3",["M2","M2.5","M3"]),os("insert","Alojamiento","Piloto pl\xE1stico",["Piloto pl\xE1stico","Inserto t\xE9rmico"]),pt("insertD","Taladro para inserto seg\xFAn ficha",4.1,2,6),pt("insertL","Profundidad para inserto",5,2,9),os("vent","Ventilaci\xF3n","Ranuras",["Ranuras","Texto","Cerrada"]),{...pt("ventA","\xC1ngulo de las ranuras (\xB0)",0,-90,90,.5,"La tapa se imprime tumbada y admite cualquier \xE1ngulo."),nueva:!0},{id:"vent_text",label:"Texto calado",value:"AIRE",help:"De 1 a 12 letras o cifras. El aire pasa por ellas. En pantalla se ve al rev\xE9s porque la tapa se imprime boca abajo.",nueva:!0},{...pt("ventSize","Tama\xF1o del texto calado",10,8,100,.1,"Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},os("mount","Montaje exterior","Sin orejetas",["Sin orejetas","Orejetas","Bocallaves"])];function as(n,e,t,i,s){return{id:n,name:e,level:t,goal:i,params:s}}var lp=[as("escuadra","Soporte en L con nervio",2,"Distribuir la carga con un nervio y ajustar la fijaci\xF3n mediante colisos.",[$o,jo,Zo,Vs,pt("slot","Ancho del coliso",4,2,6)]),as("abrazadera","Abrazadera para tubo",2,"Relacionar di\xE1metro, abertura y flexibilidad de la abrazadera.",[pt("tube","Di\xE1metro del tubo",18,6,50),pt("width","Ancho axial",10,4,25),Vs,Ta]),as("organizador","Organizador",2,"Distribuir el espacio \xFAtil descontando paredes y divisores.",[$o,jo,Zo,Vs,pt("cols","Columnas",3,1,6,1),pt("rows","Filas",2,1,5,1)]),as("corredera","Caja con tapa deslizante",2,"Ajustar las gu\xEDas y la holgura de una tapa.",[$o,jo,Zo,Vs,Ta]),as("caja","Caja con tapa configurable",3,"Comparar cierre por labio, presi\xF3n o tornillos y escoger el montaje.",[$o,jo,Zo,Vs,Ta,...op,os("pcb","Postes de PCB","Sin postes",["Sin postes","Cuatro postes"]),pt("pitchX","Paso entre postes X",30,6,130),pt("pitchY","Paso entre postes Y",20,6,90),pt("stand","Altura del poste",5,2,12),pt("pilot","Taladro piloto PCB",2,1,3),pt("window","Ventana lateral \xB7 ancho (0 = cerrada)",0,0,60),pt("windowH","Altura de ventana",5,2,25)]),as("carcasa","Carcasa de componentes",3,"Dimensionar la envolvente, los apoyos y el acceso a los conectores.",[Vs,Ta,pt("margin","Margen libre de montaje",8,3,25),pt("stand","Altura de los postes PCB",5,3,12),pt("pilot","Di\xE1metro piloto de los postes PCB",2,1,3),pt("headroom","Espacio libre sobre el componente",4,2,20),...op]),as("bisagra","Bisagra print-in-place",3,"Separar eje y casquillo para imprimir una articulaci\xF3n cautiva.",[pt("height","Longitud de la articulaci\xF3n",24,15,50),pt("leaf","Ancho de cada hoja",18,10,35),pt("pin","Di\xE1metro del eje",5,3,9),Vs,Ta]),as("engranaje","Engranajes rectos",3,"Relacionar m\xF3dulo, dientes, \xE1ngulo de presi\xF3n y distancia entre ejes.",[pt("module","M\xF3dulo (mm)",1.5,.8,3,.1),pt("teeth","Dientes del pi\xF1\xF3n",20,12,50,1),pt("mate","Dientes de la rueda",30,12,60,1),os("pressure","\xC1ngulo de presi\xF3n (\xB0)","20",["20","25"]),pt("lash","Juego tangencial total en el primitivo",.15,0,.45,.05),pt("height","Ancho de dentado",6,3,20),pt("shaft","Di\xE1metro del eje",5,2,12),os("key","Forma del alojamiento","Circular",["Circular","Eje en D","Chavetero"]),pt("keyW","Ancho del chavetero",2,1,4),pt("keyD","Profundidad de chavetero / plano D",1,.3,2)])];var mt=(n,e,t,i,s,r,a)=>({id:n,label:e,value:t,min:i,max:s,step:.1,alias:r,help:a}),Wu=(n,e,t,i,s,r,a)=>({id:n,label:e,value:t,min:i,max:s,step:1,alias:r,help:a}),Kn=(n,e,t,i)=>({id:n,label:e,value:t[0],choices:t,help:i}),vr=(n,e,t)=>[Kn(n,e,["Sin borde","Redondeo","Chafl\xE1n"]),mt(n+"R",e+" \xB7 tama\xF1o",1,.2,60,t)],cp=(n,e,t,i,s)=>({id:n,label:e,value:t,alias:i,help:s}),wa=(n,e="Altura",t="Distancia entre la cara inferior y la superior.")=>mt("height",e,n,.6,150,"Altura",t),Bu=vr("top","Borde superior","BordeSuperior"),Jo=vr("bottom","Borde inferior","BordeInferior"),zu=mt("length","Largo",80,5,250,"Largo","Medida en X."),up=mt("width","Ancho",50,5,250,"Ancho","Medida en Y."),ku=n=>[Kn("end","Fondo",["Pasante","Ciego"]),mt("depth","Profundidad",2,.2,250,"Profundidad",n)],Ca=[mt("x","Posici\xF3n X del centro",20,-250,250,"PosicionX"),mt("y","Posici\xF3n Y del centro",15,-250,250,"PosicionY")],Gu=mt("margin","Margen hasta el centro",8,.5,120,"Margen","Distancia de cada borde al centro."),Hu=[Wu("cols","Repetir en X",1,1,10,"Columnas"),mt("px","Paso X",15,.8,240,"PasoX","Distancia entre centros."),Wu("rows","Repetir en Y",1,1,10,"Filas"),mt("py","Paso Y",15,.8,240,"PasoY","Distancia entre centros.")],fn={},ls={height:1},Ra=n=>({o:[fn,fn,n],u:[1,0,0],v:[0,1,0]}),Da=(n,e,t,i)=>({o:[...n,fn],u:e,v:[0,0,1],rect:[fn,fn,t,ls],fondo:i}),hp=(n,e)=>({Frontal:Da([fn,fn],[1,0,0],{length:1},e),Trasera:Da([{length:1},{width:1}],[-1,0,0],{length:1},e),Izquierda:Da([fn,{width:1}],[0,-1,0],{width:1},n),Derecha:Da([{length:1},fn],[0,1,0],{width:1},n)}),l_=n=>{let e=a=>Math.round(a*1e15)/1e15,t=(270+60*n)*Math.PI/180,i=[e(Math.cos(t)),e(Math.sin(t))],s=[-i[1],i[0],0],r=1/Math.sqrt(3);return Da([0,1].map(a=>({flat:e(i[a]/2-s[a]*r/2)})),s,{flat:r},{flat:1})},ui={Placa:{Superior:{...Ra(ls),rect:[fn,fn,{length:1},{width:1}],fondo:ls},...hp({length:1},{width:1})},Cilindro:{Superior:{...Ra(ls),fondo:ls}},Hex\u00E1gono:{Superior:{...Ra(ls),fondo:ls},...Object.fromEntries([0,1,2,3,4,5].map(n=>["Lado "+(n+1),l_(n)]))},"Perfil en L":{"Ala horizontal":{...Ra({wall:1}),rect:[fn,fn,{length:1},{width:1,wall:-1}],fondo:{wall:1}},"Ala vertical":{o:[fn,{width:1,wall:-1},fn],u:[1,0,0],v:[0,0,1],rect:[fn,{wall:1},{length:1},ls],fondo:{wall:1}}},"Caja abierta":{Suelo:{...Ra({floor:1}),rect:[{wall:1},{wall:1},{length:1,wall:-1},{width:1,wall:-1}],fondo:{floor:1}},...hp({wall:1},{wall:1})}},Ia=Kn("face","Cara",[...new Set(Object.values(ui).flatMap(Object.keys))]),Pa=Kn("place","Colocaci\xF3n",["Centrado","Desde los bordes","En las esquinas","Desde el centro","En c\xEDrculo"]),sn={maxOperaciones:20,maxAgujeros:200,pared:.4,anguloPared:Zn,motivoAngulo:Ma,letraCalada:Hs,caras:ui,bases:{Placa:[zu,up,wa(5),...vr("corner","Esquinas","Esquinas"),...Bu,...Jo],Cilindro:[mt("outer","Di\xE1metro exterior",50,5,250,"DiametroExterior","Mide de borde a borde pasando por el centro."),wa(5),...Bu,...Jo],Hex\u00E1gono:[mt("flat","Entre caras",40,5,250,"EntreCaras","Distancia entre dos lados opuestos."),wa(10),...Bu,...Jo],"Perfil en L":[{...zu,value:60},mt("width","Ala horizontal",40,5,250,"Ancho","Desde la cara trasera hasta el borde delantero."),{...wa(40,"Ala vertical","Desde la cara inferior hasta arriba."),min:5},mt("wall","Espesor",4,.8,50,"Espesor"),...vr("inner","\xC1ngulo interior","AnguloInterior"),...vr("corner","Puntas de las alas","Esquinas")],"Caja abierta":[zu,up,{...wa(30),min:5},mt("wall","Espesor de las paredes",2,.8,50,"Espesor"),mt("floor","Espesor del suelo",2,.8,50,"Suelo"),...vr("corner","Esquinas","Esquinas"),...Jo]},operaciones:{Taladro:[Ia,mt("d","Di\xE1metro",5,.5,150,"Diametro"),...ku("Desde la cara."),Kn("seat","Boca",["Sin avellanar","Avellanado"],"El avellanado es c\xF3nico, a 90\xB0."),mt("sink","Di\xE1metro del avellanado",9,.6,150,"Avellanado"),Pa,...Ca,Gu,mt("pcd","Di\xE1metro del c\xEDrculo de centros",30,1,240,"CirculoCentros"),Wu("count","N\xFAmero de taladros",4,2,36,"Numero"),...Hu],Hueco:[Ia,mt("w","Medida en X",20,.5,240,"MedidaX"),mt("l","Medida en Y",10,.5,240,"MedidaY"),Kn("shape","Extremos",["Rectos","Redondeados"]),...ku("Desde la cara."),Pa,...Ca,Gu,...Hu],Rejilla:[Ia,mt("w","Medida en X",40,2,240,"MedidaX"),mt("l","Medida en Y",20,2,240,"MedidaY"),Kn("mesh","Dibujo",["Ranuras","Agujeros","Texto"]),Kn("dir","Sentido de las ranuras",["A lo largo de Y","A lo largo de X"]),mt("opening","Abertura",2.5,.4,20,"Abertura"),mt("bar","Separaci\xF3n entre aberturas",2,.4,20,"Separacion"),{...mt("ang","\xC1ngulo de las ranuras (\xB0)",0,-90,90,"Angulo","Desde la vertical de la cara."),step:.5,nueva:!0},{...cp("text","Texto calado","AIRE","Texto","De 1 a 12 letras, cifras, espacios o guiones. El aire pasa por ellas."),nueva:!0},{...mt("size","Tama\xF1o del texto calado",10,Hs,100,"Tamano","Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},Pa,...Ca],Saliente:[Ia,Kn("form","Forma",["Rectangular","Cil\xEDndrico"]),mt("w","Medida en X",20,.8,240,"MedidaX"),mt("l","Medida en Y",10,.8,240,"MedidaY"),mt("d","Di\xE1metro",8,.8,150,"Diametro"),mt("rise","Altura del saliente",5,.2,150,"AlturaSaliente"),Kn("bore","Interior",["Macizo","Con taladro"]),mt("bd","Di\xE1metro del taladro",3,.5,150,"DiametroInterior"),...ku("Desde lo alto del saliente."),Pa,...Ca,Gu,...Hu],Texto:[Ia,cp("text","Texto","Texto","Texto","De 1 a 12 letras, cifras, espacios o guiones."),mt("size","Tama\xF1o de letra",10,3,100,"Tamano"),Kn("mode","Acabado",["En relieve","Grabado"]),mt("carve","Altura o profundidad",.8,.2,20,"Relieve"),Pa,...Ca]}},el={Taladro:"Taladro",Hueco:"Hueco o ranura",Rejilla:"Rejilla",Saliente:"Saliente",Texto:"Texto"},Ke=(n,e)=>"op"+n+"_"+e,qu=(n,e)=>ui[n][e]?.v[2]===1,c_={rect:["Centrado","Desde los bordes","En las esquinas"],redonda:["Centrado","Desde el centro","En c\xEDrculo"]},Ei=n=>Object.keys(ui[n]);function Yu(n,e,t){let i=Object.hasOwn(ui[n],t)&&!ui[n][t].rect;return c_[i?"redonda":"rect"].filter(s=>!(s==="En c\xEDrculo"&&e!=="Taladro")&&!(s==="En las esquinas"&&(e==="Rejilla"||e==="Texto")))}function Xt(n){return Object.keys(n).map(e=>/^op([1-9]\d{0,3})_type$/.exec(e)?.[1]).filter(Boolean).map(Number).sort((e,t)=>e-t)}function Qn(n,e){let t={n:e,type:n[Ke(e,"type")]};for(let i of sn.operaciones[t.type]||[])t[i.id]=n[Ke(e,i.id)];return t}var kt=(n,e)=>(el[n[Ke(e,"type")]]||"Operaci\xF3n")+" "+e;function u_(n,e,t){if(n[Ke(e,"place")]==="Desde el centro")return"Desde el centro de la pieza.";let i=ui[n.base][n[Ke(e,"face")]];return t==="x"?"Desde el borde izquierdo"+(i?.v[2]===1?", mirando la cara de frente.":"."):i?.v[2]===1?"Desde la cara inferior de la pieza.":"Desde el borde delantero."}function br(n){Object.hasOwn(sn.bases,n?.base)||We("base","Elige una base: "+Object.keys(sn.bases).join(", ")+".");let e=[{...Kn("base","Base",Object.keys(sn.bases)),value:"Placa"},...sn.bases[n.base]];for(let t of Xt(n)){let i=n[Ke(t,"type")];Object.hasOwn(sn.operaciones,i)||We(Ke(t,"type"),"Operaci\xF3n desconocida: "+String(i).slice(0,40)+".");let s=kt(n,t);e.push({id:Ke(t,"type"),label:s+" \xB7 Tipo",value:i,choices:[i]});for(let r of sn.operaciones[i])e.push({...r,id:Ke(t,r.id),label:s+" \xB7 "+r.label,corto:r.label,n:t,...r.id==="face"?{choices:Ei(n.base),value:Ei(n.base)[0]}:{},...r.id==="place"?{choices:Yu(n.base,i,n[Ke(t,"face")]??Ei(n.base)[0])}:{},...r.id==="x"||r.id==="y"?{help:u_(n,t,r.id)}:{},...r.id==="ang"&&qu(n.base,n[Ke(t,"face")])?{min:-Zn,max:Zn,motivo:Ma}:{}})}return e}function Sr(n,e){let t=/^op(\d+)_(.+)$/.exec(e);if(!t)return!/^(corner|top|bottom|inner)R$/.test(e)||n[e.slice(0,-1)]!=="Sin borde";let i=Qn(n,+t[1]),s=t[2],r=i.place==="Centrado"||i.place.startsWith("Desde");if(s==="type")return!1;if(s==="face")return Ei(n.base).length>1;if(s==="end")return i.type!=="Saliente"||i.bore==="Con taladro";if(s==="depth")return i.end==="Ciego"&&Sr(n,Ke(i.n,"end"));if(s==="bd")return i.bore==="Con taladro";if(i.type==="Saliente"&&(s==="w"||s==="l"))return i.form==="Rectangular";if(i.type==="Saliente"&&s==="d")return i.form==="Cil\xEDndrico";if(s==="sink")return i.seat==="Avellanado";if(s==="x"||s==="y")return i.place.startsWith("Desde");if(s==="margin")return i.place==="En las esquinas";if(s==="pcd"||s==="count")return i.place==="En c\xEDrculo";if(s==="cols"||s==="rows")return r;if(s==="px")return r&&i.cols>1;if(s==="py")return r&&i.rows>1;if(i.type==="Rejilla"){if(["w","l","opening","bar"].includes(s))return i.mesh!=="Texto";if(s==="text"||s==="size")return i.mesh==="Texto";if(s==="dir")return i.mesh==="Ranuras"&&i.dir==="A lo largo de X";if(s==="ang")return i.mesh==="Ranuras"&&i.dir!=="A lo largo de X"}return!0}var h_=()=>Object.fromEntries([["base","Placa"],...sn.bases.Placa.map(n=>[n.id,n.value])]);function Mr(n){return Object.fromEntries(br(n).map(e=>[e.id,Object.hasOwn(n,e.id)?n[e.id]:e.value]))}function fp(n){return Object.fromEntries(br(n).filter(e=>e.id==="base"||e.id.endsWith("_type")||n[e.id]!==e.value).map(e=>[e.id,n[e.id]]))}var dp=["Placa","Cilindro","Hex\xE1gono"];function pp(n,e){let t={...n,base:e};(!dp.includes(e)||!dp.includes(n.base))&&delete t.height;for(let i of Xt(n))Ei(e).includes(n[Ke(i,"face")])||Object.assign(t,mp({...t,[Ke(i,"face")]:Ei(e)[0]},i)),Yu(e,n[Ke(i,"type")],t[Ke(i,"face")]).includes(n[Ke(i,"place")])||(t[Ke(i,"place")]="Centrado");return Xt(n).reduce((i,s)=>Qo(i,s)?ju(i,s):i,Mr(t))}function mp(n,e){if(n[Ke(e,"type")]!=="Rejilla"||!qu(n.base,n[Ke(e,"face")]))return n;let t=n[Ke(e,"dir")]==="A lo largo de X"?0:n[Ke(e,"ang")]??0;return{...n,[Ke(e,"dir")]:"A lo largo de Y",[Ke(e,"ang")]:Math.max(-Zn,Math.min(Zn,t))}}function gp(n,e,t){let i=mp({...n,[Ke(e,"face")]:t},e);return Yu(n.base,n[Ke(e,"type")],t).includes(n[Ke(e,"place")])||(i[Ke(e,"place")]="Centrado"),Qo(i,e)?ju(i,e):i}var Qo=(n,e)=>{try{return bp(n,e),!1}catch{return!0}},d_=Array.from({length:49},(n,e)=>[e%7+1,Math.floor(e/7)+1]).sort((n,e)=>Math.hypot(n[0]-4,n[1]-4)-Math.hypot(e[0]-4,e[1]-4));function ju(n,e){let t=n[Ke(e,"type")],i=Qn(n,e),s=Na(n,i),r=sn.operaciones[t],[a,o]=yp(s),l=2*Ko(n,i,a,o)*(s.rect?1:.7)-2,[c,u,d,f]=s.rect||[-l/2,-l/2,l/2,l/2],p=s.rect?"Desde los bordes":"Desde el centro",g=n;for(let x of[1,.7,.45,.3]){let h={...n,[Ke(e,"place")]:"Centrado"},m=l*x,y=(A,v)=>{let M=r.find(w=>w.id===A);M&&(h[Ke(e,A)]=Math.max(M.min,Math.min(h[Ke(e,A)],v<10?Math.floor(v*10)/10:Math.floor(v))))};for(let A of["cols","rows"])Ke(e,A)in h&&(h[Ke(e,A)]=1);if(y("d",m*.6),y("sink",m*.8),y("w",m*.8),y("l",m*.5),y("opening",m*.2),y("bar",m*.2),y("depth",s.fondo/2),y("carve",s.fondo/2),i.mesh==="Texto"&&y("size",Math.min(m*.6,h[Ke(e,"size")]*m*.9/Ti(h,Qn(h,e))[0].w)),t==="Saliente"&&y("bd",Math.min(h[Ke(e,"d")],h[Ke(e,"w")],h[Ke(e,"l")])/2),t==="Texto"&&y("size",Math.min(m*.6,h[Ke(e,"size")]*m*.9/Ti(h,Qn(h,e))[0].w)),g=x===1?h:g,!Qo(h,e))return h;h[Ke(e,"place")]=p;for(let[A,v]of d_)if(h[Ke(e,"x")]=Math.round((c+(d-c)*A/8)*10)/10,h[Ke(e,"y")]=Math.round((u+(f-u)*v/8)*10)/10,!Qo(h,e))return h}return g}var $u=n=>JSON.stringify(br(n).filter(e=>Sr(n,e.id)).map(e=>[e.id,e.choices,/(^base|_face)$/.test(e.id)?n[e.id]:0]));function xp(n,e){return Object.fromEntries(Object.entries(n).filter(([t])=>!t.startsWith("op"+e+"_")))}function _p(n,e,t=0){let i=Math.max(t,0,...Xt(n))+1,s=Mr({...n,[Ke(i,"type")]:e});return{values:ju(s,i),n:i}}var Vu=(n,e)=>Object.entries(e).reduce((t,[i,s])=>t+s*n[i],0);function Na(n,e){let{o:t,u:i,v:s,rect:r,fondo:a}=ui[n.base][e.face];return{o:t.map(o=>Vu(n,o)),u:i,v:s,n:[i[1]*s[2]-i[2]*s[1],i[2]*s[0]-i[0]*s[2],i[0]*s[1]-i[1]*s[0]],rect:r?.map(o=>Vu(n,o)),fondo:Vu(n,a)}}var f_=(n,e,t,i=0)=>[0,1,2].map(s=>n.o[s]+n.u[s]*e+n.v[s]*t+n.n[s]*i),yp=n=>n.rect?[(n.rect[0]+n.rect[2])/2,(n.rect[1]+n.rect[3])/2]:[0,0];function tl(n,e){let t=Na(n,e),[i,s]=yp(t);if(e.place==="En las esquinas"){let c=e.margin,[u,d,f,p]=t.rect;return[[u+c,d+c],[f-c,d+c],[f-c,p-c],[u+c,p-c]]}if(e.place==="En c\xEDrculo")return Array.from({length:e.count},(c,u)=>[e.pcd/2*Math.cos(2*Math.PI*u/e.count),e.pcd/2*Math.sin(2*Math.PI*u/e.count)]);let r=e.cols??1,a=e.rows??1,o=e.place==="Centrado",l=[];for(let c=0;c<a;c++)for(let u=0;u<r;u++)l.push([o?i+(u-(r-1)/2)*(e.px??0):e.x+u*(e.px??0),o?s+(c-(a-1)/2)*(e.py??0):e.y+c*(e.py??0)]);return l}function Zu(n){let e=r=>Math.floor((r+n.bar)/(n.opening+n.bar)+1e-9),t=n.opening+n.bar,i=[],s=(r,a)=>(r-(a-1)/2)*t;if(n.mesh==="Agujeros"){let r=e(n.w),a=e(n.l);for(let o=0;o<a;o++)for(let l=0;l<r;l++)i.push({x:s(l,r),y:s(o,a),r:n.opening/2})}else if(n.ang&&n.dir==="A lo largo de Y")for(let r of yr(n.w,n.l,n.opening,n.bar,n.ang))i.push({p:r});else if(n.dir==="A lo largo de Y"){let r=e(n.w);for(let a=0;a<r;a++)i.push({x:s(a,r),y:0,w:n.opening,l:n.l})}else{let r=e(n.l);for(let a=0;a<r;a++)i.push({x:0,y:s(a,r),w:n.w,l:n.opening})}return i}var Ws=n=>n.type==="Saliente"||n.type==="Texto"&&n.mode==="En relieve",Jn=(n,e)=>n[e]!==void 0&&n[e]!=="Sin borde"?n[e+"R"]:0;function Ko(n,e,t,i,s=!Ws(e)){let{base:r,face:a}=e.face===void 0?{}:{base:n.base,face:e.face},o=Jn(n,"top"),l=Jn(n,"bottom"),c=Jn(n,"corner"),u=Jn(n,"inner"),d=Na(n,e),f=e.type==="Texto"?e.carve:e.end==="Ciego"?e.depth-(e.type==="Saliente"?e.rise:0):1/0,p=s&&f>d.fondo-l?l:0,g=e.type==="Saliente"&&s?0:o,x=(y,A,v,M)=>Math.min(t-y,v-t,i-A,M-i),h=(y,A,v,M,w=!0,_=!0)=>{let b=x(y,A,v,M),P=Math.min(t-y,v-t);for(let[T,C]of[[w,i-A],[_,M-i]])T&&c&&(n.corner==="Chafl\xE1n"?b=Math.min(b,(P+C-c)/Math.SQRT2):P<c&&C<c&&(b=Math.min(b,c-Math.hypot(c-P,c-C))));return b};if(r==="Perfil en L")return a==="Ala horizontal"?h(0,0,n.length,n.width-n.wall-u,!0,!1):h(0,n.wall+u,n.length,n.height,!1,!0);if(a==="Suelo")return Math.min(x(...d.rect),s?h(0,0,n.length,n.width)-p:1/0);if(a==="Superior"){let y=Math.max(g,p);return r==="Placa"?h(0,0,n.length,n.width)-y:r==="Cilindro"?n.outer/2-y-Math.hypot(t,i):Math.min(...[0,1,2,3,4,5].map(A=>{let v=(30+60*A)*Math.PI/180;return n.flat/2-t*Math.cos(v)-i*Math.sin(v)}))-y}let m=Math.max(c,n.wall??0);return x(m,Math.max(l,n.floor??0),d.rect[2]-m,n.height-o)}function Ti(n,e){let t=e.type==="Taladro"?{r:(e.seat==="Avellanado"?Math.max(e.sink,e.d):e.d)/2}:e.form==="Cil\xEDndrico"?{r:e.d/2}:e.type==="Texto"||e.mesh==="Texto"?Yo(e.text,e.size):{w:e.w,l:e.l};return tl(n,e).map(([i,s])=>({x:i,y:s,...t}))}var La=(n,e,t,i)=>i!==void 0?Ko(n,e,t.x,t.y,!0)-i:t.r!==void 0?Ko(n,e,t.x,t.y)-t.r:Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,r])=>Ko(n,e,t.x+s*t.w/2,t.y+r*t.l/2))),Xu=(n,e)=>{let t=Math.abs(n.x-e.x)-(n.r?0:n.w/2)-(e.r?0:e.w/2),i=Math.abs(n.y-e.y)-(n.r?0:n.l/2)-(e.r?0:e.l/2);return(t>0||i>0?Math.hypot(Math.max(t,0),Math.max(i,0)):Math.max(t,i))-(n.r||0)-(e.r||0)},p_=n=>n.type==="Texto"||n.mesh==="Texto"?n.text.length:n.type==="Rejilla"?Zu(n).length:n.place==="En las esquinas"?4:n.place==="En c\xEDrculo"?n.count:n.cols*n.rows;function m_(n,e,t){if(n.base!=="Perfil en L"||e.face===t.face)return!1;e.face==="Ala vertical"&&([e,t]=[t,e]);let{pared:i}=sn,s=a=>a.type==="Texto"?a.carve:a.rise,r=a=>a.r?[a.r,a.r]:[a.w/2,a.l/2];return Ti(n,e).some(a=>{let[o,l]=r(a);return Ti(n,t).some(c=>{let[u,d]=r(c);return Math.abs(a.x-c.x)-o-u<i&&n.width-n.wall-s(t)-(a.y+l)<i&&c.y-d-(n.wall+s(e))<i})})}function g_(n,e){let t=r=>{let a={...e,size:r/10};return La(n,a,Ti(n,a)[0])>=sn.pared-1e-9},i=0,s=Math.round(e.size*10);for(;s-i>1;){let r=i+s>>1;t(r)?i=r:s=r}return i/10}var x_=n=>n.mesh==="Texto"?Sa(n.text,n.size).area:Zu(n).reduce((e,t)=>e+(t.r?Math.PI*t.r**2:t.p?_r([t.p]):t.w*t.l),0),vp=(n,e)=>(t,i)=>We(t.split(" ").map(s=>s.startsWith("=")?s.slice(1):Ke(e,s)).join(" "),kt(n,e)+". "+i);function __(n){let{pared:e}=sn,t=n.base==="Perfil en L",i=n.base==="Caja abierta",s={Cilindro:"outer",Hex\u00E1gono:"flat"}[n.base]||"length width",r=Math.min(...s.split(" ").map(f=>n[f])),a=f=>Jn(n,f)>0,o=f=>le(Math.max(0,Math.floor(f*10+1e-6)/10)),l=(f,p,g,x)=>{a(f)&&n[f+"R"]>g+1e-9&&We(f+"R "+x,p+": "+le(n[f+"R"])+" mm no cabe. El m\xE1ximo es "+o(g)+" mm.")},c=(f,p,g,x)=>{n[f]>g+1e-9&&We(f+" "+x,p+": "+le(n[f])+" mm no cabe. El m\xE1ximo es "+o(g)+" mm.")};if(t){let f=Math.min(n.width,n.height)-n.wall;c("wall","Espesor",Math.min(n.width,n.height)-1,"width height"),l("inner","\xC1ngulo interior",f-e,"width height wall"),l("corner","Puntas de las alas",Math.min(n.length/2,f)-e,"length width height wall"),Jn(n,"inner")+Jn(n,"corner")>f-e+1e-9&&We("innerR cornerR","El \xE1ngulo interior y las puntas de las alas suman "+le(Jn(n,"inner")+Jn(n,"corner"))+" mm. El m\xE1ximo es "+o(f-e)+" mm.");return}let u=(f,p,g)=>n[f]==="Chafl\xE1n"?p+g-Math.SQRT2*e:p+g-e+Math.sqrt(2*(p-e)*(g-e));i&&(c("wall","Espesor de las paredes",(r-1)/2,s),c("floor","Espesor del suelo",n.height-1,"height"),l("corner","Esquinas",u("corner",n.wall,n.wall),"wall")),n.corner!==void 0&&l("corner","Esquinas",r/2-e,s);for(let[f,p]of[["top","Borde superior"],["bottom","Borde inferior"]])if(l(f,p,Math.min(r/2-e,n.height-e),s+" height"),a(f)&&a("corner")){let g=n.corner==="Chafl\xE1n"?Math.min(n.cornerR,Math.floor((r-2*n.cornerR-.1)/.8285*10+1e-6)/10):n[f]==="Chafl\xE1n"?Math.round((n.cornerR-.1)*10)/10:n.cornerR;n[f+"R"]>g+1e-9&&We(f+"R cornerR",p+": "+le(n[f+"R"])+" mm no cabe. Con esquinas de "+le(n.cornerR)+" mm, el m\xE1ximo es "+le(g)+" mm.")}if(i){let f=Jn(n,"corner"),p=n.wall,g=n.corner==="Chafl\xE1n"?Math.min(p,(2*p-f)/Math.SQRT2):f>p?f-Math.SQRT2*(f-p):p;l("bottom","Borde inferior",u("bottom",Math.max(g,e),n.floor),"wall floor")}let d=Jn(n,"top")+Jn(n,"bottom");d>n.height-e+1e-9&&We("topR bottomR height","Los bordes superior e inferior suman "+le(d)+" mm. Deben dejar al menos "+le(e)+" mm de los "+le(n.height)+" mm de altura.")}function bp(n,e){let{pared:t}=sn,i=Qn(n,e),s=vp(n,e),r=Na(n,i),a=" ="+Object.keys(ui[n.base][i.face].fondo).join(" ="),o=i.type!=="Saliente"||i.bore==="Con taladro",l=r.fondo+(i.type==="Saliente"?i.rise:0),c=(r.rect?Object.keys(ui[n.base][i.face].rect[2]).concat(Object.keys(ui[n.base][i.face].rect[3])):[n.base==="Cilindro"?"outer":"flat"]).map(g=>" ="+g).join("");if(o&&i.end==="Ciego"&&i.depth>l-t+1e-9&&s("depth"+a,"La profundidad debe dejar "+le(t)+" mm de fondo. El m\xE1ximo es "+le(Math.max(0,l-t))+" mm."),i.type==="Texto"&&i.mode==="Grabado"&&i.carve>r.fondo-t+1e-9&&s("carve"+a,"El grabado debe dejar "+le(t)+" mm de fondo. El m\xE1ximo es "+le(Math.max(0,r.fondo-t))+" mm."),i.seat==="Avellanado"){i.sink<=i.d&&s("sink d","El avellanado de "+le(i.sink)+" mm debe ser mayor que el taladro de "+le(i.d)+" mm.");let g=i.end==="Ciego"?i.depth:r.fondo;(i.sink-i.d)/2>=g-1e-6&&s("sink d depth"+a,"El avellanado llega a "+le((i.sink-i.d)/2)+" mm de profundidad y debe quedar por encima de "+le(g)+" mm.")}let u=Ti(n,i),d=u[0],f=d.r?2*d.r:d.w,p=d.r?2*d.r:d.l;if(i.bore==="Con taladro"&&i.bd>Math.min(f,p)-2*t+1e-9&&s("bd "+(d.r?"d":"w l"),"El taladro de "+le(i.bd)+" mm debe dejar "+le(t)+" mm de pared en el saliente."),i.type==="Rejilla"){let g=i.ang*Math.PI/180,x=i.mesh==="Agujeros"?Math.min(i.w,i.l):i.dir==="A lo largo de X"?i.l:i.w*Math.abs(Math.cos(g))+i.l*Math.abs(Math.sin(g));i.mesh!=="Texto"&&(i.opening>x+1e-9||!Zu(i).length)&&s("opening w l","La abertura de "+le(i.opening)+" mm no cabe en la rejilla.")}else if(i.place==="En c\xEDrculo"){let g=i.pcd*Math.sin(Math.PI/i.count);g<f+t&&s("pcd count d","Los taladros se tocan: hay "+le(Number(g.toFixed(2)))+" mm entre centros y hacen falta "+le(f+t)+" mm.")}else i.place==="En las esquinas"?Math.min(r.rect[2]-r.rect[0]-2*i.margin-f,r.rect[3]-r.rect[1]-2*i.margin-p)<t-1e-9&&s("margin"+c,"Los de las esquinas se tocan. Reduce el margen."):(i.cols>1&&i.px<f+t-1e-9&&s("px cols","El paso X debe ser de al menos "+le(f+t)+" mm para que no se toquen."),i.rows>1&&i.py<p+t-1e-9&&s("py rows","El paso Y debe ser de al menos "+le(p+t)+" mm para que no se toquen."));if(Math.min(...u.map(g=>i.bore==="Con taladro"?Math.min(La(n,i,g),La(n,i,g,i.bd/2)):La(n,i,g)))<t-1e-9){let g=i.place==="En las esquinas"?"margin":i.place==="En c\xEDrculo"?"pcd":i.place==="Centrado"?d.r?"d":i.type==="Texto"?"size":"w l":"x y";if(i.mesh==="Texto"){let x=g_(n,i);s("text size x y"+c,x<Hs?"\xAB"+i.text+"\xBB no cabe calado ah\xED: la letra m\xE1s peque\xF1a que se imprime bien es de "+Hs+" mm. Usa menos letras, otra posici\xF3n o una cara mayor.":"\xAB"+i.text+"\xBB de "+le(i.size)+" mm no cabe calado ah\xED. El tama\xF1o m\xE1ximo es "+le(x)+" mm.")}s(g+c,"No cabe en la cara: debe quedar a "+le(t)+" mm o m\xE1s del borde.")}for(let g of Xt(n)){if(g===e)continue;let x=Qn(n,g);!Ws(i)&&!Ws(x)||(x.face===i.face?Ti(n,x).some(h=>u.some(m=>Xu(m,h)<t-1e-9)):Ws(i)&&Ws(x)&&m_(n,i,x))&&s(i.place==="En las esquinas"?"margin":i.place==="Centrado"?"place":"x y","Se cruza con \xAB"+kt(n,g)+"\xBB. Deja al menos "+le(t)+" mm entre las dos.")}}function Sp(n){let{maxOperaciones:e,maxAgujeros:t}=sn,i=Xt(n);__(n),i.length>e&&We("base","La pieza admite "+e+" operaciones y tiene "+i.length+".");let s=0;for(let r of i)bp(n,r),s+=p_(Qn(n,r)),s>t&&vp(n,r)("cols rows count opening bar","La pieza admite "+t+" formas repetidas en total y con esta operaci\xF3n suma "+s+".")}function Mp(n,e){if(!Xt(n).includes(e))return[];let t=Qn(n,e),i=Na(n,t),[s]=Ti(n,t),r=s.r?2*s.r:s.w,a=s.r?2*s.r:s.l,o=s.r||t.shape==="Redondeados"?Math.min(r,a)/2:0,l=o?Array.from({length:48},(c,u)=>{let d=2*Math.PI*(u+.5)/48,f=Math.cos(d),p=Math.sin(d);return[o*f+Math.sign(f)*(r/2-o),o*p+Math.sign(p)*(a/2-o)]}):[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,u])=>[c*r/2,u*a/2]);return tl(n,t).map(([c,u])=>l.map(([d,f])=>f_(i,c+d,u+f)))}function Ap(n,e){let t=2*e,i=[],s=[],r=Xt(n).map(o=>({n:o,o:Qn(n,o)})),a=o=>o>1e-6&&o<t-1e-9;for(let[o,l]of[["wall","Espesor"],["floor","Suelo"]])a(n[o])&&i.push(l+": "+le(n[o])+" mm es una pared fina.");return r.forEach(({n:o,o:l},c)=>{let u=Ti(n,l);a(Math.min(...u.map(d=>La(n,l,d))))&&i.push(kt(n,o)+": queda una pared fina hasta el borde."),l.type==="Rejilla"&&qu(n.base,l.face)&&(l.mesh==="Ranuras"&&l.dir==="A lo largo de X"&&s.push(kt(n,o)+": en una pared, las ranuras horizontales pueden descolgarse al imprimir. Elige \xABA lo largo de Y\xBB para girarlas hasta "+Zn+"\xB0."),l.mesh==="Texto"&&l.size>25&&s.push(kt(n,o)+": con letras de m\xE1s de 25 mm en una pared, los trazos horizontales quedan en el aire y pueden descolgarse.")),l.type==="Rejilla"&&l.mesh!=="Texto"&&a(l.bar)&&i.push(kt(n,o)+": la separaci\xF3n es menor que dos pasadas de boquilla."),l.type!=="Rejilla"&&!Ws(l)&&u.length>1&&a(Xu(u[0],u[1]))&&i.push(kt(n,o)+": queda una pared fina entre sus agujeros.");for(let d of r.slice(c+1))d.o.face===l.face&&Ti(n,d.o).some(f=>u.some(p=>a(Xu(p,f))))&&i.push(kt(n,o)+" y "+kt(n,d.n)+": queda una pared fina entre las dos.")}),[...i.map(o=>o+" Se recomienda "+le(t)+" mm o m\xE1s con esta boquilla."),...s]}function Ar(n,e){let t=Qn(n,e),i={Centrado:"en el centro","Desde los bordes":"X "+le(t.x)+", Y "+le(t.y),"Desde el centro":"X "+le(t.x)+", Y "+le(t.y),"En las esquinas":"4 esquinas, a "+le(t.margin)+" mm","En c\xEDrculo":t.count+" en c\xEDrculo de \xD8 "+le(t.pcd)}[t.place],s=t.type==="Texto"||t.mesh==="Texto"?"\xAB"+t.text+"\xBB "+le(t.size)+" mm":t.type==="Taladro"||t.form==="Cil\xEDndrico"?"\xD8 "+le(t.d):le(t.w)+" \xD7 "+le(t.l),r=t.place!=="En las esquinas"&&t.place!=="En c\xEDrculo"&&t.cols*t.rows>1?" \xB7 "+t.cols+" \xD7 "+t.rows:"",a=Ws(t)?" \xB7 alto "+le(t.rise??t.carve):t.type==="Texto"?" \xB7 grabado "+le(t.carve):t.end==="Ciego"?" \xB7 prof. "+le(t.depth):"",o=t.type==="Rejilla"?(t.mesh==="Ranuras"&&t.ang&&t.dir!=="A lo largo de X"?" \xB7 "+le(t.ang)+"\xB0":"")+" \xB7 paso de aire "+le(Math.round(x_(t)))+" mm\xB2":"";return s+o+a+r+" \xB7 "+(Ei(n.base).length>1&&t.face!==Ei(n.base)[0]?t.face.toLowerCase()+", ":"")+i}var y_={id:"libre",name:"Pieza nueva",goal:"Dise\xF1ar una pieza propia a partir de una base y sus operaciones.",level:1},Ep=n=>({...y_,params:br(n??h_())});var bn=(n,e,t,i,s,r,a=.1)=>({id:n,label:e,value:t,min:i,max:s,step:a,help:r}),Tp=bn("outer","Di\xE1metro exterior",22,6,100,"Mide de borde a borde pasando por el centro."),nl=bn("bore","Di\xE1metro del taladro",6,1,60,"Comprueba el agujero con las mordazas interiores."),Xs=bn("height","Altura",12,1,70,"Distancia entre las dos caras de apoyo."),cs=(n,e,t,i)=>({id:n,name:e,goal:t,params:i,level:1}),Sn=[cs("casquillo","Casquillo","Distinguir di\xE1metro, espesor radial y longitud.",[Tp,nl,Xs]),cs("arandela","Arandela","Relacionar los dos di\xE1metros con la superficie de apoyo.",[Tp,nl,{...Xs,value:2}]),cs("hex","Distanciador hexagonal","Distinguir la medida entre caras de la medida entre v\xE9rtices.",[bn("flat","Distancia entre caras",12,4,55,"Es la abertura nominal de la llave."),nl,Xs]),cs("placa","Placa perforada","Distribuir una matriz y comprobar el avellanado a 90\xB0.",[bn("cols","Columnas",3,1,6,"N\xFAmero de centros en X.",1),bn("rows","Filas",2,1,6,"N\xFAmero de centros en Y.",1),bn("pitch","Paso entre centros",15,5,35,"Separaci\xF3n en ambos ejes."),{...nl,value:4},bn("sink","Di\xE1metro de avellanado",8,2,25,"Di\xE1metro superior del asiento c\xF3nico."),{...Xs,value:4}]),cs("llavero","Llavero","Comparar texto a\xF1adido y material retirado.",[{id:"text",label:"Inscripci\xF3n",value:"FP",help:"De 1 a 12 letras o cifras."},{id:"mode",label:"Acabado",value:"Relieve",choices:["Relieve","Grabado"]},bn("font","Tama\xF1o de letra",8,4,15,"Altura tipogr\xE1fica nominal."),{...Xs,value:3},bn("depth","Altura o profundidad del texto",.6,.2,2,"Usa un m\xFAltiplo de la altura de capa.")]),cs("viga","Probeta de flexi\xF3n","Contrastar la flecha calculada con la de una barra impresa.",[bn("length","Longitud total",120,20,300,"Reserva material para el empotramiento o el apoyo."),bn("width","Ancho",20,3,60,"Dimensi\xF3n de la secci\xF3n perpendicular al canto."),{...Xs,value:10}]),cs("puente","Probeta de puentes y voladizos","Comparar una luz libre y una cara inclinada con la impresi\xF3n real.",[bn("span","Luz del puente",25,5,60,"Distancia libre entre pilares."),{...Xs,label:"Altura libre",value:12,min:6,max:30},bn("angle","\xC1ngulo desde la vertical (\xB0)",45,15,65,"Inclinaci\xF3n de la cara externa.",1)]),...lp,...sp,cs("calibre","Galga de holguras","Comparar diez encajes con un pasador de \xD8 5 mm.",[bn("height","Espesor de la galga",4,2,8,"Imprime la galga y el pasador en la misma placa.")])],hi=(n,e)=>n==="libre"?Ep(e):Sn.find(t=>t.id===n);function Oa(n){return Object.fromEntries(n.params.map(e=>[e.id,e.value]))}var il=(n,e)=>({...Object.fromEntries(n.params.filter(t=>t.nueva).map(t=>[t.id,t.value])),...e});function wp(n,e){for(let i of n.params){let s=e[i.id];typeof i.value=="number"&&(Number.isFinite(s)||We(i.id,"Revisa "+i.label+". Introduce un n\xFAmero entre "+le(i.min)+" y "+le(i.max)+"."),(s<i.min||s>i.max)&&We(i.id,"Revisa "+i.label+". Valor introducido: "+le(s)+". El intervalo permitido es de "+le(i.min)+" a "+le(i.max)+"."+(i.motivo?" "+i.motivo:"")),i.step===1&&!Number.isInteger(s)&&We(i.id,i.label+" requiere un entero. Has indicado "+le(s)+".")),i.choices&&!i.choices.includes(s)&&We(i.id,i.label+". Elige "+i.choices.join(" / ")+"."),/(^|_)text$/.test(i.id)&&(typeof s!="string"||!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{1,12}$/.test(s)||!s.trim())&&We(i.id,n.id!=="llavero"?i.label+" admite de 1 a 12 letras, cifras, espacios o guiones y debe contener alg\xFAn car\xE1cter visible.":"La inscripci\xF3n admite de 1 a 12 letras, cifras, espacios o guiones y debe contener alg\xFAn car\xE1cter visible. Longitud introducida: "+(s?.length??0)+".")}if(n.id==="libre")return Sp(e);ap(n.id,e);let t=e.outer??e.flat;if(t<=e.bore&&We("bore "+(e.outer===void 0?"flat":"outer"),"El taladro de "+le(e.bore)+" mm debe ser menor que la dimensi\xF3n exterior de "+le(t)+" mm."),n.id==="placa"){e.sink<e.bore&&We("sink bore","El avellanado de "+le(e.sink)+" mm debe medir al menos "+le(e.bore)+" mm, el di\xE1metro del taladro."),e.sink>=e.pitch&&We("sink pitch","El avellanado de "+le(e.sink)+" mm debe ser menor que el paso de "+le(e.pitch)+" mm para separar los asientos.");let i=(e.sink-e.bore)/2;i>=e.height&&We("sink bore height","El asiento alcanza "+le(i)+" mm de profundidad y el espesor es "+le(e.height)+" mm. Debe quedar un tramo cil\xEDndrico.")}e.mode==="Grabado"&&e.depth>=e.height&&We("depth height mode","El grabado de "+le(e.depth)+" mm debe ser menos profundo que el espesor de "+le(e.height)+" mm.")}var v_="Envolvente docente orientativa; medir el ejemplar.";function qt(n,e,t,i,s,r=[],a=0,o=v_){let l=a>0,c=a||Math.min(8,i-1);return{id:n,name:e,w:t,d:i,h:s,holes:r,port:c,portH:Math.min(4,s),portZ:0,portY:i/2,keep:l?12:8,window:l,source:o}}var Er=(n,e,t=2.5)=>[[t,t],[n-t,t],[t,e-t],[n-t,e-t]],qs=[qt("esp30","ESP32 DevKit V1 \xB7 30 pines USB-C",52,28,10,Er(52,28),10),qt("esp38","ESP32 \xB7 38 pines",55,28,11,Er(55,28),10),qt("c3","ESP32-C3 SuperMini",22.5,18,6,[],10),qt("uno","Arduino Uno R3",68.6,53.4,16,[[13.97,2.54],[66.04,7.62],[66.04,35.56],[15.24,50.8]],13,"Arduino UNO R3 \xB7 docs.arduino.cc/hardware/uno-rev3 \xB7 verificar conectores y variante."),qt("nano","Arduino Nano cl\xE1sico",45,18,9,[],9,"Arduino Nano \xB7 docs.arduino.cc/hardware/nano \xB7 verificar altura y conector."),qt("pico","Raspberry Pi Pico",51,21,6,[[2,4.8],[49,4.8],[2,16.2],[49,16.2]],9,"Raspberry Pi Pico datasheet \xB7 verificar montaje y salientes."),qt("dht22","DHT22 suelto",25,15.1,7.7),qt("dht22m","DHT22 en m\xF3dulo",38,16,10),qt("dht11","DHT11",15.5,12,5.5),qt("bme","BME280 \xB7 m\xF3dulo",15,12,4),qt("relay1","Rel\xE9 de un canal",43,17,19,Er(43,17),12),qt("relay2","Rel\xE9 de dos canales",50,38,20,Er(50,38),20),qt("lcd","LCD 16\xD72 con I2C",80,36,22,Er(80,36,2.5)),qt("oled","OLED 0,96 pulgadas \xB7 m\xF3dulo",27,27,5,Er(27,27,2)),qt("switch","Pulsador de 12 mm \xB7 envolvente",14,14,23),qt("led","LED de 5 mm \xB7 con pesta\xF1a",6,6,9),qt("terminal","Borne de dos v\xEDas",10.16,8,10,[],8),qt("jack","Jack DC de panel",15,12,12,[],9),qt("cell","18650 con portapilas individual",77,21,22,[],0)];function Ua(n){(!n||typeof n.name!="string"||!n.name.trim()||n.name.length>80)&&We("name","Indica un nombre de 1 a 80 caracteres."),(typeof n.source!="string"||n.source.length>300)&&We("source","La procedencia debe ser un texto de hasta 300 caracteres.");let e={w:"Largo",d:"Ancho",h:"Altura",port:"Ancho del conector",portH:"Alto del conector",portY:"Centro Y",portZ:"Altura de la base",keep:"Espacio para cable"};for(let[s,r]of Object.entries(e)){let a=["w","d","h"].includes(s)?1:0;(!Number.isFinite(n[s])||n[s]<a||n[s]>300)&&We(s,r+": "+le(n[s])+". El intervalo permitido es de "+a+" a 300 mm.")}n.port>n.d&&We("port d","El conector de "+le(n.port)+" mm supera el ancho del componente de "+le(n.d)+" mm.");let t=n.portY-n.port/2,i=n.portY+n.port/2;(t<0||i>n.d)&&We("portY port d","El conector ocupa desde "+le(t)+" hasta "+le(i)+" mm. Debe quedar entre 0 y "+le(n.d)+" mm."),n.port&&n.portH<=0&&We("portH port","Para un conector de ancho "+le(n.port)+" mm, la altura debe superar 0 mm."),n.port&&n.portZ+n.portH>n.h&&We("portH portZ h","El conector alcanza "+le(n.portZ+n.portH)+" mm. La altura disponible es "+le(n.h)+" mm."),(!Array.isArray(n.holes)||n.holes.length>12)&&We("holes","La ficha admite hasta 12 centros de montaje.");for(let[s,r]of n.holes.entries())(!Array.isArray(r)||r.length!==2||!r.every(Number.isFinite)||r[0]<0||r[0]>n.w||r[1]<0||r[1]>n.d)&&We("holes","Centro "+(s+1)+" ("+le(r?.[0])+", "+le(r?.[1])+"). X debe estar entre 0 y "+le(n.w)+" mm e Y entre 0 y "+le(n.d)+" mm.")}var Tr=()=>({component:structuredClone(qs[0]),x:0,y:0,turn:0});function wi(n,e,t){if(!Array.isArray(n)||!n.length||n.length>12)throw Error("Coloca entre uno y doce componentes.");let i=n.map(c=>{let u=c.component;Ua(u),[0,90,180,270].includes(c.turn)||We("turn","Giro de "+le(c.turn)+"\xB0. Elige 0, 90, 180 o 270\xB0.");for(let f of["x","y"])(!Number.isFinite(c[f])||Math.abs(c[f])>250)&&We(f,"Posici\xF3n "+f.toUpperCase()+" de "+le(c[f])+" mm. El intervalo es de \u2212250 a 250 mm.");let d=c.turn%180!==0;return{...c,w:d?u.d:u.w,d:d?u.w:u.d}}),s=Math.min(...i.map(c=>c.x)),r=Math.min(...i.map(c=>c.y)),a=Math.max(...i.map(c=>c.x+c.w))-s+2*(t+e),o=Math.max(...i.map(c=>c.y+c.d))-r+2*(t+e),l=i.map(c=>{let u=c.component,d=c.x-s+t+e,f=c.y-r+t+e;function p(g,x){let h={0:[g,x],90:[u.d-x,g],180:[u.w-g,u.d-x],270:[x,u.w-g]}[c.turn];return[d+h[0],f+h[1]]}return{...c,x:d,y:f,holes:u.holes.map(g=>p(...g)),socket:p(0,u.portY)}});return{W:a,D:o,parts:l}}function Cp(n){let e=[];for(let t of n.parts)for(let i of n.parts){if(t===i)continue;let s=(u,d,f,p)=>u<i.x+i.w&&u+f>i.x&&d<i.y+i.d&&d+p>i.y;if(s(t.x,t.y,t.w,t.d)){n.parts.indexOf(t)<n.parts.indexOf(i)&&e.push(t.component.name+" y "+i.component.name+" se solapan.");continue}let[r,a]=t.socket,o=t.component,l=o.keep,c={0:[r-l,a-o.port/2,l,o.port],90:[r-o.port/2,a-l,o.port,l],180:[r,a-o.port/2,l,o.port],270:[r-o.port/2,a,o.port,l]}[t.turn];l&&s(...c)&&e.push(i.component.name+" invade el espacio del cable de "+o.name+".")}return e}function Ju(n){let e=n.module,t=Number(n.pressure)*Math.PI/180,i=e*(n.teeth+n.mate)/2,s=r=>Math.sqrt((e*(r+2)/2)**2-(e*r*Math.cos(t)/2)**2);return{distance:i,ratio:n.mate/n.teeth,contact:(s(n.teeth)+s(n.mate)-i*Math.sin(t))/(Math.PI*e*Math.cos(t)),minTeeth:Math.ceil(2/Math.sin(t)**2-1e-9)}}function Rp(n){let e=Ju(n);return"Pareja de m\xF3dulo "+n.module+" mm y presi\xF3n "+n.pressure+"\xB0. Relaci\xF3n z\u2082/z\u2081 = "+e.ratio.toFixed(3)+"; distancia nominal entre ejes "+e.distance.toFixed(2)+" mm; relaci\xF3n de contacto transversal ideal "+e.contact.toFixed(2)+". Las ruedas se exportan separadas para imprimir."}var wr={"X1 / P1":[256,256,256],A1:[256,256,256],"A1 mini":[180,180,180],"H2D \xB7 una boquilla":[325,320,325]},Pp=1e5,b_=new Set(["rows","cols","teeth","mate","count"]);function Dp(n){let e=n.id.replace(/^op\d+_/,"");return["angle","pressure","ventA","wallA","ang"].includes(e)?"deg":b_.has(e)?"1":typeof n.value=="number"?"mm":null}var sl=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),rl=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t;function Ot(n,e,t){if(!n)throw new Error(e+" \xB7 "+t)}function S_(n,e){if(n==="caja"&&Aa(n,e,e.length,e.width),n==="caja"&&e.pcb==="Cuatro postes"){let t=e.length-2*e.wall-5,i=e.width-2*e.wall-5;e.pitchX>t&&We("pitchX length wall pcb","El paso X de "+le(e.pitchX)+" mm supera los "+le(t)+" mm disponibles para los postes."),e.pitchY>i&&We("pitchY width wall pcb","El paso Y de "+le(e.pitchY)+" mm supera los "+le(i)+" mm disponibles para los postes."),e.wall+e.stand+3>=e.height&&We("stand height wall pcb","Fondo, poste y reserva suman "+le(e.wall+e.stand+3)+" mm. Deben quedar por debajo de "+le(e.height)+" mm.")}if(n==="caja"&&e.window>0&&(e.window>=e.width-2*e.wall&&We("window width wall","La ventana de "+le(e.window)+" mm debe ser menor que el ancho interior de "+le(e.width-2*e.wall)+" mm."),e.windowH>e.height-3*e.wall&&We("windowH height wall window","La altura de ventana es "+le(e.windowH)+" mm. El m\xE1ximo con este fondo y paredes es "+le(e.height-3*e.wall)+" mm.")),n==="engranaje"){let t=Math.min(e.teeth,e.mate),i=Ju(e).minTeeth;t<i&&We("teeth mate pressure","La rueda menor tiene "+t+" dientes. Con "+e.pressure+"\xB0 se necesitan al menos "+i+".");let s=e.shaft/2,r=s+(e.key==="Chavetero"?e.keyD:0)+1,a=e.module*(t/2-1.25);r>=a&&We("shaft keyD key module teeth mate","El alojamiento necesita "+le(r)+" mm de radio. Debe quedar por debajo del radio de pie de "+le(a)+" mm."),e.key==="Eje en D"&&e.keyD>=s&&We("keyD shaft key","El plano D de "+le(e.keyD)+" mm debe ser menos profundo que el radio del eje de "+le(s)+" mm.")}}var Ip=n=>typeof n=="string"&&!!hi(n);function us(n){if(Ot(sl(n),"Dise\xF1o","Se esperaba un objeto JSON de Cotas3D."),n.format==="cotas3d-reto-1")throw new Error("Has elegido un reto docente. \xC1brelo en Ejercicios o elige el JSON de una pieza.");n.pieza_id!==void 0&&(Ot(Ip(n.id)&&n.cad==="freecad"&&typeof n.pieza_id=="string"&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(n.pieza_id),"pieza_id","Identidad CAD no v\xE1lida."),Ot(n.revision_cad===void 0||Number.isInteger(n.revision_cad)&&n.revision_cad>=0,"revision_cad","Revisi\xF3n CAD no v\xE1lida.")),Ot(n.schema===1,"schema","Se admite la versi\xF3n 1 del formato de dise\xF1o."),Ot(n.units===void 0||n.units==="mm","units","Las longitudes del dise\xF1o deben expresarse en mm."),Ot(n.templateRevision===void 0||n.templateRevision===1,"templateRevision","Revisi\xF3n geom\xE9trica desconocida."),Ot(Ip(n.id),"id","Plantilla desconocida. Elige una de las 19 plantillas o una pieza nueva."),Ot(sl(n.values),"values","Faltan las cotas de la plantilla.");let e=hi(n.id,n.values);n={...n,values:il(e,n.values)};for(let t of e.params){let i=n.values[t.id],s="values."+t.id;Ot(Object.hasOwn(n.values,t.id),s,"Falta "+t.label+".")}if(wp(e,n.values),S_(e.id,n.values),Ot(typeof n.plate=="string"&&(Object.hasOwn(wr,n.plate)||n.plate==="Personalizada"),"plate","Impresora desconocida."),Ot(Array.isArray(n.bed)&&n.bed.length===3&&n.bed.every(t=>rl(t,10,1e3)),"bed","Indica tres dimensiones entre 10 y 1000 mm."),Ot(rl(n.rotation,0,360),"rotation","El giro de impresi\xF3n debe estar entre 0 y 360\xB0."),Ot(rl(n.tolerance,0,1),"tolerance","La holgura diametral debe estar entre 0 y 1 mm."),Ot([.2,.4,.6,.8].includes(n.nozzle),"nozzle","Selecciona una boquilla de 0.2, 0.4, 0.6 o 0.8 mm."),Ot(rl(n.layer,.05,.6),"layer","Indica una altura de capa entre 0.05 y 0.6 mm."),Ot(["PLA","PETG","ABS/ASA","TPU"].includes(n.material),"material","Material de impresi\xF3n desconocido."),n.id==="carcasa"){Ot(Array.isArray(n.placements),"placements","Falta la lista de componentes medidos.");for(let[s,r]of n.placements.entries()){Ot(sl(r)&&sl(r.component),"placements["+s+"]","Falta la ficha del componente.");let a=r.component;Ot(a.id===void 0||typeof a.id=="string","placements["+s+"].component.id","El identificador debe ser texto."),Ot(a.window===void 0||typeof a.window=="boolean","placements["+s+"].component.window","Usa verdadero o falso.")}let{W:t,D:i}=wi(n.placements,n.values.margin,n.values.wall);Aa(n.id,n.values,t,i)}return{...n,...n.id==="libre"?{values:Mr(n.values)}:{},bed:[...wr[n.plate]??n.bed]}}function Lp(n){Ot(new TextEncoder().encode(n).length<=Pp,"Archivo","El dise\xF1o supera 100 kB.");let e;try{e=JSON.parse(n.replace(/^\uFEFF/,""))}catch{throw new Error("El archivo no contiene JSON v\xE1lido. Comprueba que se ha descargado completo.")}return us(e)}function Ku(n){let e=us(n),t=JSON.stringify({...e,units:"mm",templateRevision:1},null,2);return Ot(new TextEncoder().encode(t).length<=Pp,"Archivo","El dise\xF1o supera 100 kB al guardarse."),t}import{PROJECT as Np}from"./js/config.js";var al=/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(Np.goatCounterSite);function Ys(n,e=!0){if(!al||!navigator.onLine||navigator.doNotTrack==="1")return;let t=new URLSearchParams({p:n,e:e?"1":"0",rnd:String(Math.random())}),i=new Image;i.referrerPolicy="no-referrer",i.src="https://"+Np.goatCounterSite+".goatcounter.com/count?"+t}var im=Qx(nm(),1);var sm=["plate","rotation","layer","nozzle","material","tolerance"];function rm(n,e){let t=hi(n.id,n.values),i=n.id==="libre"?fp(n.values):Object.fromEntries(t.params.filter(o=>n.values[o.id]!==o.value).map(o=>[o.id,n.values[o.id]])),s={id:n.id,values:i,...Object.fromEntries(sm.map(o=>[o,n[o]]))};n.pieza_id&&n.cad&&(s.pieza_id=n.pieza_id,s.cad=n.cad,Number.isInteger(n.revision_cad)&&(s.revision_cad=n.revision_cad)),n.analysis&&(s.analysis=am(n.analysis)),n.plate==="Personalizada"&&(s.bed=n.bed),n.id==="carcasa"&&(s.placements=n.placements);let r=new TextEncoder().encode(JSON.stringify(s));if(r.length>9e3)throw Error("El dise\xF1o es demasiado grande para un enlace. Comp\xE1rtelo en JSON.");let a=new URL("./",e);return a.hash="d1="+btoa(String.fromCharCode(...r)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,""),a.href}function am(n){return Object.fromEntries(["up","fill","loops","density","flow","delay","skins","L","a","b","h","F","target","support","mat","axis","designMaterial"].filter(t=>typeof n?.[t]=="string"&&n[t].length<=40).map(t=>[t,n[t]]))}function om(n,e,t){if(!n.startsWith("#d1="))return null;if(n.length>12100)throw Error("El enlace supera el tama\xF1o admitido.");let i=atob(n.slice(4).replaceAll("-","+").replaceAll("_","/")),s=JSON.parse(new TextDecoder().decode(Uint8Array.from(i,o=>o.charCodeAt(0)))),r=typeof s.id=="string"&&hi(s.id);if(!r)throw Error("Plantilla desconocida.");let a=e(r);a.values=s.id==="libre"?Mr(s.values):Object.fromEntries(r.params.map(o=>[o.id,s.values?.[o.id]??o.value]));for(let o of sm)Object.hasOwn(s,o)&&(a[o]=s[o]);return s.pieza_id&&(a.pieza_id=s.pieza_id,a.cad=s.cad,s.origen==="creacion_cad"&&(a.cotas_cad={...a.values}),Number.isInteger(s.revision_cad)&&(a.revision_cad=s.revision_cad)),s.analysis&&(a.analysis=am(s.analysis)),a.plate==="Personalizada"&&(a.bed=s.bed),r.id==="carcasa"&&(a.placements=s.placements),t(a)}function lm(n,e){let t=new im.default(-1,1);t.addData(e),t.make();let i=t.getModuleCount(),s=5;n.width=n.height=(i+8)*s;let r=n.getContext("2d");r.fillStyle="white",r.fillRect(0,0,n.width,n.height),r.fillStyle="#11282c";for(let a=0;a<i;a++)for(let o=0;o<i;o++)t.isDark(a,o)&&r.fillRect((o+4)*s,(a+4)*s,s,s)}import{PROJECT as uf}from"./js/config.js";var nh={CONTORNO:.5,OCULTAS:.25,EJES:.18,COTAS:.25,CORTE:.5,RAYADO:.18,ROTULO:.25,MARCO:.5},cl={OCULTAS:[2,1],EJES:[6,1,1,1]},Be=n=>Number(n.toFixed(3)).toLocaleString("es-ES",{maximumFractionDigits:3,useGrouping:!1}),ul=n=>n>=1?n+":1":"1:"+Math.round(1/n);function hl(n,e,t){let i=t.format==="A3",s=t.orient==="Vertical",r=(i?[420,297]:[297,210])[s?1:0],a=(i?[420,297]:[297,210])[s?0:1],[[o,l,c],[u,d,f]]=n.bounds,p=u-o,g=d-l,x=f-c,h=e.values,m=e.id,y=t.side,A=p+(y?g:0),v=k=>A*k+(y?66:42)<=r-30&&(g+x)*k+62<=a-60,M=t.scale==="auto"?[10,5,2,1,.5,.2,.1,.05].find(v):Number(t.scale);if(!M||!v(M))throw Error("Las vistas no caben a esa escala. Usa escala autom\xE1tica, cambia de orientaci\xF3n o elige A3.");let w=[],_=(k,Y,ie="COTAS")=>w.push({kind:"line",a:k,b:Y,layer:ie}),b=(k,Y,ie,oe=3,re="ROTULO")=>w.push({kind:"text",a:[k,Y],value:String(ie),size:oe,layer:re}),P=(k,Y,ie,oe,re)=>{_([k,Y],[k+ie,Y],re),_([k+ie,Y],[k+ie,Y+oe],re),_([k+ie,Y+oe],[k,Y+oe],re),_([k,Y+oe],[k,Y],re)},T=20+(r-30-A*M-(y?30:0))/2+(y?g*M+30:0),C=56+(a-60-(g+x)*M-62)/2+10,L=C+g*M+30,z=(k,Y)=>[T+(k-o)*M,C+(Y-l)*M],I=(k,Y)=>[T+(k-o)*M,L+(Y-c)*M];function O(k,Y){for(let ie of["OCULTAS","CONTORNO"])for(let oe of n.views[k])oe.layer!==ie||ie==="OCULTAS"&&!t.hidden||(oe.kind==="line"?_(Y(...oe.a),Y(...oe.b),ie):w.push({kind:"circle",layer:ie,c:Y(...oe.c),r:oe.r*M}))}function G(k,Y,ie){_(k,[k[0]+1.65*Y+.44*ie,k[1]+1.65*ie-.44*Y]),_(k,[k[0]+1.65*Y-.44*ie,k[1]+1.65*ie+.44*Y])}function N(k,Y,ie,oe,re){let Ee=ie+oe,Qe=Math.sign(oe);for(let Le of[k,Y])_([Le,ie+Qe],[Le,Ee+Qe]);_([k,Ee],[Y,Ee]),G([k,Ee],1,0),G([Y,Ee],-1,0),b((k+Y)/2-re.length*.8,Ee+1,re,2.8,"COTAS")}function q(k,Y,ie,oe,re){let Ee=k+oe,Qe=Math.sign(oe);for(let Le of[Y,ie])_([k+Qe,Le],[Ee+Qe,Le]);_([Ee,Y],[Ee,ie]),G([Ee,Y],0,1),G([Ee,ie],0,-1),b(Ee+1,(Y+ie)/2+.5,re,2.8,"COTAS")}let H=[],J=m==="placa",Z=m==="calibre"&&t.index===1,he=["arandela","casquillo"].includes(m)||Z||m==="libre"&&h.base==="Cilindro";if(O("top",z),J){let k=Array.from({length:h.cols},(oe,re)=>(re+.5)*h.pitch),Y=(h.sink-h.bore)/2;for(let oe=0;oe<=k.length;oe++){let re=k[oe-1],Ee=k[oe],Qe=[[re===void 0?0:re+h.bore/2,0],[Ee===void 0?p:Ee-h.bore/2,0],[Ee===void 0?p:Ee-h.bore/2,h.height-Y],[Ee===void 0?p:Ee-h.sink/2,h.height],[re===void 0?0:re+h.sink/2,h.height],[re===void 0?0:re+h.bore/2,h.height-Y]].map(ke=>I(...ke));for(let ke=0;ke<Qe.length;ke++)_(Qe[ke],Qe[(ke+1)%Qe.length],"CONTORNO");let Le=Qe.map(([ke,Xe])=>Xe-ke);for(let ke=Math.ceil(Math.min(...Le)/2.8)*2.8;ke<Math.max(...Le);ke+=2.8){let Xe=[];Qe.forEach((te,me)=>{let de=Qe[(me+1)%Qe.length],Re=te[1]-te[0]-ke,ve=de[1]-de[0]-ke;if(Re>0!=ve>0){let Ze=Re/(Re-ve);Xe.push(te.map((Ue,rt)=>Ue+Ze*(de[rt]-Ue)))}}),Xe.length>=2&&_(Xe[0],Xe[1],"RAYADO")}}for(let oe of k){let[re]=z(oe,0);_([re,L-1.5],[re,L+x*M+1.5],"EJES"),_([re,C-1],[re,C+g*M+1],"EJES")}for(let oe=0;oe<h.rows;oe++){let[,re]=z(0,(oe+.5)*h.pitch);_([T-1,re],[T+p*M+1,re],"EJES")}let ie=z(0,h.pitch/2)[1];for(let oe of[T-6,T+p*M+6])_([oe,ie-5],[oe,ie],"CORTE"),G([oe,ie],0,-1),b(oe-1,ie-9,"A");_([T-7,ie],[T-1,ie],"CORTE"),_([T+p*M+1,ie],[T+p*M+7,ie],"CORTE"),H.push(h.cols+" \xD7 "+h.rows+" taladros pasantes \xD8"+Be(h.bore)+(Y>0?" \xB7 avellanado \xD8"+Be(h.sink)+" \xD7 90\xB0":""),"Primer centro X/Y: "+Be(h.pitch/2)+" / "+Be(h.pitch/2)+" mm desde izquierda y base de planta.","Paso X/Y: "+Be(h.pitch)+" mm entre centros consecutivos.")}else O("front",I);if(J){let k=h.pitch*M,Y=T+k/2,ie=T+(h.cols-.5)*k;k>=12&&(N(T,Y,C,-5,Be(h.pitch/2)),h.cols>1&&N(Y,Y+k,C,-5,Be(h.pitch)));let oe=ie-h.bore*M/2,re=ie+h.bore*M/2;re-oe>=9&&N(oe,re,L,-6,"\xD8"+Be(h.bore)),h.sink>h.bore&&h.sink*M>=10&&N(ie-h.sink*M/2,ie+h.sink*M/2,L+x*M,6,"\xD8"+Be(h.sink))}if(y){let k=T-30-g*M;O("side",(Y,ie)=>[k+(Y-l)*M,L+(ie-c)*M]),b(k,L+x*M+5,"Perfil derecho",2.7)}if(b(T,L+x*M+(J?13:5),J?"Corte A-A":"Alzado",2.7),b(T,C+g*M+4,"Planta",2.7),q(T+p*M,L,L+x*M,5,Be(x)),he?(N(T,T+p*M,L,-7,"\xD8"+Be(p)),m!=="libre"&&H.push(Z?"Pasador cil\xEDndrico de la galga.":"Taladro central pasante \xD8"+Be(h.bore)+" mm.")):m==="hex"?(Math.abs(p-h.flat)<.001?N(T,T+p*M,C+g*M/2,-g*M/2-6,Be(h.flat)):Math.abs(g-h.flat)<.001&&q(T+p*M/2,C,C+g*M,p*M/2+5,Be(h.flat)),H.push("Hex\xE1gono regular \xB7 entre caras "+Be(h.flat)+" mm.","Taladro central pasante \xD8"+Be(h.bore)+" mm.")):(N(T,T+p*M,C,J&&h.pitch*M>=12?-12:-7,Be(p)),q(T+p*M,C,C+g*M,J?10:5,Be(g))),he||m==="hex"){let k=T+p*M/2,Y=C+g*M/2;_([k,C-2],[k,C+g*M+2],"EJES"),_([T-2,Y],[T+p*M+2,Y],"EJES")}if(m==="llavero"&&H.push("Taladro \xD84 pasante; centro a 4 mm del borde izquierdo y a media anchura.","Texto: "+h.text+" \xB7 "+h.mode.toLowerCase()+" "+Be(h.depth)+" mm \xB7 cuerpo "+Be(h.height)+" mm.","DejaVu Sans, tama\xF1o nominal "+Be(h.font)+" mm; inicio del contorno a X=10 mm, centrado en Y."),m==="calibre"&&!Z&&H.push("Centros desde esquina inferior izquierda: X=7+12i (i=0\u20264); Y=7+12j (j=0,1).","\xD8 taladro = 5 + marca (mm); marcas 0,05 a 0,50 en orden de fila inferior a superior.","Base "+Be(h.height)+" mm; marcas en relieve 0,4 mm."),["caja","carcasa","corredera"].includes(m)&&H.push("Pared "+Be(h.wall)+" mm; holgura por lado "+Be(h.gap)+" mm.",h.closure?"Cierre: "+h.closure+(h.closure==="Tornillos"?" "+h.screw+" \xB7 "+h.insert:"")+"; montaje: "+h.mount+".":"Tapa guiada por los dos laterales."),m==="engranaje"&&H.push("Dentado recto \xB7 m\xF3dulo "+Be(h.module)+" mm \xB7 "+(t.index?h.mate:h.teeth)+" dientes \xB7 \xE1ngulo de presi\xF3n "+h.pressure+"\xB0.","Eje nominal \xD8"+Be(h.shaft)+" mm \xB7 "+h.key+"; juego tangencial de la pareja "+Be(h.lash)+" mm."),m==="bisagra"&&H.push("Eje \xD8"+Be(h.pin)+" mm; juego radial y separaci\xF3n axial por extremo "+Be(h.gap)+" mm."),m==="abrazadera"&&H.push("Tubo \xD8"+Be(h.tube)+" mm; asiento \xD8"+Be(h.tube+2*h.gap)+" mm; pared "+Be(h.wall)+" mm."),m==="organizador"&&H.push(h.cols+" columnas \xD7 "+h.rows+" filas; divisores y base "+Be(h.wall)+" mm."),m==="escuadra"&&H.push("Dos colisos de ancho "+Be(h.slot)+" mm; nervio y alas de espesor "+Be(h.wall)+" mm."),m==="puente"&&H.push("Luz "+Be(h.span)+" mm; altura libre "+Be(h.height)+" mm; cara inclinada "+Be(h.angle)+"\xB0 desde la vertical.","Pilares de 4 mm; base y tablero de 2 mm; profundidad 10 mm."),m==="termica"&&H.push(...t.index===0?["C\xE1mara entre tabiques "+Be(h.air)+" mm \xB7 paso de hilos "+Be(h.pass)+" \xD7 3,5 mm.","Ventana USB "+Be(h.usbW)+" \xD7 "+Be(h.usbH)+" mm.",...h.hold==="Pesta\xF1as"?["Placa fijada con dos pesta\xF1as de "+Be(h.tabW)+" \xD7 "+Be(h.tabT)+" mm \xB7 gancho "+Be(h.tabHook)+" mm."]:[]]:t.index===1?[h.grille==="Texto"?"Ventilaci\xF3n con texto calado \xAB"+h.vent_text+"\xBB de "+Be(h.ventSize)+" mm.":"Rejilla de "+h.grille.toLowerCase()+" \xB7 abertura "+Be(h.opening)+" mm"+(h.grille==="Ranuras"&&h.ventA?" \xB7 "+Be(h.ventA)+"\xB0":"")+".","Cierre "+h.fasten+"."]:["Tapa interior independiente \xB7 espesor "+Be(h.wall)+" mm."]),m==="garita"&&H.push("Tres pasos \xD8"+Be(h.rod)+" mm a 120\xB0 sobre c\xEDrculo \xD8"+Be(h.dia-23)+" mm.","Conjunto: "+h.count+" platos intermedios \xB7 paso vertical "+Be(h.spacing)+" mm."),m==="carril"&&H.push("Carril medido "+Be(h.rail)+" mm \xB7 ala "+Be(h.lip)+" mm.","Holgura por lado "+Be(h.gap)+" mm \xB7 solape del diente "+Be(h.catch)+" mm."),m==="libre"){let k=[["inner","\xE1ngulo interior"],["corner",h.base==="Perfil en L"?"puntas de las alas":"esquinas"],["top","borde superior"],["bottom","borde inferior"]].filter(([oe])=>h[oe]&&h[oe]!=="Sin borde").map(([oe,re])=>h[oe].toLowerCase()+" de "+Be(h[oe+"R"])+" mm en "+re),ie=[...h.wall===void 0?[]:["Espesor "+Be(h.wall)+" mm"+(h.floor===void 0?"":" \xB7 suelo "+Be(h.floor)+" mm")+"."],...k.length?["Bordes: "+k.join("; ")+"."]:[],...Xt(h).map(oe=>kt(h,oe)+": "+Ar(h,oe)+".")];H.push(...ie.length>4?[...ie.slice(0,3),"Hay "+(ie.length-3)+" operaciones m\xE1s, con todas sus cotas en la ficha t\xE9cnica."]:ie)}m==="viga"&&H.push("Secci\xF3n rectangular constante."),P(20,10,r-30,a-20,"MARCO");let Ie=r-10;return _([20,47],[Ie,47],"MARCO"),H.forEach((k,Y)=>b(23,43-Y*3.4,k,2.45)),_([20,31],[Ie,31],"MARCO"),_([20,20],[Ie,20],"ROTULO"),b(23,25,n.name,3.6),b(r*.56,25,t.format+" \xB7 "+ul(M)+" \xB7 mm \xB7 Primer diedro",3),b(23,15.7,"Autor: "+(t.author||"\u2014")+"   Grupo: "+(t.group||"\u2014"),2.6),b(23,11.8,"Material: "+(t.material||e.material)+"   Rev.: "+t.revision+"   Fecha: "+t.date,2.5),b(r*.56,15.7,"Tol. generales: "+(t.tolerance||"sin especificar"),2.45),{W:r,H:a,s:M,list:w}}var cm=`  0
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
`;var C_=n=>String(n).replace(/[<>&"]/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[e]),fs=n=>Number(n.toFixed(5));function um({W:n,H:e,list:t}){let i=t.map(s=>{let r='stroke="#15272c" stroke-width="'+nh[s.layer]+'" fill="none"'+(cl[s.layer]?' stroke-dasharray="'+cl[s.layer].join(" ")+'"':"");return s.kind==="line"?"<line "+r+' x1="'+s.a[0]+'" y1="'+(e-s.a[1])+'" x2="'+s.b[0]+'" y2="'+(e-s.b[1])+'"/>':s.kind==="circle"?"<circle "+r+' cx="'+s.c[0]+'" cy="'+(e-s.c[1])+'" r="'+s.r+'"/>':'<text x="'+s.a[0]+'" y="'+(e-s.a[1])+'" font-family="Arial,sans-serif" font-size="'+s.size+'">'+C_(s.value)+"</text>"});return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+n+" "+e+'" role="img" aria-label="Plano de fabricaci\xF3n"><rect width="100%" height="100%" fill="white"/>'+i.join("")+"</svg>"}function ih({s:n,list:e}){let t=65536,i=[];for(let s of e){let o=function(l,c){a.push(l,fs(c[0]/n),l+10,fs(c[1]/n),l+20,0)},r=s.kind.toUpperCase(),a=[0,r,5,(t++).toString(16),330,"17",100,"AcDbEntity",8,s.layer,48,1/n];r==="LINE"?(a.push(100,"AcDbLine"),o(10,s.a),o(11,s.b)):r==="CIRCLE"?(a.push(100,"AcDbCircle"),o(10,s.c),a.push(40,fs(s.r/n))):(a.push(100,"AcDbText"),o(10,s.a),a.push(40,fs(s.size/n),1,s.value.replace(/[\r\n]/g," "),100,"AcDbText")),i.push(a.join(`
`)+`
`)}return new Blob([cm.replace("__SEED__",t.toString(16)).replace("__ENTITIES__",()=>i.join(""))],{type:"application/dxf"})}function R_(n){let e={"\u2014":151,"\u2013":150,"\u2026":133};return Array.from(n,t=>"\\"+(e[t]??(t.charCodeAt(0)<256?t.charCodeAt(0):63)).toString(8).padStart(3,"0")).join("")}function I_({list:n}){let e=2.834645669291339,t=[e+" 0 0 "+e+" 0 0 cm"],i,s=r=>r.map(fs).join(" ");for(let r of n)if(i!==r.layer&&(i=r.layer,t.push(nh[i]+" w ["+(cl[i]||[]).join(" ")+"] 0 d")),r.kind==="line")t.push(s(r.a)+" m "+s(r.b)+" l S");else if(r.kind==="text")t.push("BT /F1 "+r.size+" Tf "+s(r.a)+" Td ("+R_(r.value)+") Tj ET");else{let[a,o]=r.c,l=r.r,c=l*.5522847498;t.push(s([a+l,o])+" m");for(let u of[[a+l,o+c,a+c,o+l,a,o+l],[a-c,o+l,a-l,o+c,a-l,o],[a-l,o-c,a-c,o-l,a,o-l],[a+c,o-l,a+l,o-c,a+l,o]])t.push(u.map(fs).join(" ")+" c");t.push("S")}return t.join(`
`)+`
`}function sh(n){let e=n.map((a,o)=>4+2*o+" 0 R").join(" "),t=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Count "+n.length+" /Kids ["+e+"] >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"];for(let a of n){let o=I_(a),l=72/25.4;t.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+fs(a.W*l)+" "+fs(a.H*l)+"] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(t.length+2)+" 0 R >>","<< /Length "+o.length+` >>
stream
`+o+"endstream")}let i=`%PDF-1.4
`,s=[0];for(let[a,o]of t.entries())s.push(i.length),i+=a+1+` 0 obj
`+o+`
endobj
`;let r=i.length;return i+=`xref
0 `+(t.length+1)+`
0000000000 65535 f 
`+s.slice(1).map(a=>String(a).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<< /Size `+(t.length+1)+` /Root 1 0 R >>
startxref
`+r+`
%%EOF
`,new Blob([i],{type:"application/pdf"})}var rh=n=>sh([n]);function dl(n,e,t,i,s){if(!Number.isFinite(n)||n<=0||!Number.isFinite(e)||e<=0)throw Error("Introduce una medida positiva en mm.");if(t===null!=(i===null))throw Error("Completa los dos l\xEDmites o deja ambos vac\xEDos.");if(t!==null&&(!Number.isFinite(t)||!Number.isFinite(i)||t<0||i<t))throw Error("Revisa el intervalo de aceptaci\xF3n.");if(s!==null&&(!Number.isFinite(s)||s<=0))throw Error("Introduce una incertidumbre expandida positiva o deja el campo vac\xEDo.");let r=e-n,a=1e-9,o="Sin l\xEDmites de aceptaci\xF3n";return t!==null&&(s===null?o=e>=t-a&&e<=i+a?"Dentro de l\xEDmites (lectura)":"Fuera de l\xEDmites (lectura)":e-s>=t-a&&e+s<=i+a?o="Intervalo de medida dentro de l\xEDmites":e+s<t-a||e-s>i+a?o="Intervalo de medida fuera de l\xEDmites":o="Indeterminado por incertidumbre"),{delta:r,absolute:Math.abs(r),relative:100*r/n,decision:o}}function hm(n,e){let t=n.values,i=[];function s(o,l,c,u,d,f="XY",p="longitud",g=0){i.push({key:o,label:l,n:c,a:u,b:d,plane:f,kind:p,part:g})}function r(o,l,c,u,d,f="agujero",p=0){s(o,l,c,[u-c/2,d],[u+c/2,d],"XY",f,p)}function a(o,l=0){s("height","Altura / espesor del cuerpo",o,[l,0],[l,o],"XZ","altura")}if(["casquillo","arandela","hex"].includes(n.id)){if(r("bore","Di\xE1metro interior",t.bore,0,0),t.outer)r("outer","Di\xE1metro exterior",t.outer,0,0,"exterior");else{let o=e[0].vertices.filter((f,p)=>p%3===0),l=1/0,c=-1/0;for(let f of o)l=Math.min(l,f),c=Math.max(c,f);let u=t.flat/2,d=Math.abs(c-l-t.flat)<.01;s("flat","Distancia entre caras",t.flat,d?[-u,0]:[0,-u],d?[u,0]:[0,u],"XY","exterior")}a(t.height)}if(n.id==="placa"){let o=t.pitch*t.cols,l=t.pitch*t.rows,c=t.pitch/2;s("length","Longitud X",o,[0,0],[o,0]),s("width","Anchura Y",l,[0,0],[0,l]),r("bore","Taladro pasante \xB7 medir por la cara inferior",t.bore,c,c),t.cols>1&&s("pitch","Paso X entre centros",t.pitch,[c,c],[c+t.pitch,c]),a(t.height)}if(n.id==="viga"&&(s("length","Longitud",t.length,[0,0],[t.length,0]),s("width","Ancho",t.width,[0,0],[0,t.width]),a(t.height)),n.id==="llavero"){let o=-1/0;for(let l=1;l<e[0].vertices.length;l+=3)o=Math.max(o,e[0].vertices[l]);r("bore","Agujero del llavero",4,4,o/2),a(t.height)}if(n.id==="libre"){t.base==="Hex\xE1gono"?s("flat","Distancia entre caras",t.flat,[0,-t.flat/2],[0,t.flat/2]):t.base!=="Cilindro"?(s("length","Largo",t.length,[0,t.width/2],[t.length,t.width/2]),s("width","Ancho",t.width,[t.length/2,0],[t.length/2,t.width])):r("outer","Di\xE1metro exterior",t.outer,0,0,"exterior"),t.base==="Perfil en L"&&s("wall","Espesor",t.wall,[0,0],[0,t.wall],"XZ","altura"),a(t.height);for(let o of Xt(t).filter(l=>t["op"+l+"_face"]===Ei(t.base)[0])){let l=Qn(t,o),[c,u]=tl(t,l)[0],d=kt(t,o);l.type==="Taladro"&&r("op"+o+"_d",d+" \xB7 di\xE1metro",l.d,c,u),l.type==="Hueco"&&(s("op"+o+"_w",d+" \xB7 medida en X",l.w,[c-l.w/2,u],[c+l.w/2,u],"XY","interior"),s("op"+o+"_l",d+" \xB7 medida en Y",l.l,[c,u-l.l/2],[c,u+l.l/2],"XY","interior")),l.type==="Saliente"&&l.form==="Cil\xEDndrico"?r("op"+o+"_d",d+" \xB7 di\xE1metro",l.d,c,u,"exterior"):l.type==="Saliente"&&(s("op"+o+"_w",d+" \xB7 medida en X",l.w,[c-l.w/2,u],[c+l.w/2,u]),s("op"+o+"_l",d+" \xB7 medida en Y",l.l,[c,u-l.l/2],[c,u+l.l/2]))}}if(n.id==="puente"&&(s("span","Luz libre entre pilares",t.span,[4,4],[4+t.span,4],"XZ","interior"),s("clear","Altura libre bajo el tablero",t.height,[5,2],[5,t.height+2],"XZ","altura")),n.id==="calibre"){r("pin","Di\xE1metro del pasador",5,69,12,"exterior",1);for(let o=0;o<10;o++){let l=(o+1)*.05;r("hole"+o,"Agujero \xB7 marca "+l.toFixed(2).replace(".",","),5+l,7+o%5*12,7+Math.floor(o/5)*12)}a(t.height)}if(n.id==="organizador"&&s("bay","Luz del primer compartimento X",t.cols===1?t.length-2*t.wall:t.length/t.cols-1.5*t.wall,[t.wall,t.wall],[t.cols===1?t.length-t.wall:t.length/t.cols-t.wall/2,t.wall],"XY","interior"),["carcasa","caja","corredera"].includes(n.id)&&s("wall","Pared del cuerpo",t.wall,[0,t.wall+1],[t.wall,t.wall+1],"XY","exterior"),n.id==="abrazadera"&&r("inner","Di\xE1metro interior de asiento",t.tube+2*t.gap,0,0),n.id==="escuadra"&&s("slot","Ancho del coliso",t.slot,[t.length*.5,t.width*.23-t.slot/2],[t.length*.5,t.width*.23+t.slot/2],"XY","interior"),n.id==="engranaje"&&s("face","Ancho de dentado",t.height,[0,0],[0,t.height],"XZ","altura"),n.id==="bisagra"&&s("leafspan","Longitud axial",t.height,[0,0],[0,t.height],"XZ","altura"),n.id==="termica"){let{divide:o,D:l}=zi(t),c=o+t.wall;s("air","Separaci\xF3n entre tabiques",t.air,[c,l*.3],[c+t.air,l*.3],"XY","interior"),s("pass","Ancho del paso de hilos",t.pass,[c,l/2-t.pass/2],[c,l/2+t.pass/2],"XY","interior")}if(n.id==="garita"&&(r("rod","Paso de varilla en la base",t.rod,t.dia/2-11.5,0),s("pitchZ","Altura del plato con separador",t.spacing,[t.dia+4,0],[t.dia+4,t.spacing],"XZ","altura",1)),n.id==="carril"){let o=t.rail/2+t.gap,l=2.8+t.arm+.3;s("jaw","Luz interior entre patillas",2*o,[-o,l],[o,l],"XY","interior"),s("tips","Boca entre dientes",t.rail-2*t.catch,[-t.rail/2+t.catch,l+t.lip+t.gap],[t.rail/2-t.catch,l+t.lip+t.gap],"XY","interior")}if(!i.length||n.placements||["organizador","caja","corredera","escuadra","bisagra","engranaje","abrazadera","termica","garita","carril"].includes(n.id))for(let[o,l]of e.entries()){let c=[1/0,1/0,1/0],u=[-1/0,-1/0,-1/0];for(let d=0;d<l.vertices.length;d++){let f=d%3;c[f]=Math.min(c[f],l.vertices[d]),u[f]=Math.max(u[f],l.vertices[d])}s("ancho"+o,l.name+" \xB7 extensi\xF3n X",u[0]-c[0],[c[0],(c[1]+u[1])/2],[u[0],(c[1]+u[1])/2],"XY","longitud",o),s("alto"+o,l.name+" \xB7 altura Z",u[2]-c[2],[c[0],c[2]],[c[0],u[2]],"XZ","altura",o)}return i}import{PROJECT as rA}from"./js/config.js";var pn=Uint8Array,zn=Uint16Array,hh=Int32Array,dh=new pn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),fh=new pn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),dm=new pn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_m=function(n,e){for(var t=new zn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new hh(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},ym=_m(dh,2),P_=ym.b,oh=ym.r;P_[28]=258,oh[258]=28;var vm=_m(fh,0),CE=vm.b,fm=vm.r,lh=new zn(32768);for(vt=0;vt<32768;++vt)ki=(vt&43690)>>1|(vt&21845)<<1,ki=(ki&52428)>>2|(ki&13107)<<2,ki=(ki&61680)>>4|(ki&3855)<<4,lh[vt]=((ki&65280)>>8|(ki&255)<<8)>>1;var ki,vt,za=(function(n,e,t){for(var i=n.length,s=0,r=new zn(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new zn(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new zn(1<<e);var l=15-e;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],u=e-n[s],d=a[n[s]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)o[lh[d]>>l]=c}else for(o=new zn(i),s=0;s<i;++s)n[s]&&(o[s]=lh[a[n[s]-1]++]>>15-n[s]);return o}),$s=new pn(288);for(vt=0;vt<144;++vt)$s[vt]=8;var vt;for(vt=144;vt<256;++vt)$s[vt]=9;var vt;for(vt=256;vt<280;++vt)$s[vt]=7;var vt;for(vt=280;vt<288;++vt)$s[vt]=8;var vt,fl=new pn(32);for(vt=0;vt<32;++vt)fl[vt]=5;var vt,D_=za($s,9,0);var L_=za(fl,5,0);var bm=function(n){return(n+7)/8|0},Sm=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new pn(n.subarray(e,t))};var N_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],pl=function(n,e,t){var i=new Error(e||N_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,pl),!t)throw i;return i};var Gi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Fa=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},ah=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(!s)return{t:Am,l:0};if(s==1){var a=new pn(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(M,w){return M.f-w.f}),t.push({s:-1,f:25001});var o=t[0],l=t[1],c=0,u=1,d=2;for(t[0]={s:-1,f:o.f+l.f,l:o,r:l};u!=s-1;)o=t[t[c].f<t[d].f?c++:d++],l=t[c!=u&&t[c].f<t[d].f?c++:d++],t[u++]={s:-1,f:o.f+l.f,l:o,r:l};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var p=new zn(f+1),g=ch(t[u-1],p,0);if(g>e){var i=0,x=0,h=g-e,m=1<<h;for(r.sort(function(w,_){return p[_.s]-p[w.s]||w.f-_.f});i<s;++i){var y=r[i].s;if(p[y]>e)x+=m-(1<<g-p[y]),p[y]=e;else break}for(x>>=h;x>0;){var A=r[i].s;p[A]<e?x-=1<<e-p[A]++-1:++i}for(;i>=0&&x;--i){var v=r[i].s;p[v]==e&&(--p[v],++x)}g=e}return{t:new pn(p),l:g}},ch=function(n,e,t){return n.s==-1?Math.max(ch(n.l,e,t+1),ch(n.r,e,t+1)):e[n.s]=t},pm=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new zn(++e),i=0,s=n[0],r=1,a=function(l){t[i++]=l},o=1;o<=e;++o)if(n[o]==s&&o!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(s),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(s);r=1,s=n[o]}return{c:t.subarray(0,i),n:e}},Ba=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},Mm=function(n,e,t){var i=t.length,s=bm(e+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},mm=function(n,e,t,i,s,r,a,o,l,c,u){Gi(e,u++,t),++s[256];for(var d=ah(s,15),f=d.t,p=d.l,g=ah(r,15),x=g.t,h=g.l,m=pm(f),y=m.c,A=m.n,v=pm(x),M=v.c,w=v.n,_=new zn(19),b=0;b<y.length;++b)++_[y[b]&31];for(var b=0;b<M.length;++b)++_[M[b]&31];for(var P=ah(_,7),T=P.t,C=P.l,L=19;L>4&&!T[dm[L-1]];--L);var z=c+5<<3,I=Ba(s,$s)+Ba(r,fl)+a,O=Ba(s,f)+Ba(r,x)+a+14+3*L+Ba(_,T)+2*_[16]+3*_[17]+7*_[18];if(l>=0&&z<=I&&z<=O)return Mm(e,u,n.subarray(l,l+c));var G,N,q,H;if(Gi(e,u,1+(O<I)),u+=2,O<I){G=za(f,p,0),N=f,q=za(x,h,0),H=x;var J=za(T,C,0);Gi(e,u,A-257),Gi(e,u+5,w-1),Gi(e,u+10,L-4),u+=14;for(var b=0;b<L;++b)Gi(e,u+3*b,T[dm[b]]);u+=3*L;for(var Z=[y,M],he=0;he<2;++he)for(var Ie=Z[he],b=0;b<Ie.length;++b){var k=Ie[b]&31;Gi(e,u,J[k]),u+=T[k],k>15&&(Gi(e,u,Ie[b]>>5&127),u+=Ie[b]>>12)}}else G=D_,N=$s,q=L_,H=fl;for(var b=0;b<o;++b){var Y=i[b];if(Y>255){var k=Y>>18&31;Fa(e,u,G[k+257]),u+=N[k+257],k>7&&(Gi(e,u,Y>>23&31),u+=dh[k]);var ie=Y&31;Fa(e,u,q[ie]),u+=H[ie],ie>3&&(Fa(e,u,Y>>5&8191),u+=fh[ie])}else Fa(e,u,G[Y]),u+=N[Y]}return Fa(e,u,G[256]),u+N[256]},O_=new hh([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Am=new pn(0),U_=function(n,e,t,i,s,r){var a=r.z||n.length,o=new pn(i+a+5*(1+Math.ceil(a/7e3))+s),l=o.subarray(i,o.length-s),c=r.l,u=(r.r||0)&7;if(e){u&&(l[0]=r.r>>3);for(var d=O_[e-1],f=d>>13,p=d&8191,g=(1<<t)-1,x=r.p||new zn(32768),h=r.h||new zn(g+1),m=Math.ceil(t/3),y=2*m,A=function(te){return(n[te]^n[te+1]<<m^n[te+2]<<y)&g},v=new hh(25e3),M=new zn(288),w=new zn(32),_=0,b=0,P=r.i||0,T=0,C=r.w||0,L=0;P+2<a;++P){var z=A(P),I=P&32767,O=h[z];if(x[I]=O,h[z]=I,C<=P){var G=a-P;if((_>7e3||T>24576)&&(G>423||!c)){u=mm(n,l,0,v,M,w,b,T,L,P-L,u),T=_=b=0,L=P;for(var N=0;N<286;++N)M[N]=0;for(var N=0;N<30;++N)w[N]=0}var q=2,H=0,J=p,Z=I-O&32767;if(G>2&&z==A(P-Z))for(var he=Math.min(f,G)-1,Ie=Math.min(32767,P),k=Math.min(258,G);Z<=Ie&&--J&&I!=O;){if(n[P+q]==n[P+q-Z]){for(var Y=0;Y<k&&n[P+Y]==n[P+Y-Z];++Y);if(Y>q){if(q=Y,H=Z,Y>he)break;for(var ie=Math.min(Z,Y-2),oe=0,N=0;N<ie;++N){var re=P-Z+N&32767,Ee=x[re],Qe=re-Ee&32767;Qe>oe&&(oe=Qe,O=re)}}}I=O,O=x[I],Z+=I-O&32767}if(H){v[T++]=268435456|oh[q]<<18|fm[H];var Le=oh[q]&31,ke=fm[H]&31;b+=dh[Le]+fh[ke],++M[257+Le],++w[ke],C=P+q,++_}else v[T++]=n[P],++M[n[P]]}}for(P=Math.max(P,C);P<a;++P)v[T++]=n[P],++M[n[P]];u=mm(n,l,c,v,M,w,b,T,L,P-L,u),c||(r.r=u&7|l[u/8|0]<<3,u-=7,r.h=h,r.p=x,r.i=P,r.w=C)}else{for(var P=r.w||0;P<a+c;P+=65535){var Xe=P+65535;Xe>=a&&(l[u/8|0]=c,Xe=a),u=Mm(l,u+1,n.subarray(P,Xe))}r.i=a}return Sm(o,0,i+bm(u)+s)},F_=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),B_=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=F_[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var z_=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),a=new pn(r.length+n.length);a.set(r),a.set(n,r.length),n=a,s.w=r.length}return U_(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},Em=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var an=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};function k_(n,e){return z_(n,e||{},0,0)}var Tm=function(n,e,t,i){for(var s in n){var r=n[s],a=e+s,o=i;Array.isArray(r)&&(o=Em(i,r[1]),r=r[0]),ArrayBuffer.isView(r)?t[a]=[r,o]:(t[a+="/"]=[new pn(0),o],Tm(r,a,t,i))}},gm=typeof TextEncoder<"u"&&new TextEncoder,G_=typeof TextDecoder<"u"&&new TextDecoder,H_=0;try{G_.decode(Am,{stream:!0}),H_=1}catch{}function Cr(n,e){if(e){for(var t=new pn(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(gm)return gm.encode(n);for(var s=n.length,r=new pn(n.length+(n.length>>1)),a=0,o=function(u){r[a++]=u},i=0;i<s;++i){if(a+5>r.length){var l=new pn(a+8+(s-i<<1));l.set(r),r=l}var c=n.charCodeAt(i);c<128||e?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|n.charCodeAt(++i)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return Sm(r,0,a)}var uh=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&pl(9),e+=i+4}return e},xm=function(n,e,t,i,s,r,a,o){var l=i.length,c=t.extra,u=o&&o.length,d=uh(c);an(n,e,a!=null?33639248:67324752),e+=4,a!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&pl(10),an(n,e,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,r!=-1&&(an(n,e,t.crc),an(n,e+4,r<0?-r-2:r),an(n,e+8,t.size)),an(n,e+12,l),an(n,e+14,d),e+=16,a!=null&&(an(n,e,u),an(n,e+6,t.attrs),an(n,e+10,a),e+=14),n.set(i,e),e+=l,d)for(var g in c){var x=c[g],h=x.length;an(n,e,+g),an(n,e+2,h),n.set(x,e+4),e+=4+h}return u&&(n.set(o,e),e+=u),e},V_=function(n,e,t,i,s){an(n,e,101010256),an(n,e+8,t),an(n,e+10,t),an(n,e+12,i),an(n,e+16,s)};function ph(n,e){e||(e={});var t={},i=[];Tm(n,"",t,e);var s=0,r=0;for(var a in t){var o=t[a],l=o[0],c=o[1],u=c.level==0?0:8,d=Cr(a),f=d.length,p=c.comment,g=p&&Cr(p),x=g&&g.length,h=uh(c.extra);f>65535&&pl(11);var m=u?k_(l,c):l,y=m.length,A=B_();A.p(l),i.push(Em(c,{size:l.length,crc:A.d(),c:m,f:d,m:g,u:f!=a.length||g&&p.length!=x,o:s,compression:u})),s+=30+f+h+y,r+=76+2*(f+h)+(x||0)+y}for(var v=new pn(r+22),M=s,w=r-s,_=0;_<i.length;++_){var d=i[_];xm(v,d.o,d,d.f,d.u,d.c.length);var b=30+d.f.length+uh(d.extra);v.set(d.c,d.o+b),xm(v,s,d,d.f,d.u,d.c.length,d.o,d.m),s+=16+b+(d.m?d.m.length:0)}return V_(v,s,i.length,w,M),v}var Cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},o0=0,Zh=1,l0=2;var Ao=1,c0=2,ra=3,Is=0,Rn=1,Nn=2,or=0,aa=1,Jh=2,Kh=3,Qh=4,u0=5;var lr=100,h0=101,d0=102,f0=103,p0=104,m0=200,g0=201,x0=202,_0=203,ed=204,td=205,y0=206,v0=207,b0=208,S0=209,M0=210,A0=211,E0=212,T0=213,w0=214,Gl=0,Hl=1,Vl=2,Vr=3,Wl=4,Xl=5,ql=6,Yl=7,nd=0,C0=1,R0=2,Di=0,id=1,sd=2,rd=3,ad=4,od=5,ld=6,cd=7;var ud=300,cr=301,oa=302,Sc=303,Mc=304,Wr=1e3,ni=1001,Xr=1002,Vt=1003,Ac=1004;var ur=1005;var on=1006,la=1007;var xi=1008;var On=1009,hd=1010,dd=1011,ca=1012,Ec=1013,_i=1014,yi=1015,vi=1016,Tc=1017,wc=1018,hr=1020,fd=35902,pd=35899,md=1021,gd=1022,Xn=1023,ji=1026,Qi=1027,xd=1028,Cc=1029,Ps=1030,Rc=1031;var Ic=1033,Eo=33776,To=33777,wo=33778,Co=33779,Pc=35840,Dc=35841,Lc=35842,Nc=35843,Oc=36196,Uc=37492,Fc=37496,Bc=37488,zc=37489,Ro=37490,kc=37491,Gc=37808,Hc=37809,Vc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,jc=37815,$c=37816,Zc=37817,Jc=37818,Kc=37819,Qc=37820,eu=37821,tu=36492,nu=36494,iu=36495,su=36283,ru=36284,Io=36285,au=36286;var tr=2300,qr=2301,zl=2302,zh=2303,kh=2400,Gh=2401,Hh=2402;var I0=3200;var ou=0,P0=1,bi="",Mn="srgb",Ja="srgb-linear",Ka="linear",Mt="srgb";var kl=7680;var D0=519,L0=512,N0=513,O0=514,_d=515,U0=516,F0=517,yd=518,vd=519,B0=35044;var bd="300 es",ii=2e3,Yr=2001;function W_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function X_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function z0(){let n=Qa("canvas");return n.style.display="block",n}var wm={},jr=null;function Sd(...n){let e="THREE."+n.shift();jr?jr("log",e,...n):console.log(e,...n)}function k0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=k0(n);let e="THREE."+n.shift();if(jr)jr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=k0(n);let e="THREE."+n.shift();if(jr)jr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qa(...n){let e=n.join(" ");e in wm||(wm[e]=!0,Ve(...n))}function G0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var H0={[Gl]:Gl,[Vl]:ql,[Wl]:Wl,[Vr]:Xl,[Hl]:Hl,[ql]:Vl,[Yl]:Yl,[Xl]:Vr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cm=1234567,Ya=Math.PI/180,$r=180/Math.PI;function dr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function Md(n,e){return(n%e+e)%e}function q_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Y_(n,e,t){return n!==e?(t-n)/(e-n):0}function ja(n,e,t){return(1-t)*n+t*e}function j_(n,e,t,i){return ja(n,e,1-Math.exp(-t*i))}function $_(n,e=1){return e-Math.abs(Md(n,e*2)-e)}function Z_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function J_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function K_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Q_(n,e){return n+Math.random()*(e-n)}function ey(n){return n*(.5-Math.random())}function ty(n){n!==void 0&&(Cm=n);let e=Cm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ny(n){return n*Ya}function iy(n){return n*$r}function sy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ry(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ad(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ay(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ed(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function V0(n,e){if(e.constructor===Float32Array)return n;let t=Ed(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function W0(n,e){if(e.constructor===Float32Array)return n;let t=Ed(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var fr={DEG2RAD:Ya,RAD2DEG:$r,generateUUID:dr,clamp:it,euclideanModulo:Md,mapLinear:q_,inverseLerp:Y_,lerp:ja,damp:j_,pingpong:$_,smoothstep:Z_,smootherstep:J_,randInt:K_,randFloat:Q_,randFloatSpread:ey,seededRandom:ty,degToRad:ny,radToDeg:iy,isPowerOfTwo:sy,ceilPowerOfTwo:ry,floorPowerOfTwo:Ad,setQuaternionFromProperEuler:ay,normalize:W0,denormalize:V0},pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==f||c!==p||u!==g){let h=l*f+c*p+u*g+d*x;h<0&&(f=-f,p=-p,g=-g,x=-x,h=-h);let m=1-o;if(h<.9995){let y=Math.acos(h),A=Math.sin(y);m=Math.sin(m*y)/A,o=Math.sin(o*y)/A,l=l*m+f*o,c=c*m+p*o,u=u*m+g*o,d=d*m+x*o}else{l=l*m+f*o,c=c*m+p*o,u=u*m+g*o,d=d*m+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*p-c*f,e[t+1]=l*g+u*f+c*d-o*p,e[t+2]=c*g+u*p+o*f-l*d,e[t+3]=u*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new F,Rm=new Tn,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],x=s[0],h=s[3],m=s[6],y=s[1],A=s[4],v=s[7],M=s[2],w=s[5],_=s[8];return r[0]=a*x+o*y+l*M,r[3]=a*h+o*A+l*w,r[6]=a*m+o*v+l*_,r[1]=c*x+u*y+d*M,r[4]=c*h+u*A+d*w,r[7]=c*m+u*v+d*_,r[2]=f*x+p*y+g*M,r[5]=f*h+p*A+g*w,r[8]=f*m+p*v+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*r,p=c*r-a*l,g=t*d+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return qa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(e,t)),this}rotate(e){return qa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return qa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new je,Im=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pm=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oy(){let n={enabled:!0,workingColorSpace:Ja,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ja]:{primaries:e,whitePoint:i,transfer:Ka,toXYZ:Im,fromXYZ:Pm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Im,fromXYZ:Pm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}var ft=oy();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rr,Zr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rr===void 0&&(Rr=Qa("canvas")),Rr.width=e.width,Rr.height=e.height;let s=Rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ly=0,$i=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xh(s[a].image)):r.push(xh(s[a]))}else r=xh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var cy=0,_h=new F,wn=class n extends gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ni,s=ni,r=on,a=xi,o=Xn,l=On,c=n.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=dr(),this.name="",this.source=new $i(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wr:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wr:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=ud;wn.DEFAULT_ANISOTROPY=1;var It=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],x=l[2],h=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-h)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+h)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,v=(p+1)/2,M=(m+1)/2,w=(u+f)/4,_=(d+x)/4,b=(g+h)/4;return A>v&&A>M?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=w/i,r=_/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=b/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=_/r,s=b/r),this.set(i,s,r,t),this}let y=Math.sqrt((h-g)*(h-g)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(h-g)/y,this.y=(d-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jl=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $i(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends jl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},eo=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,d,f,p,g,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,f,p,g,x,h)}set(e,t,i,s,r,a,o,l,c,u,d,f,p,g,x,h){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),a=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*d,g=c*u,x=c*d;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*d,g=c*u,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uy,e,hy)}lookAt(e,t,i){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),ps.crossVectors(i,kn),ps.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),ps.crossVectors(i,kn)),ps.normalize(),ml.crossVectors(kn,ps),s[0]=ps.x,s[4]=ml.x,s[8]=kn.x,s[1]=ps.y,s[5]=ml.y,s[9]=kn.y,s[2]=ps.z,s[6]=ml.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],x=i[6],h=i[10],m=i[14],y=i[3],A=i[7],v=i[11],M=i[15],w=s[0],_=s[4],b=s[8],P=s[12],T=s[1],C=s[5],L=s[9],z=s[13],I=s[2],O=s[6],G=s[10],N=s[14],q=s[3],H=s[7],J=s[11],Z=s[15];return r[0]=a*w+o*T+l*I+c*q,r[4]=a*_+o*C+l*O+c*H,r[8]=a*b+o*L+l*G+c*J,r[12]=a*P+o*z+l*N+c*Z,r[1]=u*w+d*T+f*I+p*q,r[5]=u*_+d*C+f*O+p*H,r[9]=u*b+d*L+f*G+p*J,r[13]=u*P+d*z+f*N+p*Z,r[2]=g*w+x*T+h*I+m*q,r[6]=g*_+x*C+h*O+m*H,r[10]=g*b+x*L+h*G+m*J,r[14]=g*P+x*z+h*N+m*Z,r[3]=y*w+A*T+v*I+M*q,r[7]=y*_+A*C+v*O+M*H,r[11]=y*b+A*L+v*G+M*J,r[15]=y*P+A*z+v*N+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],x=e[7],h=e[11],m=e[15],y=l*p-c*f,A=o*p-c*d,v=o*f-l*d,M=a*p-c*u,w=a*f-l*u,_=a*d-o*u;return t*(x*y-h*A+m*v)-i*(g*y-h*M+m*w)+s*(g*A-x*M+m*_)-r*(g*v-x*w+h*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],x=e[13],h=e[14],m=e[15],y=t*o-i*a,A=t*l-s*a,v=t*c-r*a,M=i*l-s*o,w=i*c-r*o,_=s*c-r*l,b=u*x-d*g,P=u*h-f*g,T=u*m-p*g,C=d*h-f*x,L=d*m-p*x,z=f*m-p*h,I=y*z-A*L+v*C+M*T-w*P+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(o*z-l*L+c*C)*O,e[1]=(s*L-i*z-r*C)*O,e[2]=(x*_-h*w+m*M)*O,e[3]=(f*w-d*_-p*M)*O,e[4]=(l*T-a*z-c*P)*O,e[5]=(t*z-s*T+r*P)*O,e[6]=(h*v-g*_-m*A)*O,e[7]=(u*_-f*v+p*A)*O,e[8]=(a*L-o*T+c*b)*O,e[9]=(i*T-t*L-r*b)*O,e[10]=(g*w-x*v+m*y)*O,e[11]=(d*v-u*w-p*y)*O,e[12]=(o*P-a*C-l*b)*O,e[13]=(t*C-i*P+s*b)*O,e[14]=(x*A-g*M-h*y)*O,e[15]=(u*M-d*A+f*y)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,f=r*c,p=r*u,g=r*d,x=a*u,h=a*d,m=o*d,y=l*c,A=l*u,v=l*d,M=i.x,w=i.y,_=i.z;return s[0]=(1-(x+m))*M,s[1]=(p+v)*M,s[2]=(g-A)*M,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(f+m))*w,s[6]=(h+y)*w,s[7]=0,s[8]=(g+A)*_,s[9]=(h-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ir.set(s[0],s[1],s[2]).length(),o=Ir.set(s[4],s[5],s[6]).length(),l=Ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,u=1/o,d=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,t.setFromRotationMatrix(fi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ii,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ii)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Yr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ii,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ii)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Yr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ir=new F,fi=new Et,uy=new F(0,0,0),hy=new F(1,1,1),ps=new F,ml=new F,kn=new F,Dm=new Et,Lm=new Tn,Zi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lm.setFromEuler(this),this.setFromQuaternion(Lm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dy=0,Nm=new F,Pr=new Tn,Hi=new Et,gl=new F,ka=new F,fy=new F,py=new Tn,Om=new F(1,0,0),Um=new F(0,1,0),Fm=new F(0,0,1),Bm={type:"added"},my={type:"removed"},Dr={type:"childadded",child:null},yh={type:"childremoved",child:null},ln=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Zi,i=new Tn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new je}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(Om,e)}rotateY(e){return this.rotateOnAxis(Um,e)}rotateZ(e){return this.rotateOnAxis(Fm,e)}translateOnAxis(e,t){return Nm.copy(e).applyQuaternion(this.quaternion),this.position.add(Nm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Om,e)}translateY(e){return this.translateOnAxis(Um,e)}translateZ(e){return this.translateOnAxis(Fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gl.copy(e):gl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ka,gl,this.up):Hi.lookAt(gl,ka,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(Hi),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bm),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(my),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bm),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,fy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,py,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new F(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},gy={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let h=t.getJointPose(x,i),m=this._getHandJoint(c,x);h!==null&&(m.matrix.fromArray(h.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=h.radius),m.visible=h!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},X0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},xl={h:0,s:0,l:0};function vh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=Md(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=vh(a,r,e+1/3),this.g=vh(a,r,e),this.b=vh(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let i=X0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return ft.workingToColorSpace(gn.copy(this),e),Math.round(it(gn.r*255,0,255))*65536+Math.round(it(gn.g*255,0,255))*256+Math.round(it(gn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(gn.copy(this),t);let i=gn.r,s=gn.g,r=gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Mn){ft.workingToColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,s=gn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(xl);let i=ja(ms.h,xl.h,t),s=ja(ms.s,xl.s,t),r=ja(ms.l,xl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new et;et.NAMES=X0;var vs=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new F,Vi=new F,bh=new F,Wi=new F,Lr=new F,Nr=new F,zm=new F,Sh=new F,Mh=new F,Ah=new F,Eh=new It,Th=new It,wh=new It,ys=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pi.subVectors(s,t),Vi.subVectors(i,t),bh.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(Vi),l=pi.dot(bh),c=Vi.dot(Vi),u=Vi.dot(bh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Eh.setScalar(0),Th.setScalar(0),wh.setScalar(0),Eh.fromBufferAttribute(e,t),Th.fromBufferAttribute(e,i),wh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Eh,r.x),a.addScaledVector(Th,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(e,t,i,s){return pi.subVectors(i,t),Vi.subVectors(e,t),pi.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),pi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Lr.subVectors(s,i),Nr.subVectors(r,i),Sh.subVectors(e,i);let l=Lr.dot(Sh),c=Nr.dot(Sh);if(l<=0&&c<=0)return t.copy(i);Mh.subVectors(e,s);let u=Lr.dot(Mh),d=Nr.dot(Mh);if(u>=0&&d<=u)return t.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Lr,a);Ah.subVectors(e,r);let p=Lr.dot(Ah),g=Nr.dot(Ah);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Nr,o);let h=u*g-p*d;if(h<=0&&d-u>=0&&p-g>=0)return zm.subVectors(r,s),o=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(zm,o);let m=1/(h+x+f);return a=x*m,o=f*m,t.copy(i).addScaledVector(Lr,a).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ri=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_l.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_l.copy(i.boundingBox)),_l.applyMatrix4(e.matrixWorld),this.union(_l)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ga),yl.subVectors(this.max,Ga),Or.subVectors(e.a,Ga),Ur.subVectors(e.b,Ga),Fr.subVectors(e.c,Ga),gs.subVectors(Ur,Or),xs.subVectors(Fr,Ur),Zs.subVectors(Or,Fr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Zs.z,Zs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Zs.z,0,-Zs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Zs.y,Zs.x,0];return!Ch(t,Or,Ur,Fr,yl)||(t=[1,0,0,0,1,0,0,0,1],!Ch(t,Or,Ur,Fr,yl))?!1:(vl.crossVectors(gs,xs),t=[vl.x,vl.y,vl.z],Ch(t,Or,Ur,Fr,yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new F,new F,new F,new F,new F,new F,new F,new F],mi=new F,_l=new ri,Or=new F,Ur=new F,Fr=new F,gs=new F,xs=new F,Zs=new F,Ga=new F,yl=new F,vl=new F,Js=new F;function Ch(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Js.fromArray(n,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),u=i.dot(Js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ht=new F,bl=new pe,xy=0,tn=class extends gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=B0,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=e!==void 0?Ed(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix3(e),this.setXY(t,bl.x,bl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):V0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):W0(e,this.array)}};var no=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var io=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ut=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},_y=new ri,Ha=new F,Rh=new F,nr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_y.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ha,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(Rh)),this.expandByPoint(Ha.copy(e.center).sub(Rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yy=0,ti=new Et,Ih=new ln,Br=new F,Gn=new ri,Va=new ri,en=new F,Cn=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W_(e)?io:no)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Ih.lookAt(e),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Gn.min,Va.min),Gn.expandByPoint(en),en.addVectors(Gn.max,Va.max),Gn.expandByPoint(en)):(Gn.expandByPoint(Va.min),Gn.expandByPoint(Va.max))}Gn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)en.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(e,c),en.add(Br)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new F,l[P]=new F;let u=new F,d=new F,f=new F,p=new pe,g=new pe,x=new pe,h=new F,m=new F;function y(P,T,C){c[P]=c[T]=c[C]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),p.fromBufferAttribute(r,P),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),d.sub(u),f.sub(u),g.sub(p),x.sub(p);let L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(h.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(L),m.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(L),o[P].add(h),o[T].add(h),o[C].add(h),l[P].add(m),l[T].add(m),l[C].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,T=A.length;P<T;++P){let C=A[P],L=C.start,z=C.count;for(let I=L,O=L+z;I<O;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new F,M=new F,w=new F,_=new F;function b(P){w.fromBufferAttribute(s,P),_.copy(w);let T=o[P];v.copy(T),v.sub(w.multiplyScalar(w.dot(T))).normalize(),M.crossVectors(_,T);let L=M.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,T=i.count;P<T;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,d=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),h=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,h),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,h),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,h=l.length;x<h;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[p++]}return new tn(f,u,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ph=new F,vy=new F,by=new je,An=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ph.subVectors(i,t).cross(vy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||by.getNormalMatrix(e),s=this.coplanarPoint(Ph).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sy=0,Ji=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=aa,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ed,this.blendDst=td,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new An().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qi=new F,Dh=new F,Sl=new F,Ml=new F,ir=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Dh.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),Ml.copy(this.origin).sub(Dh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sl),o=Ml.dot(this.direction),l=-Ml.dot(Sl),c=Ml.lengthSq(),u=Math.abs(1-a*a),d,f,p,g;if(u>0)if(d=a*l-o,f=a*o-l,g=r*u,d>=0)if(f>=-g)if(f<=g){let x=1/u;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Dh).addScaledVector(Sl,f),p}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,h=t.z-a.z,m=i.x-a.x,y=i.y-a.y,A=i.z-a.z,v=Math.abs(l),M=Math.abs(c),w=Math.abs(u),_,b,P,T,C,L,z,I,O,G,N,q;if(v>=M&&v>=w?(P=l,L=d,O=g,q=m,l>=0?(_=c,b=u,T=f,C=p,z=x,I=h,G=y,N=A):(_=u,b=c,T=p,C=f,z=h,I=x,G=A,N=y)):M>=w?(P=c,L=f,O=x,q=y,c>=0?(_=u,b=l,T=p,C=d,z=h,I=g,G=A,N=m):(_=l,b=u,T=d,C=p,z=g,I=h,G=m,N=A)):(P=u,L=p,O=h,q=A,u>=0?(_=l,b=c,T=d,C=f,z=g,I=x,G=m,N=y):(_=c,b=l,T=f,C=d,z=x,I=g,G=y,N=m)),P===0)return null;let H=_/P,J=b/P,Z=1/P,he=T-H*L,Ie=C-J*L,k=z-H*O,Y=I-J*O,ie=G-H*q,oe=N-J*q,re=ie*Y-oe*k,Ee=he*oe-Ie*ie,Qe=k*Ie-Y*he;if(s){if(re<0||Ee<0||Qe<0)return null}else if((re<0||Ee<0||Qe<0)&&(re>0||Ee>0||Qe>0))return null;let Le=re+Ee+Qe;if(Le===0)return null;let ke=Z*(re*L+Ee*O+Qe*q);return(Le>0?ke<0:ke>0)?null:this.at(ke/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zl=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},km=new Et,Ks=new ir,Al=new nr,Gm=new F,El=new F,Tl=new F,wl=new F,Lh=new F,Cl=new F,Hm=new F,Rl=new F,Ln=class extends ln{constructor(e=new Cn,t=new Zl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Cl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Lh.fromBufferAttribute(d,e),a?Cl.addScaledVector(Lh,u):Cl.addScaledVector(Lh.sub(t),u))}t.add(Cl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(Al.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Al,Gm)===null||Ks.origin.distanceToSquared(Gm)>(e.far-e.near)**2))&&(km.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(km),!(i.boundingBox!==null&&Ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let h=f[g],m=a[h.materialIndex],y=Math.max(h.start,p.start),A=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let v=y,M=A;v<M;v+=3){let w=o.getX(v),_=o.getX(v+1),b=o.getX(v+2);s=Il(this,m,e,i,c,u,d,w,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let h=g,m=x;h<m;h+=3){let y=o.getX(h),A=o.getX(h+1),v=o.getX(h+2);s=Il(this,a,e,i,c,u,d,y,A,v),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let h=f[g],m=a[h.materialIndex],y=Math.max(h.start,p.start),A=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let v=y,M=A;v<M;v+=3){let w=v,_=v+1,b=v+2;s=Il(this,m,e,i,c,u,d,w,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let h=g,m=x;h<m;h+=3){let y=h,A=h+1,v=h+2;s=Il(this,a,e,i,c,u,d,y,A,v),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function My(n,e,t,i,s,r,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Is,o),l===null)return null;Rl.copy(o),Rl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rl);return c<t.near||c>t.far?null:{distance:c,point:Rl.clone(),object:n}}function Il(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,El),n.getVertexPosition(l,Tl),n.getVertexPosition(c,wl);let u=My(n,e,t,i,El,Tl,wl,Hm);if(u){let d=new F;ys.getBarycoord(Hm,El,Tl,wl,d),s&&(u.uv=ys.getInterpolatedAttribute(s,o,l,c,d,new pe)),r&&(u.uv1=ys.getInterpolatedAttribute(r,o,l,c,d,new pe)),a&&(u.normal=ys.getInterpolatedAttribute(a,o,l,c,d,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};ys.getNormal(El,Tl,wl,f.normal),u.face=f,u.barycoord=d}return u}var Jl=class extends wn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Vt,u=Vt,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qs=new nr,Ay=new pe(.5,.5),Pl=new F,bs=class{constructor(e=new An,t=new An,i=new An,s=new An,r=new An,a=new An){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],p=r[7],g=r[8],x=r[9],h=r[10],m=r[11],y=r[12],A=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-a,p-u,m-g,M-y).normalize(),s[1].setComponents(c+a,p+u,m+g,M+y).normalize(),s[2].setComponents(c+o,p+d,m+x,M+A).normalize(),s[3].setComponents(c-o,p-d,m-x,M-A).normalize(),i)s[4].setComponents(l,f,h,v).normalize(),s[5].setComponents(c-l,p-f,m-h,M-v).normalize();else if(s[4].setComponents(c-l,p-f,m-h,M-v).normalize(),t===ii)s[5].setComponents(c+l,p+f,m+h,M+v).normalize();else if(t===Yr)s[5].setComponents(l,f,h,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);let t=Ay.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Pl.x=s.normal.x>0?e.max.x:e.min.x,Pl.y=s.normal.y>0?e.max.y:e.min.y,Pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vm=new Et,Kl=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new bs),i[s].setFromProjectionMatrix(Vm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ss=class extends Ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ql=new F,ec=new F,Wm=new Et,Wa=new ir,Dl=new nr,Nh=new F,Xm=new F,Kr=class extends ln{constructor(e=new Cn,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ql.fromBufferAttribute(t,s-1),ec.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ql.distanceTo(ec);e.setAttribute("lineDistance",new Ut(i,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;Wm.copy(s).invert(),Wa.copy(e.ray).applyMatrix4(Wm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,h=g-1;x<h;x+=c){let m=u.getX(x),y=u.getX(x+1),A=Ll(this,e,Wa,l,m,y,x);A&&t.push(A)}if(this.isLineLoop){let x=u.getX(g-1),h=u.getX(p),m=Ll(this,e,Wa,l,x,h,g-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=p,h=g-1;x<h;x+=c){let m=Ll(this,e,Wa,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ll(this,e,Wa,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ll(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Ql.fromBufferAttribute(o,s),ec.fromBufferAttribute(o,r),t.distanceSqToSegment(Ql,ec,Nh,Xm)>i)return;Nh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Nh);if(!(c<e.near||c>e.far))return{distance:c,point:Xm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var qm=new F,Ym=new F,Qr=class extends Kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)qm.fromBufferAttribute(t,s),Ym.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qm.distanceTo(Ym);e.setAttribute("lineDistance",new Ut(i,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ms=class extends wn{constructor(e=[],t,i,s,r,a,o,l,c,u,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var so=class extends wn{constructor(e=[],t=cr,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ki=class extends wn{constructor(e,t,i=_i,s,r,a,o=Vt,l=Vt,c,u=ji,d=1){if(u!==ji&&u!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ro=class extends Ki{constructor(e,t=_i,i=cr,s,r,a=Vt,o=Vt,l,c=ji){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ao=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},As=class n extends Cn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(d,2));function g(x,h,m,y,A,v,M,w,_,b,P){let T=v/_,C=M/b,L=v/2,z=M/2,I=w/2,O=_+1,G=b+1,N=0,q=0,H=new F;for(let J=0;J<G;J++){let Z=J*C-z;for(let he=0;he<O;he++){let Ie=he*T-L;H[x]=Ie*y,H[h]=Z*A,H[m]=I,c.push(H.x,H.y,H.z),H[x]=0,H[h]=0,H[m]=w>0?1:-1,u.push(H.x,H.y,H.z),d.push(he/_),d.push(1-J/b),N+=1}}for(let J=0;J<b;J++)for(let Z=0;Z<_;Z++){let he=f+Z+O*J,Ie=f+Z+O*(J+1),k=f+(Z+1)+O*(J+1),Y=f+(Z+1)+O*J;l.push(he,Ie,Y),l.push(Ie,k,Y),q+=6}o.addGroup(p,q,P),p+=q,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],r=[],a=[],o=new F,l=new Et;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(it(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(it(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ea=class extends Vn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tc=class extends ea{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var jm=new F,$m=new F,Oh=new Td,Uh=new Td,Fh=new Td,nc=class extends Vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($m.subVectors(s[0],s[1]).add(s[0]),c=$m);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(jm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=jm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),h=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),h<1e-4&&(h=x),Oh.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,x,h),Uh.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,x,h),Fh.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,x,h)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Uh.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Fh.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Oh.calc(l),Uh.calc(l),Fh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zm(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Ey(n,e){let t=1-n;return t*t*e}function Ty(n,e){return 2*(1-n)*n*e}function wy(n,e){return n*n*e}function $a(n,e,t,i){return Ey(n,e)+Ty(n,t)+wy(n,i)}function Cy(n,e){let t=1-n;return t*t*t*e}function Ry(n,e){let t=1-n;return 3*t*t*n*e}function Iy(n,e){return 3*(1-n)*n*n*e}function Py(n,e){return n*n*n*e}function Za(n,e,t,i,s){return Cy(n,e)+Ry(n,t)+Iy(n,i)+Py(n,s)}var oo=class extends Vn{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Vn{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y),Za(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends Vn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Vn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends Vn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($a(e,s.x,r.x,a.x),$a(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends Vn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($a(e,s.x,r.x,a.x),$a(e,s.y,r.y,a.y),$a(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Zm(o,l.x,c.x,u.x,d.x),Zm(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Vh=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:nc,CubicBezierCurve:oo,CubicBezierCurve3:ic,EllipseCurve:ea,LineCurve:lo,LineCurve3:sc,QuadraticBezierCurve:co,QuadraticBezierCurve3:rc,SplineCurve:uo}),ac=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Vh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},sr=class extends ac{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new lo(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new co(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new oo(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new uo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ea(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ta=class extends sr{constructor(e){super(e),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new sr().fromJSON(s))}return this}};function Dy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=q0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Fy(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let f=t;f<s;f+=t){let p=n[f],g=n[f+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return ho(r,a,t,o,l,c,0),a}function q0(n,e,t,i,s){let r;if(s===jy(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Jm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Jm(a/i|0,n[a],n[a+1],r);return r&&na(r,r.next)&&(po(r),r=r.next),r}function rr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(na(t,t.next)||Lt(t.prev,t,t.next)===0)){if(po(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ho(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Hy(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ny(n,i,s,r):Ly(n)){e.push(l.i,n.i,c.i),po(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Oy(rr(n),e),ho(n,e,t,i,s,r,2)):a===2&&Uy(n,e,t,i,s,r):ho(rr(n),e,t,i,s,r,1);break}}}function Ly(n){let e=n.prev,t=n,i=n.next;if(Lt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=p&&Xa(s,o,r,l,a,c,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ny(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Lt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),g=Math.min(u,d,f),x=Math.max(o,l,c),h=Math.max(u,d,f),m=Wh(p,g,e,t,i),y=Wh(x,h,e,t,i),A=n.prevZ,v=n.nextZ;for(;A&&A.z>=m&&v&&v.z<=y;){if(A.x>=p&&A.x<=x&&A.y>=g&&A.y<=h&&A!==s&&A!==a&&Xa(o,u,l,d,c,f,A.x,A.y)&&Lt(A.prev,A,A.next)>=0||(A=A.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=h&&v!==s&&v!==a&&Xa(o,u,l,d,c,f,v.x,v.y)&&Lt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;A&&A.z>=m;){if(A.x>=p&&A.x<=x&&A.y>=g&&A.y<=h&&A!==s&&A!==a&&Xa(o,u,l,d,c,f,A.x,A.y)&&Lt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=h&&v!==s&&v!==a&&Xa(o,u,l,d,c,f,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Oy(n,e){let t=n;do{let i=t.prev,s=t.next.next;!na(i,s)&&j0(i,t,t.next,s)&&fo(i,s)&&fo(s,i)&&(e.push(i.i,t.i,s.i),po(t),po(t.next),t=n=s),t=t.next}while(t!==n);return rr(t)}function Uy(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xy(a,o)){let l=$0(a,o);a=rr(a,a.next),l=rr(l,l.next),ho(a,e,t,i,s,r,0),ho(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Fy(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=q0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Wy(c))}s.sort(By);for(let r=0;r<s.length;r++)t=zy(s[r],t);return t}function By(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function zy(n,e){let t=ky(n,e);if(!t)return e;let i=$0(t,n);return rr(i,i.next),rr(t,t.next)}function ky(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(na(n,t))return t;do{if(na(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Y0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);fo(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Gy(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Gy(n,e){return Lt(n.prev,n,e.prev)<0&&Lt(e.next,n,n.next)<0}function Hy(n,e,t,i){let s=n;do s.z===0&&(s.z=Wh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Vy(s)}function Vy(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Wh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Wy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Y0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Xa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Y0(n,e,t,i,s,r,a,o)}function Xy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!qy(n,e)&&(fo(n,e)&&fo(e,n)&&Yy(n,e)&&(Lt(n.prev,n,e.prev)||Lt(n,e.prev,e))||na(n,e)&&Lt(n.prev,n,n.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function na(n,e){return n.x===e.x&&n.y===e.y}function j0(n,e,t,i){let s=Ol(Lt(n,e,t)),r=Ol(Lt(n,e,i)),a=Ol(Lt(t,i,n)),o=Ol(Lt(t,i,e));return!!(s!==r&&a!==o||s===0&&Nl(n,t,e)||r===0&&Nl(n,i,e)||a===0&&Nl(t,n,i)||o===0&&Nl(t,e,i))}function Nl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ol(n){return n>0?1:n<0?-1:0}function qy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&j0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function fo(n,e){return Lt(n.prev,n,n.next)<0?Lt(n,e,n.next)>=0&&Lt(n,n.prev,e)>=0:Lt(n,e,n.prev)<0||Lt(n,n.next,e)<0}function Yy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function $0(n,e){let t=Xh(n.i,n.x,n.y),i=Xh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Jm(n,e,t,i){let s=Xh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function po(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jy(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var qh=class{static triangulate(e,t,i=2){return Dy(e,t,i)}},er=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Km(e),Qm(i,e);let a=e.length;t.forEach(Km);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Qm(i,t[l]);let o=qh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Km(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Qm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var mo=class n extends Cn{constructor(e=new ta([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:$y,A,v=!1,M,w,_,b;if(m){A=m.getSpacedPoints(u),v=!0,f=!1;let te=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(u,te),w=new F,_=new F,b=new F}f||(h=0,p=0,g=0,x=0);let P=o.extractPoints(c),T=P.shape,C=P.holes;if(!er.isClockWise(T)){T=T.reverse();for(let te=0,me=C.length;te<me;te++){let de=C[te];er.isClockWise(de)&&(C[te]=de.reverse())}}function z(te){let de=10000000000000001e-36,Re=te[0];for(let ve=1;ve<=te.length;ve++){let Ze=ve%te.length,Ue=te[Ze],rt=Ue.x-Re.x,ut=Ue.y-Re.y,xt=rt*rt+ut*ut,B=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Re.x),Math.abs(Re.y)),Bt=de*B*B;if(xt<=Bt){te.splice(Ze,1),ve--;continue}Re=Ue}}z(T),C.forEach(z);let I=C.length,O=T;for(let te=0;te<I;te++){let me=C[te];T=T.concat(me)}function G(te,me,de){return me||qe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(me,de)}let N=T.length;function q(te,me,de){let Re,ve,Ze,Ue=te.x-me.x,rt=te.y-me.y,ut=de.x-te.x,xt=de.y-te.y,B=Ue*Ue+rt*rt,Bt=Ue*xt-rt*ut;if(Math.abs(Bt)>Number.EPSILON){let ot=Math.sqrt(B),Tt=Math.sqrt(ut*ut+xt*xt),Se=me.x-rt/ot,Nt=me.y+Ue/ot,He=de.x-xt/Tt,Ye=de.y+ut/Tt,R=((He-Se)*xt-(Ye-Nt)*ut)/(Ue*xt-rt*ut);Re=Se+Ue*R-te.x,ve=Nt+rt*R-te.y;let S=Re*Re+ve*ve;if(S<=2)return new pe(Re,ve);Ze=Math.sqrt(S/2)}else{let ot=!1;Ue>Number.EPSILON?ut>Number.EPSILON&&(ot=!0):Ue<-Number.EPSILON?ut<-Number.EPSILON&&(ot=!0):Math.sign(rt)===Math.sign(xt)&&(ot=!0),ot?(Re=-rt,ve=Ue,Ze=Math.sqrt(B)):(Re=Ue,ve=rt,Ze=Math.sqrt(B/2))}return new pe(Re/Ze,ve/Ze)}let H=[];for(let te=0,me=O.length,de=me-1,Re=te+1;te<me;te++,de++,Re++)de===me&&(de=0),Re===me&&(Re=0),H[te]=q(O[te],O[de],O[Re]);let J=[],Z,he=H.concat();for(let te=0,me=I;te<me;te++){let de=C[te];Z=[];for(let Re=0,ve=de.length,Ze=ve-1,Ue=Re+1;Re<ve;Re++,Ze++,Ue++)Ze===ve&&(Ze=0),Ue===ve&&(Ue=0),Z[Re]=q(de[Re],de[Ze],de[Ue]);J.push(Z),he=he.concat(Z)}let Ie;if(h===0)Ie=er.triangulateShape(O,C);else{let te=[],me=[];for(let de=0;de<h;de++){let Re=de/h,ve=p*Math.cos(Re*Math.PI/2),Ze=g*Math.sin(Re*Math.PI/2)+x;for(let Ue=0,rt=O.length;Ue<rt;Ue++){let ut=G(O[Ue],H[Ue],Ze);Ee(ut.x,ut.y,-ve),Re===0&&te.push(ut)}for(let Ue=0,rt=I;Ue<rt;Ue++){let ut=C[Ue];Z=J[Ue];let xt=[];for(let B=0,Bt=ut.length;B<Bt;B++){let ot=G(ut[B],Z[B],Ze);Ee(ot.x,ot.y,-ve),Re===0&&xt.push(ot)}Re===0&&me.push(xt)}}Ie=er.triangulateShape(te,me)}let k=Ie.length,Y=g+x;for(let te=0;te<N;te++){let me=f?G(T[te],he[te],Y):T[te];v?(_.copy(M.normals[0]).multiplyScalar(me.x),w.copy(M.binormals[0]).multiplyScalar(me.y),b.copy(A[0]).add(_).add(w),Ee(b.x,b.y,b.z)):Ee(me.x,me.y,0)}for(let te=1;te<=u;te++)for(let me=0;me<N;me++){let de=f?G(T[me],he[me],Y):T[me];v?(_.copy(M.normals[te]).multiplyScalar(de.x),w.copy(M.binormals[te]).multiplyScalar(de.y),b.copy(A[te]).add(_).add(w),Ee(b.x,b.y,b.z)):Ee(de.x,de.y,d/u*te)}for(let te=h-1;te>=0;te--){let me=te/h,de=p*Math.cos(me*Math.PI/2),Re=g*Math.sin(me*Math.PI/2)+x;for(let ve=0,Ze=O.length;ve<Ze;ve++){let Ue=G(O[ve],H[ve],Re);Ee(Ue.x,Ue.y,d+de)}for(let ve=0,Ze=C.length;ve<Ze;ve++){let Ue=C[ve];Z=J[ve];for(let rt=0,ut=Ue.length;rt<ut;rt++){let xt=G(Ue[rt],Z[rt],Re);v?Ee(xt.x,xt.y+A[u-1].y,A[u-1].x+de):Ee(xt.x,xt.y,d+de)}}}ie(),oe();function ie(){let te=s.length/3;if(f){let me=0,de=N*me;for(let Re=0;Re<k;Re++){let ve=Ie[Re];Qe(ve[2]+de,ve[1]+de,ve[0]+de)}me=u+h*2,de=N*me;for(let Re=0;Re<k;Re++){let ve=Ie[Re];Qe(ve[0]+de,ve[1]+de,ve[2]+de)}}else{for(let me=0;me<k;me++){let de=Ie[me];Qe(de[2],de[1],de[0])}for(let me=0;me<k;me++){let de=Ie[me];Qe(de[0]+N*u,de[1]+N*u,de[2]+N*u)}}i.addGroup(te,s.length/3-te,0)}function oe(){let te=s.length/3,me=0;re(O,me),me+=O.length;for(let de=0,Re=C.length;de<Re;de++){let ve=C[de];re(ve,me),me+=ve.length}i.addGroup(te,s.length/3-te,1)}function re(te,me){let de=te.length;for(;--de>=0;){let Re=de,ve=de-1;ve<0&&(ve=te.length-1);for(let Ze=0,Ue=u+h*2;Ze<Ue;Ze++){let rt=N*Ze,ut=N*(Ze+1),xt=me+Re+rt,B=me+ve+rt,Bt=me+ve+ut,ot=me+Re+ut;Le(xt,B,Bt,ot)}}}function Ee(te,me,de){l.push(te),l.push(me),l.push(de)}function Qe(te,me,de){ke(te),ke(me),ke(de);let Re=s.length/3,ve=y.generateTopUV(i,s,Re-3,Re-2,Re-1);Xe(ve[0]),Xe(ve[1]),Xe(ve[2])}function Le(te,me,de,Re){ke(te),ke(me),ke(Re),ke(me),ke(de),ke(Re);let ve=s.length/3,Ze=y.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);Xe(Ze[0]),Xe(Ze[1]),Xe(Ze[3]),Xe(Ze[1]),Xe(Ze[2]),Xe(Ze[3])}function ke(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function Xe(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Zy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vh[s.type]().fromJSON(s)),new n(i,e.options)}},$y={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],h=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-d),new pe(f,1-g),new pe(x,1-m)]:[new pe(o,1-l),new pe(u,1-d),new pe(p,1-g),new pe(h,1-m)]}};function Zy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var go=class n extends Cn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,p=[],g=[],x=[],h=[];for(let m=0;m<u;m++){let y=m*f-a;for(let A=0;A<c;A++){let v=A*d-r;g.push(v,-y,0),x.push(0,0,1),h.push(A/o),h.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let A=y+c*m,v=y+c*(m+1),M=y+1+c*(m+1),w=y+1+c*m;p.push(A,v,w),p.push(v,M,w)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(e0(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(e0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function xn(n){let e={};for(let t=0;t<n.length;t++){let i=pr(n[t]);for(let s in i)e[s]=i[s]}return e}function e0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Z0={clone:pr,merge:xn},Ky=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ky,this.fragmentShader=Qy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Jy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new It().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oc=class extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ar=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var lc=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=I0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Es=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends Es{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gh:r=e,o=2*t-i;break;case Hh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:a=e,l=2*i-t;break;case Hh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,h=x*g,m=-f*h+2*f*x-f*g,y=(1+f)*h+(-1.5-2*f)*x+(-.5+f)*g+1,A=(-1-p)*h+(1.5+p)*x+.5*g,v=p*h-p*x;for(let M=0;M!==o;++M)r[M]=m*a[u+M]+y*a[c+M]+A*a[l+M]+v*a[d+M];return r}},hc=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},dc=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fc=class extends Es{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),x=1-g;for(let h=0;h!==o;++h)r[h]=a[c+h]*x+a[l+h]*g;return r}let f=o*2,p=e-1;for(let g=0;g!==o;++g){let x=a[c+g],h=a[l+g],m=p*f+g*2,y=d[m],A=d[m+1],v=e*f+g*2,M=u[v],w=u[v+1],_=tv(i,t,y,M,s);r[g]=J0(_,x,A,w,h)}return r}};function J0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ev(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function tv(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=J0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=ev(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Wn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zr(t,this.TimeBufferType),this.values=zr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zr(e.times,Array),values:zr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ul(e.settings)&&(i.settings={inTangents:zr(e.settings.inTangents,Array),outTangents:zr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break;case zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return zl;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ul(this.settings)&&(t0(this.settings.inTangents,e),t0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ul(this.settings)&&(n0(this.settings.inTangents,e),n0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&X_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,f=d-i,p=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function t0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function n0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=qr;var Ts=class extends Wn{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=tr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}};pc.prototype.ValueTypeName="color";var mc=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}};mc.prototype.ValueTypeName="number";var gc=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xo=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Wn{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=tr;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}};xc.prototype.ValueTypeName="vector";var _c=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},K0=new _c,yc=class{constructor(e){this.manager=e!==void 0?e:K0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yo=class extends _o{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bh=new Et,i0=new F,s0=new F,vc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;i0.setFromMatrixPosition(e.matrixWorld),t.position.copy(i0),s0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Bh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Yr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fl=new F,Bl=new Tn,Ii=new F,vo=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fl,Bl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Bl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fl,Bl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Bl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_s=new F,r0=new pe,a0=new pe,En=class extends vo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,r0,a0),t.subVectors(a0,r0)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ya*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bo=class extends vo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends vc{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},So=class extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var kr=-90,Gr=1,ia=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(kr,Gr,e,t);s.layers=this.layers,this.add(s);let r=new En(kr,Gr,e,t);r.layers=this.layers,this.add(r);let a=new En(kr,Gr,e,t);a.layers=this.layers,this.add(a);let o=new En(kr,Gr,e,t);o.layers=this.layers,this.add(o);let l=new En(kr,Gr,e,t);l.layers=this.layers,this.add(l);let c=new En(kr,Gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},bc=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cd="\\[\\]\\.:\\/",nv=new RegExp("["+Cd+"]","g"),Rd="[^"+Cd+"]",iv="[^"+Cd.replace("\\.","")+"]",sv=/((?:WC+[\/:])*)/.source.replace("WC",Rd),rv=/(WCOD+)?/.source.replace("WCOD",iv),av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),lv=new RegExp("^"+sv+rv+av+ov+"$"),cv=["material","materials","bones","map"],jh=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nv,"")}static parseTrackName(e){let t=lv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=jh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IE=new Float32Array(1);var sa=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=it(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(it(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $h=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var Mo=class extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Id(n,e,t,i){let s=uv(i);switch(t){case md:return n*e;case xd:return n*e/s.components*s.byteLength;case Cc:return n*e/s.components*s.byteLength;case Ps:return n*e*2/s.components*s.byteLength;case Rc:return n*e*2/s.components*s.byteLength;case gd:return n*e*3/s.components*s.byteLength;case Xn:return n*e*4/s.components*s.byteLength;case Ic:return n*e*4/s.components*s.byteLength;case Eo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wo:case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Nc:return Math.max(n,16)*Math.max(e,8)/4;case Pc:case Lc:return Math.max(n,8)*Math.max(e,8)/2;case Oc:case Uc:case Bc:case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Ro:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tu:case nu:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case su:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Io:case au:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uv(n){switch(n){case On:case hd:return{byteLength:1,components:1};case ca:case dd:case vi:return{byteLength:2,components:1};case Tc:case wc:return{byteLength:2,components:4};case _i:case Ec:case yi:return{byteLength:4,components:1};case fd:case pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hv(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fv=`#ifdef USE_ALPHAHASH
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
#endif`,pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_v=`#ifdef USE_AOMAP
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
#endif`,yv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vv=`#ifdef USE_BATCHING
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
#endif`,bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Av=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ev=`#ifdef USE_IRIDESCENCE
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
#endif`,Tv=`#ifdef USE_BUMPMAP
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
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ov=`#define PI 3.141592653589793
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
} // validated`,Uv=`vec3 transformedNormal = objectNormal;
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
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,jv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kv=`#ifdef USE_GRADIENTMAP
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
}`,Qv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,c1=`uniform sampler2D dfgLUT;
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
}`,u1=`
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b1=`#if defined( USE_POINTS_UV )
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
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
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
#endif`,T1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,Q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,tb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ib=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rb=`#ifdef USE_TRANSMISSION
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
#endif`,ab=`#ifdef USE_TRANSMISSION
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,db=`uniform sampler2D t2D;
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
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pb=`uniform float backgroundBlurriness;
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`#include <common>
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
}`,_b=`#if DEPTH_PACKING == 3200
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
}`,yb=`#define DISTANCE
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
}`,vb=`#define DISTANCE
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`uniform float scale;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Eb=`#include <common>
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
}`,Tb=`uniform vec3 diffuse;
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
}`,wb=`#define LAMBERT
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
}`,Cb=`#define LAMBERT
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
}`,Rb=`#define MATCAP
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
}`,Ib=`#define MATCAP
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
}`,Pb=`#define NORMAL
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
}`,Db=`#define NORMAL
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
}`,Lb=`#define PHONG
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
}`,Nb=`#define PHONG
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
}`,Ob=`#define STANDARD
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
}`,Ub=`#define STANDARD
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
}`,Fb=`#define TOON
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
}`,Bb=`#define TOON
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
}`,zb=`uniform float size;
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
}`,kb=`uniform vec3 diffuse;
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
}`,Gb=`#include <common>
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
}`,Hb=`uniform vec3 color;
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
}`,Vb=`uniform float rotation;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:dv,alphahash_pars_fragment:fv,alphamap_fragment:pv,alphamap_pars_fragment:mv,alphatest_fragment:gv,alphatest_pars_fragment:xv,aomap_fragment:_v,aomap_pars_fragment:yv,batching_pars_vertex:vv,batching_vertex:bv,begin_vertex:Sv,beginnormal_vertex:Mv,bsdfs:Av,iridescence_fragment:Ev,bumpmap_pars_fragment:Tv,clipping_planes_fragment:wv,clipping_planes_pars_fragment:Cv,clipping_planes_pars_vertex:Rv,clipping_planes_vertex:Iv,color_fragment:Pv,color_pars_fragment:Dv,color_pars_vertex:Lv,color_vertex:Nv,common:Ov,defaultnormal_vertex:Uv,displacementmap_pars_vertex:Fv,displacementmap_vertex:Bv,emissivemap_fragment:zv,emissivemap_pars_fragment:kv,colorspace_fragment:Gv,colorspace_pars_fragment:Hv,envmap_fragment:Vv,envmap_common_pars_fragment:Wv,envmap_pars_fragment:Xv,envmap_pars_vertex:qv,envmap_physical_pars_fragment:i1,envmap_vertex:Yv,fog_vertex:jv,fog_pars_vertex:$v,fog_fragment:Zv,fog_pars_fragment:Jv,gradientmap_pars_fragment:Kv,lightmap_pars_fragment:Qv,lights_lambert_fragment:e1,lights_lambert_pars_fragment:t1,lights_pars_begin:n1,lights_toon_fragment:s1,lights_toon_pars_fragment:r1,lights_phong_fragment:a1,lights_phong_pars_fragment:o1,lights_physical_fragment:l1,lights_physical_pars_fragment:c1,lights_fragment_begin:u1,lights_fragment_maps:h1,lights_fragment_end:d1,lightprobes_pars_fragment:f1,logdepthbuf_fragment:p1,logdepthbuf_pars_fragment:m1,logdepthbuf_pars_vertex:g1,logdepthbuf_vertex:x1,map_fragment:_1,map_pars_fragment:y1,map_particle_fragment:v1,map_particle_pars_fragment:b1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:M1,morphinstance_vertex:A1,morphcolor_vertex:E1,morphnormal_vertex:T1,morphtarget_pars_vertex:w1,morphtarget_vertex:C1,normal_fragment_begin:R1,normal_fragment_maps:I1,normal_pars_fragment:P1,normal_pars_vertex:D1,normal_vertex:L1,normalmap_pars_fragment:N1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:B1,opaque_fragment:z1,packing:k1,premultiplied_alpha_fragment:G1,project_vertex:H1,dithering_fragment:V1,dithering_pars_fragment:W1,roughnessmap_fragment:X1,roughnessmap_pars_fragment:q1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:j1,shadowmap_vertex:$1,shadowmask_pars_fragment:Z1,skinbase_vertex:J1,skinning_pars_vertex:K1,skinning_vertex:Q1,skinnormal_vertex:eb,specularmap_fragment:tb,specularmap_pars_fragment:nb,tonemapping_fragment:ib,tonemapping_pars_fragment:sb,transmission_fragment:rb,transmission_pars_fragment:ab,uv_pars_fragment:ob,uv_pars_vertex:lb,uv_vertex:cb,worldpos_vertex:ub,background_vert:hb,background_frag:db,backgroundCube_vert:fb,backgroundCube_frag:pb,cube_vert:mb,cube_frag:gb,depth_vert:xb,depth_frag:_b,distance_vert:yb,distance_frag:vb,equirect_vert:bb,equirect_frag:Sb,linedashed_vert:Mb,linedashed_frag:Ab,meshbasic_vert:Eb,meshbasic_frag:Tb,meshlambert_vert:wb,meshlambert_frag:Cb,meshmatcap_vert:Rb,meshmatcap_frag:Ib,meshnormal_vert:Pb,meshnormal_frag:Db,meshphong_vert:Lb,meshphong_frag:Nb,meshphysical_vert:Ob,meshphysical_frag:Ub,meshtoon_vert:Fb,meshtoon_frag:Bb,points_vert:zb,points_frag:kb,shadow_vert:Gb,shadow_frag:Hb,sprite_vert:Vb,sprite_frag:Wb},we={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ni={basic:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:xn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:xn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new et(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:xn([we.points,we.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:xn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:xn([we.common,we.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:xn([we.sprite,we.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:xn([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:xn([we.lights,we.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Ni.physical={uniforms:xn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var lu={r:0,b:0,g:0},Xb=new Et,bg=new je;bg.set(-1,0,0,0,1,0,0,0,1);function qb(n,e,t,i,s,r){let a=new et(0),o=s===!0?0:1,l,c,u=null,d=0,f=null;function p(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){let v=y.backgroundBlurriness>0;A=e.get(A,v)}return A}function g(y){let A=!1,v=p(y);v===null?h(a,o):v&&v.isColor&&(h(v,1),A=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,A){let v=p(A);v&&v.isCubeTexture?(c===void 0&&(c=new Ln(new As(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:pr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xb.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bg),c.material.toneMapped=ft.getTransfer(v.colorSpace)!==Mt,(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ln(new go(2,2),new Pi({name:"BackgroundMaterial",uniforms:pr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ft.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,A){y.getRGB(lu,wd(n)),t.buffers.color.setClear(lu.r,lu.g,lu.b,A,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,A=1){a.set(y),o=A,h(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,h(a,o)},render:g,addToRenderList:x,dispose:m}}function Yb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(C,L,z,I,O){let G=!1,N=d(C,I,z,L);r!==N&&(r=N,c(r.object)),G=p(C,I,z,O),G&&g(C,I,z,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(C,L,z,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function d(C,L,z,I){let O=I.wireframe===!0,G=i[L.id];G===void 0&&(G={},i[L.id]=G);let N=C.isInstancedMesh===!0?C.id:0,q=G[N];q===void 0&&(q={},G[N]=q);let H=q[z.id];H===void 0&&(H={},q[z.id]=H);let J=H[O];return J===void 0&&(J=f(l()),H[O]=J),J}function f(C){let L=[],z=[],I=[];for(let O=0;O<t;O++)L[O]=0,z[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:I,object:C,attributes:{},index:null}}function p(C,L,z,I){let O=r.attributes,G=L.attributes,N=0,q=z.getAttributes();for(let H in q)if(q[H].location>=0){let Z=O[H],he=G[H];if(he===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),Z===void 0||Z.attribute!==he||he&&Z.data!==he.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function g(C,L,z,I){let O={},G=L.attributes,N=0,q=z.getAttributes();for(let H in q)if(q[H].location>=0){let Z=G[H];Z===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor));let he={};he.attribute=Z,Z&&Z.data&&(he.data=Z.data),O[H]=he,N++}r.attributes=O,r.attributesNum=N,r.index=I}function x(){let C=r.newAttributes;for(let L=0,z=C.length;L<z;L++)C[L]=0}function h(C){m(C,0)}function m(C,L){let z=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;z[C]=1,I[C]===0&&(n.enableVertexAttribArray(C),I[C]=1),O[C]!==L&&(n.vertexAttribDivisor(C,L),O[C]=L)}function y(){let C=r.newAttributes,L=r.enabledAttributes;for(let z=0,I=L.length;z<I;z++)L[z]!==C[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function A(C,L,z,I,O,G,N){N===!0?n.vertexAttribIPointer(C,L,z,O,G):n.vertexAttribPointer(C,L,z,I,O,G)}function v(C,L,z,I){x();let O=I.attributes,G=z.getAttributes(),N=L.defaultAttributeValues;for(let q in G){let H=G[q];if(H.location>=0){let J=O[q];if(J===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){let Z=J.normalized,he=J.itemSize,Ie=e.get(J);if(Ie===void 0)continue;let k=Ie.buffer,Y=Ie.type,ie=Ie.bytesPerElement,oe=Y===n.INT||Y===n.UNSIGNED_INT||J.gpuType===Ec;if(J.isInterleavedBufferAttribute){let re=J.data,Ee=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Qe=J.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Le=0;Le<H.locationSize;Le++)m(H.location+Le,re.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Le=0;Le<H.locationSize;Le++)h(H.location+Le);n.bindBuffer(n.ARRAY_BUFFER,k);for(let Le=0;Le<H.locationSize;Le++)A(H.location+Le,he/H.locationSize,Y,Z,Ee*ie,(Qe+he/H.locationSize*Le)*ie,oe)}else{if(J.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)m(H.location+re,J.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let re=0;re<H.locationSize;re++)h(H.location+re);n.bindBuffer(n.ARRAY_BUFFER,k);for(let re=0;re<H.locationSize;re++)A(H.location+re,he/H.locationSize,Y,Z,he*ie,he/H.locationSize*re*ie,oe)}}else if(N!==void 0){let Z=N[q];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(H.location,Z);break;case 3:n.vertexAttrib3fv(H.location,Z);break;case 4:n.vertexAttrib4fv(H.location,Z);break;default:n.vertexAttrib1fv(H.location,Z)}}}}y()}function M(){P();for(let C in i){let L=i[C];for(let z in L){let I=L[z];for(let O in I){let G=I[O];for(let N in G)u(G[N].object),delete G[N];delete I[O]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let z in L){let I=L[z];for(let O in I){let G=I[O];for(let N in G)u(G[N].object),delete G[N];delete I[O]}}delete i[C.id]}function _(C){for(let L in i){let z=i[L];for(let I in z){let O=z[I];if(O[C.id]===void 0)continue;let G=O[C.id];for(let N in G)u(G[N].object),delete G[N];delete O[C.id]}}}function b(C){for(let L in i){let z=i[L],I=C.isInstancedMesh===!0?C.id:0,O=z[I];if(O!==void 0){for(let G in O){let N=O[G];for(let q in N)u(N[q].object),delete N[q];delete O[G]}delete z[I],Object.keys(z).length===0&&delete i[L]}}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:h,disableUnusedAttributes:y}}function jb(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $b(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Xn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==On&&_!==yi&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:v,maxSamples:M,samples:w}}function Zb(n){let e=this,t=null,i=0,s=!1,r=!1,a=new An,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,x=d.clipIntersection,h=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!h)r?u(null):c();else{let y=r?0:i,A=y*4,v=m.clippingState||null;l.value=v,v=u(g,f,A,p);for(let M=0;M!==A;++M)v[M]=t[M];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,g){let x=d!==null?d.length:0,h=null;if(x!==0){if(h=l.value,g!==!0||h===null){let m=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(h===null||h.length<m)&&(h=new Float32Array(m));for(let A=0,v=p;A!==x;++A,v+=4)a.copy(d[A]).applyMatrix4(y,o),a.normal.toArray(h,v),h[v+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,h}}var Lo=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new so(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new As(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:or});r.uniforms.tEquirect.value=t;let a=new Ln(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=on),new ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Q0=256,Jb=3,Kb=20,Sg=256,Mg=16,Qb=3,eS=new F,tS=new et,uu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ia(1,10,null),this._boxMesh=new Ln(new As(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=eS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(tS));let h=new ia(i,s,u);return h.position.copy(o),h.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Q0,Ad(e))}_fromTexture(e,t){e.mapping===cr||e.mapping===oa?this._setSize(e.image.length===0?Q0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=eg(e,!1,!1),i=Math.log2(e)-Jb;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=eg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cr||e.mapping===oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nS(),this._integrationMaterial=iS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Qb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Sg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function eg(n,e,t){return new Lo(n,{minFilter:xi,generateMipmaps:e,type:vi,colorSpace:Ja,depthBuffer:t})}function No(n,e,t){return new Pi({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Rn,blending:or,depthTest:!1,depthWrite:!1})}function nS(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sg}u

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
	`)}function iS(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mg}},`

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
	`)}function sS(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kb}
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
	`)}function tg(){return No("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ng(){return No("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Sc||p===Mc)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new Lo(g.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===Sc||p===Mc,x=p===cr||p===oa;if(g||x){let h=t.get(f),m=h!==void 0?h.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new uu(n)),h=g?i.fromEquirectangular(f,h):i.fromCubemap(f,h),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),h.texture;if(h!==void 0)return h.texture;{let y=f.image;return g&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new uu(n)),h=g?i.fromEquirectangular(f):i.fromCubemap(f),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),f.addEventListener("dispose",u),h.texture):null}}}return f}function o(f,p){return p===Sc?f.mapping=cr:p===Mc&&(f.mapping=oa),f}function l(f){let p=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function aS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qa("WebGLRenderer: "+i+" extension not supported."),s}}}function oS(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let h in g.attributes)e.remove(g.attributes[h]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let h in x)e.update(x[h],n.ARRAY_BUFFER)}function d(g){let x=g.index,h=g.attributes.position,m=0;if(h===void 0)return;let y=x!==null?x.array.length:h.array.length/3-1,A=h.count>=65535?io:no,v=new A(Math.ceil(y/3)*6,1),M=v.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,P=0;b<y;b+=3){let T=_[b+0],C=_[b+1],L=_[b+2];M[P++]=T,M[P++]=C,M[P++]=C,M[P++]=L,M[P++]=L,M[P++]=T}}else{m=h.version;for(let _=0,b=0;_<y;_+=3){let P=_+0,T=_+1,C=_+2;M[b++]=P,M[b++]=T,M[b++]=T,M[b++]=C,M[b++]=C,M[b++]=P}}v.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,v)}function f(g){let x=r.get(g);if(x){let h=g.index;h!==null&&x.version<h.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function lS(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*a,p),t.update(f,i,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let x=0;for(let h=0;h<p;h++)x+=f[h];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function uS(n,e,t){let i=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let P=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;p===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let v=o.attributes.position.count*A,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*M*4*d),_=new eo(w,v,M,d);_.type=yi,_.needsUpdate=!0;let b=A*4;for(let T=0;T<d;T++){let C=h[T],L=m[T],z=y[T],I=v*M*4*T;for(let O=0;O<C.count;O++){let G=O*b;p===!0&&(s.fromBufferAttribute(C,O),w[I+G+0]=s.x,w[I+G+1]=s.y,w[I+G+2]=s.z,w[I+G+3]=0),g===!0&&(s.fromBufferAttribute(L,O),w[I+G+4]=s.x,w[I+G+5]=s.y,w[I+G+6]=s.z,w[I+G+7]=0),x===!0&&(s.fromBufferAttribute(z,O),w[I+G+8]=s.x,w[I+G+9]=s.y,w[I+G+10]=s.z,w[I+G+11]=z.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new pe(v,M)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function hS(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var dS={[id]:"LINEAR_TONE_MAPPING",[sd]:"REINHARD_TONE_MAPPING",[rd]:"CINEON_TONE_MAPPING",[ad]:"ACES_FILMIC_TONE_MAPPING",[ld]:"AGX_TONE_MAPPING",[cd]:"NEUTRAL_TONE_MAPPING",[od]:"CUSTOM_TONE_MAPPING"};function fS(n,e,t,i,s,r){let a=new Hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Cn;u.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let d=new oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ln(u,d),p=new bo(-1,1,1,-1,0,1),g=null,x=null,h=!1,m,y=null,A=[],v=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),l!==null&&l.setSize(M,w);for(let _=0;_<A.length;_++){let b=A[_];b.setSize&&b.setSize(M,w)}},this.setEffects=function(M){A=M,v=A.length>0&&A[0].isRenderPass===!0;let w=a.width,_=a.height;A.length>0&&o===null&&(o=new Hn(w,_,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(w,_,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&A.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ki(w,_),r===!0&&(c.format=Qi,c.type=hr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<A.length;P++){let T=A[P];T.setSize&&T.setSize(w,_),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(M,w){if(h||M.toneMapping===Di&&A.length===0)return!1;if(y=w,w!==null){let _=w.width,b=w.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return v===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Di,!0},this.hasRenderPass=function(){return v},this.end=function(M,w){M.toneMapping=m,h=!0;let _=a,b=o;for(let P=0;P<A.length;P++){let T=A[P];T.enabled!==!1&&(T.render(M,b,_,w),T.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,d.defines={},ft.getTransfer(g)===Mt&&(d.defines.SRGB_TRANSFER="");let P=dS[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(y),M.render(f,p),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Ag=new wn,Eg=new Ki(1,1),Tg=new ro(1),wg=new eo,Cg=new $l,Rg=new so,ig=[],sg=[],rg=new Float32Array(16),ag=new Float32Array(9),og=new Float32Array(4);function ha(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ig[s];if(r===void 0&&(r=new Float32Array(s),ig[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function du(n,e){let t=sg[e];t===void 0&&(t=new Int32Array(e),sg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function pS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function gS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function xS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function _S(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,i))return;og.set(i),n.uniformMatrix2fv(this.addr,!1,og),jt(t,i)}}function yS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,i))return;ag.set(i),n.uniformMatrix3fv(this.addr,!1,ag),jt(t,i)}}function vS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,i))return;rg.set(i),n.uniformMatrix4fv(this.addr,!1,rg),jt(t,i)}}function bS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function SS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function MS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function AS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function ES(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function TS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function wS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function CS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function fu(n){return n.version===0&&(n.compareFunction=vd,n.needsUpdate=!0),n}function RS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=fu(Eg):r=Ag,t.setTexture2D(e||r,s)}function IS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cg,s)}function PS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fu(Tg):r=Rg,t.setTextureCube(e||r,s)}function DS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||wg,s)}function LS(n){switch(n){case 5126:return pS;case 35664:return mS;case 35665:return gS;case 35666:return xS;case 35674:return _S;case 35675:return yS;case 35676:return vS;case 5124:case 35670:return bS;case 35667:case 35671:return SS;case 35668:case 35672:return MS;case 35669:case 35673:return AS;case 5125:return ES;case 36294:return TS;case 36295:return wS;case 36296:return CS;case 35678:case 36198:case 36298:case 36306:case 35682:return RS;case 35679:case 36299:case 36307:return IS;case 35680:case 36300:case 36308:case 36293:return PS;case 36289:case 36303:case 36311:case 36292:return DS}}function NS(n,e){n.uniform1fv(this.addr,e)}function OS(n,e){let t=ha(e,this.size,2);n.uniform2fv(this.addr,t)}function US(n,e){let t=ha(e,this.size,3);n.uniform3fv(this.addr,t)}function FS(n,e){let t=ha(e,this.size,4);n.uniform4fv(this.addr,t)}function BS(n,e){let t=ha(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zS(n,e){let t=ha(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function kS(n,e){let t=ha(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function GS(n,e){n.uniform1iv(this.addr,e)}function HS(n,e){n.uniform2iv(this.addr,e)}function VS(n,e){n.uniform3iv(this.addr,e)}function WS(n,e){n.uniform4iv(this.addr,e)}function XS(n,e){n.uniform1uiv(this.addr,e)}function qS(n,e){n.uniform2uiv(this.addr,e)}function YS(n,e){n.uniform3uiv(this.addr,e)}function jS(n,e){n.uniform4uiv(this.addr,e)}function $S(n,e,t){let i=this.cache,s=e.length,r=du(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=fu(Eg):a=Ag;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ZS(n,e,t){let i=this.cache,s=e.length,r=du(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cg,r[a])}function JS(n,e,t){let i=this.cache,s=e.length,r=du(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=fu(Tg):a=Rg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function KS(n,e,t){let i=this.cache,s=e.length,r=du(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wg,r[a])}function QS(n){switch(n){case 5126:return NS;case 35664:return OS;case 35665:return US;case 35666:return FS;case 35674:return BS;case 35675:return zS;case 35676:return kS;case 5124:case 35670:return GS;case 35667:case 35671:return HS;case 35668:case 35672:return VS;case 35669:case 35673:return WS;case 5125:return XS;case 36294:return qS;case 36295:return YS;case 36296:return jS;case 35678:case 36198:case 36298:case 36306:case 35682:return $S;case 35679:case 36299:case 36307:return ZS;case 35680:case 36300:case 36308:case 36293:return JS;case 36289:case 36303:case 36311:case 36292:return KS}}var Ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=LS(t.type)}},Nd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QS(t.type)}},Od=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Pd=/(\w+)(\])?(\[|\.)?/g;function lg(n,e){n.seq.push(e),n.map[e.id]=e}function eM(n,e,t){let i=n.name,s=i.length;for(Pd.lastIndex=0;;){let r=Pd.exec(i),a=Pd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lg(t,c===void 0?new Ld(o,n,e):new Nd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Od(o),lg(t,d)),t=d}}}var ua=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);eM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function cg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var tM=37297,nM=0;function iM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ug=new je;function sM(n){ft._getMatrix(ug,ft.workingColorSpace,n);let e=`mat3( ${ug.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case Ka:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+iM(n.getShaderSource(e),o)}else return r}function rM(n,e){let t=sM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var aM={[id]:"Linear",[sd]:"Reinhard",[rd]:"Cineon",[ad]:"ACESFilmic",[ld]:"AgX",[cd]:"Neutral",[od]:"Custom"};function oM(n,e){let t=aM[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cu=new F;function lM(){ft.getLuminanceCoefficients(cu);let n=cu.x.toFixed(4),e=cu.y.toFixed(4),t=cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function uM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Do(n){return n!==""}function dg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(n){return n.replace(dM,fM)}function fM(n,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ud(t)}var pM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pg(n){return n.replace(pM,mM)}function mM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var gM={[Ao]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function xM(n){return gM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _M={[oa]:"ENVMAP_MODE_REFRACTION"};function yM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_M[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vM={[nd]:"ENVMAP_BLENDING_MULTIPLY",[C0]:"ENVMAP_BLENDING_MIX",[R0]:"ENVMAP_BLENDING_ADD"};function bM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":vM[n.combine]||"ENVMAP_BLENDING_NONE"}function SM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=xM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yM(t),d=bM(t),f=cM(t),p=uM(r),g=s.createProgram(),x,h,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Do).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Do).join(`
`),h.length>0&&(h+=`
`)):(x=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),h=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?st.tonemapping_pars_fragment:"",t.toneMapping!==Di?oM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,rM("linearToOutputTexel",t.outputColorSpace),lM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),a=Ud(a),a=dg(a,t),a=fg(a,t),o=Ud(o),o=dg(o,t),o=fg(o,t),a=pg(a),o=pg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",t.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=m+x+a,A=m+h+o,v=cg(s,s.VERTEX_SHADER,y),M=cg(s,s.FRAGMENT_SHADER,A);s.attachShader(g,v),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(v)||"",z=s.getShaderInfoLog(M)||"",I=C.trim(),O=L.trim(),G=z.trim(),N=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,M);else{let H=hg(s,v,"vertex"),J=hg(s,M,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+H+`
`+J)}else I!==""?Ve("WebGLProgram: Program Info Log:",I):(O===""||G==="")&&(q=!1);q&&(T.diagnostics={runnable:N,programLog:I,vertexShader:{log:O,prefix:x},fragmentShader:{log:G,prefix:h}})}s.deleteShader(v),s.deleteShader(M),_=new ua(s,g),b=hM(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,tM)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=M,this}var MM=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bd(e),t.set(e,i)),i}},Bd=class{constructor(e){this.id=MM++,this.code=e,this.usedTimes=0}};function AM(n){return n===Ps||n===Ro||n===Io}function EM(n,e,t,i,s,r){let a=new to,o=new Fd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,P,T,C,L){let z=T.fog,I=C.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=e.get(_.envMap||O,G),q=f[_.type],H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&Ve("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z=J!==void 0?J.length:0,he=0;I.morphAttributes.position!==void 0&&(he=1),I.morphAttributes.normal!==void 0&&(he=2),I.morphAttributes.color!==void 0&&(he=3);let Ie,k,Y,ie;if(q){let Te=Ni[q];Ie=Te.vertexShader,k=Te.fragmentShader}else{Ie=_.vertexShader,k=_.fragmentShader;let Te=o.getVertexShaderStage(_),At=o.getFragmentShaderStage(_);o.update(_,Te,At),Y=Te.id,ie=At.id}let oe=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),Ee=C.isInstancedMesh===!0,Qe=C.isBatchedMesh===!0,Le=!!_.map,ke=!!_.matcap,Xe=!!N,te=Xe&&N.isPMREMTexture===!0,me=!!_.aoMap,de=!!_.lightMap,Re=!!_.bumpMap&&_.wireframe===!1,ve=!!_.normalMap,Ze=!!_.displacementMap,Ue=!!_.emissiveMap,rt=!!_.metalnessMap,ut=!!_.roughnessMap,xt=_.anisotropy>0,B=_.clearcoat>0,Bt=_.diffuseRoughness>0,ot=_.dispersion>0,Tt=_.retroreflectivity>0,Se=_.iridescence>0,Nt=_.sheen>0,He=_.transmission>0,Ye=xt&&!!_.anisotropyMap,R=B&&!!_.clearcoatMap,S=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,ce=Bt&&!!_.diffuseRoughnessMap,se=Se&&!!_.iridescenceMap,ge=Se&&!!_.iridescenceThicknessMap,Me=Nt&&!!_.sheenColorMap,Q=Nt&&!!_.sheenRoughnessMap,ee=!!_.specularMap,_e=!!_.specularColorMap,D=!!_.specularIntensityMap,ne=He&&!!_.transmissionMap,K=He&&!!_.thicknessMap,ye=!!_.gradientMap,fe=!!_.alphaMap,xe=_.alphaTest>0,ze=!!_.alphaHash,nt=!!_.extensions,ue=Di;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ue=n.toneMapping);let Ge=te?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,tt={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Ie,fragmentShader:k,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:ie,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Qe,batchingColor:Qe&&C._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&C.instanceColor!==null,instancingMorph:Ee&&C.morphTexture!==null,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Le,matcap:ke,envMap:Xe,envMapMode:Xe&&N.mapping,envMapPMREM:te,envMapMaxLod:te?Ge.length-1:null,envMapSize:te?Ge[0].width:null,aoMap:me,lightMap:de,bumpMap:Re,normalMap:ve,displacementMap:Ze,emissiveMap:Ue,normalMapObjectSpace:ve&&_.normalMapType===P0,normalMapTangentSpace:ve&&_.normalMapType===ou,packedNormalMap:ve&&_.normalMapType===ou&&AM(_.normalMap.format),metalnessMap:rt,roughnessMap:ut,anisotropy:xt,anisotropyMap:Ye,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Bt,diffuseRoughnessMap:ce,dispersion:ot,retroreflection:Tt,iridescence:Se,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:Nt,sheenColorMap:Me,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:_e,specularIntensityMap:D,transmission:He,transmissionMap:ne,thicknessMap:K,gradientMap:ye,opaque:_.transparent===!1&&_.blending===aa&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:xe,alphaHash:ze,combine:_.combine,mapUv:Le&&p(_.map.channel),aoMapUv:me&&p(_.aoMap.channel),lightMapUv:de&&p(_.lightMap.channel),bumpMapUv:Re&&p(_.bumpMap.channel),normalMapUv:ve&&p(_.normalMap.channel),displacementMapUv:Ze&&p(_.displacementMap.channel),emissiveMapUv:Ue&&p(_.emissiveMap.channel),metalnessMapUv:rt&&p(_.metalnessMap.channel),roughnessMapUv:ut&&p(_.roughnessMap.channel),anisotropyMapUv:Ye&&p(_.anisotropyMap.channel),clearcoatMapUv:R&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(_.sheenRoughnessMap.channel),specularMapUv:ee&&p(_.specularMap.channel),specularColorMapUv:_e&&p(_.specularColorMap.channel),specularIntensityMapUv:D&&p(_.specularIntensityMap.channel),transmissionMapUv:ne&&p(_.transmissionMap.channel),thicknessMapUv:K&&p(_.thicknessMap.channel),alphaMapUv:fe&&p(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ve||xt),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Le||fe),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&ve===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:he,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:L.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:Le&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(h(b,_),m(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function h(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let b=f[_.type],P;if(b){let T=Ni[b];P=Z0.clone(T.uniforms)}else P=_.uniforms;return P}function A(_,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new SM(n,b,_,s),c.push(P),u.set(b,P)),P}function v(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function M(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:A,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:w}}function TM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function wM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,x,h,m){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:h,group:m},n[e]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=g,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=h,y.group=m),e++,y}function l(f,p,g,x,h,m,y){y.reversedDepth===!0&&(h=-h);let A=o(f,p,g,x,h,m);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):t.push(A)}function c(f,p,g,x,h,m){let y=o(f,p,g,x,h,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,p){t.length>1&&t.sort(f||wM),i.length>1&&i.sort(p||gg),s.length>1&&s.sort(p||gg)}function d(){for(let f=e,p=n.length;f<p;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function CM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new xg,n.set(i,[a])):s>=r.length?(a=new xg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function RM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new et};break;case"SpotLight":t={position:new F,direction:new F,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function IM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var PM=0;function DM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function LM(n){let e=new RM,t=IM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Et,a=new Et;function o(c){let u=0,d=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,g=0,x=0,h=0,m=0,y=0,A=0,v=0,M=0,w=0,_=0,b=0,P=0,T=0;c.sort(DM);for(let L=0,z=c.length;L<z;L++){let I=c[L],O=I.color,G=I.intensity,N=I.distance,q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ps?q=I.shadow.map.texture:q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=O.r*G,d+=O.g*G,f+=O.b*G;else if(I.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(I.sh.coefficients[H],G);T++}else if(I.isSunLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,Z=t.get(I);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=q;let he=J.getViewportCount();for(let Ie=0;Ie<he;Ie++)i.sunShadowMatrix[x+Ie]=J.getMatrix(Ie),i.sunShadowCascade[x+Ie]=J._cascadeData[Ie];x+=he,g++}i.sun[p]=H,p++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,Z=t.get(I);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,i.directionalShadow[h]=Z,i.directionalShadowMap[h]=q,i.directionalShadowMatrix[h]=I.shadow.matrix,M++}i.directional[h]=H,h++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(O).multiplyScalar(G),H.distance=N,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,i.spot[y]=H;let J=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,J.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=J.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=q,_++}y++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(O).multiplyScalar(G),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),i.rectArea[A]=H,A++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let J=I.shadow,Z=t.get(I);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,Z.shadowCameraNear=J.camera.near,Z.shadowCameraFar=J.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=I.shadow.matrix,w++}i.point[m]=H,m++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(G),H.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[v]=H,v++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let C=i.hash;(C.sunLength!==p||C.directionalLength!==h||C.pointLength!==m||C.spotLength!==y||C.rectAreaLength!==A||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==M||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=h,i.spot.length=y,i.rectArea.length=A,i.point.length=m,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,C.sunLength=p,C.directionalLength=h,C.pointLength=m,C.spotLength=y,C.rectAreaLength=A,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=M,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=T,i.version=PM++)}function l(c,u){let d=0,f=0,p=0,g=0,x=0,h=0,m=u.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let v=c[y];if(v.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(v.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let M=i.hemi[h];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),h++}}}return{setup:o,setupView:l,state:i}}function _g(n){let e=new LM(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function NM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new _g(n),e.set(s,[o])):r>=a.length?(o=new _g(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var OM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UM=`uniform sampler2D shadow_pass;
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
}`,FM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],BM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],yg=new Et,Po=new F,Dd=new F;function zM(n,e,t){let i=new bs,s=new pe,r=new pe,a=new It,o=new lc,l=new cc,c={},u=t.maxTextureSize,d={[Is]:Rn,[Rn]:Is,[Nn]:Nn},f=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:OM,fragmentShader:UM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Cn;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ln(g,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let m=this.type;this.render=function(w,_,b){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||w.length===0)return;this.type===c0&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ao);let P=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(or),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let z=m!==this.type;z&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=w.length;I<O;I++){let G=w[I],N=G.shadow;if(N===void 0){Ve("WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let q=N.getFrameExtents();s.multiply(q),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,N.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||z===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===ra){if(G.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Hn(s.x,s.y,{format:Ps,type:vi,minFilter:on,magFilter:on,generateMipmaps:!1}),N.map.texture.name=G.name+".shadowMap",N.map.depthTexture=new Ki(s.x,s.y,yi),N.map.depthTexture.name=G.name+".shadowMapDepth",N.map.depthTexture.format=ji,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Vt,N.map.depthTexture.magFilter=Vt}else G.isPointLight?(N.map=new Lo(s.x),N.map.depthTexture=new ro(s.x,_i)):(N.map=new Hn(s.x,s.y),N.map.depthTexture=new Ki(s.x,s.y,_i)),N.map.depthTexture.name=G.name+".shadowMap",N.map.depthTexture.format=ji,this.type===Ao?(N.map.depthTexture.compareFunction=H?yd:_d,N.map.depthTexture.minFilter=on,N.map.depthTexture.magFilter=on):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Vt,N.map.depthTexture.magFilter=Vt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let J=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();G.isPointLight!==!0&&N.updateMatrices(G,b);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let he=0;he<J;he++){let Ie=N.getCamera(he);if(G.isPointLight){let k=N.camera,Y=N.matrix,ie=G.distance||k.far;ie!==k.far&&(k.far=ie,k.updateProjectionMatrix()),Po.setFromMatrixPosition(G.matrixWorld),k.position.copy(Po),Dd.copy(k.position),Dd.add(FM[he]),k.up.copy(BM[he]),k.lookAt(Dd),k.updateMatrixWorld(),Y.makeTranslation(-Po.x,-Po.y,-Po.z),yg.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),N._frustum.setFromProjectionMatrix(yg,k.coordinateSystem,k.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,he),n.clear();else{he===0&&(n.setRenderTarget(N.map),n.clear());let k=N.getViewport(he);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),L.viewport(a)}i=N.getFrustum(he),v(_,b,Ie,G,Z,this.type)}N.isPointLightShadow!==!0&&this.type===ra&&y(N,b),N.needsUpdate=!1}m=this.type,h.needsUpdate=!1,n.setRenderTarget(P,T,C)};function y(w,_){let b=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Hn(s.x,s.y,{format:Ps,type:vi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,b,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,b,p,x,null)}function A(w,_,b,P){let T=null,C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=T.uuid,z=_.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let O=I[z];O===void 0&&(O=T.clone(),I[z]=O,_.addEventListener("dispose",M)),T=O}if(T.visible=_.visible,T.wireframe=_.wireframe,P===ra?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:d[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=n.properties.get(T);L.light=b}return T}function v(w,_,b,P,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===ra)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=e.update(w),O=w.material;if(Array.isArray(O)){let G=I.groups;for(let N=0,q=G.length;N<q;N++){let H=G[N],J=O[H.materialIndex];if(J&&J.visible){let Z=A(w,J,P,C);w.onBeforeShadow(n,w,_,b,I,Z,H),n.renderBufferDirect(b,null,I,Z,w,H),w.onAfterShadow(n,w,_,b,I,Z,H)}}}else if(O.visible){let G=A(w,O,P,C);w.onBeforeShadow(n,w,_,b,I,G,null),n.renderBufferDirect(b,null,I,G,w,null),w.onAfterShadow(n,w,_,b,I,G,null)}}let z=w.children;for(let I=0,O=z.length;I<O;I++)v(z[I],_,b,P,T,C)}function M(w){w.target.removeEventListener("dispose",M);for(let b in c){let P=c[b],T=w.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function kM(n,e){function t(){let D=!1,ne=new It,K=null,ye=new It(0,0,0,0);return{setMask:function(fe){K!==fe&&!D&&(n.colorMask(fe,fe,fe,fe),K=fe)},setLocked:function(fe){D=fe},setClear:function(fe,xe,ze,nt,ue){ue===!0&&(fe*=nt,xe*=nt,ze*=nt),ne.set(fe,xe,ze,nt),ye.equals(ne)===!1&&(n.clearColor(fe,xe,ze,nt),ye.copy(ne))},reset:function(){D=!1,K=null,ye.set(-1,0,0,0)}}}function i(){let D=!1,ne=!1,K=null,ye=null,fe=null;return{setReversed:function(xe){if(ne!==xe){let ze=e.get("EXT_clip_control");xe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ne=xe;let nt=fe;fe=null,this.setClear(nt)}},getReversed:function(){return ne},setTest:function(xe){xe?re(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(xe){K!==xe&&!D&&(n.depthMask(xe),K=xe)},setFunc:function(xe){if(ne&&(xe=H0[xe]),ye!==xe){switch(xe){case Gl:n.depthFunc(n.NEVER);break;case Hl:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case Yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=xe}},setLocked:function(xe){D=xe},setClear:function(xe){fe!==xe&&(fe=xe,ne&&(xe=1-xe),n.clearDepth(xe))},reset:function(){D=!1,K=null,ye=null,fe=null,ne=!1}}}function s(){let D=!1,ne=null,K=null,ye=null,fe=null,xe=null,ze=null,nt=null,ue=null;return{setTest:function(Ge){D||(Ge?re(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(Ge){ne!==Ge&&!D&&(n.stencilMask(Ge),ne=Ge)},setFunc:function(Ge,tt,Te){(K!==Ge||ye!==tt||fe!==Te)&&(n.stencilFunc(Ge,tt,Te),K=Ge,ye=tt,fe=Te)},setOp:function(Ge,tt,Te){(xe!==Ge||ze!==tt||nt!==Te)&&(n.stencilOp(Ge,tt,Te),xe=Ge,ze=tt,nt=Te)},setLocked:function(Ge){D=Ge},setClear:function(Ge){ue!==Ge&&(n.clearStencil(Ge),ue=Ge)},reset:function(){D=!1,ne=null,K=null,ye=null,fe=null,xe=null,ze=null,nt=null,ue=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},f={},p=new WeakMap,g=[],x=null,h=!1,m=null,y=null,A=null,v=null,M=null,w=null,_=null,b=new et(0,0,0),P=0,T=!1,C=null,L=null,z=null,I=null,O=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=q>=2);let J=null,Z={},he=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),k=new It().fromArray(he),Y=new It().fromArray(Ie);function ie(D,ne,K,ye){let fe=new Uint8Array(4),xe=n.createTexture();n.bindTexture(D,xe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<K;ze++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ne+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return xe}let oe={};oe[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),oe[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),oe[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(n.DEPTH_TEST),a.setFunc(Vr),Re(!1),ve(Zh),re(n.CULL_FACE),me(or);function re(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ee(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Qe(D,ne){return f[D]!==ne?(n.bindFramebuffer(D,ne),f[D]=ne,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ne),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Le(D,ne){let K=g,ye=!1;if(D){K=p.get(ne),K===void 0&&(K=[],p.set(ne,K));let fe=D.textures;if(K.length!==fe.length||K[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,ze=fe.length;xe<ze;xe++)K[xe]=n.COLOR_ATTACHMENT0+xe;K.length=fe.length,ye=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ye=!0);ye&&n.drawBuffers(K)}function ke(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let Xe={[lr]:n.FUNC_ADD,[h0]:n.FUNC_SUBTRACT,[d0]:n.FUNC_REVERSE_SUBTRACT};Xe[f0]=n.MIN,Xe[p0]=n.MAX;let te={[m0]:n.ZERO,[g0]:n.ONE,[x0]:n.SRC_COLOR,[ed]:n.SRC_ALPHA,[M0]:n.SRC_ALPHA_SATURATE,[b0]:n.DST_COLOR,[y0]:n.DST_ALPHA,[_0]:n.ONE_MINUS_SRC_COLOR,[td]:n.ONE_MINUS_SRC_ALPHA,[S0]:n.ONE_MINUS_DST_COLOR,[v0]:n.ONE_MINUS_DST_ALPHA,[A0]:n.CONSTANT_COLOR,[E0]:n.ONE_MINUS_CONSTANT_COLOR,[T0]:n.CONSTANT_ALPHA,[w0]:n.ONE_MINUS_CONSTANT_ALPHA};function me(D,ne,K,ye,fe,xe,ze,nt,ue,Ge){if(D===or){h===!0&&(Ee(n.BLEND),h=!1);return}if(h===!1&&(re(n.BLEND),h=!0),D!==u0){if(D!==m||Ge!==T){if((y!==lr||M!==lr)&&(n.blendEquation(n.FUNC_ADD),y=lr,M=lr),Ge)switch(D){case aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jh:n.blendFunc(n.ONE,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",D);break}else switch(D){case aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kh:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",D);break}A=null,v=null,w=null,_=null,b.set(0,0,0),P=0,m=D,T=Ge}return}fe=fe||ne,xe=xe||K,ze=ze||ye,(ne!==y||fe!==M)&&(n.blendEquationSeparate(Xe[ne],Xe[fe]),y=ne,M=fe),(K!==A||ye!==v||xe!==w||ze!==_)&&(n.blendFuncSeparate(te[K],te[ye],te[xe],te[ze]),A=K,v=ye,w=xe,_=ze),(nt.equals(b)===!1||ue!==P)&&(n.blendColor(nt.r,nt.g,nt.b,ue),b.copy(nt),P=ue),m=D,T=!1}function de(D,ne){D.side===Nn?Ee(n.CULL_FACE):re(n.CULL_FACE);let K=D.side===Rn;ne&&(K=!K),Re(K),D.blending===aa&&D.transparent===!1?me(or):me(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ye=D.stencilWrite;o.setTest(ye),ye&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ue(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(D){C!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),C=D)}function ve(D){D!==o0?(re(n.CULL_FACE),D!==L&&(D===Zh?n.cullFace(n.BACK):D===l0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),L=D}function Ze(D){D!==z&&(N&&n.lineWidth(D),z=D)}function Ue(D,ne,K){D?(re(n.POLYGON_OFFSET_FILL),(I!==ne||O!==K)&&(I=ne,O=K,a.getReversed()&&(ne=-ne,K=-K),n.polygonOffset(ne,K))):Ee(n.POLYGON_OFFSET_FILL)}function rt(D){D?re(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function ut(D){D===void 0&&(D=n.TEXTURE0+G-1),J!==D&&(n.activeTexture(D),J=D)}function xt(D,ne,K){K===void 0&&(J===null?K=n.TEXTURE0+G-1:K=J);let ye=Z[K];ye===void 0&&(ye={type:void 0,texture:void 0},Z[K]=ye),(ye.type!==D||ye.texture!==ne)&&(J!==K&&(n.activeTexture(K),J=K),n.bindTexture(D,ne||oe[D]),ye.type=D,ye.texture=ne)}function B(){let D=Z[J];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Bt(){try{n.compressedTexImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function ot(){try{n.compressedTexImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function Tt(){try{n.texSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function Se(){try{n.texSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function Nt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function Ye(){try{n.texStorage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function R(){try{n.texStorage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function S(){try{n.texImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function W(){try{n.texImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function ce(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function se(D,ne){d[D]!==ne&&(n.pixelStorei(D,ne),d[D]=ne)}function ge(D){k.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),k.copy(D))}function Me(D){Y.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function Q(D,ne){let K=c.get(ne);K===void 0&&(K=new WeakMap,c.set(ne,K));let ye=K.get(D);ye===void 0&&(ye=n.getUniformBlockIndex(ne,D.name),n.uniformBlockBinding(ne,ye,ye),K.set(D,ye))}function ee(D,ne,K){let fe=c.get(ne).get(D);l[fe]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,K),l[fe]=K)}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,Z={},f={},l={},p=new WeakMap,g=[],x=null,h=!1,m=null,y=null,A=null,v=null,M=null,w=null,_=null,b=new et(0,0,0),P=0,T=!1,C=null,L=null,z=null,I=null,O=null,k.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Ee,bindFramebuffer:Qe,drawBuffers:Le,useProgram:ke,setBlending:me,setMaterial:de,setFlipSided:Re,setCullFace:ve,setLineWidth:Ze,setPolygonOffset:Ue,setScissorTest:rt,activeTexture:ut,bindTexture:xt,unbindTexture:B,compressedTexImage2D:Bt,compressedTexImage3D:ot,texImage2D:S,texImage3D:W,pixelStorei:se,getParameter:ce,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Ye,texStorage3D:R,texSubImage2D:Tt,texSubImage3D:Se,compressedTexSubImage2D:Nt,compressedTexSubImage3D:He,scissor:ge,viewport:Me,reset:_e}}function GM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,u=new WeakMap,d=new Set,f,p=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return h?new OffscreenCanvas(R,S):Qa("canvas")}function y(R,S,W){let ce=1,se=Ye(R);if((se.width>W||se.height>W)&&(ce=W/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(ce*se.width),Me=Math.floor(ce*se.height);f===void 0&&(f=m(ge,Me));let Q=S?m(ge,Me):f;return Q.width=ge,Q.height=Me,Q.getContext("2d").drawImage(R,0,0,ge,Me),Ve("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+Me+")."),Q}else return"data"in R&&Ve("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function A(R){return R.generateMipmaps}function v(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,S,W,ce,se,ge=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;ce&&(Me=e.get("EXT_texture_norm16"),Me||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8),W===n.UNSIGNED_SHORT&&Me&&(Q=Me.R16_EXT),W===n.SHORT&&Me&&(Q=Me.R16_SNORM_EXT)),S===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),S===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8),W===n.UNSIGNED_SHORT&&Me&&(Q=Me.RG16_EXT),W===n.SHORT&&Me&&(Q=Me.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&(W===n.UNSIGNED_SHORT&&Me&&(Q=Me.RGB16_EXT),W===n.SHORT&&Me&&(Q=Me.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),S===n.RGBA){let ee=ge?Ka:ft.getTransfer(se);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=ee===Mt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&Me&&(Q=Me.RGBA16_EXT),W===n.SHORT&&Me&&(Q=Me.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(R,S){let W;return R?S===null||S===_i||S===hr?W=n.DEPTH24_STENCIL8:S===yi?W=n.DEPTH32F_STENCIL8:S===ca&&(W=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_i||S===hr?W=n.DEPTH_COMPONENT24:S===yi?W=n.DEPTH_COMPONENT32F:S===ca&&(W=n.DEPTH_COMPONENT16),W}function b(R,S){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vt&&R.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=new WeakRef(R);i.get(R).__ref=S,g.add(S),x.register(R,S,S)}function T(R){let S=i.get(R).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function C(R){z(R.target)}function L(R){I(R.target)}function z(R){R.removeEventListener("dispose",C),T(R),G(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function I(R){R.removeEventListener("dispose",L),T(R),q(R)}function O(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):z(S))}g.clear(),d.clear()}function G(R){let S=i.get(R);if(S.__webglInit===void 0)return;let W=R.source,ce=p.get(W);if(ce){let se=ce[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&N(R),Object.keys(ce).length===0&&p.delete(W)}i.remove(R)}function N(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let W=R.source,ce=p.get(W);delete ce[S.__cacheKey],a.memory.textures--}function q(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&z(W),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(S.__webglFramebuffer[se]))for(let ge=0;ge<S.__webglFramebuffer[se].length;ge++)n.deleteFramebuffer(S.__webglFramebuffer[se][ge]);else n.deleteFramebuffer(S.__webglFramebuffer[se]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[se])}else{if(Array.isArray(S.__webglFramebuffer))for(let se=0;se<S.__webglFramebuffer.length;se++)n.deleteFramebuffer(S.__webglFramebuffer[se]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let se=0;se<S.__webglColorRenderbuffer.length;se++)S.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[se]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ce=R.textures;for(let se=0,ge=ce.length;se<ge;se++){let Me=i.get(ce[se]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(ce[se])}i.remove(R)}let H=0;function J(){H=0}function Z(){return H}function he(R){H=R}function Ie(){let R=H;return R>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function k(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Y(R,S){let W=i.get(R);if(R.isVideoTexture&&Nt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ce=R.image;if(ce===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{de(W,R,S);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+S)}function ie(R,S){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){de(W,R,S);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+S)}function oe(R,S){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){de(W,R,S);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+S)}function re(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){Re(W,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+S)}let Ee={[Wr]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Xr]:n.MIRRORED_REPEAT},Qe={[Vt]:n.NEAREST,[Ac]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[la]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},Le={[L0]:n.NEVER,[vd]:n.ALWAYS,[N0]:n.LESS,[_d]:n.LEQUAL,[O0]:n.EQUAL,[yd]:n.GEQUAL,[U0]:n.GREATER,[F0]:n.NOTEQUAL};function ke(R,S){if(S.type===yi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===on||S.magFilter===la||S.magFilter===ur||S.magFilter===xi||S.minFilter===on||S.minFilter===la||S.minFilter===ur||S.minFilter===xi)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ee[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ee[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ee[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Qe[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Qe[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Le[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Vt||S.minFilter!==ur&&S.minFilter!==xi||S.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Xe(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C),P(S));let ce=S.source,se=p.get(ce);se===void 0&&(se={},p.set(ce,se));let ge=k(S);if(ge!==R.__cacheKey){se[ge]===void 0&&(se[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),se[ge].usedTimes++;let Me=se[R.__cacheKey];Me!==void 0&&(se[R.__cacheKey].usedTimes--,Me.usedTimes===0&&N(S)),R.__cacheKey=ge,R.__webglTexture=se[ge].texture}return W}function te(R,S,W){return Math.floor(Math.floor(R/W)/S)}function me(R,S,W,ce){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,W,ce,S.data);else{ge.sort((D,ne)=>D.start-ne.start);let Me=0;for(let D=1;D<ge.length;D++){let ne=ge[Me],K=ge[D],ye=ne.start+ne.count,fe=te(K.start,S.width,4),xe=te(ne.start,S.width,4);K.start<=ye+1&&fe===xe&&te(K.start+K.count-1,S.width,4)===fe?ne.count=Math.max(ne.count,K.start+K.count-ne.start):(++Me,ge[Me]=K)}ge.length=Me+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let D=0,ne=ge.length;D<ne;D++){let K=ge[D],ye=Math.floor(K.start/4),fe=Math.ceil(K.count/4),xe=ye%S.width,ze=Math.floor(ye/S.width),nt=fe,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(n.TEXTURE_2D,0,xe,ze,nt,ue,W,ce,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function de(R,S,W){let ce=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ce=n.TEXTURE_3D);let se=Xe(R,S),ge=S.source;t.bindTexture(ce,R.__webglTexture,n.TEXTURE0+W);let Me=i.get(ge);if(ge.version!==Me.__version||se===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ue=ft.getPrimaries(ft.workingColorSpace),Ge=S.colorSpace===bi?null:ft.getPrimaries(S.colorSpace),tt=S.colorSpace===bi||ue===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=y(S.image,!1,s.maxTextureSize);ee=He(S,ee);let _e=r.convert(S.format,S.colorSpace),D=r.convert(S.type),ne=w(S.internalFormat,_e,D,S.normalized,S.colorSpace,S.isVideoTexture);ke(ce,S);let K,ye=S.mipmaps,fe=S.isVideoTexture!==!0,xe=Me.__version===void 0||se===!0,ze=ge.dataReady,nt=b(S,ee);if(S.isDepthTexture)ne=_(S.format===Qi,S.type),xe&&(fe?t.texStorage2D(n.TEXTURE_2D,1,ne,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,ne,ee.width,ee.height,0,_e,D,null));else if(S.isDataTexture)if(ye.length>0){fe&&xe&&t.texStorage2D(n.TEXTURE_2D,nt,ne,ye[0].width,ye[0].height);for(let ue=0,Ge=ye.length;ue<Ge;ue++)K=ye[ue],fe?ze&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,_e,D,K.data):t.texImage2D(n.TEXTURE_2D,ue,ne,K.width,K.height,0,_e,D,K.data);S.generateMipmaps=!1}else fe?(xe&&t.texStorage2D(n.TEXTURE_2D,nt,ne,ee.width,ee.height),ze&&me(S,ee,_e,D)):t.texImage2D(n.TEXTURE_2D,0,ne,ee.width,ee.height,0,_e,D,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){fe&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,ne,ye[0].width,ye[0].height,ee.depth);for(let ue=0,Ge=ye.length;ue<Ge;ue++)if(K=ye[ue],S.format!==Xn)if(_e!==null)if(fe){if(ze)if(S.layerUpdates.size>0){let tt=Id(K.width,K.height,S.format,S.type);for(let Te of S.layerUpdates){let At=K.data.subarray(Te*tt/K.data.BYTES_PER_ELEMENT,(Te+1)*tt/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Te,K.width,K.height,1,_e,At)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,ee.depth,_e,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,ne,K.width,K.height,ee.depth,0,K.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,ee.depth,_e,D,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,ne,K.width,K.height,ee.depth,0,_e,D,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{fe&&xe&&t.texStorage2D(n.TEXTURE_2D,nt,ne,ye[0].width,ye[0].height);for(let ue=0,Ge=ye.length;ue<Ge;ue++)K=ye[ue],S.format!==Xn?_e!==null?fe?ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,_e,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,ne,K.width,K.height,0,K.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?ze&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,_e,D,K.data):t.texImage2D(n.TEXTURE_2D,ue,ne,K.width,K.height,0,_e,D,K.data)}else if(S.isDataArrayTexture)if(fe){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,ne,ee.width,ee.height,ee.depth),ze)if(S.layerUpdates.size>0){let ue=Id(ee.width,ee.height,S.format,S.type);for(let Ge of S.layerUpdates){let tt=ee.data.subarray(Ge*ue/ee.data.BYTES_PER_ELEMENT,(Ge+1)*ue/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,ee.width,ee.height,1,_e,D,tt)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,D,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,ee.width,ee.height,ee.depth,0,_e,D,ee.data);else if(S.isData3DTexture)fe?(xe&&t.texStorage3D(n.TEXTURE_3D,nt,ne,ee.width,ee.height,ee.depth),ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,D,ee.data)):t.texImage3D(n.TEXTURE_3D,0,ne,ee.width,ee.height,ee.depth,0,_e,D,ee.data);else if(S.isFramebufferTexture){if(xe)if(fe)t.texStorage2D(n.TEXTURE_2D,nt,ne,ee.width,ee.height);else{let ue=ee.width,Ge=ee.height;for(let tt=0;tt<nt;tt++)t.texImage2D(n.TEXTURE_2D,tt,ne,ue,Ge,0,_e,D,null),ue>>=1,Ge>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ee.parentNode!==ue){ue.appendChild(ee),d.add(S),ue.onpaint=Ge=>{let tt=Ge.changedElements;for(let Te of d)tt.includes(Te.image)&&(Te.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let tt=n.RGBA,Te=n.RGBA,At=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,tt,Te,At,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ye.length>0){if(fe&&xe){let ue=Ye(ye[0]);t.texStorage2D(n.TEXTURE_2D,nt,ne,ue.width,ue.height)}for(let ue=0,Ge=ye.length;ue<Ge;ue++)K=ye[ue],fe?ze&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,_e,D,K):t.texImage2D(n.TEXTURE_2D,ue,ne,_e,D,K);S.generateMipmaps=!1}else if(fe){if(xe){let ue=Ye(ee);t.texStorage2D(n.TEXTURE_2D,nt,ne,ue.width,ue.height)}ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,D,ee)}else t.texImage2D(n.TEXTURE_2D,0,ne,_e,D,ee);A(S)&&S.mipmapsAutoUpdate===!0&&v(ce),Me.__version=ge.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Re(R,S,W){if(S.image.length!==6)return;let ce=Xe(R,S),se=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let ge=i.get(se);if(se.version!==ge.__version||ce===!0){t.activeTexture(n.TEXTURE0+W);let Me=ft.getPrimaries(ft.workingColorSpace),Q=S.colorSpace===bi?null:ft.getPrimaries(S.colorSpace),ee=S.colorSpace===bi||Me===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,ne=[];for(let Te=0;Te<6;Te++)!_e&&!D?ne[Te]=y(S.image[Te],!0,s.maxCubemapSize):ne[Te]=D?S.image[Te].image:S.image[Te],ne[Te]=He(S,ne[Te]);let K=ne[0],ye=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),xe=w(S.internalFormat,ye,fe,S.normalized,S.colorSpace),ze=S.isVideoTexture!==!0,nt=ge.__version===void 0||ce===!0,ue=se.dataReady,Ge=b(S,K);ke(n.TEXTURE_CUBE_MAP,S);let tt;if(S.isDepthTexture){if(xe=_(S.format===Qi,S.type),nt)if(ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,xe,K.width,K.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,K.width,K.height,0,ye,fe,null)}else if(_e){ze&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,xe,K.width,K.height);for(let Te=0;Te<6;Te++){tt=ne[Te].mipmaps;for(let At=0;At<tt.length;At++){let Kt=tt[At];S.format!==Xn?ye!==null?ze?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At,0,0,Kt.width,Kt.height,ye,Kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At,xe,Kt.width,Kt.height,0,Kt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At,0,0,Kt.width,Kt.height,ye,fe,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At,xe,Kt.width,Kt.height,0,ye,fe,Kt.data)}}}else{if(tt=S.mipmaps,ze&&nt){tt.length>0&&Ge++;let Te=Ye(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,xe,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(D){ze?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ne[Te].width,ne[Te].height,ye,fe,ne[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,ne[Te].width,ne[Te].height,0,ye,fe,ne[Te].data);for(let At=0;At<tt.length;At++){let ss=tt[At].image[Te].image;ze?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At+1,0,0,ss.width,ss.height,ye,fe,ss.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At+1,xe,ss.width,ss.height,0,ye,fe,ss.data)}}else{ze?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ye,fe,ne[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,ye,fe,ne[Te]);for(let At=0;At<tt.length;At++){let Kt=tt[At];ze?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At+1,0,0,ye,fe,Kt.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At+1,xe,ye,fe,Kt.image[Te])}}}A(S)&&S.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ge.__version=se.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ve(R,S,W,ce,se,ge){let Me=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ee=w(W.internalFormat,Me,Q,W.normalized,W.colorSpace),_e=i.get(S),D=i.get(W);if(D.__renderTarget=S,!_e.__hasExternalTextures){let ne=Math.max(1,S.width>>ge),K=Math.max(1,S.height>>ge);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ge,ee,ne,K,S.depth,0,Me,Q,null):t.texImage2D(se,ge,ee,ne,K,0,Me,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Se(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,se,D.__webglTexture,0,Tt(S)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,se,D.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(R,S,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let ce=S.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,ge=_(S.stencilBuffer,se),Me=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(S),ge,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(S),ge,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ge,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,R)}else{let ce=S.textures;for(let se=0;se<ce.length;se++){let ge=ce[se],Me=r.convert(ge.format,ge.colorSpace),Q=r.convert(ge.type),ee=w(ge.internalFormat,Me,Q,ge.normalized,ge.colorSpace);Se(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(S),ee,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(S),ee,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ee,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(R,S,W){let ce=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(S.depthTexture);se.__renderTarget=S;let ge=ce?S.depthTexture.image[0]:S.depthTexture.image;(!se.__webglTexture||ge.width!==S.width||ge.height!==S.height)&&(ge.width=S.width,ge.height=S.height,S.depthTexture.needsUpdate=!0),ce?re(S.depthTexture,0):Y(S.depthTexture,0);let Me=se.__webglTexture,Q=Tt(S),ee=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,_e=S.depthTexture.format===Qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===ji)Se(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ee,Me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ee,Me,0);else if(S.depthTexture.format===Qi)Se(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ee,Me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ee,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(R){let S=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ce){let se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=ce}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)Ue(S.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?Ue(S.__webglFramebuffer[0],R,0):Ue(S.__webglFramebuffer,R,0);else if(W){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]===void 0)S.__webglDepthbuffer[ce]=n.createRenderbuffer(),Ze(S.__webglDepthbuffer[ce],R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ze(S.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(R,S,W){let ce=i.get(R);S!==void 0&&ve(ce.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&rt(R)}function xt(R){let S=R.texture,W=i.get(R),ce=i.get(S);R.addEventListener("dispose",L),P(R);let se=R.textures,ge=R.isWebGLCubeRenderTarget===!0,Me=se.length>1;if(Me||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=S.version,a.memory.textures++),ge){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ee=0;ee<S.mipmaps.length;ee++)W.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else W.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)W.__webglFramebuffer[Q]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Me)for(let Q=0,ee=se.length;Q<ee;Q++){let _e=i.get(se[Q]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Se(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<se.length;Q++){let ee=se[Q];W.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let _e=r.convert(ee.format,ee.colorSpace),D=r.convert(ee.type),ne=w(ee.internalFormat,_e,D,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),K=Tt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,ne,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),ke(n.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ve(W.__webglFramebuffer[Q][ee],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else ve(W.__webglFramebuffer[Q],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(S)?v(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let Q=0,ee=se.length;Q<ee;Q++){let _e=se[Q],D=i.get(_e),ne=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,D.__webglTexture),ke(ne,_e),ve(W.__webglFramebuffer,R,_e,n.COLOR_ATTACHMENT0+Q,ne,0),A(_e)&&v(ne)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,ce.__webglTexture),ke(Q,S),S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ve(W.__webglFramebuffer[ee],R,S,n.COLOR_ATTACHMENT0,Q,ee);else ve(W.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,Q,0);A(S)?v(Q):S.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&rt(R)}function B(R){let S=R.textures;for(let W=0,ce=S.length;W<ce;W++){let se=S[W];if(A(se)&&se.mipmapsAutoUpdate===!0){let ge=M(R),Me=i.get(se).__webglTexture;t.bindTexture(ge,Me),v(ge),t.unbindTexture()}}}let Bt=[];function ot(R){if(R.samples>0){if(Se(R)===!1){let S=R.textures,W=R.width,ce=R.height,se=n.COLOR_BUFFER_BIT,ge=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(R),Q=S.length>1;if(Q)for(let _e=0;_e<S.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let _e=0;_e<S.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);let D=i.get(S[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,W,ce,0,0,W,ce,se,n.NEAREST),l===!0&&(Bt.length=0,Bt.push(n.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Bt.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let _e=0;_e<S.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);let D=i.get(S[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Tt(R){return Math.min(s.maxSamples,R.samples)}function Se(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Nt(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function He(R,S){let W=R.colorSpace,ce=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ja&&W!==bi&&(ft.getTransfer(W)===Mt?(ce!==Xn||se!==On)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",W)),S}function Ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=J,this.getTextureUnits=Z,this.setTextureUnits=he,this.setTexture2D=Y,this.setTexture2DArray=ie,this.setTexture3D=oe,this.setTextureCube=re,this.rebindTextures=ut,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Se,this.dispose=O}function HM(n,e){function t(i,s=bi){let r,a=ft.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===Tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hd)return n.BYTE;if(i===dd)return n.SHORT;if(i===ca)return n.UNSIGNED_SHORT;if(i===Ec)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===md)return n.ALPHA;if(i===gd)return n.RGB;if(i===Xn)return n.RGBA;if(i===ji)return n.DEPTH_COMPONENT;if(i===Qi)return n.DEPTH_STENCIL;if(i===xd)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===Rc)return n.RG_INTEGER;if(i===Ic)return n.RGBA_INTEGER;if(i===Eo||i===To||i===wo||i===Co)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===Dc||i===Lc||i===Nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===Uc||i===Fc||i===Bc||i===zc||i===Ro||i===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oc||i===Uc)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return r.COMPRESSED_R11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ro)return r.COMPRESSED_RG11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gc||i===Hc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===jc||i===$c||i===Zc||i===Jc||i===Kc||i===Qc||i===eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$c)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tu||i===nu||i===iu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===tu)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ru||i===Io||i===au)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===su)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var VM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WM=`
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

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pi({vertexShader:VM,fragmentShader:WM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ln(new go(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends gi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",h=new zd,m={},y=t.getContextAttributes(),A=null,v=null,M=[],w=[],_=new pe,b=null,P=null,T=new En;T.viewport=new It;let C=new En;C.viewport=new It;let L=[T,C],z=new bc,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Y=M[k];return Y===void 0&&(Y=new Jr,M[k]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(k){let Y=M[k];return Y===void 0&&(Y=new Jr,M[k]=Y),Y.getGripSpace()},this.getHand=function(k){let Y=M[k];return Y===void 0&&(Y=new Jr,M[k]=Y),Y.getHandSpace()};function G(k){let Y=w.indexOf(k.inputSource);if(Y===-1)return;let ie=M[Y];ie!==void 0&&(ie.update(k.inputSource,k.frame,c||a),ie.dispatchEvent({type:k.type,data:k.inputSource}))}function N(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let k=0;k<M.length;k++){let Y=w[k];Y!==null&&(w[k]=null,M[k].disconnect(Y))}I=null,O=null,h.reset();for(let k in m)delete m[k];if(e.setRenderTarget(A),p=null,f=null,d=null,s=null,v=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),P!==null){let k=P.camera;k.fov=P.fov,k.zoom=P.zoom,k.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,oe=null,re=null;y.depth&&(re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=y.stencil?Qi:ji,oe=y.stencil?hr:_i);let Ee={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Hn(f.textureWidth,f.textureHeight,{format:Xn,type:On,depthTexture:new Ki(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Hn(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function q(k){for(let Y=0;Y<k.removed.length;Y++){let ie=k.removed[Y],oe=w.indexOf(ie);oe>=0&&(w[oe]=null,M[oe].disconnect(ie))}for(let Y=0;Y<k.added.length;Y++){let ie=k.added[Y],oe=w.indexOf(ie);if(oe===-1){for(let Ee=0;Ee<M.length;Ee++)if(Ee>=w.length){w.push(ie),oe=Ee;break}else if(w[Ee]===null){w[Ee]=ie,oe=Ee;break}if(oe===-1)break}let re=M[oe];re&&re.connect(ie)}}function H(k,Y){Y===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Y.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Y=k.near,ie=k.far;h.texture!==null&&(h.depthNear>0&&(Y=h.depthNear),h.depthFar>0&&(ie=h.depthFar)),z.near=C.near=T.near=Y,z.far=C.far=T.far=ie,(I!==z.near||O!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,O=z.far),z.layers.mask=k.layers.mask|6,T.layers.mask=z.layers.mask&-5,C.layers.mask=z.layers.mask&-3;let oe=k.parent,re=z.cameras;H(z,oe);for(let Ee=0;Ee<re.length;Ee++)H(re[Ee],oe);z.projectionMatrix.copy(T.projectionMatrix),z.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&k.isPerspectiveCamera&&(P={camera:k,fov:k.fov,zoom:k.zoom}),J(k,z,oe)};function J(k,Y,ie){ie===null?k.matrix.copy(Y.matrixWorld):(k.matrix.copy(ie.matrixWorld),k.matrix.invert(),k.matrix.multiply(Y.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=$r*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(z)},this.getCameraTexture=function(k){return m[k]};let Z=null;function he(k,Y){if(u=Y.getViewerPose(c||a),g=Y,u!==null){let ie=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let oe=!1;ie.length!==z.cameras.length&&(z.cameras.length=0,oe=!0);for(let Le=0;Le<ie.length;Le++){let ke=ie[Le],Xe=null;if(p!==null)Xe=p.getViewport(ke);else{let me=d.getViewSubImage(f,ke);Xe=me.viewport,Le===0&&(e.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(v))}let te=L[Le];te===void 0&&(te=new En,te.layers.enable(Le),te.viewport=new It,L[Le]=te),te.matrix.fromArray(ke.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ke.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Le===0&&(z.matrix.copy(te.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),oe===!0&&z.cameras.push(te)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Le=d.getDepthInformation(ie[0]);Le&&Le.isValid&&Le.texture&&h.init(Le,s.renderState)}if(re&&re.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Le=0;Le<ie.length;Le++){let ke=ie[Le].camera;if(ke){let Xe=m[ke];Xe||(Xe=new ao,m[ke]=Xe);let te=d.getCameraImage(ke);Xe.sourceTexture=te}}}}for(let ie=0;ie<M.length;ie++){let oe=w[ie],re=M[ie];oe!==null&&re!==void 0&&re.update(oe,Y,c||a)}Z&&Z(k,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let Ie=new vg;Ie.setAnimationLoop(he),this.setAnimationLoop=function(k){Z=k},this.dispose=function(){}}},XM=new Et,Ig=new je;Ig.set(-1,0,0,0,1,0,0,0,1);function qM(n,e){function t(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function i(h,m){m.color.getRGB(h.fogColor.value,wd(n)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function s(h,m,y,A,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(h,m):m.isMeshLambertMaterial?(r(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(h,m),d(h,m)):m.isMeshPhongMaterial?(r(h,m),u(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(h,m),f(h,m),m.isMeshPhysicalMaterial&&p(h,m,v)):m.isMeshMatcapMaterial?(r(h,m),g(h,m)):m.isMeshDepthMaterial?r(h,m):m.isMeshDistanceMaterial?(r(h,m),x(h,m)):m.isMeshNormalMaterial?r(h,m):m.isLineBasicMaterial?(a(h,m),m.isLineDashedMaterial&&o(h,m)):m.isPointsMaterial?l(h,m,y,A):m.isSpriteMaterial?c(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,t(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===Rn&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,t(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===Rn&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,t(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,t(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);let y=e.get(m),A=y.envMap,v=y.envMapRotation;A&&(h.envMap.value=A,h.envMapRotation.value.setFromMatrix4(XM.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Ig),h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,h.aoMapTransform))}function a(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform))}function o(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function l(h,m,y,A){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*y,h.scale.value=A*.5,m.map&&(h.map.value=m.map,t(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function c(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function u(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function d(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function f(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function p(h,m,y){h.ior.value=m.ior,m.diffuseRoughness>0&&(h.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.retroreflectivity>0&&(h.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,m){m.matcap&&(h.matcap.value=m.matcap)}function x(h,m){let y=e.get(m).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function YM(n,e,t,i){let s={},r={};function a(y,A){let v=A.program;i.uniformBlockBinding(y,v,s[y.id])}function o(y,A){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",h));let M=A.program;i.updateUBOMapping(y,M);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let A=n.createBuffer(),v=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,v,M),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],v=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let w=0,_=v.length;w<_;w++){let b=v[w];if(Array.isArray(b))for(let P=0,T=b.length;P<T;P++)u(b[P],w,P,M);else u(b,w,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,A,v,M){if(f(y,A,v,M)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){let T=_[P],C=x(T,!0);d(T,y.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function d(y,A,v){typeof y=="number"||typeof y=="boolean"?A[v]=y:y.isMatrix3?(A[v]=y.elements[0],A[v+1]=y.elements[1],A[v+2]=y.elements[2],A[v+3]=0,A[v+4]=y.elements[3],A[v+5]=y.elements[4],A[v+6]=y.elements[5],A[v+7]=0,A[v+8]=y.elements[6],A[v+9]=y.elements[7],A[v+10]=y.elements[8],A[v+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-v),v):y.toArray(A,v)}function f(y,A,v,M){let w=y.value,_=A+"_"+v;if(Array.isArray(w)){M[_]===void 0&&(M[_]=[]);let b=M[_],P=!1;for(let T=0;T<w.length;T++)p(w[T],b,T)===!0&&(P=!0);return P}return p(w,M,_)}function p(y,A,v){if(A[v]===void 0)return typeof y=="number"||typeof y=="boolean"?A[v]=y:ArrayBuffer.isView(y)?A[v]=y.slice():A[v]=y.clone(),!0;{let M=A[v];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return A[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function g(y){let A=y.uniforms,v=0,M=16;for(let _=0,b=A.length;_<b;_++){let P=Array.isArray(A[_])?A[_]:[A[_]];for(let T=0,C=P.length;T<C;T++){let L=P[T],z=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(A[_])||Array.isArray(L.value),O=v;for(let N=0,q=z.length;N<q;N++){let H=z[N],J=x(H,I),Z=v%M,he=Z%J.boundary,Ie=Z+he;v+=he,Ie!==0&&M-Ie<J.storage&&(v+=M-Ie),N===0&&(O=v),v+=J.storage}let G=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new G((v-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let w=v%M;return w>0&&(v+=M-w),y.__size=v,y.__cache={},this}function x(y,A){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function h(y){let A=y.target;A.removeEventListener("dispose",h),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var jM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function $M(){return Li===null&&(Li=new Jl(jM,16,16,Ps,vi),Li.name="DFG_LUT",Li.minFilter=on,Li.magFilter=on,Li.wrapS=ni,Li.wrapT=ni,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var hu=class{constructor(e={}){let{canvas:t=z0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=On}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=p,h=new Set([Ic,Rc,Cc]),m=new Set([On,_i,ca,hr,Tc,wc]),y=new Uint32Array(4),A=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},M=null,w=null,_=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,L=null,z=null,I=null,O=null;this._outputColorSpace=Mn;let G=0,N=0,q=null,H=-1,J=null,Z=new It,he=new It,Ie=null,k=new et(0),Y=0,ie=t.width,oe=t.height,re=1,Ee=null,Qe=null,Le=new It(0,0,ie,oe),ke=new It(0,0,ie,oe),Xe=!1,te=new bs,me=new Kl,de=!1,Re=!1,ve=new Et,Ze=new F,Ue=new It,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function xt(){return q===null?re:1}let B=i;function Bt(E,U){return t.getContext(E,U)}let ot,Tt,Se,Nt,He,Ye,R,S,W,ce,se,ge,Me,Q,ee,_e,D,ne,K,ye,fe,xe,ze;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Te,!1),B===null){let U="webgl2";if(B=Bt(U,E),B===null)throw Bt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(E){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),qe("WebGLRenderer: "+E.message),E}function nt(){ot=new aS(B),ot.init(),fe=new HM(B,ot),Tt=new $b(B,ot,e,fe),Se=new kM(B,ot),Tt.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),z=B.createFramebuffer(),I=B.createFramebuffer(),O=B.createFramebuffer(),Nt=new cS(B),He=new TM,Ye=new GM(B,ot,Se,He,Tt,fe,Nt),R=new rS(T),S=new hv(B),xe=new Yb(B,S),W=new oS(B,S,Nt,xe),ce=new hS(B,W,S,xe,Nt),ne=new uS(B,Tt,Ye),ee=new Zb(He),se=new EM(T,R,ot,Tt,xe,ee),ge=new qM(T,He),Me=new CM,Q=new NM(ot),D=new qb(T,R,Se,ce,g,l),_e=new zM(T,ce,Tt),ze=new YM(B,Nt,Tt,Se),K=new jb(B,ot,Nt),ye=new lS(B,ot,Nt),Nt.programs=se.programs,T.capabilities=Tt,T.extensions=ot,T.properties=He,T.renderLists=Me,T.shadowMap=_e,T.state=Se,T.info=Nt}x!==On&&(P=new fS(x,t.width,t.height,o,s,r));let ue=new kd(T,B);this.xr=ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(E){E!==void 0&&(re=E,this.setSize(ie,oe,!1))},this.getSize=function(E){return E.set(ie,oe)},this.setSize=function(E,U,$=!0){if(ue.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=E,oe=U,t.width=Math.floor(E*re),t.height=Math.floor(U*re),$===!0&&(t.style.width=E+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(ie*re,oe*re).floor()},this.setDrawingBufferSize=function(E,U,$){ie=E,oe=U,re=$,t.width=Math.floor(E*$),t.height=Math.floor(U*$),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===On){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(Le)},this.setViewport=function(E,U,$,V){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,U,$,V),Se.viewport(Z.copy(Le).multiplyScalar(xt()).round())},this.getScissor=function(E){return E.copy(ke)},this.setScissor=function(E,U,$,V){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,U,$,V),Se.scissor(he.copy(ke).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(E){Se.setScissorTest(Xe=E)},this.setOpaqueSort=function(E){Ee=E},this.setTransparentSort=function(E){Qe=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,$=!0){let V=0;if(E){let X=!1;if(q!==null){let Ae=q.texture.format;X=h.has(Ae)}if(X){let Ae=q.texture.type,De=m.has(Ae),be=D.getClearColor(),Ce=D.getClearAlpha(),Fe=be.r,Je=be.g,ht=be.b;De?(y[0]=Fe,y[1]=Je,y[2]=ht,y[3]=Ce,B.clearBufferuiv(B.COLOR,0,y)):(A[0]=Fe,A[1]=Je,A[2]=ht,A[3]=Ce,B.clearBufferiv(B.COLOR,0,A))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),D.dispose(),Me.dispose(),Q.dispose(),Ye.dispose(),He.dispose(),R.dispose(),ce.dispose(),W.dispose(),xe.dispose(),ze.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Hf),ue.removeEventListener("sessionend",Vf),zs.stop()};function Ge(E){E.preventDefault(),Sd("WebGLRenderer: Context Lost."),C=!0}function tt(){Sd("WebGLRenderer: Context Restored."),C=!1;let E=Nt.autoReset,U=_e.enabled,$=_e.autoUpdate,V=_e.needsUpdate,X=_e.type;nt(),Nt.autoReset=E,_e.enabled=U,_e.autoUpdate=$,_e.needsUpdate=V,_e.type=X}function Te(E){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function At(E){let U=E.target;U.removeEventListener("dispose",At),Kt(U)}function Kt(E){ss(E),He.remove(E)}function ss(E){let U=He.get(E).programs;U!==void 0&&(U.forEach(function($){se.releaseProgram($)}),E.isShaderMaterial&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,$,V,X,Ae){U===null&&(U=rt);let De=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=Wx(E,U,$,V,X);Se.setMaterial(V,De);let Ce=$.index,Fe=1;if(V.wireframe===!0){if(Ce=W.getWireframeAttribute($),Ce===void 0)return;Fe=2}let Je=$.drawRange,ht=$.attributes.position,Ne=Je.start*Fe,dt=(Je.start+Je.count)*Fe;Ae!==null&&(Ne=Math.max(Ne,Ae.start*Fe),dt=Math.min(dt,(Ae.start+Ae.count)*Fe)),Ce!==null?(Ne=Math.max(Ne,0),dt=Math.min(dt,Ce.count)):ht!=null&&(Ne=Math.max(Ne,0),dt=Math.min(dt,ht.count));let zt=dt-Ne;if(zt<0||zt===1/0)return;xe.setup(X,V,be,$,Ce);let Ct,wt=K;if(Ce!==null&&(Ct=S.get(Ce),wt=ye,wt.setIndex(Ct)),X.isMesh)V.wireframe===!0?(Se.setLineWidth(V.wireframeLinewidth*xt()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if(X.isLine){let hn=V.linewidth;hn===void 0&&(hn=1),Se.setLineWidth(hn*xt()),X.isLineSegments?wt.setMode(B.LINES):X.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else X.isPoints?wt.setMode(B.POINTS):X.isSprite&&wt.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))wt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let hn=X._multiDrawStarts,Oe=X._multiDrawCounts,vn=X._multiDrawCount,yt=Ce?S.get(Ce).bytesPerElement:1,ks=He.get(V).currentProgram.getUniforms();for(let dn=0;dn<vn;dn++)ks.setValue(B,"_gl_DrawID",dn),wt.render(hn[dn]/yt,Oe[dn])}else if(X.isInstancedMesh)wt.renderInstances(Ne,zt,X.count);else if($.isInstancedBufferGeometry){let hn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Oe=Math.min($.instanceCount,hn);wt.renderInstances(Ne,zt,Oe)}else wt.render(Ne,zt)};function Gf(E,U,$,V){L!==null&&E.isNodeMaterial&&L.setObject(V,E),de===!0&&ee.setState(E,$,!1),E.transparent===!0&&E.side===Nn&&E.forceSinglePass===!1?(E.side=Rn,E.needsUpdate=!0,ba(E,U,V),E.side=Is,E.needsUpdate=!0,ba(E,U,V),E.side=Nn):ba(E,U,V)}this.compile=function(E,U,$=null){$===null&&($=E),L!==null&&L.renderStart(E,U,$),w=Q.get($),w.init(U),b.push(w),$.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),E!==$&&E.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Re=this.localClippingEnabled,de=ee.init(this.clippingPlanes,Re),de===!0&&ee.setGlobalState(this.clippingPlanes,U),L!==null&&_e.render(w.state.shadowsArray,$,U);let V=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){let be=Ae[De];Gf(be,$,U,X),V.add(be)}else Gf(Ae,$,U,X),V.add(Ae)}),w=b.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(E,U,$=null){let V=this.compile(E,U,$);return new Promise(X=>{function Ae(){if(V.forEach(function(De){let Ce=He.get(De).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(De)}),V.size===0){X(E);return}setTimeout(Ae,10)}ot.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ou=null;function Hx(E){Ou&&Ou(E)}function Hf(){zs.stop()}function Vf(){zs.start()}let zs=new vg;zs.setAnimationLoop(Hx),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(E){Ou=E,ue.setAnimationLoop(E),E===null?zs.stop():zs.start()},ue.addEventListener("sessionstart",Hf),ue.addEventListener("sessionend",Vf),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(E,U);let $=ue.enabled===!0&&ue.isPresenting===!0,V=P!==null&&(q===null||$)&&P.begin(T,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,U,q),w=Q.get(E,b.length),w.init(U),w.state.textureUnits=Ye.getTextureUnits(),b.push(w),ve.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?me.setFromArrayCamera(U):te.setFromProjectionMatrix(ve,ii,U.reversedDepth),Re=this.localClippingEnabled,de=ee.init(this.clippingPlanes,Re),M=Me.get(E,_.length),M.init(),_.push(M),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let De=T.xr.getDepthSensingMesh();De!==null&&Uu(De,U,-1/0,T.sortObjects)}Uu(E,U,0,T.sortObjects),M.finish(),L!==null&&L.updateLights(w.state.lightsArray),T.sortObjects===!0&&M.sort(Ee,Qe),ut=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ut&&D.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),de===!0&&ee.beginShadows();let X=w.state.shadowsArray;if(_e.render(X,E,U),de===!0&&ee.endShadows(),(V&&P.hasRenderPass())===!1){let De=M.opaque,be=M.transmissive;if(w.setupLights(),U.isArrayCamera){let Ce=U.cameras;if(be.length>0)for(let Fe=0,Je=Ce.length;Fe<Je;Fe++){let ht=Ce[Fe];Xf(De,be,E,ht)}ut&&D.render(E);for(let Fe=0,Je=Ce.length;Fe<Je;Fe++){let ht=Ce[Fe];Wf(M,E,ht,ht.viewport)}}else be.length>0&&Xf(De,be,E,U),ut&&D.render(E),Wf(M,E,U)}q!==null&&N===0&&(Ye.updateMultisampleRenderTarget(q),Ye.updateRenderTargetMipmap(q)),V&&P.end(T),E.isScene===!0&&E.onAfterRender(T,E,U),xe.resetDefaultState(),H=-1,J=null,b.pop(),b.length>0?(w=b[b.length-1],Ye.setTextureUnits(w.state.textureUnits),de===!0&&ee.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,L!==null&&L.renderEnd()};function Uu(E,U,$,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let De=U.isArrayCamera?me:te;if(!E.frustumCulled||E.intersectsFrustum(De)){V&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);let be=ce.update(E),Ce=E.material;Ce.visible&&M.push(E,be,Ce,$,Ue.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let De=U.isArrayCamera?me:te;if(!E.frustumCulled||E.intersectsFrustum(De)){let be=ce.update(E),Ce=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ue.copy(be.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(Ce)){let Fe=be.groups;for(let Je=0,ht=Fe.length;Je<ht;Je++){let Ne=Fe[Je],dt=Ce[Ne.materialIndex];dt&&dt.visible&&M.push(E,be,dt,$,Ue.z,Ne,U)}}else Ce.visible&&M.push(E,be,Ce,$,Ue.z,null,U)}}}let Ae=E.children;for(let De=0,be=Ae.length;De<be;De++)Uu(Ae[De],U,$,V)}function Wf(E,U,$,V){let{opaque:X,transmissive:Ae,transparent:De}=E;w.setupLightsView($),de===!0&&ee.setGlobalState(T.clippingPlanes,$),V&&Se.viewport(Z.copy(V)),X.length>0&&Xo(X,U,$),Ae.length>0&&Xo(Ae,U,$),De.length>0&&Xo(De,U,$),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Xf(E,U,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Ne=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Hn(1,1,{generateMipmaps:!0,type:Ne?vi:On,minFilter:xi,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Ae=w.state.transmissionRenderTarget[V.id],De=V.viewport||Z;Ae.setSize(De.z*T.transmissionResolutionScale,De.w*T.transmissionResolutionScale);let be=T.getRenderTarget(),Ce=T.getActiveCubeFace(),Fe=T.getActiveMipmapLevel();T.setRenderTarget(Ae),T.getClearColor(k),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),ut&&D.render($);let Je=T.toneMapping;T.toneMapping=Di;let ht=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),de===!0&&ee.setGlobalState(T.clippingPlanes,V),Xo(E,$,V),Ye.updateMultisampleRenderTarget(Ae),Ye.updateRenderTargetMipmap(Ae),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let dt=0,zt=U.length;dt<zt;dt++){let Ct=U[dt],{object:wt,geometry:hn,material:Oe,group:vn}=Ct;if(Oe.side===Nn&&wt.layers.test(V.layers)){let yt=Oe.side;Oe.side=Rn,Oe.needsUpdate=!0,qf(wt,$,V,hn,Oe,vn),Oe.side=yt,Oe.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ye.updateMultisampleRenderTarget(Ae),Ye.updateRenderTargetMipmap(Ae))}T.setRenderTarget(be,Ce,Fe),T.setClearColor(k,Y),ht!==void 0&&(V.viewport=ht),T.toneMapping=Je}function Xo(E,U,$){let V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Ae=E.length;X<Ae;X++){let De=E[X],{object:be,geometry:Ce,group:Fe}=De,Je=De.material;Je.allowOverride===!0&&V!==null&&(Je=V),be.layers.test($.layers)&&qf(be,U,$,Ce,Je,Fe)}}function qf(E,U,$,V,X,Ae){L!==null&&X.isNodeMaterial&&L.setObject(E,X),E.onBeforeRender(T,U,$,V,X,Ae),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(T,U,$,V,E,Ae),X.transparent===!0&&X.side===Nn&&X.forceSinglePass===!1?(X.side=Rn,X.needsUpdate=!0,T.renderBufferDirect($,U,V,X,E,Ae),X.side=Is,X.needsUpdate=!0,T.renderBufferDirect($,U,V,X,E,Ae),X.side=Nn):T.renderBufferDirect($,U,V,X,E,Ae),E.onAfterRender(T,U,$,V,X,Ae)}function Yf(E){let U=0;for(let $ of E)$.texture!==null&&U++;return U}function ba(E,U,$){U.isScene!==!0&&(U=rt);let V=He.get(E),X=w.state.lights,Ae=w.state.shadowsArray,De=X.state.version,be=se.getParameters(E,X.state,Ae,U,$,w.state.lightProbeGridArray),Ce=se.getProgramCacheKey(be),Fe=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Je=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=R.get(E.envMap||V.environment,Je),V.envMapRotation=V.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",At),Fe=new Map,V.programs=Fe,V.programVariants=new Map);let ht=Fe.get(Ce);if(ht!==void 0){if(V.currentProgram===ht&&V.lightsStateVersion===De)return $f(E,be),ht}else be.uniforms=se.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,$,be),E.onBeforeCompile(be,T),ht=se.acquireProgram(be,Ce),Fe.set(Ce,ht),V.uniforms=be.uniforms;let Ne=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=ee.uniform),$f(E,be),V.needsLights=qx(E),V.lightsStateVersion=De,V.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.lightProbe.value=X.state.probe,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Yf(w.state.lightProbeGridArray),V.currentProgram=ht,V.uniformsList=null,ht}function Vx(E,U,$,V,X){let Ae=He.get(E),De=Ae.currentProgram.id+","+V+","+X,be=Ae.programVariants.get(De);return be===void 0?(be=ba(E,U,$),Ae.programVariants.set(De,be)):(Ae.currentProgram=be,Ae.uniformsList=null,Ae.outputColorSpace=V,Ae.toneMapping=X),be}function jf(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=ua.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function $f(E,U){let $=He.get(E);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function Wx(E,U,$,V,X){U.isScene!==!0&&(U=rt),Ye.resetTextureUnits();let Ae=U.fog,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,be=q===null?T.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ft.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Fe=R.get(V.envMap||De,Ce),Je=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ht=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ne=!!$.morphAttributes.position,dt=!!$.morphAttributes.normal,zt=!!$.morphAttributes.color,Ct=Di;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ct=T.toneMapping);let wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,hn=wt!==void 0?wt.length:0,Oe=He.get(V),vn=w.state.lights;if(de===!0&&(Re===!0||E!==J)){let Dt=E===J&&V.id===H;ee.setState(V,E,Dt)}let yt=!1,ks=!1;V.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==vn.state.version||X.isBatchedMesh&&Oe.batching===!1||!X.isBatchedMesh&&Oe.batching===!0||X.isBatchedMesh&&Oe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Oe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Oe.instancing===!1||!X.isInstancedMesh&&Oe.instancing===!0||X.isSkinnedMesh&&Oe.skinning===!1||!X.isSkinnedMesh&&Oe.skinning===!0||X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null||Oe.envMap!==Fe||V.fog===!0&&Oe.fog!==Ae||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ee.numPlanes||Oe.numIntersection!==ee.numIntersection)||Oe.vertexAlphas!==Je||Oe.vertexTangents!==ht||Oe.morphTargets!==Ne||Oe.morphNormals!==dt||Oe.morphColors!==zt||Oe.morphTargetsCount!==hn||Oe.numLightProbeGrids!==Yf(w.state.lightProbeGridArray)?yt=!0:(Oe.outputColorSpace!==be||Oe.toneMapping!==Ct)&&(ks=!0):(yt=!0,Oe.__version=V.version);let dn=Oe.currentProgram;(yt===!0||ks===!0)&&(dn=ks===!0?Vx(V,U,X,be,Ct):ba(V,U,X),L&&V.isNodeMaterial&&L.onUpdateProgram(V,dn,Oe));let qo=!1,rs=!1,Gs=!1,gt=dn.getUniforms(),nn=Oe.uniforms;if(Se.useProgram(dn.program)&&(qo=!0,rs=!0,Gs=!0),V.id!==H&&(H=V.id,rs=!0),qo||J!==E){Se.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),gt.setValue(B,"projectionMatrix",E.projectionMatrix),gt.setValue(B,"viewMatrix",E.matrixWorldInverse);let Qt=gt.map.cameraPosition;Qt!==void 0&&Qt.setValue(B,Ze.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&gt.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,rs=!0,Gs=!0)}if(Oe.needsLights&&(vn.state.sunShadowMap.length>0&&gt.setValue(B,"sunShadowMap",vn.state.sunShadowMap,Ye),vn.state.directionalShadowMap.length>0&&gt.setValue(B,"directionalShadowMap",vn.state.directionalShadowMap,Ye),vn.state.spotShadowMap.length>0&&gt.setValue(B,"spotShadowMap",vn.state.spotShadowMap,Ye),vn.state.pointShadowMap.length>0&&gt.setValue(B,"pointShadowMap",vn.state.pointShadowMap,Ye)),X.isSkinnedMesh){gt.setOptional(B,X,"bindMatrix"),gt.setOptional(B,X,"bindMatrixInverse");let Dt=X.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),gt.setValue(B,"boneTexture",Dt.boneTexture,Ye))}X.isBatchedMesh&&(gt.setOptional(B,X,"batchingTexture"),gt.setValue(B,"batchingTexture",X._matricesTexture,Ye),gt.setOptional(B,X,"batchingIdTexture"),gt.setValue(B,"batchingIdTexture",X._indirectTexture,Ye),gt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&gt.setValue(B,"batchingColorTexture",X._colorsTexture,Ye));let ci=$.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&ne.update(X,$,dn),(rs||Oe.receiveShadow!==X.receiveShadow)&&(Oe.receiveShadow=X.receiveShadow,gt.setValue(B,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(nn.envMapIntensity.value=U.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=$M()),rs){if(gt.setValue(B,"toneMappingExposure",T.toneMappingExposure),Oe.needsLights&&Xx(nn,Gs),Ae&&V.fog===!0&&ge.refreshFogUniforms(nn,Ae),ge.refreshMaterialUniforms(nn,V,re,oe,w.state.transmissionRenderTarget[E.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Dt=v,Qt=0;for(let Bi of w.state.lightProbeGridArray)Bi.texture!==null&&(Dt.textures[Qt]=Bi.texture,Dt.min[Qt]=Bi.boundingBox.min,Dt.max[Qt]=Bi.boundingBox.max,Dt.resolution[Qt]=Bi.resolution,Qt++);for(let Bi in Dt)Dt[Bi].length=Qt;nn.probesSH.value=Dt.textures,nn.probesMin.value=Dt.min,nn.probesMax.value=Dt.max,nn.probesResolution.value=Dt.resolution}ua.upload(B,jf(Oe),nn,Ye)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ua.upload(B,jf(Oe),nn,Ye),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(B,"center",X.center),gt.setValue(B,"modelViewMatrix",X.modelViewMatrix),gt.setValue(B,"normalMatrix",X.normalMatrix),gt.setValue(B,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Dt=V.uniformsGroups;for(let Qt=0,Bi=Dt.length;Qt<Bi;Qt++){let Jf=Dt[Qt];ze.update(Jf,dn),ze.bind(Jf,dn)}}return dn}function Xx(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function qx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,U,$){let V=He.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),He.get(E.texture).__webglTexture=U,He.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let $=He.get(E);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,$=0){q=E,G=U,N=$;let V=null,X=!1,Ae=!1;if(E){let be=He.get(E);if(be.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(B.FRAMEBUFFER,be.__webglFramebuffer),Z.copy(E.viewport),he.copy(E.scissor),Ie=E.scissorTest,Se.viewport(Z),Se.scissor(he),Se.setScissorTest(Ie),H=-1;return}else if(be.__webglFramebuffer===void 0)Ye.setupRenderTarget(E);else if(be.__hasExternalTextures)Ye.rebindTextures(E,He.get(E.texture).__webglTexture,He.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Je=E.depthTexture;if(be.__boundDepthTexture!==Je){if(Je!==null&&He.has(Je)&&(E.width!==Je.image.width||E.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(E)}}let Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Ae=!0);let Fe=He.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?V=Fe[U][$]:V=Fe[U],X=!0):E.samples>0&&Ye.useMultisampledRTT(E)===!1?V=He.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?V=Fe[$]:V=Fe,Z.copy(E.viewport),he.copy(E.scissor),Ie=E.scissorTest}else Z.copy(Le).multiplyScalar(re).floor(),he.copy(ke).multiplyScalar(re).floor(),Ie=Xe;if($!==0&&(V=z),Se.bindFramebuffer(B.FRAMEBUFFER,V)&&Se.drawBuffers(E,V),Se.viewport(Z),Se.scissor(he),Se.setScissorTest(Ie),X){let be=He.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,$)}else if(Ae){let be=U;for(let Ce=0;Ce<E.textures.length;Ce++){let Fe=He.get(E.textures[Ce]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ce,Fe.__webglTexture,$,be)}}else if(E!==null&&$!==0){let be=He.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,$)}H=-1};function Zf(E){let U=He.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Tt.textureFormatReadable(E.format),U.__typeReadable=Tt.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,$,V,X,Ae,De,be=0){if(!(E&&E.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Ce=Ce[De],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){Se.bindFramebuffer(B.FRAMEBUFFER,Ce);try{let Fe=E.textures[be],Je=Fe.format,ht=Fe.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let Ne=Zf(Fe);if(Ne.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&$>=0&&$<=E.height-X&&B.readPixels(U,$,V,X,fe.convert(Je),fe.convert(ht),Ae)}finally{let Fe=q!==null?He.get(q).__webglFramebuffer:null;Se.bindFramebuffer(B.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,U,$,V,X,Ae,De,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Ce=Ce[De],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(U>=0&&U<=E.width-V&&$>=0&&$<=E.height-X){Se.bindFramebuffer(B.FRAMEBUFFER,Ce);let Fe=E.textures[be],Je=Fe.format,ht=Fe.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let Ne=Zf(Fe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.bufferData(B.PIXEL_PACK_BUFFER,Ae.byteLength,B.STREAM_READ),B.readPixels(U,$,V,X,fe.convert(Je),fe.convert(ht),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let zt=q!==null?He.get(q).__webglFramebuffer:null;Se.bindFramebuffer(B.FRAMEBUFFER,zt);let Ct=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await G0(B,Ct,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ae),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(dt),B.deleteSync(Ct),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,$=0){let V=Math.pow(2,-$),X=Math.floor(E.image.width*V),Ae=Math.floor(E.image.height*V),De=U!==null?U.x:0,be=U!==null?U.y:0;Ye.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,De,be,X,Ae),Se.unbindTexture()},this.copyTextureToTexture=function(E,U,$=null,V=null,X=0,Ae=0){let De,be,Ce,Fe,Je,ht,Ne,dt,zt,Ct=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if($!==null)De=$.max.x-$.min.x,be=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,Fe=$.min.x,Je=$.min.y,ht=$.isBox3?$.min.z:0;else{let gt=Math.pow(2,-X);De=Math.floor(Ct.width*gt),be=Math.floor(Ct.height*gt),E.isDataArrayTexture?Ce=Ct.depth:E.isData3DTexture?Ce=Math.floor(Ct.depth*gt):Ce=1,Fe=0,Je=0,ht=0}V!==null?(Ne=V.x,dt=V.y,zt=V.z):(Ne=0,dt=0,zt=0);let wt=fe.convert(U.format),hn=fe.convert(U.type),Oe;U.isData3DTexture?(Ye.setTexture3D(U,0),Oe=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ye.setTexture2DArray(U,0),Oe=B.TEXTURE_2D_ARRAY):(Ye.setTexture2D(U,0),Oe=B.TEXTURE_2D),Se.activeTexture(B.TEXTURE0),Se.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),Se.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Se.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let vn=Se.getParameter(B.UNPACK_ROW_LENGTH),yt=Se.getParameter(B.UNPACK_IMAGE_HEIGHT),ks=Se.getParameter(B.UNPACK_SKIP_PIXELS),dn=Se.getParameter(B.UNPACK_SKIP_ROWS),qo=Se.getParameter(B.UNPACK_SKIP_IMAGES);Se.pixelStorei(B.UNPACK_ROW_LENGTH,Ct.width),Se.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct.height),Se.pixelStorei(B.UNPACK_SKIP_PIXELS,Fe),Se.pixelStorei(B.UNPACK_SKIP_ROWS,Je),Se.pixelStorei(B.UNPACK_SKIP_IMAGES,ht);let rs=E.isDataArrayTexture||E.isData3DTexture,Gs=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let gt=He.get(E),nn=He.get(U),ci=He.get(gt.__renderTarget),Dt=He.get(nn.__renderTarget);Se.bindFramebuffer(B.READ_FRAMEBUFFER,ci.__webglFramebuffer),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Qt=0;Qt<Ce;Qt++)rs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(E).__webglTexture,X,ht+Qt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(U).__webglTexture,Ae,zt+Qt)),B.blitFramebuffer(Fe,Je,Fe+De,Je+be,Ne,dt,Ne+De,dt+be,B.DEPTH_BUFFER_BIT,B.NEAREST);Se.bindFramebuffer(B.READ_FRAMEBUFFER,null),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||He.has(E)){let gt=He.get(E),nn=He.get(U);Se.bindFramebuffer(B.READ_FRAMEBUFFER,I),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let ci=0;ci<Ce;ci++)rs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.__webglTexture,X,ht+ci):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,X),Gs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nn.__webglTexture,Ae,zt+ci):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,nn.__webglTexture,Ae),X!==0?B.blitFramebuffer(Fe,Je,Fe+De,Je+be,Ne,dt,Ne+De,dt+be,B.COLOR_BUFFER_BIT,B.NEAREST):Gs?B.copyTexSubImage3D(Oe,Ae,Ne,dt,zt+ci,Fe,Je,De,be):B.copyTexSubImage2D(Oe,Ae,Ne,dt,Fe,Je,De,be);Se.bindFramebuffer(B.READ_FRAMEBUFFER,null),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Gs?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Oe,Ae,Ne,dt,zt,De,be,Ce,wt,hn,Ct.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Oe,Ae,Ne,dt,zt,De,be,Ce,wt,Ct.data):B.texSubImage3D(Oe,Ae,Ne,dt,zt,De,be,Ce,wt,hn,Ct):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ae,Ne,dt,De,be,wt,hn,Ct.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ae,Ne,dt,Ct.width,Ct.height,wt,Ct.data):B.texSubImage2D(B.TEXTURE_2D,Ae,Ne,dt,De,be,wt,hn,Ct);Se.pixelStorei(B.UNPACK_ROW_LENGTH,vn),Se.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),Se.pixelStorei(B.UNPACK_SKIP_PIXELS,ks),Se.pixelStorei(B.UNPACK_SKIP_ROWS,dn),Se.pixelStorei(B.UNPACK_SKIP_IMAGES,qo),Ae===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Oe),Se.unbindTexture()},this.initRenderTarget=function(E){He.get(E).__webglFramebuffer===void 0&&Ye.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ye.setTextureCube(E,0):E.isData3DTexture?Ye.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ye.setTexture2DArray(E,0):Ye.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){G=0,N=0,q=null,Se.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var pu=class{parse(e,t={}){t=Object.assign({binary:!1},t);let i=t.binary,s=[],r=0;e.traverse(function(m){if(m.isMesh){let y=m.geometry,A=y.index,v=y.getAttribute("position");r+=A!==null?A.count/3:v.count/3,s.push({object3d:m,geometry:y})}});let a,o=80;if(i===!0){let m=r*2+r*3*4*4+80+4,y=new ArrayBuffer(m);a=new DataView(y),a.setUint32(o,r,!0),o+=4}else a="",a+=`solid exported
`;let l=new F,c=new F,u=new F,d=new F,f=new F,p=new F;for(let m=0,y=s.length;m<y;m++){let A=s[m].object3d,v=s[m].geometry,M=v.index,w=v.getAttribute("position");if(M!==null)for(let _=0;_<M.count;_+=3){let b=M.getX(_+0),P=M.getX(_+1),T=M.getX(_+2);g(b,P,T,w,A)}else for(let _=0;_<w.count;_+=3){let b=_+0,P=_+1,T=_+2;g(b,P,T,w,A)}}return i===!1&&(a+=`endsolid exported
`),a;function g(m,y,A,v,M){l.fromBufferAttribute(v,m),c.fromBufferAttribute(v,y),u.fromBufferAttribute(v,A),M.isSkinnedMesh===!0&&(M.applyBoneTransform(m,l),M.applyBoneTransform(y,c),M.applyBoneTransform(A,u)),l.applyMatrix4(M.matrixWorld),c.applyMatrix4(M.matrixWorld),u.applyMatrix4(M.matrixWorld),x(l,c,u),h(l),h(c),h(u),i===!0?(a.setUint16(o,0,!0),o+=2):(a+=`		endloop
`,a+=`	endfacet
`)}function x(m,y,A){d.subVectors(A,y),f.subVectors(m,y),d.cross(f).normalize(),p.copy(d).normalize(),i===!0?(a.setFloat32(o,p.x,!0),o+=4,a.setFloat32(o,p.y,!0),o+=4,a.setFloat32(o,p.z,!0),o+=4):(a+="	facet normal "+p.x+" "+p.y+" "+p.z+`
`,a+=`		outer loop
`)}function h(m){i===!0?(a.setFloat32(o,m.x,!0),o+=4,a.setFloat32(o,m.y,!0),o+=4,a.setFloat32(o,m.z,!0),o+=4):a+="			vertex "+m.x+" "+m.y+" "+m.z+`
`}}};var Dg={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Ds=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new qd(e)}),this.register(function(e){return new Yd(e)}),this.register(function(e){return new Jd(e)}),this.register(function(e){return new Kd(e)}),this.register(function(e){return new Qd(e)}),this.register(function(e){return new ef(e)}),this.register(function(e){return new jd(e)}),this.register(function(e){return new $d(e)}),this.register(function(e){return new Zd(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new sf(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new af(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){let r=new Xd,a=[];for(let o=0,l=this.pluginCallbacks.length;o<l;o++)a.push(this.pluginCallbacks[o](r));r.setPlugins(a),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}},ct={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Hd="KHR_mesh_quantization",qn={};qn[Vt]=ct.NEAREST;qn[Ac]=ct.NEAREST_MIPMAP_NEAREST;qn[ur]=ct.NEAREST_MIPMAP_LINEAR;qn[on]=ct.LINEAR;qn[la]=ct.LINEAR_MIPMAP_NEAREST;qn[xi]=ct.LINEAR_MIPMAP_LINEAR;qn[ni]=ct.CLAMP_TO_EDGE;qn[Wr]=ct.REPEAT;qn[Xr]=ct.MIRRORED_REPEAT;var Lg={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},ZM=new et,Ng=12,JM=1179937895,KM=2,Og=8,QM=1313821514,eA=5130562;function es(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function tA(n){return new TextEncoder().encode(n).buffer}function nA(n){return es(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function iA(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let a;n.itemSize>4?a=n.array[s*n.itemSize+r]:(r===0?a=n.getX(s):r===1?a=n.getY(s):r===2?a=n.getZ(s):r===3&&(a=n.getW(s)),n.normalized===!0&&(a=fr.normalize(a,n.array))),i.min[r]=Math.min(i.min[r],a),i.max[r]=Math.max(i.max[r],a)}return i}function Ug(n){return Math.ceil(n/4)*4}function Vd(n,e=0){let t=Ug(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function Wd(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function sA(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var Xd=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r187"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,a=s.json;i=s.options;let o=s.extensionsUsed,l=s.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(o),d=Object.keys(l);if(u.length>0&&(a.extensionsUsed=u),d.length>0&&(a.extensionsRequired=d),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=c.size),i.copyright&&(a.asset.copyright=i.copyright),i.binary===!0){let f=new FileReader;f.readAsArrayBuffer(c),f.onloadend=function(){let p=Vd(f.result),g=new DataView(new ArrayBuffer(Og));g.setUint32(0,p.byteLength,!0),g.setUint32(4,eA,!0);let x=Vd(tA(JSON.stringify(a)),32),h=new DataView(new ArrayBuffer(Og));h.setUint32(0,x.byteLength,!0),h.setUint32(4,QM,!0);let m=new ArrayBuffer(Ng),y=new DataView(m);y.setUint32(0,JM,!0),y.setUint32(4,KM,!0);let A=Ng+h.byteLength+x.byteLength+g.byteLength+p.byteLength;y.setUint32(8,A,!0);let v=new Blob([m,h,x,g,p],{type:"application/octet-stream"}),M=new FileReader;M.readAsArrayBuffer(v),M.onloadend=function(){t(M.result)}}}else if(a.buffers&&a.buffers.length>0){let f=new FileReader;f.readAsDataURL(c),f.onloadend=function(){let p=f.result;a.buffers[0].uri=p,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in r.gltfExtensions)t.extensions[a]=r.gltfExtensions[a],s[a]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new F;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),s=new F;for(let r=0,a=i.count;r<a;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(p){return p.colorSpace===Mn?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Ms&&(e=await this.decompressTextureAsync(e)),t instanceof Ms&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,a=Math.max(s?s.width:0,r?r.width:0),o=Math.max(s?s.height:0,r?r.height:0),l=Wd();l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,a,o);let u=c.getImageData(0,0,a,o);if(s){c.drawImage(s,0,0,a,o);let p=i(e),g=c.getImageData(0,0,a,o).data;for(let x=2;x<g.length;x+=4)u.data[x]=p(g[x]/256)*256}if(r){c.drawImage(r,0,0,a,o);let p=i(t),g=c.getImageData(0,0,a,o).data;for(let x=1;x<g.length;x+=4)u.data[x]=p(g[x]/256)*256}c.putImageData(u,0,0);let f=(e||t).clone();return f.source=new $i(l),f.colorSpace=bi,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async buildNormalMapTextureAsync(e,t,i){e instanceof Ms&&(e=await this.decompressTextureAsync(e));let s=e.image,r=Wd();r.width=s.width,r.height=s.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0,r.width,r.height);let o=a.getImageData(0,0,r.width,r.height),l=o.data;for(let u=0;u<l.length;u+=4)t&&(l[u+0]=255-l[u+0]),i&&(l[u+1]=255-l[u+1]);a.putImageData(o,0,0);let c=e.clone();return c.source=new $i(r),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case ct.BYTE:case ct.UNSIGNED_BYTE:o=1;break;case ct.SHORT:case ct.UNSIGNED_SHORT:o=2;break;default:o=4}let l=e.itemSize*o;r===ct.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=Ug(s*l),u=new DataView(new ArrayBuffer(c)),d=0;for(let g=i;g<i+s;g++){for(let x=0;x<e.itemSize;x++){let h;e.itemSize>4?h=e.array[g*e.itemSize+x]:(x===0?h=e.getX(g):x===1?h=e.getY(g):x===2?h=e.getZ(g):x===3&&(h=e.getW(g)),e.normalized===!0&&(h=fr.normalize(h,e.array))),t===ct.FLOAT?u.setFloat32(d,h,!0):t===ct.INT?u.setInt32(d,h,!0):t===ct.UNSIGNED_INT?u.setUint32(d,h,!0):t===ct.SHORT?u.setInt16(d,h,!0):t===ct.UNSIGNED_SHORT?u.setUint16(d,h,!0):t===ct.BYTE?u.setInt8(d,h):t===ct.UNSIGNED_BYTE&&u.setUint8(d,h),d+=o}d%l!==0&&(d+=l-d%l)}let f={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(f.target=r),r===ct.ARRAY_BUFFER&&(f.byteStride=l),this.byteOffset+=c,a.bufferViews.push(f),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let a=Vd(r.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,s(i.bufferViews.push(o)-1)}})}processAccessor(e,t,i,s){let r=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=ct.FLOAT;else if(e.array.constructor===Int32Array)o=ct.INT;else if(e.array.constructor===Uint32Array)o=ct.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=ct.SHORT;else if(e.array.constructor===Uint16Array)o=ct.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=ct.BYTE;else if(e.array.constructor===Uint8Array)o=ct.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let l=iA(e,i,s),c;t!==void 0&&(c=e===t.index?ct.ELEMENT_ARRAY_BUFFER:ct.ARRAY_BUFFER);let u=this.processBufferView(e,o,i,s,c),d={bufferView:u.id,byteOffset:u.byteOffset,componentType:o,count:s,max:l.max,min:l.min,type:a[e.itemSize]};return e.normalized===!0&&(d.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(d)-1}processImage(e,t,i,s="image/png"){if(e!==null){let r=this,a=r.cache,o=r.json,l=r.options,c=r.pending;a.images.has(e)||a.images.set(e,{});let u=a.images.get(e),d=s+":flipY/"+i.toString();if(u[d]!==void 0)return u[d];o.images||(o.images=[]);let f={mimeType:s},p=Wd();p.width=Math.min(e.width,l.maxTextureSize),p.height=Math.min(e.height,l.maxTextureSize);let g=p.getContext("2d",{willReadFrequently:!0});if(i===!0&&(g.translate(0,p.height),g.scale(1,-1)),e.data!==void 0){t!==Xn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let h=new Uint8ClampedArray(e.height*e.width*4);for(let m=0;m<h.length;m+=4)h[m+0]=e.data[m+0],h[m+1]=e.data[m+1],h[m+2]=e.data[m+2],h[m+3]=e.data[m+3];g.putImageData(new ImageData(h,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(sA(p,s).then(h=>r.processBufferViewImage(h)).then(h=>{f.bufferView=h})):f.uri=Zr.getDataURL(p,s);let x=o.images.push(f)-1;return u[d]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:qn[e.magFilter],minFilter:qn[e.minFilter],wrapS:qn[e.wrapS],wrapT:qn[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof Ms&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let a=e.userData.mimeType,o=this.processImage(e.image,e.format,e.flipY,a),l={sampler:this.processSampler(e)};a==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:o},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=o,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(u){u.writeTexture&&await u.writeTexture(e,l)});let c=r.textures.push(l)-1;return s.textures.set(e,c),c}async processMaterialAsync(e,t){let i=this.cache,s=this.json,r=t!==void 0&&t.hasAttribute("tangent"),a=e.normalMap?e.uuid+":"+r:e.uuid;if(i.materials.has(a))return i.materials.get(a);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;s.materials||(s.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(es(l,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let u=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),d={index:await this.processTextureAsync(u),texCoord:u.channel};this.applyTextureTransform(d,u),o.pbrMetallicRoughness.metallicRoughnessTexture=d}if(e.map){let u={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(u,e.map),o.pbrMetallicRoughness.baseColorTexture=u}if(e.emissive){let u=e.emissive;if(Math.max(u.r,u.g,u.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let f={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(f,e.emissiveMap),o.emissiveTexture=f}}if(e.normalMap){let u=e.normalScale,d=u.x<0,f=r?u.y<0:u.y>0,p=e.normalMap;if(d||f){i.normalMaps.has(e.normalMap)===!1&&i.normalMaps.set(e.normalMap,{});let x=i.normalMaps.get(e.normalMap),h=`${d}:${f}`;x[h]===void 0&&(x[h]=await this.buildNormalMapTextureAsync(e.normalMap,d,f)),p=x[h]}let g={index:await this.processTextureAsync(p),texCoord:e.normalMap.channel};Math.abs(u.x)!==1&&(g.scale=Math.abs(u.x)),this.applyTextureTransform(g,e.normalMap),o.normalTexture=g}if(e.aoMap){let u={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(u.strength=e.aoMapIntensity),this.applyTextureTransform(u,e.aoMap),o.occlusionTexture=u}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===Nn&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(u){u.writeMaterialAsync&&await u.writeMaterialAsync(e,o)});let c=s.materials.push(o)-1;return i.materials.set(a,c),c}async processMeshAsync(e){let t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let v=0,M=e.material.length;v<M;v++)s.push(e.material[v].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let a=e.geometry,o;e.isLineSegments?o=ct.LINES:e.isLineLoop?o=ct.LINE_LOOP:e.isLine?o=ct.LINE_STRIP:e.isPoints?o=ct.POINTS:o=e.material.wireframe?ct.LINES:ct.TRIANGLES;let l={},c={},u=[],d=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=a.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let g=null;for(let v in a.attributes){if(v.slice(0,5)==="morph")continue;let M=a.attributes[v];if(v=f[v]||v.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)&&!v.startsWith("_")&&(v="_"+v),t.attributes.has(this.getUID(M))){c[v]=t.attributes.get(this.getUID(M));continue}g=null;let _=M.array;v==="JOINTS_0"&&!(_ instanceof Uint16Array)&&!(_ instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=Ds.Utils.toTypedBufferAttribute(M,Uint16Array)):(_ instanceof Uint32Array||_ instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),g=Ds.Utils.toTypedBufferAttribute(M,Float32Array));let b=this.processAccessor(g||M,a);b!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,M),c[v]=b,t.attributes.set(this.getUID(M),b))}if(p!==void 0&&a.setAttribute("normal",p),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let v=[],M=[],w={};if(e.morphTargetDictionary!==void 0)for(let _ in e.morphTargetDictionary)w[e.morphTargetDictionary[_]]=_;for(let _=0;_<e.morphTargetInfluences.length;++_){let b={},P=!1;for(let T in a.morphAttributes){if(T!=="position"&&T!=="normal"){P||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),P=!0);continue}let C=a.morphAttributes[T][_],L=T.toUpperCase(),z=a.attributes[T];if(t.attributes.has(this.getUID(C,!0))){b[L]=t.attributes.get(this.getUID(C,!0));continue}let I=C.clone();if(!a.morphTargetsRelative)for(let O=0,G=C.count;O<G;O++)for(let N=0;N<C.itemSize;N++)N===0&&I.setX(O,C.getX(O)-z.getX(O)),N===1&&I.setY(O,C.getY(O)-z.getY(O)),N===2&&I.setZ(O,C.getZ(O)-z.getZ(O)),N===3&&I.setW(O,C.getW(O)-z.getW(O));b[L]=this.processAccessor(I,a),t.attributes.set(this.getUID(z,!0),b[L])}d.push(b),v.push(e.morphTargetInfluences[_]),e.morphTargetDictionary!==void 0&&M.push(w[_])}l.weights=v,M.length>0&&(l.extras={},l.extras.targetNames=M)}let x=Array.isArray(e.material);if(x&&a.groups.length===0)return null;let h=!1;if(x&&a.index===null){let v=[];for(let M=0,w=a.attributes.position.count;M<w;M++)v[M]=M;a.setIndex(v),h=!0}let m=x?e.material:[e.material],y=x?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,M=y.length;v<M;v++){let w={mode:o,attributes:c};if(this.serializeUserData(a,w),d.length>0&&(w.targets=d),a.index!==null){let b=this.getUID(a.index);(y[v].start!==void 0||y[v].count!==void 0)&&(b+=":"+y[v].start+":"+y[v].count),t.attributes.has(b)?w.indices=t.attributes.get(b):(w.indices=this.processAccessor(a.index,a,y[v].start,y[v].count),t.attributes.set(b,w.indices)),w.indices===null&&delete w.indices}let _=await this.processMaterialAsync(m[y[v].materialIndex],a);_!==null&&(w.material=_),u.push(w)}h===!0&&a.setIndex(null),l.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(e,l)});let A=i.meshes.push(l)-1;return t.meshes.set(r,A),A}detectMeshQuantization(e,t){if(this.extensionsUsed[Hd])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let s=e.split("_",1)[0];Dg[s]&&Dg[s].includes(i)&&(this.extensionsUsed[Hd]=!0,this.extensionsRequired[Hd]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right,ymag:e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:fr.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=Ds.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,a=[],o=[];for(let c=0;c<r.length;++c){let u=r[c],d=St.parseTrackName(u.name),f=St.findNode(t,d.nodeName),p=Lg[d.propertyName];if(d.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(d.objectIndex):f=void 0),!f||!p){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let g=1,x=u.values.length/u.times.length;p===Lg.morphTargetInfluences&&(x/=f.morphTargetInfluences.length);let h;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(h="CUBICSPLINE",x/=3):u.getInterpolation()===tr?h="STEP":h="LINEAR",o.push({input:this.processAccessor(new tn(u.times,g)),output:this.processAccessor(new tn(u.values,x)),interpolation:h}),a.push({sampler:o.length-1,target:{node:s.get(f),path:p}})}let l={name:e.name||"clip_"+i.animations.length,samplers:o,channels:a};return this.serializeUserData(e,l),i.animations.push(l),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],l=new Float32Array(r.bones.length*16),c=new Et;for(let d=0;d<r.bones.length;++d)o.push(i.get(r.bones[d])),c.copy(r.boneInverses[d]),c.multiply(e.bindMatrix).toArray(l,d*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new tn(l,16)),joints:o,skeleton:i.get(a)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,s=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(i.trs){let o=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();es(o,[0,0,0,1])||(r.rotation=o),es(l,[0,0,0])||(r.translation=l),es(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),nA(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(r.mesh=o)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(r)-1;if(s.set(e,a),e.children.length>0){let o=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||i.onlyVisible===!1){let d=await this.processNodeAsync(u);d!==null&&o.push(d)}}o.length>0&&(r.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,r)}),a}async _processNodeWithPivotAsync(e){let t=this.json,i=this.options,s=this.nodeMap,r=e.pivot,a={},o=e.quaternion.toArray(),l=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],c=e.scale.toArray();es(o,[0,0,0,1])||(a.rotation=o),es(l,[0,0,0])||(a.translation=l),es(c,[1,1,1])||(a.scale=c),a.extras={pivot:r.toArray()},e.name!==""&&(a.name=String(e.name)),this.serializeUserData(e,a);let u=t.nodes.push(a)-1;s.set(e,u);let d={},f=[-r.x,-r.y,-r.z];if(es(f,[0,0,0])||(d.translation=f),e.isMesh||e.isLine||e.isPoints){let x=await this.processMeshAsync(e);x!==null&&(d.mesh=x)}else e.isCamera&&(d.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let g=[t.nodes.push(d)-1];if(e.children.length>0){let x=[];for(let h=0,m=e.children.length;h<m;h++){let y=e.children[h];if(y.visible||i.onlyVisible===!1){let A=await this.processNodeAsync(y);A!==null&&x.push(A)}}x.length>0&&(d.children=x)}return a.children=g,await this._invokeAllAsync(function(x){x.writeNode&&x.writeNode(e,a)}),u}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let a=0,o=e.children.length;a<o;a++){let l=e.children[a];if(l.visible||i.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new vs;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let i=[];for(let s=0;s<e.length;s++)e[s]instanceof vs?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);if(e.length===1)for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);else for(let s=0;s<e.length;s++){let r=t.animations[s]||[];for(let a=0;a<r.length;++a)this.processAnimation(r[a],e[s])}await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},qd=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,s=i.json,r=i.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let o=s.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},Yd=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},jd=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(a,e.clearcoatMap),r.clearcoatTexture=a}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(a,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(a,e.clearcoatNormalMap),r.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},$d=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Zd=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(a,e.iridescenceMap),r.iridescenceTexture=a}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let a={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(a,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Jd=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(a,e.transmissionMap),r.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Kd=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(a,e.thicknessMap),r.thicknessTexture=a}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Qd=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},ef=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(ZM)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){let a={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(a,e.specularIntensityMap),r.specularTexture=a}if(e.specularColorMap){let a={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(a,e.specularColorMap),r.specularColorTexture=a}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},tf=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let a={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(a,e.sheenRoughnessMap),r.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(a,e.sheenColorMap),r.sheenColorTexture=a}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},nf=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){let a={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(a,e.anisotropyMap),r.anisotropyTexture=a}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},sf=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},rf=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){let a={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(a,e.bumpMap),r.bumpTexture=a}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},af=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,s=e,r=new Float32Array(s.count*3),a=new Float32Array(s.count*4),o=new Float32Array(s.count*3),l=new Et,c=new F,u=new Tn,d=new F;for(let p=0;p<s.count;p++)s.getMatrixAt(p,l),l.decompose(c,u,d),c.toArray(r,p*3),u.toArray(a,p*4),d.toArray(o,p*3);let f={TRANSLATION:i.processAccessor(new tn(r,3)),ROTATION:i.processAccessor(new tn(a,4)),SCALE:i.processAccessor(new tn(o,3))};s.instanceColor&&(f._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};Ds.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),a=n.createInterpolant(new n.ValueBufferType(i)),o;if(n.times.length===0){s[0]=e;for(let l=0;l<i;l++)r[l]=0;o=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(a.evaluate(e),0),r.set(n.values,i),o=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(a.evaluate(e),n.values.length),o=s.length-1}else for(let l=0;l<n.times.length;l++){if(Math.abs(n.times[l]-e)<.001)return l;if(n.times[l]<e&&n.times[l+1]>e){s.set(n.times.slice(0,l+1),0),s[l+1]=e,s.set(n.times.slice(l+1),l+2),r.set(n.values.slice(0,(l+1)*i),0),r.set(a.evaluate(e),(l+1)*i),r.set(n.values.slice((l+1)*i),(l+2)*i),o=l+1;break}}return n.times=s,n.values=r,o},mergeMorphTargetTracks:function(n,e){let t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let a=s[r],o=St.parseTrackName(a.name),l=St.findNode(e,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){t.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(qr)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[o.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let d;if(i[l.uuid]===void 0){d=a.clone();let p=new d.ValueBufferType(c*d.times.length);for(let g=0;g<d.times.length;g++)p[g*c+u]=d.values[g];d.name=(o.nodeName||"")+".morphTargetInfluences",d.values=p,i[l.uuid]=d,t.push(d);continue}let f=a.createInterpolant(new a.ValueBufferType(1));d=i[l.uuid];for(let p=0;p<d.times.length;p++)d.values[p*c+u]=f.evaluate(d.times[p]);for(let p=0;p<a.times.length;p++){let g=this.insertKeyframe(d,a.times[p]);d.values[g*c+u]=a.values[p]}}return n.tracks=t,n},toTypedBufferAttribute:function(n,e){let t=new tn(new e(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return t.array.set(n.array),t;for(let i=0,s=n.count;i<s;i++)for(let r=0;r<n.itemSize;r++)t.setComponent(i,r,n.getComponent(i,r));return t}};function of(n){return n.updateMatrixWorld(!0),new Blob([new pu().parse(n,{binary:!0}).buffer])}async function Fg(n){let e=n.clone(),t=new ri().setFromObject(e,!0),i=t.getCenter(new F);e.position.sub(new F(i.x,i.y,t.min.z));let s=new si;return s.add(e),s.scale.setScalar(.001),s.rotation.x=-Math.PI/2,s.updateMatrixWorld(!0),new Blob([await new Ds().parseAsync(s,{binary:!0})],{type:"model/gltf-binary"})}function lf(n){n.updateMatrixWorld(!0);let e=n.children.map((i,s)=>{let r=i.geometry,a=r.getAttribute("position"),o=r.index.array,l=new Map,c=[],u=[];for(let f=0;f<a.count;f++){let p=new F().fromBufferAttribute(a,f).applyMatrix4(i.matrixWorld),g=[p.x,p.y,p.z].map(h=>h.toFixed(6)),x=g.join(",");l.has(x)||(l.set(x,c.length),c.push('<vertex x="'+g[0]+'" y="'+g[1]+'" z="'+g[2]+'"/>')),u.push(l.get(x))}let d=[];for(let f=0;f<o.length;f+=3){let[p,g,x]=[0,1,2].map(h=>u[o[f+h]]);p!==g&&g!==x&&p!==x&&d.push('<triangle v1="'+p+'" v2="'+g+'" v3="'+x+'"/>')}return'<object type="model" id="'+(s+1)+'" name="'+i.name+'"><mesh><vertices>'+c.join("")+"</vertices><triangles>"+d.join("")+"</triangles></mesh></object>"}),t='<model unit="millimeter" xml:lang="es" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources>'+e.join("")+"</resources><build>"+e.map((i,s)=>'<item objectid="'+(s+1)+'"/>').join("")+"</build></model>";return new Blob([ph({"3D/3dmodel.model":Cr(t),"[Content_Types].xml":Cr('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),"_rels/.rels":Cr('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')})])}async function Bg(n){let e={};for(let[t,i]of Object.entries(n))e[t]=new Uint8Array(await i.arrayBuffer());return new Blob([ph(e)])}function Si(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=e,t.click(),Ys("descarga-"+e.split(".").pop().toLowerCase()),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}var $e=n=>document.getElementById(n),cf=rA.name+"-metrologia/",Un=(n,e=3)=>n.toLocaleString("es-ES",{maximumFractionDigits:e}),zg=n=>n.map(([e,t,i])=>"<label>"+t+'<input id="q-'+e+'" '+(i==="n"?'type="number" step="any" min="0"':'maxlength="70"')+"></label>").join("");$e("calidad").querySelector("h1").insertAdjacentHTML("afterend",'<article><h2>Inspecci\xF3n dimensional</h2><label>Cota cr\xEDtica <select id="q-feature"></select></label><canvas id="q-part" width="640" height="230" aria-label="Vista de la pieza con la cota seleccionada"></canvas><p id="q-nominal"></p><div class="pinputs">'+zg([["m","Lectura del calibre (mm)","n"],["lo","L\xEDmite inferior (mm)","n"],["hi","L\xEDmite superior (mm)","n"],["u","Incertidumbre expandida U (mm, opcional)","n"]])+'</div><p id="q-result" role="status"></p><p id="q-correction"></p><h2>Perfil de impresi\xF3n</h2><label>Recuperar perfil <select id="q-profiles"></select></label><div class="pinputs">'+zg([["printer","Impresora / identificador"],["spool","Filamento / referencia"],["conditions","Condiciones (temperatura, orientaci\xF3n, etc.)"],["note","Observaci\xF3n de esta impresi\xF3n"]])+'</div><p id="q-process"></p><button id="q-save">Guardar medici\xF3n</button> <span id="q-status" role="status"></span></article>');$e("calidad").insertAdjacentHTML("beforeend",'<article class="p2"><h2>Historial del perfil</h2><p id="q-series"></p><canvas id="q-plot" width="640" height="170" aria-label="Evoluci\xF3n de la desviaci\xF3n en mm"></canvas><div id="q-table"></div><button id="q-export">Descargar historial del perfil (JSON)</button><p><a href="./calidad.html">Gu\xEDa pr\xE1ctica de medici\xF3n y correcci\xF3n</a></p></article>');var In,Gg=[],Oo=[],$t,kg="",Hg,Ls=[],ts=n=>$e("q-"+n).value.trim();function gu(){return{plate:In.plate,material:In.material,printer:ts("printer"),filament:ts("spool"),conditions:ts("conditions"),nozzle:In.nozzle,layer:In.layer,rotation:In.rotation}}var Ns=n=>JSON.stringify([n.plate,n.material,n.printer,n.filament,n.conditions,n.nozzle,n.layer,n.rotation]);function Vg(){Ls=[];try{for(let n=0;n<localStorage.length;n++){let e=localStorage.key(n);if(e?.startsWith(cf))try{let t=JSON.parse(localStorage.getItem(e));t?.profile&&t.date&&Ls.push(t)}catch{}}}catch{}Ls.sort((n,e)=>n.date.localeCompare(e.date))}function da(){if(!In||!$t)return;Vg();let n=gu(),e=Ns(n),t=new Map(Ls.map(h=>[Ns(h.profile),h.profile])),i=$e("q-profiles");i.replaceChildren(new Option("Perfil de trabajo",""));for(let[h,m]of t)m.plate!==n.plate||m.material!==n.material||m.nozzle!==n.nozzle||m.layer!==n.layer||m.rotation!==n.rotation||i.add(new Option([m.printer,m.filament,m.conditions].filter(Boolean).join(" \xB7 "),h));i.value=t.has(e)?e:"";let s=Ls.filter(h=>Ns(h.profile)===e),r=s.filter(h=>h.type==="medida"&&h.template===In.id&&h.feature===$t.key&&h.nominal===$t.n),a=s.filter(h=>h.type==="encaje").at(-1);$e("q-series").textContent="Serie de "+$t.label+" \xB7 nominal "+Un($t.n)+" mm \xB7 "+r.length+" mediciones."+(a?" \xDAltima holgura elegida: "+Un(a.gap)+" mm.":"");let o=$e("q-plot"),l=o.getContext("2d"),c=o.width,u=o.height;l.fillStyle="#122c32",l.fillRect(0,0,c,u);let d=r.slice(-40),f=d.reduce((h,m)=>Math.max(h,Math.abs(m.delta)),.01);l.font="15px sans-serif",l.fillStyle="#edf8f4",l.fillText("+ / \u2212 "+Un(f)+" mm",8,20),l.strokeStyle="#98b7af",l.beginPath(),l.moveTo(8,u/2),l.lineTo(c-8,u/2),l.stroke();let p=d.map((h,m)=>[20+(c-40)*m/Math.max(1,d.length-1),u/2-h.delta/f*(u/2-30)]);l.strokeStyle="#72d8c6",l.beginPath(),p.forEach(([h,m],y)=>y?l.lineTo(h,m):l.moveTo(h,m)),l.stroke(),l.fillStyle="#ffc66a";for(let[h,m]of p)l.beginPath(),l.arc(h,m,4,0,2*Math.PI),l.fill();let g=document.createElement("table");function x(h,m=!1){let y=g.insertRow();for(let A of h){let v=document.createElement(m?"th":"td");v.textContent=A,y.append(v)}}x(["Fecha","Cota / ensayo","Lectura (mm)","\u0394 (mm)","Resultado"],!0);for(let h of s.slice(-50).reverse())x([new Date(h.date).toLocaleString("es-ES"),h.label||"Ensayo de encaje",Un(h.measured??h.gap),h.type==="medida"?Un(h.delta):"\u2014",h.decision||"Holgura elegida"]);$e("q-table").replaceChildren(g),$e("q-export").disabled=!s.length}function Wg(){let n=$t,e=Gg[n.part],t=n.plane==="XZ"?2:1,i=t===2?1:2,s=[],r=e.vertices,a=1/0,o=-1/0,l=1/0,c=-1/0;for(let h=0;h<r.length;h+=3){let m=r[h],y=r[h+t];a=Math.min(a,m),o=Math.max(o,m),l=Math.min(l,y),c=Math.max(c,y),s.push([m,y,r[h+i]])}let u=$e("q-part"),d=u.getContext("2d"),f=Math.min((u.width-80)/Math.max(.01,o-a),(u.height-55)/Math.max(.01,c-l)),p=h=>[(h[0]-(a+o)/2)*f+u.width/2,u.height/2-(h[1]-(l+c)/2)*f];d.fillStyle="#e3efea",d.fillRect(0,0,u.width,u.height),d.fillStyle="#4fae9f";for(let h=0;h<e.triangles.length;h+=3){let m=p(s[e.triangles[h]]),y=p(s[e.triangles[h+1]]),A=p(s[e.triangles[h+2]]);d.beginPath(),d.moveTo(...m),d.lineTo(...y),d.lineTo(...A),d.closePath(),d.fill()}let g=p(n.a),x=p(n.b);d.strokeStyle="#883900",d.lineWidth=3,d.beginPath(),d.moveTo(...g),d.lineTo(...x),d.stroke();for(let h of[g,x])d.beginPath(),d.arc(...h,4,0,2*Math.PI),d.fillStyle="#883900",d.fill();$e("q-nominal").textContent=n.label+" \xB7 "+Un(n.n)+" mm nominales \xB7 vista "+n.plane}function mu(n){if($e("q-"+n).validity.badInput)throw Error("Revisa el n\xFAmero introducido.");return ts(n)===""?null:$e("q-"+n).valueAsNumber}function Xg(){let n=$t.n,e=mu("m"),t=mu("lo"),i=mu("hi"),s=mu("u");return{nominal:n,measured:e,low:t,high:i,U:s,...dl(n,e,t,i,s)}}function qg(){if($t){$e("q-save").disabled=!0,$e("q-correction").textContent="";try{let n=Xg();$e("q-result").textContent=n.decision+" \xB7 \u0394 "+Un(n.delta)+" mm \xB7 |\u0394| "+Un(n.absolute)+" mm \xB7 desviaci\xF3n relativa "+Un(n.relative)+" %.";let e="";!n.decision.toLowerCase().includes("dentro")&&!n.decision.startsWith("Indeterminado")&&n.absolute>1e-9&&(!n.U||n.absolute>n.U)&&(["agujero","exterior"].includes($t.kind)?e="Ensayo de correcci\xF3n XY en Bambu Studio: variar la compensaci\xF3n de "+($t.kind==="agujero"?"agujeros":"contorno exterior")+" en "+Un(-n.delta/2)+" mm por lado. Verifica con otra impresi\xF3n y mide tambi\xE9n la pieza de acoplamiento.":$t.kind==="longitud"?e="Si varias longitudes del mismo eje confirman un sesgo proporcional, prueba un factor de escala de "+Un(100*n.nominal/n.measured)+" % respecto al tama\xF1o actual. Una lectura aislada no identifica contracci\xF3n.":e="Repite la medida y comprueba orientaci\xF3n y altura de capa antes de cambiar el proceso."),$e("q-correction").textContent=e,$e("q-save").disabled=!1}catch(n){$e("q-result").textContent=n.message}}}function Yg(n,e){if(!In||!ts("printer")||!ts("spool"))throw Error("Identifica la impresora y el filamento antes de guardar.");let t={type:n,date:new Date().toISOString(),profile:gu(),template:In.id,parameters:{...In.values},placements:In.placements,rotation:In.rotation,note:ts("note"),...e};try{localStorage.setItem(cf+crypto.randomUUID(),JSON.stringify(t))}catch{throw Error("El navegador no ha podido guardar el registro. Comprueba el espacio disponible.")}In.qualityProfile=t.profile,Hg?.(),da()}function jg(n){Yg("encaje",{gap:n})}$e("q-save").onclick=()=>{try{Yg("medida",{feature:$t.key,label:$t.label,...Xg()}),$e("q-status").textContent="Medici\xF3n guardada.",$e("q-save").disabled=!0}catch(n){$e("q-status").textContent=n.message}};$e("q-export").onclick=()=>Si(new Blob([JSON.stringify(Ls.filter(n=>Ns(n.profile)===Ns(gu())),null,2)],{type:"application/json"}),"historial-calidad.json");var aA=$e("calidad");aA.addEventListener("input",n=>{if($t){if($e("q-status").textContent="",n.target.id==="q-feature"){$t=Oo[+$e("q-feature").value];for(let e of["m","lo","hi","u"])$e("q-"+e).value="";Wg(),da()}if(n.target.id==="q-profiles"&&ts("profiles")){let e=Ls.find(t=>Ns(t.profile)===ts("profiles"))?.profile;e&&($e("q-printer").value=e.printer,$e("q-spool").value=e.filament,$e("q-conditions").value=e.conditions,da())}["q-printer","q-spool","q-conditions"].includes(n.target.id)&&da(),qg()}});window.addEventListener("storage",n=>{n.key?.startsWith(cf)&&da()});function $g(){$t=null,In=null,$e("q-save").disabled=$e("applyGap").disabled=$e("q-export").disabled=!0;for(let n of["q-nominal","q-result","q-correction","q-table","q-series","q-status"])$e(n).replaceChildren();for(let n of["q-plot","q-part"]){let e=$e(n);e.getContext("2d").clearRect(0,0,e.width,e.height)}}function Zg(n,e,t){let i=JSON.stringify([n.id,n.values,n.plate,n.material,n.layer,n.nozzle,n.rotation]),s=kg;kg=i,In=n,Gg=e,Hg=t;let r=$t?.key||$e("q-feature").selectedOptions[0]?.dataset.key;Oo=hm(n,e);let a=$e("q-feature");a.replaceChildren(),Oo.forEach((c,u)=>{let d=new Option(c.label,u);d.dataset.key=c.key,a.add(d)});let o=Oo.findIndex(c=>c.key===r);if(a.value=String(Math.max(0,o)),$t=Oo[+a.value],i!==s){for(let u of["m","lo","hi","u","note"])$e("q-"+u).value="";$e("q-status").textContent="";let c=n.qualityProfile||{};$e("q-printer").value=c.plate===n.plate?c.printer:n.plate,$e("q-spool").value=c.material===n.material?c.filament:n.material,$e("q-conditions").value=c.conditions||""}$e("q-process").textContent="Boquilla "+Un(n.nozzle)+" mm \xB7 capa "+Un(n.layer)+" mm \xB7 giro Z "+Un(n.rotation)+"\xB0.";let l=n.tolerance.toFixed(2);[...$e("gap").options].some(c=>c.value===l)&&($e("gap").value=l),$e("applyGap").disabled=!1,Wg(),qg(),da()}var Jg=()=>$t;function Kg(n){Vg();let e=Ns(gu());return Ls.filter(t=>t.type==="medida"&&t.template===n.id&&Ns(t.profile)===e&&Object.entries(n.values).every(([i,s])=>t.parameters?.[i]===s)&&JSON.stringify(t.placements)===JSON.stringify(n.placements))}var ai=n=>document.getElementById(n);function hf(n,e){let t=[],i,s;function r(u,d,f,p){i.list.push({kind:"text",layer:"ROTULO",a:[u,d],value:f,size:p})}function a(){i={W:210,H:297,list:[]},t.push(i),r(15,280,uf.name+"  /  Ficha t\xE9cnica",6),r(15,11,uf.author+"   |   v"+uf.version+"   |   "+t.length,3),s=265}function o(u,d=3.5){let f=String(u).replaceAll("\u03C3","sigma").replaceAll("\u03B4","flecha").replaceAll("\u0394","desv. ").replaceAll("\u2248","aprox. ").replaceAll("\u2212","-").replaceAll("\u2074","^4").replaceAll("\u03C0","pi");for(let p of f.split(/\n+/)){let g="";for(let x of p.match(/\S{1,63}/g)||[])g.length+x.length>72&&(s<24&&a(),r(15,s,g,d),s-=6,g=""),g+=(g?" ":"")+x;g&&(s<24&&a(),r(15,s,g,d),s-=6)}}function l(u){s<42&&a(),s-=3,o(u,4.6)}a(),o(e.name,5.4),o(new Date().toLocaleDateString("es-ES")+" \xB7 "+n.material+" \xB7 "+n.plate),l("Dise\xF1o y fabricaci\xF3n"),o(e.goal);for(let u of e.params.filter(d=>n.id!=="libre"||Sr(n.values,d.id)))o(u.label+" = "+n.values[u.id]+(typeof u.value=="number"&&u.step!==1?" mm":""));for(let u of n.placements||[])o(u.component.name+" \xB7 "+[u.component.w,u.component.d,u.component.h].join(" \xD7 ")+" mm \xB7 posici\xF3n XY "+u.x+", "+u.y+" mm \xB7 giro "+u.turn+"\xB0");o("Placa "+n.bed.join(" \xD7 ")+" mm \xB7 giro "+n.rotation+"\xB0 \xB7 boquilla "+n.nozzle+" mm \xB7 capa "+n.layer+" mm \xB7 holgura global "+n.tolerance+" mm."),o(ai("dims").textContent),o(ai("fit").textContent),o(ai("phase5notes").textContent),l("Estimaci\xF3n de laminado"),o(ai("usage").textContent),o("Orientaci\xF3n de estudio "+ai("up").value+" \xB7 relleno "+ai("fill").value+" % \xB7 per\xEDmetros "+ai("loops").value+" \xB7 densidad "+ai("density").value+" g/cm\xB3 \xB7 caudal "+ai("flow").value+" mm\xB3/s. Confirmar en Bambu Studio.");for(let u of ai("warnings").children)o(u.textContent.replace(/Glosario$/,""));l("Modelo de flexi\xF3n"),o("Viga rectangular idealizada. Identifica y justifica la secci\xF3n antes de aplicar el resultado a la pieza."),o(ai("verdict").textContent),o(ai("steps").textContent),l("Control dimensional");let c=Kg(n);c.length||o("Sin mediciones guardadas para este dise\xF1o y perfil de impresi\xF3n.");for(let u of c)o(u.date.slice(0,10)+" \xB7 "+u.label+" \xB7 nominal "+u.nominal+" mm \xB7 lectura "+u.measured+" mm \xB7 desviaci\xF3n "+Number(u.delta.toFixed(4))+" mm."),o("Error relativo "+Number(u.relative.toFixed(3))+" %."),o("L\xEDmites "+(u.low??"sin definir")+" / "+(u.high??"sin definir")+" mm \xB7 U "+(u.U??"sin indicar")+" mm \xB7 "+u.decision),o([u.profile.printer,u.profile.filament,u.profile.conditions,u.note].filter(Boolean).join(" \xB7 "));return t}var df=(n,e)=>sh([...n,...e]);var _n=n=>document.getElementById(n),pf=_n("plano");pf.innerHTML='<h1>Plano de fabricaci\xF3n</h1><article><div class="pinputs" id="sheetFields"></div><div class="actions"><label><input type="checkbox" id="sheetSide"> Perfil derecho</label><label><input type="checkbox" id="sheetHidden" checked> Aristas ocultas</label><button id="planPDF">Descargar PDF</button><button id="planDXF">Descargar DXF</button></div><p id="paperStatus" role="status"></p><div id="paper"></div><p><a href="./dibujo.html">C\xF3mo leer, imprimir y comprobar el plano</a></p></article>';var ff=new Date,oA=[ff.getFullYear(),String(ff.getMonth()+1).padStart(2,"0"),String(ff.getDate()).padStart(2,"0")].join("-"),mf=[["part","Pieza",[]],["format","Hoja",["A4","A3"]],["orient","Orientaci\xF3n",["Horizontal","Vertical"]],["scale","Escala",["auto","10","5","2","1","0.5","0.2","0.1","0.05"]],["author","Autor del plano",""],["group","Grupo",""],["material","Material del plano",""],["date","Fecha",oA],["revision","Revisi\xF3n","01"],["tolerance","Tol. generales \xB7 referencia y clase",""]],Qg=(n,e,t)=>n.add(new Option(t,e));for(let[n,e,t]of mf){let i=document.createElement("label");i.textContent=e+" ";let s=Array.isArray(t),r=document.createElement(s?"select":"input");if(r.id="sheet-"+n,s)for(let a of t)Qg(r,a,n==="scale"?a==="auto"?"Autom\xE1tica":ul(+a):a);else r.type=n==="date"?"date":"text",r.value=t,r.maxLength={author:24,group:10,tolerance:28,revision:8,material:18}[n]||24;i.append(r),_n("sheetFields").append(i)}var fa=null,mr,Uo=-1,ex,tx,xu=-1,gf=new Map,Os=n=>_n("sheet-"+n),yu=()=>Number(Os("part").value);function vu(){return{...Object.fromEntries(mf.slice(1).map(([n])=>[n,Os(n).value])),side:_n("sheetSide").checked,hidden:_n("sheetHidden").checked,index:yu()}}function _u(n){fa=null,_n("paper").replaceChildren(),_n("planPDF").disabled=_n("planDXF").disabled=!0,_n("paperStatus").textContent=n}function xf(){gf.clear(),xu=-1,Uo=-1,_u("Esperando al s\xF3lido CAD\u2026")}function Fo(){if(pf.hidden||Uo<0)return;let n=yu(),e=gf.get(n);if(!e){xu!==n&&(xu=n,_u("Calculando las vistas a partir del s\xF3lido\u2026"),ex(n));return}try{fa=hl(e,mr,vu()),_n("paper").innerHTML=um(fa),_n("planPDF").disabled=_n("planDXF").disabled=!1,_n("paperStatus").textContent=e.name+" \xB7 "+ul(fa.s)+" en papel \xB7 DXF en mm a tama\xF1o real"}catch(t){_u(t.message)}}function nx(n,e,t,i,s){mr=n,Uo=e,ex=i,tx=s;let r=n.drawing||{};Os("part").replaceChildren(),t.forEach((a,o)=>Qg(Os("part"),String(o),a)),Os("part").value=String(t[r.index]?r.index:0);for(let[a,,o]of mf.slice(1)){let l=typeof r[a]=="string"?r[a]:a==="material"?n.material:Array.isArray(o)?o[0]:o;Os(a).value=Array.isArray(o)&&!o.includes(l)?o[0]:l.slice(0,Os(a).maxLength>0?Os(a).maxLength:64)}_n("sheetSide").checked=r.side===!0,_n("sheetHidden").checked=r.hidden!==!1,Fo()}function ix(n){if(n.rev===Uo){if(n.error){yu()===n.index&&(xu=-1,_u(n.error));return}gf.set(n.index,n.result),Fo()}}pf.addEventListener("input",()=>{Uo<0||(mr.drawing=vu(),tx(),Fo())});for(let[n,e,t]of[["planPDF",rh,"pdf"],["planDXF",ih,"dxf"]])_n(n).onclick=()=>{fa&&Si(e(fa),mr.id+"-pieza-"+(yu()+1)+"."+t)};xf();function _f(n){let e={};return n.forEach((t,i)=>{let s=hl(t,mr,{...vu(),index:i}),r=mr.id+"-pieza-"+(i+1);e[r+".pdf"]=rh(s),e[r+".dxf"]=ih(s)}),e}var yf=n=>n.map((e,t)=>hl(e,mr,{...vu(),index:t,scale:"auto"}));function lt(n,e,t,i){return{q:n,options:e,answer:t,why:i}}var vf={casquillo:[lt("Un casquillo tiene \xD8 exterior 22 e interior 6 mm. \xBFCu\xE1nto mide su pared radial?",["16 mm","8 mm","14 mm"],1,"La diferencia entre di\xE1metros incluye dos paredes. (22 \u2212 6) / 2 = 8 mm."),lt("\xBFC\xF3mo medir\xEDas la longitud axial?",["Entre las caras de los extremos","Entre dos puntos del agujero","Desde el eje al borde"],0,"Las caras de los extremos delimitan la longitud en la direcci\xF3n del eje.")],arandela:[lt("Si el \xD8 exterior permanece fijo y agrandas el agujero, \xBFqu\xE9 ocurre con el \xE1rea plana de apoyo?",["Aumenta","Permanece constante","Disminuye"],2,"El \xE1rea anular vale \u03C0(D\xB2 \u2212 d\xB2)/4. Al aumentar d, queda menos superficie."),lt("\xBFQu\xE9 tres cotas definen una arandela plana conc\xE9ntrica sin otros detalles?",["Di\xE1metro, paso y m\xF3dulo","Di\xE1metro exterior, interior y espesor","Dos radios exteriores y per\xEDmetro"],1,"Los dos di\xE1metros definen la corona y el espesor su extensi\xF3n axial.")],hex:[lt("\xBFD\xF3nde se mide la abertura nominal para una llave fija?",["Entre caras planas opuestas","Entre v\xE9rtices opuestos","Entre el taladro y un v\xE9rtice"],0,"Las mordazas de la llave apoyan sobre dos caras paralelas."),lt("Para un hex\xE1gono regular de 12 mm entre caras, \xBFc\xF3mo es la distancia entre v\xE9rtices opuestos?",["Menor de 12 mm","Igual a 12 mm","Mayor de 12 mm"],2,"La distancia entre v\xE9rtices es 12 / cos(30\xB0), aproximadamente 13,86 mm.")],placa:[lt("Tres centros alineados con paso 15 mm: \xBFqu\xE9 distancia hay del primero al \xFAltimo?",["45 mm","30 mm","15 mm"],1,"Entre tres centros hay dos intervalos. 2 \xD7 15 = 30 mm."),lt("Un avellanado de 90\xB0 pasa de \xD84 a \xD88. \xBFCu\xE1l es su profundidad c\xF3nica?",["2 mm","4 mm","8 mm"],0,"El semi\xE1ngulo es 45\xB0. La profundidad coincide con el incremento de radio: (8 \u2212 4)/2 = 2 mm.")],llavero:[lt("\xBFC\xF3mo queda la inscripci\xF3n al elegir grabado?",["A trav\xE9s de todo el espesor en cualquier caso","Por encima de la cara","Por debajo de la cara original"],2,"La operaci\xF3n de corte crea un rebaje de la profundidad especificada."),lt("Con capas uniformes de 0,20 mm, \xBFa cu\xE1ntas capas corresponde un relieve de 0,60 mm?",["2","3","6"],1,"0,60 / 0,20 = 3. Revisa en el laminador que se hayan generado las trayectorias de las letras.")],viga:[lt("En un voladizo con carga puntual en el extremo, \xBFd\xF3nde es mayor el momento flector?",["En el empotramiento","En la punta libre","En el centro geom\xE9trico"],0,"El brazo de palanca de la fuerza es m\xE1ximo en el empotramiento."),lt("Se duplica el canto de una secci\xF3n rectangular maciza manteniendo su ancho. \xBFPor cu\xE1nto se multiplica la inercia a flexi\xF3n respecto al eje paralelo al ancho?",["2","4","8"],2,"I = b\xB7h\xB3/12. Al duplicar h, el factor es 2\xB3 = 8.")],puente:[lt("\xBFQu\xE9 cota representa la luz de un puente en la probeta?",["La altura del pilar","La distancia libre entre los apoyos","La longitud exterior del conjunto"],1,"La luz es el tramo que el filamento debe salvar entre apoyos."),lt("\xBFC\xF3mo comparar\xEDas dos luces libres?",["Cambiando solo la luz y conservando el perfil de impresi\xF3n","Cambiando tambi\xE9n filamento y temperatura","Imprimiendo cada una con una orientaci\xF3n desconocida"],0,"Mantener el resto de condiciones ayuda a atribuir la diferencia de flecha o acabado a la luz.")],calibre:[lt("Con pasador \xD85,00 y agujero \xD85,30, \xBFcu\xE1l es la holgura radial nominal?",["0,30 mm","0,60 mm","0,15 mm"],2,"La holgura diametral es 0,30 mm. Centrado el pasador, el juego por lado es 0,15 mm."),lt("\xBFC\xF3mo obtienes la holgura diametral real?",["Restando dos di\xE1metros nominales","Restando el \xD8 medido del pasador al \xD8 medido del agujero","Sumando las resoluciones de los instrumentos"],1,"Se comparan las dos superficies de acoplamiento fabricadas y se registran las condiciones de medida.")],escuadra:[lt("\xBFQu\xE9 ajuste permite el coliso durante el montaje?",["Desplazar el tornillo a lo largo de la ranura","Modificar su paso de rosca","Modificar su di\xE1metro"],0,"La ranura alargada admite varias posiciones del eje del tornillo antes del apriete."),lt("Al comparar dos soportes, \xBFqu\xE9 condici\xF3n debes igualar para estudiar el efecto del nervio en la flecha?",["Solo el color","Solo el nombre de la pieza","Carga, brazo, fijaci\xF3n y condiciones de impresi\xF3n"],2,"La rigidez aparente depende tambi\xE9n del empotramiento, material, orientaci\xF3n y distancia a la carga.")],abrazadera:[lt("Para un tubo \xD818 y 0,25 mm de juego radial, \xBFqu\xE9 di\xE1metro interior nominal corresponde?",["18,25 mm","18,50 mm","17,50 mm"],1,"El juego radial se suma en ambos lados: 18 + 2 \xD7 0,25 = 18,50 mm."),lt("\xBFQu\xE9 comprobar\xEDas tras varios montajes?",["Fuerza de retenci\xF3n y deformaci\xF3n residual","Solo el tiempo estimado","Solo el volumen CAD"],0,"Los ciclos pueden deformar la zona flexible y variar la fuerza necesaria para sujetar el tubo.")],organizador:[lt("\xBFCu\xE1ntos compartimentos se obtienen con tres columnas y dos filas completas?",["5","8","6"],2,"Cada una de las dos filas contiene tres compartimentos."),lt("Para repartir 60 mm interiores en tres huecos iguales con dos divisores de 3 mm, \xBFcu\xE1nto mide cada hueco?",["20 mm","18 mm","19 mm"],1,"Se descuentan los divisores y se reparte el resto: (60 \u2212 2 \xD7 3)/3 = 18 mm.")],corredera:[lt("La tapa entra pero se bloquea a medio recorrido. \xBFQu\xE9 medir\xEDas primero?",["Ancho libre de las gu\xEDas en varias posiciones y ancho de la tapa","Solo el alto de la caja","Solo el espesor del fondo"],0,"Una gu\xEDa puede estrecharse o deformarse en un punto concreto del recorrido."),lt("Una tapa de 30 mm se centra entre caras separadas 30,60 mm. \xBFQu\xE9 juego queda a cada lado?",["0,60 mm","1,20 mm","0,30 mm"],2,"Hay 0,60 mm en total y el centrado lo reparte entre ambos lados.")],caja:[lt("Para alojar un inserto t\xE9rmico M3, \xBFde d\xF3nde obtienes el di\xE1metro piloto?",["Siempre 3 mm","De la ficha del inserto concreto, seguido de una probeta","Siempre del di\xE1metro de la cabeza del tornillo"],1,"M3 identifica la rosca interior. El cuerpo exterior del inserto y el material condicionan el alojamiento."),lt("\xBFQu\xE9 medida permite situar los postes de una PCB?",["Distancia entre centros de sus agujeros y posici\xF3n respecto a una referencia","Solo el largo total de la placa","Solo el di\xE1metro de la broca"],0,"El patr\xF3n de centros define d\xF3nde coinciden los postes con la placa real.")],carcasa:[lt("La placa cabe, pero su cable no se puede enchufar. \xBFQu\xE9 falt\xF3 comprobar?",["El color del conector","El cociente largo/ancho","El volumen del enchufe y su trayectoria de inserci\xF3n"],2,"La ventana y la zona libre deben admitir el sobremolde, su recorrido y el cable."),lt("\xBFQu\xE9 dato usar\xEDas para ajustar la altura interior?",["Solo el espesor del circuito impreso","Altura del apoyo, componente m\xE1s alto y holgura superior","Solo el largo del cable"],1,"Se suman las alturas desde el fondo hasta el elemento m\xE1s alto y se reserva el espacio libre.")],bisagra:[lt("En una bisagra impresa en su posici\xF3n final, \xBFpor qu\xE9 se deja espacio entre eje y casquillo?",["Para separar las superficies que deben girar","Para que el eje sea m\xE1s largo","Para aumentar la superficie de fusi\xF3n entre ambos"],0,"La separaci\xF3n debe sobrevivir al laminado y a la impresi\xF3n para que las dos partes puedan moverse."),lt("\xBFQu\xE9 comprobar\xEDas en la previsualizaci\xF3n por capas?",["Solo cu\xE1ntos colores tiene","Solo la orientaci\xF3n del texto","Que el eje no quede unido accidentalmente al casquillo"],2,"Una trayectoria o soporte que ocupe el juego previsto puede bloquear el giro.")],engranaje:[lt("Un engranaje recto est\xE1ndar tiene m\xF3dulo 1,5 mm y 20 dientes. \xBFCu\xE1l es su di\xE1metro primitivo?",["20 mm","30 mm","33 mm"],1,"El di\xE1metro primitivo es m\xB7z = 1,5 \xD7 20 = 30 mm."),lt("\xBFQu\xE9 pareja de par\xE1metros debe coincidir en dos ruedas rectas evolventes est\xE1ndar para el engrane previsto?",["M\xF3dulo y \xE1ngulo de presi\xF3n","Solo di\xE1metro de eje y color","Solo n\xFAmero de dientes"],0,"El dentado debe ser compatible y la distancia entre centros debe corresponder a la pareja.")],termica:[lt("\xBFQu\xE9 comparaci\xF3n permite estudiar el efecto de separar el DHT22 del ESP32?",["Cambiar tambi\xE9n la carga del ESP32","Medir una sola vez sin referencia","Usar la misma carga y comparar las lecturas con una referencia ambiental"],2,"Las lecturas simult\xE1neas con una referencia y condiciones repetidas ayudan a distinguir el sesgo t\xE9rmico del cambio ambiental."),lt("Para un DHT22 en m\xF3dulo, \xBFqu\xE9 medir\xEDas antes de imprimir la cuna?",["\xDAnicamente la carcasa blanca","La envolvente de la PCB completa, sensor y terminales","\xDAnicamente el grosor de la tapa"],1,"La placa auxiliar y sus conectores pueden sobresalir del cuerpo del sensor.")],garita:[lt("\xBFC\xF3mo estudiar\xEDas el efecto de la separaci\xF3n de platos sobre la temperatura?",["Cambiando solo esa separaci\xF3n y registrando referencia y exposici\xF3n","Cambiando sensor, color y lugar a la vez","Comparando solo el peso de los platos"],0,"La exposici\xF3n, la ventilaci\xF3n y el color tambi\xE9n afectan al balance t\xE9rmico."),lt("\xBFQu\xE9 permiten los huecos laterales en la garita?",["Sellar el sensor","Fijar la temperatura a 20 \xB0C","Que circule aire alrededor del sensor"],2,"Los aleros aportan sombra y los huecos permiten que el sensor intercambie calor con el aire.")],carril:[lt("\xBFQu\xE9 dimensiones del carril afectan directamente al agarre del clip?",["La longitud total y su color","El ancho entre alas y el espesor de su borde","Solo la distancia entre taladros del carril"],1,"Los dientes se colocan respecto a los bordes de las alas y necesitan espacio para enganchar."),lt("\xBFQu\xE9 dos pruebas distinguir\xEDas en el banco?",["Extracci\xF3n perpendicular y deslizamiento longitudinal","Dos fotograf\xEDas desde el mismo lado","Dos medidas del largo de la impresora"],0,"Un clip puede retenerse al tirar hacia fuera y al mismo tiempo deslizarse a lo largo del carril.")]};var sx={format:"cotas3d-reto-1",title:"Aloja un Arduino Nano",task:"Prepara una carcasa para la ficha del Arduino Nano. Utiliza el cierre por labio y ajusta la pared y el juego lateral. Justifica c\xF3mo sujetar\xEDas la placa y c\xF3mo comprobar\xEDas el acceso al USB.",template:"carcasa",component:"nano",rules:[{metric:"wall",op:">=",target:1.6,variation:.2},{metric:"gap",op:"=",target:.5,variation:0},{metric:"mass",op:"<",target:20,variation:0}]};function bf(n){let e=2166136261;for(let t of String(n).normalize("NFC").trim())e=Math.imul(e^t.codePointAt(0),16777619);return e>>>0}function pa(n){let e=Sn.find(t=>t.id===n);return Object.fromEntries([...(e?.params||[]).filter(t=>typeof t.value=="number").map(t=>[t.id,t.label]),["mass","Masa estimada (g)"],...n==="viga"?[["safety","Coeficiente de seguridad en flexi\xF3n"]]:[]])}function Bo(n){let e=Sn.find(t=>t.id===n?.template);if(n?.format!=="cotas3d-reto-1"||!e||typeof n.title!="string"||!n.title.trim()||n.title.length>100||typeof n.task!="string"||!n.task.trim()||n.task.length>1500)throw Error("Revisa el formato del reto, la plantilla, el t\xEDtulo y el enunciado.");if(n.component&&!(e.id==="carcasa"&&n.component==="nano"))throw Error("Componente de reto desconocido.");if(!Array.isArray(n.rules)||!n.rules.length||n.rules.length>12)throw Error("Define de uno a doce criterios.");for(let t of n.rules)if(!t||!Object.hasOwn(pa(e.id),t.metric)||![">=","<=",">","<","="].includes(t.op)||![t.target,t.variation].every(i=>Number.isFinite(i)&&Math.abs(i)<=1e6)||t.variation<0)throw Error("Criterio num\xE9rico no v\xE1lido.");return n}function rx(n,e){return n.rules.map((t,i)=>({...t,value:t.target+(bf(e+"|"+n.title+"|"+i)%3-1)*t.variation}))}function ax(n,e,t){if(!Number.isFinite(n))return!1;let i=n-t,s=1e-8;return{"=":Math.abs(i)<=s,">=":i>=-s,"<=":i<=s,">":i>s,"<":i<-s}[e]===!0}var Wt=(n,e=3)=>Number(n.toFixed(e)).toLocaleString("es-ES",{maximumFractionDigits:e,useGrouping:!1}),ns=(n,e,t,i,s)=>({label:n,value:e,tol:t,why:i,unit:s}),ma=(n,e,t,i)=>({label:n,options:e,correct:t,why:i});function ox(n,{s:e,a:t,f:i,t:s,code:r}){let a=bf(r+"|"+e.id);if(n==="quiz"&&!vf[e.id])return{need:"placa",message:"La pieza nueva no tiene autoevaluaci\xF3n. Practica con la placa perforada."};if(n==="quiz")return{prompt:"Autoevaluaci\xF3n de "+s.name+".",items:vf[e.id].map(u=>ma(u.q,u.options,[u.answer],u.why))};if(n==="plano"){if(e.id!=="placa")return{need:"placa",message:"Este ejercicio utiliza la placa perforada. Abre la probeta para estudiar sus caras y el asiento del agujero."};let u=e.values,d=u.sink>u.bore;return{prompt:"Inspecciona la pieza en 3D. Para este ejercicio representa la matriz mirando perpendicularmente a la cara perforada y muestra el interior del taladro sin l\xEDneas ocultas. Datos: "+u.cols+" columnas, paso "+Wt(u.pitch)+" mm, di\xE1metros "+Wt(u.bore)+" y "+Wt(u.sink)+" mm, asiento a 90\xB0 y medio paso hasta cada borde.",items:[ma("\xBFQu\xE9 dos representaciones cumplen ambas condiciones?",["Planta y corte axial por una fila","Solo isom\xE9trica","Dos perfiles exteriores"],[0],"La planta sit\xFAa los centros. Un corte por sus ejes muestra el perfil interior."),ma("\xBFQu\xE9 grupo de cotas define la repetici\xF3n de agujeros?",["Escala del papel y material","N\xFAmero de filas y columnas, pasos y posici\xF3n del primer centro","Solo di\xE1metro exterior del asiento"],[1],"Un di\xE1metro fija el tama\xF1o. Los pasos y la referencia a los bordes sit\xFAan los centros."),ns("Largo X de la placa",u.cols*u.pitch,.01,u.cols+" columnas \xD7 "+Wt(u.pitch)+" mm de paso, con medio paso en cada borde.","mm"),ns(d?"Profundidad del avellanado a 90\xB0":"Profundidad de avellanado",(u.sink-u.bore)/2,.01,"A 90\xB0, profundidad = (\xD8 superior \u2212 \xD8 pasante)/2 = ("+Wt(u.sink)+" \u2212 "+Wt(u.bore)+")/2.","mm")]}}if(n==="calidad"){if(!i)return{message:"Espera a que est\xE9 lista la cota de inspecci\xF3n."};let u=Number(i.n.toFixed(3)),d=[-.12,-.08,-.04,.04,.08,.12][a%6],f=Number((u+d).toFixed(3));if(f<=0)return{message:"Elige una cota mayor en Ingenier\xEDa \u2192 Calidad."};let p=Math.max(0,u-.08),g=u+.08,x=dl(u,f,p,g,null);return{prompt:"Cota \xAB"+i.label+"\xBB. Nominal "+Wt(u)+" mm. Lectura simulada "+Wt(f)+" mm. Intervalo del ejercicio ["+Wt(p)+", "+Wt(g)+"] mm, l\xEDmites incluidos. Decide por lectura directa.",items:[ns("Desviaci\xF3n con signo",x.delta,.001,"\u0394 = lectura \u2212 nominal.","mm"),ns("Error relativo con signo",x.relative,.01,"100 \xD7 \u0394 / nominal.","%"),ma("Decisi\xF3n",["Dentro de l\xEDmites","Fuera de l\xEDmites"],[x.decision.startsWith("Dentro")?0:1],"Compara la lectura con ambos extremos. La aceptaci\xF3n con incertidumbre requiere otra regla."),ma("\xBFC\xF3mo decidir una compensaci\xF3n con esta primera lectura?",["Aplicar el error a todas las cotas como escala","Repetir la medida y contrastar el sesgo en otra pieza del mismo perfil","Cambiar el di\xE1metro de boquilla en el plano"],[1],"Comprueba repetibilidad, eje y tipo de cota antes de ensayar una compensaci\xF3n. Val\xEDdala con una segunda impresi\xF3n.")]}}if(!t)return{message:"Esperando una geometr\xEDa y ajustes de c\xE1lculo v\xE1lidos. Revisa los valores en Ingenier\xEDa \u2192 C\xE1lculos."};if(n==="ra")return{prompt:"Observa el dise\xF1o a escala 1:1. Estima la altura vertical total desde la placa hasta el punto m\xE1s alto. Puedes usar el visor 3D si tu dispositivo carece de RA.",items:[ns("Altura estimada",t.size[2],Math.max(1,t.size[2]*.1),"Se compara con la extensi\xF3n Z del modelo colocado en la placa.","mm")],estimate:!0};if(n==="fabricaci\xF3n"){let u=["X","Y","Z"],d=u.map(p=>t.risk[p]),f=Math.min(...d);return{prompt:"Inspecciona las tres orientaciones en Fabricaci\xF3n. Predice cu\xE1l minimiza la suma de proyecciones de caras descendentes en riesgo. Se admite empate. Explica d\xF3nde pondr\xEDas soporte y qu\xE9 revisar\xEDas en Bambu Studio.",justify:!0,items:[ma("Eje vertical que elegir\xEDas",u,u.map((p,g)=>g).filter(p=>d[p]<=f+.01),"\xC1reas proyectadas: "+u.map((p,g)=>p+" = "+Wt(d[g],2)+" mm\xB2").join(" \xB7 ")+". Se aceptan diferencias de hasta 0,01 mm\xB2. El laminador determina el soporte real.")]}}let o=t.beam;if(!o)return{message:"Revisa el caso de carga en Ingenier\xEDa \u2192 C\xE1lculos y vuelve a comprobar."};let l=o.mode==="cant",c=l?"F\xB7a":"F\xB7a\xB7(L\u2212a)/L";return{prompt:"Modelo de viga rectangular "+(l?"en voladizo":"biapoyada")+". L = "+o.L+" mm, a = "+o.a+" mm, F = "+o.F+" N, secci\xF3n b \xD7 h = "+o.b+" \xD7 "+o.h+" mm. Material "+o.material+" ("+o.axis+"), E = "+o.E+" MPa, R = "+o.R+" MPa. "+(o.infill===100?"Secci\xF3n maciza.":"Solo trabajan las pieles: espesor lateral "+Wt(o.t)+" mm y por cara superior/inferior "+Wt(o.skin)+" mm.")+" Usa las dimensiones y carga indicadas, tambi\xE9n cuando el dise\xF1o abierto sea otro tipo de pieza.",items:[ns("Momento m\xE1ximo",o.M,.05,"M = "+c+".","N\xB7mm"),ns("Tensi\xF3n m\xE1xima",o.stress,.01,"I = (bh\xB3 \u2212 b interior\xB7h interior\xB3)/12 para pieles, o bh\xB3/12 maciza. I = "+Wt(o.I)+" mm\u2074. \u03C3 = Mh/(2I).","MPa"),ns("Flecha bajo la carga",o.deflection,.001,l?"\u03B4 = Fa\xB3/(3EI).":"\u03B4 = Fa\xB2(L\u2212a)\xB2/(3EIL).","mm"),ns("Coeficiente de seguridad",o.n,.01,"n = R/\u03C3. El resultado depende del modelo y la direcci\xF3n de impresi\xF3n.","")]}}function lx(n,e,t){n.innerHTML='<summary>Editor de retos del profesor</summary><div class="pinputs"><label>T\xEDtulo<input id="reto-title" maxlength="100"></label><label>Plantilla<select id="reto-template"></select></label><label>Enunciado<textarea id="reto-task" maxlength="1500"></textarea></label><label id="nanoLabel"><input type="checkbox" id="reto-nano"> Requerir Arduino Nano y cierre por labio</label></div><div id="reto-rules"></div><div class="actions"><button id="reto-add">A\xF1adir criterio</button><button id="reto-use">Aplicar al aula</button><button id="reto-export">Exportar reto JSON</button><label class="button">Importar reto JSON<input type="file" id="reto-import" accept=".json" hidden></label></div><p id="reto-message" role="status"></p>';let i=u=>document.getElementById(u),s=i("reto-template"),r=i("reto-rules"),a=i("reto-message");for(let u of Sn)s.add(new Option(u.name,u.id));function o(u){if(r.children.length>=12){a.textContent="M\xE1ximo doce criterios.";return}let d=document.createElement("fieldset");d.className="pinputs",d.innerHTML='<legend>Criterio</legend><label>Magnitud<select></select></label><label>Operador<select></select></label><label>Objetivo<input type="number" step="any" value="1"></label><label>Variaci\xF3n \xB1 por c\xF3digo<input type="number" min="0" step="any" value="0"></label><button>Quitar criterio</button>';let[f,p]=d.querySelectorAll("select"),[g,x]=d.querySelectorAll("input");for(let[h,m]of Object.entries(pa(s.value)))f.add(new Option(m,h));for(let h of[">=","<=","=","<",">"])p.add(new Option(h,h));u&&(f.value=u.metric,p.value=u.op,g.value=u.target,x.value=u.variation),d.querySelector("button").onclick=()=>d.remove(),r.append(d)}function l(u){s.value=u.template,i("reto-title").value=u.title,i("reto-task").value=u.task,i("reto-nano").checked=u.component==="nano",i("nanoLabel").hidden=s.value!=="carcasa",r.replaceChildren(),u.rules.forEach(o)}function c(){let u=Array.from(r.children,d=>{let[f,p]=d.querySelectorAll("select"),[g,x]=d.querySelectorAll("input");return{metric:f.value,op:p.value,target:g.valueAsNumber,variation:x.valueAsNumber}});return Bo({format:"cotas3d-reto-1",title:i("reto-title").value.trim(),task:i("reto-task").value.trim(),template:s.value,component:s.value==="carcasa"&&i("reto-nano").checked?"nano":"",rules:u})}s.onchange=()=>{r.replaceChildren(),o(),i("nanoLabel").hidden=s.value!=="carcasa"},i("reto-add").onclick=()=>o(),i("reto-use").onclick=()=>{try{t(c()),a.textContent="Reto aplicado."}catch(u){a.textContent=u.message}},i("reto-export").onclick=()=>{try{Si(new Blob([JSON.stringify(c(),null,2)],{type:"application/json"}),"reto-docente.json"),a.textContent="Reto exportado."}catch(u){a.textContent=u.message}},i("reto-import").onchange=async u=>{try{let d=u.target.files[0];if(!d)return;if(d.size>32e3)throw Error("El l\xEDmite del reto es 32 kB.");let f=Bo(JSON.parse(await d.text()));l(f),t(f),a.textContent="Reto importado y aplicado."}catch(d){a.textContent=d.message}u.target.value=""},l(e)}function cx(n,e,t=0){let i=[],s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0],a=t*Math.PI/180,o=Math.cos(a),l=Math.sin(a);for(let d of n){let f=[];for(let p=0;p<d.vertices.length;p+=3){let[g,x,h]=d.vertices.slice(p,p+3),m=e==="X"?[-h,x,g]:e==="Y"?[g,-h,x]:[g,x,h],y=[m[0]*o-m[1]*l,m[0]*l+m[1]*o,m[2]];f.push(y),y.forEach((A,v)=>{s[v]=Math.min(s[v],A),r[v]=Math.max(r[v],A)})}for(let p=0;p<d.triangles.length;p+=3){let g=d.triangles.slice(p,p+3).map(w=>f[w]),[x,h,m]=g,y=h.map((w,_)=>w-x[_]),A=m.map((w,_)=>w-x[_]),v=[y[1]*A[2]-y[2]*A[1],y[2]*A[0]-y[0]*A[2],y[0]*A[1]-y[1]*A[0]],M=Math.hypot(...v);M>1e-10&&i.push({p:g,area:M/2,nz:v[2]/M,mid:(x[2]+h[2]+m[2])/3})}}let c=0,u=0;for(let d of i)c+=d.area,d.over=d.mid>s[2]+.001&&d.nz<-Math.SQRT1_2-1e-6,d.over&&(u+=d.area*-d.nz);return{faces:i,area:c,risk:u,low:s,size:r.map((d,f)=>d-s[f])}}function ux(n,e,t,i,s,r,a,o,l){let c=Math.min(n,e*t*i),u=c+(n-c)*s/100;return{mass:u*r/1e3,metres:u/(Math.PI*(1.75/2)**2)/1e3,minutes:(u/a+o*l)/60}}function hx(n,e,t,i=!1,s=[]){let r=n.getContext("2d"),a=n.width,o=n.height;r.fillStyle="#102c32",r.fillRect(0,0,a,o);let l=Math.min((a-40)/Math.max(.1,e.size[0]),(o-40)/Math.max(.1,e.size[1])),c=u=>[(u[0]-e.low[0]-e.size[0]/2)*l+a/2,o/2-(u[1]-e.low[1]-e.size[1]/2)*l];for(let u of e.faces){let d=[];for(let f=0;f<3;f++){let p=u.p[f],g=u.p[(f+1)%3];if(p[2]>t==g[2]>t)continue;let x=(t-p[2])/(g[2]-p[2]);d.push(c(p.map((h,m)=>h+x*(g[m]-h))))}d.length===2&&(r.strokeStyle=u.over?"#ffc66a":i?"#ff8993":"#77ddc7",r.lineWidth=3,r.beginPath(),r.moveTo(...d[0]),r.lineTo(...d[1]),r.stroke())}for(let[u,d]of s)r.strokeStyle="#e485ff",r.lineWidth=2,r.beginPath(),r.moveTo(...c(u)),r.lineTo(...c(d)),r.stroke()}function dx(n,e,t){if(t<n.low[2])return[];function i(o){let l=[];for(let c of n.faces){let u=[];for(let d=0;d<3;d++){let f=c.p[d],p=c.p[(d+1)%3];if(f[2]>o==p[2]>o)continue;let g=(o-f[2])/(p[2]-f[2]);u.push([f[0]+g*(p[0]-f[0]),f[1]+g*(p[1]-f[1])])}u.length===2&&l.push(u)}return l}let s=i(e),r=i(t),a=[];for(let o=0;o<2;o++){let l=1-o,c=(d,f)=>d.filter(([p,g])=>p[l]>f!=g[l]>f).map(([p,g])=>p[o]+(g[o]-p[o])*(f-p[l])/(g[l]-p[l])).sort((p,g)=>p-g),u=Math.max(.3,n.size[l]/80);for(let d=n.low[l]+u/2;d<n.low[l]+n.size[l];d+=u){let f=c(s,d),p=c(r,d);for(let g=1;g+1<p.length;g+=2){let x=p[g],h=p[g+1];if(!(h-x<=20)){for(let m=0;m+1<f.length;m+=2)if(f[m]<x&&f[m+1]>h){a.push(o===0?[[x,d],[h,d]]:[[d,x],[d,h]]);break}}}}}return a}var gr={PLA:{name:"Bambu PLA Basic",rho:1.24,XY:[2750,76],Z:[2370,59]},PETG:{name:"Bambu PETG HF",rho:1.28,XY:[2050,64],Z:[1810,48]},ABS:{name:"Bambu ABS",rho:1.05,XY:[1880,62],Z:[1590,39]}};function fx({L:n,a:e,b:t,h:i,F:s,t:r,skin:a,infill:o,axis:l,material:c,support:u}){if(![n,e,t,i,s,r,a,o].every(Number.isFinite)||Math.min(n,e,t,i,s,r,a)<=0||e>n||u==="simple"&&e===n||o<0||o>100)throw Error("Revisa las dimensiones y sit\xFAa la fuerza dentro del tramo cargado.");let[d,f]=gr[c][l],p=t*i**3/12,g=Math.max(0,t-2*r)*Math.max(0,i-2*a)**3/12,x=o===100?p:p-g,h=u==="simple"?s*e*(n-e)/n:s*e,m=u==="simple"?s*e*e*(n-e)**2/(3*d*x*n):s*e**3/(3*d*x),y=h*i/(2*x);return{I:x,M:h,stress:y,deflection:m,n:f/y,E:d,R:f}}var Pe=n=>document.getElementById(n),Ft=(n,e=2)=>n.toLocaleString("es-ES",{maximumFractionDigits:e}),oi=(n,e,t,i,s,r)=>"<label>"+e+' <input id="'+n+'" type="number" value="'+t+'" min="'+i+'" max="'+s+'" step="'+r+'"></label>',yn=n=>Pe(n).valueAsNumber,bu=(n,e,t)=>"<label>"+e+' <select id="'+n+'">'+t.map(([i,s])=>'<option value="'+i+'">'+s+"</option>").join("")+"</select></label>",mx=Pe("fabricaci\xF3n"),Af=Pe("c\xE1lculos");mx.insertAdjacentHTML("beforeend",'<article class="p2"><h2>Secci\xF3n por capas</h2>'+bu("up","Eje vertical del modelo",[["Z","Z \xB7 dise\xF1o"],["X","X \xB7 de canto"],["Y","Y \xB7 de lado"]])+'<canvas id="layerView" width="700" height="320"></canvas><div class="actions"><button id="play">Reproducir</button><label>Capa <input id="layerNo" type="range" min="1" value="1"></label><output id="layerText"></output></div><small>Contorno a media capa. Verde: secci\xF3n. \xC1mbar: cara descendente con inclinaci\xF3n superior a 45\xB0 respecto a la vertical. Violeta: candidato a puente superior a 20 mm entre apoyos. Rosa: pared nominal fina del casquillo o distanciador.</small></article><article class="p2"><h2>Comparar orientaciones</h2><div id="comparison"></div><h2>Avisos y ajustes de laminado</h2><ul id="warnings"></ul></article>');Af.querySelector("article").innerHTML='<h2>Consumo estimado</h2><div class="pinputs">'+oi("fill","Relleno (%)",20,0,100,1)+oi("loops","Per\xEDmetros",3,1,15,1)+oi("density","Densidad (g/cm\xB3)",1.24,.1,5,.01)+oi("flow","Caudal medio (mm\xB3/s)",6,.1,60,.1)+oi("delay","Tiempo auxiliar (s/capa)",2,0,120,.1)+'</div><p id="usage"></p><small>Confirma material, soportes y tiempo con la previsualizaci\xF3n de Bambu Studio.</small>';Af.insertAdjacentHTML("beforeend",'<article class="p2"><h2>\xBFAguanta?</h2><p>Modela el brazo recto de un soporte como una viga rectangular. Introduce las cotas de su secci\xF3n cr\xEDtica y la distancia hasta la carga. Ganchos curvos, abrazaderas, tornillos y concentraciones de tensi\xF3n requieren otro modelo.</p><div class="pinputs">'+bu("support","Apoyo",[["cant","Voladizo"],["simple","Biapoyada"]])+bu("mat","Filamento de referencia",Object.entries(gr).map(([n,e])=>[n,e.name]))+bu("axis","Eje longitudinal de la viga",[["XY","Paralelo a las capas (XY)"],["Z","Perpendicular a las capas (Z)"]])+oi("L","Longitud libre o luz L (mm)",100,1,1e3,.1)+oi("a","Posici\xF3n de la carga a (mm)",50,.1,1e3,.1)+oi("b","Ancho b (mm)",20,.1,500,.1)+oi("h","Canto h (mm)",8,.1,500,.1)+oi("F","Fuerza F (N)",10,.01,1e4,.01)+oi("skins","Capas en cada cara superior e inferior",4,1,100,1)+oi("target","Coeficiente objetivo del ejercicio",2,1,20,.1)+'</div><p id="verdict" role="status"></p><canvas id="momentPlot" width="740" height="100" style="width:100%;max-width:740px" aria-label="Momento flector a lo largo de la viga"></canvas><details><summary>Informe de c\xE1lculo paso a paso</summary><pre id="steps"></pre><button id="printBeam">Imprimir informe / Guardar PDF</button></details><p><a href="./metodo.html">M\xE9todo, l\xEDmites y referencias t\xE9cnicas</a></p></article>');var gx=["up","fill","loops","density","flow","delay","skins","L","a","b","h","F","target","support","mat","axis"],ga=null,Ef=()=>ga,xx=()=>{};function _x(){Pt&&(Pt.analysis={...Object.fromEntries(gx.map(n=>[n,Pe(n).value])),designMaterial:Pt.material},xx())}var Pt,Oi,Sf,Su,Mf=!1,px;function Mu(){clearInterval(Su),Su=null,Pe("play").textContent="Reproducir"}function Tf(){if(!Oi)return;let n=Oi[Pe("up").value],e=+Pe("layerNo").value,t=Pt.layer,i=(Math.min(e*t,n.size[2])+(e-1)*t)/2,s=dx(n,n.low[2]+i,n.low[2]+(e-1.5)*t);hx(Pe("layerView"),n,n.low[2]+i,Mf,s),Pe("layerText").textContent=e+" / "+Pe("layerNo").max+" \xB7 Z "+Ft(i)+" mm"+(s.length?" \xB7 Puente largo: revisa la direcci\xF3n de extrusi\xF3n y los soportes.":"")}function wf(){if(ga=null,Pe("momentPlot").getContext("2d").clearRect(0,0,740,100),!Oi)return;let n=Oi[Pe("up").value],e=c=>Math.max(1,Math.ceil((c.size[2]-1e-7)/Pt.layer));Pe("layerNo").max=e(n);let t=((Pt.values.outer??Pt.values.flat)-Pt.values.bore)/2;Mf=Number.isFinite(t)&&t<2*Pt.nozzle,Tf();let s=["fill","loops","density","flow","delay","skins","L","a","b","h","F","target"].find(c=>!Pe(c).validity.valid||!Number.isFinite(yn(c)));if(s){Pe("usage").textContent=Pe("verdict").textContent="Revisa el valor de "+Pe(s).parentElement.textContent.trim(),Pe("steps").textContent=Pe("comparison").textContent=Pe("warnings").textContent="";return}let r=c=>ux(Sf,c.area,Pt.nozzle,yn("loops"),yn("fill"),yn("density"),yn("flow"),e(c),yn("delay")),a=r(n);ga={mass:a.mass,risk:Object.fromEntries(Object.entries(Oi).map(([c,u])=>[c,u.risk])),size:Oi.Z.size},Pe("usage").textContent="Volumen CAD: "+Ft(Sf/1e3)+" cm\xB3 \xB7 Material: \u2248 "+Ft(a.mass)+" g \xB7 Filamento \xD8 1,75: \u2248 "+Ft(a.metres)+" m \xB7 Tiempo base: \u2248 "+Ft(a.minutes,1)+" min.",Pe("comparison").innerHTML="<table><caption>Comparaci\xF3n para un esfuerzo longitudinal en X del modelo</caption><tr><th>Vertical</th><th>Proyecci\xF3n de caras en riesgo\xB9</th><th>Tiempo base</th><th>Flexi\xF3n de probeta\xB2</th></tr>"+Object.entries(Oi).map(([c,u])=>"<tr><td>"+c+"</td><td>"+Ft(u.risk)+" mm\xB2</td><td>"+Ft(r(u).minutes,1)+" min</td><td>"+gr[Pe("mat").value][c==="X"?"Z":"XY"][1]+" MPa</td></tr>").join("")+"</table><small>\xB9 Suma geom\xE9trica; puede contar proyecciones superpuestas. \xB2 Referencia del filamento seleccionado en C\xE1lculos. La simulaci\xF3n compara posiciones; las descargas mantienen la orientaci\xF3n de Dise\xF1o.</small>";let o=[];n.size.every((c,u)=>c<=Pt.bed[u]+.001)||o.push("Error \xB7 La pieza excede la placa o la altura disponible. Reorienta o cambia de impresora."),Mf&&o.push("Advertencia \xB7 Pared de "+Ft(t)+" mm, inferior a dos di\xE1metros de boquilla. Aumenta el exterior o reduce el agujero."),n.risk>.01&&o.push("Advertencia \xB7 Hay superficies descendentes en riesgo. Compara otra orientaci\xF3n y revisa los soportes en el laminador."),Pe("up").value!=="Z"&&Pt.values.bore&&(o.push("Informaci\xF3n \xB7 Taladro horizontal de \xD8 "+Ft(Pt.values.bore)+" mm. Comprueba el techo; una secci\xF3n en gota puede reducir el voladizo."),Pt.values.bore>20&&o.push("Advertencia \xB7 Abertura horizontal mayor de 20 mm. Ensaya una probeta antes de confiar en el puente.")),Pt.values.depth&&Pt.values.depth<Pt.layer&&o.push("Advertencia \xB7 El detalle es menor que una capa. Aumenta su altura."),(Pt.tolerance<.05||Pt.tolerance>.5)&&o.push("Informaci\xF3n \xB7 Holgura fuera del intervalo de la galga. Mide una probeta espec\xEDfica."),o.push("Ajustes iniciales \xB7 "+yn("loops")+" per\xEDmetros y "+yn("fill")+" % de relleno. Valora brim cuando la base sea estrecha y soportes donde el laminador confirme zonas sin apoyo."),Pe("warnings").replaceChildren(...o.map(c=>{let u=document.createElement("li");u.textContent=c+" ";let d=document.createElement("a");return d.href="./docs/glosario.html#"+(c.toLowerCase().includes("pared")?"pared":c.includes("holgura")||c.includes("Holgura")?"holgura":c.includes("descendentes")?"voladizo":"laminado"),d.textContent="Glosario",u.append(d),u}));let l=Object.fromEntries(["L","a","b","h","F"].map(c=>[c,yn(c)]));try{let c=yn("loops")*Pt.nozzle,u=yn("skins")*Pt.layer,d=Pe("support").value;if(Pt.id==="viga"&&l.L>Pt.values.length)throw Error("La luz libre supera la longitud f\xEDsica de la probeta.");let f=fx({...l,t:c,skin:u,infill:yn("fill"),axis:Pe("axis").value,material:Pe("mat").value,support:d});ga.beam={...f,...l,mode:d,axis:Pe("axis").value,material:Pe("mat").value,infill:yn("fill"),t:c,skin:u};let p=l.L/l.h<10||f.deflection/l.L>.05;ga.beam.withinModel=!p,Pe("verdict").textContent=(p?"Revisar hip\xF3tesis de esbeltez o peque\xF1a flecha":f.n>=yn("target")?"Cumple el margen del ejercicio en flexi\xF3n":"Margen insuficiente en flexi\xF3n")+" \xB7 n = "+Ft(f.n)+" \xB7 \u03C3 = "+Ft(f.stress)+" MPa \xB7 flecha bajo la carga = "+Ft(f.deflection,3)+" mm.";let g=Pe("momentPlot").getContext("2d");g.fillStyle="#122c32",g.fillRect(0,0,740,100);for(let x=0;x<700;x++){let h=l.L*x/699,m=d==="simple"?l.F*(l.L-l.a)*h/l.L-l.F*Math.max(0,h-l.a):l.F*Math.max(0,l.a-h),y=Math.max(0,Math.min(1,m/f.M));g.fillStyle="hsl("+(158-150*y)+" 74% 58%)",g.fillRect(20+x,63-32*y,1,3+32*y)}g.fillStyle="white",g.font="16px sans-serif",g.fillText("Momento flector \xB7 m\xE1ximo "+Ft(f.M)+" N\xB7mm",20,20),g.fillText("0 mm",20,91),g.fillText(Ft(l.L)+" mm",650,91),Pe("steps").textContent=["1. "+gr[Pe("mat").value].name+" \xB7 direcci\xF3n "+Pe("axis").value+" \xB7 E de flexi\xF3n = "+f.E+" MPa \xB7 resistencia de probeta R = "+f.R+" MPa.","2. L = "+l.L+" mm; a = "+l.a+" mm; F = "+l.F+" N; secci\xF3n b \xD7 h = "+l.b+" \xD7 "+l.h+" mm.","3. I exterior = bh\xB3/12. "+(yn("fill")===100?"Secci\xF3n maciza ideal.":"Solo trabajan las pieles continuas: se resta el rect\xE1ngulo interior. Pared lateral "+Ft(c)+" mm; piel superior/inferior "+Ft(u)+" mm.")+" I = "+Ft(f.I)+" mm\u2074.","4. M m\xE1ximo = "+(d==="simple"?"Fa(L\u2212a)/L":"Fa")+" = "+Ft(f.M)+" N\xB7mm.","5. \u03C3 m\xE1xima nominal = Mh/(2I) = "+Ft(f.stress)+" MPa.","6. Flecha en a = "+(d==="simple"?"Fa\xB2(L\u2212a)\xB2/(3EIL)":"Fa\xB3/(3EI)")+" = "+Ft(f.deflection,4)+" mm.","7. n = R/\u03C3 = "+Ft(f.n)+". Objetivo docente = "+yn("target")+".",Pe("verdict").textContent,"Carga est\xE1tica, material el\xE1stico equivalente, secci\xF3n constante. El resultado excluye fatiga, fluencia, entallas y fallo de uniones."].join(`

`)}catch(c){Pe("verdict").textContent=c.message,Pe("steps").textContent=""}}Pe("printBeam").onclick=()=>{Pe("steps").textContent&&window.print()};Pe("up").onchange=()=>{Mu(),Pe("layerNo").value=1,wf(),_x()};Pe("layerNo").oninput=Tf;Pe("play").onclick=()=>{if(Su){Mu();return}Oi&&(+Pe("layerNo").value>=+Pe("layerNo").max&&(Pe("layerNo").value=1),Pe("play").textContent="Pausar",Su=setInterval(()=>{if(mx.hidden||+Pe("layerNo").value>=+Pe("layerNo").max){Mu();return}Pe("layerNo").value=+Pe("layerNo").value+1,Tf()},90))};Af.addEventListener("input",()=>{wf(),_x()});function yx(){ga=null,Oi=null,Mu();for(let e of["comparison","usage","steps","warnings","layerText","verdict"])Pe(e).textContent="";let n=Pe("layerView");n.getContext("2d").clearRect(0,0,n.width,n.height)}function vx(n,e,t,i){if(xx=i,Pt=n,Sf=t,Oi=Object.fromEntries(["Z","X","Y"].map(s=>[s,cx(e,s,n.rotation)])),px!==n.material){let s=n.material==="ABS/ASA"?"ABS":n.material;gr[s]?(Pe("mat").value=s,Pe("density").value=gr[s].rho):Pe("density").value="",Pe("density").parentElement.title="Confirma la densidad en la ficha de tu bobina.",px=n.material}if(n.id==="viga"&&(Pe("b").value=n.values.width,Pe("h").value=n.values.height,n.analysis||(Pe("L").value=n.values.length-10,Pe("a").value=Pe("L").value)),n.analysis&&typeof n.analysis=="object")for(let s of gx){if(n.id==="viga"&&["b","h"].includes(s)||["density","mat"].includes(s)&&n.analysis.designMaterial!==n.material)continue;let r=n.analysis[s],a=Pe(s);typeof r!="string"||r.length>40||a.tagName==="SELECT"&&!Array.from(a.options).some(o=>o.value===r)||(a.value=r)}Pe("b").disabled=Pe("h").disabled=n.id==="viga",wf()}var Rt=n=>document.getElementById(n),Pn=(n,e)=>{let t=document.createElement(n);return e!==void 0&&(t.textContent=e),t},bx={reto:"Reto de dise\xF1o",plano:"Vistas y cotas",resistencia:"Resistencia de materiales",calidad:"Control dimensional",fabricaci\u00F3n:"Orientaci\xF3n y soportes",ra:"Estimaci\xF3n en realidad aumentada",quiz:"Cuestionario de la plantilla"};function Sx({getState:n,isValid:e,navigate:t,start:i,openAR:s,key:r}){let a=Rt("ejercicios");a.innerHTML='<h1>Ejercicios</h1><article><div class="pinputs"><label>Actividad<select id="study-kind"></select></label><label>C\xF3digo de variante<input id="study-code" maxlength="60" value="Aula" autocomplete="off"></label></div><p id="study-model"></p><h2 id="study-title"></h2><p id="study-prompt"></p><div class="actions" id="study-tools"></div><form id="study-form"><div id="study-answers"></div><button class="primary" id="study-check">Comprobar</button></form><div id="study-feedback" role="status"></div><div class="actions"><button id="study-retry" hidden>Volver a intentar</button></div></article><article><details id="study-editor"></details><p><a href="./docs/fase7.html">Gu\xEDa docente y actividades de ejemplo</a> \xB7 <a href="./docs/glosario.html">Glosario CAD y fabricaci\xF3n</a></p><p>Retos de ejemplo: <a href="./ejemplos/reto-nano.json" download>Carcasa Nano (JSON)</a> \xB7 <a href="./ejemplos/reto-viga.json" download>Probeta de flexi\xF3n (JSON)</a></p></article>';let o=Rt("study-kind"),l=Rt("study-code"),c=Rt("study-tools"),u=Rt("study-answers"),d=Rt("study-feedback"),f="Inicio",p=sx,g=!1,x=[],h=[],m=!1,y=!1;try{p=Bo(JSON.parse(localStorage.getItem(r+"-reto")))}catch{}for(let[C,L]of Object.entries(bx))o.add(new Option(L,C));let A=(C,L,z)=>{let I=Pn("button",L);return I.type="button",I.onclick=z,C.append(I),I},v=(C,L)=>A(c,C,L);function M(C){g=C,Rt("exerciseToggle").setAttribute("aria-checked",String(C)),document.body.classList.toggle("exercise-active",C),document.body.dataset.lesson=C?o.value:"",Rt("exercise-return").hidden=!C}function w(C){o.value=C,M(!0),t("Ejercicios")}let _=Pn("button","Volver al ejercicio");_.id="exercise-return",_.hidden=!0,_.onclick=()=>w(o.value),Rt("subsections").after(_);let b={Inicio:"reto",Dise\u00F1o:"reto",Fabricaci\u00F3n:"fabricaci\xF3n",C\u00E1lculos:"resistencia",Plano:"plano",Calidad:"calidad",Descargas:"quiz",Acerca:"quiz"};Rt("exerciseToggle").onclick=()=>{g?(M(!1),f==="Ejercicios"&&t("Dise\xF1o")):w(b[f]||o.value)};function P(){M(!0),u.replaceChildren(),d.replaceChildren(),c.replaceChildren(),x=[],h=[],m=!1,y=!1,Rt("study-retry").hidden=!0,Rt("study-check").hidden=!0;let C=n(),L=hi(C.id,C.values),z=o.value;if(Rt("study-model").textContent="Dise\xF1o abierto \xB7 "+L.name,Rt("study-title").textContent=z==="reto"?p.title:bx[z],!e()){Rt("study-prompt").textContent="Esperando un s\xF3lido v\xE1lido. Si hay un error de geometr\xEDa, revisa las cotas en Taller.";return}if(z==="reto"){let I=pa(p.template);h=rx(p,l.value),Rt("study-prompt").textContent=p.task;let O=Pn("ul");for(let N of h)O.append(Pn("li",I[N.metric]+" "+N.op+" "+Wt(N.value)));p.component&&O.append(Pn("li","Incluir la ficha Arduino Nano y utilizar cierre por labio.")),u.append(O);let G=Sn.find(N=>N.id===p.template);if(v("Preparar dise\xF1o inicial \xB7 "+G.name,()=>i(G,p.component)),C.id!==G.id){u.append(Pn("p","Para comprobar este reto abre la plantilla "+G.name+"."));return}v("Editar mi dise\xF1o",()=>t("Dise\xF1o")),m=!0}else{let I=ox(z,{s:C,t:L,a:Ef(),f:Jg(),code:l.value});if(Rt("study-prompt").textContent=I.prompt||I.message,I.need&&v("Abrir placa de pr\xE1ctica",()=>i(Sn.find(O=>O.id===I.need))),!I.items){I.need||v("Revisar ajustes",()=>t(z==="calidad"?"Calidad":"C\xE1lculos"));return}z==="ra"&&v("Ver en realidad aumentada",s),["plano","ra","fabricaci\xF3n"].includes(z)&&v("Inspeccionar en 3D",()=>t("Dise\xF1o")),z==="fabricaci\xF3n"&&v("Examinar las capas",()=>t("Fabricaci\xF3n")),z==="resistencia"&&v("Ajustar el caso de carga",()=>t("C\xE1lculos")),z==="calidad"&&v("Elegir cota cr\xEDtica",()=>t("Calidad")),x=I.items,m=I.justify;for(let[O,G]of x.entries()){let N=Pn("label",G.label+(G.unit?" ("+G.unit+")":"")),q=Pn(G.options?"select":"input");G.options?(q.add(new Option("Elige una respuesta","")),G.options.forEach((H,J)=>q.add(new Option(H,J)))):(q.type="text",q.inputMode="decimal",N.append(Pn("small",I.estimate?"Margen: 10 % o 1 mm, el mayor.":"Margen de correcci\xF3n: \xB1"+Wt(G.tol)+" "+G.unit))),q.required=!0,q.id="respuesta-"+O,N.append(q),u.append(N)}}if(m){let I=Pn("label","Justificaci\xF3n del montaje o del laminado (revisi\xF3n docente)"),O=Pn("textarea");O.id="study-reason",O.required=!0,O.maxLength=1500,I.append(O),u.append(I)}y=!0,Rt("study-check").hidden=!1}function T(C){if(C.preventDefault(),!y||!e())return;let L=[],z=0,I=n();if(o.value==="reto"){let N=Ef(),q=I.values,H=pa(I.id),J=h.map(Z=>{let he=Z.metric==="mass"?N?.mass:Z.metric==="safety"?N?.beam?.withinModel?N.beam.n:void 0:q[Z.metric];return[ax(he,Z.op,Z.value),H[Z.metric]+": "+(Number.isFinite(he)?Wt(he):"sin c\xE1lculo v\xE1lido")+" (objetivo "+Z.op+" "+Wt(Z.value)+")."]});if(p.component){J.push([q.closure==="Labio","Cierre por labio."]);let Z=qs.find(he=>he.id===p.component);J.push([I.placements?.some(he=>he.component.id===Z.id&&["w","d","h"].every(Ie=>he.component[Ie]===Z[Ie])),"Ficha y envolvente de "+Z.name+"."])}for(let[Z,he]of J)Z&&z++,L.push((Z?"Cumple. ":"Revisa. ")+he)}else for(let[N,q]of x.entries()){let H=Rt("respuesta-"+N),J=H.value.trim(),Z=Number(J.replace(",","."));if(!q.options&&(!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(J)||!Number.isFinite(Z))){H.focus(),d.textContent="Introduce un n\xFAmero v\xE1lido en \xAB"+q.label+"\xBB.";return}let he=q.options?q.correct.includes(Z):Math.abs(Z-q.value)<=q.tol+1e-9;he&&z++,L.push((he?"Correcto. ":"Revisa. ")+q.label+" \u2192 "+(q.options?q.correct.map(Ie=>q.options[Ie]).join(" / "):Wt(q.value,5)+" "+q.unit)+". "+q.why)}d.replaceChildren(Pn("h3",z+" de "+L.length+" criterios cumplidos"));let O=Pn("ul");L.forEach(N=>O.append(Pn("li",N))),d.append(O),m&&d.append(Pn("p","Para la revisi\xF3n docente: "+Rt("study-reason").value));let G={plano:"Plano",resistencia:"C\xE1lculos",fabricaci\u00F3n:"Fabricaci\xF3n",calidad:"Calidad",ra:"Dise\xF1o",reto:"C\xE1lculos"}[o.value];G&&A(d,"Consultar resultados en "+G,()=>{M(!1),t(G)}),Rt("study-check").hidden=!0,Rt("study-retry").hidden=!1,u.querySelectorAll("input,select,textarea").forEach(N=>N.disabled=!0)}return Rt("study-form").onsubmit=T,o.onchange=P,l.oninput=P,Rt("study-retry").onclick=P,lx(Rt("study-editor"),p,C=>{p=C;try{localStorage.setItem(r+"-reto",JSON.stringify(C))}catch{}w("reto")}),{opened(C){f=C,C==="Ejercicios"&&P()},changed(){a.hidden||P()},get active(){return g}}}var _t=n=>document.getElementById(n),Ax="Cotas3D-componentes-v1";function Mx(){try{return JSON.parse(localStorage.getItem(Ax)||"[]").filter(n=>{try{return Ua(n),!0}catch{return!1}})}catch{return[]}}function Ex(n,e,t){let i=document.createElement("details");i.open=!0,i.id="componentPanel",_t("fields").closest("details").before(i),i.innerHTML='<summary>Biblioteca y montaje</summary><p>Medidas orientativas; comprueba con el calibre tu modelo concreto.</p><label>Ficha <select id="catalogue"></select></label> <button id="addBoard">A\xF1adir a la caja</button><label>Componente colocado <select id="placed"></select></label><div class="pinputs" id="compFields"></div><div class="actions"><label><input type="checkbox" id="c-window"> Abrir la pared frente al conector</label><button id="applyBoard">Aplicar cambios</button><button id="removeBoard">Retirar</button><button id="newBoard">Nueva ficha</button><button id="saveBoard">Guardar como ficha propia</button><button id="exportBoard">Exportar ficha JSON</button><label class="button">Importar ficha JSON<input type="file" id="importBoard" accept=".json" hidden></label></div><p id="compMessage" role="status"></p>';let s=[["name","Modelo o variante"],["source","Fuente o medici\xF3n"],["w","Largo X (mm)"],["d","Ancho Y (mm)"],["h","Altura total (mm)"],["holes","Centros PCB (x,y; x,y) en mm"],["port","Ancho del conector (0 si no hay)"],["portH","Alto del conector"],["portY","Centro Y del conector"],["portZ","Altura de su base sobre el PCB"],["keep","Espacio para cable (mm)"],["x","Posici\xF3n X"],["y","Posici\xF3n Y"],["turn","Giro (0, 90, 180, 270\xB0)"]];for(let[x,h]of s){let m=document.createElement("label");m.textContent=h;let y=document.createElement("input");y.id="c-"+x,["name","source","holes"].includes(x)||(y.type="number",y.step="any");let A=document.createElement("small");A.className="field-error",A.id="error-c-"+x,y.setAttribute("aria-describedby",A.id),m.append(y,A),_t("compFields").append(m)}let r=0,a=[];function o(){a=[...qs,...Mx()],_t("catalogue").replaceChildren(...a.map((x,h)=>new Option(x.name,h)))}function l(){t(!1),u();let x=n().placements?.[r]||Tr();_t("c-window").checked=x.component.window!==!1;for(let[h]of s)_t("c-"+h).value=h==="holes"?x.component.holes.map(m=>m.join(",")).join("; "):x[h]??x.component[h]}function c(){let x={id:"medido",window:_t("c-window").checked},h={component:x};for(let[m]of s){let y=_t("c-"+m);["x","y","turn"].includes(m)?h[m]=y.valueAsNumber:m==="holes"?x.holes=y.value.trim()?y.value.split(";").map(A=>A.trim().split(",").map(v=>v.trim()?Number(v):NaN)):[]:x[m]=y.type==="number"?y.valueAsNumber:y.value.trim()}return Ua(x),wi([h],8,2),h}function u(){for(let[x]of s)_t("c-"+x).removeAttribute("aria-invalid"),_t("error-c-"+x).textContent=""}let d;_t("compFields").addEventListener("input",x=>{d=x.target.id.slice(2),t(!0)}),_t("c-window").onchange=()=>t(!0);function f(x,h){_t(x).onclick=()=>{u();try{h(),_t("compMessage").textContent="Cambios registrados."}catch(m){_t("compMessage").textContent=m.message;let y=m.campos?.includes(d)?d:m.campos?.[0];_t("error-c-"+y)&&(_t("error-c-"+y).textContent=m.message,_t("c-"+y).setAttribute("aria-invalid","true"),_t("c-"+y).focus())}}}function p(x){let h=n();wi(x,h.values.margin,h.values.wall),e({...h,placements:x})}f("applyBoard",()=>{let x=[...n().placements];x[r]=c(),p(x)}),f("addBoard",()=>{let x=n().placements,h=a[+_t("catalogue").value],m=Math.max(0,...x.map(y=>y.x+(y.turn%180?y.component.d:y.component.w)))+5;r=x.length,p([...x,{component:structuredClone(h),x:m,y:0,turn:0}])}),f("removeBoard",()=>{let x=n().placements.filter((h,m)=>m!==r);if(!x.length)throw Error("A\xF1ade otra ficha antes de retirar la \xFAltima.");r=0,p(x)});function g(x){Ua(x);let h=Mx().filter(m=>m.name!==x.name);h.push(x),localStorage.setItem(Ax,JSON.stringify(h)),o(),_t("catalogue").value=a.length-1}return _t("newBoard").onclick=()=>{t(!0);let x={name:"",source:"Medici\xF3n con calibre",w:30,d:20,h:8,holes:"",port:0,portH:0,portY:10,portZ:0,keep:0,x:0,y:0,turn:0};for(let[h,m]of Object.entries(x))_t("c-"+h).value=m;_t("c-window").checked=!1,_t("c-name").focus(),_t("compMessage").textContent="Completa la ficha, gu\xE1rdala y pulsa A\xF1adir a la caja."},f("saveBoard",()=>g(c().component)),f("exportBoard",()=>Si(new Blob([JSON.stringify(c().component,null,2)],{type:"application/json"}),"componente.json")),_t("importBoard").onchange=async x=>{try{let h=x.target.files[0];if(!h)return;if(h.size>5e4)throw Error("Ficha demasiado grande.");g(JSON.parse(await h.text())),_t("compMessage").textContent="Ficha importada. Pulsa A\xF1adir a la caja."}catch(h){_t("compMessage").textContent=h.message}x.target.value=""},_t("placed").onchange=()=>{r=+_t("placed").value,l()},o(),()=>{let x=n();i.hidden=x.id!=="carcasa",!i.hidden&&(r=Math.min(r,x.placements.length-1),_t("placed").replaceChildren(...x.placements.map((h,m)=>new Option(m+1+". "+h.component.name,m))),_t("placed").value=r,l())}}function Tx(n){let e=n.values,t=wi(n.placements,e.margin,e.wall),i=Cp(t);for(let s of t.parts){if(s.holes.length||i.push(s.component.name+": ficha sin agujeros de montaje; define una sujeci\xF3n compatible."),s.component.port&&s.component.window!==!1){let r={0:s.x,90:s.y,180:t.W-s.x-s.w,270:t.D-s.y-s.d}[s.turn];i.push(s.component.name+": distancia del conector al exterior "+r.toFixed(1)+" mm. Comprueba alcance del enchufe y acceso a la ventana.")}if(s.component.port&&s.component.window===!1){let[r,a]=s.socket,o=s.component;({0:r-e.wall,90:a-e.wall,180:t.W-e.wall-r,270:t.D-e.wall-a})[s.turn]<o.keep&&i.push(o.name+": la pared invade la reserva interior del cable; aumenta el margen.")}if(e.closure==="Tornillos"){let r=Number(e.screw.slice(1)),a=Math.max((e.insert==="Inserto t\xE9rmico"?e.insertD:r*.82)/2+1.5,3),o=e.wall+a-.4;for(let l of[o,t.W-o])for(let c of[o,t.D-o])Math.hypot(l-Math.max(s.x,Math.min(l,s.x+s.w)),c-Math.max(s.y,Math.min(c,s.y+s.d)))<a&&i.push(s.component.name+": un poste de cierre invade la envolvente; aumenta el margen.")}}return i}import{PROJECT as Dn}from"./js/config.js";var Yn=(n,e,t)=>{let i=document.createElement(n);return e&&(i.textContent=e),t&&(i.className=t),i};function wx({host:n,getState:e,commit:t,field:i,marcar:s,avisar:r}){let a=null,o="",l=new Map,c=(h,m,y)=>{let A=Yn("button",h);return A.type="button",m&&A.setAttribute("aria-label",m),A.onclick=y,A},u=(h,m)=>i(h,{...m,label:(m.corto||m.label)+(typeof m.value=="number"&&m.step!==1&&!m.id.endsWith("_ang")?" (mm)":"")},e().values[m.id],(y,A)=>{m.id==="base"?y.values=pp(y.values,A):m.id.endsWith("_face")?y.values=gp(y.values,m.n,A):y.values[m.id]=A});function d(){s(a===null?[]:Mp(e().values,a))}function f(){let h=e();for(let[y,A]of l)Xt(h.values).includes(y)&&(A.textContent=Ar(h.values,y));let m=n.querySelector(".avisos-libre");m&&m.replaceChildren(...Ap(h.values,h.nozzle).map(y=>Yn("li",y)))}function p(h){n.querySelector(h)?.focus()}function g(h){let m=e();try{let{values:y,n:A}=_p(m.values,h,m.ultima_operacion),v=a;if(a=A,!t({...m,values:y,ultima_operacion:A})){a=v;return}r(kt(y,A)+": "+Ar(y,A)+". Ajusta sus cotas.");let M=n.querySelector('[data-operacion="'+A+'"]');M?.scrollIntoView({block:"nearest"}),M?.querySelector("input,select")?.focus({preventScroll:!0})}catch(y){r(y.message)}}function x(){let{values:h,...m}=e(),y=br(h),A=T=>Sr(h,T.id);Xt(h).includes(a)||(a=null),n.replaceChildren(),l.clear();let v=(T,C)=>{let L=Yn("fieldset","","grupo-libre");L.append(Yn("legend",T)),n.append(L);for(let z of y.filter(I=>C(I)&&A(I)))u(L,z);return L},M=T=>/^(inner|corner|top|bottom)R?$/.test(T.id);v("Base",T=>!T.n&&!/^op/.test(T.id)&&!M(T)),v("Bordes",M);let w=v("Operaciones",()=>!1),_=Yn("ol","","operaciones");for(let T of Xt(h)){let C=Yn("li"),L=Yn("div","","operacion"),z=Yn("div"),I=Yn("small",Ar(h,T));C.dataset.operacion=T,l.set(T,I),z.append(Yn("strong",kt(h,T)),I);let O=c(a===T?"Cerrar":"Editar",(a===T?"Cerrar ":"Editar ")+kt(h,T),()=>{a=a===T?null:T,x(),d(),p('[data-operacion="'+T+'"] button')});O.setAttribute("aria-expanded",String(a===T));let G=c("Quitar","Quitar "+kt(h,T),()=>{let N=kt(h,T);a===T&&(a=null);let q=e();t({...q,values:xp(q.values,T),ultima_operacion:Math.max(q.ultima_operacion||0,...Xt(q.values))})&&(r("Has quitado \xAB"+N+"\xBB. Puedes recuperar la operaci\xF3n con Deshacer."),p(".anadir-libre button"))});if(L.append(z,O,G),C.append(L),a===T)for(let N of y.filter(q=>q.n===T&&A(q)))u(C,N);_.append(C)}Xt(h).length?w.append(_):w.append(Yn("p","Todav\xEDa no hay operaciones. A\xF1ade la primera:"));let b=Yn("div","","anadir-libre");b.setAttribute("role","group"),b.setAttribute("aria-label","A\xF1adir operaci\xF3n");for(let T of Object.keys(sn.operaciones)){let C=c("+ "+el[T],"A\xF1adir "+el[T].toLowerCase(),()=>g(T));C.disabled=Xt(h).length>=sn.maxOperaciones,b.append(C)}let P=Yn("ul","","avisos-libre");P.setAttribute("aria-label","Avisos de fabricaci\xF3n"),w.append(b,P),f()}return{dibujar:x,actualizar:f,se\u00F1alar:d}}var Cx={type:"change"},Rf={type:"start"},Ix={type:"end"},Au=new ir,Rx=new An,lA=Math.cos(70*fr.DEG2RAD),Zt=new F,Fn=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cf=1e-6,Eu=class extends Mo{constructor(e,t=null){super(e,t),this.state=bt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Rs.ROTATE,TWO:Rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Tn,this._lastTargetPosition=new F,this._quat=new Tn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sa,this._sphericalDelta=new sa,this._scale=1,this._panOffset=new F,this._rotateStart=new pe,this._rotateEnd=new pe,this._rotateDelta=new pe,this._panStart=new pe,this._panEnd=new pe,this._panDelta=new pe,this._dollyStart=new pe,this._dollyEnd=new pe,this._dollyDelta=new pe,this._dollyDirection=new F,this._mouse=new pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uA.bind(this),this._onPointerDown=cA.bind(this),this._onPointerUp=hA.bind(this),this._onContextMenu=_A.bind(this),this._onMouseWheel=pA.bind(this),this._onKeyDown=mA.bind(this),this._onTouchStart=gA.bind(this),this._onTouchMove=xA.bind(this),this._onMouseDown=dA.bind(this),this._onMouseMove=fA.bind(this),this._interceptControlDown=yA.bind(this),this._interceptControlUp=vA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=bt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cx),this.update(),this.state=bt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Zt.copy(t).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Fn:i>Math.PI&&(i-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Zt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Au.origin.copy(this.object.position),Au.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Au.direction))<lA?this.object.lookAt(this.target):(Rx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Au.intersectPlane(Rx,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cf||this._lastTargetPosition.distanceToSquared(this.target)>Cf?(this.dispatchEvent(Cx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Fn/60*this.autoRotateSpeed*e:Fn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Zt.setFromMatrixColumn(t,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,t){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(t,1):(Zt.setFromMatrixColumn(t,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Zt.copy(s).sub(this.target);let r=Zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function cA(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function uA(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function hA(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ix),this.state=bt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function dA(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=bt.DOLLY;break;case Cs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=bt.ROTATE}break;case Cs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Rf)}function fA(n){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function pA(n){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(n.preventDefault(),this.dispatchEvent(Rf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ix))}function mA(n){this.enabled!==!1&&this._handleKeyDown(n)}function gA(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Rs.ROTATE:if(this.enableRotate===!1){this.state=bt.NONE;break}this._handleTouchStartRotate(n),this.state=bt.TOUCH_ROTATE;break;case Rs.PAN:if(this.enablePan===!1){this.state=bt.NONE;break}this._handleTouchStartPan(n),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case Rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=bt.TOUCH_DOLLY_PAN;break;case Rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Rf)}function xA(n){switch(this._trackPointer(n),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=bt.NONE}}function _A(n){this.enabled!==!1&&n.preventDefault()}function yA(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vA(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Px(n){let e=new si,t=new vs,i=new En(34,1,.1,4e3);t.background=new et(14938090),i.up.set(0,0,1),t.add(e);let s=new ar({color:3583129,roughness:.58,metalness:.15,side:Nn});t.add(new yo(16777215,6983557,2));let r=new So(16777215,3);r.position.set(-40,-100,180),t.add(r);let a,o,l,c,u=new ri,d=new F,f=new F;try{a=new hu({antialias:!0,preserveDrawingBuffer:!0}),a.setPixelRatio(Math.min(devicePixelRatio,2)),n.prepend(a.domElement),o=new Eu(i,a.domElement),o.addEventListener("change",p),new ResizeObserver(()=>{n.clientWidth&&(a.setSize(n.clientWidth,n.clientHeight),i.aspect=n.clientWidth/n.clientHeight,i.updateProjectionMatrix(),p())}).observe(n)}catch{n.append("Vista 3D no disponible. Puedes seguir editando y exportando.")}function p(){a?.render(t,i)}function g(w){w&&(t.remove(w),w.geometry?.dispose(),w.material?.dispose())}function x(w="Isom\xE9trica"){if(!o)return;let _={Alzado:[0,-1,0],Planta:[0,-1e-4,1],Perfil:[1,0,0],Isom\u00E9trica:[1,-1.45,1.1]}[w];i.position.copy(f).addScaledVector(new F(..._).normalize(),Math.max(d.x,d.y,d.z,16)*2.9),o.target.copy(f),o.update(),p()}function h(w,_){for(let L of e.children.slice())L.geometry.dispose(),e.remove(L);for(let L of w){let z=new Cn;z.setAttribute("position",new Ut(L.vertices,3)),z.setAttribute("normal",new Ut(L.normals,3)),z.setIndex(L.triangles);let I=new Ln(z,s);I.name=L.name,e.add(I)}e.position.set(0,0,0),e.rotation.set(0,0,_.rotation*Math.PI/180),e.updateMatrixWorld(!0),u.setFromObject(e,!0),u.getCenter(f);let[b,P]=_.bed;e.position.set(b/2-f.x,P/2-f.y,-u.min.z),e.updateMatrixWorld(!0),u.setFromObject(e,!0),u.getCenter(f),u.getSize(d),g(l);let T=[];for(let L=0;L<b;L+=10)T.push(L,0,-.12,L,P,-.12);for(let L=0;L<P;L+=10)T.push(0,L,-.12,b,L,-.12);T.push(b,0,-.12,b,P,-.12,0,P,-.12,b,P,-.12);let C=new Cn;return C.setAttribute("position",new Ut(T,3)),l=new Qr(C,new Ss({color:11519933})),t.add(l),g(c),c=null,x(),d.toArray()}function m(w,_){if(g(c),c=null,!e.children.length||!_){p();return}let b=f.clone(),P=f.clone();b.z=P.z=u.max.z+.5,w==="z"?(b.x=P.x=u.max.x+1,b.z=u.min.z,P.z=b.z+_):(b.x-=_/2,P.x+=_/2);let T=new Cn().setFromPoints([b,P]);c=new Kr(T,new Ss({color:11030016,depthTest:!1})),c.renderOrder=10,t.add(c),p()}let y;function A(w){if(g(y),y=null,w?.length){let _=w.flatMap(P=>P.flatMap((T,C)=>[...T,...P[(C+1)%P.length]])),b=new Cn;b.setAttribute("position",new Ut(_,3)),y=new Qr(b,new Ss({color:13650432,depthTest:!1})),y.renderOrder=11,y.position.copy(e.position),y.rotation.copy(e.rotation),t.add(y)}p()}let v=new si;t.add(v);function M(w){for(let P of v.children.slice())P.geometry.dispose(),P.material.dispose(),v.remove(P);let _=w.values;v.rotation.copy(e.rotation),v.position.copy(e.position);function b(P,T,C,L,z,I,O,G){let N=new As(L,z,I),q=new ar({color:O,transparent:!0,opacity:G}),H=new Ln(N,q);H.position.set(P+L/2,T+z/2,C+I/2),v.add(H)}if(w.id==="termica"){let{boardX:P,boardY:T,sensorX:C,sensorY:L,stand:z}=zi(_);b(P,T,_.wall+z,_.boardL,_.boardW,_.boardT,14194997,.9),b(P,T,_.wall+z+_.boardT,_.boardL,_.boardW,_.boardH-_.boardT,14855245,.25),b(C,L,_.wall,_.sensorW,_.sensorL,_.sensorH,5732783,.7)}if(w.id==="carcasa"){let P=wi(w.placements,_.margin,_.wall);for(let T of P.parts){let C=T.component,L=_.wall+_.stand;if(T.holes.length){let z=new ta;z.moveTo(T.x,T.y),z.lineTo(T.x+T.w,T.y),z.lineTo(T.x+T.w,T.y+T.d),z.lineTo(T.x,T.y+T.d),z.closePath();for(let[G,N]of T.holes){let q=Math.min(1.3,G-T.x,T.x+T.w-G,N-T.y,T.y+T.d-N);if(q>.1){let H=new sr;H.absarc(G,N,q,0,Math.PI*2,!0),z.holes.push(H)}}let I=Math.min(1.6,C.h),O=new Ln(new mo(z,{depth:I,bevelEnabled:!1}),new ar({color:14194997}));O.position.z=L,v.add(O),C.h>I&&b(T.x,T.y,L+I,T.w,T.d,C.h-I,16759890,.24)}else b(T.x,T.y,L,T.w,T.d,C.h,14194997,.65);if(C.port){let[z,I]=T.socket,O=C.port,G=Math.min(3,T.w,T.d),N={0:[z,I-O/2,G,O],90:[z-O/2,I,O,G],180:[z-G,I-O/2,G,O],270:[z-O/2,I-G,O,G]}[T.turn];b(N[0],N[1],L+C.portZ,N[2],N[3],C.portH,5859190,1)}if(C.port&&C.keep){let[z,I]=T.socket,O=C.keep,G=C.port,N={0:[z-O,I-G/2,O,G],90:[z-G/2,I-O,G,O],180:[z,I-G/2,O,G],270:[z-G/2,I,G,O]}[T.turn];b(N[0],N[1],L+C.portZ,N[2],N[3],C.portH,10314472,.35)}}}p()}return{group:e,update:h,outline:A,references:M,setCamera:x,highlight:m,explode(w){e.children.forEach((_,b)=>{_.position.z=w&&b?d.z*.8:0}),e.updateMatrixWorld(!0),p()},transparent(w){s.transparent=w,s.opacity=w?.42:1,p()},section(w){a&&(a.localClippingEnabled=!0,s.clippingPlanes=w<1?[new An(new F(0,0,-1),u.min.z+d.z*w)]:[],p())}}}var j=n=>document.getElementById(n),Jt=n=>document.createElement(n),Ff={Taller:["Inicio","Dise\xF1o"],Fabricaci\u00F3n:["Fabricaci\xF3n"],Ingenier\u00EDa:["C\xE1lculos","Plano","Calidad"],"Aula y descargas":["Descargas","Ejercicios"],"Acerca de":["Acerca"]},Ux={},If=j("subsections"),Vo,zo="Inicio";function Bn(n){zo=n;for(let[e,t]of Object.entries(Ff)){let i=t.includes(n),s=j("nav-"+e);i?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current");for(let r of t)j(r.toLowerCase()).hidden=r!==n;if(i){Ux[e]=n,If.replaceChildren(),If.hidden=t.length===1;for(let r of t){let a=Jt("button");a.textContent=r,a.id="tab"+r,r===n&&a.setAttribute("aria-current","page"),a.onclick=()=>Bn(r),If.append(a)}}}n==="Plano"&&Fo(),Vo?.opened(n)}for(let[n,e]of Object.entries(Ff)){let t=Jt("button");t.id="nav-"+n,t.textContent=n,t.onclick=()=>Bn(Ux[n]||e[0]),document.querySelector("nav").append(t)}Bn("Inicio");document.title=Dn.name;j("brand").alt=Dn.name;document.querySelector("footer").textContent=Dn.author+" \xB7 v"+Dn.version+(al?" \xB7 Estad\xEDsticas an\xF3nimas":" \xB7 Estad\xEDsticas an\xF3nimas desactivadas");j("about").innerHTML='<h2>Proyecto personal</h2><p></p><p><a href="./licenses/licencia.html">Licencia completa CC BY-NC-ND 4.0</a> \xB7 <a href="./licenses/index.txt">Librer\xEDas y licencias</a></p><h2>Cotas3D 1.4.0</h2><p>Dise\xF1o m\xF3vil, exportaci\xF3n desde Dise\xF1o y creaci\xF3n de placas desde la IA. <a href="./intercambio/cierre-1.3.0.html">Gu\xEDa de la versi\xF3n registrada 1.3.0</a>. Edici\xF3n de placas desde la IA con simulaci\xF3n, medida del s\xF3lido, deshacer por pieza y guardado nativo. <a href="./docs/manual.html#crear">Ayuda del Taller</a> \xB7 <a href="./CHANGELOG.md">Historial completo</a></p><p>Registro Safe Creative pendiente. Las estad\xEDsticas est\xE1n desactivadas en esta entrega.</p>';j("about").querySelector("p").textContent=Dn.author+" \xB7 "+Dn.email;j("about").lastChild.textContent=(Dn.safeCreative?"Registro Safe Creative: "+Dn.safeCreative:"Registro Safe Creative pendiente.")+" "+(al?"Estad\xEDsticas an\xF3nimas con GoatCounter.":"Las estad\xEDsticas est\xE1n desactivadas.");var Iu=Jt("img");Iu.src="./icons/logo.svg";Iu.alt=Dn.name;Iu.width=170;j("about").prepend(Iu);var Fx=Jt("p");Fx.textContent="Versi\xF3n "+Dn.version+" \xB7 CC BY-NC-ND 4.0 \xB7 Proyecto personal e independiente. CAD con replicad y OpenCascade.js, visualizaci\xF3n con three.js, RA con model-viewer, archivos con fflate y QR con QRCode for JavaScript.";j("about").append(Fx);var _a=Dn.name+"-design";function Pu(n){return{placements:n.id==="carcasa"?[Tr()]:void 0,schema:1,id:n.id,values:Oa(n),plate:"X1 / P1",bed:[256,256,256],rotation:0,tolerance:.2,nozzle:.4,layer:.2,material:"PLA"}}var ae=Pu(Sn[0]);try{let n=localStorage.getItem(_a);n&&(ae=us(JSON.parse(n)))}catch{}var Df="Cotas3D-recarga",Lf;try{let n=JSON.parse(sessionStorage.getItem(Df));n&&(ae=us(n.design),Lf=n.page),sessionStorage.removeItem(Df)}catch{}var cn=null,Ui=!1,xr=!1,Tu=null,Dx=null,Us=new Intl.NumberFormat("es-ES",{maximumFractionDigits:2}),Go=null,Fs=[],ya=[],jn=0,Mi=!1,is=null,Ho,xa=[],Nf=!1,wu,un=Px(j("viewport")),va=new Worker("./js/engine.js",{type:"module"});function $n(n){j("status").textContent=n}function Bs(){return hi(ae.id,ae.values)}function Fi(n,e=!0){try{us(n)}catch(t){return $n(t.message),!1}return Fs.push(structuredClone(ae)),Fs.length>40&&Fs.shift(),ya=[],ae=n,Nu(e),!0}function MA(n){let e=structuredClone(ae);n(e),Fi(e)}function Du(n){Lu("cotas"),Ru=null;let e=Oa(n),{pieza_id:t,cad:i,revision_cad:s,cotas_cad:r,ultima_operacion:a,...o}=ae;Fi({...o,placements:n.id==="carcasa"?[Tr()]:void 0,id:n.id,values:e,rotation:0,drawing:{...ae.drawing,index:0,scale:"auto"}}),Bn("Dise\xF1o"),window.scrollTo(0,0)}var AA=Ex(()=>ae,Fi,n=>{Ui=n,n?j("draftState").textContent="La ficha tiene cambios pendientes. Aplica los cambios para actualizar la pieza.":cn||(j("draftState").textContent=""),li()});for(let n of[hi("libre"),...[...Sn].sort((e,t)=>e.level-t.level)]){let e=Jt("button");e.className="card",e.dataset.nivel=String(n.level);let t=Jt("img");t.src="./icons/"+n.id+(["viga","puente","libre"].includes(n.id)?".svg":".png"),t.alt="";let i=Jt("strong"),s=Jt("span");i.textContent=n.name,s.textContent=n.id==="libre"?"Elige una base y a\xF1ade taladros, huecos, rejillas y bordes.":"Nivel "+n.level+" \xB7 "+n.goal,e.append(t,i,s),e.onclick=()=>Du(n),j("cards").append(e)}var Ru=null;function Lu(n){j("dise\xF1o").dataset.panel=n,j("verCotas").setAttribute("aria-pressed",String(n==="cotas")),j("verVista").setAttribute("aria-pressed",String(n==="vista"))}j("panelCotas").addEventListener("focusin",n=>{n.target.matches("input,select")&&(Ru=n.target)});j("verCotas").onclick=()=>{Lu("cotas"),Ru?.isConnected&&Ru.focus()};j("verVista").onclick=()=>{Lu("vista"),j("panelVista").scrollIntoView({block:"start"})};j("nivel").onchange=()=>{for(let n of j("cards").children)n.hidden=!!j("nivel").value&&n.dataset.nivel!==j("nivel").value};function Bx(){Bn("Dise\xF1o"),j("destinos").open=!1,j("conexionCad").open=!0,j("codigoFreeCAD").focus()}j("conexionCabecera").onclick=Bx;j("elegir").onclick=()=>{Bn("Inicio"),j("nivel").focus()};j("dimensionar").onclick=()=>{Lu("cotas"),(j("panelCotas").querySelector("[aria-invalid=true]")||j("fields").querySelector("input,select"))?.focus()};j("comprobar").onclick=()=>{Bn("C\xE1lculos"),j("nav-Ingenier\xEDa").focus()};j("irFabricacion").onclick=()=>{j("destinos").open=!1,Bn("Fabricaci\xF3n"),j("nav-Fabricaci\xF3n").focus()};j("irFreeCAD").onclick=Bx;j("irExportar").onclick=()=>{j("destinos").open=!1;let n=j("exports");(n.querySelector("button:not(:disabled)")||n.querySelector("summary")).focus()};j("example").onclick=()=>Du(Sn[3]);j("gauge").onclick=()=>Du(Sn.at(-1));for(let n=1;n<=10;n++)j("gap").add(new Option((n*.05).toFixed(2),(n*.05).toFixed(2)));j("bridge").onclick=()=>Du(Sn.find(n=>n.id==="puente"));j("applyGap").onclick=()=>{try{jg(+j("gap").value)}catch(n){$n(n.message);return}MA(n=>n.tolerance=+j("gap").value),$n("Holgura guardada en los ajustes del dise\xF1o.")};function Cu(n,e,t,i,s){cn||(cn=structuredClone(ae)),i(cn,t);for(let o of document.querySelectorAll(".field .field-error"))o.textContent="";for(let o of document.querySelectorAll(".field [aria-invalid]"))o.removeAttribute("aria-invalid");try{if(typeof e.min=="number"&&(!Number.isFinite(t)||t<e.min||t>e.max))throw Error(e.label+". Valor introducido: "+(n.value||"vac\xEDo")+". Intervalo permitido: "+Us.format(e.min)+" a "+Us.format(e.max)+"."+(e.motivo?" "+e.motivo:""));us(cn)}catch(o){let l=(o.campos?.includes(e.id)?e.id:o.campos?.find(c=>j("f-"+c)))||e.id;j("f-"+l)?.setAttribute("aria-invalid","true"),j("error-"+l)&&(j("error-"+l).textContent=o.message),j("draftState").textContent="Corrige la entrada. El visor conserva el \xFAltimo dise\xF1o v\xE1lido.",li();return}if(j("draftState").textContent=s?"":"Confirma la cota con Intro o al salir del campo.",li(),!s)return;if(JSON.stringify(cn)===JSON.stringify(ae)){cn=null,li();return}let r=cn,a=["pcb","window","closure","insert","key","gland","fasten","vent","grille"].some(o=>ae.values[o]!==r.values[o])||ae.plate!==r.plate||ae.id==="libre"&&$u(ae.values)!==$u(r.values)||ae.id==="termica"&&Lx(ae)!==Lx(r);Fi(r,a)}function ko(n,e,t,i){let s=Jt("div");s.className="field";let r=Jt("label"),a=Jt(e.choices?"select":"input");if(a.id="f-"+e.id,r.htmlFor=a.id,r.textContent=e.label,e.choices)for(let u of e.choices)a.add(new Option(u,u));else if(typeof t=="number"){a.type="number";for(let u of["min","max","step"])a[u]=e[u]}else a.type="text";a.value=t;let o=()=>a.type==="number"?a.valueAsNumber:a.value,l=Jt("small");l.id="error-"+e.id,l.className="field-error",l.setAttribute("aria-live","polite"),a.setAttribute("aria-describedby",l.id),s.append(r,a);let c;if(a.type==="number"){c=Jt("input"),c.type="range",c.setAttribute("aria-label",e.label),c.setAttribute("aria-describedby",l.id);for(let d of["min","max","step"])c[d]=e[d];c.value=t;let u=d=>{a.value=c.value,Cu(a,e,a.valueAsNumber,i,d)};c.oninput=()=>u(!1),c.onchange=()=>u(!0),s.append(c)}if(a.oninput=()=>{c&&Number.isFinite(o())&&(c.value=o()),Cu(a,e,o(),i,!1)},a.onchange=()=>Cu(a,e,o(),i,!0),a.onkeydown=u=>{u.key==="Enter"&&cn&&(u.preventDefault(),Cu(a,e,o(),i,!0))},e.help){let u=Jt("small");u.id="hint-"+e.id,u.textContent=e.help,s.append(u),a.setAttribute("aria-describedby",u.id+" "+l.id)}s.append(l),["height","outer","bore","flat"].includes(e.id)&&(s.onfocusin=()=>un.highlight(e.id==="height"?"z":"x",Number(a.value))),n.append(s)}var Bf=wx({host:j("fields"),getState:()=>ae,commit:Fi,field:ko,marcar:un.outline,avisar:$n}),Lx=n=>{let{H0:e,stand:t}=zi(n.values);return JSON.stringify([e,t,n.values.hold,Fu(n.values,n.material)])};function EA(n,e){let{H0:t,stand:i}=zi(ae.values),s=Math.ceil(t*10-1e-6)/10,r=Math.max(s,ae.values.boxH),a="Esta placa necesita "+Us.format(s)+" mm. Si pones m\xE1s, los apoyos, las pesta\xF1as y la ventana USB suben en proporci\xF3n."+(r>s?" Ahora los apoyos miden "+Us.format(Math.round(i*100)/100)+" mm.":"");ko(n,{...e,min:s,label:e.label+" (mm)",help:a},r,(o,l)=>o.values.boxH=l<=s?e.min:l)}function Nx(n){let e=Jt("p");e.className="paso-aire",e.id="pasoAire",n.append(e),zx()}function zx(){let n=j("pasoAire");if(!n)return;let{tapa:e,paredes:t}=np(ae.id,ae.id==="carcasa"?{...ae.values,width:wi(ae.placements,ae.values.margin,ae.values.wall).D}:ae.values);n.hidden=!e;let i=s=>Us.format(Math.round(s))+" mm\xB2";n.textContent="Paso de aire: "+i(e)+" en la tapa"+(t===void 0?".":" y "+i(t)+" en las paredes.")}var Pf=new Set(["boardL"]);function TA(){AA();let n=Bs();j("guide5").hidden=n.level!==2&&n.level!==3,j("guide6").hidden=n.level!==4,j("pieceName").textContent=n.name,j("goal").textContent=n.goal,j("fields").replaceChildren(),j("settings").replaceChildren();let e=j("fields");n.id==="libre"?Bf.dibujar():un.outline();let t={boardL:"Alojamiento del ESP32",sensorL:"Alojamiento del sensor",wall:"Paredes y c\xE1mara de aire",usbW:"Conectores y cableado",grille:"Ventilaci\xF3n",fasten:"Cierre y montaje"};for(let s of n.id==="libre"?[]:n.params.filter(r=>!(r.id==="glandD"&&ae.values.gland!=="Pasacables"||["boardT","tabW","tabT","tabHook"].includes(r.id)&&ae.values.hold!=="Pesta\xF1as"||r.id==="opening"&&ae.values.grille==="Texto"||r.id==="ventA"&&(ae.values.grille??ae.values.vent)!=="Ranuras"||["vent_text","ventSize"].includes(r.id)&&(ae.values.grille??ae.values.vent)!=="Texto"||["pilotD","pilotL"].includes(r.id)&&ae.values.fasten!=="M3 con insertos"||["screw","insert"].includes(r.id)&&ae.values.closure!=="Tornillos"||["insertD","insertL"].includes(r.id)&&(ae.values.closure!=="Tornillos"||ae.values.insert!=="Inserto t\xE9rmico")||n.id==="caja"&&["pitchX","pitchY","pilot","stand"].includes(r.id)&&ae.values.pcb!=="Cuatro postes"||r.id==="windowH"&&!ae.values.window||r.id==="keyW"&&ae.values.key!=="Chavetero"||r.id==="keyD"&&ae.values.key==="Circular"))){if(s.id==="boxH"){EA(e,s);continue}if(n.id==="termica"&&t[s.id]){let a=Jt("details"),o=Jt("summary");o.textContent=t[s.id],a.append(o),a.open=Pf.has(s.id),a.ontoggle=()=>{a.isConnected&&(a.open?Pf.add(s.id):Pf.delete(s.id))},j("fields").append(a),e=a}s.id==="mount"&&["caja","carcasa"].includes(n.id)&&Nx(e),ko(e,{...s,label:s.label+(Dp(s)==="mm"&&!s.label.includes("(mm)")?" (mm)":"")},ae.values[s.id],(a,o)=>a.values[s.id]=o);let r=s.id==="tabHook"&&Fu(ae.values,ae.material);if(s.id==="wallA"&&Nx(e),r){let a=Jt("p");a.className="aviso-cota",a.id="avisoPestana",a.textContent=r,e.append(a)}}let i=[{id:"plate",label:"Impresora",choices:[...Object.keys(wr),"Personalizada"]},{id:"rotation",label:"Giro en placa (\xB0)",min:0,max:360,step:5},{id:"tolerance",label:"Holgura diametral global (mm)",min:0,max:1,step:.05},{id:"material",label:"Material",choices:["PLA","PETG","ABS/ASA","TPU"]},{id:"layer",label:"Altura de capa (mm)",min:.05,max:.6,step:.01},{id:"nozzle",label:"Boquilla (mm)",choices:[.2,.4,.6,.8]}];for(let s of i)ko(j("settings"),s,ae[s.id],(r,a)=>{r[s.id]=s.id==="nozzle"?Number(a):a,s.id==="plate"&&wr[a]&&(r.bed=[...wr[a]])});ae.plate==="Personalizada"&&["Ancho X","Fondo Y","Altura Z"].forEach((s,r)=>ko(j("settings"),{id:"bed"+r,label:s+" (mm)",min:10,max:1e3,step:1},ae.bed[r],(a,o)=>a.bed[r]=o)),j("undo").disabled=!Fs.length,j("redo").disabled=!ya.length}var zf;function li(){zf?.(ae.pieza_id);let n=!!cn||Ui||!Mi;j("piezaCompartida").textContent=ae.pieza_id?"Pieza compartida \xB7 "+ae.pieza_id:"",j("recuperarCAD").hidden=!ae.pieza_id,j("recuperarCAD").disabled=n||xr;for(let e of["makeShare","ficha","ar","enviarFreeCAD"])j(e).disabled=n;j("enviarFreeCAD").disabled=n||j("enviarFreeCAD").dataset.enviando==="si",j("compatibilidadCad").textContent="El banco indica si puede recibir esta pieza con sus cotas. Si requiere STEP, podr\xE1s cancelar antes del env\xEDo.";for(let e of j("exports").querySelectorAll("[data-format]"))e.disabled=n||xr||["3MF","ZIP"].includes(e.dataset.format)&&!Nf}function wA(n){let e=n.map(s=>Math.round(s*100)/100);j("envelope").textContent=e.map(s=>Us.format(s)).join(" \xD7 ")+" mm";let t=["Largo","Ancho","Alto"],i=[];Dx===ae.id&&Tu&&e.forEach((s,r)=>{s!==Tu[r]&&i.push(t[r]+" "+Us.format(Tu[r])+" \u2192 "+Us.format(s)+" mm")}),j("delta").textContent=i.join(" \xB7 "),Tu=e,Dx=ae.id}function Nu(n=!0){if(cn=null,n&&(Ui=!1),j("draftState").textContent=Ui?"La ficha tiene cambios pendientes.":"",j("shareBox").hidden=!0,j("shareURL").value="",j("shareStatus").textContent=j("reportStatus").textContent="",j("phase5notes").textContent="",$g(),xf(),yx(),jn++,Mi=!1,Vo?.changed(),li(),n){let e=/^f-/.test(document.activeElement?.id)&&document.activeElement.id;TA(),e&&j(e)?.focus({preventScroll:!0})}else ae.id==="libre"&&Bf.actualizar(),zx(),j("undo").disabled=!Fs.length,j("redo").disabled=!ya.length;j("envelope").textContent="Calculando\u2026",j("delta").textContent="",j("fit").textContent="Calculando\u2026",$n("Preparando el s\xF3lido con OpenCascade\u2026"),va.postMessage({type:"build",rev:jn,id:ae.id,values:ae.values,placements:ae.placements});try{localStorage.setItem(_a,JSON.stringify(ae))}catch{}}va.onmessage=({data:n})=>{if(n.type==="archiveSheets"){let e=Go;if(Go=null,!e)return;try{if(n.error||n.rev!==jn)throw Error(n.error||"El dise\xF1o ha cambiado. Repite la descarga.");e.resolve(e.convert(n.projects))}catch(t){e.reject(t)}return}if(n.type==="drawing"){ix(n);return}if(n.type==="step"&&is){is.resolve(n.blob),is=null;return}if(n.type==="error"&&is&&(is.reject(Error(n.message)),is=null),n.rev===jn){if(n.type==="error"){Mi=!1,j("envelope").textContent="Geometr\xEDa pendiente",j("draftState").textContent=n.message,li(),$n(n.message);return}if(n.type==="mesh"){xa=n.meshes;let e=un.update(xa,ae);ae.id==="libre"&&Bf.se\u00F1alar(),j("explodeLabel").hidden=xa.length<2,j("explode").checked=!1,j("section").value=100,un.section(1),Nf=e.every((t,i)=>t<=ae.bed[i]+.001),j("fit").textContent=Nf?"La envolvente cabe en el volumen nominal. Comprueba las zonas excluidas en Bambu Studio.":"La pieza supera el volumen de la impresora. Cambia las cotas o la placa.",wA(n.medida&&ae.rotation%90===0?ae.rotation%180?[n.medida[1],n.medida[0],n.medida[2]]:n.medida:e),Zg(ae,xa,()=>{try{localStorage.setItem(_a,JSON.stringify(ae))}catch{}}),nx(ae,jn,xa.map(t=>t.name),t=>va.postMessage({type:"drawing",rev:jn,index:t}),()=>{try{localStorage.setItem(_a,JSON.stringify(ae))}catch{}}),vx(ae,xa,n.volume,()=>{try{localStorage.setItem(_a,JSON.stringify(ae))}catch{}}),un.references(ae),j("phase5notes").textContent=ae.id==="termica"?"El bloque \xE1mbar representa el DevKit y el azul el sensor. Mide tu ejemplar antes de imprimir. Las tapas est\xE1n dispuestas para impresi\xF3n.":ae.id==="garita"?"Imprime los platos con la cara plana en la cama. Para el montaje, invi\xE9rtelos y orienta sus aleros hacia abajo.":ae.id==="carril"?"Engancha el clip en un tramo de carril suelto y verifica la retenci\xF3n en banco.":ae.id==="carcasa"?Tx(ae).join(" "):ae.id==="engranaje"?Rp(ae.values):"",Mi=!0,Vo?.changed(),li(),$n("S\xF3lido listo \xB7 "+Bs().name)}}};va.onerror=()=>{Mi=!1,li(),$n("No se ha podido iniciar el n\xFAcleo CAD. Comprueba que los archivos JS y WASM est\xE1n publicados y recarga.")};j("undo").onclick=()=>{Fs.length&&(ya.push(ae),ae=Fs.pop(),Nu())};j("redo").onclick=()=>{ya.length&&(Fs.push(ae),ae=ya.pop(),Nu())};j("reset").onclick=()=>Fi(Pu(Bs()));for(let n of["Isom\xE9trica","Alzado","Planta","Perfil"]){let e=Jt("button");e.textContent=n,e.onclick=()=>un.setCamera(n),j("views").append(e)}j("explode").onchange=n=>un.explode(n.target.checked);j("section").oninput=n=>un.section(+n.target.value/100);j("transparent").onchange=n=>un.transparent(n.target.checked);j("import").onchange=async n=>{try{let e=n.target.files[0];if(!e)return;if(e.size>1e5)throw Error("El archivo de dise\xF1o supera 100 kB.");Fi(Lp(await e.text())),Bn("Dise\xF1o")}catch(e){$n(e.message)}n.target.value=""};function kx(n=_f){if(Go)throw Error("Hay una descarga en curso.");return new Promise((e,t)=>{Go={resolve:e,reject:t,convert:n},va.postMessage({type:"archiveSheets",rev:jn})})}function Of(){if(is)throw Error("Ya hay una exportaci\xF3n STEP en curso.");return new Promise((n,e)=>{is={resolve:n,reject:e},va.postMessage({type:"step",rev:jn})})}for(let n of j("exports").querySelectorAll("[data-format]")){let e=n.dataset.format;n.onclick=async()=>{if(!(cn||Ui||!Mi||xr)){xr=!0,li();try{un.explode(!1),j("explode").checked=!1;let t=ae.id,i=jn,s=new Blob([Ku(ae)],{type:"application/json"}),r;if(e==="JSON")r=s;else if(e==="STL")r=of(un.group);else if(e==="3MF")r=lf(un.group);else if(e==="STEP")r=await Of();else{let a={[t+".json"]:s,[t+".stl"]:of(un.group),[t+".3mf"]:lf(un.group),[t+".step"]:await Of()};if(jn!==i)throw Error("El dise\xF1o ha cambiado. Repite la descarga.");let o=hf(ae,Bs());Object.assign(a,await kx(l=>({..._f(l),"ficha-tecnica.pdf":df(o,yf(l))}))),r=await Bg(a)}i===jn&&!cn&&!Ui?Si(r,t+"."+e.toLowerCase()):$n("El dise\xF1o ha cambiado. Repite la descarga.")}catch(t){$n(t.message)}finally{xr=!1,li()}}}}j("ar").onclick=async()=>{try{await import(new URL("./vendor/model-viewer.min.js",document.baseURI).href);let n=document.querySelector("model-viewer"),e=Bs().level===1&&!["viga","puente","libre"].includes(ae.id)&&JSON.stringify(ae.values)===JSON.stringify(Oa(Bs()))&&ae.rotation===0;un.explode(!1),j("explode").checked=!1;let t=await Fg(un.group);wu&&URL.revokeObjectURL(wu),wu=URL.createObjectURL(t),n.setAttribute("ar-modes",e?"webxr scene-viewer quick-look":"webxr quick-look"),n.src=e?"./models/"+ae.id+".glb":wu,j("arDialog").showModal(),j("arStatus").textContent="Comprobando compatibilidad\u2026",n.addEventListener("load",()=>{j("arStatus").textContent=n.canActivateAR?"Pulsa el bot\xF3n de RA del visor.":"Este dispositivo o navegador solo admite la vista 3D."},{once:!0})}catch(n){$n("No se ha podido abrir la realidad aumentada. "+n.message)}};j("close").onclick=()=>j("arDialog").close();var Uf;try{Uf=localStorage.getItem(Dn.name+"-theme")}catch{}document.body.classList.toggle("dark",Uf?Uf==="dark":matchMedia("(prefers-color-scheme:dark)").matches);j("theme").onclick=()=>{let n=document.body.classList.toggle("dark");try{localStorage.setItem(Dn.name+"-theme",n?"dark":"light")}catch{}};function kf(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone}function Wo(){j("install").hidden=!Ho||kf()}window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Ho=n,Wo()});window.addEventListener("appinstalled",()=>{Ho=null,Wo()});matchMedia("(display-mode: standalone)").addEventListener("change",Wo);j("install").onclick=async()=>{let n=Ho;if(!(!n||kf())){Ho=null,Wo();try{await n.prompt()}catch{j("installHelp").textContent="La instalaci\xF3n no est\xE1 disponible en este momento."}}};j("ficha").onclick=async()=>{if(!Mi)return;let n=jn;try{j("reportStatus").textContent="Preparando los planos y la ficha\u2026";let e=hf(ae,Bs()),t=await kx(yf);if(n!==jn)throw Error("Ha cambiado el dise\xF1o. Repite la descarga.");Si(df(e,t),ae.id+"-ficha.pdf"),j("reportStatus").textContent="Ficha generada."}catch(e){j("reportStatus").textContent=e.message}};j("makeShare").onclick=()=>{try{let n=rm(ae,document.baseURI);j("shareURL").value=n,j("shareBox").hidden=!1,j("shareQR").hidden=!1;try{lm(j("shareQR"),n),j("shareStatus").textContent="Escanea el c\xF3digo o copia el enlace."}catch{j("shareQR").hidden=!0,j("shareStatus").textContent="El dise\xF1o supera la capacidad del QR. Puedes copiar el enlace."}}catch(n){j("shareBox").hidden=!0,j("shareStatus").textContent=n.message}};j("copyShare").onclick=async()=>{let n=j("shareURL");try{await navigator.clipboard.writeText(n.value),j("shareStatus").textContent="Enlace copiado."}catch{n.focus(),n.select(),j("shareStatus").textContent="Enlace seleccionado. Usa Copiar en el men\xFA del dispositivo."}};document.addEventListener("click",n=>{let e=n.target.closest?.("a[download]");e&&!e.href.startsWith("blob:")&&Ys("descarga-"+(e.pathname.split(".").pop()||"archivo"))});Ys("/");kf()&&Ys("apertura-instalada");window.addEventListener("appinstalled",()=>Ys("instalacion"));Vo=Sx({getState:()=>ae,isValid:()=>Mi&&!cn&&!Ui,navigate:Bn,key:Dn.name,openAR:()=>j("ar").click(),start:(n,e)=>{let t=Pu(n);e&&(t.placements=[{component:structuredClone(qs.find(i=>i.id===e)),x:0,y:0,turn:0}]),Fi(t),Bn("Dise\xF1o"),window.scrollTo(0,0)}});function Gx(){if(location.hash==="#aula-descargas")return Bn("Descargas"),history.replaceState(null,"",location.pathname+location.search),!0;try{let n=om(location.hash,Pu,us);return n?(Fi(n),Bn("Dise\xF1o"),history.replaceState(null,"",location.pathname+location.search),!0):!1}catch{return $n("Enlace de dise\xF1o no v\xE1lido. Puedes cargar un dise\xF1o JSON."),!1}}Wo();Nu();!Gx()&&Object.values(Ff).flat().includes(Lf)&&Bn(Lf);window.addEventListener("hashchange",Gx);j("moreExports").addEventListener("keydown",n=>{n.key==="Escape"&&(j("moreExports").open=!1,j("moreExports").querySelector("summary").focus())});document.addEventListener("pointerdown",n=>{j("moreExports").contains(n.target)||(j("moreExports").open=!1)});bA(Dn.version,()=>{if(document.activeElement?.matches("input,textarea,select,[contenteditable=true]")||cn||Ui||xr||Go||is||Vo.active||!Mi||j("arDialog").open||zo==="Calidad"||zo==="C\xE1lculos"||zo==="Plano"||j("resultadoFreeCAD").textContent==="Esperando a FreeCAD\u2026")return!1;try{return sessionStorage.setItem(Df,JSON.stringify({design:ae,page:zo})),!0}catch{return!1}});var CA=SA(()=>{if(!Mi||cn||Ui)throw Error("Espera a que el s\xF3lido sea v\xE1lido.");return Ku(ae)},li,{step:Of,actual(){return ae},identificar(){return ae.pieza_id||(ae.pieza_id=crypto.randomUUID(),ae.cad="freecad",Ox()),ae.pieza_id},aceptar(n,e,t,i){if(ae.pieza_id!==n||cn||Ui||xr||!Mi)return!1;let s=(c,u)=>c&&u&&[...new Set([...Object.keys(c),...Object.keys(u)])].every(d=>!Object.hasOwn(ae.values,d)&&ae.id!=="libre"||c[d]===u[d]);if(!s(ae.values,t))return!1;let r=e.parametros,a=e.valores_taller??{cols:r.columnas,rows:r.filas,pitch:r.paso_mm,bore:r.taladro_mm,sink:r.avellanado_mm,height:r.altura_mm},o=ae.id==="libre"?a:il(Bs(),a);if(!s(ae.values,o)&&!i&&!s(ae.values,ae.cotas_cad))return!1;let l={...ae,values:o,revision_cad:e.revision,cotas_cad:{...o}};return s(ae.values,o)?(ae=l,Ox(),!0):Fi(l)}});zf=CA.avisar;zf(ae.pieza_id);function Ox(){try{localStorage.setItem(_a,JSON.stringify(ae))}catch{}li()}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
