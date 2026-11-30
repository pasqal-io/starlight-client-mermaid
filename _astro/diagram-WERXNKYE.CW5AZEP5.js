import{p as T}from"./chunk-JWPE2WC7.BdgvkhC3.js";import{N as P,s as z,g as E,o as F,p as A,b as W,c as _,_ as k,O as v,P as N,x as L,l as B,S as M,k as O}from"./mermaid.core.Dbwbgpcd.js";import{p as Y}from"./cynefin-EF2NZ3EQ.vVsutR2J.js";import"./preload-helper.bs8D9AN2.js";var I=P.packet,$=class{constructor(){this.packet=[],this.setAccTitle=z,this.getAccTitle=E,this.setDiagramTitle=F,this.getDiagramTitle=A,this.getAccDescription=W,this.setAccDescription=_}static{k(this,"PacketDB")}getConfig(){const t=v({...I,...N().packet});return t.showBits&&(t.paddingY+=10),t}getPacket(){return this.packet}pushWord(t){t.length>0&&this.packet.push(t)}clear(){L(),this.packet=[]}},j=1e4,G=k((t,e)=>{T(t,e);let r=-1,s=[],o=1;const{bitsPerRow:l}=e.getConfig();for(let{start:a,end:i,bits:d,label:g}of t.blocks){if(a!==void 0&&i!==void 0&&i<a)throw new Error(`Packet block ${a} - ${i} is invalid. End must be greater than start.`);if(a??=r+1,a!==r+1)throw new Error(`Packet block ${a} - ${i??a} is not contiguous. It should start from ${r+1}.`);if(d===0)throw new Error(`Packet block ${a} is invalid. Cannot have a zero bit field.`);for(i??=a+(d??1)-1,d??=i-a+1,r=i,B.debug(`Packet block ${a} - ${r} with label ${g}`);s.length<=l+1&&e.getPacket().length<j;){const[c,p]=H({start:a,end:i,bits:d,label:g},o,l);if(s.push(c),c.end+1===o*l&&(e.pushWord(s),s=[],o++),!p)break;({start:a,end:i,bits:d,label:g}=p)}}e.pushWord(s)},"populate"),H=k((t,e,r)=>{if(t.start===void 0)throw new Error("start should have been set during first phase");if(t.end===void 0)throw new Error("end should have been set during first phase");if(t.start>t.end)throw new Error(`Block start ${t.start} is greater than block end ${t.end}.`);if(t.end+1<=e*r)return[t,void 0];const s=e*r-1,o=e*r;return[{start:t.start,end:s,label:t.label,bits:s-t.start},{start:o,end:t.end,label:t.label,bits:t.end-o}]},"getNextFittingBlock"),C={parser:{yy:void 0},parse:k(async t=>{const e=await Y("packet",t),r=C.parser?.yy;if(!(r instanceof $))throw new Error("parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");B.debug(e),G(e,r)},"parse")},K=k((t,e,r,s)=>{const o=s.db,l=o.getConfig(),{rowHeight:a,paddingY:i,bitWidth:d,bitsPerRow:g}=l,c=o.getPacket(),p=o.getDiagramTitle(),b=a+i,n=b*(c.length+1)-(p?0:a),h=d*g+2,f=M(e);f.attr("viewBox",`0 0 ${h} ${n}`),O(f,n,h,l.useMaxWidth);for(const[x,u]of c.entries())U(f,u,x,l);f.append("text").text(p).attr("x",h/2).attr("y",n-b/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),U=k((t,e,r,{rowHeight:s,paddingX:o,paddingY:l,bitWidth:a,bitsPerRow:i,showBits:d,bitOrder:g})=>{const c=t.append("g"),p=r*(s+l)+l,b=g==="descending";for(const n of e){const h=n.end-n.start+1,f=n.start%i,u=(b?i-f-h:f)*a+1,m=h*a-o;if(c.append("rect").attr("x",u).attr("y",p).attr("width",m).attr("height",s).attr("class","packetBlock"),c.append("text").attr("x",u+m/2).attr("y",p+s/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(n.label),!d)continue;const[S,D]=b?[n.end,n.start]:[n.start,n.end],w=h===1,y=p-2;c.append("text").attr("x",u+(w?m/2:0)).attr("y",y).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",w?"middle":"start").text(S),w||c.append("text").attr("x",u+m).attr("y",y).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(D)}},"drawWord"),X={draw:K},q={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},J=k(({packet:t}={})=>{const e=v(q,t);return`
	.packetByte {
		font-size: ${e.byteFontSize};
	}
	.packetByte.start {
		fill: ${e.startByteColor};
	}
	.packetByte.end {
		fill: ${e.endByteColor};
	}
	.packetLabel {
		fill: ${e.labelColor};
		font-size: ${e.labelFontSize};
	}
	.packetTitle {
		fill: ${e.titleColor};
		font-size: ${e.titleFontSize};
	}
	.packetBlock {
		stroke: ${e.blockStrokeColor};
		stroke-width: ${e.blockStrokeWidth};
		fill: ${e.blockFillColor};
	}
	`},"styles"),tt={parser:C,get db(){return new $},renderer:X,styles:J};export{tt as diagram};
