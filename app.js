var l_=Object.create;var Bp=Object.defineProperty;var c_=Object.getOwnPropertyDescriptor;var u_=Object.getOwnPropertyNames;var h_=Object.getPrototypeOf,d_=Object.prototype.hasOwnProperty;var Fi=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var f_=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of u_(e))!d_.call(n,s)&&s!==t&&Bp(n,s,{get:()=>e[s],enumerable:!(i=c_(e,s))||i.enumerable});return n};var p_=(n,e,t)=>(t=n!=null?l_(h_(n)):{},f_(e||!n||!n.__esModule?Bp(t,"default",{value:n,enumerable:!0}):t,n));var Nh=Fi((xw,Vm)=>{Vm.exports={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8}});var qm=Fi((yw,Xm)=>{var h1=Nh();function Wm(n){this.mode=h1.MODE_8BIT_BYTE,this.data=n}Wm.prototype={getLength:function(){return this.data.length},write:function(n){for(var e=0;e<this.data.length;e++)n.put(this.data.charCodeAt(e),8)}};Xm.exports=Wm});var Oh=Fi((_w,Ym)=>{var Ai={glog:function(n){if(n<1)throw new Error("glog("+n+")");return Ai.LOG_TABLE[n]},gexp:function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return Ai.EXP_TABLE[n]},EXP_TABLE:new Array(256),LOG_TABLE:new Array(256)};for(Yt=0;Yt<8;Yt++)Ai.EXP_TABLE[Yt]=1<<Yt;var Yt;for(Yt=8;Yt<256;Yt++)Ai.EXP_TABLE[Yt]=Ai.EXP_TABLE[Yt-4]^Ai.EXP_TABLE[Yt-5]^Ai.EXP_TABLE[Yt-6]^Ai.EXP_TABLE[Yt-8];var Yt;for(Yt=0;Yt<255;Yt++)Ai.LOG_TABLE[Ai.EXP_TABLE[Yt]]=Yt;var Yt;Ym.exports=Ai});var Uh=Fi((vw,jm)=>{var or=Oh();function Ll(n,e){if(n.length===void 0)throw new Error(n.length+"/"+e);for(var t=0;t<n.length&&n[t]===0;)t++;this.num=new Array(n.length-t+e);for(var i=0;i<n.length-t;i++)this.num[i]=n[i+t]}Ll.prototype={get:function(n){return this.num[n]},getLength:function(){return this.num.length},multiply:function(n){for(var e=new Array(this.getLength()+n.getLength()-1),t=0;t<this.getLength();t++)for(var i=0;i<n.getLength();i++)e[t+i]^=or.gexp(or.glog(this.get(t))+or.glog(n.get(i)));return new Ll(e,0)},mod:function(n){if(this.getLength()-n.getLength()<0)return this;for(var e=or.glog(this.get(0))-or.glog(n.get(0)),t=new Array(this.getLength()),i=0;i<this.getLength();i++)t[i]=this.get(i);for(var s=0;s<n.getLength();s++)t[s]^=or.gexp(or.glog(n.get(s))+e);return new Ll(t,0).mod(n)}};jm.exports=Ll});var Zm=Fi((bw,$m)=>{$m.exports={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7}});var Qm=Fi((Mw,Km)=>{var di=Nh(),Jm=Uh(),d1=Oh(),Es=Zm(),dn={PATTERN_POSITION_TABLE:[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],G15:1335,G18:7973,G15_MASK:21522,getBCHTypeInfo:function(n){for(var e=n<<10;dn.getBCHDigit(e)-dn.getBCHDigit(dn.G15)>=0;)e^=dn.G15<<dn.getBCHDigit(e)-dn.getBCHDigit(dn.G15);return(n<<10|e)^dn.G15_MASK},getBCHTypeNumber:function(n){for(var e=n<<12;dn.getBCHDigit(e)-dn.getBCHDigit(dn.G18)>=0;)e^=dn.G18<<dn.getBCHDigit(e)-dn.getBCHDigit(dn.G18);return n<<12|e},getBCHDigit:function(n){for(var e=0;n!==0;)e++,n>>>=1;return e},getPatternPosition:function(n){return dn.PATTERN_POSITION_TABLE[n-1]},getMask:function(n,e,t){switch(n){case Es.PATTERN000:return(e+t)%2===0;case Es.PATTERN001:return e%2===0;case Es.PATTERN010:return t%3===0;case Es.PATTERN011:return(e+t)%3===0;case Es.PATTERN100:return(Math.floor(e/2)+Math.floor(t/3))%2===0;case Es.PATTERN101:return e*t%2+e*t%3===0;case Es.PATTERN110:return(e*t%2+e*t%3)%2===0;case Es.PATTERN111:return(e*t%3+(e+t)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}},getErrorCorrectPolynomial:function(n){for(var e=new Jm([1],0),t=0;t<n;t++)e=e.multiply(new Jm([1,d1.gexp(t)],0));return e},getLengthInBits:function(n,e){if(1<=e&&e<10)switch(n){case di.MODE_NUMBER:return 10;case di.MODE_ALPHA_NUM:return 9;case di.MODE_8BIT_BYTE:return 8;case di.MODE_KANJI:return 8;default:throw new Error("mode:"+n)}else if(e<27)switch(n){case di.MODE_NUMBER:return 12;case di.MODE_ALPHA_NUM:return 11;case di.MODE_8BIT_BYTE:return 16;case di.MODE_KANJI:return 10;default:throw new Error("mode:"+n)}else if(e<41)switch(n){case di.MODE_NUMBER:return 14;case di.MODE_ALPHA_NUM:return 13;case di.MODE_8BIT_BYTE:return 16;case di.MODE_KANJI:return 12;default:throw new Error("mode:"+n)}else throw new Error("type:"+e)},getLostPoint:function(n){var e=n.getModuleCount(),t=0,i=0,s=0;for(i=0;i<e;i++)for(s=0;s<e;s++){for(var r=0,a=n.isDark(i,s),o=-1;o<=1;o++)if(!(i+o<0||e<=i+o))for(var l=-1;l<=1;l++)s+l<0||e<=s+l||o===0&&l===0||a===n.isDark(i+o,s+l)&&r++;r>5&&(t+=3+r-5)}for(i=0;i<e-1;i++)for(s=0;s<e-1;s++){var c=0;n.isDark(i,s)&&c++,n.isDark(i+1,s)&&c++,n.isDark(i,s+1)&&c++,n.isDark(i+1,s+1)&&c++,(c===0||c===4)&&(t+=3)}for(i=0;i<e;i++)for(s=0;s<e-6;s++)n.isDark(i,s)&&!n.isDark(i,s+1)&&n.isDark(i,s+2)&&n.isDark(i,s+3)&&n.isDark(i,s+4)&&!n.isDark(i,s+5)&&n.isDark(i,s+6)&&(t+=40);for(s=0;s<e;s++)for(i=0;i<e-6;i++)n.isDark(i,s)&&!n.isDark(i+1,s)&&n.isDark(i+2,s)&&n.isDark(i+3,s)&&n.isDark(i+4,s)&&!n.isDark(i+5,s)&&n.isDark(i+6,s)&&(t+=40);var u=0;for(s=0;s<e;s++)for(i=0;i<e;i++)n.isDark(i,s)&&u++;var d=Math.abs(100*u/e/e-50)/5;return t+=d*10,t}};Km.exports=dn});var t0=Fi((Sw,e0)=>{e0.exports={L:1,M:0,Q:3,H:2}});var i0=Fi((Aw,n0)=>{var Nl=t0();function ki(n,e){this.totalCount=n,this.dataCount=e}ki.RS_BLOCK_TABLE=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]];ki.getRSBlocks=function(n,e){var t=ki.getRsBlockTable(n,e);if(t===void 0)throw new Error("bad rs block @ typeNumber:"+n+"/errorCorrectLevel:"+e);for(var i=t.length/3,s=[],r=0;r<i;r++)for(var a=t[r*3+0],o=t[r*3+1],l=t[r*3+2],c=0;c<a;c++)s.push(new ki(o,l));return s};ki.getRsBlockTable=function(n,e){switch(e){case Nl.L:return ki.RS_BLOCK_TABLE[(n-1)*4+0];case Nl.M:return ki.RS_BLOCK_TABLE[(n-1)*4+1];case Nl.Q:return ki.RS_BLOCK_TABLE[(n-1)*4+2];case Nl.H:return ki.RS_BLOCK_TABLE[(n-1)*4+3];default:return}};n0.exports=ki});var a0=Fi((Ew,r0)=>{function s0(){this.buffer=[],this.length=0}s0.prototype={get:function(n){var e=Math.floor(n/8);return(this.buffer[e]>>>7-n%8&1)==1},put:function(n,e){for(var t=0;t<e;t++)this.putBit((n>>>e-t-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(n){var e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),n&&(this.buffer[e]|=128>>>this.length%8),this.length++}};r0.exports=s0});var u0=Fi((Tw,c0)=>{var f1=qm(),Ts=Qm(),p1=Uh(),o0=i0(),l0=a0();function Gi(n,e){this.typeNumber=n,this.errorCorrectLevel=e,this.modules=null,this.moduleCount=0,this.dataCache=null,this.dataList=[]}Gi.prototype={addData:function(n){var e=new f1(n);this.dataList.push(e),this.dataCache=null},isDark:function(n,e){if(n<0||this.moduleCount<=n||e<0||this.moduleCount<=e)throw new Error(n+","+e);return this.modules[n][e]},getModuleCount:function(){return this.moduleCount},make:function(){if(this.typeNumber<1){var n=1;for(n=1;n<40;n++){for(var e=o0.getRSBlocks(n,this.errorCorrectLevel),t=new l0,i=0,s=0;s<e.length;s++)i+=e[s].dataCount;for(var r=0;r<this.dataList.length;r++){var a=this.dataList[r];t.put(a.mode,4),t.put(a.getLength(),Ts.getLengthInBits(a.mode,n)),a.write(t)}if(t.getLengthInBits()<=i*8)break}this.typeNumber=n}this.makeImpl(!1,this.getBestMaskPattern())},makeImpl:function(n,e){this.moduleCount=this.typeNumber*4+17,this.modules=new Array(this.moduleCount);for(var t=0;t<this.moduleCount;t++){this.modules[t]=new Array(this.moduleCount);for(var i=0;i<this.moduleCount;i++)this.modules[t][i]=null}this.setupPositionProbePattern(0,0),this.setupPositionProbePattern(this.moduleCount-7,0),this.setupPositionProbePattern(0,this.moduleCount-7),this.setupPositionAdjustPattern(),this.setupTimingPattern(),this.setupTypeInfo(n,e),this.typeNumber>=7&&this.setupTypeNumber(n),this.dataCache===null&&(this.dataCache=Gi.createData(this.typeNumber,this.errorCorrectLevel,this.dataList)),this.mapData(this.dataCache,e)},setupPositionProbePattern:function(n,e){for(var t=-1;t<=7;t++)if(!(n+t<=-1||this.moduleCount<=n+t))for(var i=-1;i<=7;i++)e+i<=-1||this.moduleCount<=e+i||(0<=t&&t<=6&&(i===0||i===6)||0<=i&&i<=6&&(t===0||t===6)||2<=t&&t<=4&&2<=i&&i<=4?this.modules[n+t][e+i]=!0:this.modules[n+t][e+i]=!1)},getBestMaskPattern:function(){for(var n=0,e=0,t=0;t<8;t++){this.makeImpl(!0,t);var i=Ts.getLostPoint(this);(t===0||n>i)&&(n=i,e=t)}return e},createMovieClip:function(n,e,t){var i=n.createEmptyMovieClip(e,t),s=1;this.make();for(var r=0;r<this.modules.length;r++)for(var a=r*s,o=0;o<this.modules[r].length;o++){var l=o*s,c=this.modules[r][o];c&&(i.beginFill(0,100),i.moveTo(l,a),i.lineTo(l+s,a),i.lineTo(l+s,a+s),i.lineTo(l,a+s),i.endFill())}return i},setupTimingPattern:function(){for(var n=8;n<this.moduleCount-8;n++)this.modules[n][6]===null&&(this.modules[n][6]=n%2===0);for(var e=8;e<this.moduleCount-8;e++)this.modules[6][e]===null&&(this.modules[6][e]=e%2===0)},setupPositionAdjustPattern:function(){for(var n=Ts.getPatternPosition(this.typeNumber),e=0;e<n.length;e++)for(var t=0;t<n.length;t++){var i=n[e],s=n[t];if(this.modules[i][s]===null)for(var r=-2;r<=2;r++)for(var a=-2;a<=2;a++)Math.abs(r)===2||Math.abs(a)===2||r===0&&a===0?this.modules[i+r][s+a]=!0:this.modules[i+r][s+a]=!1}},setupTypeNumber:function(n){for(var e=Ts.getBCHTypeNumber(this.typeNumber),t,i=0;i<18;i++)t=!n&&(e>>i&1)===1,this.modules[Math.floor(i/3)][i%3+this.moduleCount-8-3]=t;for(var s=0;s<18;s++)t=!n&&(e>>s&1)===1,this.modules[s%3+this.moduleCount-8-3][Math.floor(s/3)]=t},setupTypeInfo:function(n,e){for(var t=this.errorCorrectLevel<<3|e,i=Ts.getBCHTypeInfo(t),s,r=0;r<15;r++)s=!n&&(i>>r&1)===1,r<6?this.modules[r][8]=s:r<8?this.modules[r+1][8]=s:this.modules[this.moduleCount-15+r][8]=s;for(var a=0;a<15;a++)s=!n&&(i>>a&1)===1,a<8?this.modules[8][this.moduleCount-a-1]=s:a<9?this.modules[8][15-a-1+1]=s:this.modules[8][15-a-1]=s;this.modules[this.moduleCount-8][8]=!n},mapData:function(n,e){for(var t=-1,i=this.moduleCount-1,s=7,r=0,a=this.moduleCount-1;a>0;a-=2)for(a===6&&a--;;){for(var o=0;o<2;o++)if(this.modules[i][a-o]===null){var l=!1;r<n.length&&(l=(n[r]>>>s&1)===1);var c=Ts.getMask(e,i,a-o);c&&(l=!l),this.modules[i][a-o]=l,s--,s===-1&&(r++,s=7)}if(i+=t,i<0||this.moduleCount<=i){i-=t,t=-t;break}}}};Gi.PAD0=236;Gi.PAD1=17;Gi.createData=function(n,e,t){for(var i=o0.getRSBlocks(n,e),s=new l0,r=0;r<t.length;r++){var a=t[r];s.put(a.mode,4),s.put(a.getLength(),Ts.getLengthInBits(a.mode,n)),a.write(s)}for(var o=0,l=0;l<i.length;l++)o+=i[l].dataCount;if(s.getLengthInBits()>o*8)throw new Error("code length overflow. ("+s.getLengthInBits()+">"+o*8+")");for(s.getLengthInBits()+4<=o*8&&s.put(0,4);s.getLengthInBits()%8!==0;)s.putBit(!1);for(;!(s.getLengthInBits()>=o*8||(s.put(Gi.PAD0,8),s.getLengthInBits()>=o*8));)s.put(Gi.PAD1,8);return Gi.createBytes(s,i)};Gi.createBytes=function(n,e){for(var t=0,i=0,s=0,r=new Array(e.length),a=new Array(e.length),o=0;o<e.length;o++){var l=e[o].dataCount,c=e[o].totalCount-l;i=Math.max(i,l),s=Math.max(s,c),r[o]=new Array(l);for(var u=0;u<r[o].length;u++)r[o][u]=255&n.buffer[u+t];t+=l;var d=Ts.getErrorCorrectPolynomial(c),f=new p1(r[o],d.getLength()-1),p=f.mod(d);a[o]=new Array(d.getLength()-1);for(var m=0;m<a[o].length;m++){var x=m+p.getLength()-a[o].length;a[o][m]=x>=0?p.get(x):0}}for(var h=0,g=0;g<e.length;g++)h+=e[g].totalCount;for(var _=new Array(h),M=0,v=0;v<i;v++)for(var b=0;b<e.length;b++)v<r[b].length&&(_[M++]=r[b][v]);for(var w=0;w<s;w++)for(var y=0;y<e.length;y++)w<a[y].length&&(_[M++]=a[y][w]);return _};c0.exports=Gi});import{iniciarActualizacion as fT,iniciarConexion as pT}from"./js/taller-local.js";var m_=new Intl.NumberFormat("es-ES",{maximumFractionDigits:6,useGrouping:!1}),oe=n=>Number.isFinite(n)?m_.format(n):"sin valor";function je(n,e){let t=new Error(e);throw t.campos=n.split(" "),t}var ut=(n,e)=>({...n,antes:n.max,max:e}),Pt=1e3;var zp={0:[1303,135,-29,1167,1520],1:[1303,225,0,1114,1493],2:[1303,150,0,1098,1520],3:[1303,156,-29,1139,1520],4:[1303,100,0,1188,1493],5:[1303,158,-29,1124,1493],6:[1303,143,-29,1174,1520],7:[1303,168,0,1128,1493],8:[1303,139,-29,1163,1520],9:[1303,129,-29,1159,1520]," ":[651],"-":[739,100,479,639,643],".":[651,219,0,430,254],A:[1401,16,0,1384,1493],B:[1405,201,0,1260,1493],C:[1430,115,-29,1319,1520],D:[1577,201,0,1456,1493],E:[1294,201,0,1163,1493],F:[1178,201,0,1059,1493],G:[1587,115,-29,1419,1520],H:[1540,201,0,1339,1493],I:[604,201,0,403,1493],J:[604,-106,-410,403,1493],K:[1343,201,0,1386,1493],L:[1141,201,0,1130,1493],M:[1767,201,0,1567,1493],N:[1532,201,0,1331,1493],O:[1612,115,-29,1497,1520],P:[1235,201,0,1165,1493],Q:[1612,115,-264,1497,1520],R:[1423,201,0,1364,1493],S:[1300,135,-29,1186,1520],T:[1251,-6,0,1257,1493],U:[1499,178,-29,1321,1493],V:[1401,16,0,1384,1493],W:[2025,68,0,1958,1493],X:[1403,61,0,1339,1493],Y:[1251,-4,0,1255,1493],Z:[1403,92,0,1311,1493],a:[1255,123,-29,1069,1147],b:[1300,186,-29,1188,1556],c:[1126,113,-29,999,1147],d:[1300,113,-29,1114,1556],e:[1260,113,-29,1151,1147],f:[721,47,0,760,1556],g:[1300,113,-426,1114,1147],h:[1298,186,0,1124,1556],i:[569,193,0,377,1556],j:[569,-37,-426,377,1556],k:[1186,186,0,1180,1556],l:[569,193,0,377,1556],m:[1995,186,0,1821,1147],n:[1298,186,0,1124,1147],o:[1253,113,-29,1141,1147],p:[1300,186,-426,1188,1147],q:[1300,113,-426,1114,1147],r:[842,186,0,842,1147],s:[1067,111,-29,967,1147],t:[803,55,0,754,1438],u:[1298,174,-29,1112,1147],v:[1212,61,0,1151,1120],w:[1675,86,0,1589,1120],x:[1212,59,0,1145,1120],y:[1212,61,-426,1151,1120],z:[1075,88,0,987,1120],\u00C1:[1401,16,0,1384,1899],\u00C9:[1294,201,0,1163,1899],\u00CD:[604,162,0,543,1899],\u00D1:[1532,201,0,1331,1886],\u00D3:[1612,115,-29,1497,1899],\u00DA:[1499,178,-29,1321,1899],\u00DC:[1499,178,-29,1321,1870],\u00E1:[1255,123,-29,1069,1638],\u00E9:[1260,113,-29,1151,1638],\u00ED:[569,144,0,623,1638],\u00F1:[1298,186,0,1124,1591],\u00F3:[1253,113,-29,1141,1638],\u00FA:[1298,174,-29,1112,1638],\u00FC:[1298,174,-29,1112,1552]};function Dr(n,e){let t=0,i=1/0,s=1/0,r=-1/0,a=-1/0;for(let l of n){let[c,u,d,f,p]=zp[l]||[0];u!==void 0&&(i=Math.min(i,t+u),s=Math.min(s,d),r=Math.max(r,t+f),a=Math.max(a,p)),t+=c}if(i===1/0)return{w:0,l:0,cx:0,cy:0};let o=e/2048;return{w:(r-i)*o,l:(a-s)*o,cx:(i+r)/2*o,cy:(s+a)/2*o}}var g_={0:[612612.08,651.5,-69.96,1560.96],1:[476928],2:[565043.66],3:[580890.65],4:[518899.36,519,-40.96,1533.96],5:[604592.6],6:[613279.71,676,-69.96,1560.96],7:[440757],8:[669727.72,651.5,-69.96,1560.96],9:[611979.62,627,-69.96,1560.96]," ":[0],"-":[88396],".":[53594],A:[574815.91,700.5,-40.96,1533.96],B:[751562.82,712,-40.96,1533.96],C:[574210.24],D:[739112.42,823,-40.96,1533.96],E:[677796],F:[513746],G:[757369.9],H:[727952],I:[301586],J:[414058.35],K:[688893.5],L:[425176],M:[977835],N:[860252],O:[718007.49,806,-69.96,1560.96],P:[557586.63,677.5,-40.96,1533.96],Q:[780162.5,806,-304.96,1560.96],R:[692416.95,677.5,-40.96,1533.96],S:[647860.18],T:[483279],U:[675089.44],V:[596971],W:[10611835e-1],X:[618713],Y:[462700],Z:[682092],a:[476056.95,596,-69.96,1187.96],b:[598723.95,684,-69.96,1596.96],c:[383705.32],d:[596594.75,616.5,-69.96,1596.96],e:[475138.39,639,-69.96,1187.96],f:[394336.59],g:[637494.93,616.5,-466.96,1187.96],h:[571921.21],i:[248952],j:[347266.97],k:[552545],l:[286304],m:[771490.53],n:[491261.21],o:[473197.45,626.5,-69.96,1187.96],p:[596873.95,684,-466.96,1187.96],q:[594754.75,616.5,-466.96,1187.96],r:[287681.98],s:[453836.82],t:[383888.52],u:[490559.21],v:[421400],w:[732337],x:[456615.5],y:[512590.77],z:[446145],\u00C1:[619431.91,700.5,-40.96,1533.96],\u00C9:[722412],\u00CD:[346202],\u00D1:[953265.21],\u00D3:[762623.49,806,-69.96,1560.96],\u00DA:[719705.44],\u00DC:[757507.44],\u00E1:[542232.95,596,-69.96,1187.96],\u00E9:[541314.39,639,-69.96,1187.96],\u00ED:[272256],\u00F1:[602879.68],\u00F3:[539373.45,626.5,-69.96,1187.96],\u00FA:[556735.21],\u00FC:[572571.21]};function ka(n,e){let t=e/2048,i=[],s=0,r=0;for(let a of n){let[o,l,c,u]=g_[a]||[0];r+=o*t*t,l!==void 0&&i.push({x:(s+l)*t,y:(c+u)/2*t,w:e/10,l:(u-c)*t}),s+=zp[a]?.[0]??0}return{tiras:i,area:r}}var tr=8,li=45,Ga="En una pared, m\xE1s de "+li+"\xB0 desde la vertical dejar\xEDa el borde de arriba en el aire y el pl\xE1stico se descolgar\xEDa al imprimir.",Gp=n=>Math.abs(n.reduce((e,[t,i],s)=>{let[r,a]=n[(s+1)%n.length];return e+(t*a-r*i)/2},0)),Lr=n=>n.reduce((e,t)=>e+Gp(t),0);function Nr(n,e,t,i,s,r=1e-9){let a=s*Math.PI/180,o=Math.cos(a),l=Math.sin(a),c=t+i,u=Math.floor((n*Math.abs(o)+e*Math.abs(l)+i)/c+r),d=.5*Math.min(t,n,e)**2,f=[],p=(m,x,h)=>m.flatMap((g,_)=>{let M=m[(_+1)%m.length],v=h*(g[0]*o-g[1]*l-x),b=h*(M[0]*o-M[1]*l-x),w=v/(v-b);return[...v>=0?[g]:[],...v*b<0?[[g[0]+(M[0]-g[0])*w,g[1]+(M[1]-g[1])*w]]:[]]});for(let m=0;m<u;m++){let x=(m-(u-1)/2)*c,h=[[-n/2,-e/2],[n/2,-e/2],[n/2,e/2],[-n/2,e/2]];h=p(h,x-t/2,1),h=h.length?p(h,x+t/2,-1):h,h=h.filter((g,_)=>{let M=h[(_+1)%h.length];return Math.hypot(g[0]-M[0],g[1]-M[1])>1e-4}),h.length>2&&Gp(h)>=d&&f.push(h)}return f}function x_(n,e,t,i){let s=e.wall,r=e.gap;if(n==="termica"){let c=Math.max(e.boardW,e.sensorL)+18+2*s,u=e.fasten==="A presi\xF3n"?s+r+2.4:s+e.pilotD+3.8;return{w:e.sensorW+13,l:c-2*u}}if(e.closure!=="Tornillos")return{w:t-2*(s+r+2.2),l:i-2*(s+r+2.2)};let a=Number(e.screw.slice(1)),o=e.insert==="Inserto t\xE9rmico"?e.insertD:a*.82,l=Math.max(o/2+1.5,3);return{w:t-2*(s+1),l:i-2*(s+2*l+.6)}}function y_(n,e){let t=Dr(n,1);return t.w?Math.floor(Math.min(Math.max(e.w,e.l)/t.w,Math.min(e.w,e.l)/t.l)*10+1e-6)/10:0}function __(n,e,t,i){let s=y_(n,t);s<tr&&je(i,"\xAB"+n+"\xBB no cabe calado en la tapa: la letra m\xE1s peque\xF1a que se imprime bien es de "+tr+" mm. Usa menos letras o agranda la caja."),e>s+1e-9&&je(i,"\xAB"+n+"\xBB de "+oe(e)+" mm no cabe calado en la tapa. El tama\xF1o m\xE1ximo es "+oe(s)+" mm.")}var v_=n=>n.grille==="Texto"||n.vent==="Texto";function Ha(n,e,t,i){v_(e)&&__(e.vent_text,e.ventSize,x_(n,e,t,i),"vent_text ventSize")}function Hp(n,e){if(n==="termica"){let t=e.opening,i=e.sensorL-3,s=Math.max(1,Math.floor(e.sensorW/(t+2.4))),r=Math.max(1,Math.floor(i/(t+2.4)));return{tapa:e.grille==="Ranuras"?Lr(kp(n,e)):e.grille==="Texto"?ka(e.vent_text,e.ventSize).area:s*r*t*t*(e.grille==="Agujeros"?Math.PI/4:Math.sqrt(3)/2),paredes:Lr(Nr(14,5,2,2,e.wallA,0))+Lr(Nr(14,6,2,2,e.wallA,0))}}return{tapa:e.vent==="Texto"?ka(e.vent_text,e.ventSize).area:e.vent==="Ranuras"?Lr(kp(n,e,e.width)):0}}var kp=(n,e,t)=>n==="termica"?Nr(e.sensorW,e.sensorL-3,e.opening,2,e.ventA,e.ventA?1e-9:0):Nr(10,t*.3,2,2,e.ventA);var lt=(n,e,t,i,s,r,a=.1)=>({id:n,label:e,value:t,min:i,max:s,step:a,help:r}),Va=(n,e,t)=>({id:n,label:e,value:t[0],choices:t}),b_=lt("wall","Espesor de pared",2,1.6,3.2,"Tambi\xE9n define el espesor de las tapas."),Vp=lt("gap","Holgura por lado",.3,.1,.7,"Comprueba el ajuste con una probeta del mismo material.",.05),Wp=[{id:"termica",name:"Caja ESP32 + DHT22",level:4,goal:"Separar el sensor del calor del ESP32 y medir el efecto de una c\xE1mara de aire.",params:[{...ut(lt("boxH","Altura de la caja",24,24,100,"Se ajusta sola a la placa. Si pones m\xE1s, los apoyos, las pesta\xF1as y la ventana USB suben en proporci\xF3n."),Pt),nueva:!0},lt("boardL","Largo de la placa ESP32",52,40,65,"DevKit de 30 pines. Mide el cuerpo, sin el cable."),lt("boardW","Ancho de la placa ESP32",28,20,36,"Comprueba el apoyo en los bordes y el espacio para los pines."),lt("boardH","Altura sobre el apoyo de la placa",10,5,19,"Incluye el componente m\xE1s alto."),lt("stand","Altura de apoyo sobre el fondo",6,3,12,"Deja espacio bajo la placa para sus soldaduras."),{...Va("hold","Sujeci\xF3n de la placa",["Bridas","Pesta\xF1as"]),nueva:!0},{...lt("boardT","Grosor de la placa",1.6,.8,2.4,"Mide solo la placa, sin componentes."),nueva:!0},{...lt("tabW","Ancho de cada pesta\xF1a",4,3,8,"Hay dos, en las esquinas del extremo contrario al USB. No deben tocar el m\xF3dulo de la antena."),nueva:!0},{...lt("tabT","Grosor de la pesta\xF1a",1,.8,2,"M\xE1s grosor sujeta m\xE1s y cuesta m\xE1s doblarla."),nueva:!0},{...lt("tabHook","Cu\xE1nto pisa el gancho",.6,.3,1,"Lo que entra sobre el borde de la placa.",.05),nueva:!0},lt("sensorL","Largo del cuerpo del sensor",25.3,18,42,"Excluye los terminales. Mide tambi\xE9n el m\xF3dulo si lo usas."),lt("sensorW","Ancho del sensor",15.4,11,25,"El sensor descansa en una cuna abierta hacia el paso de cable."),lt("sensorH","Altura del sensor",7.8,5,16,"Mide sobre el plano de apoyo."),b_,Vp,lt("air","C\xE1mara de aire",3,1.5,8,"Distancia entre caras interiores de los dos tabiques."),lt("pass","Ancho del paso inferior de hilos",5,3,10,"Paso entre compartimentos. Mant\xE9n la secci\xF3n que requieren los hilos."),lt("usbW","Ancho de ventana USB-C",12,8,18,"Mide el cuerpo del enchufe que debe atravesar la pared."),lt("usbH","Alto de ventana USB-C",6,4,10,"Incluye la holgura de inserci\xF3n."),lt("usbZ","Centro USB sobre el apoyo",3,1,7,"Distancia vertical entre el asiento de la placa y el eje del conector."),lt("usbY","Descentrado lateral del USB",0,-4,4,"Cero centra el conector en el ancho de la placa."),Va("gland","Paso exterior adicional",["Cerrado","Pasacables"]),lt("glandD","Di\xE1metro de montaje del pasacables",8,5,12,"Usa la ficha de tu pasacables."),Va("grille","Rejilla del sensor",["Ranuras","Hex\xE1gonos","Agujeros","Texto"]),lt("opening","Abertura libre de rejilla",3,1.5,5,"Ancho de ranura, di\xE1metro o distancia entre caras del hex\xE1gono."),{...lt("ventA","\xC1ngulo de las ranuras de la tapa (\xB0)",0,-90,90,"La tapa se imprime tumbada y admite cualquier \xE1ngulo.",.5),nueva:!0},{id:"vent_text",label:"Texto calado",value:"AIRE",help:"De 1 a 12 letras o cifras. El aire pasa por ellas. En pantalla se ve al rev\xE9s porque la tapa se imprime boca abajo.",nueva:!0},{...lt("ventSize","Tama\xF1o del texto calado",10,8,100,"Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},{...lt("wallA","\xC1ngulo de las ranuras de las paredes (\xB0)",0,-li,li,"Desde la vertical. Con m\xE1s de "+li+"\xB0 el pl\xE1stico se descolgar\xEDa al imprimir.",.5),motivo:Ga,nueva:!0},Va("fasten","Cierre de la tapa superior",["M3 con insertos","A presi\xF3n"]),lt("pilotD","Taladro para inserto M3",4,3.5,5,"Adapta di\xE1metro y profundidad al inserto real."),lt("pilotL","Profundidad de alojamiento",6,4,10,"Incluye la reserva de profundidad indicada por el fabricante."),Va("mount","Fijaci\xF3n mural",["Orejetas","Sin orejetas"]),{id:"mark",label:"Texto grabado opcional",value:"",help:"Hasta 12 letras o cifras. Deja en blanco para omitirlo."}]},{id:"garita",name:"Garita de platos para DHT22",level:4,goal:"Estudiar c\xF3mo el sol, la ventilaci\xF3n y la separaci\xF3n entre platos afectan a la lectura.",params:[ut(lt("dia","Di\xE1metro exterior de los platos",72,64,100,"Incluye el alero. El techo cubre la c\xE1mara por arriba."),400),lt("count","Platos intermedios",4,2,7,"Se generan las piezas de la base al techo.",1),lt("spacing","Paso vertical entre platos",10,8,18,"Distancia entre planos hom\xF3logos consecutivos del conjunto montado."),lt("skirt","Desnivel del alero",5,3,8,"Una pendiente descendente protege la abertura lateral."),lt("thick","Espesor axial de cada plato",1.8,1.4,2.8,"Espesor medido en vertical."),lt("rod","Di\xE1metro de paso para tres varillas",3.5,3.2,4.2,"Paso libre para el montaje con tres varillas M3.")]},{id:"carril",name:"Soporte con clip para carril DIN",level:4,goal:"Ajustar la retenci\xF3n de un clip a las alas de un perfil TH 35 y ensayar su repetibilidad.",params:[lt("rail","Ancho real entre alas",35,34.5,35.5,"Mide el perfil TH 35 de la pr\xE1ctica."),lt("lip","Espesor real del ala",1,.7,1.6,"Mide la chapa en el borde de enganche."),Vp,lt("arm","Longitud libre hasta el asiento",9,7,14,"Longitud entre el dorso y la superficie de apoyo del ala."),lt("spring","Espesor de la patilla",1.8,1.2,2.8,"Ensaya el material y la orientaci\xF3n que vas a utilizar."),lt("catch","Solape del diente",1.2,.6,1.8,"Penetraci\xF3n respecto al borde nominal del ala."),ut(lt("width","Ancho axial del clip",18,12,32,"En la placa de impresi\xF3n corresponde a la altura Z."),Pt)]}];function bi(n){let e=n.wall,t=n.gap,i=e+n.boardL+8,s=i+2*e+n.air,r=s+n.sensorW+15+e,a=Math.max(n.boardW+18,n.sensorL+18)+2*e,o=Math.max(e+n.stand+n.boardH+2*e+6,e+n.sensorH+8,24),l=Math.max(o,n.boxH);return{W:r,D:a,H:l,H0:o,stand:n.stand*l/o,divide:i,chamberEnd:s,boardX:e+t,boardY:(a-n.boardW)/2,sensorX:s+7,sensorY:(a-n.sensorL)/2}}function Xp(n){let{boardX:e,boardY:t,stand:i}=bi(n),s=n.wall,r=n.gap+n.tabHook,a=e+n.boardL+n.gap,o=s+i+n.boardT+.1+n.tabHook,l=o+.4+2*r,c=a+n.tabT,u=o-s;return{ys:[t+.5,t+n.boardW-.5-n.tabW],bend:150*n.tabT*n.tabHook/u**2,profile:[[a,s],[a,o-r],[a-r,o],[a-r,o+.4],[a,l],[c,l],[c,s+.8],[c+.8,s]]}}var M_={PLA:1.5,PETG:2.5,"ABS/ASA":2};function oh(n,e){if(n.hold!=="Pesta\xF1as")return"";let{bend:t}=Xp(n),i=M_[e];return i?t>i?"Las pesta\xF1as se doblan un "+oe(t)+" % al encajar la placa. En "+e+" conviene no pasar del "+oe(i)+" %: sube los apoyos o reduce el grosor o el gancho.":"":"En TPU las pesta\xF1as ceden demasiado y no sujetan la placa. Usa bridas u otro material."}function qp(n,e){if(n==="termica"){(typeof e.mark!="string"||!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{0,12}$/.test(e.mark))&&je("mark","La marca admite hasta 12 letras, cifras, espacios o guiones. Longitud introducida: "+(e.mark?.length??0)+".");let t=bi(e).stand+e.usbZ-e.usbH/2;if(t<.8&&je("stand usbZ usbH","Bajo la ventana USB quedan "+oe(t)+" mm. Deben quedar al menos 0,8 mm."),e.hold==="Pesta\xF1as"){let{bend:i}=Xp(e);i>4&&je("tabT tabHook stand boardT","Las pesta\xF1as se doblar\xEDan un "+oe(i)+" % y se partir\xEDan. El m\xE1ximo es 4 %: sube los apoyos o reduce el grosor o el gancho.")}Ha(n,e)}n==="garita"&&e.spacing<=e.thick+e.skirt+.8&&je("spacing thick skirt","Para dejar ventilaci\xF3n, el paso de "+oe(e.spacing)+" mm debe superar "+oe(e.thick+e.skirt+.8)+" mm (espesor + desnivel + 0,8 mm).")}var S_="Envolvente docente orientativa; medir el ejemplar.";function Qt(n,e,t,i,s,r=[],a=0,o=S_){let l=a>0,c=a||Math.min(8,i-1);return{id:n,name:e,w:t,d:i,h:s,holes:r,port:c,portH:Math.min(4,s),portZ:0,portY:i/2,keep:l?12:8,window:l,source:o}}var Or=(n,e,t=2.5)=>[[t,t],[n-t,t],[t,e-t],[n-t,e-t]],nr=[Qt("esp30","ESP32 DevKit V1 \xB7 30 pines USB-C",52,28,10,Or(52,28),10),Qt("esp38","ESP32 \xB7 38 pines",55,28,11,Or(55,28),10),Qt("c3","ESP32-C3 SuperMini",22.5,18,6,[],10),Qt("uno","Arduino Uno R3",68.6,53.4,16,[[13.97,2.54],[66.04,7.62],[66.04,35.56],[15.24,50.8]],13,"Arduino UNO R3 \xB7 docs.arduino.cc/hardware/uno-rev3 \xB7 verificar conectores y variante."),Qt("nano","Arduino Nano cl\xE1sico",45,18,9,[],9,"Arduino Nano \xB7 docs.arduino.cc/hardware/nano \xB7 verificar altura y conector."),Qt("pico","Raspberry Pi Pico",51,21,6,[[2,4.8],[49,4.8],[2,16.2],[49,16.2]],9,"Raspberry Pi Pico datasheet \xB7 verificar montaje y salientes."),Qt("dht22","DHT22 suelto",25,15.1,7.7),Qt("dht22m","DHT22 en m\xF3dulo",38,16,10),Qt("dht11","DHT11",15.5,12,5.5),Qt("bme","BME280 \xB7 m\xF3dulo",15,12,4),Qt("relay1","Rel\xE9 de un canal",43,17,19,Or(43,17),12),Qt("relay2","Rel\xE9 de dos canales",50,38,20,Or(50,38),20),Qt("lcd","LCD 16\xD72 con I2C",80,36,22,Or(80,36,2.5)),Qt("oled","OLED 0,96 pulgadas \xB7 m\xF3dulo",27,27,5,Or(27,27,2)),Qt("switch","Pulsador de 12 mm \xB7 envolvente",14,14,23),Qt("led","LED de 5 mm \xB7 con pesta\xF1a",6,6,9),Qt("terminal","Borne de dos v\xEDas",10.16,8,10,[],8),Qt("jack","Jack DC de panel",15,12,12,[],9),Qt("cell","18650 con portapilas individual",77,21,22,[],0)];function Wa(n){(!n||typeof n.name!="string"||!n.name.trim()||n.name.length>80)&&je("name","Indica un nombre de 1 a 80 caracteres."),(typeof n.source!="string"||n.source.length>300)&&je("source","La procedencia debe ser un texto de hasta 300 caracteres.");let e={w:"Largo",d:"Ancho",h:"Altura",port:"Ancho del conector",portH:"Alto del conector",portY:"Centro Y",portZ:"Altura de la base",keep:"Espacio para cable"};for(let[s,r]of Object.entries(e)){let a=["w","d","h"].includes(s)?1:0;(!Number.isFinite(n[s])||n[s]<a||n[s]>300)&&je(s,r+": "+oe(n[s])+". El intervalo permitido es de "+a+" a 300 mm.")}n.port>n.d&&je("port d","El conector de "+oe(n.port)+" mm supera el ancho del componente de "+oe(n.d)+" mm.");let t=n.portY-n.port/2,i=n.portY+n.port/2;(t<0||i>n.d)&&je("portY port d","El conector ocupa desde "+oe(t)+" hasta "+oe(i)+" mm. Debe quedar entre 0 y "+oe(n.d)+" mm."),n.port&&n.portH<=0&&je("portH port","Para un conector de ancho "+oe(n.port)+" mm, la altura debe superar 0 mm."),n.port&&n.portZ+n.portH>n.h&&je("portH portZ h","El conector alcanza "+oe(n.portZ+n.portH)+" mm. La altura disponible es "+oe(n.h)+" mm."),(!Array.isArray(n.holes)||n.holes.length>12)&&je("holes","La ficha admite hasta 12 centros de montaje.");for(let[s,r]of n.holes.entries())(!Array.isArray(r)||r.length!==2||!r.every(Number.isFinite)||r[0]<0||r[0]>n.w||r[1]<0||r[1]>n.d)&&je("holes","Centro "+(s+1)+" ("+oe(r?.[0])+", "+oe(r?.[1])+"). X debe estar entre 0 y "+oe(n.w)+" mm e Y entre 0 y "+oe(n.d)+" mm.")}var ys=()=>({component:structuredClone(nr[0]),x:0,y:0,turn:0});function ci(n,e,t){if(!Array.isArray(n)||!n.length||n.length>12)throw Error("Coloca entre uno y doce componentes.");let i=n.map(c=>{let u=c.component;Wa(u),[0,90,180,270].includes(c.turn)||je("turn","Giro de "+oe(c.turn)+"\xB0. Elige 0, 90, 180 o 270\xB0.");for(let f of["x","y"])(!Number.isFinite(c[f])||Math.abs(c[f])>250)&&je(f,"Posici\xF3n "+f.toUpperCase()+" de "+oe(c[f])+" mm. El intervalo es de \u2212250 a 250 mm.");let d=c.turn%180!==0;return{...c,w:d?u.d:u.w,d:d?u.w:u.d}}),s=Math.min(...i.map(c=>c.x)),r=Math.min(...i.map(c=>c.y)),a=Math.max(...i.map(c=>c.x+c.w))-s+2*(t+e),o=Math.max(...i.map(c=>c.y+c.d))-r+2*(t+e),l=i.map(c=>{let u=c.component,d=c.x-s+t+e,f=c.y-r+t+e;function p(m,x){let h={0:[m,x],90:[u.d-x,m],180:[u.w-m,u.d-x],270:[x,u.w-m]}[c.turn];return[d+h[0],f+h[1]]}return{...c,x:d,y:f,holes:u.holes.map(m=>p(...m)),socket:p(0,u.portY)}});return{W:a,D:o,parts:l}}function Yp(n){let e=[];for(let t of n.parts)for(let i of n.parts){if(t===i)continue;let s=(u,d,f,p)=>u<i.x+i.w&&u+f>i.x&&d<i.y+i.d&&d+p>i.y;if(s(t.x,t.y,t.w,t.d)){n.parts.indexOf(t)<n.parts.indexOf(i)&&e.push(t.component.name+" y "+i.component.name+" se solapan.");continue}let[r,a]=t.socket,o=t.component,l=o.keep,c={0:[r-l,a-o.port/2,l,o.port],90:[r-o.port/2,a-l,o.port,l],180:[r,a-o.port/2,l,o.port],270:[r-o.port/2,a,o.port,l]}[t.turn];l&&s(...c)&&e.push(i.component.name+" invade el espacio del cable de "+o.name+".")}return e}function lh(n){let e=n.module,t=Number(n.pressure)*Math.PI/180,i=e*(n.teeth+n.mate)/2,s=r=>Math.sqrt((e*(r+2)/2)**2-(e*r*Math.cos(t)/2)**2);return{distance:i,ratio:n.mate/n.teeth,contact:(s(n.teeth)+s(n.mate)-i*Math.sin(t))/(Math.PI*e*Math.cos(t)),minTeeth:Math.ceil(2/Math.sin(t)**2-1e-9)}}function jp(n){let e=lh(n);return"Pareja de m\xF3dulo "+n.module+" mm y presi\xF3n "+n.pressure+"\xB0. Relaci\xF3n z\u2082/z\u2081 = "+e.ratio.toFixed(3)+"; distancia nominal entre ejes "+e.distance.toFixed(2)+" mm; relaci\xF3n de contacto transversal ideal "+e.contact.toFixed(2)+". Las ruedas se exportan separadas para imprimir."}var gt=(n,e,t,i,s,r=.1,a="")=>({id:n,label:e,value:t,min:i,max:s,step:r,help:a}),vs=(n,e,t,i)=>({id:n,label:e,value:t,choices:i}),hl=ut(gt("width","Ancho",40,20,120),Pt),dl=ut(gt("length","Longitud",60,30,160),Pt),fl=ut(gt("height","Altura",30,16,80),Pt),ir=gt("wall","Espesor de pared",2,1.2,4),Xa=gt("gap","Holgura por lado",.25,.1,.8,.05),$p=[vs("closure","Cierre","Labio",["Labio","Pesta\xF1as","Tornillos"]),vs("screw","Tornillo","M3",["M2","M2.5","M3"]),vs("insert","Alojamiento","Piloto pl\xE1stico",["Piloto pl\xE1stico","Inserto t\xE9rmico"]),gt("insertD","Taladro para inserto seg\xFAn ficha",4.1,2,6),gt("insertL","Profundidad para inserto",5,2,9),vs("vent","Ventilaci\xF3n","Ranuras",["Ranuras","Texto","Cerrada"]),{...gt("ventA","\xC1ngulo de las ranuras (\xB0)",0,-90,90,.5,"La tapa se imprime tumbada y admite cualquier \xE1ngulo."),nueva:!0},{id:"vent_text",label:"Texto calado",value:"AIRE",help:"De 1 a 12 letras o cifras. El aire pasa por ellas. En pantalla se ve al rev\xE9s porque la tapa se imprime boca abajo.",nueva:!0},{...gt("ventSize","Tama\xF1o del texto calado",10,8,100,.1,"Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},vs("mount","Montaje exterior","Sin orejetas",["Sin orejetas","Orejetas","Bocallaves"])];function _s(n,e,t,i,s){return{id:n,name:e,level:t,goal:i,params:s}}var Zp=[_s("escuadra","Soporte en L con nervio",2,"Distribuir la carga con un nervio y ajustar la fijaci\xF3n mediante colisos.",[dl,hl,fl,ir,gt("slot","Ancho del coliso",4,2,6)]),_s("abrazadera","Abrazadera para tubo",2,"Relacionar di\xE1metro, abertura y flexibilidad de la abrazadera.",[ut(gt("tube","Di\xE1metro del tubo",18,6,50),Pt),ut(gt("width","Ancho axial",10,4,25),Pt),ut(ir,10),Xa]),_s("organizador","Organizador",2,"Distribuir el espacio \xFAtil descontando paredes y divisores.",[dl,hl,fl,ir,ut(gt("cols","Columnas",3,1,6,1),10),ut(gt("rows","Filas",2,1,5,1),10)]),_s("corredera","Caja con tapa deslizante",2,"Ajustar las gu\xEDas y la holgura de una tapa.",[dl,hl,fl,ir,Xa]),_s("caja","Caja con tapa configurable",3,"Comparar cierre por labio, presi\xF3n o tornillos y escoger el montaje.",[dl,hl,fl,ir,Xa,...$p,vs("pcb","Postes de PCB","Sin postes",["Sin postes","Cuatro postes"]),ut(gt("pitchX","Paso entre postes X",30,6,130),Pt),ut(gt("pitchY","Paso entre postes Y",20,6,90),Pt),ut(gt("stand","Altura del poste",5,2,12),60),gt("pilot","Taladro piloto PCB",2,1,3),ut(gt("window","Ventana lateral \xB7 ancho (0 = cerrada)",0,0,60),400),ut(gt("windowH","Altura de ventana",5,2,25),400)]),_s("carcasa","Carcasa de componentes",3,"Dimensionar la envolvente, los apoyos y el acceso a los conectores.",[ir,Xa,ut(gt("margin","Margen libre de montaje",8,3,25),200),ut(gt("stand","Altura de los postes PCB",5,3,12),60),gt("pilot","Di\xE1metro piloto de los postes PCB",2,1,3),ut(gt("headroom","Espacio libre sobre el componente",4,2,20),400),...$p]),_s("bisagra","Bisagra print-in-place",3,"Separar eje y casquillo para imprimir una articulaci\xF3n cautiva.",[ut(gt("height","Longitud de la articulaci\xF3n",24,15,50),Pt),ut(gt("leaf","Ancho de cada hoja",18,10,35),400),gt("pin","Di\xE1metro del eje",5,3,9),ir,Xa]),_s("engranaje","Engranajes rectos",3,"Relacionar m\xF3dulo, dientes, \xE1ngulo de presi\xF3n y distancia entre ejes.",[gt("module","M\xF3dulo (mm)",1.5,.8,3,.1),gt("teeth","Dientes del pi\xF1\xF3n",20,12,50,1),gt("mate","Dientes de la rueda",30,12,60,1),vs("pressure","\xC1ngulo de presi\xF3n (\xB0)","20",["20","25"]),gt("lash","Juego tangencial total en el primitivo",.15,0,.45,.05),ut(gt("height","Ancho de dentado",6,3,20),200),gt("shaft","Di\xE1metro del eje",5,2,12),vs("key","Forma del alojamiento","Circular",["Circular","Eje en D","Chavetero"]),gt("keyW","Ancho del chavetero",2,1,4),gt("keyD","Profundidad de chavetero / plano D",1,.3,2)])];var ch={250:Pt,240:Pt,150:Pt,120:Pt/2},rt=(n,e,t,i,s,r,a)=>{let o={id:n,label:e,value:t,min:i,max:s,step:.1,alias:r,help:a};return ch[s]?{...ut(o,ch[s]),...i===-s?{min:-ch[s]}:{}}:o},mh=(n,e,t,i,s,r,a)=>({id:n,label:e,value:t,min:i,max:s,step:1,alias:r,help:a}),Zn=(n,e,t,i)=>({id:n,label:e,value:t[0],choices:t,help:i}),zr=(n,e,t)=>[Zn(n,e,["Sin borde","Redondeo","Chafl\xE1n"]),rt(n+"R",e+" \xB7 tama\xF1o",1,.2,60,t)],Jp=(n,e,t,i,s)=>({id:n,label:e,value:t,alias:i,help:s}),qa=(n,e="Altura",t="Distancia entre la cara inferior y la superior.")=>rt("height",e,n,.6,150,"Altura",t),uh=zr("top","Borde superior","BordeSuperior"),pl=zr("bottom","Borde inferior","BordeInferior"),hh=rt("length","Largo",80,5,250,"Largo","Medida en X."),Kp=rt("width","Ancho",50,5,250,"Ancho","Medida en Y."),dh=n=>[Zn("end","Fondo",["Pasante","Ciego"]),rt("depth","Profundidad",2,.2,250,"Profundidad",n)],Ur=[rt("x","Posici\xF3n X del centro",20,-250,250,"PosicionX"),rt("y","Posici\xF3n Y del centro",15,-250,250,"PosicionY")],fh=rt("margin","Margen hasta el centro",8,.5,120,"Margen","Distancia de cada borde al centro."),ml=[mh("cols","Repetir en X",1,1,10,"Columnas"),rt("px","Paso X",15,.8,240,"PasoX","Distancia entre centros."),mh("rows","Repetir en Y",1,1,10,"Filas"),rt("py","Paso Y",15,.8,240,"PasoY","Distancia entre centros.")],vn={},bs={height:1},Ya=n=>({o:[vn,vn,n],u:[1,0,0],v:[0,1,0]}),ja=(n,e,t,i)=>({o:[...n,vn],u:e,v:[0,0,1],rect:[vn,vn,t,bs],fondo:i}),Qp=(n,e)=>({Frontal:ja([vn,vn],[1,0,0],{length:1},e),Trasera:ja([{length:1},{width:1}],[-1,0,0],{length:1},e),Izquierda:ja([vn,{width:1}],[0,-1,0],{width:1},n),Derecha:ja([{length:1},vn],[0,1,0],{width:1},n)}),A_=n=>{let e=a=>Math.round(a*1e15)/1e15,t=(270+60*n)*Math.PI/180,i=[e(Math.cos(t)),e(Math.sin(t))],s=[-i[1],i[0],0],r=1/Math.sqrt(3);return ja([0,1].map(a=>({flat:e(i[a]/2-s[a]*r/2)})),s,{flat:r},{flat:1})},Si={Placa:{Superior:{...Ya(bs),rect:[vn,vn,{length:1},{width:1}],fondo:bs},...Qp({length:1},{width:1})},Cilindro:{Superior:{...Ya(bs),fondo:bs}},Hex\u00E1gono:{Superior:{...Ya(bs),fondo:bs},...Object.fromEntries([0,1,2,3,4,5].map(n=>["Lado "+(n+1),A_(n)]))},"Perfil en L":{"Ala horizontal":{...Ya({wall:1}),rect:[vn,vn,{length:1},{width:1,wall:-1}],fondo:{wall:1}},"Ala vertical":{o:[vn,{width:1,wall:-1},vn],u:[1,0,0],v:[0,0,1],rect:[vn,{wall:1},{length:1},bs],fondo:{wall:1}}},"Caja abierta":{Suelo:{...Ya({floor:1}),rect:[{wall:1},{wall:1},{length:1,wall:-1},{width:1,wall:-1}],fondo:{floor:1}},...Qp({wall:1},{wall:1})}},Fr=Zn("face","Cara",[...new Set(Object.values(Si).flatMap(Object.keys))]),Br=Zn("place","Colocaci\xF3n",["Centrado","Desde los bordes","En las esquinas","Desde el centro","En c\xEDrculo"]),hn={maxOperaciones:20,maxAgujeros:200,pared:.4,anguloPared:li,motivoAngulo:Ga,letraCalada:tr,caras:Si,bases:{Placa:[hh,Kp,qa(5),...zr("corner","Esquinas","Esquinas"),...uh,...pl],Cilindro:[rt("outer","Di\xE1metro exterior",50,5,250,"DiametroExterior","Mide de borde a borde pasando por el centro."),qa(5),...uh,...pl],Hex\u00E1gono:[rt("flat","Entre caras",40,5,250,"EntreCaras","Distancia entre dos lados opuestos."),qa(10),...uh,...pl],"Perfil en L":[{...hh,value:60},rt("width","Ala horizontal",40,5,250,"Ancho","Desde la cara trasera hasta el borde delantero."),{...qa(40,"Ala vertical","Desde la cara inferior hasta arriba."),min:5},rt("wall","Espesor",4,.8,50,"Espesor"),...zr("inner","\xC1ngulo interior","AnguloInterior"),...zr("corner","Puntas de las alas","Esquinas")],"Caja abierta":[hh,Kp,{...qa(30),min:5},rt("wall","Espesor de las paredes",2,.8,50,"Espesor"),rt("floor","Espesor del suelo",2,.8,50,"Suelo"),...zr("corner","Esquinas","Esquinas"),...pl]},operaciones:{Taladro:[Fr,rt("d","Di\xE1metro",5,.5,150,"Diametro"),...dh("Desde la cara."),Zn("seat","Boca",["Sin avellanar","Avellanado"],"El avellanado es c\xF3nico, a 90\xB0."),rt("sink","Di\xE1metro del avellanado",9,.6,150,"Avellanado"),Br,...Ur,fh,rt("pcd","Di\xE1metro del c\xEDrculo de centros",30,1,240,"CirculoCentros"),mh("count","N\xFAmero de taladros",4,2,36,"Numero"),...ml],Hueco:[Fr,rt("w","Medida en X",20,.5,240,"MedidaX"),rt("l","Medida en Y",10,.5,240,"MedidaY"),Zn("shape","Extremos",["Rectos","Redondeados"]),...dh("Desde la cara."),Br,...Ur,fh,...ml],Rejilla:[Fr,rt("w","Medida en X",40,2,240,"MedidaX"),rt("l","Medida en Y",20,2,240,"MedidaY"),Zn("mesh","Dibujo",["Ranuras","Agujeros","Texto"]),Zn("dir","Sentido de las ranuras",["A lo largo de Y","A lo largo de X"]),rt("opening","Abertura",2.5,.4,20,"Abertura"),rt("bar","Separaci\xF3n entre aberturas",2,.4,20,"Separacion"),{...rt("ang","\xC1ngulo de las ranuras (\xB0)",0,-90,90,"Angulo","Desde la vertical de la cara."),step:.5,nueva:!0},{...Jp("text","Texto calado","AIRE","Texto","De 1 a 12 letras, cifras, espacios o guiones. El aire pasa por ellas."),nueva:!0},{...rt("size","Tama\xF1o del texto calado",10,tr,100,"Tamano","Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},Br,...Ur],Saliente:[Fr,Zn("form","Forma",["Rectangular","Cil\xEDndrico"]),rt("w","Medida en X",20,.8,240,"MedidaX"),rt("l","Medida en Y",10,.8,240,"MedidaY"),rt("d","Di\xE1metro",8,.8,150,"Diametro"),rt("rise","Altura del saliente",5,.2,150,"AlturaSaliente"),Zn("bore","Interior",["Macizo","Con taladro"]),rt("bd","Di\xE1metro del taladro",3,.5,150,"DiametroInterior"),...dh("Desde lo alto del saliente."),Br,...Ur,fh,...ml],Texto:[Fr,Jp("text","Texto","Texto","Texto","De 1 a 12 letras, cifras, espacios o guiones."),rt("size","Tama\xF1o de letra",10,3,100,"Tamano"),Zn("mode","Acabado",["En relieve","Grabado"]),rt("carve","Altura o profundidad",.8,.2,20,"Relieve"),Br,...Ur],Pesta\u00F1a:[Fr,Zn("look","Gancho hacia",["Izquierda","Derecha","Delante","Detr\xE1s"],"El gancho mira hacia la placa. Pon la pesta\xF1a en el extremo contrario al conector."),rt("under","Altura de los apoyos",6,1,100,"AlturaApoyos","Desde la cara hasta la parte de abajo de la placa. Si cambias los apoyos, cambia tambi\xE9n esta cota."),rt("board","Grosor de la placa",1.6,.4,20,"GrosorPlaca","Mide solo la placa, sin componentes."),rt("tw","Ancho de la pesta\xF1a",4,2,60,"AnchoPestana"),rt("tt","Grosor de la pesta\xF1a",1,.8,5,"GrosorPestana","M\xE1s grosor sujeta m\xE1s y cuesta m\xE1s doblarla."),{...rt("hook","Cu\xE1nto pisa el gancho",.6,.3,2,"Gancho","Lo que entra sobre el borde de la placa."),step:.05},{...rt("gap","Holgura con la placa",.3,.05,.8,"Holgura","Separaci\xF3n entre la pesta\xF1a y el borde de la placa."),step:.05},Br,...Ur.map(n=>({...n,label:n.label.replace(" del centro","")})),...ml]}},_l={Taladro:"Taladro",Hueco:"Hueco o ranura",Rejilla:"Rejilla",Saliente:"Saliente",Texto:"Texto",Pesta\u00F1a:"Pesta\xF1a"},$e=(n,e)=>"op"+n+"_"+e,vl=(n,e)=>Si[n][e]?.v[2]===1,E_={rect:["Centrado","Desde los bordes","En las esquinas"],redonda:["Centrado","Desde el centro","En c\xEDrculo"]},Bi=(n,e)=>Object.keys(Si[n]).filter(t=>e!=="Pesta\xF1a"||!vl(n,t));function xh(n,e,t){let i=Object.hasOwn(Si[n],t)&&!Si[n][t].rect;return E_[i?"redonda":"rect"].filter(s=>!(s==="En c\xEDrculo"&&e!=="Taladro")&&!(s==="En las esquinas"&&["Rejilla","Texto","Pesta\xF1a"].includes(e)))}function Ht(n){return Object.keys(n).map(e=>/^op([1-9]\d{0,3})_type$/.exec(e)?.[1]).filter(Boolean).map(Number).sort((e,t)=>e-t)}function Vn(n,e){let t={n:e,type:n[$e(e,"type")]};for(let i of hn.operaciones[t.type]||[])t[i.id]=n[$e(e,i.id)];return t}var Dt=(n,e)=>(_l[n[$e(e,"type")]]||"Operaci\xF3n")+" "+e,nm={Izquierda:[1,0],Derecha:[-1,0],Delante:[0,1],Detr\u00E1s:[0,-1]};function bl(n){let e=n.gap+n.hook,t=n.under+n.board+.1+n.hook,i=t+.4+2*e,s=n.gap+n.tt;return{fuera:nm[n.look],alto:i,desde:-n.hook,hasta:s+Math.max(.8,n.hook),dobla:150*n.tt*n.hook/t**2,perfil:[[n.gap,0],[n.gap,t-e],[-n.hook,t],[-n.hook,t+.4],[n.gap,i],[s,i],[s,.8],[s+.8,0]]}}function T_(n,e,t){if(n[$e(e,"type")]==="Pesta\xF1a"){let s=nm[n[$e(e,"look")]]?.[t==="x"?0:1];return(n[$e(e,"place")]==="Desde el centro"?"Desde el centro de la pieza":t==="x"?"Desde el borde izquierdo de la pieza":"Desde el borde delantero de la pieza")+(s?" hasta el borde de la placa.":" hasta el centro de la pesta\xF1a.")}if(n[$e(e,"place")]==="Desde el centro")return"Desde el centro de la pieza.";let i=Si[n.base][n[$e(e,"face")]];return t==="x"?"Desde el borde izquierdo"+(i?.v[2]===1?", mirando la cara de frente.":"."):i?.v[2]===1?"Desde la cara inferior de la pieza.":"Desde el borde delantero."}function kr(n){Object.hasOwn(hn.bases,n?.base)||je("base","Elige una base: "+Object.keys(hn.bases).join(", ")+".");let e=[{...Zn("base","Base",Object.keys(hn.bases)),value:"Placa"},...hn.bases[n.base]];for(let t of Ht(n)){let i=n[$e(t,"type")];Object.hasOwn(hn.operaciones,i)||je($e(t,"type"),"Operaci\xF3n desconocida: "+String(i).slice(0,40)+".");let s=Dt(n,t);e.push({id:$e(t,"type"),label:s+" \xB7 Tipo",value:i,choices:[i]});for(let r of hn.operaciones[i])e.push({...r,id:$e(t,r.id),label:s+" \xB7 "+r.label,corto:r.label,n:t,...r.id==="face"?{choices:Bi(n.base,i),value:Bi(n.base)[0]}:{},...r.id==="place"?{choices:xh(n.base,i,n[$e(t,"face")]??Bi(n.base)[0])}:{},...r.id==="x"||r.id==="y"?{help:T_(n,t,r.id)}:{},...r.id==="ang"&&vl(n.base,n[$e(t,"face")])?{min:-li,max:li,motivo:Ga}:{}})}return e}function Gr(n,e){let t=/^op(\d+)_(.+)$/.exec(e);if(!t)return!/^(corner|top|bottom|inner)R$/.test(e)||n[e.slice(0,-1)]!=="Sin borde";let i=Vn(n,+t[1]),s=t[2],r=i.place==="Centrado"||i.place.startsWith("Desde");if(s==="type")return!1;if(s==="face")return Bi(n.base,i.type).length>1;if(s==="end")return i.type!=="Saliente"||i.bore==="Con taladro";if(s==="depth")return i.end==="Ciego"&&Gr(n,$e(i.n,"end"));if(s==="bd")return i.bore==="Con taladro";if(i.type==="Saliente"&&(s==="w"||s==="l"))return i.form==="Rectangular";if(i.type==="Saliente"&&s==="d")return i.form==="Cil\xEDndrico";if(s==="sink")return i.seat==="Avellanado";if(s==="x"||s==="y")return i.place.startsWith("Desde");if(s==="margin")return i.place==="En las esquinas";if(s==="pcd"||s==="count")return i.place==="En c\xEDrculo";if(s==="cols"||s==="rows")return r;if(s==="px")return r&&i.cols>1;if(s==="py")return r&&i.rows>1;if(i.type==="Rejilla"){if(["w","l","opening","bar"].includes(s))return i.mesh!=="Texto";if(s==="text"||s==="size")return i.mesh==="Texto";if(s==="dir")return i.mesh==="Ranuras"&&i.dir==="A lo largo de X";if(s==="ang")return i.mesh==="Ranuras"&&i.dir!=="A lo largo de X"}return!0}var w_=()=>Object.fromEntries([["base","Placa"],...hn.bases.Placa.map(n=>[n.id,n.value])]);function Hr(n){return Object.fromEntries(kr(n).map(e=>[e.id,Object.hasOwn(n,e.id)?n[e.id]:e.value]))}function im(n){return Object.fromEntries(kr(n).filter(e=>e.id==="base"||e.id.endsWith("_type")||n[e.id]!==e.value).map(e=>[e.id,n[e.id]]))}var em=["Placa","Cilindro","Hex\xE1gono"];function sm(n,e){let t={...n,base:e};(!em.includes(e)||!em.includes(n.base))&&delete t.height;for(let i of Ht(n))Bi(e,n[$e(i,"type")]).includes(n[$e(i,"face")])||Object.assign(t,rm({...t,[$e(i,"face")]:Bi(e)[0]},i)),xh(e,n[$e(i,"type")],t[$e(i,"face")]).includes(n[$e(i,"place")])||(t[$e(i,"place")]="Centrado");return Ht(n).reduce((i,s)=>xl(i,s)?yh(i,s):i,Hr(t))}function rm(n,e){if(n[$e(e,"type")]!=="Rejilla"||!vl(n.base,n[$e(e,"face")]))return n;let t=n[$e(e,"dir")]==="A lo largo de X"?0:n[$e(e,"ang")]??0;return{...n,[$e(e,"dir")]:"A lo largo de Y",[$e(e,"ang")]:Math.max(-li,Math.min(li,t))}}function am(n,e,t){let i=rm({...n,[$e(e,"face")]:t},e);return xh(n.base,n[$e(e,"type")],t).includes(n[$e(e,"place")])||(i[$e(e,"place")]="Centrado"),xl(i,e)?yh(i,e):i}var xl=(n,e)=>{try{return hm(n,e),!1}catch{return!0}},C_=Array.from({length:49},(n,e)=>[e%7+1,Math.floor(e/7)+1]).sort((n,e)=>Math.hypot(n[0]-4,n[1]-4)-Math.hypot(e[0]-4,e[1]-4));function yh(n,e){let t=n[$e(e,"type")],i=Vn(n,e),s=sr(n,i),r=hn.operaciones[t],[a,o]=cm(s),l=2*gl(n,i,a,o)*(s.rect?1:.7)-2,[c,u,d,f]=s.rect||[-l/2,-l/2,l/2,l/2],p=s.rect?"Desde los bordes":"Desde el centro",m=n;for(let x of[1,.7,.45,.3]){let h={...n,[$e(e,"place")]:"Centrado"},g=l*x,_=(M,v)=>{let b=r.find(w=>w.id===M);b&&(h[$e(e,M)]=Math.max(b.min,Math.min(h[$e(e,M)],v<10?Math.floor(v*10)/10:Math.floor(v))))};for(let M of["cols","rows"])$e(e,M)in h&&(h[$e(e,M)]=1);if(_("d",g*.6),_("tw",g*.6),_("sink",g*.8),_("w",g*.8),_("l",g*.5),_("opening",g*.2),_("bar",g*.2),_("depth",s.fondo/2),_("carve",s.fondo/2),i.mesh==="Texto"&&_("size",Math.min(g*.6,h[$e(e,"size")]*g*.9/hi(h,Vn(h,e))[0].w)),t==="Saliente"&&_("bd",Math.min(h[$e(e,"d")],h[$e(e,"w")],h[$e(e,"l")])/2),t==="Texto"&&_("size",Math.min(g*.6,h[$e(e,"size")]*g*.9/hi(h,Vn(h,e))[0].w)),m=x===1?h:m,!xl(h,e))return h;h[$e(e,"place")]=p;for(let[M,v]of C_)if(h[$e(e,"x")]=Math.round((c+(d-c)*M/8)*10)/10,h[$e(e,"y")]=Math.round((u+(f-u)*v/8)*10)/10,!xl(h,e))return h}return m}var _h=n=>JSON.stringify(kr(n).filter(e=>Gr(n,e.id)).map(e=>[e.id,e.choices,/(^base|_face)$/.test(e.id)?n[e.id]:0]));function om(n,e){return Object.fromEntries(Object.entries(n).filter(([t])=>!t.startsWith("op"+e+"_")))}function lm(n,e,t=0){let i=Math.max(t,0,...Ht(n))+1,s=Hr({...n,[$e(i,"type")]:e});return{values:yh(s,i),n:i}}var ph=(n,e)=>Object.entries(e).reduce((t,[i,s])=>t+s*n[i],0);function sr(n,e){let{o:t,u:i,v:s,rect:r,fondo:a}=Si[n.base][e.face];return{o:t.map(o=>ph(n,o)),u:i,v:s,n:[i[1]*s[2]-i[2]*s[1],i[2]*s[0]-i[0]*s[2],i[0]*s[1]-i[1]*s[0]],rect:r?.map(o=>ph(n,o)),fondo:ph(n,a)}}var R_=(n,e,t,i=0)=>[0,1,2].map(s=>n.o[s]+n.u[s]*e+n.v[s]*t+n.n[s]*i),cm=n=>n.rect?[(n.rect[0]+n.rect[2])/2,(n.rect[1]+n.rect[3])/2]:[0,0];function yl(n,e){let t=sr(n,e),[i,s]=cm(t);if(e.place==="En las esquinas"){let c=e.margin,[u,d,f,p]=t.rect;return[[u+c,d+c],[f-c,d+c],[f-c,p-c],[u+c,p-c]]}if(e.place==="En c\xEDrculo")return Array.from({length:e.count},(c,u)=>[e.pcd/2*Math.cos(2*Math.PI*u/e.count),e.pcd/2*Math.sin(2*Math.PI*u/e.count)]);let r=e.cols??1,a=e.rows??1,o=e.place==="Centrado",l=[];for(let c=0;c<a;c++)for(let u=0;u<r;u++)l.push([o?i+(u-(r-1)/2)*(e.px??0):e.x+u*(e.px??0),o?s+(c-(a-1)/2)*(e.py??0):e.y+c*(e.py??0)]);return l}function vh(n){let e=r=>Math.floor((r+n.bar)/(n.opening+n.bar)+1e-9),t=n.opening+n.bar,i=[],s=(r,a)=>(r-(a-1)/2)*t;if(n.mesh==="Agujeros"){let r=e(n.w),a=e(n.l);for(let o=0;o<a;o++)for(let l=0;l<r;l++)i.push({x:s(l,r),y:s(o,a),r:n.opening/2})}else if(n.ang&&n.dir==="A lo largo de Y")for(let r of Nr(n.w,n.l,n.opening,n.bar,n.ang))i.push({p:r});else if(n.dir==="A lo largo de Y"){let r=e(n.w);for(let a=0;a<r;a++)i.push({x:s(a,r),y:0,w:n.opening,l:n.l})}else{let r=e(n.l);for(let a=0;a<r;a++)i.push({x:0,y:s(a,r),w:n.w,l:n.opening})}return i}var Mi=n=>n.type==="Saliente"||n.type==="Pesta\xF1a"||n.type==="Texto"&&n.mode==="En relieve",ui=(n,e)=>n[e]!==void 0&&n[e]!=="Sin borde"?n[e+"R"]:0;function gl(n,e,t,i,s=!Mi(e)){let{base:r,face:a}=e.face===void 0?{}:{base:n.base,face:e.face},o=ui(n,"top"),l=ui(n,"bottom"),c=ui(n,"corner"),u=ui(n,"inner"),d=sr(n,e),f=e.type==="Texto"?e.carve:e.end==="Ciego"?e.depth-(e.type==="Saliente"?e.rise:0):1/0,p=s&&f>d.fondo-l?l:0,m=e.type==="Saliente"&&s?0:o,x=(_,M,v,b)=>Math.min(t-_,v-t,i-M,b-i),h=(_,M,v,b,w=!0,y=!0)=>{let A=x(_,M,v,b),z=Math.min(t-_,v-t);for(let[C,L]of[[w,i-M],[y,b-i]])C&&c&&(n.corner==="Chafl\xE1n"?A=Math.min(A,(z+L-c)/Math.SQRT2):z<c&&L<c&&(A=Math.min(A,c-Math.hypot(c-z,c-L))));return A};if(r==="Perfil en L")return a==="Ala horizontal"?h(0,0,n.length,n.width-n.wall-u,!0,!1):h(0,n.wall+u,n.length,n.height,!1,!0);if(a==="Suelo")return Math.min(x(...d.rect),s?h(0,0,n.length,n.width)-p:1/0);if(a==="Superior"){let _=Math.max(m,p);return r==="Placa"?h(0,0,n.length,n.width)-_:r==="Cilindro"?n.outer/2-_-Math.hypot(t,i):Math.min(...[0,1,2,3,4,5].map(M=>{let v=(30+60*M)*Math.PI/180;return n.flat/2-t*Math.cos(v)-i*Math.sin(v)}))-_}let g=Math.max(c,n.wall??0);return x(g,Math.max(l,n.floor??0),d.rect[2]-g,n.height-o)}function hi(n,e){if(e.type==="Pesta\xF1a"){let{fuera:[i,s],desde:r,hasta:a}=bl(e),o=(r+a)/2,l=a-r;return yl(n,e).map(([c,u])=>({x:c+i*o,y:u+s*o,w:i?l:e.tw,l:i?e.tw:l}))}let t=e.type==="Taladro"?{r:(e.seat==="Avellanado"?Math.max(e.sink,e.d):e.d)/2}:e.form==="Cil\xEDndrico"?{r:e.d/2}:e.type==="Texto"||e.mesh==="Texto"?Dr(e.text,e.size):{w:e.w,l:e.l};return yl(n,e).map(([i,s])=>({x:i,y:s,...t}))}var $a=(n,e,t,i)=>i!==void 0?gl(n,e,t.x,t.y,!0)-i:t.r!==void 0?gl(n,e,t.x,t.y)-t.r:Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,r])=>gl(n,e,t.x+s*t.w/2,t.y+r*t.l/2))),gh=(n,e)=>{let t=Math.abs(n.x-e.x)-(n.r?0:n.w/2)-(e.r?0:e.w/2),i=Math.abs(n.y-e.y)-(n.r?0:n.l/2)-(e.r?0:e.l/2);return(t>0||i>0?Math.hypot(Math.max(t,0),Math.max(i,0)):Math.max(t,i))-(n.r||0)-(e.r||0)},I_=n=>n.type==="Texto"||n.mesh==="Texto"?n.text.length:n.type==="Rejilla"?vh(n).length:n.place==="En las esquinas"?4:n.place==="En c\xEDrculo"?n.count:n.cols*n.rows;function P_(n,e,t){if(n.base!=="Perfil en L"||e.face===t.face)return!1;e.face==="Ala vertical"&&([e,t]=[t,e]);let{pared:i}=hn,s=a=>a.type==="Texto"?a.carve:a.type==="Pesta\xF1a"?bl(a).alto:a.rise,r=a=>a.r?[a.r,a.r]:[a.w/2,a.l/2];return hi(n,e).some(a=>{let[o,l]=r(a);return hi(n,t).some(c=>{let[u,d]=r(c);return Math.abs(a.x-c.x)-o-u<i&&n.width-n.wall-s(t)-(a.y+l)<i&&c.y-d-(n.wall+s(e))<i})})}function D_(n,e){let t=r=>{let a={...e,size:r/10};return $a(n,a,hi(n,a)[0])>=hn.pared-1e-9},i=0,s=Math.round(e.size*10);for(;s-i>1;){let r=i+s>>1;t(r)?i=r:s=r}return i/10}var L_=n=>n.mesh==="Texto"?ka(n.text,n.size).area:vh(n).reduce((e,t)=>e+(t.r?Math.PI*t.r**2:t.p?Lr([t.p]):t.w*t.l),0),um=(n,e)=>(t,i)=>je(t.split(" ").map(s=>s.startsWith("=")?s.slice(1):$e(e,s)).join(" "),Dt(n,e)+". "+i);function N_(n){let{pared:e}=hn,t=n.base==="Perfil en L",i=n.base==="Caja abierta",s={Cilindro:"outer",Hex\u00E1gono:"flat"}[n.base]||"length width",r=Math.min(...s.split(" ").map(f=>n[f])),a=f=>ui(n,f)>0,o=f=>oe(Math.max(0,Math.floor(f*10+1e-6)/10)),l=(f,p,m,x)=>{a(f)&&n[f+"R"]>m+1e-9&&je(f+"R "+x,p+": "+oe(n[f+"R"])+" mm no cabe. El m\xE1ximo es "+o(m)+" mm.")},c=(f,p,m,x)=>{n[f]>m+1e-9&&je(f+" "+x,p+": "+oe(n[f])+" mm no cabe. El m\xE1ximo es "+o(m)+" mm.")};if(t){let f=Math.min(n.width,n.height)-n.wall;c("wall","Espesor",Math.min(n.width,n.height)-1,"width height"),l("inner","\xC1ngulo interior",f-e,"width height wall"),l("corner","Puntas de las alas",Math.min(n.length/2,f)-e,"length width height wall"),ui(n,"inner")+ui(n,"corner")>f-e+1e-9&&je("innerR cornerR","El \xE1ngulo interior y las puntas de las alas suman "+oe(ui(n,"inner")+ui(n,"corner"))+" mm. El m\xE1ximo es "+o(f-e)+" mm.");return}let u=(f,p,m)=>n[f]==="Chafl\xE1n"?p+m-Math.SQRT2*e:p+m-e+Math.sqrt(2*(p-e)*(m-e));i&&(c("wall","Espesor de las paredes",(r-1)/2,s),c("floor","Espesor del suelo",n.height-1,"height"),l("corner","Esquinas",u("corner",n.wall,n.wall),"wall")),n.corner!==void 0&&l("corner","Esquinas",r/2-e,s);for(let[f,p]of[["top","Borde superior"],["bottom","Borde inferior"]])if(l(f,p,Math.min(r/2-e,n.height-e),s+" height"),a(f)&&a("corner")){let m=n.corner==="Chafl\xE1n"?Math.min(n.cornerR,Math.floor((r-2*n.cornerR-.1)/.8285*10+1e-6)/10):n[f]==="Chafl\xE1n"?Math.round((n.cornerR-.1)*10)/10:n.cornerR;n[f+"R"]>m+1e-9&&je(f+"R cornerR",p+": "+oe(n[f+"R"])+" mm no cabe. Con esquinas de "+oe(n.cornerR)+" mm, el m\xE1ximo es "+oe(m)+" mm.")}if(i){let f=ui(n,"corner"),p=n.wall,m=n.corner==="Chafl\xE1n"?Math.min(p,(2*p-f)/Math.SQRT2):f>p?f-Math.SQRT2*(f-p):p;l("bottom","Borde inferior",u("bottom",Math.max(m,e),n.floor),"wall floor")}let d=ui(n,"top")+ui(n,"bottom");d>n.height-e+1e-9&&je("topR bottomR height","Los bordes superior e inferior suman "+oe(d)+" mm. Deben dejar al menos "+oe(e)+" mm de los "+oe(n.height)+" mm de altura.")}var tm=4,O_={PLA:1.5,PETG:2.5,"ABS/ASA":2};function hm(n,e){let{pared:t}=hn,i=Vn(n,e),s=um(n,e),r=sr(n,i),a=" ="+Object.keys(Si[n.base][i.face].fondo).join(" ="),o=i.type!=="Saliente"||i.bore==="Con taladro",l=r.fondo+(i.type==="Saliente"?i.rise:0),c=(r.rect?Object.keys(Si[n.base][i.face].rect[2]).concat(Object.keys(Si[n.base][i.face].rect[3])):[n.base==="Cilindro"?"outer":"flat"]).map(m=>" ="+m).join("");if(o&&i.end==="Ciego"&&i.depth>l-t+1e-9&&s("depth"+a,"La profundidad debe dejar "+oe(t)+" mm de fondo. El m\xE1ximo es "+oe(Math.max(0,l-t))+" mm."),i.type==="Texto"&&i.mode==="Grabado"&&i.carve>r.fondo-t+1e-9&&s("carve"+a,"El grabado debe dejar "+oe(t)+" mm de fondo. El m\xE1ximo es "+oe(Math.max(0,r.fondo-t))+" mm."),i.seat==="Avellanado"){i.sink<=i.d&&s("sink d","El avellanado de "+oe(i.sink)+" mm debe ser mayor que el taladro de "+oe(i.d)+" mm.");let m=i.end==="Ciego"?i.depth:r.fondo;(i.sink-i.d)/2>=m-1e-6&&s("sink d depth"+a,"El avellanado llega a "+oe((i.sink-i.d)/2)+" mm de profundidad y debe quedar por encima de "+oe(m)+" mm.")}if(i.type==="Pesta\xF1a"){let{dobla:m}=bl(i);m>tm&&s("tt hook under board","La pesta\xF1a se doblar\xEDa un "+oe(Number(m.toFixed(1)))+" % y se partir\xEDa. El m\xE1ximo es "+tm+" %: sube los apoyos o reduce el grosor o el gancho.")}let u=hi(n,i),d=u[0],f=d.r?2*d.r:d.w,p=d.r?2*d.r:d.l;if(i.bore==="Con taladro"&&i.bd>Math.min(f,p)-2*t+1e-9&&s("bd "+(d.r?"d":"w l"),"El taladro de "+oe(i.bd)+" mm debe dejar "+oe(t)+" mm de pared en el saliente."),i.type==="Rejilla"){let m=i.ang*Math.PI/180,x=i.mesh==="Agujeros"?Math.min(i.w,i.l):i.dir==="A lo largo de X"?i.l:i.w*Math.abs(Math.cos(m))+i.l*Math.abs(Math.sin(m));i.mesh!=="Texto"&&(i.opening>x+1e-9||!vh(i).length)&&s("opening w l","La abertura de "+oe(i.opening)+" mm no cabe en la rejilla.")}else if(i.place==="En c\xEDrculo"){let m=i.pcd*Math.sin(Math.PI/i.count);m<f+t&&s("pcd count d","Los taladros se tocan: hay "+oe(Number(m.toFixed(2)))+" mm entre centros y hacen falta "+oe(f+t)+" mm.")}else i.place==="En las esquinas"?Math.min(r.rect[2]-r.rect[0]-2*i.margin-f,r.rect[3]-r.rect[1]-2*i.margin-p)<t-1e-9&&s("margin"+c,"Los de las esquinas se tocan. Reduce el margen."):(i.cols>1&&i.px<f+t-1e-9&&s("px cols","El paso X debe ser de al menos "+oe(f+t)+" mm para que no se toquen."),i.rows>1&&i.py<p+t-1e-9&&s("py rows","El paso Y debe ser de al menos "+oe(p+t)+" mm para que no se toquen."));if(Math.min(...u.map(m=>i.bore==="Con taladro"?Math.min($a(n,i,m),$a(n,i,m,i.bd/2)):$a(n,i,m)))<t-1e-9){let m=i.place==="En las esquinas"?"margin":i.place==="En c\xEDrculo"?"pcd":i.place==="Centrado"?d.r?"d":i.type==="Texto"?"size":i.type==="Pesta\xF1a"?"tw look":"w l":"x y";if(i.mesh==="Texto"){let x=D_(n,i);s("text size x y"+c,x<tr?"\xAB"+i.text+"\xBB no cabe calado ah\xED: la letra m\xE1s peque\xF1a que se imprime bien es de "+tr+" mm. Usa menos letras, otra posici\xF3n o una cara mayor.":"\xAB"+i.text+"\xBB de "+oe(i.size)+" mm no cabe calado ah\xED. El tama\xF1o m\xE1ximo es "+oe(x)+" mm.")}s(m+c,"No cabe en la cara: debe quedar a "+oe(t)+" mm o m\xE1s del borde.")}for(let m of Ht(n)){if(m===e)continue;let x=Vn(n,m);!Mi(i)&&!Mi(x)||(x.face===i.face?hi(n,x).some(h=>u.some(g=>gh(g,h)<t-1e-9)):Mi(i)&&Mi(x)&&P_(n,i,x))&&s(i.place==="En las esquinas"?"margin":i.place==="Centrado"?"place":"x y","Se cruza con \xAB"+Dt(n,m)+"\xBB. Deja al menos "+oe(t)+" mm entre las dos.")}}function dm(n){let{maxOperaciones:e,maxAgujeros:t}=hn,i=Ht(n);N_(n),i.length>e&&je("base","La pieza admite "+e+" operaciones y tiene "+i.length+".");let s=0;for(let r of i)hm(n,r),s+=I_(Vn(n,r)),s>t&&um(n,r)("cols rows count opening bar","La pieza admite "+t+" formas repetidas en total y con esta operaci\xF3n suma "+s+".")}function fm(n,e){if(!Ht(n).includes(e))return[];let t=Vn(n,e),i=sr(n,t),s=hi(n,t),[r]=s,a=r.r?2*r.r:r.w,o=r.r?2*r.r:r.l,l=r.r||t.shape==="Redondeados"?Math.min(a,o)/2:0,c=l?Array.from({length:48},(u,d)=>{let f=2*Math.PI*(d+.5)/48,p=Math.cos(f),m=Math.sin(f);return[l*p+Math.sign(p)*(a/2-l),l*m+Math.sign(m)*(o/2-l)]}):[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,d])=>[u*a/2,d*o/2]);return s.map(({x:u,y:d})=>c.map(([f,p])=>R_(i,u+f,d+p)))}function pm(n,e,t="PLA"){let i=2*e,s=[],r=[],a=Ht(n).map(l=>({n:l,o:Vn(n,l)})),o=l=>l>1e-6&&l<i-1e-9;for(let[l,c]of[["wall","Espesor"],["floor","Suelo"]])o(n[l])&&s.push(c+": "+oe(n[l])+" mm es una pared fina.");return a.forEach(({n:l,o:c},u)=>{let d=hi(n,c);if(o(Math.min(...d.map(f=>$a(n,c,f))))&&s.push(Dt(n,l)+": queda una pared fina hasta el borde."),c.type==="Rejilla"&&vl(n.base,c.face)&&(c.mesh==="Ranuras"&&c.dir==="A lo largo de X"&&r.push(Dt(n,l)+": en una pared, las ranuras horizontales pueden descolgarse al imprimir. Elige \xABA lo largo de Y\xBB para girarlas hasta "+li+"\xB0."),c.mesh==="Texto"&&c.size>25&&r.push(Dt(n,l)+": con letras de m\xE1s de 25 mm en una pared, los trazos horizontales quedan en el aire y pueden descolgarse.")),c.type==="Pesta\xF1a"){let{dobla:f}=bl(c),p=O_[t];o(c.tt)&&s.push(Dt(n,l)+": "+oe(c.tt)+" mm es una pesta\xF1a fina."),p?f>p&&r.push(Dt(n,l)+": se dobla un "+oe(Number(f.toFixed(1)))+" % al encajar la placa. En "+t+" conviene no pasar del "+oe(p)+" %: sube los apoyos o reduce el grosor o el gancho."):r.push(Dt(n,l)+": en TPU cede demasiado y no sujeta la placa. Usa otro material.")}c.type==="Rejilla"&&c.mesh!=="Texto"&&o(c.bar)&&s.push(Dt(n,l)+": la separaci\xF3n es menor que dos pasadas de boquilla."),c.type!=="Rejilla"&&!Mi(c)&&d.length>1&&o(gh(d[0],d[1]))&&s.push(Dt(n,l)+": queda una pared fina entre sus agujeros.");for(let f of a.slice(u+1))f.o.face===c.face&&hi(n,f.o).some(p=>d.some(m=>o(gh(m,p))))&&s.push(Dt(n,l)+" y "+Dt(n,f.n)+": queda una pared fina entre las dos.")}),[...s.map(l=>l+" Se recomienda "+oe(i)+" mm o m\xE1s con esta boquilla."),...r]}function Vr(n,e){let t=Vn(n,e),i={Centrado:"en el centro","Desde los bordes":"X "+oe(t.x)+", Y "+oe(t.y),"Desde el centro":"X "+oe(t.x)+", Y "+oe(t.y),"En las esquinas":"4 esquinas, a "+oe(t.margin)+" mm","En c\xEDrculo":t.count+" en c\xEDrculo de \xD8 "+oe(t.pcd)}[t.place],s=t.type==="Texto"||t.mesh==="Texto"?"\xAB"+t.text+"\xBB "+oe(t.size)+" mm":t.type==="Pesta\xF1a"?"gancho hacia "+{Izquierda:"la izquierda",Derecha:"la derecha",Delante:"delante",Detr\u00E1s:"detr\xE1s"}[t.look]+" \xB7 placa de "+oe(t.board)+" a "+oe(t.under)+" mm de alto":t.type==="Taladro"||t.form==="Cil\xEDndrico"?"\xD8 "+oe(t.d):oe(t.w)+" \xD7 "+oe(t.l),r=t.place!=="En las esquinas"&&t.place!=="En c\xEDrculo"&&t.cols*t.rows>1?" \xB7 "+t.cols+" \xD7 "+t.rows:"",a=t.type==="Pesta\xF1a"?" \xB7 ancho "+oe(t.tw):Mi(t)?" \xB7 alto "+oe(t.rise??t.carve):t.type==="Texto"?" \xB7 grabado "+oe(t.carve):t.end==="Ciego"?" \xB7 prof. "+oe(t.depth):"",o=t.type==="Rejilla"?(t.mesh==="Ranuras"&&t.ang&&t.dir!=="A lo largo de X"?" \xB7 "+oe(t.ang)+"\xB0":"")+" \xB7 paso de aire "+oe(Math.round(L_(t)))+" mm\xB2":"";return s+o+a+r+" \xB7 "+(Bi(n.base,t.type).length>1&&t.face!==Bi(n.base)[0]?t.face.toLowerCase()+", ":"")+i}var U_={id:"libre",name:"Pieza nueva",goal:"Dise\xF1ar una pieza propia a partir de una base y sus operaciones.",level:1},mm=n=>({...U_,params:kr(n??w_())});var Cn=(n,e,t,i,s,r,a=.1)=>({id:n,label:e,value:t,min:i,max:s,step:a,help:r}),gm=ut(Cn("outer","Di\xE1metro exterior",22,6,100,"Mide de borde a borde pasando por el centro."),Pt),Ml=ut(Cn("bore","Di\xE1metro del taladro",6,1,60,"Comprueba el agujero con las mordazas interiores."),Pt),rr=ut(Cn("height","Altura",12,1,70,"Distancia entre las dos caras de apoyo."),Pt),Ms=(n,e,t,i)=>({id:n,name:e,goal:t,params:i,level:1}),Rn=[Ms("casquillo","Casquillo","Distinguir di\xE1metro, espesor radial y longitud.",[gm,Ml,rr]),Ms("arandela","Arandela","Relacionar los dos di\xE1metros con la superficie de apoyo.",[gm,Ml,{...rr,value:2}]),Ms("hex","Distanciador hexagonal","Distinguir la medida entre caras de la medida entre v\xE9rtices.",[ut(Cn("flat","Distancia entre caras",12,4,55,"Es la abertura nominal de la llave."),Pt),Ml,rr]),Ms("placa","Placa perforada","Distribuir una matriz y comprobar el avellanado a 90\xB0.",[ut(Cn("cols","Columnas",3,1,6,"N\xFAmero de centros en X.",1),8),ut(Cn("rows","Filas",2,1,6,"N\xFAmero de centros en Y.",1),8),ut(Cn("pitch","Paso entre centros",15,5,35,"Separaci\xF3n en ambos ejes."),Pt),{...Ml,value:4},ut(Cn("sink","Di\xE1metro de avellanado",8,2,25,"Di\xE1metro superior del asiento c\xF3nico."),200),{...rr,value:4}]),Ms("llavero","Llavero","Comparar texto a\xF1adido y material retirado.",[{id:"text",label:"Inscripci\xF3n",value:"FP",help:"De 1 a 12 letras o cifras."},{id:"mode",label:"Acabado",value:"Relieve",choices:["Relieve","Grabado"]},ut(Cn("font","Tama\xF1o de letra",8,4,15,"Altura tipogr\xE1fica nominal."),100),{...rr,value:3},Cn("depth","Altura o profundidad del texto",.6,.2,2,"Usa un m\xFAltiplo de la altura de capa.")]),Ms("viga","Probeta de flexi\xF3n","Contrastar la flecha calculada con la de una barra impresa.",[ut(Cn("length","Longitud total",120,20,300,"Reserva material para el empotramiento o el apoyo."),Pt),ut(Cn("width","Ancho",20,3,60,"Dimensi\xF3n de la secci\xF3n perpendicular al canto."),Pt),{...rr,value:10}]),Ms("puente","Probeta de puentes y voladizos","Comparar una luz libre y una cara inclinada con la impresi\xF3n real.",[Cn("span","Luz del puente",25,5,60,"Distancia libre entre pilares."),{...rr,label:"Altura libre",value:12,min:6,max:30,antes:30},Cn("angle","\xC1ngulo desde la vertical (\xB0)",45,15,65,"Inclinaci\xF3n de la cara externa.",1)]),...Zp,...Wp,Ms("calibre","Galga de holguras","Comparar diez encajes con un pasador de \xD8 5 mm.",[Cn("height","Espesor de la galga",4,2,8,"Imprime la galga y el pasador en la misma placa.")])],Jn=(n,e)=>n==="libre"?mm(e):Rn.find(t=>t.id===n);function Za(n){return Object.fromEntries(n.params.map(e=>[e.id,e.value]))}var Sl=(n,e)=>({...Object.fromEntries(n.params.filter(t=>t.nueva).map(t=>[t.id,t.value])),...e});function xm(n,e){for(let i of n.params){let s=e[i.id];typeof i.value=="number"&&(Number.isFinite(s)||je(i.id,"Revisa "+i.label+". Introduce un n\xFAmero entre "+oe(i.min)+" y "+oe(i.max)+"."),(s<i.min||s>i.max)&&je(i.id,"Revisa "+i.label+". Valor introducido: "+oe(s)+". El intervalo permitido es de "+oe(i.min)+" a "+oe(i.max)+"."+(i.motivo?" "+i.motivo:"")),i.step===1&&!Number.isInteger(s)&&je(i.id,i.label+" requiere un entero. Has indicado "+oe(s)+".")),i.choices&&!i.choices.includes(s)&&je(i.id,i.label+". Elige "+i.choices.join(" / ")+"."),/(^|_)text$/.test(i.id)&&(typeof s!="string"||!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{1,12}$/.test(s)||!s.trim())&&je(i.id,n.id!=="llavero"?i.label+" admite de 1 a 12 letras, cifras, espacios o guiones y debe contener alg\xFAn car\xE1cter visible.":"La inscripci\xF3n admite de 1 a 12 letras, cifras, espacios o guiones y debe contener alg\xFAn car\xE1cter visible. Longitud introducida: "+(s?.length??0)+".")}if(n.id==="libre")return dm(e);qp(n.id,e);let t=e.outer??e.flat;if(t<=e.bore&&je("bore "+(e.outer===void 0?"flat":"outer"),"El taladro de "+oe(e.bore)+" mm debe ser menor que la dimensi\xF3n exterior de "+oe(t)+" mm."),n.id==="placa"){e.sink<e.bore&&je("sink bore","El avellanado de "+oe(e.sink)+" mm debe medir al menos "+oe(e.bore)+" mm, el di\xE1metro del taladro."),e.sink>=e.pitch&&je("sink pitch","El avellanado de "+oe(e.sink)+" mm debe ser menor que el paso de "+oe(e.pitch)+" mm para separar los asientos.");let i=(e.sink-e.bore)/2;i>=e.height&&je("sink bore height","El asiento alcanza "+oe(i)+" mm de profundidad y el espesor es "+oe(e.height)+" mm. Debe quedar un tramo cil\xEDndrico.")}e.mode==="Grabado"&&e.depth>=e.height&&je("depth height mode","El grabado de "+oe(e.depth)+" mm debe ser menos profundo que el espesor de "+oe(e.height)+" mm.")}var In={puenteLibre:10,puente:20,repisa:1.5,soporte:10,isla:.5,apoyo:5,vuelco:.025,separacion:5},bh=.05,Mh=.25,ym=Math.SQRT1_2+.0125,Sh={"+Z":[0,0,1],"-Z":[0,0,-1],"+Y":[0,1,0],"-Y":[0,-1,0],"+X":[1,0,0],"-X":[-1,0,0]},Ja="+Z",F_=n=>[Math.cos(n*Math.PI/180),Math.sin(n*Math.PI/180),0],Ah={"30\xB0":30,"210\xB0":210,"150\xB0":150,"330\xB0":330},B_=n=>Object.hasOwn(Sh,n)?Sh[n]:Object.hasOwn(Ah,n)?F_(Ah[n]):null,z_=(n,e)=>[...Object.keys(Sh),...n==="libre"&&e?.base==="Hex\xE1gono"?Object.keys(Ah):[]],k_={"+Z":"inferior","-Z":"superior","+Y":"frontal","-Y":"trasera","+X":"izquierda","-X":"derecha"},G_={"+Z":"inferior","-Z":"superior","+Y":"lado 1","150\xB0":"lado 2","210\xB0":"lado 3","-Y":"lado 4","330\xB0":"lado 5","30\xB0":"lado 6","+X":"arista izquierda","-X":"arista derecha"},bm=(n,e,t)=>(e==="libre"&&t?.base==="Hex\xE1gono"?G_:k_)[n],Mm=n=>n==="bisagra",Ka=n=>["bisagra","puente"].includes(n)?"siempre":n==="viga"?"ensayo":"",H_={carril:["+Z","-Z"],abrazadera:["+Z","-Z"]},Eh=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],_m=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function El(n){let e=B_(n),t=e[2]<-.5||e[0]<-1e-9||Math.abs(e[0])<1e-9&&e[1]<-.5,i=t?e.map(a=>-a||0):e,s=i[2]>.5?[1,0,0]:(a=>a.map(o=>o/Math.hypot(...a)))(Eh([0,0,1],i)),r=Eh(i,s);return t?[s,r.map(a=>-a||0),e]:[s,r,i]}var V_=[["+Z","-Z"],["+Y","-Y"],["+X","-X"],["30\xB0","210\xB0"],["330\xB0","150\xB0"]];function W_({vertices:n,normals:e,triangles:t}){let i=new Uint8Array(t.length/3);for(let s=0;s<t.length;s+=3){let[r,a,o]=[t[s]*3,t[s+1]*3,t[s+2]*3],l=Eh([n[a]-n[r],n[a+1]-n[r+1],n[a+2]-n[r+2]],[n[o]-n[r],n[o+1]-n[r+1],n[o+2]-n[r+2]]),c=Math.hypot(...l);c>1e-12&&[r,a,o].every(u=>(l[0]*e[u]+l[1]*e[u+1]+l[2]*e[u+2])/c/Math.hypot(e[u],e[u+1],e[u+2])>.99999)&&(i[s/3]=1)}return i}function X_(n){let e=n.reduce((u,d)=>u+d.vertices.length,0),t=n.reduce((u,d)=>u+d.triangles.length,0),i=new Float64Array(e),s=new Uint32Array(t),r=new Uint8Array(t/3),a=0,o=0;for(let u of n){i.set(u.vertices,a);for(let d=0;d<u.triangles.length;d++)s[o+d]=u.triangles[d]+a/3;r.set(u.planas||W_(u),o/3),a+=u.vertices.length,o+=u.triangles.length}let l=0,c=[0,0,0];for(let u=0;u<t;u+=3){let[d,f,p]=[s[u]*3,s[u+1]*3,s[u+2]*3],m=(i[d]*(i[f+1]*i[p+2]-i[f+2]*i[p+1])+i[d+1]*(i[f+2]*i[p]-i[f]*i[p+2])+i[d+2]*(i[f]*i[p+1]-i[f+1]*i[p]))/6;l+=m;for(let x=0;x<3;x++)c[x]+=m*(i[d+x]+i[f+x]+i[p+x])/4}return{V:i,T:s,plana:r,volumen:l,centro:c.map(u=>u/l)}}function Tl(n,e){let t=new Float64Array(n.length),[i,s,r]=e;for(let a=0;a<n.length;a+=3){let o=n[a],l=n[a+1],c=n[a+2];t[a]=i[0]*o+i[1]*l+i[2]*c,t[a+1]=s[0]*o+s[1]*l+s[2]*c,t[a+2]=r[0]*o+r[1]*l+r[2]*c}return t}function q_(n){let e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(let i=0;i<n.length;i+=3)for(let s=0;s<3;s++){let r=n[i+s];r<e[s]&&(e[s]=r),r>t[s]&&(t[s]=r)}return{lo:e,hi:t,tam:t.map((i,s)=>i-e[s])}}var Y_=n=>n<=64?.25:.5*Math.ceil(n/260);function j_(n,{T:e,plana:t},i){let{lo:s,hi:r,tam:a}=q_(n),o=Y_(Math.max(a[0],a[1])),l=Math.ceil(a[0]/o-1e-6)+2,c=Math.ceil(a[1]/o-1e-6)+2,u=(s[0]+r[0])/2-(l-1)*o/2,d=(s[1]+r[1])/2-(c-1)*o/2,f=65536,p=0,m=new Uint32Array(f),x=new Float32Array(f),h=new Float32Array(f),g=new Uint8Array(f),_=()=>{let E=(P,D)=>{let R=new P(f*2);return R.set(D),R};m=E(Uint32Array,m),x=E(Float32Array,x),h=E(Float32Array,h),g=E(Uint8Array,g),f*=2},M=new Uint32Array(l*c+1);for(let E=0;E<e.length;E+=3){let P=e[E]*3,D=e[E+1]*3,R=e[E+2]*3,W=n[P],U=n[P+1],X=n[P+2],k=n[D]-W,J=n[D+1]-U,ce=n[D+2]-X,B=n[R]-W,$=n[R+1]-U,te=n[R+2]-X,ue=J*te-ce*$,ae=ce*B-k*te,me=k*$-J*B,qe=Math.hypot(ue,ae,me);if(qe<1e-12||Math.abs(me)<1e-7*qe)continue;let De=n[D+1],Be=n[R+1],Ye=Math.min(U,De,Be),ie=Math.max(U,De,Be);for(let pe=Math.max(0,Math.ceil((Ye-d)/o));pe<c;pe++){let de=d+pe*o;if(de>ie)break;let we=1/0,ye=-1/0;for(let ke=0;ke<3;ke++){let Ce=ke===0?P:ke===1?D:R,Xe=ke===0?D:ke===1?R:P;if(n[Ce+1]>de==n[Xe+1]>de)continue;if(n[Ce+1]>n[Xe+1]||n[Ce+1]===n[Xe+1]&&n[Ce]>n[Xe]){let xt=Ce;Ce=Xe,Xe=xt}let nt=n[Ce]+(n[Xe]-n[Ce])*(de-n[Ce+1])/(n[Xe+1]-n[Ce+1]);nt<we&&(we=nt),nt>ye&&(ye=nt)}if(ye!==-1/0)for(let ke=Math.max(0,Math.ceil((we-u)/o));ke<l;ke++){let Ce=u+ke*o;if(Ce>=ye)break;p===f&&_();let Xe=pe*l+ke;m[p]=Xe,x[p]=X-(ue*(Ce-W)+ae*(de-U))/me-s[2],h[p]=me/qe,g[p]=t[E/3],p++,M[Xe+1]++}}}for(let E=0;E<l*c;E++)M[E+1]+=M[E];let v=new Uint32Array(p),b=M.slice(0,l*c);for(let E=0;E<p;E++){let P=b[m[E]]++,D=M[m[E]];for(;P>D&&(x[v[P-1]]>x[E]||x[v[P-1]]===x[E]&&h[v[P-1]]>0&&h[E]<0);)v[P]=v[P-1],P--;v[P]=E}let w=new Uint32Array(l*c+1),y=new Float32Array(p),A=new Float32Array(p),z=new Float32Array(p),C=new Float32Array(p),L=new Uint8Array(p),O=new Uint8Array(p),N=0;for(let E=0;E<l*c;E++){w[E]=N;let P=0;for(let D=M[E];D<M[E+1];D++){let R=v[D];h[R]<0?P++===0&&(i&&N>w[E]&&x[R]-A[N-1]<=i?N--:(y[N]=x[R],z[N]=-h[R],L[N]=g[R])):P&&--P===0&&(A[N]=x[R],C[N]=h[R],O[N]=g[R],N++)}}return w[l*c]=N,{nx:l,ny:c,ox:u,oy:d,paso:o,tam:a,lo:s,ini:w,n:N,z0:y,z1:A,n0:z,n1:C,p0:L,p1:O}}var vm=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];function $_(n,e,t){let{nx:i,ny:s,paso:r,ini:a,n:o}=n,l=n.tam[2],c=new Float32Array(o),u=new Float32Array(o),d=new Float32Array(o),f=new Uint8Array(o);if(!e)c.set(n.z0.subarray(0,o)),u.set(n.z1.subarray(0,o)),d.set(n.n0.subarray(0,o)),f.set(n.p0.subarray(0,o));else for(let N=0;N<i*s;N++)for(let E=a[N],P=a[N+1]-1;E<a[N+1];E++,P--)c[E]=l-n.z1[P],u[E]=l-n.z0[P],d[E]=n.n1[P],f[E]=n.p1[P];let p=vm.map(([N,E])=>{let P=new Float32Array(o),D=N+E*i,R=(N&&E?Math.SQRT2:1)*r,W=1.2*R+bh,U=D>0;for(let X=0;X<i*s;X++){let k=U?i*s-1-X:X;for(let J=a[k];J<a[k+1];J++){let ce=c[J];if(ce<=Mh)continue;let B=Math.max(ce-R,Mh),$=k+D,te=-1,ue=W,ae=!1;for(let me=a[$];me<a[$+1];me++){if(c[me]<=B+.001&&u[me]>B){ae=!0;break}let qe=Math.abs(c[me]-ce);qe<=ue&&(ue=qe,te=me)}P[J]=ae?R/2:te<0?-R/2:P[te]>0?P[te]+R:P[te]-R}}return P}),m=r*r,x=e?-1:1,h=0,g=0,_=0,M=0,v=0,b=0,w=1/0,y=0,A=[],z=new Map,C=new Uint8Array(o);for(let N=0;N<s;N++)for(let E=N*i,P=0;P<i;P++,E++)for(let D=a[E];D<a[E+1];D++){let R=c[D];if(R<=Mh){if(R<=bh&&f[D]&&d[D]>.9999){b++;let k=n.ox+P*r,J=x*(n.oy+N*r),ce=z.get(J);ce?(k<ce[0]&&(ce[0]=k),k>ce[1]&&(ce[1]=k)):z.set(J,[k,k])}continue}let W=!0;for(let k of p)if(k[D]>0){W=!1;break}if(W&&(C[D]=1),d[D]<=ym)continue;let U=1/0,X=1/0;for(let k=0;k<8;k+=2){let J=p[k][D],ce=p[k+1][D],B=Math.abs(J)+Math.abs(ce);J>0&&ce>0?B<U&&(U=B):(J>0||ce>0)&&B<X&&(X=B)}U<=In.puente+.01?(g++,U>M&&(M=U)):X<=In.repisa+.01?_++:(h++,R<w&&(w=R),R>y&&(y=R),A.push(n.ox+P*r,x*(n.oy+N*r),R))}for(let N=0;N<i*s;N++)for(let E=a[N];E<a[N+1];E++)if(C[E]===1){let P=[[N,E]];C[E]=2;let D=!1,R=0;for(;R<P.length;){let[W,U]=P[R++];for(let[X,k]of vm){let J=W+X+k*i,ce=1.2*(X&&k?Math.SQRT2:1)*r+bh;for(let B=a[J];B<a[J+1];B++)Math.abs(c[B]-c[U])<=ce&&(C[B]?C[B]===1&&(C[B]=2,P.push([J,B])):D=!0)}}if(!D){v+=P.length;for(let[W,U]of P)if(d[U]<=ym){let X=W%i,k=(W-X)/i,J=c[U];J<w&&(w=J),J>y&&(y=J),A.push(n.ox+X*r,x*(n.oy+k*r),J)}}}let L=[t[0],t[1]],O=Z_(z,L);return{tam:n.tam.slice(),paso:r,suelo:e?-n.lo[2]-l:n.lo[2],soporte:h*m,isla:v*m,puente:g*m,repisa:_*m,luz:M,apoyo:b*m,...O,bajo:A.length?w:null,alto:A.length?y:null,zona:Float32Array.from(A)}}var Sm=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]);function Am(n){let e=n.sort((i,s)=>i[0]-s[0]||i[1]-s[1]),t=i=>{let s=[];for(let r of i){for(;s.length>1&&Sm(s.at(-2),s.at(-1),r)<=1e-9;)s.pop();s.push(r)}return s.pop(),s};return[...t(e),...t([...e].reverse())]}function Z_(n,e){let t=Am([...n].flatMap(([s,[r,a]])=>r===a?[[r,s]]:[[r,s],[a,s]]));if(t.length<3)return{margen:-1};let i=1/0;return t.forEach((s,r)=>{let a=t[(r+1)%t.length];i=Math.min(i,Sm(s,a,e)/Math.hypot(a[0]-s[0],a[1]-s[1]))}),{margen:i}}function J_(n,e,t=0){let i={};for(let[s,r]of V_){if(!e.includes(s)&&!e.includes(r))continue;let a=El(s),o=Tl(n.V,a),l=j_(o,n,t);for(let[c,u]of[[s,!1],[r,!0]])if(e.includes(c)){let d=El(c),f=[_m(d[0],n.centro),_m(d[1],n.centro)];i[c]={clave:c,...$_(l,u,f)}}}return Object.fromEntries(e.map(s=>[s,i[s]]))}var zi=n=>n.soporte>=In.soporte||n.isla>=In.isla?Math.max(n.soporte,n.isla):0,Xr=n=>!zi(n)&&n.soporte>=1,Em=n=>n.apoyo>=In.apoyo&&n.margen>=In.vuelco*n.tam[2],Th=n=>n.tam[2]>=60&&n.tam[2]>4*Math.min(n.tam[0],n.tam[1]);function Wr(n,[e,t],i=0){let s=r=>{let[a,o,l,c]=Al(n,r);return l-a<=e+.001&&c-o<=t+.001};if(s(i))return i;if(s(i+90))return(i+90)%360;for(let r=1;r<90;r++)for(let a of[i+r,i-r])if(s(a))return(a+360)%360;return null}function Al(n,e){let t=e*Math.PI/180,i=e%90?Math.cos(t):Math.round(Math.cos(t)),s=e%90?Math.sin(t):Math.round(Math.sin(t)),r=1/0,a=1/0,o=-1/0,l=-1/0;for(let[c,u]of n){let d=c*i-u*s,f=c*s+u*i;d<r&&(r=d),d>o&&(o=d),f<a&&(a=f),f>l&&(l=f)}return[r,a,o,l]}var wh=(n,e)=>[[0,0],[n,0],[n,e],[0,e]];function K_(n,{cabe:e=()=>!0,carga:t=null}={}){let i=n[Ja],s=f=>f.some(p=>p===i),r=Object.values(n),a=[],o=(f,p)=>{!p.length||p.length===r.length||(s(r)&&!s(p)&&a.push(f),r=p)};o("cabe",r.filter(e)),o("vuelca",r.filter(Em));let l=r.filter(f=>!zi(f));if(l.length)o("soportes",l);else if(s(r)){let f=r.filter(m=>zi(m)<zi(i)/2&&m.apoyo>=i.apoyo/2),p=Math.min(...f.map(zi));o("menos",f.length?f.filter(m=>zi(m)<=p*1.1):[i])}else{let f=Math.min(...r.map(zi));o("menos",r.filter(p=>zi(p)<=f*1.1))}o("estrecha",r.filter(f=>!Th(f))),t&&o("carga",r.filter(f=>t.includes(f.clave)));let c=Math.min(...r.map(f=>f.puente)),u=Math.max(5,.02*i.tam[0]*i.tam[1]);o("puentes",r.filter(f=>f.puente<=c+u||f===i&&(f.luz<=In.puenteLibre+.01||f.puente<=2*c)));let d=Math.min(...r.map(f=>f.tam[2]));return o("altura",r.filter(f=>f.tam[2]<=d+Math.max(.5,.1*d))),{clave:s(r)?Ja:r[0].clave,motivo:a[0]||""}}var Q_=(n,e)=>Mm(n)?[{nombre:"Bisagra montada",mallas:e.map((t,i)=>i)}]:e.map((t,i)=>({nombre:t,mallas:[i]}));function Tm(n,e,t){return Q_(n,t.map(i=>i.name)).map(i=>{let s=X_(i.mallas.map(a=>t[a])),r=Ka(n)==="siempre"?[Ja]:z_(n,e);return{...i,...s,medidas:J_(s,r,Mm(n)?1:0),contornos:{}}})}var wl=(n,e)=>n.contornos[e]||=Am((t=>{let i=[];for(let s=0;s<t.length;s+=3)i.push([t[s],t[s+1]]);return i})(Tl(n.V,El(e))));function wm(n,{id:e,values:t,bed:i,rotation:s=0,postura:r}){let a=(l,c)=>c.tam[2]<=i[2]+.001&&(Wr(wh(c.tam[0],c.tam[1]),i,s)!==null||Wr(wl(l,c.clave),i,s)!==null),o=n.map(l=>{let{clave:c,motivo:u}=Ka(e)?{clave:Ja,motivo:""}:K_(l.medidas,{cabe:m=>a(l,m),carga:H_[e]}),d=Ka(e)!=="siempre"&&r?.find(m=>m.cuerpo===l.nombre)?.arriba,f=Object.hasOwn(l.medidas,d||"")?d:c,p=l.medidas[f];return{nombre:l.nombre,mallas:l.mallas,clave:f,recomendada:c,manual:f!==c,motivo:u,cabe:a(l,p),giro:El(f),medidas:Object.values(l.medidas).map(({zona:m,...x})=>({...x,cabe:a(l,x),sostiene:Em(x),pide:zi(x)})),zona:zi(p)||Xr(p)?p.zona:null,volumen:l.volumen}});return{cuerpos:o,...e1(n,o,i,s)}}function e1(n,e,t,i=0){let[s,r]=t,a=In.separacion,o=[],l=e.map((x,h)=>{let g=wl(n[h],x.clave),_=x.cabe?Wr(g,t,i):null;return _===null&&o.push(h),{i:h,puntos:g,z:n[h].medidas[x.clave].suelo,giros:_===null?[i%360]:[_,...Wr(g,t,(_+90)%360)===(_+90)%360?[(_+90)%360]:[]]}}),c=(x,h,g,_)=>{let[M,v]=Al(x.puntos,h);return{cuerpo:x.i,giro:h,x:g-M,y:_-v,z:-x.z||0}};if(!o.length&&e.every(x=>x.clave===Ja)&&l.every(x=>x.giros[0]===i%360)){let x=l.map(v=>Al(v.puntos,i)),h=[0,1].map(v=>Math.min(...x.map(b=>b[v]))).concat([2,3].map(v=>Math.max(...x.map(b=>b[v])))),g=h[2]-h[0],_=h[3]-h[1],M=(v,b)=>v[0]-b[2]>=a-.05||b[0]-v[2]>=a-.05||v[1]-b[3]>=a-.05||b[1]-v[3]>=a-.05;if(g<=s+.001&&_<=r+.001&&x.every((v,b)=>x.every((w,y)=>y<=b||M(v,w))))return{placas:[l.map((v,b)=>c(v,i%360,(s-g)/2+x[b][0]-h[0],(r-_)/2+x[b][1]-h[1]))],fuera:o}}let u=x=>e[x.i].nombre,d=l.filter(x=>!o.includes(x.i)),f=null,p=(x,h)=>{let[g,_,M,v]=Al(x.puntos,h);return[M-g,v-_]};for(let x of[h=>h.giros[0],h=>h.giros.at(-1),h=>h.giros.toSorted((g,_)=>p(h,g)[1]-p(h,_)[1])[0],h=>h.giros.toSorted((g,_)=>p(h,g)[0]-p(h,_)[0])[0]]){let h=d.map(_=>{let M=x(_),[v,b]=p(_,M);return{d:_,g:M,w:v,h:b}}).sort((_,M)=>M.h-_.h||M.w-_.w||(u(_.d)<u(M.d)?-1:1)),g=[];for(let _ of h){let M=!1;for(let v of g){for(let b of v)if(b.ancho+a+_.w<=s+.001&&_.h<=b.h+1e-6){b.ancho+=a+_.w,b.l.push(_),M=!0;break}if(!M&&v.reduce((b,w)=>b+w.h+a,0)+_.h<=r+.001&&(v.push({h:_.h,ancho:_.w,l:[_]}),M=!0),M)break}M||g.push([{h:_.h,ancho:_.w,l:[_]}])}(!f||g.length<f.length)&&(f=g)}let m=f.map(x=>{let h=(r-x.reduce((g,_)=>g+_.h+a,-a))/2;return x.flatMap(g=>{let _=(s-g.ancho)/2,M=g.l.map(v=>{let b=c(v.d,v.g,_,h+(g.h-v.h)/2);return _+=v.w+a,b});return h+=g.h+a,M})});for(let x of o){let h=l[x],g=h.giros[0],[_,M]=p(h,g);m.push([c(h,g,(s-_)/2,(r-M)/2)])}return{placas:m,fuera:o}}function Ch({vertices:n,triangles:e,normals:t,name:i},s,r){let a=r.giro*Math.PI/180,o=r.giro%90?Math.cos(a):Math.round(Math.cos(a)),l=r.giro%90?Math.sin(a):Math.round(Math.sin(a)),[c,u,d]=s.giro,f=[c.map((x,h)=>x*o-u[h]*l),c.map((x,h)=>x*l+u[h]*o),d],p=[r.x,r.y,r.z],m=Tl(n,f);for(let x=0;x<m.length;x++){let h=x%3,g=m[x]+p[h];m[x]=h===2&&Math.abs(g)<.001?0:g}return{name:i,vertices:m,triangles:e,...t?{normals:Tl(t,f)}:{},giro:f,origen:p}}var qt=(n,e,t,i=!1)=>({s:[n,e,t],redonda:i}),Cl=n=>[qt(n.length,n.width,n.height)],Cm=n=>({...n,lados:!0}),Rm=n=>n.mount==="Orejetas"?16:0,t1={casquillo:n=>[qt(n.outer,n.outer,n.height,!0)],arandela:n=>[qt(n.outer,n.outer,n.height,!0)],hex:n=>[Cm(qt(n.flat,2*n.flat/Math.sqrt(3),n.height))],placa:n=>[qt(n.cols*n.pitch,n.rows*n.pitch,n.height)],llavero:n=>{let e=Dr(n.text,n.font);return[qt(e.w+14,Math.max(12,e.l+6),n.height+(n.mode==="Relieve"?n.depth:0))]},viga:Cl,escuadra:Cl,organizador:Cl,corredera:Cl,puente:n=>[qt(n.span+8+n.height*Math.tan(n.angle*Math.PI/180),10,n.height+4)],abrazadera:n=>{let e=n.tube/2+n.gap,t=e+n.wall;return[qt(2*t,t+Math.sqrt(t*t-(.55*e)**2),n.width)]},caja:n=>[qt(n.length+Rm(n),n.width,n.height)],carcasa:(n,e)=>{let t=ci(e||[ys()],n.margin,n.wall);return[qt(t.W+Rm(n),t.D,n.wall+n.stand+Math.max(...t.parts.map(i=>i.component.h))+n.headroom)]},bisagra:n=>{let e=n.pin/2+n.gap+n.wall;return[qt(2*(e+n.leaf)+n.gap,2*e,n.height)]},engranaje:n=>[n.teeth,n.mate].map(e=>qt(n.module*(e+2),n.module*(e+2),n.height,!0)),termica:n=>{let{W:e,D:t,H:i}=bi(n);return[qt(e,t+(n.mount==="Orejetas"?17:0),i)]},garita:n=>[qt(n.dia,n.dia,Math.max(n.spacing,n.skirt+n.thick),!0)],carril:n=>[qt(n.rail+2*(n.gap+n.spring),2.8+n.arm+n.lip+n.gap+2.6,n.width)],calibre:n=>[qt(62,25,n.height+.4),qt(5,5,n.height+7,!0)],libre:n=>[n.base==="Cilindro"?qt(n.outer,n.outer,n.height,!0):Cm(n.base==="Hex\xE1gono"?qt(2*n.flat/Math.sqrt(3),n.flat,n.height):qt(n.length,n.width,n.height))]},n1=(n,e,t)=>t1[n](e,t);function Im({s:[n,e,t],redonda:i,lados:s},r){let a=(o,l,c)=>c<=r[2]+1e-6&&(i?Math.max(o,l)<=Math.min(r[0],r[1])+1e-6:Wr(wh(o,l),r)!==null);return a(n,e,t)||!!s&&(a(n,t,e)||a(e,t,n))}var Ih=(n,e)=>n1(n.id,{...n.values,...e},n.placements),Rh=(n,e)=>Ih(n,e).flatMap(t=>t.s);function Ph(n,e){if(typeof n.max!="number"||!Object.hasOwn(e.values,n.id))return n.max;let t=Math.round((n.max-n.min)/n.step),i=c=>Math.round((n.min+c*n.step)*1e6)/1e6,s=Ih(e,{[n.id]:n.min}),r=s.map(c=>Im(c,e.bed)),a=c=>Ih(e,{[n.id]:c}).every((u,d)=>r[d]?Im(u,e.bed):u.s.every((f,p)=>f<=e.bed[p]+1e-6||f<=s[d].s[p]+1e-6));if(a(n.max))return n.max;let o=0,l=t;for(;l-o>1;){let c=o+l>>1;a(i(c))?o=c:l=c}return i(o)}function Pm(n,e,t,i){let s=Math.ceil(Math.max(...Rh(e,{})));return Rh(e,{[n.id]:n.max}).some((a,o)=>Math.abs(a-Rh(e,{[n.id]:n.min})[o])>1e-6)?{min:n.min,max:t}:{min:Math.min(i,Math.max(n.min,-s)),max:Math.max(i,Math.min(t,Math.max(s,n.min+n.step)))}}var Dm=n=>"Es lo que cabe en la cama de "+(n.plate==="Personalizada"?"tu impresora":"la "+n.plate)+", de "+n.bed.map(oe).join(" \xD7 ")+" mm, girando la pieza si hace falta. Las dem\xE1s cotas tambi\xE9n cuentan.",Lm=n=>Jn(n.id,n.values).params.some(e=>e.antes!==void 0&&Math.abs(n.values[e.id])>e.antes);var Ss=n=>oe(Math.round(n*10)/10)+" mm",Qa=n=>oe(Math.round(n))+" mm\xB2",Um=(n,e)=>{let t=bm(n,e.id,e.values);return t.startsWith("lado")||t.startsWith("arista")?"el "+t:"la cara "+t},Nm=(n,e)=>"Apoyada en "+Um(n,e).replace("el arista","la arista"),Rl={cabe:"porque as\xED cabe en la impresora",vuelca:"porque en la postura del dise\xF1o se caer\xEDa",soportes:"porque no necesita soportes",menos:"porque necesita menos soporte",estrecha:"porque en la postura del dise\xF1o queda alta y estrecha",carga:"porque as\xED las capas resisten mejor la carga",altura:"porque queda m\xE1s baja y tarda menos"},Il="Es una pieza alta y estrecha: puede despegarse al imprimir. A\xF1ade un borde de adherencia.",Om=n=>(n.alto-n.bajo<1?"a "+Ss(n.bajo):"entre "+oe(Math.round(n.bajo*10)/10)+" y "+Ss(n.alto))+" de altura";function i1(n,e){let t=n.medidas.find(c=>c.clave===n.clave),i=n.medidas.find(c=>c.clave==="+Z"),s=[],r=Ka(e.id),a="bien",o=c=>{a="mal",s.push(c)},l=c=>{a==="bien"&&(a="aviso"),s.push(c)};if(r==="siempre"&&e.id==="puente")return s.push("Postura fija: sus voladizos son el ensayo. Impr\xEDmela sin soportes."),t.cabe||o("No cabe en la impresora."),t.sostiene||l("Se apoya en poca superficie. A\xF1ade un borde de adherencia."),{estado:a,frases:s};if(t.cabe||o(n.medidas.some(c=>c.cabe)?"En esta postura no cabe en la impresora.":"No cabe en la impresora en ninguna postura."),r==="siempre"?s.push("Se imprime montada, de una vez y sin girar. La holgura entre sus piezas no lleva soportes."):r==="ensayo"?(n.manual?l:c=>s.push(c))(n.manual?"Has cambiado lo que mide el ensayo: la fuerza ya no act\xFAa igual sobre las capas.":"La postura forma parte del ensayo."):n.manual&&s.push(Nm(n.clave,e)+". La has cambiado a mano."),!t.sostiene&&t.cabe&&(n.manual&&n.medidas.some(c=>c.cabe&&c.sostiene)?o:l)(n.manual?"As\xED no se sostiene: se caer\xEDa al imprimir.":"Se apoya en poca superficie. A\xF1ade un borde de adherencia."),t.pide){l("Necesita soportes: "+Qa(t.pide)+", "+Om(t)+". Es la zona naranja de la vista.");let c=n.medidas.filter(d=>d.cabe&&d.sostiene);c.some(d=>!d.pide)?n.manual&&s.push("La postura recomendada no los necesita."):n.medidas.length>1&&s.push("Ninguna postura los evita"+(c.every(d=>d.pide>=t.pide*.95)?"; esta es la que menos pide.":n.manual?".":"; las que piden menos se apoyan peor o apenas mejoran."));let u=s1(n,e);u&&s.push(u)}else if(!r&&!n.manual&&t.cabe){let c=Xr(t),u=n.motivo==="puentes"?"porque evita un puente de "+Ss(i.luz):Rl[n.motivo]||Rl.soportes;s.push(Nm(n.clave,e)+" "+(c&&u===Rl.soportes?"porque casi no necesita soportes":u)+"."+(u===Rl.soportes?n.motivo==="soportes"?" En la postura del dise\xF1o pedir\xEDa "+Qa(i.pide)+".":"":c?"":" No necesita soportes."))}else Xr(t)||s.push("No necesita soportes.");return Xr(t)&&l("Quedan "+Qa(t.soporte)+" en el aire, "+Om(t)+": m\xEDralos en la previsualizaci\xF3n de Bambu Studio."),t.luz>In.puenteLibre+.01&&l("Tiene un puente de "+Ss(t.luz)+": m\xEDralo en la previsualizaci\xF3n de Bambu Studio."),Th(t)&&l(Il),{estado:a,frases:s}}function s1(n,e){let t=e.values;if(e.id==="garita"){let c=Math.ceil(t.thick+8.81);return"Con un desnivel del alero de 8 mm"+(t.spacing<t.thick+8.81?" y un paso vertical de "+c+" mm":"")+" no har\xEDan falta."}if(e.id==="caja")return t.window>In.puente?"Con una ventana de "+In.puente+" mm de ancho o menos no har\xEDan falta.":"";if(e.id==="termica")return"Ninguna cota los evita: son las dos repisas donde se apoya la tapa interior.";if(e.id!=="libre"||!n.zona)return"";let i=[];for(let c=0;c<n.zona.length;c+=3*Math.max(1,Math.floor(n.zona.length/3e3)))i.push(r1(n,n.zona[c],n.zona[c+1],n.zona[c+2]));let s={cuantos:0};for(let c of Ht(t)){let u=Vn(t,c),d=sr(t,u),f=hi(t,u),p=u.rise??u.carve??(u.type==="Pesta\xF1a"?1e3:0),m=Mi(u)?[0,p]:[-1e4,0],x=i.filter(h=>{let g=h.map((b,w)=>b-d.o[w]),[_,M,v]=[d.u,d.v,d.n].map(b=>b[0]*g[0]+b[1]*g[1]+b[2]*g[2]);return v>=m[0]-1&&v<=m[1]+1&&f.some(b=>Math.abs(_-b.x)<=(b.r??b.w/2)+1&&Math.abs(M-b.y)<=(b.r??b.l/2)+1)}).length;x>s.cuantos&&(s={cuantos:x,n:c,o:u})}if((t.bottom==="Redondeo"&&i.filter(c=>c[2]<=t.bottomR).length)>s.cuantos)return n.clave==="+Z"?"Los pide el redondeo del borde inferior: con un chafl\xE1n no har\xEDan falta ah\xED.":"Los pide el redondeo del borde inferior (ahora "+Ss(t.bottomR)+"). Se reducen con menos tama\xF1o.";if(s.cuantos<i.length/4)return"";let{o:a,n:o}=s,l="Los pide sobre todo \xAB"+Dt(t,o)+"\xBB. ";return a.type==="Pesta\xF1a"?l+"Se reducen con un gancho menor o cambiando la pesta\xF1a de cara.":a.type==="Texto"&&!Mi(a)||!Mi(a)?l+"Se reducen con un hueco m\xE1s estrecho: hasta "+In.puente+" mm se salva como puente.":l+"Se reducen con menos altura (ahora "+Ss(a.rise??a.carve)+"): hasta "+oe(In.repisa)+" mm no hacen falta."}function r1(n,e,t,i){let s=n.medidas.find(a=>a.clave===n.clave),r=i+s.suelo;return[0,1,2].map(a=>n.giro[0][a]*e+n.giro[1][a]*t+n.giro[2][a]*r)}function a1(n){return[...n.cabe?n.sostiene?[n.pide?"soportes "+Qa(n.pide):Xr(n)?Qa(n.soporte)+" en el aire":n.luz>In.puenteLibre+.01?"puente de "+Ss(n.luz):"sin soportes"]:["no se sostiene"]:["no cabe"],Ss(n.tam[2])+" de alto"].join(" \xB7 ")}function o1(n,e,t){if(t!=="X1 / P1")return!1;let i=[[0,0],[18,0],[18,28],[0,28]];return n.some(s=>{let r=s.giro*Math.PI/180,a=Math.cos(r),o=Math.sin(r),l=e[s.cuerpo].map(([u,d])=>[u*a-d*o+s.x,u*o+d*a+s.y]);return[[1,0],[0,1],...l.map((u,d)=>{let f=l[(d+1)%l.length];return[f[1]-u[1],u[0]-f[0]]})].every(([u,d])=>{let f=l.map(([m,x])=>m*u+x*d),p=i.map(([m,x])=>m*u+x*d);return Math.min(...f)<Math.max(...p)-1e-6&&Math.min(...p)<Math.max(...f)-1e-6})})}function Fm(n,e){let t=wm(n,e),i=t.cuerpos.map((s,r)=>wl(n[r],s.clave));for(let s of t.cuerpos){s.texto=i1(s,e);for(let r of s.medidas)r.resumen=a1(r),r.cara=Um(r.clave,e)}for(let s of t.placas.flat())!t.fuera.includes(s.cuerpo)&&s.giro!==(e.rotation||0)%360&&t.cuerpos[s.cuerpo].texto.frases.push("Girada "+oe(s.giro)+"\xB0 sobre la cama para que quepa.");return t.esquinas=t.placas.map(s=>o1(s,i,e.plate)),t}var wt=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i},l1={bien:["\u2713","Bien"],aviso:["\u25B2","Atenci\xF3n"],mal:["\u2717","Problema"]};function Bm({host:n,cambiar:e,verPlaca:t,verZona:i}){let s=wt("section","para-imprimir");s.id="paraImprimir",s.setAttribute("aria-labelledby","tituloImprimir");let r=wt("h3",void 0,"Para imprimir"),a=wt("div","placas"),o=wt("button",void 0,"\u2039"),l=wt("strong"),c=wt("button",void 0,"\u203A"),u=wt("div");r.id="tituloImprimir",o.setAttribute("aria-label","Placa anterior"),c.setAttribute("aria-label","Placa siguiente"),l.setAttribute("role","status"),o.onclick=()=>t(-1),c.onclick=()=>t(1),a.append(o,l,c);let d=wt("div","cabecera");d.append(r,a),s.append(d,u),n.append(s);let f="";function p(){s.setAttribute("aria-busy","true"),a.hidden=!0,u.replaceChildren(wt("p",void 0,"Buscando la mejor postura\u2026"))}function m(g,_){let M=document.activeElement?.closest?.("#paraImprimir")&&document.activeElement.dataset.foco;s.setAttribute("aria-busy","false"),a.hidden=g.placas.length<2,l.textContent="Placa "+(_+1)+" de "+g.placas.length,o.disabled=_===0,c.disabled=_===g.placas.length-1;let v=[];for(let b of g.placas[_]){let w=g.cuerpos[b.cuerpo],y=v.find(A=>A.c.clave===w.clave&&A.c.texto.frases.join()===w.texto.frases.join()&&A.c.medidas.every((z,C)=>z.resumen===w.medidas[C].resumen));y?y.nombres.push(w.nombre):v.push({c:w,nombres:[w.nombre]})}u.replaceChildren(...v.map(b=>h(b,g)),...g.esquinas[_]?[x("Ocupa la esquina delantera izquierda, de 18 \xD7 28 mm, donde la X1 y la P1 no imprimen. Mu\xE9vela o g\xEDrala en Bambu Studio.")]:[]),M&&u.querySelector('[data-foco="'+CSS.escape(M)+'"]')?.focus()}let x=g=>wt("p","aviso-cota",g);function h({c:g,nombres:_},M){_.sort((E,P)=>E.localeCompare(P,"es",{numeric:!0}));let v=wt("div","postura"),b=_.length>1?_.slice(0,-1).join(", ")+" y "+_.at(-1):_[0],[w,y]=l1[g.texto.estado],[A,...z]=g.texto.frases;v.dataset.estado=g.texto.estado;let C=wt("div","actions"),L;M.cuerpos.length>1&&v.append(wt("h4",void 0,b));let O=wt("p","titular"),N=wt("span","marca",w);if(N.setAttribute("role","img"),N.setAttribute("aria-label",y),O.append(N,wt("span",void 0,A)),v.append(O),z.length&&v.append(wt("p","detalle",z.join(" "))),g.zona){let E=wt("button",void 0,"Ver la zona");E.dataset.foco="zona-"+_[0],E.onclick=i,C.append(E)}if(g.medidas.length>1){let E=wt("details"),P=wt("summary",void 0,"Comparar y cambiar la postura"),D=wt("fieldset"),R=wt("legend",void 0,"Cara que va sobre la cama");P.dataset.foco="abrir-"+_[0],E.open=f===_[0],E.ontoggle=()=>{E.isConnected&&(f=E.open?_[0]:f===_[0]?"":f)},D.append(R);for(let W of g.medidas){let U=wt("label"),X=wt("input"),k=wt("span",void 0,W.cara.replace(/^(la cara|el arista|el) /,"").replace(/^./,ce=>ce.toUpperCase())),J=wt("small",void 0,W.resumen);X.type="radio",X.name="postura-"+_[0],X.checked=W.clave===g.clave,X.dataset.foco="p-"+_[0]+W.clave,X.onchange=()=>e(_,W.clave===g.recomendada?null:W.clave),W.clave===g.recomendada&&k.append(wt("em",void 0," \xB7 recomendada")),U.append(X,k,J),D.append(U)}if(E.append(P,D),g.manual){let W=wt("button",void 0,"Volver a la recomendada");W.dataset.foco="abrir-"+_[0],W.onclick=()=>e(_,null),C.append(W)}L=E}return C.childElementCount&&v.append(C),L&&v.append(L),v}return{esperar:p,mostrar:m}}var qr={"X1 / P1":[256,256,256],A1:[256,256,256],"A1 mini":[180,180,180],"H2D \xB7 una boquilla":[325,320,325]},km=1e5,c1=new Set(["rows","cols","teeth","mate","count"]);function Dh(n){let e=n.id.replace(/^op\d+_/,"");return["angle","pressure","ventA","wallA","ang"].includes(e)?"deg":c1.has(e)?"1":typeof n.value=="number"?"mm":null}var eo=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),Pl=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t;function Bt(n,e,t){if(!n)throw new Error(e+" \xB7 "+t)}function u1(n,e){if(n==="caja"&&Ha(n,e,e.length,e.width),n==="caja"&&e.pcb==="Cuatro postes"){let t=e.length-2*e.wall-5,i=e.width-2*e.wall-5;e.pitchX>t&&je("pitchX length wall pcb","El paso X de "+oe(e.pitchX)+" mm supera los "+oe(t)+" mm disponibles para los postes."),e.pitchY>i&&je("pitchY width wall pcb","El paso Y de "+oe(e.pitchY)+" mm supera los "+oe(i)+" mm disponibles para los postes."),e.wall+e.stand+3>=e.height&&je("stand height wall pcb","Fondo, poste y reserva suman "+oe(e.wall+e.stand+3)+" mm. Deben quedar por debajo de "+oe(e.height)+" mm.")}if(n==="caja"&&e.window>0&&(e.window>=e.width-2*e.wall&&je("window width wall","La ventana de "+oe(e.window)+" mm debe ser menor que el ancho interior de "+oe(e.width-2*e.wall)+" mm."),e.windowH>e.height-3*e.wall&&je("windowH height wall window","La altura de ventana es "+oe(e.windowH)+" mm. El m\xE1ximo con este fondo y paredes es "+oe(e.height-3*e.wall)+" mm.")),n==="engranaje"){let t=Math.min(e.teeth,e.mate),i=lh(e).minTeeth;t<i&&je("teeth mate pressure","La rueda menor tiene "+t+" dientes. Con "+e.pressure+"\xB0 se necesitan al menos "+i+".");let s=e.shaft/2,r=s+(e.key==="Chavetero"?e.keyD:0)+1,a=e.module*(t/2-1.25);r>=a&&je("shaft keyD key module teeth mate","El alojamiento necesita "+oe(r)+" mm de radio. Debe quedar por debajo del radio de pie de "+oe(a)+" mm."),e.key==="Eje en D"&&e.keyD>=s&&je("keyD shaft key","El plano D de "+oe(e.keyD)+" mm debe ser menos profundo que el radio del eje de "+oe(s)+" mm.")}}var zm=n=>typeof n=="string"&&!!Jn(n);function As(n){if(Bt(eo(n),"Dise\xF1o","Se esperaba un objeto JSON de Cotas3D."),n.format==="cotas3d-reto-1")throw new Error("Has elegido un reto docente. \xC1brelo en Ejercicios o elige el JSON de una pieza.");n.pieza_id!==void 0&&(Bt(zm(n.id)&&n.cad==="freecad"&&typeof n.pieza_id=="string"&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(n.pieza_id),"pieza_id","Identidad CAD no v\xE1lida."),Bt(n.revision_cad===void 0||Number.isInteger(n.revision_cad)&&n.revision_cad>=0,"revision_cad","Revisi\xF3n CAD no v\xE1lida.")),Bt(n.schema===1,"schema","Se admite la versi\xF3n 1 del formato de dise\xF1o."),Bt(n.units===void 0||n.units==="mm","units","Las longitudes del dise\xF1o deben expresarse en mm."),Bt(n.templateRevision===void 0||n.templateRevision===1,"templateRevision","Revisi\xF3n geom\xE9trica desconocida."),Bt(zm(n.id),"id","Plantilla desconocida. Elige una de las 19 plantillas o una pieza nueva."),Bt(eo(n.values),"values","Faltan las cotas de la plantilla.");let e=Jn(n.id,n.values);n={...n,values:Sl(e,n.values)};for(let t of e.params){let i=n.values[t.id],s="values."+t.id;Bt(Object.hasOwn(n.values,t.id),s,"Falta "+t.label+".")}if(xm(e,n.values),u1(e.id,n.values),Bt(typeof n.plate=="string"&&(Object.hasOwn(qr,n.plate)||n.plate==="Personalizada"),"plate","Impresora desconocida."),Bt(Array.isArray(n.bed)&&n.bed.length===3&&n.bed.every(t=>Pl(t,10,1e3)),"bed","Indica tres dimensiones entre 10 y 1000 mm."),Bt(Pl(n.rotation,0,360),"rotation","El giro de impresi\xF3n debe estar entre 0 y 360\xB0."),Bt(Pl(n.tolerance,0,1),"tolerance","La holgura diametral debe estar entre 0 y 1 mm."),Bt([.2,.4,.6,.8].includes(n.nozzle),"nozzle","Selecciona una boquilla de 0.2, 0.4, 0.6 o 0.8 mm."),Bt(Pl(n.layer,.05,.6),"layer","Indica una altura de capa entre 0.05 y 0.6 mm."),Bt(["PLA","PETG","ABS/ASA","TPU"].includes(n.material),"material","Material de impresi\xF3n desconocido."),n.postura!==void 0&&(Bt(Array.isArray(n.postura)&&n.postura.length<=40&&n.postura.every(t=>eo(t)&&typeof t.cuerpo=="string"&&t.cuerpo.length>0&&t.cuerpo.length<=60&&typeof t.arriba=="string"&&/^([+-][XYZ]|(30|150|210|330)°)$/.test(t.arriba)),"postura","La postura de impresi\xF3n no es v\xE1lida."),n.postura=n.postura.map(({cuerpo:t,arriba:i})=>({cuerpo:t,arriba:i}))),n.id==="carcasa"){Bt(Array.isArray(n.placements),"placements","Falta la lista de componentes medidos.");for(let[s,r]of n.placements.entries()){Bt(eo(r)&&eo(r.component),"placements["+s+"]","Falta la ficha del componente.");let a=r.component;Bt(a.id===void 0||typeof a.id=="string","placements["+s+"].component.id","El identificador debe ser texto."),Bt(a.window===void 0||typeof a.window=="boolean","placements["+s+"].component.window","Usa verdadero o falso.")}let{W:t,D:i}=ci(n.placements,n.values.margin,n.values.wall);Ha(n.id,n.values,t,i)}return{...n,...n.id==="libre"?{values:Hr(n.values)}:{},bed:[...qr[n.plate]??n.bed]}}function Gm(n){Bt(new TextEncoder().encode(n).length<=km,"Archivo","El dise\xF1o supera 100 kB.");let e;try{e=JSON.parse(n.replace(/^\uFEFF/,""))}catch{throw new Error("El archivo no contiene JSON v\xE1lido. Comprueba que se ha descargado completo.")}return As(e)}function Lh(n){let e=As(n),t=JSON.stringify({...e,units:"mm",templateRevision:1},null,2);return Bt(new TextEncoder().encode(t).length<=km,"Archivo","El dise\xF1o supera 100 kB al guardarse."),t}import{PROJECT as Hm}from"./js/config.js";var Dl=/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(Hm.goatCounterSite);function ar(n,e=!0){if(!Dl||!navigator.onLine||navigator.doNotTrack==="1")return;let t=new URLSearchParams({p:n,e:e?"1":"0",rnd:String(Math.random())}),i=new Image;i.referrerPolicy="no-referrer",i.src="https://"+Hm.goatCounterSite+".goatcounter.com/count?"+t}var h0=p_(u0(),1);var d0=["plate","rotation","layer","nozzle","material","tolerance"];function f0(n,e){let t=Jn(n.id,n.values),i=n.id==="libre"?im(n.values):Object.fromEntries(t.params.filter(o=>n.values[o.id]!==o.value).map(o=>[o.id,n.values[o.id]])),s={id:n.id,values:i,...Object.fromEntries(d0.map(o=>[o,n[o]]))};n.pieza_id&&n.cad&&(s.pieza_id=n.pieza_id,s.cad=n.cad,Number.isInteger(n.revision_cad)&&(s.revision_cad=n.revision_cad)),n.analysis&&(s.analysis=p0(n.analysis)),n.plate==="Personalizada"&&(s.bed=n.bed),n.id==="carcasa"&&(s.placements=n.placements),n.postura&&(s.postura=n.postura);let r=new TextEncoder().encode(JSON.stringify(s));if(r.length>9e3)throw Error("El dise\xF1o es demasiado grande para un enlace. Comp\xE1rtelo en JSON.");let a=new URL("./",e);return a.hash="d1="+btoa(String.fromCharCode(...r)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,""),a.href}function p0(n){return Object.fromEntries(["up","fill","loops","density","flow","delay","skins","L","a","b","h","F","target","support","mat","axis","designMaterial"].filter(t=>typeof n?.[t]=="string"&&n[t].length<=40).map(t=>[t,n[t]]))}function m0(n,e,t){if(!n.startsWith("#d1="))return null;if(n.length>12100)throw Error("El enlace supera el tama\xF1o admitido.");let i=atob(n.slice(4).replaceAll("-","+").replaceAll("_","/")),s=JSON.parse(new TextDecoder().decode(Uint8Array.from(i,o=>o.charCodeAt(0)))),r=typeof s.id=="string"&&Jn(s.id);if(!r)throw Error("Plantilla desconocida.");let a=e(r);a.values=s.id==="libre"?Hr(s.values):Object.fromEntries(r.params.map(o=>[o.id,s.values?.[o.id]??o.value]));for(let o of d0)Object.hasOwn(s,o)&&(a[o]=s[o]);return s.pieza_id&&(a.pieza_id=s.pieza_id,a.cad=s.cad,s.origen==="creacion_cad"&&(a.cotas_cad={...a.values}),Number.isInteger(s.revision_cad)&&(a.revision_cad=s.revision_cad)),s.analysis&&(a.analysis=p0(s.analysis)),a.plate==="Personalizada"&&(a.bed=s.bed),r.id==="carcasa"&&(a.placements=s.placements),Object.hasOwn(s,"postura")&&(a.postura=s.postura),t(a)}function g0(n,e){let t=new h0.default(-1,1);t.addData(e),t.make();let i=t.getModuleCount(),s=5;n.width=n.height=(i+8)*s;let r=n.getContext("2d");r.fillStyle="white",r.fillRect(0,0,n.width,n.height),r.fillStyle="#11282c";for(let a=0;a<i;a++)for(let o=0;o<i;o++)t.isDark(a,o)&&r.fillRect((o+4)*s,(a+4)*s,s,s)}import{PROJECT as Xf}from"./js/config.js";var Fh={CONTORNO:.5,OCULTAS:.25,EJES:.18,COTAS:.25,CORTE:.5,RAYADO:.18,ROTULO:.25,MARCO:.5},Ol={OCULTAS:[2,1],EJES:[6,1,1,1]},ze=n=>Number(n.toFixed(3)).toLocaleString("es-ES",{maximumFractionDigits:3,useGrouping:!1}),Ul=n=>n>=1?n+":1":"1:"+Math.round(1/n);function Fl(n,e,t){let i=t.format==="A3",s=t.orient==="Vertical",r=(i?[420,297]:[297,210])[s?1:0],a=(i?[420,297]:[297,210])[s?0:1],[[o,l,c],[u,d,f]]=n.bounds,p=u-o,m=d-l,x=f-c,h=e.values,g=e.id,_=t.side,M=p+(_?m:0),v=B=>M*B+(_?66:42)<=r-30&&(m+x)*B+62<=a-60,b=t.scale==="auto"?[10,5,2,1,.5,.2,.1,.05].find(v):Number(t.scale);if(!b||!v(b))throw Error("Las vistas no caben a esa escala. Usa escala autom\xE1tica, cambia de orientaci\xF3n o elige A3.");let w=[],y=(B,$,te="COTAS")=>w.push({kind:"line",a:B,b:$,layer:te}),A=(B,$,te,ue=3,ae="ROTULO")=>w.push({kind:"text",a:[B,$],value:String(te),size:ue,layer:ae}),z=(B,$,te,ue,ae)=>{y([B,$],[B+te,$],ae),y([B+te,$],[B+te,$+ue],ae),y([B+te,$+ue],[B,$+ue],ae),y([B,$+ue],[B,$],ae)},C=20+(r-30-M*b-(_?30:0))/2+(_?m*b+30:0),L=56+(a-60-(m+x)*b-62)/2+10,O=L+m*b+30,N=(B,$)=>[C+(B-o)*b,L+($-l)*b],E=(B,$)=>[C+(B-o)*b,O+($-c)*b];function P(B,$){for(let te of["OCULTAS","CONTORNO"])for(let ue of n.views[B])ue.layer!==te||te==="OCULTAS"&&!t.hidden||(ue.kind==="line"?y($(...ue.a),$(...ue.b),te):w.push({kind:"circle",layer:te,c:$(...ue.c),r:ue.r*b}))}function D(B,$,te){y(B,[B[0]+1.65*$+.44*te,B[1]+1.65*te-.44*$]),y(B,[B[0]+1.65*$-.44*te,B[1]+1.65*te+.44*$])}function R(B,$,te,ue,ae){let me=te+ue,qe=Math.sign(ue);for(let De of[B,$])y([De,te+qe],[De,me+qe]);y([B,me],[$,me]),D([B,me],1,0),D([$,me],-1,0),A((B+$)/2-ae.length*.8,me+1,ae,2.8,"COTAS")}function W(B,$,te,ue,ae){let me=B+ue,qe=Math.sign(ue);for(let De of[$,te])y([B+qe,De],[me+qe,De]);y([me,$],[me,te]),D([me,$],0,1),D([me,te],0,-1),A(me+1,($+te)/2+.5,ae,2.8,"COTAS")}let U=[],X=g==="placa",k=g==="calibre"&&t.index===1,J=["arandela","casquillo"].includes(g)||k||g==="libre"&&h.base==="Cilindro";if(P("top",N),X){let B=Array.from({length:h.cols},(ue,ae)=>(ae+.5)*h.pitch),$=(h.sink-h.bore)/2;for(let ue=0;ue<=B.length;ue++){let ae=B[ue-1],me=B[ue],qe=[[ae===void 0?0:ae+h.bore/2,0],[me===void 0?p:me-h.bore/2,0],[me===void 0?p:me-h.bore/2,h.height-$],[me===void 0?p:me-h.sink/2,h.height],[ae===void 0?0:ae+h.sink/2,h.height],[ae===void 0?0:ae+h.bore/2,h.height-$]].map(Be=>E(...Be));for(let Be=0;Be<qe.length;Be++)y(qe[Be],qe[(Be+1)%qe.length],"CONTORNO");let De=qe.map(([Be,Ye])=>Ye-Be);for(let Be=Math.ceil(Math.min(...De)/2.8)*2.8;Be<Math.max(...De);Be+=2.8){let Ye=[];qe.forEach((ie,pe)=>{let de=qe[(pe+1)%qe.length],we=ie[1]-ie[0]-Be,ye=de[1]-de[0]-Be;if(we>0!=ye>0){let ke=we/(we-ye);Ye.push(ie.map((Ce,Xe)=>Ce+ke*(de[Xe]-Ce)))}}),Ye.length>=2&&y(Ye[0],Ye[1],"RAYADO")}}for(let ue of B){let[ae]=N(ue,0);y([ae,O-1.5],[ae,O+x*b+1.5],"EJES"),y([ae,L-1],[ae,L+m*b+1],"EJES")}for(let ue=0;ue<h.rows;ue++){let[,ae]=N(0,(ue+.5)*h.pitch);y([C-1,ae],[C+p*b+1,ae],"EJES")}let te=N(0,h.pitch/2)[1];for(let ue of[C-6,C+p*b+6])y([ue,te-5],[ue,te],"CORTE"),D([ue,te],0,-1),A(ue-1,te-9,"A");y([C-7,te],[C-1,te],"CORTE"),y([C+p*b+1,te],[C+p*b+7,te],"CORTE"),U.push(h.cols+" \xD7 "+h.rows+" taladros pasantes \xD8"+ze(h.bore)+($>0?" \xB7 avellanado \xD8"+ze(h.sink)+" \xD7 90\xB0":""),"Primer centro X/Y: "+ze(h.pitch/2)+" / "+ze(h.pitch/2)+" mm desde izquierda y base de planta.","Paso X/Y: "+ze(h.pitch)+" mm entre centros consecutivos.")}else P("front",E);if(X){let B=h.pitch*b,$=C+B/2,te=C+(h.cols-.5)*B;B>=12&&(R(C,$,L,-5,ze(h.pitch/2)),h.cols>1&&R($,$+B,L,-5,ze(h.pitch)));let ue=te-h.bore*b/2,ae=te+h.bore*b/2;ae-ue>=9&&R(ue,ae,O,-6,"\xD8"+ze(h.bore)),h.sink>h.bore&&h.sink*b>=10&&R(te-h.sink*b/2,te+h.sink*b/2,O+x*b,6,"\xD8"+ze(h.sink))}if(_){let B=C-30-m*b;P("side",($,te)=>[B+($-l)*b,O+(te-c)*b]),A(B,O+x*b+5,"Perfil derecho",2.7)}if(A(C,O+x*b+(X?13:5),X?"Corte A-A":"Alzado",2.7),A(C,L+m*b+4,"Planta",2.7),W(C+p*b,O,O+x*b,5,ze(x)),J?(R(C,C+p*b,O,-7,"\xD8"+ze(p)),g!=="libre"&&U.push(k?"Pasador cil\xEDndrico de la galga.":"Taladro central pasante \xD8"+ze(h.bore)+" mm.")):g==="hex"?(Math.abs(p-h.flat)<.001?R(C,C+p*b,L+m*b/2,-m*b/2-6,ze(h.flat)):Math.abs(m-h.flat)<.001&&W(C+p*b/2,L,L+m*b,p*b/2+5,ze(h.flat)),U.push("Hex\xE1gono regular \xB7 entre caras "+ze(h.flat)+" mm.","Taladro central pasante \xD8"+ze(h.bore)+" mm.")):(R(C,C+p*b,L,X&&h.pitch*b>=12?-12:-7,ze(p)),W(C+p*b,L,L+m*b,X?10:5,ze(m))),J||g==="hex"){let B=C+p*b/2,$=L+m*b/2;y([B,L-2],[B,L+m*b+2],"EJES"),y([C-2,$],[C+p*b+2,$],"EJES")}if(g==="llavero"&&U.push("Taladro \xD84 pasante; centro a 4 mm del borde izquierdo y a media anchura.","Texto: "+h.text+" \xB7 "+h.mode.toLowerCase()+" "+ze(h.depth)+" mm \xB7 cuerpo "+ze(h.height)+" mm.","DejaVu Sans, tama\xF1o nominal "+ze(h.font)+" mm; inicio del contorno a X=10 mm, centrado en Y."),g==="calibre"&&!k&&U.push("Centros desde esquina inferior izquierda: X=7+12i (i=0\u20264); Y=7+12j (j=0,1).","\xD8 taladro = 5 + marca (mm); marcas 0,05 a 0,50 en orden de fila inferior a superior.","Base "+ze(h.height)+" mm; marcas en relieve 0,4 mm."),["caja","carcasa","corredera"].includes(g)&&U.push("Pared "+ze(h.wall)+" mm; holgura por lado "+ze(h.gap)+" mm.",h.closure?"Cierre: "+h.closure+(h.closure==="Tornillos"?" "+h.screw+" \xB7 "+h.insert:"")+"; montaje: "+h.mount+".":"Tapa guiada por los dos laterales."),g==="engranaje"&&U.push("Dentado recto \xB7 m\xF3dulo "+ze(h.module)+" mm \xB7 "+(t.index?h.mate:h.teeth)+" dientes \xB7 \xE1ngulo de presi\xF3n "+h.pressure+"\xB0.","Eje nominal \xD8"+ze(h.shaft)+" mm \xB7 "+h.key+"; juego tangencial de la pareja "+ze(h.lash)+" mm."),g==="bisagra"&&U.push("Eje \xD8"+ze(h.pin)+" mm; juego radial y separaci\xF3n axial por extremo "+ze(h.gap)+" mm."),g==="abrazadera"&&U.push("Tubo \xD8"+ze(h.tube)+" mm; asiento \xD8"+ze(h.tube+2*h.gap)+" mm; pared "+ze(h.wall)+" mm."),g==="organizador"&&U.push(h.cols+" columnas \xD7 "+h.rows+" filas; divisores y base "+ze(h.wall)+" mm."),g==="escuadra"&&U.push("Dos colisos de ancho "+ze(h.slot)+" mm; nervio y alas de espesor "+ze(h.wall)+" mm."),g==="puente"&&U.push("Luz "+ze(h.span)+" mm; altura libre "+ze(h.height)+" mm; cara inclinada "+ze(h.angle)+"\xB0 desde la vertical.","Pilares de 4 mm; base y tablero de 2 mm; profundidad 10 mm."),g==="termica"&&U.push(...t.index===0?["C\xE1mara entre tabiques "+ze(h.air)+" mm \xB7 paso de hilos "+ze(h.pass)+" \xD7 3,5 mm.","Ventana USB "+ze(h.usbW)+" \xD7 "+ze(h.usbH)+" mm.",...h.hold==="Pesta\xF1as"?["Placa fijada con dos pesta\xF1as de "+ze(h.tabW)+" \xD7 "+ze(h.tabT)+" mm \xB7 gancho "+ze(h.tabHook)+" mm."]:[]]:t.index===1?[h.grille==="Texto"?"Ventilaci\xF3n con texto calado \xAB"+h.vent_text+"\xBB de "+ze(h.ventSize)+" mm.":"Rejilla de "+h.grille.toLowerCase()+" \xB7 abertura "+ze(h.opening)+" mm"+(h.grille==="Ranuras"&&h.ventA?" \xB7 "+ze(h.ventA)+"\xB0":"")+".","Cierre "+h.fasten+"."]:["Tapa interior independiente \xB7 espesor "+ze(h.wall)+" mm."]),g==="garita"&&U.push("Tres pasos \xD8"+ze(h.rod)+" mm a 120\xB0 sobre c\xEDrculo \xD8"+ze(h.dia-23)+" mm.","Conjunto: "+h.count+" platos intermedios \xB7 paso vertical "+ze(h.spacing)+" mm."),g==="carril"&&U.push("Carril medido "+ze(h.rail)+" mm \xB7 ala "+ze(h.lip)+" mm.","Holgura por lado "+ze(h.gap)+" mm \xB7 solape del diente "+ze(h.catch)+" mm."),g==="libre"){let B=[["inner","\xE1ngulo interior"],["corner",h.base==="Perfil en L"?"puntas de las alas":"esquinas"],["top","borde superior"],["bottom","borde inferior"]].filter(([ue])=>h[ue]&&h[ue]!=="Sin borde").map(([ue,ae])=>h[ue].toLowerCase()+" de "+ze(h[ue+"R"])+" mm en "+ae),te=[...h.wall===void 0?[]:["Espesor "+ze(h.wall)+" mm"+(h.floor===void 0?"":" \xB7 suelo "+ze(h.floor)+" mm")+"."],...B.length?["Bordes: "+B.join("; ")+"."]:[],...Ht(h).map(ue=>Dt(h,ue)+": "+Vr(h,ue)+".")];U.push(...te.length>4?[...te.slice(0,3),"Hay "+(te.length-3)+" operaciones m\xE1s, con todas sus cotas en la ficha t\xE9cnica."]:te)}g==="viga"&&U.push("Secci\xF3n rectangular constante."),z(20,10,r-30,a-20,"MARCO");let ce=r-10;return y([20,47],[ce,47],"MARCO"),U.forEach((B,$)=>A(23,43-$*3.4,B,2.45)),y([20,31],[ce,31],"MARCO"),y([20,20],[ce,20],"ROTULO"),A(23,25,n.name,3.6),A(r*.56,25,t.format+" \xB7 "+Ul(b)+" \xB7 mm \xB7 Primer diedro",3),A(23,15.7,"Autor: "+(t.author||"\u2014")+"   Grupo: "+(t.group||"\u2014"),2.6),A(23,11.8,"Material: "+(t.material||e.material)+"   Rev.: "+t.revision+"   Fecha: "+t.date,2.5),A(r*.56,15.7,"Tol. generales: "+(t.tolerance||"sin especificar"),2.45),{W:r,H:a,s:b,list:w}}var x0=`  0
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
`;var g1=n=>String(n).replace(/[<>&"]/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[e]),ws=n=>Number(n.toFixed(5));function y0({W:n,H:e,list:t}){let i=t.map(s=>{let r='stroke="#15272c" stroke-width="'+Fh[s.layer]+'" fill="none"'+(Ol[s.layer]?' stroke-dasharray="'+Ol[s.layer].join(" ")+'"':"");return s.kind==="line"?"<line "+r+' x1="'+s.a[0]+'" y1="'+(e-s.a[1])+'" x2="'+s.b[0]+'" y2="'+(e-s.b[1])+'"/>':s.kind==="circle"?"<circle "+r+' cx="'+s.c[0]+'" cy="'+(e-s.c[1])+'" r="'+s.r+'"/>':'<text x="'+s.a[0]+'" y="'+(e-s.a[1])+'" font-family="Arial,sans-serif" font-size="'+s.size+'">'+g1(s.value)+"</text>"});return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+n+" "+e+'" role="img" aria-label="Plano de fabricaci\xF3n"><rect width="100%" height="100%" fill="white"/>'+i.join("")+"</svg>"}function Bh({s:n,list:e}){let t=65536,i=[];for(let s of e){let o=function(l,c){a.push(l,ws(c[0]/n),l+10,ws(c[1]/n),l+20,0)},r=s.kind.toUpperCase(),a=[0,r,5,(t++).toString(16),330,"17",100,"AcDbEntity",8,s.layer,48,1/n];r==="LINE"?(a.push(100,"AcDbLine"),o(10,s.a),o(11,s.b)):r==="CIRCLE"?(a.push(100,"AcDbCircle"),o(10,s.c),a.push(40,ws(s.r/n))):(a.push(100,"AcDbText"),o(10,s.a),a.push(40,ws(s.size/n),1,s.value.replace(/[\r\n]/g," "),100,"AcDbText")),i.push(a.join(`
`)+`
`)}return new Blob([x0.replace("__SEED__",t.toString(16)).replace("__ENTITIES__",()=>i.join(""))],{type:"application/dxf"})}function x1(n){let e={"\u2014":151,"\u2013":150,"\u2026":133};return Array.from(n,t=>"\\"+(e[t]??(t.charCodeAt(0)<256?t.charCodeAt(0):63)).toString(8).padStart(3,"0")).join("")}function y1({list:n}){let e=2.834645669291339,t=[e+" 0 0 "+e+" 0 0 cm"],i,s=r=>r.map(ws).join(" ");for(let r of n)if(i!==r.layer&&(i=r.layer,t.push(Fh[i]+" w ["+(Ol[i]||[]).join(" ")+"] 0 d")),r.kind==="line")t.push(s(r.a)+" m "+s(r.b)+" l S");else if(r.kind==="text")t.push("BT /F1 "+r.size+" Tf "+s(r.a)+" Td ("+x1(r.value)+") Tj ET");else{let[a,o]=r.c,l=r.r,c=l*.5522847498;t.push(s([a+l,o])+" m");for(let u of[[a+l,o+c,a+c,o+l,a,o+l],[a-c,o+l,a-l,o+c,a-l,o],[a-l,o-c,a-c,o-l,a,o-l],[a+c,o-l,a+l,o-c,a+l,o]])t.push(u.map(ws).join(" ")+" c");t.push("S")}return t.join(`
`)+`
`}function zh(n){let e=n.map((a,o)=>4+2*o+" 0 R").join(" "),t=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Count "+n.length+" /Kids ["+e+"] >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"];for(let a of n){let o=y1(a),l=72/25.4;t.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+ws(a.W*l)+" "+ws(a.H*l)+"] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(t.length+2)+" 0 R >>","<< /Length "+o.length+` >>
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
`,new Blob([i],{type:"application/pdf"})}var kh=n=>zh([n]);function Bl(n,e,t,i,s){if(!Number.isFinite(n)||n<=0||!Number.isFinite(e)||e<=0)throw Error("Introduce una medida positiva en mm.");if(t===null!=(i===null))throw Error("Completa los dos l\xEDmites o deja ambos vac\xEDos.");if(t!==null&&(!Number.isFinite(t)||!Number.isFinite(i)||t<0||i<t))throw Error("Revisa el intervalo de aceptaci\xF3n.");if(s!==null&&(!Number.isFinite(s)||s<=0))throw Error("Introduce una incertidumbre expandida positiva o deja el campo vac\xEDo.");let r=e-n,a=1e-9,o="Sin l\xEDmites de aceptaci\xF3n";return t!==null&&(s===null?o=e>=t-a&&e<=i+a?"Dentro de l\xEDmites (lectura)":"Fuera de l\xEDmites (lectura)":e-s>=t-a&&e+s<=i+a?o="Intervalo de medida dentro de l\xEDmites":e+s<t-a||e-s>i+a?o="Intervalo de medida fuera de l\xEDmites":o="Indeterminado por incertidumbre"),{delta:r,absolute:Math.abs(r),relative:100*r/n,decision:o}}function _0(n,e){let t=n.values,i=[];function s(o,l,c,u,d,f="XY",p="longitud",m=0){i.push({key:o,label:l,n:c,a:u,b:d,plane:f,kind:p,part:m})}function r(o,l,c,u,d,f="agujero",p=0){s(o,l,c,[u-c/2,d],[u+c/2,d],"XY",f,p)}function a(o,l=0){s("height","Altura / espesor del cuerpo",o,[l,0],[l,o],"XZ","altura")}if(["casquillo","arandela","hex"].includes(n.id)){if(r("bore","Di\xE1metro interior",t.bore,0,0),t.outer)r("outer","Di\xE1metro exterior",t.outer,0,0,"exterior");else{let o=e[0].vertices.filter((f,p)=>p%3===0),l=1/0,c=-1/0;for(let f of o)l=Math.min(l,f),c=Math.max(c,f);let u=t.flat/2,d=Math.abs(c-l-t.flat)<.01;s("flat","Distancia entre caras",t.flat,d?[-u,0]:[0,-u],d?[u,0]:[0,u],"XY","exterior")}a(t.height)}if(n.id==="placa"){let o=t.pitch*t.cols,l=t.pitch*t.rows,c=t.pitch/2;s("length","Longitud X",o,[0,0],[o,0]),s("width","Anchura Y",l,[0,0],[0,l]),r("bore","Taladro pasante \xB7 medir por la cara inferior",t.bore,c,c),t.cols>1&&s("pitch","Paso X entre centros",t.pitch,[c,c],[c+t.pitch,c]),a(t.height)}if(n.id==="viga"&&(s("length","Longitud",t.length,[0,0],[t.length,0]),s("width","Ancho",t.width,[0,0],[0,t.width]),a(t.height)),n.id==="llavero"){let o=-1/0;for(let l=1;l<e[0].vertices.length;l+=3)o=Math.max(o,e[0].vertices[l]);r("bore","Agujero del llavero",4,4,o/2),a(t.height)}if(n.id==="libre"){t.base==="Hex\xE1gono"?s("flat","Distancia entre caras",t.flat,[0,-t.flat/2],[0,t.flat/2]):t.base!=="Cilindro"?(s("length","Largo",t.length,[0,t.width/2],[t.length,t.width/2]),s("width","Ancho",t.width,[t.length/2,0],[t.length/2,t.width])):r("outer","Di\xE1metro exterior",t.outer,0,0,"exterior"),t.base==="Perfil en L"&&s("wall","Espesor",t.wall,[0,0],[0,t.wall],"XZ","altura"),a(t.height);for(let o of Ht(t).filter(l=>t["op"+l+"_face"]===Bi(t.base)[0])){let l=Vn(t,o),[c,u]=yl(t,l)[0],d=Dt(t,o);l.type==="Taladro"&&r("op"+o+"_d",d+" \xB7 di\xE1metro",l.d,c,u),l.type==="Hueco"&&(s("op"+o+"_w",d+" \xB7 medida en X",l.w,[c-l.w/2,u],[c+l.w/2,u],"XY","interior"),s("op"+o+"_l",d+" \xB7 medida en Y",l.l,[c,u-l.l/2],[c,u+l.l/2],"XY","interior")),l.type==="Saliente"&&l.form==="Cil\xEDndrico"?r("op"+o+"_d",d+" \xB7 di\xE1metro",l.d,c,u,"exterior"):l.type==="Saliente"&&(s("op"+o+"_w",d+" \xB7 medida en X",l.w,[c-l.w/2,u],[c+l.w/2,u]),s("op"+o+"_l",d+" \xB7 medida en Y",l.l,[c,u-l.l/2],[c,u+l.l/2]))}}if(n.id==="puente"&&(s("span","Luz libre entre pilares",t.span,[4,4],[4+t.span,4],"XZ","interior"),s("clear","Altura libre bajo el tablero",t.height,[5,2],[5,t.height+2],"XZ","altura")),n.id==="calibre"){r("pin","Di\xE1metro del pasador",5,69,12,"exterior",1);for(let o=0;o<10;o++){let l=(o+1)*.05;r("hole"+o,"Agujero \xB7 marca "+l.toFixed(2).replace(".",","),5+l,7+o%5*12,7+Math.floor(o/5)*12)}a(t.height)}if(n.id==="organizador"&&s("bay","Luz del primer compartimento X",t.cols===1?t.length-2*t.wall:t.length/t.cols-1.5*t.wall,[t.wall,t.wall],[t.cols===1?t.length-t.wall:t.length/t.cols-t.wall/2,t.wall],"XY","interior"),["carcasa","caja","corredera"].includes(n.id)&&s("wall","Pared del cuerpo",t.wall,[0,t.wall+1],[t.wall,t.wall+1],"XY","exterior"),n.id==="abrazadera"&&r("inner","Di\xE1metro interior de asiento",t.tube+2*t.gap,0,0),n.id==="escuadra"&&s("slot","Ancho del coliso",t.slot,[t.length*.5,t.width*.23-t.slot/2],[t.length*.5,t.width*.23+t.slot/2],"XY","interior"),n.id==="engranaje"&&s("face","Ancho de dentado",t.height,[0,0],[0,t.height],"XZ","altura"),n.id==="bisagra"&&s("leafspan","Longitud axial",t.height,[0,0],[0,t.height],"XZ","altura"),n.id==="termica"){let{divide:o,D:l}=bi(t),c=o+t.wall;s("air","Separaci\xF3n entre tabiques",t.air,[c,l*.3],[c+t.air,l*.3],"XY","interior"),s("pass","Ancho del paso de hilos",t.pass,[c,l/2-t.pass/2],[c,l/2+t.pass/2],"XY","interior")}if(n.id==="garita"&&(r("rod","Paso de varilla en la base",t.rod,t.dia/2-11.5,0),s("pitchZ","Altura del plato con separador",t.spacing,[t.dia+4,0],[t.dia+4,t.spacing],"XZ","altura",1)),n.id==="carril"){let o=t.rail/2+t.gap,l=2.8+t.arm+.3;s("jaw","Luz interior entre patillas",2*o,[-o,l],[o,l],"XY","interior"),s("tips","Boca entre dientes",t.rail-2*t.catch,[-t.rail/2+t.catch,l+t.lip+t.gap],[t.rail/2-t.catch,l+t.lip+t.gap],"XY","interior")}if(!i.length||n.placements||["organizador","caja","corredera","escuadra","bisagra","engranaje","abrazadera","termica","garita","carril"].includes(n.id))for(let[o,l]of e.entries()){let c=[1/0,1/0,1/0],u=[-1/0,-1/0,-1/0];for(let d=0;d<l.vertices.length;d++){let f=d%3;c[f]=Math.min(c[f],l.vertices[d]),u[f]=Math.max(u[f],l.vertices[d])}s("ancho"+o,l.name+" \xB7 extensi\xF3n X",u[0]-c[0],[c[0],(c[1]+u[1])/2],[u[0],(c[1]+u[1])/2],"XY","longitud",o),s("alto"+o,l.name+" \xB7 altura Z",u[2]-c[2],[c[0],c[2]],[c[0],u[2]],"XZ","altura",o)}return i}import{PROJECT as $E}from"./js/config.js";var bn=Uint8Array,Kn=Uint16Array,qh=Int32Array,Yh=new bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jh=new bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),v0=new bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),T0=function(n,e){for(var t=new Kn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new qh(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},w0=T0(Yh,2),_1=w0.b,Hh=w0.r;_1[28]=258,Hh[258]=28;var C0=T0(jh,0),zw=C0.b,b0=C0.r,Vh=new Kn(32768);for(Mt=0;Mt<32768;++Mt)Ji=(Mt&43690)>>1|(Mt&21845)<<1,Ji=(Ji&52428)>>2|(Ji&13107)<<2,Ji=(Ji&61680)>>4|(Ji&3855)<<4,Vh[Mt]=((Ji&65280)>>8|(Ji&255)<<8)>>1;var Ji,Mt,io=(function(n,e,t){for(var i=n.length,s=0,r=new Kn(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new Kn(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Kn(1<<e);var l=15-e;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],u=e-n[s],d=a[n[s]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)o[Vh[d]>>l]=c}else for(o=new Kn(i),s=0;s<i;++s)n[s]&&(o[s]=Vh[a[n[s]-1]++]>>15-n[s]);return o}),lr=new bn(288);for(Mt=0;Mt<144;++Mt)lr[Mt]=8;var Mt;for(Mt=144;Mt<256;++Mt)lr[Mt]=9;var Mt;for(Mt=256;Mt<280;++Mt)lr[Mt]=7;var Mt;for(Mt=280;Mt<288;++Mt)lr[Mt]=8;var Mt,zl=new bn(32);for(Mt=0;Mt<32;++Mt)zl[Mt]=5;var Mt,v1=io(lr,9,0);var b1=io(zl,5,0);var R0=function(n){return(n+7)/8|0},I0=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new bn(n.subarray(e,t))};var M1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],kl=function(n,e,t){var i=new Error(e||M1[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,kl),!t)throw i;return i};var Ki=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},to=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Gh=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(!s)return{t:D0,l:0};if(s==1){var a=new bn(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(b,w){return b.f-w.f}),t.push({s:-1,f:25001});var o=t[0],l=t[1],c=0,u=1,d=2;for(t[0]={s:-1,f:o.f+l.f,l:o,r:l};u!=s-1;)o=t[t[c].f<t[d].f?c++:d++],l=t[c!=u&&t[c].f<t[d].f?c++:d++],t[u++]={s:-1,f:o.f+l.f,l:o,r:l};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var p=new Kn(f+1),m=Wh(t[u-1],p,0);if(m>e){var i=0,x=0,h=m-e,g=1<<h;for(r.sort(function(w,y){return p[y.s]-p[w.s]||w.f-y.f});i<s;++i){var _=r[i].s;if(p[_]>e)x+=g-(1<<m-p[_]),p[_]=e;else break}for(x>>=h;x>0;){var M=r[i].s;p[M]<e?x-=1<<e-p[M]++-1:++i}for(;i>=0&&x;--i){var v=r[i].s;p[v]==e&&(--p[v],++x)}m=e}return{t:new bn(p),l:m}},Wh=function(n,e,t){return n.s==-1?Math.max(Wh(n.l,e,t+1),Wh(n.r,e,t+1)):e[n.s]=t},M0=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Kn(++e),i=0,s=n[0],r=1,a=function(l){t[i++]=l},o=1;o<=e;++o)if(n[o]==s&&o!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(s),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(s);r=1,s=n[o]}return{c:t.subarray(0,i),n:e}},no=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},P0=function(n,e,t){var i=t.length,s=R0(e+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},S0=function(n,e,t,i,s,r,a,o,l,c,u){Ki(e,u++,t),++s[256];for(var d=Gh(s,15),f=d.t,p=d.l,m=Gh(r,15),x=m.t,h=m.l,g=M0(f),_=g.c,M=g.n,v=M0(x),b=v.c,w=v.n,y=new Kn(19),A=0;A<_.length;++A)++y[_[A]&31];for(var A=0;A<b.length;++A)++y[b[A]&31];for(var z=Gh(y,7),C=z.t,L=z.l,O=19;O>4&&!C[v0[O-1]];--O);var N=c+5<<3,E=no(s,lr)+no(r,zl)+a,P=no(s,f)+no(r,x)+a+14+3*O+no(y,C)+2*y[16]+3*y[17]+7*y[18];if(l>=0&&N<=E&&N<=P)return P0(e,u,n.subarray(l,l+c));var D,R,W,U;if(Ki(e,u,1+(P<E)),u+=2,P<E){D=io(f,p,0),R=f,W=io(x,h,0),U=x;var X=io(C,L,0);Ki(e,u,M-257),Ki(e,u+5,w-1),Ki(e,u+10,O-4),u+=14;for(var A=0;A<O;++A)Ki(e,u+3*A,C[v0[A]]);u+=3*O;for(var k=[_,b],J=0;J<2;++J)for(var ce=k[J],A=0;A<ce.length;++A){var B=ce[A]&31;Ki(e,u,X[B]),u+=C[B],B>15&&(Ki(e,u,ce[A]>>5&127),u+=ce[A]>>12)}}else D=v1,R=lr,W=b1,U=zl;for(var A=0;A<o;++A){var $=i[A];if($>255){var B=$>>18&31;to(e,u,D[B+257]),u+=R[B+257],B>7&&(Ki(e,u,$>>23&31),u+=Yh[B]);var te=$&31;to(e,u,W[te]),u+=U[te],te>3&&(to(e,u,$>>5&8191),u+=jh[te])}else to(e,u,D[$]),u+=R[$]}return to(e,u,D[256]),u+R[256]},S1=new qh([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),D0=new bn(0),A1=function(n,e,t,i,s,r){var a=r.z||n.length,o=new bn(i+a+5*(1+Math.ceil(a/7e3))+s),l=o.subarray(i,o.length-s),c=r.l,u=(r.r||0)&7;if(e){u&&(l[0]=r.r>>3);for(var d=S1[e-1],f=d>>13,p=d&8191,m=(1<<t)-1,x=r.p||new Kn(32768),h=r.h||new Kn(m+1),g=Math.ceil(t/3),_=2*g,M=function(ie){return(n[ie]^n[ie+1]<<g^n[ie+2]<<_)&m},v=new qh(25e3),b=new Kn(288),w=new Kn(32),y=0,A=0,z=r.i||0,C=0,L=r.w||0,O=0;z+2<a;++z){var N=M(z),E=z&32767,P=h[N];if(x[E]=P,h[N]=E,L<=z){var D=a-z;if((y>7e3||C>24576)&&(D>423||!c)){u=S0(n,l,0,v,b,w,A,C,O,z-O,u),C=y=A=0,O=z;for(var R=0;R<286;++R)b[R]=0;for(var R=0;R<30;++R)w[R]=0}var W=2,U=0,X=p,k=E-P&32767;if(D>2&&N==M(z-k))for(var J=Math.min(f,D)-1,ce=Math.min(32767,z),B=Math.min(258,D);k<=ce&&--X&&E!=P;){if(n[z+W]==n[z+W-k]){for(var $=0;$<B&&n[z+$]==n[z+$-k];++$);if($>W){if(W=$,U=k,$>J)break;for(var te=Math.min(k,$-2),ue=0,R=0;R<te;++R){var ae=z-k+R&32767,me=x[ae],qe=ae-me&32767;qe>ue&&(ue=qe,P=ae)}}}E=P,P=x[E],k+=E-P&32767}if(U){v[C++]=268435456|Hh[W]<<18|b0[U];var De=Hh[W]&31,Be=b0[U]&31;A+=Yh[De]+jh[Be],++b[257+De],++w[Be],L=z+W,++y}else v[C++]=n[z],++b[n[z]]}}for(z=Math.max(z,L);z<a;++z)v[C++]=n[z],++b[n[z]];u=S0(n,l,c,v,b,w,A,C,O,z-O,u),c||(r.r=u&7|l[u/8|0]<<3,u-=7,r.h=h,r.p=x,r.i=z,r.w=L)}else{for(var z=r.w||0;z<a+c;z+=65535){var Ye=z+65535;Ye>=a&&(l[u/8|0]=c,Ye=a),u=P0(l,u+1,n.subarray(z,Ye))}r.i=a}return I0(o,0,i+R0(u)+s)},E1=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),T1=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=E1[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var w1=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),a=new bn(r.length+n.length);a.set(r),a.set(n,r.length),n=a,s.w=r.length}return A1(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},L0=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var fn=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};function C1(n,e){return w1(n,e||{},0,0)}var N0=function(n,e,t,i){for(var s in n){var r=n[s],a=e+s,o=i;Array.isArray(r)&&(o=L0(i,r[1]),r=r[0]),ArrayBuffer.isView(r)?t[a]=[r,o]:(t[a+="/"]=[new bn(0),o],N0(r,a,t,i))}},A0=typeof TextEncoder<"u"&&new TextEncoder,R1=typeof TextDecoder<"u"&&new TextDecoder,I1=0;try{R1.decode(D0,{stream:!0}),I1=1}catch{}function Yr(n,e){if(e){for(var t=new bn(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(A0)return A0.encode(n);for(var s=n.length,r=new bn(n.length+(n.length>>1)),a=0,o=function(u){r[a++]=u},i=0;i<s;++i){if(a+5>r.length){var l=new bn(a+8+(s-i<<1));l.set(r),r=l}var c=n.charCodeAt(i);c<128||e?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|n.charCodeAt(++i)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return I0(r,0,a)}var Xh=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&kl(9),e+=i+4}return e},E0=function(n,e,t,i,s,r,a,o){var l=i.length,c=t.extra,u=o&&o.length,d=Xh(c);fn(n,e,a!=null?33639248:67324752),e+=4,a!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&kl(10),fn(n,e,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,r!=-1&&(fn(n,e,t.crc),fn(n,e+4,r<0?-r-2:r),fn(n,e+8,t.size)),fn(n,e+12,l),fn(n,e+14,d),e+=16,a!=null&&(fn(n,e,u),fn(n,e+6,t.attrs),fn(n,e+10,a),e+=14),n.set(i,e),e+=l,d)for(var m in c){var x=c[m],h=x.length;fn(n,e,+m),fn(n,e+2,h),n.set(x,e+4),e+=4+h}return u&&(n.set(o,e),e+=u),e},P1=function(n,e,t,i,s){fn(n,e,101010256),fn(n,e+8,t),fn(n,e+10,t),fn(n,e+12,i),fn(n,e+16,s)};function $h(n,e){e||(e={});var t={},i=[];N0(n,"",t,e);var s=0,r=0;for(var a in t){var o=t[a],l=o[0],c=o[1],u=c.level==0?0:8,d=Yr(a),f=d.length,p=c.comment,m=p&&Yr(p),x=m&&m.length,h=Xh(c.extra);f>65535&&kl(11);var g=u?C1(l,c):l,_=g.length,M=T1();M.p(l),i.push(L0(c,{size:l.length,crc:M.d(),c:g,f:d,m,u:f!=a.length||m&&p.length!=x,o:s,compression:u})),s+=30+f+h+_,r+=76+2*(f+h)+(x||0)+_}for(var v=new bn(r+22),b=s,w=r-s,y=0;y<i.length;++y){var d=i[y];E0(v,d.o,d,d.f,d.u,d.c.length);var A=30+d.f.length+Xh(d.extra);v.set(d.c,d.o+A),E0(v,s,d,d.f,d.u,d.c.length,d.o,d.m),s+=16+A+(d.m?d.m.length:0)}return P1(v,s,i.length,w,b),v}var Hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mg=0,Pd=1,gg=2;var Ho=1,xg=2,Ea=3,Ws=0,Fn=1,xn=2,_r=0,Ta=1,Dd=2,Ld=3,Nd=4,yg=5;var vr=100,_g=101,vg=102,bg=103,Mg=104,Sg=200,Ag=201,Eg=202,Tg=203,Od=204,Ud=205,wg=206,Cg=207,Rg=208,Ig=209,Pg=210,Dg=211,Lg=212,Ng=213,Og=214,fc=0,pc=1,mc=2,la=3,gc=4,xc=5,yc=6,_c=7,Fd=0,Ug=1,Fg=2,Wi=0,Bd=1,zd=2,kd=3,Gd=4,Hd=5,Vd=6,Wd=7;var Xd=300,br=301,wa=302,Yc=303,jc=304,ca=1e3,pi=1001,ua=1002,$t=1003,$c=1004;var Mr=1005;var pn=1006,Ca=1007;var Ri=1008;var Wn=1009,qd=1010,Yd=1011,Ra=1012,Zc=1013,Ii=1014,Pi=1015,Di=1016,Jc=1017,Kc=1018,Sr=1020,jd=35902,$d=35899,Zd=1021,Jd=1022,si=1023,rs=1026,hs=1027,Kd=1028,Qc=1029,Xs=1030,eu=1031;var tu=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,nu=35840,iu=35841,su=35842,ru=35843,au=36196,ou=37492,lu=37496,cu=37488,uu=37489,Yo=37490,hu=37491,du=37808,fu=37809,pu=37810,mu=37811,gu=37812,xu=37813,yu=37814,_u=37815,vu=37816,bu=37817,Mu=37818,Su=37819,Au=37820,Eu=37821,Tu=36492,wu=36494,Cu=36495,Ru=36283,Iu=36284,jo=36285,Pu=36286;var pr=2300,ha=2301,hc=2302,vd=2303,bd=2400,Md=2401,Sd=2402;var Bg=3200;var Du=0,zg=1,Li="",Pn="srgb",go="srgb-linear",xo="linear",Et="srgb";var dc=7680;var kg=519,Gg=512,Hg=513,Vg=514,Qd=515,Wg=516,Xg=517,ef=518,tf=519,qg=35044;var nf="300 es",mi=2e3,da=2001;function D1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function L1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yg(){let n=yo("canvas");return n.style.display="block",n}var O0={},fa=null;function sf(...n){let e="THREE."+n.shift();fa?fa("log",e,...n):console.log(e,...n)}function jg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=jg(n);let e="THREE."+n.shift();if(fa)fa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=jg(n);let e="THREE."+n.shift();if(fa)fa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function uo(...n){let e=n.join(" ");e in O0||(O0[e]=!0,We(...n))}function $g(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Zg={[fc]:fc,[mc]:yc,[gc]:gc,[la]:xc,[pc]:pc,[yc]:mc,[_c]:_c,[xc]:la},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],U0=1234567,ho=Math.PI/180,pa=180/Math.PI;function Ar(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function rf(n,e){return(n%e+e)%e}function N1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function O1(n,e,t){return n!==e?(t-n)/(e-n):0}function fo(n,e,t){return(1-t)*n+t*e}function U1(n,e,t,i){return fo(n,e,1-Math.exp(-t*i))}function F1(n,e=1){return e-Math.abs(rf(n,e*2)-e)}function B1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function z1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function k1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function G1(n,e){return n+Math.random()*(e-n)}function H1(n){return n*(.5-Math.random())}function V1(n){n!==void 0&&(U0=n);let e=U0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function W1(n){return n*ho}function X1(n){return n*pa}function q1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Y1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function af(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function j1(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function of(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jg(n,e){if(e.constructor===Float32Array)return n;let t=of(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Kg(n,e){if(e.constructor===Float32Array)return n;let t=of(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Er={DEG2RAD:ho,RAD2DEG:pa,generateUUID:Ar,clamp:at,euclideanModulo:rf,mapLinear:N1,inverseLerp:O1,lerp:fo,damp:U1,pingpong:F1,smoothstep:B1,smootherstep:z1,randInt:k1,randFloat:G1,randFloatSpread:H1,seededRandom:V1,degToRad:W1,radToDeg:X1,isPowerOfTwo:q1,ceilPowerOfTwo:Y1,floorPowerOfTwo:af,setQuaternionFromProperEuler:j1,normalize:Kg,denormalize:Jg},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==f||c!==p||u!==m){let h=l*f+c*p+u*m+d*x;h<0&&(f=-f,p=-p,m=-m,x=-x,h=-h);let g=1-o;if(h<.9995){let _=Math.acos(h),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+f*o,c=c*g+p*o,u=u*g+m*o,d=d*g+x*o}else{l=l*g+f*o,c=c*g+p*o,u=u*g+m*o,d=d*g+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*p-c*f,e[t+1]=l*m+u*f+c*d-o*p,e[t+2]=c*m+u*p+o*f-l*d,e[t+3]=u*m-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),f=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case"YXZ":this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case"ZXY":this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case"ZYX":this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case"YZX":this._x=f*u*d+c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d-f*p*m;break;case"XZY":this._x=f*u*d-c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d+f*p*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(F0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(F0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zh.copy(this).projectOnVector(e),this.sub(Zh)}reflect(e){return this.sub(Zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zh=new V,F0=new On,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],m=i[8],x=s[0],h=s[3],g=s[6],_=s[1],M=s[4],v=s[7],b=s[2],w=s[5],y=s[8];return r[0]=a*x+o*_+l*b,r[3]=a*h+o*M+l*w,r[6]=a*g+o*v+l*y,r[1]=c*x+u*_+d*b,r[4]=c*h+u*M+d*w,r[7]=c*g+u*v+d*y,r[2]=f*x+p*_+m*b,r[5]=f*h+p*M+m*w,r[8]=f*g+p*v+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*r,p=c*r-a*l,m=t*d+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jh.makeScale(e,t)),this}rotate(e){return uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jh.makeRotation(-e)),this}translate(e,t){return uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jh=new Ke,B0=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),z0=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $1(){let n={enabled:!0,workingColorSpace:go,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=oa(s.r),s.g=oa(s.g),s.b=oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[go]:{primaries:e,whitePoint:i,transfer:xo,toXYZ:B0,fromXYZ:z0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:B0,fromXYZ:z0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var mt=$1();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jr,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{jr===void 0&&(jr=yo("canvas")),jr.width=e.width,jr.height=e.height;let s=jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=jr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ss(t[i]/255)*255):t[i]=ss(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Z1=0,as=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kh(s[a].image)):r.push(Kh(s[a]))}else r=Kh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Kh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ma.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var J1=0,Qh=new V,Un=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=pi,s=pi,r=pn,a=Ri,o=si,l=Wn,c=n.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Ar(),this.name="",this.source=new as(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ca:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ca:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Xd;Un.DEFAULT_ANISOTROPY=1;var Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],m=l[9],x=l[2],h=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-h)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+h)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(p+1)/2,b=(g+1)/2,w=(u+f)/4,y=(d+x)/4,A=(m+h)/4;return M>v&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=y/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=y/r,s=A/r),this.set(i,s,r,t),this}let _=Math.sqrt((h-m)*(h-m)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(h-m)/_,this.y=(d-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new as(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_o=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,d,f,p,m,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,f,p,m,x,h)}set(e,t,i,s,r,a,o,l,c,u,d,f,p,m,x,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=p,g[7]=m,g[11]=x,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),a=1/$r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*d,m=c*u,x=c*d;t[0]=f+x*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*d,m=c*u,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=m*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=x-f*d,t[8]=m*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+m,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=a*u,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K1,e,Q1)}lookAt(e,t,i){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Cs.crossVectors(i,Qn),Cs.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Cs.crossVectors(i,Qn)),Cs.normalize(),Gl.crossVectors(Qn,Cs),s[0]=Cs.x,s[4]=Gl.x,s[8]=Qn.x,s[1]=Cs.y,s[5]=Gl.y,s[9]=Qn.y,s[2]=Cs.z,s[6]=Gl.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],m=i[2],x=i[6],h=i[10],g=i[14],_=i[3],M=i[7],v=i[11],b=i[15],w=s[0],y=s[4],A=s[8],z=s[12],C=s[1],L=s[5],O=s[9],N=s[13],E=s[2],P=s[6],D=s[10],R=s[14],W=s[3],U=s[7],X=s[11],k=s[15];return r[0]=a*w+o*C+l*E+c*W,r[4]=a*y+o*L+l*P+c*U,r[8]=a*A+o*O+l*D+c*X,r[12]=a*z+o*N+l*R+c*k,r[1]=u*w+d*C+f*E+p*W,r[5]=u*y+d*L+f*P+p*U,r[9]=u*A+d*O+f*D+p*X,r[13]=u*z+d*N+f*R+p*k,r[2]=m*w+x*C+h*E+g*W,r[6]=m*y+x*L+h*P+g*U,r[10]=m*A+x*O+h*D+g*X,r[14]=m*z+x*N+h*R+g*k,r[3]=_*w+M*C+v*E+b*W,r[7]=_*y+M*L+v*P+b*U,r[11]=_*A+M*O+v*D+b*X,r[15]=_*z+M*N+v*R+b*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],m=e[3],x=e[7],h=e[11],g=e[15],_=l*p-c*f,M=o*p-c*d,v=o*f-l*d,b=a*p-c*u,w=a*f-l*u,y=a*d-o*u;return t*(x*_-h*M+g*v)-i*(m*_-h*b+g*w)+s*(m*M-x*b+g*y)-r*(m*v-x*w+h*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],m=e[12],x=e[13],h=e[14],g=e[15],_=t*o-i*a,M=t*l-s*a,v=t*c-r*a,b=i*l-s*o,w=i*c-r*o,y=s*c-r*l,A=u*x-d*m,z=u*h-f*m,C=u*g-p*m,L=d*h-f*x,O=d*g-p*x,N=f*g-p*h,E=_*N-M*O+v*L+b*C-w*z+y*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=(o*N-l*O+c*L)*P,e[1]=(s*O-i*N-r*L)*P,e[2]=(x*y-h*w+g*b)*P,e[3]=(f*w-d*y-p*b)*P,e[4]=(l*C-a*N-c*z)*P,e[5]=(t*N-s*C+r*z)*P,e[6]=(h*v-m*y-g*M)*P,e[7]=(u*y-f*v+p*M)*P,e[8]=(a*O-o*C+c*A)*P,e[9]=(i*C-t*O-r*A)*P,e[10]=(m*w-x*v+g*_)*P,e[11]=(d*v-u*w-p*_)*P,e[12]=(o*z-a*L-l*A)*P,e[13]=(t*L-i*z+s*A)*P,e[14]=(x*M-m*b-h*_)*P,e[15]=(u*b-d*M+f*_)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,f=r*c,p=r*u,m=r*d,x=a*u,h=a*d,g=o*d,_=l*c,M=l*u,v=l*d,b=i.x,w=i.y,y=i.z;return s[0]=(1-(x+g))*b,s[1]=(p+v)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(f+g))*w,s[6]=(h+_)*w,s[7]=0,s[8]=(m+M)*y,s[9]=(h-_)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),l=$r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ei.copy(this);let c=1/a,u=1/o,d=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=d,Ei.elements[9]*=d,Ei.elements[10]*=d,t.setFromRotationMatrix(Ei),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=mi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===mi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===da)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=mi,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===mi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===da)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},$r=new V,Ei=new _t,K1=new V(0,0,0),Q1=new V(1,1,1),Cs=new V,Gl=new V,Qn=new V,k0=new _t,G0=new On,os=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return k0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(k0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return G0.setFromEuler(this),this.setFromQuaternion(G0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ev=0,H0=new V,Zr=new On,Qi=new _t,Hl=new V,so=new V,tv=new V,nv=new On,V0=new V(1,0,0),W0=new V(0,1,0),X0=new V(0,0,1),q0={type:"added"},iv={type:"removed"},Jr={type:"childadded",child:null},ed={type:"childremoved",child:null},mn=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new os,i=new On,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ke}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(V0,e)}rotateY(e){return this.rotateOnAxis(W0,e)}rotateZ(e){return this.rotateOnAxis(X0,e)}translateOnAxis(e,t){return H0.copy(e).applyQuaternion(this.quaternion),this.position.add(H0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(V0,e)}translateY(e){return this.translateOnAxis(W0,e)}translateZ(e){return this.translateOnAxis(X0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hl.copy(e):Hl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(so,Hl,this.up):Qi.lookAt(Hl,so,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q0),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iv),ed.child=e,this.dispatchEvent(ed),ed.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q0),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,tv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,nv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new V(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sv={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let h=t.getJointPose(x,i),g=this._getHandJoint(c,x);h!==null&&(g.matrix.fromArray(h.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=h.radius),g.visible=h!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Nn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Vl={h:0,s:0,l:0};function td(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=rf(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=td(a,r,e+1/3),this.g=td(a,r,e),this.b=td(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let i=Qg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return mt.workingToColorSpace(Sn.copy(this),e),Math.round(at(Sn.r*255,0,255))*65536+Math.round(at(Sn.g*255,0,255))*256+Math.round(at(Sn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Sn.copy(this),t);let i=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Pn){mt.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,i=Sn.g,s=Sn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(Vl);let i=fo(Rs.h,Vl.h,t),s=fo(Rs.s,Vl.s,t),r=fo(Rs.l,Vl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new tt;tt.NAMES=Qg;var Ns=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new V,es=new V,nd=new V,ts=new V,Kr=new V,Qr=new V,Y0=new V,id=new V,sd=new V,rd=new V,ad=new Ot,od=new Ot,ld=new Ot,Ls=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ti.subVectors(s,t),es.subVectors(i,t),nd.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(es),l=Ti.dot(nd),c=es.dot(es),u=es.dot(nd),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ad.setScalar(0),od.setScalar(0),ld.setScalar(0),ad.fromBufferAttribute(e,t),od.fromBufferAttribute(e,i),ld.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ad,r.x),a.addScaledVector(od,r.y),a.addScaledVector(ld,r.z),a}static isFrontFacing(e,t,i,s){return Ti.subVectors(i,t),es.subVectors(e,t),Ti.cross(es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ti.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Kr.subVectors(s,i),Qr.subVectors(r,i),id.subVectors(e,i);let l=Kr.dot(id),c=Qr.dot(id);if(l<=0&&c<=0)return t.copy(i);sd.subVectors(e,s);let u=Kr.dot(sd),d=Qr.dot(sd);if(u>=0&&d<=u)return t.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Kr,a);rd.subVectors(e,r);let p=Kr.dot(rd),m=Qr.dot(rd);if(m>=0&&p<=m)return t.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Qr,o);let h=u*m-p*d;if(h<=0&&d-u>=0&&p-m>=0)return Y0.subVectors(r,s),o=(d-u)/(d-u+(p-m)),t.copy(s).addScaledVector(Y0,o);let g=1/(h+x+f);return a=x*g,o=f*g,t.copy(i).addScaledVector(Kr,a).addScaledVector(Qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),Xl.subVectors(this.max,ro),ea.subVectors(e.a,ro),ta.subVectors(e.b,ro),na.subVectors(e.c,ro),Is.subVectors(ta,ea),Ps.subVectors(na,ta),cr.subVectors(ea,na);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-cr.z,cr.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,cr.z,0,-cr.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-cr.y,cr.x,0];return!cd(t,ea,ta,na,Xl)||(t=[1,0,0,0,1,0,0,0,1],!cd(t,ea,ta,na,Xl))?!1:(ql.crossVectors(Is,Ps),t=[ql.x,ql.y,ql.z],cd(t,ea,ta,na,Xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new V,new V,new V,new V,new V,new V,new V,new V],wi=new V,Wl=new gi,ea=new V,ta=new V,na=new V,Is=new V,Ps=new V,cr=new V,ro=new V,Xl=new V,ql=new V,ur=new V;function cd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ur.fromArray(n,r);let o=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=e.dot(ur),c=t.dot(ur),u=i.dot(ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var jt=new V,Yl=new xe,rv=0,Gt=class extends Ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qg,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?of(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yl.fromBufferAttribute(this,t),Yl.applyMatrix3(e),this.setXY(t,Yl.x,Yl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kg(e,this.array)}};var bo=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Mo=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Nt=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},av=new gi,ao=new V,ud=new V,mr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):av.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(ud)),this.expandByPoint(ao.copy(e.center).sub(ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ov=0,fi=new _t,hd=new mn,ia=new V,ei=new gi,oo=new gi,ln=new V,cn=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(D1(e)?Mo:bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return hd.lookAt(e),hd.updateMatrix(),this.applyMatrix4(hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];oo.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(ei.min,oo.min),ei.expandByPoint(ln),ln.addVectors(ei.max,oo.max),ei.expandByPoint(ln)):(ei.expandByPoint(oo.min),ei.expandByPoint(oo.max))}ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ln.fromBufferAttribute(o,c),l&&(ia.fromBufferAttribute(e,c),ln.add(ia)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Gt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new V,l[z]=new V;let u=new V,d=new V,f=new V,p=new xe,m=new xe,x=new xe,h=new V,g=new V;function _(z,C,L){c[z]=c[C]=c[L]=1,u.fromBufferAttribute(i,z),d.fromBufferAttribute(i,C),f.fromBufferAttribute(i,L),p.fromBufferAttribute(r,z),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),d.sub(u),f.sub(u),m.sub(p),x.sub(p);let O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(h.copy(d).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(O),g.copy(f).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(O),o[z].add(h),o[C].add(h),o[L].add(h),l[z].add(g),l[C].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let z=0,C=M.length;z<C;++z){let L=M[z],O=L.start,N=L.count;for(let E=O,P=O+N;E<P;E+=3)_(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let v=new V,b=new V,w=new V,y=new V;function A(z){w.fromBufferAttribute(s,z),y.copy(w);let C=o[z];v.copy(C),v.sub(w.multiplyScalar(w.dot(C))).normalize(),b.crossVectors(y,C);let O=b.dot(l[z])<0?-1:1;a.setXYZW(z,v.x,v.y,v.z,O)}for(let z=0,C=i.count;z<C;++z)c[z]&&A(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),x=e.getX(f+1),h=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,h),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,h),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),p=0,m=0;for(let x=0,h=l.length;x<h;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let g=0;g<u;g++)f[m++]=c[p++]}return new Gt(f,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dd=new V,lv=new V,cv=new Ke,Dn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=dd.subVectors(i,t).cross(lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(dd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cv.getNormalMatrix(e),s=this.coplanarPoint(dd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},uv=0,ls=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Ta,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Od,this.blendDst=Ud,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dc,this.stencilZFail=dc,this.stencilZPass=dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Dn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var is=new V,fd=new V,jl=new V,$l=new V,gr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){fd.copy(e).add(t).multiplyScalar(.5),jl.copy(t).sub(e).normalize(),$l.copy(this.origin).sub(fd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jl),o=$l.dot(this.direction),l=-$l.dot(jl),c=$l.lengthSq(),u=Math.abs(1-a*a),d,f,p,m;if(u>0)if(d=a*l-o,f=a*o-l,m=r*u,d>=0)if(f>=-m)if(f<=m){let x=1/u;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fd).addScaledVector(jl,f),p}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,m=t.x-a.x,x=t.y-a.y,h=t.z-a.z,g=i.x-a.x,_=i.y-a.y,M=i.z-a.z,v=Math.abs(l),b=Math.abs(c),w=Math.abs(u),y,A,z,C,L,O,N,E,P,D,R,W;if(v>=b&&v>=w?(z=l,O=d,P=m,W=g,l>=0?(y=c,A=u,C=f,L=p,N=x,E=h,D=_,R=M):(y=u,A=c,C=p,L=f,N=h,E=x,D=M,R=_)):b>=w?(z=c,O=f,P=x,W=_,c>=0?(y=u,A=l,C=p,L=d,N=h,E=m,D=M,R=g):(y=l,A=u,C=d,L=p,N=m,E=h,D=g,R=M)):(z=u,O=p,P=h,W=M,u>=0?(y=l,A=c,C=d,L=f,N=m,E=x,D=g,R=_):(y=c,A=l,C=f,L=d,N=x,E=m,D=_,R=g)),z===0)return null;let U=y/z,X=A/z,k=1/z,J=C-U*O,ce=L-X*O,B=N-U*P,$=E-X*P,te=D-U*W,ue=R-X*W,ae=te*$-ue*B,me=J*ue-ce*te,qe=B*ce-$*J;if(s){if(ae<0||me<0||qe<0)return null}else if((ae<0||me<0||qe<0)&&(ae>0||me>0||qe>0))return null;let De=ae+me+qe;if(De===0)return null;let Be=k*(ae*O+me*P+qe*W);return(De>0?Be<0:Be>0)?null:this.at(Be/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xa=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},j0=new _t,hr=new gr,Zl=new mr,$0=new V,Jl=new V,Kl=new V,Ql=new V,pd=new V,ec=new V,Z0=new V,tc=new V,gn=class extends mn{constructor(e=new cn,t=new xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ec.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(pd.fromBufferAttribute(d,e),a?ec.addScaledVector(pd,u):ec.addScaledVector(pd.sub(t),u))}t.add(ec)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(r),hr.copy(e.ray).recast(e.near),!(Zl.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Zl,$0)===null||hr.origin.distanceToSquared($0)>(e.far-e.near)**2))&&(j0.copy(r).invert(),hr.copy(e.ray).applyMatrix4(j0),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let h=f[m],g=a[h.materialIndex],_=Math.max(h.start,p.start),M=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let v=_,b=M;v<b;v+=3){let w=o.getX(v),y=o.getX(v+1),A=o.getX(v+2);s=nc(this,g,e,i,c,u,d,w,y,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let h=m,g=x;h<g;h+=3){let _=o.getX(h),M=o.getX(h+1),v=o.getX(h+2);s=nc(this,a,e,i,c,u,d,_,M,v),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let h=f[m],g=a[h.materialIndex],_=Math.max(h.start,p.start),M=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let v=_,b=M;v<b;v+=3){let w=v,y=v+1,A=v+2;s=nc(this,g,e,i,c,u,d,w,y,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let h=m,g=x;h<g;h+=3){let _=h,M=h+1,v=h+2;s=nc(this,a,e,i,c,u,d,_,M,v),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function hv(n,e,t,i,s,r,a,o){let l;if(e.side===Fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ws,o),l===null)return null;tc.copy(o),tc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(tc);return c<t.near||c>t.far?null:{distance:c,point:tc.clone(),object:n}}function nc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Jl),n.getVertexPosition(l,Kl),n.getVertexPosition(c,Ql);let u=hv(n,e,t,i,Jl,Kl,Ql,Z0);if(u){let d=new V;Ls.getBarycoord(Z0,Jl,Kl,Ql,d),s&&(u.uv=Ls.getInterpolatedAttribute(s,o,l,c,d,new xe)),r&&(u.uv1=Ls.getInterpolatedAttribute(r,o,l,c,d,new xe)),a&&(u.normal=Ls.getInterpolatedAttribute(a,o,l,c,d,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new V,materialIndex:0};Ls.getNormal(Jl,Kl,Ql,f.normal),u.face=f,u.barycoord=d}return u}var Mc=class extends Un{constructor(e=null,t=1,i=1,s,r,a,o,l,c=$t,u=$t,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=new mr,dv=new xe(.5,.5),ic=new V,Os=class{constructor(e=new Dn,t=new Dn,i=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],p=r[7],m=r[8],x=r[9],h=r[10],g=r[11],_=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,p-u,g-m,b-_).normalize(),s[1].setComponents(c+a,p+u,g+m,b+_).normalize(),s[2].setComponents(c+o,p+d,g+x,b+M).normalize(),s[3].setComponents(c-o,p-d,g-x,b-M).normalize(),i)s[4].setComponents(l,f,h,v).normalize(),s[5].setComponents(c-l,p-f,g-h,b-v).normalize();else if(s[4].setComponents(c-l,p-f,g-h,b-v).normalize(),t===mi)s[5].setComponents(c+l,p+f,g+h,b+v).normalize();else if(t===da)s[5].setComponents(l,f,h,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=dv.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ic.x=s.normal.x>0?e.max.x:e.min.x,ic.y=s.normal.y>0?e.max.y:e.min.y,ic.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},J0=new _t,Sc=class n{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];J0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Os),i[s].setFromProjectionMatrix(J0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Os),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Us=class extends ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ac=new V,Ec=new V,K0=new _t,lo=new gr,sc=new mr,md=new V,Q0=new V,ya=class extends mn{constructor(e=new cn,t=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ac.fromBufferAttribute(t,s-1),Ec.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ac.distanceTo(Ec);e.setAttribute("lineDistance",new Nt(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,e.ray.intersectsSphere(sc)===!1)return;K0.copy(s).invert(),lo.copy(e.ray).applyMatrix4(K0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=p,h=m-1;x<h;x+=c){let g=u.getX(x),_=u.getX(x+1),M=rc(this,e,lo,l,g,_,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(m-1),h=u.getX(p),g=rc(this,e,lo,l,x,h,m-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=p,h=m-1;x<h;x+=c){let g=rc(this,e,lo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=rc(this,e,lo,l,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Ac.fromBufferAttribute(o,s),Ec.fromBufferAttribute(o,r),t.distanceSqToSegment(Ac,Ec,md,Q0)>i)return;md.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(md);if(!(c<e.near||c>e.far))return{distance:c,point:Q0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var eg=new V,tg=new V,_a=class extends ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)eg.fromBufferAttribute(t,s),tg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+eg.distanceTo(tg);e.setAttribute("lineDistance",new Nt(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fs=class extends Un{constructor(e=[],t,i,s,r,a,o,l,c,u,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var So=class extends Un{constructor(e=[],t=br,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var cs=class extends Un{constructor(e,t,i=Ii,s,r,a,o=$t,l=$t,c,u=rs,d=1){if(u!==rs&&u!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new as(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends cs{constructor(e,t=Ii,i=br,s,r,a=$t,o=$t,l,c=rs){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eo=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bs=class n extends cn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(d,2));function m(x,h,g,_,M,v,b,w,y,A,z){let C=v/y,L=b/A,O=v/2,N=b/2,E=w/2,P=y+1,D=A+1,R=0,W=0,U=new V;for(let X=0;X<D;X++){let k=X*L-N;for(let J=0;J<P;J++){let ce=J*C-O;U[x]=ce*_,U[h]=k*M,U[g]=E,c.push(U.x,U.y,U.z),U[x]=0,U[h]=0,U[g]=w>0?1:-1,u.push(U.x,U.y,U.z),d.push(J/y),d.push(1-X/A),R+=1}}for(let X=0;X<A;X++)for(let k=0;k<y;k++){let J=f+k+P*X,ce=f+k+P*(X+1),B=f+(k+1)+P*(X+1),$=f+(k+1)+P*X;l.push(J,ce,$),l.push(ce,B,$),W+=6}o.addGroup(p,W,z),p+=W,f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,s=[],r=[],a=[],o=new V,l=new _t;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(at(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(at(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},va=class extends ni{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tc=class extends va{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lf(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ng=new V,ig=new V,gd=new lf,xd=new lf,yd=new lf,wc=class extends ni{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ig.subVectors(s[0],s[1]).add(s[0]),c=ig);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ng.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ng),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),h=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),m<1e-4&&(m=x),h<1e-4&&(h=x),gd.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,m,x,h),xd.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,m,x,h),yd.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,m,x,h)}else this.curveType==="catmullrom"&&(gd.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),xd.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),yd.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(gd.calc(l),xd.calc(l),yd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sg(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function fv(n,e){let t=1-n;return t*t*e}function pv(n,e){return 2*(1-n)*n*e}function mv(n,e){return n*n*e}function po(n,e,t,i){return fv(n,e)+pv(n,t)+mv(n,i)}function gv(n,e){let t=1-n;return t*t*t*e}function xv(n,e){let t=1-n;return 3*t*t*n*e}function yv(n,e){return 3*(1-n)*n*n*e}function _v(n,e){return n*n*n*e}function mo(n,e,t,i,s){return gv(n,e)+xv(n,t)+yv(n,i)+_v(n,s)}var To=class extends ni{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(mo(e,s.x,r.x,a.x,o.x),mo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends ni{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(mo(e,s.x,r.x,a.x,o.x),mo(e,s.y,r.y,a.y,o.y),mo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends ni{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends ni{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends ni{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(po(e,s.x,r.x,a.x),po(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ic=class extends ni{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(po(e,s.x,r.x,a.x),po(e,s.y,r.y,a.y),po(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(sg(o,l.x,c.x,u.x,d.x),sg(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Ad=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:wc,CubicBezierCurve:To,CubicBezierCurve3:Cc,EllipseCurve:va,LineCurve:wo,LineCurve3:Rc,QuadraticBezierCurve:Co,QuadraticBezierCurve3:Ic,SplineCurve:Ro}),Pc=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ad[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ad[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xr=class extends Pc{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new wo(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Co(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new To(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ro(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new va(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ba=class extends xr{constructor(e){super(e),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new xr().fromJSON(s))}return this}};function vv(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ex(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Ev(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let f=t;f<s;f+=t){let p=n[f],m=n[f+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Io(r,a,t,o,l,c,0),a}function ex(n,e,t,i,s){let r;if(s===Uv(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=rg(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=rg(a/i|0,n[a],n[a+1],r);return r&&Ma(r,r.next)&&(Do(r),r=r.next),r}function yr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ma(t,t.next)||zt(t.prev,t,t.next)===0)){if(Do(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Io(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Iv(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Mv(n,i,s,r):bv(n)){e.push(l.i,n.i,c.i),Do(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Sv(yr(n),e),Io(n,e,t,i,s,r,2)):a===2&&Av(n,e,t,i,s,r):Io(yr(n),e,t,i,s,r,1);break}}}function bv(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&co(s,o,r,l,a,c,m.x,m.y)&&zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Mv(n,e,t,i){let s=n.prev,r=n,a=n.next;if(zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),m=Math.min(u,d,f),x=Math.max(o,l,c),h=Math.max(u,d,f),g=Ed(p,m,e,t,i),_=Ed(x,h,e,t,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=h&&M!==s&&M!==a&&co(o,u,l,d,c,f,M.x,M.y)&&zt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=p&&v.x<=x&&v.y>=m&&v.y<=h&&v!==s&&v!==a&&co(o,u,l,d,c,f,v.x,v.y)&&zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=h&&M!==s&&M!==a&&co(o,u,l,d,c,f,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=m&&v.y<=h&&v!==s&&v!==a&&co(o,u,l,d,c,f,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Sv(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ma(i,s)&&nx(i,t,t.next,s)&&Po(i,s)&&Po(s,i)&&(e.push(i.i,t.i,s.i),Do(t),Do(t.next),t=n=s),t=t.next}while(t!==n);return yr(t)}function Av(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lv(a,o)){let l=ix(a,o);a=yr(a,a.next),l=yr(l,l.next),Io(a,e,t,i,s,r,0),Io(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ev(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=ex(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Dv(c))}s.sort(Tv);for(let r=0;r<s.length;r++)t=wv(s[r],t);return t}function Tv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function wv(n,e){let t=Cv(n,e);if(!t)return e;let i=ix(t,n);return yr(i,i.next),yr(t,t.next)}function Cv(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ma(n,t))return t;do{if(Ma(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&tx(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Po(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Rv(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Rv(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function Iv(n,e,t,i){let s=n;do s.z===0&&(s.z=Ed(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Pv(s)}function Pv(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ed(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function tx(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function co(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&tx(n,e,t,i,s,r,a,o)}function Lv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Nv(n,e)&&(Po(n,e)&&Po(e,n)&&Ov(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||Ma(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ma(n,e){return n.x===e.x&&n.y===e.y}function nx(n,e,t,i){let s=oc(zt(n,e,t)),r=oc(zt(n,e,i)),a=oc(zt(t,i,n)),o=oc(zt(t,i,e));return!!(s!==r&&a!==o||s===0&&ac(n,t,e)||r===0&&ac(n,i,e)||a===0&&ac(t,n,i)||o===0&&ac(t,e,i))}function ac(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function oc(n){return n>0?1:n<0?-1:0}function Nv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&nx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Po(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function Ov(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ix(n,e){let t=Td(n.i,n.x,n.y),i=Td(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function rg(n,e,t,i){let s=Td(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Do(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Td(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uv(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var wd=class{static triangulate(e,t,i=2){return vv(e,t,i)}},fr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ag(e),og(i,e);let a=e.length;t.forEach(ag);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,og(i,t[l]);let o=wd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ag(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function og(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Lo=class n extends cn{constructor(e=new ba([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Fv,M,v=!1,b,w,y,A;if(g){M=g.getSpacedPoints(u),v=!0,f=!1;let ie=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(u,ie),w=new V,y=new V,A=new V}f||(h=0,p=0,m=0,x=0);let z=o.extractPoints(c),C=z.shape,L=z.holes;if(!fr.isClockWise(C)){C=C.reverse();for(let ie=0,pe=L.length;ie<pe;ie++){let de=L[ie];fr.isClockWise(de)&&(L[ie]=de.reverse())}}function N(ie){let de=10000000000000001e-36,we=ie[0];for(let ye=1;ye<=ie.length;ye++){let ke=ye%ie.length,Ce=ie[ke],Xe=Ce.x-we.x,nt=Ce.y-we.y,xt=Xe*Xe+nt*nt,H=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(we.x),Math.abs(we.y)),Wt=de*H*H;if(xt<=Wt){ie.splice(ke,1),ye--;continue}we=Ce}}N(C),L.forEach(N);let E=L.length,P=C;for(let ie=0;ie<E;ie++){let pe=L[ie];C=C.concat(pe)}function D(ie,pe,de){return pe||Ze("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(pe,de)}let R=C.length;function W(ie,pe,de){let we,ye,ke,Ce=ie.x-pe.x,Xe=ie.y-pe.y,nt=de.x-ie.x,xt=de.y-ie.y,H=Ce*Ce+Xe*Xe,Wt=Ce*xt-Xe*nt;if(Math.abs(Wt)>Number.EPSILON){let ct=Math.sqrt(H),Ct=Math.sqrt(nt*nt+xt*xt),Ae=pe.x-Xe/ct,kt=pe.y+Ce/ct,Ve=de.x-xt/Ct,Je=de.y+nt/Ct,I=((Ve-Ae)*xt-(Je-kt)*nt)/(Ce*xt-Xe*nt);we=Ae+Ce*I-ie.x,ye=kt+Xe*I-ie.y;let S=we*we+ye*ye;if(S<=2)return new xe(we,ye);ke=Math.sqrt(S/2)}else{let ct=!1;Ce>Number.EPSILON?nt>Number.EPSILON&&(ct=!0):Ce<-Number.EPSILON?nt<-Number.EPSILON&&(ct=!0):Math.sign(Xe)===Math.sign(xt)&&(ct=!0),ct?(we=-Xe,ye=Ce,ke=Math.sqrt(H)):(we=Ce,ye=Xe,ke=Math.sqrt(H/2))}return new xe(we/ke,ye/ke)}let U=[];for(let ie=0,pe=P.length,de=pe-1,we=ie+1;ie<pe;ie++,de++,we++)de===pe&&(de=0),we===pe&&(we=0),U[ie]=W(P[ie],P[de],P[we]);let X=[],k,J=U.concat();for(let ie=0,pe=E;ie<pe;ie++){let de=L[ie];k=[];for(let we=0,ye=de.length,ke=ye-1,Ce=we+1;we<ye;we++,ke++,Ce++)ke===ye&&(ke=0),Ce===ye&&(Ce=0),k[we]=W(de[we],de[ke],de[Ce]);X.push(k),J=J.concat(k)}let ce;if(h===0)ce=fr.triangulateShape(P,L);else{let ie=[],pe=[];for(let de=0;de<h;de++){let we=de/h,ye=p*Math.cos(we*Math.PI/2),ke=m*Math.sin(we*Math.PI/2)+x;for(let Ce=0,Xe=P.length;Ce<Xe;Ce++){let nt=D(P[Ce],U[Ce],ke);me(nt.x,nt.y,-ye),we===0&&ie.push(nt)}for(let Ce=0,Xe=E;Ce<Xe;Ce++){let nt=L[Ce];k=X[Ce];let xt=[];for(let H=0,Wt=nt.length;H<Wt;H++){let ct=D(nt[H],k[H],ke);me(ct.x,ct.y,-ye),we===0&&xt.push(ct)}we===0&&pe.push(xt)}}ce=fr.triangulateShape(ie,pe)}let B=ce.length,$=m+x;for(let ie=0;ie<R;ie++){let pe=f?D(C[ie],J[ie],$):C[ie];v?(y.copy(b.normals[0]).multiplyScalar(pe.x),w.copy(b.binormals[0]).multiplyScalar(pe.y),A.copy(M[0]).add(y).add(w),me(A.x,A.y,A.z)):me(pe.x,pe.y,0)}for(let ie=1;ie<=u;ie++)for(let pe=0;pe<R;pe++){let de=f?D(C[pe],J[pe],$):C[pe];v?(y.copy(b.normals[ie]).multiplyScalar(de.x),w.copy(b.binormals[ie]).multiplyScalar(de.y),A.copy(M[ie]).add(y).add(w),me(A.x,A.y,A.z)):me(de.x,de.y,d/u*ie)}for(let ie=h-1;ie>=0;ie--){let pe=ie/h,de=p*Math.cos(pe*Math.PI/2),we=m*Math.sin(pe*Math.PI/2)+x;for(let ye=0,ke=P.length;ye<ke;ye++){let Ce=D(P[ye],U[ye],we);me(Ce.x,Ce.y,d+de)}for(let ye=0,ke=L.length;ye<ke;ye++){let Ce=L[ye];k=X[ye];for(let Xe=0,nt=Ce.length;Xe<nt;Xe++){let xt=D(Ce[Xe],k[Xe],we);v?me(xt.x,xt.y+M[u-1].y,M[u-1].x+de):me(xt.x,xt.y,d+de)}}}te(),ue();function te(){let ie=s.length/3;if(f){let pe=0,de=R*pe;for(let we=0;we<B;we++){let ye=ce[we];qe(ye[2]+de,ye[1]+de,ye[0]+de)}pe=u+h*2,de=R*pe;for(let we=0;we<B;we++){let ye=ce[we];qe(ye[0]+de,ye[1]+de,ye[2]+de)}}else{for(let pe=0;pe<B;pe++){let de=ce[pe];qe(de[2],de[1],de[0])}for(let pe=0;pe<B;pe++){let de=ce[pe];qe(de[0]+R*u,de[1]+R*u,de[2]+R*u)}}i.addGroup(ie,s.length/3-ie,0)}function ue(){let ie=s.length/3,pe=0;ae(P,pe),pe+=P.length;for(let de=0,we=L.length;de<we;de++){let ye=L[de];ae(ye,pe),pe+=ye.length}i.addGroup(ie,s.length/3-ie,1)}function ae(ie,pe){let de=ie.length;for(;--de>=0;){let we=de,ye=de-1;ye<0&&(ye=ie.length-1);for(let ke=0,Ce=u+h*2;ke<Ce;ke++){let Xe=R*ke,nt=R*(ke+1),xt=pe+we+Xe,H=pe+ye+Xe,Wt=pe+ye+nt,ct=pe+we+nt;De(xt,H,Wt,ct)}}}function me(ie,pe,de){l.push(ie),l.push(pe),l.push(de)}function qe(ie,pe,de){Be(ie),Be(pe),Be(de);let we=s.length/3,ye=_.generateTopUV(i,s,we-3,we-2,we-1);Ye(ye[0]),Ye(ye[1]),Ye(ye[2])}function De(ie,pe,de,we){Be(ie),Be(pe),Be(we),Be(pe),Be(de),Be(we);let ye=s.length/3,ke=_.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);Ye(ke[0]),Ye(ke[1]),Ye(ke[3]),Ye(ke[1]),Ye(ke[2]),Ye(ke[3])}function Be(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Ye(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Bv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ad[s.type]().fromJSON(s)),new n(i,e.options)}},Fv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[r*3],h=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-d),new xe(f,1-m),new xe(x,1-g)]:[new xe(o,1-l),new xe(u,1-d),new xe(p,1-m),new xe(h,1-g)]}};function Bv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var No=class n extends cn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,p=[],m=[],x=[],h=[];for(let g=0;g<u;g++){let _=g*f-a;for(let M=0;M<c;M++){let v=M*d-r;m.push(v,-_,0),x.push(0,0,1),h.push(M/o),h.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,v=_+c*(g+1),b=_+1+c*(g+1),w=_+1+c*g;p.push(M,v,w),p.push(v,b,w)}this.setIndex(p),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Tr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(lg(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(lg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function An(n){let e={};for(let t=0;t<n.length;t++){let i=Tr(n[t]);for(let s in i)e[s]=i[s]}return e}function lg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var sx={clone:Tr,merge:An},kv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kv,this.fragmentShader=Gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=zv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dc=class extends Vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},us=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Lc=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function lc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oc=class extends zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bd,endingEnd:bd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Md:r=e,o=2*t-i;break;case Sd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Md:a=e,l=2*i-t;break;case Sd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),x=m*m,h=x*m,g=-f*h+2*f*x-f*m,_=(1+f)*h+(-1.5-2*f)*x+(-.5+f)*m+1,M=(-1-p)*h+(1.5+p)*x+.5*m,v=p*h-p*x;for(let b=0;b!==o;++b)r[b]=g*a[u+b]+_*a[c+b]+M*a[l+b]+v*a[d+b];return r}},Uc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},Fc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bc=class extends zs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-t)/(s-t),x=1-m;for(let h=0;h!==o;++h)r[h]=a[c+h]*x+a[l+h]*m;return r}let f=o*2,p=e-1;for(let m=0;m!==o;++m){let x=a[c+m],h=a[l+m],g=p*f+m*2,_=d[g],M=d[g+1],v=e*f+m*2,b=u[v],w=u[v+1],y=Vv(i,t,_,b,s);r[m]=rx(y,x,M,w,h)}return r}};function rx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Hv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Vv(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=rx(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Hv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),lc(e.settings)&&(i.settings={inTangents:sa(e.settings.inTangents,Array),outTangents:sa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case ha:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break;case vd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return hc;case this.InterpolantFactoryMethodBezier:return vd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;lc(this.settings)&&(cg(this.settings.inTangents,e),cg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;lc(this.settings)&&(ug(this.settings.inTangents,e),ug(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&L1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===hc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,f=d-i,p=d+i;for(let m=0;m!==i;++m){let x=t[d+m];if(x!==t[f+m]||x!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,lc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ug(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=ha;var ks=class extends ii{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=pr;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};zc.prototype.ValueTypeName="color";var kc=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};kc.prototype.ValueTypeName="number";var Gc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oo=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends ii{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=pr;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Hc.prototype.ValueTypeName="vector";var Vc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ax=new Vc,Wc=class{constructor(e){this.manager=e!==void 0?e:ax,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fo=class extends Uo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_d=new _t,hg=new V,dg=new V,Xc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hg.setFromMatrixPosition(e.matrixWorld),t.position.copy(hg),dg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){_d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(_d,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===da||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cc=new V,uc=new On,Hi=new V,Bo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cc,uc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,uc,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(cc,uc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,uc,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new V,fg=new xe,pg=new xe,Ln=class extends Bo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,fg,pg),t.subVectors(pg,fg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ho*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zo=class extends Bo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cd=class extends Xc{constructor(){super(new zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Cd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ra=-90,aa=1,Sa=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(ra,aa,e,t);s.layers=this.layers,this.add(s);let r=new Ln(ra,aa,e,t);r.layers=this.layers,this.add(r);let a=new Ln(ra,aa,e,t);a.layers=this.layers,this.add(a);let o=new Ln(ra,aa,e,t);o.layers=this.layers,this.add(o);let l=new Ln(ra,aa,e,t);l.layers=this.layers,this.add(l);let c=new Ln(ra,aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},qc=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uf="\\[\\]\\.:\\/",Wv=new RegExp("["+uf+"]","g"),hf="[^"+uf+"]",Xv="[^"+uf.replace("\\.","")+"]",qv=/((?:WC+[\/:])*)/.source.replace("WC",hf),Yv=/(WCOD+)?/.source.replace("WCOD",Xv),jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hf),$v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hf),Zv=new RegExp("^"+qv+Yv+jv+$v+"$"),Jv=["material","materials","bones","map"],Rd=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wv,"")}static parseTrackName(e){let t=Zv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Rd;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gw=new Float32Array(1);var Aa=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Id=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var Go=class extends Ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function df(n,e,t,i){let s=Kv(i);switch(t){case Zd:return n*e;case Kd:return n*e/s.components*s.byteLength;case Qc:return n*e/s.components*s.byteLength;case Xs:return n*e*2/s.components*s.byteLength;case eu:return n*e*2/s.components*s.byteLength;case Jd:return n*e*3/s.components*s.byteLength;case si:return n*e*4/s.components*s.byteLength;case tu:return n*e*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case iu:case ru:return Math.max(n,16)*Math.max(e,8)/4;case nu:case su:return Math.max(n,8)*Math.max(e,8)/2;case au:case ou:case cu:case uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lu:case Yo:case hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _u:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Au:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tu:case wu:case Cu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ru:case Iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jo:case Pu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kv(n){switch(n){case Wn:case qd:return{byteLength:1,components:1};case Ra:case Yd:case Di:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case Ii:case Zc:case Pi:return{byteLength:4,components:1};case jd:case $d:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cx(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qv(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<d.length;p++){let m=d[f],x=d[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,m=d.length;p<m;p++){let x=d[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var eb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tb=`#ifdef USE_ALPHAHASH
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
#endif`,nb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ib=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ab=`#ifdef USE_AOMAP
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
#endif`,ob=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lb=`#ifdef USE_BATCHING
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
#endif`,cb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ub=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,db=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fb=`#ifdef USE_IRIDESCENCE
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
#endif`,pb=`#ifdef USE_BUMPMAP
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
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sb=`#define PI 3.141592653589793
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
} // validated`,Ab=`vec3 transformedNormal = objectNormal;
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
#endif`,Eb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ib=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pb=`#ifdef USE_ENVMAP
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
#endif`,Db=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lb=`#ifdef USE_ENVMAP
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
#endif`,Nb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ob=`#ifdef USE_ENVMAP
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
#endif`,Ub=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kb=`#ifdef USE_GRADIENTMAP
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
}`,Gb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xb=`#ifdef USE_ENVMAP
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
#endif`,qb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zb=`PhysicalMaterial material;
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
#endif`,Jb=`uniform sampler2D dfgLUT;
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
}`,Kb=`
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
#endif`,Qb=`#if defined( RE_IndirectDiffuse )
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
#endif`,eM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cM=`#if defined( USE_POINTS_UV )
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
#endif`,uM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fM=`#if defined( USE_MORPHCOLORS )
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
#endif`,pM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mM=`#ifdef USE_MORPHTARGETS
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
#endif`,gM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,MM=`#ifdef USE_NORMALMAP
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
#endif`,SM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,EM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BM=`float getShadowMask() {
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
}`,zM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kM=`#ifdef USE_SKINNING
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
#endif`,GM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HM=`#ifdef USE_SKINNING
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
#endif`,VM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YM=`#ifdef USE_TRANSMISSION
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
#endif`,jM=`#ifdef USE_TRANSMISSION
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
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,QM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eS=`uniform sampler2D t2D;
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
}`,tS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nS=`uniform float backgroundBlurriness;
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
}`,iS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rS=`#include <common>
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
}`,aS=`#if DEPTH_PACKING == 3200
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
}`,oS=`#define DISTANCE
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
}`,lS=`#define DISTANCE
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
}`,cS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hS=`uniform float scale;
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
}`,dS=`uniform vec3 diffuse;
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
}`,fS=`#include <common>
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
}`,pS=`uniform vec3 diffuse;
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
}`,mS=`#define LAMBERT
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
}`,gS=`#define LAMBERT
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
}`,xS=`#define MATCAP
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
}`,yS=`#define MATCAP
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
}`,_S=`#define NORMAL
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
}`,vS=`#define NORMAL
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
}`,bS=`#define PHONG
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
}`,MS=`#define PHONG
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
}`,SS=`#define STANDARD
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
}`,AS=`#define STANDARD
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
}`,ES=`#define TOON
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
}`,TS=`#define TOON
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
}`,wS=`uniform float size;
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
}`,CS=`uniform vec3 diffuse;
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
}`,RS=`#include <common>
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
}`,IS=`uniform vec3 color;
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
}`,PS=`uniform float rotation;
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
}`,DS=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:eb,alphahash_pars_fragment:tb,alphamap_fragment:nb,alphamap_pars_fragment:ib,alphatest_fragment:sb,alphatest_pars_fragment:rb,aomap_fragment:ab,aomap_pars_fragment:ob,batching_pars_vertex:lb,batching_vertex:cb,begin_vertex:ub,beginnormal_vertex:hb,bsdfs:db,iridescence_fragment:fb,bumpmap_pars_fragment:pb,clipping_planes_fragment:mb,clipping_planes_pars_fragment:gb,clipping_planes_pars_vertex:xb,clipping_planes_vertex:yb,color_fragment:_b,color_pars_fragment:vb,color_pars_vertex:bb,color_vertex:Mb,common:Sb,defaultnormal_vertex:Ab,displacementmap_pars_vertex:Eb,displacementmap_vertex:Tb,emissivemap_fragment:wb,emissivemap_pars_fragment:Cb,colorspace_fragment:Rb,colorspace_pars_fragment:Ib,envmap_fragment:Pb,envmap_common_pars_fragment:Db,envmap_pars_fragment:Lb,envmap_pars_vertex:Nb,envmap_physical_pars_fragment:Xb,envmap_vertex:Ob,fog_vertex:Ub,fog_pars_vertex:Fb,fog_fragment:Bb,fog_pars_fragment:zb,gradientmap_pars_fragment:kb,lightmap_pars_fragment:Gb,lights_lambert_fragment:Hb,lights_lambert_pars_fragment:Vb,lights_pars_begin:Wb,lights_toon_fragment:qb,lights_toon_pars_fragment:Yb,lights_phong_fragment:jb,lights_phong_pars_fragment:$b,lights_physical_fragment:Zb,lights_physical_pars_fragment:Jb,lights_fragment_begin:Kb,lights_fragment_maps:Qb,lights_fragment_end:eM,lightprobes_pars_fragment:tM,logdepthbuf_fragment:nM,logdepthbuf_pars_fragment:iM,logdepthbuf_pars_vertex:sM,logdepthbuf_vertex:rM,map_fragment:aM,map_pars_fragment:oM,map_particle_fragment:lM,map_particle_pars_fragment:cM,metalnessmap_fragment:uM,metalnessmap_pars_fragment:hM,morphinstance_vertex:dM,morphcolor_vertex:fM,morphnormal_vertex:pM,morphtarget_pars_vertex:mM,morphtarget_vertex:gM,normal_fragment_begin:xM,normal_fragment_maps:yM,normal_pars_fragment:_M,normal_pars_vertex:vM,normal_vertex:bM,normalmap_pars_fragment:MM,clearcoat_normal_fragment_begin:SM,clearcoat_normal_fragment_maps:AM,clearcoat_pars_fragment:EM,iridescence_pars_fragment:TM,opaque_fragment:wM,packing:CM,premultiplied_alpha_fragment:RM,project_vertex:IM,dithering_fragment:PM,dithering_pars_fragment:DM,roughnessmap_fragment:LM,roughnessmap_pars_fragment:NM,shadowmap_pars_fragment:OM,shadowmap_pars_vertex:UM,shadowmap_vertex:FM,shadowmask_pars_fragment:BM,skinbase_vertex:zM,skinning_pars_vertex:kM,skinning_vertex:GM,skinnormal_vertex:HM,specularmap_fragment:VM,specularmap_pars_fragment:WM,tonemapping_fragment:XM,tonemapping_pars_fragment:qM,transmission_fragment:YM,transmission_pars_fragment:jM,uv_pars_fragment:$M,uv_pars_vertex:ZM,uv_vertex:JM,worldpos_vertex:KM,background_vert:QM,background_frag:eS,backgroundCube_vert:tS,backgroundCube_frag:nS,cube_vert:iS,cube_frag:sS,depth_vert:rS,depth_frag:aS,distance_vert:oS,distance_frag:lS,equirect_vert:cS,equirect_frag:uS,linedashed_vert:hS,linedashed_frag:dS,meshbasic_vert:fS,meshbasic_frag:pS,meshlambert_vert:mS,meshlambert_frag:gS,meshmatcap_vert:xS,meshmatcap_frag:yS,meshnormal_vert:_S,meshnormal_frag:vS,meshphong_vert:bS,meshphong_frag:MS,meshphysical_vert:SS,meshphysical_frag:AS,meshtoon_vert:ES,meshtoon_frag:TS,points_vert:wS,points_frag:CS,shadow_vert:RS,shadow_frag:IS,sprite_vert:PS,sprite_frag:DS},Ie={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},qi={basic:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:An([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:An([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:An([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:An([Ie.points,Ie.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:An([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:An([Ie.common,Ie.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:An([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:An([Ie.sprite,Ie.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:An([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:An([Ie.lights,Ie.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};qi.physical={uniforms:An([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Lu={r:0,b:0,g:0},LS=new _t,Rx=new Ke;Rx.set(-1,0,0,0,1,0,0,0,1);function NS(n,e,t,i,s,r){let a=new tt(0),o=s===!0?0:1,l,c,u=null,d=0,f=null;function p(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=e.get(M,v)}return M}function m(_){let M=!1,v=p(_);v===null?h(a,o):v&&v.isColor&&(h(v,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,M){let v=p(M);v&&v.isCubeTexture?(c===void 0&&(c=new gn(new Bs(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Tr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(LS.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rx),c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Et,(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new gn(new No(2,2),new Vi({name:"BackgroundMaterial",uniforms:Tr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Et,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function h(_,M){_.getRGB(Lu,cf(n)),t.buffers.color.setClear(Lu.r,Lu.g,Lu.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,h(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,h(a,o)},render:m,addToRenderList:x,dispose:g}}function OS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,O,N,E,P){let D=!1,R=d(L,E,N,O);r!==R&&(r=R,c(r.object)),D=p(L,E,N,P),D&&m(L,E,N,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,v(L,O,N,E),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function d(L,O,N,E){let P=E.wireframe===!0,D=i[O.id];D===void 0&&(D={},i[O.id]=D);let R=L.isInstancedMesh===!0?L.id:0,W=D[R];W===void 0&&(W={},D[R]=W);let U=W[N.id];U===void 0&&(U={},W[N.id]=U);let X=U[P];return X===void 0&&(X=f(l()),U[P]=X),X}function f(L){let O=[],N=[],E=[];for(let P=0;P<t;P++)O[P]=0,N[P]=0,E[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:E,object:L,attributes:{},index:null}}function p(L,O,N,E){let P=r.attributes,D=O.attributes,R=0,W=N.getAttributes();for(let U in W)if(W[U].location>=0){let k=P[U],J=D[U];if(J===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),k===void 0||k.attribute!==J||J&&k.data!==J.data)return!0;R++}return r.attributesNum!==R||r.index!==E}function m(L,O,N,E){let P={},D=O.attributes,R=0,W=N.getAttributes();for(let U in W)if(W[U].location>=0){let k=D[U];k===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(k=L.instanceColor));let J={};J.attribute=k,k&&k.data&&(J.data=k.data),P[U]=J,R++}r.attributes=P,r.attributesNum=R,r.index=E}function x(){let L=r.newAttributes;for(let O=0,N=L.length;O<N;O++)L[O]=0}function h(L){g(L,0)}function g(L,O){let N=r.newAttributes,E=r.enabledAttributes,P=r.attributeDivisors;N[L]=1,E[L]===0&&(n.enableVertexAttribArray(L),E[L]=1),P[L]!==O&&(n.vertexAttribDivisor(L,O),P[L]=O)}function _(){let L=r.newAttributes,O=r.enabledAttributes;for(let N=0,E=O.length;N<E;N++)O[N]!==L[N]&&(n.disableVertexAttribArray(N),O[N]=0)}function M(L,O,N,E,P,D,R){R===!0?n.vertexAttribIPointer(L,O,N,P,D):n.vertexAttribPointer(L,O,N,E,P,D)}function v(L,O,N,E){x();let P=E.attributes,D=N.getAttributes(),R=O.defaultAttributeValues;for(let W in D){let U=D[W];if(U.location>=0){let X=P[W];if(X===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),X!==void 0){let k=X.normalized,J=X.itemSize,ce=e.get(X);if(ce===void 0)continue;let B=ce.buffer,$=ce.type,te=ce.bytesPerElement,ue=$===n.INT||$===n.UNSIGNED_INT||X.gpuType===Zc;if(X.isInterleavedBufferAttribute){let ae=X.data,me=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,qe=X.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let De=0;De<U.locationSize;De++)g(U.location+De,ae.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let De=0;De<U.locationSize;De++)h(U.location+De);n.bindBuffer(n.ARRAY_BUFFER,B);for(let De=0;De<U.locationSize;De++)M(U.location+De,J/U.locationSize,$,k,me*te,(qe+J/U.locationSize*De)*te,ue)}else{if(X.isInstancedBufferAttribute){for(let ae=0;ae<U.locationSize;ae++)g(U.location+ae,X.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ae=0;ae<U.locationSize;ae++)h(U.location+ae);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ae=0;ae<U.locationSize;ae++)M(U.location+ae,J/U.locationSize,$,k,J*te,J/U.locationSize*ae*te,ue)}}else if(R!==void 0){let k=R[W];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(U.location,k);break;case 3:n.vertexAttrib3fv(U.location,k);break;case 4:n.vertexAttrib4fv(U.location,k);break;default:n.vertexAttrib1fv(U.location,k)}}}}_()}function b(){z();for(let L in i){let O=i[L];for(let N in O){let E=O[N];for(let P in E){let D=E[P];for(let R in D)u(D[R].object),delete D[R];delete E[P]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let N in O){let E=O[N];for(let P in E){let D=E[P];for(let R in D)u(D[R].object),delete D[R];delete E[P]}}delete i[L.id]}function y(L){for(let O in i){let N=i[O];for(let E in N){let P=N[E];if(P[L.id]===void 0)continue;let D=P[L.id];for(let R in D)u(D[R].object),delete D[R];delete P[L.id]}}}function A(L){for(let O in i){let N=i[O],E=L.isInstancedMesh===!0?L.id:0,P=N[E];if(P!==void 0){for(let D in P){let R=P[D];for(let W in R)u(R[W].object),delete R[W];delete P[D]}delete N[E],Object.keys(N).length===0&&delete i[O]}}}function z(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:h,disableUnusedAttributes:_}}function US(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function FS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==si&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let A=y===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Wn&&y!==Pi&&!A&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:h,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:w}}function BS(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Dn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let m=d.clippingPlanes,x=d.clipIntersection,h=d.clipShadows,g=n.get(d);if(!s||m===null||m.length===0||r&&!h)r?u(null):c();else{let _=r?0:i,M=_*4,v=g.clippingState||null;l.value=v,v=u(m,f,M,p);for(let b=0;b!==M;++b)v[b]=t[b];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,m){let x=d!==null?d.length:0,h=null;if(x!==0){if(h=l.value,m!==!0||h===null){let g=p+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(h===null||h.length<g)&&(h=new Float32Array(g));for(let M=0,v=p;M!==x;++M,v+=4)a.copy(d[M]).applyMatrix4(_,o),a.normal.toArray(h,v),h[v+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,h}}var Jo=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:_r});r.uniforms.tEquirect.value=t;let a=new gn(s,r),o=t.minFilter;return t.minFilter===Ri&&(t.minFilter=pn),new Sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ox=256,zS=3,kS=20,Ix=256,Px=16,GS=3,HS=new V,VS=new tt,Ou=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sa(1,10,null),this._boxMesh=new gn(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=HS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(VS));let h=new Sa(i,s,u);return h.position.copy(o),h.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ux(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ox,af(e))}_fromTexture(e,t){e.mapping===br||e.mapping===wa?this._setSize(e.image.length===0?ox:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=lx(e,!1,!1),i=Math.log2(e)-zS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lx(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===br||e.mapping===wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=ux()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=WS(),this._integrationMaterial=XS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Px);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-GS)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ix*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function lx(n,e,t){return new Jo(n,{minFilter:Ri,generateMipmaps:e,type:Di,colorSpace:go,depthBuffer:t})}function Ko(n,e,t){return new Vi({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Fn,blending:_r,depthTest:!1,depthWrite:!1})}function WS(){return Ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ix}u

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
	`)}function XS(){return Ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Px}},`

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
	`)}function qS(){return Ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kS}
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
	`)}function cx(){return Ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ux(){return Ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function YS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Yc||p===jc)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Jo(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===Yc||p===jc,x=p===br||p===wa;if(m||x){let h=t.get(f),g=h!==void 0?h.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Ou(n)),h=m?i.fromEquirectangular(f,h):i.fromCubemap(f,h),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),h.texture;if(h!==void 0)return h.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Ou(n)),h=m?i.fromEquirectangular(f):i.fromCubemap(f),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),f.addEventListener("dispose",u),h.texture):null}}}return f}function o(f,p){return p===Yc?f.mapping=br:p===jc&&(f.mapping=wa),f}function l(f){let p=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function jS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&uo("WebGLRenderer: "+i+" extension not supported."),s}}}function $S(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let h in m.attributes)e.remove(m.attributes[h]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let h in x)e.update(x[h],n.ARRAY_BUFFER)}function d(m){let x=m.index,h=m.attributes.position,g=0;if(h===void 0)return;let _=x!==null?x.array.length:h.array.length/3-1,M=h.count>=65535?Mo:bo,v=new M(Math.ceil(_/3)*6,1),b=v.array;if(x!==null){let y=x.array;g=x.version;for(let A=0,z=0;A<_;A+=3){let C=y[A+0],L=y[A+1],O=y[A+2];b[z++]=C,b[z++]=L,b[z++]=L,b[z++]=O,b[z++]=O,b[z++]=C}}else{g=h.version;for(let y=0,A=0;y<_;y+=3){let z=y+0,C=y+1,L=y+2;b[A++]=z,b[A++]=C,b[A++]=C,b[A++]=L,b[A++]=L,b[A++]=z}}v.version=g;let w=r.get(m);w&&e.remove(w),r.set(m,v)}function f(m){let x=r.get(m);if(x){let h=m.index;h!==null&&x.version<h.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function ZS(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*a,p),t.update(f,i,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let x=0;for(let h=0;h<p;h++)x+=f[h];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function JS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function KS(n,e,t){let i=new WeakMap,s=new Ot;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let z=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;p===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*b*4*d),y=new _o(w,v,b,d);y.type=Pi,y.needsUpdate=!0;let A=M*4;for(let C=0;C<d;C++){let L=h[C],O=g[C],N=_[C],E=v*b*4*C;for(let P=0;P<L.count;P++){let D=P*A;p===!0&&(s.fromBufferAttribute(L,P),w[E+D+0]=s.x,w[E+D+1]=s.y,w[E+D+2]=s.z,w[E+D+3]=0),m===!0&&(s.fromBufferAttribute(O,P),w[E+D+4]=s.x,w[E+D+5]=s.y,w[E+D+6]=s.z,w[E+D+7]=0),x===!0&&(s.fromBufferAttribute(N,P),w[E+D+8]=s.x,w[E+D+9]=s.y,w[E+D+10]=s.z,w[E+D+11]=N.itemSize===4?s.w:1)}}f={count:d,texture:y,size:new xe(v,b)},i.set(o,f),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function QS(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var eA={[Bd]:"LINEAR_TONE_MAPPING",[zd]:"REINHARD_TONE_MAPPING",[kd]:"CINEON_TONE_MAPPING",[Gd]:"ACES_FILMIC_TONE_MAPPING",[Vd]:"AGX_TONE_MAPPING",[Wd]:"NEUTRAL_TONE_MAPPING",[Hd]:"CUSTOM_TONE_MAPPING"};function tA(n,e,t,i,s,r){let a=new ti(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new cn;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let d=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gn(u,d),p=new zo(-1,1,1,-1,0,1),m=null,x=null,h=!1,g,_=null,M=[],v=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),l!==null&&l.setSize(b,w);for(let y=0;y<M.length;y++){let A=M[y];A.setSize&&A.setSize(b,w)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let w=a.width,y=a.height;M.length>0&&o===null&&(o=new ti(w,y,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new ti(w,y,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&M.some(z=>z.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new cs(w,y),r===!0&&(c.format=hs,c.type=Sr)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let z=0;z<M.length;z++){let C=M[z];C.setSize&&C.setSize(w,y),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,w){if(h||b.toneMapping===Wi&&M.length===0)return!1;if(_=w,w!==null){let y=w.width,A=w.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return v===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Wi,!0},this.hasRenderPass=function(){return v},this.end=function(b,w){b.toneMapping=g,h=!0;let y=a,A=o;for(let z=0;z<M.length;z++){let C=M[z];C.enabled!==!1&&(C.render(b,A,y,w),C.needsSwap!==!1&&(y=A,A=A===o?l:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,d.defines={},mt.getTransfer(m)===Et&&(d.defines.SRGB_TRANSFER="");let z=eA[x];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(_),b.render(f,p),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Dx=new Un,Lx=new cs(1,1),Nx=new Ao(1),Ox=new _o,Ux=new bc,Fx=new So,hx=[],dx=[],fx=new Float32Array(16),px=new Float32Array(9),mx=new Float32Array(4);function Pa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=hx[s];if(r===void 0&&(r=new Float32Array(s),hx[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fu(n,e){let t=dx[e];t===void 0&&(t=new Int32Array(e),dx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function sA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function rA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function aA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;mx.set(i),n.uniformMatrix2fv(this.addr,!1,mx),tn(t,i)}}function oA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;px.set(i),n.uniformMatrix3fv(this.addr,!1,px),tn(t,i)}}function lA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;fx.set(i),n.uniformMatrix4fv(this.addr,!1,fx),tn(t,i)}}function cA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function hA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function dA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function fA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function mA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function gA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Bu(n){return n.version===0&&(n.compareFunction=tf,n.needsUpdate=!0),n}function xA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bu(Lx):r=Dx,t.setTexture2D(e||r,s)}function yA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ux,s)}function _A(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bu(Nx):r=Fx,t.setTextureCube(e||r,s)}function vA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ox,s)}function bA(n){switch(n){case 5126:return nA;case 35664:return iA;case 35665:return sA;case 35666:return rA;case 35674:return aA;case 35675:return oA;case 35676:return lA;case 5124:case 35670:return cA;case 35667:case 35671:return uA;case 35668:case 35672:return hA;case 35669:case 35673:return dA;case 5125:return fA;case 36294:return pA;case 36295:return mA;case 36296:return gA;case 35678:case 36198:case 36298:case 36306:case 35682:return xA;case 35679:case 36299:case 36307:return yA;case 35680:case 36300:case 36308:case 36293:return _A;case 36289:case 36303:case 36311:case 36292:return vA}}function MA(n,e){n.uniform1fv(this.addr,e)}function SA(n,e){let t=Pa(e,this.size,2);n.uniform2fv(this.addr,t)}function AA(n,e){let t=Pa(e,this.size,3);n.uniform3fv(this.addr,t)}function EA(n,e){let t=Pa(e,this.size,4);n.uniform4fv(this.addr,t)}function TA(n,e){let t=Pa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wA(n,e){let t=Pa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function CA(n,e){let t=Pa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function RA(n,e){n.uniform1iv(this.addr,e)}function IA(n,e){n.uniform2iv(this.addr,e)}function PA(n,e){n.uniform3iv(this.addr,e)}function DA(n,e){n.uniform4iv(this.addr,e)}function LA(n,e){n.uniform1uiv(this.addr,e)}function NA(n,e){n.uniform2uiv(this.addr,e)}function OA(n,e){n.uniform3uiv(this.addr,e)}function UA(n,e){n.uniform4uiv(this.addr,e)}function FA(n,e,t){let i=this.cache,s=e.length,r=Fu(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bu(Lx):a=Dx;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function BA(n,e,t){let i=this.cache,s=e.length,r=Fu(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ux,r[a])}function zA(n,e,t){let i=this.cache,s=e.length,r=Fu(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bu(Nx):a=Fx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function kA(n,e,t){let i=this.cache,s=e.length,r=Fu(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ox,r[a])}function GA(n){switch(n){case 5126:return MA;case 35664:return SA;case 35665:return AA;case 35666:return EA;case 35674:return TA;case 35675:return wA;case 35676:return CA;case 5124:case 35670:return RA;case 35667:case 35671:return IA;case 35668:case 35672:return PA;case 35669:case 35673:return DA;case 5125:return LA;case 36294:return NA;case 36295:return OA;case 36296:return UA;case 35678:case 36198:case 36298:case 36306:case 35682:return FA;case 35679:case 36299:case 36307:return BA;case 35680:case 36300:case 36308:case 36293:return zA;case 36289:case 36303:case 36311:case 36292:return kA}}var mf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bA(t.type)}},gf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=GA(t.type)}},xf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ff=/(\w+)(\])?(\[|\.)?/g;function gx(n,e){n.seq.push(e),n.map[e.id]=e}function HA(n,e,t){let i=n.name,s=i.length;for(ff.lastIndex=0;;){let r=ff.exec(i),a=ff.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gx(t,c===void 0?new mf(o,n,e):new gf(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new xf(o),gx(t,d)),t=d}}}var Ia=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);HA(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function xx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var VA=37297,WA=0;function XA(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var yx=new Ke;function qA(n){mt._getMatrix(yx,mt.workingColorSpace,n);let e=`mat3( ${yx.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case xo:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _x(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+XA(n.getShaderSource(e),o)}else return r}function YA(n,e){let t=qA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jA={[Bd]:"Linear",[zd]:"Reinhard",[kd]:"Cineon",[Gd]:"ACESFilmic",[Vd]:"AgX",[Wd]:"Neutral",[Hd]:"Custom"};function $A(n,e){let t=jA[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nu=new V;function ZA(){mt.getLuminanceCoefficients(Nu);let n=Nu.x.toFixed(4),e=Nu.y.toFixed(4),t=Nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function KA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function QA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Zo(n){return n!==""}function vx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eE=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(n){return n.replace(eE,tE)}function tE(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yf(t)}var nE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mx(n){return n.replace(nE,iE)}function iE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var sE={[Ho]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function rE(n){return sE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var aE={[wa]:"ENVMAP_MODE_REFRACTION"};function oE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":aE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lE={[Fd]:"ENVMAP_BLENDING_MULTIPLY",[Ug]:"ENVMAP_BLENDING_MIX",[Fg]:"ENVMAP_BLENDING_ADD"};function cE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":lE[n.combine]||"ENVMAP_BLENDING_NONE"}function uE(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=rE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=oE(t),d=cE(t),f=JA(t),p=KA(r),m=s.createProgram(),x,h,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Zo).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Zo).join(`
`),h.length>0&&(h+=`
`)):(x=[Sx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),h=[Sx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?ot.tonemapping_pars_fragment:"",t.toneMapping!==Wi?$A("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,YA("linearToOutputTexel",t.outputColorSpace),ZA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zo).join(`
`)),a=yf(a),a=vx(a,t),a=bx(a,t),o=yf(o),o=vx(o,t),o=bx(o,t),a=Mx(a),o=Mx(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",t.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let _=g+x+a,M=g+h+o,v=xx(s,s.VERTEX_SHADER,_),b=xx(s,s.FRAGMENT_SHADER,M);s.attachShader(m,v),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(b)||"",E=L.trim(),P=O.trim(),D=N.trim(),R=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,v,b);else{let U=_x(s,v,"vertex"),X=_x(s,b,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+U+`
`+X)}else E!==""?We("WebGLProgram: Program Info Log:",E):(P===""||D==="")&&(W=!1);W&&(C.diagnostics={runnable:R,programLog:E,vertexShader:{log:P,prefix:x},fragmentShader:{log:D,prefix:h}})}s.deleteShader(v),s.deleteShader(b),y=new Ia(s,m),A=QA(s,m)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,VA)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var hE=0,_f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vf(e),t.set(e,i)),i}},vf=class{constructor(e){this.id=hE++,this.code=e,this.usedTimes=0}};function dE(n){return n===Xs||n===Yo||n===jo}function fE(n,e,t,i,s,r){let a=new vo,o=new _f,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,A,z,C,L,O){let N=C.fog,E=L.geometry,P=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,R=e.get(y.envMap||P,D),W=f[y.type],U=i.precision;y.precision!==null&&(U=i.getMaxPrecision(y.precision),U!==y.precision&&We("WebGLProgram.getParameters:",y.precision,"not supported, using",U,"instead."));let X=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,k=X!==void 0?X.length:0,J=0;E.morphAttributes.position!==void 0&&(J=1),E.morphAttributes.normal!==void 0&&(J=2),E.morphAttributes.color!==void 0&&(J=3);let ce,B,$,te;if(W){let Re=qi[W];ce=Re.vertexShader,B=Re.fragmentShader}else{ce=y.vertexShader,B=y.fragmentShader;let Re=o.getVertexShaderStage(y),Tt=o.getFragmentShaderStage(y);o.update(y,Re,Tt),$=Re.id,te=Tt.id}let ue=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),me=L.isInstancedMesh===!0,qe=L.isBatchedMesh===!0,De=!!y.map,Be=!!y.matcap,Ye=!!R,ie=Ye&&R.isPMREMTexture===!0,pe=!!y.aoMap,de=!!y.lightMap,we=!!y.bumpMap&&y.wireframe===!1,ye=!!y.normalMap,ke=!!y.displacementMap,Ce=!!y.emissiveMap,Xe=!!y.metalnessMap,nt=!!y.roughnessMap,xt=y.anisotropy>0,H=y.clearcoat>0,Wt=y.diffuseRoughness>0,ct=y.dispersion>0,Ct=y.retroreflectivity>0,Ae=y.iridescence>0,kt=y.sheen>0,Ve=y.transmission>0,Je=xt&&!!y.anisotropyMap,I=H&&!!y.clearcoatMap,S=H&&!!y.clearcoatNormalMap,Y=H&&!!y.clearcoatRoughnessMap,he=Wt&&!!y.diffuseRoughnessMap,le=Ae&&!!y.iridescenceMap,_e=Ae&&!!y.iridescenceThicknessMap,Ee=kt&&!!y.sheenColorMap,ne=kt&&!!y.sheenRoughnessMap,se=!!y.specularMap,be=!!y.specularColorMap,F=!!y.specularIntensityMap,re=Ve&&!!y.transmissionMap,Q=Ve&&!!y.thicknessMap,Me=!!y.gradientMap,ge=!!y.alphaMap,ve=y.alphaTest>0,Ge=!!y.alphaHash,st=!!y.extensions,fe=Wi;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(fe=n.toneMapping);let He=ie?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,it={shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:ce,fragmentShader:B,defines:y.defines,customVertexShaderID:$,customFragmentShaderID:te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:U,batching:qe,batchingColor:qe&&L._colorsTexture!==null,instancing:me,instancingColor:me&&L.instanceColor!==null,instancingMorph:me&&L.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:De,matcap:Be,envMap:Ye,envMapMode:Ye&&R.mapping,envMapPMREM:ie,envMapMaxLod:ie?He.length-1:null,envMapSize:ie?He[0].width:null,aoMap:pe,lightMap:de,bumpMap:we,normalMap:ye,displacementMap:ke,emissiveMap:Ce,normalMapObjectSpace:ye&&y.normalMapType===zg,normalMapTangentSpace:ye&&y.normalMapType===Du,packedNormalMap:ye&&y.normalMapType===Du&&dE(y.normalMap.format),metalnessMap:Xe,roughnessMap:nt,anisotropy:xt,anisotropyMap:Je,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:Wt,diffuseRoughnessMap:he,dispersion:ct,retroreflection:Ct,iridescence:Ae,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:kt,sheenColorMap:Ee,sheenRoughnessMap:ne,specularMap:se,specularColorMap:be,specularIntensityMap:F,transmission:Ve,transmissionMap:re,thicknessMap:Q,gradientMap:Me,opaque:y.transparent===!1&&y.blending===Ta&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:ve,alphaHash:Ge,combine:y.combine,mapUv:De&&p(y.map.channel),aoMapUv:pe&&p(y.aoMap.channel),lightMapUv:de&&p(y.lightMap.channel),bumpMapUv:we&&p(y.bumpMap.channel),normalMapUv:ye&&p(y.normalMap.channel),displacementMapUv:ke&&p(y.displacementMap.channel),emissiveMapUv:Ce&&p(y.emissiveMap.channel),metalnessMapUv:Xe&&p(y.metalnessMap.channel),roughnessMapUv:nt&&p(y.roughnessMap.channel),anisotropyMapUv:Je&&p(y.anisotropyMap.channel),clearcoatMapUv:I&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(y.sheenRoughnessMap.channel),specularMapUv:se&&p(y.specularMap.channel),specularColorMapUv:be&&p(y.specularColorMap.channel),specularIntensityMapUv:F&&p(y.specularIntensityMap.channel),transmissionMapUv:re&&p(y.transmissionMap.channel),thicknessMapUv:Q&&p(y.thicknessMap.channel),alphaMapUv:ge&&p(y.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(ye||xt),vertexNormals:!!E.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!E.attributes.uv&&(De||ge),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||E.attributes.normal===void 0&&ye===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:J,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:O.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:De&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:Ce&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===xn,flipSided:y.side===Fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:st&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&y.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function x(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)A.push(z),A.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(h(A,y),g(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function h(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapPMREM),y.push(A.envMapMaxLod),y.push(A.envMapSize),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.diffuseRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.numLightProbeGrids),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function g(y,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let A=f[y.type],z;if(A){let C=qi[A];z=sx.clone(C.uniforms)}else z=y.uniforms;return z}function M(y,A){let z=u.get(A);return z!==void 0?++z.usedTimes:(z=new uE(n,A,y,s),c.push(z),u.set(A,z)),z}function v(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function b(y){o.remove(y)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:w}}function pE(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function mE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ax(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ex(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,x,h,g){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:h,group:g},n[e]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=m,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=h,_.group=g),e++,_}function l(f,p,m,x,h,g,_){_.reversedDepth===!0&&(h=-h);let M=o(f,p,m,x,h,g);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(f,p,m,x,h,g){let _=o(f,p,m,x,h,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,p){t.length>1&&t.sort(f||mE),i.length>1&&i.sort(p||Ax),s.length>1&&s.sort(p||Ax)}function d(){for(let f=e,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function gE(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Ex,n.set(i,[a])):s>=r.length?(a=new Ex,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function xE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new tt};break;case"SpotLight":t={position:new V,direction:new V,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function yE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _E=0;function vE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bE(n){let e=new xE,t=yE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new _t,a=new _t;function o(c){let u=0,d=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,m=0,x=0,h=0,g=0,_=0,M=0,v=0,b=0,w=0,y=0,A=0,z=0,C=0;c.sort(vE);for(let O=0,N=c.length;O<N;O++){let E=c[O],P=E.color,D=E.intensity,R=E.distance,W=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Xs?W=E.shadow.map.texture:W=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=P.r*D,d+=P.g*D,f+=P.b*D;else if(E.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(E.sh.coefficients[U],D);C++}else if(E.isSunLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let X=E.shadow,k=t.get(E);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=k,i.sunShadowMap[m]=W;let J=X.getViewportCount();for(let ce=0;ce<J;ce++)i.sunShadowMatrix[x+ce]=X.getMatrix(ce),i.sunShadowCascade[x+ce]=X._cascadeData[ce];x+=J,m++}i.sun[p]=U,p++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let X=E.shadow,k=t.get(E);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.directionalShadow[h]=k,i.directionalShadowMap[h]=W,i.directionalShadowMatrix[h]=E.shadow.matrix,b++}i.directional[h]=U,h++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(P).multiplyScalar(D),U.distance=R,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,i.spot[_]=U;let X=E.shadow;if(E.map&&(i.spotLightMap[A]=E.map,A++,X.updateMatrices(E),E.castShadow&&z++),i.spotLightMatrix[_]=X.matrix,E.castShadow){let k=t.get(E);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=W,y++}_++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(P).multiplyScalar(D),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),i.rectArea[M]=U,M++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let X=E.shadow,k=t.get(E);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=E.shadow.matrix,w++}i.point[g]=U,g++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(D),U.groundColor.copy(E.groundColor).multiplyScalar(D),i.hemi[v]=U,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let L=i.hash;(L.sunLength!==p||L.directionalLength!==h||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==M||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==b||L.numPointShadows!==w||L.numSpotShadows!==y||L.numSpotMaps!==A||L.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=h,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+A-z,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=C,L.sunLength=p,L.directionalLength=h,L.pointLength=g,L.spotLength=_,L.rectAreaLength=M,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=b,L.numPointShadows=w,L.numSpotShadows=y,L.numSpotMaps=A,L.numLightProbes=C,i.version=_E++)}function l(c,u){let d=0,f=0,p=0,m=0,x=0,h=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(v.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let b=i.hemi[h];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),h++}}}return{setup:o,setupView:l,state:i}}function Tx(n){let e=new bE(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ME(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Tx(n),e.set(s,[o])):r>=a.length?(o=new Tx(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var SE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AE=`uniform sampler2D shadow_pass;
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
}`,EE=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],TE=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],wx=new _t,$o=new V,pf=new V;function wE(n,e,t){let i=new Os,s=new xe,r=new xe,a=new Ot,o=new Lc,l=new Nc,c={},u=t.maxTextureSize,d={[Ws]:Fn,[Fn]:Ws,[xn]:xn},f=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:SE,fragmentShader:AE}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new cn;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gn(m,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let g=this.type;this.render=function(w,y,A){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||w.length===0)return;this.type===xg&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ho);let z=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(_r),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=g!==this.type;N&&y.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(P=>P.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,P=w.length;E<P;E++){let D=w[E],R=D.shadow;if(R===void 0){We("WebGLShadowMap:",D,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let W=R.getFrameExtents();s.multiply(W),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,R.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=U,R.map===null||N===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Ea){if(D.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new ti(s.x,s.y,{format:Xs,type:Di,minFilter:pn,magFilter:pn,generateMipmaps:!1}),R.map.texture.name=D.name+".shadowMap",R.map.depthTexture=new cs(s.x,s.y,Pi),R.map.depthTexture.name=D.name+".shadowMapDepth",R.map.depthTexture.format=rs,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=$t,R.map.depthTexture.magFilter=$t}else D.isPointLight?(R.map=new Jo(s.x),R.map.depthTexture=new Ao(s.x,Ii)):(R.map=new ti(s.x,s.y),R.map.depthTexture=new cs(s.x,s.y,Ii)),R.map.depthTexture.name=D.name+".shadowMap",R.map.depthTexture.format=rs,this.type===Ho?(R.map.depthTexture.compareFunction=U?ef:Qd,R.map.depthTexture.minFilter=pn,R.map.depthTexture.magFilter=pn):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=$t,R.map.depthTexture.magFilter=$t);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let X=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();D.isPointLight!==!0&&R.updateMatrices(D,A);let k=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:A.layers;for(let J=0;J<X;J++){let ce=R.getCamera(J);if(D.isPointLight){let B=R.camera,$=R.matrix,te=D.distance||B.far;te!==B.far&&(B.far=te,B.updateProjectionMatrix()),$o.setFromMatrixPosition(D.matrixWorld),B.position.copy($o),pf.copy(B.position),pf.add(EE[J]),B.up.copy(TE[J]),B.lookAt(pf),B.updateMatrixWorld(),$.makeTranslation(-$o.x,-$o.y,-$o.z),wx.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),R._frustum.setFromProjectionMatrix(wx,B.coordinateSystem,B.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,J),n.clear();else{J===0&&(n.setRenderTarget(R.map),n.clear());let B=R.getViewport(J);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),O.viewport(a)}i=R.getFrustum(J),v(y,A,ce,D,k,this.type)}R.isPointLightShadow!==!0&&this.type===Ea&&_(R,A),R.needsUpdate=!1}g=this.type,h.needsUpdate=!1,n.setRenderTarget(z,C,L)};function _(w,y){let A=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ti(s.x,s.y,{format:Xs,type:Di}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,A,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,A,p,x,null)}function M(w,y,A,z){let C=null,L=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)C=L;else if(C=A.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=C.uuid,N=y.uuid,E=c[O];E===void 0&&(E={},c[O]=E);let P=E[N];P===void 0&&(P=C.clone(),E[N]=P,y.addEventListener("dispose",b)),C=P}if(C.visible=y.visible,C.wireframe=y.wireframe,z===Ea?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,A.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=n.properties.get(C);O.light=A}return C}function v(w,y,A,z,C,L){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Ea)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let E=e.update(w),P=w.material;if(Array.isArray(P)){let D=E.groups;for(let R=0,W=D.length;R<W;R++){let U=D[R],X=P[U.materialIndex];if(X&&X.visible){let k=M(w,X,z,L);w.onBeforeShadow(n,w,y,A,E,k,U),n.renderBufferDirect(A,null,E,k,w,U),w.onAfterShadow(n,w,y,A,E,k,U)}}}else if(P.visible){let D=M(w,P,z,L);w.onBeforeShadow(n,w,y,A,E,D,null),n.renderBufferDirect(A,null,E,D,w,null),w.onAfterShadow(n,w,y,A,E,D,null)}}let N=w.children;for(let E=0,P=N.length;E<P;E++)v(N[E],y,A,z,C,L)}function b(w){w.target.removeEventListener("dispose",b);for(let A in c){let z=c[A],C=w.target.uuid;C in z&&(z[C].dispose(),delete z[C])}}}function CE(n,e){function t(){let F=!1,re=new Ot,Q=null,Me=new Ot(0,0,0,0);return{setMask:function(ge){Q!==ge&&!F&&(n.colorMask(ge,ge,ge,ge),Q=ge)},setLocked:function(ge){F=ge},setClear:function(ge,ve,Ge,st,fe){fe===!0&&(ge*=st,ve*=st,Ge*=st),re.set(ge,ve,Ge,st),Me.equals(re)===!1&&(n.clearColor(ge,ve,Ge,st),Me.copy(re))},reset:function(){F=!1,Q=null,Me.set(-1,0,0,0)}}}function i(){let F=!1,re=!1,Q=null,Me=null,ge=null;return{setReversed:function(ve){if(re!==ve){let Ge=e.get("EXT_clip_control");ve?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),re=ve;let st=ge;ge=null,this.setClear(st)}},getReversed:function(){return re},setTest:function(ve){ve?ae(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(ve){Q!==ve&&!F&&(n.depthMask(ve),Q=ve)},setFunc:function(ve){if(re&&(ve=Zg[ve]),Me!==ve){switch(ve){case fc:n.depthFunc(n.NEVER);break;case pc:n.depthFunc(n.ALWAYS);break;case mc:n.depthFunc(n.LESS);break;case la:n.depthFunc(n.LEQUAL);break;case gc:n.depthFunc(n.EQUAL);break;case xc:n.depthFunc(n.GEQUAL);break;case yc:n.depthFunc(n.GREATER);break;case _c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ve}},setLocked:function(ve){F=ve},setClear:function(ve){ge!==ve&&(ge=ve,re&&(ve=1-ve),n.clearDepth(ve))},reset:function(){F=!1,Q=null,Me=null,ge=null,re=!1}}}function s(){let F=!1,re=null,Q=null,Me=null,ge=null,ve=null,Ge=null,st=null,fe=null;return{setTest:function(He){F||(He?ae(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(He){re!==He&&!F&&(n.stencilMask(He),re=He)},setFunc:function(He,it,Re){(Q!==He||Me!==it||ge!==Re)&&(n.stencilFunc(He,it,Re),Q=He,Me=it,ge=Re)},setOp:function(He,it,Re){(ve!==He||Ge!==it||st!==Re)&&(n.stencilOp(He,it,Re),ve=He,Ge=it,st=Re)},setLocked:function(He){F=He},setClear:function(He){fe!==He&&(n.clearStencil(He),fe=He)},reset:function(){F=!1,re=null,Q=null,Me=null,ge=null,ve=null,Ge=null,st=null,fe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],x=null,h=!1,g=null,_=null,M=null,v=null,b=null,w=null,y=null,A=new tt(0,0,0),z=0,C=!1,L=null,O=null,N=null,E=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,W=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(U)[1]),R=W>=1):U.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),R=W>=2);let X=null,k={},J=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),B=new Ot().fromArray(J),$=new Ot().fromArray(ce);function te(F,re,Q,Me){let ge=new Uint8Array(4),ve=n.createTexture();n.bindTexture(F,ve),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<Q;Ge++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(re+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return ve}let ue={};ue[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(la),we(!1),ye(Pd),ae(n.CULL_FACE),pe(_r);function ae(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function me(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function qe(F,re){return f[F]!==re?(n.bindFramebuffer(F,re),f[F]=re,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=re),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=re),!0):!1}function De(F,re){let Q=m,Me=!1;if(F){Q=p.get(re),Q===void 0&&(Q=[],p.set(re,Q));let ge=F.textures;if(Q.length!==ge.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,Ge=ge.length;ve<Ge;ve++)Q[ve]=n.COLOR_ATTACHMENT0+ve;Q.length=ge.length,Me=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,Me=!0);Me&&n.drawBuffers(Q)}function Be(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let Ye={[vr]:n.FUNC_ADD,[_g]:n.FUNC_SUBTRACT,[vg]:n.FUNC_REVERSE_SUBTRACT};Ye[bg]=n.MIN,Ye[Mg]=n.MAX;let ie={[Sg]:n.ZERO,[Ag]:n.ONE,[Eg]:n.SRC_COLOR,[Od]:n.SRC_ALPHA,[Pg]:n.SRC_ALPHA_SATURATE,[Rg]:n.DST_COLOR,[wg]:n.DST_ALPHA,[Tg]:n.ONE_MINUS_SRC_COLOR,[Ud]:n.ONE_MINUS_SRC_ALPHA,[Ig]:n.ONE_MINUS_DST_COLOR,[Cg]:n.ONE_MINUS_DST_ALPHA,[Dg]:n.CONSTANT_COLOR,[Lg]:n.ONE_MINUS_CONSTANT_COLOR,[Ng]:n.CONSTANT_ALPHA,[Og]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(F,re,Q,Me,ge,ve,Ge,st,fe,He){if(F===_r){h===!0&&(me(n.BLEND),h=!1);return}if(h===!1&&(ae(n.BLEND),h=!0),F!==yg){if(F!==g||He!==C){if((_!==vr||b!==vr)&&(n.blendEquation(n.FUNC_ADD),_=vr,b=vr),He)switch(F){case Ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dd:n.blendFunc(n.ONE,n.ONE);break;case Ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",F);break}else switch(F){case Ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ld:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nd:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",F);break}M=null,v=null,w=null,y=null,A.set(0,0,0),z=0,g=F,C=He}return}ge=ge||re,ve=ve||Q,Ge=Ge||Me,(re!==_||ge!==b)&&(n.blendEquationSeparate(Ye[re],Ye[ge]),_=re,b=ge),(Q!==M||Me!==v||ve!==w||Ge!==y)&&(n.blendFuncSeparate(ie[Q],ie[Me],ie[ve],ie[Ge]),M=Q,v=Me,w=ve,y=Ge),(st.equals(A)===!1||fe!==z)&&(n.blendColor(st.r,st.g,st.b,fe),A.copy(st),z=fe),g=F,C=!1}function de(F,re){F.side===xn?me(n.CULL_FACE):ae(n.CULL_FACE);let Q=F.side===Fn;re&&(Q=!Q),we(Q),F.blending===Ta&&F.transparent===!1?pe(_r):pe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Me=F.stencilWrite;o.setTest(Me),Me&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ce(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(F){L!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),L=F)}function ye(F){F!==mg?(ae(n.CULL_FACE),F!==O&&(F===Pd?n.cullFace(n.BACK):F===gg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),O=F}function ke(F){F!==N&&(R&&n.lineWidth(F),N=F)}function Ce(F,re,Q){F?(ae(n.POLYGON_OFFSET_FILL),(E!==re||P!==Q)&&(E=re,P=Q,a.getReversed()&&(re=-re,Q=-Q),n.polygonOffset(re,Q))):me(n.POLYGON_OFFSET_FILL)}function Xe(F){F?ae(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function nt(F){F===void 0&&(F=n.TEXTURE0+D-1),X!==F&&(n.activeTexture(F),X=F)}function xt(F,re,Q){Q===void 0&&(X===null?Q=n.TEXTURE0+D-1:Q=X);let Me=k[Q];Me===void 0&&(Me={type:void 0,texture:void 0},k[Q]=Me),(Me.type!==F||Me.texture!==re)&&(X!==Q&&(n.activeTexture(Q),X=Q),n.bindTexture(F,re||ue[F]),Me.type=F,Me.texture=re)}function H(){let F=k[X];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Wt(){try{n.compressedTexImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function ct(){try{n.compressedTexImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Ct(){try{n.texSubImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Je(){try{n.texStorage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function I(){try{n.texStorage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function S(){try{n.texImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Y(){try{n.texImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function he(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function le(F,re){d[F]!==re&&(n.pixelStorei(F,re),d[F]=re)}function _e(F){B.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),B.copy(F))}function Ee(F){$.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function ne(F,re){let Q=c.get(re);Q===void 0&&(Q=new WeakMap,c.set(re,Q));let Me=Q.get(F);Me===void 0&&(Me=n.getUniformBlockIndex(re,F.name),n.uniformBlockBinding(re,Me,Me),Q.set(F,Me))}function se(F,re,Q){let ge=c.get(re).get(F);l[ge]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,Q),l[ge]=Q)}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,k={},f={},l={},p=new WeakMap,m=[],x=null,h=!1,g=null,_=null,M=null,v=null,b=null,w=null,y=null,A=new tt(0,0,0),z=0,C=!1,L=null,O=null,N=null,E=null,P=null,B.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:me,bindFramebuffer:qe,drawBuffers:De,useProgram:Be,setBlending:pe,setMaterial:de,setFlipSided:we,setCullFace:ye,setLineWidth:ke,setPolygonOffset:Ce,setScissorTest:Xe,activeTexture:nt,bindTexture:xt,unbindTexture:H,compressedTexImage2D:Wt,compressedTexImage3D:ct,texImage2D:S,texImage3D:Y,pixelStorei:le,getParameter:he,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:Je,texStorage3D:I,texSubImage2D:Ct,texSubImage3D:Ae,compressedTexSubImage2D:kt,compressedTexSubImage3D:Ve,scissor:_e,viewport:Ee,reset:be}}function RE(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return h?new OffscreenCanvas(I,S):yo("canvas")}function _(I,S,Y){let he=1,le=Je(I);if((le.width>Y||le.height>Y)&&(he=Y/Math.max(le.width,le.height)),he<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let _e=Math.floor(he*le.width),Ee=Math.floor(he*le.height);f===void 0&&(f=g(_e,Ee));let ne=S?g(_e,Ee):f;return ne.width=_e,ne.height=Ee,ne.getContext("2d").drawImage(I,0,0,_e,Ee),We("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+Ee+")."),ne}else return"data"in I&&We("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(I,S,Y,he,le,_e=!1){if(I!==null){if(n[I]!==void 0)return n[I];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ee;he&&(Ee=e.get("EXT_texture_norm16"),Ee||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=S;if(S===n.RED&&(Y===n.FLOAT&&(ne=n.R32F),Y===n.HALF_FLOAT&&(ne=n.R16F),Y===n.UNSIGNED_BYTE&&(ne=n.R8),Y===n.UNSIGNED_SHORT&&Ee&&(ne=Ee.R16_EXT),Y===n.SHORT&&Ee&&(ne=Ee.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.R8UI),Y===n.UNSIGNED_SHORT&&(ne=n.R16UI),Y===n.UNSIGNED_INT&&(ne=n.R32UI),Y===n.BYTE&&(ne=n.R8I),Y===n.SHORT&&(ne=n.R16I),Y===n.INT&&(ne=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(ne=n.RG32F),Y===n.HALF_FLOAT&&(ne=n.RG16F),Y===n.UNSIGNED_BYTE&&(ne=n.RG8),Y===n.UNSIGNED_SHORT&&Ee&&(ne=Ee.RG16_EXT),Y===n.SHORT&&Ee&&(ne=Ee.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RG16UI),Y===n.UNSIGNED_INT&&(ne=n.RG32UI),Y===n.BYTE&&(ne=n.RG8I),Y===n.SHORT&&(ne=n.RG16I),Y===n.INT&&(ne=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),Y===n.UNSIGNED_INT&&(ne=n.RGB32UI),Y===n.BYTE&&(ne=n.RGB8I),Y===n.SHORT&&(ne=n.RGB16I),Y===n.INT&&(ne=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ne=n.RGBA32UI),Y===n.BYTE&&(ne=n.RGBA8I),Y===n.SHORT&&(ne=n.RGBA16I),Y===n.INT&&(ne=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_SHORT&&Ee&&(ne=Ee.RGB16_EXT),Y===n.SHORT&&Ee&&(ne=Ee.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),S===n.RGBA){let se=_e?xo:mt.getTransfer(le);Y===n.FLOAT&&(ne=n.RGBA32F),Y===n.HALF_FLOAT&&(ne=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ne=se===Et?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Ee&&(ne=Ee.RGBA16_EXT),Y===n.SHORT&&Ee&&(ne=Ee.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(I,S){let Y;return I?S===null||S===Ii||S===Sr?Y=n.DEPTH24_STENCIL8:S===Pi?Y=n.DEPTH32F_STENCIL8:S===Ra&&(Y=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ii||S===Sr?Y=n.DEPTH_COMPONENT24:S===Pi?Y=n.DEPTH_COMPONENT32F:S===Ra&&(Y=n.DEPTH_COMPONENT16),Y}function A(I,S){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==$t&&I.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function z(I){let S=new WeakRef(I);i.get(I).__ref=S,m.add(S),x.register(I,S,S)}function C(I){let S=i.get(I).__ref;S!==void 0&&(m.delete(S),x.unregister(S))}function L(I){N(I.target)}function O(I){E(I.target)}function N(I){I.removeEventListener("dispose",L),C(I),D(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function E(I){I.removeEventListener("dispose",O),C(I),W(I)}function P(){for(let I of m){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?E(S):N(S))}m.clear(),d.clear()}function D(I){let S=i.get(I);if(S.__webglInit===void 0)return;let Y=I.source,he=p.get(Y);if(he){let le=he[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&R(I),Object.keys(he).length===0&&p.delete(Y)}i.remove(I)}function R(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let Y=I.source,he=p.get(Y);delete he[S.__cacheKey],a.memory.textures--}function W(I){let S=i.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&N(Y),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(S.__webglFramebuffer[le]))for(let _e=0;_e<S.__webglFramebuffer[le].length;_e++)n.deleteFramebuffer(S.__webglFramebuffer[le][_e]);else n.deleteFramebuffer(S.__webglFramebuffer[le]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[le])}else{if(Array.isArray(S.__webglFramebuffer))for(let le=0;le<S.__webglFramebuffer.length;le++)n.deleteFramebuffer(S.__webglFramebuffer[le]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let le=0;le<S.__webglColorRenderbuffer.length;le++)S.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[le]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let he=I.textures;for(let le=0,_e=he.length;le<_e;le++){let Ee=i.get(he[le]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),a.memory.textures--),i.remove(he[le])}i.remove(I)}let U=0;function X(){U=0}function k(){return U}function J(I){U=I}function ce(){let I=U;return I>=s.maxTextures&&We("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,I}function B(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function $(I,S){let Y=i.get(I);if(I.isVideoTexture&&kt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let he=I.image;if(he===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{de(Y,I,S);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function te(I,S){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){de(Y,I,S);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function ue(I,S){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){de(Y,I,S);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function ae(I,S){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){we(Y,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}let me={[ca]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},qe={[$t]:n.NEAREST,[$c]:n.NEAREST_MIPMAP_NEAREST,[Mr]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Ca]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},De={[Gg]:n.NEVER,[tf]:n.ALWAYS,[Hg]:n.LESS,[Qd]:n.LEQUAL,[Vg]:n.EQUAL,[ef]:n.GEQUAL,[Wg]:n.GREATER,[Xg]:n.NOTEQUAL};function Be(I,S){if(S.type===Pi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===Ca||S.magFilter===Mr||S.magFilter===Ri||S.minFilter===pn||S.minFilter===Ca||S.minFilter===Mr||S.minFilter===Ri)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,me[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,me[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,me[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,qe[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,qe[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,De[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$t||S.minFilter!==Mr&&S.minFilter!==Ri||S.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ye(I,S){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",L),z(S));let he=S.source,le=p.get(he);le===void 0&&(le={},p.set(he,le));let _e=B(S);if(_e!==I.__cacheKey){le[_e]===void 0&&(le[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[_e].usedTimes++;let Ee=le[I.__cacheKey];Ee!==void 0&&(le[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&R(S)),I.__cacheKey=_e,I.__webglTexture=le[_e].texture}return Y}function ie(I,S,Y){return Math.floor(Math.floor(I/Y)/S)}function pe(I,S,Y,he){let _e=I.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,he,S.data);else{_e.sort((F,re)=>F.start-re.start);let Ee=0;for(let F=1;F<_e.length;F++){let re=_e[Ee],Q=_e[F],Me=re.start+re.count,ge=ie(Q.start,S.width,4),ve=ie(re.start,S.width,4);Q.start<=Me+1&&ge===ve&&ie(Q.start+Q.count-1,S.width,4)===ge?re.count=Math.max(re.count,Q.start+Q.count-re.start):(++Ee,_e[Ee]=Q)}_e.length=Ee+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),be=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let F=0,re=_e.length;F<re;F++){let Q=_e[F],Me=Math.floor(Q.start/4),ge=Math.ceil(Q.count/4),ve=Me%S.width,Ge=Math.floor(Me/S.width),st=ge,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(n.TEXTURE_2D,0,ve,Ge,st,fe,Y,he,S.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function de(I,S,Y){let he=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(he=n.TEXTURE_3D);let le=Ye(I,S),_e=S.source;t.bindTexture(he,I.__webglTexture,n.TEXTURE0+Y);let Ee=i.get(_e);if(_e.version!==Ee.__version||le===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let fe=mt.getPrimaries(mt.workingColorSpace),He=S.colorSpace===Li?null:mt.getPrimaries(S.colorSpace),it=S.colorSpace===Li||fe===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let se=_(S.image,!1,s.maxTextureSize);se=Ve(S,se);let be=r.convert(S.format,S.colorSpace),F=r.convert(S.type),re=w(S.internalFormat,be,F,S.normalized,S.colorSpace,S.isVideoTexture);Be(he,S);let Q,Me=S.mipmaps,ge=S.isVideoTexture!==!0,ve=Ee.__version===void 0||le===!0,Ge=_e.dataReady,st=A(S,se);if(S.isDepthTexture)re=y(S.format===hs,S.type),ve&&(ge?t.texStorage2D(n.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,be,F,null));else if(S.isDataTexture)if(Me.length>0){ge&&ve&&t.texStorage2D(n.TEXTURE_2D,st,re,Me[0].width,Me[0].height);for(let fe=0,He=Me.length;fe<He;fe++)Q=Me[fe],ge?Ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Q.width,Q.height,be,F,Q.data):t.texImage2D(n.TEXTURE_2D,fe,re,Q.width,Q.height,0,be,F,Q.data);S.generateMipmaps=!1}else ge?(ve&&t.texStorage2D(n.TEXTURE_2D,st,re,se.width,se.height),Ge&&pe(S,se,be,F)):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,be,F,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ge&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,re,Me[0].width,Me[0].height,se.depth);for(let fe=0,He=Me.length;fe<He;fe++)if(Q=Me[fe],S.format!==si)if(be!==null)if(ge){if(Ge)if(S.layerUpdates.size>0){let it=df(Q.width,Q.height,S.format,S.type);for(let Re of S.layerUpdates){let Tt=Q.data.subarray(Re*it/Q.data.BYTES_PER_ELEMENT,(Re+1)*it/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Re,Q.width,Q.height,1,be,Tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Q.width,Q.height,se.depth,be,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,re,Q.width,Q.height,se.depth,0,Q.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Q.width,Q.height,se.depth,be,F,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,re,Q.width,Q.height,se.depth,0,be,F,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ge&&ve&&t.texStorage2D(n.TEXTURE_2D,st,re,Me[0].width,Me[0].height);for(let fe=0,He=Me.length;fe<He;fe++)Q=Me[fe],S.format!==si?be!==null?ge?Ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Q.width,Q.height,be,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,re,Q.width,Q.height,0,Q.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Q.width,Q.height,be,F,Q.data):t.texImage2D(n.TEXTURE_2D,fe,re,Q.width,Q.height,0,be,F,Q.data)}else if(S.isDataArrayTexture)if(ge){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,re,se.width,se.height,se.depth),Ge)if(S.layerUpdates.size>0){let fe=df(se.width,se.height,S.format,S.type);for(let He of S.layerUpdates){let it=se.data.subarray(He*fe/se.data.BYTES_PER_ELEMENT,(He+1)*fe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,He,se.width,se.height,1,be,F,it)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,be,F,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,be,F,se.data);else if(S.isData3DTexture)ge?(ve&&t.texStorage3D(n.TEXTURE_3D,st,re,se.width,se.height,se.depth),Ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,be,F,se.data)):t.texImage3D(n.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,be,F,se.data);else if(S.isFramebufferTexture){if(ve)if(ge)t.texStorage2D(n.TEXTURE_2D,st,re,se.width,se.height);else{let fe=se.width,He=se.height;for(let it=0;it<st;it++)t.texImage2D(n.TEXTURE_2D,it,re,fe,He,0,be,F,null),fe>>=1,He>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),se.parentNode!==fe){fe.appendChild(se),d.add(S),fe.onpaint=He=>{let it=He.changedElements;for(let Re of d)it.includes(Re.image)&&(Re.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let it=n.RGBA,Re=n.RGBA,Tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,it,Re,Tt,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Me.length>0){if(ge&&ve){let fe=Je(Me[0]);t.texStorage2D(n.TEXTURE_2D,st,re,fe.width,fe.height)}for(let fe=0,He=Me.length;fe<He;fe++)Q=Me[fe],ge?Ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,be,F,Q):t.texImage2D(n.TEXTURE_2D,fe,re,be,F,Q);S.generateMipmaps=!1}else if(ge){if(ve){let fe=Je(se);t.texStorage2D(n.TEXTURE_2D,st,re,fe.width,fe.height)}Ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,F,se)}else t.texImage2D(n.TEXTURE_2D,0,re,be,F,se);M(S)&&S.mipmapsAutoUpdate===!0&&v(he),Ee.__version=_e.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function we(I,S,Y){if(S.image.length!==6)return;let he=Ye(I,S),le=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let _e=i.get(le);if(le.version!==_e.__version||he===!0){t.activeTexture(n.TEXTURE0+Y);let Ee=mt.getPrimaries(mt.workingColorSpace),ne=S.colorSpace===Li?null:mt.getPrimaries(S.colorSpace),se=S.colorSpace===Li||Ee===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let be=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,re=[];for(let Re=0;Re<6;Re++)!be&&!F?re[Re]=_(S.image[Re],!0,s.maxCubemapSize):re[Re]=F?S.image[Re].image:S.image[Re],re[Re]=Ve(S,re[Re]);let Q=re[0],Me=r.convert(S.format,S.colorSpace),ge=r.convert(S.type),ve=w(S.internalFormat,Me,ge,S.normalized,S.colorSpace),Ge=S.isVideoTexture!==!0,st=_e.__version===void 0||he===!0,fe=le.dataReady,He=A(S,Q);Be(n.TEXTURE_CUBE_MAP,S);let it;if(S.isDepthTexture){if(ve=y(S.format===hs,S.type),st)if(Ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,Q.width,Q.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ve,Q.width,Q.height,0,Me,ge,null)}else if(be){Ge&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,ve,Q.width,Q.height);for(let Re=0;Re<6;Re++){it=re[Re].mipmaps;for(let Tt=0;Tt<it.length;Tt++){let an=it[Tt];S.format!==si?Me!==null?Ge?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tt,0,0,an.width,an.height,Me,an.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tt,ve,an.width,an.height,0,an.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tt,0,0,an.width,an.height,Me,ge,an.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tt,ve,an.width,an.height,0,Me,ge,an.data)}}}else{if(it=S.mipmaps,Ge&&st){it.length>0&&He++;let Re=Je(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,ve,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(F){Ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,re[Re].width,re[Re].height,Me,ge,re[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ve,re[Re].width,re[Re].height,0,Me,ge,re[Re].data);for(let Tt=0;Tt<it.length;Tt++){let gs=it[Tt].image[Re].image;Ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tt+1,0,0,gs.width,gs.height,Me,ge,gs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tt+1,ve,gs.width,gs.height,0,Me,ge,gs.data)}}else{Ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Me,ge,re[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ve,Me,ge,re[Re]);for(let Tt=0;Tt<it.length;Tt++){let an=it[Tt];Ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tt+1,0,0,Me,ge,an.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Tt+1,ve,Me,ge,an.image[Re])}}}M(S)&&S.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),_e.__version=le.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ye(I,S,Y,he,le,_e){let Ee=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),se=w(Y.internalFormat,Ee,ne,Y.normalized,Y.colorSpace),be=i.get(S),F=i.get(Y);if(F.__renderTarget=S,!be.__hasExternalTextures){let re=Math.max(1,S.width>>_e),Q=Math.max(1,S.height>>_e);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,_e,se,re,Q,S.depth,0,Ee,ne,null):t.texImage2D(le,_e,se,re,Q,0,Ee,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ae(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,le,F.__webglTexture,0,Ct(S)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,le,F.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(I,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let he=S.depthTexture,le=he&&he.isDepthTexture?he.type:null,_e=y(S.stencilBuffer,le),Ee=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(S),_e,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(S),_e,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_e,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,I)}else{let he=S.textures;for(let le=0;le<he.length;le++){let _e=he[le],Ee=r.convert(_e.format,_e.colorSpace),ne=r.convert(_e.type),se=w(_e.internalFormat,Ee,ne,_e.normalized,_e.colorSpace);Ae(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(S),se,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(S),se,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,se,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(I,S,Y){let he=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(S.depthTexture);le.__renderTarget=S;let _e=he?S.depthTexture.image[0]:S.depthTexture.image;(!le.__webglTexture||_e.width!==S.width||_e.height!==S.height)&&(_e.width=S.width,_e.height=S.height,S.depthTexture.needsUpdate=!0),he?ae(S.depthTexture,0):$(S.depthTexture,0);let Ee=le.__webglTexture,ne=Ct(S),se=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,be=S.depthTexture.format===hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===rs)Ae(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,se,Ee,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,be,se,Ee,0);else if(S.depthTexture.format===hs)Ae(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,se,Ee,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,be,se,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(I){let S=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let he=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),he){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,he.removeEventListener("dispose",le)};he.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=he}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let he=0;he<6;he++)Ce(S.__webglFramebuffer[he],I,he);else I.texture.mipmaps.length>0?Ce(S.__webglFramebuffer[0],I,0):Ce(S.__webglFramebuffer,I,0);else if(Y){S.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[he]),S.__webglDepthbuffer[he]===void 0)S.__webglDepthbuffer[he]=n.createRenderbuffer(),ke(S.__webglDepthbuffer[he],I,!1);else{let le=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,_e)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ke(S.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(I,S,Y){let he=i.get(I);S!==void 0&&ye(he.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Xe(I)}function xt(I){let S=I.texture,Y=i.get(I),he=i.get(S);I.addEventListener("dispose",O),z(I);let le=I.textures,_e=I.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=S.version,a.memory.textures++),_e){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let se=0;se<S.mipmaps.length;se++)Y.__webglFramebuffer[ne][se]=n.createFramebuffer()}else Y.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<S.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let ne=0,se=le.length;ne<se;ne++){let be=i.get(le[ne]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Ae(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<le.length;ne++){let se=le[ne];Y.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let be=r.convert(se.format,se.colorSpace),F=r.convert(se.type),re=w(se.internalFormat,be,F,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),Q=Ct(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,re,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Be(n.TEXTURE_CUBE_MAP,S);for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)ye(Y.__webglFramebuffer[ne][se],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else ye(Y.__webglFramebuffer[ne],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(S)?v(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let ne=0,se=le.length;ne<se;ne++){let be=le[ne],F=i.get(be),re=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,F.__webglTexture),Be(re,be),ye(Y.__webglFramebuffer,I,be,n.COLOR_ATTACHMENT0+ne,re,0),M(be)&&v(re)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,he.__webglTexture),Be(ne,S),S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)ye(Y.__webglFramebuffer[se],I,S,n.COLOR_ATTACHMENT0,ne,se);else ye(Y.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,ne,0);M(S)?v(ne):S.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Xe(I)}function H(I){let S=I.textures;for(let Y=0,he=S.length;Y<he;Y++){let le=S[Y];if(M(le)&&le.mipmapsAutoUpdate===!0){let _e=b(I),Ee=i.get(le).__webglTexture;t.bindTexture(_e,Ee),v(_e),t.unbindTexture()}}}let Wt=[];function ct(I){if(I.samples>0){if(Ae(I)===!1){let S=I.textures,Y=I.width,he=I.height,le=n.COLOR_BUFFER_BIT,_e=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(I),ne=S.length>1;if(ne)for(let be=0;be<S.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let be=0;be<S.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);let F=i.get(S[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,Y,he,0,0,Y,he,le,n.NEAREST),l===!0&&(Wt.length=0,Wt.push(n.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Wt.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<S.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);let F=i.get(S[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ct(I){return Math.min(s.maxSamples,I.samples)}function Ae(I){let S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function kt(I){let S=a.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function Ve(I,S){let Y=I.colorSpace,he=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==go&&Y!==Li&&(mt.getTransfer(Y)===Et?(he!==si||le!==Wn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",Y)),S}function Je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=X,this.getTextureUnits=k,this.setTextureUnits=J,this.setTexture2D=$,this.setTexture2DArray=te,this.setTexture3D=ue,this.setTextureCube=ae,this.rebindTextures=nt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ae,this.dispose=P}function IE(n,e){function t(i,s=Li){let r,a=mt.getTransfer(s);if(i===Wn)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$d)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qd)return n.BYTE;if(i===Yd)return n.SHORT;if(i===Ra)return n.UNSIGNED_SHORT;if(i===Zc)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===Di)return n.HALF_FLOAT;if(i===Zd)return n.ALPHA;if(i===Jd)return n.RGB;if(i===si)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===Kd)return n.RED;if(i===Qc)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===eu)return n.RG_INTEGER;if(i===tu)return n.RGBA_INTEGER;if(i===Vo||i===Wo||i===Xo||i===qo)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nu||i===iu||i===su||i===ru)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===iu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ru)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===au||i===ou||i===lu||i===cu||i===uu||i===Yo||i===hu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===au||i===ou)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cu)return r.COMPRESSED_R11_EAC;if(i===uu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Yo)return r.COMPRESSED_RG11_EAC;if(i===hu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===du||i===fu||i===pu||i===mu||i===gu||i===xu||i===yu||i===_u||i===vu||i===bu||i===Mu||i===Su||i===Au||i===Eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===du)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_u)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Su)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Au)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tu||i===wu||i===Cu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tu)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ru||i===Iu||i===jo||i===Pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ru)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var PE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DE=`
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

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vi({vertexShader:PE,fragmentShader:DE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gn(new No(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends Ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,m=null,x=typeof XRWebGLBinding<"u",h=new bf,g={},_=t.getContextAttributes(),M=null,v=null,b=[],w=[],y=new xe,A=null,z=null,C=new Ln;C.viewport=new Ot;let L=new Ln;L.viewport=new Ot;let O=[C,L],N=new qc,E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let $=b[B];return $===void 0&&($=new ga,b[B]=$),$.getTargetRaySpace()},this.getControllerGrip=function(B){let $=b[B];return $===void 0&&($=new ga,b[B]=$),$.getGripSpace()},this.getHand=function(B){let $=b[B];return $===void 0&&($=new ga,b[B]=$),$.getHandSpace()};function D(B){let $=w.indexOf(B.inputSource);if($===-1)return;let te=b[$];te!==void 0&&(te.update(B.inputSource,B.frame,c||a),te.dispatchEvent({type:B.type,data:B.inputSource}))}function R(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",W);for(let B=0;B<b.length;B++){let $=w[B];$!==null&&(w[B]=null,b[B].disconnect($))}E=null,P=null,h.reset();for(let B in g)delete g[B];if(e.setRenderTarget(M),p=null,f=null,d=null,s=null,v=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(y.width,y.height,!1),z!==null){let B=z.camera;B.fov=z.fov,B.zoom=z.zoom,B.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",R),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ue=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=_.stencil?hs:rs,ue=_.stencil?Sr:Ii);let me={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ti(f.textureWidth,f.textureHeight,{format:si,type:Wn,depthTexture:new cs(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ti(p.framebufferWidth,p.framebufferHeight,{format:si,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function W(B){for(let $=0;$<B.removed.length;$++){let te=B.removed[$],ue=w.indexOf(te);ue>=0&&(w[ue]=null,b[ue].disconnect(te))}for(let $=0;$<B.added.length;$++){let te=B.added[$],ue=w.indexOf(te);if(ue===-1){for(let me=0;me<b.length;me++)if(me>=w.length){w.push(te),ue=me;break}else if(w[me]===null){w[me]=te,ue=me;break}if(ue===-1)break}let ae=b[ue];ae&&ae.connect(te)}}function U(B,$){$===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices($.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let $=B.near,te=B.far;h.texture!==null&&(h.depthNear>0&&($=h.depthNear),h.depthFar>0&&(te=h.depthFar)),N.near=L.near=C.near=$,N.far=L.far=C.far=te,(E!==N.near||P!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),E=N.near,P=N.far),N.layers.mask=B.layers.mask|6,C.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let ue=B.parent,ae=N.cameras;U(N,ue);for(let me=0;me<ae.length;me++)U(ae[me],ue);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),z===null&&B.isPerspectiveCamera&&(z={camera:B,fov:B.fov,zoom:B.zoom}),X(B,N,ue)};function X(B,$,te){te===null?B.matrix.copy($.matrixWorld):(B.matrix.copy(te.matrixWorld),B.matrix.invert(),B.matrix.multiply($.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=pa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(N)},this.getCameraTexture=function(B){return g[B]};let k=null;function J(B,$){if(u=$.getViewerPose(c||a),m=$,u!==null){let te=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ue=!1;te.length!==N.cameras.length&&(N.cameras.length=0,ue=!0);for(let De=0;De<te.length;De++){let Be=te[De],Ye=null;if(p!==null)Ye=p.getViewport(Be);else{let pe=d.getViewSubImage(f,Be);Ye=pe.viewport,De===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let ie=O[De];ie===void 0&&(ie=new Ln,ie.layers.enable(De),ie.viewport=new Ot,O[De]=ie),ie.matrix.fromArray(Be.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Be.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),De===0&&(N.matrix.copy(ie.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ue===!0&&N.cameras.push(ie)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let De=d.getDepthInformation(te[0]);De&&De.isValid&&De.texture&&h.init(De,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let De=0;De<te.length;De++){let Be=te[De].camera;if(Be){let Ye=g[Be];Ye||(Ye=new Eo,g[Be]=Ye);let ie=d.getCameraImage(Be);Ye.sourceTexture=ie}}}}for(let te=0;te<b.length;te++){let ue=w[te],ae=b[te];ue!==null&&ae!==void 0&&ae.update(ue,$,c||a)}k&&k(B,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),m=null}let ce=new Cx;ce.setAnimationLoop(J),this.setAnimationLoop=function(B){k=B},this.dispose=function(){}}},LE=new _t,Bx=new Ke;Bx.set(-1,0,0,0,1,0,0,0,1);function NE(n,e){function t(h,g){h.matrixAutoUpdate===!0&&h.updateMatrix(),g.value.copy(h.matrix)}function i(h,g){g.color.getRGB(h.fogColor.value,cf(n)),g.isFog?(h.fogNear.value=g.near,h.fogFar.value=g.far):g.isFogExp2&&(h.fogDensity.value=g.density)}function s(h,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(h,g):g.isMeshLambertMaterial?(r(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(h,g),d(h,g)):g.isMeshPhongMaterial?(r(h,g),u(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(h,g),f(h,g),g.isMeshPhysicalMaterial&&p(h,g,v)):g.isMeshMatcapMaterial?(r(h,g),m(h,g)):g.isMeshDepthMaterial?r(h,g):g.isMeshDistanceMaterial?(r(h,g),x(h,g)):g.isMeshNormalMaterial?r(h,g):g.isLineBasicMaterial?(a(h,g),g.isLineDashedMaterial&&o(h,g)):g.isPointsMaterial?l(h,g,_,M):g.isSpriteMaterial?c(h,g):g.isShadowMaterial?(h.color.value.copy(g.color),h.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(h,g){h.opacity.value=g.opacity,g.color&&h.diffuse.value.copy(g.color),g.emissive&&h.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.bumpMap&&(h.bumpMap.value=g.bumpMap,t(g.bumpMap,h.bumpMapTransform),h.bumpScale.value=g.bumpScale,g.side===Fn&&(h.bumpScale.value*=-1)),g.normalMap&&(h.normalMap.value=g.normalMap,t(g.normalMap,h.normalMapTransform),h.normalScale.value.copy(g.normalScale),g.side===Fn&&h.normalScale.value.negate()),g.displacementMap&&(h.displacementMap.value=g.displacementMap,t(g.displacementMap,h.displacementMapTransform),h.displacementScale.value=g.displacementScale,h.displacementBias.value=g.displacementBias),g.emissiveMap&&(h.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,h.emissiveMapTransform)),g.specularMap&&(h.specularMap.value=g.specularMap,t(g.specularMap,h.specularMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,v=_.envMapRotation;M&&(h.envMap.value=M,h.envMapRotation.value.setFromMatrix4(LE.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Bx),h.reflectivity.value=g.reflectivity,h.ior.value=g.ior,h.refractionRatio.value=g.refractionRatio),g.lightMap&&(h.lightMap.value=g.lightMap,h.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,h.lightMapTransform)),g.aoMap&&(h.aoMap.value=g.aoMap,h.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,h.aoMapTransform))}function a(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform))}function o(h,g){h.dashSize.value=g.dashSize,h.totalSize.value=g.dashSize+g.gapSize,h.scale.value=g.scale}function l(h,g,_,M){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.size.value=g.size*_,h.scale.value=M*.5,g.map&&(h.map.value=g.map,t(g.map,h.uvTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function c(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.rotation.value=g.rotation,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function u(h,g){h.specular.value.copy(g.specular),h.shininess.value=Math.max(g.shininess,1e-4)}function d(h,g){g.gradientMap&&(h.gradientMap.value=g.gradientMap)}function f(h,g){h.metalness.value=g.metalness,g.metalnessMap&&(h.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,h.metalnessMapTransform)),h.roughness.value=g.roughness,g.roughnessMap&&(h.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,h.roughnessMapTransform)),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)}function p(h,g,_){h.ior.value=g.ior,g.diffuseRoughness>0&&(h.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),g.sheen>0&&(h.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),h.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(h.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,h.sheenColorMapTransform)),g.sheenRoughnessMap&&(h.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,h.sheenRoughnessMapTransform))),g.clearcoat>0&&(h.clearcoat.value=g.clearcoat,h.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(h.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,h.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(h.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&h.clearcoatNormalScale.value.negate())),g.dispersion>0&&(h.dispersion.value=g.dispersion),g.retroreflectivity>0&&(h.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(h.iridescence.value=g.iridescence,h.iridescenceIOR.value=g.iridescenceIOR,h.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(h.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,h.iridescenceMapTransform)),g.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),g.transmission>0&&(h.transmission.value=g.transmission,h.transmissionSamplerMap.value=_.texture,h.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(h.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,h.transmissionMapTransform)),h.thickness.value=g.thickness,g.thicknessMap&&(h.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=g.attenuationDistance,h.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(h.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(h.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=g.specularIntensity,h.specularColor.value.copy(g.specularColor),g.specularColorMap&&(h.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,h.specularColorMapTransform)),g.specularIntensityMap&&(h.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,g){g.matcap&&(h.matcap.value=g.matcap)}function x(h,g){let _=e.get(g).light;h.referencePosition.value.setFromMatrixPosition(_.matrixWorld),h.nearDistance.value=_.shadow.camera.near,h.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function OE(n,e,t,i){let s={},r={};function a(_,M){let v=M.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,M){let v=s[_.id];v===void 0&&(m(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",h));let b=M.program;i.updateUBOMapping(_,b);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let M=n.createBuffer(),v=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,y=v.length;w<y;w++){let A=v[w];if(Array.isArray(A))for(let z=0,C=A.length;z<C;z++)u(A[z],w,z,b);else u(A,w,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,M,v,b){if(f(_,M,v,b)===!0){let w=_.__offset,y=_.value;if(Array.isArray(y)){let A=0;for(let z=0;z<y.length;z++){let C=y[z],L=x(C,!0);d(C,_.__data,A),A+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function d(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,b){let w=_.value,y=M+"_"+v;if(Array.isArray(w)){b[y]===void 0&&(b[y]=[]);let A=b[y],z=!1;for(let C=0;C<w.length;C++)p(w[C],A,C)===!0&&(z=!0);return z}return p(w,b,y)}function p(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let b=M[v];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){let M=_.uniforms,v=0,b=16;for(let y=0,A=M.length;y<A;y++){let z=Array.isArray(M[y])?M[y]:[M[y]];for(let C=0,L=z.length;C<L;C++){let O=z[C],N=Array.isArray(O.value)?O.value:[O.value],E=Array.isArray(M[y])||Array.isArray(O.value),P=v;for(let R=0,W=N.length;R<W;R++){let U=N[R],X=x(U,E),k=v%b,J=k%X.boundary,ce=k+J;v+=J,ce!==0&&b-ce<X.storage&&(v+=b-ce),R===0&&(P=v),v+=X.storage}let D=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new D((v-P)/Float32Array.BYTES_PER_ELEMENT),O.__offset=P}}let w=v%b;return w>0&&(v+=b-w),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function h(_){let M=_.target;M.removeEventListener("dispose",h),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var UE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function FE(){return Xi===null&&(Xi=new Mc(UE,16,16,Xs,Di),Xi.name="DFG_LUT",Xi.minFilter=pn,Xi.magFilter=pn,Xi.wrapS=pi,Xi.wrapT=pi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Uu=class{constructor(e={}){let{canvas:t=Yg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Wn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=p,h=new Set([tu,eu,Qc]),g=new Set([Wn,Ii,Ra,Sr,Jc,Kc]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,w=null,y=[],A=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,O=null,N=null,E=null,P=null;this._outputColorSpace=Pn;let D=0,R=0,W=null,U=-1,X=null,k=new Ot,J=new Ot,ce=null,B=new tt(0),$=0,te=t.width,ue=t.height,ae=1,me=null,qe=null,De=new Ot(0,0,te,ue),Be=new Ot(0,0,te,ue),Ye=!1,ie=new Os,pe=new Sc,de=!1,we=!1,ye=new _t,ke=new V,Ce=new Ot,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function xt(){return W===null?ae:1}let H=i;function Wt(T,G){return t.getContext(T,G)}let ct,Ct,Ae,kt,Ve,Je,I,S,Y,he,le,_e,Ee,ne,se,be,F,re,Q,Me,ge,ve,Ge;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Re,!1),H===null){let G="webgl2";if(H=Wt(G,T),H===null)throw Wt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(T){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ze("WebGLRenderer: "+T.message),T}function st(){ct=new jS(H),ct.init(),ge=new IE(H,ct),Ct=new FS(H,ct,e,ge),Ae=new CE(H,ct),Ct.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),N=H.createFramebuffer(),E=H.createFramebuffer(),P=H.createFramebuffer(),kt=new JS(H),Ve=new pE,Je=new RE(H,ct,Ae,Ve,Ct,ge,kt),I=new YS(C),S=new Qv(H),ve=new OS(H,S),Y=new $S(H,S,kt,ve),he=new QS(H,Y,S,ve,kt),re=new KS(H,Ct,Je),se=new BS(Ve),le=new fE(C,I,ct,Ct,ve,se),_e=new NE(C,Ve),Ee=new gE,ne=new ME(ct),F=new NS(C,I,Ae,he,m,l),be=new wE(C,he,Ct),Ge=new OE(H,kt,Ct,Ae),Q=new US(H,ct,kt),Me=new ZS(H,ct,kt),kt.programs=le.programs,C.capabilities=Ct,C.extensions=ct,C.properties=Ve,C.renderLists=Ee,C.shadowMap=be,C.state=Ae,C.info=kt}x!==Wn&&(z=new tA(x,t.width,t.height,o,s,r));let fe=new Mf(C,H);this.xr=fe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T!==void 0&&(ae=T,this.setSize(te,ue,!1))},this.getSize=function(T){return T.set(te,ue)},this.setSize=function(T,G,K=!0){if(fe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}te=T,ue=G,t.width=Math.floor(T*ae),t.height=Math.floor(G*ae),K===!0&&(t.style.width=T+"px",t.style.height=G+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(te*ae,ue*ae).floor()},this.setDrawingBufferSize=function(T,G,K){te=T,ue=G,ae=K,t.width=Math.floor(T*K),t.height=Math.floor(G*K),this.setViewport(0,0,T,G)},this.setEffects=function(T){if(x===Wn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let G=0;G<T.length;G++)if(T[G].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,G,K,q){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,G,K,q),Ae.viewport(k.copy(De).multiplyScalar(xt()).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,G,K,q){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,G,K,q),Ae.scissor(J.copy(Be).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(T){Ae.setScissorTest(Ye=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){qe=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,K=!0){let q=0;if(T){let Z=!1;if(W!==null){let Te=W.texture.format;Z=h.has(Te)}if(Z){let Te=W.texture.type,Le=g.has(Te),Se=F.getClearColor(),Pe=F.getClearAlpha(),Fe=Se.r,et=Se.g,ft=Se.b;Le?(_[0]=Fe,_[1]=et,_[2]=ft,_[3]=Pe,H.clearBufferuiv(H.COLOR,0,_)):(M[0]=Fe,M[1]=et,M[2]=ft,M[3]=Pe,H.clearBufferiv(H.COLOR,0,M))}else q|=H.COLOR_BUFFER_BIT}G&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),F.dispose(),Ee.dispose(),ne.dispose(),Je.dispose(),Ve.dispose(),I.dispose(),he.dispose(),Y.dispose(),ve.dispose(),Ge.dispose(),le.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Cp),fe.removeEventListener("sessionend",Rp),Ks.stop()};function He(T){T.preventDefault(),sf("WebGLRenderer: Context Lost."),L=!0}function it(){sf("WebGLRenderer: Context Restored."),L=!1;let T=kt.autoReset,G=be.enabled,K=be.autoUpdate,q=be.needsUpdate,Z=be.type;st(),kt.autoReset=T,be.enabled=G,be.autoUpdate=K,be.needsUpdate=q,be.type=Z}function Re(T){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Tt(T){let G=T.target;G.removeEventListener("dispose",Tt),an(G)}function an(T){gs(T),Ve.remove(T)}function gs(T){let G=Ve.get(T).programs;G!==void 0&&(G.forEach(function(K){le.releaseProgram(K)}),T.isShaderMaterial&&le.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,K,q,Z,Te){G===null&&(G=Xe);let Le=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Se=r_(T,G,K,q,Z);Ae.setMaterial(q,Le);let Pe=K.index,Fe=1;if(q.wireframe===!0){if(Pe=Y.getWireframeAttribute(K),Pe===void 0)return;Fe=2}let et=K.drawRange,ft=K.attributes.position,Ne=et.start*Fe,pt=(et.start+et.count)*Fe;Te!==null&&(Ne=Math.max(Ne,Te.start*Fe),pt=Math.min(pt,(Te.start+Te.count)*Fe)),Pe!==null?(Ne=Math.max(Ne,0),pt=Math.min(pt,Pe.count)):ft!=null&&(Ne=Math.max(Ne,0),pt=Math.min(pt,ft.count));let Xt=pt-Ne;if(Xt<0||Xt===1/0)return;ve.setup(Z,q,Se,K,Pe);let It,Rt=Q;if(Pe!==null&&(It=S.get(Pe),Rt=Me,Rt.setIndex(It)),Z.isMesh)q.wireframe===!0?(Ae.setLineWidth(q.wireframeLinewidth*xt()),Rt.setMode(H.LINES)):Rt.setMode(H.TRIANGLES);else if(Z.isLine){let yn=q.linewidth;yn===void 0&&(yn=1),Ae.setLineWidth(yn*xt()),Z.isLineSegments?Rt.setMode(H.LINES):Z.isLineLoop?Rt.setMode(H.LINE_LOOP):Rt.setMode(H.LINE_STRIP)}else Z.isPoints?Rt.setMode(H.POINTS):Z.isSprite&&Rt.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let yn=Z._multiDrawStarts,Oe=Z._multiDrawCounts,wn=Z._multiDrawCount,bt=Pe?S.get(Pe).bytesPerElement:1,Qs=Ve.get(q).currentProgram.getUniforms();for(let _n=0;_n<wn;_n++)Qs.setValue(H,"_gl_DrawID",_n),Rt.render(yn[_n]/bt,Oe[_n])}else if(Z.isInstancedMesh)Rt.renderInstances(Ne,Xt,Z.count);else if(K.isInstancedBufferGeometry){let yn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Oe=Math.min(K.instanceCount,yn);Rt.renderInstances(Ne,Xt,Oe)}else Rt.render(Ne,Xt)};function wp(T,G,K,q){O!==null&&T.isNodeMaterial&&O.setObject(q,T),de===!0&&se.setState(T,K,!1),T.transparent===!0&&T.side===xn&&T.forceSinglePass===!1?(T.side=Fn,T.needsUpdate=!0,za(T,G,q),T.side=Ws,T.needsUpdate=!0,za(T,G,q),T.side=xn):za(T,G,q)}this.compile=function(T,G,K=null){K===null&&(K=T),O!==null&&O.renderStart(T,G,K),w=ne.get(K),w.init(G),A.push(w),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),T!==K&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),we=this.localClippingEnabled,de=se.init(this.clippingPlanes,we),de===!0&&se.setGlobalState(this.clippingPlanes,G),O!==null&&be.render(w.state.shadowsArray,K,G);let q=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Te=Z.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let Se=Te[Le];wp(Se,K,G,Z),q.add(Se)}else wp(Te,K,G,Z),q.add(Te)}),w=A.pop(),O!==null&&O.renderEnd(),q},this.compileAsync=function(T,G,K=null){let q=this.compile(T,G,K);return new Promise(Z=>{function Te(){if(q.forEach(function(Le){let Pe=Ve.get(Le).currentProgram;(Pe===void 0||Pe.isReady())&&q.delete(Le)}),q.size===0){Z(T);return}setTimeout(Te,10)}ct.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let rh=null;function i_(T){rh&&rh(T)}function Cp(){Ks.stop()}function Rp(){Ks.start()}let Ks=new Cx;Ks.setAnimationLoop(i_),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(T){rh=T,fe.setAnimationLoop(T),T===null?Ks.stop():Ks.start()},fe.addEventListener("sessionstart",Cp),fe.addEventListener("sessionend",Rp),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(T,G);let K=fe.enabled===!0&&fe.isPresenting===!0,q=z!==null&&(W===null||K)&&z.begin(C,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,G,W),w=ne.get(T,A.length),w.init(G),w.state.textureUnits=Je.getTextureUnits(),A.push(w),ye.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pe.setFromArrayCamera(G):ie.setFromProjectionMatrix(ye,mi,G.reversedDepth),we=this.localClippingEnabled,de=se.init(this.clippingPlanes,we),b=Ee.get(T,y.length),b.init(),y.push(b),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Le=C.xr.getDepthSensingMesh();Le!==null&&ah(Le,G,-1/0,C.sortObjects)}ah(T,G,0,C.sortObjects),b.finish(),O!==null&&O.updateLights(w.state.lightsArray),C.sortObjects===!0&&b.sort(me,qe),nt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,nt&&F.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),de===!0&&se.beginShadows();let Z=w.state.shadowsArray;if(be.render(Z,T,G),de===!0&&se.endShadows(),(q&&z.hasRenderPass())===!1){let Le=b.opaque,Se=b.transmissive;if(w.setupLights(),G.isArrayCamera){let Pe=G.cameras;if(Se.length>0)for(let Fe=0,et=Pe.length;Fe<et;Fe++){let ft=Pe[Fe];Pp(Le,Se,T,ft)}nt&&F.render(T);for(let Fe=0,et=Pe.length;Fe<et;Fe++){let ft=Pe[Fe];Ip(b,T,ft,ft.viewport)}}else Se.length>0&&Pp(Le,Se,T,G),nt&&F.render(T),Ip(b,T,G)}W!==null&&R===0&&(Je.updateMultisampleRenderTarget(W),Je.updateRenderTargetMipmap(W)),q&&z.end(C),T.isScene===!0&&T.onAfterRender(C,T,G),ve.resetDefaultState(),U=-1,X=null,A.pop(),A.length>0?(w=A[A.length-1],Je.setTextureUnits(w.state.textureUnits),de===!0&&se.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,O!==null&&O.renderEnd()};function ah(T,G,K,q){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Le=G.isArrayCamera?pe:ie;if(!T.frustumCulled||T.intersectsFrustum(Le)){q&&Ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ye);let Se=he.update(T),Pe=T.material;Pe.visible&&b.push(T,Se,Pe,K,Ce.z,null,G)}}else if(T.isMesh||T.isLine||T.isPoints){let Le=G.isArrayCamera?pe:ie;if(!T.frustumCulled||T.intersectsFrustum(Le)){let Se=he.update(T),Pe=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ce.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ce.copy(Se.boundingSphere.center)),Ce.applyMatrix4(T.matrixWorld).applyMatrix4(ye)),Array.isArray(Pe)){let Fe=Se.groups;for(let et=0,ft=Fe.length;et<ft;et++){let Ne=Fe[et],pt=Pe[Ne.materialIndex];pt&&pt.visible&&b.push(T,Se,pt,K,Ce.z,Ne,G)}}else Pe.visible&&b.push(T,Se,Pe,K,Ce.z,null,G)}}}let Te=T.children;for(let Le=0,Se=Te.length;Le<Se;Le++)ah(Te[Le],G,K,q)}function Ip(T,G,K,q){let{opaque:Z,transmissive:Te,transparent:Le}=T;w.setupLightsView(K),de===!0&&se.setGlobalState(C.clippingPlanes,K),q&&Ae.viewport(k.copy(q)),Z.length>0&&cl(Z,G,K),Te.length>0&&cl(Te,G,K),Le.length>0&&cl(Le,G,K),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Pp(T,G,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ne=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new ti(1,1,{generateMipmaps:!0,type:Ne?Di:Wn,minFilter:Ri,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Te=w.state.transmissionRenderTarget[q.id],Le=q.viewport||k;Te.setSize(Le.z*C.transmissionResolutionScale,Le.w*C.transmissionResolutionScale);let Se=C.getRenderTarget(),Pe=C.getActiveCubeFace(),Fe=C.getActiveMipmapLevel();C.setRenderTarget(Te),C.getClearColor(B),$=C.getClearAlpha(),$<1&&C.setClearColor(16777215,.5),C.clear(),nt&&F.render(K);let et=C.toneMapping;C.toneMapping=Wi;let ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),de===!0&&se.setGlobalState(C.clippingPlanes,q),cl(T,K,q),Je.updateMultisampleRenderTarget(Te),Je.updateRenderTargetMipmap(Te),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let pt=0,Xt=G.length;pt<Xt;pt++){let It=G[pt],{object:Rt,geometry:yn,material:Oe,group:wn}=It;if(Oe.side===xn&&Rt.layers.test(q.layers)){let bt=Oe.side;Oe.side=Fn,Oe.needsUpdate=!0,Dp(Rt,K,q,yn,Oe,wn),Oe.side=bt,Oe.needsUpdate=!0,Ne=!0}}Ne===!0&&(Je.updateMultisampleRenderTarget(Te),Je.updateRenderTargetMipmap(Te))}C.setRenderTarget(Se,Pe,Fe),C.setClearColor(B,$),ft!==void 0&&(q.viewport=ft),C.toneMapping=et}function cl(T,G,K){let q=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Te=T.length;Z<Te;Z++){let Le=T[Z],{object:Se,geometry:Pe,group:Fe}=Le,et=Le.material;et.allowOverride===!0&&q!==null&&(et=q),Se.layers.test(K.layers)&&Dp(Se,G,K,Pe,et,Fe)}}function Dp(T,G,K,q,Z,Te){O!==null&&Z.isNodeMaterial&&O.setObject(T,Z),T.onBeforeRender(C,G,K,q,Z,Te),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(C,G,K,q,T,Te),Z.transparent===!0&&Z.side===xn&&Z.forceSinglePass===!1?(Z.side=Fn,Z.needsUpdate=!0,C.renderBufferDirect(K,G,q,Z,T,Te),Z.side=Ws,Z.needsUpdate=!0,C.renderBufferDirect(K,G,q,Z,T,Te),Z.side=xn):C.renderBufferDirect(K,G,q,Z,T,Te),T.onAfterRender(C,G,K,q,Z,Te)}function Lp(T){let G=0;for(let K of T)K.texture!==null&&G++;return G}function za(T,G,K){G.isScene!==!0&&(G=Xe);let q=Ve.get(T),Z=w.state.lights,Te=w.state.shadowsArray,Le=Z.state.version,Se=le.getParameters(T,Z.state,Te,G,K,w.state.lightProbeGridArray),Pe=le.getProgramCacheKey(Se),Fe=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let et=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=I.get(T.envMap||q.environment,et),q.envMapRotation=q.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",Tt),Fe=new Map,q.programs=Fe,q.programVariants=new Map);let ft=Fe.get(Pe);if(ft!==void 0){if(q.currentProgram===ft&&q.lightsStateVersion===Le)return Op(T,Se),ft}else Se.uniforms=le.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,K,Se),T.onBeforeCompile(Se,C),ft=le.acquireProgram(Se,Pe),Fe.set(Pe,ft),q.uniforms=Se.uniforms;let Ne=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=se.uniform),Op(T,Se),q.needsLights=o_(T),q.lightsStateVersion=Le,q.needsLights&&(Ne.ambientLightColor.value=Z.state.ambient,Ne.lightProbe.value=Z.state.probe,Ne.sunLights.value=Z.state.sun,Ne.sunLightShadows.value=Z.state.sunShadow,Ne.directionalLights.value=Z.state.directional,Ne.directionalLightShadows.value=Z.state.directionalShadow,Ne.spotLights.value=Z.state.spot,Ne.spotLightShadows.value=Z.state.spotShadow,Ne.rectAreaLights.value=Z.state.rectArea,Ne.ltc_1.value=Z.state.rectAreaLTC1,Ne.ltc_2.value=Z.state.rectAreaLTC2,Ne.pointLights.value=Z.state.point,Ne.pointLightShadows.value=Z.state.pointShadow,Ne.hemisphereLights.value=Z.state.hemi,Ne.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ne.sunShadowCascade.value=Z.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Z.state.spotLightMatrix,Ne.spotLightMap.value=Z.state.spotLightMap,Ne.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Lp(w.state.lightProbeGridArray),q.currentProgram=ft,q.uniformsList=null,ft}function s_(T,G,K,q,Z){let Te=Ve.get(T),Le=Te.currentProgram.id+","+q+","+Z,Se=Te.programVariants.get(Le);return Se===void 0?(Se=za(T,G,K),Te.programVariants.set(Le,Se)):(Te.currentProgram=Se,Te.uniformsList=null,Te.outputColorSpace=q,Te.toneMapping=Z),Se}function Np(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=Ia.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Op(T,G){let K=Ve.get(T);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function r_(T,G,K,q,Z){G.isScene!==!0&&(G=Xe),Je.resetTextureUnits();let Te=G.fog,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,Se=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:mt.workingColorSpace,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Fe=I.get(q.envMap||Le,Pe),et=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ft=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!K.morphAttributes.position,pt=!!K.morphAttributes.normal,Xt=!!K.morphAttributes.color,It=Wi;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(It=C.toneMapping);let Rt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,yn=Rt!==void 0?Rt.length:0,Oe=Ve.get(q),wn=w.state.lights;if(de===!0&&(we===!0||T!==X)){let Ft=T===X&&q.id===U;se.setState(q,T,Ft)}let bt=!1,Qs=!1;q.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==wn.state.version||Z.isBatchedMesh&&Oe.batching===!1||!Z.isBatchedMesh&&Oe.batching===!0||Z.isBatchedMesh&&Oe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Oe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Oe.instancing===!1||!Z.isInstancedMesh&&Oe.instancing===!0||Z.isSkinnedMesh&&Oe.skinning===!1||!Z.isSkinnedMesh&&Oe.skinning===!0||Z.isInstancedMesh&&Oe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Oe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Oe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Oe.instancingMorph===!1&&Z.morphTexture!==null||Oe.envMap!==Fe||q.fog===!0&&Oe.fog!==Te||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==se.numPlanes||Oe.numIntersection!==se.numIntersection)||Oe.vertexAlphas!==et||Oe.vertexTangents!==ft||Oe.morphTargets!==Ne||Oe.morphNormals!==pt||Oe.morphColors!==Xt||Oe.morphTargetsCount!==yn||Oe.numLightProbeGrids!==Lp(w.state.lightProbeGridArray)?bt=!0:(Oe.outputColorSpace!==Se||Oe.toneMapping!==It)&&(Qs=!0):(bt=!0,Oe.__version=q.version);let _n=Oe.currentProgram;(bt===!0||Qs===!0)&&(_n=Qs===!0?s_(q,G,Z,Se,It):za(q,G,Z),O&&q.isNodeMaterial&&O.onUpdateProgram(q,_n,Oe));let ul=!1,xs=!1,er=!1,yt=_n.getUniforms(),un=Oe.uniforms;if(Ae.useProgram(_n.program)&&(ul=!0,xs=!0,er=!0),q.id!==U&&(U=q.id,xs=!0),ul||X!==T){Ae.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(H,"projectionMatrix",T.projectionMatrix),yt.setValue(H,"viewMatrix",T.matrixWorldInverse);let on=yt.map.cameraPosition;on!==void 0&&on.setValue(H,ke.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&yt.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&yt.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,xs=!0,er=!0)}if(Oe.needsLights&&(wn.state.sunShadowMap.length>0&&yt.setValue(H,"sunShadowMap",wn.state.sunShadowMap,Je),wn.state.directionalShadowMap.length>0&&yt.setValue(H,"directionalShadowMap",wn.state.directionalShadowMap,Je),wn.state.spotShadowMap.length>0&&yt.setValue(H,"spotShadowMap",wn.state.spotShadowMap,Je),wn.state.pointShadowMap.length>0&&yt.setValue(H,"pointShadowMap",wn.state.pointShadowMap,Je)),Z.isSkinnedMesh){yt.setOptional(H,Z,"bindMatrix"),yt.setOptional(H,Z,"bindMatrixInverse");let Ft=Z.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),yt.setValue(H,"boneTexture",Ft.boneTexture,Je))}Z.isBatchedMesh&&(yt.setOptional(H,Z,"batchingTexture"),yt.setValue(H,"batchingTexture",Z._matricesTexture,Je),yt.setOptional(H,Z,"batchingIdTexture"),yt.setValue(H,"batchingIdTexture",Z._indirectTexture,Je),yt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&yt.setValue(H,"batchingColorTexture",Z._colorsTexture,Je));let vi=K.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&re.update(Z,K,_n),(xs||Oe.receiveShadow!==Z.receiveShadow)&&(Oe.receiveShadow=Z.receiveShadow,yt.setValue(H,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(un.envMapIntensity.value=G.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=FE()),xs){if(yt.setValue(H,"toneMappingExposure",C.toneMappingExposure),Oe.needsLights&&a_(un,er),Te&&q.fog===!0&&_e.refreshFogUniforms(un,Te),_e.refreshMaterialUniforms(un,q,ae,ue,w.state.transmissionRenderTarget[T.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Ft=v,on=0;for(let Zi of w.state.lightProbeGridArray)Zi.texture!==null&&(Ft.textures[on]=Zi.texture,Ft.min[on]=Zi.boundingBox.min,Ft.max[on]=Zi.boundingBox.max,Ft.resolution[on]=Zi.resolution,on++);for(let Zi in Ft)Ft[Zi].length=on;un.probesSH.value=Ft.textures,un.probesMin.value=Ft.min,un.probesMax.value=Ft.max,un.probesResolution.value=Ft.resolution}Ia.upload(H,Np(Oe),un,Je)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ia.upload(H,Np(Oe),un,Je),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&yt.setValue(H,"center",Z.center),yt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),yt.setValue(H,"normalMatrix",Z.normalMatrix),yt.setValue(H,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Ft=q.uniformsGroups;for(let on=0,Zi=Ft.length;on<Zi;on++){let Fp=Ft[on];Ge.update(Fp,_n),Ge.bind(Fp,_n)}}return _n}function a_(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.sunLights.needsUpdate=G,T.sunLightShadows.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function o_(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,G,K){let q=Ve.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ve.get(T.texture).__webglTexture=G,Ve.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){let K=Ve.get(T);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,K=0){W=T,D=G,R=K;let q=null,Z=!1,Te=!1;if(T){let Se=Ve.get(T);if(Se.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(H.FRAMEBUFFER,Se.__webglFramebuffer),k.copy(T.viewport),J.copy(T.scissor),ce=T.scissorTest,Ae.viewport(k),Ae.scissor(J),Ae.setScissorTest(ce),U=-1;return}else if(Se.__webglFramebuffer===void 0)Je.setupRenderTarget(T);else if(Se.__hasExternalTextures)Je.rebindTextures(T,Ve.get(T.texture).__webglTexture,Ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let et=T.depthTexture;if(Se.__boundDepthTexture!==et){if(et!==null&&Ve.has(et)&&(T.width!==et.image.width||T.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(T)}}let Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Te=!0);let Fe=Ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[G])?q=Fe[G][K]:q=Fe[G],Z=!0):T.samples>0&&Je.useMultisampledRTT(T)===!1?q=Ve.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?q=Fe[K]:q=Fe,k.copy(T.viewport),J.copy(T.scissor),ce=T.scissorTest}else k.copy(De).multiplyScalar(ae).floor(),J.copy(Be).multiplyScalar(ae).floor(),ce=Ye;if(K!==0&&(q=N),Ae.bindFramebuffer(H.FRAMEBUFFER,q)&&Ae.drawBuffers(T,q),Ae.viewport(k),Ae.scissor(J),Ae.setScissorTest(ce),Z){let Se=Ve.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Se.__webglTexture,K)}else if(Te){let Se=G;for(let Pe=0;Pe<T.textures.length;Pe++){let Fe=Ve.get(T.textures[Pe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Pe,Fe.__webglTexture,K,Se)}}else if(T!==null&&K!==0){let Se=Ve.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Se.__webglTexture,K)}U=-1};function Up(T){let G=Ve.get(T);return(G.__readFormat!==T.format||G.__readType!==T.type)&&(G.__readFormat=T.format,G.__readType=T.type,G.__formatReadable=Ct.textureFormatReadable(T.format),G.__typeReadable=Ct.textureTypeReadable(T.type)),G}this.readRenderTargetPixels=function(T,G,K,q,Z,Te,Le,Se=0){if(!(T&&T.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){Ae.bindFramebuffer(H.FRAMEBUFFER,Pe);try{let Fe=T.textures[Se],et=Fe.format,ft=Fe.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Se);let Ne=Up(Fe);if(Ne.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-q&&K>=0&&K<=T.height-Z&&H.readPixels(G,K,q,Z,ge.convert(et),ge.convert(ft),Te)}finally{let Fe=W!==null?Ve.get(W).__webglFramebuffer:null;Ae.bindFramebuffer(H.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,G,K,q,Z,Te,Le,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(G>=0&&G<=T.width-q&&K>=0&&K<=T.height-Z){Ae.bindFramebuffer(H.FRAMEBUFFER,Pe);let Fe=T.textures[Se],et=Fe.format,ft=Fe.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Se);let Ne=Up(Fe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,pt),H.bufferData(H.PIXEL_PACK_BUFFER,Te.byteLength,H.STREAM_READ),H.readPixels(G,K,q,Z,ge.convert(et),ge.convert(ft),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Xt=W!==null?Ve.get(W).__webglFramebuffer:null;Ae.bindFramebuffer(H.FRAMEBUFFER,Xt);let It=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await $g(H,It,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,pt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Te),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(pt),H.deleteSync(It),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,K=0){let q=Math.pow(2,-K),Z=Math.floor(T.image.width*q),Te=Math.floor(T.image.height*q),Le=G!==null?G.x:0,Se=G!==null?G.y:0;Je.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,Le,Se,Z,Te),Ae.unbindTexture()},this.copyTextureToTexture=function(T,G,K=null,q=null,Z=0,Te=0){let Le,Se,Pe,Fe,et,ft,Ne,pt,Xt,It=T.isCompressedTexture?T.mipmaps[Te]:T.image;if(K!==null)Le=K.max.x-K.min.x,Se=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,et=K.min.y,ft=K.isBox3?K.min.z:0;else{let yt=Math.pow(2,-Z);Le=Math.floor(It.width*yt),Se=Math.floor(It.height*yt),T.isDataArrayTexture?Pe=It.depth:T.isData3DTexture?Pe=Math.floor(It.depth*yt):Pe=1,Fe=0,et=0,ft=0}q!==null?(Ne=q.x,pt=q.y,Xt=q.z):(Ne=0,pt=0,Xt=0);let Rt=ge.convert(G.format),yn=ge.convert(G.type),Oe;G.isData3DTexture?(Je.setTexture3D(G,0),Oe=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Je.setTexture2DArray(G,0),Oe=H.TEXTURE_2D_ARRAY):(Je.setTexture2D(G,0),Oe=H.TEXTURE_2D),Ae.activeTexture(H.TEXTURE0),Ae.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),Ae.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ae.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let wn=Ae.getParameter(H.UNPACK_ROW_LENGTH),bt=Ae.getParameter(H.UNPACK_IMAGE_HEIGHT),Qs=Ae.getParameter(H.UNPACK_SKIP_PIXELS),_n=Ae.getParameter(H.UNPACK_SKIP_ROWS),ul=Ae.getParameter(H.UNPACK_SKIP_IMAGES);Ae.pixelStorei(H.UNPACK_ROW_LENGTH,It.width),Ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,It.height),Ae.pixelStorei(H.UNPACK_SKIP_PIXELS,Fe),Ae.pixelStorei(H.UNPACK_SKIP_ROWS,et),Ae.pixelStorei(H.UNPACK_SKIP_IMAGES,ft);let xs=T.isDataArrayTexture||T.isData3DTexture,er=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let yt=Ve.get(T),un=Ve.get(G),vi=Ve.get(yt.__renderTarget),Ft=Ve.get(un.__renderTarget);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,vi.__webglFramebuffer),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let on=0;on<Pe;on++)xs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ve.get(T).__webglTexture,Z,ft+on),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ve.get(G).__webglTexture,Te,Xt+on)),H.blitFramebuffer(Fe,et,Fe+Le,et+Se,Ne,pt,Ne+Le,pt+Se,H.DEPTH_BUFFER_BIT,H.NEAREST);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||Ve.has(T)){let yt=Ve.get(T),un=Ve.get(G);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,E),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,P);for(let vi=0;vi<Pe;vi++)xs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,yt.__webglTexture,Z,ft+vi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,yt.__webglTexture,Z),er?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,un.__webglTexture,Te,Xt+vi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,un.__webglTexture,Te),Z!==0?H.blitFramebuffer(Fe,et,Fe+Le,et+Se,Ne,pt,Ne+Le,pt+Se,H.COLOR_BUFFER_BIT,H.NEAREST):er?H.copyTexSubImage3D(Oe,Te,Ne,pt,Xt+vi,Fe,et,Le,Se):H.copyTexSubImage2D(Oe,Te,Ne,pt,Fe,et,Le,Se);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else er?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Oe,Te,Ne,pt,Xt,Le,Se,Pe,Rt,yn,It.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Oe,Te,Ne,pt,Xt,Le,Se,Pe,Rt,It.data):H.texSubImage3D(Oe,Te,Ne,pt,Xt,Le,Se,Pe,Rt,yn,It):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Te,Ne,pt,Le,Se,Rt,yn,It.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Te,Ne,pt,It.width,It.height,Rt,It.data):H.texSubImage2D(H.TEXTURE_2D,Te,Ne,pt,Le,Se,Rt,yn,It);Ae.pixelStorei(H.UNPACK_ROW_LENGTH,wn),Ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,bt),Ae.pixelStorei(H.UNPACK_SKIP_PIXELS,Qs),Ae.pixelStorei(H.UNPACK_SKIP_ROWS,_n),Ae.pixelStorei(H.UNPACK_SKIP_IMAGES,ul),Te===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(Oe),Ae.unbindTexture()},this.initRenderTarget=function(T){Ve.get(T).__webglFramebuffer===void 0&&Je.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Je.setTextureCube(T,0):T.isData3DTexture?Je.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Je.setTexture2DArray(T,0):Je.setTexture2D(T,0),Ae.unbindTexture()},this.resetState=function(){D=0,R=0,W=null,Ae.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var kx={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},qs=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Cf(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new Lf(e)}),this.register(function(e){return new Nf(e)}),this.register(function(e){return new Of(e)}),this.register(function(e){return new Uf(e)}),this.register(function(e){return new If(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new Df(e)}),this.register(function(e){return new Ff(e)}),this.register(function(e){return new Bf(e)}),this.register(function(e){return new zf(e)}),this.register(function(e){return new kf(e)}),this.register(function(e){return new Gf(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){let r=new wf,a=[];for(let o=0,l=this.pluginCallbacks.length;o<l;o++)a.push(this.pluginCallbacks[o](r));r.setPlugins(a),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}},dt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Af="KHR_mesh_quantization",ri={};ri[$t]=dt.NEAREST;ri[$c]=dt.NEAREST_MIPMAP_NEAREST;ri[Mr]=dt.NEAREST_MIPMAP_LINEAR;ri[pn]=dt.LINEAR;ri[Ca]=dt.LINEAR_MIPMAP_NEAREST;ri[Ri]=dt.LINEAR_MIPMAP_LINEAR;ri[pi]=dt.CLAMP_TO_EDGE;ri[ca]=dt.REPEAT;ri[ua]=dt.MIRRORED_REPEAT;var Gx={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},BE=new tt,Hx=12,zE=1179937895,kE=2,Vx=8,GE=1313821514,HE=5130562;function ds(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function VE(n){return new TextEncoder().encode(n).buffer}function WE(n){return ds(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function XE(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let a;n.itemSize>4?a=n.array[s*n.itemSize+r]:(r===0?a=n.getX(s):r===1?a=n.getY(s):r===2?a=n.getZ(s):r===3&&(a=n.getW(s)),n.normalized===!0&&(a=Er.normalize(a,n.array))),i.min[r]=Math.min(i.min[r],a),i.max[r]=Math.max(i.max[r],a)}return i}function Wx(n){return Math.ceil(n/4)*4}function Ef(n,e=0){let t=Wx(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function Tf(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function qE(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var wf=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r187"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,a=s.json;i=s.options;let o=s.extensionsUsed,l=s.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(o),d=Object.keys(l);if(u.length>0&&(a.extensionsUsed=u),d.length>0&&(a.extensionsRequired=d),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=c.size),i.copyright&&(a.asset.copyright=i.copyright),i.binary===!0){let f=new FileReader;f.readAsArrayBuffer(c),f.onloadend=function(){let p=Ef(f.result),m=new DataView(new ArrayBuffer(Vx));m.setUint32(0,p.byteLength,!0),m.setUint32(4,HE,!0);let x=Ef(VE(JSON.stringify(a)),32),h=new DataView(new ArrayBuffer(Vx));h.setUint32(0,x.byteLength,!0),h.setUint32(4,GE,!0);let g=new ArrayBuffer(Hx),_=new DataView(g);_.setUint32(0,zE,!0),_.setUint32(4,kE,!0);let M=Hx+h.byteLength+x.byteLength+m.byteLength+p.byteLength;_.setUint32(8,M,!0);let v=new Blob([g,h,x,m,p],{type:"application/octet-stream"}),b=new FileReader;b.readAsArrayBuffer(v),b.onloadend=function(){t(b.result)}}}else if(a.buffers&&a.buffers.length>0){let f=new FileReader;f.readAsDataURL(c),f.onloadend=function(){let p=f.result;a.buffers[0].uri=p,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in r.gltfExtensions)t.extensions[a]=r.gltfExtensions[a],s[a]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new V;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),s=new V;for(let r=0,a=i.count;r<a;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(p){return p.colorSpace===Pn?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Fs&&(e=await this.decompressTextureAsync(e)),t instanceof Fs&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,a=Math.max(s?s.width:0,r?r.width:0),o=Math.max(s?s.height:0,r?r.height:0),l=Tf();l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,a,o);let u=c.getImageData(0,0,a,o);if(s){c.drawImage(s,0,0,a,o);let p=i(e),m=c.getImageData(0,0,a,o).data;for(let x=2;x<m.length;x+=4)u.data[x]=p(m[x]/256)*256}if(r){c.drawImage(r,0,0,a,o);let p=i(t),m=c.getImageData(0,0,a,o).data;for(let x=1;x<m.length;x+=4)u.data[x]=p(m[x]/256)*256}c.putImageData(u,0,0);let f=(e||t).clone();return f.source=new as(l),f.colorSpace=Li,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async buildNormalMapTextureAsync(e,t,i){e instanceof Fs&&(e=await this.decompressTextureAsync(e));let s=e.image,r=Tf();r.width=s.width,r.height=s.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0,r.width,r.height);let o=a.getImageData(0,0,r.width,r.height),l=o.data;for(let u=0;u<l.length;u+=4)t&&(l[u+0]=255-l[u+0]),i&&(l[u+1]=255-l[u+1]);a.putImageData(o,0,0);let c=e.clone();return c.source=new as(r),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case dt.BYTE:case dt.UNSIGNED_BYTE:o=1;break;case dt.SHORT:case dt.UNSIGNED_SHORT:o=2;break;default:o=4}let l=e.itemSize*o;r===dt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=Wx(s*l),u=new DataView(new ArrayBuffer(c)),d=0;for(let m=i;m<i+s;m++){for(let x=0;x<e.itemSize;x++){let h;e.itemSize>4?h=e.array[m*e.itemSize+x]:(x===0?h=e.getX(m):x===1?h=e.getY(m):x===2?h=e.getZ(m):x===3&&(h=e.getW(m)),e.normalized===!0&&(h=Er.normalize(h,e.array))),t===dt.FLOAT?u.setFloat32(d,h,!0):t===dt.INT?u.setInt32(d,h,!0):t===dt.UNSIGNED_INT?u.setUint32(d,h,!0):t===dt.SHORT?u.setInt16(d,h,!0):t===dt.UNSIGNED_SHORT?u.setUint16(d,h,!0):t===dt.BYTE?u.setInt8(d,h):t===dt.UNSIGNED_BYTE&&u.setUint8(d,h),d+=o}d%l!==0&&(d+=l-d%l)}let f={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(f.target=r),r===dt.ARRAY_BUFFER&&(f.byteStride=l),this.byteOffset+=c,a.bufferViews.push(f),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let a=Ef(r.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,s(i.bufferViews.push(o)-1)}})}processAccessor(e,t,i,s){let r=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=dt.FLOAT;else if(e.array.constructor===Int32Array)o=dt.INT;else if(e.array.constructor===Uint32Array)o=dt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=dt.SHORT;else if(e.array.constructor===Uint16Array)o=dt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=dt.BYTE;else if(e.array.constructor===Uint8Array)o=dt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let l=XE(e,i,s),c;t!==void 0&&(c=e===t.index?dt.ELEMENT_ARRAY_BUFFER:dt.ARRAY_BUFFER);let u=this.processBufferView(e,o,i,s,c),d={bufferView:u.id,byteOffset:u.byteOffset,componentType:o,count:s,max:l.max,min:l.min,type:a[e.itemSize]};return e.normalized===!0&&(d.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(d)-1}processImage(e,t,i,s="image/png"){if(e!==null){let r=this,a=r.cache,o=r.json,l=r.options,c=r.pending;a.images.has(e)||a.images.set(e,{});let u=a.images.get(e),d=s+":flipY/"+i.toString();if(u[d]!==void 0)return u[d];o.images||(o.images=[]);let f={mimeType:s},p=Tf();p.width=Math.min(e.width,l.maxTextureSize),p.height=Math.min(e.height,l.maxTextureSize);let m=p.getContext("2d",{willReadFrequently:!0});if(i===!0&&(m.translate(0,p.height),m.scale(1,-1)),e.data!==void 0){t!==si&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let h=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<h.length;g+=4)h[g+0]=e.data[g+0],h[g+1]=e.data[g+1],h[g+2]=e.data[g+2],h[g+3]=e.data[g+3];m.putImageData(new ImageData(h,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(qE(p,s).then(h=>r.processBufferViewImage(h)).then(h=>{f.bufferView=h})):f.uri=ma.getDataURL(p,s);let x=o.images.push(f)-1;return u[d]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:ri[e.magFilter],minFilter:ri[e.minFilter],wrapS:ri[e.wrapS],wrapT:ri[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof Fs&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let a=e.userData.mimeType,o=this.processImage(e.image,e.format,e.flipY,a),l={sampler:this.processSampler(e)};a==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:o},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=o,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(u){u.writeTexture&&await u.writeTexture(e,l)});let c=r.textures.push(l)-1;return s.textures.set(e,c),c}async processMaterialAsync(e,t){let i=this.cache,s=this.json,r=t!==void 0&&t.hasAttribute("tangent"),a=e.normalMap?e.uuid+":"+r:e.uuid;if(i.materials.has(a))return i.materials.get(a);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;s.materials||(s.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(ds(l,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let u=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),d={index:await this.processTextureAsync(u),texCoord:u.channel};this.applyTextureTransform(d,u),o.pbrMetallicRoughness.metallicRoughnessTexture=d}if(e.map){let u={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(u,e.map),o.pbrMetallicRoughness.baseColorTexture=u}if(e.emissive){let u=e.emissive;if(Math.max(u.r,u.g,u.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let f={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(f,e.emissiveMap),o.emissiveTexture=f}}if(e.normalMap){let u=e.normalScale,d=u.x<0,f=r?u.y<0:u.y>0,p=e.normalMap;if(d||f){i.normalMaps.has(e.normalMap)===!1&&i.normalMaps.set(e.normalMap,{});let x=i.normalMaps.get(e.normalMap),h=`${d}:${f}`;x[h]===void 0&&(x[h]=await this.buildNormalMapTextureAsync(e.normalMap,d,f)),p=x[h]}let m={index:await this.processTextureAsync(p),texCoord:e.normalMap.channel};Math.abs(u.x)!==1&&(m.scale=Math.abs(u.x)),this.applyTextureTransform(m,e.normalMap),o.normalTexture=m}if(e.aoMap){let u={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(u.strength=e.aoMapIntensity),this.applyTextureTransform(u,e.aoMap),o.occlusionTexture=u}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===xn&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(u){u.writeMaterialAsync&&await u.writeMaterialAsync(e,o)});let c=s.materials.push(o)-1;return i.materials.set(a,c),c}async processMeshAsync(e){let t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let v=0,b=e.material.length;v<b;v++)s.push(e.material[v].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let a=e.geometry,o;e.isLineSegments?o=dt.LINES:e.isLineLoop?o=dt.LINE_LOOP:e.isLine?o=dt.LINE_STRIP:e.isPoints?o=dt.POINTS:o=e.material.wireframe?dt.LINES:dt.TRIANGLES;let l={},c={},u=[],d=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=a.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let m=null;for(let v in a.attributes){if(v.slice(0,5)==="morph")continue;let b=a.attributes[v];if(v=f[v]||v.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)&&!v.startsWith("_")&&(v="_"+v),t.attributes.has(this.getUID(b))){c[v]=t.attributes.get(this.getUID(b));continue}m=null;let y=b.array;v==="JOINTS_0"&&!(y instanceof Uint16Array)&&!(y instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=qs.Utils.toTypedBufferAttribute(b,Uint16Array)):(y instanceof Uint32Array||y instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),m=qs.Utils.toTypedBufferAttribute(b,Float32Array));let A=this.processAccessor(m||b,a);A!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,b),c[v]=A,t.attributes.set(this.getUID(b),A))}if(p!==void 0&&a.setAttribute("normal",p),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let v=[],b=[],w={};if(e.morphTargetDictionary!==void 0)for(let y in e.morphTargetDictionary)w[e.morphTargetDictionary[y]]=y;for(let y=0;y<e.morphTargetInfluences.length;++y){let A={},z=!1;for(let C in a.morphAttributes){if(C!=="position"&&C!=="normal"){z||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),z=!0);continue}let L=a.morphAttributes[C][y],O=C.toUpperCase(),N=a.attributes[C];if(t.attributes.has(this.getUID(L,!0))){A[O]=t.attributes.get(this.getUID(L,!0));continue}let E=L.clone();if(!a.morphTargetsRelative)for(let P=0,D=L.count;P<D;P++)for(let R=0;R<L.itemSize;R++)R===0&&E.setX(P,L.getX(P)-N.getX(P)),R===1&&E.setY(P,L.getY(P)-N.getY(P)),R===2&&E.setZ(P,L.getZ(P)-N.getZ(P)),R===3&&E.setW(P,L.getW(P)-N.getW(P));A[O]=this.processAccessor(E,a),t.attributes.set(this.getUID(N,!0),A[O])}d.push(A),v.push(e.morphTargetInfluences[y]),e.morphTargetDictionary!==void 0&&b.push(w[y])}l.weights=v,b.length>0&&(l.extras={},l.extras.targetNames=b)}let x=Array.isArray(e.material);if(x&&a.groups.length===0)return null;let h=!1;if(x&&a.index===null){let v=[];for(let b=0,w=a.attributes.position.count;b<w;b++)v[b]=b;a.setIndex(v),h=!0}let g=x?e.material:[e.material],_=x?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,b=_.length;v<b;v++){let w={mode:o,attributes:c};if(this.serializeUserData(a,w),d.length>0&&(w.targets=d),a.index!==null){let A=this.getUID(a.index);(_[v].start!==void 0||_[v].count!==void 0)&&(A+=":"+_[v].start+":"+_[v].count),t.attributes.has(A)?w.indices=t.attributes.get(A):(w.indices=this.processAccessor(a.index,a,_[v].start,_[v].count),t.attributes.set(A,w.indices)),w.indices===null&&delete w.indices}let y=await this.processMaterialAsync(g[_[v].materialIndex],a);y!==null&&(w.material=y),u.push(w)}h===!0&&a.setIndex(null),l.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(e,l)});let M=i.meshes.push(l)-1;return t.meshes.set(r,M),M}detectMeshQuantization(e,t){if(this.extensionsUsed[Af])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let s=e.split("_",1)[0];kx[s]&&kx[s].includes(i)&&(this.extensionsUsed[Af]=!0,this.extensionsRequired[Af]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right,ymag:e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:Er.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=qs.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,a=[],o=[];for(let c=0;c<r.length;++c){let u=r[c],d=At.parseTrackName(u.name),f=At.findNode(t,d.nodeName),p=Gx[d.propertyName];if(d.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(d.objectIndex):f=void 0),!f||!p){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let m=1,x=u.values.length/u.times.length;p===Gx.morphTargetInfluences&&(x/=f.morphTargetInfluences.length);let h;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(h="CUBICSPLINE",x/=3):u.getInterpolation()===pr?h="STEP":h="LINEAR",o.push({input:this.processAccessor(new Gt(u.times,m)),output:this.processAccessor(new Gt(u.values,x)),interpolation:h}),a.push({sampler:o.length-1,target:{node:s.get(f),path:p}})}let l={name:e.name||"clip_"+i.animations.length,samplers:o,channels:a};return this.serializeUserData(e,l),i.animations.push(l),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],l=new Float32Array(r.bones.length*16),c=new _t;for(let d=0;d<r.bones.length;++d)o.push(i.get(r.bones[d])),c.copy(r.boneInverses[d]),c.multiply(e.bindMatrix).toArray(l,d*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Gt(l,16)),joints:o,skeleton:i.get(a)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,s=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(i.trs){let o=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();ds(o,[0,0,0,1])||(r.rotation=o),ds(l,[0,0,0])||(r.translation=l),ds(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),WE(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(r.mesh=o)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(r)-1;if(s.set(e,a),e.children.length>0){let o=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||i.onlyVisible===!1){let d=await this.processNodeAsync(u);d!==null&&o.push(d)}}o.length>0&&(r.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,r)}),a}async _processNodeWithPivotAsync(e){let t=this.json,i=this.options,s=this.nodeMap,r=e.pivot,a={},o=e.quaternion.toArray(),l=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],c=e.scale.toArray();ds(o,[0,0,0,1])||(a.rotation=o),ds(l,[0,0,0])||(a.translation=l),ds(c,[1,1,1])||(a.scale=c),a.extras={pivot:r.toArray()},e.name!==""&&(a.name=String(e.name)),this.serializeUserData(e,a);let u=t.nodes.push(a)-1;s.set(e,u);let d={},f=[-r.x,-r.y,-r.z];if(ds(f,[0,0,0])||(d.translation=f),e.isMesh||e.isLine||e.isPoints){let x=await this.processMeshAsync(e);x!==null&&(d.mesh=x)}else e.isCamera&&(d.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let m=[t.nodes.push(d)-1];if(e.children.length>0){let x=[];for(let h=0,g=e.children.length;h<g;h++){let _=e.children[h];if(_.visible||i.onlyVisible===!1){let M=await this.processNodeAsync(_);M!==null&&x.push(M)}}x.length>0&&(d.children=x)}return a.children=m,await this._invokeAllAsync(function(x){x.writeNode&&x.writeNode(e,a)}),u}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let a=0,o=e.children.length;a<o;a++){let l=e.children[a];if(l.visible||i.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new Ns;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let i=[];for(let s=0;s<e.length;s++)e[s]instanceof Ns?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);if(e.length===1)for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);else for(let s=0;s<e.length;s++){let r=t.animations[s]||[];for(let a=0;a<r.length;++a)this.processAnimation(r[a],e[s])}await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},Cf=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,s=i.json,r=i.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let o=s.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},Rf=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},If=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(a,e.clearcoatMap),r.clearcoatTexture=a}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(a,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(a,e.clearcoatNormalMap),r.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Pf=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Df=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(a,e.iridescenceMap),r.iridescenceTexture=a}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let a={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(a,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Lf=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(a,e.transmissionMap),r.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Nf=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(a,e.thicknessMap),r.thicknessTexture=a}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Of=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Uf=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(BE)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){let a={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(a,e.specularIntensityMap),r.specularTexture=a}if(e.specularColorMap){let a={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(a,e.specularColorMap),r.specularColorTexture=a}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ff=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let a={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(a,e.sheenRoughnessMap),r.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(a,e.sheenColorMap),r.sheenColorTexture=a}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Bf=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){let a={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(a,e.anisotropyMap),r.anisotropyTexture=a}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},zf=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},kf=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){let a={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(a,e.bumpMap),r.bumpTexture=a}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Gf=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,s=e,r=new Float32Array(s.count*3),a=new Float32Array(s.count*4),o=new Float32Array(s.count*3),l=new _t,c=new V,u=new On,d=new V;for(let p=0;p<s.count;p++)s.getMatrixAt(p,l),l.decompose(c,u,d),c.toArray(r,p*3),u.toArray(a,p*4),d.toArray(o,p*3);let f={TRANSLATION:i.processAccessor(new Gt(r,3)),ROTATION:i.processAccessor(new Gt(a,4)),SCALE:i.processAccessor(new Gt(o,3))};s.instanceColor&&(f._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};qs.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),a=n.createInterpolant(new n.ValueBufferType(i)),o;if(n.times.length===0){s[0]=e;for(let l=0;l<i;l++)r[l]=0;o=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(a.evaluate(e),0),r.set(n.values,i),o=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(a.evaluate(e),n.values.length),o=s.length-1}else for(let l=0;l<n.times.length;l++){if(Math.abs(n.times[l]-e)<.001)return l;if(n.times[l]<e&&n.times[l+1]>e){s.set(n.times.slice(0,l+1),0),s[l+1]=e,s.set(n.times.slice(l+1),l+2),r.set(n.values.slice(0,(l+1)*i),0),r.set(a.evaluate(e),(l+1)*i),r.set(n.values.slice((l+1)*i),(l+2)*i),o=l+1;break}}return n.times=s,n.values=r,o},mergeMorphTargetTracks:function(n,e){let t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let a=s[r],o=At.parseTrackName(a.name),l=At.findNode(e,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){t.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(ha)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[o.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let d;if(i[l.uuid]===void 0){d=a.clone();let p=new d.ValueBufferType(c*d.times.length);for(let m=0;m<d.times.length;m++)p[m*c+u]=d.values[m];d.name=(o.nodeName||"")+".morphTargetInfluences",d.values=p,i[l.uuid]=d,t.push(d);continue}let f=a.createInterpolant(new a.ValueBufferType(1));d=i[l.uuid];for(let p=0;p<d.times.length;p++)d.values[p*c+u]=f.evaluate(d.times[p]);for(let p=0;p<a.times.length;p++){let m=this.insertKeyframe(d,a.times[p]);d.values[m*c+u]=a.values[p]}}return n.tracks=t,n},toTypedBufferAttribute:function(n,e){let t=new Gt(new e(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return t.array.set(n.array),t;for(let i=0,s=n.count;i<s;i++)for(let r=0;r<n.itemSize;r++)t.setComponent(i,r,n.getComponent(i,r));return t}};function Hf(n){let e=n.reduce((s,r)=>s+r.triangles.length/3,0),t=new DataView(new ArrayBuffer(84+50*e)),i=84;t.setUint32(80,e,!0);for(let{vertices:s,triangles:r}of n)for(let a=0;a<r.length;a+=3){let[o,l,c]=[r[a]*3,r[a+1]*3,r[a+2]*3],u=[0,1,2].map(m=>s[l+m]-s[o+m]),d=[0,1,2].map(m=>s[c+m]-s[o+m]),f=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],p=Math.hypot(...f)||1;for(let m of[...f.map(x=>x/p),...[o,l,c].flatMap(x=>[s[x],s[x+1],s[x+2]])])t.setFloat32(i,m,!0),i+=4;i+=2}return new Blob([t.buffer])}var YE=({name:n,vertices:e,triangles:t,normals:i})=>{let s=new cn;s.setAttribute("position",new Nt(e,3)),s.setAttribute("normal",new Nt(i,3)),s.setIndex(new Gt(Uint32Array.from(t),1));let r=new gn(s,new us({color:3583129,roughness:.58,metalness:.15,side:xn}));return r.name=n,r};async function Xx(n){let e=new Nn;e.add(...n.map(YE));let t=new gi().setFromObject(e,!0),i=t.getCenter(new V);e.position.set(-i.x,-i.y,-t.min.z);let s=new Nn;return s.add(e),s.scale.setScalar(.001),s.rotation.x=-Math.PI/2,s.updateMatrixWorld(!0),new Blob([await new qs().parseAsync(s,{binary:!0})],{type:"model/gltf-binary"})}var jE=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Vf(n){let e=[];for(let s of n){let r=s.bloque!==void 0&&e.find(a=>a.bloque===s.bloque);r?r.l.push(s):e.push({bloque:s.bloque,name:s.nombreBloque??s.name,l:[s]})}let t=e.map(({name:s,l:r},a)=>{let o=[],l=[];for(let{vertices:c,triangles:u}of r){let d=new Map,f=[];for(let p=0;p<c.length;p+=3){let m=[c[p],c[p+1],c[p+2]].map(h=>(Math.abs(h)<5e-7?0:h).toFixed(6)),x=m.join(",");d.has(x)||(d.set(x,o.length),o.push('<vertex x="'+m[0]+'" y="'+m[1]+'" z="'+m[2]+'"/>')),f.push(d.get(x))}for(let p=0;p<u.length;p+=3){let[m,x,h]=[0,1,2].map(g=>f[u[p+g]]);m!==x&&x!==h&&m!==h&&l.push('<triangle v1="'+m+'" v2="'+x+'" v3="'+h+'"/>')}}return'<object type="model" id="'+(a+1)+'" name="'+jE(s)+'"><mesh><vertices>'+o.join("")+"</vertices><triangles>"+l.join("")+"</triangles></mesh></object>"}),i='<model unit="millimeter" xml:lang="es" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources>'+t.join("")+"</resources><build>"+t.map((s,r)=>'<item objectid="'+(r+1)+'"/>').join("")+"</build></model>";return new Blob([$h({"3D/3dmodel.model":Yr(i),"[Content_Types].xml":Yr('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),"_rels/.rels":Yr('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')})])}async function qx(n){let e={};for(let[t,i]of Object.entries(n))e[t]=new Uint8Array(await i.arrayBuffer());return new Blob([$h(e)])}function Ni(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=e,t.click(),ar("descarga-"+e.split(".").pop().toLowerCase()),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}var Qe=n=>document.getElementById(n),Wf=$E.name+"-metrologia/",Xn=(n,e=3)=>n.toLocaleString("es-ES",{maximumFractionDigits:e}),Yx=n=>n.map(([e,t,i])=>"<label>"+t+'<input id="q-'+e+'" '+(i==="n"?'type="number" step="any" min="0"':'maxlength="70"')+"></label>").join("");Qe("calidad").querySelector("h1").insertAdjacentHTML("afterend",'<article><h2>Inspecci\xF3n dimensional</h2><label>Cota cr\xEDtica <select id="q-feature"></select></label><canvas id="q-part" width="640" height="230" aria-label="Vista de la pieza con la cota seleccionada"></canvas><p id="q-nominal"></p><div class="pinputs">'+Yx([["m","Lectura del calibre (mm)","n"],["lo","L\xEDmite inferior (mm)","n"],["hi","L\xEDmite superior (mm)","n"],["u","Incertidumbre expandida U (mm, opcional)","n"]])+'</div><p id="q-result" role="status"></p><p id="q-correction"></p><h2>Perfil de impresi\xF3n</h2><label>Recuperar perfil <select id="q-profiles"></select></label><div class="pinputs">'+Yx([["printer","Impresora / identificador"],["spool","Filamento / referencia"],["conditions","Condiciones (temperatura, orientaci\xF3n, etc.)"],["note","Observaci\xF3n de esta impresi\xF3n"]])+'</div><p id="q-process"></p><button id="q-save">Guardar medici\xF3n</button> <span id="q-status" role="status"></span></article>');Qe("calidad").insertAdjacentHTML("beforeend",'<article class="p2"><h2>Historial del perfil</h2><p id="q-series"></p><canvas id="q-plot" width="640" height="170" aria-label="Evoluci\xF3n de la desviaci\xF3n en mm"></canvas><div id="q-table"></div><button id="q-export">Descargar historial del perfil (JSON)</button><p><a href="./calidad.html">Gu\xEDa pr\xE1ctica de medici\xF3n y correcci\xF3n</a></p></article>');var Bn,$x=[],Qo=[],nn,jx="",Zx,Ys=[],fs=n=>Qe("q-"+n).value.trim();function ku(){return{plate:Bn.plate,material:Bn.material,printer:fs("printer"),filament:fs("spool"),conditions:fs("conditions"),nozzle:Bn.nozzle,layer:Bn.layer,rotation:Bn.rotation}}var js=n=>JSON.stringify([n.plate,n.material,n.printer,n.filament,n.conditions,n.nozzle,n.layer,n.rotation]);function Jx(){Ys=[];try{for(let n=0;n<localStorage.length;n++){let e=localStorage.key(n);if(e?.startsWith(Wf))try{let t=JSON.parse(localStorage.getItem(e));t?.profile&&t.date&&Ys.push(t)}catch{}}}catch{}Ys.sort((n,e)=>n.date.localeCompare(e.date))}function Da(){if(!Bn||!nn)return;Jx();let n=ku(),e=js(n),t=new Map(Ys.map(h=>[js(h.profile),h.profile])),i=Qe("q-profiles");i.replaceChildren(new Option("Perfil de trabajo",""));for(let[h,g]of t)g.plate!==n.plate||g.material!==n.material||g.nozzle!==n.nozzle||g.layer!==n.layer||g.rotation!==n.rotation||i.add(new Option([g.printer,g.filament,g.conditions].filter(Boolean).join(" \xB7 "),h));i.value=t.has(e)?e:"";let s=Ys.filter(h=>js(h.profile)===e),r=s.filter(h=>h.type==="medida"&&h.template===Bn.id&&h.feature===nn.key&&h.nominal===nn.n),a=s.filter(h=>h.type==="encaje").at(-1);Qe("q-series").textContent="Serie de "+nn.label+" \xB7 nominal "+Xn(nn.n)+" mm \xB7 "+r.length+" mediciones."+(a?" \xDAltima holgura elegida: "+Xn(a.gap)+" mm.":"");let o=Qe("q-plot"),l=o.getContext("2d"),c=o.width,u=o.height;l.fillStyle="#122c32",l.fillRect(0,0,c,u);let d=r.slice(-40),f=d.reduce((h,g)=>Math.max(h,Math.abs(g.delta)),.01);l.font="15px sans-serif",l.fillStyle="#edf8f4",l.fillText("+ / \u2212 "+Xn(f)+" mm",8,20),l.strokeStyle="#98b7af",l.beginPath(),l.moveTo(8,u/2),l.lineTo(c-8,u/2),l.stroke();let p=d.map((h,g)=>[20+(c-40)*g/Math.max(1,d.length-1),u/2-h.delta/f*(u/2-30)]);l.strokeStyle="#72d8c6",l.beginPath(),p.forEach(([h,g],_)=>_?l.lineTo(h,g):l.moveTo(h,g)),l.stroke(),l.fillStyle="#ffc66a";for(let[h,g]of p)l.beginPath(),l.arc(h,g,4,0,2*Math.PI),l.fill();let m=document.createElement("table");function x(h,g=!1){let _=m.insertRow();for(let M of h){let v=document.createElement(g?"th":"td");v.textContent=M,_.append(v)}}x(["Fecha","Cota / ensayo","Lectura (mm)","\u0394 (mm)","Resultado"],!0);for(let h of s.slice(-50).reverse())x([new Date(h.date).toLocaleString("es-ES"),h.label||"Ensayo de encaje",Xn(h.measured??h.gap),h.type==="medida"?Xn(h.delta):"\u2014",h.decision||"Holgura elegida"]);Qe("q-table").replaceChildren(m),Qe("q-export").disabled=!s.length}function Kx(){let n=nn,e=$x[n.part],t=n.plane==="XZ"?2:1,i=t===2?1:2,s=[],r=e.vertices,a=1/0,o=-1/0,l=1/0,c=-1/0;for(let h=0;h<r.length;h+=3){let g=r[h],_=r[h+t];a=Math.min(a,g),o=Math.max(o,g),l=Math.min(l,_),c=Math.max(c,_),s.push([g,_,r[h+i]])}let u=Qe("q-part"),d=u.getContext("2d"),f=Math.min((u.width-80)/Math.max(.01,o-a),(u.height-55)/Math.max(.01,c-l)),p=h=>[(h[0]-(a+o)/2)*f+u.width/2,u.height/2-(h[1]-(l+c)/2)*f];d.fillStyle="#e3efea",d.fillRect(0,0,u.width,u.height),d.fillStyle="#4fae9f";for(let h=0;h<e.triangles.length;h+=3){let g=p(s[e.triangles[h]]),_=p(s[e.triangles[h+1]]),M=p(s[e.triangles[h+2]]);d.beginPath(),d.moveTo(...g),d.lineTo(..._),d.lineTo(...M),d.closePath(),d.fill()}let m=p(n.a),x=p(n.b);d.strokeStyle="#883900",d.lineWidth=3,d.beginPath(),d.moveTo(...m),d.lineTo(...x),d.stroke();for(let h of[m,x])d.beginPath(),d.arc(...h,4,0,2*Math.PI),d.fillStyle="#883900",d.fill();Qe("q-nominal").textContent=n.label+" \xB7 "+Xn(n.n)+" mm nominales \xB7 vista "+n.plane}function zu(n){if(Qe("q-"+n).validity.badInput)throw Error("Revisa el n\xFAmero introducido.");return fs(n)===""?null:Qe("q-"+n).valueAsNumber}function Qx(){let n=nn.n,e=zu("m"),t=zu("lo"),i=zu("hi"),s=zu("u");return{nominal:n,measured:e,low:t,high:i,U:s,...Bl(n,e,t,i,s)}}function ey(){if(nn){Qe("q-save").disabled=!0,Qe("q-correction").textContent="";try{let n=Qx();Qe("q-result").textContent=n.decision+" \xB7 \u0394 "+Xn(n.delta)+" mm \xB7 |\u0394| "+Xn(n.absolute)+" mm \xB7 desviaci\xF3n relativa "+Xn(n.relative)+" %.";let e="";!n.decision.toLowerCase().includes("dentro")&&!n.decision.startsWith("Indeterminado")&&n.absolute>1e-9&&(!n.U||n.absolute>n.U)&&(["agujero","exterior"].includes(nn.kind)?e="Ensayo de correcci\xF3n XY en Bambu Studio: variar la compensaci\xF3n de "+(nn.kind==="agujero"?"agujeros":"contorno exterior")+" en "+Xn(-n.delta/2)+" mm por lado. Verifica con otra impresi\xF3n y mide tambi\xE9n la pieza de acoplamiento.":nn.kind==="longitud"?e="Si varias longitudes del mismo eje confirman un sesgo proporcional, prueba un factor de escala de "+Xn(100*n.nominal/n.measured)+" % respecto al tama\xF1o actual. Una lectura aislada no identifica contracci\xF3n.":e="Repite la medida y comprueba orientaci\xF3n y altura de capa antes de cambiar el proceso."),Qe("q-correction").textContent=e,Qe("q-save").disabled=!1}catch(n){Qe("q-result").textContent=n.message}}}function ty(n,e){if(!Bn||!fs("printer")||!fs("spool"))throw Error("Identifica la impresora y el filamento antes de guardar.");let t={type:n,date:new Date().toISOString(),profile:ku(),template:Bn.id,parameters:{...Bn.values},placements:Bn.placements,rotation:Bn.rotation,note:fs("note"),...e};try{localStorage.setItem(Wf+crypto.randomUUID(),JSON.stringify(t))}catch{throw Error("El navegador no ha podido guardar el registro. Comprueba el espacio disponible.")}Bn.qualityProfile=t.profile,Zx?.(),Da()}function ny(n){ty("encaje",{gap:n})}Qe("q-save").onclick=()=>{try{ty("medida",{feature:nn.key,label:nn.label,...Qx()}),Qe("q-status").textContent="Medici\xF3n guardada.",Qe("q-save").disabled=!0}catch(n){Qe("q-status").textContent=n.message}};Qe("q-export").onclick=()=>Ni(new Blob([JSON.stringify(Ys.filter(n=>js(n.profile)===js(ku())),null,2)],{type:"application/json"}),"historial-calidad.json");var ZE=Qe("calidad");ZE.addEventListener("input",n=>{if(nn){if(Qe("q-status").textContent="",n.target.id==="q-feature"){nn=Qo[+Qe("q-feature").value];for(let e of["m","lo","hi","u"])Qe("q-"+e).value="";Kx(),Da()}if(n.target.id==="q-profiles"&&fs("profiles")){let e=Ys.find(t=>js(t.profile)===fs("profiles"))?.profile;e&&(Qe("q-printer").value=e.printer,Qe("q-spool").value=e.filament,Qe("q-conditions").value=e.conditions,Da())}["q-printer","q-spool","q-conditions"].includes(n.target.id)&&Da(),ey()}});window.addEventListener("storage",n=>{n.key?.startsWith(Wf)&&Da()});function iy(){nn=null,Bn=null,Qe("q-save").disabled=Qe("applyGap").disabled=Qe("q-export").disabled=!0;for(let n of["q-nominal","q-result","q-correction","q-table","q-series","q-status"])Qe(n).replaceChildren();for(let n of["q-plot","q-part"]){let e=Qe(n);e.getContext("2d").clearRect(0,0,e.width,e.height)}}function sy(n,e,t){let i=JSON.stringify([n.id,n.values,n.plate,n.material,n.layer,n.nozzle,n.rotation]),s=jx;jx=i,Bn=n,$x=e,Zx=t;let r=nn?.key||Qe("q-feature").selectedOptions[0]?.dataset.key;Qo=_0(n,e);let a=Qe("q-feature");a.replaceChildren(),Qo.forEach((c,u)=>{let d=new Option(c.label,u);d.dataset.key=c.key,a.add(d)});let o=Qo.findIndex(c=>c.key===r);if(a.value=String(Math.max(0,o)),nn=Qo[+a.value],i!==s){for(let u of["m","lo","hi","u","note"])Qe("q-"+u).value="";Qe("q-status").textContent="";let c=n.qualityProfile||{};Qe("q-printer").value=c.plate===n.plate?c.printer:n.plate,Qe("q-spool").value=c.material===n.material?c.filament:n.material,Qe("q-conditions").value=c.conditions||""}Qe("q-process").textContent="Boquilla "+Xn(n.nozzle)+" mm \xB7 capa "+Xn(n.layer)+" mm \xB7 giro Z "+Xn(n.rotation)+"\xB0.";let l=n.tolerance.toFixed(2);[...Qe("gap").options].some(c=>c.value===l)&&(Qe("gap").value=l),Qe("applyGap").disabled=!1,Kx(),ey(),Da()}var ry=()=>nn;function ay(n){Jx();let e=js(ku());return Ys.filter(t=>t.type==="medida"&&t.template===n.id&&js(t.profile)===e&&Object.entries(n.values).every(([i,s])=>t.parameters?.[i]===s)&&JSON.stringify(t.placements)===JSON.stringify(n.placements))}var xi=n=>document.getElementById(n);function qf(n,e){let t=[],i,s;function r(u,d,f,p){i.list.push({kind:"text",layer:"ROTULO",a:[u,d],value:f,size:p})}function a(){i={W:210,H:297,list:[]},t.push(i),r(15,280,Xf.name+"  /  Ficha t\xE9cnica",6),r(15,11,Xf.author+"   |   v"+Xf.version+"   |   "+t.length,3),s=265}function o(u,d=3.5){let f=String(u).replaceAll("\u03C3","sigma").replaceAll("\u03B4","flecha").replaceAll("\u0394","desv. ").replaceAll("\u2248","aprox. ").replaceAll("\u2212","-").replaceAll("\u2074","^4").replaceAll("\u03C0","pi");for(let p of f.split(/\n+/)){let m="";for(let x of p.match(/\S{1,63}/g)||[])m.length+x.length>72&&(s<24&&a(),r(15,s,m,d),s-=6,m=""),m+=(m?" ":"")+x;m&&(s<24&&a(),r(15,s,m,d),s-=6)}}function l(u){s<42&&a(),s-=3,o(u,4.6)}a(),o(e.name,5.4),o(new Date().toLocaleDateString("es-ES")+" \xB7 "+n.material+" \xB7 "+n.plate),l("Dise\xF1o y fabricaci\xF3n"),o(e.goal);for(let u of e.params.filter(d=>n.id!=="libre"||Gr(n.values,d.id)))o(u.label+" = "+n.values[u.id]+(typeof u.value=="number"&&u.step!==1?" mm":""));for(let u of n.placements||[])o(u.component.name+" \xB7 "+[u.component.w,u.component.d,u.component.h].join(" \xD7 ")+" mm \xB7 posici\xF3n XY "+u.x+", "+u.y+" mm \xB7 giro "+u.turn+"\xB0");o("Placa "+n.bed.join(" \xD7 ")+" mm \xB7 giro "+n.rotation+"\xB0 \xB7 boquilla "+n.nozzle+" mm \xB7 capa "+n.layer+" mm \xB7 holgura global "+n.tolerance+" mm."),o(xi("dims").textContent),o(xi("fit").textContent),o(xi("phase5notes").textContent),l("Estimaci\xF3n de laminado"),o(xi("usage").textContent);for(let u of xi("paraImprimir").querySelectorAll(".postura"))o([...u.querySelectorAll("h4,.titular>span:last-child,.detalle")].map(d=>d.textContent).join(". ").replaceAll("..","."));o("Relleno "+xi("fill").value+" % \xB7 per\xEDmetros "+xi("loops").value+" \xB7 densidad "+xi("density").value+" g/cm\xB3 \xB7 caudal "+xi("flow").value+" mm\xB3/s. Confirmar en Bambu Studio.");for(let u of xi("warnings").children)o(u.textContent.replace(/Glosario$/,""));l("Modelo de flexi\xF3n"),o("Viga rectangular idealizada. Identifica y justifica la secci\xF3n antes de aplicar el resultado a la pieza."),o(xi("verdict").textContent),o(xi("steps").textContent),l("Control dimensional");let c=ay(n);c.length||o("Sin mediciones guardadas para este dise\xF1o y perfil de impresi\xF3n.");for(let u of c)o(u.date.slice(0,10)+" \xB7 "+u.label+" \xB7 nominal "+u.nominal+" mm \xB7 lectura "+u.measured+" mm \xB7 desviaci\xF3n "+Number(u.delta.toFixed(4))+" mm."),o("Error relativo "+Number(u.relative.toFixed(3))+" %."),o("L\xEDmites "+(u.low??"sin definir")+" / "+(u.high??"sin definir")+" mm \xB7 U "+(u.U??"sin indicar")+" mm \xB7 "+u.decision),o([u.profile.printer,u.profile.filament,u.profile.conditions,u.note].filter(Boolean).join(" \xB7 "));return t}var Yf=(n,e)=>zh([...n,...e]);var En=n=>document.getElementById(n),$f=En("plano");$f.innerHTML='<h1>Plano de fabricaci\xF3n</h1><article><div class="pinputs" id="sheetFields"></div><div class="actions"><label><input type="checkbox" id="sheetSide"> Perfil derecho</label><label><input type="checkbox" id="sheetHidden" checked> Aristas ocultas</label><button id="planPDF">Descargar PDF</button><button id="planDXF">Descargar DXF</button></div><p id="paperStatus" role="status"></p><div id="paper"></div><p><a href="./dibujo.html">C\xF3mo leer, imprimir y comprobar el plano</a></p></article>';var jf=new Date,JE=[jf.getFullYear(),String(jf.getMonth()+1).padStart(2,"0"),String(jf.getDate()).padStart(2,"0")].join("-"),Zf=[["part","Pieza",[]],["format","Hoja",["A4","A3"]],["orient","Orientaci\xF3n",["Horizontal","Vertical"]],["scale","Escala",["auto","10","5","2","1","0.5","0.2","0.1","0.05"]],["author","Autor del plano",""],["group","Grupo",""],["material","Material del plano",""],["date","Fecha",JE],["revision","Revisi\xF3n","01"],["tolerance","Tol. generales \xB7 referencia y clase",""]],oy=(n,e,t)=>n.add(new Option(t,e));for(let[n,e,t]of Zf){let i=document.createElement("label");i.textContent=e+" ";let s=Array.isArray(t),r=document.createElement(s?"select":"input");if(r.id="sheet-"+n,s)for(let a of t)oy(r,a,n==="scale"?a==="auto"?"Autom\xE1tica":Ul(+a):a);else r.type=n==="date"?"date":"text",r.value=t,r.maxLength={author:24,group:10,tolerance:28,revision:8,material:18}[n]||24;i.append(r),En("sheetFields").append(i)}var La=null,wr,el=-1,ly,cy,Gu=-1,Jf=new Map,$s=n=>En("sheet-"+n),Vu=()=>Number($s("part").value);function Wu(){return{...Object.fromEntries(Zf.slice(1).map(([n])=>[n,$s(n).value])),side:En("sheetSide").checked,hidden:En("sheetHidden").checked,index:Vu()}}function Hu(n){La=null,En("paper").replaceChildren(),En("planPDF").disabled=En("planDXF").disabled=!0,En("paperStatus").textContent=n}function Kf(){Jf.clear(),Gu=-1,el=-1,Hu("Esperando al s\xF3lido CAD\u2026")}function tl(){if($f.hidden||el<0)return;let n=Vu(),e=Jf.get(n);if(!e){Gu!==n&&(Gu=n,Hu("Calculando las vistas a partir del s\xF3lido\u2026"),ly(n));return}try{La=Fl(e,wr,Wu()),En("paper").innerHTML=y0(La),En("planPDF").disabled=En("planDXF").disabled=!1,En("paperStatus").textContent=e.name+" \xB7 "+Ul(La.s)+" en papel \xB7 DXF en mm a tama\xF1o real"}catch(t){Hu(t.message)}}function uy(n,e,t,i,s){wr=n,el=e,ly=i,cy=s;let r=n.drawing||{};$s("part").replaceChildren(),t.forEach((a,o)=>oy($s("part"),String(o),a)),$s("part").value=String(t[r.index]?r.index:0);for(let[a,,o]of Zf.slice(1)){let l=typeof r[a]=="string"?r[a]:a==="material"?n.material:Array.isArray(o)?o[0]:o;$s(a).value=Array.isArray(o)&&!o.includes(l)?o[0]:l.slice(0,$s(a).maxLength>0?$s(a).maxLength:64)}En("sheetSide").checked=r.side===!0,En("sheetHidden").checked=r.hidden!==!1,tl()}function hy(n){if(n.rev===el){if(n.error){Vu()===n.index&&(Gu=-1,Hu(n.error));return}Jf.set(n.index,n.result),tl()}}$f.addEventListener("input",()=>{el<0||(wr.drawing=Wu(),cy(),tl())});for(let[n,e,t]of[["planPDF",kh,"pdf"],["planDXF",Bh,"dxf"]])En(n).onclick=()=>{La&&Ni(e(La),wr.id+"-pieza-"+(Vu()+1)+"."+t)};Kf();function Qf(n){let e={};return n.forEach((t,i)=>{let s=Fl(t,wr,{...Wu(),index:i}),r=wr.id+"-pieza-"+(i+1);e[r+".pdf"]=kh(s),e[r+".dxf"]=Bh(s)}),e}var ep=n=>n.map((e,t)=>Fl(e,wr,{...Wu(),index:t,scale:"auto"}));function ht(n,e,t,i){return{q:n,options:e,answer:t,why:i}}var tp={casquillo:[ht("Un casquillo tiene \xD8 exterior 22 e interior 6 mm. \xBFCu\xE1nto mide su pared radial?",["16 mm","8 mm","14 mm"],1,"La diferencia entre di\xE1metros incluye dos paredes. (22 \u2212 6) / 2 = 8 mm."),ht("\xBFC\xF3mo medir\xEDas la longitud axial?",["Entre las caras de los extremos","Entre dos puntos del agujero","Desde el eje al borde"],0,"Las caras de los extremos delimitan la longitud en la direcci\xF3n del eje.")],arandela:[ht("Si el \xD8 exterior permanece fijo y agrandas el agujero, \xBFqu\xE9 ocurre con el \xE1rea plana de apoyo?",["Aumenta","Permanece constante","Disminuye"],2,"El \xE1rea anular vale \u03C0(D\xB2 \u2212 d\xB2)/4. Al aumentar d, queda menos superficie."),ht("\xBFQu\xE9 tres cotas definen una arandela plana conc\xE9ntrica sin otros detalles?",["Di\xE1metro, paso y m\xF3dulo","Di\xE1metro exterior, interior y espesor","Dos radios exteriores y per\xEDmetro"],1,"Los dos di\xE1metros definen la corona y el espesor su extensi\xF3n axial.")],hex:[ht("\xBFD\xF3nde se mide la abertura nominal para una llave fija?",["Entre caras planas opuestas","Entre v\xE9rtices opuestos","Entre el taladro y un v\xE9rtice"],0,"Las mordazas de la llave apoyan sobre dos caras paralelas."),ht("Para un hex\xE1gono regular de 12 mm entre caras, \xBFc\xF3mo es la distancia entre v\xE9rtices opuestos?",["Menor de 12 mm","Igual a 12 mm","Mayor de 12 mm"],2,"La distancia entre v\xE9rtices es 12 / cos(30\xB0), aproximadamente 13,86 mm.")],placa:[ht("Tres centros alineados con paso 15 mm: \xBFqu\xE9 distancia hay del primero al \xFAltimo?",["45 mm","30 mm","15 mm"],1,"Entre tres centros hay dos intervalos. 2 \xD7 15 = 30 mm."),ht("Un avellanado de 90\xB0 pasa de \xD84 a \xD88. \xBFCu\xE1l es su profundidad c\xF3nica?",["2 mm","4 mm","8 mm"],0,"El semi\xE1ngulo es 45\xB0. La profundidad coincide con el incremento de radio: (8 \u2212 4)/2 = 2 mm.")],llavero:[ht("\xBFC\xF3mo queda la inscripci\xF3n al elegir grabado?",["A trav\xE9s de todo el espesor en cualquier caso","Por encima de la cara","Por debajo de la cara original"],2,"La operaci\xF3n de corte crea un rebaje de la profundidad especificada."),ht("Con capas uniformes de 0,20 mm, \xBFa cu\xE1ntas capas corresponde un relieve de 0,60 mm?",["2","3","6"],1,"0,60 / 0,20 = 3. Revisa en el laminador que se hayan generado las trayectorias de las letras.")],viga:[ht("En un voladizo con carga puntual en el extremo, \xBFd\xF3nde es mayor el momento flector?",["En el empotramiento","En la punta libre","En el centro geom\xE9trico"],0,"El brazo de palanca de la fuerza es m\xE1ximo en el empotramiento."),ht("Se duplica el canto de una secci\xF3n rectangular maciza manteniendo su ancho. \xBFPor cu\xE1nto se multiplica la inercia a flexi\xF3n respecto al eje paralelo al ancho?",["2","4","8"],2,"I = b\xB7h\xB3/12. Al duplicar h, el factor es 2\xB3 = 8.")],puente:[ht("\xBFQu\xE9 cota representa la luz de un puente en la probeta?",["La altura del pilar","La distancia libre entre los apoyos","La longitud exterior del conjunto"],1,"La luz es el tramo que el filamento debe salvar entre apoyos."),ht("\xBFC\xF3mo comparar\xEDas dos luces libres?",["Cambiando solo la luz y conservando el perfil de impresi\xF3n","Cambiando tambi\xE9n filamento y temperatura","Imprimiendo cada una con una orientaci\xF3n desconocida"],0,"Mantener el resto de condiciones ayuda a atribuir la diferencia de flecha o acabado a la luz.")],calibre:[ht("Con pasador \xD85,00 y agujero \xD85,30, \xBFcu\xE1l es la holgura radial nominal?",["0,30 mm","0,60 mm","0,15 mm"],2,"La holgura diametral es 0,30 mm. Centrado el pasador, el juego por lado es 0,15 mm."),ht("\xBFC\xF3mo obtienes la holgura diametral real?",["Restando dos di\xE1metros nominales","Restando el \xD8 medido del pasador al \xD8 medido del agujero","Sumando las resoluciones de los instrumentos"],1,"Se comparan las dos superficies de acoplamiento fabricadas y se registran las condiciones de medida.")],escuadra:[ht("\xBFQu\xE9 ajuste permite el coliso durante el montaje?",["Desplazar el tornillo a lo largo de la ranura","Modificar su paso de rosca","Modificar su di\xE1metro"],0,"La ranura alargada admite varias posiciones del eje del tornillo antes del apriete."),ht("Al comparar dos soportes, \xBFqu\xE9 condici\xF3n debes igualar para estudiar el efecto del nervio en la flecha?",["Solo el color","Solo el nombre de la pieza","Carga, brazo, fijaci\xF3n y condiciones de impresi\xF3n"],2,"La rigidez aparente depende tambi\xE9n del empotramiento, material, orientaci\xF3n y distancia a la carga.")],abrazadera:[ht("Para un tubo \xD818 y 0,25 mm de juego radial, \xBFqu\xE9 di\xE1metro interior nominal corresponde?",["18,25 mm","18,50 mm","17,50 mm"],1,"El juego radial se suma en ambos lados: 18 + 2 \xD7 0,25 = 18,50 mm."),ht("\xBFQu\xE9 comprobar\xEDas tras varios montajes?",["Fuerza de retenci\xF3n y deformaci\xF3n residual","Solo el tiempo estimado","Solo el volumen CAD"],0,"Los ciclos pueden deformar la zona flexible y variar la fuerza necesaria para sujetar el tubo.")],organizador:[ht("\xBFCu\xE1ntos compartimentos se obtienen con tres columnas y dos filas completas?",["5","8","6"],2,"Cada una de las dos filas contiene tres compartimentos."),ht("Para repartir 60 mm interiores en tres huecos iguales con dos divisores de 3 mm, \xBFcu\xE1nto mide cada hueco?",["20 mm","18 mm","19 mm"],1,"Se descuentan los divisores y se reparte el resto: (60 \u2212 2 \xD7 3)/3 = 18 mm.")],corredera:[ht("La tapa entra pero se bloquea a medio recorrido. \xBFQu\xE9 medir\xEDas primero?",["Ancho libre de las gu\xEDas en varias posiciones y ancho de la tapa","Solo el alto de la caja","Solo el espesor del fondo"],0,"Una gu\xEDa puede estrecharse o deformarse en un punto concreto del recorrido."),ht("Una tapa de 30 mm se centra entre caras separadas 30,60 mm. \xBFQu\xE9 juego queda a cada lado?",["0,60 mm","1,20 mm","0,30 mm"],2,"Hay 0,60 mm en total y el centrado lo reparte entre ambos lados.")],caja:[ht("Para alojar un inserto t\xE9rmico M3, \xBFde d\xF3nde obtienes el di\xE1metro piloto?",["Siempre 3 mm","De la ficha del inserto concreto, seguido de una probeta","Siempre del di\xE1metro de la cabeza del tornillo"],1,"M3 identifica la rosca interior. El cuerpo exterior del inserto y el material condicionan el alojamiento."),ht("\xBFQu\xE9 medida permite situar los postes de una PCB?",["Distancia entre centros de sus agujeros y posici\xF3n respecto a una referencia","Solo el largo total de la placa","Solo el di\xE1metro de la broca"],0,"El patr\xF3n de centros define d\xF3nde coinciden los postes con la placa real.")],carcasa:[ht("La placa cabe, pero su cable no se puede enchufar. \xBFQu\xE9 falt\xF3 comprobar?",["El color del conector","El cociente largo/ancho","El volumen del enchufe y su trayectoria de inserci\xF3n"],2,"La ventana y la zona libre deben admitir el sobremolde, su recorrido y el cable."),ht("\xBFQu\xE9 dato usar\xEDas para ajustar la altura interior?",["Solo el espesor del circuito impreso","Altura del apoyo, componente m\xE1s alto y holgura superior","Solo el largo del cable"],1,"Se suman las alturas desde el fondo hasta el elemento m\xE1s alto y se reserva el espacio libre.")],bisagra:[ht("En una bisagra impresa en su posici\xF3n final, \xBFpor qu\xE9 se deja espacio entre eje y casquillo?",["Para separar las superficies que deben girar","Para que el eje sea m\xE1s largo","Para aumentar la superficie de fusi\xF3n entre ambos"],0,"La separaci\xF3n debe sobrevivir al laminado y a la impresi\xF3n para que las dos partes puedan moverse."),ht("\xBFQu\xE9 comprobar\xEDas en la previsualizaci\xF3n por capas?",["Solo cu\xE1ntos colores tiene","Solo la orientaci\xF3n del texto","Que el eje no quede unido accidentalmente al casquillo"],2,"Una trayectoria o soporte que ocupe el juego previsto puede bloquear el giro.")],engranaje:[ht("Un engranaje recto est\xE1ndar tiene m\xF3dulo 1,5 mm y 20 dientes. \xBFCu\xE1l es su di\xE1metro primitivo?",["20 mm","30 mm","33 mm"],1,"El di\xE1metro primitivo es m\xB7z = 1,5 \xD7 20 = 30 mm."),ht("\xBFQu\xE9 pareja de par\xE1metros debe coincidir en dos ruedas rectas evolventes est\xE1ndar para el engrane previsto?",["M\xF3dulo y \xE1ngulo de presi\xF3n","Solo di\xE1metro de eje y color","Solo n\xFAmero de dientes"],0,"El dentado debe ser compatible y la distancia entre centros debe corresponder a la pareja.")],termica:[ht("\xBFQu\xE9 comparaci\xF3n permite estudiar el efecto de separar el DHT22 del ESP32?",["Cambiar tambi\xE9n la carga del ESP32","Medir una sola vez sin referencia","Usar la misma carga y comparar las lecturas con una referencia ambiental"],2,"Las lecturas simult\xE1neas con una referencia y condiciones repetidas ayudan a distinguir el sesgo t\xE9rmico del cambio ambiental."),ht("Para un DHT22 en m\xF3dulo, \xBFqu\xE9 medir\xEDas antes de imprimir la cuna?",["\xDAnicamente la carcasa blanca","La envolvente de la PCB completa, sensor y terminales","\xDAnicamente el grosor de la tapa"],1,"La placa auxiliar y sus conectores pueden sobresalir del cuerpo del sensor.")],garita:[ht("\xBFC\xF3mo estudiar\xEDas el efecto de la separaci\xF3n de platos sobre la temperatura?",["Cambiando solo esa separaci\xF3n y registrando referencia y exposici\xF3n","Cambiando sensor, color y lugar a la vez","Comparando solo el peso de los platos"],0,"La exposici\xF3n, la ventilaci\xF3n y el color tambi\xE9n afectan al balance t\xE9rmico."),ht("\xBFQu\xE9 permiten los huecos laterales en la garita?",["Sellar el sensor","Fijar la temperatura a 20 \xB0C","Que circule aire alrededor del sensor"],2,"Los aleros aportan sombra y los huecos permiten que el sensor intercambie calor con el aire.")],carril:[ht("\xBFQu\xE9 dimensiones del carril afectan directamente al agarre del clip?",["La longitud total y su color","El ancho entre alas y el espesor de su borde","Solo la distancia entre taladros del carril"],1,"Los dientes se colocan respecto a los bordes de las alas y necesitan espacio para enganchar."),ht("\xBFQu\xE9 dos pruebas distinguir\xEDas en el banco?",["Extracci\xF3n perpendicular y deslizamiento longitudinal","Dos fotograf\xEDas desde el mismo lado","Dos medidas del largo de la impresora"],0,"Un clip puede retenerse al tirar hacia fuera y al mismo tiempo deslizarse a lo largo del carril.")]};var dy={format:"cotas3d-reto-1",title:"Aloja un Arduino Nano",task:"Prepara una carcasa para la ficha del Arduino Nano. Utiliza el cierre por labio y ajusta la pared y el juego lateral. Justifica c\xF3mo sujetar\xEDas la placa y c\xF3mo comprobar\xEDas el acceso al USB.",template:"carcasa",component:"nano",rules:[{metric:"wall",op:">=",target:1.6,variation:.2},{metric:"gap",op:"=",target:.5,variation:0},{metric:"mass",op:"<",target:20,variation:0}]};function np(n){let e=2166136261;for(let t of String(n).normalize("NFC").trim())e=Math.imul(e^t.codePointAt(0),16777619);return e>>>0}function Na(n){let e=Rn.find(t=>t.id===n);return Object.fromEntries([...(e?.params||[]).filter(t=>typeof t.value=="number").map(t=>[t.id,t.label]),["mass","Masa estimada (g)"],...n==="viga"?[["safety","Coeficiente de seguridad en flexi\xF3n"]]:[]])}function nl(n){let e=Rn.find(t=>t.id===n?.template);if(n?.format!=="cotas3d-reto-1"||!e||typeof n.title!="string"||!n.title.trim()||n.title.length>100||typeof n.task!="string"||!n.task.trim()||n.task.length>1500)throw Error("Revisa el formato del reto, la plantilla, el t\xEDtulo y el enunciado.");if(n.component&&!(e.id==="carcasa"&&n.component==="nano"))throw Error("Componente de reto desconocido.");if(!Array.isArray(n.rules)||!n.rules.length||n.rules.length>12)throw Error("Define de uno a doce criterios.");for(let t of n.rules)if(!t||!Object.hasOwn(Na(e.id),t.metric)||![">=","<=",">","<","="].includes(t.op)||![t.target,t.variation].every(i=>Number.isFinite(i)&&Math.abs(i)<=1e6)||t.variation<0)throw Error("Criterio num\xE9rico no v\xE1lido.");return n}function fy(n,e){return n.rules.map((t,i)=>({...t,value:t.target+(np(e+"|"+n.title+"|"+i)%3-1)*t.variation}))}function py(n,e,t){if(!Number.isFinite(n))return!1;let i=n-t,s=1e-8;return{"=":Math.abs(i)<=s,">=":i>=-s,"<=":i<=s,">":i>s,"<":i<-s}[e]===!0}var Zt=(n,e=3)=>Number(n.toFixed(e)).toLocaleString("es-ES",{maximumFractionDigits:e,useGrouping:!1}),ps=(n,e,t,i,s)=>({label:n,value:e,tol:t,why:i,unit:s}),Oa=(n,e,t,i)=>({label:n,options:e,correct:t,why:i});function my(n,{s:e,a:t,f:i,t:s,code:r}){let a=np(r+"|"+e.id);if(n==="quiz"&&!tp[e.id])return{need:"placa",message:"La pieza nueva no tiene autoevaluaci\xF3n. Practica con la placa perforada."};if(n==="quiz")return{prompt:"Autoevaluaci\xF3n de "+s.name+".",items:tp[e.id].map(u=>Oa(u.q,u.options,[u.answer],u.why))};if(n==="plano"){if(e.id!=="placa")return{need:"placa",message:"Este ejercicio utiliza la placa perforada. Abre la probeta para estudiar sus caras y el asiento del agujero."};let u=e.values,d=u.sink>u.bore;return{prompt:"Inspecciona la pieza en 3D. Para este ejercicio representa la matriz mirando perpendicularmente a la cara perforada y muestra el interior del taladro sin l\xEDneas ocultas. Datos: "+u.cols+" columnas, paso "+Zt(u.pitch)+" mm, di\xE1metros "+Zt(u.bore)+" y "+Zt(u.sink)+" mm, asiento a 90\xB0 y medio paso hasta cada borde.",items:[Oa("\xBFQu\xE9 dos representaciones cumplen ambas condiciones?",["Planta y corte axial por una fila","Solo isom\xE9trica","Dos perfiles exteriores"],[0],"La planta sit\xFAa los centros. Un corte por sus ejes muestra el perfil interior."),Oa("\xBFQu\xE9 grupo de cotas define la repetici\xF3n de agujeros?",["Escala del papel y material","N\xFAmero de filas y columnas, pasos y posici\xF3n del primer centro","Solo di\xE1metro exterior del asiento"],[1],"Un di\xE1metro fija el tama\xF1o. Los pasos y la referencia a los bordes sit\xFAan los centros."),ps("Largo X de la placa",u.cols*u.pitch,.01,u.cols+" columnas \xD7 "+Zt(u.pitch)+" mm de paso, con medio paso en cada borde.","mm"),ps(d?"Profundidad del avellanado a 90\xB0":"Profundidad de avellanado",(u.sink-u.bore)/2,.01,"A 90\xB0, profundidad = (\xD8 superior \u2212 \xD8 pasante)/2 = ("+Zt(u.sink)+" \u2212 "+Zt(u.bore)+")/2.","mm")]}}if(n==="calidad"){if(!i)return{message:"Espera a que est\xE9 lista la cota de inspecci\xF3n."};let u=Number(i.n.toFixed(3)),d=[-.12,-.08,-.04,.04,.08,.12][a%6],f=Number((u+d).toFixed(3));if(f<=0)return{message:"Elige una cota mayor en Ingenier\xEDa \u2192 Calidad."};let p=Math.max(0,u-.08),m=u+.08,x=Bl(u,f,p,m,null);return{prompt:"Cota \xAB"+i.label+"\xBB. Nominal "+Zt(u)+" mm. Lectura simulada "+Zt(f)+" mm. Intervalo del ejercicio ["+Zt(p)+", "+Zt(m)+"] mm, l\xEDmites incluidos. Decide por lectura directa.",items:[ps("Desviaci\xF3n con signo",x.delta,.001,"\u0394 = lectura \u2212 nominal.","mm"),ps("Error relativo con signo",x.relative,.01,"100 \xD7 \u0394 / nominal.","%"),Oa("Decisi\xF3n",["Dentro de l\xEDmites","Fuera de l\xEDmites"],[x.decision.startsWith("Dentro")?0:1],"Compara la lectura con ambos extremos. La aceptaci\xF3n con incertidumbre requiere otra regla."),Oa("\xBFC\xF3mo decidir una compensaci\xF3n con esta primera lectura?",["Aplicar el error a todas las cotas como escala","Repetir la medida y contrastar el sesgo en otra pieza del mismo perfil","Cambiar el di\xE1metro de boquilla en el plano"],[1],"Comprueba repetibilidad, eje y tipo de cota antes de ensayar una compensaci\xF3n. Val\xEDdala con una segunda impresi\xF3n.")]}}if(!t)return{message:"Esperando una geometr\xEDa y ajustes de c\xE1lculo v\xE1lidos. Revisa los valores en Ingenier\xEDa \u2192 C\xE1lculos."};if(n==="ra")return{prompt:"Observa el dise\xF1o a escala 1:1. Estima la altura vertical total desde la placa hasta el punto m\xE1s alto. Puedes usar el visor 3D si tu dispositivo carece de RA.",items:[ps("Altura estimada",t.size[2],Math.max(1,t.size[2]*.1),"Se compara con la extensi\xF3n Z del modelo colocado en la placa.","mm")],estimate:!0};if(n==="fabricaci\xF3n"){let u=["X","Y","Z"],d=u.map(p=>t.risk[p]),f=Math.min(...d);return{prompt:"Inspecciona las tres orientaciones: c\xE1mbialas en Dise\xF1o, \xABPara imprimir\xBB, y recorre las capas en Fabricaci\xF3n. Predice cu\xE1l minimiza la suma de proyecciones de caras descendentes en riesgo. Se admite empate. Explica d\xF3nde pondr\xEDas soporte y qu\xE9 revisar\xEDas en Bambu Studio.",justify:!0,items:[Oa("Eje vertical que elegir\xEDas",u,u.map((p,m)=>m).filter(p=>d[p]<=f+.01),"\xC1reas proyectadas: "+u.map((p,m)=>p+" = "+Zt(d[m],2)+" mm\xB2").join(" \xB7 ")+". Se aceptan diferencias de hasta 0,01 mm\xB2. El laminador determina el soporte real.")]}}let o=t.beam;if(!o)return{message:"Revisa el caso de carga en Ingenier\xEDa \u2192 C\xE1lculos y vuelve a comprobar."};let l=o.mode==="cant",c=l?"F\xB7a":"F\xB7a\xB7(L\u2212a)/L";return{prompt:"Modelo de viga rectangular "+(l?"en voladizo":"biapoyada")+". L = "+o.L+" mm, a = "+o.a+" mm, F = "+o.F+" N, secci\xF3n b \xD7 h = "+o.b+" \xD7 "+o.h+" mm. Material "+o.material+" ("+o.axis+"), E = "+o.E+" MPa, R = "+o.R+" MPa. "+(o.infill===100?"Secci\xF3n maciza.":"Solo trabajan las pieles: espesor lateral "+Zt(o.t)+" mm y por cara superior/inferior "+Zt(o.skin)+" mm.")+" Usa las dimensiones y carga indicadas, tambi\xE9n cuando el dise\xF1o abierto sea otro tipo de pieza.",items:[ps("Momento m\xE1ximo",o.M,.05,"M = "+c+".","N\xB7mm"),ps("Tensi\xF3n m\xE1xima",o.stress,.01,"I = (bh\xB3 \u2212 b interior\xB7h interior\xB3)/12 para pieles, o bh\xB3/12 maciza. I = "+Zt(o.I)+" mm\u2074. \u03C3 = Mh/(2I).","MPa"),ps("Flecha bajo la carga",o.deflection,.001,l?"\u03B4 = Fa\xB3/(3EI).":"\u03B4 = Fa\xB2(L\u2212a)\xB2/(3EIL).","mm"),ps("Coeficiente de seguridad",o.n,.01,"n = R/\u03C3. El resultado depende del modelo y la direcci\xF3n de impresi\xF3n.","")]}}function gy(n,e,t){n.innerHTML='<summary>Editor de retos del profesor</summary><div class="pinputs"><label>T\xEDtulo<input id="reto-title" maxlength="100"></label><label>Plantilla<select id="reto-template"></select></label><label>Enunciado<textarea id="reto-task" maxlength="1500"></textarea></label><label id="nanoLabel"><input type="checkbox" id="reto-nano"> Requerir Arduino Nano y cierre por labio</label></div><div id="reto-rules"></div><div class="actions"><button id="reto-add">A\xF1adir criterio</button><button id="reto-use">Aplicar al aula</button><button id="reto-export">Exportar reto JSON</button><label class="button">Importar reto JSON<input type="file" id="reto-import" accept=".json" hidden></label></div><p id="reto-message" role="status"></p>';let i=u=>document.getElementById(u),s=i("reto-template"),r=i("reto-rules"),a=i("reto-message");for(let u of Rn)s.add(new Option(u.name,u.id));function o(u){if(r.children.length>=12){a.textContent="M\xE1ximo doce criterios.";return}let d=document.createElement("fieldset");d.className="pinputs",d.innerHTML='<legend>Criterio</legend><label>Magnitud<select></select></label><label>Operador<select></select></label><label>Objetivo<input type="number" step="any" value="1"></label><label>Variaci\xF3n \xB1 por c\xF3digo<input type="number" min="0" step="any" value="0"></label><button>Quitar criterio</button>';let[f,p]=d.querySelectorAll("select"),[m,x]=d.querySelectorAll("input");for(let[h,g]of Object.entries(Na(s.value)))f.add(new Option(g,h));for(let h of[">=","<=","=","<",">"])p.add(new Option(h,h));u&&(f.value=u.metric,p.value=u.op,m.value=u.target,x.value=u.variation),d.querySelector("button").onclick=()=>d.remove(),r.append(d)}function l(u){s.value=u.template,i("reto-title").value=u.title,i("reto-task").value=u.task,i("reto-nano").checked=u.component==="nano",i("nanoLabel").hidden=s.value!=="carcasa",r.replaceChildren(),u.rules.forEach(o)}function c(){let u=Array.from(r.children,d=>{let[f,p]=d.querySelectorAll("select"),[m,x]=d.querySelectorAll("input");return{metric:f.value,op:p.value,target:m.valueAsNumber,variation:x.valueAsNumber}});return nl({format:"cotas3d-reto-1",title:i("reto-title").value.trim(),task:i("reto-task").value.trim(),template:s.value,component:s.value==="carcasa"&&i("reto-nano").checked?"nano":"",rules:u})}s.onchange=()=>{r.replaceChildren(),o(),i("nanoLabel").hidden=s.value!=="carcasa"},i("reto-add").onclick=()=>o(),i("reto-use").onclick=()=>{try{t(c()),a.textContent="Reto aplicado."}catch(u){a.textContent=u.message}},i("reto-export").onclick=()=>{try{Ni(new Blob([JSON.stringify(c(),null,2)],{type:"application/json"}),"reto-docente.json"),a.textContent="Reto exportado."}catch(u){a.textContent=u.message}},i("reto-import").onchange=async u=>{try{let d=u.target.files[0];if(!d)return;if(d.size>32e3)throw Error("El l\xEDmite del reto es 32 kB.");let f=nl(JSON.parse(await d.text()));l(f),t(f),a.textContent="Reto importado y aplicado."}catch(d){a.textContent=d.message}u.target.value=""},l(e)}function ip(n,e,t=0){let i=[],s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0],a=t*Math.PI/180,o=Math.cos(a),l=Math.sin(a);for(let d of n){let f=[];for(let p=0;p<d.vertices.length;p+=3){let[m,x,h]=d.vertices.slice(p,p+3),g=e==="X"?[-h,x,m]:e==="Y"?[m,-h,x]:[m,x,h],_=[g[0]*o-g[1]*l,g[0]*l+g[1]*o,g[2]];f.push(_),_.forEach((M,v)=>{s[v]=Math.min(s[v],M),r[v]=Math.max(r[v],M)})}for(let p=0;p<d.triangles.length;p+=3){let m=d.triangles.slice(p,p+3).map(w=>f[w]),[x,h,g]=m,_=h.map((w,y)=>w-x[y]),M=g.map((w,y)=>w-x[y]),v=[_[1]*M[2]-_[2]*M[1],_[2]*M[0]-_[0]*M[2],_[0]*M[1]-_[1]*M[0]],b=Math.hypot(...v);b>1e-10&&i.push({p:m,area:b/2,nz:v[2]/b,mid:(x[2]+h[2]+g[2])/3})}}let c=0,u=0;for(let d of i)c+=d.area,d.over=d.mid>s[2]+.001&&d.nz<-Math.SQRT1_2-1e-6,d.over&&(u+=d.area*-d.nz);return{faces:i,area:c,risk:u,low:s,size:r.map((d,f)=>d-s[f])}}function xy(n,e,t,i,s,r,a,o,l){let c=Math.min(n,e*t*i),u=c+(n-c)*s/100;return{mass:u*r/1e3,metres:u/(Math.PI*(1.75/2)**2)/1e3,minutes:(u/a+o*l)/60}}function yy(n,e,t,i=!1,s=[]){let r=n.getContext("2d"),a=n.width,o=n.height;r.fillStyle="#102c32",r.fillRect(0,0,a,o);let l=Math.min((a-40)/Math.max(.1,e.size[0]),(o-40)/Math.max(.1,e.size[1])),c=u=>[(u[0]-e.low[0]-e.size[0]/2)*l+a/2,o/2-(u[1]-e.low[1]-e.size[1]/2)*l];for(let u of e.faces){let d=[];for(let f=0;f<3;f++){let p=u.p[f],m=u.p[(f+1)%3];if(p[2]>t==m[2]>t)continue;let x=(t-p[2])/(m[2]-p[2]);d.push(c(p.map((h,g)=>h+x*(m[g]-h))))}d.length===2&&(r.strokeStyle=u.over?"#ffc66a":i?"#ff8993":"#77ddc7",r.lineWidth=3,r.beginPath(),r.moveTo(...d[0]),r.lineTo(...d[1]),r.stroke())}for(let[u,d]of s)r.strokeStyle="#e485ff",r.lineWidth=2,r.beginPath(),r.moveTo(...c(u)),r.lineTo(...c(d)),r.stroke()}function _y(n,e,t){if(t<n.low[2])return[];function i(o){let l=[];for(let c of n.faces){let u=[];for(let d=0;d<3;d++){let f=c.p[d],p=c.p[(d+1)%3];if(f[2]>o==p[2]>o)continue;let m=(o-f[2])/(p[2]-f[2]);u.push([f[0]+m*(p[0]-f[0]),f[1]+m*(p[1]-f[1])])}u.length===2&&l.push(u)}return l}let s=i(e),r=i(t),a=[];for(let o=0;o<2;o++){let l=1-o,c=(d,f)=>d.filter(([p,m])=>p[l]>f!=m[l]>f).map(([p,m])=>p[o]+(m[o]-p[o])*(f-p[l])/(m[l]-p[l])).sort((p,m)=>p-m),u=Math.max(.3,n.size[l]/80);for(let d=n.low[l]+u/2;d<n.low[l]+n.size[l];d+=u){let f=c(s,d),p=c(r,d);for(let m=1;m+1<p.length;m+=2){let x=p[m],h=p[m+1];if(!(h-x<=20)){for(let g=0;g+1<f.length;g+=2)if(f[g]<x&&f[g+1]>h){a.push(o===0?[[x,d],[h,d]]:[[d,x],[d,h]]);break}}}}}return a}var Cr={PLA:{name:"Bambu PLA Basic",rho:1.24,XY:[2750,76],Z:[2370,59]},PETG:{name:"Bambu PETG HF",rho:1.28,XY:[2050,64],Z:[1810,48]},ABS:{name:"Bambu ABS",rho:1.05,XY:[1880,62],Z:[1590,39]}};function vy({L:n,a:e,b:t,h:i,F:s,t:r,skin:a,infill:o,axis:l,material:c,support:u}){if(![n,e,t,i,s,r,a,o].every(Number.isFinite)||Math.min(n,e,t,i,s,r,a)<=0||e>n||u==="simple"&&e===n||o<0||o>100)throw Error("Revisa las dimensiones y sit\xFAa la fuerza dentro del tramo cargado.");let[d,f]=Cr[c][l],p=t*i**3/12,m=Math.max(0,t-2*r)*Math.max(0,i-2*a)**3/12,x=o===100?p:p-m,h=u==="simple"?s*e*(n-e)/n:s*e,g=u==="simple"?s*e*e*(n-e)**2/(3*d*x*n):s*e**3/(3*d*x),_=h*i/(2*x);return{I:x,M:h,stress:_,deflection:g,n:f/_,E:d,R:f}}var Ue=n=>document.getElementById(n),Jt=(n,e=2)=>n.toLocaleString("es-ES",{maximumFractionDigits:e}),yi=(n,e,t,i,s,r)=>"<label>"+e+' <input id="'+n+'" type="number" value="'+t+'" min="'+i+'" max="'+s+'" step="'+r+'"></label>',Tn=n=>Ue(n).valueAsNumber,sp=(n,e,t)=>"<label>"+e+' <select id="'+n+'">'+t.map(([i,s])=>'<option value="'+i+'">'+s+"</option>").join("")+"</select></label>",My=Ue("fabricaci\xF3n"),op=Ue("c\xE1lculos");My.insertAdjacentHTML("beforeend",'<article class="p2"><h2>Secci\xF3n por capas</h2><p id="layerPlate"></p><canvas id="layerView" width="700" height="320"></canvas><div class="actions"><button id="play">Reproducir</button><label>Capa <input id="layerNo" type="range" min="1" value="1"></label><output id="layerText"></output></div><small>Contorno a media capa. Verde: secci\xF3n. \xC1mbar: cara descendente con inclinaci\xF3n superior a 45\xB0 respecto a la vertical. Violeta: candidato a puente superior a 20 mm entre apoyos. Rosa: pared nominal fina del casquillo o distanciador.</small></article><article class="p2"><h2>Comparar los tres ejes</h2><div id="comparison"></div><h2>Avisos y ajustes de laminado</h2><ul id="warnings"></ul></article>');op.querySelector("article").innerHTML='<h2>Consumo estimado</h2><div class="pinputs">'+yi("fill","Relleno (%)",20,0,100,1)+yi("loops","Per\xEDmetros",3,1,15,1)+yi("density","Densidad (g/cm\xB3)",1.24,.1,5,.01)+yi("flow","Caudal medio (mm\xB3/s)",6,.1,60,.1)+yi("delay","Tiempo auxiliar (s/capa)",2,0,120,.1)+'</div><p id="usage"></p><small>Confirma material, soportes y tiempo con la previsualizaci\xF3n de Bambu Studio.</small>';op.insertAdjacentHTML("beforeend",'<article class="p2"><h2>\xBFAguanta?</h2><p>Modela el brazo recto de un soporte como una viga rectangular. Introduce las cotas de su secci\xF3n cr\xEDtica y la distancia hasta la carga. Ganchos curvos, abrazaderas, tornillos y concentraciones de tensi\xF3n requieren otro modelo.</p><div class="pinputs">'+sp("support","Apoyo",[["cant","Voladizo"],["simple","Biapoyada"]])+sp("mat","Filamento de referencia",Object.entries(Cr).map(([n,e])=>[n,e.name]))+sp("axis","Eje longitudinal de la viga",[["XY","Paralelo a las capas (XY)"],["Z","Perpendicular a las capas (Z)"]])+yi("L","Longitud libre o luz L (mm)",100,1,1e3,.1)+yi("a","Posici\xF3n de la carga a (mm)",50,.1,1e3,.1)+yi("b","Ancho b (mm)",20,.1,500,.1)+yi("h","Canto h (mm)",8,.1,500,.1)+yi("F","Fuerza F (N)",10,.01,1e4,.01)+yi("skins","Capas en cada cara superior e inferior",4,1,100,1)+yi("target","Coeficiente objetivo del ejercicio",2,1,20,.1)+'</div><p id="verdict" role="status"></p><canvas id="momentPlot" width="740" height="100" style="width:100%;max-width:740px" aria-label="Momento flector a lo largo de la viga"></canvas><details><summary>Informe de c\xE1lculo paso a paso</summary><pre id="steps"></pre><button id="printBeam">Imprimir informe / Guardar PDF</button></details><p><a href="./metodo.html">M\xE9todo, l\xEDmites y referencias t\xE9cnicas</a></p></article>');var Sy=["fill","loops","density","flow","delay","skins","L","a","b","h","F","target","support","mat","axis"],Ua=null,lp=()=>Ua,Ay=()=>{};function KE(){Ut&&(Ut.analysis={...Ut.analysis?.up?{up:Ut.analysis.up}:{},...Object.fromEntries(Sy.map(n=>[n,Ue(n).value])),designMaterial:Ut.material},Ay())}var Ut,Oi,Fa,rp,Xu,ap=!1,by;function qu(){clearInterval(Xu),Xu=null,Ue("play").textContent="Reproducir"}var Ey=()=>Fa?.modelo||Oi.Z,QE=()=>(Fa?.altos||[Oi.Z.size[2]]).reduce((n,e)=>n+Math.max(1,Math.ceil((e-1e-7)/Ut.layer)),0);function cp(){if(!Oi)return;let n=Ey(),e=+Ue("layerNo").value,t=Ut.layer,i=(Math.min(e*t,n.size[2])+(e-1)*t)/2,s=_y(n,n.low[2]+i,n.low[2]+(e-1.5)*t);yy(Ue("layerView"),n,n.low[2]+i,ap,s),Ue("layerText").textContent=e+" / "+Ue("layerNo").max+" \xB7 Z "+Jt(i)+" mm"+(s.length?" \xB7 Puente largo: revisa la direcci\xF3n de extrusi\xF3n y los soportes.":"")}function up(){if(Ua=null,Ue("momentPlot").getContext("2d").clearRect(0,0,740,100),!Oi)return;let n=Ey(),e=c=>Math.max(1,Math.ceil((c.size[2]-1e-7)/Ut.layer));Ue("layerNo").max=e(n);let t=((Ut.values.outer??Ut.values.flat)-Ut.values.bore)/2;ap=Number.isFinite(t)&&t<2*Ut.nozzle,cp();let s=["fill","loops","density","flow","delay","skins","L","a","b","h","F","target"].find(c=>!Ue(c).validity.valid||!Number.isFinite(Tn(c)));if(s){Ue("usage").textContent=Ue("verdict").textContent="Revisa el valor de "+Ue(s).parentElement.textContent.trim(),Ue("steps").textContent=Ue("comparison").textContent=Ue("warnings").textContent="";return}let r=(c,u)=>xy(rp,c.area,Ut.nozzle,Tn("loops"),Tn("fill"),Tn("density"),Tn("flow"),u,Tn("delay")),a=r(Oi.Z,QE());Ua={mass:a.mass,risk:Object.fromEntries(Object.entries(Oi).map(([c,u])=>[c,u.risk])),size:n.size},Ue("usage").textContent="Volumen CAD: "+Jt(rp/1e3)+" cm\xB3 \xB7 Material: \u2248 "+Jt(a.mass)+" g \xB7 Filamento \xD8 1,75: \u2248 "+Jt(a.metres)+" m \xB7 Tiempo base: \u2248 "+Jt(a.minutes,1)+" min.",Ue("comparison").innerHTML="<table><caption>Comparaci\xF3n para un esfuerzo longitudinal en X del modelo</caption><tr><th>Vertical</th><th>Proyecci\xF3n de caras en riesgo\xB9</th><th>Tiempo base</th><th>Flexi\xF3n de probeta\xB2</th></tr>"+Object.entries(Oi).map(([c,u])=>"<tr><td>"+c+"</td><td>"+Jt(u.risk)+" mm\xB2</td><td>"+Jt(r(u,e(u)).minutes,1)+" min</td><td>"+Cr[Ue("mat").value][c==="X"?"Z":"XY"][1]+" MPa</td></tr>").join("")+"</table><small>\xB9 Suma geom\xE9trica; puede contar proyecciones superpuestas. \xB2 Referencia del filamento seleccionado en C\xE1lculos. La tabla sirve para estudiar los tres ejes del modelo. La postura con la que se imprime est\xE1 en Dise\xF1o, \xABPara imprimir\xBB.</small>";let o=[];for(let{nombre:c,texto:u}of Fa?.cuerpos||[])u.estado!=="bien"&&o.push((u.estado==="mal"?"Error \xB7 ":"Advertencia \xB7 ")+c+". "+u.frases.join(" "));ap&&o.push("Advertencia \xB7 Pared de "+Jt(t)+" mm, inferior a dos di\xE1metros de boquilla. Aumenta el exterior o reduce el agujero."),Ut.values.depth&&Ut.values.depth<Ut.layer&&o.push("Advertencia \xB7 El detalle es menor que una capa. Aumenta su altura."),(Ut.tolerance<.05||Ut.tolerance>.5)&&o.push("Informaci\xF3n \xB7 Holgura fuera del intervalo de la galga. Mide una probeta espec\xEDfica."),o.push("Ajustes iniciales \xB7 "+Tn("loops")+" per\xEDmetros y "+Tn("fill")+" % de relleno. Valora brim cuando la base sea estrecha y soportes donde el laminador confirme zonas sin apoyo."),Ue("warnings").replaceChildren(...o.map(c=>{let u=document.createElement("li");u.textContent=c+" ";let d=document.createElement("a");return d.href="./docs/glosario.html#"+(c.toLowerCase().includes("pared")?"pared":c.includes("holgura")||c.includes("Holgura")?"holgura":/soportes|puente/.test(c)?"voladizo":"laminado"),d.textContent="Glosario",u.append(d),u}));let l=Object.fromEntries(["L","a","b","h","F"].map(c=>[c,Tn(c)]));try{let c=Tn("loops")*Ut.nozzle,u=Tn("skins")*Ut.layer,d=Ue("support").value;if(Ut.id==="viga"&&l.L>Ut.values.length)throw Error("La luz libre supera la longitud f\xEDsica de la probeta.");let f=vy({...l,t:c,skin:u,infill:Tn("fill"),axis:Ue("axis").value,material:Ue("mat").value,support:d});Ua.beam={...f,...l,mode:d,axis:Ue("axis").value,material:Ue("mat").value,infill:Tn("fill"),t:c,skin:u};let p=l.L/l.h<10||f.deflection/l.L>.05;Ua.beam.withinModel=!p,Ue("verdict").textContent=(p?"Revisar hip\xF3tesis de esbeltez o peque\xF1a flecha":f.n>=Tn("target")?"Cumple el margen del ejercicio en flexi\xF3n":"Margen insuficiente en flexi\xF3n")+" \xB7 n = "+Jt(f.n)+" \xB7 \u03C3 = "+Jt(f.stress)+" MPa \xB7 flecha bajo la carga = "+Jt(f.deflection,3)+" mm.";let m=Ue("momentPlot").getContext("2d");m.fillStyle="#122c32",m.fillRect(0,0,740,100);for(let x=0;x<700;x++){let h=l.L*x/699,g=d==="simple"?l.F*(l.L-l.a)*h/l.L-l.F*Math.max(0,h-l.a):l.F*Math.max(0,l.a-h),_=Math.max(0,Math.min(1,g/f.M));m.fillStyle="hsl("+(158-150*_)+" 74% 58%)",m.fillRect(20+x,63-32*_,1,3+32*_)}m.fillStyle="white",m.font="16px sans-serif",m.fillText("Momento flector \xB7 m\xE1ximo "+Jt(f.M)+" N\xB7mm",20,20),m.fillText("0 mm",20,91),m.fillText(Jt(l.L)+" mm",650,91),Ue("steps").textContent=["1. "+Cr[Ue("mat").value].name+" \xB7 direcci\xF3n "+Ue("axis").value+" \xB7 E de flexi\xF3n = "+f.E+" MPa \xB7 resistencia de probeta R = "+f.R+" MPa.","2. L = "+l.L+" mm; a = "+l.a+" mm; F = "+l.F+" N; secci\xF3n b \xD7 h = "+l.b+" \xD7 "+l.h+" mm.","3. I exterior = bh\xB3/12. "+(Tn("fill")===100?"Secci\xF3n maciza ideal.":"Solo trabajan las pieles continuas: se resta el rect\xE1ngulo interior. Pared lateral "+Jt(c)+" mm; piel superior/inferior "+Jt(u)+" mm.")+" I = "+Jt(f.I)+" mm\u2074.","4. M m\xE1ximo = "+(d==="simple"?"Fa(L\u2212a)/L":"Fa")+" = "+Jt(f.M)+" N\xB7mm.","5. \u03C3 m\xE1xima nominal = Mh/(2I) = "+Jt(f.stress)+" MPa.","6. Flecha en a = "+(d==="simple"?"Fa\xB2(L\u2212a)\xB2/(3EIL)":"Fa\xB3/(3EI)")+" = "+Jt(f.deflection,4)+" mm.","7. n = R/\u03C3 = "+Jt(f.n)+". Objetivo docente = "+Tn("target")+".",Ue("verdict").textContent,"Carga est\xE1tica, material el\xE1stico equivalente, secci\xF3n constante. El resultado excluye fatiga, fluencia, entallas y fallo de uniones."].join(`

`)}catch(c){Ue("verdict").textContent=c.message,Ue("steps").textContent=""}}Ue("printBeam").onclick=()=>{Ue("steps").textContent&&window.print()};Ue("layerNo").oninput=cp;Ue("play").onclick=()=>{if(Xu){qu();return}Oi&&(+Ue("layerNo").value>=+Ue("layerNo").max&&(Ue("layerNo").value=1),Ue("play").textContent="Pausar",Xu=setInterval(()=>{if(My.hidden||+Ue("layerNo").value>=+Ue("layerNo").max){qu();return}Ue("layerNo").value=+Ue("layerNo").value+1,cp()},90))};op.addEventListener("input",()=>{up(),KE()});function Ty(){Ua=null,Oi=null,Fa=null,qu();for(let e of["layerPlate","comparison","usage","steps","warnings","layerText","verdict"])Ue(e).textContent="";let n=Ue("layerView");n.getContext("2d").clearRect(0,0,n.width,n.height)}function wy(n,e,t,i){if(Ay=i,Fa=null,Ut=n,rp=t,Oi=Object.fromEntries(["Z","X","Y"].map(s=>[s,ip(e,s,n.rotation)])),by!==n.material){let s=n.material==="ABS/ASA"?"ABS":n.material;Cr[s]?(Ue("mat").value=s,Ue("density").value=Cr[s].rho):Ue("density").value="",Ue("density").parentElement.title="Confirma la densidad en la ficha de tu bobina.",by=n.material}if(n.id==="viga"&&(Ue("b").value=n.values.width,Ue("h").value=n.values.height,n.analysis||(Ue("L").value=n.values.length-10,Ue("a").value=Ue("L").value)),n.analysis&&typeof n.analysis=="object")for(let s of Sy){if(n.id==="viga"&&["b","h"].includes(s)||["density","mat"].includes(s)&&n.analysis.designMaterial!==n.material)continue;let r=n.analysis[s],a=Ue(s);typeof r!="string"||r.length>40||a.tagName==="SELECT"&&!Array.from(a.options).some(o=>o.value===r)||(a.value=r)}Ue("b").disabled=Ue("h").disabled=n.id==="viga",up()}function Cy(n,e,t,i){Oi&&(qu(),Ut=n,Fa={modelo:ip(i,"Z"),altos:e.placas.map(s=>Math.max(...s.map(r=>{let a=e.cuerpos[r.cuerpo];return a.medidas.find(o=>o.clave===a.clave).tam[2]}))),cuerpos:e.cuerpos},Ue("layerPlate").textContent=e.placas.length>1?"Placa "+(t+1)+" de "+e.placas.length+". C\xE1mbiala en Dise\xF1o, \xABPara imprimir\xBB.":"",Ue("layerNo").value=1,up())}var Lt=n=>document.getElementById(n),zn=(n,e)=>{let t=document.createElement(n);return e!==void 0&&(t.textContent=e),t},Ry={reto:"Reto de dise\xF1o",plano:"Vistas y cotas",resistencia:"Resistencia de materiales",calidad:"Control dimensional",fabricaci\u00F3n:"Orientaci\xF3n y soportes",ra:"Estimaci\xF3n en realidad aumentada",quiz:"Cuestionario de la plantilla"};function Iy({getState:n,isValid:e,navigate:t,start:i,openAR:s,key:r}){let a=Lt("ejercicios");a.innerHTML='<h1>Ejercicios</h1><article><div class="pinputs"><label>Actividad<select id="study-kind"></select></label><label>C\xF3digo de variante<input id="study-code" maxlength="60" value="Aula" autocomplete="off"></label></div><p id="study-model"></p><h2 id="study-title"></h2><p id="study-prompt"></p><div class="actions" id="study-tools"></div><form id="study-form"><div id="study-answers"></div><button class="primary" id="study-check">Comprobar</button></form><div id="study-feedback" role="status"></div><div class="actions"><button id="study-retry" hidden>Volver a intentar</button></div></article><article><details id="study-editor"></details><p><a href="./docs/fase7.html">Gu\xEDa docente y actividades de ejemplo</a> \xB7 <a href="./docs/glosario.html">Glosario CAD y fabricaci\xF3n</a></p><p>Retos de ejemplo: <a href="./ejemplos/reto-nano.json" download>Carcasa Nano (JSON)</a> \xB7 <a href="./ejemplos/reto-viga.json" download>Probeta de flexi\xF3n (JSON)</a></p></article>';let o=Lt("study-kind"),l=Lt("study-code"),c=Lt("study-tools"),u=Lt("study-answers"),d=Lt("study-feedback"),f="Inicio",p=dy,m=!1,x=[],h=[],g=!1,_=!1;try{p=nl(JSON.parse(localStorage.getItem(r+"-reto")))}catch{}for(let[L,O]of Object.entries(Ry))o.add(new Option(O,L));let M=(L,O,N)=>{let E=zn("button",O);return E.type="button",E.onclick=N,L.append(E),E},v=(L,O)=>M(c,L,O);function b(L){m=L,Lt("exerciseToggle").setAttribute("aria-checked",String(L)),document.body.classList.toggle("exercise-active",L),document.body.dataset.lesson=L?o.value:"",Lt("exercise-return").hidden=!L}function w(L){o.value=L,b(!0),t("Ejercicios")}let y=zn("button","Volver al ejercicio");y.id="exercise-return",y.hidden=!0,y.onclick=()=>w(o.value),Lt("subsections").after(y);let A={Inicio:"reto",Dise\u00F1o:"reto",Fabricaci\u00F3n:"fabricaci\xF3n",C\u00E1lculos:"resistencia",Plano:"plano",Calidad:"calidad",Descargas:"quiz",Acerca:"quiz"};Lt("exerciseToggle").onclick=()=>{m?(b(!1),f==="Ejercicios"&&t("Dise\xF1o")):w(A[f]||o.value)};function z(){b(!0),u.replaceChildren(),d.replaceChildren(),c.replaceChildren(),x=[],h=[],g=!1,_=!1,Lt("study-retry").hidden=!0,Lt("study-check").hidden=!0;let L=n(),O=Jn(L.id,L.values),N=o.value;if(Lt("study-model").textContent="Dise\xF1o abierto \xB7 "+O.name,Lt("study-title").textContent=N==="reto"?p.title:Ry[N],!e()){Lt("study-prompt").textContent="Esperando un s\xF3lido v\xE1lido. Si hay un error de geometr\xEDa, revisa las cotas en Taller.";return}if(N==="reto"){let E=Na(p.template);h=fy(p,l.value),Lt("study-prompt").textContent=p.task;let P=zn("ul");for(let R of h)P.append(zn("li",E[R.metric]+" "+R.op+" "+Zt(R.value)));p.component&&P.append(zn("li","Incluir la ficha Arduino Nano y utilizar cierre por labio.")),u.append(P);let D=Rn.find(R=>R.id===p.template);if(v("Preparar dise\xF1o inicial \xB7 "+D.name,()=>i(D,p.component)),L.id!==D.id){u.append(zn("p","Para comprobar este reto abre la plantilla "+D.name+"."));return}v("Editar mi dise\xF1o",()=>t("Dise\xF1o")),g=!0}else{let E=my(N,{s:L,t:O,a:lp(),f:ry(),code:l.value});if(Lt("study-prompt").textContent=E.prompt||E.message,E.need&&v("Abrir placa de pr\xE1ctica",()=>i(Rn.find(P=>P.id===E.need))),!E.items){E.need||v("Revisar ajustes",()=>t(N==="calidad"?"Calidad":"C\xE1lculos"));return}N==="ra"&&v("Ver en realidad aumentada",s),["plano","ra","fabricaci\xF3n"].includes(N)&&v("Inspeccionar en 3D",()=>t("Dise\xF1o")),N==="fabricaci\xF3n"&&v("Examinar las capas",()=>t("Fabricaci\xF3n")),N==="resistencia"&&v("Ajustar el caso de carga",()=>t("C\xE1lculos")),N==="calidad"&&v("Elegir cota cr\xEDtica",()=>t("Calidad")),x=E.items,g=E.justify;for(let[P,D]of x.entries()){let R=zn("label",D.label+(D.unit?" ("+D.unit+")":"")),W=zn(D.options?"select":"input");D.options?(W.add(new Option("Elige una respuesta","")),D.options.forEach((U,X)=>W.add(new Option(U,X)))):(W.type="text",W.inputMode="decimal",R.append(zn("small",E.estimate?"Margen: 10 % o 1 mm, el mayor.":"Margen de correcci\xF3n: \xB1"+Zt(D.tol)+" "+D.unit))),W.required=!0,W.id="respuesta-"+P,R.append(W),u.append(R)}}if(g){let E=zn("label","Justificaci\xF3n del montaje o del laminado (revisi\xF3n docente)"),P=zn("textarea");P.id="study-reason",P.required=!0,P.maxLength=1500,E.append(P),u.append(E)}_=!0,Lt("study-check").hidden=!1}function C(L){if(L.preventDefault(),!_||!e())return;let O=[],N=0,E=n();if(o.value==="reto"){let R=lp(),W=E.values,U=Na(E.id),X=h.map(k=>{let J=k.metric==="mass"?R?.mass:k.metric==="safety"?R?.beam?.withinModel?R.beam.n:void 0:W[k.metric];return[py(J,k.op,k.value),U[k.metric]+": "+(Number.isFinite(J)?Zt(J):"sin c\xE1lculo v\xE1lido")+" (objetivo "+k.op+" "+Zt(k.value)+")."]});if(p.component){X.push([W.closure==="Labio","Cierre por labio."]);let k=nr.find(J=>J.id===p.component);X.push([E.placements?.some(J=>J.component.id===k.id&&["w","d","h"].every(ce=>J.component[ce]===k[ce])),"Ficha y envolvente de "+k.name+"."])}for(let[k,J]of X)k&&N++,O.push((k?"Cumple. ":"Revisa. ")+J)}else for(let[R,W]of x.entries()){let U=Lt("respuesta-"+R),X=U.value.trim(),k=Number(X.replace(",","."));if(!W.options&&(!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(X)||!Number.isFinite(k))){U.focus(),d.textContent="Introduce un n\xFAmero v\xE1lido en \xAB"+W.label+"\xBB.";return}let J=W.options?W.correct.includes(k):Math.abs(k-W.value)<=W.tol+1e-9;J&&N++,O.push((J?"Correcto. ":"Revisa. ")+W.label+" \u2192 "+(W.options?W.correct.map(ce=>W.options[ce]).join(" / "):Zt(W.value,5)+" "+W.unit)+". "+W.why)}d.replaceChildren(zn("h3",N+" de "+O.length+" criterios cumplidos"));let P=zn("ul");O.forEach(R=>P.append(zn("li",R))),d.append(P),g&&d.append(zn("p","Para la revisi\xF3n docente: "+Lt("study-reason").value));let D={plano:"Plano",resistencia:"C\xE1lculos",fabricaci\u00F3n:"Fabricaci\xF3n",calidad:"Calidad",ra:"Dise\xF1o",reto:"C\xE1lculos"}[o.value];D&&M(d,"Consultar resultados en "+D,()=>{b(!1),t(D)}),Lt("study-check").hidden=!0,Lt("study-retry").hidden=!1,u.querySelectorAll("input,select,textarea").forEach(R=>R.disabled=!0)}return Lt("study-form").onsubmit=C,o.onchange=z,l.oninput=z,Lt("study-retry").onclick=z,gy(Lt("study-editor"),p,L=>{p=L;try{localStorage.setItem(r+"-reto",JSON.stringify(L))}catch{}w("reto")}),{opened(L){f=L,L==="Ejercicios"&&z()},changed(){a.hidden||z()},get active(){return m}}}var vt=n=>document.getElementById(n),Dy="Cotas3D-componentes-v1";function Py(){try{return JSON.parse(localStorage.getItem(Dy)||"[]").filter(n=>{try{return Wa(n),!0}catch{return!1}})}catch{return[]}}function Ly(n,e,t){let i=document.createElement("details");i.open=!0,i.id="componentPanel",vt("fields").closest("details").before(i),i.innerHTML='<summary>Biblioteca y montaje</summary><p>Medidas orientativas; comprueba con el calibre tu modelo concreto.</p><label>Ficha <select id="catalogue"></select></label> <button id="addBoard">A\xF1adir a la caja</button><label>Componente colocado <select id="placed"></select></label><div class="pinputs" id="compFields"></div><div class="actions"><label><input type="checkbox" id="c-window"> Abrir la pared frente al conector</label><button id="applyBoard">Aplicar cambios</button><button id="removeBoard">Retirar</button><button id="newBoard">Nueva ficha</button><button id="saveBoard">Guardar como ficha propia</button><button id="exportBoard">Exportar ficha JSON</button><label class="button">Importar ficha JSON<input type="file" id="importBoard" accept=".json" hidden></label></div><p id="compMessage" role="status"></p>';let s=[["name","Modelo o variante"],["source","Fuente o medici\xF3n"],["w","Largo X (mm)"],["d","Ancho Y (mm)"],["h","Altura total (mm)"],["holes","Centros PCB (x,y; x,y) en mm"],["port","Ancho del conector (0 si no hay)"],["portH","Alto del conector"],["portY","Centro Y del conector"],["portZ","Altura de su base sobre el PCB"],["keep","Espacio para cable (mm)"],["x","Posici\xF3n X"],["y","Posici\xF3n Y"],["turn","Giro (0, 90, 180, 270\xB0)"]];for(let[x,h]of s){let g=document.createElement("label");g.textContent=h;let _=document.createElement("input");_.id="c-"+x,["name","source","holes"].includes(x)||(_.type="number",_.step="any");let M=document.createElement("small");M.className="field-error",M.id="error-c-"+x,_.setAttribute("aria-describedby",M.id),g.append(_,M),vt("compFields").append(g)}let r=0,a=[];function o(){a=[...nr,...Py()],vt("catalogue").replaceChildren(...a.map((x,h)=>new Option(x.name,h)))}function l(){t(!1),u();let x=n().placements?.[r]||ys();vt("c-window").checked=x.component.window!==!1;for(let[h]of s)vt("c-"+h).value=h==="holes"?x.component.holes.map(g=>g.join(",")).join("; "):x[h]??x.component[h]}function c(){let x={id:"medido",window:vt("c-window").checked},h={component:x};for(let[g]of s){let _=vt("c-"+g);["x","y","turn"].includes(g)?h[g]=_.valueAsNumber:g==="holes"?x.holes=_.value.trim()?_.value.split(";").map(M=>M.trim().split(",").map(v=>v.trim()?Number(v):NaN)):[]:x[g]=_.type==="number"?_.valueAsNumber:_.value.trim()}return Wa(x),ci([h],8,2),h}function u(){for(let[x]of s)vt("c-"+x).removeAttribute("aria-invalid"),vt("error-c-"+x).textContent=""}let d;vt("compFields").addEventListener("input",x=>{d=x.target.id.slice(2),t(!0)}),vt("c-window").onchange=()=>t(!0);function f(x,h){vt(x).onclick=()=>{u();try{h(),vt("compMessage").textContent="Cambios registrados."}catch(g){vt("compMessage").textContent=g.message;let _=g.campos?.includes(d)?d:g.campos?.[0];vt("error-c-"+_)&&(vt("error-c-"+_).textContent=g.message,vt("c-"+_).setAttribute("aria-invalid","true"),vt("c-"+_).focus())}}}function p(x){let h=n();ci(x,h.values.margin,h.values.wall),e({...h,placements:x})}f("applyBoard",()=>{let x=[...n().placements];x[r]=c(),p(x)}),f("addBoard",()=>{let x=n().placements,h=a[+vt("catalogue").value],g=Math.max(0,...x.map(_=>_.x+(_.turn%180?_.component.d:_.component.w)))+5;r=x.length,p([...x,{component:structuredClone(h),x:g,y:0,turn:0}])}),f("removeBoard",()=>{let x=n().placements.filter((h,g)=>g!==r);if(!x.length)throw Error("A\xF1ade otra ficha antes de retirar la \xFAltima.");r=0,p(x)});function m(x){Wa(x);let h=Py().filter(g=>g.name!==x.name);h.push(x),localStorage.setItem(Dy,JSON.stringify(h)),o(),vt("catalogue").value=a.length-1}return vt("newBoard").onclick=()=>{t(!0);let x={name:"",source:"Medici\xF3n con calibre",w:30,d:20,h:8,holes:"",port:0,portH:0,portY:10,portZ:0,keep:0,x:0,y:0,turn:0};for(let[h,g]of Object.entries(x))vt("c-"+h).value=g;vt("c-window").checked=!1,vt("c-name").focus(),vt("compMessage").textContent="Completa la ficha, gu\xE1rdala y pulsa A\xF1adir a la caja."},f("saveBoard",()=>m(c().component)),f("exportBoard",()=>Ni(new Blob([JSON.stringify(c().component,null,2)],{type:"application/json"}),"componente.json")),vt("importBoard").onchange=async x=>{try{let h=x.target.files[0];if(!h)return;if(h.size>5e4)throw Error("Ficha demasiado grande.");m(JSON.parse(await h.text())),vt("compMessage").textContent="Ficha importada. Pulsa A\xF1adir a la caja."}catch(h){vt("compMessage").textContent=h.message}x.target.value=""},vt("placed").onchange=()=>{r=+vt("placed").value,l()},o(),()=>{let x=n();i.hidden=x.id!=="carcasa",!i.hidden&&(r=Math.min(r,x.placements.length-1),vt("placed").replaceChildren(...x.placements.map((h,g)=>new Option(g+1+". "+h.component.name,g))),vt("placed").value=r,l())}}function Ny(n){let e=n.values,t=ci(n.placements,e.margin,e.wall),i=Yp(t);for(let s of t.parts){if(s.holes.length||i.push(s.component.name+": ficha sin agujeros de montaje; define una sujeci\xF3n compatible."),s.component.port&&s.component.window!==!1){let r={0:s.x,90:s.y,180:t.W-s.x-s.w,270:t.D-s.y-s.d}[s.turn];i.push(s.component.name+": distancia del conector al exterior "+r.toFixed(1)+" mm. Comprueba alcance del enchufe y acceso a la ventana.")}if(s.component.port&&s.component.window===!1){let[r,a]=s.socket,o=s.component;({0:r-e.wall,90:a-e.wall,180:t.W-e.wall-r,270:t.D-e.wall-a})[s.turn]<o.keep&&i.push(o.name+": la pared invade la reserva interior del cable; aumenta el margen.")}if(e.closure==="Tornillos"){let r=Number(e.screw.slice(1)),a=Math.max((e.insert==="Inserto t\xE9rmico"?e.insertD:r*.82)/2+1.5,3),o=e.wall+a-.4;for(let l of[o,t.W-o])for(let c of[o,t.D-o])Math.hypot(l-Math.max(s.x,Math.min(l,s.x+s.w)),c-Math.max(s.y,Math.min(c,s.y+s.d)))<a&&i.push(s.component.name+": un poste de cierre invade la envolvente; aumenta el margen.")}}return i}import{PROJECT as Gn}from"./js/config.js";var ai=(n,e,t)=>{let i=document.createElement(n);return e&&(i.textContent=e),t&&(i.className=t),i};function Oy({host:n,getState:e,commit:t,field:i,marcar:s,avisar:r}){let a=null,o="",l=new Map,c=(h,g,_)=>{let M=ai("button",h);return M.type="button",g&&M.setAttribute("aria-label",g),M.onclick=_,M},u=(h,g)=>i(h,{...g,label:(g.corto||g.label)+(typeof g.value=="number"&&g.step!==1&&!g.id.endsWith("_ang")?" (mm)":"")},e().values[g.id],(_,M)=>{g.id==="base"?_.values=sm(_.values,M):g.id.endsWith("_face")?_.values=am(_.values,g.n,M):_.values[g.id]=M});function d(){s(a===null?[]:fm(e().values,a))}function f(){let h=e();for(let[_,M]of l)Ht(h.values).includes(_)&&(M.textContent=Vr(h.values,_));let g=n.querySelector(".avisos-libre");g&&g.replaceChildren(...pm(h.values,h.nozzle,h.material).map(_=>ai("li",_)))}function p(h){n.querySelector(h)?.focus()}function m(h){let g=e();try{let{values:_,n:M}=lm(g.values,h,g.ultima_operacion),v=a;if(a=M,!t({...g,values:_,ultima_operacion:M})){a=v;return}r(Dt(_,M)+": "+Vr(_,M)+". Ajusta sus cotas.");let b=n.querySelector('[data-operacion="'+M+'"]');b?.scrollIntoView({block:"nearest"}),b?.querySelector("input,select")?.focus({preventScroll:!0})}catch(_){r(_.message)}}function x(){let{values:h,...g}=e(),_=kr(h),M=C=>Gr(h,C.id);Ht(h).includes(a)||(a=null),n.replaceChildren(),l.clear();let v=(C,L)=>{let O=ai("fieldset","","grupo-libre");O.append(ai("legend",C)),n.append(O);for(let N of _.filter(E=>L(E)&&M(E)))u(O,N);return O},b=C=>/^(inner|corner|top|bottom)R?$/.test(C.id);v("Base",C=>!C.n&&!/^op/.test(C.id)&&!b(C)),v("Bordes",b);let w=v("Operaciones",()=>!1),y=ai("ol","","operaciones");for(let C of Ht(h)){let L=ai("li"),O=ai("div","","operacion"),N=ai("div"),E=ai("small",Vr(h,C));L.dataset.operacion=C,l.set(C,E),N.append(ai("strong",Dt(h,C)),E);let P=c(a===C?"Cerrar":"Editar",(a===C?"Cerrar ":"Editar ")+Dt(h,C),()=>{a=a===C?null:C,x(),d(),p('[data-operacion="'+C+'"] button')});P.setAttribute("aria-expanded",String(a===C));let D=c("Quitar","Quitar "+Dt(h,C),()=>{let R=Dt(h,C);a===C&&(a=null);let W=e();t({...W,values:om(W.values,C),ultima_operacion:Math.max(W.ultima_operacion||0,...Ht(W.values))})&&(r("Has quitado \xAB"+R+"\xBB. Puedes recuperar la operaci\xF3n con Deshacer."),p(".anadir-libre button"))});if(O.append(N,P,D),L.append(O),a===C)for(let R of _.filter(W=>W.n===C&&M(W)))u(L,R);y.append(L)}Ht(h).length?w.append(y):w.append(ai("p","Todav\xEDa no hay operaciones. A\xF1ade la primera:"));let A=ai("div","","anadir-libre");A.setAttribute("role","group"),A.setAttribute("aria-label","A\xF1adir operaci\xF3n");for(let C of Object.keys(hn.operaciones)){let L=c("+ "+_l[C],"A\xF1adir "+_l[C].toLowerCase(),()=>m(C));L.disabled=Ht(h).length>=hn.maxOperaciones,A.append(L)}let z=ai("ul","","avisos-libre");z.setAttribute("aria-label","Avisos de fabricaci\xF3n"),w.append(A,z),f()}return{dibujar:x,actualizar:f,se\u00F1alar:d}}var Uy={type:"change"},dp={type:"start"},By={type:"end"},Yu=new gr,Fy=new Dn,eT=Math.cos(70*Er.DEG2RAD),sn=new V,qn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hp=1e-6,ju=class extends Go{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hs.ROTATE,MIDDLE:Hs.DOLLY,RIGHT:Hs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new On,this._lastTargetPosition=new V,this._quat=new On().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Aa,this._sphericalDelta=new Aa,this._scale=1,this._panOffset=new V,this._rotateStart=new xe,this._rotateEnd=new xe,this._rotateDelta=new xe,this._panStart=new xe,this._panEnd=new xe,this._panDelta=new xe,this._dollyStart=new xe,this._dollyEnd=new xe,this._dollyDelta=new xe,this._dollyDirection=new V,this._mouse=new xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nT.bind(this),this._onPointerDown=tT.bind(this),this._onPointerUp=iT.bind(this),this._onContextMenu=uT.bind(this),this._onMouseWheel=aT.bind(this),this._onKeyDown=oT.bind(this),this._onTouchStart=lT.bind(this),this._onTouchMove=cT.bind(this),this._onMouseDown=sT.bind(this),this._onMouseMove=rT.bind(this),this._interceptControlDown=hT.bind(this),this._interceptControlUp=dT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Uy),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=qn:i>Math.PI&&(i-=qn),s<-Math.PI?s+=qn:s>Math.PI&&(s-=qn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=sn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Yu.origin.copy(this.object.position),Yu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yu.direction))<eT?this.object.lookAt(this.target):(Fy.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yu.intersectPlane(Fy,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>hp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hp||this._lastTargetPosition.distanceToSquared(this.target)>hp?(this.dispatchEvent(Uy),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qn/60*this.autoRotateSpeed*e:qn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function tT(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function nT(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function iT(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(By),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function sT(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=St.DOLLY;break;case Hs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}break;case Hs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(dp)}function rT(n){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function aT(n){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(n.preventDefault(),this.dispatchEvent(dp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(By))}function oT(n){this.enabled!==!1&&this._handleKeyDown(n)}function lT(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(n),this.state=St.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(n),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=St.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(dp)}function cT(n){switch(this._trackPointer(n),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=St.NONE}}function uT(n){this.enabled!==!1&&n.preventDefault()}function hT(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zy(n){let e=new Nn,t=new Nn,i=new Nn,s=new Ns,r=new Ln(34,1,.1,4e3);s.background=new tt(14938090),r.up.set(0,0,1),s.add(e,t,i),t.matrixAutoUpdate=!1;let a=new us({color:3583129,roughness:.58,metalness:.15,side:xn});s.add(new Fo(16777215,6983557,2));let o=new ko(16777215,3);o.position.set(-40,-100,180),s.add(o);let l,c,u,d,f=[],p=new gi,m=new V,x=new V;try{l=new Uu({antialias:!0,preserveDrawingBuffer:!0}),l.setPixelRatio(Math.min(devicePixelRatio,2)),n.prepend(l.domElement),c=new ju(r,l.domElement),c.addEventListener("change",h),new ResizeObserver(()=>{n.clientWidth&&(l.setSize(n.clientWidth,n.clientHeight),r.aspect=n.clientWidth/n.clientHeight,r.updateProjectionMatrix(),h())}).observe(n)}catch{n.append("Vista 3D no disponible. Puedes seguir editando y exportando.")}function h(){l?.render(s,r)}function g(O){O&&(O.removeFromParent(),O.geometry?.dispose(),O.material?.dispose())}function _(O="Isom\xE9trica"){if(!c)return;let N={Alzado:[0,-1,0],Planta:[0,-1e-4,1],Perfil:[1,0,0],Isom\u00E9trica:[1,-1.45,1.1],Debajo:[.8,-1.3,-.9]}[O];r.position.copy(x).addScaledVector(new V(...N).normalize(),Math.max(m.x,m.y,m.z,16)*2.9),c.target.copy(x),c.update(),h()}function M(O,N){for(let k of e.children.slice())k.geometry.dispose(),e.remove(k);for(let k of O){let J=new cn;J.setAttribute("position",new Nt(k.vertices,3)),J.setAttribute("normal",new Nt(k.normals,3)),J.setIndex(k.triangles);let ce=new gn(J,a);ce.name=k.name,e.add(ce)}f=O;let[E,P]=N.bed;g(u);let D=[];for(let k=0;k<E;k+=10)D.push(k,0,-.12,k,P,-.12);for(let k=0;k<P;k+=10)D.push(0,k,-.12,E,k,-.12);D.push(E,0,-.12,E,P,-.12,0,P,-.12,E,P,-.12);let R=new cn;R.setAttribute("position",new Nt(D,3)),u=new _a(R,new Us({color:11519933})),s.add(u);let W=new _t().makeRotationZ(N.rotation*Math.PI/180);v(()=>W);let U=p.getCenter(new V),X=new _t().makeTranslation(E/2-U.x,P/2-U.y,-p.min.z).multiply(W);return v(()=>X),_(),m.toArray()}function v(O){g(d),d=null;for(let E of i.children.slice())E.geometry.dispose(),E.material.dispose(),i.remove(E);p.makeEmpty(),e.children.forEach((E,P)=>{let D=O(P);E.visible=!!D,D&&(D.decompose(E.position,E.quaternion,E.scale),E.userData.z=E.position.z,E.updateMatrixWorld(!0),p.expandByObject(E,!0))});let N=O(0);t.visible=!!N,N&&(t.matrix.copy(N),t.matrixWorldNeedsUpdate=!0),p.getCenter(x),p.getSize(m)}function b(O,N){let E=O.placas[N],P=new Map;for(let D of E){let R=O.cuerpos[D.cuerpo];for(let W of R.mallas){let{giro:[U,X,k],origen:[J,ce,B]}=Ch({vertices:[],triangles:[]},R,D);P.set(W,new _t().set(...U,J,...X,ce,...k,B,0,0,0,1))}}v(D=>P.get(D));for(let D of E){let R=O.cuerpos[D.cuerpo];if(!R.zona?.length)continue;let W=R.medidas.find(J=>J.clave===R.clave).paso/2,U=new Float32Array(R.zona.length*6);for(let J=0,ce=0;J<R.zona.length;J+=3)for(let[B,$]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])U[ce++]=R.zona[J]+B*W,U[ce++]=R.zona[J+1]+$*W,U[ce++]=R.zona[J+2]-.05;let X=new cn;X.setAttribute("position",new Gt(U,3));let k=new gn(X,new xa({color:14705664,transparent:!0,opacity:.55,side:xn,depthTest:!1}));k.renderOrder=5,k.position.set(D.x,D.y,0),k.rotation.z=D.giro*Math.PI/180,i.add(k)}_()}let w=(O,N)=>O.placas[N].flatMap(E=>{let P=O.cuerpos[E.cuerpo];return P.mallas.map(D=>({...Ch(f[D],P,E),...P.mallas.length>1?{bloque:E.cuerpo,nombreBloque:P.nombre}:{}}))});function y(O,N){g(d),d=null;let E=e.children[0]?.geometry;if(!E||!N){h();return}E.computeBoundingBox();let P=E.boundingBox,D=P.getCenter(new V),R=D.clone();D.z=R.z=P.max.z+.5,O==="z"?(D.x=R.x=P.max.x+1,D.z=P.min.z,R.z=D.z+N):(D.x-=N/2,R.x+=N/2);let W=new cn().setFromPoints([D,R]);d=new ya(W,new Us({color:11030016,depthTest:!1})),d.renderOrder=10,t.add(d),h()}let A;function z(O){if(g(A),A=null,O?.length){let N=O.flatMap(P=>P.flatMap((D,R)=>[...D,...P[(R+1)%P.length]])),E=new cn;E.setAttribute("position",new Nt(N,3)),A=new _a(E,new Us({color:13650432,depthTest:!1})),A.renderOrder=11,t.add(A)}h()}let C=new Nn;t.add(C);function L(O){for(let P of C.children.slice())P.geometry.dispose(),P.material.dispose(),C.remove(P);let N=O.values;function E(P,D,R,W,U,X,k,J){let ce=new Bs(W,U,X),B=new us({color:k,transparent:!0,opacity:J}),$=new gn(ce,B);$.position.set(P+W/2,D+U/2,R+X/2),C.add($)}if(O.id==="termica"){let{boardX:P,boardY:D,sensorX:R,sensorY:W,stand:U}=bi(N);E(P,D,N.wall+U,N.boardL,N.boardW,N.boardT,14194997,.9),E(P,D,N.wall+U+N.boardT,N.boardL,N.boardW,N.boardH-N.boardT,14855245,.25),E(R,W,N.wall,N.sensorW,N.sensorL,N.sensorH,5732783,.7)}if(O.id==="carcasa"){let P=ci(O.placements,N.margin,N.wall);for(let D of P.parts){let R=D.component,W=N.wall+N.stand;if(D.holes.length){let U=new ba;U.moveTo(D.x,D.y),U.lineTo(D.x+D.w,D.y),U.lineTo(D.x+D.w,D.y+D.d),U.lineTo(D.x,D.y+D.d),U.closePath();for(let[J,ce]of D.holes){let B=Math.min(1.3,J-D.x,D.x+D.w-J,ce-D.y,D.y+D.d-ce);if(B>.1){let $=new xr;$.absarc(J,ce,B,0,Math.PI*2,!0),U.holes.push($)}}let X=Math.min(1.6,R.h),k=new gn(new Lo(U,{depth:X,bevelEnabled:!1}),new us({color:14194997}));k.position.z=W,C.add(k),R.h>X&&E(D.x,D.y,W+X,D.w,D.d,R.h-X,16759890,.24)}else E(D.x,D.y,W,D.w,D.d,R.h,14194997,.65);if(R.port){let[U,X]=D.socket,k=R.port,J=Math.min(3,D.w,D.d),ce={0:[U,X-k/2,J,k],90:[U-k/2,X,k,J],180:[U-J,X-k/2,J,k],270:[U-k/2,X-J,k,J]}[D.turn];E(ce[0],ce[1],W+R.portZ,ce[2],ce[3],R.portH,5859190,1)}if(R.port&&R.keep){let[U,X]=D.socket,k=R.keep,J=R.port,ce={0:[U-k,X-J/2,k,J],90:[U-J/2,X-k,J,k],180:[U,X-J/2,k,J],270:[U-J/2,X,J,k]}[D.turn];E(ce[0],ce[1],W+R.portZ,ce[2],ce[3],R.portH,10314472,.35)}}}h()}return{update:M,colocar:b,piezas:w,outline:z,references:L,setCamera:_,highlight:y,explode(O){e.children.forEach((N,E)=>{N.position.z=(N.userData.z||0)+(O&&E?m.z*.8:0)}),e.updateMatrixWorld(!0),h()},transparent(O){a.transparent=O,a.opacity=O?.42:1,h()},section(O){l&&(l.localClippingEnabled=!0,a.clippingPlanes=O<1?[new Dn(new V(0,0,-1),p.min.z+m.z*O)]:[],h())}}}var j=n=>document.getElementById(n),rn=n=>document.createElement(n),vp={Taller:["Inicio","Dise\xF1o"],Fabricaci\u00F3n:["Fabricaci\xF3n"],Ingenier\u00EDa:["C\xE1lculos","Plano","Calidad"],"Aula y descargas":["Descargas","Ejercicios"],"Acerca de":["Acerca"]},Xy={},fp=j("subsections"),ol,il="Inicio";function $n(n){il=n;for(let[e,t]of Object.entries(vp)){let i=t.includes(n),s=j("nav-"+e);i?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current");for(let r of t)j(r.toLowerCase()).hidden=r!==n;if(i){Xy[e]=n,fp.replaceChildren(),fp.hidden=t.length===1;for(let r of t){let a=rn("button");a.textContent=r,a.id="tab"+r,r===n&&a.setAttribute("aria-current","page"),a.onclick=()=>$n(r),fp.append(a)}}}n==="Plano"&&tl(),ol?.opened(n)}for(let[n,e]of Object.entries(vp)){let t=rn("button");t.id="nav-"+n,t.textContent=n,t.onclick=()=>$n(Xy[n]||e[0]),document.querySelector("nav").append(t)}$n("Inicio");document.title=Gn.name;j("brand").alt=Gn.name;document.querySelector("footer").textContent=Gn.author+" \xB7 v"+Gn.version+(Dl?" \xB7 Estad\xEDsticas an\xF3nimas":" \xB7 Estad\xEDsticas an\xF3nimas desactivadas");j("about").innerHTML='<h2>Proyecto personal</h2><p></p><p><a href="./licenses/licencia.html">Licencia completa CC BY-NC-ND 4.0</a> \xB7 <a href="./licenses/index.txt">Librer\xEDas y licencias</a></p><h2>Cotas3D 1.4.0</h2><p>Dise\xF1o m\xF3vil, exportaci\xF3n desde Dise\xF1o y creaci\xF3n de placas desde la IA. <a href="./intercambio/cierre-1.3.0.html">Gu\xEDa de la versi\xF3n registrada 1.3.0</a>. Edici\xF3n de placas desde la IA con simulaci\xF3n, medida del s\xF3lido, deshacer por pieza y guardado nativo. <a href="./docs/manual.html#crear">Ayuda del Taller</a> \xB7 <a href="./CHANGELOG.md">Historial completo</a></p><p>Registro Safe Creative pendiente. Las estad\xEDsticas est\xE1n desactivadas en esta entrega.</p>';j("about").querySelector("p").textContent=Gn.author+" \xB7 "+Gn.email;j("about").lastChild.textContent=(Gn.safeCreative?"Registro Safe Creative: "+Gn.safeCreative:"Registro Safe Creative pendiente.")+" "+(Dl?"Estad\xEDsticas an\xF3nimas con GoatCounter.":"Las estad\xEDsticas est\xE1n desactivadas.");var Qu=rn("img");Qu.src="./icons/logo.svg";Qu.alt=Gn.name;Qu.width=170;j("about").prepend(Qu);var qy=rn("p");qy.textContent="Versi\xF3n "+Gn.version+" \xB7 CC BY-NC-ND 4.0 \xB7 Proyecto personal e independiente. CAD con replicad y OpenCascade.js, visualizaci\xF3n con three.js, RA con model-viewer, archivos con fflate y QR con QRCode for JavaScript.";j("about").append(qy);var Rr=Gn.name+"-design";function eh(n){return{placements:n.id==="carcasa"?[ys()]:void 0,schema:1,id:n.id,values:Za(n),plate:"X1 / P1",bed:[256,256,256],rotation:0,tolerance:.2,nozzle:.4,layer:.2,material:"PLA"}}var ee=eh(Rn[0]);try{let n=localStorage.getItem(Rr);n&&(ee=As(JSON.parse(n)))}catch{}var gp="Cotas3D-recarga",xp;try{let n=JSON.parse(sessionStorage.getItem(gp));n&&(ee=As(n.design),xp=n.page),sessionStorage.removeItem(gp)}catch{}var Kt=null,ji=!1,Ir=!1,$u=null,ky=null,Yi=new Intl.NumberFormat("es-ES",{maximumFractionDigits:2}),rl=null,Ui=[],Pr=[],kn=0,_i=!1,ms=null,al,Zs=[],Yy=!1,Zu,Vt=zy(j("viewport")),Ba=new Worker("./js/engine.js",{type:"module"}),bp=new Worker("./js/posturas.js",{type:"module"}),Yn=null,jn=0,jy=!1,pp=null;function Hn(n){j("status").textContent=n}function Js(){return Jn(ee.id,ee.values)}function $i(n,e=!0){try{As(n)}catch(t){return Hn(t.message),!1}return Ui.push(structuredClone(ee)),Ui.length>40&&Ui.shift(),Pr=[],ee=n,sh(e),!0}function mT(n){let e=structuredClone(ee);n(e),$i(e)}function th(n){nh("cotas"),Ku=null;let e=Za(n),{pieza_id:t,cad:i,revision_cad:s,cotas_cad:r,ultima_operacion:a,postura:o,...l}=ee;$i({...l,placements:n.id==="carcasa"?[ys()]:void 0,id:n.id,values:e,rotation:0,drawing:{...ee.drawing,index:0,scale:"auto"}}),$n("Dise\xF1o"),window.scrollTo(0,0)}var gT=Ly(()=>ee,$i,n=>{ji=n,n?j("draftState").textContent="La ficha tiene cambios pendientes. Aplica los cambios para actualizar la pieza.":Kt||(j("draftState").textContent=""),oi()});for(let n of[Jn("libre"),...[...Rn].sort((e,t)=>e.level-t.level)]){let e=rn("button");e.className="card",e.dataset.nivel=String(n.level);let t=rn("img");t.src="./icons/"+n.id+(["viga","puente","libre"].includes(n.id)?".svg":".png"),t.alt="";let i=rn("strong"),s=rn("span");i.textContent=n.name,s.textContent=n.id==="libre"?"Elige una base y a\xF1ade taladros, huecos, rejillas y bordes.":"Nivel "+n.level+" \xB7 "+n.goal,e.append(t,i,s),e.onclick=()=>th(n),j("cards").append(e)}var Ku=null;function nh(n){j("dise\xF1o").dataset.panel=n,j("verCotas").setAttribute("aria-pressed",String(n==="cotas")),j("verVista").setAttribute("aria-pressed",String(n==="vista"))}j("panelCotas").addEventListener("focusin",n=>{n.target.matches("input,select")&&(Ku=n.target)});j("verCotas").onclick=()=>{nh("cotas"),Ku?.isConnected&&Ku.focus()};j("verVista").onclick=()=>{nh("vista"),j("panelVista").scrollIntoView({block:"start"})};j("nivel").onchange=()=>{for(let n of j("cards").children)n.hidden=!!j("nivel").value&&n.dataset.nivel!==j("nivel").value};function $y(){$n("Dise\xF1o"),j("destinos").open=!1,j("conexionCad").open=!0,j("codigoFreeCAD").focus()}j("conexionCabecera").onclick=$y;j("elegir").onclick=()=>{$n("Inicio"),j("nivel").focus()};j("dimensionar").onclick=()=>{nh("cotas"),(j("panelCotas").querySelector("[aria-invalid=true]")||j("fields").querySelector("input,select"))?.focus()};j("comprobar").onclick=()=>{$n("C\xE1lculos"),j("nav-Ingenier\xEDa").focus()};j("irFabricacion").onclick=()=>{j("destinos").open=!1,$n("Fabricaci\xF3n"),j("nav-Fabricaci\xF3n").focus()};j("irFreeCAD").onclick=$y;j("irExportar").onclick=()=>{j("destinos").open=!1;let n=j("exports");(n.querySelector("button:not(:disabled)")||n.querySelector("summary")).focus()};j("example").onclick=()=>th(Rn[3]);j("gauge").onclick=()=>th(Rn.at(-1));for(let n=1;n<=10;n++)j("gap").add(new Option((n*.05).toFixed(2),(n*.05).toFixed(2)));j("bridge").onclick=()=>th(Rn.find(n=>n.id==="puente"));j("applyGap").onclick=()=>{try{ny(+j("gap").value)}catch(n){Hn(n.message);return}mT(n=>n.tolerance=+j("gap").value),Hn("Holgura guardada en los ajustes del dise\xF1o.")};function Ju(n,e,t,i,s){Kt||(Kt=structuredClone(ee)),i(Kt,t);for(let o of document.querySelectorAll(".field .field-error"))o.textContent="";for(let o of document.querySelectorAll(".field [aria-invalid]"))o.removeAttribute("aria-invalid");try{let o=typeof e.min=="number"?Ph(e,{...Kt,values:{...Kt.values,[e.id]:ee.values[e.id]}}):e.max;if(o<e.max&&t>o&&t!==ee.values[e.id])throw Error(e.label+". Valor introducido: "+Yi.format(t)+". El m\xE1ximo es "+Yi.format(o)+". "+Dm(Kt));if(typeof e.min=="number"&&(!Number.isFinite(t)||t<e.min||t>e.max))throw Error(e.label+". Valor introducido: "+(n.value||"vac\xEDo")+". Intervalo permitido: "+Yi.format(e.min)+" a "+Yi.format(o)+"."+(e.motivo?" "+e.motivo+" Vale para la pieza apoyada en su base.":""));As(Kt)}catch(o){let l=(o.campos?.includes(e.id)?e.id:o.campos?.find(c=>j("f-"+c)))||e.id;j("f-"+l)?.setAttribute("aria-invalid","true"),j("error-"+l)&&(j("error-"+l).textContent=o.message),j("draftState").textContent="Corrige la entrada. El visor conserva el \xFAltimo dise\xF1o v\xE1lido.",oi();return}if(j("draftState").textContent=s?"":"Confirma la cota con Intro o al salir del campo.",oi(),!s)return;if(JSON.stringify(Kt)===JSON.stringify(ee)){Kt=null,oi();return}let r=Kt,a=["pcb","window","closure","insert","key","gland","fasten","vent","grille"].some(o=>ee.values[o]!==r.values[o])||ee.plate!==r.plate||ee.id==="libre"&&_h(ee.values)!==_h(r.values)||ee.id==="termica"&&Hy(ee)!==Hy(r);$i(r,a)}var Mp=new Map;function Gy(n,e,t){let i=ee.values[n.id],s=Object.hasOwn(ee.values,n.id)&&typeof i=="number"&&Dh(n)!=="deg",r=s?Ph(n,ee):n.max,a=s?Pm(n,ee,r,i):n;e.min=n.min,e.max=r,t.min=Math.max(n.min,a.min),t.max=a.max,t.value=e.value}function sl(n,e,t,i){let s=rn("div");s.className="field";let r=rn("label"),a=rn(e.choices?"select":"input");if(a.id="f-"+e.id,r.htmlFor=a.id,r.textContent=e.label,e.choices)for(let u of e.choices)a.add(new Option(u,u));else typeof t=="number"?(a.type="number",a.step=e.step):a.type="text";a.value=t;let o=()=>a.type==="number"?a.valueAsNumber:a.value,l=rn("small");l.id="error-"+e.id,l.className="field-error",l.setAttribute("aria-live","polite"),a.setAttribute("aria-describedby",l.id),s.append(r,a);let c;if(a.type==="number"){c=rn("input"),c.type="range",c.setAttribute("aria-label",e.label),c.setAttribute("aria-describedby",l.id),c.step=e.step,Mp.set(e.id,()=>Gy(e,a,c)),Gy(e,a,c);let u=d=>{a.value=c.value,Ju(a,e,a.valueAsNumber,i,d)};c.oninput=()=>u(!1),c.onchange=()=>u(!0),s.append(c)}if(a.oninput=()=>{c&&Number.isFinite(o())&&(c.value=o()),Ju(a,e,o(),i,!1)},a.onchange=()=>Ju(a,e,o(),i,!0),a.onkeydown=u=>{u.key==="Enter"&&Kt&&(u.preventDefault(),Ju(a,e,o(),i,!0))},e.help){let u=rn("small");u.id="hint-"+e.id,u.textContent=e.help,s.append(u),a.setAttribute("aria-describedby",u.id+" "+l.id)}s.append(l),["height","outer","bore","flat"].includes(e.id)&&(s.onfocusin=()=>Vt.highlight(e.id==="height"?"z":"x",Number(a.value))),n.append(s)}var ih=Oy({host:j("fields"),getState:()=>ee,commit:$i,field:sl,marcar:Vt.outline,avisar:Hn}),Hy=n=>{let{H0:e,stand:t}=bi(n.values);return JSON.stringify([e,t,n.values.hold,oh(n.values,n.material)])};function xT(n,e){let{H0:t,stand:i}=bi(ee.values),s=Math.ceil(t*10-1e-6)/10,r=Math.max(s,ee.values.boxH),a="Esta placa necesita "+Yi.format(s)+" mm. Si pones m\xE1s, los apoyos, las pesta\xF1as y la ventana USB suben en proporci\xF3n."+(r>s?" Ahora los apoyos miden "+Yi.format(Math.round(i*100)/100)+" mm.":"");sl(n,{...e,min:s,label:e.label+" (mm)",help:a},r,(o,l)=>o.values.boxH=l<=s?e.min:l)}function Vy(n){let e=rn("p");e.className="paso-aire",e.id="pasoAire",n.append(e),Zy()}function Zy(){let n=j("pasoAire");if(!n)return;let{tapa:e,paredes:t}=Hp(ee.id,ee.id==="carcasa"?{...ee.values,width:ci(ee.placements,ee.values.margin,ee.values.wall).D}:ee.values);n.hidden=!e;let i=s=>Yi.format(Math.round(s))+" mm\xB2";n.textContent="Paso de aire: "+i(e)+" en la tapa"+(t===void 0?".":" y "+i(t)+" en las paredes.")}var mp=new Set(["boardL"]);function yT(){gT();let n=Js();j("guide5").hidden=n.level!==2&&n.level!==3,j("guide6").hidden=n.level!==4,j("pieceName").textContent=n.name,j("goal").textContent=n.goal,j("fields").replaceChildren(),j("settings").replaceChildren(),Mp.clear();let e=j("fields");n.id==="libre"?ih.dibujar():Vt.outline();let t={boardL:"Alojamiento del ESP32",sensorL:"Alojamiento del sensor",wall:"Paredes y c\xE1mara de aire",usbW:"Conectores y cableado",grille:"Ventilaci\xF3n",fasten:"Cierre y montaje"};for(let s of n.id==="libre"?[]:n.params.filter(r=>!(r.id==="glandD"&&ee.values.gland!=="Pasacables"||["boardT","tabW","tabT","tabHook"].includes(r.id)&&ee.values.hold!=="Pesta\xF1as"||r.id==="opening"&&ee.values.grille==="Texto"||r.id==="ventA"&&(ee.values.grille??ee.values.vent)!=="Ranuras"||["vent_text","ventSize"].includes(r.id)&&(ee.values.grille??ee.values.vent)!=="Texto"||["pilotD","pilotL"].includes(r.id)&&ee.values.fasten!=="M3 con insertos"||["screw","insert"].includes(r.id)&&ee.values.closure!=="Tornillos"||["insertD","insertL"].includes(r.id)&&(ee.values.closure!=="Tornillos"||ee.values.insert!=="Inserto t\xE9rmico")||n.id==="caja"&&["pitchX","pitchY","pilot","stand"].includes(r.id)&&ee.values.pcb!=="Cuatro postes"||r.id==="windowH"&&!ee.values.window||r.id==="keyW"&&ee.values.key!=="Chavetero"||r.id==="keyD"&&ee.values.key==="Circular"))){if(s.id==="boxH"){xT(e,s);continue}if(n.id==="termica"&&t[s.id]){let a=rn("details"),o=rn("summary");o.textContent=t[s.id],a.append(o),a.open=mp.has(s.id),a.ontoggle=()=>{a.isConnected&&(a.open?mp.add(s.id):mp.delete(s.id))},j("fields").append(a),e=a}s.id==="mount"&&["caja","carcasa"].includes(n.id)&&Vy(e),sl(e,{...s,label:s.label+(Dh(s)==="mm"&&!s.label.includes("(mm)")?" (mm)":"")},ee.values[s.id],(a,o)=>a.values[s.id]=o);let r=s.id==="tabHook"&&oh(ee.values,ee.material);if(s.id==="wallA"&&Vy(e),r){let a=rn("p");a.className="aviso-cota",a.id="avisoPestana",a.textContent=r,e.append(a)}}let i=[{id:"plate",label:"Impresora",choices:[...Object.keys(qr),"Personalizada"]},{id:"rotation",label:"Giro en placa (\xB0)",min:0,max:360,step:5},{id:"tolerance",label:"Holgura diametral global (mm)",min:0,max:1,step:.05},{id:"material",label:"Material",choices:["PLA","PETG","ABS/ASA","TPU"]},{id:"layer",label:"Altura de capa (mm)",min:.05,max:.6,step:.01},{id:"nozzle",label:"Boquilla (mm)",choices:[.2,.4,.6,.8]}];for(let s of i)sl(j("settings"),s,ee[s.id],(r,a)=>{r[s.id]=s.id==="nozzle"?Number(a):a,s.id==="plate"&&qr[a]&&(r.bed=[...qr[a]])});ee.plate==="Personalizada"&&["Ancho X","Fondo Y","Altura Z"].forEach((s,r)=>sl(j("settings"),{id:"bed"+r,label:s+" (mm)",min:10,max:1e3,step:1},ee.bed[r],(a,o)=>a.bed[r]=o)),j("undo").disabled=!Ui.length,j("redo").disabled=!Pr.length}var Sp;function oi(){Sp?.(ee.pieza_id);let n=!!Kt||ji||!_i;j("piezaCompartida").textContent=ee.pieza_id?"Pieza compartida \xB7 "+ee.pieza_id:"",j("recuperarCAD").hidden=!ee.pieza_id,j("recuperarCAD").disabled=n||Ir;for(let t of["makeShare","ficha","enviarFreeCAD"])j(t).disabled=n;j("enviarFreeCAD").disabled=n||j("enviarFreeCAD").dataset.enviando==="si",j("compatibilidadCad").textContent="El banco indica si puede recibir esta pieza con sus cotas. Si requiere STEP, podr\xE1s cancelar antes del env\xEDo.";for(let t of j("exports").querySelectorAll("[data-format]"))t.disabled=n||Ir||["3MF","ZIP","STL"].includes(t.dataset.format)&&!Yn||["3MF","ZIP"].includes(t.dataset.format)&&!Yy;j("ar").disabled=n||!Yn;let e=Yn?.placas.length>1?" \xB7 placa "+(jn+1)+" de "+Yn.placas.length:"";j("exports").querySelector('[data-format="3MF"]').textContent=e?"3MF"+e:"3MF (Bambu)"}function _T(n){let e=n.map(s=>Math.round(s*100)/100);j("envelope").textContent=e.map(s=>Yi.format(s)).join(" \xD7 ")+" mm";let t=["Largo","Ancho","Alto"],i=[];ky===ee.id&&$u&&e.forEach((s,r)=>{s!==$u[r]&&i.push(t[r]+" "+Yi.format($u[r])+" \u2192 "+Yi.format(s)+" mm")}),j("delta").textContent=i.join(" \xB7 "),$u=e,ky=ee.id}function vT(n){Yy=!n.fuera.length;let e=n.cuerpos.length>1,t=n.cuerpos[n.fuera[0]],s=[n.fuera.length?(e?n.fuera.map(r=>n.cuerpos[r].nombre).join(", ")+": ":"La pieza ")+"no cabe en la cama de "+ee.bed.join(" \xD7 ")+" mm. "+(t.manual?"Vuelve a la postura recomendada, cambia las cotas o elige otra impresora.":"Cambia las cotas o la impresora."):n.placas.length>1?"Las piezas no caben juntas en la cama: se reparten en "+n.placas.length+" placas, con un archivo para cada una.":"",n.cuerpos.some(r=>r.texto.frases.includes(Il))&&Il].filter(Boolean).join(" ");j("avisoCama").textContent=s,j("avisoCama").hidden=!s,j("fit").textContent=s||"Cabe en el volumen nominal de la impresora, en la postura de \xABPara imprimir\xBB."}function sh(n=!0){if(Kt=null,n&&(ji=!1),j("draftState").textContent=ji?"La ficha tiene cambios pendientes.":"",j("shareBox").hidden=!0,j("shareURL").value="",j("shareStatus").textContent=j("reportStatus").textContent="",j("phase5notes").textContent="",iy(),Kf(),Ty(),kn++,_i=!1,ol?.changed(),oi(),n){let e=/^f-/.test(document.activeElement?.id)&&document.activeElement.id;yT(),e&&j(e)?.focus({preventScroll:!0})}else{ee.id==="libre"&&ih.actualizar(),Zy();for(let e of Mp.values())e();j("undo").disabled=!Ui.length,j("redo").disabled=!Pr.length}j("envelope").textContent="Calculando\u2026",j("delta").textContent="",j("fit").textContent="Calculando\u2026",j("avisoCama").hidden=!0,Hn("Preparando el s\xF3lido con OpenCascade\u2026"),Ba.postMessage({type:"build",rev:kn,id:ee.id,values:ee.values,placements:ee.placements});try{localStorage.setItem(Rr,JSON.stringify(ee))}catch{}}Ba.onmessage=({data:n})=>{if(n.type==="archiveSheets"){let e=rl;if(rl=null,!e)return;try{if(n.error||n.rev!==kn)throw Error(n.error||"El dise\xF1o ha cambiado. Repite la descarga.");e.resolve(e.convert(n.projects))}catch(t){e.reject(t)}return}if(n.type==="drawing"){hy(n);return}if(n.type==="step"&&ms){ms.resolve(n.blob),ms=null;return}if(n.type==="error"&&ms&&(ms.reject(Error(n.message)),ms=null),n.rev===kn){if(n.type==="error"){_i=!1,j("envelope").textContent="Geometr\xEDa pendiente",j("draftState").textContent=n.message,oi(),Hn(n.message);return}if(n.type==="mesh"){Zs=n.meshes;let e=Vt.update(Zs,ee);Yn=null,jn=0,Ky.esperar(),ee.id==="libre"&&ih.se\u00F1alar(),j("explodeLabel").hidden=Zs.length<2,j("explode").checked=!1,j("section").value=100,Vt.section(1),_T(n.medida&&ee.rotation%90===0?ee.rotation%180?[n.medida[1],n.medida[0],n.medida[2]]:n.medida:e),sy(ee,Zs,()=>{try{localStorage.setItem(Rr,JSON.stringify(ee))}catch{}}),uy(ee,kn,Zs.map(t=>t.name),t=>Ba.postMessage({type:"drawing",rev:kn,index:t}),()=>{try{localStorage.setItem(Rr,JSON.stringify(ee))}catch{}}),wy(ee,Zs,n.volume,()=>{try{localStorage.setItem(Rr,JSON.stringify(ee))}catch{}}),Vt.references(ee),e_(!0),j("phase5notes").textContent=ee.id==="termica"?"El bloque \xE1mbar representa el DevKit y el azul el sensor. Mide tu ejemplar antes de imprimir. Las tapas est\xE1n dispuestas para impresi\xF3n.":ee.id==="garita"?"Imprime los platos con la cara plana en la cama. Para el montaje, invi\xE9rtelos y orienta sus aleros hacia abajo.":ee.id==="carril"?"Engancha el clip en un tramo de carril suelto y verifica la retenci\xF3n en banco.":ee.id==="carcasa"?Ny(ee).join(" "):ee.id==="engranaje"?jp(ee.values):"",_i=!0,ol?.changed(),oi(),Hn("S\xF3lido listo \xB7 "+Js().name)}}};Ba.onerror=()=>{_i=!1,oi(),Hn("No se ha podido iniciar el n\xFAcleo CAD. Comprueba que los archivos JS y WASM est\xE1n publicados y recarga.")};j("undo").onclick=()=>{Ui.length&&(Pr.push(ee),ee=Ui.pop(),sh())};j("redo").onclick=()=>{Pr.length&&(Ui.push(ee),ee=Pr.pop(),sh())};j("reset").onclick=()=>$i(eh(Js()));for(let n of["Isom\xE9trica","Alzado","Planta","Perfil"]){let e=rn("button");e.textContent=n,e.onclick=()=>Vt.setCamera(n),j("views").append(e)}j("explode").onchange=n=>Vt.explode(n.target.checked);j("section").oninput=n=>Vt.section(+n.target.value/100);j("transparent").onchange=n=>Vt.transparent(n.target.checked);j("import").onchange=async n=>{try{let e=n.target.files[0];if(!e)return;if(e.size>1e5)throw Error("El archivo de dise\xF1o supera 100 kB.");$i(Gm(await e.text())),$n("Dise\xF1o")}catch(e){Hn(e.message)}n.target.value=""};function Jy(n=Qf){if(rl)throw Error("Hay una descarga en curso.");return new Promise((e,t)=>{rl={resolve:e,reject:t,convert:n},Ba.postMessage({type:"archiveSheets",rev:kn})})}function yp(){if(ms)throw Error("Ya hay una exportaci\xF3n STEP en curso.");return new Promise((n,e)=>{ms={resolve:n,reject:e},Ba.postMessage({type:"step",rev:kn})})}for(let n of j("exports").querySelectorAll("[data-format]")){let e=n.dataset.format;n.onclick=async()=>{if(!(Kt||ji||!_i||Ir)){Ir=!0,oi();try{Vt.explode(!1),j("explode").checked=!1;let t=ee.id,i=kn,s=Yn,r=s?.placas.length>1,a=u=>t+(r?"-placa-"+(u+1)+"-de-"+s.placas.length:""),o=t,l=new Blob([Lh(ee)],{type:"application/json"}),c;if(e==="JSON")c=l;else if(e==="STL"||e==="3MF")c=(e==="STL"?Hf:Vf)(Vt.piezas(s,jn)),o=a(jn);else if(e==="STEP")c=await yp();else{let u={[t+".json"]:l,...Object.fromEntries(s.placas.flatMap((f,p)=>[[a(p)+".stl",Hf(Vt.piezas(s,p))],[a(p)+".3mf",Vf(Vt.piezas(s,p))]])),[t+".step"]:await yp()};if(kn!==i)throw Error("El dise\xF1o ha cambiado. Repite la descarga.");let d=qf(ee,Js());Object.assign(u,await Jy(f=>({...Qf(f),"ficha-tecnica.pdf":Yf(d,ep(f))}))),c=await qx(u)}i===kn&&!Kt&&!ji?(Ni(c,o+"."+e.toLowerCase()),r&&o!==t&&bT(e)):Hn("El dise\xF1o ha cambiado. Repite la descarga.")}catch(t){Hn(t.message)}finally{Ir=!1,oi()}}}}j("ar").onclick=async()=>{try{await import(new URL("./vendor/model-viewer.min.js",document.baseURI).href);let n=document.querySelector("model-viewer"),e=Js().level===1&&!["viga","puente","libre"].includes(ee.id)&&JSON.stringify(ee.values)===JSON.stringify(Za(Js()))&&ee.rotation===0;Vt.explode(!1),j("explode").checked=!1;let t=await Xx(Vt.piezas(Yn,jn));Zu&&URL.revokeObjectURL(Zu),Zu=URL.createObjectURL(t),n.setAttribute("ar-modes",e?"webxr scene-viewer quick-look":"webxr quick-look"),n.src=e?"./models/"+ee.id+".glb":Zu,j("arDialog").showModal(),j("arStatus").textContent="Comprobando compatibilidad\u2026",n.addEventListener("load",()=>{j("arStatus").textContent=n.canActivateAR?"Pulsa el bot\xF3n de RA del visor.":"Este dispositivo o navegador solo admite la vista 3D."},{once:!0})}catch(n){Hn("No se ha podido abrir la realidad aumentada. "+n.message)}};j("close").onclick=()=>j("arDialog").close();var _p;try{_p=localStorage.getItem(Gn.name+"-theme")}catch{}document.body.classList.toggle("dark",_p?_p==="dark":matchMedia("(prefers-color-scheme:dark)").matches);j("theme").onclick=()=>{let n=document.body.classList.toggle("dark");try{localStorage.setItem(Gn.name+"-theme",n?"dark":"light")}catch{}};function Ap(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone}function ll(){j("install").hidden=!al||Ap()}window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),al=n,ll()});window.addEventListener("appinstalled",()=>{al=null,ll()});matchMedia("(display-mode: standalone)").addEventListener("change",ll);j("install").onclick=async()=>{let n=al;if(!(!n||Ap())){al=null,ll();try{await n.prompt()}catch{j("installHelp").textContent="La instalaci\xF3n no est\xE1 disponible en este momento."}}};j("ficha").onclick=async()=>{if(!_i)return;let n=kn;try{j("reportStatus").textContent="Preparando los planos y la ficha\u2026";let e=qf(ee,Js()),t=await Jy(ep);if(n!==kn)throw Error("Ha cambiado el dise\xF1o. Repite la descarga.");Ni(Yf(e,t),ee.id+"-ficha.pdf"),j("reportStatus").textContent="Ficha generada."}catch(e){j("reportStatus").textContent=e.message}};j("makeShare").onclick=()=>{try{let n=f0(ee,document.baseURI);j("shareURL").value=n,j("shareBox").hidden=!1,j("shareQR").hidden=!1;try{g0(j("shareQR"),n),j("shareStatus").textContent="Escanea el c\xF3digo o copia el enlace."}catch{j("shareQR").hidden=!0,j("shareStatus").textContent="El dise\xF1o supera la capacidad del QR. Puedes copiar el enlace."}}catch(n){j("shareBox").hidden=!0,j("shareStatus").textContent=n.message}};j("copyShare").onclick=async()=>{let n=j("shareURL");try{await navigator.clipboard.writeText(n.value),j("shareStatus").textContent="Enlace copiado."}catch{n.focus(),n.select(),j("shareStatus").textContent="Enlace seleccionado. Usa Copiar en el men\xFA del dispositivo."}};document.addEventListener("click",n=>{let e=n.target.closest?.("a[download]");e&&!e.href.startsWith("blob:")&&ar("descarga-"+(e.pathname.split(".").pop()||"archivo"))});ar("/");Ap()&&ar("apertura-instalada");window.addEventListener("appinstalled",()=>ar("instalacion"));var Ky=Bm({host:j("panelVista"),cambiar:MT,verPlaca:n=>Tp(jn+n),verZona:()=>{Vt.explode(!1),j("explode").checked=!1,Vt.setCamera("Debajo"),j("viewport").scrollIntoView({block:"nearest"})}}),Qy=()=>{let{id:n,values:e,bed:t,rotation:i,postura:s,plate:r}=ee;return{id:n,values:e,bed:t,rotation:i,postura:s,plate:r}};function Ep(n){try{(n||!pp)&&(pp=Tm(ee.id,ee.values,Zs)),t_(Fm(pp,Qy()))}catch(e){Hn("No se ha podido calcular la postura de impresi\xF3n. "+e.message)}}function e_(n){if(jy){Ep(n);return}bp.postMessage({rev:kn,diseno:Qy(),...n?{mallas:Zs.map(e=>({name:e.name,vertices:Float64Array.from(e.vertices),normals:Float32Array.from(e.normals),triangles:Uint32Array.from(e.triangles)}))}:{}})}bp.onmessage=({data:n})=>{if(n.rev===kn){if(n.error){Ep(!0);return}t_(n)}};bp.onerror=()=>{jy=!0,_i&&!Yn&&Ep(!0)};function t_(n){Yn=n,jn=Math.min(jn,n.placas.length-1),vT(n),Tp(jn)}function Tp(n){jn=n,j("explode").checked=!1,Vt.colocar(Yn,n),Vt.section(+j("section").value/100),ee.id==="libre"&&ih.se\u00F1alar(),Ky.mostrar(Yn,n),Cy(ee,Yn,n,Vt.piezas(Yn,n)),oi()}function bT(n){let e=Yn.placas.length,t=jn+1<e;Hn(n+" de la placa "+(jn+1)+" de "+e+" descargado."+(t?" Se muestra la "+(jn+2)+": desc\xE1rgala tambi\xE9n.":"")),t&&Tp(jn+1)}function MT(n,e){let t=(ee.postura||[]).filter(r=>!n.includes(r.cuerpo)),{postura:i,...s}=ee;e&&t.push(...n.map(r=>({cuerpo:r,arriba:e}))),Ui.push(structuredClone(ee)),Ui.length>40&&Ui.shift(),Pr=[],ee=t.length?{...s,postura:t}:s,j("undo").disabled=!1,j("redo").disabled=!0,j("shareBox").hidden=!0,j("shareURL").value="",j("shareStatus").textContent="";try{localStorage.setItem(Rr,JSON.stringify(ee))}catch{}e_(!1)}ol=Iy({getState:()=>ee,isValid:()=>_i&&!Kt&&!ji,navigate:$n,key:Gn.name,openAR:()=>j("ar").click(),start:(n,e)=>{let t=eh(n);e&&(t.placements=[{component:structuredClone(nr.find(i=>i.id===e)),x:0,y:0,turn:0}]),$i(t),$n("Dise\xF1o"),window.scrollTo(0,0)}});function n_(){if(location.hash==="#aula-descargas")return $n("Descargas"),history.replaceState(null,"",location.pathname+location.search),!0;try{let n=m0(location.hash,eh,As);return n?($i(n),$n("Dise\xF1o"),history.replaceState(null,"",location.pathname+location.search),!0):!1}catch{return Hn("Enlace de dise\xF1o no v\xE1lido. Puedes cargar un dise\xF1o JSON."),!1}}ll();sh();!n_()&&Object.values(vp).flat().includes(xp)&&$n(xp);window.addEventListener("hashchange",n_);j("moreExports").addEventListener("keydown",n=>{n.key==="Escape"&&(j("moreExports").open=!1,j("moreExports").querySelector("summary").focus())});document.addEventListener("pointerdown",n=>{j("moreExports").contains(n.target)||(j("moreExports").open=!1)});fT(Gn.version,()=>{if(document.activeElement?.matches("input,textarea,select,[contenteditable=true]")||Kt||ji||Ir||rl||ms||ol.active||!_i||j("arDialog").open||il==="Calidad"||il==="C\xE1lculos"||il==="Plano"||j("resultadoFreeCAD").textContent==="Esperando a FreeCAD\u2026")return!1;try{return sessionStorage.setItem(gp,JSON.stringify({design:ee,page:il})),!0}catch{return!1}});var ST=pT(()=>{if(!_i||Kt||ji)throw Error("Espera a que el s\xF3lido sea v\xE1lido.");return Lh(ee)},oi,{step:yp,actual(){return ee},pasaDeAntes:Lm,identificar(){return ee.pieza_id||(ee.pieza_id=crypto.randomUUID(),ee.cad="freecad",Wy()),ee.pieza_id},aceptar(n,e,t,i){if(ee.pieza_id!==n||Kt||ji||Ir||!_i)return!1;let s=(c,u)=>c&&u&&[...new Set([...Object.keys(c),...Object.keys(u)])].every(d=>!Object.hasOwn(ee.values,d)&&ee.id!=="libre"||c[d]===u[d]);if(!s(ee.values,t))return!1;let r=e.parametros,a=e.valores_taller??{cols:r.columnas,rows:r.filas,pitch:r.paso_mm,bore:r.taladro_mm,sink:r.avellanado_mm,height:r.altura_mm},o=ee.id==="libre"?a:Sl(Js(),a);if(!s(ee.values,o)&&!i&&!s(ee.values,ee.cotas_cad))return!1;let l={...ee,values:o,revision_cad:e.revision,cotas_cad:{...o}};return s(ee.values,o)?(ee=l,Wy(),!0):$i(l)}});Sp=ST.avisar;Sp(ee.pieza_id);function Wy(){try{localStorage.setItem(Rr,JSON.stringify(ee))}catch{}oi()}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
