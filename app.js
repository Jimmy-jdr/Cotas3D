var o_=Object.create;var l0=Object.defineProperty;var l_=Object.getOwnPropertyDescriptor;var c_=Object.getOwnPropertyNames;var u_=Object.getPrototypeOf,h_=Object.prototype.hasOwnProperty;var er=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var d_=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of c_(e))!h_.call(n,r)&&r!==t&&l0(n,r,{get:()=>e[r],enumerable:!(i=l_(e,r))||i.enumerable});return n};var f_=(n,e,t)=>(t=n!=null?o_(u_(n)):{},d_(e||!n||!n.__esModule?l0(t,"default",{value:n,enumerable:!0}):t,n));var kd=er((UC,fg)=>{fg.exports={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8}});var gg=er((FC,mg)=>{var lb=kd();function pg(n){this.mode=lb.MODE_8BIT_BYTE,this.data=n}pg.prototype={getLength:function(){return this.data.length},write:function(n){for(var e=0;e<this.data.length;e++)n.put(this.data.charCodeAt(e),8)}};mg.exports=pg});var Gd=er((BC,xg)=>{var zi={glog:function(n){if(n<1)throw new Error("glog("+n+")");return zi.LOG_TABLE[n]},gexp:function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return zi.EXP_TABLE[n]},EXP_TABLE:new Array(256),LOG_TABLE:new Array(256)};for(nn=0;nn<8;nn++)zi.EXP_TABLE[nn]=1<<nn;var nn;for(nn=8;nn<256;nn++)zi.EXP_TABLE[nn]=zi.EXP_TABLE[nn-4]^zi.EXP_TABLE[nn-5]^zi.EXP_TABLE[nn-6]^zi.EXP_TABLE[nn-8];var nn;for(nn=0;nn<255;nn++)zi.LOG_TABLE[zi.EXP_TABLE[nn]]=nn;var nn;xg.exports=zi});var Hd=er((zC,yg)=>{var Ds=Gd();function bc(n,e){if(n.length===void 0)throw new Error(n.length+"/"+e);for(var t=0;t<n.length&&n[t]===0;)t++;this.num=new Array(n.length-t+e);for(var i=0;i<n.length-t;i++)this.num[i]=n[i+t]}bc.prototype={get:function(n){return this.num[n]},getLength:function(){return this.num.length},multiply:function(n){for(var e=new Array(this.getLength()+n.getLength()-1),t=0;t<this.getLength();t++)for(var i=0;i<n.getLength();i++)e[t+i]^=Ds.gexp(Ds.glog(this.get(t))+Ds.glog(n.get(i)));return new bc(e,0)},mod:function(n){if(this.getLength()-n.getLength()<0)return this;for(var e=Ds.glog(this.get(0))-Ds.glog(n.get(0)),t=new Array(this.getLength()),i=0;i<this.getLength();i++)t[i]=this.get(i);for(var r=0;r<n.getLength();r++)t[r]^=Ds.gexp(Ds.glog(n.get(r))+e);return new bc(t,0).mod(n)}};yg.exports=bc});var _g=er((kC,vg)=>{vg.exports={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7}});var Mg=er((GC,Sg)=>{var Si=kd(),bg=Hd(),cb=Gd(),jr=_g(),bn={PATTERN_POSITION_TABLE:[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],G15:1335,G18:7973,G15_MASK:21522,getBCHTypeInfo:function(n){for(var e=n<<10;bn.getBCHDigit(e)-bn.getBCHDigit(bn.G15)>=0;)e^=bn.G15<<bn.getBCHDigit(e)-bn.getBCHDigit(bn.G15);return(n<<10|e)^bn.G15_MASK},getBCHTypeNumber:function(n){for(var e=n<<12;bn.getBCHDigit(e)-bn.getBCHDigit(bn.G18)>=0;)e^=bn.G18<<bn.getBCHDigit(e)-bn.getBCHDigit(bn.G18);return n<<12|e},getBCHDigit:function(n){for(var e=0;n!==0;)e++,n>>>=1;return e},getPatternPosition:function(n){return bn.PATTERN_POSITION_TABLE[n-1]},getMask:function(n,e,t){switch(n){case jr.PATTERN000:return(e+t)%2===0;case jr.PATTERN001:return e%2===0;case jr.PATTERN010:return t%3===0;case jr.PATTERN011:return(e+t)%3===0;case jr.PATTERN100:return(Math.floor(e/2)+Math.floor(t/3))%2===0;case jr.PATTERN101:return e*t%2+e*t%3===0;case jr.PATTERN110:return(e*t%2+e*t%3)%2===0;case jr.PATTERN111:return(e*t%3+(e+t)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}},getErrorCorrectPolynomial:function(n){for(var e=new bg([1],0),t=0;t<n;t++)e=e.multiply(new bg([1,cb.gexp(t)],0));return e},getLengthInBits:function(n,e){if(1<=e&&e<10)switch(n){case Si.MODE_NUMBER:return 10;case Si.MODE_ALPHA_NUM:return 9;case Si.MODE_8BIT_BYTE:return 8;case Si.MODE_KANJI:return 8;default:throw new Error("mode:"+n)}else if(e<27)switch(n){case Si.MODE_NUMBER:return 12;case Si.MODE_ALPHA_NUM:return 11;case Si.MODE_8BIT_BYTE:return 16;case Si.MODE_KANJI:return 10;default:throw new Error("mode:"+n)}else if(e<41)switch(n){case Si.MODE_NUMBER:return 14;case Si.MODE_ALPHA_NUM:return 13;case Si.MODE_8BIT_BYTE:return 16;case Si.MODE_KANJI:return 12;default:throw new Error("mode:"+n)}else throw new Error("type:"+e)},getLostPoint:function(n){var e=n.getModuleCount(),t=0,i=0,r=0;for(i=0;i<e;i++)for(r=0;r<e;r++){for(var s=0,a=n.isDark(i,r),o=-1;o<=1;o++)if(!(i+o<0||e<=i+o))for(var l=-1;l<=1;l++)r+l<0||e<=r+l||o===0&&l===0||a===n.isDark(i+o,r+l)&&s++;s>5&&(t+=3+s-5)}for(i=0;i<e-1;i++)for(r=0;r<e-1;r++){var c=0;n.isDark(i,r)&&c++,n.isDark(i+1,r)&&c++,n.isDark(i,r+1)&&c++,n.isDark(i+1,r+1)&&c++,(c===0||c===4)&&(t+=3)}for(i=0;i<e;i++)for(r=0;r<e-6;r++)n.isDark(i,r)&&!n.isDark(i,r+1)&&n.isDark(i,r+2)&&n.isDark(i,r+3)&&n.isDark(i,r+4)&&!n.isDark(i,r+5)&&n.isDark(i,r+6)&&(t+=40);for(r=0;r<e;r++)for(i=0;i<e-6;i++)n.isDark(i,r)&&!n.isDark(i+1,r)&&n.isDark(i+2,r)&&n.isDark(i+3,r)&&n.isDark(i+4,r)&&!n.isDark(i+5,r)&&n.isDark(i+6,r)&&(t+=40);var u=0;for(r=0;r<e;r++)for(i=0;i<e;i++)n.isDark(i,r)&&u++;var d=Math.abs(100*u/e/e-50)/5;return t+=d*10,t}};Sg.exports=bn});var Eg=er((HC,Ag)=>{Ag.exports={L:1,M:0,Q:3,H:2}});var wg=er((VC,Tg)=>{var Sc=Eg();function rr(n,e){this.totalCount=n,this.dataCount=e}rr.RS_BLOCK_TABLE=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]];rr.getRSBlocks=function(n,e){var t=rr.getRsBlockTable(n,e);if(t===void 0)throw new Error("bad rs block @ typeNumber:"+n+"/errorCorrectLevel:"+e);for(var i=t.length/3,r=[],s=0;s<i;s++)for(var a=t[s*3+0],o=t[s*3+1],l=t[s*3+2],c=0;c<a;c++)r.push(new rr(o,l));return r};rr.getRsBlockTable=function(n,e){switch(e){case Sc.L:return rr.RS_BLOCK_TABLE[(n-1)*4+0];case Sc.M:return rr.RS_BLOCK_TABLE[(n-1)*4+1];case Sc.Q:return rr.RS_BLOCK_TABLE[(n-1)*4+2];case Sc.H:return rr.RS_BLOCK_TABLE[(n-1)*4+3];default:return}};Tg.exports=rr});var Ig=er((WC,Rg)=>{function Cg(){this.buffer=[],this.length=0}Cg.prototype={get:function(n){var e=Math.floor(n/8);return(this.buffer[e]>>>7-n%8&1)==1},put:function(n,e){for(var t=0;t<e;t++)this.putBit((n>>>e-t-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(n){var e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),n&&(this.buffer[e]|=128>>>this.length%8),this.length++}};Rg.exports=Cg});var Ng=er((qC,Lg)=>{var ub=gg(),Yr=Mg(),hb=Hd(),Pg=wg(),Dg=Ig();function sr(n,e){this.typeNumber=n,this.errorCorrectLevel=e,this.modules=null,this.moduleCount=0,this.dataCache=null,this.dataList=[]}sr.prototype={addData:function(n){var e=new ub(n);this.dataList.push(e),this.dataCache=null},isDark:function(n,e){if(n<0||this.moduleCount<=n||e<0||this.moduleCount<=e)throw new Error(n+","+e);return this.modules[n][e]},getModuleCount:function(){return this.moduleCount},make:function(){if(this.typeNumber<1){var n=1;for(n=1;n<40;n++){for(var e=Pg.getRSBlocks(n,this.errorCorrectLevel),t=new Dg,i=0,r=0;r<e.length;r++)i+=e[r].dataCount;for(var s=0;s<this.dataList.length;s++){var a=this.dataList[s];t.put(a.mode,4),t.put(a.getLength(),Yr.getLengthInBits(a.mode,n)),a.write(t)}if(t.getLengthInBits()<=i*8)break}this.typeNumber=n}this.makeImpl(!1,this.getBestMaskPattern())},makeImpl:function(n,e){this.moduleCount=this.typeNumber*4+17,this.modules=new Array(this.moduleCount);for(var t=0;t<this.moduleCount;t++){this.modules[t]=new Array(this.moduleCount);for(var i=0;i<this.moduleCount;i++)this.modules[t][i]=null}this.setupPositionProbePattern(0,0),this.setupPositionProbePattern(this.moduleCount-7,0),this.setupPositionProbePattern(0,this.moduleCount-7),this.setupPositionAdjustPattern(),this.setupTimingPattern(),this.setupTypeInfo(n,e),this.typeNumber>=7&&this.setupTypeNumber(n),this.dataCache===null&&(this.dataCache=sr.createData(this.typeNumber,this.errorCorrectLevel,this.dataList)),this.mapData(this.dataCache,e)},setupPositionProbePattern:function(n,e){for(var t=-1;t<=7;t++)if(!(n+t<=-1||this.moduleCount<=n+t))for(var i=-1;i<=7;i++)e+i<=-1||this.moduleCount<=e+i||(0<=t&&t<=6&&(i===0||i===6)||0<=i&&i<=6&&(t===0||t===6)||2<=t&&t<=4&&2<=i&&i<=4?this.modules[n+t][e+i]=!0:this.modules[n+t][e+i]=!1)},getBestMaskPattern:function(){for(var n=0,e=0,t=0;t<8;t++){this.makeImpl(!0,t);var i=Yr.getLostPoint(this);(t===0||n>i)&&(n=i,e=t)}return e},createMovieClip:function(n,e,t){var i=n.createEmptyMovieClip(e,t),r=1;this.make();for(var s=0;s<this.modules.length;s++)for(var a=s*r,o=0;o<this.modules[s].length;o++){var l=o*r,c=this.modules[s][o];c&&(i.beginFill(0,100),i.moveTo(l,a),i.lineTo(l+r,a),i.lineTo(l+r,a+r),i.lineTo(l,a+r),i.endFill())}return i},setupTimingPattern:function(){for(var n=8;n<this.moduleCount-8;n++)this.modules[n][6]===null&&(this.modules[n][6]=n%2===0);for(var e=8;e<this.moduleCount-8;e++)this.modules[6][e]===null&&(this.modules[6][e]=e%2===0)},setupPositionAdjustPattern:function(){for(var n=Yr.getPatternPosition(this.typeNumber),e=0;e<n.length;e++)for(var t=0;t<n.length;t++){var i=n[e],r=n[t];if(this.modules[i][r]===null)for(var s=-2;s<=2;s++)for(var a=-2;a<=2;a++)Math.abs(s)===2||Math.abs(a)===2||s===0&&a===0?this.modules[i+s][r+a]=!0:this.modules[i+s][r+a]=!1}},setupTypeNumber:function(n){for(var e=Yr.getBCHTypeNumber(this.typeNumber),t,i=0;i<18;i++)t=!n&&(e>>i&1)===1,this.modules[Math.floor(i/3)][i%3+this.moduleCount-8-3]=t;for(var r=0;r<18;r++)t=!n&&(e>>r&1)===1,this.modules[r%3+this.moduleCount-8-3][Math.floor(r/3)]=t},setupTypeInfo:function(n,e){for(var t=this.errorCorrectLevel<<3|e,i=Yr.getBCHTypeInfo(t),r,s=0;s<15;s++)r=!n&&(i>>s&1)===1,s<6?this.modules[s][8]=r:s<8?this.modules[s+1][8]=r:this.modules[this.moduleCount-15+s][8]=r;for(var a=0;a<15;a++)r=!n&&(i>>a&1)===1,a<8?this.modules[8][this.moduleCount-a-1]=r:a<9?this.modules[8][15-a-1+1]=r:this.modules[8][15-a-1]=r;this.modules[this.moduleCount-8][8]=!n},mapData:function(n,e){for(var t=-1,i=this.moduleCount-1,r=7,s=0,a=this.moduleCount-1;a>0;a-=2)for(a===6&&a--;;){for(var o=0;o<2;o++)if(this.modules[i][a-o]===null){var l=!1;s<n.length&&(l=(n[s]>>>r&1)===1);var c=Yr.getMask(e,i,a-o);c&&(l=!l),this.modules[i][a-o]=l,r--,r===-1&&(s++,r=7)}if(i+=t,i<0||this.moduleCount<=i){i-=t,t=-t;break}}}};sr.PAD0=236;sr.PAD1=17;sr.createData=function(n,e,t){for(var i=Pg.getRSBlocks(n,e),r=new Dg,s=0;s<t.length;s++){var a=t[s];r.put(a.mode,4),r.put(a.getLength(),Yr.getLengthInBits(a.mode,n)),a.write(r)}for(var o=0,l=0;l<i.length;l++)o+=i[l].dataCount;if(r.getLengthInBits()>o*8)throw new Error("code length overflow. ("+r.getLengthInBits()+">"+o*8+")");for(r.getLengthInBits()+4<=o*8&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(!1);for(;!(r.getLengthInBits()>=o*8||(r.put(sr.PAD0,8),r.getLengthInBits()>=o*8));)r.put(sr.PAD1,8);return sr.createBytes(r,i)};sr.createBytes=function(n,e){for(var t=0,i=0,r=0,s=new Array(e.length),a=new Array(e.length),o=0;o<e.length;o++){var l=e[o].dataCount,c=e[o].totalCount-l;i=Math.max(i,l),r=Math.max(r,c),s[o]=new Array(l);for(var u=0;u<s[o].length;u++)s[o][u]=255&n.buffer[u+t];t+=l;var d=Yr.getErrorCorrectPolynomial(c),f=new hb(s[o],d.getLength()-1),p=f.mod(d);a[o]=new Array(d.getLength()-1);for(var m=0;m<a[o].length;m++){var x=m+p.getLength()-a[o].length;a[o][m]=x>=0?p.get(x):0}}for(var h=0,g=0;g<e.length;g++)h+=e[g].totalCount;for(var y=new Array(h),S=0,_=0;_<i;_++)for(var b=0;b<e.length;b++)_<s[b].length&&(y[S++]=s[b][_]);for(var C=0;C<r;C++)for(var v=0;v<e.length;v++)C<a[v].length&&(y[S++]=a[v][C]);return y};Lg.exports=sr});import{iniciarActualizacion as I2,iniciarConexion as P2}from"./js/taller-local.js";var p_=new Intl.NumberFormat("es-ES",{maximumFractionDigits:6,useGrouping:!1}),le=n=>Number.isFinite(n)?p_.format(n):"sin valor";function Je(n,e){let t=new Error(e);throw t.campos=n.split(" "),t}var ft=(n,e)=>({...n,antes:n.max,max:e}),Bt=1e3;var c0={0:[1303,135,-29,1167,1520],1:[1303,225,0,1114,1493],2:[1303,150,0,1098,1520],3:[1303,156,-29,1139,1520],4:[1303,100,0,1188,1493],5:[1303,158,-29,1124,1493],6:[1303,143,-29,1174,1520],7:[1303,168,0,1128,1493],8:[1303,139,-29,1163,1520],9:[1303,129,-29,1159,1520]," ":[651],"-":[739,100,479,639,643],".":[651,219,0,430,254],A:[1401,16,0,1384,1493],B:[1405,201,0,1260,1493],C:[1430,115,-29,1319,1520],D:[1577,201,0,1456,1493],E:[1294,201,0,1163,1493],F:[1178,201,0,1059,1493],G:[1587,115,-29,1419,1520],H:[1540,201,0,1339,1493],I:[604,201,0,403,1493],J:[604,-106,-410,403,1493],K:[1343,201,0,1386,1493],L:[1141,201,0,1130,1493],M:[1767,201,0,1567,1493],N:[1532,201,0,1331,1493],O:[1612,115,-29,1497,1520],P:[1235,201,0,1165,1493],Q:[1612,115,-264,1497,1520],R:[1423,201,0,1364,1493],S:[1300,135,-29,1186,1520],T:[1251,-6,0,1257,1493],U:[1499,178,-29,1321,1493],V:[1401,16,0,1384,1493],W:[2025,68,0,1958,1493],X:[1403,61,0,1339,1493],Y:[1251,-4,0,1255,1493],Z:[1403,92,0,1311,1493],a:[1255,123,-29,1069,1147],b:[1300,186,-29,1188,1556],c:[1126,113,-29,999,1147],d:[1300,113,-29,1114,1556],e:[1260,113,-29,1151,1147],f:[721,47,0,760,1556],g:[1300,113,-426,1114,1147],h:[1298,186,0,1124,1556],i:[569,193,0,377,1556],j:[569,-37,-426,377,1556],k:[1186,186,0,1180,1556],l:[569,193,0,377,1556],m:[1995,186,0,1821,1147],n:[1298,186,0,1124,1147],o:[1253,113,-29,1141,1147],p:[1300,186,-426,1188,1147],q:[1300,113,-426,1114,1147],r:[842,186,0,842,1147],s:[1067,111,-29,967,1147],t:[803,55,0,754,1438],u:[1298,174,-29,1112,1147],v:[1212,61,0,1151,1120],w:[1675,86,0,1589,1120],x:[1212,59,0,1145,1120],y:[1212,61,-426,1151,1120],z:[1075,88,0,987,1120],\u00C1:[1401,16,0,1384,1899],\u00C9:[1294,201,0,1163,1899],\u00CD:[604,162,0,543,1899],\u00D1:[1532,201,0,1331,1886],\u00D3:[1612,115,-29,1497,1899],\u00DA:[1499,178,-29,1321,1899],\u00DC:[1499,178,-29,1321,1870],\u00E1:[1255,123,-29,1069,1638],\u00E9:[1260,113,-29,1151,1638],\u00ED:[569,144,0,623,1638],\u00F1:[1298,186,0,1124,1591],\u00F3:[1253,113,-29,1141,1638],\u00FA:[1298,174,-29,1112,1638],\u00FC:[1298,174,-29,1112,1552]};function ia(n,e){let t=0,i=1/0,r=1/0,s=-1/0,a=-1/0;for(let l of n){let[c,u,d,f,p]=c0[l]||[0];u!==void 0&&(i=Math.min(i,t+u),r=Math.min(r,d),s=Math.max(s,t+f),a=Math.max(a,p)),t+=c}if(i===1/0)return{w:0,l:0,cx:0,cy:0};let o=e/2048;return{w:(s-i)*o,l:(a-r)*o,cx:(i+s)/2*o,cy:(r+a)/2*o}}var m_={0:[612612.08,651.5,-69.96,1560.96],1:[476928],2:[565043.66],3:[580890.65],4:[518899.36,519,-40.96,1533.96],5:[604592.6],6:[613279.71,676,-69.96,1560.96],7:[440757],8:[669727.72,651.5,-69.96,1560.96],9:[611979.62,627,-69.96,1560.96]," ":[0],"-":[88396],".":[53594],A:[574815.91,700.5,-40.96,1533.96],B:[751562.82,712,-40.96,1533.96],C:[574210.24],D:[739112.42,823,-40.96,1533.96],E:[677796],F:[513746],G:[757369.9],H:[727952],I:[301586],J:[414058.35],K:[688893.5],L:[425176],M:[977835],N:[860252],O:[718007.49,806,-69.96,1560.96],P:[557586.63,677.5,-40.96,1533.96],Q:[780162.5,806,-304.96,1560.96],R:[692416.95,677.5,-40.96,1533.96],S:[647860.18],T:[483279],U:[675089.44],V:[596971],W:[10611835e-1],X:[618713],Y:[462700],Z:[682092],a:[476056.95,596,-69.96,1187.96],b:[598723.95,684,-69.96,1596.96],c:[383705.32],d:[596594.75,616.5,-69.96,1596.96],e:[475138.39,639,-69.96,1187.96],f:[394336.59],g:[637494.93,616.5,-466.96,1187.96],h:[571921.21],i:[248952],j:[347266.97],k:[552545],l:[286304],m:[771490.53],n:[491261.21],o:[473197.45,626.5,-69.96,1187.96],p:[596873.95,684,-466.96,1187.96],q:[594754.75,616.5,-466.96,1187.96],r:[287681.98],s:[453836.82],t:[383888.52],u:[490559.21],v:[421400],w:[732337],x:[456615.5],y:[512590.77],z:[446145],\u00C1:[619431.91,700.5,-40.96,1533.96],\u00C9:[722412],\u00CD:[346202],\u00D1:[953265.21],\u00D3:[762623.49,806,-69.96,1560.96],\u00DA:[719705.44],\u00DC:[757507.44],\u00E1:[542232.95,596,-69.96,1187.96],\u00E9:[541314.39,639,-69.96,1187.96],\u00ED:[272256],\u00F1:[602879.68],\u00F3:[539373.45,626.5,-69.96,1187.96],\u00FA:[556735.21],\u00FC:[572571.21]};function xo(n,e){let t=e/2048,i=[],r=0,s=0;for(let a of n){let[o,l,c,u]=m_[a]||[0];s+=o*t*t,l!==void 0&&i.push({x:(r+l)*t,y:(c+u)/2*t,w:e/10,l:(u-c)*t}),r+=c0[a]?.[0]??0}return{tiras:i,area:s}}var Ts=8,yi=45,yo="En una pared, m\xE1s de "+yi+"\xB0 desde la vertical dejar\xEDa el borde de arriba en el aire y el pl\xE1stico se descolgar\xEDa al imprimir.",h0=n=>Math.abs(n.reduce((e,[t,i],r)=>{let[s,a]=n[(r+1)%n.length];return e+(t*a-s*i)/2},0)),ra=n=>n.reduce((e,t)=>e+h0(t),0);function sa(n,e,t,i,r,s=1e-9){let a=r*Math.PI/180,o=Math.cos(a),l=Math.sin(a),c=t+i,u=Math.floor((n*Math.abs(o)+e*Math.abs(l)+i)/c+s),d=.5*Math.min(t,n,e)**2,f=[],p=(m,x,h)=>m.flatMap((g,y)=>{let S=m[(y+1)%m.length],_=h*(g[0]*o-g[1]*l-x),b=h*(S[0]*o-S[1]*l-x),C=_/(_-b);return[..._>=0?[g]:[],..._*b<0?[[g[0]+(S[0]-g[0])*C,g[1]+(S[1]-g[1])*C]]:[]]});for(let m=0;m<u;m++){let x=(m-(u-1)/2)*c,h=[[-n/2,-e/2],[n/2,-e/2],[n/2,e/2],[-n/2,e/2]];h=p(h,x-t/2,1),h=h.length?p(h,x+t/2,-1):h,h=h.filter((g,y)=>{let S=h[(y+1)%h.length];return Math.hypot(g[0]-S[0],g[1]-S[1])>1e-4}),h.length>2&&h0(h)>=d&&f.push(h)}return f}function g_(n,e,t,i){let r=e.wall,s=e.gap;if(n==="termica"){let c=Math.max(e.boardW,e.sensorL)+18+2*r,u=e.fasten==="A presi\xF3n"?r+s+2.4:r+e.pilotD+3.8;return{w:e.sensorW+13,l:c-2*u}}if(e.closure!=="Tornillos")return{w:t-2*(r+s+2.2),l:i-2*(r+s+2.2)};let a=Number(e.screw.slice(1)),o=e.insert==="Inserto t\xE9rmico"?e.insertD:a*.82,l=Math.max(o/2+1.5,3);return{w:t-2*(r+1),l:i-2*(r+2*l+.6)}}function x_(n,e){let t=ia(n,1);return t.w?Math.floor(Math.min(Math.max(e.w,e.l)/t.w,Math.min(e.w,e.l)/t.l)*10+1e-6)/10:0}function y_(n,e,t,i){let r=x_(n,t);r<Ts&&Je(i,"\xAB"+n+"\xBB no cabe calado en la tapa: la letra m\xE1s peque\xF1a que se imprime bien es de "+Ts+" mm. Usa menos letras o agranda la caja."),e>r+1e-9&&Je(i,"\xAB"+n+"\xBB de "+le(e)+" mm no cabe calado en la tapa. El tama\xF1o m\xE1ximo es "+le(r)+" mm.")}var v_=n=>n.grille==="Texto"||n.vent==="Texto";function vo(n,e,t,i){v_(e)&&y_(e.vent_text,e.ventSize,g_(n,e,t,i),"vent_text ventSize")}function d0(n,e){if(n==="termica"){let t=e.opening,i=e.sensorL-3,r=Math.max(1,Math.floor(e.sensorW/(t+2.4))),s=Math.max(1,Math.floor(i/(t+2.4)));return{tapa:e.grille==="Ranuras"?ra(u0(n,e)):e.grille==="Texto"?xo(e.vent_text,e.ventSize).area:r*s*t*t*(e.grille==="Agujeros"?Math.PI/4:Math.sqrt(3)/2),paredes:ra(sa(14,5,2,2,e.wallA,0))+ra(sa(14,6,2,2,e.wallA,0))}}return{tapa:e.vent==="Texto"?xo(e.vent_text,e.ventSize).area:e.vent==="Ranuras"?ra(u0(n,e,e.width)):0}}var u0=(n,e,t)=>n==="termica"?sa(e.sensorW,e.sensorL-3,e.opening,2,e.ventA,e.ventA?1e-9:0):sa(10,t*.3,2,2,e.ventA);var dt=(n,e,t,i,r,s,a=.1)=>({id:n,label:e,value:t,min:i,max:r,step:a,help:s}),_o=(n,e,t)=>({id:n,label:e,value:t[0],choices:t}),__=dt("wall","Espesor de pared",2,1.6,3.2,"Tambi\xE9n define el espesor de las tapas."),f0=dt("gap","Holgura por lado",.3,.1,.7,"Comprueba el ajuste con una probeta del mismo material.",.05),p0=[{id:"termica",name:"Caja ESP32 + DHT22",level:4,goal:"Separar el sensor del calor del ESP32 y medir el efecto de una c\xE1mara de aire.",params:[{...ft(dt("boxH","Altura de la caja",24,24,100,"Se ajusta sola a la placa. Si pones m\xE1s, los apoyos, las pesta\xF1as y la ventana USB suben en proporci\xF3n."),Bt),nueva:!0},dt("boardL","Largo de la placa ESP32",52,40,65,"DevKit de 30 pines. Mide el cuerpo, sin el cable."),dt("boardW","Ancho de la placa ESP32",28,20,36,"Comprueba el apoyo en los bordes y el espacio para los pines."),dt("boardH","Altura sobre el apoyo de la placa",10,5,19,"Incluye el componente m\xE1s alto."),dt("stand","Altura de apoyo sobre el fondo",6,3,12,"Deja espacio bajo la placa para sus soldaduras."),{..._o("hold","Sujeci\xF3n de la placa",["Bridas","Pesta\xF1as"]),nueva:!0},{...dt("boardT","Grosor de la placa",1.6,.8,2.4,"Mide solo la placa, sin componentes."),nueva:!0},{...dt("tabW","Ancho de cada pesta\xF1a",4,3,8,"Hay dos, en las esquinas del extremo contrario al USB. No deben tocar el m\xF3dulo de la antena."),nueva:!0},{...dt("tabT","Grosor de la pesta\xF1a",1,.8,2,"M\xE1s grosor sujeta m\xE1s y cuesta m\xE1s doblarla."),nueva:!0},{...dt("tabHook","Cu\xE1nto pisa el gancho",.6,.3,1,"Lo que entra sobre el borde de la placa.",.05),nueva:!0},dt("sensorL","Largo del cuerpo del sensor",25.3,18,42,"Excluye los terminales. Mide tambi\xE9n el m\xF3dulo si lo usas."),dt("sensorW","Ancho del sensor",15.4,11,25,"El sensor descansa en una cuna abierta hacia el paso de cable."),dt("sensorH","Altura del sensor",7.8,5,16,"Mide sobre el plano de apoyo."),__,f0,dt("air","C\xE1mara de aire",3,1.5,8,"Distancia entre caras interiores de los dos tabiques."),dt("pass","Ancho del paso inferior de hilos",5,3,10,"Paso entre compartimentos. Mant\xE9n la secci\xF3n que requieren los hilos."),dt("usbW","Ancho de ventana USB-C",12,8,18,"Mide el cuerpo del enchufe que debe atravesar la pared."),dt("usbH","Alto de ventana USB-C",6,4,10,"Incluye la holgura de inserci\xF3n."),dt("usbZ","Centro USB sobre el apoyo",3,1,7,"Distancia vertical entre el asiento de la placa y el eje del conector."),dt("usbY","Descentrado lateral del USB",0,-4,4,"Cero centra el conector en el ancho de la placa."),_o("gland","Paso exterior adicional",["Cerrado","Pasacables"]),dt("glandD","Di\xE1metro de montaje del pasacables",8,5,12,"Usa la ficha de tu pasacables."),_o("grille","Rejilla del sensor",["Ranuras","Hex\xE1gonos","Agujeros","Texto"]),dt("opening","Abertura libre de rejilla",3,1.5,5,"Ancho de ranura, di\xE1metro o distancia entre caras del hex\xE1gono."),{...dt("ventA","\xC1ngulo de las ranuras de la tapa (\xB0)",0,-90,90,"La tapa se imprime tumbada y admite cualquier \xE1ngulo.",.5),nueva:!0},{id:"vent_text",label:"Texto calado",value:"AIRE",help:"De 1 a 12 letras o cifras. El aire pasa por ellas. En pantalla se ve al rev\xE9s porque la tapa se imprime boca abajo.",nueva:!0},{...dt("ventSize","Tama\xF1o del texto calado",10,8,100,"Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},{...dt("wallA","\xC1ngulo de las ranuras de las paredes (\xB0)",0,-yi,yi,"Desde la vertical. Con m\xE1s de "+yi+"\xB0 el pl\xE1stico se descolgar\xEDa al imprimir.",.5),motivo:yo,nueva:!0},_o("fasten","Cierre de la tapa superior",["M3 con insertos","A presi\xF3n"]),dt("pilotD","Taladro para inserto M3",4,3.5,5,"Adapta di\xE1metro y profundidad al inserto real."),dt("pilotL","Profundidad de alojamiento",6,4,10,"Incluye la reserva de profundidad indicada por el fabricante."),_o("mount","Fijaci\xF3n mural",["Orejetas","Sin orejetas"]),{id:"mark",label:"Texto grabado opcional",value:"",help:"Hasta 12 letras o cifras. Deja en blanco para omitirlo."}]},{id:"garita",name:"Garita de platos para DHT22",level:4,goal:"Estudiar c\xF3mo el sol, la ventilaci\xF3n y la separaci\xF3n entre platos afectan a la lectura.",params:[ft(dt("dia","Di\xE1metro exterior de los platos",72,64,100,"Incluye el alero. El techo cubre la c\xE1mara por arriba."),400),dt("count","Platos intermedios",4,2,7,"Se generan las piezas de la base al techo.",1),dt("spacing","Paso vertical entre platos",10,8,18,"Distancia entre planos hom\xF3logos consecutivos del conjunto montado."),dt("skirt","Desnivel del alero",5,3,8,"Una pendiente descendente protege la abertura lateral."),dt("thick","Espesor axial de cada plato",1.8,1.4,2.8,"Espesor medido en vertical."),dt("rod","Di\xE1metro de paso para tres varillas",3.5,3.2,4.2,"Paso libre para el montaje con tres varillas M3.")]},{id:"carril",name:"Soporte con clip para carril DIN",level:4,goal:"Ajustar la retenci\xF3n de un clip a las alas de un perfil TH 35 y ensayar su repetibilidad.",params:[dt("rail","Ancho real entre alas",35,34.5,35.5,"Mide el perfil TH 35 de la pr\xE1ctica."),dt("lip","Espesor real del ala",1,.7,1.6,"Mide la chapa en el borde de enganche."),f0,dt("arm","Longitud libre hasta el asiento",9,7,14,"Longitud entre el dorso y la superficie de apoyo del ala."),dt("spring","Espesor de la patilla",1.8,1.2,2.8,"Ensaya el material y la orientaci\xF3n que vas a utilizar."),dt("catch","Solape del diente",1.2,.6,1.8,"Penetraci\xF3n respecto al borde nominal del ala."),ft(dt("width","Ancho axial del clip",18,12,32,"En la placa de impresi\xF3n corresponde a la altura Z."),Bt)]}];function Oi(n){let e=n.wall,t=n.gap,i=e+n.boardL+8,r=i+2*e+n.air,s=r+n.sensorW+15+e,a=Math.max(n.boardW+18,n.sensorL+18)+2*e,o=Math.max(e+n.stand+n.boardH+2*e+6,e+n.sensorH+8,24),l=Math.max(o,n.boxH);return{W:s,D:a,H:l,H0:o,stand:n.stand*l/o,divide:i,chamberEnd:r,boardX:e+t,boardY:(a-n.boardW)/2,sensorX:r+7,sensorY:(a-n.sensorL)/2}}function m0(n){let{boardX:e,boardY:t,stand:i}=Oi(n),r=n.wall,s=n.gap+n.tabHook,a=e+n.boardL+n.gap,o=r+i+n.boardT+.1+n.tabHook,l=o+.4+2*s,c=a+n.tabT,u=o-r;return{ys:[t+.5,t+n.boardW-.5-n.tabW],bend:150*n.tabT*n.tabHook/u**2,profile:[[a,r],[a,o-s],[a-s,o],[a-s,o+.4],[a,l],[c,l],[c,r+.8],[c+.8,r]]}}var b_={PLA:1.5,PETG:2.5,"ABS/ASA":2};function fd(n,e){if(n.hold!=="Pesta\xF1as")return"";let{bend:t}=m0(n),i=b_[e];return i?t>i?"Las pesta\xF1as se doblan un "+le(t)+" % al encajar la placa. En "+e+" conviene no pasar del "+le(i)+" %: sube los apoyos o reduce el grosor o el gancho.":"":"En TPU las pesta\xF1as ceden demasiado y no sujetan la placa. Usa bridas u otro material."}function g0(n,e){if(n==="termica"){(typeof e.mark!="string"||!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{0,12}$/.test(e.mark))&&Je("mark","La marca admite hasta 12 letras, cifras, espacios o guiones. Longitud introducida: "+(e.mark?.length??0)+".");let t=Oi(e).stand+e.usbZ-e.usbH/2;if(t<.8&&Je("stand usbZ usbH","Bajo la ventana USB quedan "+le(t)+" mm. Deben quedar al menos 0,8 mm."),e.hold==="Pesta\xF1as"){let{bend:i}=m0(e);i>4&&Je("tabT tabHook stand boardT","Las pesta\xF1as se doblar\xEDan un "+le(i)+" % y se partir\xEDan. El m\xE1ximo es 4 %: sube los apoyos o reduce el grosor o el gancho.")}vo(n,e)}n==="garita"&&e.spacing<=e.thick+e.skirt+.8&&Je("spacing thick skirt","Para dejar ventilaci\xF3n, el paso de "+le(e.spacing)+" mm debe superar "+le(e.thick+e.skirt+.8)+" mm (espesor + desnivel + 0,8 mm).")}var S_="Envolvente docente orientativa; medir el ejemplar.";function ln(n,e,t,i,r,s=[],a=0,o=S_){let l=a>0,c=a||Math.min(8,i-1);return{id:n,name:e,w:t,d:i,h:r,holes:s,port:c,portH:Math.min(4,r),portZ:0,portY:i/2,keep:l?12:8,window:l,source:o}}var aa=(n,e,t=2.5)=>[[t,t],[n-t,t],[t,e-t],[n-t,e-t]],ai=[ln("esp30","ESP32 DevKit V1 \xB7 30 pines USB-C",52,28,10,aa(52,28),10),ln("esp38","ESP32 \xB7 38 pines",55,28,11,aa(55,28),10),ln("c3","ESP32-C3 SuperMini",22.5,18,6,[],10),ln("uno","Arduino Uno R3",68.6,53.4,16,[[13.97,2.54],[66.04,7.62],[66.04,35.56],[15.24,50.8]],13,"Arduino UNO R3 \xB7 docs.arduino.cc/hardware/uno-rev3 \xB7 verificar conectores y variante."),ln("nano","Arduino Nano cl\xE1sico",45,18,9,[],9,"Arduino Nano \xB7 docs.arduino.cc/hardware/nano \xB7 verificar altura y conector."),ln("pico","Raspberry Pi Pico",51,21,6,[[2,4.8],[49,4.8],[2,16.2],[49,16.2]],9,"Raspberry Pi Pico datasheet \xB7 verificar montaje y salientes."),ln("dht22","DHT22 suelto",25,15.1,7.7),ln("dht22m","DHT22 en m\xF3dulo",38,16,10),ln("dht11","DHT11",15.5,12,5.5),ln("bme","BME280 \xB7 m\xF3dulo",15,12,4),ln("relay1","Rel\xE9 de un canal",43,17,19,aa(43,17),12),ln("relay2","Rel\xE9 de dos canales",50,38,20,aa(50,38),20),ln("lcd","LCD 16\xD72 con I2C",80,36,22,aa(80,36,2.5)),ln("oled","OLED 0,96 pulgadas \xB7 m\xF3dulo",27,27,5,aa(27,27,2)),ln("switch","Pulsador de 12 mm \xB7 envolvente",14,14,23),ln("led","LED de 5 mm \xB7 con pesta\xF1a",6,6,9),ln("terminal","Borne de dos v\xEDas",10.16,8,10,[],8),ln("jack","Jack DC de panel",15,12,12,[],9),ln("cell","18650 con portapilas individual",77,21,22,[],0)];function bo(n){(!n||typeof n.name!="string"||!n.name.trim()||n.name.length>80)&&Je("name","Indica un nombre de 1 a 80 caracteres."),(typeof n.source!="string"||n.source.length>300)&&Je("source","La procedencia debe ser un texto de hasta 300 caracteres.");let e={w:"Largo",d:"Ancho",h:"Altura",port:"Ancho del conector",portH:"Alto del conector",portY:"Centro Y",portZ:"Altura de la base",keep:"Espacio para cable"};for(let[r,s]of Object.entries(e)){let a=["w","d","h"].includes(r)?1:0;(!Number.isFinite(n[r])||n[r]<a||n[r]>300)&&Je(r,s+": "+le(n[r])+". El intervalo permitido es de "+a+" a 300 mm.")}n.port>n.d&&Je("port d","El conector de "+le(n.port)+" mm supera el ancho del componente de "+le(n.d)+" mm.");let t=n.portY-n.port/2,i=n.portY+n.port/2;(t<0||i>n.d)&&Je("portY port d","El conector ocupa desde "+le(t)+" hasta "+le(i)+" mm. Debe quedar entre 0 y "+le(n.d)+" mm."),n.port&&n.portH<=0&&Je("portH port","Para un conector de ancho "+le(n.port)+" mm, la altura debe superar 0 mm."),n.port&&n.portZ+n.portH>n.h&&Je("portH portZ h","El conector alcanza "+le(n.portZ+n.portH)+" mm. La altura disponible es "+le(n.h)+" mm."),(!Array.isArray(n.holes)||n.holes.length>12)&&Je("holes","La ficha admite hasta 12 centros de montaje.");for(let[r,s]of n.holes.entries())(!Array.isArray(s)||s.length!==2||!s.every(Number.isFinite)||s[0]<0||s[0]>n.w||s[1]<0||s[1]>n.d)&&Je("holes","Centro "+(r+1)+" ("+le(s?.[0])+", "+le(s?.[1])+"). X debe estar entre 0 y "+le(n.w)+" mm e Y entre 0 y "+le(n.d)+" mm.")}var xr=()=>({component:structuredClone(ai[0]),x:0,y:0,turn:0});function vi(n,e,t){if(!Array.isArray(n)||!n.length||n.length>12)throw Error("Coloca entre uno y doce componentes.");let i=n.map(c=>{let u=c.component;bo(u),[0,90,180,270].includes(c.turn)||Je("turn","Giro de "+le(c.turn)+"\xB0. Elige 0, 90, 180 o 270\xB0.");for(let f of["x","y"])(!Number.isFinite(c[f])||Math.abs(c[f])>250)&&Je(f,"Posici\xF3n "+f.toUpperCase()+" de "+le(c[f])+" mm. El intervalo es de \u2212250 a 250 mm.");let d=c.turn%180!==0;return{...c,w:d?u.d:u.w,d:d?u.w:u.d}}),r=Math.min(...i.map(c=>c.x)),s=Math.min(...i.map(c=>c.y)),a=Math.max(...i.map(c=>c.x+c.w))-r+2*(t+e),o=Math.max(...i.map(c=>c.y+c.d))-s+2*(t+e),l=i.map(c=>{let u=c.component,d=c.x-r+t+e,f=c.y-s+t+e;function p(m,x){let h={0:[m,x],90:[u.d-x,m],180:[u.w-m,u.d-x],270:[x,u.w-m]}[c.turn];return[d+h[0],f+h[1]]}return{...c,x:d,y:f,holes:u.holes.map(m=>p(...m)),socket:p(0,u.portY)}});return{W:a,D:o,parts:l}}function x0(n){let e=[];for(let t of n.parts)for(let i of n.parts){if(t===i)continue;let r=(u,d,f,p)=>u<i.x+i.w&&u+f>i.x&&d<i.y+i.d&&d+p>i.y;if(r(t.x,t.y,t.w,t.d)){n.parts.indexOf(t)<n.parts.indexOf(i)&&e.push(t.component.name+" y "+i.component.name+" se solapan.");continue}let[s,a]=t.socket,o=t.component,l=o.keep,c={0:[s-l,a-o.port/2,l,o.port],90:[s-o.port/2,a-l,o.port,l],180:[s,a-o.port/2,l,o.port],270:[s-o.port/2,a,o.port,l]}[t.turn];l&&r(...c)&&e.push(i.component.name+" invade el espacio del cable de "+o.name+".")}return e}function pd(n){let e=n.module,t=Number(n.pressure)*Math.PI/180,i=e*(n.teeth+n.mate)/2,r=s=>Math.sqrt((e*(s+2)/2)**2-(e*s*Math.cos(t)/2)**2);return{distance:i,ratio:n.mate/n.teeth,contact:(r(n.teeth)+r(n.mate)-i*Math.sin(t))/(Math.PI*e*Math.cos(t)),minTeeth:Math.ceil(2/Math.sin(t)**2-1e-9)}}function y0(n){let e=pd(n);return"Pareja de m\xF3dulo "+n.module+" mm y presi\xF3n "+n.pressure+"\xB0. Relaci\xF3n z\u2082/z\u2081 = "+e.ratio.toFixed(3)+"; distancia nominal entre ejes "+e.distance.toFixed(2)+" mm; relaci\xF3n de contacto transversal ideal "+e.contact.toFixed(2)+". Las ruedas se exportan separadas para imprimir."}var vt=(n,e,t,i,r,s=.1,a="")=>({id:n,label:e,value:t,min:i,max:r,step:s,help:a}),Vr=(n,e,t,i)=>({id:n,label:e,value:t,choices:i}),Kl=ft(vt("width","Ancho",40,20,120),Bt),Ql=ft(vt("length","Longitud",60,30,160),Bt),ec=ft(vt("height","Altura",30,16,80),Bt),ws=vt("wall","Espesor de pared",2,1.2,4),So=vt("gap","Holgura por lado",.25,.1,.8,.05),v0=[Vr("closure","Cierre","Labio",["Labio","Pesta\xF1as","Tornillos"]),Vr("screw","Tornillo","M3",["M2","M2.5","M3"]),Vr("insert","Alojamiento","Piloto pl\xE1stico",["Piloto pl\xE1stico","Inserto t\xE9rmico"]),vt("insertD","Taladro para inserto seg\xFAn ficha",4.1,2,6),vt("insertL","Profundidad para inserto",5,2,9),Vr("vent","Ventilaci\xF3n","Ranuras",["Ranuras","Texto","Cerrada"]),{...vt("ventA","\xC1ngulo de las ranuras (\xB0)",0,-90,90,.5,"La tapa se imprime tumbada y admite cualquier \xE1ngulo."),nueva:!0},{id:"vent_text",label:"Texto calado",value:"AIRE",help:"De 1 a 12 letras o cifras. El aire pasa por ellas. En pantalla se ve al rev\xE9s porque la tapa se imprime boca abajo.",nueva:!0},{...vt("ventSize","Tama\xF1o del texto calado",10,8,100,.1,"Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},Vr("mount","Montaje exterior","Sin orejetas",["Sin orejetas","Orejetas","Bocallaves"])];function Hr(n,e,t,i,r){return{id:n,name:e,level:t,goal:i,params:r}}var _0=[Hr("escuadra","Soporte en L con nervio",2,"Distribuir la carga con un nervio y ajustar la fijaci\xF3n mediante colisos.",[Ql,Kl,ec,ws,vt("slot","Ancho del coliso",4,2,6)]),Hr("abrazadera","Abrazadera para tubo",2,"Relacionar di\xE1metro, abertura y flexibilidad de la abrazadera.",[ft(vt("tube","Di\xE1metro del tubo",18,6,50),Bt),ft(vt("width","Ancho axial",10,4,25),Bt),ft(ws,10),So]),Hr("organizador","Organizador",2,"Distribuir el espacio \xFAtil descontando paredes y divisores.",[Ql,Kl,ec,ws,ft(vt("cols","Columnas",3,1,6,1),10),ft(vt("rows","Filas",2,1,5,1),10)]),Hr("corredera","Caja con tapa deslizante",2,"Ajustar las gu\xEDas y la holgura de una tapa.",[Ql,Kl,ec,ws,So]),Hr("caja","Caja con tapa configurable",3,"Comparar cierre por labio, presi\xF3n o tornillos y escoger el montaje.",[Ql,Kl,ec,ws,So,...v0,Vr("pcb","Postes de PCB","Sin postes",["Sin postes","Cuatro postes"]),ft(vt("pitchX","Paso entre postes X",30,6,130),Bt),ft(vt("pitchY","Paso entre postes Y",20,6,90),Bt),ft(vt("stand","Altura del poste",5,2,12),60),vt("pilot","Taladro piloto PCB",2,1,3),ft(vt("window","Ventana lateral \xB7 ancho (0 = cerrada)",0,0,60),400),ft(vt("windowH","Altura de ventana",5,2,25),400)]),Hr("carcasa","Carcasa de componentes",3,"Dimensionar la envolvente, los apoyos y el acceso a los conectores.",[ws,So,ft(vt("margin","Margen libre de montaje",8,3,25),200),ft(vt("stand","Altura de los postes PCB",5,3,12),60),vt("pilot","Di\xE1metro piloto de los postes PCB",2,1,3),ft(vt("headroom","Espacio libre sobre el componente",4,2,20),400),...v0]),Hr("bisagra","Bisagra print-in-place",3,"Separar eje y casquillo para imprimir una articulaci\xF3n cautiva.",[ft(vt("height","Longitud de la articulaci\xF3n",24,15,50),Bt),ft(vt("leaf","Ancho de cada hoja",18,10,35),400),vt("pin","Di\xE1metro del eje",5,3,9),ws,So]),Hr("engranaje","Engranajes rectos",3,"Relacionar m\xF3dulo, dientes, \xE1ngulo de presi\xF3n y distancia entre ejes.",[vt("module","M\xF3dulo (mm)",1.5,.8,3,.1),vt("teeth","Dientes del pi\xF1\xF3n",20,12,50,1),vt("mate","Dientes de la rueda",30,12,60,1),Vr("pressure","\xC1ngulo de presi\xF3n (\xB0)","20",["20","25"]),vt("lash","Juego tangencial total en el primitivo",.15,0,.45,.05),ft(vt("height","Ancho de dentado",6,3,20),200),vt("shaft","Di\xE1metro del eje",5,2,12),Vr("key","Forma del alojamiento","Circular",["Circular","Eje en D","Chavetero"]),vt("keyW","Ancho del chavetero",2,1,4),vt("keyD","Profundidad de chavetero / plano D",1,.3,2)])];var md={250:Bt,240:Bt,150:Bt,120:Bt/2},ct=(n,e,t,i,r,s,a)=>{let o={id:n,label:e,value:t,min:i,max:r,step:.1,alias:s,help:a};return md[r]?{...ft(o,md[r]),...i===-r?{min:-md[r]}:{}}:o},bd=(n,e,t,i,r,s,a)=>({id:n,label:e,value:t,min:i,max:r,step:1,alias:s,help:a}),oi=(n,e,t,i)=>({id:n,label:e,value:t[0],choices:t,help:i}),ua=(n,e,t)=>[oi(n,e,["Sin borde","Redondeo","Chafl\xE1n"]),ct(n+"R",e+" \xB7 tama\xF1o",1,.2,60,t)],b0=(n,e,t,i,r)=>({id:n,label:e,value:t,alias:i,help:r}),Mo=(n,e="Altura",t="Distancia entre la cara inferior y la superior.")=>ct("height",e,n,.6,150,"Altura",t),gd=ua("top","Borde superior","BordeSuperior"),tc=ua("bottom","Borde inferior","BordeInferior"),xd=ct("length","Largo",80,5,250,"Largo","Medida en X."),S0=ct("width","Ancho",50,5,250,"Ancho","Medida en Y."),yd=n=>[oi("end","Fondo",["Pasante","Ciego"]),ct("depth","Profundidad",2,.2,250,"Profundidad",n)],oa=[ct("x","Posici\xF3n X del centro",20,-250,250,"PosicionX"),ct("y","Posici\xF3n Y del centro",15,-250,250,"PosicionY")],vd=ct("margin","Margen hasta el centro",8,.5,120,"Margen","Distancia de cada borde al centro."),nc=[bd("cols","Repetir en X",1,1,10,"Columnas"),ct("px","Paso X",15,.8,240,"PasoX","Distancia entre centros."),bd("rows","Repetir en Y",1,1,10,"Filas"),ct("py","Paso Y",15,.8,240,"PasoY","Distancia entre centros.")],Pn={},Wr={height:1},Ao=n=>({o:[Pn,Pn,n],u:[1,0,0],v:[0,1,0]}),Eo=(n,e,t,i)=>({o:[...n,Pn],u:e,v:[0,0,1],rect:[Pn,Pn,t,Wr],fondo:i}),M0=(n,e)=>({Frontal:Eo([Pn,Pn],[1,0,0],{length:1},e),Trasera:Eo([{length:1},{width:1}],[-1,0,0],{length:1},e),Izquierda:Eo([Pn,{width:1}],[0,-1,0],{width:1},n),Derecha:Eo([{length:1},Pn],[0,1,0],{width:1},n)}),M_=n=>{let e=a=>Math.round(a*1e15)/1e15,t=(270+60*n)*Math.PI/180,i=[e(Math.cos(t)),e(Math.sin(t))],r=[-i[1],i[0],0],s=1/Math.sqrt(3);return Eo([0,1].map(a=>({flat:e(i[a]/2-r[a]*s/2)})),r,{flat:s},{flat:1})},Fi={Placa:{Superior:{...Ao(Wr),rect:[Pn,Pn,{length:1},{width:1}],fondo:Wr},...M0({length:1},{width:1})},Cilindro:{Superior:{...Ao(Wr),fondo:Wr}},Hex\u00E1gono:{Superior:{...Ao(Wr),fondo:Wr},...Object.fromEntries([0,1,2,3,4,5].map(n=>["Lado "+(n+1),M_(n)]))},"Perfil en L":{"Ala horizontal":{...Ao({wall:1}),rect:[Pn,Pn,{length:1},{width:1,wall:-1}],fondo:{wall:1}},"Ala vertical":{o:[Pn,{width:1,wall:-1},Pn],u:[1,0,0],v:[0,0,1],rect:[Pn,{wall:1},{length:1},Wr],fondo:{wall:1}}},"Caja abierta":{Suelo:{...Ao({floor:1}),rect:[{wall:1},{wall:1},{length:1,wall:-1},{width:1,wall:-1}],fondo:{floor:1}},...M0({wall:1},{wall:1})}},la=oi("face","Cara",[...new Set(Object.values(Fi).flatMap(Object.keys))]),ca=oi("place","Colocaci\xF3n",["Centrado","Desde los bordes","En las esquinas","Desde el centro","En c\xEDrculo"]),kt={maxOperaciones:20,maxAgujeros:200,pared:.4,anguloPared:yi,motivoAngulo:yo,letraCalada:Ts,caras:Fi,bases:{Placa:[xd,S0,Mo(5),...ua("corner","Esquinas","Esquinas"),...gd,...tc],Cilindro:[ct("outer","Di\xE1metro exterior",50,5,250,"DiametroExterior","Mide de borde a borde pasando por el centro."),Mo(5),...gd,...tc],Hex\u00E1gono:[ct("flat","Entre caras",40,5,250,"EntreCaras","Distancia entre dos lados opuestos."),Mo(10),...gd,...tc],"Perfil en L":[{...xd,value:60},ct("width","Ala horizontal",40,5,250,"Ancho","Desde la cara trasera hasta el borde delantero."),{...Mo(40,"Ala vertical","Desde la cara inferior hasta arriba."),min:5},ct("wall","Espesor",4,.8,50,"Espesor"),...ua("inner","\xC1ngulo interior","AnguloInterior"),...ua("corner","Puntas de las alas","Esquinas")],"Caja abierta":[xd,S0,{...Mo(30),min:5},ct("wall","Espesor de las paredes",2,.8,50,"Espesor"),ct("floor","Espesor del suelo",2,.8,50,"Suelo"),...ua("corner","Esquinas","Esquinas"),...tc]},operaciones:{Taladro:[la,ct("d","Di\xE1metro",5,.5,150,"Diametro"),...yd("Desde la cara."),oi("seat","Boca",["Sin avellanar","Avellanado"],"El avellanado es c\xF3nico, a 90\xB0."),ct("sink","Di\xE1metro del avellanado",9,.6,150,"Avellanado"),ca,...oa,vd,ct("pcd","Di\xE1metro del c\xEDrculo de centros",30,1,240,"CirculoCentros"),bd("count","N\xFAmero de taladros",4,2,36,"Numero"),...nc],Hueco:[la,ct("w","Medida en X",20,.5,240,"MedidaX"),ct("l","Medida en Y",10,.5,240,"MedidaY"),oi("shape","Extremos",["Rectos","Redondeados"]),...yd("Desde la cara."),ca,...oa,vd,...nc],Rejilla:[la,ct("w","Medida en X",40,2,240,"MedidaX"),ct("l","Medida en Y",20,2,240,"MedidaY"),oi("mesh","Dibujo",["Ranuras","Agujeros","Texto"]),oi("dir","Sentido de las ranuras",["A lo largo de Y","A lo largo de X"]),ct("opening","Abertura",2.5,.4,20,"Abertura"),ct("bar","Separaci\xF3n entre aberturas",2,.4,20,"Separacion"),{...ct("ang","\xC1ngulo de las ranuras (\xB0)",0,-90,90,"Angulo","Desde la vertical de la cara."),step:.5,nueva:!0},{...b0("text","Texto calado","AIRE","Texto","De 1 a 12 letras, cifras, espacios o guiones. El aire pasa por ellas."),nueva:!0},{...ct("size","Tama\xF1o del texto calado",10,Ts,100,"Tamano","Una tira fina sujeta el centro de letras como la A o la O."),nueva:!0},ca,...oa],Saliente:[la,oi("form","Forma",["Rectangular","Cil\xEDndrico"]),ct("w","Medida en X",20,.8,240,"MedidaX"),ct("l","Medida en Y",10,.8,240,"MedidaY"),ct("d","Di\xE1metro",8,.8,150,"Diametro"),ct("rise","Altura del saliente",5,.2,150,"AlturaSaliente"),oi("bore","Interior",["Macizo","Con taladro"]),ct("bd","Di\xE1metro del taladro",3,.5,150,"DiametroInterior"),...yd("Desde lo alto del saliente."),ca,...oa,vd,...nc],Texto:[la,b0("text","Texto","Texto","Texto","De 1 a 12 letras, cifras, espacios o guiones."),ct("size","Tama\xF1o de letra",10,3,100,"Tamano"),oi("mode","Acabado",["En relieve","Grabado"]),ct("carve","Altura o profundidad",.8,.2,20,"Relieve"),ca,...oa],Pesta\u00F1a:[la,oi("look","Gancho hacia",["Izquierda","Derecha","Delante","Detr\xE1s"],"El gancho mira hacia la placa. Pon la pesta\xF1a en el extremo contrario al conector."),ct("under","Altura de los apoyos",6,1,100,"AlturaApoyos","Desde la cara hasta la parte de abajo de la placa. Si cambias los apoyos, cambia tambi\xE9n esta cota."),ct("board","Grosor de la placa",1.6,.4,20,"GrosorPlaca","Mide solo la placa, sin componentes."),ct("tw","Ancho de la pesta\xF1a",4,2,60,"AnchoPestana"),ct("tt","Grosor de la pesta\xF1a",1,.8,5,"GrosorPestana","M\xE1s grosor sujeta m\xE1s y cuesta m\xE1s doblarla."),{...ct("hook","Cu\xE1nto pisa el gancho",.6,.3,2,"Gancho","Lo que entra sobre el borde de la placa."),step:.05},{...ct("gap","Holgura con la placa",.3,.05,.8,"Holgura","Separaci\xF3n entre la pesta\xF1a y el borde de la placa."),step:.05},ca,...oa.map(n=>({...n,label:n.label.replace(" del centro","")})),...nc]}},ac={Taladro:"Taladro",Hueco:"Hueco o ranura",Rejilla:"Rejilla",Saliente:"Saliente",Texto:"Texto",Pesta\u00F1a:"Pesta\xF1a"},Ke=(n,e)=>"op"+n+"_"+e,oc=(n,e)=>Fi[n][e]?.v[2]===1,A_={rect:["Centrado","Desde los bordes","En las esquinas"],redonda:["Centrado","Desde el centro","En c\xEDrculo"]},tr=(n,e)=>Object.keys(Fi[n]).filter(t=>e!=="Pesta\xF1a"||!oc(n,t));function Md(n,e,t){let i=Object.hasOwn(Fi[n],t)&&!Fi[n][t].rect;return A_[i?"redonda":"rect"].filter(r=>!(r==="En c\xEDrculo"&&e!=="Taladro")&&!(r==="En las esquinas"&&["Rejilla","Texto","Pesta\xF1a"].includes(e)))}function Xt(n){return Object.keys(n).map(e=>/^op([1-9]\d{0,3})_type$/.exec(e)?.[1]).filter(Boolean).map(Number).sort((e,t)=>e-t)}function Dn(n,e){let t={n:e,type:n[Ke(e,"type")]};for(let i of kt.operaciones[t.type]||[])t[i.id]=n[Ke(e,i.id)];return t}var zt=(n,e)=>(ac[n[Ke(e,"type")]]||"Operaci\xF3n")+" "+e,T0={Izquierda:[1,0],Derecha:[-1,0],Delante:[0,1],Detr\u00E1s:[0,-1]};function lc(n){let e=n.gap+n.hook,t=n.under+n.board+.1+n.hook,i=t+.4+2*e,r=n.gap+n.tt;return{fuera:T0[n.look],alto:i,desde:-n.hook,hasta:r+Math.max(.8,n.hook),dobla:150*n.tt*n.hook/t**2,perfil:[[n.gap,0],[n.gap,t-e],[-n.hook,t],[-n.hook,t+.4],[n.gap,i],[r,i],[r,.8],[r+.8,0]]}}function E_(n,e,t){if(n[Ke(e,"type")]==="Pesta\xF1a"){let r=T0[n[Ke(e,"look")]]?.[t==="x"?0:1];return(n[Ke(e,"place")]==="Desde el centro"?"Desde el centro de la pieza":t==="x"?"Desde el borde izquierdo de la pieza":"Desde el borde delantero de la pieza")+(r?" hasta el borde de la placa.":" hasta el centro de la pesta\xF1a.")}if(n[Ke(e,"place")]==="Desde el centro")return"Desde el centro de la pieza.";let i=Fi[n.base][n[Ke(e,"face")]];return t==="x"?"Desde el borde izquierdo"+(i?.v[2]===1?", mirando la cara de frente.":"."):i?.v[2]===1?"Desde la cara inferior de la pieza.":"Desde el borde delantero."}function ha(n){Object.hasOwn(kt.bases,n?.base)||Je("base","Elige una base: "+Object.keys(kt.bases).join(", ")+".");let e=[{...oi("base","Base",Object.keys(kt.bases)),value:"Placa"},...kt.bases[n.base]];for(let t of Xt(n)){let i=n[Ke(t,"type")];Object.hasOwn(kt.operaciones,i)||Je(Ke(t,"type"),"Operaci\xF3n desconocida: "+String(i).slice(0,40)+".");let r=zt(n,t);e.push({id:Ke(t,"type"),label:r+" \xB7 Tipo",value:i,choices:[i]});for(let s of kt.operaciones[i])e.push({...s,id:Ke(t,s.id),label:r+" \xB7 "+s.label,corto:s.label,n:t,...s.id==="face"?{choices:tr(n.base,i),value:tr(n.base)[0]}:{},...s.id==="place"?{choices:Md(n.base,i,n[Ke(t,"face")]??tr(n.base)[0])}:{},...s.id==="x"||s.id==="y"?{help:E_(n,t,s.id)}:{},...s.id==="ang"&&oc(n.base,n[Ke(t,"face")])?{min:-yi,max:yi,motivo:yo}:{}})}return e}function nr(n,e){let t=/^op(\d+)_(.+)$/.exec(e);if(!t)return!/^(corner|top|bottom|inner)R$/.test(e)||n[e.slice(0,-1)]!=="Sin borde";let i=Dn(n,+t[1]),r=t[2],s=i.place==="Centrado"||i.place.startsWith("Desde");if(r==="type")return!1;if(r==="face")return tr(n.base,i.type).length>1;if(r==="end")return i.type!=="Saliente"||i.bore==="Con taladro";if(r==="depth")return i.end==="Ciego"&&nr(n,Ke(i.n,"end"));if(r==="bd")return i.bore==="Con taladro";if(i.type==="Saliente"&&(r==="w"||r==="l"))return i.form==="Rectangular";if(i.type==="Saliente"&&r==="d")return i.form==="Cil\xEDndrico";if(r==="sink")return i.seat==="Avellanado";if(r==="x"||r==="y")return i.place.startsWith("Desde");if(r==="margin")return i.place==="En las esquinas";if(r==="pcd"||r==="count")return i.place==="En c\xEDrculo";if(r==="cols"||r==="rows")return s;if(r==="px")return s&&i.cols>1;if(r==="py")return s&&i.rows>1;if(i.type==="Rejilla"){if(["w","l","opening","bar"].includes(r))return i.mesh!=="Texto";if(r==="text"||r==="size")return i.mesh==="Texto";if(r==="dir")return i.mesh==="Ranuras"&&i.dir==="A lo largo de X";if(r==="ang")return i.mesh==="Ranuras"&&i.dir!=="A lo largo de X"}return!0}var cc=()=>Object.fromEntries([["base","Placa"],...kt.bases.Placa.map(n=>[n.id,n.value])]);function da(n){return Object.fromEntries(ha(n).map(e=>[e.id,Object.hasOwn(n,e.id)?n[e.id]:e.value]))}function w0(n){return Object.fromEntries(ha(n).filter(e=>e.id==="base"||e.id.endsWith("_type")||n[e.id]!==e.value).map(e=>[e.id,n[e.id]]))}var A0=["Placa","Cilindro","Hex\xE1gono"];function wo(n,e){let t={...n,base:e};(!A0.includes(e)||!A0.includes(n.base))&&delete t.height;for(let i of Xt(n))tr(e,n[Ke(i,"type")]).includes(n[Ke(i,"face")])||Object.assign(t,C0({...t,[Ke(i,"face")]:tr(e)[0]},i)),Md(e,n[Ke(i,"type")],t[Ke(i,"face")]).includes(n[Ke(i,"place")])||(t[Ke(i,"place")]="Centrado");return Xt(n).reduce((i,r)=>rc(i,r)?Ad(i,r):i,da(t))}function C0(n,e){if(n[Ke(e,"type")]!=="Rejilla"||!oc(n.base,n[Ke(e,"face")]))return n;let t=n[Ke(e,"dir")]==="A lo largo de X"?0:n[Ke(e,"ang")]??0;return{...n,[Ke(e,"dir")]:"A lo largo de Y",[Ke(e,"ang")]:Math.max(-yi,Math.min(yi,t))}}function R0(n,e,t){let i=C0({...n,[Ke(e,"face")]:t},e);return Md(n.base,n[Ke(e,"type")],t).includes(n[Ke(e,"place")])||(i[Ke(e,"place")]="Centrado"),rc(i,e)?Ad(i,e):i}var rc=(n,e)=>{try{return N0(n,e),!1}catch{return!0}},T_=Array.from({length:49},(n,e)=>[e%7+1,Math.floor(e/7)+1]).sort((n,e)=>Math.hypot(n[0]-4,n[1]-4)-Math.hypot(e[0]-4,e[1]-4));function Ad(n,e){let t=n[Ke(e,"type")],i=Dn(n,e),r=Cs(n,i),s=kt.operaciones[t],[a,o]=D0(r),l=2*ic(n,i,a,o)*(r.rect?1:.7)-2,[c,u,d,f]=r.rect||[-l/2,-l/2,l/2,l/2],p=r.rect?"Desde los bordes":"Desde el centro",m=n;for(let x of[1,.7,.45,.3]){let h={...n,[Ke(e,"place")]:"Centrado"},g=l*x,y=(S,_)=>{let b=s.find(C=>C.id===S);b&&(h[Ke(e,S)]=Math.max(b.min,Math.min(h[Ke(e,S)],_<10?Math.floor(_*10)/10:Math.floor(_))))};for(let S of["cols","rows"])Ke(e,S)in h&&(h[Ke(e,S)]=1);if(y("d",g*.6),y("tw",g*.6),y("sink",g*.8),y("w",g*.8),y("l",g*.5),y("opening",g*.2),y("bar",g*.2),y("depth",r.fondo/2),y("carve",r.fondo/2),i.mesh==="Texto"&&y("size",Math.min(g*.6,h[Ke(e,"size")]*g*.9/bi(h,Dn(h,e))[0].w)),t==="Saliente"&&y("bd",Math.min(h[Ke(e,"d")],h[Ke(e,"w")],h[Ke(e,"l")])/2),t==="Texto"&&y("size",Math.min(g*.6,h[Ke(e,"size")]*g*.9/bi(h,Dn(h,e))[0].w)),m=x===1?h:m,!rc(h,e))return h;h[Ke(e,"place")]=p;for(let[S,_]of T_)if(h[Ke(e,"x")]=Math.round((c+(d-c)*S/8)*10)/10,h[Ke(e,"y")]=Math.round((u+(f-u)*_/8)*10)/10,!rc(h,e))return h}return m}var Ed=n=>JSON.stringify(ha(n).filter(e=>nr(n,e.id)).map(e=>[e.id,e.choices,/(^base|_face)$/.test(e.id)?n[e.id]:0]));function I0(n,e){return Object.fromEntries(Object.entries(n).filter(([t])=>!t.startsWith("op"+e+"_")))}function P0(n,e,t=0){let i=Math.max(t,0,...Xt(n))+1,r=da({...n,[Ke(i,"type")]:e});return{values:Ad(r,i),n:i}}var _d=(n,e)=>Object.entries(e).reduce((t,[i,r])=>t+r*n[i],0);function Cs(n,e){let{o:t,u:i,v:r,rect:s,fondo:a}=Fi[n.base][e.face];return{o:t.map(o=>_d(n,o)),u:i,v:r,n:[i[1]*r[2]-i[2]*r[1],i[2]*r[0]-i[0]*r[2],i[0]*r[1]-i[1]*r[0]],rect:s?.map(o=>_d(n,o)),fondo:_d(n,a)}}var w_=(n,e,t,i=0)=>[0,1,2].map(r=>n.o[r]+n.u[r]*e+n.v[r]*t+n.n[r]*i),D0=n=>n.rect?[(n.rect[0]+n.rect[2])/2,(n.rect[1]+n.rect[3])/2]:[0,0];function sc(n,e){let t=Cs(n,e),[i,r]=D0(t);if(e.place==="En las esquinas"){let c=e.margin,[u,d,f,p]=t.rect;return[[u+c,d+c],[f-c,d+c],[f-c,p-c],[u+c,p-c]]}if(e.place==="En c\xEDrculo")return Array.from({length:e.count},(c,u)=>[e.pcd/2*Math.cos(2*Math.PI*u/e.count),e.pcd/2*Math.sin(2*Math.PI*u/e.count)]);let s=e.cols??1,a=e.rows??1,o=e.place==="Centrado",l=[];for(let c=0;c<a;c++)for(let u=0;u<s;u++)l.push([o?i+(u-(s-1)/2)*(e.px??0):e.x+u*(e.px??0),o?r+(c-(a-1)/2)*(e.py??0):e.y+c*(e.py??0)]);return l}function Td(n){let e=s=>Math.floor((s+n.bar)/(n.opening+n.bar)+1e-9),t=n.opening+n.bar,i=[],r=(s,a)=>(s-(a-1)/2)*t;if(n.mesh==="Agujeros"){let s=e(n.w),a=e(n.l);for(let o=0;o<a;o++)for(let l=0;l<s;l++)i.push({x:r(l,s),y:r(o,a),r:n.opening/2})}else if(n.ang&&n.dir==="A lo largo de Y")for(let s of sa(n.w,n.l,n.opening,n.bar,n.ang))i.push({p:s});else if(n.dir==="A lo largo de Y"){let s=e(n.w);for(let a=0;a<s;a++)i.push({x:r(a,s),y:0,w:n.opening,l:n.l})}else{let s=e(n.l);for(let a=0;a<s;a++)i.push({x:0,y:r(a,s),w:n.w,l:n.opening})}return i}var Ui=n=>n.type==="Saliente"||n.type==="Pesta\xF1a"||n.type==="Texto"&&n.mode==="En relieve",_i=(n,e)=>n[e]!==void 0&&n[e]!=="Sin borde"?n[e+"R"]:0;function ic(n,e,t,i,r=!Ui(e)){let{base:s,face:a}=e.face===void 0?{}:{base:n.base,face:e.face},o=_i(n,"top"),l=_i(n,"bottom"),c=_i(n,"corner"),u=_i(n,"inner"),d=Cs(n,e),f=e.type==="Texto"?e.carve:e.end==="Ciego"?e.depth-(e.type==="Saliente"?e.rise:0):1/0,p=r&&f>d.fondo-l?l:0,m=e.type==="Saliente"&&r?0:o,x=(y,S,_,b)=>Math.min(t-y,_-t,i-S,b-i),h=(y,S,_,b,C=!0,v=!0)=>{let A=x(y,S,_,b),z=Math.min(t-y,_-t);for(let[I,O]of[[C,i-S],[v,b-i]])I&&c&&(n.corner==="Chafl\xE1n"?A=Math.min(A,(z+O-c)/Math.SQRT2):z<c&&O<c&&(A=Math.min(A,c-Math.hypot(c-z,c-O))));return A};if(s==="Perfil en L")return a==="Ala horizontal"?h(0,0,n.length,n.width-n.wall-u,!0,!1):h(0,n.wall+u,n.length,n.height,!1,!0);if(a==="Suelo")return Math.min(x(...d.rect),r?h(0,0,n.length,n.width)-p:1/0);if(a==="Superior"){let y=Math.max(m,p);return s==="Placa"?h(0,0,n.length,n.width)-y:s==="Cilindro"?n.outer/2-y-Math.hypot(t,i):Math.min(...[0,1,2,3,4,5].map(S=>{let _=(30+60*S)*Math.PI/180;return n.flat/2-t*Math.cos(_)-i*Math.sin(_)}))-y}let g=Math.max(c,n.wall??0);return x(g,Math.max(l,n.floor??0),d.rect[2]-g,n.height-o)}function bi(n,e){if(e.type==="Pesta\xF1a"){let{fuera:[i,r],desde:s,hasta:a}=lc(e),o=(s+a)/2,l=a-s;return sc(n,e).map(([c,u])=>({x:c+i*o,y:u+r*o,w:i?l:e.tw,l:i?e.tw:l}))}let t=e.type==="Taladro"?{r:(e.seat==="Avellanado"?Math.max(e.sink,e.d):e.d)/2}:e.form==="Cil\xEDndrico"?{r:e.d/2}:e.type==="Texto"||e.mesh==="Texto"?ia(e.text,e.size):{w:e.w,l:e.l};return sc(n,e).map(([i,r])=>({x:i,y:r,...t}))}var To=(n,e,t,i)=>i!==void 0?ic(n,e,t.x,t.y,!0)-i:t.r!==void 0?ic(n,e,t.x,t.y)-t.r:Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,s])=>ic(n,e,t.x+r*t.w/2,t.y+s*t.l/2))),Sd=(n,e)=>{let t=Math.abs(n.x-e.x)-(n.r?0:n.w/2)-(e.r?0:e.w/2),i=Math.abs(n.y-e.y)-(n.r?0:n.l/2)-(e.r?0:e.l/2);return(t>0||i>0?Math.hypot(Math.max(t,0),Math.max(i,0)):Math.max(t,i))-(n.r||0)-(e.r||0)},wd=n=>n.type==="Texto"||n.mesh==="Texto"?n.text.length:n.type==="Rejilla"?Td(n).length:n.place==="En las esquinas"?4:n.place==="En c\xEDrculo"?n.count:n.cols*n.rows;function C_(n,e,t){if(n.base!=="Perfil en L"||e.face===t.face)return!1;e.face==="Ala vertical"&&([e,t]=[t,e]);let{pared:i}=kt,r=a=>a.type==="Texto"?a.carve:a.type==="Pesta\xF1a"?lc(a).alto:a.rise,s=a=>a.r?[a.r,a.r]:[a.w/2,a.l/2];return bi(n,e).some(a=>{let[o,l]=s(a);return bi(n,t).some(c=>{let[u,d]=s(c);return Math.abs(a.x-c.x)-o-u<i&&n.width-n.wall-r(t)-(a.y+l)<i&&c.y-d-(n.wall+r(e))<i})})}function R_(n,e){let t=s=>{let a={...e,size:s/10};return To(n,a,bi(n,a)[0])>=kt.pared-1e-9},i=0,r=Math.round(e.size*10);for(;r-i>1;){let s=i+r>>1;t(s)?i=s:r=s}return i/10}var I_=n=>n.mesh==="Texto"?xo(n.text,n.size).area:Td(n).reduce((e,t)=>e+(t.r?Math.PI*t.r**2:t.p?ra([t.p]):t.w*t.l),0),L0=(n,e)=>(t,i)=>Je(t.split(" ").map(r=>r.startsWith("=")?r.slice(1):Ke(e,r)).join(" "),zt(n,e)+". "+i);function P_(n){let{pared:e}=kt,t=n.base==="Perfil en L",i=n.base==="Caja abierta",r={Cilindro:"outer",Hex\u00E1gono:"flat"}[n.base]||"length width",s=Math.min(...r.split(" ").map(f=>n[f])),a=f=>_i(n,f)>0,o=f=>le(Math.max(0,Math.floor(f*10+1e-6)/10)),l=(f,p,m,x)=>{a(f)&&n[f+"R"]>m+1e-9&&Je(f+"R "+x,p+": "+le(n[f+"R"])+" mm no cabe. El m\xE1ximo es "+o(m)+" mm.")},c=(f,p,m,x)=>{n[f]>m+1e-9&&Je(f+" "+x,p+": "+le(n[f])+" mm no cabe. El m\xE1ximo es "+o(m)+" mm.")};if(t){let f=Math.min(n.width,n.height)-n.wall;c("wall","Espesor",Math.min(n.width,n.height)-1,"width height"),l("inner","\xC1ngulo interior",f-e,"width height wall"),l("corner","Puntas de las alas",Math.min(n.length/2,f)-e,"length width height wall"),_i(n,"inner")+_i(n,"corner")>f-e+1e-9&&Je("innerR cornerR","El \xE1ngulo interior y las puntas de las alas suman "+le(_i(n,"inner")+_i(n,"corner"))+" mm. El m\xE1ximo es "+o(f-e)+" mm.");return}let u=(f,p,m)=>n[f]==="Chafl\xE1n"?p+m-Math.SQRT2*e:p+m-e+Math.sqrt(2*(p-e)*(m-e));i&&(c("wall","Espesor de las paredes",(s-1)/2,r),c("floor","Espesor del suelo",n.height-1,"height"),l("corner","Esquinas",u("corner",n.wall,n.wall),"wall")),n.corner!==void 0&&l("corner","Esquinas",s/2-e,r);for(let[f,p]of[["top","Borde superior"],["bottom","Borde inferior"]])if(l(f,p,Math.min(s/2-e,n.height-e),r+" height"),a(f)&&a("corner")){let m=n.corner==="Chafl\xE1n"?Math.min(n.cornerR,Math.floor((s-2*n.cornerR-.1)/.8285*10+1e-6)/10):n[f]==="Chafl\xE1n"?Math.round((n.cornerR-.1)*10)/10:n.cornerR;n[f+"R"]>m+1e-9&&Je(f+"R cornerR",p+": "+le(n[f+"R"])+" mm no cabe. Con esquinas de "+le(n.cornerR)+" mm, el m\xE1ximo es "+le(m)+" mm.")}if(i){let f=_i(n,"corner"),p=n.wall,m=n.corner==="Chafl\xE1n"?Math.min(p,(2*p-f)/Math.SQRT2):f>p?f-Math.SQRT2*(f-p):p;l("bottom","Borde inferior",u("bottom",Math.max(m,e),n.floor),"wall floor")}let d=_i(n,"top")+_i(n,"bottom");d>n.height-e+1e-9&&Je("topR bottomR height","Los bordes superior e inferior suman "+le(d)+" mm. Deben dejar al menos "+le(e)+" mm de los "+le(n.height)+" mm de altura.")}var E0=4,D_={PLA:1.5,PETG:2.5,"ABS/ASA":2};function N0(n,e){let{pared:t}=kt,i=Dn(n,e),r=L0(n,e),s=Cs(n,i),a=" ="+Object.keys(Fi[n.base][i.face].fondo).join(" ="),o=i.type!=="Saliente"||i.bore==="Con taladro",l=s.fondo+(i.type==="Saliente"?i.rise:0),c=(s.rect?Object.keys(Fi[n.base][i.face].rect[2]).concat(Object.keys(Fi[n.base][i.face].rect[3])):[n.base==="Cilindro"?"outer":"flat"]).map(m=>" ="+m).join("");if(o&&i.end==="Ciego"&&i.depth>l-t+1e-9&&r("depth"+a,"La profundidad debe dejar "+le(t)+" mm de fondo. El m\xE1ximo es "+le(Math.max(0,l-t))+" mm."),i.type==="Texto"&&i.mode==="Grabado"&&i.carve>s.fondo-t+1e-9&&r("carve"+a,"El grabado debe dejar "+le(t)+" mm de fondo. El m\xE1ximo es "+le(Math.max(0,s.fondo-t))+" mm."),i.seat==="Avellanado"){i.sink<=i.d&&r("sink d","El avellanado de "+le(i.sink)+" mm debe ser mayor que el taladro de "+le(i.d)+" mm.");let m=i.end==="Ciego"?i.depth:s.fondo;(i.sink-i.d)/2>=m-1e-6&&r("sink d depth"+a,"El avellanado llega a "+le((i.sink-i.d)/2)+" mm de profundidad y debe quedar por encima de "+le(m)+" mm.")}if(i.type==="Pesta\xF1a"){let{dobla:m}=lc(i);m>E0&&r("tt hook under board","La pesta\xF1a se doblar\xEDa un "+le(Number(m.toFixed(1)))+" % y se partir\xEDa. El m\xE1ximo es "+E0+" %: sube los apoyos o reduce el grosor o el gancho.")}let u=bi(n,i),d=u[0],f=d.r?2*d.r:d.w,p=d.r?2*d.r:d.l;if(i.bore==="Con taladro"&&i.bd>Math.min(f,p)-2*t+1e-9&&r("bd "+(d.r?"d":"w l"),"El taladro de "+le(i.bd)+" mm debe dejar "+le(t)+" mm de pared en el saliente."),i.type==="Rejilla"){let m=i.ang*Math.PI/180,x=i.mesh==="Agujeros"?Math.min(i.w,i.l):i.dir==="A lo largo de X"?i.l:i.w*Math.abs(Math.cos(m))+i.l*Math.abs(Math.sin(m));i.mesh!=="Texto"&&(i.opening>x+1e-9||!Td(i).length)&&r("opening w l","La abertura de "+le(i.opening)+" mm no cabe en la rejilla.")}else if(i.place==="En c\xEDrculo"){let m=i.pcd*Math.sin(Math.PI/i.count);m<f+t&&r("pcd count d","Los taladros se tocan: hay "+le(Number(m.toFixed(2)))+" mm entre centros y hacen falta "+le(f+t)+" mm.")}else i.place==="En las esquinas"?Math.min(s.rect[2]-s.rect[0]-2*i.margin-f,s.rect[3]-s.rect[1]-2*i.margin-p)<t-1e-9&&r("margin"+c,"Los de las esquinas se tocan. Reduce el margen."):(i.cols>1&&i.px<f+t-1e-9&&r("px cols","El paso X debe ser de al menos "+le(f+t)+" mm para que no se toquen."),i.rows>1&&i.py<p+t-1e-9&&r("py rows","El paso Y debe ser de al menos "+le(p+t)+" mm para que no se toquen."));if(Math.min(...u.map(m=>i.bore==="Con taladro"?Math.min(To(n,i,m),To(n,i,m,i.bd/2)):To(n,i,m)))<t-1e-9){let m=i.place==="En las esquinas"?"margin":i.place==="En c\xEDrculo"?"pcd":i.place==="Centrado"?d.r?"d":i.type==="Texto"?"size":i.type==="Pesta\xF1a"?"tw look":"w l":"x y";if(i.mesh==="Texto"){let x=R_(n,i);r("text size x y"+c,x<Ts?"\xAB"+i.text+"\xBB no cabe calado ah\xED: la letra m\xE1s peque\xF1a que se imprime bien es de "+Ts+" mm. Usa menos letras, otra posici\xF3n o una cara mayor.":"\xAB"+i.text+"\xBB de "+le(i.size)+" mm no cabe calado ah\xED. El tama\xF1o m\xE1ximo es "+le(x)+" mm.")}r(m+c,"No cabe en la cara: debe quedar a "+le(t)+" mm o m\xE1s del borde.")}for(let m of Xt(n)){if(m===e)continue;let x=Dn(n,m);!Ui(i)&&!Ui(x)||(x.face===i.face?bi(n,x).some(h=>u.some(g=>Sd(g,h)<t-1e-9)):Ui(i)&&Ui(x)&&C_(n,i,x))&&r(i.place==="En las esquinas"?"margin":i.place==="Centrado"?"place":"x y","Se cruza con \xAB"+zt(n,m)+"\xBB. Deja al menos "+le(t)+" mm entre las dos.")}}function O0(n){let{maxOperaciones:e,maxAgujeros:t}=kt,i=Xt(n);P_(n),i.length>e&&Je("base","La pieza admite "+e+" operaciones y tiene "+i.length+".");let r=0;for(let s of i)N0(n,s),r+=wd(Dn(n,s)),r>t&&L0(n,s)("cols rows count opening bar","La pieza admite "+t+" formas repetidas en total y con esta operaci\xF3n suma "+r+".")}function U0(n,e){if(!Xt(n).includes(e))return[];let t=Dn(n,e),i=Cs(n,t),r=bi(n,t),[s]=r,a=s.r?2*s.r:s.w,o=s.r?2*s.r:s.l,l=s.r||t.shape==="Redondeados"?Math.min(a,o)/2:0,c=l?Array.from({length:48},(u,d)=>{let f=2*Math.PI*(d+.5)/48,p=Math.cos(f),m=Math.sin(f);return[l*p+Math.sign(p)*(a/2-l),l*m+Math.sign(m)*(o/2-l)]}):[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,d])=>[u*a/2,d*o/2]);return r.map(({x:u,y:d})=>c.map(([f,p])=>w_(i,u+f,d+p)))}function F0(n,e,t="PLA"){let i=2*e,r=[],s=[],a=Xt(n).map(l=>({n:l,o:Dn(n,l)})),o=l=>l>1e-6&&l<i-1e-9;for(let[l,c]of[["wall","Espesor"],["floor","Suelo"]])o(n[l])&&r.push(c+": "+le(n[l])+" mm es una pared fina.");return a.forEach(({n:l,o:c},u)=>{let d=bi(n,c);if(o(Math.min(...d.map(f=>To(n,c,f))))&&r.push(zt(n,l)+": queda una pared fina hasta el borde."),c.type==="Rejilla"&&oc(n.base,c.face)&&(c.mesh==="Ranuras"&&c.dir==="A lo largo de X"&&s.push(zt(n,l)+": en una pared, las ranuras horizontales pueden descolgarse al imprimir. Elige \xABA lo largo de Y\xBB para girarlas hasta "+yi+"\xB0."),c.mesh==="Texto"&&c.size>25&&s.push(zt(n,l)+": con letras de m\xE1s de 25 mm en una pared, los trazos horizontales quedan en el aire y pueden descolgarse.")),c.type==="Pesta\xF1a"){let{dobla:f}=lc(c),p=D_[t];o(c.tt)&&r.push(zt(n,l)+": "+le(c.tt)+" mm es una pesta\xF1a fina."),p?f>p&&s.push(zt(n,l)+": se dobla un "+le(Number(f.toFixed(1)))+" % al encajar la placa. En "+t+" conviene no pasar del "+le(p)+" %: sube los apoyos o reduce el grosor o el gancho."):s.push(zt(n,l)+": en TPU cede demasiado y no sujeta la placa. Usa otro material.")}c.type==="Rejilla"&&c.mesh!=="Texto"&&o(c.bar)&&r.push(zt(n,l)+": la separaci\xF3n es menor que dos pasadas de boquilla."),c.type!=="Rejilla"&&!Ui(c)&&d.length>1&&o(Sd(d[0],d[1]))&&r.push(zt(n,l)+": queda una pared fina entre sus agujeros.");for(let f of a.slice(u+1))f.o.face===c.face&&bi(n,f.o).some(p=>d.some(m=>o(Sd(m,p))))&&r.push(zt(n,l)+" y "+zt(n,f.n)+": queda una pared fina entre las dos.")}),[...r.map(l=>l+" Se recomienda "+le(i)+" mm o m\xE1s con esta boquilla."),...s]}function fa(n,e){let t=Dn(n,e),i={Centrado:"en el centro","Desde los bordes":"X "+le(t.x)+", Y "+le(t.y),"Desde el centro":"X "+le(t.x)+", Y "+le(t.y),"En las esquinas":"4 esquinas, a "+le(t.margin)+" mm","En c\xEDrculo":t.count+" en c\xEDrculo de \xD8 "+le(t.pcd)}[t.place],r=t.type==="Texto"||t.mesh==="Texto"?"\xAB"+t.text+"\xBB "+le(t.size)+" mm":t.type==="Pesta\xF1a"?"gancho hacia "+{Izquierda:"la izquierda",Derecha:"la derecha",Delante:"delante",Detr\u00E1s:"detr\xE1s"}[t.look]+" \xB7 placa de "+le(t.board)+" a "+le(t.under)+" mm de alto":t.type==="Taladro"||t.form==="Cil\xEDndrico"?"\xD8 "+le(t.d):le(t.w)+" \xD7 "+le(t.l),s=t.place!=="En las esquinas"&&t.place!=="En c\xEDrculo"&&t.cols*t.rows>1?" \xB7 "+t.cols+" \xD7 "+t.rows:"",a=t.type==="Pesta\xF1a"?" \xB7 ancho "+le(t.tw):Ui(t)?" \xB7 alto "+le(t.rise??t.carve):t.type==="Texto"?" \xB7 grabado "+le(t.carve):t.end==="Ciego"?" \xB7 prof. "+le(t.depth):"",o=t.type==="Rejilla"?(t.mesh==="Ranuras"&&t.ang&&t.dir!=="A lo largo de X"?" \xB7 "+le(t.ang)+"\xB0":"")+" \xB7 paso de aire "+le(Math.round(I_(t)))+" mm\xB2":"";return r+o+a+s+" \xB7 "+(tr(n.base,t.type).length>1&&t.face!==tr(n.base)[0]?t.face.toLowerCase()+", ":"")+i}var L_={id:"libre",name:"Pieza nueva",goal:"Dise\xF1ar una pieza propia a partir de una base y sus operaciones.",level:1},B0=n=>({...L_,params:ha(n??cc())});var Gn=(n,e,t,i,r,s,a=.1)=>({id:n,label:e,value:t,min:i,max:r,step:a,help:s}),z0=ft(Gn("outer","Di\xE1metro exterior",22,6,100,"Mide de borde a borde pasando por el centro."),Bt),uc=ft(Gn("bore","Di\xE1metro del taladro",6,1,60,"Comprueba el agujero con las mordazas interiores."),Bt),Rs=ft(Gn("height","Altura",12,1,70,"Distancia entre las dos caras de apoyo."),Bt),qr=(n,e,t,i)=>({id:n,name:e,goal:t,params:i,level:1}),gn=[qr("casquillo","Casquillo","Distinguir di\xE1metro, espesor radial y longitud.",[z0,uc,Rs]),qr("arandela","Arandela","Relacionar los dos di\xE1metros con la superficie de apoyo.",[z0,uc,{...Rs,value:2}]),qr("hex","Distanciador hexagonal","Distinguir la medida entre caras de la medida entre v\xE9rtices.",[ft(Gn("flat","Distancia entre caras",12,4,55,"Es la abertura nominal de la llave."),Bt),uc,Rs]),qr("placa","Placa perforada","Distribuir una matriz y comprobar el avellanado a 90\xB0.",[ft(Gn("cols","Columnas",3,1,6,"N\xFAmero de centros en X.",1),8),ft(Gn("rows","Filas",2,1,6,"N\xFAmero de centros en Y.",1),8),ft(Gn("pitch","Paso entre centros",15,5,35,"Separaci\xF3n en ambos ejes."),Bt),{...uc,value:4},ft(Gn("sink","Di\xE1metro de avellanado",8,2,25,"Di\xE1metro superior del asiento c\xF3nico."),200),{...Rs,value:4}]),qr("llavero","Llavero","Comparar texto a\xF1adido y material retirado.",[{id:"text",label:"Inscripci\xF3n",value:"FP",help:"De 1 a 12 letras o cifras."},{id:"mode",label:"Acabado",value:"Relieve",choices:["Relieve","Grabado"]},ft(Gn("font","Tama\xF1o de letra",8,4,15,"Altura tipogr\xE1fica nominal."),100),{...Rs,value:3},Gn("depth","Altura o profundidad del texto",.6,.2,2,"Usa un m\xFAltiplo de la altura de capa.")]),qr("viga","Probeta de flexi\xF3n","Contrastar la flecha calculada con la de una barra impresa.",[ft(Gn("length","Longitud total",120,20,300,"Reserva material para el empotramiento o el apoyo."),Bt),ft(Gn("width","Ancho",20,3,60,"Dimensi\xF3n de la secci\xF3n perpendicular al canto."),Bt),{...Rs,value:10}]),qr("puente","Probeta de puentes y voladizos","Comparar una luz libre y una cara inclinada con la impresi\xF3n real.",[Gn("span","Luz del puente",25,5,60,"Distancia libre entre pilares."),{...Rs,label:"Altura libre",value:12,min:6,max:30,antes:30},Gn("angle","\xC1ngulo desde la vertical (\xB0)",45,15,65,"Inclinaci\xF3n de la cara externa.",1)]),..._0,...p0,qr("calibre","Galga de holguras","Comparar diez encajes con un pasador de \xD8 5 mm.",[Gn("height","Espesor de la galga",4,2,8,"Imprime la galga y el pasador en la misma placa.")])],en=(n,e)=>n==="libre"?B0(e):gn.find(t=>t.id===n);function pa(n){return Object.fromEntries(n.params.map(e=>[e.id,e.value]))}var hc=(n,e)=>({...Object.fromEntries(n.params.filter(t=>t.nueva).map(t=>[t.id,t.value])),...e});function k0(n,e){for(let i of n.params){let r=e[i.id];typeof i.value=="number"&&(Number.isFinite(r)||Je(i.id,"Revisa "+i.label+". Introduce un n\xFAmero entre "+le(i.min)+" y "+le(i.max)+"."),(r<i.min||r>i.max)&&Je(i.id,"Revisa "+i.label+". Valor introducido: "+le(r)+". El intervalo permitido es de "+le(i.min)+" a "+le(i.max)+"."+(i.motivo?" "+i.motivo:"")),i.step===1&&!Number.isInteger(r)&&Je(i.id,i.label+" requiere un entero. Has indicado "+le(r)+".")),i.choices&&!i.choices.includes(r)&&Je(i.id,i.label+". Elige "+i.choices.join(" / ")+"."),/(^|_)text$/.test(i.id)&&(typeof r!="string"||!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{1,12}$/.test(r)||!r.trim())&&Je(i.id,n.id!=="llavero"?i.label+" admite de 1 a 12 letras, cifras, espacios o guiones y debe contener alg\xFAn car\xE1cter visible.":"La inscripci\xF3n admite de 1 a 12 letras, cifras, espacios o guiones y debe contener alg\xFAn car\xE1cter visible. Longitud introducida: "+(r?.length??0)+".")}if(n.id==="libre")return O0(e);g0(n.id,e);let t=e.outer??e.flat;if(t<=e.bore&&Je("bore "+(e.outer===void 0?"flat":"outer"),"El taladro de "+le(e.bore)+" mm debe ser menor que la dimensi\xF3n exterior de "+le(t)+" mm."),n.id==="placa"){e.sink<e.bore&&Je("sink bore","El avellanado de "+le(e.sink)+" mm debe medir al menos "+le(e.bore)+" mm, el di\xE1metro del taladro."),e.sink>=e.pitch&&Je("sink pitch","El avellanado de "+le(e.sink)+" mm debe ser menor que el paso de "+le(e.pitch)+" mm para separar los asientos.");let i=(e.sink-e.bore)/2;i>=e.height&&Je("sink bore height","El asiento alcanza "+le(i)+" mm de profundidad y el espesor es "+le(e.height)+" mm. Debe quedar un tramo cil\xEDndrico.")}e.mode==="Grabado"&&e.depth>=e.height&&Je("depth height mode","El grabado de "+le(e.depth)+" mm debe ser menos profundo que el espesor de "+le(e.height)+" mm.")}var Hn={puenteLibre:10,puente:20,repisa:1.5,soporte:10,isla:.5,apoyo:5,vuelco:.025,separacion:5},Cd=.05,Rd=.25,G0=Math.SQRT1_2+.0125,Id={"+Z":[0,0,1],"-Z":[0,0,-1],"+Y":[0,1,0],"-Y":[0,-1,0],"+X":[1,0,0],"-X":[-1,0,0]},Co="+Z",N_=n=>[Math.cos(n*Math.PI/180),Math.sin(n*Math.PI/180),0],Pd={"30\xB0":30,"210\xB0":210,"150\xB0":150,"330\xB0":330},O_=n=>Object.hasOwn(Id,n)?Id[n]:Object.hasOwn(Pd,n)?N_(Pd[n]):null,U_=(n,e)=>[...Object.keys(Id),...n==="libre"&&e?.base==="Hex\xE1gono"?Object.keys(Pd):[]],F_={"+Z":"inferior","-Z":"superior","+Y":"frontal","-Y":"trasera","+X":"izquierda","-X":"derecha"},B_={"+Z":"inferior","-Z":"superior","+Y":"lado 1","150\xB0":"lado 2","210\xB0":"lado 3","-Y":"lado 4","330\xB0":"lado 5","30\xB0":"lado 6","+X":"arista izquierda","-X":"arista derecha"},W0=(n,e,t)=>(e==="libre"&&t?.base==="Hex\xE1gono"?B_:F_)[n],q0=n=>n==="bisagra",Ro=n=>["bisagra","puente"].includes(n)?"siempre":n==="viga"?"ensayo":"",z_={carril:["+Z","-Z"],abrazadera:["+Z","-Z"]},Dd=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],H0=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function fc(n){let e=O_(n),t=e[2]<-.5||e[0]<-1e-9||Math.abs(e[0])<1e-9&&e[1]<-.5,i=t?e.map(a=>-a||0):e,r=i[2]>.5?[1,0,0]:(a=>a.map(o=>o/Math.hypot(...a)))(Dd([0,0,1],i)),s=Dd(i,r);return t?[r,s.map(a=>-a||0),e]:[r,s,i]}var k_=[["+Z","-Z"],["+Y","-Y"],["+X","-X"],["30\xB0","210\xB0"],["330\xB0","150\xB0"]];function G_({vertices:n,normals:e,triangles:t}){let i=new Uint8Array(t.length/3);for(let r=0;r<t.length;r+=3){let[s,a,o]=[t[r]*3,t[r+1]*3,t[r+2]*3],l=Dd([n[a]-n[s],n[a+1]-n[s+1],n[a+2]-n[s+2]],[n[o]-n[s],n[o+1]-n[s+1],n[o+2]-n[s+2]]),c=Math.hypot(...l);c>1e-12&&[s,a,o].every(u=>(l[0]*e[u]+l[1]*e[u+1]+l[2]*e[u+2])/c/Math.hypot(e[u],e[u+1],e[u+2])>.99999)&&(i[r/3]=1)}return i}function H_(n){let e=n.reduce((u,d)=>u+d.vertices.length,0),t=n.reduce((u,d)=>u+d.triangles.length,0),i=new Float64Array(e),r=new Uint32Array(t),s=new Uint8Array(t/3),a=0,o=0;for(let u of n){i.set(u.vertices,a);for(let d=0;d<u.triangles.length;d++)r[o+d]=u.triangles[d]+a/3;s.set(u.planas||G_(u),o/3),a+=u.vertices.length,o+=u.triangles.length}let l=0,c=[0,0,0];for(let u=0;u<t;u+=3){let[d,f,p]=[r[u]*3,r[u+1]*3,r[u+2]*3],m=(i[d]*(i[f+1]*i[p+2]-i[f+2]*i[p+1])+i[d+1]*(i[f+2]*i[p]-i[f]*i[p+2])+i[d+2]*(i[f]*i[p+1]-i[f+1]*i[p]))/6;l+=m;for(let x=0;x<3;x++)c[x]+=m*(i[d+x]+i[f+x]+i[p+x])/4}return{V:i,T:r,plana:s,volumen:l,centro:c.map(u=>u/l)}}function pc(n,e){let t=new Float64Array(n.length),[i,r,s]=e;for(let a=0;a<n.length;a+=3){let o=n[a],l=n[a+1],c=n[a+2];t[a]=i[0]*o+i[1]*l+i[2]*c,t[a+1]=r[0]*o+r[1]*l+r[2]*c,t[a+2]=s[0]*o+s[1]*l+s[2]*c}return t}function V_(n){let e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(let i=0;i<n.length;i+=3)for(let r=0;r<3;r++){let s=n[i+r];s<e[r]&&(e[r]=s),s>t[r]&&(t[r]=s)}return{lo:e,hi:t,tam:t.map((i,r)=>i-e[r])}}var W_=n=>n<=64?.25:.5*Math.ceil(n/260);function q_(n,{T:e,plana:t},i){let{lo:r,hi:s,tam:a}=V_(n),o=W_(Math.max(a[0],a[1])),l=Math.ceil(a[0]/o-1e-6)+2,c=Math.ceil(a[1]/o-1e-6)+2,u=(r[0]+s[0])/2-(l-1)*o/2,d=(r[1]+s[1])/2-(c-1)*o/2,f=65536,p=0,m=new Uint32Array(f),x=new Float32Array(f),h=new Float32Array(f),g=new Uint8Array(f),y=()=>{let T=(P,U)=>{let R=new P(f*2);return R.set(U),R};m=T(Uint32Array,m),x=T(Float32Array,x),h=T(Float32Array,h),g=T(Uint8Array,g),f*=2},S=new Uint32Array(l*c+1);for(let T=0;T<e.length;T+=3){let P=e[T]*3,U=e[T+1]*3,R=e[T+2]*3,W=n[P],B=n[P+1],G=n[P+2],Z=n[U]-W,Q=n[U+1]-B,D=n[U+2]-G,M=n[R]-W,F=n[R+1]-B,H=n[R+2]-G,J=Q*H-D*F,$=D*M-Z*H,he=Z*F-Q*M,Fe=Math.hypot(J,$,he);if(Fe<1e-12||Math.abs(he)<1e-7*Fe)continue;let Ae=n[U+1],Le=n[R+1],ze=Math.min(B,Ae,Le),ce=Math.max(B,Ae,Le);for(let ye=Math.max(0,Math.ceil((ze-d)/o));ye<c;ye++){let xe=d+ye*o;if(xe>ce)break;let Y=1/0,re=-1/0;for(let ge=0;ge<3;ge++){let se=ge===0?P:ge===1?U:R,Ne=ge===0?U:ge===1?R:P;if(n[se+1]>xe==n[Ne+1]>xe)continue;if(n[se+1]>n[Ne+1]||n[se+1]===n[Ne+1]&&n[se]>n[Ne]){let Xe=se;se=Ne,Ne=Xe}let be=n[se]+(n[Ne]-n[se])*(xe-n[se+1])/(n[Ne+1]-n[se+1]);be<Y&&(Y=be),be>re&&(re=be)}if(re!==-1/0)for(let ge=Math.max(0,Math.ceil((Y-u)/o));ge<l;ge++){let se=u+ge*o;if(se>=re)break;p===f&&y();let Ne=ye*l+ge;m[p]=Ne,x[p]=G-(J*(se-W)+$*(xe-B))/he-r[2],h[p]=he/Fe,g[p]=t[T/3],p++,S[Ne+1]++}}}for(let T=0;T<l*c;T++)S[T+1]+=S[T];let _=new Uint32Array(p),b=S.slice(0,l*c);for(let T=0;T<p;T++){let P=b[m[T]]++,U=S[m[T]];for(;P>U&&(x[_[P-1]]>x[T]||x[_[P-1]]===x[T]&&h[_[P-1]]>0&&h[T]<0);)_[P]=_[P-1],P--;_[P]=T}let C=new Uint32Array(l*c+1),v=new Float32Array(p),A=new Float32Array(p),z=new Float32Array(p),I=new Float32Array(p),O=new Uint8Array(p),X=new Uint8Array(p),L=0;for(let T=0;T<l*c;T++){C[T]=L;let P=0;for(let U=S[T];U<S[T+1];U++){let R=_[U];h[R]<0?P++===0&&(i&&L>C[T]&&x[R]-A[L-1]<=i?L--:(v[L]=x[R],z[L]=-h[R],O[L]=g[R])):P&&--P===0&&(A[L]=x[R],I[L]=h[R],X[L]=g[R],L++)}}return C[l*c]=L,{nx:l,ny:c,ox:u,oy:d,paso:o,tam:a,lo:r,ini:C,n:L,z0:v,z1:A,n0:z,n1:I,p0:O,p1:X}}var V0=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];function X_(n,e,t){let{nx:i,ny:r,paso:s,ini:a,n:o}=n,l=n.tam[2],c=new Float32Array(o),u=new Float32Array(o),d=new Float32Array(o),f=new Uint8Array(o);if(!e)c.set(n.z0.subarray(0,o)),u.set(n.z1.subarray(0,o)),d.set(n.n0.subarray(0,o)),f.set(n.p0.subarray(0,o));else for(let L=0;L<i*r;L++)for(let T=a[L],P=a[L+1]-1;T<a[L+1];T++,P--)c[T]=l-n.z1[P],u[T]=l-n.z0[P],d[T]=n.n1[P],f[T]=n.p1[P];let p=V0.map(([L,T])=>{let P=new Float32Array(o),U=L+T*i,R=(L&&T?Math.SQRT2:1)*s,W=1.2*R+Cd,B=U>0;for(let G=0;G<i*r;G++){let Z=B?i*r-1-G:G;for(let Q=a[Z];Q<a[Z+1];Q++){let D=c[Q];if(D<=Rd)continue;let M=Math.max(D-R,Rd),F=Z+U,H=-1,J=W,$=!1;for(let he=a[F];he<a[F+1];he++){if(c[he]<=M+.001&&u[he]>M){$=!0;break}let Fe=Math.abs(c[he]-D);Fe<=J&&(J=Fe,H=he)}P[Q]=$?R/2:H<0?-R/2:P[H]>0?P[H]+R:P[H]-R}}return P}),m=s*s,x=e?-1:1,h=0,g=0,y=0,S=0,_=0,b=0,C=1/0,v=0,A=[],z=new Map,I=new Uint8Array(o);for(let L=0;L<r;L++)for(let T=L*i,P=0;P<i;P++,T++)for(let U=a[T];U<a[T+1];U++){let R=c[U];if(R<=Rd){if(R<=Cd&&f[U]&&d[U]>.9999){b++;let Z=n.ox+P*s,Q=x*(n.oy+L*s),D=z.get(Q);D?(Z<D[0]&&(D[0]=Z),Z>D[1]&&(D[1]=Z)):z.set(Q,[Z,Z])}continue}let W=!0;for(let Z of p)if(Z[U]>0){W=!1;break}if(W&&(I[U]=1),d[U]<=G0)continue;let B=1/0,G=1/0;for(let Z=0;Z<8;Z+=2){let Q=p[Z][U],D=p[Z+1][U],M=Math.abs(Q)+Math.abs(D);Q>0&&D>0?M<B&&(B=M):(Q>0||D>0)&&M<G&&(G=M)}B<=Hn.puente+.01?(g++,B>S&&(S=B)):G<=Hn.repisa+.01?y++:(h++,R<C&&(C=R),R>v&&(v=R),A.push(n.ox+P*s,x*(n.oy+L*s),R))}for(let L=0;L<i*r;L++)for(let T=a[L];T<a[L+1];T++)if(I[T]===1){let P=[[L,T]];I[T]=2;let U=!1,R=0;for(;R<P.length;){let[W,B]=P[R++];for(let[G,Z]of V0){let Q=W+G+Z*i,D=1.2*(G&&Z?Math.SQRT2:1)*s+Cd;for(let M=a[Q];M<a[Q+1];M++)Math.abs(c[M]-c[B])<=D&&(I[M]?I[M]===1&&(I[M]=2,P.push([Q,M])):U=!0)}}if(!U){_+=P.length;for(let[W,B]of P)if(d[B]<=G0){let G=W%i,Z=(W-G)/i,Q=c[B];Q<C&&(C=Q),Q>v&&(v=Q),A.push(n.ox+G*s,x*(n.oy+Z*s),Q)}}}let O=[t[0],t[1]],X=j_(z,O);return{tam:n.tam.slice(),paso:s,suelo:e?-n.lo[2]-l:n.lo[2],soporte:h*m,isla:_*m,puente:g*m,repisa:y*m,luz:S,apoyo:b*m,...X,bajo:A.length?C:null,alto:A.length?v:null,zona:Float32Array.from(A)}}var X0=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]);function j0(n){let e=n.sort((i,r)=>i[0]-r[0]||i[1]-r[1]),t=i=>{let r=[];for(let s of i){for(;r.length>1&&X0(r.at(-2),r.at(-1),s)<=1e-9;)r.pop();r.push(s)}return r.pop(),r};return[...t(e),...t([...e].reverse())]}function j_(n,e){let t=j0([...n].flatMap(([r,[s,a]])=>s===a?[[s,r]]:[[s,r],[a,r]]));if(t.length<3)return{margen:-1};let i=1/0;return t.forEach((r,s)=>{let a=t[(s+1)%t.length];i=Math.min(i,X0(r,a,e)/Math.hypot(a[0]-r[0],a[1]-r[1]))}),{margen:i}}function Y_(n,e,t=0){let i={};for(let[r,s]of k_){if(!e.includes(r)&&!e.includes(s))continue;let a=fc(r),o=pc(n.V,a),l=q_(o,n,t);for(let[c,u]of[[r,!1],[s,!0]])if(e.includes(c)){let d=fc(c),f=[H0(d[0],n.centro),H0(d[1],n.centro)];i[c]={clave:c,...X_(l,u,f)}}}return Object.fromEntries(e.map(r=>[r,i[r]]))}var ir=n=>n.soporte>=Hn.soporte||n.isla>=Hn.isla?Math.max(n.soporte,n.isla):0,ga=n=>!ir(n)&&n.soporte>=1,Y0=n=>n.apoyo>=Hn.apoyo&&n.margen>=Hn.vuelco*n.tam[2],Ld=n=>n.tam[2]>=60&&n.tam[2]>4*Math.min(n.tam[0],n.tam[1]);function ma(n,[e,t],i=0){let r=s=>{let[a,o,l,c]=dc(n,s);return l-a<=e+.001&&c-o<=t+.001};if(r(i))return i;if(r(i+90))return(i+90)%360;for(let s=1;s<90;s++)for(let a of[i+s,i-s])if(r(a))return(a+360)%360;return null}function dc(n,e){let t=e*Math.PI/180,i=e%90?Math.cos(t):Math.round(Math.cos(t)),r=e%90?Math.sin(t):Math.round(Math.sin(t)),s=1/0,a=1/0,o=-1/0,l=-1/0;for(let[c,u]of n){let d=c*i-u*r,f=c*r+u*i;d<s&&(s=d),d>o&&(o=d),f<a&&(a=f),f>l&&(l=f)}return[s,a,o,l]}var Nd=(n,e)=>[[0,0],[n,0],[n,e],[0,e]];function $_(n,{cabe:e=()=>!0,carga:t=null}={}){let i=n[Co],r=f=>f.some(p=>p===i),s=Object.values(n),a=[],o=(f,p)=>{!p.length||p.length===s.length||(r(s)&&!r(p)&&a.push(f),s=p)};o("cabe",s.filter(e)),o("vuelca",s.filter(Y0));let l=s.filter(f=>!ir(f));if(l.length)o("soportes",l);else if(r(s)){let f=s.filter(m=>ir(m)<ir(i)/2&&m.apoyo>=i.apoyo/2),p=Math.min(...f.map(ir));o("menos",f.length?f.filter(m=>ir(m)<=p*1.1):[i])}else{let f=Math.min(...s.map(ir));o("menos",s.filter(p=>ir(p)<=f*1.1))}o("estrecha",s.filter(f=>!Ld(f))),t&&o("carga",s.filter(f=>t.includes(f.clave)));let c=Math.min(...s.map(f=>f.puente)),u=Math.max(5,.02*i.tam[0]*i.tam[1]);o("puentes",s.filter(f=>f.puente<=c+u||f===i&&(f.luz<=Hn.puenteLibre+.01||f.puente<=2*c)));let d=Math.min(...s.map(f=>f.tam[2]));return o("altura",s.filter(f=>f.tam[2]<=d+Math.max(.5,.1*d))),{clave:r(s)?Co:s[0].clave,motivo:a[0]||""}}var Z_=(n,e)=>q0(n)?[{nombre:"Bisagra montada",mallas:e.map((t,i)=>i)}]:e.map((t,i)=>({nombre:t,mallas:[i]}));function $0(n,e,t){return Z_(n,t.map(i=>i.name)).map(i=>{let r=H_(i.mallas.map(a=>t[a])),s=Ro(n)==="siempre"?[Co]:U_(n,e);return{...i,...r,medidas:Y_(r,s,q0(n)?1:0),contornos:{}}})}var mc=(n,e)=>n.contornos[e]||=j0((t=>{let i=[];for(let r=0;r<t.length;r+=3)i.push([t[r],t[r+1]]);return i})(pc(n.V,fc(e))));function Z0(n,{id:e,values:t,bed:i,rotation:r=0,postura:s}){let a=(l,c)=>c.tam[2]<=i[2]+.001&&(ma(Nd(c.tam[0],c.tam[1]),i,r)!==null||ma(mc(l,c.clave),i,r)!==null),o=n.map(l=>{let{clave:c,motivo:u}=Ro(e)?{clave:Co,motivo:""}:$_(l.medidas,{cabe:m=>a(l,m),carga:z_[e]}),d=Ro(e)!=="siempre"&&s?.find(m=>m.cuerpo===l.nombre)?.arriba,f=Object.hasOwn(l.medidas,d||"")?d:c,p=l.medidas[f];return{nombre:l.nombre,mallas:l.mallas,clave:f,recomendada:c,manual:f!==c,motivo:u,cabe:a(l,p),giro:fc(f),medidas:Object.values(l.medidas).map(({zona:m,...x})=>({...x,cabe:a(l,x),sostiene:Y0(x),pide:ir(x)})),zona:ir(p)||ga(p)?p.zona:null,volumen:l.volumen}});return{cuerpos:o,...J_(n,o,i,r)}}function J_(n,e,t,i=0){let[r,s]=t,a=Hn.separacion,o=[],l=e.map((x,h)=>{let g=mc(n[h],x.clave),y=x.cabe?ma(g,t,i):null;return y===null&&o.push(h),{i:h,puntos:g,z:n[h].medidas[x.clave].suelo,giros:y===null?[i%360]:[y,...ma(g,t,(y+90)%360)===(y+90)%360?[(y+90)%360]:[]]}}),c=(x,h,g,y)=>{let[S,_]=dc(x.puntos,h);return{cuerpo:x.i,giro:h,x:g-S,y:y-_,z:-x.z||0}};if(!o.length&&e.every(x=>x.clave===Co)&&l.every(x=>x.giros[0]===i%360)){let x=l.map(_=>dc(_.puntos,i)),h=[0,1].map(_=>Math.min(...x.map(b=>b[_]))).concat([2,3].map(_=>Math.max(...x.map(b=>b[_])))),g=h[2]-h[0],y=h[3]-h[1],S=(_,b)=>_[0]-b[2]>=a-.05||b[0]-_[2]>=a-.05||_[1]-b[3]>=a-.05||b[1]-_[3]>=a-.05;if(g<=r+.001&&y<=s+.001&&x.every((_,b)=>x.every((C,v)=>v<=b||S(_,C))))return{placas:[l.map((_,b)=>c(_,i%360,(r-g)/2+x[b][0]-h[0],(s-y)/2+x[b][1]-h[1]))],fuera:o}}let u=x=>e[x.i].nombre,d=l.filter(x=>!o.includes(x.i)),f=null,p=(x,h)=>{let[g,y,S,_]=dc(x.puntos,h);return[S-g,_-y]};for(let x of[h=>h.giros[0],h=>h.giros.at(-1),h=>h.giros.toSorted((g,y)=>p(h,g)[1]-p(h,y)[1])[0],h=>h.giros.toSorted((g,y)=>p(h,g)[0]-p(h,y)[0])[0]]){let h=d.map(y=>{let S=x(y),[_,b]=p(y,S);return{d:y,g:S,w:_,h:b}}).sort((y,S)=>S.h-y.h||S.w-y.w||(u(y.d)<u(S.d)?-1:1)),g=[];for(let y of h){let S=!1;for(let _ of g){for(let b of _)if(b.ancho+a+y.w<=r+.001&&y.h<=b.h+1e-6){b.ancho+=a+y.w,b.l.push(y),S=!0;break}if(!S&&_.reduce((b,C)=>b+C.h+a,0)+y.h<=s+.001&&(_.push({h:y.h,ancho:y.w,l:[y]}),S=!0),S)break}S||g.push([{h:y.h,ancho:y.w,l:[y]}])}(!f||g.length<f.length)&&(f=g)}let m=f.map(x=>{let h=(s-x.reduce((g,y)=>g+y.h+a,-a))/2;return x.flatMap(g=>{let y=(r-g.ancho)/2,S=g.l.map(_=>{let b=c(_.d,_.g,y,h+(g.h-_.h)/2);return y+=_.w+a,b});return h+=g.h+a,S})});for(let x of o){let h=l[x],g=h.giros[0],[y,S]=p(h,g);m.push([c(h,g,(r-y)/2,(s-S)/2)])}return{placas:m,fuera:o}}function Od({vertices:n,triangles:e,normals:t,name:i},r,s){let a=s.giro*Math.PI/180,o=s.giro%90?Math.cos(a):Math.round(Math.cos(a)),l=s.giro%90?Math.sin(a):Math.round(Math.sin(a)),[c,u,d]=r.giro,f=[c.map((x,h)=>x*o-u[h]*l),c.map((x,h)=>x*l+u[h]*o),d],p=[s.x,s.y,s.z],m=pc(n,f);for(let x=0;x<m.length;x++){let h=x%3,g=m[x]+p[h];m[x]=h===2&&Math.abs(g)<.001?0:g}return{name:i,vertices:m,triangles:e,...t?{normals:pc(t,f)}:{},giro:f,origen:p}}var tn=(n,e,t,i=!1)=>({s:[n,e,t],redonda:i}),gc=n=>[tn(n.length,n.width,n.height)],J0=n=>({...n,lados:!0}),K0=n=>n.mount==="Orejetas"?16:0,K_={casquillo:n=>[tn(n.outer,n.outer,n.height,!0)],arandela:n=>[tn(n.outer,n.outer,n.height,!0)],hex:n=>[J0(tn(n.flat,2*n.flat/Math.sqrt(3),n.height))],placa:n=>[tn(n.cols*n.pitch,n.rows*n.pitch,n.height)],llavero:n=>{let e=ia(n.text,n.font);return[tn(e.w+14,Math.max(12,e.l+6),n.height+(n.mode==="Relieve"?n.depth:0))]},viga:gc,escuadra:gc,organizador:gc,corredera:gc,puente:n=>[tn(n.span+8+n.height*Math.tan(n.angle*Math.PI/180),10,n.height+4)],abrazadera:n=>{let e=n.tube/2+n.gap,t=e+n.wall;return[tn(2*t,t+Math.sqrt(t*t-(.55*e)**2),n.width)]},caja:n=>[tn(n.length+K0(n),n.width,n.height)],carcasa:(n,e)=>{let t=vi(e||[xr()],n.margin,n.wall);return[tn(t.W+K0(n),t.D,n.wall+n.stand+Math.max(...t.parts.map(i=>i.component.h))+n.headroom)]},bisagra:n=>{let e=n.pin/2+n.gap+n.wall;return[tn(2*(e+n.leaf)+n.gap,2*e,n.height)]},engranaje:n=>[n.teeth,n.mate].map(e=>tn(n.module*(e+2),n.module*(e+2),n.height,!0)),termica:n=>{let{W:e,D:t,H:i}=Oi(n);return[tn(e,t+(n.mount==="Orejetas"?17:0),i)]},garita:n=>[tn(n.dia,n.dia,Math.max(n.spacing,n.skirt+n.thick),!0)],carril:n=>[tn(n.rail+2*(n.gap+n.spring),2.8+n.arm+n.lip+n.gap+2.6,n.width)],calibre:n=>[tn(62,25,n.height+.4),tn(5,5,n.height+7,!0)],libre:n=>[n.base==="Cilindro"?tn(n.outer,n.outer,n.height,!0):J0(n.base==="Hex\xE1gono"?tn(2*n.flat/Math.sqrt(3),n.flat,n.height):tn(n.length,n.width,n.height))]},Q_=(n,e,t)=>K_[n](e,t);function Q0({s:[n,e,t],redonda:i,lados:r},s){let a=(o,l,c)=>c<=s[2]+1e-6&&(i?Math.max(o,l)<=Math.min(s[0],s[1])+1e-6:ma(Nd(o,l),s)!==null);return a(n,e,t)||!!r&&(a(n,t,e)||a(e,t,n))}var Fd=(n,e)=>Q_(n.id,{...n.values,...e},n.placements),Ud=(n,e)=>Fd(n,e).flatMap(t=>t.s);function Bd(n,e){if(typeof n.max!="number"||!Object.hasOwn(e.values,n.id))return n.max;let t=Math.round((n.max-n.min)/n.step),i=c=>Math.round((n.min+c*n.step)*1e6)/1e6,r=Fd(e,{[n.id]:n.min}),s=r.map(c=>Q0(c,e.bed)),a=c=>Fd(e,{[n.id]:c}).every((u,d)=>s[d]?Q0(u,e.bed):u.s.every((f,p)=>f<=e.bed[p]+1e-6||f<=r[d].s[p]+1e-6));if(a(n.max))return n.max;let o=0,l=t;for(;l-o>1;){let c=o+l>>1;a(i(c))?o=c:l=c}return i(o)}function eg(n,e,t,i){let r=Math.ceil(Math.max(...Ud(e,{})));return Ud(e,{[n.id]:n.max}).some((a,o)=>Math.abs(a-Ud(e,{[n.id]:n.min})[o])>1e-6)?{min:n.min,max:t}:{min:Math.min(i,Math.max(n.min,-r)),max:Math.max(i,Math.min(t,Math.max(r,n.min+n.step)))}}var tg=n=>"Es lo que cabe en la cama de "+(n.plate==="Personalizada"?"tu impresora":"la "+n.plate)+", de "+n.bed.map(le).join(" \xD7 ")+" mm, girando la pieza si hace falta. Las dem\xE1s cotas tambi\xE9n cuentan.",ng=n=>en(n.id,n.values).params.some(e=>e.antes!==void 0&&Math.abs(n.values[e.id])>e.antes);var Xr=n=>le(Math.round(n*10)/10)+" mm",Io=n=>le(Math.round(n))+" mm\xB2",sg=(n,e)=>{let t=W0(n,e.id,e.values);return t.startsWith("lado")||t.startsWith("arista")?"el "+t:"la cara "+t},ig=(n,e)=>"Apoyada en "+sg(n,e).replace("el arista","la arista"),xc={cabe:"porque as\xED cabe en la impresora",vuelca:"porque en la postura del dise\xF1o se caer\xEDa",soportes:"porque no necesita soportes",menos:"porque necesita menos soporte",estrecha:"porque en la postura del dise\xF1o queda alta y estrecha",carga:"porque as\xED las capas resisten mejor la carga",altura:"porque queda m\xE1s baja y tarda menos"},yc="Es una pieza alta y estrecha: puede despegarse al imprimir. A\xF1ade un borde de adherencia.",rg=n=>(n.alto-n.bajo<1?"a "+Xr(n.bajo):"entre "+le(Math.round(n.bajo*10)/10)+" y "+Xr(n.alto))+" de altura";function eb(n,e){let t=n.medidas.find(c=>c.clave===n.clave),i=n.medidas.find(c=>c.clave==="+Z"),r=[],s=Ro(e.id),a="bien",o=c=>{a="mal",r.push(c)},l=c=>{a==="bien"&&(a="aviso"),r.push(c)};if(s==="siempre"&&e.id==="puente")return r.push("Postura fija: sus voladizos son el ensayo. Impr\xEDmela sin soportes."),t.cabe||o("No cabe en la impresora."),t.sostiene||l("Se apoya en poca superficie. A\xF1ade un borde de adherencia."),{estado:a,frases:r};if(t.cabe||o(n.medidas.some(c=>c.cabe)?"En esta postura no cabe en la impresora.":"No cabe en la impresora en ninguna postura."),s==="siempre"?r.push("Se imprime montada, de una vez y sin girar. La holgura entre sus piezas no lleva soportes."):s==="ensayo"?(n.manual?l:c=>r.push(c))(n.manual?"Has cambiado lo que mide el ensayo: la fuerza ya no act\xFAa igual sobre las capas.":"La postura forma parte del ensayo."):n.manual&&r.push(ig(n.clave,e)+". La has cambiado a mano."),!t.sostiene&&t.cabe&&(n.manual&&n.medidas.some(c=>c.cabe&&c.sostiene)?o:l)(n.manual?"As\xED no se sostiene: se caer\xEDa al imprimir.":"Se apoya en poca superficie. A\xF1ade un borde de adherencia."),t.pide){l("Necesita soportes: "+Io(t.pide)+", "+rg(t)+". Es la zona naranja de la vista.");let c=n.medidas.filter(d=>d.cabe&&d.sostiene);c.some(d=>!d.pide)?n.manual&&r.push("La postura recomendada no los necesita."):n.medidas.length>1&&r.push("Ninguna postura los evita"+(c.every(d=>d.pide>=t.pide*.95)?"; esta es la que menos pide.":n.manual?".":"; las que piden menos se apoyan peor o apenas mejoran."));let u=tb(n,e);u&&r.push(u)}else if(!s&&!n.manual&&t.cabe){let c=ga(t),u=n.motivo==="puentes"?"porque evita un puente de "+Xr(i.luz):xc[n.motivo]||xc.soportes;r.push(ig(n.clave,e)+" "+(c&&u===xc.soportes?"porque casi no necesita soportes":u)+"."+(u===xc.soportes?n.motivo==="soportes"?" En la postura del dise\xF1o pedir\xEDa "+Io(i.pide)+".":"":c?"":" No necesita soportes."))}else ga(t)||r.push("No necesita soportes.");return ga(t)&&l("Quedan "+Io(t.soporte)+" en el aire, "+rg(t)+": m\xEDralos en la previsualizaci\xF3n de Bambu Studio."),t.luz>Hn.puenteLibre+.01&&l("Tiene un puente de "+Xr(t.luz)+": m\xEDralo en la previsualizaci\xF3n de Bambu Studio."),Ld(t)&&l(yc),{estado:a,frases:r}}function tb(n,e){let t=e.values;if(e.id==="garita"){let c=Math.ceil(t.thick+8.81);return"Con un desnivel del alero de 8 mm"+(t.spacing<t.thick+8.81?" y un paso vertical de "+c+" mm":"")+" no har\xEDan falta."}if(e.id==="caja")return t.window>Hn.puente?"Con una ventana de "+Hn.puente+" mm de ancho o menos no har\xEDan falta.":"";if(e.id==="termica")return"Ninguna cota los evita: son las dos repisas donde se apoya la tapa interior.";if(e.id!=="libre"||!n.zona)return"";let i=[];for(let c=0;c<n.zona.length;c+=3*Math.max(1,Math.floor(n.zona.length/3e3)))i.push(nb(n,n.zona[c],n.zona[c+1],n.zona[c+2]));let r={cuantos:0};for(let c of Xt(t)){let u=Dn(t,c),d=Cs(t,u),f=bi(t,u),p=u.rise??u.carve??(u.type==="Pesta\xF1a"?1e3:0),m=Ui(u)?[0,p]:[-1e4,0],x=i.filter(h=>{let g=h.map((b,C)=>b-d.o[C]),[y,S,_]=[d.u,d.v,d.n].map(b=>b[0]*g[0]+b[1]*g[1]+b[2]*g[2]);return _>=m[0]-1&&_<=m[1]+1&&f.some(b=>Math.abs(y-b.x)<=(b.r??b.w/2)+1&&Math.abs(S-b.y)<=(b.r??b.l/2)+1)}).length;x>r.cuantos&&(r={cuantos:x,n:c,o:u})}if((t.bottom==="Redondeo"&&i.filter(c=>c[2]<=t.bottomR).length)>r.cuantos)return n.clave==="+Z"?"Los pide el redondeo del borde inferior: con un chafl\xE1n no har\xEDan falta ah\xED.":"Los pide el redondeo del borde inferior (ahora "+Xr(t.bottomR)+"). Se reducen con menos tama\xF1o.";if(r.cuantos<i.length/4)return"";let{o:a,n:o}=r,l="Los pide sobre todo \xAB"+zt(t,o)+"\xBB. ";return a.type==="Pesta\xF1a"?l+"Se reducen con un gancho menor o cambiando la pesta\xF1a de cara.":a.type==="Texto"&&!Ui(a)||!Ui(a)?l+"Se reducen con un hueco m\xE1s estrecho: hasta "+Hn.puente+" mm se salva como puente.":l+"Se reducen con menos altura (ahora "+Xr(a.rise??a.carve)+"): hasta "+le(Hn.repisa)+" mm no hacen falta."}function nb(n,e,t,i){let r=n.medidas.find(a=>a.clave===n.clave),s=i+r.suelo;return[0,1,2].map(a=>n.giro[0][a]*e+n.giro[1][a]*t+n.giro[2][a]*s)}function ib(n){return[...n.cabe?n.sostiene?[n.pide?"soportes "+Io(n.pide):ga(n)?Io(n.soporte)+" en el aire":n.luz>Hn.puenteLibre+.01?"puente de "+Xr(n.luz):"sin soportes"]:["no se sostiene"]:["no cabe"],Xr(n.tam[2])+" de alto"].join(" \xB7 ")}function rb(n,e,t){if(t!=="X1 / P1")return!1;let i=[[0,0],[18,0],[18,28],[0,28]];return n.some(r=>{let s=r.giro*Math.PI/180,a=Math.cos(s),o=Math.sin(s),l=e[r.cuerpo].map(([u,d])=>[u*a-d*o+r.x,u*o+d*a+r.y]);return[[1,0],[0,1],...l.map((u,d)=>{let f=l[(d+1)%l.length];return[f[1]-u[1],u[0]-f[0]]})].every(([u,d])=>{let f=l.map(([m,x])=>m*u+x*d),p=i.map(([m,x])=>m*u+x*d);return Math.min(...f)<Math.max(...p)-1e-6&&Math.min(...p)<Math.max(...f)-1e-6})})}function ag(n,e){let t=Z0(n,e),i=t.cuerpos.map((r,s)=>mc(n[s],r.clave));for(let r of t.cuerpos){r.texto=eb(r,e);for(let s of r.medidas)s.resumen=ib(s),s.cara=sg(s.clave,e)}for(let r of t.placas.flat())!t.fuera.includes(r.cuerpo)&&r.giro!==(e.rotation||0)%360&&t.cuerpos[r.cuerpo].texto.frases.push("Girada "+le(r.giro)+"\xB0 sobre la cama para que quepa.");return t.esquinas=t.placas.map(r=>rb(r,i,e.plate)),t}var Pt=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i},sb={bien:["\u2713","Bien"],aviso:["\u25B2","Atenci\xF3n"],mal:["\u2717","Problema"]};function og({host:n,cambiar:e,verPlaca:t,verZona:i}){let r=Pt("section","para-imprimir");r.id="paraImprimir",r.setAttribute("aria-labelledby","tituloImprimir");let s=Pt("h3",void 0,"Para imprimir"),a=Pt("div","placas"),o=Pt("button",void 0,"\u2039"),l=Pt("strong"),c=Pt("button",void 0,"\u203A"),u=Pt("div");s.id="tituloImprimir",o.setAttribute("aria-label","Placa anterior"),c.setAttribute("aria-label","Placa siguiente"),l.setAttribute("role","status"),o.onclick=()=>t(-1),c.onclick=()=>t(1),a.append(o,l,c);let d=Pt("div","cabecera");d.append(s,a),r.append(d,u),n.append(r);let f="";function p(){r.setAttribute("aria-busy","true"),a.hidden=!0,u.replaceChildren(Pt("p",void 0,"Buscando la mejor postura\u2026"))}function m(g,y){let S=document.activeElement?.closest?.("#paraImprimir")&&document.activeElement.dataset.foco;r.setAttribute("aria-busy","false"),a.hidden=g.placas.length<2,l.textContent="Placa "+(y+1)+" de "+g.placas.length,o.disabled=y===0,c.disabled=y===g.placas.length-1;let _=[];for(let b of g.placas[y]){let C=g.cuerpos[b.cuerpo],v=_.find(A=>A.c.clave===C.clave&&A.c.texto.frases.join()===C.texto.frases.join()&&A.c.medidas.every((z,I)=>z.resumen===C.medidas[I].resumen));v?v.nombres.push(C.nombre):_.push({c:C,nombres:[C.nombre]})}u.replaceChildren(..._.map(b=>h(b,g)),...g.esquinas[y]?[x("Ocupa la esquina delantera izquierda, de 18 \xD7 28 mm, donde la X1 y la P1 no imprimen. Mu\xE9vela o g\xEDrala en Bambu Studio.")]:[]),S&&u.querySelector('[data-foco="'+CSS.escape(S)+'"]')?.focus()}let x=g=>Pt("p","aviso-cota",g);function h({c:g,nombres:y},S){y.sort((T,P)=>T.localeCompare(P,"es",{numeric:!0}));let _=Pt("div","postura"),b=y.length>1?y.slice(0,-1).join(", ")+" y "+y.at(-1):y[0],[C,v]=sb[g.texto.estado],[A,...z]=g.texto.frases;_.dataset.estado=g.texto.estado;let I=Pt("div","actions"),O;S.cuerpos.length>1&&_.append(Pt("h4",void 0,b));let X=Pt("p","titular"),L=Pt("span","marca",C);if(L.setAttribute("role","img"),L.setAttribute("aria-label",v),X.append(L,Pt("span",void 0,A)),_.append(X),z.length&&_.append(Pt("p","detalle",z.join(" "))),g.zona){let T=Pt("button",void 0,"Ver la zona");T.dataset.foco="zona-"+y[0],T.onclick=i,I.append(T)}if(g.medidas.length>1){let T=Pt("details"),P=Pt("summary",void 0,"Comparar y cambiar la postura"),U=Pt("fieldset"),R=Pt("legend",void 0,"Cara que va sobre la cama");P.dataset.foco="abrir-"+y[0],T.open=f===y[0],T.ontoggle=()=>{T.isConnected&&(f=T.open?y[0]:f===y[0]?"":f)},U.append(R);for(let W of g.medidas){let B=Pt("label"),G=Pt("input"),Z=Pt("span",void 0,W.cara.replace(/^(la cara|el arista|el) /,"").replace(/^./,D=>D.toUpperCase())),Q=Pt("small",void 0,W.resumen);G.type="radio",G.name="postura-"+y[0],G.checked=W.clave===g.clave,G.dataset.foco="p-"+y[0]+W.clave,G.onchange=()=>e(y,W.clave===g.recomendada?null:W.clave),W.clave===g.recomendada&&Z.append(Pt("em",void 0," \xB7 recomendada")),B.append(G,Z,Q),U.append(B)}if(T.append(P,U),g.manual){let W=Pt("button",void 0,"Volver a la recomendada");W.dataset.foco="abrir-"+y[0],W.onclick=()=>e(y,null),I.append(W)}O=T}return I.childElementCount&&_.append(I),O&&_.append(O),_}return{esperar:p,mostrar:m}}var Bi={"X1 / P1":[256,256,256],A1:[256,256,256],"A1 mini":[180,180,180],"H2D \xB7 una boquilla":[325,320,325]},cg=1e5,ab=new Set(["rows","cols","teeth","mate","count"]);function Is(n){let e=n.id.replace(/^op\d+_/,"");return["angle","pressure","ventA","wallA","ang"].includes(e)?"deg":ab.has(e)?"1":typeof n.value=="number"?"mm":null}function ug(n){return{schema:1,units:"mm",templateRevision:1,id:n.id,values:pa(n),...n.id==="carcasa"?{placements:[xr()]}:{},plate:"X1 / P1",bed:[...Bi["X1 / P1"]],rotation:0,tolerance:.2,nozzle:.4,layer:.2,material:"PLA"}}var Po=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),vc=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t;function jt(n,e,t){if(!n)throw new Error(e+" \xB7 "+t)}function ob(n,e){if(n==="caja"&&vo(n,e,e.length,e.width),n==="caja"&&e.pcb==="Cuatro postes"){let t=e.length-2*e.wall-5,i=e.width-2*e.wall-5;e.pitchX>t&&Je("pitchX length wall pcb","El paso X de "+le(e.pitchX)+" mm supera los "+le(t)+" mm disponibles para los postes."),e.pitchY>i&&Je("pitchY width wall pcb","El paso Y de "+le(e.pitchY)+" mm supera los "+le(i)+" mm disponibles para los postes."),e.wall+e.stand+3>=e.height&&Je("stand height wall pcb","Fondo, poste y reserva suman "+le(e.wall+e.stand+3)+" mm. Deben quedar por debajo de "+le(e.height)+" mm.")}if(n==="caja"&&e.window>0&&(e.window>=e.width-2*e.wall&&Je("window width wall","La ventana de "+le(e.window)+" mm debe ser menor que el ancho interior de "+le(e.width-2*e.wall)+" mm."),e.windowH>e.height-3*e.wall&&Je("windowH height wall window","La altura de ventana es "+le(e.windowH)+" mm. El m\xE1ximo con este fondo y paredes es "+le(e.height-3*e.wall)+" mm.")),n==="engranaje"){let t=Math.min(e.teeth,e.mate),i=pd(e).minTeeth;t<i&&Je("teeth mate pressure","La rueda menor tiene "+t+" dientes. Con "+e.pressure+"\xB0 se necesitan al menos "+i+".");let r=e.shaft/2,s=r+(e.key==="Chavetero"?e.keyD:0)+1,a=e.module*(t/2-1.25);s>=a&&Je("shaft keyD key module teeth mate","El alojamiento necesita "+le(s)+" mm de radio. Debe quedar por debajo del radio de pie de "+le(a)+" mm."),e.key==="Eje en D"&&e.keyD>=r&&Je("keyD shaft key","El plano D de "+le(e.keyD)+" mm debe ser menos profundo que el radio del eje de "+le(r)+" mm.")}}var lg=n=>typeof n=="string"&&!!en(n);function ti(n){if(jt(Po(n),"Dise\xF1o","Se esperaba un objeto JSON de Cotas3D."),n.format==="cotas3d-reto-1")throw new Error("Has elegido un reto docente. \xC1brelo en Ejercicios o elige el JSON de una pieza.");n.pieza_id!==void 0&&(jt(lg(n.id)&&n.cad==="freecad"&&typeof n.pieza_id=="string"&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(n.pieza_id),"pieza_id","Identidad CAD no v\xE1lida."),jt(n.revision_cad===void 0||Number.isInteger(n.revision_cad)&&n.revision_cad>=0,"revision_cad","Revisi\xF3n CAD no v\xE1lida.")),jt(n.schema===1,"schema","Se admite la versi\xF3n 1 del formato de dise\xF1o."),jt(n.units===void 0||n.units==="mm","units","Las longitudes del dise\xF1o deben expresarse en mm."),jt(n.templateRevision===void 0||n.templateRevision===1,"templateRevision","Revisi\xF3n geom\xE9trica desconocida."),jt(lg(n.id),"id","Plantilla desconocida. Elige una de las 19 plantillas o una pieza nueva."),jt(Po(n.values),"values","Faltan las cotas de la plantilla.");let e=en(n.id,n.values);n={...n,values:hc(e,n.values)};for(let t of e.params){let i=n.values[t.id],r="values."+t.id;jt(Object.hasOwn(n.values,t.id),r,"Falta "+t.label+".")}if(k0(e,n.values),ob(e.id,n.values),jt(typeof n.plate=="string"&&(Object.hasOwn(Bi,n.plate)||n.plate==="Personalizada"),"plate","Impresora desconocida."),jt(Array.isArray(n.bed)&&n.bed.length===3&&n.bed.every(t=>vc(t,10,1e3)),"bed","Indica tres dimensiones entre 10 y 1000 mm."),jt(vc(n.rotation,0,360),"rotation","El giro de impresi\xF3n debe estar entre 0 y 360\xB0."),jt(vc(n.tolerance,0,1),"tolerance","La holgura diametral debe estar entre 0 y 1 mm."),jt([.2,.4,.6,.8].includes(n.nozzle),"nozzle","Selecciona una boquilla de 0.2, 0.4, 0.6 o 0.8 mm."),jt(vc(n.layer,.05,.6),"layer","Indica una altura de capa entre 0.05 y 0.6 mm."),jt(["PLA","PETG","ABS/ASA","TPU"].includes(n.material),"material","Material de impresi\xF3n desconocido."),n.postura!==void 0&&(jt(Array.isArray(n.postura)&&n.postura.length<=40&&n.postura.every(t=>Po(t)&&typeof t.cuerpo=="string"&&t.cuerpo.length>0&&t.cuerpo.length<=60&&typeof t.arriba=="string"&&/^([+-][XYZ]|(30|150|210|330)°)$/.test(t.arriba)),"postura","La postura de impresi\xF3n no es v\xE1lida."),n.postura=n.postura.map(({cuerpo:t,arriba:i})=>({cuerpo:t,arriba:i}))),n.id==="carcasa"){jt(Array.isArray(n.placements),"placements","Falta la lista de componentes medidos.");for(let[r,s]of n.placements.entries()){jt(Po(s)&&Po(s.component),"placements["+r+"]","Falta la ficha del componente.");let a=s.component;jt(a.id===void 0||typeof a.id=="string","placements["+r+"].component.id","El identificador debe ser texto."),jt(a.window===void 0||typeof a.window=="boolean","placements["+r+"].component.window","Usa verdadero o falso.")}let{W:t,D:i}=vi(n.placements,n.values.margin,n.values.wall);vo(n.id,n.values,t,i)}return{...n,...n.id==="libre"?{values:da(n.values)}:{},bed:[...Bi[n.plate]??n.bed]}}function hg(n){jt(new TextEncoder().encode(n).length<=cg,"Archivo","El dise\xF1o supera 100 kB.");let e;try{e=JSON.parse(n.replace(/^\uFEFF/,""))}catch{throw new Error("El archivo no contiene JSON v\xE1lido. Comprueba que se ha descargado completo.")}return ti(e)}function zd(n){let e=ti(n),t=JSON.stringify({...e,units:"mm",templateRevision:1},null,2);return jt(new TextEncoder().encode(t).length<=cg,"Archivo","El dise\xF1o supera 100 kB al guardarse."),t}import{PROJECT as dg}from"./js/config.js";var _c=/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(dg.goatCounterSite);function Ps(n,e=!0){if(!_c||!navigator.onLine||navigator.doNotTrack==="1")return;let t=new URLSearchParams({p:n,e:e?"1":"0",rnd:String(Math.random())}),i=new Image;i.referrerPolicy="no-referrer",i.src="https://"+dg.goatCounterSite+".goatcounter.com/count?"+t}var Og=f_(Ng(),1);var Ug=["plate","rotation","layer","nozzle","material","tolerance"];function Fg(n,e){let t=en(n.id,n.values),i=n.id==="libre"?w0(n.values):Object.fromEntries(t.params.filter(o=>n.values[o.id]!==o.value).map(o=>[o.id,n.values[o.id]])),r={id:n.id,values:i,...Object.fromEntries(Ug.map(o=>[o,n[o]]))};n.pieza_id&&n.cad&&(r.pieza_id=n.pieza_id,r.cad=n.cad,Number.isInteger(n.revision_cad)&&(r.revision_cad=n.revision_cad)),n.analysis&&(r.analysis=Mc(n.analysis)),n.plate==="Personalizada"&&(r.bed=n.bed),n.id==="carcasa"&&(r.placements=n.placements),n.postura&&(r.postura=n.postura);let s=new TextEncoder().encode(JSON.stringify(r));if(s.length>9e3)throw Error("El dise\xF1o es demasiado grande para un enlace. Comp\xE1rtelo en JSON.");let a=new URL("./",e);return a.hash="d1="+btoa(String.fromCharCode(...s)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,""),a.href}function Mc(n){return Object.fromEntries(["up","fill","loops","density","flow","delay","skins","L","a","b","h","F","target","support","mat","axis","designMaterial"].filter(t=>typeof n?.[t]=="string"&&n[t].length<=40).map(t=>[t,n[t]]))}function Bg(n,e,t){if(!n.startsWith("#d1="))return null;if(n.length>12100)throw Error("El enlace supera el tama\xF1o admitido.");let i=atob(n.slice(4).replaceAll("-","+").replaceAll("_","/")),r=JSON.parse(new TextDecoder().decode(Uint8Array.from(i,o=>o.charCodeAt(0)))),s=typeof r.id=="string"&&en(r.id);if(!s)throw Error("Plantilla desconocida.");let a=e(s);a.values=r.id==="libre"?da(r.values):Object.fromEntries(s.params.map(o=>[o.id,r.values?.[o.id]??o.value]));for(let o of Ug)Object.hasOwn(r,o)&&(a[o]=r[o]);return r.pieza_id&&(a.pieza_id=r.pieza_id,a.cad=r.cad,r.origen==="creacion_cad"&&(a.cotas_cad={...a.values}),Number.isInteger(r.revision_cad)&&(a.revision_cad=r.revision_cad)),r.analysis&&(a.analysis=Mc(r.analysis)),a.plate==="Personalizada"&&(a.bed=r.bed),s.id==="carcasa"&&(a.placements=r.placements),Object.hasOwn(r,"postura")&&(a.postura=r.postura),t(a)}function Ac(n,e){let t=new Og.default(-1,1);t.addData(e),t.make();let i=t.getModuleCount(),r=5;n.width=n.height=(i+8)*r;let s=n.getContext("2d");s.fillStyle="white",s.fillRect(0,0,n.width,n.height),s.fillStyle="#11282c";for(let a=0;a<i;a++)for(let o=0;o<i;o++)t.isDark(a,o)&&s.fillRect((o+4)*r,(a+4)*r,r,r)}import{PROJECT as em}from"./js/config.js";var Vd={CONTORNO:.5,OCULTAS:.25,EJES:.18,COTAS:.25,CORTE:.5,RAYADO:.18,ROTULO:.25,MARCO:.5},Ec={OCULTAS:[2,1],EJES:[6,1,1,1]},qe=n=>Number(n.toFixed(3)).toLocaleString("es-ES",{maximumFractionDigits:3,useGrouping:!1}),Tc=n=>n>=1?n+":1":"1:"+Math.round(1/n);function wc(n,e,t){let i=t.format==="A3",r=t.orient==="Vertical",s=(i?[420,297]:[297,210])[r?1:0],a=(i?[420,297]:[297,210])[r?0:1],[[o,l,c],[u,d,f]]=n.bounds,p=u-o,m=d-l,x=f-c,h=e.values,g=e.id,y=t.side,S=p+(y?m:0),_=M=>S*M+(y?66:42)<=s-30&&(m+x)*M+62<=a-60,b=t.scale==="auto"?[10,5,2,1,.5,.2,.1,.05].find(_):Number(t.scale);if(!b||!_(b))throw Error("Las vistas no caben a esa escala. Usa escala autom\xE1tica, cambia de orientaci\xF3n o elige A3.");let C=[],v=(M,F,H="COTAS")=>C.push({kind:"line",a:M,b:F,layer:H}),A=(M,F,H,J=3,$="ROTULO")=>C.push({kind:"text",a:[M,F],value:String(H),size:J,layer:$}),z=(M,F,H,J,$)=>{v([M,F],[M+H,F],$),v([M+H,F],[M+H,F+J],$),v([M+H,F+J],[M,F+J],$),v([M,F+J],[M,F],$)},I=20+(s-30-S*b-(y?30:0))/2+(y?m*b+30:0),O=56+(a-60-(m+x)*b-62)/2+10,X=O+m*b+30,L=(M,F)=>[I+(M-o)*b,O+(F-l)*b],T=(M,F)=>[I+(M-o)*b,X+(F-c)*b];function P(M,F){for(let H of["OCULTAS","CONTORNO"])for(let J of n.views[M])J.layer!==H||H==="OCULTAS"&&!t.hidden||(J.kind==="line"?v(F(...J.a),F(...J.b),H):C.push({kind:"circle",layer:H,c:F(...J.c),r:J.r*b}))}function U(M,F,H){v(M,[M[0]+1.65*F+.44*H,M[1]+1.65*H-.44*F]),v(M,[M[0]+1.65*F-.44*H,M[1]+1.65*H+.44*F])}function R(M,F,H,J,$){let he=H+J,Fe=Math.sign(J);for(let Ae of[M,F])v([Ae,H+Fe],[Ae,he+Fe]);v([M,he],[F,he]),U([M,he],1,0),U([F,he],-1,0),A((M+F)/2-$.length*.8,he+1,$,2.8,"COTAS")}function W(M,F,H,J,$){let he=M+J,Fe=Math.sign(J);for(let Ae of[F,H])v([M+Fe,Ae],[he+Fe,Ae]);v([he,F],[he,H]),U([he,F],0,1),U([he,H],0,-1),A(he+1,(F+H)/2+.5,$,2.8,"COTAS")}let B=[],G=g==="placa",Z=g==="calibre"&&t.index===1,Q=["arandela","casquillo"].includes(g)||Z||g==="libre"&&h.base==="Cilindro";if(P("top",L),G){let M=Array.from({length:h.cols},(J,$)=>($+.5)*h.pitch),F=(h.sink-h.bore)/2;for(let J=0;J<=M.length;J++){let $=M[J-1],he=M[J],Fe=[[$===void 0?0:$+h.bore/2,0],[he===void 0?p:he-h.bore/2,0],[he===void 0?p:he-h.bore/2,h.height-F],[he===void 0?p:he-h.sink/2,h.height],[$===void 0?0:$+h.sink/2,h.height],[$===void 0?0:$+h.bore/2,h.height-F]].map(Le=>T(...Le));for(let Le=0;Le<Fe.length;Le++)v(Fe[Le],Fe[(Le+1)%Fe.length],"CONTORNO");let Ae=Fe.map(([Le,ze])=>ze-Le);for(let Le=Math.ceil(Math.min(...Ae)/2.8)*2.8;Le<Math.max(...Ae);Le+=2.8){let ze=[];Fe.forEach((ce,ye)=>{let xe=Fe[(ye+1)%Fe.length],Y=ce[1]-ce[0]-Le,re=xe[1]-xe[0]-Le;if(Y>0!=re>0){let ge=Y/(Y-re);ze.push(ce.map((se,Ne)=>se+ge*(xe[Ne]-se)))}}),ze.length>=2&&v(ze[0],ze[1],"RAYADO")}}for(let J of M){let[$]=L(J,0);v([$,X-1.5],[$,X+x*b+1.5],"EJES"),v([$,O-1],[$,O+m*b+1],"EJES")}for(let J=0;J<h.rows;J++){let[,$]=L(0,(J+.5)*h.pitch);v([I-1,$],[I+p*b+1,$],"EJES")}let H=L(0,h.pitch/2)[1];for(let J of[I-6,I+p*b+6])v([J,H-5],[J,H],"CORTE"),U([J,H],0,-1),A(J-1,H-9,"A");v([I-7,H],[I-1,H],"CORTE"),v([I+p*b+1,H],[I+p*b+7,H],"CORTE"),B.push(h.cols+" \xD7 "+h.rows+" taladros pasantes \xD8"+qe(h.bore)+(F>0?" \xB7 avellanado \xD8"+qe(h.sink)+" \xD7 90\xB0":""),"Primer centro X/Y: "+qe(h.pitch/2)+" / "+qe(h.pitch/2)+" mm desde izquierda y base de planta.","Paso X/Y: "+qe(h.pitch)+" mm entre centros consecutivos.")}else P("front",T);if(G){let M=h.pitch*b,F=I+M/2,H=I+(h.cols-.5)*M;M>=12&&(R(I,F,O,-5,qe(h.pitch/2)),h.cols>1&&R(F,F+M,O,-5,qe(h.pitch)));let J=H-h.bore*b/2,$=H+h.bore*b/2;$-J>=9&&R(J,$,X,-6,"\xD8"+qe(h.bore)),h.sink>h.bore&&h.sink*b>=10&&R(H-h.sink*b/2,H+h.sink*b/2,X+x*b,6,"\xD8"+qe(h.sink))}if(y){let M=I-30-m*b;P("side",(F,H)=>[M+(F-l)*b,X+(H-c)*b]),A(M,X+x*b+5,"Perfil derecho",2.7)}if(A(I,X+x*b+(G?13:5),G?"Corte A-A":"Alzado",2.7),A(I,O+m*b+4,"Planta",2.7),W(I+p*b,X,X+x*b,5,qe(x)),Q?(R(I,I+p*b,X,-7,"\xD8"+qe(p)),g!=="libre"&&B.push(Z?"Pasador cil\xEDndrico de la galga.":"Taladro central pasante \xD8"+qe(h.bore)+" mm.")):g==="hex"?(Math.abs(p-h.flat)<.001?R(I,I+p*b,O+m*b/2,-m*b/2-6,qe(h.flat)):Math.abs(m-h.flat)<.001&&W(I+p*b/2,O,O+m*b,p*b/2+5,qe(h.flat)),B.push("Hex\xE1gono regular \xB7 entre caras "+qe(h.flat)+" mm.","Taladro central pasante \xD8"+qe(h.bore)+" mm.")):(R(I,I+p*b,O,G&&h.pitch*b>=12?-12:-7,qe(p)),W(I+p*b,O,O+m*b,G?10:5,qe(m))),Q||g==="hex"){let M=I+p*b/2,F=O+m*b/2;v([M,O-2],[M,O+m*b+2],"EJES"),v([I-2,F],[I+p*b+2,F],"EJES")}if(g==="llavero"&&B.push("Taladro \xD84 pasante; centro a 4 mm del borde izquierdo y a media anchura.","Texto: "+h.text+" \xB7 "+h.mode.toLowerCase()+" "+qe(h.depth)+" mm \xB7 cuerpo "+qe(h.height)+" mm.","DejaVu Sans, tama\xF1o nominal "+qe(h.font)+" mm; inicio del contorno a X=10 mm, centrado en Y."),g==="calibre"&&!Z&&B.push("Centros desde esquina inferior izquierda: X=7+12i (i=0\u20264); Y=7+12j (j=0,1).","\xD8 taladro = 5 + marca (mm); marcas 0,05 a 0,50 en orden de fila inferior a superior.","Base "+qe(h.height)+" mm; marcas en relieve 0,4 mm."),["caja","carcasa","corredera"].includes(g)&&B.push("Pared "+qe(h.wall)+" mm; holgura por lado "+qe(h.gap)+" mm.",h.closure?"Cierre: "+h.closure+(h.closure==="Tornillos"?" "+h.screw+" \xB7 "+h.insert:"")+"; montaje: "+h.mount+".":"Tapa guiada por los dos laterales."),g==="engranaje"&&B.push("Dentado recto \xB7 m\xF3dulo "+qe(h.module)+" mm \xB7 "+(t.index?h.mate:h.teeth)+" dientes \xB7 \xE1ngulo de presi\xF3n "+h.pressure+"\xB0.","Eje nominal \xD8"+qe(h.shaft)+" mm \xB7 "+h.key+"; juego tangencial de la pareja "+qe(h.lash)+" mm."),g==="bisagra"&&B.push("Eje \xD8"+qe(h.pin)+" mm; juego radial y separaci\xF3n axial por extremo "+qe(h.gap)+" mm."),g==="abrazadera"&&B.push("Tubo \xD8"+qe(h.tube)+" mm; asiento \xD8"+qe(h.tube+2*h.gap)+" mm; pared "+qe(h.wall)+" mm."),g==="organizador"&&B.push(h.cols+" columnas \xD7 "+h.rows+" filas; divisores y base "+qe(h.wall)+" mm."),g==="escuadra"&&B.push("Dos colisos de ancho "+qe(h.slot)+" mm; nervio y alas de espesor "+qe(h.wall)+" mm."),g==="puente"&&B.push("Luz "+qe(h.span)+" mm; altura libre "+qe(h.height)+" mm; cara inclinada "+qe(h.angle)+"\xB0 desde la vertical.","Pilares de 4 mm; base y tablero de 2 mm; profundidad 10 mm."),g==="termica"&&B.push(...t.index===0?["C\xE1mara entre tabiques "+qe(h.air)+" mm \xB7 paso de hilos "+qe(h.pass)+" \xD7 3,5 mm.","Ventana USB "+qe(h.usbW)+" \xD7 "+qe(h.usbH)+" mm.",...h.hold==="Pesta\xF1as"?["Placa fijada con dos pesta\xF1as de "+qe(h.tabW)+" \xD7 "+qe(h.tabT)+" mm \xB7 gancho "+qe(h.tabHook)+" mm."]:[]]:t.index===1?[h.grille==="Texto"?"Ventilaci\xF3n con texto calado \xAB"+h.vent_text+"\xBB de "+qe(h.ventSize)+" mm.":"Rejilla de "+h.grille.toLowerCase()+" \xB7 abertura "+qe(h.opening)+" mm"+(h.grille==="Ranuras"&&h.ventA?" \xB7 "+qe(h.ventA)+"\xB0":"")+".","Cierre "+h.fasten+"."]:["Tapa interior independiente \xB7 espesor "+qe(h.wall)+" mm."]),g==="garita"&&B.push("Tres pasos \xD8"+qe(h.rod)+" mm a 120\xB0 sobre c\xEDrculo \xD8"+qe(h.dia-23)+" mm.","Conjunto: "+h.count+" platos intermedios \xB7 paso vertical "+qe(h.spacing)+" mm."),g==="carril"&&B.push("Carril medido "+qe(h.rail)+" mm \xB7 ala "+qe(h.lip)+" mm.","Holgura por lado "+qe(h.gap)+" mm \xB7 solape del diente "+qe(h.catch)+" mm."),g==="libre"){let M=[["inner","\xE1ngulo interior"],["corner",h.base==="Perfil en L"?"puntas de las alas":"esquinas"],["top","borde superior"],["bottom","borde inferior"]].filter(([J])=>h[J]&&h[J]!=="Sin borde").map(([J,$])=>h[J].toLowerCase()+" de "+qe(h[J+"R"])+" mm en "+$),H=[...h.wall===void 0?[]:["Espesor "+qe(h.wall)+" mm"+(h.floor===void 0?"":" \xB7 suelo "+qe(h.floor)+" mm")+"."],...M.length?["Bordes: "+M.join("; ")+"."]:[],...Xt(h).map(J=>zt(h,J)+": "+fa(h,J)+".")];B.push(...H.length>4?[...H.slice(0,3),"Hay "+(H.length-3)+" operaciones m\xE1s, con todas sus cotas en la ficha t\xE9cnica."]:H)}g==="viga"&&B.push("Secci\xF3n rectangular constante."),z(20,10,s-30,a-20,"MARCO");let D=s-10;return v([20,47],[D,47],"MARCO"),B.forEach((M,F)=>A(23,43-F*3.4,M,2.45)),v([20,31],[D,31],"MARCO"),v([20,20],[D,20],"ROTULO"),A(23,25,n.name,3.6),A(s*.56,25,t.format+" \xB7 "+Tc(b)+" \xB7 mm \xB7 Primer diedro",3),A(23,15.7,"Autor: "+(t.author||"\u2014")+"   Grupo: "+(t.group||"\u2014"),2.6),A(23,11.8,"Material: "+(t.material||e.material)+"   Rev.: "+t.revision+"   Fecha: "+t.date,2.5),A(s*.56,15.7,"Tol. generales: "+(t.tolerance||"sin especificar"),2.45),{W:s,H:a,s:b,list:C}}var zg=`  0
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
`;var fb=n=>String(n).replace(/[<>&"]/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[e]),yr=n=>Number(n.toFixed(5));function kg({W:n,H:e,list:t}){let i=t.map(r=>{let s='stroke="#15272c" stroke-width="'+Vd[r.layer]+'" fill="none"'+(Ec[r.layer]?' stroke-dasharray="'+Ec[r.layer].join(" ")+'"':"");return r.kind==="line"?"<line "+s+' x1="'+r.a[0]+'" y1="'+(e-r.a[1])+'" x2="'+r.b[0]+'" y2="'+(e-r.b[1])+'"/>':r.kind==="circle"?"<circle "+s+' cx="'+r.c[0]+'" cy="'+(e-r.c[1])+'" r="'+r.r+'"/>':'<text x="'+r.a[0]+'" y="'+(e-r.a[1])+'" font-family="Arial,sans-serif" font-size="'+r.size+'">'+fb(r.value)+"</text>"});return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+n+" "+e+'" role="img" aria-label="Plano de fabricaci\xF3n"><rect width="100%" height="100%" fill="white"/>'+i.join("")+"</svg>"}function Wd({s:n,list:e}){let t=65536,i=[];for(let r of e){let o=function(l,c){a.push(l,yr(c[0]/n),l+10,yr(c[1]/n),l+20,0)},s=r.kind.toUpperCase(),a=[0,s,5,(t++).toString(16),330,"17",100,"AcDbEntity",8,r.layer,48,1/n];s==="LINE"?(a.push(100,"AcDbLine"),o(10,r.a),o(11,r.b)):s==="CIRCLE"?(a.push(100,"AcDbCircle"),o(10,r.c),a.push(40,yr(r.r/n))):(a.push(100,"AcDbText"),o(10,r.a),a.push(40,yr(r.size/n),1,r.value.replace(/[\r\n]/g," "),100,"AcDbText")),i.push(a.join(`
`)+`
`)}return new Blob([zg.replace("__SEED__",t.toString(16)).replace("__ENTITIES__",()=>i.join(""))],{type:"application/dxf"})}function pb(n){let e={"\u2014":151,"\u2013":150,"\u2026":133,"\u20AC":128,"\u2018":145,"\u2019":146,"\u201C":147,"\u201D":148,"\u2022":149};return Array.from(n,t=>"\\"+(e[t]??(t.charCodeAt(0)<256?t.charCodeAt(0):63)).toString(8).padStart(3,"0")).join("")}function mb({list:n}){let e=2.834645669291339,t=[e+" 0 0 "+e+" 0 0 cm"],i,r=s=>s.map(yr).join(" ");for(let s of n){if(s.kind==="image"){t.push("q "+r([s.w,0])+" 0 "+yr(s.h)+" "+r(s.a)+" cm /Im"+s.id+" Do Q");continue}if(i!==s.layer&&(i=s.layer,t.push(Vd[i]+" w ["+(Ec[i]||[]).join(" ")+"] 0 d")),s.kind==="line")t.push(r(s.a)+" m "+r(s.b)+" l S");else if(s.kind==="text")t.push("BT /F1 "+s.size+" Tf "+r(s.a)+" Td ("+pb(s.value)+") Tj ET");else{let[a,o]=s.c,l=s.r,c=l*.5522847498;t.push(r([a+l,o])+" m");for(let u of[[a+l,o+c,a+c,o+l,a,o+l],[a-c,o+l,a-l,o+c,a-l,o],[a-l,o-c,a-c,o-l,a,o-l],[a+c,o-l,a+l,o-c,a+l,o]])t.push(u.map(yr).join(" ")+" c");t.push("S")}}return t.join(`
`)+`
`}function Do(n,e){let t=n.map((u,d)=>4+2*d+" 0 R").join(" "),i=n.flatMap(u=>u.list.filter(d=>d.kind==="image")),r=3+2*n.length;i.forEach((u,d)=>u.id=d+1);let a=["<< /Type /Catalog /Pages 2 0 R"+(e?" /Names << /EmbeddedFiles << /Names [("+e.nombre+") "+(r+i.length+2)+" 0 R] >> >>":"")+" >>","<< /Type /Pages /Count "+n.length+" /Kids ["+t+"] >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"];for(let u of n){let d=mb(u),f=72/25.4,p=u.list.filter(m=>m.kind==="image").map(m=>"/Im"+m.id+" "+(r+m.id)+" 0 R").join(" ");a.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+yr(u.W*f)+" "+yr(u.H*f)+"] /Resources << /Font << /F1 3 0 R >>"+(p?" /XObject << "+p+" >>":"")+" >> /Contents "+(a.length+2)+" 0 R >>","<< /Length "+d.length+` >>
stream
`+d+"endstream")}for(let{jpeg:u,px:d}of i){let f=Array.from(u,p=>p.toString(16).padStart(2,"0")).join("")+">";a.push("<< /Type /XObject /Subtype /Image /Width "+d[0]+" /Height "+d[1]+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter [/ASCIIHexDecode /DCTDecode] /Length "+f.length+` >>
stream
`+f+`
endstream`)}if(e){let{nombre:u,texto:d}=e;a.push("<< /Type /EmbeddedFile /Subtype /application#2Fjson /Length "+d.length+" /Params << /Size "+d.length+` >> >>
stream
`+d+`
endstream`,"<< /Type /Filespec /F ("+u+") /UF ("+u+") /EF << /F "+(a.length+1)+" 0 R >> >>")}let o=e?`%PDF-1.7
`:`%PDF-1.4
`,l=[0];for(let[u,d]of a.entries())l.push(o.length),o+=u+1+` 0 obj
`+d+`
endobj
`;let c=o.length;return o+=`xref
0 `+(a.length+1)+`
0000000000 65535 f 
`+l.slice(1).map(u=>String(u).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<< /Size `+(a.length+1)+` /Root 1 0 R >>
startxref
`+c+`
%%EOF
`,new Blob([o],{type:"application/pdf"})}var qd=n=>Do([n]);function Cc(n,e){let t=[],i,r;function s(d,f,p,m){i.list.push({kind:"text",layer:"ROTULO",a:[d,f],value:p,size:m})}function a(){i={W:210,H:297,list:[]},t.push(i),s(15,280,n,6),s(15,11,e(t.length),3),r=265}function o(d,f=3.5,p=72){let m=String(d).replaceAll("\u03C3","sigma").replaceAll("\u03B4","flecha").replaceAll("\u0394","desv. ").replaceAll("\u2248","aprox. ").replaceAll("\u2212","-").replaceAll("\u2074","^4").replaceAll("\u03C0","pi").replaceAll("\u2264","<=").replaceAll("\u2265",">=");for(let x of m.split(/\n+/)){let h="";for(let g of x.match(/\S{1,63}/g)||[])h.length+g.length>p&&(r<24&&a(),s(15,r,h,f),r-=6,h=""),h+=(h?" ":"")+g;h&&(r<24&&a(),s(15,r,h,f),r-=6)}}function l(d){r<42&&a(),r-=3,o(d,4.6)}function c(d,f,p){let m=p*f[1]/f[0];return i.list.push({kind:"image",a:[195-p,271-m],w:p,h:m,jpeg:d,px:f}),271-m}function u(d){r=Math.min(r,d)}return{pages:t,start:a,line:o,heading:l,imagen:c,bajar:u}}function Rc(n,e,t,i,r){if(!Number.isFinite(n)||n<=0||!Number.isFinite(e)||e<=0)throw Error("Introduce una medida positiva en mm.");if(t===null!=(i===null))throw Error("Completa los dos l\xEDmites o deja ambos vac\xEDos.");if(t!==null&&(!Number.isFinite(t)||!Number.isFinite(i)||t<0||i<t))throw Error("Revisa el intervalo de aceptaci\xF3n.");if(r!==null&&(!Number.isFinite(r)||r<=0))throw Error("Introduce una incertidumbre expandida positiva o deja el campo vac\xEDo.");let s=e-n,a=1e-9,o="Sin l\xEDmites de aceptaci\xF3n";return t!==null&&(r===null?o=e>=t-a&&e<=i+a?"Dentro de l\xEDmites (lectura)":"Fuera de l\xEDmites (lectura)":e-r>=t-a&&e+r<=i+a?o="Intervalo de medida dentro de l\xEDmites":e+r<t-a||e-r>i+a?o="Intervalo de medida fuera de l\xEDmites":o="Indeterminado por incertidumbre"),{delta:s,absolute:Math.abs(s),relative:100*s/n,decision:o}}function Gg(n,e){let t=n.values,i=[];function r(o,l,c,u,d,f="XY",p="longitud",m=0){i.push({key:o,label:l,n:c,a:u,b:d,plane:f,kind:p,part:m})}function s(o,l,c,u,d,f="agujero",p=0){r(o,l,c,[u-c/2,d],[u+c/2,d],"XY",f,p)}function a(o,l=0){r("height","Altura / espesor del cuerpo",o,[l,0],[l,o],"XZ","altura")}if(["casquillo","arandela","hex"].includes(n.id)){if(s("bore","Di\xE1metro interior",t.bore,0,0),t.outer)s("outer","Di\xE1metro exterior",t.outer,0,0,"exterior");else{let o=e[0].vertices.filter((f,p)=>p%3===0),l=1/0,c=-1/0;for(let f of o)l=Math.min(l,f),c=Math.max(c,f);let u=t.flat/2,d=Math.abs(c-l-t.flat)<.01;r("flat","Distancia entre caras",t.flat,d?[-u,0]:[0,-u],d?[u,0]:[0,u],"XY","exterior")}a(t.height)}if(n.id==="placa"){let o=t.pitch*t.cols,l=t.pitch*t.rows,c=t.pitch/2;r("length","Longitud X",o,[0,0],[o,0]),r("width","Anchura Y",l,[0,0],[0,l]),s("bore","Taladro pasante \xB7 medir por la cara inferior",t.bore,c,c),t.cols>1&&r("pitch","Paso X entre centros",t.pitch,[c,c],[c+t.pitch,c]),a(t.height)}if(n.id==="viga"&&(r("length","Longitud",t.length,[0,0],[t.length,0]),r("width","Ancho",t.width,[0,0],[0,t.width]),a(t.height)),n.id==="llavero"){let o=-1/0;for(let l=1;l<e[0].vertices.length;l+=3)o=Math.max(o,e[0].vertices[l]);s("bore","Agujero del llavero",4,4,o/2),a(t.height)}if(n.id==="libre"){t.base==="Hex\xE1gono"?r("flat","Distancia entre caras",t.flat,[0,-t.flat/2],[0,t.flat/2]):t.base!=="Cilindro"?(r("length","Largo",t.length,[0,t.width/2],[t.length,t.width/2]),r("width","Ancho",t.width,[t.length/2,0],[t.length/2,t.width])):s("outer","Di\xE1metro exterior",t.outer,0,0,"exterior"),t.base==="Perfil en L"&&r("wall","Espesor",t.wall,[0,0],[0,t.wall],"XZ","altura"),a(t.height);for(let o of Xt(t).filter(l=>t["op"+l+"_face"]===tr(t.base)[0])){let l=Dn(t,o),[c,u]=sc(t,l)[0],d=zt(t,o);l.type==="Taladro"&&s("op"+o+"_d",d+" \xB7 di\xE1metro",l.d,c,u),l.type==="Hueco"&&(r("op"+o+"_w",d+" \xB7 medida en X",l.w,[c-l.w/2,u],[c+l.w/2,u],"XY","interior"),r("op"+o+"_l",d+" \xB7 medida en Y",l.l,[c,u-l.l/2],[c,u+l.l/2],"XY","interior")),l.type==="Saliente"&&l.form==="Cil\xEDndrico"?s("op"+o+"_d",d+" \xB7 di\xE1metro",l.d,c,u,"exterior"):l.type==="Saliente"&&(r("op"+o+"_w",d+" \xB7 medida en X",l.w,[c-l.w/2,u],[c+l.w/2,u]),r("op"+o+"_l",d+" \xB7 medida en Y",l.l,[c,u-l.l/2],[c,u+l.l/2]))}}if(n.id==="puente"&&(r("span","Luz libre entre pilares",t.span,[4,4],[4+t.span,4],"XZ","interior"),r("clear","Altura libre bajo el tablero",t.height,[5,2],[5,t.height+2],"XZ","altura")),n.id==="calibre"){s("pin","Di\xE1metro del pasador",5,69,12,"exterior",1);for(let o=0;o<10;o++){let l=(o+1)*.05;s("hole"+o,"Agujero \xB7 marca "+l.toFixed(2).replace(".",","),5+l,7+o%5*12,7+Math.floor(o/5)*12)}a(t.height)}if(n.id==="organizador"&&r("bay","Luz del primer compartimento X",t.cols===1?t.length-2*t.wall:t.length/t.cols-1.5*t.wall,[t.wall,t.wall],[t.cols===1?t.length-t.wall:t.length/t.cols-t.wall/2,t.wall],"XY","interior"),["carcasa","caja","corredera"].includes(n.id)&&r("wall","Pared del cuerpo",t.wall,[0,t.wall+1],[t.wall,t.wall+1],"XY","exterior"),n.id==="abrazadera"&&s("inner","Di\xE1metro interior de asiento",t.tube+2*t.gap,0,0),n.id==="escuadra"&&r("slot","Ancho del coliso",t.slot,[t.length*.5,t.width*.23-t.slot/2],[t.length*.5,t.width*.23+t.slot/2],"XY","interior"),n.id==="engranaje"&&r("face","Ancho de dentado",t.height,[0,0],[0,t.height],"XZ","altura"),n.id==="bisagra"&&r("leafspan","Longitud axial",t.height,[0,0],[0,t.height],"XZ","altura"),n.id==="termica"){let{divide:o,D:l}=Oi(t),c=o+t.wall;r("air","Separaci\xF3n entre tabiques",t.air,[c,l*.3],[c+t.air,l*.3],"XY","interior"),r("pass","Ancho del paso de hilos",t.pass,[c,l/2-t.pass/2],[c,l/2+t.pass/2],"XY","interior")}if(n.id==="garita"&&(s("rod","Paso de varilla en la base",t.rod,t.dia/2-11.5,0),r("pitchZ","Altura del plato con separador",t.spacing,[t.dia+4,0],[t.dia+4,t.spacing],"XZ","altura",1)),n.id==="carril"){let o=t.rail/2+t.gap,l=2.8+t.arm+.3;r("jaw","Luz interior entre patillas",2*o,[-o,l],[o,l],"XY","interior"),r("tips","Boca entre dientes",t.rail-2*t.catch,[-t.rail/2+t.catch,l+t.lip+t.gap],[t.rail/2-t.catch,l+t.lip+t.gap],"XY","interior")}if(!i.length||n.placements||["organizador","caja","corredera","escuadra","bisagra","engranaje","abrazadera","termica","garita","carril"].includes(n.id))for(let[o,l]of e.entries()){let c=[1/0,1/0,1/0],u=[-1/0,-1/0,-1/0];for(let d=0;d<l.vertices.length;d++){let f=d%3;c[f]=Math.min(c[f],l.vertices[d]),u[f]=Math.max(u[f],l.vertices[d])}r("ancho"+o,l.name+" \xB7 extensi\xF3n X",u[0]-c[0],[c[0],(c[1]+u[1])/2],[u[0],(c[1]+u[1])/2],"XY","longitud",o),r("alto"+o,l.name+" \xB7 altura Z",u[2]-c[2],[c[0],c[2]],[c[0],u[2]],"XZ","altura",o)}return i}import{PROJECT as Yw}from"./js/config.js";var Gt=Uint8Array,li=Uint16Array,tf=Int32Array,Ic=new Gt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Pc=new Gt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Zd=new Gt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),jg=function(n,e){for(var t=new li(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new tf(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Yg=jg(Ic,2),$g=Yg.b,Jd=Yg.r;$g[28]=258,Jd[258]=28;var Zg=jg(Pc,0),gb=Zg.b,Hg=Zg.r,Kd=new li(32768);for(Et=0;Et<32768;++Et)vr=(Et&43690)>>1|(Et&21845)<<1,vr=(vr&52428)>>2|(vr&13107)<<2,vr=(vr&61680)>>4|(vr&3855)<<4,Kd[Et]=((vr&65280)>>8|(vr&255)<<8)>>1;var vr,Et,ar=(function(n,e,t){for(var i=n.length,r=0,s=new li(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new li(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new li(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],d=a[n[r]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)o[Kd[d]>>l]=c}else for(o=new li(i),r=0;r<i;++r)n[r]&&(o[r]=Kd[a[n[r]-1]++]>>15-n[r]);return o}),$r=new Gt(288);for(Et=0;Et<144;++Et)$r[Et]=8;var Et;for(Et=144;Et<256;++Et)$r[Et]=9;var Et;for(Et=256;Et<280;++Et)$r[Et]=7;var Et;for(Et=280;Et<288;++Et)$r[Et]=8;var Et,Oo=new Gt(32);for(Et=0;Et<32;++Et)Oo[Et]=5;var Et,xb=ar($r,9,0),yb=ar($r,9,1),vb=ar(Oo,5,0),_b=ar(Oo,5,1),Xd=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ki=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},jd=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},nf=function(n){return(n+7)/8|0},xa=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Gt(n.subarray(e,t))};var bb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Mn=function(n,e,t){var i=new Error(e||bb[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Mn),!t)throw i;return i},Jg=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Gt(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Gt(r*3));var c=function(Ae){var Le=t.length;if(Ae>Le){var ze=new Gt(Math.max(Le*2,Ae));ze.set(t),t=ze}},u=e.f||0,d=e.p||0,f=e.b||0,p=e.l,m=e.d,x=e.m,h=e.n,g=r*8;do{if(!p){u=ki(n,d,1);var y=ki(n,d+1,3);if(d+=3,y)if(y==1)p=yb,m=_b,x=9,h=5;else if(y==2){var C=ki(n,d,31)+257,v=ki(n,d+10,15)+4,A=C+ki(n,d+5,31)+1;d+=14;for(var z=new Gt(A),I=new Gt(19),O=0;O<v;++O)I[Zd[O]]=ki(n,d+O*3,7);d+=v*3;for(var X=Xd(I),L=(1<<X)-1,T=ar(I,X,1),O=0;O<A;){var P=T[ki(n,d,L)];d+=P&15;var S=P>>4;if(S<16)z[O++]=S;else{var U=0,R=0;for(S==16?(R=3+ki(n,d,3),d+=2,U=z[O-1]):S==17?(R=3+ki(n,d,7),d+=3):S==18&&(R=11+ki(n,d,127),d+=7);R--;)z[O++]=U}}var W=z.subarray(0,C),B=z.subarray(C);x=Xd(W),h=Xd(B),p=ar(W,x,1),m=ar(B,h,1)}else Mn(1);else{var S=nf(d)+4,_=n[S-4]|n[S-3]<<8,b=S+_;if(b>r){l&&Mn(0);break}o&&c(f+_),t.set(n.subarray(S,b),f),e.b=f+=_,e.p=d=b*8,e.f=u;continue}if(d>g){l&&Mn(0);break}}o&&c(f+131072);for(var G=(1<<x)-1,Z=(1<<h)-1,Q=d;;Q=d){var U=p[jd(n,d)&G],D=U>>4;if(d+=U&15,d>g){l&&Mn(0);break}if(U||Mn(2),D<256)t[f++]=D;else if(D==256){Q=d,p=null;break}else{var M=D-254;if(D>264){var O=D-257,F=Ic[O];M=ki(n,d,(1<<F)-1)+$g[O],d+=F}var H=m[jd(n,d)&Z],J=H>>4;H||Mn(3),d+=H&15;var B=gb[J];if(J>3){var F=Pc[J];B+=jd(n,d)&(1<<F)-1,d+=F}if(d>g){l&&Mn(0);break}o&&c(f+131072);var $=f+M;if(f<B){var he=s-B,Fe=Math.min(B,$);for(he+f<0&&Mn(3);f<Fe;++f)t[f]=i[he+f]}for(;f<$;++f)t[f]=t[f-B]}}e.l=p,e.p=Q,e.b=f,e.f=u,p&&(u=1,e.m=x,e.d=m,e.n=h)}while(!u);return f!=t.length&&a?xa(t,0,f):t.subarray(0,f)},_r=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Lo=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Yd=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:Qg,l:0};if(r==1){var a=new Gt(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(b,C){return b.f-C.f}),t.push({s:-1,f:25001});var o=t[0],l=t[1],c=0,u=1,d=2;for(t[0]={s:-1,f:o.f+l.f,l:o,r:l};u!=r-1;)o=t[t[c].f<t[d].f?c++:d++],l=t[c!=u&&t[c].f<t[d].f?c++:d++],t[u++]={s:-1,f:o.f+l.f,l:o,r:l};for(var f=s[0].s,i=1;i<r;++i)s[i].s>f&&(f=s[i].s);var p=new li(f+1),m=Qd(t[u-1],p,0);if(m>e){var i=0,x=0,h=m-e,g=1<<h;for(s.sort(function(C,v){return p[v.s]-p[C.s]||C.f-v.f});i<r;++i){var y=s[i].s;if(p[y]>e)x+=g-(1<<m-p[y]),p[y]=e;else break}for(x>>=h;x>0;){var S=s[i].s;p[S]<e?x-=1<<e-p[S]++-1:++i}for(;i>=0&&x;--i){var _=s[i].s;p[_]==e&&(--p[_],++x)}m=e}return{t:new Gt(p),l:m}},Qd=function(n,e,t){return n.s==-1?Math.max(Qd(n.l,e,t+1),Qd(n.r,e,t+1)):e[n.s]=t},Vg=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new li(++e),i=0,r=n[0],s=1,a=function(l){t[i++]=l},o=1;o<=e;++o)if(n[o]==r&&o!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(r),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(r);s=1,r=n[o]}return{c:t.subarray(0,i),n:e}},No=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},Kg=function(n,e,t){var i=t.length,r=nf(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},Wg=function(n,e,t,i,r,s,a,o,l,c,u){_r(e,u++,t),++r[256];for(var d=Yd(r,15),f=d.t,p=d.l,m=Yd(s,15),x=m.t,h=m.l,g=Vg(f),y=g.c,S=g.n,_=Vg(x),b=_.c,C=_.n,v=new li(19),A=0;A<y.length;++A)++v[y[A]&31];for(var A=0;A<b.length;++A)++v[b[A]&31];for(var z=Yd(v,7),I=z.t,O=z.l,X=19;X>4&&!I[Zd[X-1]];--X);var L=c+5<<3,T=No(r,$r)+No(s,Oo)+a,P=No(r,f)+No(s,x)+a+14+3*X+No(v,I)+2*v[16]+3*v[17]+7*v[18];if(l>=0&&L<=T&&L<=P)return Kg(e,u,n.subarray(l,l+c));var U,R,W,B;if(_r(e,u,1+(P<T)),u+=2,P<T){U=ar(f,p,0),R=f,W=ar(x,h,0),B=x;var G=ar(I,O,0);_r(e,u,S-257),_r(e,u+5,C-1),_r(e,u+10,X-4),u+=14;for(var A=0;A<X;++A)_r(e,u+3*A,I[Zd[A]]);u+=3*X;for(var Z=[y,b],Q=0;Q<2;++Q)for(var D=Z[Q],A=0;A<D.length;++A){var M=D[A]&31;_r(e,u,G[M]),u+=I[M],M>15&&(_r(e,u,D[A]>>5&127),u+=D[A]>>12)}}else U=xb,R=$r,W=vb,B=Oo;for(var A=0;A<o;++A){var F=i[A];if(F>255){var M=F>>18&31;Lo(e,u,U[M+257]),u+=R[M+257],M>7&&(_r(e,u,F>>23&31),u+=Ic[M]);var H=F&31;Lo(e,u,W[H]),u+=B[H],H>3&&(Lo(e,u,F>>5&8191),u+=Pc[H])}else Lo(e,u,U[F]),u+=R[F]}return Lo(e,u,U[256]),u+R[256]},Sb=new tf([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Qg=new Gt(0),Mb=function(n,e,t,i,r,s){var a=s.z||n.length,o=new Gt(i+a+5*(1+Math.ceil(a/7e3))+r),l=o.subarray(i,o.length-r),c=s.l,u=(s.r||0)&7;if(e){u&&(l[0]=s.r>>3);for(var d=Sb[e-1],f=d>>13,p=d&8191,m=(1<<t)-1,x=s.p||new li(32768),h=s.h||new li(m+1),g=Math.ceil(t/3),y=2*g,S=function(ce){return(n[ce]^n[ce+1]<<g^n[ce+2]<<y)&m},_=new tf(25e3),b=new li(288),C=new li(32),v=0,A=0,z=s.i||0,I=0,O=s.w||0,X=0;z+2<a;++z){var L=S(z),T=z&32767,P=h[L];if(x[T]=P,h[L]=T,O<=z){var U=a-z;if((v>7e3||I>24576)&&(U>423||!c)){u=Wg(n,l,0,_,b,C,A,I,X,z-X,u),I=v=A=0,X=z;for(var R=0;R<286;++R)b[R]=0;for(var R=0;R<30;++R)C[R]=0}var W=2,B=0,G=p,Z=T-P&32767;if(U>2&&L==S(z-Z))for(var Q=Math.min(f,U)-1,D=Math.min(32767,z),M=Math.min(258,U);Z<=D&&--G&&T!=P;){if(n[z+W]==n[z+W-Z]){for(var F=0;F<M&&n[z+F]==n[z+F-Z];++F);if(F>W){if(W=F,B=Z,F>Q)break;for(var H=Math.min(Z,F-2),J=0,R=0;R<H;++R){var $=z-Z+R&32767,he=x[$],Fe=$-he&32767;Fe>J&&(J=Fe,P=$)}}}T=P,P=x[T],Z+=T-P&32767}if(B){_[I++]=268435456|Jd[W]<<18|Hg[B];var Ae=Jd[W]&31,Le=Hg[B]&31;A+=Ic[Ae]+Pc[Le],++b[257+Ae],++C[Le],O=z+W,++v}else _[I++]=n[z],++b[n[z]]}}for(z=Math.max(z,O);z<a;++z)_[I++]=n[z],++b[n[z]];u=Wg(n,l,c,_,b,C,A,I,X,z-X,u),c||(s.r=u&7|l[u/8|0]<<3,u-=7,s.h=h,s.p=x,s.i=z,s.w=O)}else{for(var z=s.w||0;z<a+c;z+=65535){var ze=z+65535;ze>=a&&(l[u/8|0]=c,ze=a),u=Kg(l,u+1,n.subarray(z,ze))}s.i=a}return xa(o,0,i+nf(u)+r)},Ab=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),Eb=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=Ab[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var Tb=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),a=new Gt(s.length+n.length);a.set(s),a.set(n,s.length),n=a,r.w=s.length}return Mb(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},ex=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Sn=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var wb=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Mn(6,"invalid zlib data"),(n[1]>>5&1)==+!e&&Mn(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function rf(n,e){return Tb(n,e||{},0,0)}var $d=(function(){function n(e,t){typeof e=="function"&&(t=e,e={}),this.ondata=t;var i=e&&e.dictionary&&e.dictionary.subarray(-32768);this.s={i:0,b:i?i.length:0},this.o=new Gt(32768),this.p=new Gt(0),i&&this.o.set(i)}return n.prototype.e=function(e){if(this.ondata||Mn(5),this.d&&Mn(4),!this.p.length)this.p=e;else if(e.length){var t=new Gt(this.p.length+e.length);t.set(this.p),t.set(e,this.p.length),this.p=t}},n.prototype.c=function(e){this.s.i=+(this.d=e||!1);var t=this.s.b,i=Jg(this.p,this.s,this.o);this.ondata(xa(i,t,this.s.b),this.d),this.o=xa(i,this.s.b-32768),this.s.b=this.o.length,this.p=xa(this.p,this.s.p/8|0),this.s.p&=7},n.prototype.push=function(e,t){this.e(e),this.c(t)},n})();function tx(n,e){return Jg(n,{i:2},e&&e.out,e&&e.dictionary)}var nx=(function(){function n(e,t){$d.call(this,e,t),this.v=e&&e.dictionary?2:1}return n.prototype.push=function(e,t){if($d.prototype.e.call(this,e),this.v){if(this.p.length<6&&!t)return;this.p=this.p.subarray(wb(this.p,this.v-1)),this.v=0}t&&(this.p.length<4&&Mn(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),$d.prototype.c.call(this,t)},n})();var ix=function(n,e,t,i){for(var r in n){var s=n[r],a=e+r,o=i;Array.isArray(s)&&(o=ex(i,s[1]),s=s[0]),ArrayBuffer.isView(s)?t[a]=[s,o]:(t[a+="/"]=[new Gt(0),o],ix(s,a,t,i))}},qg=typeof TextEncoder<"u"&&new TextEncoder,Cb=typeof TextDecoder<"u"&&new TextDecoder,Rb=0;try{Cb.decode(Qg,{stream:!0}),Rb=1}catch{}function ya(n,e){if(e){for(var t=new Gt(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(qg)return qg.encode(n);for(var r=n.length,s=new Gt(n.length+(n.length>>1)),a=0,o=function(u){s[a++]=u},i=0;i<r;++i){if(a+5>s.length){var l=new Gt(a+8+(r-i<<1));l.set(s),s=l}var c=n.charCodeAt(i);c<128||e?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|n.charCodeAt(++i)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return xa(s,0,a)}var ef=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Mn(9),e+=i+4}return e},Xg=function(n,e,t,i,r,s,a,o){var l=i.length,c=t.extra,u=o&&o.length,d=ef(c);Sn(n,e,a!=null?33639248:67324752),e+=4,a!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&Mn(10),Sn(n,e,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,s!=-1&&(Sn(n,e,t.crc),Sn(n,e+4,s<0?-s-2:s),Sn(n,e+8,t.size)),Sn(n,e+12,l),Sn(n,e+14,d),e+=16,a!=null&&(Sn(n,e,u),Sn(n,e+6,t.attrs),Sn(n,e+10,a),e+=14),n.set(i,e),e+=l,d)for(var m in c){var x=c[m],h=x.length;Sn(n,e,+m),Sn(n,e+2,h),n.set(x,e+4),e+=4+h}return u&&(n.set(o,e),e+=u),e},Ib=function(n,e,t,i,r){Sn(n,e,101010256),Sn(n,e+8,t),Sn(n,e+10,t),Sn(n,e+12,i),Sn(n,e+16,r)};function sf(n,e){e||(e={});var t={},i=[];ix(n,"",t,e);var r=0,s=0;for(var a in t){var o=t[a],l=o[0],c=o[1],u=c.level==0?0:8,d=ya(a),f=d.length,p=c.comment,m=p&&ya(p),x=m&&m.length,h=ef(c.extra);f>65535&&Mn(11);var g=u?rf(l,c):l,y=g.length,S=Eb();S.p(l),i.push(ex(c,{size:l.length,crc:S.d(),c:g,f:d,m,u:f!=a.length||m&&p.length!=x,o:r,compression:u})),r+=30+f+h+y,s+=76+2*(f+h)+(x||0)+y}for(var _=new Gt(s+22),b=r,C=s-r,v=0;v<i.length;++v){var d=i[v];Xg(_,d.o,d,d.f,d.u,d.c.length);var A=30+d.f.length+ef(d.extra);_.set(d.c,d.o+A),Xg(_,r,d,d.f,d.u,d.c.length,d.o,d.m),r+=16+A+(d.m?d.m.length:0)}return Ib(_,r,i.length,C,b),_}var us={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bx=0,Gf=1,zx=2;var vl=1,kx=2,Za=3,ds=0,$n=1,wn=2,Vs=0,Ja=1,Hf=2,Vf=3,Wf=4,Gx=5;var Ws=100,Hx=101,Vx=102,Wx=103,qx=104,Xx=200,jx=201,Yx=202,$x=203,qf=204,Xf=205,Zx=206,Jx=207,Kx=208,Qx=209,ey=210,ty=211,ny=212,iy=213,ry=214,ru=0,su=1,au=2,La=3,ou=4,lu=5,cu=6,uu=7,jf=0,sy=1,ay=2,cr=0,Yf=1,$f=2,Zf=3,Jf=4,Kf=5,Qf=6,ep=7;var tp=300,qs=301,Ka=302,Bu=303,zu=304,Na=1e3,Ai=1001,Oa=1002,sn=1003,ku=1004;var Xs=1005;var An=1006,Qa=1007;var qi=1008;var ni=1009,np=1010,ip=1011,eo=1012,Gu=1013,Xi=1014,ji=1015,Yi=1016,Hu=1017,Vu=1018,js=1020,rp=35902,sp=35899,ap=1021,op=1022,pi=1023,wr=1026,Lr=1027,lp=1028,Wu=1029,fs=1030,qu=1031;var Xu=1033,_l=33776,bl=33777,Sl=33778,Ml=33779,ju=35840,Yu=35841,$u=35842,Zu=35843,Ju=36196,Ku=37492,Qu=37496,eh=37488,th=37489,Al=37490,nh=37491,ih=37808,rh=37809,sh=37810,ah=37811,oh=37812,lh=37813,ch=37814,uh=37815,hh=37816,dh=37817,fh=37818,ph=37819,mh=37820,gh=37821,xh=36492,yh=36494,vh=36495,_h=36283,bh=36284,El=36285,Sh=36286;var Bs=2300,Ua=2301,nu=2302,If=2303,Pf=2400,Df=2401,Lf=2402;var oy=3200;var Mh=0,ly=1,$i="",Vn="srgb",jo="srgb-linear",Yo="linear",Ct="srgb";var iu=7680;var cy=519,uy=512,hy=513,dy=514,cp=515,fy=516,py=517,up=518,hp=519,my=35044;var dp="300 es",Ei=2e3,Fa=2001;function Pb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Db(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gy(){let n=$o("canvas");return n.style.display="block",n}var rx={},Ba=null;function fp(...n){let e="THREE."+n.shift();Ba?Ba("log",e,...n):console.log(e,...n)}function xy(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=xy(n);let e="THREE."+n.shift();if(Ba)Ba("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=xy(n);let e="THREE."+n.shift();if(Ba)Ba("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ho(...n){let e=n.join(" ");e in rx||(rx[e]=!0,Ze(...n))}function yy(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var vy={[ru]:ru,[au]:cu,[ou]:ou,[La]:lu,[su]:su,[cu]:au,[uu]:uu,[lu]:La},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sx=1234567,Vo=Math.PI/180,za=180/Math.PI;function Ys(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function pp(n,e){return(n%e+e)%e}function Lb(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Nb(n,e,t){return n!==e?(t-n)/(e-n):0}function Wo(n,e,t){return(1-t)*n+t*e}function Ob(n,e,t,i){return Wo(n,e,1-Math.exp(-t*i))}function Ub(n,e=1){return e-Math.abs(pp(n,e*2)-e)}function Fb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kb(n,e){return n+Math.random()*(e-n)}function Gb(n){return n*(.5-Math.random())}function Hb(n){n!==void 0&&(sx=n);let e=sx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vb(n){return n*Vo}function Wb(n){return n*za}function qb(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Xb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jb(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),f=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*u,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _y(n,e){if(e.constructor===Float32Array)return n;let t=gp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function by(n,e){if(e.constructor===Float32Array)return n;let t=gp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var $s={DEG2RAD:Vo,RAD2DEG:za,generateUUID:Ys,clamp:ut,euclideanModulo:pp,mapLinear:Lb,inverseLerp:Nb,lerp:Wo,damp:Ob,pingpong:Ub,smoothstep:Fb,smootherstep:Bb,randInt:zb,randFloat:kb,randFloatSpread:Gb,seededRandom:Hb,degToRad:Vb,radToDeg:Wb,isPowerOfTwo:qb,ceilPowerOfTwo:Xb,floorPowerOfTwo:mp,setQuaternionFromProperEuler:jb,normalize:by,denormalize:_y},Se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[a+0],p=s[a+1],m=s[a+2],x=s[a+3];if(d!==x||l!==f||c!==p||u!==m){let h=l*f+c*p+u*m+d*x;h<0&&(f=-f,p=-p,m=-m,x=-x,h=-h);let g=1-o;if(h<.9995){let y=Math.acos(h),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+f*o,c=c*g+p*o,u=u*g+m*o,d=d*g+x*o}else{l=l*g+f*o,c=c*g+p*o,u=u*g+m*o,d=d*g+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],f=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+u*d+l*p-c*f,e[t+1]=l*m+u*f+c*d-o*p,e[t+2]=c*m+u*p+o*f-l*d,e[t+3]=u*m-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case"YXZ":this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case"ZXY":this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case"ZYX":this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case"YZX":this._x=f*u*d+c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d-f*p*m;break;case"XZY":this._x=f*u*d-c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d+f*p*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ax.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ax.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return af.copy(this).projectOnVector(e),this.sub(af)}reflect(e){return this.sub(af.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},af=new j,ax=new jn,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],m=i[8],x=r[0],h=r[3],g=r[6],y=r[1],S=r[4],_=r[7],b=r[2],C=r[5],v=r[8];return s[0]=a*x+o*y+l*b,s[3]=a*h+o*S+l*C,s[6]=a*g+o*_+l*v,s[1]=c*x+u*y+d*b,s[4]=c*h+u*S+d*C,s[7]=c*g+u*_+d*v,s[2]=f*x+p*y+m*b,s[5]=f*h+p*S+m*C,s[8]=f*g+p*_+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,p=c*s-a*l,m=t*d+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ho("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(of.makeScale(e,t)),this}rotate(e){return Ho("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(of.makeRotation(-e)),this}translate(e,t){return Ho("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},of=new tt,ox=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lx=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yb(){let n={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ct&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(r.r=Da(r.r),r.g=Da(r.g),r.b=Da(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?Yo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jo]:{primaries:e,whitePoint:i,transfer:Yo,toXYZ:ox,fromXYZ:lx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:ox,fromXYZ:lx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),n}var yt=Yb();function Tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var va,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{va===void 0&&(va=$o("canvas")),va.width=e.width,va.height=e.height;let r=va.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=va}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Tr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Tr(t[i]/255)*255):t[i]=Tr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$b=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$b++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(lf(r[a].image)):s.push(lf(r[a]))}else s=lf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function lf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ka.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Zb=0,cf=new j,Yn=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ai,r=Ai,s=An,a=qi,o=pi,l=ni,c=n.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=Ys(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cf).x}get height(){return this.source.getSize(cf).y}get depth(){return this.source.getSize(cf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=tp;Yn.DEFAULT_ANISOTROPY=1;var Vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],m=l[9],x=l[2],h=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-h)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+h)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(p+1)/2,b=(g+1)/2,C=(u+f)/4,v=(d+x)/4,A=(m+h)/4;return S>_&&S>b?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=C/i,s=v/i):_>b?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=C/r,s=A/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=v/s,r=A/s),this.set(i,r,s,t),this}let y=Math.sqrt((h-m)*(h-m)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(h-m)/y,this.y=(d-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hu=class extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Yn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends hu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zo=class extends Yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var du=class extends Yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,c,u,d,f,p,m,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,f,p,m,x,h)}set(e,t,i,r,s,a,o,l,c,u,d,f,p,m,x,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=p,g[7]=m,g[11]=x,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/_a.setFromMatrixColumn(e,0).length(),s=1/_a.setFromMatrixColumn(e,1).length(),a=1/_a.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=a*u,p=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*d,m=c*u,x=c*d;t[0]=f+x*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*d,m=c*u,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=m*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=x-f*d,t[8]=m*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+m,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=a*u,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jb,e,Kb)}lookAt(e,t,i){let r=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Zr.crossVectors(i,ci),Zr.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Zr.crossVectors(i,ci)),Zr.normalize(),Dc.crossVectors(ci,Zr),r[0]=Zr.x,r[4]=Dc.x,r[8]=ci.x,r[1]=Zr.y,r[5]=Dc.y,r[9]=ci.y,r[2]=Zr.z,r[6]=Dc.z,r[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],m=i[2],x=i[6],h=i[10],g=i[14],y=i[3],S=i[7],_=i[11],b=i[15],C=r[0],v=r[4],A=r[8],z=r[12],I=r[1],O=r[5],X=r[9],L=r[13],T=r[2],P=r[6],U=r[10],R=r[14],W=r[3],B=r[7],G=r[11],Z=r[15];return s[0]=a*C+o*I+l*T+c*W,s[4]=a*v+o*O+l*P+c*B,s[8]=a*A+o*X+l*U+c*G,s[12]=a*z+o*L+l*R+c*Z,s[1]=u*C+d*I+f*T+p*W,s[5]=u*v+d*O+f*P+p*B,s[9]=u*A+d*X+f*U+p*G,s[13]=u*z+d*L+f*R+p*Z,s[2]=m*C+x*I+h*T+g*W,s[6]=m*v+x*O+h*P+g*B,s[10]=m*A+x*X+h*U+g*G,s[14]=m*z+x*L+h*R+g*Z,s[3]=y*C+S*I+_*T+b*W,s[7]=y*v+S*O+_*P+b*B,s[11]=y*A+S*X+_*U+b*G,s[15]=y*z+S*L+_*R+b*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],m=e[3],x=e[7],h=e[11],g=e[15],y=l*p-c*f,S=o*p-c*d,_=o*f-l*d,b=a*p-c*u,C=a*f-l*u,v=a*d-o*u;return t*(x*y-h*S+g*_)-i*(m*y-h*b+g*C)+r*(m*S-x*b+g*v)-s*(m*_-x*C+h*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],m=e[12],x=e[13],h=e[14],g=e[15],y=t*o-i*a,S=t*l-r*a,_=t*c-s*a,b=i*l-r*o,C=i*c-s*o,v=r*c-s*l,A=u*x-d*m,z=u*h-f*m,I=u*g-p*m,O=d*h-f*x,X=d*g-p*x,L=f*g-p*h,T=y*L-S*X+_*O+b*I-C*z+v*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=(o*L-l*X+c*O)*P,e[1]=(r*X-i*L-s*O)*P,e[2]=(x*v-h*C+g*b)*P,e[3]=(f*C-d*v-p*b)*P,e[4]=(l*I-a*L-c*z)*P,e[5]=(t*L-r*I+s*z)*P,e[6]=(h*_-m*v-g*S)*P,e[7]=(u*v-f*_+p*S)*P,e[8]=(a*X-o*I+c*A)*P,e[9]=(i*I-t*X-s*A)*P,e[10]=(m*C-x*_+g*y)*P,e[11]=(d*_-u*C-p*y)*P,e[12]=(o*z-a*O-l*A)*P,e[13]=(t*O-i*z+r*A)*P,e[14]=(x*S-m*b-h*y)*P,e[15]=(u*b-d*S+f*y)*P,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,p=s*u,m=s*d,x=a*u,h=a*d,g=o*d,y=l*c,S=l*u,_=l*d,b=i.x,C=i.y,v=i.z;return r[0]=(1-(x+g))*b,r[1]=(p+_)*b,r[2]=(m-S)*b,r[3]=0,r[4]=(p-_)*C,r[5]=(1-(f+g))*C,r[6]=(h+y)*C,r[7]=0,r[8]=(m+S)*v,r[9]=(h-y)*v,r[10]=(1-(f+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=_a.set(r[0],r[1],r[2]).length(),o=_a.set(r[4],r[5],r[6]).length(),l=_a.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Gi.copy(this);let c=1/a,u=1/o,d=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=u,Gi.elements[5]*=u,Gi.elements[6]*=u,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,t.setFromRotationMatrix(Gi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Ei,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r),m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===Ei)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Fa)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Ei,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r),m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===Ei)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===Fa)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_a=new j,Gi=new bt,Jb=new j(0,0,0),Kb=new j(1,1,1),Zr=new j,Dc=new j,ci=new j,cx=new bt,ux=new jn,Rr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cx,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ux.setFromEuler(this),this.setFromQuaternion(ux,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rr.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qb=0,hx=new j,ba=new jn,br=new bt,Lc=new j,Uo=new j,eS=new j,tS=new jn,dx=new j(1,0,0),fx=new j(0,1,0),px=new j(0,0,1),mx={type:"added"},nS={type:"removed"},Sa={type:"childadded",child:null},uf={type:"childremoved",child:null},En=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qb++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new Rr,i=new jn,r=new j(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new tt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(dx,e)}rotateY(e){return this.rotateOnAxis(fx,e)}rotateZ(e){return this.rotateOnAxis(px,e)}translateOnAxis(e,t){return hx.copy(e).applyQuaternion(this.quaternion),this.position.add(hx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dx,e)}translateY(e){return this.translateOnAxis(fx,e)}translateZ(e){return this.translateOnAxis(px,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lc.copy(e):Lc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Uo,Lc,this.up):br.lookAt(Lc,Uo,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),ba.setFromRotationMatrix(br),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mx),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nS),uf.child=e,this.dispatchEvent(uf),uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mx),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,eS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,tS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};En.DEFAULT_UP=new j(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},iS={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let h=t.getJointPose(x,i),g=this._getHandJoint(c,x);h!==null&&(g.matrix.fromArray(h.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=h.radius),g.visible=h!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jr={h:0,s:0,l:0},Nc={h:0,s:0,l:0};function hf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=yt.workingColorSpace){if(e=pp(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=hf(a,s,e+1/3),this.g=hf(a,s,e),this.b=hf(a,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=Vn){function i(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let i=Sy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return yt.workingToColorSpace(Nn.copy(this),e),Math.round(ut(Nn.r*255,0,255))*65536+Math.round(ut(Nn.g*255,0,255))*256+Math.round(ut(Nn.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,r=Nn.g,s=Nn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Vn){yt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,r=Nn.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Jr),this.setHSL(Jr.h+e,Jr.s+t,Jr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Jr),e.getHSL(Nc);let i=Wo(Jr.h,Nc.h,t),r=Wo(Jr.s,Nc.s,t),s=Wo(Jr.l,Nc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new at;at.NAMES=Sy;var ns=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rr,this.environmentIntensity=1,this.environmentRotation=new Rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=new j,Sr=new j,df=new j,Mr=new j,Ma=new j,Aa=new j,gx=new j,ff=new j,pf=new j,mf=new j,gf=new Vt,xf=new Vt,yf=new Vt,ts=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Hi.subVectors(e,t),r.cross(Hi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Hi.subVectors(r,t),Sr.subVectors(i,t),df.subVectors(e,t);let a=Hi.dot(Hi),o=Hi.dot(Sr),l=Hi.dot(df),c=Sr.dot(Sr),u=Sr.dot(df),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(c*l-o*u)*f,m=(a*u-o*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Mr)===null?!1:Mr.x>=0&&Mr.y>=0&&Mr.x+Mr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mr.x),l.addScaledVector(a,Mr.y),l.addScaledVector(o,Mr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return gf.setScalar(0),xf.setScalar(0),yf.setScalar(0),gf.fromBufferAttribute(e,t),xf.fromBufferAttribute(e,i),yf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gf,s.x),a.addScaledVector(xf,s.y),a.addScaledVector(yf,s.z),a}static isFrontFacing(e,t,i,r){return Hi.subVectors(i,t),Sr.subVectors(e,t),Hi.cross(Sr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Hi.cross(Sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Ma.subVectors(r,i),Aa.subVectors(s,i),ff.subVectors(e,i);let l=Ma.dot(ff),c=Aa.dot(ff);if(l<=0&&c<=0)return t.copy(i);pf.subVectors(e,r);let u=Ma.dot(pf),d=Aa.dot(pf);if(u>=0&&d<=u)return t.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ma,a);mf.subVectors(e,s);let p=Ma.dot(mf),m=Aa.dot(mf);if(m>=0&&p<=m)return t.copy(s);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Aa,o);let h=u*m-p*d;if(h<=0&&d-u>=0&&p-m>=0)return gx.subVectors(s,r),o=(d-u)/(d-u+(p-m)),t.copy(r).addScaledVector(gx,o);let g=1/(h+x+f);return a=x*g,o=f*g,t.copy(i).addScaledVector(Ma,a).addScaledVector(Aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vi):Vi.fromBufferAttribute(s,a),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oc.copy(i.boundingBox)),Oc.applyMatrix4(e.matrixWorld),this.union(Oc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),Uc.subVectors(this.max,Fo),Ea.subVectors(e.a,Fo),Ta.subVectors(e.b,Fo),wa.subVectors(e.c,Fo),Kr.subVectors(Ta,Ea),Qr.subVectors(wa,Ta),Ls.subVectors(Ea,wa);let t=[0,-Kr.z,Kr.y,0,-Qr.z,Qr.y,0,-Ls.z,Ls.y,Kr.z,0,-Kr.x,Qr.z,0,-Qr.x,Ls.z,0,-Ls.x,-Kr.y,Kr.x,0,-Qr.y,Qr.x,0,-Ls.y,Ls.x,0];return!vf(t,Ea,Ta,wa,Uc)||(t=[1,0,0,0,1,0,0,0,1],!vf(t,Ea,Ta,wa,Uc))?!1:(Fc.crossVectors(Kr,Qr),t=[Fc.x,Fc.y,Fc.z],vf(t,Ea,Ta,wa,Uc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ar=[new j,new j,new j,new j,new j,new j,new j,new j],Vi=new j,Oc=new Ti,Ea=new j,Ta=new j,wa=new j,Kr=new j,Qr=new j,Ls=new j,Fo=new j,Uc=new j,Fc=new j,Ns=new j;function vf(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ns.fromArray(n,s);let o=r.x*Math.abs(Ns.x)+r.y*Math.abs(Ns.y)+r.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),u=i.dot(Ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var rn=new j,Bc=new Se,rS=0,Jt=class extends Wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=my,this.updateRanges=[],this.gpuType=ji,this.version=0,this._normalizationScale=e!==void 0?gp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bc.fromBufferAttribute(this,t),Bc.applyMatrix3(e),this.setXY(t,Bc.x,Bc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_y(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):by(e,this.array)}};var Ko=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qo=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ht=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},sS=new Ti,Bo=new j,_f=new j,zs=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Bo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_f.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(_f)),this.expandByPoint(Bo.copy(e.center).sub(_f))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},aS=0,Mi=new bt,bf=new En,Ca=new j,ui=new Ti,zo=new Ti,xn=new j,yn=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aS++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pb(e)?Qo:Ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return bf.lookAt(e),bf.updateMatrix(),this.applyMatrix4(bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];zo.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(ui.min,zo.min),ui.expandByPoint(xn),xn.addVectors(ui.max,zo.max),ui.expandByPoint(xn)):(ui.expandByPoint(zo.min),ui.expandByPoint(zo.max))}ui.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)xn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(xn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xn.fromBufferAttribute(o,c),l&&(Ca.fromBufferAttribute(e,c),xn.add(Ca)),r=Math.max(r,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new j,l[z]=new j;let u=new j,d=new j,f=new j,p=new Se,m=new Se,x=new Se,h=new j,g=new j;function y(z,I,O){c[z]=c[I]=c[O]=1,u.fromBufferAttribute(i,z),d.fromBufferAttribute(i,I),f.fromBufferAttribute(i,O),p.fromBufferAttribute(s,z),m.fromBufferAttribute(s,I),x.fromBufferAttribute(s,O),d.sub(u),f.sub(u),m.sub(p),x.sub(p);let X=1/(m.x*x.y-x.x*m.y);isFinite(X)&&(h.copy(d).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(X),g.copy(f).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(X),o[z].add(h),o[I].add(h),o[O].add(h),l[z].add(g),l[I].add(g),l[O].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let z=0,I=S.length;z<I;++z){let O=S[z],X=O.start,L=O.count;for(let T=X,P=X+L;T<P;T+=3)y(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let _=new j,b=new j,C=new j,v=new j;function A(z){C.fromBufferAttribute(r,z),v.copy(C);let I=o[z];_.copy(I),_.sub(C.multiplyScalar(C.dot(I))).normalize(),b.crossVectors(v,I);let X=b.dot(l[z])<0?-1:1;a.setXYZW(z,_.x,_.y,_.z,X)}for(let z=0,I=i.count;z<I;++z)c[z]&&A(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new j,s=new j,a=new j,o=new j,l=new j,c=new j,u=new j,d=new j;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),x=e.getX(f+1),h=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,h),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,h),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),p=0,m=0;for(let x=0,h=l.length;x<h;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let g=0;g<u;g++)f[m++]=c[p++]}return new Jt(f,u,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sf=new j,oS=new j,lS=new tt,Wn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Sf.subVectors(i,t).cross(oS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Sf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||lS.getNormalMatrix(e),r=this.coplanarPoint(Sf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cS=0,Ir=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Ja,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qf,this.blendDst=Xf,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=La,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=iu,this.stencilZFail=iu,this.stencilZPass=iu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Er=new j,Mf=new j,zc=new j,kc=new j,ks=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Er.copy(this.origin).addScaledVector(this.direction,t),Er.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Mf.copy(e).add(t).multiplyScalar(.5),zc.copy(t).sub(e).normalize(),kc.copy(this.origin).sub(Mf);let s=e.distanceTo(t)*.5,a=-this.direction.dot(zc),o=kc.dot(this.direction),l=-kc.dot(zc),c=kc.lengthSq(),u=Math.abs(1-a*a),d,f,p,m;if(u>0)if(d=a*l-o,f=a*o-l,m=s*u,d>=0)if(f>=-m)if(f<=m){let x=1/u;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Mf).addScaledVector(zc,f),p}intersectSphere(e,t){if(e.radius<0)return null;Er.subVectors(e.center,this.origin);let i=Er.dot(this.direction),r=Er.dot(Er)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Er)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,m=t.x-a.x,x=t.y-a.y,h=t.z-a.z,g=i.x-a.x,y=i.y-a.y,S=i.z-a.z,_=Math.abs(l),b=Math.abs(c),C=Math.abs(u),v,A,z,I,O,X,L,T,P,U,R,W;if(_>=b&&_>=C?(z=l,X=d,P=m,W=g,l>=0?(v=c,A=u,I=f,O=p,L=x,T=h,U=y,R=S):(v=u,A=c,I=p,O=f,L=h,T=x,U=S,R=y)):b>=C?(z=c,X=f,P=x,W=y,c>=0?(v=u,A=l,I=p,O=d,L=h,T=m,U=S,R=g):(v=l,A=u,I=d,O=p,L=m,T=h,U=g,R=S)):(z=u,X=p,P=h,W=S,u>=0?(v=l,A=c,I=d,O=f,L=m,T=x,U=g,R=y):(v=c,A=l,I=f,O=d,L=x,T=m,U=y,R=g)),z===0)return null;let B=v/z,G=A/z,Z=1/z,Q=I-B*X,D=O-G*X,M=L-B*P,F=T-G*P,H=U-B*W,J=R-G*W,$=H*F-J*M,he=Q*J-D*H,Fe=M*D-F*Q;if(r){if($<0||he<0||Fe<0)return null}else if(($<0||he<0||Fe<0)&&($>0||he>0||Fe>0))return null;let Ae=$+he+Fe;if(Ae===0)return null;let Le=Z*($*X+he*P+Fe*W);return(Ae>0?Le<0:Le>0)?null:this.at(Le/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ha=class extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.combine=jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xx=new bt,Os=new ks,Gc=new zs,yx=new j,Hc=new j,Vc=new j,Wc=new j,Af=new j,qc=new j,vx=new j,Xc=new j,Tn=class extends En{constructor(e=new yn,t=new Ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){qc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(Af.fromBufferAttribute(d,e),a?qc.addScaledVector(Af,u):qc.addScaledVector(Af.sub(t),u))}t.add(qc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gc.copy(i.boundingSphere),Gc.applyMatrix4(s),Os.copy(e.ray).recast(e.near),!(Gc.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Gc,yx)===null||Os.origin.distanceToSquared(yx)>(e.far-e.near)**2))&&(xx.copy(s).invert(),Os.copy(e.ray).applyMatrix4(xx),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let h=f[m],g=a[h.materialIndex],y=Math.max(h.start,p.start),S=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let _=y,b=S;_<b;_+=3){let C=o.getX(_),v=o.getX(_+1),A=o.getX(_+2);r=jc(this,g,e,i,c,u,d,C,v,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let h=m,g=x;h<g;h+=3){let y=o.getX(h),S=o.getX(h+1),_=o.getX(h+2);r=jc(this,a,e,i,c,u,d,y,S,_),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let h=f[m],g=a[h.materialIndex],y=Math.max(h.start,p.start),S=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let _=y,b=S;_<b;_+=3){let C=_,v=_+1,A=_+2;r=jc(this,g,e,i,c,u,d,C,v,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let h=m,g=x;h<g;h+=3){let y=h,S=h+1,_=h+2;r=jc(this,a,e,i,c,u,d,y,S,_),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}}};function uS(n,e,t,i,r,s,a,o){let l;if(e.side===$n?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ds,o),l===null)return null;Xc.copy(o),Xc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xc);return c<t.near||c>t.far?null:{distance:c,point:Xc.clone(),object:n}}function jc(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Hc),n.getVertexPosition(l,Vc),n.getVertexPosition(c,Wc);let u=uS(n,e,t,i,Hc,Vc,Wc,vx);if(u){let d=new j;ts.getBarycoord(vx,Hc,Vc,Wc,d),r&&(u.uv=ts.getInterpolatedAttribute(r,o,l,c,d,new Se)),s&&(u.uv1=ts.getInterpolatedAttribute(s,o,l,c,d,new Se)),a&&(u.normal=ts.getInterpolatedAttribute(a,o,l,c,d,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new j,materialIndex:0};ts.getNormal(Hc,Vc,Wc,f.normal),u.face=f,u.barycoord=d}return u}var fu=class extends Yn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=sn,u=sn,d,f){super(null,a,o,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Us=new zs,hS=new Se(.5,.5),Yc=new j,is=class{constructor(e=new Wn,t=new Wn,i=new Wn,r=new Wn,s=new Wn,a=new Wn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],p=s[7],m=s[8],x=s[9],h=s[10],g=s[11],y=s[12],S=s[13],_=s[14],b=s[15];if(r[0].setComponents(c-a,p-u,g-m,b-y).normalize(),r[1].setComponents(c+a,p+u,g+m,b+y).normalize(),r[2].setComponents(c+o,p+d,g+x,b+S).normalize(),r[3].setComponents(c-o,p-d,g-x,b-S).normalize(),i)r[4].setComponents(l,f,h,_).normalize(),r[5].setComponents(c-l,p-f,g-h,b-_).normalize();else if(r[4].setComponents(c-l,p-f,g-h,b-_).normalize(),t===Ei)r[5].setComponents(c+l,p+f,g+h,b+_).normalize();else if(t===Fa)r[5].setComponents(l,f,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=hS.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Yc.x=r.normal.x>0?e.max.x:e.min.x,Yc.y=r.normal.y>0?e.max.y:e.min.y,Yc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_x=new bt,pu=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];_x.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new is),i[r].setFromProjectionMatrix(_x,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new is),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var rs=class extends Ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mu=new j,gu=new j,bx=new bt,ko=new ks,$c=new zs,Ef=new j,Sx=new j,Va=class extends En{constructor(e=new yn,t=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)mu.fromBufferAttribute(t,r-1),gu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=mu.distanceTo(gu);e.setAttribute("lineDistance",new Ht(i,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(r),$c.radius+=s,e.ray.intersectsSphere($c)===!1)return;bx.copy(r).invert(),ko.copy(e.ray).applyMatrix4(bx);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=p,h=m-1;x<h;x+=c){let g=u.getX(x),y=u.getX(x+1),S=Zc(this,e,ko,l,g,y,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(m-1),h=u.getX(p),g=Zc(this,e,ko,l,x,h,m-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=p,h=m-1;x<h;x+=c){let g=Zc(this,e,ko,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Zc(this,e,ko,l,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Zc(n,e,t,i,r,s,a){let o=n.geometry.attributes.position;if(mu.fromBufferAttribute(o,r),gu.fromBufferAttribute(o,s),t.distanceSqToSegment(mu,gu,Ef,Sx)>i)return;Ef.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ef);if(!(c<e.near||c>e.far))return{distance:c,point:Sx.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Mx=new j,Ax=new j,Wa=class extends Va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Mx.fromBufferAttribute(t,r),Ax.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Mx.distanceTo(Ax);e.setAttribute("lineDistance",new Ht(i,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ss=class extends Yn{constructor(e=[],t,i,r,s,a,o,l,c,u,d,f){super(null,a,o,l,c,u,r,s,d,f),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var el=class extends Yn{constructor(e=[],t=qs,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Pr=class extends Yn{constructor(e,t,i=Xi,r,s,a,o=sn,l=sn,c,u=wr,d=1){if(u!==wr&&u!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends Pr{constructor(e,t=Xi,i=qs,r,s,a=sn,o=sn,l,c=wr){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},as=class n extends yn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,p=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(d,2));function m(x,h,g,y,S,_,b,C,v,A,z){let I=_/v,O=b/A,X=_/2,L=b/2,T=C/2,P=v+1,U=A+1,R=0,W=0,B=new j;for(let G=0;G<U;G++){let Z=G*O-L;for(let Q=0;Q<P;Q++){let D=Q*I-X;B[x]=D*y,B[h]=Z*S,B[g]=T,c.push(B.x,B.y,B.z),B[x]=0,B[h]=0,B[g]=C>0?1:-1,u.push(B.x,B.y,B.z),d.push(Q/v),d.push(1-G/A),R+=1}}for(let G=0;G<A;G++)for(let Z=0;Z<v;Z++){let Q=f+Z+P*G,D=f+Z+P*(G+1),M=f+(Z+1)+P*(G+1),F=f+(Z+1)+P*G;l.push(Q,D,F),l.push(D,M,F),W+=6}o.addGroup(p,W,z),p+=W,f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let u=i[r],f=i[r+1]-u,p=(a-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Se:new j);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new j,r=[],s=[],a=[],o=new j,l=new bt;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new j)}s[0]=new j,a[0]=new j;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ut(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ut(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qa=class extends di{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xu=class extends qa{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xp(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,r(a,o,f,p)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var Ex=new j,Tx=new j,Tf=new xp,wf=new xp,Cf=new xp,yu=class extends di{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new j){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Tx.subVectors(r[0],r[1]).add(r[0]),c=Tx);let d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Ex.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ex),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),h=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),m<1e-4&&(m=x),h<1e-4&&(h=x),Tf.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,m,x,h),wf.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,m,x,h),Cf.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,m,x,h)}else this.curveType==="catmullrom"&&(Tf.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),wf.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Cf.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Tf.calc(l),wf.calc(l),Cf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wx(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function dS(n,e){let t=1-n;return t*t*e}function fS(n,e){return 2*(1-n)*n*e}function pS(n,e){return n*n*e}function qo(n,e,t,i){return dS(n,e)+fS(n,t)+pS(n,i)}function mS(n,e){let t=1-n;return t*t*t*e}function gS(n,e){let t=1-n;return 3*t*t*n*e}function xS(n,e){return 3*(1-n)*n*n*e}function yS(n,e){return n*n*n*e}function Xo(n,e,t,i,r){return mS(n,e)+gS(n,t)+xS(n,i)+yS(n,r)}var il=class extends di{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Xo(e,r.x,s.x,a.x,o.x),Xo(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vu=class extends di{constructor(e=new j,t=new j,i=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new j){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Xo(e,r.x,s.x,a.x,o.x),Xo(e,r.y,s.y,a.y,o.y),Xo(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends di{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends di{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends di{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(qo(e,r.x,s.x,a.x),qo(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends di{constructor(e=new j,t=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new j){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(qo(e,r.x,s.x,a.x),qo(e,r.y,s.y,a.y),qo(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(wx(o,l.x,c.x,u.x,d.x),wx(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},Nf=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:yu,CubicBezierCurve:il,CubicBezierCurve3:vu,EllipseCurve:qa,LineCurve:rl,LineCurve3:_u,QuadraticBezierCurve:sl,QuadraticBezierCurve3:bu,SplineCurve:al}),Su=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Nf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Gs=class extends Su{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new rl(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new sl(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new il(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new al(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new qa(e,t,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xa=class extends Gs{constructor(e){super(e),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Gs().fromJSON(r))}return this}};function vS(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=My(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=AS(n,e,s,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let f=t;f<r;f+=t){let p=n[f],m=n[f+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return ol(s,a,t,o,l,c,0),a}function My(n,e,t,i,r){let s;if(r===OS(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=Cx(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Cx(a/i|0,n[a],n[a+1],s);return s&&ja(s,s.next)&&(cl(s),s=s.next),s}function Hs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ja(t,t.next)||Yt(t.prev,t,t.next)===0)){if(cl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ol(n,e,t,i,r,s,a){if(!n)return;!a&&s&&RS(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?bS(n,i,r,s):_S(n)){e.push(l.i,n.i,c.i),cl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=SS(Hs(n),e),ol(n,e,t,i,r,s,2)):a===2&&MS(n,e,t,i,r,s):ol(Hs(n),e,t,i,r,s,1);break}}}function _S(n){let e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,s,a),d=Math.min(o,l,c),f=Math.max(r,s,a),p=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Go(r,o,s,l,a,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bS(n,e,t,i){let r=n.prev,s=n,a=n.next;if(Yt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,f=a.y,p=Math.min(o,l,c),m=Math.min(u,d,f),x=Math.max(o,l,c),h=Math.max(u,d,f),g=Of(p,m,e,t,i),y=Of(x,h,e,t,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=g&&_&&_.z<=y;){if(S.x>=p&&S.x<=x&&S.y>=m&&S.y<=h&&S!==r&&S!==a&&Go(o,u,l,d,c,f,S.x,S.y)&&Yt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=p&&_.x<=x&&_.y>=m&&_.y<=h&&_!==r&&_!==a&&Go(o,u,l,d,c,f,_.x,_.y)&&Yt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=x&&S.y>=m&&S.y<=h&&S!==r&&S!==a&&Go(o,u,l,d,c,f,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=h&&_!==r&&_!==a&&Go(o,u,l,d,c,f,_.x,_.y)&&Yt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function SS(n,e){let t=n;do{let i=t.prev,r=t.next.next;!ja(i,r)&&Ey(i,t,t.next,r)&&ll(i,r)&&ll(r,i)&&(e.push(i.i,t.i,r.i),cl(t),cl(t.next),t=n=r),t=t.next}while(t!==n);return Hs(t)}function MS(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&DS(a,o)){let l=Ty(a,o);a=Hs(a,a.next),l=Hs(l,l.next),ol(a,e,t,i,r,s,0),ol(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function AS(n,e,t,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=My(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(PS(c))}r.sort(ES);for(let s=0;s<r.length;s++)t=TS(r[s],t);return t}function ES(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function TS(n,e){let t=wS(n,e);if(!t)return e;let i=Ty(t,n);return Hs(i,i.next),Hs(t,t.next)}function wS(n,e){let t=e,i=n.x,r=n.y,s=-1/0,a;if(ja(n,t))return t;do{if(ja(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ay(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let d=Math.abs(r-t.y)/(i-t.x);ll(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&CS(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function CS(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function RS(n,e,t,i){let r=n;do r.z===0&&(r.z=Of(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,IS(r)}function IS(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Of(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function PS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ay(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Go(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&Ay(n,e,t,i,r,s,a,o)}function DS(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!LS(n,e)&&(ll(n,e)&&ll(e,n)&&NS(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||ja(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ja(n,e){return n.x===e.x&&n.y===e.y}function Ey(n,e,t,i){let r=Kc(Yt(n,e,t)),s=Kc(Yt(n,e,i)),a=Kc(Yt(t,i,n)),o=Kc(Yt(t,i,e));return!!(r!==s&&a!==o||r===0&&Jc(n,t,e)||s===0&&Jc(n,i,e)||a===0&&Jc(t,n,i)||o===0&&Jc(t,e,i))}function Jc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Kc(n){return n>0?1:n<0?-1:0}function LS(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ey(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ll(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function NS(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ty(n,e){let t=Uf(n.i,n.x,n.y),i=Uf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Cx(n,e,t,i){let r=Uf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function cl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function OS(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Ff=class{static triangulate(e,t,i=2){return vS(e,t,i)}},Fs=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Rx(e),Ix(i,e);let a=e.length;t.forEach(Rx);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Ix(i,t[l]);let o=Ff.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Rx(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ix(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ul=class n extends yn{constructor(e=new Xa([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ht(r,3)),this.setAttribute("uv",new Ht(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:US,S,_=!1,b,C,v,A;if(g){S=g.getSpacedPoints(u),_=!0,f=!1;let ce=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(u,ce),C=new j,v=new j,A=new j}f||(h=0,p=0,m=0,x=0);let z=o.extractPoints(c),I=z.shape,O=z.holes;if(!Fs.isClockWise(I)){I=I.reverse();for(let ce=0,ye=O.length;ce<ye;ce++){let xe=O[ce];Fs.isClockWise(xe)&&(O[ce]=xe.reverse())}}function L(ce){let xe=10000000000000001e-36,Y=ce[0];for(let re=1;re<=ce.length;re++){let ge=re%ce.length,se=ce[ge],Ne=se.x-Y.x,be=se.y-Y.y,Xe=Ne*Ne+be*be,V=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(Y.x),Math.abs(Y.y)),Ft=xe*V*V;if(Xe<=Ft){ce.splice(ge,1),re--;continue}Y=se}}L(I),O.forEach(L);let T=O.length,P=I;for(let ce=0;ce<T;ce++){let ye=O[ce];I=I.concat(ye)}function U(ce,ye,xe){return ye||Qe("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ye,xe)}let R=I.length;function W(ce,ye,xe){let Y,re,ge,se=ce.x-ye.x,Ne=ce.y-ye.y,be=xe.x-ce.x,Xe=xe.y-ce.y,V=se*se+Ne*Ne,Ft=se*Xe-Ne*be;if(Math.abs(Ft)>Number.EPSILON){let rt=Math.sqrt(V),Lt=Math.sqrt(be*be+Xe*Xe),Ie=ye.x-Ne/rt,Zt=ye.y+se/rt,$e=xe.x-Xe/Lt,et=xe.y+be/Lt,N=(($e-Ie)*Xe-(et-Zt)*be)/(se*Xe-Ne*be);Y=Ie+se*N-ce.x,re=Zt+Ne*N-ce.y;let E=Y*Y+re*re;if(E<=2)return new Se(Y,re);ge=Math.sqrt(E/2)}else{let rt=!1;se>Number.EPSILON?be>Number.EPSILON&&(rt=!0):se<-Number.EPSILON?be<-Number.EPSILON&&(rt=!0):Math.sign(Ne)===Math.sign(Xe)&&(rt=!0),rt?(Y=-Ne,re=se,ge=Math.sqrt(V)):(Y=se,re=Ne,ge=Math.sqrt(V/2))}return new Se(Y/ge,re/ge)}let B=[];for(let ce=0,ye=P.length,xe=ye-1,Y=ce+1;ce<ye;ce++,xe++,Y++)xe===ye&&(xe=0),Y===ye&&(Y=0),B[ce]=W(P[ce],P[xe],P[Y]);let G=[],Z,Q=B.concat();for(let ce=0,ye=T;ce<ye;ce++){let xe=O[ce];Z=[];for(let Y=0,re=xe.length,ge=re-1,se=Y+1;Y<re;Y++,ge++,se++)ge===re&&(ge=0),se===re&&(se=0),Z[Y]=W(xe[Y],xe[ge],xe[se]);G.push(Z),Q=Q.concat(Z)}let D;if(h===0)D=Fs.triangulateShape(P,O);else{let ce=[],ye=[];for(let xe=0;xe<h;xe++){let Y=xe/h,re=p*Math.cos(Y*Math.PI/2),ge=m*Math.sin(Y*Math.PI/2)+x;for(let se=0,Ne=P.length;se<Ne;se++){let be=U(P[se],B[se],ge);he(be.x,be.y,-re),Y===0&&ce.push(be)}for(let se=0,Ne=T;se<Ne;se++){let be=O[se];Z=G[se];let Xe=[];for(let V=0,Ft=be.length;V<Ft;V++){let rt=U(be[V],Z[V],ge);he(rt.x,rt.y,-re),Y===0&&Xe.push(rt)}Y===0&&ye.push(Xe)}}D=Fs.triangulateShape(ce,ye)}let M=D.length,F=m+x;for(let ce=0;ce<R;ce++){let ye=f?U(I[ce],Q[ce],F):I[ce];_?(v.copy(b.normals[0]).multiplyScalar(ye.x),C.copy(b.binormals[0]).multiplyScalar(ye.y),A.copy(S[0]).add(v).add(C),he(A.x,A.y,A.z)):he(ye.x,ye.y,0)}for(let ce=1;ce<=u;ce++)for(let ye=0;ye<R;ye++){let xe=f?U(I[ye],Q[ye],F):I[ye];_?(v.copy(b.normals[ce]).multiplyScalar(xe.x),C.copy(b.binormals[ce]).multiplyScalar(xe.y),A.copy(S[ce]).add(v).add(C),he(A.x,A.y,A.z)):he(xe.x,xe.y,d/u*ce)}for(let ce=h-1;ce>=0;ce--){let ye=ce/h,xe=p*Math.cos(ye*Math.PI/2),Y=m*Math.sin(ye*Math.PI/2)+x;for(let re=0,ge=P.length;re<ge;re++){let se=U(P[re],B[re],Y);he(se.x,se.y,d+xe)}for(let re=0,ge=O.length;re<ge;re++){let se=O[re];Z=G[re];for(let Ne=0,be=se.length;Ne<be;Ne++){let Xe=U(se[Ne],Z[Ne],Y);_?he(Xe.x,Xe.y+S[u-1].y,S[u-1].x+xe):he(Xe.x,Xe.y,d+xe)}}}H(),J();function H(){let ce=r.length/3;if(f){let ye=0,xe=R*ye;for(let Y=0;Y<M;Y++){let re=D[Y];Fe(re[2]+xe,re[1]+xe,re[0]+xe)}ye=u+h*2,xe=R*ye;for(let Y=0;Y<M;Y++){let re=D[Y];Fe(re[0]+xe,re[1]+xe,re[2]+xe)}}else{for(let ye=0;ye<M;ye++){let xe=D[ye];Fe(xe[2],xe[1],xe[0])}for(let ye=0;ye<M;ye++){let xe=D[ye];Fe(xe[0]+R*u,xe[1]+R*u,xe[2]+R*u)}}i.addGroup(ce,r.length/3-ce,0)}function J(){let ce=r.length/3,ye=0;$(P,ye),ye+=P.length;for(let xe=0,Y=O.length;xe<Y;xe++){let re=O[xe];$(re,ye),ye+=re.length}i.addGroup(ce,r.length/3-ce,1)}function $(ce,ye){let xe=ce.length;for(;--xe>=0;){let Y=xe,re=xe-1;re<0&&(re=ce.length-1);for(let ge=0,se=u+h*2;ge<se;ge++){let Ne=R*ge,be=R*(ge+1),Xe=ye+Y+Ne,V=ye+re+Ne,Ft=ye+re+be,rt=ye+Y+be;Ae(Xe,V,Ft,rt)}}}function he(ce,ye,xe){l.push(ce),l.push(ye),l.push(xe)}function Fe(ce,ye,xe){Le(ce),Le(ye),Le(xe);let Y=r.length/3,re=y.generateTopUV(i,r,Y-3,Y-2,Y-1);ze(re[0]),ze(re[1]),ze(re[2])}function Ae(ce,ye,xe,Y){Le(ce),Le(ye),Le(Y),Le(ye),Le(xe),Le(Y);let re=r.length/3,ge=y.generateSideWallUV(i,r,re-6,re-3,re-2,re-1);ze(ge[0]),ze(ge[1]),ze(ge[3]),ze(ge[1]),ze(ge[2]),ze(ge[3])}function Le(ce){r.push(l[ce*3+0]),r.push(l[ce*3+1]),r.push(l[ce*3+2])}function ze(ce){s.push(ce.x),s.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return FS(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Nf[r.type]().fromJSON(r)),new n(i,e.options)}},US={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new Se(s,a),new Se(o,l),new Se(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[r*3],p=e[r*3+1],m=e[r*3+2],x=e[s*3],h=e[s*3+1],g=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-d),new Se(f,1-m),new Se(x,1-g)]:[new Se(o,1-l),new Se(u,1-d),new Se(p,1-m),new Se(h,1-g)]}};function FS(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hl=class n extends yn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,p=[],m=[],x=[],h=[];for(let g=0;g<u;g++){let y=g*f-a;for(let S=0;S<c;S++){let _=S*d-s;m.push(_,-y,0),x.push(0,0,1),h.push(S/o),h.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+c*g,_=y+c*(g+1),b=y+1+c*(g+1),C=y+1+c*g;p.push(S,_,C),p.push(_,b,C)}this.setIndex(p),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Px(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Px(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function On(n){let e={};for(let t=0;t<n.length;t++){let i=Zs(n[t]);for(let r in i)e[r]=i[r]}return e}function Px(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function BS(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var wy={clone:Zs,merge:On},zS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lr=class extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zS,this.fragmentShader=kS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=BS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new at().setHex(r.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Vt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mu=class extends lr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends Ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Au=class extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eu=class extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var os=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tu=class extends os{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pf,endingEnd:Pf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Df:s=e,o=2*t-i;break;case Lf:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Df:a=e,l=2*i-t;break;case Lf:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),x=m*m,h=x*m,g=-f*h+2*f*x-f*m,y=(1+f)*h+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-p)*h+(1.5+p)*x+.5*m,_=p*h-p*x;for(let b=0;b!==o;++b)s[b]=g*a[u+b]+y*a[c+b]+S*a[l+b]+_*a[d+b];return s}},wu=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*u;return s}},Cu=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ru=class extends os{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-t)/(r-t),x=1-m;for(let h=0;h!==o;++h)s[h]=a[c+h]*x+a[l+h]*m;return s}let f=o*2,p=e-1;for(let m=0;m!==o;++m){let x=a[c+m],h=a[l+m],g=p*f+m*2,y=d[g],S=d[g+1],_=e*f+m*2,b=u[_],C=u[_+1],v=HS(i,t,y,b,r);s[m]=Cy(v,x,S,C,h)}return s}};function Cy(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function GS(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function HS(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Cy(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=GS(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var fi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Qc(e.settings)&&(i.settings={inTangents:Ra(e.settings.inTangents,Array),outTangents:Ra(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ru(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bs:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case nu:t=this.InterpolantFactoryMethodSmooth;break;case If:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return nu;case this.InterpolantFactoryMethodBezier:return If}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Qc(this.settings)&&(Dx(this.settings.inTangents,e),Dx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Qc(this.settings)&&(Lx(this.settings.inTangents,e),Lx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Db(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===nu,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*i,f=d-i,p=d+i;for(let m=0;m!==i;++m){let x=t[d+m];if(x!==t[f+m]||x!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Qc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Dx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Ua;var ls=class extends fi{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Bs;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends fi{constructor(e,t,i,r){super(e,t,i,r)}};Iu.prototype.ValueTypeName="color";var Pu=class extends fi{constructor(e,t,i,r){super(e,t,i,r)}};Pu.prototype.ValueTypeName="number";var Du=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)jn.slerpFlat(s,0,a,c-o,a,c,l);return s}},dl=class extends fi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends fi{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Bs;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lu=class extends fi{constructor(e,t,i,r){super(e,t,i,r)}};Lu.prototype.ValueTypeName="vector";var Nu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ry=new Nu,Ou=class{constructor(e){this.manager=e!==void 0?e:Ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ou.DEFAULT_MATERIAL_NAME="__DEFAULT";var fl=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pl=class extends fl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rf=new bt,Nx=new j,Ox=new j,Uu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nx.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nx),Ox.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ox),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Rf,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Rf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eu=new j,tu=new jn,or=new j,ml=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eu,tu,or),or.x===1&&or.y===1&&or.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,or.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(eu,tu,or),or.x===1&&or.y===1&&or.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,or.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new j,Ux=new Se,Fx=new Se,qn=class extends ml{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Ux,Fx),t.subVectors(Fx,Ux)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gl=class extends ml{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bf=class extends Uu{constructor(){super(new gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xl=class extends fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Bf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ia=-90,Pa=1,Ya=class extends En{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qn(Ia,Pa,e,t);r.layers=this.layers,this.add(r);let s=new qn(Ia,Pa,e,t);s.layers=this.layers,this.add(s);let a=new qn(Ia,Pa,e,t);a.layers=this.layers,this.add(a);let o=new qn(Ia,Pa,e,t);o.layers=this.layers,this.add(o);let l=new qn(Ia,Pa,e,t);l.layers=this.layers,this.add(l);let c=new qn(Ia,Pa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Fu=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vp="\\[\\]\\.:\\/",VS=new RegExp("["+vp+"]","g"),_p="[^"+vp+"]",WS="[^"+vp.replace("\\.","")+"]",qS=/((?:WC+[\/:])*)/.source.replace("WC",_p),XS=/(WCOD+)?/.source.replace("WCOD",WS),jS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_p),YS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_p),$S=new RegExp("^"+qS+XS+jS+YS+"$"),ZS=["material","materials","bones","map"],zf=class{constructor(e,t,i){let r=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(VS,"")}static parseTrackName(e){let t=$S.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ZS.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=zf;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aR=new Float32Array(1);var $a=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var kf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var yl=class extends Wi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function bp(n,e,t,i){let r=JS(i);switch(t){case ap:return n*e;case lp:return n*e/r.components*r.byteLength;case Wu:return n*e/r.components*r.byteLength;case fs:return n*e*2/r.components*r.byteLength;case qu:return n*e*2/r.components*r.byteLength;case op:return n*e*3/r.components*r.byteLength;case pi:return n*e*4/r.components*r.byteLength;case Xu:return n*e*4/r.components*r.byteLength;case _l:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yu:case Zu:return Math.max(n,16)*Math.max(e,8)/4;case ju:case $u:return Math.max(n,8)*Math.max(e,8)/2;case Ju:case Ku:case eh:case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qu:case Al:case nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xh:case yh:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _h:case bh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case Sh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function JS(n){switch(n){case ni:case np:return{byteLength:1,components:1};case eo:case ip:case Yi:return{byteLength:2,components:1};case Hu:case Vu:return{byteLength:2,components:4};case Xi:case Gu:case ji:return{byteLength:4,components:1};case rp:case sp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jy(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function KS(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<d.length;p++){let m=d[f],x=d[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,m=d.length;p<m;p++){let x=d[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var QS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eM=`#ifdef USE_ALPHAHASH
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
#endif`,tM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sM=`#ifdef USE_AOMAP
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
#endif`,aM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oM=`#ifdef USE_BATCHING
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
#endif`,lM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dM=`#ifdef USE_IRIDESCENCE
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
#endif`,fM=`#ifdef USE_BUMPMAP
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
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_M=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,SM=`#define PI 3.141592653589793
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
} // validated`,MM=`vec3 transformedNormal = objectNormal;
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
#endif`,AM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,EM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CM="gl_FragColor = linearToOutputTexel( gl_FragColor );",RM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IM=`#ifdef USE_ENVMAP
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
#endif`,PM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,DM=`#ifdef USE_ENVMAP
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
#endif`,LM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NM=`#ifdef USE_ENVMAP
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
#endif`,OM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,UM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zM=`#ifdef USE_GRADIENTMAP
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
}`,kM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,WM=`#ifdef USE_ENVMAP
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
#endif`,qM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$M=`PhysicalMaterial material;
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
#endif`,ZM=`uniform sampler2D dfgLUT;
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
}`,JM=`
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
#endif`,KM=`#if defined( RE_IndirectDiffuse )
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
#endif`,QM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lA=`#if defined( USE_POINTS_UV )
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
#endif`,cA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dA=`#if defined( USE_MORPHCOLORS )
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
#endif`,fA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pA=`#ifdef USE_MORPHTARGETS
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
#endif`,mA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_A=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bA=`#ifdef USE_NORMALMAP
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
#endif`,SA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FA=`float getShadowMask() {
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
}`,BA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zA=`#ifdef USE_SKINNING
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
#endif`,kA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GA=`#ifdef USE_SKINNING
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
#endif`,HA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,XA=`#ifdef USE_TRANSMISSION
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
#endif`,jA=`#ifdef USE_TRANSMISSION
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
#endif`,YA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,KA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QA=`uniform sampler2D t2D;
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
}`,eE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tE=`uniform float backgroundBlurriness;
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
}`,nE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rE=`#include <common>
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
}`,sE=`#if DEPTH_PACKING == 3200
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
}`,aE=`#define DISTANCE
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
}`,oE=`#define DISTANCE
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
}`,lE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uE=`uniform float scale;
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
}`,hE=`uniform vec3 diffuse;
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
}`,dE=`#include <common>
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
}`,fE=`uniform vec3 diffuse;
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
}`,pE=`#define LAMBERT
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
}`,mE=`#define LAMBERT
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
}`,gE=`#define MATCAP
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
}`,xE=`#define MATCAP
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
}`,yE=`#define NORMAL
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
}`,vE=`#define NORMAL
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
}`,_E=`#define PHONG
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
}`,bE=`#define PHONG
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
}`,SE=`#define STANDARD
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
}`,ME=`#define STANDARD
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
}`,AE=`#define TOON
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
}`,EE=`#define TOON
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
}`,TE=`uniform float size;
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
}`,wE=`uniform vec3 diffuse;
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
}`,CE=`#include <common>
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
}`,RE=`uniform vec3 color;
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
}`,IE=`uniform float rotation;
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
}`,PE=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:QS,alphahash_pars_fragment:eM,alphamap_fragment:tM,alphamap_pars_fragment:nM,alphatest_fragment:iM,alphatest_pars_fragment:rM,aomap_fragment:sM,aomap_pars_fragment:aM,batching_pars_vertex:oM,batching_vertex:lM,begin_vertex:cM,beginnormal_vertex:uM,bsdfs:hM,iridescence_fragment:dM,bumpmap_pars_fragment:fM,clipping_planes_fragment:pM,clipping_planes_pars_fragment:mM,clipping_planes_pars_vertex:gM,clipping_planes_vertex:xM,color_fragment:yM,color_pars_fragment:vM,color_pars_vertex:_M,color_vertex:bM,common:SM,defaultnormal_vertex:MM,displacementmap_pars_vertex:AM,displacementmap_vertex:EM,emissivemap_fragment:TM,emissivemap_pars_fragment:wM,colorspace_fragment:CM,colorspace_pars_fragment:RM,envmap_fragment:IM,envmap_common_pars_fragment:PM,envmap_pars_fragment:DM,envmap_pars_vertex:LM,envmap_physical_pars_fragment:WM,envmap_vertex:NM,fog_vertex:OM,fog_pars_vertex:UM,fog_fragment:FM,fog_pars_fragment:BM,gradientmap_pars_fragment:zM,lightmap_pars_fragment:kM,lights_lambert_fragment:GM,lights_lambert_pars_fragment:HM,lights_pars_begin:VM,lights_toon_fragment:qM,lights_toon_pars_fragment:XM,lights_phong_fragment:jM,lights_phong_pars_fragment:YM,lights_physical_fragment:$M,lights_physical_pars_fragment:ZM,lights_fragment_begin:JM,lights_fragment_maps:KM,lights_fragment_end:QM,lightprobes_pars_fragment:eA,logdepthbuf_fragment:tA,logdepthbuf_pars_fragment:nA,logdepthbuf_pars_vertex:iA,logdepthbuf_vertex:rA,map_fragment:sA,map_pars_fragment:aA,map_particle_fragment:oA,map_particle_pars_fragment:lA,metalnessmap_fragment:cA,metalnessmap_pars_fragment:uA,morphinstance_vertex:hA,morphcolor_vertex:dA,morphnormal_vertex:fA,morphtarget_pars_vertex:pA,morphtarget_vertex:mA,normal_fragment_begin:gA,normal_fragment_maps:xA,normal_pars_fragment:yA,normal_pars_vertex:vA,normal_vertex:_A,normalmap_pars_fragment:bA,clearcoat_normal_fragment_begin:SA,clearcoat_normal_fragment_maps:MA,clearcoat_pars_fragment:AA,iridescence_pars_fragment:EA,opaque_fragment:TA,packing:wA,premultiplied_alpha_fragment:CA,project_vertex:RA,dithering_fragment:IA,dithering_pars_fragment:PA,roughnessmap_fragment:DA,roughnessmap_pars_fragment:LA,shadowmap_pars_fragment:NA,shadowmap_pars_vertex:OA,shadowmap_vertex:UA,shadowmask_pars_fragment:FA,skinbase_vertex:BA,skinning_pars_vertex:zA,skinning_vertex:kA,skinnormal_vertex:GA,specularmap_fragment:HA,specularmap_pars_fragment:VA,tonemapping_fragment:WA,tonemapping_pars_fragment:qA,transmission_fragment:XA,transmission_pars_fragment:jA,uv_pars_fragment:YA,uv_pars_vertex:$A,uv_vertex:ZA,worldpos_vertex:JA,background_vert:KA,background_frag:QA,backgroundCube_vert:eE,backgroundCube_frag:tE,cube_vert:nE,cube_frag:iE,depth_vert:rE,depth_frag:sE,distance_vert:aE,distance_frag:oE,equirect_vert:lE,equirect_frag:cE,linedashed_vert:uE,linedashed_frag:hE,meshbasic_vert:dE,meshbasic_frag:fE,meshlambert_vert:pE,meshlambert_frag:mE,meshmatcap_vert:gE,meshmatcap_frag:xE,meshnormal_vert:yE,meshnormal_frag:vE,meshphong_vert:_E,meshphong_frag:bE,meshphysical_vert:SE,meshphysical_frag:ME,meshtoon_vert:AE,meshtoon_frag:EE,points_vert:TE,points_frag:wE,shadow_vert:CE,shadow_frag:RE,sprite_vert:IE,sprite_frag:PE},Ue={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},hr={basic:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:On([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:On([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:On([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:On([Ue.points,Ue.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:On([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:On([Ue.common,Ue.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:On([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:On([Ue.sprite,Ue.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:On([Ue.common,Ue.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:On([Ue.lights,Ue.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};hr.physical={uniforms:On([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Ah={r:0,b:0,g:0},DE=new bt,Ky=new tt;Ky.set(-1,0,0,0,1,0,0,0,1);function LE(n,e,t,i,r,s){let a=new at(0),o=r===!0?0:1,l,c,u=null,d=0,f=null;function p(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let _=y.backgroundBlurriness>0;S=e.get(S,_)}return S}function m(y){let S=!1,_=p(y);_===null?h(a,o):_&&_.isColor&&(h(_,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,S){let _=p(S);_&&_.isCubeTexture?(c===void 0&&(c=new Tn(new as(1,1,1),new lr({name:"BackgroundCubeMaterial",uniforms:Zs(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(DE.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ky),c.material.toneMapped=yt.getTransfer(_.colorSpace)!==Ct,(u!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Tn(new hl(2,2),new lr({name:"BackgroundMaterial",uniforms:Zs(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=yt.getTransfer(_.colorSpace)!==Ct,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,S){y.getRGB(Ah,yp(n)),t.buffers.color.setClear(Ah.r,Ah.g,Ah.b,S,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,h(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,h(a,o)},render:m,addToRenderList:x,dispose:g}}function NE(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(O,X,L,T,P){let U=!1,R=d(O,T,L,X);s!==R&&(s=R,c(s.object)),U=p(O,T,L,P),U&&m(O,T,L,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,_(O,X,L,T),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function u(O){return n.deleteVertexArray(O)}function d(O,X,L,T){let P=T.wireframe===!0,U=i[X.id];U===void 0&&(U={},i[X.id]=U);let R=O.isInstancedMesh===!0?O.id:0,W=U[R];W===void 0&&(W={},U[R]=W);let B=W[L.id];B===void 0&&(B={},W[L.id]=B);let G=B[P];return G===void 0&&(G=f(l()),B[P]=G),G}function f(O){let X=[],L=[],T=[];for(let P=0;P<t;P++)X[P]=0,L[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:L,attributeDivisors:T,object:O,attributes:{},index:null}}function p(O,X,L,T){let P=s.attributes,U=X.attributes,R=0,W=L.getAttributes();for(let B in W)if(W[B].location>=0){let Z=P[B],Q=U[B];if(Q===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(Q=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(Q=O.instanceColor)),Z===void 0||Z.attribute!==Q||Q&&Z.data!==Q.data)return!0;R++}return s.attributesNum!==R||s.index!==T}function m(O,X,L,T){let P={},U=X.attributes,R=0,W=L.getAttributes();for(let B in W)if(W[B].location>=0){let Z=U[B];Z===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(Z=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(Z=O.instanceColor));let Q={};Q.attribute=Z,Z&&Z.data&&(Q.data=Z.data),P[B]=Q,R++}s.attributes=P,s.attributesNum=R,s.index=T}function x(){let O=s.newAttributes;for(let X=0,L=O.length;X<L;X++)O[X]=0}function h(O){g(O,0)}function g(O,X){let L=s.newAttributes,T=s.enabledAttributes,P=s.attributeDivisors;L[O]=1,T[O]===0&&(n.enableVertexAttribArray(O),T[O]=1),P[O]!==X&&(n.vertexAttribDivisor(O,X),P[O]=X)}function y(){let O=s.newAttributes,X=s.enabledAttributes;for(let L=0,T=X.length;L<T;L++)X[L]!==O[L]&&(n.disableVertexAttribArray(L),X[L]=0)}function S(O,X,L,T,P,U,R){R===!0?n.vertexAttribIPointer(O,X,L,P,U):n.vertexAttribPointer(O,X,L,T,P,U)}function _(O,X,L,T){x();let P=T.attributes,U=L.getAttributes(),R=X.defaultAttributeValues;for(let W in U){let B=U[W];if(B.location>=0){let G=P[W];if(G===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(G=O.instanceColor)),G!==void 0){let Z=G.normalized,Q=G.itemSize,D=e.get(G);if(D===void 0)continue;let M=D.buffer,F=D.type,H=D.bytesPerElement,J=F===n.INT||F===n.UNSIGNED_INT||G.gpuType===Gu;if(G.isInterleavedBufferAttribute){let $=G.data,he=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Fe=G.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let Ae=0;Ae<B.locationSize;Ae++)g(B.location+Ae,$.meshPerAttribute);O.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ae=0;Ae<B.locationSize;Ae++)h(B.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,M);for(let Ae=0;Ae<B.locationSize;Ae++)S(B.location+Ae,Q/B.locationSize,F,Z,he*H,(Fe+Q/B.locationSize*Ae)*H,J)}else{if(G.isInstancedBufferAttribute){for(let $=0;$<B.locationSize;$++)g(B.location+$,G.meshPerAttribute);O.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let $=0;$<B.locationSize;$++)h(B.location+$);n.bindBuffer(n.ARRAY_BUFFER,M);for(let $=0;$<B.locationSize;$++)S(B.location+$,Q/B.locationSize,F,Z,Q*H,Q/B.locationSize*$*H,J)}}else if(R!==void 0){let Z=R[W];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(B.location,Z);break;case 3:n.vertexAttrib3fv(B.location,Z);break;case 4:n.vertexAttrib4fv(B.location,Z);break;default:n.vertexAttrib1fv(B.location,Z)}}}}y()}function b(){z();for(let O in i){let X=i[O];for(let L in X){let T=X[L];for(let P in T){let U=T[P];for(let R in U)u(U[R].object),delete U[R];delete T[P]}}delete i[O]}}function C(O){if(i[O.id]===void 0)return;let X=i[O.id];for(let L in X){let T=X[L];for(let P in T){let U=T[P];for(let R in U)u(U[R].object),delete U[R];delete T[P]}}delete i[O.id]}function v(O){for(let X in i){let L=i[X];for(let T in L){let P=L[T];if(P[O.id]===void 0)continue;let U=P[O.id];for(let R in U)u(U[R].object),delete U[R];delete P[O.id]}}}function A(O){for(let X in i){let L=i[X],T=O.isInstancedMesh===!0?O.id:0,P=L[T];if(P!==void 0){for(let U in P){let R=P[U];for(let W in R)u(R[W].object),delete R[W];delete P[U]}delete L[T],Object.keys(L).length===0&&delete i[X]}}}function z(){I(),a=!0,s!==r&&(s=r,c(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:z,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:C,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:h,disableUnusedAttributes:y}}function OE(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function UE(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==pi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===Yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ni&&v!==ji&&!A&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:h,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:b,samples:C}}function FE(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Wn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let m=d.clippingPlanes,x=d.clipIntersection,h=d.clipShadows,g=n.get(d);if(!r||m===null||m.length===0||s&&!h)s?u(null):c();else{let y=s?0:i,S=y*4,_=g.clippingState||null;l.value=_,_=u(m,f,S,p);for(let b=0;b!==S;++b)_[b]=t[b];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,m){let x=d!==null?d.length:0,h=null;if(x!==0){if(h=l.value,m!==!0||h===null){let g=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(h===null||h.length<g)&&(h=new Float32Array(g));for(let S=0,_=p;S!==x;++S,_+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(h,_),h[_+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,h}}var Cl=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new el(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new as(5,5,5),s=new lr({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:Vs});s.uniforms.tEquirect.value=t;let a=new Tn(r,s),o=t.minFilter;return t.minFilter===qi&&(t.minFilter=An),new Ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Iy=256,BE=3,zE=20,Qy=256,ev=16,kE=3,GE=new j,HE=new at,Th=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ya(1,10,null),this._boxMesh=new Tn(new as(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=GE}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(HE));let h=new Ya(i,r,u);return h.position.copy(o),h.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ly(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Iy,mp(e))}_fromTexture(e,t){e.mapping===qs||e.mapping===Ka?this._setSize(e.image.length===0?Iy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Py(e,!1,!1),i=Math.log2(e)-BE;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Py(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qs||e.mapping===Ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ly()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dy()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VE(),this._integrationMaterial=WE());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ev);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-kE)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Qy*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qE());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function Py(n,e,t){return new Cl(n,{minFilter:qi,generateMipmaps:e,type:Yi,colorSpace:jo,depthBuffer:t})}function Rl(n,e,t){return new lr({name:n,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:$n,blending:Vs,depthTest:!1,depthWrite:!1})}function VE(){return Rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qy}u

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
	`)}function WE(){return Rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ev}},`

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
	`)}function qE(){return Rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zE}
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
	`)}function Dy(){return Rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ly(){return Rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function XE(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?a(f):s(f)}function s(f){if(f&&f.isTexture){let p=f.mapping;if(p===Bu||p===zu)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Cl(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===Bu||p===zu,x=p===qs||p===Ka;if(m||x){let h=t.get(f),g=h!==void 0?h.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Th(n)),h=m?i.fromEquirectangular(f,h):i.fromCubemap(f,h),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),h.texture;if(h!==void 0)return h.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Th(n)),h=m?i.fromEquirectangular(f):i.fromCubemap(f),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),f.addEventListener("dispose",u),h.texture):null}}}return f}function o(f,p){return p===Bu?f.mapping=qs:p===zu&&(f.mapping=Ka),f}function l(f){let p=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function jE(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ho("WebGLRenderer: "+i+" extension not supported."),r}}}function YE(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let h in m.attributes)e.remove(m.attributes[h]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);let x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let h in x)e.update(x[h],n.ARRAY_BUFFER)}function d(m){let x=m.index,h=m.attributes.position,g=0;if(h===void 0)return;let y=x!==null?x.array.length:h.array.length/3-1,S=h.count>=65535?Qo:Ko,_=new S(Math.ceil(y/3)*6,1),b=_.array;if(x!==null){let v=x.array;g=x.version;for(let A=0,z=0;A<y;A+=3){let I=v[A+0],O=v[A+1],X=v[A+2];b[z++]=I,b[z++]=O,b[z++]=O,b[z++]=X,b[z++]=X,b[z++]=I}}else{g=h.version;for(let v=0,A=0;v<y;v+=3){let z=v+0,I=v+1,O=v+2;b[A++]=z,b[A++]=I,b[A++]=I,b[A++]=O,b[A++]=O,b[A++]=z}}_.version=g;let C=s.get(m);C&&e.remove(C),s.set(m,_)}function f(m){let x=s.get(m);if(x){let h=m.index;h!==null&&x.version<h.version&&d(m)}else d(m);return s.get(m)}function p(){for(let m in r){let x=r[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function $E(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,d*a,p),t.update(f,i,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let x=0;for(let h=0;h<p;h++)x+=f[h];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ZE(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function JE(n,e,t){let i=new WeakMap,r=new Vt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let z=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let _=o.attributes.position.count*S,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*b*4*d),v=new Zo(C,_,b,d);v.type=ji,v.needsUpdate=!0;let A=S*4;for(let I=0;I<d;I++){let O=h[I],X=g[I],L=y[I],T=_*b*4*I;for(let P=0;P<O.count;P++){let U=P*A;p===!0&&(r.fromBufferAttribute(O,P),C[T+U+0]=r.x,C[T+U+1]=r.y,C[T+U+2]=r.z,C[T+U+3]=0),m===!0&&(r.fromBufferAttribute(X,P),C[T+U+4]=r.x,C[T+U+5]=r.y,C[T+U+6]=r.z,C[T+U+7]=0),x===!0&&(r.fromBufferAttribute(L,P),C[T+U+8]=r.x,C[T+U+9]=r.y,C[T+U+10]=r.z,C[T+U+11]=L.itemSize===4?r.w:1)}}f={count:d,texture:v,size:new Se(_,b)},i.set(o,f),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function KE(n,e,t,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var QE={[Yf]:"LINEAR_TONE_MAPPING",[$f]:"REINHARD_TONE_MAPPING",[Zf]:"CINEON_TONE_MAPPING",[Jf]:"ACES_FILMIC_TONE_MAPPING",[Qf]:"AGX_TONE_MAPPING",[ep]:"NEUTRAL_TONE_MAPPING",[Kf]:"CUSTOM_TONE_MAPPING"};function eT(n,e,t,i,r,s){let a=new hi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new yn;u.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let d=new Mu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tn(u,d),p=new gl(-1,1,1,-1,0,1),m=null,x=null,h=!1,g,y=null,S=[],_=!1;this.setSize=function(b,C){a.setSize(b,C),o!==null&&o.setSize(b,C),l!==null&&l.setSize(b,C);for(let v=0;v<S.length;v++){let A=S[v];A.setSize&&A.setSize(b,C)}},this.setEffects=function(b){S=b,_=S.length>0&&S[0].isRenderPass===!0;let C=a.width,v=a.height;S.length>0&&o===null&&(o=new hi(C,v,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),l=new hi(C,v,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));let A=r===!0&&S.some(z=>z.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Pr(C,v),s===!0&&(c.format=Lr,c.type=js)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let z=0;z<S.length;z++){let I=S[z];I.setSize&&I.setSize(C,v),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,C){if(h||b.toneMapping===cr&&S.length===0)return!1;if(y=C,C!==null){let v=C.width,A=C.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return _===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=cr,!0},this.hasRenderPass=function(){return _},this.end=function(b,C){b.toneMapping=g,h=!0;let v=a,A=o;for(let z=0;z<S.length;z++){let I=S[z];I.enabled!==!1&&(I.render(b,A,v,C),I.needsSwap!==!1&&(v=A,A=A===o?l:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,d.defines={},yt.getTransfer(m)===Ct&&(d.defines.SRGB_TRANSFER="");let z=QE[x];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(y),b.render(f,p),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var tv=new Yn,nv=new Pr(1,1),iv=new tl(1),rv=new Zo,sv=new du,av=new el,Ny=[],Oy=[],Uy=new Float32Array(16),Fy=new Float32Array(9),By=new Float32Array(4);function no(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ny[r];if(s===void 0&&(s=new Float32Array(r),Ny[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ch(n,e){let t=Oy[e];t===void 0&&(t=new Int32Array(e),Oy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),un(t,e)}}function iT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),un(t,e)}}function rT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),un(t,e)}}function sT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;By.set(i),n.uniformMatrix2fv(this.addr,!1,By),un(t,i)}}function aT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Fy.set(i),n.uniformMatrix3fv(this.addr,!1,Fy),un(t,i)}}function oT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Uy.set(i),n.uniformMatrix4fv(this.addr,!1,Uy),un(t,i)}}function lT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),un(t,e)}}function uT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),un(t,e)}}function hT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),un(t,e)}}function dT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),un(t,e)}}function pT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),un(t,e)}}function mT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),un(t,e)}}function Rh(n){return n.version===0&&(n.compareFunction=hp,n.needsUpdate=!0),n}function gT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Rh(nv):s=tv,t.setTexture2D(e||s,r)}function xT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||sv,r)}function yT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Rh(iv):s=av,t.setTextureCube(e||s,r)}function vT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||rv,r)}function _T(n){switch(n){case 5126:return tT;case 35664:return nT;case 35665:return iT;case 35666:return rT;case 35674:return sT;case 35675:return aT;case 35676:return oT;case 5124:case 35670:return lT;case 35667:case 35671:return cT;case 35668:case 35672:return uT;case 35669:case 35673:return hT;case 5125:return dT;case 36294:return fT;case 36295:return pT;case 36296:return mT;case 35678:case 36198:case 36298:case 36306:case 35682:return gT;case 35679:case 36299:case 36307:return xT;case 35680:case 36300:case 36308:case 36293:return yT;case 36289:case 36303:case 36311:case 36292:return vT}}function bT(n,e){n.uniform1fv(this.addr,e)}function ST(n,e){let t=no(e,this.size,2);n.uniform2fv(this.addr,t)}function MT(n,e){let t=no(e,this.size,3);n.uniform3fv(this.addr,t)}function AT(n,e){let t=no(e,this.size,4);n.uniform4fv(this.addr,t)}function ET(n,e){let t=no(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function TT(n,e){let t=no(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wT(n,e){let t=no(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function CT(n,e){n.uniform1iv(this.addr,e)}function RT(n,e){n.uniform2iv(this.addr,e)}function IT(n,e){n.uniform3iv(this.addr,e)}function PT(n,e){n.uniform4iv(this.addr,e)}function DT(n,e){n.uniform1uiv(this.addr,e)}function LT(n,e){n.uniform2uiv(this.addr,e)}function NT(n,e){n.uniform3uiv(this.addr,e)}function OT(n,e){n.uniform4uiv(this.addr,e)}function UT(n,e,t){let i=this.cache,r=e.length,s=Ch(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rh(nv):a=tv;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function FT(n,e,t){let i=this.cache,r=e.length,s=Ch(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||sv,s[a])}function BT(n,e,t){let i=this.cache,r=e.length,s=Ch(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Rh(iv):a=av;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function zT(n,e,t){let i=this.cache,r=e.length,s=Ch(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||rv,s[a])}function kT(n){switch(n){case 5126:return bT;case 35664:return ST;case 35665:return MT;case 35666:return AT;case 35674:return ET;case 35675:return TT;case 35676:return wT;case 5124:case 35670:return CT;case 35667:case 35671:return RT;case 35668:case 35672:return IT;case 35669:case 35673:return PT;case 5125:return DT;case 36294:return LT;case 36295:return NT;case 36296:return OT;case 35678:case 36198:case 36298:case 36306:case 35682:return UT;case 35679:case 36299:case 36307:return FT;case 35680:case 36300:case 36308:case 36293:return BT;case 36289:case 36303:case 36311:case 36292:return zT}}var Ap=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_T(t.type)}},Ep=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kT(t.type)}},Tp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Sp=/(\w+)(\])?(\[|\.)?/g;function zy(n,e){n.seq.push(e),n.map[e.id]=e}function GT(n,e,t){let i=n.name,r=i.length;for(Sp.lastIndex=0;;){let s=Sp.exec(i),a=Sp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){zy(t,c===void 0?new Ap(o,n,e):new Ep(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Tp(o),zy(t,d)),t=d}}}var to=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);GT(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function ky(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var HT=37297,VT=0;function WT(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Gy=new tt;function qT(n){yt._getMatrix(Gy,yt.workingColorSpace,n);let e=`mat3( ${Gy.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Yo:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+WT(n.getShaderSource(e),o)}else return s}function XT(n,e){let t=qT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jT={[Yf]:"Linear",[$f]:"Reinhard",[Zf]:"Cineon",[Jf]:"ACESFilmic",[Qf]:"AgX",[ep]:"Neutral",[Kf]:"Custom"};function YT(n,e){let t=jT[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eh=new j;function $T(){yt.getLuminanceCoefficients(Eh);let n=Eh.x.toFixed(4),e=Eh.y.toFixed(4),t=Eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function JT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function KT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wl(n){return n!==""}function Vy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var QT=/^[ \t]*#include +<([\w\d./]+)>/gm;function wp(n){return n.replace(QT,ew)}function ew(n,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wp(t)}var tw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qy(n){return n.replace(tw,nw)}function nw(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xy(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var iw={[vl]:"SHADOWMAP_TYPE_PCF",[Za]:"SHADOWMAP_TYPE_VSM"};function rw(n){return iw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sw={[Ka]:"ENVMAP_MODE_REFRACTION"};function aw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ow={[jf]:"ENVMAP_BLENDING_MULTIPLY",[sy]:"ENVMAP_BLENDING_MIX",[ay]:"ENVMAP_BLENDING_ADD"};function lw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ow[n.combine]||"ENVMAP_BLENDING_NONE"}function cw(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=rw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=aw(t),d=lw(t),f=ZT(t),p=JT(s),m=r.createProgram(),x,h,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wl).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wl).join(`
`),h.length>0&&(h+=`
`)):(x=[Xy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),h=[Xy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cr?"#define TONE_MAPPING":"",t.toneMapping!==cr?ht.tonemapping_pars_fragment:"",t.toneMapping!==cr?YT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,XT("linearToOutputTexel",t.outputColorSpace),$T(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wl).join(`
`)),a=wp(a),a=Vy(a,t),a=Wy(a,t),o=wp(o),o=Vy(o,t),o=Wy(o,t),a=qy(a),o=qy(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",t.glslVersion===dp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=g+x+a,S=g+h+o,_=ky(r,r.VERTEX_SHADER,y),b=ky(r,r.FRAGMENT_SHADER,S);r.attachShader(m,_),r.attachShader(m,b),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function C(I){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(m)||"",X=r.getShaderInfoLog(_)||"",L=r.getShaderInfoLog(b)||"",T=O.trim(),P=X.trim(),U=L.trim(),R=!0,W=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,_,b);else{let B=Hy(r,_,"vertex"),G=Hy(r,b,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+T+`
`+B+`
`+G)}else T!==""?Ze("WebGLProgram: Program Info Log:",T):(P===""||U==="")&&(W=!1);W&&(I.diagnostics={runnable:R,programLog:T,vertexShader:{log:P,prefix:x},fragmentShader:{log:U,prefix:h}})}r.deleteShader(_),r.deleteShader(b),v=new to(r,m),A=KT(r,m)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(m,HT)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VT++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=b,this}var uw=0,Cp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rp(e),t.set(e,i)),i}},Rp=class{constructor(e){this.id=uw++,this.code=e,this.usedTimes=0}};function hw(n){return n===fs||n===Al||n===El}function dw(n,e,t,i,r,s){let a=new Jo,o=new Cp,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,A,z,I,O,X){let L=I.fog,T=O.geometry,P=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,R=e.get(v.envMap||P,U),W=f[v.type],B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&Ze("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let G=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Z=G!==void 0?G.length:0,Q=0;T.morphAttributes.position!==void 0&&(Q=1),T.morphAttributes.normal!==void 0&&(Q=2),T.morphAttributes.color!==void 0&&(Q=3);let D,M,F,H;if(W){let Oe=hr[W];D=Oe.vertexShader,M=Oe.fragmentShader}else{D=v.vertexShader,M=v.fragmentShader;let Oe=o.getVertexShaderStage(v),It=o.getFragmentShaderStage(v);o.update(v,Oe,It),F=Oe.id,H=It.id}let J=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),he=O.isInstancedMesh===!0,Fe=O.isBatchedMesh===!0,Ae=!!v.map,Le=!!v.matcap,ze=!!R,ce=ze&&R.isPMREMTexture===!0,ye=!!v.aoMap,xe=!!v.lightMap,Y=!!v.bumpMap&&v.wireframe===!1,re=!!v.normalMap,ge=!!v.displacementMap,se=!!v.emissiveMap,Ne=!!v.metalnessMap,be=!!v.roughnessMap,Xe=v.anisotropy>0,V=v.clearcoat>0,Ft=v.diffuseRoughness>0,rt=v.dispersion>0,Lt=v.retroreflectivity>0,Ie=v.iridescence>0,Zt=v.sheen>0,$e=v.transmission>0,et=Xe&&!!v.anisotropyMap,N=V&&!!v.clearcoatMap,E=V&&!!v.clearcoatNormalMap,te=V&&!!v.clearcoatRoughnessMap,ve=Ft&&!!v.diffuseRoughnessMap,me=Ie&&!!v.iridescenceMap,Ee=Ie&&!!v.iridescenceThicknessMap,Pe=Zt&&!!v.sheenColorMap,de=Zt&&!!v.sheenRoughnessMap,fe=!!v.specularMap,we=!!v.specularColorMap,k=!!v.specularIntensityMap,pe=$e&&!!v.transmissionMap,oe=$e&&!!v.thicknessMap,Ce=!!v.gradientMap,Me=!!v.alphaMap,Te=v.alphaTest>0,je=!!v.alphaHash,lt=!!v.extensions,_e=cr;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_e=n.toneMapping);let Ye=ce?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,ot={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:D,fragmentShader:M,defines:v.defines,customVertexShaderID:F,customFragmentShaderID:H,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:Fe,batchingColor:Fe&&O._colorsTexture!==null,instancing:he,instancingColor:he&&O.instanceColor!==null,instancingMorph:he&&O.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ae,matcap:Le,envMap:ze,envMapMode:ze&&R.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ye.length-1:null,envMapSize:ce?Ye[0].width:null,aoMap:ye,lightMap:xe,bumpMap:Y,normalMap:re,displacementMap:ge,emissiveMap:se,normalMapObjectSpace:re&&v.normalMapType===ly,normalMapTangentSpace:re&&v.normalMapType===Mh,packedNormalMap:re&&v.normalMapType===Mh&&hw(v.normalMap.format),metalnessMap:Ne,roughnessMap:be,anisotropy:Xe,anisotropyMap:et,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:te,diffuseRoughness:Ft,diffuseRoughnessMap:ve,dispersion:rt,retroreflection:Lt,iridescence:Ie,iridescenceMap:me,iridescenceThicknessMap:Ee,sheen:Zt,sheenColorMap:Pe,sheenRoughnessMap:de,specularMap:fe,specularColorMap:we,specularIntensityMap:k,transmission:$e,transmissionMap:pe,thicknessMap:oe,gradientMap:Ce,opaque:v.transparent===!1&&v.blending===Ja&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:Te,alphaHash:je,combine:v.combine,mapUv:Ae&&p(v.map.channel),aoMapUv:ye&&p(v.aoMap.channel),lightMapUv:xe&&p(v.lightMap.channel),bumpMapUv:Y&&p(v.bumpMap.channel),normalMapUv:re&&p(v.normalMap.channel),displacementMapUv:ge&&p(v.displacementMap.channel),emissiveMapUv:se&&p(v.emissiveMap.channel),metalnessMapUv:Ne&&p(v.metalnessMap.channel),roughnessMapUv:be&&p(v.roughnessMap.channel),anisotropyMapUv:et&&p(v.anisotropyMap.channel),clearcoatMapUv:N&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:de&&p(v.sheenRoughnessMap.channel),specularMapUv:fe&&p(v.specularMap.channel),specularColorMapUv:we&&p(v.specularColorMap.channel),specularIntensityMapUv:k&&p(v.specularIntensityMap.channel),transmissionMapUv:pe&&p(v.transmissionMap.channel),thicknessMapUv:oe&&p(v.thicknessMap.channel),alphaMapUv:Me&&p(v.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(re||Xe),vertexNormals:!!T.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!T.attributes.uv&&(Ae||Me),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||T.attributes.normal===void 0&&re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:$,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Q,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:X.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ae&&v.map.isVideoTexture===!0&&yt.getTransfer(v.map.colorSpace)===Ct,decodeVideoTextureEmissive:se&&v.emissiveMap.isVideoTexture===!0&&yt.getTransfer(v.emissiveMap.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wn,flipSided:v.side===$n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:lt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&v.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function x(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)A.push(z),A.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(h(A,v),g(A,v),A.push(n.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function h(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function g(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let A=f[v.type],z;if(A){let I=hr[A];z=wy.clone(I.uniforms)}else z=v.uniforms;return z}function S(v,A){let z=u.get(A);return z!==void 0?++z.usedTimes:(z=new cw(n,A,v,r),c.push(z),u.set(A,z)),z}function _(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function C(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:C}}function fw(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function pw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function jy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yy(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,x,h,g){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:h,group:g},n[e]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=m,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=h,y.group=g),e++,y}function l(f,p,m,x,h,g,y){y.reversedDepth===!0&&(h=-h);let S=o(f,p,m,x,h,g);m.transmission>0?i.push(S):m.transparent===!0?r.push(S):t.push(S)}function c(f,p,m,x,h,g){let y=o(f,p,m,x,h,g);m.transmission>0?i.unshift(y):m.transparent===!0?r.unshift(y):t.unshift(y)}function u(f,p){t.length>1&&t.sort(f||pw),i.length>1&&i.sort(p||jy),r.length>1&&r.sort(p||jy)}function d(){for(let f=e,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function mw(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Yy,n.set(i,[a])):r>=s.length?(a=new Yy,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function gw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new at};break;case"SpotLight":t={position:new j,direction:new j,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function xw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yw=0;function vw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _w(n){let e=new gw,t=xw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);let r=new j,s=new bt,a=new bt;function o(c){let u=0,d=0,f=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let p=0,m=0,x=0,h=0,g=0,y=0,S=0,_=0,b=0,C=0,v=0,A=0,z=0,I=0;c.sort(vw);for(let X=0,L=c.length;X<L;X++){let T=c[X],P=T.color,U=T.intensity,R=T.distance,W=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===fs?W=T.shadow.map.texture:W=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=P.r*U,d+=P.g*U,f+=P.b*U;else if(T.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(T.sh.coefficients[B],U);I++}else if(T.isSunLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,Z=t.get(T);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=W;let Q=G.getViewportCount();for(let D=0;D<Q;D++)i.sunShadowMatrix[x+D]=G.getMatrix(D),i.sunShadowCascade[x+D]=G._cascadeData[D];x+=Q,m++}i.sun[p]=B,p++}else if(T.isDirectionalLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,Z=t.get(T);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.directionalShadow[h]=Z,i.directionalShadowMap[h]=W,i.directionalShadowMatrix[h]=T.shadow.matrix,b++}i.directional[h]=B,h++}else if(T.isSpotLight){let B=e.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(P).multiplyScalar(U),B.distance=R,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,i.spot[y]=B;let G=T.shadow;if(T.map&&(i.spotLightMap[A]=T.map,A++,G.updateMatrices(T),T.castShadow&&z++),i.spotLightMatrix[y]=G.matrix,T.castShadow){let Z=t.get(T);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=W,v++}y++}else if(T.isRectAreaLight){let B=e.get(T);B.color.copy(P).multiplyScalar(U),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),i.rectArea[S]=B,S++}else if(T.isPointLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){let G=T.shadow,Z=t.get(T);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=T.shadow.matrix,C++}i.point[g]=B,g++}else if(T.isHemisphereLight){let B=e.get(T);B.skyColor.copy(T.color).multiplyScalar(U),B.groundColor.copy(T.groundColor).multiplyScalar(U),i.hemi[_]=B,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let O=i.hash;(O.sunLength!==p||O.directionalLength!==h||O.pointLength!==g||O.spotLength!==y||O.rectAreaLength!==S||O.hemiLength!==_||O.numSunShadows!==m||O.numDirectionalShadows!==b||O.numPointShadows!==C||O.numSpotShadows!==v||O.numSpotMaps!==A||O.numLightProbes!==I)&&(i.sun.length=p,i.directional.length=h,i.spot.length=y,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+A-z,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=I,O.sunLength=p,O.directionalLength=h,O.pointLength=g,O.spotLength=y,O.rectAreaLength=S,O.hemiLength=_,O.numSunShadows=m,O.numDirectionalShadows=b,O.numPointShadows=C,O.numSpotShadows=v,O.numSpotMaps=A,O.numLightProbes=I,i.version=yw++)}function l(c,u){let d=0,f=0,p=0,m=0,x=0,h=0,g=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let _=c[y];if(_.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),f++}else if(_.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let b=i.hemi[h];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),h++}}}return{setup:o,setupView:l,state:i}}function $y(n){let e=new _w(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bw(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new $y(n),e.set(r,[o])):s>=a.length?(o=new $y(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Sw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mw=`uniform sampler2D shadow_pass;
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
}`,Aw=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Ew=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Zy=new bt,Tl=new j,Mp=new j;function Tw(n,e,t){let i=new is,r=new Se,s=new Se,a=new Vt,o=new Au,l=new Eu,c={},u=t.maxTextureSize,d={[ds]:$n,[$n]:ds,[wn]:wn},f=new lr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Sw,fragmentShader:Mw}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new yn;m.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Tn(m,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vl;let g=this.type;this.render=function(C,v,A){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||C.length===0)return;this.type===kx&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vl);let z=n.getRenderTarget(),I=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Vs),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(P=>P.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,P=C.length;T<P;T++){let U=C[T],R=U.shadow;if(R===void 0){Ze("WebGLShadowMap:",U,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);let W=R.getFrameExtents();r.multiply(W),s.copy(R.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/W.x),r.x=s.x*W.x,R.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/W.y),r.y=s.y*W.y,R.mapSize.y=s.y));let B=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=B,R.map===null||L===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Za){if(U.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new hi(r.x,r.y,{format:fs,type:Yi,minFilter:An,magFilter:An,generateMipmaps:!1}),R.map.texture.name=U.name+".shadowMap",R.map.depthTexture=new Pr(r.x,r.y,ji),R.map.depthTexture.name=U.name+".shadowMapDepth",R.map.depthTexture.format=wr,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=sn,R.map.depthTexture.magFilter=sn}else U.isPointLight?(R.map=new Cl(r.x),R.map.depthTexture=new tl(r.x,Xi)):(R.map=new hi(r.x,r.y),R.map.depthTexture=new Pr(r.x,r.y,Xi)),R.map.depthTexture.name=U.name+".shadowMap",R.map.depthTexture.format=wr,this.type===vl?(R.map.depthTexture.compareFunction=B?up:cp,R.map.depthTexture.minFilter=An,R.map.depthTexture.magFilter=An):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=sn,R.map.depthTexture.magFilter=sn);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==r.x||R.map.height!==r.y)&&R.map.setSize(r.x,r.y);let G=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();U.isPointLight!==!0&&R.updateMatrices(U,A);let Z=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:A.layers;for(let Q=0;Q<G;Q++){let D=R.getCamera(Q);if(U.isPointLight){let M=R.camera,F=R.matrix,H=U.distance||M.far;H!==M.far&&(M.far=H,M.updateProjectionMatrix()),Tl.setFromMatrixPosition(U.matrixWorld),M.position.copy(Tl),Mp.copy(M.position),Mp.add(Aw[Q]),M.up.copy(Ew[Q]),M.lookAt(Mp),M.updateMatrixWorld(),F.makeTranslation(-Tl.x,-Tl.y,-Tl.z),Zy.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Zy,M.coordinateSystem,M.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(R.map),n.clear());let M=R.getViewport(Q);a.set(s.x*M.x,s.y*M.y,s.x*M.z,s.y*M.w),X.viewport(a)}i=R.getFrustum(Q),_(v,A,D,U,Z,this.type)}R.isPointLightShadow!==!0&&this.type===Za&&y(R,A),R.needsUpdate=!1}g=this.type,h.needsUpdate=!1,n.setRenderTarget(z,I,O)};function y(C,v){let A=e.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new hi(r.x,r.y,{format:fs,type:Yi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(v,null,A,f,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(v,null,A,p,x,null)}function S(C,v,A,z){let I=null,O=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(O!==void 0)I=O;else if(I=A.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let X=I.uuid,L=v.uuid,T=c[X];T===void 0&&(T={},c[X]=T);let P=T[L];P===void 0&&(P=I.clone(),T[L]=P,v.addEventListener("dispose",b)),I=P}if(I.visible=v.visible,I.wireframe=v.wireframe,z===Za?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:d[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let X=n.properties.get(I);X.light=A}return I}function _(C,v,A,z,I,O){if(C.visible===!1)return;if(C.layers.test(I)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&O===Za)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let T=e.update(C),P=C.material;if(Array.isArray(P)){let U=T.groups;for(let R=0,W=U.length;R<W;R++){let B=U[R],G=P[B.materialIndex];if(G&&G.visible){let Z=S(C,G,z,O);C.onBeforeShadow(n,C,v,A,T,Z,B),n.renderBufferDirect(A,null,T,Z,C,B),C.onAfterShadow(n,C,v,A,T,Z,B)}}}else if(P.visible){let U=S(C,P,z,O);C.onBeforeShadow(n,C,v,A,T,U,null),n.renderBufferDirect(A,null,T,U,C,null),C.onAfterShadow(n,C,v,A,T,U,null)}}let L=C.children;for(let T=0,P=L.length;T<P;T++)_(L[T],v,A,z,I,O)}function b(C){C.target.removeEventListener("dispose",b);for(let A in c){let z=c[A],I=C.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function ww(n,e){function t(){let k=!1,pe=new Vt,oe=null,Ce=new Vt(0,0,0,0);return{setMask:function(Me){oe!==Me&&!k&&(n.colorMask(Me,Me,Me,Me),oe=Me)},setLocked:function(Me){k=Me},setClear:function(Me,Te,je,lt,_e){_e===!0&&(Me*=lt,Te*=lt,je*=lt),pe.set(Me,Te,je,lt),Ce.equals(pe)===!1&&(n.clearColor(Me,Te,je,lt),Ce.copy(pe))},reset:function(){k=!1,oe=null,Ce.set(-1,0,0,0)}}}function i(){let k=!1,pe=!1,oe=null,Ce=null,Me=null;return{setReversed:function(Te){if(pe!==Te){let je=e.get("EXT_clip_control");Te?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),pe=Te;let lt=Me;Me=null,this.setClear(lt)}},getReversed:function(){return pe},setTest:function(Te){Te?$(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!k&&(n.depthMask(Te),oe=Te)},setFunc:function(Te){if(pe&&(Te=vy[Te]),Ce!==Te){switch(Te){case ru:n.depthFunc(n.NEVER);break;case su:n.depthFunc(n.ALWAYS);break;case au:n.depthFunc(n.LESS);break;case La:n.depthFunc(n.LEQUAL);break;case ou:n.depthFunc(n.EQUAL);break;case lu:n.depthFunc(n.GEQUAL);break;case cu:n.depthFunc(n.GREATER);break;case uu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=Te}},setLocked:function(Te){k=Te},setClear:function(Te){Me!==Te&&(Me=Te,pe&&(Te=1-Te),n.clearDepth(Te))},reset:function(){k=!1,oe=null,Ce=null,Me=null,pe=!1}}}function r(){let k=!1,pe=null,oe=null,Ce=null,Me=null,Te=null,je=null,lt=null,_e=null;return{setTest:function(Ye){k||(Ye?$(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(Ye){pe!==Ye&&!k&&(n.stencilMask(Ye),pe=Ye)},setFunc:function(Ye,ot,Oe){(oe!==Ye||Ce!==ot||Me!==Oe)&&(n.stencilFunc(Ye,ot,Oe),oe=Ye,Ce=ot,Me=Oe)},setOp:function(Ye,ot,Oe){(Te!==Ye||je!==ot||lt!==Oe)&&(n.stencilOp(Ye,ot,Oe),Te=Ye,je=ot,lt=Oe)},setLocked:function(Ye){k=Ye},setClear:function(Ye){_e!==Ye&&(n.clearStencil(Ye),_e=Ye)},reset:function(){k=!1,pe=null,oe=null,Ce=null,Me=null,Te=null,je=null,lt=null,_e=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],x=null,h=!1,g=null,y=null,S=null,_=null,b=null,C=null,v=null,A=new at(0,0,0),z=0,I=!1,O=null,X=null,L=null,T=null,P=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,W=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),R=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),R=W>=2);let G=null,Z={},Q=n.getParameter(n.SCISSOR_BOX),D=n.getParameter(n.VIEWPORT),M=new Vt().fromArray(Q),F=new Vt().fromArray(D);function H(k,pe,oe,Ce){let Me=new Uint8Array(4),Te=n.createTexture();n.bindTexture(k,Te),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<oe;je++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(pe+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Te}let J={};J[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(La),Y(!1),re(Gf),$(n.CULL_FACE),ye(Vs);function $(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function he(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Fe(k,pe){return f[k]!==pe?(n.bindFramebuffer(k,pe),f[k]=pe,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pe),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ae(k,pe){let oe=m,Ce=!1;if(k){oe=p.get(pe),oe===void 0&&(oe=[],p.set(pe,oe));let Me=k.textures;if(oe.length!==Me.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,je=Me.length;Te<je;Te++)oe[Te]=n.COLOR_ATTACHMENT0+Te;oe.length=Me.length,Ce=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(oe)}function Le(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let ze={[Ws]:n.FUNC_ADD,[Hx]:n.FUNC_SUBTRACT,[Vx]:n.FUNC_REVERSE_SUBTRACT};ze[Wx]=n.MIN,ze[qx]=n.MAX;let ce={[Xx]:n.ZERO,[jx]:n.ONE,[Yx]:n.SRC_COLOR,[qf]:n.SRC_ALPHA,[ey]:n.SRC_ALPHA_SATURATE,[Kx]:n.DST_COLOR,[Zx]:n.DST_ALPHA,[$x]:n.ONE_MINUS_SRC_COLOR,[Xf]:n.ONE_MINUS_SRC_ALPHA,[Qx]:n.ONE_MINUS_DST_COLOR,[Jx]:n.ONE_MINUS_DST_ALPHA,[ty]:n.CONSTANT_COLOR,[ny]:n.ONE_MINUS_CONSTANT_COLOR,[iy]:n.CONSTANT_ALPHA,[ry]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(k,pe,oe,Ce,Me,Te,je,lt,_e,Ye){if(k===Vs){h===!0&&(he(n.BLEND),h=!1);return}if(h===!1&&($(n.BLEND),h=!0),k!==Gx){if(k!==g||Ye!==I){if((y!==Ws||b!==Ws)&&(n.blendEquation(n.FUNC_ADD),y=Ws,b=Ws),Ye)switch(k){case Ja:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hf:n.blendFunc(n.ONE,n.ONE);break;case Vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",k);break}else switch(k){case Ja:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vf:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wf:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",k);break}S=null,_=null,C=null,v=null,A.set(0,0,0),z=0,g=k,I=Ye}return}Me=Me||pe,Te=Te||oe,je=je||Ce,(pe!==y||Me!==b)&&(n.blendEquationSeparate(ze[pe],ze[Me]),y=pe,b=Me),(oe!==S||Ce!==_||Te!==C||je!==v)&&(n.blendFuncSeparate(ce[oe],ce[Ce],ce[Te],ce[je]),S=oe,_=Ce,C=Te,v=je),(lt.equals(A)===!1||_e!==z)&&(n.blendColor(lt.r,lt.g,lt.b,_e),A.copy(lt),z=_e),g=k,I=!1}function xe(k,pe){k.side===wn?he(n.CULL_FACE):$(n.CULL_FACE);let oe=k.side===$n;pe&&(oe=!oe),Y(oe),k.blending===Ja&&k.transparent===!1?ye(Vs):ye(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let Ce=k.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(k){O!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),O=k)}function re(k){k!==Bx?($(n.CULL_FACE),k!==X&&(k===Gf?n.cullFace(n.BACK):k===zx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),X=k}function ge(k){k!==L&&(R&&n.lineWidth(k),L=k)}function se(k,pe,oe){k?($(n.POLYGON_OFFSET_FILL),(T!==pe||P!==oe)&&(T=pe,P=oe,a.getReversed()&&(pe=-pe,oe=-oe),n.polygonOffset(pe,oe))):he(n.POLYGON_OFFSET_FILL)}function Ne(k){k?$(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function be(k){k===void 0&&(k=n.TEXTURE0+U-1),G!==k&&(n.activeTexture(k),G=k)}function Xe(k,pe,oe){oe===void 0&&(G===null?oe=n.TEXTURE0+U-1:oe=G);let Ce=Z[oe];Ce===void 0&&(Ce={type:void 0,texture:void 0},Z[oe]=Ce),(Ce.type!==k||Ce.texture!==pe)&&(G!==oe&&(n.activeTexture(oe),G=oe),n.bindTexture(k,pe||J[k]),Ce.type=k,Ce.texture=pe)}function V(){let k=Z[G];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ft(){try{n.compressedTexImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function Lt(){try{n.texSubImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function Ie(){try{n.texSubImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function Zt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function et(){try{n.texStorage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function N(){try{n.texStorage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function E(){try{n.texImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function te(){try{n.texImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function ve(k){return d[k]!==void 0?d[k]:n.getParameter(k)}function me(k,pe){d[k]!==pe&&(n.pixelStorei(k,pe),d[k]=pe)}function Ee(k){M.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),M.copy(k))}function Pe(k){F.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),F.copy(k))}function de(k,pe){let oe=c.get(pe);oe===void 0&&(oe=new WeakMap,c.set(pe,oe));let Ce=oe.get(k);Ce===void 0&&(Ce=n.getUniformBlockIndex(pe,k.name),n.uniformBlockBinding(pe,Ce,Ce),oe.set(k,Ce))}function fe(k,pe,oe){let Me=c.get(pe).get(k);l[Me]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,oe),l[Me]=oe)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},G=null,Z={},f={},l={},p=new WeakMap,m=[],x=null,h=!1,g=null,y=null,S=null,_=null,b=null,C=null,v=null,A=new at(0,0,0),z=0,I=!1,O=null,X=null,L=null,T=null,P=null,M.set(0,0,n.canvas.width,n.canvas.height),F.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:$,disable:he,bindFramebuffer:Fe,drawBuffers:Ae,useProgram:Le,setBlending:ye,setMaterial:xe,setFlipSided:Y,setCullFace:re,setLineWidth:ge,setPolygonOffset:se,setScissorTest:Ne,activeTexture:be,bindTexture:Xe,unbindTexture:V,compressedTexImage2D:Ft,compressedTexImage3D:rt,texImage2D:E,texImage3D:te,pixelStorei:me,getParameter:ve,updateUBOMapping:de,uniformBlockBinding:fe,texStorage2D:et,texStorage3D:N,texSubImage2D:Lt,texSubImage3D:Ie,compressedTexSubImage2D:Zt,compressedTexSubImage3D:$e,scissor:Ee,viewport:Pe,reset:we}}function Cw(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,x=new FinalizationRegistry(N=>m.delete(N)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,E){return h?new OffscreenCanvas(N,E):$o("canvas")}function y(N,E,te){let ve=1,me=et(N);if((me.width>te||me.height>te)&&(ve=te/Math.max(me.width,me.height)),ve<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ee=Math.floor(ve*me.width),Pe=Math.floor(ve*me.height);f===void 0&&(f=g(Ee,Pe));let de=E?g(Ee,Pe):f;return de.width=Ee,de.height=Pe,de.getContext("2d").drawImage(N,0,0,Ee,Pe),Ze("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ee+"x"+Pe+")."),de}else return"data"in N&&Ze("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),N;return N}function S(N){return N.generateMipmaps}function _(N){n.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(N,E,te,ve,me,Ee=!1){if(N!==null){if(n[N]!==void 0)return n[N];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Pe;ve&&(Pe=e.get("EXT_texture_norm16"),Pe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=E;if(E===n.RED&&(te===n.FLOAT&&(de=n.R32F),te===n.HALF_FLOAT&&(de=n.R16F),te===n.UNSIGNED_BYTE&&(de=n.R8),te===n.UNSIGNED_SHORT&&Pe&&(de=Pe.R16_EXT),te===n.SHORT&&Pe&&(de=Pe.R16_SNORM_EXT)),E===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.R8UI),te===n.UNSIGNED_SHORT&&(de=n.R16UI),te===n.UNSIGNED_INT&&(de=n.R32UI),te===n.BYTE&&(de=n.R8I),te===n.SHORT&&(de=n.R16I),te===n.INT&&(de=n.R32I)),E===n.RG&&(te===n.FLOAT&&(de=n.RG32F),te===n.HALF_FLOAT&&(de=n.RG16F),te===n.UNSIGNED_BYTE&&(de=n.RG8),te===n.UNSIGNED_SHORT&&Pe&&(de=Pe.RG16_EXT),te===n.SHORT&&Pe&&(de=Pe.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.RG8UI),te===n.UNSIGNED_SHORT&&(de=n.RG16UI),te===n.UNSIGNED_INT&&(de=n.RG32UI),te===n.BYTE&&(de=n.RG8I),te===n.SHORT&&(de=n.RG16I),te===n.INT&&(de=n.RG32I)),E===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.RGB8UI),te===n.UNSIGNED_SHORT&&(de=n.RGB16UI),te===n.UNSIGNED_INT&&(de=n.RGB32UI),te===n.BYTE&&(de=n.RGB8I),te===n.SHORT&&(de=n.RGB16I),te===n.INT&&(de=n.RGB32I)),E===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),te===n.UNSIGNED_INT&&(de=n.RGBA32UI),te===n.BYTE&&(de=n.RGBA8I),te===n.SHORT&&(de=n.RGBA16I),te===n.INT&&(de=n.RGBA32I)),E===n.RGB&&(te===n.UNSIGNED_SHORT&&Pe&&(de=Pe.RGB16_EXT),te===n.SHORT&&Pe&&(de=Pe.RGB16_SNORM_EXT),te===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(de=n.R11F_G11F_B10F)),E===n.RGBA){let fe=Ee?Yo:yt.getTransfer(me);te===n.FLOAT&&(de=n.RGBA32F),te===n.HALF_FLOAT&&(de=n.RGBA16F),te===n.UNSIGNED_BYTE&&(de=fe===Ct?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT&&Pe&&(de=Pe.RGBA16_EXT),te===n.SHORT&&Pe&&(de=Pe.RGBA16_SNORM_EXT),te===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function v(N,E){let te;return N?E===null||E===Xi||E===js?te=n.DEPTH24_STENCIL8:E===ji?te=n.DEPTH32F_STENCIL8:E===eo&&(te=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xi||E===js?te=n.DEPTH_COMPONENT24:E===ji?te=n.DEPTH_COMPONENT32F:E===eo&&(te=n.DEPTH_COMPONENT16),te}function A(N,E){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==sn&&N.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function z(N){let E=new WeakRef(N);i.get(N).__ref=E,m.add(E),x.register(N,E,E)}function I(N){let E=i.get(N).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function O(N){L(N.target)}function X(N){T(N.target)}function L(N){N.removeEventListener("dispose",O),I(N),U(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&d.delete(N)}function T(N){N.removeEventListener("dispose",X),I(N),W(N)}function P(){for(let N of m){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?T(E):L(E))}m.clear(),d.clear()}function U(N){let E=i.get(N);if(E.__webglInit===void 0)return;let te=N.source,ve=p.get(te);if(ve){let me=ve[E.__cacheKey];me.usedTimes--,me.usedTimes===0&&R(N),Object.keys(ve).length===0&&p.delete(te)}i.remove(N)}function R(N){let E=i.get(N);n.deleteTexture(E.__webglTexture);let te=N.source,ve=p.get(te);delete ve[E.__cacheKey],a.memory.textures--}function W(N){let E=i.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let te=N.depthTexture;if(te&&te.renderTarget===N&&L(te),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(E.__webglFramebuffer[me]))for(let Ee=0;Ee<E.__webglFramebuffer[me].length;Ee++)n.deleteFramebuffer(E.__webglFramebuffer[me][Ee]);else n.deleteFramebuffer(E.__webglFramebuffer[me]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[me])}else{if(Array.isArray(E.__webglFramebuffer))for(let me=0;me<E.__webglFramebuffer.length;me++)n.deleteFramebuffer(E.__webglFramebuffer[me]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let me=0;me<E.__webglColorRenderbuffer.length;me++)E.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[me]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ve=N.textures;for(let me=0,Ee=ve.length;me<Ee;me++){let Pe=i.get(ve[me]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),a.memory.textures--),i.remove(ve[me])}i.remove(N)}let B=0;function G(){B=0}function Z(){return B}function Q(N){B=N}function D(){let N=B;return N>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,N}function M(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function F(N,E){let te=i.get(N);if(N.isVideoTexture&&Zt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&te.__version!==N.version){let ve=N.image;if(ve===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(te,N,E);return}}else N.isExternalTexture&&(te.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+E)}function H(N,E){let te=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&te.__version!==N.version){xe(te,N,E);return}else N.isExternalTexture&&(te.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+E)}function J(N,E){let te=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&te.__version!==N.version){xe(te,N,E);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+E)}function $(N,E){let te=i.get(N);if(N.version>0&&te.__version!==N.version){Y(te,N,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+E)}let he={[Na]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[Oa]:n.MIRRORED_REPEAT},Fe={[sn]:n.NEAREST,[ku]:n.NEAREST_MIPMAP_NEAREST,[Xs]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},Ae={[uy]:n.NEVER,[hp]:n.ALWAYS,[hy]:n.LESS,[cp]:n.LEQUAL,[dy]:n.EQUAL,[up]:n.GEQUAL,[fy]:n.GREATER,[py]:n.NOTEQUAL};function Le(N,E){if(E.type===ji&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===Qa||E.magFilter===Xs||E.magFilter===qi||E.minFilter===An||E.minFilter===Qa||E.minFilter===Xs||E.minFilter===qi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,he[E.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,he[E.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,he[E.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Fe[E.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Fe[E.minFilter]),E.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Ae[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===sn||E.minFilter!==Xs&&E.minFilter!==qi||E.type===ji&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ze(N,E){let te=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",O),z(E));let ve=E.source,me=p.get(ve);me===void 0&&(me={},p.set(ve,me));let Ee=M(E);if(Ee!==N.__cacheKey){me[Ee]===void 0&&(me[Ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,te=!0),me[Ee].usedTimes++;let Pe=me[N.__cacheKey];Pe!==void 0&&(me[N.__cacheKey].usedTimes--,Pe.usedTimes===0&&R(E)),N.__cacheKey=Ee,N.__webglTexture=me[Ee].texture}return te}function ce(N,E,te){return Math.floor(Math.floor(N/te)/E)}function ye(N,E,te,ve){let Ee=N.updateRanges;if(Ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,te,ve,E.data);else{Ee.sort((k,pe)=>k.start-pe.start);let Pe=0;for(let k=1;k<Ee.length;k++){let pe=Ee[Pe],oe=Ee[k],Ce=pe.start+pe.count,Me=ce(oe.start,E.width,4),Te=ce(pe.start,E.width,4);oe.start<=Ce+1&&Me===Te&&ce(oe.start+oe.count-1,E.width,4)===Me?pe.count=Math.max(pe.count,oe.start+oe.count-pe.start):(++Pe,Ee[Pe]=oe)}Ee.length=Pe+1;let de=t.getParameter(n.UNPACK_ROW_LENGTH),fe=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let k=0,pe=Ee.length;k<pe;k++){let oe=Ee[k],Ce=Math.floor(oe.start/4),Me=Math.ceil(oe.count/4),Te=Ce%E.width,je=Math.floor(Ce/E.width),lt=Me,_e=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,je),t.texSubImage2D(n.TEXTURE_2D,0,Te,je,lt,_e,te,ve,E.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,de),t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function xe(N,E,te){let ve=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ve=n.TEXTURE_3D);let me=ze(N,E),Ee=E.source;t.bindTexture(ve,N.__webglTexture,n.TEXTURE0+te);let Pe=i.get(Ee);if(Ee.version!==Pe.__version||me===!0){if(t.activeTexture(n.TEXTURE0+te),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let _e=yt.getPrimaries(yt.workingColorSpace),Ye=E.colorSpace===$i?null:yt.getPrimaries(E.colorSpace),ot=E.colorSpace===$i||_e===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let fe=y(E.image,!1,r.maxTextureSize);fe=$e(E,fe);let we=s.convert(E.format,E.colorSpace),k=s.convert(E.type),pe=C(E.internalFormat,we,k,E.normalized,E.colorSpace,E.isVideoTexture);Le(ve,E);let oe,Ce=E.mipmaps,Me=E.isVideoTexture!==!0,Te=Pe.__version===void 0||me===!0,je=Ee.dataReady,lt=A(E,fe);if(E.isDepthTexture)pe=v(E.format===Lr,E.type),Te&&(Me?t.texStorage2D(n.TEXTURE_2D,1,pe,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,pe,fe.width,fe.height,0,we,k,null));else if(E.isDataTexture)if(Ce.length>0){Me&&Te&&t.texStorage2D(n.TEXTURE_2D,lt,pe,Ce[0].width,Ce[0].height);for(let _e=0,Ye=Ce.length;_e<Ye;_e++)oe=Ce[_e],Me?je&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,oe.width,oe.height,we,k,oe.data):t.texImage2D(n.TEXTURE_2D,_e,pe,oe.width,oe.height,0,we,k,oe.data);E.generateMipmaps=!1}else Me?(Te&&t.texStorage2D(n.TEXTURE_2D,lt,pe,fe.width,fe.height),je&&ye(E,fe,we,k)):t.texImage2D(n.TEXTURE_2D,0,pe,fe.width,fe.height,0,we,k,fe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Me&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,pe,Ce[0].width,Ce[0].height,fe.depth);for(let _e=0,Ye=Ce.length;_e<Ye;_e++)if(oe=Ce[_e],E.format!==pi)if(we!==null)if(Me){if(je)if(E.layerUpdates.size>0){let ot=bp(oe.width,oe.height,E.format,E.type);for(let Oe of E.layerUpdates){let It=oe.data.subarray(Oe*ot/oe.data.BYTES_PER_ELEMENT,(Oe+1)*ot/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,Oe,oe.width,oe.height,1,we,It)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,oe.width,oe.height,fe.depth,we,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,pe,oe.width,oe.height,fe.depth,0,oe.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?je&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,oe.width,oe.height,fe.depth,we,k,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,pe,oe.width,oe.height,fe.depth,0,we,k,oe.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Me&&Te&&t.texStorage2D(n.TEXTURE_2D,lt,pe,Ce[0].width,Ce[0].height);for(let _e=0,Ye=Ce.length;_e<Ye;_e++)oe=Ce[_e],E.format!==pi?we!==null?Me?je&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,oe.width,oe.height,we,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,pe,oe.width,oe.height,0,oe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?je&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,oe.width,oe.height,we,k,oe.data):t.texImage2D(n.TEXTURE_2D,_e,pe,oe.width,oe.height,0,we,k,oe.data)}else if(E.isDataArrayTexture)if(Me){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,pe,fe.width,fe.height,fe.depth),je)if(E.layerUpdates.size>0){let _e=bp(fe.width,fe.height,E.format,E.type);for(let Ye of E.layerUpdates){let ot=fe.data.subarray(Ye*_e/fe.data.BYTES_PER_ELEMENT,(Ye+1)*_e/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ye,fe.width,fe.height,1,we,k,ot)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,we,k,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,fe.width,fe.height,fe.depth,0,we,k,fe.data);else if(E.isData3DTexture)Me?(Te&&t.texStorage3D(n.TEXTURE_3D,lt,pe,fe.width,fe.height,fe.depth),je&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,we,k,fe.data)):t.texImage3D(n.TEXTURE_3D,0,pe,fe.width,fe.height,fe.depth,0,we,k,fe.data);else if(E.isFramebufferTexture){if(Te)if(Me)t.texStorage2D(n.TEXTURE_2D,lt,pe,fe.width,fe.height);else{let _e=fe.width,Ye=fe.height;for(let ot=0;ot<lt;ot++)t.texImage2D(n.TEXTURE_2D,ot,pe,_e,Ye,0,we,k,null),_e>>=1,Ye>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let _e=n.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),fe.parentNode!==_e){_e.appendChild(fe),d.add(E),_e.onpaint=Ye=>{let ot=Ye.changedElements;for(let Oe of d)ot.includes(Oe.image)&&(Oe.needsUpdate=!0)},_e.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,fe);else{let ot=n.RGBA,Oe=n.RGBA,It=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ot,Oe,It,fe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Me&&Te){let _e=et(Ce[0]);t.texStorage2D(n.TEXTURE_2D,lt,pe,_e.width,_e.height)}for(let _e=0,Ye=Ce.length;_e<Ye;_e++)oe=Ce[_e],Me?je&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,we,k,oe):t.texImage2D(n.TEXTURE_2D,_e,pe,we,k,oe);E.generateMipmaps=!1}else if(Me){if(Te){let _e=et(fe);t.texStorage2D(n.TEXTURE_2D,lt,pe,_e.width,_e.height)}je&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,k,fe)}else t.texImage2D(n.TEXTURE_2D,0,pe,we,k,fe);S(E)&&E.mipmapsAutoUpdate===!0&&_(ve),Pe.__version=Ee.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Y(N,E,te){if(E.image.length!==6)return;let ve=ze(N,E),me=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+te);let Ee=i.get(me);if(me.version!==Ee.__version||ve===!0){t.activeTexture(n.TEXTURE0+te);let Pe=yt.getPrimaries(yt.workingColorSpace),de=E.colorSpace===$i?null:yt.getPrimaries(E.colorSpace),fe=E.colorSpace===$i||Pe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let we=E.isCompressedTexture||E.image[0].isCompressedTexture,k=E.image[0]&&E.image[0].isDataTexture,pe=[];for(let Oe=0;Oe<6;Oe++)!we&&!k?pe[Oe]=y(E.image[Oe],!0,r.maxCubemapSize):pe[Oe]=k?E.image[Oe].image:E.image[Oe],pe[Oe]=$e(E,pe[Oe]);let oe=pe[0],Ce=s.convert(E.format,E.colorSpace),Me=s.convert(E.type),Te=C(E.internalFormat,Ce,Me,E.normalized,E.colorSpace),je=E.isVideoTexture!==!0,lt=Ee.__version===void 0||ve===!0,_e=me.dataReady,Ye=A(E,oe);Le(n.TEXTURE_CUBE_MAP,E);let ot;if(E.isDepthTexture){if(Te=v(E.format===Lr,E.type),lt)if(je)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,oe.width,oe.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Te,oe.width,oe.height,0,Ce,Me,null)}else if(we){je&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,Te,oe.width,oe.height);for(let Oe=0;Oe<6;Oe++){ot=pe[Oe].mipmaps;for(let It=0;It<ot.length;It++){let pn=ot[It];E.format!==pi?Ce!==null?je?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,It,0,0,pn.width,pn.height,Ce,pn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,It,Te,pn.width,pn.height,0,pn.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,It,0,0,pn.width,pn.height,Ce,Me,pn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,It,Te,pn.width,pn.height,0,Ce,Me,pn.data)}}}else{if(ot=E.mipmaps,je&&lt){ot.length>0&&Ye++;let Oe=et(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,Te,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(k){je?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,pe[Oe].width,pe[Oe].height,Ce,Me,pe[Oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Te,pe[Oe].width,pe[Oe].height,0,Ce,Me,pe[Oe].data);for(let It=0;It<ot.length;It++){let kr=ot[It].image[Oe].image;je?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,It+1,0,0,kr.width,kr.height,Ce,Me,kr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,It+1,Te,kr.width,kr.height,0,Ce,Me,kr.data)}}else{je?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Ce,Me,pe[Oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Te,Ce,Me,pe[Oe]);for(let It=0;It<ot.length;It++){let pn=ot[It];je?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,It+1,0,0,Ce,Me,pn.image[Oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,It+1,Te,Ce,Me,pn.image[Oe])}}}S(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Ee.__version=me.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function re(N,E,te,ve,me,Ee){let Pe=s.convert(te.format,te.colorSpace),de=s.convert(te.type),fe=C(te.internalFormat,Pe,de,te.normalized,te.colorSpace),we=i.get(E),k=i.get(te);if(k.__renderTarget=E,!we.__hasExternalTextures){let pe=Math.max(1,E.width>>Ee),oe=Math.max(1,E.height>>Ee);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Ee,fe,pe,oe,E.depth,0,Pe,de,null):t.texImage2D(me,Ee,fe,pe,oe,0,Pe,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Ie(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,me,k.__webglTexture,0,Lt(E)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,me,k.__webglTexture,Ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(N,E,te){if(n.bindRenderbuffer(n.RENDERBUFFER,N),E.depthBuffer){let ve=E.depthTexture,me=ve&&ve.isDepthTexture?ve.type:null,Ee=v(E.stencilBuffer,me),Pe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ie(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(E),Ee,E.width,E.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(E),Ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,N)}else{let ve=E.textures;for(let me=0;me<ve.length;me++){let Ee=ve[me],Pe=s.convert(Ee.format,Ee.colorSpace),de=s.convert(Ee.type),fe=C(Ee.internalFormat,Pe,de,Ee.normalized,Ee.colorSpace);Ie(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(E),fe,E.width,E.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(E),fe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,fe,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(N,E,te){let ve=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(E.depthTexture);me.__renderTarget=E;let Ee=ve?E.depthTexture.image[0]:E.depthTexture.image;(!me.__webglTexture||Ee.width!==E.width||Ee.height!==E.height)&&(Ee.width=E.width,Ee.height=E.height,E.depthTexture.needsUpdate=!0),ve?$(E.depthTexture,0):F(E.depthTexture,0);let Pe=me.__webglTexture,de=Lt(E),fe=ve?n.TEXTURE_CUBE_MAP_POSITIVE_X+te:n.TEXTURE_2D,we=E.depthTexture.format===Lr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===wr)Ie(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,fe,Pe,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,we,fe,Pe,0);else if(E.depthTexture.format===Lr)Ie(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,fe,Pe,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,we,fe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(N){let E=i.get(N),te=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let ve=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ve){let me=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ve.removeEventListener("dispose",me)};ve.addEventListener("dispose",me),E.__depthDisposeCallback=me}E.__boundDepthTexture=ve}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(te)for(let ve=0;ve<6;ve++)se(E.__webglFramebuffer[ve],N,ve);else N.texture.mipmaps.length>0?se(E.__webglFramebuffer[0],N,0):se(E.__webglFramebuffer,N,0);else if(te){E.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ve]),E.__webglDepthbuffer[ve]===void 0)E.__webglDepthbuffer[ve]=n.createRenderbuffer(),ge(E.__webglDepthbuffer[ve],N,!1);else{let me=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=E.__webglDepthbuffer[ve];n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ee)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ge(E.__webglDepthbuffer,N,!1);else{let me=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(N,E,te){let ve=i.get(N);E!==void 0&&re(ve.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&Ne(N)}function Xe(N){let E=N.texture,te=i.get(N),ve=i.get(E);N.addEventListener("dispose",X),z(N);let me=N.textures,Ee=N.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=E.version,a.memory.textures++),Ee){te.__webglFramebuffer=[];for(let de=0;de<6;de++)if(E.mipmaps.length>0){te.__webglFramebuffer[de]=[];for(let fe=0;fe<E.mipmaps.length;fe++)te.__webglFramebuffer[de][fe]=n.createFramebuffer()}else te.__webglFramebuffer[de]=n.createFramebuffer()}else{if(E.mipmaps.length>0){te.__webglFramebuffer=[];for(let de=0;de<E.mipmaps.length;de++)te.__webglFramebuffer[de]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let de=0,fe=me.length;de<fe;de++){let we=i.get(me[de]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Ie(N)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let de=0;de<me.length;de++){let fe=me[de];te.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[de]);let we=s.convert(fe.format,fe.colorSpace),k=s.convert(fe.type),pe=C(fe.internalFormat,we,k,fe.normalized,fe.colorSpace,N.isXRRenderTarget===!0),oe=Lt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,pe,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,te.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(te.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),Le(n.TEXTURE_CUBE_MAP,E);for(let de=0;de<6;de++)if(E.mipmaps.length>0)for(let fe=0;fe<E.mipmaps.length;fe++)re(te.__webglFramebuffer[de][fe],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,fe);else re(te.__webglFramebuffer[de],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);S(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let de=0,fe=me.length;de<fe;de++){let we=me[de],k=i.get(we),pe=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,k.__webglTexture),Le(pe,we),re(te.__webglFramebuffer,N,we,n.COLOR_ATTACHMENT0+de,pe,0),S(we)&&_(pe)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(de=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ve.__webglTexture),Le(de,E),E.mipmaps.length>0)for(let fe=0;fe<E.mipmaps.length;fe++)re(te.__webglFramebuffer[fe],N,E,n.COLOR_ATTACHMENT0,de,fe);else re(te.__webglFramebuffer,N,E,n.COLOR_ATTACHMENT0,de,0);S(E)?_(de):E.mipmaps.length>0&&n.texParameteri(de,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ne(N)}function V(N){let E=N.textures;for(let te=0,ve=E.length;te<ve;te++){let me=E[te];if(S(me)&&me.mipmapsAutoUpdate===!0){let Ee=b(N),Pe=i.get(me).__webglTexture;t.bindTexture(Ee,Pe),_(Ee),t.unbindTexture()}}}let Ft=[];function rt(N){if(N.samples>0){if(Ie(N)===!1){let E=N.textures,te=N.width,ve=N.height,me=n.COLOR_BUFFER_BIT,Ee=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(N),de=E.length>1;if(de)for(let we=0;we<E.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<E.length;we++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);let k=i.get(E[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,te,ve,0,0,te,ve,me,n.NEAREST),l===!0&&(Ft.length=0,Ft.push(n.COLOR_ATTACHMENT0+we),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ft.push(Ee),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let we=0;we<E.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);let k=i.get(E[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Lt(N){return Math.min(r.maxSamples,N.samples)}function Ie(N){let E=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Zt(N){let E=a.render.frame;u.get(N)!==E&&(u.set(N,E),N.update())}function $e(N,E){let te=N.colorSpace,ve=N.format,me=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||te!==jo&&te!==$i&&(yt.getTransfer(te)===Ct?(ve!==pi||me!==ni)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",te)),E}function et(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=G,this.getTextureUnits=Z,this.setTextureUnits=Q,this.setTexture2D=F,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=$,this.rebindTextures=be,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ie,this.dispose=P}function Rw(n,e){function t(i,r=$i){let s,a=yt.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===Hu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===np)return n.BYTE;if(i===ip)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===Gu)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===ji)return n.FLOAT;if(i===Yi)return n.HALF_FLOAT;if(i===ap)return n.ALPHA;if(i===op)return n.RGB;if(i===pi)return n.RGBA;if(i===wr)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===lp)return n.RED;if(i===Wu)return n.RED_INTEGER;if(i===fs)return n.RG;if(i===qu)return n.RG_INTEGER;if(i===Xu)return n.RGBA_INTEGER;if(i===_l||i===bl||i===Sl||i===Ml)if(a===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ju||i===Yu||i===$u||i===Zu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ju)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$u)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ju||i===Ku||i===Qu||i===eh||i===th||i===Al||i===nh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ju||i===Ku)return a===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Qu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===eh)return s.COMPRESSED_R11_EAC;if(i===th)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Al)return s.COMPRESSED_RG11_EAC;if(i===nh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===ch||i===uh||i===hh||i===dh||i===fh||i===ph||i===mh||i===gh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ih)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ah)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ch)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ph)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xh||i===yh||i===vh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===xh)return a===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_h||i===bh||i===El||i===Sh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_h)return s.COMPRESSED_RED_RGTC1_EXT;if(i===bh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Iw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pw=`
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

}`,Ip=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new lr({vertexShader:Iw,fragmentShader:Pw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tn(new hl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pp=class extends Wi{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,m=null,x=typeof XRWebGLBinding<"u",h=new Ip,g={},y=t.getContextAttributes(),S=null,_=null,b=[],C=[],v=new Se,A=null,z=null,I=new qn;I.viewport=new Vt;let O=new qn;O.viewport=new Vt;let X=[I,O],L=new Fu,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let F=b[M];return F===void 0&&(F=new Ga,b[M]=F),F.getTargetRaySpace()},this.getControllerGrip=function(M){let F=b[M];return F===void 0&&(F=new Ga,b[M]=F),F.getGripSpace()},this.getHand=function(M){let F=b[M];return F===void 0&&(F=new Ga,b[M]=F),F.getHandSpace()};function U(M){let F=C.indexOf(M.inputSource);if(F===-1)return;let H=b[F];H!==void 0&&(H.update(M.inputSource,M.frame,c||a),H.dispatchEvent({type:M.type,data:M.inputSource}))}function R(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",R),r.removeEventListener("inputsourceschange",W);for(let M=0;M<b.length;M++){let F=C[M];F!==null&&(C[M]=null,b[M].disconnect(F))}T=null,P=null,h.reset();for(let M in g)delete g[M];if(e.setRenderTarget(S),p=null,f=null,d=null,r=null,_=null,D.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),z!==null){let M=z.camera;M.fov=z.fov,M.zoom=z.zoom,M.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){s=M,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){o=M,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(M){c=M},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(M){if(r=M,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",R),r.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,J=null,$=null;y.depth&&($=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=y.stencil?Lr:wr,J=y.stencil?js:Xi);let he={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(he),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new hi(f.textureWidth,f.textureHeight,{format:pi,type:ni,depthTexture:new Pr(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let H={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new hi(p.framebufferWidth,p.framebufferHeight,{format:pi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),D.setContext(r),D.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function W(M){for(let F=0;F<M.removed.length;F++){let H=M.removed[F],J=C.indexOf(H);J>=0&&(C[J]=null,b[J].disconnect(H))}for(let F=0;F<M.added.length;F++){let H=M.added[F],J=C.indexOf(H);if(J===-1){for(let he=0;he<b.length;he++)if(he>=C.length){C.push(H),J=he;break}else if(C[he]===null){C[he]=H,J=he;break}if(J===-1)break}let $=b[J];$&&$.connect(H)}}function B(M,F){F===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(F.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(r===null)return;let F=M.near,H=M.far;h.texture!==null&&(h.depthNear>0&&(F=h.depthNear),h.depthFar>0&&(H=h.depthFar)),L.near=O.near=I.near=F,L.far=O.far=I.far=H,(T!==L.near||P!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),T=L.near,P=L.far),L.layers.mask=M.layers.mask|6,I.layers.mask=L.layers.mask&-5,O.layers.mask=L.layers.mask&-3;let J=M.parent,$=L.cameras;B(L,J);for(let he=0;he<$.length;he++)B($[he],J);L.projectionMatrix.copy(I.projectionMatrix),L.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&M.isPerspectiveCamera&&(z={camera:M,fov:M.fov,zoom:M.zoom}),G(M,L,J)};function G(M,F,H){H===null?M.matrix.copy(F.matrixWorld):(M.matrix.copy(H.matrixWorld),M.matrix.invert(),M.matrix.multiply(F.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(F.projectionMatrix),M.projectionMatrixInverse.copy(F.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=za*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(M){l=M,f!==null&&(f.fixedFoveation=M),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=M)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(L)},this.getCameraTexture=function(M){return g[M]};let Z=null;function Q(M,F){if(u=F.getViewerPose(c||a),m=F,u!==null){let H=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let J=!1;H.length!==L.cameras.length&&(L.cameras.length=0,J=!0);for(let Ae=0;Ae<H.length;Ae++){let Le=H[Ae],ze=null;if(p!==null)ze=p.getViewport(Le);else{let ye=d.getViewSubImage(f,Le);ze=ye.viewport,Ae===0&&(e.setRenderTargetTextures(_,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(_))}let ce=X[Ae];ce===void 0&&(ce=new qn,ce.layers.enable(Ae),ce.viewport=new Vt,X[Ae]=ce),ce.matrix.fromArray(Le.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Le.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ze.x,ze.y,ze.width,ze.height),Ae===0&&(L.matrix.copy(ce.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),J===!0&&L.cameras.push(ce)}let $=r.enabledFeatures;if($&&$.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Ae=d.getDepthInformation(H[0]);Ae&&Ae.isValid&&Ae.texture&&h.init(Ae,r.renderState)}if($&&$.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Ae=0;Ae<H.length;Ae++){let Le=H[Ae].camera;if(Le){let ze=g[Le];ze||(ze=new nl,g[Le]=ze);let ce=d.getCameraImage(Le);ze.sourceTexture=ce}}}}for(let H=0;H<b.length;H++){let J=C[H],$=b[H];J!==null&&$!==void 0&&$.update(J,F,c||a)}Z&&Z(M,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),m=null}let D=new Jy;D.setAnimationLoop(Q),this.setAnimationLoop=function(M){Z=M},this.dispose=function(){}}},Dw=new bt,ov=new tt;ov.set(-1,0,0,0,1,0,0,0,1);function Lw(n,e){function t(h,g){h.matrixAutoUpdate===!0&&h.updateMatrix(),g.value.copy(h.matrix)}function i(h,g){g.color.getRGB(h.fogColor.value,yp(n)),g.isFog?(h.fogNear.value=g.near,h.fogFar.value=g.far):g.isFogExp2&&(h.fogDensity.value=g.density)}function r(h,g,y,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(h,g):g.isMeshLambertMaterial?(s(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(h,g),d(h,g)):g.isMeshPhongMaterial?(s(h,g),u(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(h,g),f(h,g),g.isMeshPhysicalMaterial&&p(h,g,_)):g.isMeshMatcapMaterial?(s(h,g),m(h,g)):g.isMeshDepthMaterial?s(h,g):g.isMeshDistanceMaterial?(s(h,g),x(h,g)):g.isMeshNormalMaterial?s(h,g):g.isLineBasicMaterial?(a(h,g),g.isLineDashedMaterial&&o(h,g)):g.isPointsMaterial?l(h,g,y,S):g.isSpriteMaterial?c(h,g):g.isShadowMaterial?(h.color.value.copy(g.color),h.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(h,g){h.opacity.value=g.opacity,g.color&&h.diffuse.value.copy(g.color),g.emissive&&h.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.bumpMap&&(h.bumpMap.value=g.bumpMap,t(g.bumpMap,h.bumpMapTransform),h.bumpScale.value=g.bumpScale,g.side===$n&&(h.bumpScale.value*=-1)),g.normalMap&&(h.normalMap.value=g.normalMap,t(g.normalMap,h.normalMapTransform),h.normalScale.value.copy(g.normalScale),g.side===$n&&h.normalScale.value.negate()),g.displacementMap&&(h.displacementMap.value=g.displacementMap,t(g.displacementMap,h.displacementMapTransform),h.displacementScale.value=g.displacementScale,h.displacementBias.value=g.displacementBias),g.emissiveMap&&(h.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,h.emissiveMapTransform)),g.specularMap&&(h.specularMap.value=g.specularMap,t(g.specularMap,h.specularMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,_=y.envMapRotation;S&&(h.envMap.value=S,h.envMapRotation.value.setFromMatrix4(Dw.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(ov),h.reflectivity.value=g.reflectivity,h.ior.value=g.ior,h.refractionRatio.value=g.refractionRatio),g.lightMap&&(h.lightMap.value=g.lightMap,h.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,h.lightMapTransform)),g.aoMap&&(h.aoMap.value=g.aoMap,h.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,h.aoMapTransform))}function a(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform))}function o(h,g){h.dashSize.value=g.dashSize,h.totalSize.value=g.dashSize+g.gapSize,h.scale.value=g.scale}function l(h,g,y,S){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.size.value=g.size*y,h.scale.value=S*.5,g.map&&(h.map.value=g.map,t(g.map,h.uvTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function c(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.rotation.value=g.rotation,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function u(h,g){h.specular.value.copy(g.specular),h.shininess.value=Math.max(g.shininess,1e-4)}function d(h,g){g.gradientMap&&(h.gradientMap.value=g.gradientMap)}function f(h,g){h.metalness.value=g.metalness,g.metalnessMap&&(h.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,h.metalnessMapTransform)),h.roughness.value=g.roughness,g.roughnessMap&&(h.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,h.roughnessMapTransform)),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)}function p(h,g,y){h.ior.value=g.ior,g.diffuseRoughness>0&&(h.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),g.sheen>0&&(h.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),h.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(h.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,h.sheenColorMapTransform)),g.sheenRoughnessMap&&(h.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,h.sheenRoughnessMapTransform))),g.clearcoat>0&&(h.clearcoat.value=g.clearcoat,h.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(h.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,h.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(h.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$n&&h.clearcoatNormalScale.value.negate())),g.dispersion>0&&(h.dispersion.value=g.dispersion),g.retroreflectivity>0&&(h.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(h.iridescence.value=g.iridescence,h.iridescenceIOR.value=g.iridescenceIOR,h.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(h.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,h.iridescenceMapTransform)),g.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),g.transmission>0&&(h.transmission.value=g.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(h.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,h.transmissionMapTransform)),h.thickness.value=g.thickness,g.thicknessMap&&(h.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=g.attenuationDistance,h.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(h.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(h.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=g.specularIntensity,h.specularColor.value.copy(g.specularColor),g.specularColorMap&&(h.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,h.specularColorMapTransform)),g.specularIntensityMap&&(h.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,g){g.matcap&&(h.matcap.value=g.matcap)}function x(h,g){let y=e.get(g).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Nw(n,e,t,i){let r={},s={};function a(y,S){let _=S.program;i.uniformBlockBinding(y,_,r[y.id])}function o(y,S){let _=r[y.id];_===void 0&&(m(y),_=l(y),r[y.id]=_,y.addEventListener("dispose",h));let b=S.program;i.updateUBOMapping(y,b);let C=e.render.frame;s[y.id]!==C&&(c(y),s[y.id]=C)}function l(y){let S=n.createBuffer(),_=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=r[y.id],_=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let C=0,v=_.length;C<v;C++){let A=_[C];if(Array.isArray(A))for(let z=0,I=A.length;z<I;z++)u(A[z],C,z,b);else u(A,C,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,S,_,b){if(f(y,S,_,b)===!0){let C=y.__offset,v=y.value;if(Array.isArray(v)){let A=0;for(let z=0;z<v.length;z++){let I=v[z],O=x(I,!0);d(I,y.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,y.__data)}}function d(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function f(y,S,_,b){let C=y.value,v=S+"_"+_;if(Array.isArray(C)){b[v]===void 0&&(b[v]=[]);let A=b[v],z=!1;for(let I=0;I<C.length;I++)p(C[I],A,I)===!0&&(z=!0);return z}return p(C,b,v)}function p(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let b=S[_];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function m(y){let S=y.uniforms,_=0,b=16;for(let v=0,A=S.length;v<A;v++){let z=Array.isArray(S[v])?S[v]:[S[v]];for(let I=0,O=z.length;I<O;I++){let X=z[I],L=Array.isArray(X.value)?X.value:[X.value],T=Array.isArray(S[v])||Array.isArray(X.value),P=_;for(let R=0,W=L.length;R<W;R++){let B=L[R],G=x(B,T),Z=_%b,Q=Z%G.boundary,D=Z+Q;_+=Q,D!==0&&b-D<G.storage&&(_+=b-D),R===0&&(P=_),_+=G.storage}let U=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new U((_-P)/Float32Array.BYTES_PER_ELEMENT),X.__offset=P}}let C=_%b;return C>0&&(_+=b-C),y.__size=_,y.__cache={},this}function x(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function h(y){let S=y.target;S.removeEventListener("dispose",h),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(let y in r)n.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:g}}var Ow=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ur=null;function Uw(){return ur===null&&(ur=new fu(Ow,16,16,fs,Yi),ur.name="DFG_LUT",ur.minFilter=An,ur.magFilter=An,ur.wrapS=Ai,ur.wrapT=Ai,ur.generateMipmaps=!1,ur.needsUpdate=!0),ur}var wh=class{constructor(e={}){let{canvas:t=gy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ni}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=p,h=new Set([Xu,qu,Wu]),g=new Set([ni,Xi,eo,js,Hu,Vu]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,C=null,v=[],A=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,X=null,L=null,T=null,P=null;this._outputColorSpace=Vn;let U=0,R=0,W=null,B=-1,G=null,Z=new Vt,Q=new Vt,D=null,M=new at(0),F=0,H=t.width,J=t.height,$=1,he=null,Fe=null,Ae=new Vt(0,0,H,J),Le=new Vt(0,0,H,J),ze=!1,ce=new is,ye=new pu,xe=!1,Y=!1,re=new bt,ge=new j,se=new Vt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Xe(){return W===null?$:1}let V=i;function Ft(w,q){return t.getContext(w,q)}let rt,Lt,Ie,Zt,$e,et,N,E,te,ve,me,Ee,Pe,de,fe,we,k,pe,oe,Ce,Me,Te,je;try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),V===null){let q="webgl2";if(V=Ft(q,w),V===null)throw Ft(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(w){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Qe("WebGLRenderer: "+w.message),w}function lt(){rt=new jE(V),rt.init(),Me=new Rw(V,rt),Lt=new UE(V,rt,e,Me),Ie=new ww(V,rt),Lt.reversedDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),L=V.createFramebuffer(),T=V.createFramebuffer(),P=V.createFramebuffer(),Zt=new ZE(V),$e=new fw,et=new Cw(V,rt,Ie,$e,Lt,Me,Zt),N=new XE(I),E=new KS(V),Te=new NE(V,E),te=new YE(V,E,Zt,Te),ve=new KE(V,te,E,Te,Zt),pe=new JE(V,Lt,et),fe=new FE($e),me=new dw(I,N,rt,Lt,Te,fe),Ee=new Lw(I,$e),Pe=new mw,de=new bw(rt),k=new LE(I,N,Ie,ve,m,l),we=new Tw(I,ve,Lt),je=new Nw(V,Zt,Lt,Ie),oe=new OE(V,rt,Zt),Ce=new $E(V,rt,Zt),Zt.programs=me.programs,I.capabilities=Lt,I.extensions=rt,I.properties=$e,I.renderLists=Pe,I.shadowMap=we,I.state=Ie,I.info=Zt}x!==ni&&(z=new eT(x,t.width,t.height,o,r,s));let _e=new Pp(I,V);this.xr=_e,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(w){w!==void 0&&($=w,this.setSize(H,J,!1))},this.getSize=function(w){return w.set(H,J)},this.setSize=function(w,q,ae=!0){if(_e.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,J=q,t.width=Math.floor(w*$),t.height=Math.floor(q*$),ae===!0&&(t.style.width=w+"px",t.style.height=q+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(H*$,J*$).floor()},this.setDrawingBufferSize=function(w,q,ae){H=w,J=q,$=ae,t.width=Math.floor(w*ae),t.height=Math.floor(q*ae),this.setViewport(0,0,w,q)},this.setEffects=function(w){if(x===ni){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let q=0;q<w.length;q++)if(w[q].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(Ae)},this.setViewport=function(w,q,ae,ee){w.isVector4?Ae.set(w.x,w.y,w.z,w.w):Ae.set(w,q,ae,ee),Ie.viewport(Z.copy(Ae).multiplyScalar(Xe()).round())},this.getScissor=function(w){return w.copy(Le)},this.setScissor=function(w,q,ae,ee){w.isVector4?Le.set(w.x,w.y,w.z,w.w):Le.set(w,q,ae,ee),Ie.scissor(Q.copy(Le).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(w){Ie.setScissorTest(ze=w)},this.setOpaqueSort=function(w){he=w},this.setTransparentSort=function(w){Fe=w},this.getClearColor=function(w){return w.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,ae=!0){let ee=0;if(w){let ne=!1;if(W!==null){let De=W.texture.format;ne=h.has(De)}if(ne){let De=W.texture.type,ke=g.has(De),Re=k.getClearColor(),Be=k.getClearAlpha(),We=Re.r,it=Re.g,gt=Re.b;ke?(y[0]=We,y[1]=it,y[2]=gt,y[3]=Be,V.clearBufferuiv(V.COLOR,0,y)):(S[0]=We,S[1]=it,S[2]=gt,S[3]=Be,V.clearBufferiv(V.COLOR,0,S))}else ee|=V.COLOR_BUFFER_BIT}q&&(ee|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ee|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&V.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),X=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),k.dispose(),Pe.dispose(),de.dispose(),et.dispose(),$e.dispose(),N.dispose(),ve.dispose(),te.dispose(),Te.dispose(),je.dispose(),me.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Km),_e.removeEventListener("sessionend",Qm),Ms.stop()};function Ye(w){w.preventDefault(),fp("WebGLRenderer: Context Lost."),O=!0}function ot(){fp("WebGLRenderer: Context Restored."),O=!1;let w=Zt.autoReset,q=we.enabled,ae=we.autoUpdate,ee=we.needsUpdate,ne=we.type;lt(),Zt.autoReset=w,we.enabled=q,we.autoUpdate=ae,we.needsUpdate=ee,we.type=ne}function Oe(w){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){let q=w.target;q.removeEventListener("dispose",It),pn(q)}function pn(w){kr(w),$e.remove(w)}function kr(w){let q=$e.get(w).programs;q!==void 0&&(q.forEach(function(ae){me.releaseProgram(ae)}),w.isShaderMaterial&&me.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,ae,ee,ne,De){q===null&&(q=Ne);let ke=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Re=r_(w,q,ae,ee,ne);Ie.setMaterial(ee,ke);let Be=ae.index,We=1;if(ee.wireframe===!0){if(Be=te.getWireframeAttribute(ae),Be===void 0)return;We=2}let it=ae.drawRange,gt=ae.attributes.position,Ge=it.start*We,xt=(it.start+it.count)*We;De!==null&&(Ge=Math.max(Ge,De.start*We),xt=Math.min(xt,(De.start+De.count)*We)),Be!==null?(Ge=Math.max(Ge,0),xt=Math.min(xt,Be.count)):gt!=null&&(Ge=Math.max(Ge,0),xt=Math.min(xt,gt.count));let Qt=xt-Ge;if(Qt<0||Qt===1/0)return;Te.setup(ne,ee,Re,ae,Be);let Ut,Nt=oe;if(Be!==null&&(Ut=E.get(Be),Nt=Ce,Nt.setIndex(Ut)),ne.isMesh)ee.wireframe===!0?(Ie.setLineWidth(ee.wireframeLinewidth*Xe()),Nt.setMode(V.LINES)):Nt.setMode(V.TRIANGLES);else if(ne.isLine){let Rn=ee.linewidth;Rn===void 0&&(Rn=1),Ie.setLineWidth(Rn*Xe()),ne.isLineSegments?Nt.setMode(V.LINES):ne.isLineLoop?Nt.setMode(V.LINE_LOOP):Nt.setMode(V.LINE_STRIP)}else ne.isPoints?Nt.setMode(V.POINTS):ne.isSprite&&Nt.setMode(V.TRIANGLES);if(ne.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Rn=ne._multiDrawStarts,He=ne._multiDrawCounts,kn=ne._multiDrawCount,At=Be?E.get(Be).bytesPerElement:1,As=$e.get(ee).currentProgram.getUniforms();for(let In=0;In<kn;In++)As.setValue(V,"_gl_DrawID",In),Nt.render(Rn[In]/At,He[In])}else if(ne.isInstancedMesh)Nt.renderInstances(Ge,Qt,ne.count);else if(ae.isInstancedBufferGeometry){let Rn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,He=Math.min(ae.instanceCount,Rn);Nt.renderInstances(Ge,Qt,He)}else Nt.render(Ge,Qt)};function Jm(w,q,ae,ee){X!==null&&w.isNodeMaterial&&X.setObject(ee,w),xe===!0&&fe.setState(w,ae,!1),w.transparent===!0&&w.side===wn&&w.forceSinglePass===!1?(w.side=$n,w.needsUpdate=!0,go(w,q,ee),w.side=ds,w.needsUpdate=!0,go(w,q,ee),w.side=wn):go(w,q,ee)}this.compile=function(w,q,ae=null){ae===null&&(ae=w),X!==null&&X.renderStart(w,q,ae),C=de.get(ae),C.init(q),A.push(C),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(C.pushLight(ne),ne.castShadow&&C.pushShadow(ne))}),w!==ae&&w.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(C.pushLight(ne),ne.castShadow&&C.pushShadow(ne))}),C.setupLights(),X!==null&&X.updateLights(C.state.lightsArray),Y=this.localClippingEnabled,xe=fe.init(this.clippingPlanes,Y),xe===!0&&fe.setGlobalState(this.clippingPlanes,q),X!==null&&we.render(C.state.shadowsArray,ae,q);let ee=new Set;return w.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let De=ne.material;if(De)if(Array.isArray(De))for(let ke=0;ke<De.length;ke++){let Re=De[ke];Jm(Re,ae,q,ne),ee.add(Re)}else Jm(De,ae,q,ne),ee.add(De)}),C=A.pop(),X!==null&&X.renderEnd(),ee},this.compileAsync=function(w,q,ae=null){let ee=this.compile(w,q,ae);return new Promise(ne=>{function De(){if(ee.forEach(function(ke){let Be=$e.get(ke).currentProgram;(Be===void 0||Be.isReady())&&ee.delete(ke)}),ee.size===0){ne(w);return}setTimeout(De,10)}rt.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let hd=null;function n_(w){hd&&hd(w)}function Km(){Ms.stop()}function Qm(){Ms.start()}let Ms=new Jy;Ms.setAnimationLoop(n_),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(w){hd=w,_e.setAnimationLoop(w),w===null?Ms.stop():Ms.start()},_e.addEventListener("sessionstart",Km),_e.addEventListener("sessionend",Qm),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(w,q);let ae=_e.enabled===!0&&_e.isPresenting===!0,ee=z!==null&&(W===null||ae)&&z.begin(I,W);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(q),q=_e.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,q,W),C=de.get(w,A.length),C.init(q),C.state.textureUnits=et.getTextureUnits(),A.push(C),re.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?ye.setFromArrayCamera(q):ce.setFromProjectionMatrix(re,Ei,q.reversedDepth),Y=this.localClippingEnabled,xe=fe.init(this.clippingPlanes,Y),b=Pe.get(w,v.length),b.init(),v.push(b),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let ke=I.xr.getDepthSensingMesh();ke!==null&&dd(ke,q,-1/0,I.sortObjects)}dd(w,q,0,I.sortObjects),b.finish(),X!==null&&X.updateLights(C.state.lightsArray),I.sortObjects===!0&&b.sort(he,Fe),be=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,be&&k.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),xe===!0&&fe.beginShadows();let ne=C.state.shadowsArray;if(we.render(ne,w,q),xe===!0&&fe.endShadows(),(ee&&z.hasRenderPass())===!1){let ke=b.opaque,Re=b.transmissive;if(C.setupLights(),q.isArrayCamera){let Be=q.cameras;if(Re.length>0)for(let We=0,it=Be.length;We<it;We++){let gt=Be[We];t0(ke,Re,w,gt)}be&&k.render(w);for(let We=0,it=Be.length;We<it;We++){let gt=Be[We];e0(b,w,gt,gt.viewport)}}else Re.length>0&&t0(ke,Re,w,q),be&&k.render(w),e0(b,w,q)}W!==null&&R===0&&(et.updateMultisampleRenderTarget(W),et.updateRenderTargetMipmap(W)),ee&&z.end(I),w.isScene===!0&&w.onAfterRender(I,w,q),Te.resetDefaultState(),B=-1,G=null,A.pop(),A.length>0?(C=A[A.length-1],et.setTextureUnits(C.state.textureUnits),xe===!0&&fe.setGlobalState(I.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,X!==null&&X.renderEnd()};function dd(w,q,ae,ee){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)ae=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)C.pushLight(w),w.castShadow&&C.pushShadow(w);else if(w.isSprite){let ke=q.isArrayCamera?ye:ce;if(!w.frustumCulled||w.intersectsFrustum(ke)){ee&&se.setFromMatrixPosition(w.matrixWorld).applyMatrix4(re);let Re=ve.update(w),Be=w.material;Be.visible&&b.push(w,Re,Be,ae,se.z,null,q)}}else if(w.isMesh||w.isLine||w.isPoints){let ke=q.isArrayCamera?ye:ce;if(!w.frustumCulled||w.intersectsFrustum(ke)){let Re=ve.update(w),Be=w.material;if(ee&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),se.copy(w.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),se.copy(Re.boundingSphere.center)),se.applyMatrix4(w.matrixWorld).applyMatrix4(re)),Array.isArray(Be)){let We=Re.groups;for(let it=0,gt=We.length;it<gt;it++){let Ge=We[it],xt=Be[Ge.materialIndex];xt&&xt.visible&&b.push(w,Re,xt,ae,se.z,Ge,q)}}else Be.visible&&b.push(w,Re,Be,ae,se.z,null,q)}}}let De=w.children;for(let ke=0,Re=De.length;ke<Re;ke++)dd(De[ke],q,ae,ee)}function e0(w,q,ae,ee){let{opaque:ne,transmissive:De,transparent:ke}=w;C.setupLightsView(ae),xe===!0&&fe.setGlobalState(I.clippingPlanes,ae),ee&&Ie.viewport(Z.copy(ee)),ne.length>0&&Zl(ne,q,ae),De.length>0&&Zl(De,q,ae),ke.length>0&&Zl(ke,q,ae),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function t0(w,q,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[ee.id]===void 0){let Ge=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[ee.id]=new hi(1,1,{generateMipmaps:!0,type:Ge?Yi:ni,minFilter:qi,samples:Math.max(4,Lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let De=C.state.transmissionRenderTarget[ee.id],ke=ee.viewport||Z;De.setSize(ke.z*I.transmissionResolutionScale,ke.w*I.transmissionResolutionScale);let Re=I.getRenderTarget(),Be=I.getActiveCubeFace(),We=I.getActiveMipmapLevel();I.setRenderTarget(De),I.getClearColor(M),F=I.getClearAlpha(),F<1&&I.setClearColor(16777215,.5),I.clear(),be&&k.render(ae);let it=I.toneMapping;I.toneMapping=cr;let gt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),C.setupLightsView(ee),xe===!0&&fe.setGlobalState(I.clippingPlanes,ee),Zl(w,ae,ee),et.updateMultisampleRenderTarget(De),et.updateRenderTargetMipmap(De),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let xt=0,Qt=q.length;xt<Qt;xt++){let Ut=q[xt],{object:Nt,geometry:Rn,material:He,group:kn}=Ut;if(He.side===wn&&Nt.layers.test(ee.layers)){let At=He.side;He.side=$n,He.needsUpdate=!0,n0(Nt,ae,ee,Rn,He,kn),He.side=At,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(et.updateMultisampleRenderTarget(De),et.updateRenderTargetMipmap(De))}I.setRenderTarget(Re,Be,We),I.setClearColor(M,F),gt!==void 0&&(ee.viewport=gt),I.toneMapping=it}function Zl(w,q,ae){let ee=q.isScene===!0?q.overrideMaterial:null;for(let ne=0,De=w.length;ne<De;ne++){let ke=w[ne],{object:Re,geometry:Be,group:We}=ke,it=ke.material;it.allowOverride===!0&&ee!==null&&(it=ee),Re.layers.test(ae.layers)&&n0(Re,q,ae,Be,it,We)}}function n0(w,q,ae,ee,ne,De){X!==null&&ne.isNodeMaterial&&X.setObject(w,ne),w.onBeforeRender(I,q,ae,ee,ne,De),w.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ne.onBeforeRender(I,q,ae,ee,w,De),ne.transparent===!0&&ne.side===wn&&ne.forceSinglePass===!1?(ne.side=$n,ne.needsUpdate=!0,I.renderBufferDirect(ae,q,ee,ne,w,De),ne.side=ds,ne.needsUpdate=!0,I.renderBufferDirect(ae,q,ee,ne,w,De),ne.side=wn):I.renderBufferDirect(ae,q,ee,ne,w,De),w.onAfterRender(I,q,ae,ee,ne,De)}function i0(w){let q=0;for(let ae of w)ae.texture!==null&&q++;return q}function go(w,q,ae){q.isScene!==!0&&(q=Ne);let ee=$e.get(w),ne=C.state.lights,De=C.state.shadowsArray,ke=ne.state.version,Re=me.getParameters(w,ne.state,De,q,ae,C.state.lightProbeGridArray),Be=me.getProgramCacheKey(Re),We=ee.programs;ee.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?q.environment:null,ee.fog=q.fog;let it=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ee.envMap=N.get(w.envMap||ee.environment,it),ee.envMapRotation=ee.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",It),We=new Map,ee.programs=We,ee.programVariants=new Map);let gt=We.get(Be);if(gt!==void 0){if(ee.currentProgram===gt&&ee.lightsStateVersion===ke)return s0(w,Re),gt}else Re.uniforms=me.getUniforms(w),X!==null&&w.isNodeMaterial&&X.build(w,ae,Re),w.onBeforeCompile(Re,I),gt=me.acquireProgram(Re,Be),We.set(Be,gt),ee.uniforms=Re.uniforms;let Ge=ee.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ge.clippingPlanes=fe.uniform),s0(w,Re),ee.needsLights=a_(w),ee.lightsStateVersion=ke,ee.needsLights&&(Ge.ambientLightColor.value=ne.state.ambient,Ge.lightProbe.value=ne.state.probe,Ge.sunLights.value=ne.state.sun,Ge.sunLightShadows.value=ne.state.sunShadow,Ge.directionalLights.value=ne.state.directional,Ge.directionalLightShadows.value=ne.state.directionalShadow,Ge.spotLights.value=ne.state.spot,Ge.spotLightShadows.value=ne.state.spotShadow,Ge.rectAreaLights.value=ne.state.rectArea,Ge.ltc_1.value=ne.state.rectAreaLTC1,Ge.ltc_2.value=ne.state.rectAreaLTC2,Ge.pointLights.value=ne.state.point,Ge.pointLightShadows.value=ne.state.pointShadow,Ge.hemisphereLights.value=ne.state.hemi,Ge.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ge.sunShadowCascade.value=ne.state.sunShadowCascade,Ge.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ne.state.spotLightMatrix,Ge.spotLightMap.value=ne.state.spotLightMap,Ge.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=i0(C.state.lightProbeGridArray),ee.currentProgram=gt,ee.uniformsList=null,gt}function i_(w,q,ae,ee,ne){let De=$e.get(w),ke=De.currentProgram.id+","+ee+","+ne,Re=De.programVariants.get(ke);return Re===void 0?(Re=go(w,q,ae),De.programVariants.set(ke,Re)):(De.currentProgram=Re,De.uniformsList=null,De.outputColorSpace=ee,De.toneMapping=ne),Re}function r0(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=to.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function s0(w,q){let ae=$e.get(w);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function r_(w,q,ae,ee,ne){q.isScene!==!0&&(q=Ne),et.resetTextureUnits();let De=q.fog,ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?q.environment:null,Re=W===null?I.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:yt.workingColorSpace,Be=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,We=N.get(ee.envMap||ke,Be),it=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,gt=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ge=!!ae.morphAttributes.position,xt=!!ae.morphAttributes.normal,Qt=!!ae.morphAttributes.color,Ut=cr;ee.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ut=I.toneMapping);let Nt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Rn=Nt!==void 0?Nt.length:0,He=$e.get(ee),kn=C.state.lights;if(xe===!0&&(Y===!0||w!==G)){let qt=w===G&&ee.id===B;fe.setState(ee,w,qt)}let At=!1,As=!1;ee.version===He.__version?He.needsLights&&He.lightsStateVersion!==kn.state.version||ne.isBatchedMesh&&He.batching===!1||!ne.isBatchedMesh&&He.batching===!0||ne.isBatchedMesh&&He.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&He.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&He.instancing===!1||!ne.isInstancedMesh&&He.instancing===!0||ne.isSkinnedMesh&&He.skinning===!1||!ne.isSkinnedMesh&&He.skinning===!0||ne.isInstancedMesh&&He.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&He.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&He.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&He.instancingMorph===!1&&ne.morphTexture!==null||He.envMap!==We||ee.fog===!0&&He.fog!==De||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==fe.numPlanes||He.numIntersection!==fe.numIntersection)||He.vertexAlphas!==it||He.vertexTangents!==gt||He.morphTargets!==Ge||He.morphNormals!==xt||He.morphColors!==Qt||He.morphTargetsCount!==Rn||He.numLightProbeGrids!==i0(C.state.lightProbeGridArray)?At=!0:(He.outputColorSpace!==Re||He.toneMapping!==Ut)&&(As=!0):(At=!0,He.__version=ee.version);let In=He.currentProgram;(At===!0||As===!0)&&(In=As===!0?i_(ee,q,ne,Re,Ut):go(ee,q,ne),X&&ee.isNodeMaterial&&X.onUpdateProgram(ee,In,He));let Jl=!1,Gr=!1,Es=!1,_t=In.getUniforms(),_n=He.uniforms;if(Ie.useProgram(In.program)&&(Jl=!0,Gr=!0,Es=!0),ee.id!==B&&(B=ee.id,Gr=!0),Jl||G!==w){Ie.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(V,"projectionMatrix",w.projectionMatrix),_t.setValue(V,"viewMatrix",w.matrixWorldInverse);let mn=_t.map.cameraPosition;mn!==void 0&&mn.setValue(V,ge.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&_t.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&_t.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),G!==w&&(G=w,Gr=!0,Es=!0)}if(He.needsLights&&(kn.state.sunShadowMap.length>0&&_t.setValue(V,"sunShadowMap",kn.state.sunShadowMap,et),kn.state.directionalShadowMap.length>0&&_t.setValue(V,"directionalShadowMap",kn.state.directionalShadowMap,et),kn.state.spotShadowMap.length>0&&_t.setValue(V,"spotShadowMap",kn.state.spotShadowMap,et),kn.state.pointShadowMap.length>0&&_t.setValue(V,"pointShadowMap",kn.state.pointShadowMap,et)),ne.isSkinnedMesh){_t.setOptional(V,ne,"bindMatrix"),_t.setOptional(V,ne,"bindMatrixInverse");let qt=ne.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),_t.setValue(V,"boneTexture",qt.boneTexture,et))}ne.isBatchedMesh&&(_t.setOptional(V,ne,"batchingTexture"),_t.setValue(V,"batchingTexture",ne._matricesTexture,et),_t.setOptional(V,ne,"batchingIdTexture"),_t.setValue(V,"batchingIdTexture",ne._indirectTexture,et),_t.setOptional(V,ne,"batchingColorTexture"),ne._colorsTexture!==null&&_t.setValue(V,"batchingColorTexture",ne._colorsTexture,et));let Ni=ae.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&pe.update(ne,ae,In),(Gr||He.receiveShadow!==ne.receiveShadow)&&(He.receiveShadow=ne.receiveShadow,_t.setValue(V,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&q.environment!==null&&(_n.envMapIntensity.value=q.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=Uw()),Gr){if(_t.setValue(V,"toneMappingExposure",I.toneMappingExposure),He.needsLights&&s_(_n,Es),De&&ee.fog===!0&&Ee.refreshFogUniforms(_n,De),Ee.refreshMaterialUniforms(_n,ee,$,J,C.state.transmissionRenderTarget[w.id]),He.needsLights&&He.numLightProbeGrids>0){let qt=_,mn=0;for(let gr of C.state.lightProbeGridArray)gr.texture!==null&&(qt.textures[mn]=gr.texture,qt.min[mn]=gr.boundingBox.min,qt.max[mn]=gr.boundingBox.max,qt.resolution[mn]=gr.resolution,mn++);for(let gr in qt)qt[gr].length=mn;_n.probesSH.value=qt.textures,_n.probesMin.value=qt.min,_n.probesMax.value=qt.max,_n.probesResolution.value=qt.resolution}to.upload(V,r0(He),_n,et)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(to.upload(V,r0(He),_n,et),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&_t.setValue(V,"center",ne.center),_t.setValue(V,"modelViewMatrix",ne.modelViewMatrix),_t.setValue(V,"normalMatrix",ne.normalMatrix),_t.setValue(V,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let qt=ee.uniformsGroups;for(let mn=0,gr=qt.length;mn<gr;mn++){let o0=qt[mn];je.update(o0,In),je.bind(o0,In)}}return In}function s_(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.sunLights.needsUpdate=q,w.sunLightShadows.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function a_(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(w,q,ae){let ee=$e.get(w);ee.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),$e.get(w.texture).__webglTexture=q,$e.get(w.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let ae=$e.get(w);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,ae=0){W=w,U=q,R=ae;let ee=null,ne=!1,De=!1;if(w){let Re=$e.get(w);if(Re.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(V.FRAMEBUFFER,Re.__webglFramebuffer),Z.copy(w.viewport),Q.copy(w.scissor),D=w.scissorTest,Ie.viewport(Z),Ie.scissor(Q),Ie.setScissorTest(D),B=-1;return}else if(Re.__webglFramebuffer===void 0)et.setupRenderTarget(w);else if(Re.__hasExternalTextures)et.rebindTextures(w,$e.get(w.texture).__webglTexture,$e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let it=w.depthTexture;if(Re.__boundDepthTexture!==it){if(it!==null&&$e.has(it)&&(w.width!==it.image.width||w.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(De=!0);let We=$e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[q])?ee=We[q][ae]:ee=We[q],ne=!0):w.samples>0&&et.useMultisampledRTT(w)===!1?ee=$e.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?ee=We[ae]:ee=We,Z.copy(w.viewport),Q.copy(w.scissor),D=w.scissorTest}else Z.copy(Ae).multiplyScalar($).floor(),Q.copy(Le).multiplyScalar($).floor(),D=ze;if(ae!==0&&(ee=L),Ie.bindFramebuffer(V.FRAMEBUFFER,ee)&&Ie.drawBuffers(w,ee),Ie.viewport(Z),Ie.scissor(Q),Ie.setScissorTest(D),ne){let Re=$e.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,Re.__webglTexture,ae)}else if(De){let Re=q;for(let Be=0;Be<w.textures.length;Be++){let We=$e.get(w.textures[Be]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Be,We.__webglTexture,ae,Re)}}else if(w!==null&&ae!==0){let Re=$e.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Re.__webglTexture,ae)}B=-1};function a0(w){let q=$e.get(w);return(q.__readFormat!==w.format||q.__readType!==w.type)&&(q.__readFormat=w.format,q.__readType=w.type,q.__formatReadable=Lt.textureFormatReadable(w.format),q.__typeReadable=Lt.textureTypeReadable(w.type)),q}this.readRenderTargetPixels=function(w,q,ae,ee,ne,De,ke,Re=0){if(!(w&&w.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(Be=Be[ke],Array.isArray(Be)&&(Be=Be[0])),Be){Ie.bindFramebuffer(V.FRAMEBUFFER,Be);try{let We=w.textures[Re],it=We.format,gt=We.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Re);let Ge=a0(We);if(Ge.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-ee&&ae>=0&&ae<=w.height-ne&&V.readPixels(q,ae,ee,ne,Me.convert(it),Me.convert(gt),De)}finally{let We=W!==null?$e.get(W).__webglFramebuffer:null;Ie.bindFramebuffer(V.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,q,ae,ee,ne,De,ke,Re=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(Be=Be[ke],Array.isArray(Be)&&(Be=Be[0])),Be)if(q>=0&&q<=w.width-ee&&ae>=0&&ae<=w.height-ne){Ie.bindFramebuffer(V.FRAMEBUFFER,Be);let We=w.textures[Re],it=We.format,gt=We.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Re);let Ge=a0(We);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,xt),V.bufferData(V.PIXEL_PACK_BUFFER,De.byteLength,V.STREAM_READ),V.readPixels(q,ae,ee,ne,Me.convert(it),Me.convert(gt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Qt=W!==null?$e.get(W).__webglFramebuffer:null;Ie.bindFramebuffer(V.FRAMEBUFFER,Qt);let Ut=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await yy(V,Ut,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,xt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,De),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(xt),V.deleteSync(Ut),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,ae=0){let ee=Math.pow(2,-ae),ne=Math.floor(w.image.width*ee),De=Math.floor(w.image.height*ee),ke=q!==null?q.x:0,Re=q!==null?q.y:0;et.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,ae,0,0,ke,Re,ne,De),Ie.unbindTexture()},this.copyTextureToTexture=function(w,q,ae=null,ee=null,ne=0,De=0){let ke,Re,Be,We,it,gt,Ge,xt,Qt,Ut=w.isCompressedTexture?w.mipmaps[De]:w.image;if(ae!==null)ke=ae.max.x-ae.min.x,Re=ae.max.y-ae.min.y,Be=ae.isBox3?ae.max.z-ae.min.z:1,We=ae.min.x,it=ae.min.y,gt=ae.isBox3?ae.min.z:0;else{let _t=Math.pow(2,-ne);ke=Math.floor(Ut.width*_t),Re=Math.floor(Ut.height*_t),w.isDataArrayTexture?Be=Ut.depth:w.isData3DTexture?Be=Math.floor(Ut.depth*_t):Be=1,We=0,it=0,gt=0}ee!==null?(Ge=ee.x,xt=ee.y,Qt=ee.z):(Ge=0,xt=0,Qt=0);let Nt=Me.convert(q.format),Rn=Me.convert(q.type),He;q.isData3DTexture?(et.setTexture3D(q,0),He=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(et.setTexture2DArray(q,0),He=V.TEXTURE_2D_ARRAY):(et.setTexture2D(q,0),He=V.TEXTURE_2D),Ie.activeTexture(V.TEXTURE0),Ie.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),Ie.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ie.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let kn=Ie.getParameter(V.UNPACK_ROW_LENGTH),At=Ie.getParameter(V.UNPACK_IMAGE_HEIGHT),As=Ie.getParameter(V.UNPACK_SKIP_PIXELS),In=Ie.getParameter(V.UNPACK_SKIP_ROWS),Jl=Ie.getParameter(V.UNPACK_SKIP_IMAGES);Ie.pixelStorei(V.UNPACK_ROW_LENGTH,Ut.width),Ie.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ut.height),Ie.pixelStorei(V.UNPACK_SKIP_PIXELS,We),Ie.pixelStorei(V.UNPACK_SKIP_ROWS,it),Ie.pixelStorei(V.UNPACK_SKIP_IMAGES,gt);let Gr=w.isDataArrayTexture||w.isData3DTexture,Es=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let _t=$e.get(w),_n=$e.get(q),Ni=$e.get(_t.__renderTarget),qt=$e.get(_n.__renderTarget);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,Ni.__webglFramebuffer),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let mn=0;mn<Be;mn++)Gr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,$e.get(w).__webglTexture,ne,gt+mn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,$e.get(q).__webglTexture,De,Qt+mn)),V.blitFramebuffer(We,it,We+ke,it+Re,Ge,xt,Ge+ke,xt+Re,V.DEPTH_BUFFER_BIT,V.NEAREST);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ne!==0||w.isRenderTargetTexture||$e.has(w)){let _t=$e.get(w),_n=$e.get(q);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,T),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,P);for(let Ni=0;Ni<Be;Ni++)Gr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_t.__webglTexture,ne,gt+Ni):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_t.__webglTexture,ne),Es?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_n.__webglTexture,De,Qt+Ni):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_n.__webglTexture,De),ne!==0?V.blitFramebuffer(We,it,We+ke,it+Re,Ge,xt,Ge+ke,xt+Re,V.COLOR_BUFFER_BIT,V.NEAREST):Es?V.copyTexSubImage3D(He,De,Ge,xt,Qt+Ni,We,it,ke,Re):V.copyTexSubImage2D(He,De,Ge,xt,We,it,ke,Re);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Es?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(He,De,Ge,xt,Qt,ke,Re,Be,Nt,Rn,Ut.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(He,De,Ge,xt,Qt,ke,Re,Be,Nt,Ut.data):V.texSubImage3D(He,De,Ge,xt,Qt,ke,Re,Be,Nt,Rn,Ut):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,De,Ge,xt,ke,Re,Nt,Rn,Ut.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,De,Ge,xt,Ut.width,Ut.height,Nt,Ut.data):V.texSubImage2D(V.TEXTURE_2D,De,Ge,xt,ke,Re,Nt,Rn,Ut);Ie.pixelStorei(V.UNPACK_ROW_LENGTH,kn),Ie.pixelStorei(V.UNPACK_IMAGE_HEIGHT,At),Ie.pixelStorei(V.UNPACK_SKIP_PIXELS,As),Ie.pixelStorei(V.UNPACK_SKIP_ROWS,In),Ie.pixelStorei(V.UNPACK_SKIP_IMAGES,Jl),De===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&V.generateMipmap(He),Ie.unbindTexture()},this.initRenderTarget=function(w){$e.get(w).__webglFramebuffer===void 0&&et.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?et.setTextureCube(w,0):w.isData3DTexture?et.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?et.setTexture2DArray(w,0):et.setTexture2D(w,0),Ie.unbindTexture()},this.resetState=function(){U=0,R=0,W=null,Ie.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var cv={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},ps=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Fp(e)}),this.register(function(e){return new Bp(e)}),this.register(function(e){return new Hp(e)}),this.register(function(e){return new Vp(e)}),this.register(function(e){return new Wp(e)}),this.register(function(e){return new qp(e)}),this.register(function(e){return new zp(e)}),this.register(function(e){return new kp(e)}),this.register(function(e){return new Gp(e)}),this.register(function(e){return new Xp(e)}),this.register(function(e){return new jp(e)}),this.register(function(e){return new Yp(e)}),this.register(function(e){return new $p(e)}),this.register(function(e){return new Zp(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,r){let s=new Up,a=[];for(let o=0,l=this.pluginCallbacks.length;o<l;o++)a.push(this.pluginCallbacks[o](s));s.setPlugins(a),s.setTextureUtils(this.textureUtils),s.writeAsync(e,t,r).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,r,s,t)})}},mt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Lp="KHR_mesh_quantization",mi={};mi[sn]=mt.NEAREST;mi[ku]=mt.NEAREST_MIPMAP_NEAREST;mi[Xs]=mt.NEAREST_MIPMAP_LINEAR;mi[An]=mt.LINEAR;mi[Qa]=mt.LINEAR_MIPMAP_NEAREST;mi[qi]=mt.LINEAR_MIPMAP_LINEAR;mi[Ai]=mt.CLAMP_TO_EDGE;mi[Na]=mt.REPEAT;mi[Oa]=mt.MIRRORED_REPEAT;var uv={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Fw=new at,hv=12,Bw=1179937895,zw=2,dv=8,kw=1313821514,Gw=5130562;function Nr(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function Hw(n){return new TextEncoder().encode(n).buffer}function Vw(n){return Nr(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Ww(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=e;r<e+t;r++)for(let s=0;s<n.itemSize;s++){let a;n.itemSize>4?a=n.array[r*n.itemSize+s]:(s===0?a=n.getX(r):s===1?a=n.getY(r):s===2?a=n.getZ(r):s===3&&(a=n.getW(r)),n.normalized===!0&&(a=$s.normalize(a,n.array))),i.min[s]=Math.min(i.min[s],a),i.max[s]=Math.max(i.max[s],a)}return i}function fv(n){return Math.ceil(n/4)*4}function Np(n,e=0){let t=fv(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let r=n.byteLength;r<t;r++)i[r]=e;return i.buffer}return n}function Op(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function qw(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var Up=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r187"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let r=this,s=r.buffers,a=r.json;i=r.options;let o=r.extensionsUsed,l=r.extensionsRequired,c=new Blob(s,{type:"application/octet-stream"}),u=Object.keys(o),d=Object.keys(l);if(u.length>0&&(a.extensionsUsed=u),d.length>0&&(a.extensionsRequired=d),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=c.size),i.copyright&&(a.asset.copyright=i.copyright),i.binary===!0){let f=new FileReader;f.readAsArrayBuffer(c),f.onloadend=function(){let p=Np(f.result),m=new DataView(new ArrayBuffer(dv));m.setUint32(0,p.byteLength,!0),m.setUint32(4,Gw,!0);let x=Np(Hw(JSON.stringify(a)),32),h=new DataView(new ArrayBuffer(dv));h.setUint32(0,x.byteLength,!0),h.setUint32(4,kw,!0);let g=new ArrayBuffer(hv),y=new DataView(g);y.setUint32(0,Bw,!0),y.setUint32(4,zw,!0);let S=hv+h.byteLength+x.byteLength+m.byteLength+p.byteLength;y.setUint32(8,S,!0);let _=new Blob([g,h,x,m,p],{type:"application/octet-stream"}),b=new FileReader;b.readAsArrayBuffer(_),b.onloadend=function(){t(b.result)}}}else if(a.buffers&&a.buffers.length>0){let f=new FileReader;f.readAsDataURL(c),f.onloadend=function(){let p=f.result;a.buffers[0].uri=p,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,r=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&s.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in s.gltfExtensions)t.extensions[a]=s.gltfExtensions[a],r[a]=!0;delete s.gltfExtensions}Object.keys(s).length>0&&(t.extras=s)}catch(s){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let r=new Map;r.set(!0,this.uid++),r.set(!1,this.uid++),this.uids.set(e,r)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new j;for(let r=0,s=e.count;r<s;r++)if(Math.abs(i.fromBufferAttribute(e,r).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),r=new j;for(let s=0,a=i.count;s<a;s++)r.fromBufferAttribute(i,s),r.x===0&&r.y===0&&r.z===0?r.setX(1):r.normalize(),i.setXYZ(s,r.x,r.y,r.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,r={};(t.offset.x!==0||t.offset.y!==0)&&(r.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(r.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(r.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=r,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(p){return p.colorSpace===Vn?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof ss&&(e=await this.decompressTextureAsync(e)),t instanceof ss&&(t=await this.decompressTextureAsync(t));let r=e?e.image:null,s=t?t.image:null,a=Math.max(r?r.width:0,s?s.width:0),o=Math.max(r?r.height:0,s?s.height:0),l=Op();l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,a,o);let u=c.getImageData(0,0,a,o);if(r){c.drawImage(r,0,0,a,o);let p=i(e),m=c.getImageData(0,0,a,o).data;for(let x=2;x<m.length;x+=4)u.data[x]=p(m[x]/256)*256}if(s){c.drawImage(s,0,0,a,o);let p=i(t),m=c.getImageData(0,0,a,o).data;for(let x=1;x<m.length;x+=4)u.data[x]=p(m[x]/256)*256}c.putImageData(u,0,0);let f=(e||t).clone();return f.source=new Cr(l),f.colorSpace=$i,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async buildNormalMapTextureAsync(e,t,i){e instanceof ss&&(e=await this.decompressTextureAsync(e));let r=e.image,s=Op();s.width=r.width,s.height=r.height;let a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0,s.width,s.height);let o=a.getImageData(0,0,s.width,s.height),l=o.data;for(let u=0;u<l.length;u+=4)t&&(l[u+0]=255-l[u+0]),i&&(l[u+1]=255-l[u+1]);a.putImageData(o,0,0);let c=e.clone();return c.source=new Cr(s),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,r,s){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case mt.BYTE:case mt.UNSIGNED_BYTE:o=1;break;case mt.SHORT:case mt.UNSIGNED_SHORT:o=2;break;default:o=4}let l=e.itemSize*o;s===mt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=fv(r*l),u=new DataView(new ArrayBuffer(c)),d=0;for(let m=i;m<i+r;m++){for(let x=0;x<e.itemSize;x++){let h;e.itemSize>4?h=e.array[m*e.itemSize+x]:(x===0?h=e.getX(m):x===1?h=e.getY(m):x===2?h=e.getZ(m):x===3&&(h=e.getW(m)),e.normalized===!0&&(h=$s.normalize(h,e.array))),t===mt.FLOAT?u.setFloat32(d,h,!0):t===mt.INT?u.setInt32(d,h,!0):t===mt.UNSIGNED_INT?u.setUint32(d,h,!0):t===mt.SHORT?u.setInt16(d,h,!0):t===mt.UNSIGNED_SHORT?u.setUint16(d,h,!0):t===mt.BYTE?u.setInt8(d,h):t===mt.UNSIGNED_BYTE&&u.setUint8(d,h),d+=o}d%l!==0&&(d+=l-d%l)}let f={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return s!==void 0&&(f.target=s),s===mt.ARRAY_BUFFER&&(f.byteStride=l),this.byteOffset+=c,a.bufferViews.push(f),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(r){let s=new FileReader;s.readAsArrayBuffer(e),s.onloadend=function(){let a=Np(s.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,r(i.bufferViews.push(o)-1)}})}processAccessor(e,t,i,r){let s=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=mt.FLOAT;else if(e.array.constructor===Int32Array)o=mt.INT;else if(e.array.constructor===Uint32Array)o=mt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=mt.SHORT;else if(e.array.constructor===Uint16Array)o=mt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=mt.BYTE;else if(e.array.constructor===Uint8Array)o=mt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(r===void 0||r===1/0)&&(r=e.count),r===0)return null;let l=Ww(e,i,r),c;t!==void 0&&(c=e===t.index?mt.ELEMENT_ARRAY_BUFFER:mt.ARRAY_BUFFER);let u=this.processBufferView(e,o,i,r,c),d={bufferView:u.id,byteOffset:u.byteOffset,componentType:o,count:r,max:l.max,min:l.min,type:a[e.itemSize]};return e.normalized===!0&&(d.normalized=!0),s.accessors||(s.accessors=[]),s.accessors.push(d)-1}processImage(e,t,i,r="image/png"){if(e!==null){let s=this,a=s.cache,o=s.json,l=s.options,c=s.pending;a.images.has(e)||a.images.set(e,{});let u=a.images.get(e),d=r+":flipY/"+i.toString();if(u[d]!==void 0)return u[d];o.images||(o.images=[]);let f={mimeType:r},p=Op();p.width=Math.min(e.width,l.maxTextureSize),p.height=Math.min(e.height,l.maxTextureSize);let m=p.getContext("2d",{willReadFrequently:!0});if(i===!0&&(m.translate(0,p.height),m.scale(1,-1)),e.data!==void 0){t!==pi&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let h=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<h.length;g+=4)h[g+0]=e.data[g+0],h[g+1]=e.data[g+1],h[g+2]=e.data[g+2],h[g+3]=e.data[g+3];m.putImageData(new ImageData(h,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(qw(p,r).then(h=>s.processBufferViewImage(h)).then(h=>{f.bufferView=h})):f.uri=ka.getDataURL(p,r);let x=o.images.push(f)-1;return u[d]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:mi[e.magFilter],minFilter:mi[e.minFilter],wrapS:mi[e.wrapS],wrapT:mi[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,r=this.cache,s=this.json;if(r.textures.has(e))return r.textures.get(e);s.textures||(s.textures=[]),e instanceof ss&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let a=e.userData.mimeType,o=this.processImage(e.image,e.format,e.flipY,a),l={sampler:this.processSampler(e)};a==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:o},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=o,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(u){u.writeTexture&&await u.writeTexture(e,l)});let c=s.textures.push(l)-1;return r.textures.set(e,c),c}async processMaterialAsync(e,t){let i=this.cache,r=this.json,s=t!==void 0&&t.hasAttribute("tangent"),a=e.normalMap?e.uuid+":"+s:e.uuid;if(i.materials.has(a))return i.materials.get(a);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;r.materials||(r.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(Nr(l,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let u=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),d={index:await this.processTextureAsync(u),texCoord:u.channel};this.applyTextureTransform(d,u),o.pbrMetallicRoughness.metallicRoughnessTexture=d}if(e.map){let u={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(u,e.map),o.pbrMetallicRoughness.baseColorTexture=u}if(e.emissive){let u=e.emissive;if(Math.max(u.r,u.g,u.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let f={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(f,e.emissiveMap),o.emissiveTexture=f}}if(e.normalMap){let u=e.normalScale,d=u.x<0,f=s?u.y<0:u.y>0,p=e.normalMap;if(d||f){i.normalMaps.has(e.normalMap)===!1&&i.normalMaps.set(e.normalMap,{});let x=i.normalMaps.get(e.normalMap),h=`${d}:${f}`;x[h]===void 0&&(x[h]=await this.buildNormalMapTextureAsync(e.normalMap,d,f)),p=x[h]}let m={index:await this.processTextureAsync(p),texCoord:e.normalMap.channel};Math.abs(u.x)!==1&&(m.scale=Math.abs(u.x)),this.applyTextureTransform(m,e.normalMap),o.normalTexture=m}if(e.aoMap){let u={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(u.strength=e.aoMapIntensity),this.applyTextureTransform(u,e.aoMap),o.occlusionTexture=u}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===wn&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(u){u.writeMaterialAsync&&await u.writeMaterialAsync(e,o)});let c=r.materials.push(o)-1;return i.materials.set(a,c),c}async processMeshAsync(e){let t=this.cache,i=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let _=0,b=e.material.length;_<b;_++)r.push(e.material[_].uuid);else r.push(e.material.uuid);let s=r.join(":");if(t.meshes.has(s))return t.meshes.get(s);let a=e.geometry,o;e.isLineSegments?o=mt.LINES:e.isLineLoop?o=mt.LINE_LOOP:e.isLine?o=mt.LINE_STRIP:e.isPoints?o=mt.POINTS:o=e.material.wireframe?mt.LINES:mt.TRIANGLES;let l={},c={},u=[],d=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=a.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let m=null;for(let _ in a.attributes){if(_.slice(0,5)==="morph")continue;let b=a.attributes[_];if(_=f[_]||_.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(_)&&!_.startsWith("_")&&(_="_"+_),t.attributes.has(this.getUID(b))){c[_]=t.attributes.get(this.getUID(b));continue}m=null;let v=b.array;_==="JOINTS_0"&&!(v instanceof Uint16Array)&&!(v instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=ps.Utils.toTypedBufferAttribute(b,Uint16Array)):(v instanceof Uint32Array||v instanceof Int32Array)&&!_.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${_}" converted to type FLOAT.`),m=ps.Utils.toTypedBufferAttribute(b,Float32Array));let A=this.processAccessor(m||b,a);A!==null&&(_.startsWith("_")||this.detectMeshQuantization(_,b),c[_]=A,t.attributes.set(this.getUID(b),A))}if(p!==void 0&&a.setAttribute("normal",p),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let _=[],b=[],C={};if(e.morphTargetDictionary!==void 0)for(let v in e.morphTargetDictionary)C[e.morphTargetDictionary[v]]=v;for(let v=0;v<e.morphTargetInfluences.length;++v){let A={},z=!1;for(let I in a.morphAttributes){if(I!=="position"&&I!=="normal"){z||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),z=!0);continue}let O=a.morphAttributes[I][v],X=I.toUpperCase(),L=a.attributes[I];if(t.attributes.has(this.getUID(O,!0))){A[X]=t.attributes.get(this.getUID(O,!0));continue}let T=O.clone();if(!a.morphTargetsRelative)for(let P=0,U=O.count;P<U;P++)for(let R=0;R<O.itemSize;R++)R===0&&T.setX(P,O.getX(P)-L.getX(P)),R===1&&T.setY(P,O.getY(P)-L.getY(P)),R===2&&T.setZ(P,O.getZ(P)-L.getZ(P)),R===3&&T.setW(P,O.getW(P)-L.getW(P));A[X]=this.processAccessor(T,a),t.attributes.set(this.getUID(L,!0),A[X])}d.push(A),_.push(e.morphTargetInfluences[v]),e.morphTargetDictionary!==void 0&&b.push(C[v])}l.weights=_,b.length>0&&(l.extras={},l.extras.targetNames=b)}let x=Array.isArray(e.material);if(x&&a.groups.length===0)return null;let h=!1;if(x&&a.index===null){let _=[];for(let b=0,C=a.attributes.position.count;b<C;b++)_[b]=b;a.setIndex(_),h=!0}let g=x?e.material:[e.material],y=x?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let _=0,b=y.length;_<b;_++){let C={mode:o,attributes:c};if(this.serializeUserData(a,C),d.length>0&&(C.targets=d),a.index!==null){let A=this.getUID(a.index);(y[_].start!==void 0||y[_].count!==void 0)&&(A+=":"+y[_].start+":"+y[_].count),t.attributes.has(A)?C.indices=t.attributes.get(A):(C.indices=this.processAccessor(a.index,a,y[_].start,y[_].count),t.attributes.set(A,C.indices)),C.indices===null&&delete C.indices}let v=await this.processMaterialAsync(g[y[_].materialIndex],a);v!==null&&(C.material=v),u.push(C)}h===!0&&a.setIndex(null),l.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(_){_.writeMesh&&_.writeMesh(e,l)});let S=i.meshes.push(l)-1;return t.meshes.set(s,S),S}detectMeshQuantization(e,t){if(this.extensionsUsed[Lp])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let r=e.split("_",1)[0];cv[r]&&cv[r].includes(i)&&(this.extensionsUsed[Lp]=!0,this.extensionsRequired[Lp]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,r={type:i?"orthographic":"perspective"};return i?r.orthographic={xmag:e.right,ymag:e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:r.perspective={aspectRatio:e.aspect,yfov:$s.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(r.name=e.type),t.cameras.push(r)-1}processAnimation(e,t){let i=this.json,r=this.nodeMap;i.animations||(i.animations=[]),e=ps.Utils.mergeMorphTargetTracks(e.clone(),t);let s=e.tracks,a=[],o=[];for(let c=0;c<s.length;++c){let u=s[c],d=wt.parseTrackName(u.name),f=wt.findNode(t,d.nodeName),p=uv[d.propertyName];if(d.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(d.objectIndex):f=void 0),!f||!p){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let m=1,x=u.values.length/u.times.length;p===uv.morphTargetInfluences&&(x/=f.morphTargetInfluences.length);let h;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(h="CUBICSPLINE",x/=3):u.getInterpolation()===Bs?h="STEP":h="LINEAR",o.push({input:this.processAccessor(new Jt(u.times,m)),output:this.processAccessor(new Jt(u.values,x)),interpolation:h}),a.push({sampler:o.length-1,target:{node:r.get(f),path:p}})}let l={name:e.name||"clip_"+i.animations.length,samplers:o,channels:a};return this.serializeUserData(e,l),i.animations.push(l),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,r=t.nodes[i.get(e)],s=e.skeleton;if(s===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],l=new Float32Array(s.bones.length*16),c=new bt;for(let d=0;d<s.bones.length;++d)o.push(i.get(s.bones[d])),c.copy(s.boneInverses[d]),c.multiply(e.bindMatrix).toArray(l,d*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Jt(l,16)),joints:o,skeleton:i.get(a)}),r.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,r=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let s={};if(i.trs){let o=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();Nr(o,[0,0,0,1])||(s.rotation=o),Nr(l,[0,0,0])||(s.translation=l),Nr(c,[1,1,1])||(s.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),Vw(e.matrix)===!1&&(s.matrix=e.matrix.elements);if(e.name!==""&&(s.name=String(e.name)),this.serializeUserData(e,s),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(s.mesh=o)}else e.isCamera&&(s.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(s)-1;if(r.set(e,a),e.children.length>0){let o=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||i.onlyVisible===!1){let d=await this.processNodeAsync(u);d!==null&&o.push(d)}}o.length>0&&(s.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,s)}),a}async _processNodeWithPivotAsync(e){let t=this.json,i=this.options,r=this.nodeMap,s=e.pivot,a={},o=e.quaternion.toArray(),l=[e.position.x+s.x,e.position.y+s.y,e.position.z+s.z],c=e.scale.toArray();Nr(o,[0,0,0,1])||(a.rotation=o),Nr(l,[0,0,0])||(a.translation=l),Nr(c,[1,1,1])||(a.scale=c),a.extras={pivot:s.toArray()},e.name!==""&&(a.name=String(e.name)),this.serializeUserData(e,a);let u=t.nodes.push(a)-1;r.set(e,u);let d={},f=[-s.x,-s.y,-s.z];if(Nr(f,[0,0,0])||(d.translation=f),e.isMesh||e.isLine||e.isPoints){let x=await this.processMeshAsync(e);x!==null&&(d.mesh=x)}else e.isCamera&&(d.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let m=[t.nodes.push(d)-1];if(e.children.length>0){let x=[];for(let h=0,g=e.children.length;h<g;h++){let y=e.children[h];if(y.visible||i.onlyVisible===!1){let S=await this.processNodeAsync(y);S!==null&&x.push(S)}}x.length>0&&(d.children=x)}return a.children=m,await this._invokeAllAsync(function(x){x.writeNode&&x.writeNode(e,a)}),u}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let r={};e.name!==""&&(r.name=e.name),t.scenes.push(r);let s=[];for(let a=0,o=e.children.length;a<o;a++){let l=e.children[a];if(l.visible||i.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&s.push(c)}}s.length>0&&(r.nodes=s),this.serializeUserData(e,r)}async processObjectsAsync(e){let t=new ns;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(r){r.beforeParse&&r.beforeParse(e)});let i=[];for(let r=0;r<e.length;r++)e[r]instanceof ns?await this.processSceneAsync(e[r]):i.push(e[r]);i.length>0&&await this.processObjectsAsync(i);for(let r=0;r<this.skins.length;++r)this.processSkin(this.skins[r]);if(e.length===1)for(let r=0;r<t.animations.length;++r)this.processAnimation(t.animations[r],e[0]);else for(let r=0;r<e.length;r++){let s=t.animations[r]||[];for(let a=0;a<s.length;++a)this.processAnimation(s[a],e[r])}await this._invokeAllAsync(function(r){r.afterParse&&r.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},Fp=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,r=i.json,s=i.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),s[this.name]||(r.extensions=r.extensions||{},r.extensions[this.name]={lights:[]},s[this.name]=!0);let o=r.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},Bp=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let r=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},r[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},zp=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,r=i.extensionsUsed,s={};if(s.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(a,e.clearcoatMap),s.clearcoatTexture=a}if(s.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(a,e.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(a,e.clearcoatNormalMap),s.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},kp=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let r=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Gp=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,r=i.extensionsUsed,s={};if(s.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(a,e.iridescenceMap),s.iridescenceTexture=a}if(s.iridescenceIor=e.iridescenceIOR,s.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,s.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let a={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(a,e.iridescenceThicknessMap),s.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Hp=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,r=i.extensionsUsed,s={};if(s.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(a,e.transmissionMap),s.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Vp=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,r=i.extensionsUsed,s={};if(s.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(a,e.thicknessMap),s.thicknessTexture=a}e.attenuationDistance!==1/0&&(s.attenuationDistance=e.attenuationDistance),s.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Wp=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let r=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},qp=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Fw)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,r=i.extensionsUsed,s={};if(e.specularIntensityMap){let a={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(a,e.specularIntensityMap),s.specularTexture=a}if(e.specularColorMap){let a={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(a,e.specularColorMap),s.specularColorTexture=a}s.specularFactor=e.specularIntensity,s.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Xp=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,r=i.extensionsUsed,s={};if(e.sheenRoughnessMap){let a={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(a,e.sheenRoughnessMap),s.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(a,e.sheenColorMap),s.sheenColorTexture=a}s.sheenRoughnessFactor=e.sheenRoughness,s.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},jp=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,r=i.extensionsUsed,s={};if(e.anisotropyMap){let a={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(a,e.anisotropyMap),s.anisotropyTexture=a}s.anisotropyStrength=e.anisotropy,s.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Yp=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let r=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},$p=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,r=i.extensionsUsed,s={};if(e.bumpMap){let a={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(a,e.bumpMap),s.bumpTexture=a}s.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Zp=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,r=e,s=new Float32Array(r.count*3),a=new Float32Array(r.count*4),o=new Float32Array(r.count*3),l=new bt,c=new j,u=new jn,d=new j;for(let p=0;p<r.count;p++)r.getMatrixAt(p,l),l.decompose(c,u,d),c.toArray(s,p*3),u.toArray(a,p*4),d.toArray(o,p*3);let f={TRANSLATION:i.processAccessor(new Jt(s,3)),ROTATION:i.processAccessor(new Jt(a,4)),SCALE:i.processAccessor(new Jt(o,3))};r.instanceColor&&(f._COLOR_0=i.processAccessor(r.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};ps.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),r=new n.TimeBufferType(n.times.length+1),s=new n.ValueBufferType(n.values.length+i),a=n.createInterpolant(new n.ValueBufferType(i)),o;if(n.times.length===0){r[0]=e;for(let l=0;l<i;l++)s[l]=0;o=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;r[0]=e,r.set(n.times,1),s.set(a.evaluate(e),0),s.set(n.values,i),o=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;r[r.length-1]=e,r.set(n.times,0),s.set(n.values,0),s.set(a.evaluate(e),n.values.length),o=r.length-1}else for(let l=0;l<n.times.length;l++){if(Math.abs(n.times[l]-e)<.001)return l;if(n.times[l]<e&&n.times[l+1]>e){r.set(n.times.slice(0,l+1),0),r[l+1]=e,r.set(n.times.slice(l+1),l+2),s.set(n.values.slice(0,(l+1)*i),0),s.set(a.evaluate(e),(l+1)*i),s.set(n.values.slice((l+1)*i),(l+2)*i),o=l+1;break}}return n.times=r,n.values=s,o},mergeMorphTargetTracks:function(n,e){let t=[],i={},r=n.tracks;for(let s=0;s<r.length;++s){let a=r[s],o=wt.parseTrackName(a.name),l=wt.findNode(e,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){t.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(Ua)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[o.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let d;if(i[l.uuid]===void 0){d=a.clone();let p=new d.ValueBufferType(c*d.times.length);for(let m=0;m<d.times.length;m++)p[m*c+u]=d.values[m];d.name=(o.nodeName||"")+".morphTargetInfluences",d.values=p,i[l.uuid]=d,t.push(d);continue}let f=a.createInterpolant(new a.ValueBufferType(1));d=i[l.uuid];for(let p=0;p<d.times.length;p++)d.values[p*c+u]=f.evaluate(d.times[p]);for(let p=0;p<a.times.length;p++){let m=this.insertKeyframe(d,a.times[p]);d.values[m*c+u]=a.values[p]}}return n.tracks=t,n},toTypedBufferAttribute:function(n,e){let t=new Jt(new e(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return t.array.set(n.array),t;for(let i=0,r=n.count;i<r;i++)for(let s=0;s<n.itemSize;s++)t.setComponent(i,s,n.getComponent(i,s));return t}};function Jp(n){let e=n.reduce((r,s)=>r+s.triangles.length/3,0),t=new DataView(new ArrayBuffer(84+50*e)),i=84;t.setUint32(80,e,!0);for(let{vertices:r,triangles:s}of n)for(let a=0;a<s.length;a+=3){let[o,l,c]=[s[a]*3,s[a+1]*3,s[a+2]*3],u=[0,1,2].map(m=>r[l+m]-r[o+m]),d=[0,1,2].map(m=>r[c+m]-r[o+m]),f=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],p=Math.hypot(...f)||1;for(let m of[...f.map(x=>x/p),...[o,l,c].flatMap(x=>[r[x],r[x+1],r[x+2]])])t.setFloat32(i,m,!0),i+=4;i+=2}return new Blob([t.buffer])}var Xw=({name:n,vertices:e,triangles:t,normals:i})=>{let r=new yn;r.setAttribute("position",new Ht(e,3)),r.setAttribute("normal",new Ht(i,3)),r.setIndex(new Jt(Uint32Array.from(t),1));let s=new Tn(r,new Dr({color:3583129,roughness:.58,metalness:.15,side:wn}));return s.name=n,s};async function pv(n){let e=new Xn;e.add(...n.map(Xw));let t=new Ti().setFromObject(e,!0),i=t.getCenter(new j);e.position.set(-i.x,-i.y,-t.min.z);let r=new Xn;return r.add(e),r.scale.setScalar(.001),r.rotation.x=-Math.PI/2,r.updateMatrixWorld(!0),new Blob([await new ps().parseAsync(r,{binary:!0})],{type:"model/gltf-binary"})}var jw=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Kp(n){let e=[];for(let r of n){let s=r.bloque!==void 0&&e.find(a=>a.bloque===r.bloque);s?s.l.push(r):e.push({bloque:r.bloque,name:r.nombreBloque??r.name,l:[r]})}let t=e.map(({name:r,l:s},a)=>{let o=[],l=[];for(let{vertices:c,triangles:u}of s){let d=new Map,f=[];for(let p=0;p<c.length;p+=3){let m=[c[p],c[p+1],c[p+2]].map(h=>(Math.abs(h)<5e-7?0:h).toFixed(6)),x=m.join(",");d.has(x)||(d.set(x,o.length),o.push('<vertex x="'+m[0]+'" y="'+m[1]+'" z="'+m[2]+'"/>')),f.push(d.get(x))}for(let p=0;p<u.length;p+=3){let[m,x,h]=[0,1,2].map(g=>f[u[p+g]]);m!==x&&x!==h&&m!==h&&l.push('<triangle v1="'+m+'" v2="'+x+'" v3="'+h+'"/>')}}return'<object type="model" id="'+(a+1)+'" name="'+jw(r)+'"><mesh><vertices>'+o.join("")+"</vertices><triangles>"+l.join("")+"</triangles></mesh></object>"}),i='<model unit="millimeter" xml:lang="es" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources>'+t.join("")+"</resources><build>"+t.map((r,s)=>'<item objectid="'+(s+1)+'"/>').join("")+"</build></model>";return new Blob([sf({"3D/3dmodel.model":ya(i),"[Content_Types].xml":ya('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),"_rels/.rels":ya('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')})])}async function mv(n){let e={};for(let[t,i]of Object.entries(n))e[t]=new Uint8Array(await i.arrayBuffer());return new Blob([sf(e)])}function gi(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=e,t.click(),Ps("descarga-"+e.split(".").pop().toLowerCase()),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}var nt=n=>document.getElementById(n),Qp=Yw.name+"-metrologia/",ii=(n,e=3)=>n.toLocaleString("es-ES",{maximumFractionDigits:e}),gv=n=>n.map(([e,t,i])=>"<label>"+t+'<input id="q-'+e+'" '+(i==="n"?'type="number" step="any" min="0"':'maxlength="70"')+"></label>").join("");nt("calidad").querySelector("h1").insertAdjacentHTML("afterend",'<article><h2>Inspecci\xF3n dimensional</h2><label>Cota cr\xEDtica <select id="q-feature"></select></label><canvas id="q-part" width="640" height="230" aria-label="Vista de la pieza con la cota seleccionada"></canvas><p id="q-nominal"></p><div class="pinputs">'+gv([["m","Lectura del calibre (mm)","n"],["lo","L\xEDmite inferior (mm)","n"],["hi","L\xEDmite superior (mm)","n"],["u","Incertidumbre expandida U (mm, opcional)","n"]])+'</div><p id="q-result" role="status"></p><p id="q-correction"></p><h2>Perfil de impresi\xF3n</h2><label>Recuperar perfil <select id="q-profiles"></select></label><div class="pinputs">'+gv([["printer","Impresora / identificador"],["spool","Filamento / referencia"],["conditions","Condiciones (temperatura, orientaci\xF3n, etc.)"],["note","Observaci\xF3n de esta impresi\xF3n"]])+'</div><p id="q-process"></p><button id="q-save">Guardar medici\xF3n</button> <span id="q-status" role="status"></span></article>');nt("calidad").insertAdjacentHTML("beforeend",'<article class="p2"><h2>Historial del perfil</h2><p id="q-series"></p><canvas id="q-plot" width="640" height="170" aria-label="Evoluci\xF3n de la desviaci\xF3n en mm"></canvas><div id="q-table"></div><button id="q-export">Descargar historial del perfil (JSON)</button><p><a href="./calidad.html">Gu\xEDa pr\xE1ctica de medici\xF3n y correcci\xF3n</a></p></article>');var Zn,yv=[],Il=[],hn,xv="",vv,ms=[],Or=n=>nt("q-"+n).value.trim();function Ph(){return{plate:Zn.plate,material:Zn.material,printer:Or("printer"),filament:Or("spool"),conditions:Or("conditions"),nozzle:Zn.nozzle,layer:Zn.layer,rotation:Zn.rotation}}var gs=n=>JSON.stringify([n.plate,n.material,n.printer,n.filament,n.conditions,n.nozzle,n.layer,n.rotation]);function _v(){ms=[];try{for(let n=0;n<localStorage.length;n++){let e=localStorage.key(n);if(e?.startsWith(Qp))try{let t=JSON.parse(localStorage.getItem(e));t?.profile&&t.date&&ms.push(t)}catch{}}}catch{}ms.sort((n,e)=>n.date.localeCompare(e.date))}function io(){if(!Zn||!hn)return;_v();let n=Ph(),e=gs(n),t=new Map(ms.map(h=>[gs(h.profile),h.profile])),i=nt("q-profiles");i.replaceChildren(new Option("Perfil de trabajo",""));for(let[h,g]of t)g.plate!==n.plate||g.material!==n.material||g.nozzle!==n.nozzle||g.layer!==n.layer||g.rotation!==n.rotation||i.add(new Option([g.printer,g.filament,g.conditions].filter(Boolean).join(" \xB7 "),h));i.value=t.has(e)?e:"";let r=ms.filter(h=>gs(h.profile)===e),s=r.filter(h=>h.type==="medida"&&h.template===Zn.id&&h.feature===hn.key&&h.nominal===hn.n),a=r.filter(h=>h.type==="encaje").at(-1);nt("q-series").textContent="Serie de "+hn.label+" \xB7 nominal "+ii(hn.n)+" mm \xB7 "+s.length+" mediciones."+(a?" \xDAltima holgura elegida: "+ii(a.gap)+" mm.":"");let o=nt("q-plot"),l=o.getContext("2d"),c=o.width,u=o.height;l.fillStyle="#122c32",l.fillRect(0,0,c,u);let d=s.slice(-40),f=d.reduce((h,g)=>Math.max(h,Math.abs(g.delta)),.01);l.font="15px sans-serif",l.fillStyle="#edf8f4",l.fillText("+ / \u2212 "+ii(f)+" mm",8,20),l.strokeStyle="#98b7af",l.beginPath(),l.moveTo(8,u/2),l.lineTo(c-8,u/2),l.stroke();let p=d.map((h,g)=>[20+(c-40)*g/Math.max(1,d.length-1),u/2-h.delta/f*(u/2-30)]);l.strokeStyle="#72d8c6",l.beginPath(),p.forEach(([h,g],y)=>y?l.lineTo(h,g):l.moveTo(h,g)),l.stroke(),l.fillStyle="#ffc66a";for(let[h,g]of p)l.beginPath(),l.arc(h,g,4,0,2*Math.PI),l.fill();let m=document.createElement("table");function x(h,g=!1){let y=m.insertRow();for(let S of h){let _=document.createElement(g?"th":"td");_.textContent=S,y.append(_)}}x(["Fecha","Cota / ensayo","Lectura (mm)","\u0394 (mm)","Resultado"],!0);for(let h of r.slice(-50).reverse())x([new Date(h.date).toLocaleString("es-ES"),h.label||"Ensayo de encaje",ii(h.measured??h.gap),h.type==="medida"?ii(h.delta):"\u2014",h.decision||"Holgura elegida"]);nt("q-table").replaceChildren(m),nt("q-export").disabled=!r.length}function bv(){let n=hn,e=yv[n.part],t=n.plane==="XZ"?2:1,i=t===2?1:2,r=[],s=e.vertices,a=1/0,o=-1/0,l=1/0,c=-1/0;for(let h=0;h<s.length;h+=3){let g=s[h],y=s[h+t];a=Math.min(a,g),o=Math.max(o,g),l=Math.min(l,y),c=Math.max(c,y),r.push([g,y,s[h+i]])}let u=nt("q-part"),d=u.getContext("2d"),f=Math.min((u.width-80)/Math.max(.01,o-a),(u.height-55)/Math.max(.01,c-l)),p=h=>[(h[0]-(a+o)/2)*f+u.width/2,u.height/2-(h[1]-(l+c)/2)*f];d.fillStyle="#e3efea",d.fillRect(0,0,u.width,u.height),d.fillStyle="#4fae9f";for(let h=0;h<e.triangles.length;h+=3){let g=p(r[e.triangles[h]]),y=p(r[e.triangles[h+1]]),S=p(r[e.triangles[h+2]]);d.beginPath(),d.moveTo(...g),d.lineTo(...y),d.lineTo(...S),d.closePath(),d.fill()}let m=p(n.a),x=p(n.b);d.strokeStyle="#883900",d.lineWidth=3,d.beginPath(),d.moveTo(...m),d.lineTo(...x),d.stroke();for(let h of[m,x])d.beginPath(),d.arc(...h,4,0,2*Math.PI),d.fillStyle="#883900",d.fill();nt("q-nominal").textContent=n.label+" \xB7 "+ii(n.n)+" mm nominales \xB7 vista "+n.plane}function Ih(n){if(nt("q-"+n).validity.badInput)throw Error("Revisa el n\xFAmero introducido.");return Or(n)===""?null:nt("q-"+n).valueAsNumber}function Sv(){let n=hn.n,e=Ih("m"),t=Ih("lo"),i=Ih("hi"),r=Ih("u");return{nominal:n,measured:e,low:t,high:i,U:r,...Rc(n,e,t,i,r)}}function Mv(){if(hn){nt("q-save").disabled=!0,nt("q-correction").textContent="";try{let n=Sv();nt("q-result").textContent=n.decision+" \xB7 \u0394 "+ii(n.delta)+" mm \xB7 |\u0394| "+ii(n.absolute)+" mm \xB7 desviaci\xF3n relativa "+ii(n.relative)+" %.";let e="";!n.decision.toLowerCase().includes("dentro")&&!n.decision.startsWith("Indeterminado")&&n.absolute>1e-9&&(!n.U||n.absolute>n.U)&&(["agujero","exterior"].includes(hn.kind)?e="Ensayo de correcci\xF3n XY en Bambu Studio: variar la compensaci\xF3n de "+(hn.kind==="agujero"?"agujeros":"contorno exterior")+" en "+ii(-n.delta/2)+" mm por lado. Verifica con otra impresi\xF3n y mide tambi\xE9n la pieza de acoplamiento.":hn.kind==="longitud"?e="Si varias longitudes del mismo eje confirman un sesgo proporcional, prueba un factor de escala de "+ii(100*n.nominal/n.measured)+" % respecto al tama\xF1o actual. Una lectura aislada no identifica contracci\xF3n.":e="Repite la medida y comprueba orientaci\xF3n y altura de capa antes de cambiar el proceso."),nt("q-correction").textContent=e,nt("q-save").disabled=!1}catch(n){nt("q-result").textContent=n.message}}}function Av(n,e){if(!Zn||!Or("printer")||!Or("spool"))throw Error("Identifica la impresora y el filamento antes de guardar.");let t={type:n,date:new Date().toISOString(),profile:Ph(),template:Zn.id,parameters:{...Zn.values},placements:Zn.placements,rotation:Zn.rotation,note:Or("note"),...e};try{localStorage.setItem(Qp+crypto.randomUUID(),JSON.stringify(t))}catch{throw Error("El navegador no ha podido guardar el registro. Comprueba el espacio disponible.")}Zn.qualityProfile=t.profile,vv?.(),io()}function Ev(n){Av("encaje",{gap:n})}nt("q-save").onclick=()=>{try{Av("medida",{feature:hn.key,label:hn.label,...Sv()}),nt("q-status").textContent="Medici\xF3n guardada.",nt("q-save").disabled=!0}catch(n){nt("q-status").textContent=n.message}};nt("q-export").onclick=()=>gi(new Blob([JSON.stringify(ms.filter(n=>gs(n.profile)===gs(Ph())),null,2)],{type:"application/json"}),"historial-calidad.json");var $w=nt("calidad");$w.addEventListener("input",n=>{if(hn){if(nt("q-status").textContent="",n.target.id==="q-feature"){hn=Il[+nt("q-feature").value];for(let e of["m","lo","hi","u"])nt("q-"+e).value="";bv(),io()}if(n.target.id==="q-profiles"&&Or("profiles")){let e=ms.find(t=>gs(t.profile)===Or("profiles"))?.profile;e&&(nt("q-printer").value=e.printer,nt("q-spool").value=e.filament,nt("q-conditions").value=e.conditions,io())}["q-printer","q-spool","q-conditions"].includes(n.target.id)&&io(),Mv()}});window.addEventListener("storage",n=>{n.key?.startsWith(Qp)&&io()});function Tv(){hn=null,Zn=null,nt("q-save").disabled=nt("applyGap").disabled=nt("q-export").disabled=!0;for(let n of["q-nominal","q-result","q-correction","q-table","q-series","q-status"])nt(n).replaceChildren();for(let n of["q-plot","q-part"]){let e=nt(n);e.getContext("2d").clearRect(0,0,e.width,e.height)}}function wv(n,e,t){let i=JSON.stringify([n.id,n.values,n.plate,n.material,n.layer,n.nozzle,n.rotation]),r=xv;xv=i,Zn=n,yv=e,vv=t;let s=hn?.key||nt("q-feature").selectedOptions[0]?.dataset.key;Il=Gg(n,e);let a=nt("q-feature");a.replaceChildren(),Il.forEach((c,u)=>{let d=new Option(c.label,u);d.dataset.key=c.key,a.add(d)});let o=Il.findIndex(c=>c.key===s);if(a.value=String(Math.max(0,o)),hn=Il[+a.value],i!==r){for(let u of["m","lo","hi","u","note"])nt("q-"+u).value="";nt("q-status").textContent="";let c=n.qualityProfile||{};nt("q-printer").value=c.plate===n.plate?c.printer:n.plate,nt("q-spool").value=c.material===n.material?c.filament:n.material,nt("q-conditions").value=c.conditions||""}nt("q-process").textContent="Boquilla "+ii(n.nozzle)+" mm \xB7 capa "+ii(n.layer)+" mm \xB7 giro Z "+ii(n.rotation)+"\xB0.";let l=n.tolerance.toFixed(2);[...nt("gap").options].some(c=>c.value===l)&&(nt("gap").value=l),nt("applyGap").disabled=!1,bv(),Mv(),io()}var Cv=()=>hn;function Rv(n){_v();let e=gs(Ph());return ms.filter(t=>t.type==="medida"&&t.template===n.id&&gs(t.profile)===e&&Object.entries(n.values).every(([i,r])=>t.parameters?.[i]===r)&&JSON.stringify(t.placements)===JSON.stringify(n.placements))}var wi=n=>document.getElementById(n),Iv=n=>(document.body.dataset.oculta||"").split(" ").includes(n);function tm(n,e){let{pages:t,start:i,line:r,heading:s}=Cc(em.name+"  /  Ficha t\xE9cnica",o=>em.author+"   |   v"+em.version+"   |   "+o);i(),r(e.name,5.4),r(new Date().toLocaleDateString("es-ES")+" \xB7 "+n.material+" \xB7 "+n.plate),s("Dise\xF1o y fabricaci\xF3n"),r(e.goal);for(let o of e.params.filter(l=>n.id!=="libre"||nr(n.values,l.id)))r(o.label+" = "+n.values[o.id]+(typeof o.value=="number"&&o.step!==1?" mm":""));for(let o of n.placements||[])r(o.component.name+" \xB7 "+[o.component.w,o.component.d,o.component.h].join(" \xD7 ")+" mm \xB7 posici\xF3n XY "+o.x+", "+o.y+" mm \xB7 giro "+o.turn+"\xB0");r("Placa "+n.bed.join(" \xD7 ")+" mm \xB7 giro "+n.rotation+"\xB0 \xB7 boquilla "+n.nozzle+" mm \xB7 capa "+n.layer+" mm \xB7 holgura global "+n.tolerance+" mm."),Iv("tamano")?r("Envolvente: dato de la tarea."):r(wi("dims").textContent),r(wi("fit").textContent),r(wi("phase5notes").textContent),s("Estimaci\xF3n de laminado"),r(Iv("masa")?"Dato de la tarea: calc\xFAlalo t\xFA.":wi("usage").textContent);for(let o of wi("paraImprimir").querySelectorAll(".postura"))r([...o.querySelectorAll("h4,.titular>span:last-child,.detalle")].map(l=>l.textContent).join(". ").replaceAll("..","."));r("Relleno "+wi("fill").value+" % \xB7 per\xEDmetros "+wi("loops").value+" \xB7 densidad "+wi("density").value+" g/cm\xB3 \xB7 caudal "+wi("flow").value+" mm\xB3/s. Confirmar en Bambu Studio.");for(let o of wi("warnings").children)r(o.textContent.replace(/Glosario$/,""));s("Modelo de flexi\xF3n"),r("Viga rectangular idealizada. Identifica y justifica la secci\xF3n antes de aplicar el resultado a la pieza."),r(wi("verdict").textContent),r(wi("steps").textContent),s("Control dimensional");let a=Rv(n);a.length||r("Sin mediciones guardadas para este dise\xF1o y perfil de impresi\xF3n.");for(let o of a)r(o.date.slice(0,10)+" \xB7 "+o.label+" \xB7 nominal "+o.nominal+" mm \xB7 lectura "+o.measured+" mm \xB7 desviaci\xF3n "+Number(o.delta.toFixed(4))+" mm."),r("Error relativo "+Number(o.relative.toFixed(3))+" %."),r("L\xEDmites "+(o.low??"sin definir")+" / "+(o.high??"sin definir")+" mm \xB7 U "+(o.U??"sin indicar")+" mm \xB7 "+o.decision),r([o.profile.printer,o.profile.filament,o.profile.conditions,o.note].filter(Boolean).join(" \xB7 "));return t}var nm=(n,e)=>Do([...n,...e]);var Un=n=>document.getElementById(n),rm=Un("plano");rm.innerHTML='<h1>Plano de fabricaci\xF3n</h1><article><div class="pinputs" id="sheetFields"></div><div class="actions"><label><input type="checkbox" id="sheetSide"> Perfil derecho</label><label><input type="checkbox" id="sheetHidden" checked> Aristas ocultas</label><button id="planPDF">Descargar PDF</button><button id="planDXF">Descargar DXF</button></div><p id="paperStatus" role="status"></p><div id="paper"></div><p><a href="./dibujo.html">C\xF3mo leer, imprimir y comprobar el plano</a></p></article>';var im=new Date,Zw=[im.getFullYear(),String(im.getMonth()+1).padStart(2,"0"),String(im.getDate()).padStart(2,"0")].join("-"),sm=[["part","Pieza",[]],["format","Hoja",["A4","A3"]],["orient","Orientaci\xF3n",["Horizontal","Vertical"]],["scale","Escala",["auto","10","5","2","1","0.5","0.2","0.1","0.05"]],["author","Autor del plano",""],["group","Grupo",""],["material","Material del plano",""],["date","Fecha",Zw],["revision","Revisi\xF3n","01"],["tolerance","Tol. generales \xB7 referencia y clase",""]],Pv=(n,e,t)=>n.add(new Option(t,e));for(let[n,e,t]of sm){let i=document.createElement("label");i.textContent=e+" ";let r=Array.isArray(t),s=document.createElement(r?"select":"input");if(s.id="sheet-"+n,r)for(let a of t)Pv(s,a,n==="scale"?a==="auto"?"Autom\xE1tica":Tc(+a):a);else s.type=n==="date"?"date":"text",s.value=t,s.maxLength={author:24,group:10,tolerance:28,revision:8,material:18}[n]||24;i.append(s),Un("sheetFields").append(i)}var ro=null,Js,Pl=-1,Dv,Lv,Dh=-1,am=new Map,xs=n=>Un("sheet-"+n),Nh=()=>Number(xs("part").value);function Oh(){return{...Object.fromEntries(sm.slice(1).map(([n])=>[n,xs(n).value])),side:Un("sheetSide").checked,hidden:Un("sheetHidden").checked,index:Nh()}}function Lh(n){ro=null,Un("paper").replaceChildren(),Un("planPDF").disabled=Un("planDXF").disabled=!0,Un("paperStatus").textContent=n}function om(){am.clear(),Dh=-1,Pl=-1,Lh("Esperando al s\xF3lido CAD\u2026")}function Dl(){if(rm.hidden||Pl<0)return;let n=Nh(),e=am.get(n);if(!e){Dh!==n&&(Dh=n,Lh("Calculando las vistas a partir del s\xF3lido\u2026"),Dv(n));return}try{ro=wc(e,Js,Oh()),Un("paper").innerHTML=kg(ro),Un("planPDF").disabled=Un("planDXF").disabled=!1,Un("paperStatus").textContent=e.name+" \xB7 "+Tc(ro.s)+" en papel \xB7 DXF en mm a tama\xF1o real"}catch(t){Lh(t.message)}}function Nv(n,e,t,i,r){Js=n,Pl=e,Dv=i,Lv=r;let s=n.drawing||{};xs("part").replaceChildren(),t.forEach((a,o)=>Pv(xs("part"),String(o),a)),xs("part").value=String(t[s.index]?s.index:0);for(let[a,,o]of sm.slice(1)){let l=typeof s[a]=="string"?s[a]:a==="material"?n.material:Array.isArray(o)?o[0]:o;xs(a).value=Array.isArray(o)&&!o.includes(l)?o[0]:l.slice(0,xs(a).maxLength>0?xs(a).maxLength:64)}Un("sheetSide").checked=s.side===!0,Un("sheetHidden").checked=s.hidden!==!1,Dl()}function Ov(n){if(n.rev===Pl){if(n.error){Nh()===n.index&&(Dh=-1,Lh(n.error));return}am.set(n.index,n.result),Dl()}}rm.addEventListener("input",()=>{Pl<0||(Js.drawing=Oh(),Lv(),Dl())});for(let[n,e,t]of[["planPDF",qd,"pdf"],["planDXF",Wd,"dxf"]])Un(n).onclick=()=>{ro&&gi(e(ro),Js.id+"-pieza-"+(Nh()+1)+"."+t)};om();function lm(n){let e={};return n.forEach((t,i)=>{let r=wc(t,Js,{...Oh(),index:i}),s=Js.id+"-pieza-"+(i+1);e[s+".pdf"]=qd(r),e[s+".dxf"]=Wd(r)}),e}var cm=n=>n.map((e,t)=>wc(e,Js,{...Oh(),index:t,scale:"auto"}));function pt(n,e,t,i){return{q:n,options:e,answer:t,why:i}}var Ll={casquillo:[pt("Un casquillo tiene \xD8 exterior 22 e interior 6 mm. \xBFCu\xE1nto mide su pared radial?",["16 mm","8 mm","14 mm"],1,"La diferencia entre di\xE1metros incluye dos paredes. (22 \u2212 6) / 2 = 8 mm."),pt("\xBFC\xF3mo medir\xEDas la longitud axial?",["Entre las caras de los extremos","Entre dos puntos del agujero","Desde el eje al borde"],0,"Las caras de los extremos delimitan la longitud en la direcci\xF3n del eje.")],arandela:[pt("Si el \xD8 exterior permanece fijo y agrandas el agujero, \xBFqu\xE9 ocurre con el \xE1rea plana de apoyo?",["Aumenta","Permanece constante","Disminuye"],2,"El \xE1rea anular vale \u03C0(D\xB2 \u2212 d\xB2)/4. Al aumentar d, queda menos superficie."),pt("\xBFQu\xE9 tres cotas definen una arandela plana conc\xE9ntrica sin otros detalles?",["Di\xE1metro, paso y m\xF3dulo","Di\xE1metro exterior, interior y espesor","Dos radios exteriores y per\xEDmetro"],1,"Los dos di\xE1metros definen la corona y el espesor su extensi\xF3n axial.")],hex:[pt("\xBFD\xF3nde se mide la abertura nominal para una llave fija?",["Entre caras planas opuestas","Entre v\xE9rtices opuestos","Entre el taladro y un v\xE9rtice"],0,"Las mordazas de la llave apoyan sobre dos caras paralelas."),pt("Para un hex\xE1gono regular de 12 mm entre caras, \xBFc\xF3mo es la distancia entre v\xE9rtices opuestos?",["Menor de 12 mm","Igual a 12 mm","Mayor de 12 mm"],2,"La distancia entre v\xE9rtices es 12 / cos(30\xB0), aproximadamente 13,86 mm.")],placa:[pt("Tres centros alineados con paso 15 mm: \xBFqu\xE9 distancia hay del primero al \xFAltimo?",["45 mm","30 mm","15 mm"],1,"Entre tres centros hay dos intervalos. 2 \xD7 15 = 30 mm."),pt("Un avellanado de 90\xB0 pasa de \xD84 a \xD88. \xBFCu\xE1l es su profundidad c\xF3nica?",["2 mm","4 mm","8 mm"],0,"El semi\xE1ngulo es 45\xB0. La profundidad coincide con el incremento de radio: (8 \u2212 4)/2 = 2 mm.")],llavero:[pt("\xBFC\xF3mo queda la inscripci\xF3n al elegir grabado?",["A trav\xE9s de todo el espesor en cualquier caso","Por encima de la cara","Por debajo de la cara original"],2,"La operaci\xF3n de corte crea un rebaje de la profundidad especificada."),pt("Con capas uniformes de 0,20 mm, \xBFa cu\xE1ntas capas corresponde un relieve de 0,60 mm?",["2","3","6"],1,"0,60 / 0,20 = 3. Revisa en el laminador que se hayan generado las trayectorias de las letras.")],viga:[pt("En un voladizo con carga puntual en el extremo, \xBFd\xF3nde es mayor el momento flector?",["En el empotramiento","En la punta libre","En el centro geom\xE9trico"],0,"El brazo de palanca de la fuerza es m\xE1ximo en el empotramiento."),pt("Se duplica el canto de una secci\xF3n rectangular maciza manteniendo su ancho. \xBFPor cu\xE1nto se multiplica la inercia a flexi\xF3n respecto al eje paralelo al ancho?",["2","4","8"],2,"I = b\xB7h\xB3/12. Al duplicar h, el factor es 2\xB3 = 8.")],puente:[pt("\xBFQu\xE9 cota representa la luz de un puente en la probeta?",["La altura del pilar","La distancia libre entre los apoyos","La longitud exterior del conjunto"],1,"La luz es el tramo que el filamento debe salvar entre apoyos."),pt("\xBFC\xF3mo comparar\xEDas dos luces libres?",["Cambiando solo la luz y conservando el perfil de impresi\xF3n","Cambiando tambi\xE9n filamento y temperatura","Imprimiendo cada una con una orientaci\xF3n desconocida"],0,"Mantener el resto de condiciones ayuda a atribuir la diferencia de flecha o acabado a la luz.")],calibre:[pt("Con pasador \xD85,00 y agujero \xD85,30, \xBFcu\xE1l es la holgura radial nominal?",["0,30 mm","0,60 mm","0,15 mm"],2,"La holgura diametral es 0,30 mm. Centrado el pasador, el juego por lado es 0,15 mm."),pt("\xBFC\xF3mo obtienes la holgura diametral real?",["Restando dos di\xE1metros nominales","Restando el \xD8 medido del pasador al \xD8 medido del agujero","Sumando las resoluciones de los instrumentos"],1,"Se comparan las dos superficies de acoplamiento fabricadas y se registran las condiciones de medida.")],escuadra:[pt("\xBFQu\xE9 ajuste permite el coliso durante el montaje?",["Desplazar el tornillo a lo largo de la ranura","Modificar su paso de rosca","Modificar su di\xE1metro"],0,"La ranura alargada admite varias posiciones del eje del tornillo antes del apriete."),pt("Al comparar dos soportes, \xBFqu\xE9 condici\xF3n debes igualar para estudiar el efecto del nervio en la flecha?",["Solo el color","Solo el nombre de la pieza","Carga, brazo, fijaci\xF3n y condiciones de impresi\xF3n"],2,"La rigidez aparente depende tambi\xE9n del empotramiento, material, orientaci\xF3n y distancia a la carga.")],abrazadera:[pt("Para un tubo \xD818 y 0,25 mm de juego radial, \xBFqu\xE9 di\xE1metro interior nominal corresponde?",["18,25 mm","18,50 mm","17,50 mm"],1,"El juego radial se suma en ambos lados: 18 + 2 \xD7 0,25 = 18,50 mm."),pt("\xBFQu\xE9 comprobar\xEDas tras varios montajes?",["Fuerza de retenci\xF3n y deformaci\xF3n residual","Solo el tiempo estimado","Solo el volumen CAD"],0,"Los ciclos pueden deformar la zona flexible y variar la fuerza necesaria para sujetar el tubo.")],organizador:[pt("\xBFCu\xE1ntos compartimentos se obtienen con tres columnas y dos filas completas?",["5","8","6"],2,"Cada una de las dos filas contiene tres compartimentos."),pt("Para repartir 60 mm interiores en tres huecos iguales con dos divisores de 3 mm, \xBFcu\xE1nto mide cada hueco?",["20 mm","18 mm","19 mm"],1,"Se descuentan los divisores y se reparte el resto: (60 \u2212 2 \xD7 3)/3 = 18 mm.")],corredera:[pt("La tapa entra pero se bloquea a medio recorrido. \xBFQu\xE9 medir\xEDas primero?",["Ancho libre de las gu\xEDas en varias posiciones y ancho de la tapa","Solo el alto de la caja","Solo el espesor del fondo"],0,"Una gu\xEDa puede estrecharse o deformarse en un punto concreto del recorrido."),pt("Una tapa de 30 mm se centra entre caras separadas 30,60 mm. \xBFQu\xE9 juego queda a cada lado?",["0,60 mm","1,20 mm","0,30 mm"],2,"Hay 0,60 mm en total y el centrado lo reparte entre ambos lados.")],caja:[pt("Para alojar un inserto t\xE9rmico M3, \xBFde d\xF3nde obtienes el di\xE1metro piloto?",["Siempre 3 mm","De la ficha del inserto concreto, seguido de una probeta","Siempre del di\xE1metro de la cabeza del tornillo"],1,"M3 identifica la rosca interior. El cuerpo exterior del inserto y el material condicionan el alojamiento."),pt("\xBFQu\xE9 medida permite situar los postes de una PCB?",["Distancia entre centros de sus agujeros y posici\xF3n respecto a una referencia","Solo el largo total de la placa","Solo el di\xE1metro de la broca"],0,"El patr\xF3n de centros define d\xF3nde coinciden los postes con la placa real.")],carcasa:[pt("La placa cabe, pero su cable no se puede enchufar. \xBFQu\xE9 falt\xF3 comprobar?",["El color del conector","El cociente largo/ancho","El volumen del enchufe y su trayectoria de inserci\xF3n"],2,"La ventana y la zona libre deben admitir el sobremolde, su recorrido y el cable."),pt("\xBFQu\xE9 dato usar\xEDas para ajustar la altura interior?",["Solo el espesor del circuito impreso","Altura del apoyo, componente m\xE1s alto y holgura superior","Solo el largo del cable"],1,"Se suman las alturas desde el fondo hasta el elemento m\xE1s alto y se reserva el espacio libre.")],bisagra:[pt("En una bisagra impresa en su posici\xF3n final, \xBFpor qu\xE9 se deja espacio entre eje y casquillo?",["Para separar las superficies que deben girar","Para que el eje sea m\xE1s largo","Para aumentar la superficie de fusi\xF3n entre ambos"],0,"La separaci\xF3n debe sobrevivir al laminado y a la impresi\xF3n para que las dos partes puedan moverse."),pt("\xBFQu\xE9 comprobar\xEDas en la previsualizaci\xF3n por capas?",["Solo cu\xE1ntos colores tiene","Solo la orientaci\xF3n del texto","Que el eje no quede unido accidentalmente al casquillo"],2,"Una trayectoria o soporte que ocupe el juego previsto puede bloquear el giro.")],engranaje:[pt("Un engranaje recto est\xE1ndar tiene m\xF3dulo 1,5 mm y 20 dientes. \xBFCu\xE1l es su di\xE1metro primitivo?",["20 mm","30 mm","33 mm"],1,"El di\xE1metro primitivo es m\xB7z = 1,5 \xD7 20 = 30 mm."),pt("\xBFQu\xE9 pareja de par\xE1metros debe coincidir en dos ruedas rectas evolventes est\xE1ndar para el engrane previsto?",["M\xF3dulo y \xE1ngulo de presi\xF3n","Solo di\xE1metro de eje y color","Solo n\xFAmero de dientes"],0,"El dentado debe ser compatible y la distancia entre centros debe corresponder a la pareja.")],termica:[pt("\xBFQu\xE9 comparaci\xF3n permite estudiar el efecto de separar el DHT22 del ESP32?",["Cambiar tambi\xE9n la carga del ESP32","Medir una sola vez sin referencia","Usar la misma carga y comparar las lecturas con una referencia ambiental"],2,"Las lecturas simult\xE1neas con una referencia y condiciones repetidas ayudan a distinguir el sesgo t\xE9rmico del cambio ambiental."),pt("Para un DHT22 en m\xF3dulo, \xBFqu\xE9 medir\xEDas antes de imprimir la cuna?",["\xDAnicamente la carcasa blanca","La envolvente de la PCB completa, sensor y terminales","\xDAnicamente el grosor de la tapa"],1,"La placa auxiliar y sus conectores pueden sobresalir del cuerpo del sensor.")],garita:[pt("\xBFC\xF3mo estudiar\xEDas el efecto de la separaci\xF3n de platos sobre la temperatura?",["Cambiando solo esa separaci\xF3n y registrando referencia y exposici\xF3n","Cambiando sensor, color y lugar a la vez","Comparando solo el peso de los platos"],0,"La exposici\xF3n, la ventilaci\xF3n y el color tambi\xE9n afectan al balance t\xE9rmico."),pt("\xBFQu\xE9 permiten los huecos laterales en la garita?",["Sellar el sensor","Fijar la temperatura a 20 \xB0C","Que circule aire alrededor del sensor"],2,"Los aleros aportan sombra y los huecos permiten que el sensor intercambie calor con el aire.")],carril:[pt("\xBFQu\xE9 dimensiones del carril afectan directamente al agarre del clip?",["La longitud total y su color","El ancho entre alas y el espesor de su borde","Solo la distancia entre taladros del carril"],1,"Los dientes se colocan respecto a los bordes de las alas y necesitan espacio para enganchar."),pt("\xBFQu\xE9 dos pruebas distinguir\xEDas en el banco?",["Extracci\xF3n perpendicular y deslizamiento longitudinal","Dos fotograf\xEDas desde el mismo lado","Dos medidas del largo de la impresora"],0,"Un clip puede retenerse al tirar hacia fuera y al mismo tiempo deslizarse a lo largo del carril.")]};var Uv={format:"cotas3d-reto-1",title:"Aloja un Arduino Nano",task:"Prepara una carcasa para la ficha del Arduino Nano. Utiliza el cierre por labio y ajusta la pared y el juego lateral. Justifica c\xF3mo sujetar\xEDas la placa y c\xF3mo comprobar\xEDas el acceso al USB.",template:"carcasa",component:"nano",rules:[{metric:"wall",op:">=",target:1.6,variation:.2},{metric:"gap",op:"=",target:.5,variation:0},{metric:"mass",op:"<",target:20,variation:0}]};function dr(n){let e=2166136261;for(let t of String(n).normalize("NFC").trim())e=Math.imul(e^t.codePointAt(0),16777619);return e>>>0}function Uh(n){let e=gn.find(t=>t.id===n);return Object.fromEntries([...(e?.params||[]).filter(t=>typeof t.value=="number").map(t=>[t.id,t.label]),["mass","Masa estimada (g)"],...n==="viga"?[["safety","Coeficiente de seguridad en flexi\xF3n"]]:[]])}function so(n){let e=gn.find(t=>t.id===n?.template);if(n?.format!=="cotas3d-reto-1"||!e||typeof n.title!="string"||!n.title.trim()||n.title.length>100||typeof n.task!="string"||!n.task.trim()||n.task.length>1500)throw Error("Revisa el formato del reto, la plantilla, el t\xEDtulo y el enunciado.");if(n.component&&!(e.id==="carcasa"&&n.component==="nano"))throw Error("Componente de reto desconocido.");if(!Array.isArray(n.rules)||!n.rules.length||n.rules.length>12)throw Error("Define de uno a doce criterios.");for(let t of n.rules)if(!t||!Object.hasOwn(Uh(e.id),t.metric)||![">=","<=",">","<","="].includes(t.op)||![t.target,t.variation].every(i=>Number.isFinite(i)&&Math.abs(i)<=1e6)||t.variation<0)throw Error("Criterio num\xE9rico no v\xE1lido.");return n}function Fv(n,e){return n.rules.map((t,i)=>({...t,value:t.target+(dr(e+"|"+n.title+"|"+i)%3-1)*t.variation}))}function Bv(n,e,t){if(!Number.isFinite(n))return!1;let i=n-t,r=1e-8;return{"=":Math.abs(i)<=r,">=":i>=-r,"<=":i<=r,">":i>r,"<":i<-r}[e]===!0}var an=(n,e=3)=>Number(n.toFixed(e)).toLocaleString("es-ES",{maximumFractionDigits:e,useGrouping:!1}),Ur=(n,e,t,i,r)=>({label:n,value:e,tol:t,why:i,unit:r}),ao=(n,e,t,i)=>({label:n,options:e,correct:t,why:i});function zv(n,{s:e,a:t,f:i,t:r,code:s}){let a=dr(s+"|"+e.id);if(n==="quiz"&&!Ll[e.id])return{need:"placa",message:"La pieza nueva no tiene autoevaluaci\xF3n. Practica con la placa perforada."};if(n==="quiz")return{prompt:"Autoevaluaci\xF3n de "+r.name+".",items:Ll[e.id].map(u=>ao(u.q,u.options,[u.answer],u.why))};if(n==="plano"){if(e.id!=="placa")return{need:"placa",message:"Este ejercicio utiliza la placa perforada. Abre la probeta para estudiar sus caras y el asiento del agujero."};let u=e.values,d=u.sink>u.bore;return{prompt:"Inspecciona la pieza en 3D. Para este ejercicio representa la matriz mirando perpendicularmente a la cara perforada y muestra el interior del taladro sin l\xEDneas ocultas. Datos: "+u.cols+" columnas, paso "+an(u.pitch)+" mm, di\xE1metros "+an(u.bore)+" y "+an(u.sink)+" mm, asiento a 90\xB0 y medio paso hasta cada borde.",items:[ao("\xBFQu\xE9 dos representaciones cumplen ambas condiciones?",["Planta y corte axial por una fila","Solo isom\xE9trica","Dos perfiles exteriores"],[0],"La planta sit\xFAa los centros. Un corte por sus ejes muestra el perfil interior."),ao("\xBFQu\xE9 grupo de cotas define la repetici\xF3n de agujeros?",["Escala del papel y material","N\xFAmero de filas y columnas, pasos y posici\xF3n del primer centro","Solo di\xE1metro exterior del asiento"],[1],"Un di\xE1metro fija el tama\xF1o. Los pasos y la referencia a los bordes sit\xFAan los centros."),Ur("Largo X de la placa",u.cols*u.pitch,.01,u.cols+" columnas \xD7 "+an(u.pitch)+" mm de paso, con medio paso en cada borde.","mm"),Ur(d?"Profundidad del avellanado a 90\xB0":"Profundidad de avellanado",(u.sink-u.bore)/2,.01,"A 90\xB0, profundidad = (\xD8 superior \u2212 \xD8 pasante)/2 = ("+an(u.sink)+" \u2212 "+an(u.bore)+")/2.","mm")]}}if(n==="calidad"){if(!i)return{message:"Espera a que est\xE9 lista la cota de inspecci\xF3n."};let u=Number(i.n.toFixed(3)),d=[-.12,-.08,-.04,.04,.08,.12][a%6],f=Number((u+d).toFixed(3));if(f<=0)return{message:"Elige una cota mayor en Ingenier\xEDa \u2192 Calidad."};let p=Math.max(0,u-.08),m=u+.08,x=Rc(u,f,p,m,null);return{prompt:"Cota \xAB"+i.label+"\xBB. Nominal "+an(u)+" mm. Lectura simulada "+an(f)+" mm. Intervalo del ejercicio ["+an(p)+", "+an(m)+"] mm, l\xEDmites incluidos. Decide por lectura directa.",items:[Ur("Desviaci\xF3n con signo",x.delta,.001,"\u0394 = lectura \u2212 nominal.","mm"),Ur("Error relativo con signo",x.relative,.01,"100 \xD7 \u0394 / nominal.","%"),ao("Decisi\xF3n",["Dentro de l\xEDmites","Fuera de l\xEDmites"],[x.decision.startsWith("Dentro")?0:1],"Compara la lectura con ambos extremos. La aceptaci\xF3n con incertidumbre requiere otra regla."),ao("\xBFC\xF3mo decidir una compensaci\xF3n con esta primera lectura?",["Aplicar el error a todas las cotas como escala","Repetir la medida y contrastar el sesgo en otra pieza del mismo perfil","Cambiar el di\xE1metro de boquilla en el plano"],[1],"Comprueba repetibilidad, eje y tipo de cota antes de ensayar una compensaci\xF3n. Val\xEDdala con una segunda impresi\xF3n.")]}}if(!t)return{message:"Esperando una geometr\xEDa y ajustes de c\xE1lculo v\xE1lidos. Revisa los valores en Ingenier\xEDa \u2192 C\xE1lculos."};if(n==="ra")return{prompt:"Observa el dise\xF1o a escala 1:1. Estima la altura vertical total desde la placa hasta el punto m\xE1s alto. Puedes usar el visor 3D si tu dispositivo carece de RA.",items:[Ur("Altura estimada",t.size[2],Math.max(1,t.size[2]*.1),"Se compara con la extensi\xF3n Z del modelo colocado en la placa.","mm")],estimate:!0};if(n==="fabricaci\xF3n"){let u=["X","Y","Z"],d=u.map(p=>t.risk[p]),f=Math.min(...d);return{prompt:"Inspecciona las tres orientaciones: c\xE1mbialas en Dise\xF1o, \xABPara imprimir\xBB, y recorre las capas en Fabricaci\xF3n. Predice cu\xE1l minimiza la suma de proyecciones de caras descendentes en riesgo. Se admite empate. Explica d\xF3nde pondr\xEDas soporte y qu\xE9 revisar\xEDas en Bambu Studio.",justify:!0,items:[ao("Eje vertical que elegir\xEDas",u,u.map((p,m)=>m).filter(p=>d[p]<=f+.01),"\xC1reas proyectadas: "+u.map((p,m)=>p+" = "+an(d[m],2)+" mm\xB2").join(" \xB7 ")+". Se aceptan diferencias de hasta 0,01 mm\xB2. El laminador determina el soporte real.")]}}let o=t.beam;if(!o)return{message:"Revisa el caso de carga en Ingenier\xEDa \u2192 C\xE1lculos y vuelve a comprobar."};let l=o.mode==="cant",c=l?"F\xB7a":"F\xB7a\xB7(L\u2212a)/L";return{prompt:"Modelo de viga rectangular "+(l?"en voladizo":"biapoyada")+". L = "+o.L+" mm, a = "+o.a+" mm, F = "+o.F+" N, secci\xF3n b \xD7 h = "+o.b+" \xD7 "+o.h+" mm. Material "+o.material+" ("+o.axis+"), E = "+o.E+" MPa, R = "+o.R+" MPa. "+(o.infill===100?"Secci\xF3n maciza.":"Solo trabajan las pieles: espesor lateral "+an(o.t)+" mm y por cara superior/inferior "+an(o.skin)+" mm.")+" Usa las dimensiones y carga indicadas, tambi\xE9n cuando el dise\xF1o abierto sea otro tipo de pieza.",items:[Ur("Momento m\xE1ximo",o.M,.05,"M = "+c+".","N\xB7mm"),Ur("Tensi\xF3n m\xE1xima",o.stress,.01,"I = (bh\xB3 \u2212 b interior\xB7h interior\xB3)/12 para pieles, o bh\xB3/12 maciza. I = "+an(o.I)+" mm\u2074. \u03C3 = Mh/(2I).","MPa"),Ur("Flecha bajo la carga",o.deflection,.001,l?"\u03B4 = Fa\xB3/(3EI).":"\u03B4 = Fa\xB2(L\u2212a)\xB2/(3EIL).","mm"),Ur("Coeficiente de seguridad",o.n,.01,"n = R/\u03C3. El resultado depende del modelo y la direcci\xF3n de impresi\xF3n.","")]}}function Nl(n,e,t=0){let i=[],r=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0],a=t*Math.PI/180,o=Math.cos(a),l=Math.sin(a);for(let d of n){let f=[];for(let p=0;p<d.vertices.length;p+=3){let[m,x,h]=d.vertices.slice(p,p+3),g=e==="X"?[-h,x,m]:e==="Y"?[m,-h,x]:[m,x,h],y=[g[0]*o-g[1]*l,g[0]*l+g[1]*o,g[2]];f.push(y),y.forEach((S,_)=>{r[_]=Math.min(r[_],S),s[_]=Math.max(s[_],S)})}for(let p=0;p<d.triangles.length;p+=3){let m=d.triangles.slice(p,p+3).map(C=>f[C]),[x,h,g]=m,y=h.map((C,v)=>C-x[v]),S=g.map((C,v)=>C-x[v]),_=[y[1]*S[2]-y[2]*S[1],y[2]*S[0]-y[0]*S[2],y[0]*S[1]-y[1]*S[0]],b=Math.hypot(..._);b>1e-10&&i.push({p:m,area:b/2,nz:_[2]/b,mid:(x[2]+h[2]+g[2])/3})}}let c=0,u=0;for(let d of i)c+=d.area,d.over=d.mid>r[2]+.001&&d.nz<-Math.SQRT1_2-1e-6,d.over&&(u+=d.area*-d.nz);return{faces:i,area:c,risk:u,low:r,size:s.map((d,f)=>d-r[f])}}function Fh(n,e,t,i,r,s,a,o,l){let c=Math.min(n,e*t*i),u=c+(n-c)*r/100;return{mass:u*s/1e3,metres:u/(Math.PI*(1.75/2)**2)/1e3,minutes:(u/a+o*l)/60}}function kv(n,e,t,i=!1,r=[]){let s=n.getContext("2d"),a=n.width,o=n.height;s.fillStyle="#102c32",s.fillRect(0,0,a,o);let l=Math.min((a-40)/Math.max(.1,e.size[0]),(o-40)/Math.max(.1,e.size[1])),c=u=>[(u[0]-e.low[0]-e.size[0]/2)*l+a/2,o/2-(u[1]-e.low[1]-e.size[1]/2)*l];for(let u of e.faces){let d=[];for(let f=0;f<3;f++){let p=u.p[f],m=u.p[(f+1)%3];if(p[2]>t==m[2]>t)continue;let x=(t-p[2])/(m[2]-p[2]);d.push(c(p.map((h,g)=>h+x*(m[g]-h))))}d.length===2&&(s.strokeStyle=u.over?"#ffc66a":i?"#ff8993":"#77ddc7",s.lineWidth=3,s.beginPath(),s.moveTo(...d[0]),s.lineTo(...d[1]),s.stroke())}for(let[u,d]of r)s.strokeStyle="#e485ff",s.lineWidth=2,s.beginPath(),s.moveTo(...c(u)),s.lineTo(...c(d)),s.stroke()}function Gv(n,e,t){if(t<n.low[2])return[];function i(o){let l=[];for(let c of n.faces){let u=[];for(let d=0;d<3;d++){let f=c.p[d],p=c.p[(d+1)%3];if(f[2]>o==p[2]>o)continue;let m=(o-f[2])/(p[2]-f[2]);u.push([f[0]+m*(p[0]-f[0]),f[1]+m*(p[1]-f[1])])}u.length===2&&l.push(u)}return l}let r=i(e),s=i(t),a=[];for(let o=0;o<2;o++){let l=1-o,c=(d,f)=>d.filter(([p,m])=>p[l]>f!=m[l]>f).map(([p,m])=>p[o]+(m[o]-p[o])*(f-p[l])/(m[l]-p[l])).sort((p,m)=>p-m),u=Math.max(.3,n.size[l]/80);for(let d=n.low[l]+u/2;d<n.low[l]+n.size[l];d+=u){let f=c(r,d),p=c(s,d);for(let m=1;m+1<p.length;m+=2){let x=p[m],h=p[m+1];if(!(h-x<=20)){for(let g=0;g+1<f.length;g+=2)if(f[g]<x&&f[g+1]>h){a.push(o===0?[[x,d],[h,d]]:[[d,x],[d,h]]);break}}}}}return a}var fr={PLA:{name:"Bambu PLA Basic",rho:1.24,XY:[2750,76],Z:[2370,59]},PETG:{name:"Bambu PETG HF",rho:1.28,XY:[2050,64],Z:[1810,48]},ABS:{name:"Bambu ABS",rho:1.05,XY:[1880,62],Z:[1590,39]}};function Hv({L:n,a:e,b:t,h:i,F:r,t:s,skin:a,infill:o,axis:l,material:c,support:u}){if(![n,e,t,i,r,s,a,o].every(Number.isFinite)||Math.min(n,e,t,i,r,s,a)<=0||e>n||u==="simple"&&e===n||o<0||o>100)throw Error("Revisa las dimensiones y sit\xFAa la fuerza dentro del tramo cargado.");let[d,f]=fr[c][l],p=t*i**3/12,m=Math.max(0,t-2*s)*Math.max(0,i-2*a)**3/12,x=o===100?p:p-m,h=u==="simple"?r*e*(n-e)/n:r*e,g=u==="simple"?r*e*e*(n-e)**2/(3*d*x*n):r*e**3/(3*d*x),y=h*i/(2*x);return{I:x,M:h,stress:y,deflection:g,n:f/y,E:d,R:f}}var Ve=n=>document.getElementById(n),on=(n,e=2)=>n.toLocaleString("es-ES",{maximumFractionDigits:e}),Ci=(n,e,t,i,r,s)=>"<label>"+e+' <input id="'+n+'" type="number" value="'+t+'" min="'+i+'" max="'+r+'" step="'+s+'"></label>',Fn=n=>Ve(n).valueAsNumber,um=(n,e,t)=>"<label>"+e+' <select id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",Wv=Ve("fabricaci\xF3n"),fm=Ve("c\xE1lculos");Wv.insertAdjacentHTML("beforeend",'<article class="p2"><h2>Secci\xF3n por capas</h2><p id="layerPlate"></p><canvas id="layerView" width="700" height="320"></canvas><div class="actions"><button id="play">Reproducir</button><label>Capa <input id="layerNo" type="range" min="1" value="1"></label><output id="layerText"></output></div><small>Contorno a media capa. Verde: secci\xF3n. \xC1mbar: cara descendente con inclinaci\xF3n superior a 45\xB0 respecto a la vertical. Violeta: candidato a puente superior a 20 mm entre apoyos. Rosa: pared nominal fina del casquillo o distanciador.</small></article><article class="p2"><h2>Comparar los tres ejes</h2><div id="comparison"></div><h2>Avisos y ajustes de laminado</h2><ul id="warnings"></ul></article>');fm.querySelector("article").innerHTML='<h2>Consumo estimado</h2><div class="pinputs">'+Ci("fill","Relleno (%)",20,0,100,1)+Ci("loops","Per\xEDmetros",3,1,15,1)+Ci("density","Densidad (g/cm\xB3)",1.24,.1,5,.01)+Ci("flow","Caudal medio (mm\xB3/s)",6,.1,60,.1)+Ci("delay","Tiempo auxiliar (s/capa)",2,0,120,.1)+'</div><p id="usage"></p><small>Confirma material, soportes y tiempo con la previsualizaci\xF3n de Bambu Studio.</small>';fm.insertAdjacentHTML("beforeend",'<article class="p2"><h2>\xBFAguanta?</h2><p>Modela el brazo recto de un soporte como una viga rectangular. Introduce las cotas de su secci\xF3n cr\xEDtica y la distancia hasta la carga. Ganchos curvos, abrazaderas, tornillos y concentraciones de tensi\xF3n requieren otro modelo.</p><div class="pinputs">'+um("support","Apoyo",[["cant","Voladizo"],["simple","Biapoyada"]])+um("mat","Filamento de referencia",Object.entries(fr).map(([n,e])=>[n,e.name]))+um("axis","Eje longitudinal de la viga",[["XY","Paralelo a las capas (XY)"],["Z","Perpendicular a las capas (Z)"]])+Ci("L","Longitud libre o luz L (mm)",100,1,1e3,.1)+Ci("a","Posici\xF3n de la carga a (mm)",50,.1,1e3,.1)+Ci("b","Ancho b (mm)",20,.1,500,.1)+Ci("h","Canto h (mm)",8,.1,500,.1)+Ci("F","Fuerza F (N)",10,.01,1e4,.01)+Ci("skins","Capas en cada cara superior e inferior",4,1,100,1)+Ci("target","Coeficiente objetivo del ejercicio",2,1,20,.1)+'</div><p id="verdict" role="status"></p><canvas id="momentPlot" width="740" height="100" style="width:100%;max-width:740px" aria-label="Momento flector a lo largo de la viga"></canvas><details><summary>Informe de c\xE1lculo paso a paso</summary><pre id="steps"></pre><button id="printBeam">Imprimir informe / Guardar PDF</button></details><p><a href="./metodo.html">M\xE9todo, l\xEDmites y referencias t\xE9cnicas</a></p></article>');var qv=["fill","loops","density","flow","delay","skins","L","a","b","h","F","target","support","mat","axis"],oo=null,pm=()=>oo,Xv=()=>{};function Jw(){Wt&&(Wt.analysis={...Wt.analysis?.up?{up:Wt.analysis.up}:{},...Object.fromEntries(qv.map(n=>[n,Ve(n).value])),designMaterial:Wt.material},Xv())}var Wt,Zi,lo,hm,Bh,dm=!1,Vv;function zh(){clearInterval(Bh),Bh=null,Ve("play").textContent="Reproducir"}var jv=()=>lo?.modelo||Zi.Z,Kw=()=>(lo?.altos||[Zi.Z.size[2]]).reduce((n,e)=>n+Math.max(1,Math.ceil((e-1e-7)/Wt.layer)),0);function mm(){if(!Zi)return;let n=jv(),e=+Ve("layerNo").value,t=Wt.layer,i=(Math.min(e*t,n.size[2])+(e-1)*t)/2,r=Gv(n,n.low[2]+i,n.low[2]+(e-1.5)*t);kv(Ve("layerView"),n,n.low[2]+i,dm,r),Ve("layerText").textContent=e+" / "+Ve("layerNo").max+" \xB7 Z "+on(i)+" mm"+(r.length?" \xB7 Puente largo: revisa la direcci\xF3n de extrusi\xF3n y los soportes.":"")}function gm(){if(oo=null,Ve("momentPlot").getContext("2d").clearRect(0,0,740,100),!Zi)return;let n=jv(),e=c=>Math.max(1,Math.ceil((c.size[2]-1e-7)/Wt.layer));Ve("layerNo").max=e(n);let t=((Wt.values.outer??Wt.values.flat)-Wt.values.bore)/2;dm=Number.isFinite(t)&&t<2*Wt.nozzle,mm();let r=["fill","loops","density","flow","delay","skins","L","a","b","h","F","target"].find(c=>!Ve(c).validity.valid||!Number.isFinite(Fn(c)));if(r){Ve("usage").textContent=Ve("verdict").textContent="Revisa el valor de "+Ve(r).parentElement.textContent.trim(),Ve("steps").textContent=Ve("comparison").textContent=Ve("warnings").textContent="";return}let s=(c,u)=>Fh(hm,c.area,Wt.nozzle,Fn("loops"),Fn("fill"),Fn("density"),Fn("flow"),u,Fn("delay")),a=s(Zi.Z,Kw());oo={mass:a.mass,risk:Object.fromEntries(Object.entries(Zi).map(([c,u])=>[c,u.risk])),size:n.size},Ve("usage").textContent="Volumen CAD: "+on(hm/1e3)+" cm\xB3 \xB7 Material: \u2248 "+on(a.mass)+" g \xB7 Filamento \xD8 1,75: \u2248 "+on(a.metres)+" m \xB7 Tiempo base: \u2248 "+on(a.minutes,1)+" min.",Ve("comparison").innerHTML="<table><caption>Comparaci\xF3n para un esfuerzo longitudinal en X del modelo</caption><tr><th>Vertical</th><th>Proyecci\xF3n de caras en riesgo\xB9</th><th>Tiempo base</th><th>Flexi\xF3n de probeta\xB2</th></tr>"+Object.entries(Zi).map(([c,u])=>"<tr><td>"+c+"</td><td>"+on(u.risk)+" mm\xB2</td><td>"+on(s(u,e(u)).minutes,1)+" min</td><td>"+fr[Ve("mat").value][c==="X"?"Z":"XY"][1]+" MPa</td></tr>").join("")+"</table><small>\xB9 Suma geom\xE9trica; puede contar proyecciones superpuestas. \xB2 Referencia del filamento seleccionado en C\xE1lculos. La tabla sirve para estudiar los tres ejes del modelo. La postura con la que se imprime est\xE1 en Dise\xF1o, \xABPara imprimir\xBB.</small>";let o=[];for(let{nombre:c,texto:u}of lo?.cuerpos||[])u.estado!=="bien"&&o.push((u.estado==="mal"?"Error \xB7 ":"Advertencia \xB7 ")+c+". "+u.frases.join(" "));dm&&o.push("Advertencia \xB7 Pared de "+on(t)+" mm, inferior a dos di\xE1metros de boquilla. Aumenta el exterior o reduce el agujero."),Wt.values.depth&&Wt.values.depth<Wt.layer&&o.push("Advertencia \xB7 El detalle es menor que una capa. Aumenta su altura."),(Wt.tolerance<.05||Wt.tolerance>.5)&&o.push("Informaci\xF3n \xB7 Holgura fuera del intervalo de la galga. Mide una probeta espec\xEDfica."),o.push("Ajustes iniciales \xB7 "+Fn("loops")+" per\xEDmetros y "+Fn("fill")+" % de relleno. Valora brim cuando la base sea estrecha y soportes donde el laminador confirme zonas sin apoyo."),Ve("warnings").replaceChildren(...o.map(c=>{let u=document.createElement("li");u.textContent=c+" ";let d=document.createElement("a");return d.href="./docs/glosario.html#"+(c.toLowerCase().includes("pared")?"pared":c.includes("holgura")||c.includes("Holgura")?"holgura":/soportes|puente/.test(c)?"voladizo":"laminado"),d.textContent="Glosario",u.append(d),u}));let l=Object.fromEntries(["L","a","b","h","F"].map(c=>[c,Fn(c)]));try{let c=Fn("loops")*Wt.nozzle,u=Fn("skins")*Wt.layer,d=Ve("support").value;if(Wt.id==="viga"&&l.L>Wt.values.length)throw Error("La luz libre supera la longitud f\xEDsica de la probeta.");let f=Hv({...l,t:c,skin:u,infill:Fn("fill"),axis:Ve("axis").value,material:Ve("mat").value,support:d});oo.beam={...f,...l,mode:d,axis:Ve("axis").value,material:Ve("mat").value,infill:Fn("fill"),t:c,skin:u};let p=l.L/l.h<10||f.deflection/l.L>.05;oo.beam.withinModel=!p,Ve("verdict").textContent=(p?"Revisar hip\xF3tesis de esbeltez o peque\xF1a flecha":f.n>=Fn("target")?"Cumple el margen del ejercicio en flexi\xF3n":"Margen insuficiente en flexi\xF3n")+" \xB7 n = "+on(f.n)+" \xB7 \u03C3 = "+on(f.stress)+" MPa \xB7 flecha bajo la carga = "+on(f.deflection,3)+" mm.";let m=Ve("momentPlot").getContext("2d");m.fillStyle="#122c32",m.fillRect(0,0,740,100);for(let x=0;x<700;x++){let h=l.L*x/699,g=d==="simple"?l.F*(l.L-l.a)*h/l.L-l.F*Math.max(0,h-l.a):l.F*Math.max(0,l.a-h),y=Math.max(0,Math.min(1,g/f.M));m.fillStyle="hsl("+(158-150*y)+" 74% 58%)",m.fillRect(20+x,63-32*y,1,3+32*y)}m.fillStyle="white",m.font="16px sans-serif",m.fillText("Momento flector \xB7 m\xE1ximo "+on(f.M)+" N\xB7mm",20,20),m.fillText("0 mm",20,91),m.fillText(on(l.L)+" mm",650,91),Ve("steps").textContent=["1. "+fr[Ve("mat").value].name+" \xB7 direcci\xF3n "+Ve("axis").value+" \xB7 E de flexi\xF3n = "+f.E+" MPa \xB7 resistencia de probeta R = "+f.R+" MPa.","2. L = "+l.L+" mm; a = "+l.a+" mm; F = "+l.F+" N; secci\xF3n b \xD7 h = "+l.b+" \xD7 "+l.h+" mm.","3. I exterior = bh\xB3/12. "+(Fn("fill")===100?"Secci\xF3n maciza ideal.":"Solo trabajan las pieles continuas: se resta el rect\xE1ngulo interior. Pared lateral "+on(c)+" mm; piel superior/inferior "+on(u)+" mm.")+" I = "+on(f.I)+" mm\u2074.","4. M m\xE1ximo = "+(d==="simple"?"Fa(L\u2212a)/L":"Fa")+" = "+on(f.M)+" N\xB7mm.","5. \u03C3 m\xE1xima nominal = Mh/(2I) = "+on(f.stress)+" MPa.","6. Flecha en a = "+(d==="simple"?"Fa\xB2(L\u2212a)\xB2/(3EIL)":"Fa\xB3/(3EI)")+" = "+on(f.deflection,4)+" mm.","7. n = R/\u03C3 = "+on(f.n)+". Objetivo docente = "+Fn("target")+".",Ve("verdict").textContent,"Carga est\xE1tica, material el\xE1stico equivalente, secci\xF3n constante. El resultado excluye fatiga, fluencia, entallas y fallo de uniones."].join(`

`)}catch(c){Ve("verdict").textContent=c.message,Ve("steps").textContent=""}}Ve("printBeam").onclick=()=>{Ve("steps").textContent&&window.print()};Ve("layerNo").oninput=mm;Ve("play").onclick=()=>{if(Bh){zh();return}Zi&&(+Ve("layerNo").value>=+Ve("layerNo").max&&(Ve("layerNo").value=1),Ve("play").textContent="Pausar",Bh=setInterval(()=>{if(Wv.hidden||+Ve("layerNo").value>=+Ve("layerNo").max){zh();return}Ve("layerNo").value=+Ve("layerNo").value+1,mm()},90))};fm.addEventListener("input",()=>{gm(),Jw()});function Yv(){oo=null,Zi=null,lo=null,zh();for(let e of["layerPlate","comparison","usage","steps","warnings","layerText","verdict"])Ve(e).textContent="";let n=Ve("layerView");n.getContext("2d").clearRect(0,0,n.width,n.height)}function $v(n,e,t,i){if(Xv=i,lo=null,Wt=n,hm=t,Zi=Object.fromEntries(["Z","X","Y"].map(r=>[r,Nl(e,r,n.rotation)])),Vv!==n.material){let r=n.material==="ABS/ASA"?"ABS":n.material;fr[r]?(Ve("mat").value=r,Ve("density").value=fr[r].rho):Ve("density").value="",Ve("density").parentElement.title="Confirma la densidad en la ficha de tu bobina.",Vv=n.material}if(n.id==="viga"&&(Ve("b").value=n.values.width,Ve("h").value=n.values.height,n.analysis||(Ve("L").value=n.values.length-10,Ve("a").value=Ve("L").value)),n.analysis&&typeof n.analysis=="object")for(let r of qv){if(n.id==="viga"&&["b","h"].includes(r)||["density","mat"].includes(r)&&n.analysis.designMaterial!==n.material)continue;let s=n.analysis[r],a=Ve(r);typeof s!="string"||s.length>40||a.tagName==="SELECT"&&!Array.from(a.options).some(o=>o.value===s)||(a.value=s)}Ve("b").disabled=Ve("h").disabled=n.id==="viga",gm()}function Zv(n,e,t,i){Zi&&(zh(),Wt=n,lo={modelo:Nl(i,"Z"),altos:e.placas.map(r=>Math.max(...r.map(s=>{let a=e.cuerpos[s.cuerpo];return a.medidas.find(o=>o.clave===a.clave).tam[2]}))),cuerpos:e.cuerpos},Ve("layerPlate").textContent=e.placas.length>1?"Placa "+(t+1)+" de "+e.placas.length+". C\xE1mbiala en Dise\xF1o, \xABPara imprimir\xBB.":"",Ve("layerNo").value=1,gm())}var Rt=n=>document.getElementById(n),Jn=(n,e)=>{let t=document.createElement(n);return e!==void 0&&(t.textContent=e),t},Jv={reto:"Reto de dise\xF1o",plano:"Vistas y cotas",resistencia:"Resistencia de materiales",calidad:"Control dimensional",fabricaci\u00F3n:"Orientaci\xF3n y soportes",ra:"Estimaci\xF3n en realidad aumentada",quiz:"Cuestionario de la plantilla"};function Kv({abrirArchivo:n,getState:e,isValid:t,navigate:i,start:r,openAR:s,key:a}){let o=Rt("ejercicios");o.innerHTML='<h1>Ejercicios</h1><article><div class="pinputs"><label>Actividad<select id="study-kind"></select></label><label>C\xF3digo de variante<input id="study-code" maxlength="60" value="Aula" autocomplete="off"></label></div><p id="study-model"></p><h2 id="study-title"></h2><p id="study-prompt"></p><div class="actions" id="study-tools"></div><form id="study-form"><div id="study-answers"></div><button class="primary" id="study-check">Comprobar</button></form><div id="study-feedback" role="status"></div><div class="actions"><button id="study-retry" hidden>Volver a intentar</button></div></article><article><div class="actions"><label class="button">Abrir un reto JSON<input type="file" id="reto-import" accept=".json" hidden></label><button type="button" id="irTareas">Crear una tarea para clase</button></div><p id="reto-message" role="status"></p><p><a href="./docs/fase7.html">Gu\xEDa docente y actividades de ejemplo</a> \xB7 <a href="./docs/glosario.html">Glosario CAD y fabricaci\xF3n</a></p><p>Retos de ejemplo: <a href="./ejemplos/reto-nano.json" download>Carcasa Nano (JSON)</a> \xB7 <a href="./ejemplos/reto-viga.json" download>Probeta de flexi\xF3n (JSON)</a></p></article>';let l=Rt("study-kind"),c=Rt("study-code"),u=Rt("study-tools"),d=Rt("study-answers"),f=Rt("study-feedback"),p="Inicio",m=Uv,x=!1,h=[],g=[],y=!1,S=!1;try{m=so(JSON.parse(localStorage.getItem(a+"-reto")))}catch{}for(let[L,T]of Object.entries(Jv))l.add(new Option(T,L));let _=(L,T,P)=>{let U=Jn("button",T);return U.type="button",U.onclick=P,L.append(U),U},b=(L,T)=>_(u,L,T);function C(L){x=L,Rt("exerciseToggle").setAttribute("aria-checked",String(L)),document.body.classList.toggle("exercise-active",L),document.body.dataset.lesson=L?l.value:"",Rt("exercise-return").hidden=!L}function v(L){l.value=L,C(!0),i("Ejercicios")}let A=Jn("button","Volver al ejercicio");A.id="exercise-return",A.hidden=!0,A.onclick=()=>v(l.value),Rt("subsections").after(A);let z={Inicio:"reto",Dise\u00F1o:"reto",Fabricaci\u00F3n:"fabricaci\xF3n",C\u00E1lculos:"resistencia",Plano:"plano",Calidad:"calidad",Descargas:"quiz",Acerca:"quiz"};Rt("exerciseToggle").onclick=()=>{x?(C(!1),p==="Ejercicios"&&i("Dise\xF1o")):v(z[p]||l.value)};function I(){C(!0),d.replaceChildren(),f.replaceChildren(),u.replaceChildren(),h=[],g=[],y=!1,S=!1,Rt("study-retry").hidden=!0,Rt("study-check").hidden=!0;let L=e(),T=en(L.id,L.values),P=l.value;if(Rt("study-model").textContent="Dise\xF1o abierto \xB7 "+T.name,Rt("study-title").textContent=P==="reto"?m.title:Jv[P],!t()){Rt("study-prompt").textContent="Esperando un s\xF3lido v\xE1lido. Si hay un error de geometr\xEDa, revisa las cotas en Taller.";return}if(P==="reto"){let U=Uh(m.template);g=Fv(m,c.value),Rt("study-prompt").textContent=m.task;let R=Jn("ul");for(let B of g)R.append(Jn("li",U[B.metric]+" "+B.op+" "+an(B.value)));m.component&&R.append(Jn("li","Incluir la ficha Arduino Nano y utilizar cierre por labio.")),d.append(R);let W=gn.find(B=>B.id===m.template);if(b("Preparar dise\xF1o inicial \xB7 "+W.name,()=>r(W,m.component)),L.id!==W.id){d.append(Jn("p","Para comprobar este reto abre la plantilla "+W.name+"."));return}b("Editar mi dise\xF1o",()=>i("Dise\xF1o")),y=!0}else{let U=zv(P,{s:L,t:T,a:pm(),f:Cv(),code:c.value});if(Rt("study-prompt").textContent=U.prompt||U.message,U.need&&b("Abrir placa de pr\xE1ctica",()=>r(gn.find(R=>R.id===U.need))),!U.items){U.need||b("Revisar ajustes",()=>i(P==="calidad"?"Calidad":"C\xE1lculos"));return}P==="ra"&&b("Ver en realidad aumentada",s),["plano","ra","fabricaci\xF3n"].includes(P)&&b("Inspeccionar en 3D",()=>i("Dise\xF1o")),P==="fabricaci\xF3n"&&b("Examinar las capas",()=>i("Fabricaci\xF3n")),P==="resistencia"&&b("Ajustar el caso de carga",()=>i("C\xE1lculos")),P==="calidad"&&b("Elegir cota cr\xEDtica",()=>i("Calidad")),h=U.items,y=U.justify;for(let[R,W]of h.entries()){let B=Jn("label",W.label+(W.unit?" ("+W.unit+")":"")),G=Jn(W.options?"select":"input");W.options?(G.add(new Option("Elige una respuesta","")),W.options.forEach((Z,Q)=>G.add(new Option(Z,Q)))):(G.type="text",G.inputMode="decimal",B.append(Jn("small",U.estimate?"Margen: 10 % o 1 mm, el mayor.":"Margen de correcci\xF3n: \xB1"+an(W.tol)+" "+W.unit))),G.required=!0,G.id="respuesta-"+R,B.append(G),d.append(B)}}if(y){let U=Jn("label","Justificaci\xF3n del montaje o del laminado (revisi\xF3n docente)"),R=Jn("textarea");R.id="study-reason",R.required=!0,R.maxLength=1500,U.append(R),d.append(U)}S=!0,Rt("study-check").hidden=!1}function O(L){if(L.preventDefault(),!S||!t())return;let T=[],P=0,U=e();if(l.value==="reto"){let B=pm(),G=U.values,Z=Uh(U.id),Q=g.map(D=>{let M=D.metric==="mass"?B?.mass:D.metric==="safety"?B?.beam?.withinModel?B.beam.n:void 0:G[D.metric];return[Bv(M,D.op,D.value),Z[D.metric]+": "+(Number.isFinite(M)?an(M):"sin c\xE1lculo v\xE1lido")+" (objetivo "+D.op+" "+an(D.value)+")."]});if(m.component){Q.push([G.closure==="Labio","Cierre por labio."]);let D=ai.find(M=>M.id===m.component);Q.push([U.placements?.some(M=>M.component.id===D.id&&["w","d","h"].every(F=>M.component[F]===D[F])),"Ficha y envolvente de "+D.name+"."])}for(let[D,M]of Q)D&&P++,T.push((D?"Cumple. ":"Revisa. ")+M)}else for(let[B,G]of h.entries()){let Z=Rt("respuesta-"+B),Q=Z.value.trim(),D=Number(Q.replace(",","."));if(!G.options&&(!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(Q)||!Number.isFinite(D))){Z.focus(),f.textContent="Introduce un n\xFAmero v\xE1lido en \xAB"+G.label+"\xBB.";return}let M=G.options?G.correct.includes(D):Math.abs(D-G.value)<=G.tol+1e-9;M&&P++,T.push((M?"Correcto. ":"Revisa. ")+G.label+" \u2192 "+(G.options?G.correct.map(F=>G.options[F]).join(" / "):an(G.value,5)+" "+G.unit)+". "+G.why)}f.replaceChildren(Jn("h3",P+" de "+T.length+" criterios cumplidos"));let R=Jn("ul");T.forEach(B=>R.append(Jn("li",B))),f.append(R),y&&f.append(Jn("p","Para la revisi\xF3n docente: "+Rt("study-reason").value));let W={plano:"Plano",resistencia:"C\xE1lculos",fabricaci\u00F3n:"Fabricaci\xF3n",calidad:"Calidad",ra:"Dise\xF1o",reto:"C\xE1lculos"}[l.value];W&&_(f,"Consultar resultados en "+W,()=>{C(!1),i(W)}),Rt("study-check").hidden=!0,Rt("study-retry").hidden=!1,d.querySelectorAll("input,select,textarea").forEach(B=>B.disabled=!0)}return Rt("study-form").onsubmit=O,l.onchange=I,c.oninput=I,Rt("study-retry").onclick=I,Rt("irTareas").onclick=()=>{i("Tareas");let L=Rt("tarea-editor");L.open=!0,L.querySelector("summary").focus()},Rt("reto-import").onchange=async L=>{let T=L.target.files[0];if(L.target.value="",!!T)try{Rt("reto-message").textContent="",await n(T)}catch(P){Rt("reto-message").textContent=P.message}},{opened(L){p=L,L==="Ejercicios"&&I()},changed(){o.hidden||I()},reto:L=>{m=L;try{localStorage.setItem(a+"-reto",JSON.stringify(L))}catch{}v("reto"),Rt("reto-message").textContent="Reto abierto: \xAB"+L.title+"\xBB."},get active(){return x}}}var St=n=>document.getElementById(n),e1="Cotas3D-componentes-v1";function Qv(){try{return JSON.parse(localStorage.getItem(e1)||"[]").filter(n=>{try{return bo(n),!0}catch{return!1}})}catch{return[]}}function t1(n,e,t){let i=document.createElement("details");i.open=!0,i.id="componentPanel",St("fields").closest("details").before(i),i.innerHTML='<summary>Biblioteca y montaje</summary><p>Medidas orientativas; comprueba con el calibre tu modelo concreto.</p><label>Ficha <select id="catalogue"></select></label> <button id="addBoard">A\xF1adir a la caja</button><label>Componente colocado <select id="placed"></select></label><div class="pinputs" id="compFields"></div><div class="actions"><label><input type="checkbox" id="c-window"> Abrir la pared frente al conector</label><button id="applyBoard">Aplicar cambios</button><button id="removeBoard">Retirar</button><button id="newBoard">Nueva ficha</button><button id="saveBoard">Guardar como ficha propia</button><button id="exportBoard">Exportar ficha JSON</button><label class="button">Importar ficha JSON<input type="file" id="importBoard" accept=".json" hidden></label></div><p id="compMessage" role="status"></p>';let r=[["name","Modelo o variante"],["source","Fuente o medici\xF3n"],["w","Largo X (mm)"],["d","Ancho Y (mm)"],["h","Altura total (mm)"],["holes","Centros PCB (x,y; x,y) en mm"],["port","Ancho del conector (0 si no hay)"],["portH","Alto del conector"],["portY","Centro Y del conector"],["portZ","Altura de su base sobre el PCB"],["keep","Espacio para cable (mm)"],["x","Posici\xF3n X"],["y","Posici\xF3n Y"],["turn","Giro (0, 90, 180, 270\xB0)"]];for(let[x,h]of r){let g=document.createElement("label");g.textContent=h;let y=document.createElement("input");y.id="c-"+x,["name","source","holes"].includes(x)||(y.type="number",y.step="any");let S=document.createElement("small");S.className="field-error",S.id="error-c-"+x,y.setAttribute("aria-describedby",S.id),g.append(y,S),St("compFields").append(g)}let s=0,a=[];function o(){a=[...ai,...Qv()],St("catalogue").replaceChildren(...a.map((x,h)=>new Option(x.name,h)))}function l(){t(!1),u();let x=n().placements?.[s]||xr();St("c-window").checked=x.component.window!==!1;for(let[h]of r)St("c-"+h).value=h==="holes"?x.component.holes.map(g=>g.join(",")).join("; "):x[h]??x.component[h]}function c(){let x={id:"medido",window:St("c-window").checked},h={component:x};for(let[g]of r){let y=St("c-"+g);["x","y","turn"].includes(g)?h[g]=y.valueAsNumber:g==="holes"?x.holes=y.value.trim()?y.value.split(";").map(S=>S.trim().split(",").map(_=>_.trim()?Number(_):NaN)):[]:x[g]=y.type==="number"?y.valueAsNumber:y.value.trim()}return bo(x),vi([h],8,2),h}function u(){for(let[x]of r)St("c-"+x).removeAttribute("aria-invalid"),St("error-c-"+x).textContent=""}let d;St("compFields").addEventListener("input",x=>{d=x.target.id.slice(2),t(!0)}),St("c-window").onchange=()=>t(!0);function f(x,h){St(x).onclick=()=>{u();try{h(),St("compMessage").textContent="Cambios registrados."}catch(g){St("compMessage").textContent=g.message;let y=g.campos?.includes(d)?d:g.campos?.[0];St("error-c-"+y)&&(St("error-c-"+y).textContent=g.message,St("c-"+y).setAttribute("aria-invalid","true"),St("c-"+y).focus())}}}function p(x){let h=n();vi(x,h.values.margin,h.values.wall),e({...h,placements:x})}f("applyBoard",()=>{let x=[...n().placements];x[s]=c(),p(x)}),f("addBoard",()=>{let x=n().placements,h=a[+St("catalogue").value],g=Math.max(0,...x.map(y=>y.x+(y.turn%180?y.component.d:y.component.w)))+5;s=x.length,p([...x,{component:structuredClone(h),x:g,y:0,turn:0}])}),f("removeBoard",()=>{let x=n().placements.filter((h,g)=>g!==s);if(!x.length)throw Error("A\xF1ade otra ficha antes de retirar la \xFAltima.");s=0,p(x)});function m(x){bo(x);let h=Qv().filter(g=>g.name!==x.name);h.push(x),localStorage.setItem(e1,JSON.stringify(h)),o(),St("catalogue").value=a.length-1}return St("newBoard").onclick=()=>{t(!0);let x={name:"",source:"Medici\xF3n con calibre",w:30,d:20,h:8,holes:"",port:0,portH:0,portY:10,portZ:0,keep:0,x:0,y:0,turn:0};for(let[h,g]of Object.entries(x))St("c-"+h).value=g;St("c-window").checked=!1,St("c-name").focus(),St("compMessage").textContent="Completa la ficha, gu\xE1rdala y pulsa A\xF1adir a la caja."},f("saveBoard",()=>m(c().component)),f("exportBoard",()=>gi(new Blob([JSON.stringify(c().component,null,2)],{type:"application/json"}),"componente.json")),St("importBoard").onchange=async x=>{try{let h=x.target.files[0];if(!h)return;if(h.size>5e4)throw Error("Ficha demasiado grande.");m(JSON.parse(await h.text())),St("compMessage").textContent="Ficha importada. Pulsa A\xF1adir a la caja."}catch(h){St("compMessage").textContent=h.message}x.target.value=""},St("placed").onchange=()=>{s=+St("placed").value,l()},o(),()=>{let x=n();i.hidden=x.id!=="carcasa",!i.hidden&&(s=Math.min(s,x.placements.length-1),St("placed").replaceChildren(...x.placements.map((h,g)=>new Option(g+1+". "+h.component.name,g))),St("placed").value=s,l())}}function n1(n){let e=n.values,t=vi(n.placements,e.margin,e.wall),i=x0(t);for(let r of t.parts){if(r.holes.length||i.push(r.component.name+": ficha sin agujeros de montaje; define una sujeci\xF3n compatible."),r.component.port&&r.component.window!==!1){let s={0:r.x,90:r.y,180:t.W-r.x-r.w,270:t.D-r.y-r.d}[r.turn];i.push(r.component.name+": distancia del conector al exterior "+s.toFixed(1)+" mm. Comprueba alcance del enchufe y acceso a la ventana.")}if(r.component.port&&r.component.window===!1){let[s,a]=r.socket,o=r.component;({0:s-e.wall,90:a-e.wall,180:t.W-e.wall-s,270:t.D-e.wall-a})[r.turn]<o.keep&&i.push(o.name+": la pared invade la reserva interior del cable; aumenta el margen.")}if(e.closure==="Tornillos"){let s=Number(e.screw.slice(1)),a=Math.max((e.insert==="Inserto t\xE9rmico"?e.insertD:s*.82)/2+1.5,3),o=e.wall+a-.4;for(let l of[o,t.W-o])for(let c of[o,t.D-o])Math.hypot(l-Math.max(r.x,Math.min(l,r.x+r.w)),c-Math.max(r.y,Math.min(c,r.y+r.d)))<a&&i.push(r.component.name+": un poste de cierre invade la envolvente; aumenta el margen.")}}return i}import{PROJECT as Qn}from"./js/config.js";var xi=(n,e,t)=>{let i=document.createElement(n);return e&&(i.textContent=e),t&&(i.className=t),i};function i1({host:n,getState:e,commit:t,field:i,marcar:r,avisar:s}){let a=null,o="",l=new Map,c=(h,g,y)=>{let S=xi("button",h);return S.type="button",g&&S.setAttribute("aria-label",g),S.onclick=y,S},u=(h,g)=>i(h,{...g,label:(g.corto||g.label)+(typeof g.value=="number"&&g.step!==1&&!g.id.endsWith("_ang")?" (mm)":"")},e().values[g.id],(y,S)=>{g.id==="base"?y.values=wo(y.values,S):g.id.endsWith("_face")?y.values=R0(y.values,g.n,S):y.values[g.id]=S});function d(){r(a===null?[]:U0(e().values,a))}function f(){let h=e();for(let[y,S]of l)Xt(h.values).includes(y)&&(S.textContent=fa(h.values,y));let g=n.querySelector(".avisos-libre");g&&g.replaceChildren(...F0(h.values,h.nozzle,h.material).map(y=>xi("li",y)))}function p(h){n.querySelector(h)?.focus()}function m(h){let g=e();try{let{values:y,n:S}=P0(g.values,h,g.ultima_operacion),_=a;if(a=S,!t({...g,values:y,ultima_operacion:S})){a=_;return}s(zt(y,S)+": "+fa(y,S)+". Ajusta sus cotas.");let b=n.querySelector('[data-operacion="'+S+'"]');b?.scrollIntoView({block:"nearest"}),b?.querySelector("input,select")?.focus({preventScroll:!0})}catch(y){s(y.message)}}function x(){let{values:h,...g}=e(),y=ha(h),S=I=>nr(h,I.id);Xt(h).includes(a)||(a=null),n.replaceChildren(),l.clear();let _=(I,O)=>{let X=xi("fieldset","","grupo-libre");X.append(xi("legend",I)),n.append(X);for(let L of y.filter(T=>O(T)&&S(T)))u(X,L);return X},b=I=>/^(inner|corner|top|bottom)R?$/.test(I.id);_("Base",I=>!I.n&&!/^op/.test(I.id)&&!b(I)),_("Bordes",b);let C=_("Operaciones",()=>!1),v=xi("ol","","operaciones");for(let I of Xt(h)){let O=xi("li"),X=xi("div","","operacion"),L=xi("div"),T=xi("small",fa(h,I));O.dataset.operacion=I,l.set(I,T),L.append(xi("strong",zt(h,I)),T);let P=c(a===I?"Cerrar":"Editar",(a===I?"Cerrar ":"Editar ")+zt(h,I),()=>{a=a===I?null:I,x(),d(),p('[data-operacion="'+I+'"] button')});P.setAttribute("aria-expanded",String(a===I));let U=c("Quitar","Quitar "+zt(h,I),()=>{let R=zt(h,I);a===I&&(a=null);let W=e();t({...W,values:I0(W.values,I),ultima_operacion:Math.max(W.ultima_operacion||0,...Xt(W.values))})&&(s("Has quitado \xAB"+R+"\xBB. Puedes recuperar la operaci\xF3n con Deshacer."),p(".anadir-libre button"))});if(X.append(L,P,U),O.append(X),a===I)for(let R of y.filter(W=>W.n===I&&S(W)))u(O,R);v.append(O)}Xt(h).length?C.append(v):C.append(xi("p","Todav\xEDa no hay operaciones. A\xF1ade la primera:"));let A=xi("div","","anadir-libre");A.setAttribute("role","group"),A.setAttribute("aria-label","A\xF1adir operaci\xF3n");for(let I of Object.keys(kt.operaciones)){let O=c("+ "+ac[I],"A\xF1adir "+ac[I].toLowerCase(),()=>m(I));O.disabled=Xt(h).length>=kt.maxOperaciones,A.append(O)}let z=xi("ul","","avisos-libre");z.setAttribute("aria-label","Avisos de fabricaci\xF3n"),C.append(A,z),f()}return{dibujar:x,actualizar:f,se\u00F1alar:d}}var r1={type:"change"},ym={type:"start"},a1={type:"end"},kh=new ks,s1=new Wn,Qw=Math.cos(70*$s.DEG2RAD),dn=new j,ri=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xm=1e-6,Gh=class extends yl{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:us.ROTATE,MIDDLE:us.DOLLY,RIGHT:us.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new jn,this._lastTargetPosition=new j,this._quat=new jn().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $a,this._sphericalDelta=new $a,this._scale=1,this._panOffset=new j,this._rotateStart=new Se,this._rotateEnd=new Se,this._rotateDelta=new Se,this._panStart=new Se,this._panEnd=new Se,this._panDelta=new Se,this._dollyStart=new Se,this._dollyEnd=new Se,this._dollyDelta=new Se,this._dollyDirection=new j,this._mouse=new Se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=t2.bind(this),this._onPointerDown=e2.bind(this),this._onPointerUp=n2.bind(this),this._onContextMenu=c2.bind(this),this._onMouseWheel=s2.bind(this),this._onKeyDown=a2.bind(this),this._onTouchStart=o2.bind(this),this._onTouchMove=l2.bind(this),this._onMouseDown=i2.bind(this),this._onMouseMove=r2.bind(this),this._interceptControlDown=u2.bind(this),this._interceptControlUp=h2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(r1),this.update(),this.state=Tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;dn.copy(t).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=ri:i>Math.PI&&(i-=ri),r<-Math.PI?r+=ri:r>Math.PI&&(r-=ri),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),t.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=dn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new j(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new j(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(kh.origin.copy(this.object.position),kh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kh.direction))<Qw?this.object.lookAt(this.target):(s1.setFromNormalAndCoplanarPoint(this.object.up,this.target),kh.intersectPlane(s1,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>xm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xm||this._lastTargetPosition.distanceToSquared(this.target)>xm?(this.dispatchEvent(r1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ri/60*this.autoRotateSpeed*e:ri/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){dn.setFromMatrixColumn(t,0),dn.multiplyScalar(-e),this._panOffset.add(dn)}_panUp(e,t){this.screenSpacePanning===!0?dn.setFromMatrixColumn(t,1):(dn.setFromMatrixColumn(t,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(e),this._panOffset.add(dn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;dn.copy(r).sub(this.target);let s=dn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function e2(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function t2(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function n2(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(a1),this.state=Tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function i2(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Tt.DOLLY;break;case us.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}break;case us.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(ym)}function r2(n){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function s2(n){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(n.preventDefault(),this.dispatchEvent(ym),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(a1))}function a2(n){this.enabled!==!1&&this._handleKeyDown(n)}function o2(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1){this.state=Tt.NONE;break}this._handleTouchStartRotate(n),this.state=Tt.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1){this.state=Tt.NONE;break}this._handleTouchStartPan(n),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Tt.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(ym)}function l2(n){switch(this._trackPointer(n),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Tt.NONE}}function c2(n){this.enabled!==!1&&n.preventDefault()}function u2(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function h2(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function o1(n){let e=new Xn,t=new Xn,i=new Xn,r=new ns,s=new qn(34,1,.1,4e3);r.background=new at(14938090),s.up.set(0,0,1),r.add(e,t,i),t.matrixAutoUpdate=!1;let a=new Dr({color:3583129,roughness:.58,metalness:.15,side:wn});r.add(new pl(16777215,6983557,2));let o=new xl(16777215,3);o.position.set(-40,-100,180),r.add(o);let l,c,u,d,f=[],p=new Ti,m=new j,x=new j;try{l=new wh({antialias:!0,preserveDrawingBuffer:!0}),l.setPixelRatio(Math.min(devicePixelRatio,2)),n.prepend(l.domElement),c=new Gh(s,l.domElement),c.addEventListener("change",h),new ResizeObserver(()=>{n.clientWidth&&(l.setSize(n.clientWidth,n.clientHeight),s.aspect=n.clientWidth/n.clientHeight,s.updateProjectionMatrix(),h())}).observe(n)}catch{n.append("Vista 3D no disponible. Puedes seguir editando y exportando.")}function h(){l?.render(r,s)}function g(L){L&&(L.removeFromParent(),L.geometry?.dispose(),L.material?.dispose())}function y(L="Isom\xE9trica"){if(!c)return;let T={Alzado:[0,-1,0],Planta:[0,-1e-4,1],Perfil:[1,0,0],Isom\u00E9trica:[1,-1.45,1.1],Debajo:[.8,-1.3,-.9]}[L];s.position.copy(x).addScaledVector(new j(...T).normalize(),Math.max(m.x,m.y,m.z,16)*2.9),c.target.copy(x),c.update(),h()}function S(L,T){for(let Q of e.children.slice())Q.geometry.dispose(),e.remove(Q);for(let Q of L){let D=new yn;D.setAttribute("position",new Ht(Q.vertices,3)),D.setAttribute("normal",new Ht(Q.normals,3)),D.setIndex(Q.triangles);let M=new Tn(D,a);M.name=Q.name,e.add(M)}f=L;let[P,U]=T.bed;g(u);let R=[];for(let Q=0;Q<P;Q+=10)R.push(Q,0,-.12,Q,U,-.12);for(let Q=0;Q<U;Q+=10)R.push(0,Q,-.12,P,Q,-.12);R.push(P,0,-.12,P,U,-.12,0,U,-.12,P,U,-.12);let W=new yn;W.setAttribute("position",new Ht(R,3)),u=new Wa(W,new rs({color:11519933})),r.add(u);let B=new bt().makeRotationZ(T.rotation*Math.PI/180);_(()=>B);let G=p.getCenter(new j),Z=new bt().makeTranslation(P/2-G.x,U/2-G.y,-p.min.z).multiply(B);return _(()=>Z),y(),m.toArray()}function _(L){g(d),d=null;for(let P of i.children.slice())P.geometry.dispose(),P.material.dispose(),i.remove(P);p.makeEmpty(),e.children.forEach((P,U)=>{let R=L(U);P.visible=!!R,R&&(R.decompose(P.position,P.quaternion,P.scale),P.userData.z=P.position.z,P.updateMatrixWorld(!0),p.expandByObject(P,!0))});let T=L(0);t.visible=!!T,T&&(t.matrix.copy(T),t.matrixWorldNeedsUpdate=!0),p.getCenter(x),p.getSize(m)}function b(L,T){let P=L.placas[T],U=new Map;for(let R of P){let W=L.cuerpos[R.cuerpo];for(let B of W.mallas){let{giro:[G,Z,Q],origen:[D,M,F]}=Od({vertices:[],triangles:[]},W,R);U.set(B,new bt().set(...G,D,...Z,M,...Q,F,0,0,0,1))}}_(R=>U.get(R));for(let R of P){let W=L.cuerpos[R.cuerpo];if(!W.zona?.length)continue;let B=W.medidas.find(D=>D.clave===W.clave).paso/2,G=new Float32Array(W.zona.length*6);for(let D=0,M=0;D<W.zona.length;D+=3)for(let[F,H]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])G[M++]=W.zona[D]+F*B,G[M++]=W.zona[D+1]+H*B,G[M++]=W.zona[D+2]-.05;let Z=new yn;Z.setAttribute("position",new Jt(G,3));let Q=new Tn(Z,new Ha({color:14705664,transparent:!0,opacity:.55,side:wn,depthTest:!1}));Q.renderOrder=5,Q.position.set(R.x,R.y,0),Q.rotation.z=R.giro*Math.PI/180,i.add(Q)}y()}let C=(L,T)=>L.placas[T].flatMap(P=>{let U=L.cuerpos[P.cuerpo];return U.mallas.map(R=>({...Od(f[R],U,P),...U.mallas.length>1?{bloque:P.cuerpo,nombreBloque:U.nombre}:{}}))});function v(L,T){g(d),d=null;let P=e.children[0]?.geometry;if(!P||!T){h();return}P.computeBoundingBox();let U=P.boundingBox,R=U.getCenter(new j),W=R.clone();R.z=W.z=U.max.z+.5,L==="z"?(R.x=W.x=U.max.x+1,R.z=U.min.z,W.z=R.z+T):(R.x-=T/2,W.x+=T/2);let B=new yn().setFromPoints([R,W]);d=new Va(B,new rs({color:11030016,depthTest:!1})),d.renderOrder=10,t.add(d),h()}let A;function z(L){if(g(A),A=null,L?.length){let T=L.flatMap(U=>U.flatMap((R,W)=>[...R,...U[(W+1)%U.length]])),P=new yn;P.setAttribute("position",new Ht(T,3)),A=new Wa(P,new rs({color:13650432,depthTest:!1})),A.renderOrder=11,t.add(A)}h()}let I=new Xn;t.add(I);function O(L){for(let U of I.children.slice())U.geometry.dispose(),U.material.dispose(),I.remove(U);let T=L.values;function P(U,R,W,B,G,Z,Q,D){let M=new as(B,G,Z),F=new Dr({color:Q,transparent:!0,opacity:D}),H=new Tn(M,F);H.position.set(U+B/2,R+G/2,W+Z/2),I.add(H)}if(L.id==="termica"){let{boardX:U,boardY:R,sensorX:W,sensorY:B,stand:G}=Oi(T);P(U,R,T.wall+G,T.boardL,T.boardW,T.boardT,14194997,.9),P(U,R,T.wall+G+T.boardT,T.boardL,T.boardW,T.boardH-T.boardT,14855245,.25),P(W,B,T.wall,T.sensorW,T.sensorL,T.sensorH,5732783,.7)}if(L.id==="carcasa"){let U=vi(L.placements,T.margin,T.wall);for(let R of U.parts){let W=R.component,B=T.wall+T.stand;if(R.holes.length){let G=new Xa;G.moveTo(R.x,R.y),G.lineTo(R.x+R.w,R.y),G.lineTo(R.x+R.w,R.y+R.d),G.lineTo(R.x,R.y+R.d),G.closePath();for(let[D,M]of R.holes){let F=Math.min(1.3,D-R.x,R.x+R.w-D,M-R.y,R.y+R.d-M);if(F>.1){let H=new Gs;H.absarc(D,M,F,0,Math.PI*2,!0),G.holes.push(H)}}let Z=Math.min(1.6,W.h),Q=new Tn(new ul(G,{depth:Z,bevelEnabled:!1}),new Dr({color:14194997}));Q.position.z=B,I.add(Q),W.h>Z&&P(R.x,R.y,B+Z,R.w,R.d,W.h-Z,16759890,.24)}else P(R.x,R.y,B,R.w,R.d,W.h,14194997,.65);if(W.port){let[G,Z]=R.socket,Q=W.port,D=Math.min(3,R.w,R.d),M={0:[G,Z-Q/2,D,Q],90:[G-Q/2,Z,Q,D],180:[G-D,Z-Q/2,D,Q],270:[G-Q/2,Z-D,Q,D]}[R.turn];P(M[0],M[1],B+W.portZ,M[2],M[3],W.portH,5859190,1)}if(W.port&&W.keep){let[G,Z]=R.socket,Q=W.keep,D=W.port,M={0:[G-Q,Z-D/2,Q,D],90:[G-D/2,Z-Q,D,Q],180:[G,Z-D/2,Q,D],270:[G-D/2,Z,D,Q]}[R.turn];P(M[0],M[1],B+W.portZ,M[2],M[3],W.portH,10314472,.35)}}}h()}function X(L,T){if(!l||p.isEmpty())return null;let P=l.getSize(new Se),U=l.getPixelRatio(),R=s.clone(),W=a.clippingPlanes,B=[A,d,I].filter(G=>G?.visible);try{R.aspect=L/T,R.position.copy(x).addScaledVector(new j(1,-1.45,1.1).normalize(),Math.max(m.length(),16)/2/Math.sin(R.fov*Math.PI/360)*1.02),R.lookAt(x),R.updateProjectionMatrix();for(let Z of B)Z.visible=!1;a.clippingPlanes=[],l.setPixelRatio(1),l.setSize(L,T,!1),l.render(r,R);let G=l.domElement.toDataURL("image/jpeg",.85);return G.startsWith("data:image/jpeg")?{jpeg:Uint8Array.from(atob(G.split(",")[1]),Z=>Z.charCodeAt(0)),px:[L,T]}:null}finally{for(let G of B)G.visible=!0;a.clippingPlanes=W,l.setPixelRatio(U),l.setSize(P.x,P.y,!1),h()}}return{foto:X,update:S,colocar:b,piezas:C,outline:z,references:O,setCamera:y,highlight:v,explode(L){e.children.forEach((T,P)=>{T.position.z=(T.userData.z||0)+(L&&P?m.z*.8:0)}),e.updateMatrixWorld(!0),h()},transparent(L){a.transparent=L,a.opacity=L?.42:1,h()},section(L){l&&(l.localClippingEnabled=!0,a.clippingPlanes=L<1?[new Wn(new j(0,0,-1),p.min.z+m.z*L)]:[],h())}}}import{PROJECT as Tm}from"./js/config.js";var Qs="cotas3d-tarea-1",Mt={bytes:1e5,titulo:100,enunciado:2e3,criterios:20,preguntas:20,pregunta:300,opciones:6,opcion:200,porque:300,respuesta:1500,valores:200,puntos:100,enlace:9e3},vn={x:{nombre:"Medida total en X",unidad:"mm"},y:{nombre:"Medida total en Y",unidad:"mm"},z:{nombre:"Medida total en Z",unidad:"mm"},volumen:{nombre:"Volumen de la pieza",unidad:"cm\xB3"},masa:{nombre:"Masa estimada",unidad:"g"},maciza:{nombre:"Masa si fuera maciza",unidad:"g"}},Sm=["x","y","z","volumen","masa"],d2=.1,ea={Taladro:{uno:"taladro",varios:"taladros",campo:"d",de:n=>"de "+n},Hueco:{uno:"hueco o ranura",varios:"huecos o ranuras",campo:"w",de:n=>"de "+n+" en X"},Rejilla:{uno:"rejilla",varios:"rejillas",campo:"opening",de:n=>"con aberturas de "+n},Saliente:{uno:"saliente",varios:"salientes",campo:"rise",de:n=>"de "+n+" de alto"},Texto:{uno:"texto",varios:"textos",campo:"size",de:n=>"con letra de "+n},Pesta\u00F1a:{uno:"pesta\xF1a",varios:"pesta\xF1as",campo:"board",de:n=>"para una placa de "+n}},l1={"=":"",">=":"al menos ","<=":"como mucho "},Ol=n=>Number(n.toFixed(6)),c1=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),st=n=>{throw Error(n)},Ks=(n,e)=>le(n)+(e==="\xB0"?e:e?" "+e:""),f1=n=>({mm:"mm",deg:"\xB0"})[Is(n)]??"",Hh=n=>{let e=ug(en(n.pieza));return n.pieza==="libre"&&(e.values=wo(cc(),n.base)),{...e,analysis:{fill:"20",loops:"3",density:String(fr.PLA.rho),designMaterial:"PLA"}}},Ri=n=>en(n.pieza,n.pieza==="libre"?wo(cc(),n.base):void 0).params.filter(e=>e.id!=="base"&&(typeof e.value=="number"||e.choices)),uo=n=>n.pieza==="libre"?"Pieza nueva \xB7 "+n.base:en(n.pieza).name,Mm=(n,e)=>e.id===n.pieza&&(n.pieza!=="libre"||e.values.base===n.base);function Fr(n,e,t,{vacio:i=!1,lineas:r=!1}={}){typeof n!="string"&&st(t+": falta el texto.");let s=n.normalize("NFC").replace(/\r\n?/g,`
`).replace(/\t/g," ").replace(r?/[^\P{C}\n]/gu:/\p{C}/gu,r?"":" ").trim();return!s&&!i&&st(t+": falta el texto."),s.length>e&&st(t+": tiene "+s.length+" caracteres y el m\xE1ximo es "+e+"."),s}var co=(n,e,t,i)=>Number.isFinite(n)&&n>=e&&n<=t?Ol(n):st(i+": "+(Number.isFinite(n)?le(n)+" no vale. ":"falta el n\xFAmero. ")+"Va de "+le(e)+" a "+le(t)+"."),p1=(n,e)=>{let t=co(n,0,Mt.puntos,e+", puntos");return Math.round(t*100)/100};function vm(n,e,t,i,r){let s=(l,c)=>{let u=co(l,e,t,i+c);return r&&!Number.isInteger(u)&&st(i+c+": tiene que ser un n\xFAmero entero."),u};if(n.min===void 0)return{valor:s(n.valor,"")};let a={min:s(n.min,", m\xEDnimo"),max:s(n.max,", m\xE1ximo"),paso:co(n.paso,r?1:.001,t-e,i+", paso")};r&&!Number.isInteger(a.paso)&&st(i+", paso: tiene que ser un n\xFAmero entero."),a.max<=a.min&&st(i+": el m\xE1ximo tiene que ser mayor que el m\xEDnimo.");let o=(a.max-a.min)/a.paso+1+1e-6;return o<2&&st(i+": el paso es mayor que el intervalo."),o>=Mt.valores+1&&st(i+": salen m\xE1s de "+Mt.valores+" valores. Pon un paso mayor."),a}var u1=(n,e,t=["=",">=","<="])=>t.includes(n.op)?n.op:st(e+": elige una condici\xF3n.");function f2(n,e,t){let i="Criterio "+(t+1),r=p1(n?.puntos,i);switch(n.tipo){case"cota":{let s=Ri(e).find(a=>a.id===n.cota&&typeof a.value=="number");return s||st(i+": esa cota no es de la pieza."),{tipo:"cota",cota:s.id,op:u1(n,i),...vm(n,s.min,s.max,i+", "+s.label,s.step===1),puntos:r}}case"opcion":{let s=Ri(e).find(a=>a.id===n.cota&&a.choices);return(!s||!s.choices.includes(n.valor))&&st(i+": esa opci\xF3n no es de la pieza."),{tipo:"opcion",cota:s.id,valor:n.valor,puntos:r}}case"medida":return Sm.includes(n.que)||st(i+": elige qu\xE9 se mide."),{tipo:"medida",que:n.que,op:u1(n,i,vn[n.que].unidad==="mm"?void 0:[">=","<="]),...vm(n,.01,1e4,i+", "+vn[n.que].nombre),puntos:r};case"soportes":return{tipo:"soportes",puntos:r};case"cabe":return n.impresora!==""&&!Object.hasOwn(Bi,n.impresora)&&st(i+": impresora desconocida."),{tipo:"cabe",impresora:n.impresora,puntos:r};case"operaciones":{(e.pieza!=="libre"||!Object.hasOwn(ea,n.operacion))&&st(i+": esa operaci\xF3n solo existe en \xABPieza nueva\xBB.");let s=kt.operaciones[n.operacion].find(o=>o.id===ea[n.operacion].campo),a=co(n.cuantas,1,kt.maxAgujeros,i+", cu\xE1ntas");return Number.isInteger(a)||st(i+", cu\xE1ntas: tiene que ser un n\xFAmero entero."),{tipo:"operaciones",operacion:n.operacion,cuantas:a,...n.valor===void 0&&n.min===void 0?{}:vm(n,s.min,s.max,i+", "+s.label),puntos:r}}case"componente":return(e.pieza!=="carcasa"||!ai.some(s=>s.id===n.componente))&&st(i+": componente desconocido."),{tipo:"componente",componente:n.componente,puntos:r}}st(i+": tipo desconocido.")}function p2(n,e){let t="Pregunta "+(e+1),i=p1(n?.puntos,t),r=Fr(n.texto,Mt.pregunta,t);if(n.tipo==="abierta")return{tipo:"abierta",texto:r,puntos:i};if(n.tipo==="calculo")return Object.hasOwn(vn,n.que)?{tipo:"calculo",texto:r,que:n.que,tolerancia:co(n.tolerancia,.1,50,t+", margen en %"),puntos:i}:st(t+": elige qu\xE9 se calcula.");n.tipo!=="opcion"&&st(t+": tipo desconocido."),(!Array.isArray(n.opciones)||n.opciones.length<2||n.opciones.length>Mt.opciones)&&st(t+": pon de 2 a "+Mt.opciones+" opciones.");let s=n.opciones.map((a,o)=>Fr(a,Mt.opcion,t+", opci\xF3n "+(o+1)));return n.correcta!==void 0&&!s[Number.isInteger(n.correcta)?n.correcta:-1]&&st(t+": marca cu\xE1l es la correcta."),{tipo:"opcion",texto:r,opciones:s,...n.correcta===void 0?{}:{correcta:n.correcta},...n.porque?{porque:Fr(n.porque,Mt.porque,t+", explicaci\xF3n")}:{},puntos:i}}var m2=n=>/^\d{4}-\d{2}-\d{2}$/.test(n)&&new Date(n+"T00:00:00Z").toJSON()?.slice(0,10)===n;function Ii(n){c1(n)||st("El archivo no es una tarea de Cotas3D."),n.format!==Qs&&st(typeof n.format=="string"&&n.format.startsWith("cotas3d-tarea-")?"Esta tarea se hizo con una versi\xF3n m\xE1s nueva de Cotas3D. Actualiza la p\xE1gina.":"El archivo no es una tarea de Cotas3D.");let e={format:Qs,titulo:Fr(n.titulo,Mt.titulo,"T\xEDtulo"),enunciado:Fr(n.enunciado,Mt.enunciado,"Enunciado",{lineas:!0}),pieza:n.pieza};n.pieza==="libre"?(Object.hasOwn(kt.bases,n.base)||st("Elige la base de la pieza nueva."),e.base=n.base):gn.some(t=>t.id===n.pieza)||st("Plantilla desconocida."),e.fecha=n.fecha||"",e.fecha&&!(typeof e.fecha=="string"&&m2(e.fecha))&&st("La fecha no es v\xE1lida."),e.solucion=n.solucion===!0,n.alumnos!==void 0&&(e.alumnos=co(n.alumnos,1,999,"N\xFAmero de alumnos"),Number.isInteger(e.alumnos)||st("N\xFAmero de alumnos: tiene que ser entero."));for(let[t,i,r]of[["criterios",Mt.criterios,(s,a)=>f2(s,e,a)],["preguntas",Mt.preguntas,p2]])(!Array.isArray(n[t])||n[t].length>i||!n[t].every(c1))&&st("La tarea admite hasta "+i+" "+t+"."),e[t]=n[t].map(r);return!e.criterios.length&&!e.preguntas.length&&st("A\xF1ade al menos un criterio o una pregunta."),e}function Ul(n){n.length>Mt.bytes&&st("La tarea supera 100 kB.");let e;try{e=JSON.parse(n.replace(/^\uFEFF/,""))}catch{st("El archivo est\xE1 da\xF1ado o no se ha descargado completo.")}return Ii(e)}var m1=n=>JSON.stringify(Ii(n),null,2);function Am(n){let e=n.preguntas.findIndex(t=>t.tipo==="opcion"&&t.correcta===void 0);return e>=0?"Pregunta "+(e+1)+": marca cu\xE1l es la correcta.":g2(n)>0?"":"Pon puntos en alg\xFAn criterio o pregunta."}var g2=n=>Ol([...n.criterios,...n.preguntas].reduce((e,t)=>e+t.puntos,0)),g1=n=>({...n,preguntas:n.preguntas.map(({correcta:e,porque:t,...i})=>i)});function ys({alumnos:n,...e}){return e.solucion?e:g1(e)}function Vh({alumnos:n,...e}){let t=JSON.stringify(g1(e));return["a","b"].map(i=>dr(i+t).toString(16).padStart(8,"0")).join("")}function x1(n,e){let t=rf(new TextEncoder().encode(JSON.stringify(ys(Ii(n)))),{level:9});t.length>Mt.enlace&&st("La tarea no cabe en un enlace. Reparte el archivo.");let i=new URL("./",e);return i.hash="t1="+btoa(String.fromCharCode(...t)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,""),i.href}function y1(n){if(!n.startsWith("#t1="))return null;n.length>Mt.enlace*4/3+100&&st("El enlace supera el tama\xF1o admitido.");let e;try{e=new TextDecoder("utf-8",{fatal:!0}).decode(tx(Uint8Array.from(atob(n.slice(4).replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0))))}catch{e=""}return e||st("El enlace de la tarea est\xE1 incompleto. Pide que te lo env\xEDen otra vez."),Ul(e)}var x2=new Set("adrian alba alberto alejandra alejandro alex alicia alvaro ana andrea andres angel angela antonio beatriz carla carlos carmen carolina celia claudia cristian cristina daniel daniela david diego elena emma eva fatima fernando francisco gabriel gonzalo guillermo hugo ignacio ines irene isabel ivan jaime javier jesus joaquin jorge jose juan julia laura leo lorena lucas lucia luis manuel marcos maria marina mario marta martin mateo miguel mohamed monica nerea nicolas noelia nuria oscar pablo patricia paula pedro pilar rafael raquel raul ruben samuel sandra santiago sara sergio silvia sofia teresa tomas valeria veronica victor victoria yolanda".split(" ")),ta=n=>typeof n=="string"&&(/^[1-9]\d{0,2}$/.test(n)||/^(?=.*\p{L})[\p{L}\p{N}]{2,16}$/u.test(n)&&n===n.normalize("NFC").toLowerCase());function v1(n){let e=String(n??"").normalize("NFC").trim(),t=" Usa tu n\xFAmero de lista o una sola palabra que no diga qui\xE9n eres.";if(e||st("Escribe tu n\xFAmero de lista o un alias."),/^\d+$/.test(e))return ta(String(Number(e)))||st("El n\xFAmero de lista va del 1 al 999."),String(Number(e));/^[xyz]?\d{7,8}[a-z]$/i.test(e)&&st("Parece un documento de identidad."+t),e.includes("@")&&st("Parece un correo."+t);let i=e.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();return(/^\p{L}+([\s.,_-]+\p{L}+)+$/u.test(e)||/^\p{Lu}\p{Ll}+\p{Lu}/u.test(e)||x2.has(i))&&st("Parece un nombre."+t),ta(e.toLowerCase())||st("El alias es una sola palabra, de 2 a 16 letras o n\xFAmeros."),e.toLowerCase()}var pr=n=>/^\d+$/.test(n)?"alumno "+n:"alias "+n,_1=n=>n.min===void 0?null:Array.from({length:Math.floor((n.max-n.min)/n.paso+1e-6)+1},(e,t)=>Ol(n.min+t*n.paso)),Fl=n=>n.criterios.reduce((e,t)=>e*BigInt(_1(t)?.length??1),1n),y2=(n,e)=>{for(;e;)[n,e]=[e,n%e];return n};function _m(n,e){let t=0n;for(let i=0,r=1n;r<e<<32n;i++,r<<=32n)t=t<<32n|BigInt(dr(i+"|"+n));return t}var v2=n=>JSON.stringify([n.titulo,n.pieza,n.base??"",...n.criterios.filter(e=>e.min!==void 0).map(e=>[e.tipo,e.cota??e.que??e.operacion,e.min,e.max,e.paso])]),bm=(n,e)=>n.criterios.map(t=>{let i=_1(t);if(!i)return t.valor;let r=BigInt(i.length),s=Number(e%r);return e/=r,i[s]});function Wh(n,e){let t=Fl(n);if(t===1n)return bm(n,0n);let i=v2(n),r=/^\d+$/.test(e)?BigInt(e):_m("alias|"+e+"|"+i,t),s=t/4n+_m("salto|"+i,t)%(t/2n+1n);for(;!s||y2(s,t)!==1n;)s++;return bm(n,(r*s+_m("origen|"+i,t))%t)}function _2(n,e){let t=Hh(n),i=Ri(n),r={},s=null;n.criterios.forEach((a,o)=>{if(a.tipo!=="cota"&&a.tipo!=="opcion")return;let l=r[a.cota]??={a:-1/0,b:1/0,quien:[]},c=e[o];a.tipo==="opcion"?(l.fija!==void 0&&l.fija!==c&&(s??=[...l.quien,o]),l.fija=c):(a.op!=="<="&&(l.a=Math.max(l.a,c)),a.op!==">="&&(l.b=Math.min(l.b,c)),l.a>l.b+1e-9&&(s??=[...l.quien,o])),l.quien.push(o)});for(let[a,o]of Object.entries(r)){let l=i.find(c=>c.id===a);t.values[a]=o.fija??Math.min(o.b,Math.max(o.a,l.value))}return{diseno:t,choque:s}}function b1(n,e=1e3){let t=Fl(n),i=t<=BigInt(e),r=i?Number(t):e,s=0,a="",o=null;for(let l=0;l<r;l++){let c=i?bm(n,BigInt(l)):Wh(n,String(l+1)),u=_2(n,c);if(u.choque){o??=u.choque,s++;continue}try{ti(u.diseno)}catch(d){s++,a||=n.criterios.map((f,p)=>f.min===void 0?"":qh(n,f,c[p])).filter(Boolean).join(", ")+(a?"":": ")+d.message}}return{N:t,probadas:r,todas:i,malas:s,ejemplo:a.replace(/^: /,""),choque:o&&o.map(l=>l+1)}}function qh(n,e,t){switch(e.tipo){case"cota":{let i=Ri(n).find(r=>r.id===e.cota);return i.label+": "+l1[e.op]+Ks(t,f1(i))}case"opcion":return Ri(n).find(i=>i.id===e.cota).label+": "+t;case"medida":return vn[e.que].nombre+": "+l1[e.op]+Ks(t,vn[e.que].unidad);case"soportes":return"Sin soportes";case"cabe":return e.impresora?"Cabe en la "+e.impresora:"Cabe en la impresora elegida";case"operaciones":{let i=ea[e.operacion];return"Al menos "+e.cuantas+" "+(e.cuantas===1?i.uno:i.varios)+(t===void 0?"":" "+i.de(Ks(t,"mm")))}case"componente":return"Lleva la ficha \xAB"+ai.find(i=>i.id===e.componente).name+"\xBB"}}var h1=(n,e,t,i=1e-6)=>e==="="?Math.abs(n-t)<=i:e===">="?n>=t-i:n<=t+i,d1=new WeakMap,b2=n=>{let e=d1.get(n);if(!e){let{size:t,area:i}=Nl(n,"Z");d1.set(n,e={size:t,area:i})}return e};function S1(n,{meshes:e,volumen:t,medida:i}){let{size:r,area:s}=b2(e),[a,o,l]=(i??r).map(m=>Math.round(m*1e3)/1e3),c=n.analysis??{},u=fr[n.material==="ABS/ASA"?"ABS":n.material],d=(m,x,h,g)=>{let y=c[m]===void 0?x:Number(c[m]);return c[m]!==""&&y>=h&&y<=g?y:NaN},f=c.density!==void 0&&(c.designMaterial??n.material)===n.material?d("density",0,.1,5):u?.rho??NaN,p=Fh(t,s,n.nozzle,d("loops",3,1,15),d("fill",20,0,100),f,6,1,0).mass;return{x:a,y:o,z:l,volumen:t/1e3,masa:p,maciza:t/1e3*f}}function M1(n){let e=n.cuerpos.map(t=>({c:t,m:t.medidas.find(i=>i.clave===t.clave)}));return{soporte:e.reduce((t,{m:i})=>t+i.pide,0),cabe:!n.fuera.length,seCae:e.some(({c:t,m:i})=>t.manual&&!i.sostiene)}}function Xh(n,e,t,i){let r=Wh(n,e),s=t.values,a=Mm(n,t);return n.criterios.map((o,l)=>{let c=(u,d="")=>({...o,dato:r[l],texto:qh(n,o,r[l]),ok:u,ahora:d});if(!a)return c(!1,"la pieza abierta es otra");switch(o.tipo){case"cota":{let u=Ri(n).find(d=>d.id===o.cota);return Number.isFinite(s[o.cota])?c(h1(s[o.cota],o.op,r[l]),Ks(s[o.cota],f1(u))):c(!1)}case"opcion":return c(s[o.cota]===r[l],String(s[o.cota]??""));case"operaciones":{let u=ea[o.operacion],d=0;for(let f of Xt(s)){let p=Dn(s,f);p.type===o.operacion&&(r[l]===void 0||nr(s,"op"+f+"_"+u.campo)&&Math.abs(p[u.campo]-r[l])<1e-6)&&(d+=["Rejilla","Texto"].includes(p.type)?1:wd(p))}return c(d>=o.cuantas,String(d))}case"componente":{let u=ai.find(d=>d.id===o.componente);return c(!!t.placements?.some(d=>d.component.id===u.id&&["w","d","h"].every(f=>d.component[f]===u[f])))}case"medida":{let u=i?.[o.que];return u===void 0?c(null,"calculando"):Number.isFinite(u)?c(h1(u,o.op,r[l],o.op==="="?d2+1e-6:1e-6),Ks(Math.round(u*100)/100,vn[o.que].unidad)):c(!1,"falta un dato en C\xE1lculos")}case"soportes":return i?.soporte===void 0?c(null,"calculando"):c(i.soporte===0&&!i.seCae,i.soporte?Ks(Math.max(1,Math.round(i.soporte)),"mm\xB2")+" con soporte":i.seCae?"as\xED no se sostiene":"");case"cabe":return o.impresora&&t.plate!==o.impresora?c(!1,t.plate):i?.cabe===void 0?c(null,"calculando"):c(i.cabe,i.cabe?t.plate:"no cabe")}})}function A1(n){let e=String(n).trim();return/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(e)?Number(e.replace(",",".")):NaN}function Bl(n,e){return(!Array.isArray(e)||e.length!==n.preguntas.length)&&st("Las respuestas no corresponden a la tarea."),n.preguntas.map((t,i)=>{let r=e[i];return r===null||r===""?null:t.tipo==="opcion"?Number.isInteger(r)&&r>=0&&r<t.opciones.length?r:st("Pregunta "+(i+1)+": respuesta no v\xE1lida."):Fr(r,t.tipo==="calculo"?30:Mt.respuesta,"Pregunta "+(i+1),{vacio:!0,lineas:!0})||null})}var vs=(n,e)=>e!=null&&(n.tipo==="calculo"?Number.isFinite(A1(e)):e!==""),E1=(n,e,t)=>n.preguntas.map((i,r)=>{let s=e[r],a=vs(i,s);if(i.tipo==="abierta")return{respondida:a,ok:null,esperado:""};if(i.tipo==="opcion")return{respondida:a,ok:i.correcta===void 0?null:a&&s===i.correcta,esperado:i.correcta===void 0?"":i.opciones[i.correcta]};let o=t?.[i.que];return Number.isFinite(o)?{respondida:a,ok:a&&Math.abs(A1(s)-o)<=Math.abs(o)*i.tolerancia/100+1e-9,esperado:Ks(Math.round(o*100)/100,vn[i.que].unidad)}:{respondida:a,ok:null,esperado:""}});function T1(n){let e=[],t=[],i=Ri({pieza:n.template});for(let r of n.rules){let s=r.op==="="?"=":r.op[0]===">"?">=":"<=",a=r.variation?{min:Ol(r.target-r.variation),max:Ol(r.target+r.variation),paso:r.variation}:{valor:r.target},o=i.find(l=>l.id===r.metric);o?e.push({tipo:"cota",cota:o.id,op:s,...a,puntos:1}):r.metric==="mass"&&s!=="="?e.push({tipo:"medida",que:"masa",op:s,...a,puntos:1}):t.push(r.metric==="mass"?"la masa exacta":"el coeficiente de seguridad")}return n.component&&e.push({tipo:"componente",componente:n.component,puntos:1},{tipo:"opcion",cota:"closure",valor:"Labio",puntos:1}),{tarea:{format:Qs,titulo:n.title,enunciado:n.task,pieza:n.template,fecha:"",solucion:!1,criterios:e,preguntas:[{tipo:"abierta",texto:"Justifica tus decisiones de dise\xF1o.",puntos:1}]},fuera:t}}var w1={format:Qs,titulo:"Caja para sensor",enunciado:"Dise\xF1a una caja con tapa para un sensor. Respeta tus medidas, ajusta el resto para gastar poco material y comprueba que se imprime sin soportes.",pieza:"caja",fecha:"",solucion:!1,alumnos:30,criterios:[{tipo:"cota",cota:"length",op:"=",min:60,max:100,paso:5,puntos:2},{tipo:"cota",cota:"wall",op:"=",min:1.6,max:2.8,paso:.4,puntos:1},{tipo:"medida",que:"masa",op:"<=",valor:45,puntos:2},{tipo:"soportes",puntos:1}],preguntas:[{tipo:"calculo",texto:"Volumen de tu pieza, en cm\xB3.",que:"volumen",tolerancia:2,puntos:2},{tipo:"abierta",texto:"\xBFQu\xE9 cambiar\xEDas para gastar menos material sin que la caja pierda resistencia?",puntos:2}]};var R1="cotas3d-entrega-1",_s='{"format":"cotas3d-entrega-',S2=1e7,Cm=1e6,Ji=n=>{throw Error(n)},$h=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),jh=(n,e)=>Object.fromEntries(e.filter(t=>n?.[t]!==void 0).map(t=>[t,n[t]]));function Jh(n){(!$h(n)||!$h(n.values))&&Ji("Falta el dise\xF1o.");let e=jh(n,["schema","units","templateRevision","id","values","plate","bed","rotation","tolerance","nozzle","layer","material","postura"]);return n.id!=="libre"&&typeof n.id=="string"&&(e.values=jh(n.values,(en(n.id)?.params??[]).map(t=>t.id))),n.id==="carcasa"&&Array.isArray(n.placements)&&(e.placements=n.placements.map(t=>({component:jh(t?.component,["id","name","w","d","h","holes","port","portH","portZ","portY","keep","window","source"]),...jh(t,["x","y","turn"])}))),$h(n.analysis)&&(e.analysis=Mc(n.analysis)),structuredClone(ti(e))}var I1=n=>["a","b"].map(e=>dr(e+n).toString(16).padStart(8,"0")).join("");function P1({tarea:n,alias:e,respuestas:t,justificacion:i,diseno:r,vista:s,resultado:a},o=new Date){let l={format:R1,app:Tm.version,fecha:o.toISOString().slice(0,19)+"Z",tarea:ys(Ii(n)),alias:e,respuestas:Bl(n,t),justificacion:Fr(i??"",Mt.respuesta,"Justificaci\xF3n",{vacio:!0,lineas:!0}),diseno:Jh(r),vista:s===!0,resultado:a.map(c=>c??null)};return ta(e)||Ji("Falta el n\xFAmero de lista o el alias."),{...l,suma:I1(JSON.stringify(l))}}function M2(n){(!$h(n)||typeof n.format!="string"||!n.format.startsWith("cotas3d-entrega-"))&&Ji("El archivo no es una entrega de Cotas3D."),n.format!==R1&&Ji("Esta entrega se hizo con una versi\xF3n m\xE1s nueva de Cotas3D. Actualiza la p\xE1gina.");let{suma:e,...t}=n;e!==I1(JSON.stringify(t))&&Ji("La entrega est\xE1 da\xF1ada o se ha cambiado despu\xE9s de descargarla. Hay que volver a entregarla.");let i=Ii(n.tarea);return ta(n.alias)||Ji("El n\xFAmero de lista o el alias no es v\xE1lido."),{tarea:i,alias:n.alias,respuestas:Bl(i,n.respuestas),justificacion:Fr(n.justificacion,Mt.respuesta,"Justificaci\xF3n",{vacio:!0,lineas:!0}),diseno:Jh(n.diseno),fecha:typeof n.fecha=="string"&&!Number.isNaN(Date.parse(n.fecha))?n.fecha:"",vista:n.vista===!0,resultado:Array.isArray(n.resultado)&&n.resultado.length===i.criterios.length?n.resultado.map(r=>typeof r=="boolean"?r:null):null}}var Kh=n=>Uint8Array.from(n,e=>e.charCodeAt(0)),Em=Kh("stream"),C1=Kh("endstream"),A2=Kh(" obj");function Yh(n,e,t){for(;(t=n.indexOf(e[0],t))>=0;t++){let i=1;for(;i<e.length&&n[t+i]===e[i];)i++;if(i===e.length)return t}return-1}function E2(n,e,t,i){for(;t>=i;t--){let r=0;for(;r<e.length&&n[t+r]===e[r];)r++;if(r===e.length)return t}return i}var Zh=n=>{let e="";for(let t of n)e+=String.fromCharCode(t);return e};function T2(n){let e=[],t=0,i=!1,r=new nx(o=>{e.push(o),t+=o.length,t>Cm&&(i=!0),e.length&&t>=_s.length&&e.reduce((l,c)=>l.length<_s.length?l+Zh(c.subarray(0,_s.length)):l,"").slice(0,_s.length)!==_s&&(i=!0)});try{for(let o=0;o<n.length&&!i;o+=2048)r.push(n.subarray(o,o+2048),o+2048>=n.length)}catch{if(t<_s.length)return null}if(i)return null;let s=new Uint8Array(t),a=0;for(let o of e)s.set(o,a),a+=o.length;return s}function w2(n){let e=null;for(let t=Yh(n,Em,0);t>=0;){let i=t+Em.length;n[i]===13&&i++,n[i]===10&&i++;let r=Yh(n,C1,i);if(r<0)break;let s=Zh(n.subarray(E2(n,A2,t,Math.max(0,t-3e3)),t)),a=/\/Filter\s*(\[[^\]]*\]|\/\w+)/.exec(s)?.[1].replace(/[[\]\s]/g,"")??"",o=n.subarray(i,r);a==="/FlateDecode"||a==="/Fl"?o=T2(o):a&&(o=null),o&&o.length<=Cm&&Zh(o.subarray(0,_s.length))===_s&&(e=o),t=Yh(n,Em,r+C1.length)}if(e)return new TextDecoder().decode(e).trimEnd();Yh(n,Kh("/Encrypt"),0)>=0&&Ji("El PDF est\xE1 protegido y no se pueden leer sus datos. Hay que entregar el archivo que descarga Cotas3D."),Ji("Este PDF no lleva los datos de la entrega. Suele pasar al imprimirlo o exportarlo de nuevo. Hay que entregar el archivo que descarga Cotas3D.")}function D1(n){n.length>S2&&Ji("El archivo supera 10 MB.");let e=Zh(n.subarray(0,1024)).includes("%PDF-")?w2(n):n.length<=Cm?new TextDecoder().decode(n).replace(/^\uFEFF/,""):Ji("El archivo no es una entrega de Cotas3D."),t;try{t=JSON.parse(e)}catch{Ji("El archivo est\xE1 da\xF1ado o no se ha descargado completo.")}return M2(t)}var Qh=n=>{let[e,t,i]=n.split("-");return i+"/"+t+"/"+e},wm=n=>n.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,40).replace(/^-|-$/g,"")||"tarea",Rm=n=>"tarea-"+wm(n.titulo),Im=(n,e)=>"entrega-"+wm(n.titulo)+"-"+(/^\d$/.test(e)?"0"+e:wm(e))+".pdf";function L1(n,e,t){let i=n.tarea,r=n.diseno,s=en(r.id,r.values),{pages:a,start:o,line:l,heading:c,imagen:u,bajar:d}=Cc("Entrega  /  "+pr(n.alias),h=>"El dise\xF1o va dentro de este archivo: no lo cambies ni lo vuelvas a guardar   |   "+Tm.name+" "+Tm.version+"   |   "+h);o();let f=t?u(t.jpeg,t.px,72):null,p=t?44:72;l(i.titulo,5.4,t?28:44),l("Entregada el "+new Date(n.fecha).toLocaleString("es-ES",{dateStyle:"short",timeStyle:"short"})+(i.fecha?". Fecha orientativa: "+Qh(i.fecha):""),3.5,p),l("Pieza: "+s.name+(r.id==="libre"?" \xB7 "+r.values.base:""),3.5,p),l(r.material+" \xB7 "+r.plate+" \xB7 capa "+le(r.layer)+" mm",3.5,p);let m=e.filter(h=>h.ok!==!0).length+i.preguntas.filter((h,g)=>!vs(h,n.respuestas[g])).length;l(m?"Sin terminar: "+(m===1?"falta 1 cosa.":"faltan "+m+" cosas."):"Completa: cumple los criterios y responde a todo.",3.5,p),n.vista&&l("Entregada despu\xE9s de ver la soluci\xF3n.",3.5,p),f&&d(f-8),e.length&&(c("Criterios"),e.forEach((h,g)=>l(g+1+". "+(h.ok?"Cumple. ":"No cumple. ")+h.texto+(h.ahora&&!h.ok?" (tiene "+h.ahora+")":"")+"."))),i.preguntas.length&&(c("Preguntas"),i.preguntas.forEach((h,g)=>{let y=n.respuestas[g],S=e.length+g+1;l(S+". "+h.texto),l(vs(h,y)?"Respuesta: "+(h.tipo==="opcion"?h.opciones[y]:y+(h.tipo==="calculo"?" "+vn[h.que].unidad:"")):"Sin responder.")})),c("Justificaci\xF3n"),l(n.justificacion||"Sin escribir."),c("Dise\xF1o entregado");for(let h of s.params.filter(g=>r.id!=="libre"||nr(r.values,g.id)))l(h.label+" = "+(typeof h.value=="number"?le(r.values[h.id])+({mm:" mm",deg:"\xB0"}[Is(h)]??""):r.values[h.id]));for(let h of r.placements??[])l(h.component.name+" \xB7 "+[h.component.w,h.component.d,h.component.h].map(le).join(" \xD7 ")+" mm");c("Enunciado"),l(i.enunciado);let x=JSON.stringify(n).replaceAll("stream","str\\u0065am").replace(/[\u007f-\uffff]/g,h=>"\\u"+h.charCodeAt(0).toString(16).padStart(4,"0"));return Do(a,{nombre:"cotas3d-entrega.json",texto:x})}function ie(n,e={},...t){let i=document.createElement(n);for(let[r,s]of Object.entries(e))s==null||s===!1||(r==="texto"?i.textContent=s:r==="clase"?i.className=s:/^(aria-|data-|role$|for$)/.test(r)?i.setAttribute(r,s):i[r]=s);return i.append(...t.flat().filter(r=>r!=null&&r!==!1)),i}var Ot=(n,e,t={})=>ie("button",{type:"button",texto:n,onclick:e,...t});function ho(n,e,t,i,r="No"){let s=document.activeElement,a=()=>{l.remove(),s?.isConnected&&s.focus()};n.querySelector(":scope>.pregunta")?.remove();let o=Ot(r,a),l=ie("div",{clase:"pregunta",role:"group","aria-label":e},ie("p",{texto:e}),ie("div",{clase:"actions"},Ot(t,()=>{l.remove(),i()}),o));l.onkeydown=c=>{c.key==="Escape"&&a()},n.append(l),o.focus()}var N1="Cotas3D-tarea/borrador",Dt=n=>document.getElementById(n),ed=n=>Number.isFinite(n)?n:null,td=()=>({format:Qs,titulo:"",enunciado:"",pieza:"caja",fecha:"",solucion:!1,alumnos:30,criterios:[],preguntas:[]}),Pm={calculo:"de c\xE1lculo",opcion:"de cuestionario",abierta:"abierta"};function O1({host:n,probar:e}){let t=td(),i,r=(D,M,F)=>{let H=ie("label",{},D,M);if(F){let J=ie("small",{texto:F});H.append(J)}return H},s=(D,M,F,H)=>function(){let J=F(this);J===void 0?delete D[M]:D[M]=J,H&&H(),L()},a=(D,M,F={})=>ie("input",{type:"number",step:"any",inputMode:"decimal",...F,value:D[M]??"",oninput:s(D,M,H=>ed(H.valueAsNumber))}),o=(D,M,F,H)=>ie(H?"textarea":"input",{maxLength:F,value:D[M]??"",oninput:s(D,M,J=>J.value)});function l(D,M,F){let H=ie("select",{onchange:F});for(let J of M)Array.isArray(J[1])?H.append(ie("optgroup",{label:J[0]},J[1].map(([$,he])=>new Option(he,$)))):H.add(new Option(J[1],J[0]));return H.value=D,H}n.append(ie("p",{texto:"Prepara la tarea, rep\xE1rtela con un enlace o un QR y cada alumno recibir\xE1 sus propios datos. Se guarda sola en este navegador."}),ie("div",{clase:"pinputs",id:"tarea-cabecera"}),ie("h3",{texto:"Criterios"}),ie("p",{clase:"nota",texto:"La app los comprueba en la pieza. Un valor puede ser igual para todos o distinto por alumno."}),ie("div",{id:"tarea-criterios"}),ie("div",{clase:"actions"},Ot("+ Criterio",()=>A("criterios",p(d())),{id:"tarea-mas-criterio"})),ie("h3",{texto:"Preguntas"}),ie("div",{id:"tarea-preguntas"}),ie("div",{clase:"actions",id:"tarea-mas"},...Object.keys(Pm).map(D=>Ot("+ Pregunta "+Pm[D],()=>A("preguntas",_(D)),{"data-tipo":D}))),ie("div",{id:"tarea-banco"}),ie("p",{id:"tarea-total"}),ie("div",{id:"tarea-revision",role:"status"}),ie("details",{id:"tarea-tabla",ontoggle(){this.open&&W()}},ie("summary",{texto:"Ver los datos de cada alumno"}),ie("div")),ie("div",{clase:"actions"},r("Probar como alumno",ie("input",{id:"tarea-numero",type:"number",min:1,max:999,step:1,value:7})),Ot("Probar",()=>{let D=R();if(!D)return;let M=Dt("tarea-numero").valueAsNumber;if(!(Number.isInteger(M)&&M>=1&&M<=999)){c("El n\xFAmero de alumno va del 1 al 999."),Dt("tarea-numero").focus();return}e(ys(D),String(M))},{id:"tarea-probar"})),ie("div",{clase:"actions"},Ot("Compartir",Z,{id:"tarea-compartir",clase:"primary"}),Ot("Guardar copia del profesor",G,{id:"tarea-copia"}),ie("label",{clase:"button"},"Abrir tarea o reto",ie("input",{type:"file",id:"tarea-abrir",accept:".json,application/json",hidden:!0,onchange:Q})),Ot("Nueva",()=>ho(Dt("tarea-pie"),"Se borra el borrador de este editor. \xBFSeguir?","S\xED, empezar otra",()=>{X(td()),Dt("tarea-titulo").focus()}),{id:"tarea-nueva"})),ie("div",{id:"tarea-pie"},ie("p",{id:"tarea-mensaje",role:"status"})),ie("div",{id:"tarea-reparto",hidden:!0}));let c=D=>{Dt("tarea-mensaje").textContent=D},u=()=>({pieza:t.pieza,base:t.base}),d=()=>"cota:"+Ri(u()).find(D=>typeof D.value=="number").id,f=D=>D.tipo+(D.cota||D.que||D.operacion||D.componente?":"+(D.cota||D.que||D.operacion||D.componente):"");function p(D,M=1){let[F,H]=D.split(":"),J=Ri(u()).find($=>$.id===H);return{tipo:F,...{cota:()=>({cota:H,op:"=",valor:J.value}),opcion:()=>({cota:H,valor:J.choices[0]}),medida:()=>({que:H,op:"<=",valor:vn[H].unidad==="mm"?100:25}),soportes:()=>({}),cabe:()=>({impresora:""}),operaciones:()=>({operacion:H,cuantas:H==="Taladro"?4:1}),componente:()=>({componente:H})}[F](),puntos:M}}function m(){let D=Ri(u());return[["Cotas",D.filter(M=>typeof M.value=="number").map(M=>["cota:"+M.id,M.label])],["Opciones",D.filter(M=>M.choices).map(M=>["opcion:"+M.id,M.label])],["Medidas de la pieza",Sm.map(M=>["medida:"+M,vn[M].nombre])],["Impresi\xF3n",[["soportes","Sin soportes"],["cabe","Cabe en la impresora"]]],...t.pieza==="libre"?[["Operaciones",Object.entries(ea).map(([M,F])=>["operaciones:"+M,"N\xFAmero de "+F.varios])]]:[],...t.pieza==="carcasa"?[["Componentes",ai.map(M=>["componente:"+M.id,M.name])]]:[]].filter(M=>M[1].length)}function x(D,M,F,H,{libre:J,nombre:$="Valor"}={}){let he=H?" ("+H+")":"",Fe=D.min!==void 0?"propio":D.valor===void 0&&J?"":"igual",Ae=ze=>{let ce=ed(D.valor)??ed(D.min)??M.value;if(delete D.valor,delete D.min,delete D.max,delete D.paso,ze==="igual"&&(D.valor=ce),ze==="propio"){let ye=Y=>Number(Y.toFixed(4)),xe=M.step===1?Math.max(1,Math.round(ce/10)):ce>=20?5:ce>=8?1:Math.max(M.step||.1,.2);D.min=ye(Math.max(M.min,ce-2*xe)),D.max=ye(Math.min(M.max,D.min+4*xe)),D.paso=ye(xe)}F(),L()},Le=[r("Para qui\xE9n",l(Fe,[...J?[["","Cualquier medida"]]:[],["igual","Igual para todos"],["propio","Distinto por alumno"]],ze=>Ae(ze.target.value)))];return Fe==="igual"&&Le.push(r($+he,a(D,"valor",{min:M.min,max:M.max}))),Fe==="propio"&&Le.push(r("Desde"+he,a(D,"min",{min:M.min,max:M.max})),r("Hasta"+he,a(D,"max",{min:M.min,max:M.max})),r("De cu\xE1nto en cu\xE1nto"+he,a(D,"paso",{min:0}))),Le}let h=[["=","Exactamente"],[">=","Al menos"],["<=","Como mucho"]];function g(D,M,F,H){let J=(D==="criterios"?"Criterio ":"Pregunta ")+(M+1);return ie("fieldset",{clase:"pinputs fila-tarea","data-fila":J},ie("legend",{texto:J+(D==="preguntas"?" \xB7 "+Pm[t[D][M].tipo]:"")}),...F,r("Puntos",a(t[D][M],"puntos",{min:0,max:100})),Ot("Quitar",H,{"aria-label":"Quitar "+J.toLowerCase(),clase:"quitar"}))}function y(D){let M=t.criterios[D],F=()=>{let $=Dt("tarea-criterios").children[D],he=[...$.querySelectorAll("select,input")].indexOf(document.activeElement);$.replaceWith(y(D)),he>=0&&Dt("tarea-criterios").children[D].querySelectorAll("select,input")[he]?.focus()},H=[r("Qu\xE9 se pide",l(f(M),m(),$=>{t.criterios[D]=p($.target.value,M.puntos),F(),L()}))],J=Ri(u()).find($=>$.id===M.cota);if(M.tipo==="cota"&&H.push(r("Condici\xF3n",l(M.op,h,s(M,"op",$=>$.value))),...x(M,J,F,/°/.test(J.label)||J.step===1?"":"mm")),M.tipo==="opcion"&&H.push(r("Tiene que ser",l(M.valor,J.choices.map($=>[$,$]),s(M,"valor",$=>$.value)))),M.tipo==="medida"){let $=vn[M.que];H.push(r("Condici\xF3n",l(M.op,$.unidad==="mm"?h:h.slice(1),s(M,"op",he=>he.value)),M.que==="masa"?"Con el relleno y los per\xEDmetros de C\xE1lculos.":$.unidad==="mm"?"Si hay varios cuerpos, mide el conjunto como se ve en la app.":""),...x(M,{value:25,min:.01,max:1e4,step:.1},F,$.unidad))}if(M.tipo==="cabe"&&H.push(r("Impresora",l(M.impresora,[["","La que elija el alumno"],...Object.keys(Bi).map($=>[$,$])],s(M,"impresora",$=>$.value)))),M.tipo==="operaciones"){let $=kt.operaciones[M.operacion].find(he=>he.id===ea[M.operacion].campo);H.push(r("Cu\xE1ntos, al menos",a(M,"cuantas",{min:1,max:200,step:1})),...x(M,$,F,"mm",{libre:!0,nombre:$.label}))}return g("criterios",D,H,()=>z("criterios",D))}let S=D=>vn[D].nombre+", en "+vn[D].unidad+".",_=D=>({tipo:D,...{calculo:()=>({texto:S("volumen"),que:"volumen",tolerancia:2}),opcion:()=>({texto:"",opciones:["",""],porque:""}),abierta:()=>({texto:""})}[D](),puntos:1});function b(D){let M=t.preguntas[D],F=()=>Dt("tarea-preguntas").children[D].replaceWith(b(D)),H=[r("Pregunta",o(M,"texto",Mt.pregunta,!0))];if(H[0].classList.add("ancho"),M.tipo==="calculo"&&H.push(r("La respuesta es",l(M.que,Object.entries(vn).map(([J,$])=>[J,$.nombre+" ("+$.unidad+")"]),J=>{let $=M.texto===S(M.que);M.que=J.target.value,$&&(M.texto=S(M.que)),F(),Dt("tarea-preguntas").children[D].querySelector("select").focus(),L()}),"Se calcula con la pieza de cada alumno."),r("Margen \xB1 (%)",a(M,"tolerancia",{min:.1,max:50}))),M.tipo==="opcion"){let J="correcta-"+D,$=ie("div",{clase:"ancho opciones",role:"group","aria-label":"Opciones. Marca la correcta"},ie("p",{clase:"nota",texto:"Escribe las opciones y marca la correcta."}));M.opciones.forEach((Fe,Ae)=>$.append(ie("div",{clase:"opcion"},ie("input",{type:"radio",name:J,checked:M.correcta===Ae,"aria-label":"La correcta es la opci\xF3n "+(Ae+1),onchange:()=>{M.correcta=Ae,L()}}),ie("input",{maxLength:Mt.opcion,value:Fe,"aria-label":"Opci\xF3n "+(Ae+1),oninput(){M.opciones[Ae]=this.value,L()}}),M.opciones.length>2&&Ot("\xD7",()=>{M.opciones.splice(Ae,1),M.correcta===Ae?delete M.correcta:M.correcta>Ae&&M.correcta--,F(),L()},{"aria-label":"Quitar la opci\xF3n "+(Ae+1)})))),M.opciones.length<Mt.opciones&&$.append(Ot("+ Opci\xF3n",()=>{M.opciones.push(""),F(),[...Dt("tarea-preguntas").children[D].querySelectorAll(".opcion input:not([type=radio])")].at(-1).focus(),L()}));let he=r("Explicaci\xF3n (opcional)",o(M,"porque",Mt.porque));he.classList.add("ancho"),H.push($,he)}return M.tipo==="abierta"&&H[0].append(ie("small",{texto:"La punt\xFAas t\xFA al corregir."})),g("preguntas",D,H,()=>z("preguntas",D))}let C={criterios:y,preguntas:b},v=D=>Dt("tarea-"+D).replaceChildren(...t[D].map((M,F)=>C[D](F)));function A(D,M){if(t[D].length>=Mt[D]){c("La tarea admite hasta "+Mt[D]+" "+D+".");return}t[D].push(M);let F=C[D](t[D].length-1);Dt("tarea-"+D).append(F),F.querySelector("select,textarea,input")?.focus(),L()}function z(D,M){t[D].splice(M,1),v(D);let F=Dt("tarea-"+D).children;(F[Math.min(M,F.length-1)]?.querySelector(".quitar")??Dt(D==="criterios"?"tarea-mas-criterio":"tarea-mas").closest("button")??Dt("tarea-mas").firstChild).focus(),L()}function I(){let D=[["Plantillas",gn.map($=>[$.id,$.name])],["Pieza nueva",Object.keys(kt.bases).map($=>["libre:"+$,"Pieza nueva \xB7 "+$])]],M=l(t.pieza+(t.pieza==="libre"?":"+t.base:""),D,$=>{[t.pieza,t.base]=$.target.value.split(":"),t.base||delete t.base;let he=new Set(m().flatMap(Le=>Le[1].map(ze=>ze[0]))),Fe=t.criterios.length;t.criterios=t.criterios.filter(Le=>he.has(f(Le))),t.criterios=t.criterios.map(Le=>{try{return Ii({...td(),titulo:"x",enunciado:"x",...u(),criterios:[Le]}),Le}catch{return Le.tipo==="cota"||Le.tipo==="opcion"?p(f(Le),Le.puntos):Le}}),v("criterios"),O();let Ae=Fe-t.criterios.length;c(Ae?"Se "+(Ae===1?"ha quitado 1 criterio que no es":"han quitado "+Ae+" criterios que no son")+" de esta pieza.":""),L()});M.id="tarea-pieza";let F=o(t,"titulo",Mt.titulo),H=o(t,"enunciado",Mt.enunciado,!0),J=r("Enunciado",H);F.id="tarea-titulo",H.id="tarea-enunciado",J.classList.add("ancho"),Dt("tarea-cabecera").replaceChildren(r("T\xEDtulo",F),r("Pieza",M),J,r("Fecha orientativa (opcional)",ie("input",{id:"tarea-fecha",type:"date",value:t.fecha||"",oninput:s(t,"fecha",$=>$.value)}),"La app no cierra la entrega."),r("Alumnos en la clase",(()=>{let $=a(t,"alumnos",{min:1,max:999,step:1});return $.id="tarea-alumnos",$})()),ie("label",{clase:"marcar"},ie("input",{id:"tarea-solucion",type:"checkbox",checked:t.solucion===!0,onchange:s(t,"solucion",$=>$.checked)})," El alumno puede ver la soluci\xF3n despu\xE9s de entregar"))}function O(){let D=Ll[t.pieza];Dt("tarea-banco").replaceChildren(...D?[r("A\xF1adir una pregunta del banco",l("",[["","Elige una\u2026"],...D.map((M,F)=>[F,M.q])],M=>{let F=D[M.target.value];M.target.value="",F&&A("preguntas",{tipo:"opcion",texto:F.q,opciones:[...F.options],correcta:F.answer,porque:F.why,puntos:1})}),"Tambi\xE9n salen en Ejercicios, con su respuesta.")]:[])}function X(D){t=structuredClone(D),I(),v("criterios"),v("preguntas"),O(),L()}function L(){try{localStorage.setItem(N1,JSON.stringify(t))}catch{}Dt("tarea-reparto").hidden=!0,Dt("tarea-tabla").open=!1;let D=[...t.criterios,...t.preguntas].reduce((M,F)=>M+(ed(F.puntos)??0),0);Dt("tarea-total").textContent="Total: "+le(Math.round(D*100)/100)+(D===1?" punto":" puntos"),clearTimeout(i),i=setTimeout(U,300)}let T=(D,M)=>ie("p",{clase:M,texto:D});function P(D){for(let H of n.querySelectorAll(".fila-tarea[data-mal]"))delete H.dataset.mal,H.removeAttribute("aria-describedby");let M=/^(?:Criterio|Pregunta) \d+/.exec(D)?.[0],F=M&&n.querySelector('[data-fila="'+M+'"]');return F&&(F.dataset.mal="si",F.setAttribute("aria-describedby","tarea-revision")),F}function U(){let D,M=Dt("tarea-revision");Dt("tarea-tabla").hidden=!0;try{D=Ii(t)}catch(Fe){return P(Fe.message),M.replaceChildren(T("\u2717 "+Fe.message,"aviso-cota")),null}let F=b1(D),H=D.alumnos??0,J=[],$=Am(D),he=F.N>999999n?"m\xE1s de un mill\xF3n de":le(Number(F.N));return P($),F.choque&&J.push(T("\u2717 Los criterios "+F.choque.join(" y ")+" no se pueden cumplir a la vez.","aviso-cota")),$&&J.push(T("\u2717 "+$,"aviso-cota")),F.N===1n?J.push(T(D.criterios.length?"Todos los alumnos reciben los mismos datos.":"Sin criterios: solo hay preguntas.")):J.push(BigInt(H)>F.N?T("\u25B2 Hay "+he+" combinaciones para "+H+" alumnos: algunas se repetir\xE1n. Ampl\xEDa un intervalo o baja el paso.","aviso-cota"):T("\u2713 "+he+" combinaciones distintas. "+(F.N>999999n?"No se repite ninguna.":"Hasta "+he+" alumnos no se repite ninguna."))),F.malas&&!F.choque&&J.push(T("\u25B2 "+(F.N===1n?"La pieza no se puede construir con el resto de cotas como vienen. ":F.malas+" de "+(F.todas?"":"las primeras ")+F.probadas+" combinaciones no se pueden construir con el resto de cotas como vienen. ")+"El alumno tendr\xE1 que cambiar otras cotas, o ajusta t\xFA los valores. Ejemplo: "+F.ejemplo,"aviso-cota")),F.N>1n&&J.push(T("Los datos salen del t\xEDtulo, la pieza y los intervalos. Si los cambias despu\xE9s de repartirla, cambian para todos.","nota")),M.replaceChildren(...J),Dt("tarea-tabla").hidden=F.N===1n,F.choque||$?null:D}function R(){clearTimeout(i);let D=U();if(D)return c(""),D;c("Falta algo antes de seguir: mira los avisos de arriba.");let M=n.querySelector(".fila-tarea[data-mal]");return M?M.querySelector("select,textarea,input").focus():t.titulo.trim()?t.enunciado.trim()||Dt("tarea-enunciado").focus():Dt("tarea-titulo").focus(),null}function W(){let D;try{D=Ii(t)}catch{return}let M=D.criterios.map((H,J)=>[H,J]).filter(([H])=>H.min!==void 0),F=D.alumnos??30;M.length&&Dt("tarea-tabla").lastChild.replaceChildren(ie("table",{},ie("thead",{},ie("tr",{},ie("th",{texto:"Alumno",scope:"col"}),M.map(([,H])=>ie("th",{texto:"Criterio "+(H+1),scope:"col"})))),ie("tbody",{},Array.from({length:F},(H,J)=>{let $=Wh(D,String(J+1));return ie("tr",{},ie("th",{texto:J+1,scope:"row"}),M.map(([he,Fe])=>ie("td",{texto:qh(D,he,$[Fe])})))}))))}let B=D=>new Blob([D],{type:"application/json"});function G(){let D;try{D=m1(t)}catch(M){c(M.message),P(M.message);return}gi(B(D),Rm(t)+"-profesor.json"),c("Copia del profesor guardada. Lleva las respuestas: no la repartas.")}function Z(){let D=R();if(!D)return;let M=Dt("tarea-reparto"),F=ie("p",{role:"status",id:"tarea-reparto-nota"}),H=[ie("h3",{texto:"Repartir la tarea"})],J="";try{J=x1(D,document.baseURI)}catch(he){H.push(ie("p",{texto:he.message}))}if(J){let he=ie("input",{id:"tarea-enlace",readOnly:!0,value:J}),Fe=ie("canvas",{id:"tarea-qr","aria-label":"QR para abrir la tarea"});H.push(r("Enlace para el alumnado",he),ie("div",{clase:"actions"},Ot("Copiar enlace",async()=>{try{await navigator.clipboard.writeText(J),F.textContent="Enlace copiado."}catch{he.focus(),he.select(),F.textContent="Enlace seleccionado. Usa Copiar en el men\xFA del dispositivo."}},{id:"tarea-copiar"})));try{Ac(Fe,J),H.push(Fe),J.length>900&&H.push(ie("p",{clase:"nota",texto:"El QR lleva mucho texto y es muy denso: ens\xE9\xF1alo grande o usa el enlace."}))}catch{H.push(ie("p",{texto:"La tarea es demasiado larga para un QR. Usa el enlace o el archivo."}))}}H.push(ie("div",{clase:"actions"},Ot("Descargar archivo para el alumnado",()=>{gi(B(JSON.stringify(ys(D))),Rm(D)+".json"),F.textContent="El alumno lo abre en Aula y descargas, \xABTareas\xBB."},{id:"tarea-archivo"})),F);let $=D.preguntas.some(he=>he.tipo==="opcion");H.push(ie("p",{clase:"nota",texto:($&&!D.solucion?"El enlace no lleva las respuestas del cuestionario. Guarda la copia del profesor: las necesitar\xE1s para corregir. ":"Guarda tambi\xE9n la copia del profesor. ")+"Sin servidor no hay secretos: quien sepa programar puede calcular lo que se pide."})),M.replaceChildren(...H),M.hidden=!1,c("Tarea lista para repartir."),M.scrollIntoView({block:"nearest"})}async function Q(D){let M=D.target.files[0];if(D.target.value="",!!M)try{if(M.size>Mt.bytes)throw Error("La tarea supera 100 kB.");let F=await M.text(),H;try{H=JSON.parse(F.replace(/^\uFEFF/,""))?.format}catch{}if(H==="cotas3d-reto-1"){let{tarea:he,fuera:Fe}=T1(so(JSON.parse(F.replace(/^\uFEFF/,""))));X(he),c("Reto copiado a una tarea nueva: cada alumno tendr\xE1 datos distintos de los del reto."+(Fe.length?" No se ha podido copiar "+Fe.join(" ni ")+".":"")+" El reto original se sigue abriendo en Ejercicios.");return}let J=Ul(F);X(J);let $=Am(J);c("Tarea abierta: "+uo(J)+", "+le(Fl(J)>999999n?999999:Number(Fl(J)))+" combinaciones."+($?" "+$:""))}catch(F){c(F.message)}}try{let D=JSON.parse(localStorage.getItem(N1));if(!D||D.format!==Qs||!Array.isArray(D.criterios)||!Array.isArray(D.preguntas))throw 0;X({...td(),...D})}catch{for(let D of["criterios","preguntas"])Dt("tarea-"+D).replaceChildren();X(w1),c("Este es un ejemplo: c\xE1mbialo a tu gusto o pulsa \xABNueva\xBB.")}return{cargar:X}}var kl="Cotas3D-tarea/",Dm=kl+"activa",nd=kl+"prueba",zl=n=>n.replace(/(\d) (?=(?:mm|g|cm³)(?!\w))/g,"$1\xA0"),U1=n=>n!==null&&typeof n=="object",C2="S\xFAbelo a la tarea del aula virtual. No lo cambies ni lo vuelvas a guardar.";function id(n){let e=Math.max(0,Math.round((Date.now()-n)/1e3));return e<5?"ahora mismo":e<60?"hace "+Math.floor(e/5)*5+" s":e<3600?"hace "+Math.floor(e/60)+" min":e<86400?"hace "+Math.floor(e/3600)+" h":"el "+new Date(n).toLocaleDateString("es-ES")}function rd(n){try{let e=JSON.parse(localStorage.getItem(n));if(!U1(e)||!ta(e.alias))return null;let t=Ii(e.tarea);return{llave:n,tarea:t,alias:e.alias,respuestas:Bl(t,e.respuestas),justificacion:typeof e.justificacion=="string"?e.justificacion:"",diseno:e.diseno,guardado:Number(e.guardado)||0,vista:e.vista===!0,entregada:U1(e.entregada)?e.entregada:null}}catch{return null}}function R2(){let n=[];try{for(let e=0;e<localStorage.length;e++){let t=localStorage.key(e);if(t.startsWith(kl+"t/")){let i=rd(t);i&&n.push(i)}}}catch{}return n.sort((e,t)=>t.guardado-e.guardado)}function F1({host:n,barra:e,cuenta:t,navegar:i,estado:r,listo:s,medidas:a,ponerDiseno:o,volver:l,abrirArchivo:c,irA:u,foto:d,save:f}){let p=null,m=null,x=!0,h="",g,y=ie("article",{id:"tarea-alumno"}),S=ie("details",{id:"tarea-editor"},ie("summary",{texto:"Para el profesorado: crear una tarea"})),_=ie("article",{},S);n.append(y,_),O1({host:S,probar:L});let b=()=>p?.llave===nd;function C(){if(!p)return;p.guardado=Date.now();let{llave:Y,...re}=p;try{localStorage.setItem(Y,JSON.stringify(re)),localStorage.setItem(Dm,Y),x=!0}catch{x=!1}v()}function v(){let Y=document.getElementById("tarea-guardado");!Y||!p||(Y.textContent=x?"Guardado "+id(p.guardado):"Este navegador no deja guardar. Descarga la entrega antes de cerrar la p\xE1gina.",Y.classList.toggle("aviso-cota",!x))}t.onclick=()=>{e.querySelector("details").open=!0,e.scrollIntoView({block:"start"}),e.querySelector("summary").focus({preventScroll:!0})},setInterval(()=>{p&&!n.hidden&&v()},5e3);let A=()=>dr(JSON.stringify([p.respuestas,p.justificacion,Jh(r())]));function z(Y){p=Y,m=null,location.hash.startsWith("#t1=")&&history.replaceState(null,"",location.pathname+location.search),document.body.dataset.oculta=[...B()].map(ge=>["x","y","z"].includes(ge)?"tamano":"masa").join(" ");let re=Y.diseno&&!o(Y.diseno);(!Y.diseno||re)&&o(Hh(Y.tarea)),C(),H(),re&&(document.getElementById("tarea-aviso").textContent="La pieza guardada no se ha podido abrir y empieza de nuevo. Tus respuestas siguen aqu\xED.")}let I=(Y,re,ge)=>({llave:ge,tarea:Y,alias:re,respuestas:Y.preguntas.map(()=>null),justificacion:"",diseno:null,guardado:0,vista:!1,entregada:null}),O=(Y,re)=>kl+"t/"+Vh(Y)+"/"+re,X=(Y,re)=>{let ge=O(Y,re);z(rd(ge)??I(Y,re,ge)),i("Tareas"),P()};function L(Y,re){try{localStorage.removeItem(nd)}catch{}z(I(Y,re,nd)),i("Tareas"),P()}function T(Y){let re=b();try{localStorage.removeItem(Dm),(Y||re)&&localStorage.removeItem(p.llave)}catch{}p=null,delete document.body.dataset.oculta,l(),H(),re?(S.open=!0,document.getElementById("tarea-probar").focus()):P()}let P=()=>{let Y=y.querySelector("h2");Y&&(Y.tabIndex=-1,Y.focus({preventScroll:!0})),window.scrollTo(0,0)};function U(Y){m=ys(Y),H(),i("Tareas"),document.getElementById("tarea-alias")?.focus()}function R(Y){let re=O(Y.tarea,Y.alias),ge=rd(re),se={...I(Y.tarea,Y.alias,re),respuestas:Y.respuestas,justificacion:Y.justificacion,diseno:Y.diseno,vista:Y.vista},Ne=be=>{z(be),i("Tareas"),P()};if(i("Tareas"),!ge){Ne(se);return}ho(y,"Ya tienes guardado un trabajo de \xAB"+Y.tarea.titulo+"\xBB como "+pr(Y.alias)+", "+id(ge.guardado)+". \xBFSustituirlo por el de la copia?","S\xED, usar la copia",()=>Ne(se),"No, conservar el guardado")}function W(){let Y=null;try{Y=localStorage.getItem(Dm)}catch{}let re=Y&&(Y===nd||Y.startsWith(kl+"t/"))?rd(Y):null;return re?z(re):H(),!!re}let B=()=>new Set((p?.tarea.preguntas??[]).filter(Y=>Y.tipo==="calculo").map(Y=>Y.que));function G(){let{tarea:Y,alias:re,respuestas:ge}=p,se=B(),Ne=Mm(Y,r());return{suya:Ne,lista:[...Xh(Y,re,r(),a()).map((be,Xe)=>({clave:"c"+Xe,criterio:be,texto:be.texto,ok:be.ok,ahora:!Ne||be.ok===!0&&["cota","opcion"].includes(be.tipo)||be.tipo==="medida"&&se.has(be.que)?"":be.ahora,ir:be.tipo==="cota"||be.tipo==="opcion"?"Ir a la cota":be.tipo==="cabe"?"Ir a la impresora":"Ir al dise\xF1o"})),...Y.preguntas.map((be,Xe)=>({clave:"p"+Xe,pregunta:Xe,texto:be.texto,ok:vs(be,ge[Xe])?!0:void 0,ahora:vs(be,ge[Xe])?"":"sin responder",ir:"Responder"}))]}}let Z=new Map([[!0,["\u2713","Hecho"]],[!1,["\u2717","Falta"]],[null,["\u2026","Calculando"]],[void 0,["\u25CB","Falta"]]]);function Q({suya:Y,lista:re}){let ge=ie("ul",{clase:"faltas"},re.map(se=>{let[Ne,be]=Z.get(se.ok);return ie("li",{"data-ok":String(se.ok)},ie("span",{clase:"marca",role:"img","aria-label":be,texto:Ne}),ie("span",{},zl(se.texto),se.ahora&&ie("small",{texto:(se.criterio&&se.ok!==null&&/^[\d-]/.test(se.ahora)?"ahora ":"")+zl(se.ahora)})),(se.criterio?se.ok===!1&&Y:se.ok!==!0)?Ot(se.ir,()=>se.criterio?u(se.criterio):F(se.pregunta),{"data-foco":se.clave,"aria-label":se.ir+": "+se.texto}):null)}));return[...Y?[]:[ie("div",{clase:"aviso-cota"},ie("p",{texto:"La pieza abierta no es la de la tarea, que es \xAB"+uo(p.tarea)+"\xBB."}),Ot("Volver a la pieza de la tarea",()=>o(Hh(p.tarea),!0),{"data-foco":"pieza"}))],ge]}let D=Y=>{let re=Y.filter(ge=>ge.ok!==!0).length;return re?"Te falta: "+re+" de "+Y.length:"Todo hecho: "+Y.length+" de "+Y.length};function M(){if(!p){e.hidden=!0;return}document.getElementById("tarea-entrega")?.childElementCount&&ze();let Y=G(),re=JSON.stringify([p.llave,Y]);if(re===h)return;h=re;for(let se of[e.querySelector(".lista"),document.getElementById("tarea-lista")]){if(!se)continue;let Ne=se.contains(document.activeElement)&&document.activeElement.dataset.foco;se.replaceChildren(...Q(Y)),Ne&&(se.querySelector('[data-foco="'+Ne+'"]')??se.querySelector("button")??e.querySelector("summary")).focus()}for(let se of[e.querySelector(".cuenta"),document.getElementById("tarea-cuenta")])se&&se.textContent!==D(Y.lista)&&(se.textContent=D(Y.lista));let ge=Y.lista.filter(se=>se.ok!==!0).length;t.textContent=ge===1?"Falta 1":ge?"Faltan "+ge:"Hecho \u2713",t.setAttribute("aria-label",t.textContent+". Ver la lista de la tarea")}function F(Y){i("Tareas");let re=y.querySelector('[data-pregunta="'+Y+'"]');re?.scrollIntoView({block:"center"}),re?.querySelector("input,textarea")?.focus({preventScroll:!0})}function H(){if(h="",y.replaceChildren(...m?Fe():p?Le():he()),_.hidden=!!(p||m),e.hidden=!p,t.hidden=!p,p){let Y=e.querySelector("details")?.open??matchMedia("(min-width:801px)").matches;e.replaceChildren(ie("details",{open:Y},ie("summary",{},ie("strong",{texto:(b()?"Prueba \xB7 ":"")+p.tarea.titulo})," \xB7 "+pr(p.alias)+" \xB7 ",ie("span",{clase:"cuenta",role:"status"})),ie("div",{clase:"lista"}),Ot("Ver la tarea y entregar",()=>{i("Tareas"),P()}))),M(),v()}}let J=Y=>ie("label",{clase:"button"},Y,ie("input",{type:"file",id:"tarea-archivo-alumno",accept:".json,.pdf,application/json,application/pdf",hidden:!0,onchange:async re=>{let ge=re.target.files[0];if(re.target.value="",!ge)return;let se=document.getElementById("tarea-aviso");try{se&&(se.textContent=""),await c(ge)}catch(Ne){let be=document.getElementById("tarea-aviso");be&&(be.textContent=Ne.message)}}}));function $(Y,re){let ge=R2().filter(Y);return ge.length?[ie("h3",{texto:re}),ie("ul",{clase:"guardados"},ge.map(se=>{let Ne=ie("li",{},ie("span",{},ie("strong",{texto:se.tarea.titulo}),ie("small",{texto:pr(se.alias)+" \xB7 guardado "+id(se.guardado)})),Ot("Seguir",()=>{z(se),P()},{clase:"primary","aria-label":"Seguir \xAB"+se.tarea.titulo+"\xBB como "+pr(se.alias)}),Ot("Borrar",()=>ho(Ne,"Se borra de este equipo el trabajo de "+pr(se.alias)+". No se puede deshacer.","S\xED, borrar",()=>{try{localStorage.removeItem(se.llave)}catch{}H(),P()}),{"aria-label":"Borrar \xAB"+se.tarea.titulo+"\xBB de "+pr(se.alias)}));return Ne}))]:[]}function he(){return[ie("h2",{texto:"Hacer una tarea"}),ie("p",{texto:"Abre el enlace o escanea el QR que te d\xE9 tu profesor. Si te ha dado un archivo, o quieres seguir desde una entrega tuya, \xE1brelo aqu\xED."}),ie("div",{clase:"actions"},J("Abrir archivo")),ie("p",{id:"tarea-aviso",role:"status"}),...$(()=>!0,"Guardadas en este equipo")]}function Fe(){let Y=m,re=ie("small",{id:"tarea-alias-error",clase:"field-error",role:"alert"}),ge=ie("input",{id:"tarea-alias",maxLength:30,autocomplete:"off",autocapitalize:"none",spellcheck:!1,"aria-describedby":"tarea-alias-ayuda tarea-alias-error"});return[ie("h2",{texto:Y.titulo}),ie("p",{texto:uo(Y)+(Y.fecha?" \xB7 hasta el "+Qh(Y.fecha):"")}),...$(se=>Vh(se.tarea)===Vh(Y),"Sigue donde lo dejaste"),ie("form",{onsubmit(se){se.preventDefault();try{X(Y,v1(ge.value))}catch(Ne){re.textContent=Ne.message,ge.setAttribute("aria-invalid","true"),ge.focus()}}},ie("label",{for:"tarea-alias",texto:"Tu n\xFAmero de lista o un alias"}),ie("small",{id:"tarea-alias-ayuda",texto:"No escribas tu nombre. Con el mismo n\xFAmero tendr\xE1s los mismos datos en cualquier dispositivo."}),ge,re,ie("div",{clase:"actions"},ie("button",{type:"submit",clase:"primary",texto:"Empezar"}),Ot("Cancelar",()=>{m=null,history.replaceState(null,"",location.pathname+location.search),H(),P()}))),ie("p",{id:"tarea-aviso",role:"status"})]}function Ae(Y,re){let ge=p.respuestas[re],se="tarea-r"+re,Ne=be=>{p.respuestas[re]=be===""?null:be,C(),M()};if(Y.tipo==="opcion")return ie("fieldset",{"data-pregunta":re},ie("legend",{texto:re+1+". "+Y.texto}),Y.opciones.map((be,Xe)=>ie("label",{clase:"marcar"},ie("input",{type:"radio",name:se,checked:ge===Xe,onchange:()=>Ne(Xe)})," "+be)));if(Y.tipo==="calculo"){let be=ie("small",{id:se+"-mal",clase:"field-error"}),Xe=Ft=>{let rt=Ft.trim()!==""&&!vs(Y,Ft);return be.textContent=rt?"Escribe solo el n\xFAmero, por ejemplo 12,5.":"",rt},V=ie("input",{id:se,inputMode:"decimal",autocomplete:"off",maxLength:30,value:ge??"","aria-describedby":se+"-mal",oninput(){Ne(this.value)},onchange(){this.toggleAttribute("aria-invalid",!1),Xe(this.value)&&this.setAttribute("aria-invalid","true")}});return ie("div",{"data-pregunta":re},ie("label",{for:se,texto:re+1+". "+Y.texto}),ie("span",{clase:"con-unidad"},V,ie("span",{texto:vn[Y.que].unidad})),be)}return ie("div",{"data-pregunta":re},ie("label",{for:se,texto:re+1+". "+Y.texto}),ie("textarea",{id:se,maxLength:Mt.respuesta,value:ge??"",oninput(){Ne(this.value)}}))}function Le(){let{tarea:Y,alias:re}=p,ge=ie("div",{id:"tarea-salida"});return[ie("h2",{texto:(b()?"Prueba \xB7 ":"")+Y.titulo+" \xB7 "+pr(re)}),ie("p",{texto:uo(Y)+(Y.fecha?" \xB7 hasta el "+Qh(Y.fecha):"")}),ie("p",{clase:"enunciado",texto:Y.enunciado}),ie("div",{clase:"cabeza-tarea"},ie("h3",{id:"tarea-cuenta"}),ie("small",{id:"tarea-guardado"})),ie("div",{id:"tarea-lista"}),ie("div",{clase:"actions"},Ot("Ir al dise\xF1o",()=>{i("Dise\xF1o"),window.scrollTo(0,0)},{id:"tarea-ir"})),...Y.preguntas.length?[ie("h3",{texto:"Preguntas"}),...Y.preguntas.map(Ae)]:[],ie("h3",{},ie("label",{for:"tarea-justificacion",texto:"Justificaci\xF3n"})),ie("small",{id:"tarea-justificacion-ayuda",texto:"Explica por qu\xE9 has elegido estas medidas y esta postura de impresi\xF3n. La lee tu profesor."}),ie("textarea",{id:"tarea-justificacion","aria-describedby":"tarea-justificacion-ayuda",maxLength:Mt.respuesta,value:p.justificacion,oninput(){p.justificacion=this.value,C(),M()}}),ie("div",{clase:"actions"},Ot("Entregar",()=>{ze(),document.querySelector("#tarea-entrega button")?.focus()},{id:"tarea-entregar",clase:"primary"})),ie("div",{id:"tarea-entrega"}),ie("p",{id:"tarea-aviso",role:"status"}),ie("div",{id:"tarea-resuelta"}),ie("p",{clase:"nota",texto:"Tu trabajo est\xE1 solo en este navegador. Safari puede borrarlo si pasas siete d\xEDas sin abrir esta p\xE1gina. La entrega tambi\xE9n es tu copia: desc\xE1rgala y \xE1brela en \xABTareas\xBB para seguir, aqu\xED o en otro dispositivo."}),ie("div",{clase:"actions"},Ot(b()?"Salir de la prueba":"Salir de la tarea",()=>T(!1),{id:"tarea-salir"}),!b()&&Ot("Borrar mi trabajo de este equipo",()=>ho(ge,"Se borran tus respuestas y tu pieza de este equipo. No se puede deshacer.","S\xED, borrar",()=>T(!0)),{id:"tarea-borrar"})),ge]}function ze(){let Y=document.getElementById("tarea-entrega"),{lista:re}=G(),ge=re.filter(V=>V.ok!==!0),se=s()&&!re.some(V=>V.ok===null),Ne=Y.contains(document.activeElement),be=Im(p.tarea,p.alias),Xe=p.entregada;Y.className="entrega",Y.replaceChildren(ie("p",{},ie("strong",{texto:be})),ie("p",{texto:C2}),ge.length&&se?ie("div",{clase:"aviso-cota"},ie("p",{texto:"A\xFAn te "+(ge.length===1?"falta 1 cosa":"faltan "+ge.length+" cosas")+". Puedes entregar as\xED."}),ie("ul",{},ge.map(V=>ie("li",{texto:zl(V.texto)})))):"",Xe?ie("p",{texto:"Descargada "+id(Xe.fecha)+(se&&Xe.firma!==A()?". Has hecho cambios despu\xE9s: desc\xE1rgala otra vez y vuelve a subirla.":".")}):"",ie("div",{clase:"actions"},Ot(se?"Descargar":"Calculando la pieza\u2026",ce,{clase:"primary",id:"tarea-descargar",disabled:!se}),Xe&&p.tarea.solucion?Ot("Ver la soluci\xF3n",ye,{id:"tarea-ver-solucion"}):""),Xe&&p.tarea.solucion&&!p.vista?ie("small",{texto:"Si entregas otra vez despu\xE9s de verla, la entrega lo dir\xE1."}):""),Ne&&Y.querySelector("button:not(:disabled)")?.focus()}async function ce(){let Y=document.getElementById("tarea-aviso");try{let{tarea:re,alias:ge,respuestas:se,justificacion:Ne,vista:be}=p,Xe=r(),V=Xh(re,ge,Xe,a()),Ft=P1({tarea:re,alias:ge,respuestas:se,justificacion:Ne,diseno:Xe,vista:be,resultado:V.map(rt=>rt.ok)});f(L1(Ft,V,d()),Im(re,ge)),p.entregada={fecha:Date.now(),firma:A()},C(),ze(),Y.textContent="Entrega descargada."}catch(re){Y.textContent=re.message}}function ye(){p.vista=!0,C(),ze();let{tarea:Y,alias:re,respuestas:ge}=p,se=a(),Ne=ie("h3",{texto:"Soluci\xF3n",tabIndex:-1});document.getElementById("tarea-resuelta").replaceChildren(Ne,ie("ul",{clase:"faltas"},Xh(Y,re,r(),se).map(be=>ie("li",{"data-ok":String(be.ok)},ie("span",{clase:"marca",role:"img","aria-label":be.ok?"Bien":"Mal",texto:be.ok?"\u2713":"\u2717"}),ie("span",{},zl(be.texto),be.ahora&&ie("small",{texto:"tu pieza: "+zl(be.ahora)})))),E1(Y,ge,se).map((be,Xe)=>{let V=Y.preguntas[Xe];return ie("li",{"data-ok":String(be.ok)},ie("span",{clase:"marca",role:"img","aria-label":be.ok===null?"La revisa tu profesor":be.ok?"Bien":"Mal",texto:be.ok===null?"\u25CB":be.ok?"\u2713":"\u2717"}),ie("span",{},V.texto,ie("small",{texto:V.tipo==="abierta"?"La punt\xFAa tu profesor.":be.esperado?"Respuesta: "+be.esperado+"."+(V.porque?" "+V.porque:""):"La corrige tu profesor."})))}))),Ne.focus()}return{avisar:Y=>{i("Tareas"),document.getElementById("tarea-aviso").textContent=Y},recuperar:W,abrirTarea:U,abrirEntrega:R,cambiado:M,abierta(Y){e.hidden=!p||Y==="Tareas",Y==="Tareas"&&!p&&!m&&H()},guardarDiseno(Y){return p?(p.diseno=Y,C(),M(),!0):!1},salir(){p&&T(!1)},get activa(){return!!p},get ocupada(){return!!m||S.open}}}var K=n=>document.getElementById(n),fn=n=>document.createElement(n),Hm={Taller:["Inicio","Dise\xF1o"],Fabricaci\u00F3n:["Fabricaci\xF3n"],Ingenier\u00EDa:["C\xE1lculos","Plano","Calidad"],"Aula y descargas":["Descargas","Ejercicios","Tareas"],"Acerca de":["Acerca"]},W1={},Lm=K("subsections"),mo,Pi,Gl="Inicio";function Bn(n){Gl=n;for(let[e,t]of Object.entries(Hm)){let i=t.includes(n),r=K("nav-"+e);i?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current");for(let s of t)K(s.toLowerCase()).hidden=s!==n;if(i){W1[e]=n,Lm.replaceChildren(),Lm.hidden=t.length===1;for(let s of t){let a=fn("button");a.textContent=s,a.id="tab"+s,s===n&&a.setAttribute("aria-current","page"),a.onclick=()=>Bn(s),Lm.append(a)}}}n==="Plano"&&Dl(),mo?.opened(n),Pi?.abierta(n)}for(let[n,e]of Object.entries(Hm)){let t=fn("button");t.id="nav-"+n,t.textContent=n,t.onclick=()=>Bn(W1[n]||e[0]),document.querySelector("nav").append(t)}Bn("Inicio");document.title=Qn.name;K("brand").alt=Qn.name;document.querySelector("footer").textContent=Qn.author+" \xB7 v"+Qn.version+(_c?" \xB7 Estad\xEDsticas an\xF3nimas":" \xB7 Estad\xEDsticas an\xF3nimas desactivadas");K("about").innerHTML='<h2>Proyecto personal</h2><p></p><p><a href="./licenses/licencia.html">Licencia completa CC BY-NC-ND 4.0</a> \xB7 <a href="./licenses/index.txt">Librer\xEDas y licencias</a></p><h2>Cotas3D 1.4.0</h2><p>Dise\xF1o m\xF3vil, exportaci\xF3n desde Dise\xF1o y creaci\xF3n de placas desde la IA. <a href="./intercambio/cierre-1.3.0.html">Gu\xEDa de la versi\xF3n registrada 1.3.0</a>. Edici\xF3n de placas desde la IA con simulaci\xF3n, medida del s\xF3lido, deshacer por pieza y guardado nativo. <a href="./docs/manual.html#crear">Ayuda del Taller</a> \xB7 <a href="./CHANGELOG.md">Historial completo</a></p><p>Registro Safe Creative pendiente. Las estad\xEDsticas est\xE1n desactivadas en esta entrega.</p>';K("about").querySelector("p").textContent=Qn.author+" \xB7 "+Qn.email;K("about").lastChild.textContent=(Qn.safeCreative?"Registro Safe Creative: "+Qn.safeCreative:"Registro Safe Creative pendiente.")+" "+(_c?"Estad\xEDsticas an\xF3nimas con GoatCounter.":"Las estad\xEDsticas est\xE1n desactivadas.");var ld=fn("img");ld.src="./icons/logo.svg";ld.alt=Qn.name;ld.width=170;K("about").prepend(ld);var q1=fn("p");q1.textContent="Versi\xF3n "+Qn.version+" \xB7 CC BY-NC-ND 4.0 \xB7 Proyecto personal e independiente. CAD con replicad y OpenCascade.js, visualizaci\xF3n con three.js, RA con model-viewer, archivos con fflate y QR con QRCode for JavaScript.";K("about").append(q1);var Vm=Qn.name+"-design";function Xl(n){return{placements:n.id==="carcasa"?[xr()]:void 0,schema:1,id:n.id,values:pa(n),plate:"X1 / P1",bed:[256,256,256],rotation:0,tolerance:.2,nozzle:.4,layer:.2,material:"PLA"}}var ue=Xl(gn[0]);try{let n=localStorage.getItem(Vm);n&&(ue=ti(JSON.parse(n)))}catch{}var Um="Cotas3D-recarga",Fm;try{let n=JSON.parse(sessionStorage.getItem(Um));n&&(ue=ti(n.design),Fm=n.page),sessionStorage.removeItem(Um)}catch{}var Bm="",Kt=null,Ki=!1,na=!1,Hl=null,B1=null,mr=new Intl.NumberFormat("es-ES",{maximumFractionDigits:2}),Wl=null,Di=[],bs=[],Kn=0,ei=!1,zr=null,ql,Br=[],zm=null,X1=!1,sd,$t=o1(K("viewport")),po=new Worker("./js/engine.js",{type:"module"}),Wm=new Worker("./js/posturas.js",{type:"module"}),Cn=null,si=0,j1=!1,Nm=null;function zn(n){K("status").textContent=n}function fo(){if(!Pi?.guardarDiseno(ue))try{localStorage.setItem(Vm,JSON.stringify(ue))}catch{}}function Ss(){return en(ue.id,ue.values)}function Qi(n,e=!0){try{ti(n)}catch(t){return zn(t.message),!1}return Di.push(structuredClone(ue)),Di.length>40&&Di.shift(),bs=[],ue=n,Yl(e),!0}function D2(n){let e=structuredClone(ue);n(e),Qi(e)}function cd(n){jl("cotas"),od=null;let e=pa(n),{pieza_id:t,cad:i,revision_cad:r,cotas_cad:s,ultima_operacion:a,postura:o,...l}=ue;Qi({...l,placements:n.id==="carcasa"?[xr()]:void 0,id:n.id,values:e,rotation:0,drawing:{...ue.drawing,index:0,scale:"auto"}}),Bn("Dise\xF1o"),window.scrollTo(0,0)}var L2=t1(()=>ue,Qi,n=>{Ki=n,n?K("draftState").textContent="La ficha tiene cambios pendientes. Aplica los cambios para actualizar la pieza.":Kt||(K("draftState").textContent=""),Li()});for(let n of[en("libre"),...[...gn].sort((e,t)=>e.level-t.level)]){let e=fn("button");e.className="card",e.dataset.nivel=String(n.level);let t=fn("img");t.src="./icons/"+n.id+(["viga","puente","libre"].includes(n.id)?".svg":".png"),t.alt="";let i=fn("strong"),r=fn("span");i.textContent=n.name,r.textContent=n.id==="libre"?"Elige una base y a\xF1ade taladros, huecos, rejillas y bordes.":"Nivel "+n.level+" \xB7 "+n.goal,e.append(t,i,r),e.onclick=()=>cd(n),K("cards").append(e)}var od=null;function jl(n){K("dise\xF1o").dataset.panel=n,K("verCotas").setAttribute("aria-pressed",String(n==="cotas")),K("verVista").setAttribute("aria-pressed",String(n==="vista"))}K("panelCotas").addEventListener("focusin",n=>{n.target.matches("input,select")&&(od=n.target)});K("verCotas").onclick=()=>{jl("cotas"),od?.isConnected&&od.focus()};K("verVista").onclick=()=>{jl("vista"),K("panelVista").scrollIntoView({block:"start"})};K("nivel").onchange=()=>{for(let n of K("cards").children)n.hidden=!!K("nivel").value&&n.dataset.nivel!==K("nivel").value};function Y1(){Bn("Dise\xF1o"),K("destinos").open=!1,K("conexionCad").open=!0,K("codigoFreeCAD").focus()}K("conexionCabecera").onclick=Y1;K("elegir").onclick=()=>{Bn("Inicio"),K("nivel").focus()};K("dimensionar").onclick=()=>{jl("cotas"),(K("panelCotas").querySelector("[aria-invalid=true]")||K("fields").querySelector("input,select"))?.focus()};K("comprobar").onclick=()=>{Bn("C\xE1lculos"),K("nav-Ingenier\xEDa").focus()};K("irFabricacion").onclick=()=>{K("destinos").open=!1,Bn("Fabricaci\xF3n"),K("nav-Fabricaci\xF3n").focus()};K("irFreeCAD").onclick=Y1;K("irExportar").onclick=()=>{K("destinos").open=!1;let n=K("exports");(n.querySelector("button:not(:disabled)")||n.querySelector("summary")).focus()};K("example").onclick=()=>cd(gn[3]);K("gauge").onclick=()=>cd(gn.at(-1));for(let n=1;n<=10;n++)K("gap").add(new Option((n*.05).toFixed(2),(n*.05).toFixed(2)));K("bridge").onclick=()=>cd(gn.find(n=>n.id==="puente"));K("applyGap").onclick=()=>{try{Ev(+K("gap").value)}catch(n){zn(n.message);return}D2(n=>n.tolerance=+K("gap").value),zn("Holgura guardada en los ajustes del dise\xF1o.")};function ad(n,e,t,i,r){Kt||(Kt=structuredClone(ue)),i(Kt,t);for(let l of document.querySelectorAll(".field .field-error"))l.textContent="";for(let l of document.querySelectorAll(".field [aria-invalid]"))l.removeAttribute("aria-invalid");try{let l=typeof e.min=="number"?Bd(e,{...Kt,values:{...Kt.values,[e.id]:ue.values[e.id]}}):e.max;if(l<e.max&&t>l&&t!==ue.values[e.id])throw Error(e.label+". Valor introducido: "+mr.format(t)+". El m\xE1ximo es "+mr.format(l)+". "+tg(Kt));if(typeof e.min=="number"&&(!Number.isFinite(t)||t<e.min||t>e.max))throw Error(e.label+". Valor introducido: "+(n.value||"vac\xEDo")+". Intervalo permitido: "+mr.format(e.min)+" a "+mr.format(l)+"."+(e.motivo?" "+e.motivo+" Vale para la pieza apoyada en su base.":""));ti(Kt)}catch(l){let c=(l.campos?.includes(e.id)?e.id:l.campos?.find(u=>K("f-"+u)))||e.id;K("f-"+c)?.setAttribute("aria-invalid","true"),K("error-"+c)&&(K("error-"+c).textContent=l.message),K("draftState").textContent="Corrige la entrada. El visor conserva el \xFAltimo dise\xF1o v\xE1lido.",Li();return}let s=JSON.stringify(Kt)===JSON.stringify(ue);if(s&&(Kt=null),K("draftState").textContent=r||s?"":"Confirma la cota con Intro o al salir del campo.",Li(),!r||s)return;let a=Kt,o=["pcb","window","closure","insert","key","gland","fasten","vent","grille"].some(l=>ue.values[l]!==a.values[l])||ue.plate!==a.plate||ue.id==="libre"&&Ed(ue.values)!==Ed(a.values)||ue.id==="termica"&&k1(ue)!==k1(a);Qi(a,o)}var qm=new Map;function z1(n,e,t){let i=ue.values[n.id],r=Object.hasOwn(ue.values,n.id)&&typeof i=="number"&&Is(n)!=="deg",s=r?Bd(n,ue):n.max,a=r?eg(n,ue,s,i):n;e.min=n.min,e.max=s,t.min=Math.max(n.min,a.min),t.max=a.max,t.value=e.value}function Vl(n,e,t,i){let r=fn("div");r.className="field";let s=fn("label"),a=fn(e.choices?"select":"input");if(a.id="f-"+e.id,s.htmlFor=a.id,s.textContent=e.label,e.choices)for(let u of e.choices)a.add(new Option(u,u));else typeof t=="number"?(a.type="number",a.step=e.step):a.type="text";a.value=t;let o=()=>a.type==="number"?a.valueAsNumber:a.value,l=fn("small");l.id="error-"+e.id,l.className="field-error",l.setAttribute("aria-live","polite"),a.setAttribute("aria-describedby",l.id),r.append(s,a);let c;if(a.type==="number"){c=fn("input"),c.type="range",c.setAttribute("aria-label",e.label),c.setAttribute("aria-describedby",l.id),c.step=e.step,qm.set(e.id,()=>z1(e,a,c)),z1(e,a,c);let u=d=>{a.value=c.value,ad(a,e,a.valueAsNumber,i,d)};c.oninput=()=>u(!1),c.onchange=()=>u(!0),r.append(c)}if(a.oninput=()=>{c&&Number.isFinite(o())&&(c.value=o()),ad(a,e,o(),i,!1)},a.onchange=()=>ad(a,e,o(),i,!0),a.onkeydown=u=>{u.key==="Enter"&&Kt&&(u.preventDefault(),ad(a,e,o(),i,!0))},e.help){let u=fn("small");u.id="hint-"+e.id,u.textContent=e.help,r.append(u),a.setAttribute("aria-describedby",u.id+" "+l.id)}r.append(l),["height","outer","bore","flat"].includes(e.id)&&(r.onfocusin=()=>$t.highlight(e.id==="height"?"z":"x",Number(a.value))),n.append(r)}var ud=i1({host:K("fields"),getState:()=>ue,commit:Qi,field:Vl,marcar:$t.outline,avisar:zn}),k1=n=>{let{H0:e,stand:t}=Oi(n.values);return JSON.stringify([e,t,n.values.hold,fd(n.values,n.material)])};function N2(n,e){let{H0:t,stand:i}=Oi(ue.values),r=Math.ceil(t*10-1e-6)/10,s=Math.max(r,ue.values.boxH),a="Esta placa necesita "+mr.format(r)+" mm. Si pones m\xE1s, los apoyos, las pesta\xF1as y la ventana USB suben en proporci\xF3n."+(s>r?" Ahora los apoyos miden "+mr.format(Math.round(i*100)/100)+" mm.":"");Vl(n,{...e,min:r,label:e.label+" (mm)",help:a},s,(o,l)=>o.values.boxH=l<=r?e.min:l)}function G1(n){let e=fn("p");e.className="paso-aire",e.id="pasoAire",n.append(e),$1()}function $1(){let n=K("pasoAire");if(!n)return;let{tapa:e,paredes:t}=d0(ue.id,ue.id==="carcasa"?{...ue.values,width:vi(ue.placements,ue.values.margin,ue.values.wall).D}:ue.values);n.hidden=!e;let i=r=>mr.format(Math.round(r))+" mm\xB2";n.textContent="Paso de aire: "+i(e)+" en la tapa"+(t===void 0?".":" y "+i(t)+" en las paredes.")}var Om=new Set(["boardL"]);function O2(){L2();let n=Ss();K("guide5").hidden=n.level!==2&&n.level!==3,K("guide6").hidden=n.level!==4,K("pieceName").textContent=n.name,K("goal").textContent=n.goal,K("fields").replaceChildren(),K("settings").replaceChildren(),qm.clear();let e=K("fields");n.id==="libre"?ud.dibujar():$t.outline();let t={boardL:"Alojamiento del ESP32",sensorL:"Alojamiento del sensor",wall:"Paredes y c\xE1mara de aire",usbW:"Conectores y cableado",grille:"Ventilaci\xF3n",fasten:"Cierre y montaje"};for(let r of n.id==="libre"?[]:n.params.filter(s=>!(s.id==="glandD"&&ue.values.gland!=="Pasacables"||["boardT","tabW","tabT","tabHook"].includes(s.id)&&ue.values.hold!=="Pesta\xF1as"||s.id==="opening"&&ue.values.grille==="Texto"||s.id==="ventA"&&(ue.values.grille??ue.values.vent)!=="Ranuras"||["vent_text","ventSize"].includes(s.id)&&(ue.values.grille??ue.values.vent)!=="Texto"||["pilotD","pilotL"].includes(s.id)&&ue.values.fasten!=="M3 con insertos"||["screw","insert"].includes(s.id)&&ue.values.closure!=="Tornillos"||["insertD","insertL"].includes(s.id)&&(ue.values.closure!=="Tornillos"||ue.values.insert!=="Inserto t\xE9rmico")||n.id==="caja"&&["pitchX","pitchY","pilot","stand"].includes(s.id)&&ue.values.pcb!=="Cuatro postes"||s.id==="windowH"&&!ue.values.window||s.id==="keyW"&&ue.values.key!=="Chavetero"||s.id==="keyD"&&ue.values.key==="Circular"))){if(r.id==="boxH"){N2(e,r);continue}if(n.id==="termica"&&t[r.id]){let a=fn("details"),o=fn("summary");o.textContent=t[r.id],a.append(o),a.open=Om.has(r.id),a.ontoggle=()=>{a.isConnected&&(a.open?Om.add(r.id):Om.delete(r.id))},K("fields").append(a),e=a}r.id==="mount"&&["caja","carcasa"].includes(n.id)&&G1(e),Vl(e,{...r,label:r.label+(Is(r)==="mm"&&!r.label.includes("(mm)")?" (mm)":"")},ue.values[r.id],(a,o)=>a.values[r.id]=o);let s=r.id==="tabHook"&&fd(ue.values,ue.material);if(r.id==="wallA"&&G1(e),s){let a=fn("p");a.className="aviso-cota",a.id="avisoPestana",a.textContent=s,e.append(a)}}let i=[{id:"plate",label:"Impresora",choices:[...Object.keys(Bi),"Personalizada"]},{id:"rotation",label:"Giro en placa (\xB0)",min:0,max:360,step:5},{id:"tolerance",label:"Holgura diametral global (mm)",min:0,max:1,step:.05},{id:"material",label:"Material",choices:["PLA","PETG","ABS/ASA","TPU"]},{id:"layer",label:"Altura de capa (mm)",min:.05,max:.6,step:.01},{id:"nozzle",label:"Boquilla (mm)",choices:[.2,.4,.6,.8]}];for(let r of i)Vl(K("settings"),r,ue[r.id],(s,a)=>{s[r.id]=r.id==="nozzle"?Number(a):a,r.id==="plate"&&Bi[a]&&(s.bed=[...Bi[a]])});ue.plate==="Personalizada"&&["Ancho X","Fondo Y","Altura Z"].forEach((r,s)=>Vl(K("settings"),{id:"bed"+s,label:r+" (mm)",min:10,max:1e3,step:1},ue.bed[s],(a,o)=>a.bed[s]=o)),K("undo").disabled=!Di.length,K("redo").disabled=!bs.length}var Xm;function Li(){Xm?.(ue.pieza_id);let n=!!Kt||Ki||!ei;K("piezaCompartida").textContent=ue.pieza_id?"Pieza compartida \xB7 "+ue.pieza_id:"",K("recuperarCAD").hidden=!ue.pieza_id,K("recuperarCAD").disabled=n||na;for(let t of["makeShare","ficha","enviarFreeCAD"])K(t).disabled=n;K("enviarFreeCAD").disabled=n||K("enviarFreeCAD").dataset.enviando==="si",K("compatibilidadCad").textContent="El banco indica si puede recibir esta pieza con sus cotas. Si requiere STEP, podr\xE1s cancelar antes del env\xEDo.";for(let t of K("exports").querySelectorAll("[data-format]"))t.disabled=n||na||["3MF","ZIP","STL"].includes(t.dataset.format)&&!Cn||["3MF","ZIP"].includes(t.dataset.format)&&!X1;K("ar").disabled=n||!Cn;let e=Cn?.placas.length>1?" \xB7 placa "+(si+1)+" de "+Cn.placas.length:"";K("exports").querySelector('[data-format="3MF"]').textContent=e?"3MF"+e:"3MF (Bambu)"}function U2(n){let e=n.map(r=>Math.round(r*100)/100);K("envelope").textContent=e.map(r=>mr.format(r)).join(" \xD7 ")+" mm";let t=["Largo","Ancho","Alto"],i=[];B1===ue.id&&Hl&&e.forEach((r,s)=>{r!==Hl[s]&&i.push(t[s]+" "+mr.format(Hl[s])+" \u2192 "+mr.format(r)+" mm")}),K("delta").textContent=i.join(" \xB7 "),Hl=e,B1=ue.id}function F2(n){X1=!n.fuera.length;let e=n.cuerpos.length>1,t=n.cuerpos[n.fuera[0]],r=[n.fuera.length?(e?n.fuera.map(s=>n.cuerpos[s].nombre).join(", ")+": ":"La pieza ")+"no cabe en la cama de "+ue.bed.join(" \xD7 ")+" mm. "+(t.manual?"Vuelve a la postura recomendada, cambia las cotas o elige otra impresora.":"Cambia las cotas o la impresora."):n.placas.length>1?"Las piezas no caben juntas en la cama: se reparten en "+n.placas.length+" placas, con un archivo para cada una.":"",n.cuerpos.some(s=>s.texto.frases.includes(yc))&&yc].filter(Boolean).join(" ");K("avisoCama").textContent=r,K("avisoCama").hidden=!r,K("fit").textContent=r||"Cabe en el volumen nominal de la impresora, en la postura de \xABPara imprimir\xBB."}function Yl(n=!0){if(Kt=null,n&&(Ki=!1),K("draftState").textContent=Ki?"La ficha tiene cambios pendientes.":"",K("shareBox").hidden=!0,K("shareURL").value="",K("shareStatus").textContent=K("reportStatus").textContent="",K("phase5notes").textContent="",Tv(),om(),Yv(),Kn++,ei=!1,mo?.changed(),Li(),n){let e=/^f-/.test(document.activeElement?.id)&&document.activeElement.id;O2(),e&&K(e)?.focus({preventScroll:!0})}else{ue.id==="libre"&&ud.actualizar(),$1();for(let e of qm.values())e();K("undo").disabled=!Di.length,K("redo").disabled=!bs.length}K("envelope").textContent="Calculando\u2026",K("delta").textContent="",K("fit").textContent="Calculando\u2026",K("avisoCama").hidden=!0,zn("Preparando el s\xF3lido con OpenCascade\u2026"),po.postMessage({type:"build",rev:Kn,id:ue.id,values:ue.values,placements:ue.placements}),fo()}po.onmessage=({data:n})=>{if(n.type==="archiveSheets"){let e=Wl;if(Wl=null,!e)return;try{if(n.error||n.rev!==Kn)throw Error(n.error||"El dise\xF1o ha cambiado. Repite la descarga.");e.resolve(e.convert(n.projects))}catch(t){e.reject(t)}return}if(n.type==="drawing"){Ov(n);return}if(n.type==="step"&&zr){zr.resolve(n.blob),zr=null;return}if(n.type==="error"&&zr&&(zr.reject(Error(n.message)),zr=null),n.rev===Kn){if(n.type==="error"){ei=!1,K("envelope").textContent="Geometr\xEDa pendiente",K("draftState").textContent=n.message,Li(),zn(n.message);return}if(n.type==="mesh"){Br=n.meshes,zm={meshes:Br,volumen:n.volume,medida:n.medida};let e=$t.update(Br,ue);Cn=null,si=0,J1.esperar(),ue.id==="libre"&&ud.se\u00F1alar(),K("explodeLabel").hidden=Br.length<2,K("explode").checked=!1,K("section").value=100,$t.section(1),U2(n.medida&&ue.rotation%90===0?ue.rotation%180?[n.medida[1],n.medida[0],n.medida[2]]:n.medida:e),wv(ue,Br,fo),Nv(ue,Kn,Br.map(t=>t.name),t=>po.postMessage({type:"drawing",rev:Kn,index:t}),fo),$v(ue,Br,n.volume,fo),$t.references(ue),Q1(!0),K("phase5notes").textContent=ue.id==="termica"?"El bloque \xE1mbar representa el DevKit y el azul el sensor. Mide tu ejemplar antes de imprimir. Las tapas est\xE1n dispuestas para impresi\xF3n.":ue.id==="garita"?"Imprime los platos con la cara plana en la cama. Para el montaje, invi\xE9rtelos y orienta sus aleros hacia abajo.":ue.id==="carril"?"Engancha el clip en un tramo de carril suelto y verifica la retenci\xF3n en banco.":ue.id==="carcasa"?n1(ue).join(" "):ue.id==="engranaje"?y0(ue.values):"",ei=!0,mo?.changed(),Pi?.cambiado(),Li(),zn(Bm+"S\xF3lido listo \xB7 "+Ss().name),Bm=""}}};po.onerror=()=>{ei=!1,Li(),zn("No se ha podido iniciar el n\xFAcleo CAD. Comprueba que los archivos JS y WASM est\xE1n publicados y recarga.")};K("undo").onclick=()=>{Di.length&&(bs.push(ue),ue=Di.pop(),Yl())};K("redo").onclick=()=>{bs.length&&(Di.push(ue),ue=bs.pop(),Yl())};K("reset").onclick=()=>Qi(Xl(Ss()));for(let n of["Isom\xE9trica","Alzado","Planta","Perfil"]){let e=fn("button");e.textContent=n,e.onclick=()=>$t.setCamera(n),K("views").append(e)}K("explode").onchange=n=>$t.explode(n.target.checked);K("section").oninput=n=>$t.section(+n.target.value/100);K("transparent").onchange=n=>$t.transparent(n.target.checked);async function jm(n){if(n.size>1e7)throw Error("El archivo supera 10 MB.");let e=new Uint8Array(await n.arrayBuffer()),t=new TextDecoder().decode(e),i="";try{i=String(JSON.parse(t.replace(/^\uFEFF/,""))?.format??"")}catch{}if(t.slice(0,1024).includes("%PDF-")||i.startsWith("cotas3d-entrega-"))return Pi.abrirEntrega(D1(e));if(i.startsWith("cotas3d-tarea-"))return Pi.abrirTarea(Ul(t));if(i==="cotas3d-reto-1"){if(n.size>32e3)throw Error("El l\xEDmite del reto es 32 kB.");return mo.reto(so(JSON.parse(t.replace(/^\uFEFF/,""))))}if(n.size>1e5)throw Error("El archivo de dise\xF1o supera 100 kB.");Qi(hg(t)),Bn("Dise\xF1o")}K("import").onchange=async n=>{try{let e=n.target.files[0];e&&await jm(e)}catch(e){zn(e.message)}n.target.value=""};function Z1(n=lm){if(Wl)throw Error("Hay una descarga en curso.");return new Promise((e,t)=>{Wl={resolve:e,reject:t,convert:n},po.postMessage({type:"archiveSheets",rev:Kn})})}function km(){if(zr)throw Error("Ya hay una exportaci\xF3n STEP en curso.");return new Promise((n,e)=>{zr={resolve:n,reject:e},po.postMessage({type:"step",rev:Kn})})}for(let n of K("exports").querySelectorAll("[data-format]")){let e=n.dataset.format;n.onclick=async()=>{if(!(Kt||Ki||!ei||na)){na=!0,Li();try{$t.explode(!1),K("explode").checked=!1;let t=ue.id,i=Kn,r=Cn,s=r?.placas.length>1,a=u=>t+(s?"-placa-"+(u+1)+"-de-"+r.placas.length:""),o=t,l=new Blob([zd(ue)],{type:"application/json"}),c;if(e==="JSON")c=l;else if(e==="STL"||e==="3MF")c=(e==="STL"?Jp:Kp)($t.piezas(r,si)),o=a(si);else if(e==="STEP")c=await km();else{let u={[t+".json"]:l,...Object.fromEntries(r.placas.flatMap((f,p)=>[[a(p)+".stl",Jp($t.piezas(r,p))],[a(p)+".3mf",Kp($t.piezas(r,p))]])),[t+".step"]:await km()};if(Kn!==i)throw Error("El dise\xF1o ha cambiado. Repite la descarga.");let d=tm(ue,Ss());Object.assign(u,await Z1(f=>({...lm(f),"ficha-tecnica.pdf":nm(d,cm(f))}))),c=await mv(u)}i===Kn&&!Kt&&!Ki?(gi(c,o+"."+e.toLowerCase()),s&&o!==t&&B2(e)):zn("El dise\xF1o ha cambiado. Repite la descarga.")}catch(t){zn(t.message)}finally{na=!1,Li()}}}}K("ar").onclick=async()=>{try{await import(new URL("./vendor/model-viewer.min.js",document.baseURI).href);let n=document.querySelector("model-viewer"),e=Ss().level===1&&!["viga","puente","libre"].includes(ue.id)&&JSON.stringify(ue.values)===JSON.stringify(pa(Ss()))&&ue.rotation===0;$t.explode(!1),K("explode").checked=!1;let t=await pv($t.piezas(Cn,si));sd&&URL.revokeObjectURL(sd),sd=URL.createObjectURL(t),n.setAttribute("ar-modes",e?"webxr scene-viewer quick-look":"webxr quick-look"),n.src=e?"./models/"+ue.id+".glb":sd,K("arDialog").showModal(),K("arStatus").textContent="Comprobando compatibilidad\u2026",n.addEventListener("load",()=>{K("arStatus").textContent=n.canActivateAR?"Pulsa el bot\xF3n de RA del visor.":"Este dispositivo o navegador solo admite la vista 3D."},{once:!0})}catch(n){zn("No se ha podido abrir la realidad aumentada. "+n.message)}};K("close").onclick=()=>K("arDialog").close();var Gm;try{Gm=localStorage.getItem(Qn.name+"-theme")}catch{}document.body.classList.toggle("dark",Gm?Gm==="dark":matchMedia("(prefers-color-scheme:dark)").matches);K("theme").onclick=()=>{let n=document.body.classList.toggle("dark");try{localStorage.setItem(Qn.name+"-theme",n?"dark":"light")}catch{}};function Ym(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone}function $l(){K("install").hidden=!ql||Ym()}window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),ql=n,$l()});window.addEventListener("appinstalled",()=>{ql=null,$l()});matchMedia("(display-mode: standalone)").addEventListener("change",$l);K("install").onclick=async()=>{let n=ql;if(!(!n||Ym())){ql=null,$l();try{await n.prompt()}catch{K("installHelp").textContent="La instalaci\xF3n no est\xE1 disponible en este momento."}}};K("ficha").onclick=async()=>{if(!ei)return;let n=Kn;try{K("reportStatus").textContent="Preparando los planos y la ficha\u2026";let e=tm(ue,Ss()),t=await Z1(cm);if(n!==Kn)throw Error("Ha cambiado el dise\xF1o. Repite la descarga.");gi(nm(e,t),ue.id+"-ficha.pdf"),K("reportStatus").textContent="Ficha generada."}catch(e){K("reportStatus").textContent=e.message}};K("makeShare").onclick=()=>{try{let n=Fg(ue,document.baseURI);K("shareURL").value=n,K("shareBox").hidden=!1,K("shareQR").hidden=!1;try{Ac(K("shareQR"),n),K("shareStatus").textContent="Escanea el c\xF3digo o copia el enlace."}catch{K("shareQR").hidden=!0,K("shareStatus").textContent="El dise\xF1o supera la capacidad del QR. Puedes copiar el enlace."}}catch(n){K("shareBox").hidden=!0,K("shareStatus").textContent=n.message}};K("copyShare").onclick=async()=>{let n=K("shareURL");try{await navigator.clipboard.writeText(n.value),K("shareStatus").textContent="Enlace copiado."}catch{n.focus(),n.select(),K("shareStatus").textContent="Enlace seleccionado. Usa Copiar en el men\xFA del dispositivo."}};document.addEventListener("click",n=>{let e=n.target.closest?.("a[download]");e&&!e.href.startsWith("blob:")&&Ps("descarga-"+(e.pathname.split(".").pop()||"archivo"))});Ps("/");Ym()&&Ps("apertura-instalada");window.addEventListener("appinstalled",()=>Ps("instalacion"));var J1=og({host:K("panelVista"),cambiar:z2,verPlaca:n=>Zm(si+n),verZona:()=>{$t.explode(!1),K("explode").checked=!1,$t.setCamera("Debajo"),K("viewport").scrollIntoView({block:"center"})}}),K1=()=>{let{id:n,values:e,bed:t,rotation:i,postura:r,plate:s}=ue;return{id:n,values:e,bed:t,rotation:i,postura:r,plate:s}};function $m(n){try{(n||!Nm)&&(Nm=$0(ue.id,ue.values,Br)),e_(ag(Nm,K1()))}catch(e){zn("No se ha podido calcular la postura de impresi\xF3n. "+e.message)}}function Q1(n){if(j1){$m(n);return}Wm.postMessage({rev:Kn,diseno:K1(),...n?{mallas:Br.map(e=>({name:e.name,vertices:Float64Array.from(e.vertices),normals:Float32Array.from(e.normals),triangles:Uint32Array.from(e.triangles)}))}:{}})}Wm.onmessage=({data:n})=>{if(n.rev===Kn){if(n.error){$m(!0);return}e_(n)}};Wm.onerror=()=>{j1=!0,ei&&!Cn&&$m(!0)};function e_(n){Cn=n,si=Math.min(si,n.placas.length-1),F2(n),Zm(si)}function Zm(n){si=n,K("explode").checked=!1,$t.colocar(Cn,n),$t.section(+K("section").value/100),ue.id==="libre"&&ud.se\u00F1alar(),J1.mostrar(Cn,n),Zv(ue,Cn,n,$t.piezas(Cn,n)),Li(),Pi?.cambiado()}function B2(n){let e=Cn.placas.length,t=si+1<e;zn(n+" de la placa "+(si+1)+" de "+e+" descargado."+(t?" Se muestra la "+(si+2)+": desc\xE1rgala tambi\xE9n.":"")),t&&Zm(si+1)}function z2(n,e){let t=(ue.postura||[]).filter(s=>!n.includes(s.cuerpo)),{postura:i,...r}=ue;e&&t.push(...n.map(s=>({cuerpo:s,arriba:e}))),Di.push(structuredClone(ue)),Di.length>40&&Di.shift(),bs=[],ue=t.length?{...r,postura:t}:r,K("undo").disabled=!1,K("redo").disabled=!0,K("shareBox").hidden=!0,K("shareURL").value="",K("shareStatus").textContent="",fo(),Q1(!1)}mo=Kv({abrirArchivo:jm,getState:()=>ue,isValid:()=>ei&&!Kt&&!Ki,navigate:Bn,key:Qn.name,openAR:()=>K("ar").click(),start:(n,e)=>{let t=Xl(n);e&&(t.placements=[{component:structuredClone(ai.find(i=>i.id===e)),x:0,y:0,turn:0}]),Qi(t),Bn("Dise\xF1o"),window.scrollTo(0,0)}});function k2(){try{let n=localStorage.getItem(Vm);if(n)return ti(JSON.parse(n))}catch{}return Xl(gn[0])}function H1(n,e){try{n=ti(n)}catch{return!1}return e?Qi(n):(Di=[],bs=[],Hl=null,ue=n,Yl(),!0)}function G2(n){Bn("Dise\xF1o");let e=n.tipo==="soportes"||n.tipo==="medida";jl(e?"vista":"cotas");let t=n.tipo==="cota"||n.tipo==="opcion"?K("f-"+n.cota):n.tipo==="cabe"?K("f-plate"):n.tipo==="operaciones"?document.querySelector(".anadir-libre button"):n.tipo==="componente"?K("catalogue"):K(n.tipo==="soportes"?"paraImprimir":"dims");if(!t){zn("Esa cota aparece al activar la opci\xF3n de la que depende."),K("fields").scrollIntoView({block:"start"});return}for(let i=t.closest("details");i;i=i.parentElement.closest("details"))i.open=!0;t.scrollIntoView({block:e?"start":"center"}),e||t.focus({preventScroll:!0})}Pi=F1({host:K("tareas"),barra:K("tareaBarra"),cuenta:K("tareaCuenta"),navegar:Bn,estado:()=>ue,listo:()=>ei&&!Kt&&!Ki&&!!Cn,ponerDiseno:H1,volver:()=>H1(k2()),abrirArchivo:jm,irA:G2,save:gi,medidas:()=>ei&&zm?{...S1(ue,zm),...Cn?M1(Cn):{}}:null,foto:()=>($t.explode(!1),K("explode").checked=!1,$t.foto(960,720))});function t_(){if(location.hash==="#aula-descargas")return Bn("Descargas"),history.replaceState(null,"",location.pathname+location.search),!0;if(location.hash.startsWith("#t1="))try{return Pi.abrirTarea(y1(location.hash)),!0}catch(n){return history.replaceState(null,"",location.pathname+location.search),Pi.avisar(n.message),!0}try{let n=Bg(location.hash,Xl,ti);return n?(Pi.salir(),Qi(n),Bn("Dise\xF1o"),history.replaceState(null,"",location.pathname+location.search),!0):!1}catch{let n="Enlace de dise\xF1o no v\xE1lido. Puedes cargar un dise\xF1o JSON. ";return ei||(Bm=n),zn(n),!1}}$l();Pi.recuperar()||Yl();!t_()&&Object.values(Hm).flat().includes(Fm)&&Bn(Fm);window.addEventListener("hashchange",t_);K("moreExports").addEventListener("keydown",n=>{n.key==="Escape"&&(K("moreExports").open=!1,K("moreExports").querySelector("summary").focus())});document.addEventListener("pointerdown",n=>{K("moreExports").contains(n.target)||(K("moreExports").open=!1)});I2(Qn.version,()=>{if(document.activeElement?.matches("input,textarea,select,[contenteditable=true]")||Kt||Ki||na||Wl||zr||mo.active||Pi.ocupada||!ei||K("arDialog").open||Gl==="Calidad"||Gl==="C\xE1lculos"||Gl==="Plano"||K("resultadoFreeCAD").textContent==="Esperando a FreeCAD\u2026")return!1;try{return sessionStorage.setItem(Um,JSON.stringify({design:ue,page:Gl})),!0}catch{return!1}});var H2=P2(()=>{if(!ei||Kt||Ki)throw Error("Espera a que el s\xF3lido sea v\xE1lido.");return zd(ue)},Li,{step:km,actual(){return ue},pasaDeAntes:ng,identificar(){return ue.pieza_id||(ue.pieza_id=crypto.randomUUID(),ue.cad="freecad",V1()),ue.pieza_id},aceptar(n,e,t,i){if(ue.pieza_id!==n||Kt||Ki||na||!ei)return!1;let r=(c,u)=>c&&u&&[...new Set([...Object.keys(c),...Object.keys(u)])].every(d=>!Object.hasOwn(ue.values,d)&&ue.id!=="libre"||c[d]===u[d]);if(!r(ue.values,t))return!1;let s=e.parametros,a=e.valores_taller??{cols:s.columnas,rows:s.filas,pitch:s.paso_mm,bore:s.taladro_mm,sink:s.avellanado_mm,height:s.altura_mm},o=ue.id==="libre"?a:hc(Ss(),a);if(!r(ue.values,o)&&!i&&!r(ue.values,ue.cotas_cad))return!1;let l={...ue,values:o,revision_cad:e.revision,cotas_cad:{...o}};return r(ue.values,o)?(ue=l,V1(),!0):Qi(l)}});Xm=H2.avisar;Xm(ue.pieza_id);function V1(){fo(),Li()}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
