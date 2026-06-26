import { useState } from "react";

const YOYO_LOGO    = "data:image/png;base64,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";
const YOYO_LOGO_B64 = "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";

function calcFin(rate, whtPct, vatReg) {
  const r = parseFloat(rate)||0, p = parseFloat(whtPct)||0;
  const gross = p > 0 ? r/(1-p/100) : r;
  const wht = gross - r;
  const vat = vatReg ? gross*0.12 : 0;
  return { gross, wht, net:r, vat, total:gross+vat };
}
const fmt = n => "\u20b1"+Number(n).toLocaleString("en-PH",{minimumFractionDigits:2});
const fmtDate = d => { try{ return new Date(d).toLocaleDateString("en-PH",{year:"numeric",month:"long",day:"numeric"}); }catch{ return d; } };

// ── DOCX helpers ─────────────────────────────────────────────────────────────
function escX(s){ return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;"); }
function wr(text,{bold=false,underline=false,font="Cambria",sz=22}={}){
  let rpr=`<w:rFonts w:ascii="${font}" w:hAnsi="${font}"/><w:sz w:val="${sz}"/>`;
  if(bold)rpr+="<w:b/>";
  if(underline)rpr+='<w:u w:val="single"/>';
  return `<w:r><w:rPr>${rpr}</w:rPr><w:t xml:space="preserve">${escX(text)}</w:t></w:r>`;
}
function wp(runs,{align,indent,after=120}={}){
  let ppr=`<w:spacing w:after="${after}"/>`;
  ppr+=`<w:jc w:val="${align||"both"}"/>`;
  if(indent)ppr+=`<w:ind w:left="${indent}"/>`;
  return `<w:p><w:pPr>${ppr}</w:pPr>${runs}</w:p>`;
}
function wbullet(text,bold=false){
  return `<w:p><w:pPr><w:ind w:left="1080" w:hanging="360"/><w:spacing w:after="80"/></w:pPr>${wr("\u2022  ")}${wr(text,{bold})}</w:p>`;
}
function wsig(name,company="",title=""){
  return [
    wp(wr("_________________________________"),{after:40}),
    wp(wr(name,{bold:true}),{after:40}),
    company?wp(wr(company,{bold:true}),{after:40}):"",
    title?wp(wr(title),{after:160}):"",
  ].join("");
}
function wfinRow(label,value,bold=false,shade="FFFFFF"){
  const b=bold?"<w:b/>":"";
  const fn=`<w:rFonts w:ascii="Cambria" w:hAnsi="Cambria"/><w:sz w:val="22"/>${b}`;
  return `<w:tr>
    <w:tc><w:tcPr><w:tcW w:w="4680" w:type="dxa"/><w:shd w:val="clear" w:fill="${shade}"/></w:tcPr>
      <w:p><w:pPr><w:spacing w:after="60"/></w:pPr><w:r><w:rPr>${fn}</w:rPr><w:t xml:space="preserve">${escX(label)}</w:t></w:r></w:p></w:tc>
    <w:tc><w:tcPr><w:tcW w:w="4680" w:type="dxa"/><w:shd w:val="clear" w:fill="${shade}"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="right"/><w:spacing w:after="60"/></w:pPr><w:r><w:rPr>${fn}</w:rPr><w:t>${escX(value)}</w:t></w:r></w:p></w:tc>
  </w:tr>`;
}

// Image run for logo in docx (uses relationship rId1)
function wImgRun(widthEmu, heightEmu){
  return `<w:r><w:rPr/><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${widthEmu}" cy="${heightEmu}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="1" name="logo" descr="YOYO Logo"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="1" name="logo"/><pic:cNvPicPr><a:picLocks noChangeAspect="1" noChangeArrowheads="1"/></pic:cNvPicPr></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr bwMode="auto"><a:xfrm><a:off x="0" y="0"/><a:ext cx="${widthEmu}" cy="${heightEmu}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
}

const YOYO_SIGS=[
  {name:"Bryan Phillip L. Cabral",company:"YOYO Philippines Inc.",title:"Sr. Business Development Manager"},
  {name:"Jim Morris Sarmiento",   company:"YOYO Philippines Inc.",title:"Deputy Regional Sales Director"},
];

function generateDocXml(rec){
  const fin=calcFin(rec.rate,rec.whtPct,rec.vatRegistered);
  const pct=parseFloat(rec.whtPct)||0;
  const deliverables=(rec.deliverables||[]).filter(d=>String(d).trim());
  const finRows=[
    wfinRow("DIGITAL CONTENT CREATOR RATE",fmt(rec.rate)),
    wfinRow(`GROSS OF WHT (${pct}%)`,fmt(fin.gross)),
    wfinRow("LESS WHT",`(${fmt(fin.wht)})`),
    ...(rec.vatRegistered?[wfinRow("ADD VAT (12%)",fmt(fin.vat))]:[]),
    wfinRow("NET AMOUNT DUE",fmt(fin.net),true,"D9D9D9"),
  ];
  const sigs=[
    wsig(rec.sigKol||rec.kol,"Digital Content Creator"),
    ...(rec.sigBrand?[wsig(rec.sigBrand,rec.brand,"Authorized Representative")]:[]),
    ...YOYO_SIGS.map(s=>wsig(s.name,s.company,s.title)),
  ];

  // Logo: 600x115px → EMU (1px = 9144 EMU at 96dpi)
  // Scale to ~5cm wide: 1800000 EMU wide, proportional height
  const logoW=1800000, logoH=Math.round(1800000*115/600);

  // Header: two-column table (logo left, address right)
  const headerTable=`<w:tbl>
    <w:tblPr><w:tblW w:w="9360" w:type="dxa"/><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="single" w:sz="6" w:color="000000"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders><w:tblLook w:val="0000"/></w:tblPr>
    <w:tblGrid><w:gridCol w:w="3600"/><w:gridCol w:w="5760"/></w:tblGrid>
    <w:tr>
      <w:tc><w:tcPr><w:tcW w:w="3600" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>
        <w:p><w:pPr><w:spacing w:after="0"/></w:pPr>${wImgRun(logoW,logoH)}</w:p>
      </w:tc>
      <w:tc><w:tcPr><w:tcW w:w="5760" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>
        ${wp(wr("YOYO Philippines, Inc.",{bold:true,font:"Arial",sz:16}),{align:"right",after:40})}
        ${wp(wr("11th Floor, SM Aura Premier Office Tower,",{font:"Arial",sz:16}),{align:"right",after:20})}
        ${wp(wr("26th Street corner McKinley Parkway,",{font:"Arial",sz:16}),{align:"right",after:20})}
        ${wp(wr("Fort Bonifacio, BGC, Taguig City",{font:"Arial",sz:16}),{align:"right",after:20})}
        ${wp(wr("Telephone No. (02) 809-7492",{font:"Arial",sz:16}),{align:"right",after:0})}
      </w:tc>
    </w:tr>
  </w:tbl>`;

  const body=[
    headerTable,
    wp("",{after:160}),
    wp(wr("MEMORANDUM OF AGREEMENT",{bold:true,sz:24}),{align:"center",after:200}),
    wp(wr("This Memorandum of Agreement is made and entered into this ")+wr(fmtDate(rec.date),{bold:true})+wr(' (the \u201cEffective Date\u201d) by and among:'),{after:120}),
    wp(wr(rec.kol,{bold:true})+wr(", with residential address at ")+wr(rec.address||"[address]")+wr(', hereinafter referred to as \u201c')+wr("Digital Content Creator",{bold:true})+wr('\u201d.'),{after:120}),
    wp(wr("mWorks Philippines Inc.",{bold:true})+wr(', with office address at 21/F Picadilly Star Bldg., 4th St. Fort Bonifacio, Taguig City, referred to as \u201c')+wr("GOAT",{bold:true})+wr('\u201d; and'),{after:120}),
    wp(wr("YOYO Philippines Inc.",{bold:true})+wr(', with office address at 11th Floor, SM Aura Office Tower, 26th Street corner McKinley Parkway, Fort Bonifacio, BGC, Taguig City, Metro Manila, hereinafter referred to as \u201c')+wr("YOYO",{bold:true})+wr(', the owner of the influencer marketing platform \u201cPopStar\u201d and the Digital Marketing agency, representing YOYO Philippines Inc.'),{after:200}),
    wp(wr("WITNESSETH: That",{bold:true}),{align:"center",after:120}),
    wp(wr("Whereas the following agreement has been confirmed between the three Parties for the ")+wr(rec.campaign||"[Campaign]",{bold:true})+wr("."),{after:120}),
    wp(wr("NOW THEREFORE, for and in consideration of the foregoing premises and terms and conditions hereinafter set forth, the Parties hereto agree as follows:"),{after:200}),
    wp(wr("From DIGITAL CONTENT CREATOR",{bold:true,underline:true}),{after:80}),
    wp(wr(`GOAT\u2019s coordinated Scope of Work and deliverables for the ${rec.campaign||"[Campaign]"}:`),{indent:360,after:80}),
    ...deliverables.map(d=>wbullet(d,true)),
    wp(wr("The evaluation and acceptance of deliverables are a direct matter between GOAT and Digital Content Creator."),{indent:360,after:200}),
    wp(wr("From YOYO PHILIPPINES INC/POPSTAR PHILIPPINES",{bold:true,underline:true}),{after:80}),
    wp(wr("YOYO to provide the total fee to Digital Content Creator as follows:"),{indent:360,after:120}),
    `<w:tbl><w:tblPr><w:tblW w:w="9360" w:type="dxa"/><w:tblBorders><w:top w:val="single" w:sz="4" w:color="999999"/><w:left w:val="single" w:sz="4" w:color="999999"/><w:bottom w:val="single" w:sz="4" w:color="999999"/><w:right w:val="single" w:sz="4" w:color="999999"/><w:insideH w:val="single" w:sz="4" w:color="999999"/><w:insideV w:val="single" w:sz="4" w:color="999999"/></w:tblBorders></w:tblPr><w:tblGrid><w:gridCol w:w="4680"/><w:gridCol w:w="4680"/></w:tblGrid>${wfinRow("","TOTAL",true,"D9D9D9")}${finRows.join("")}</w:tbl>`,
    wp("",{after:80}),
    wp(wr("Payment will be given ")+wr(`${rec.paymentDays||60} days`,{bold:true})+wr(" after completion of content deliverables, upon receipt of a signed PopStar Memorandum of Agreement, and upon receipt of a Service Invoice from the Digital Content Creator."),{indent:360,after:120}),
    wp(wr("Final Withholding Tax (WHT) and Value-Added Tax (VAT) shall be determined upon verification of the submitted BIR Form 2303 (Certificate of Registration) and official Service Invoice or any valid documents."),{indent:360,after:200}),
    wp(wr("TERMS AND CONDITIONS:",{bold:true}),{after:80}),
    wbullet("All discussions, clarifications, and agreements regarding the scope of work, project deliverables, and any related specifications shall be directly between GOAT and the Digital Content Creator."),
    wbullet("YOYO\u2019s main liability and responsibility under this Memorandum of Agreement shall be limited to the timely payment for the specific Deliverables as explicitly defined herein. No other financial or non-financial obligation, commitment, or responsibility shall be implied or binding upon YOYO."),
    wbullet("Deliverables are deemed complete solely upon official approval from GOAT to YOYO. Payment processing will only commence following the receipt of this approval."),
    wp("",{after:160}),
    wp(wr("Signed by:"),{after:80}),
    ...sigs,
    `<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr>`,
  ].join("");

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:wpc="http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas" xmlns:cx="http://schemas.microsoft.com/office/drawing/2014/chartex" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:wp14="http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml" xmlns:w15="http://schemas.microsoft.com/office/word/2012/wordml" xmlns:w16cex="http://schemas.microsoft.com/office/word/2018/wordml/cex" xmlns:w16cid="http://schemas.microsoft.com/office/word/2016/wordml/cid" xmlns:w16="http://schemas.microsoft.com/office/word/2018/wordml" xmlns:w16sdtdh="http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash" xmlns:w16se="http://schemas.microsoft.com/office/word/2015/wordml/symex" xmlns:wpg="http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" xmlns:wpi="http://schemas.microsoft.com/office/word/2010/wordprocessingInk" xmlns:wne="http://schemas.microsoft.com/office/word/2006/wordml" xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture" mc:Ignorable="w14 w15 w16se w16cid w16 w16cex w16sdtdh wp14"><w:body>${body}</w:body></w:document>`;
}

// ── ZIP builder ───────────────────────────────────────────────────────────────
function u16(n){return[n&255,(n>>8)&255];}
function u32(n){return[n&255,(n>>8)&255,(n>>16)&255,(n>>24)&255];}
function crc32b(bytes){let c=0xFFFFFFFF;for(let i=0;i<bytes.length;i++){c^=bytes[i];for(let j=0;j<8;j++)c=c&1?(c>>>1)^0xEDB88320:c>>>1;}return(c^0xFFFFFFFF)>>>0;}
function buildDocx(textFiles, binaryFiles={}){
  const enc=new TextEncoder();
  let local=[],central=[],off=0;
  const allFiles=[...Object.entries(textFiles).map(([n,c])=>[n,enc.encode(c)]), ...Object.entries(binaryFiles).map(([n,c])=>[n,c])];
  for(const [name,data] of allFiles){
    const nb=Array.from(enc.encode(name));
    const db=Array.from(data);
    const crc=crc32b(db);
    const lh=[0x50,0x4b,0x03,0x04,20,0,0,0,0,0,0,0,0,0,...u32(crc),...u32(db.length),...u32(db.length),...u16(nb.length),0,0,...nb];
    central.push({nb,db,crc,off,len:db.length});
    local.push(...lh,...db);
    off+=lh.length+db.length;
  }
  let cd=[];
  for(const e of central){cd.push(0x50,0x4b,0x01,0x02,20,0,20,0,0,0,0,0,0,0,0,0,...u32(e.crc),...u32(e.len),...u32(e.len),...u16(e.nb.length),0,0,0,0,0,0,0,0,0,0,...u32(e.off),...e.nb);}
  const cdSize=cd.length,cdOff=off;
  const eocd=[0x50,0x4b,0x05,0x06,0,0,0,0,...u16(central.length),...u16(central.length),...u32(cdSize),...u32(cdOff),0,0];
  const all=new Uint8Array([...local,...cd,...eocd]);
  let bin="";for(let i=0;i<all.length;i++)bin+=String.fromCharCode(all[i]);
  return btoa(bin);
}

function b64ToBytes(b64){
  const bin=atob(b64); const bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  return bytes;
}

function downloadDocx(rec){
  const docXml=generateDocXml(rec);
  const textFiles={
    "[Content_Types].xml":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/></Types>`,
    "_rels/.rels":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
    "word/document.xml":docXml,
    "word/_rels/document.xml.rels":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/></Relationships>`,
    "word/settings.xml":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>`,
  };
  const binaryFiles={"word/media/logo.png":b64ToBytes(YOYO_LOGO_B64)};
  const b64=buildDocx(textFiles,binaryFiles);
  const a=document.createElement("a");
  a.href="data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,"+b64;
  a.download=`MOA_${(rec.kol||"document").replace(/\s+/g,"_")}.docx`;
  document.body.appendChild(a);a.click();document.body.removeChild(a);
}

// ── PDF: open clean HTML in new tab → user saves as PDF ───────────────────────
function openPdfTab(rec){
  const fin=calcFin(rec.rate,rec.whtPct,rec.vatRegistered);
  const pct=parseFloat(rec.whtPct)||0;
  const finRows=[
    ["DIGITAL CONTENT CREATOR RATE",fmt(rec.rate),false],
    [`GROSS OF WHT (${pct}%)`,fmt(fin.gross),false],
    ["LESS WHT",`(${fmt(fin.wht)})`,false],
    ...(rec.vatRegistered?[["ADD VAT (12%)",fmt(fin.vat),false]]:[]),
    ["NET AMOUNT DUE",fmt(fin.net),true],
  ];
  const allSigs=[
    {name:rec.sigKol||rec.kol,role:"Digital Content Creator",company:""},
    ...(rec.sigBrand?[{name:rec.sigBrand,role:"Authorized Representative",company:rec.brand}]:[]),
    ...YOYO_SIGS.map(s=>({name:s.name,role:s.title,company:s.company})),
  ];
  const deliverables=(rec.deliverables||[]).filter(d=>String(d).trim());

  const html=`<!DOCTYPE html><html><head><meta charset="UTF-8"/>
<title>MOA - ${rec.kol||""}</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;}
  body{font-family:"Cambria",Times,serif;font-size:11pt;color:#000;background:#fff;padding:72px 80px;}
  .header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1.5px solid #000;padding-bottom:12px;margin-bottom:20px;}
  .header img{height:40px;width:auto;}
  .header-address{text-align:right;font-family:Arial,Helvetica,sans-serif;font-size:9pt;line-height:1.7;}
  .header-address strong{font-size:10pt;}
  h1{text-align:center;font-size:13pt;font-weight:700;letter-spacing:.5px;margin:18px 0 16px;}
  p{margin-bottom:9px;line-height:1.75;text-align:justify;}
  .center{text-align:center;font-weight:700;margin:14px 0;}
  .underline-heading{font-weight:700;text-decoration:underline;margin:14px 0 6px;}
  .indent{padding-left:28px;}
  ul{padding-left:64px;margin-bottom:10px;list-style-type:disc;}
  ul li{font-weight:700;margin-bottom:3px;line-height:1.7;}
  table{width:100%;border-collapse:collapse;font-size:11pt;margin-bottom:12px;}
  th,td{padding:5px 10px;border:1px solid #999;}
  th{background:#d9d9d9;font-weight:700;}
  .total-row{background:#d9d9d9;font-weight:700;}
  .sig-grid{display:grid;grid-template-columns:1fr 1fr;gap:32px 48px;margin-top:20px;}
  .sig-line{border-bottom:1px solid #000;padding-top:40px;margin-bottom:6px;}
  .sig-name{font-weight:700;font-size:11pt;}
  .sig-co{font-weight:700;font-size:10pt;}
  .sig-role{font-size:10pt;color:#333;}
  @media print{body{padding:0;} @page{margin:2cm 2.2cm;size:A4;}}
  .no-print{position:fixed;top:0;left:0;right:0;background:#2c2c2c;color:#fff;padding:10px 24px;display:flex;align-items:center;justify-content:space-between;font-family:Arial,sans-serif;font-size:13px;z-index:999;}
  .no-print button{background:#fff;color:#1a1d23;border:none;padding:6px 16px;border-radius:6px;font-weight:700;cursor:pointer;font-size:13px;}
  @media print{.no-print{display:none;}body{padding-top:0;}}
  .page{margin-top:52px;}
</style>
</head><body onload="setTimeout(()=>window.print(),400)">
<div class="no-print">
  <span>📄 MOA — ${rec.kol||""} &nbsp;|&nbsp; Use Ctrl/Cmd+P → Save as PDF</span>
  <button onclick="window.print()">🖨 Save as PDF</button>
</div>
<div class="page">
<div class="header">
  <img src="${YOYO_LOGO}" alt="YOYO Philippines"/>
  <div class="header-address">
    <strong>YOYO Philippines, Inc.</strong><br/>
    11th Floor, SM Aura Premier Office Tower,<br/>
    26th Street corner McKinley Parkway,<br/>
    Fort Bonifacio, BGC, Taguig City<br/>
    Telephone No. (02) 809-7492
  </div>
</div>
<h1>MEMORANDUM OF AGREEMENT</h1>
<p>This Memorandum of Agreement is made and entered into this <strong>${fmtDate(rec.date)}</strong> (the "Effective Date") by and among:</p>
<p><strong>${rec.kol||""}</strong>, with residential address at ${rec.address||"[address]"}, hereinafter referred to as "<strong>Digital Content Creator</strong>".</p>
<p><strong>mWorks Philippines Inc.</strong>, with office address at 21/F Picadilly Star Bldg., 4th St. Fort Bonifacio, Taguig City, referred to as <strong>"GOAT"</strong>; and</p>
<p><strong>YOYO Philippines Inc.</strong>, with office address at 11th Floor, SM Aura Office Tower, 26th Street corner McKinley Parkway, Fort Bonifacio, BGC, Taguig City, Metro Manila, hereinafter referred to as <strong>"YOYO"</strong>, the owner of the influencer marketing platform "PopStar" and the Digital Marketing agency, representing YOYO Philippines Inc.</p>
<p class="center"><strong>WITNESSETH: That</strong></p>
<p>Whereas the following agreement has been confirmed between the three Parties for the <strong>${rec.campaign||"[Campaign]"}</strong>.</p>
<p>NOW THEREFORE, for and in consideration of the foregoing premises and terms and conditions hereinafter set forth, the Parties hereto agree as follows:</p>
<p class="underline-heading">From DIGITAL CONTENT CREATOR</p>
<p class="indent">GOAT's coordinated Scope of Work and deliverables for the ${rec.campaign||"[Campaign]"}:</p>
<ul>${deliverables.map(d=>`<li>${d}</li>`).join("")}</ul>
<p class="indent">The evaluation and acceptance of deliverables are a direct matter between GOAT and Digital Content Creator.</p>
<p class="underline-heading">From YOYO PHILIPPINES INC/POPSTAR PHILIPPINES</p>
<p class="indent">YOYO to provide the total fee to Digital Content Creator as follows:</p>
<table><thead><tr><th></th><th style="text-align:right">TOTAL</th></tr></thead>
<tbody>${finRows.map(([l,v,b])=>`<tr class="${b?"total-row":""}"><td>${l}</td><td style="text-align:right">${v}</td></tr>`).join("")}</tbody></table>
<p class="indent">Payment will be given <strong>${rec.paymentDays||60} days</strong> after completion of content deliverables, upon receipt of a signed PopStar Memorandum of Agreement, and upon receipt of a Service Invoice from the Digital Content Creator.</p>
<p class="indent">Final Withholding Tax (WHT) and Value-Added Tax (VAT) shall be determined upon verification of the submitted BIR Form 2303 (Certificate of Registration) and official Service Invoice or any valid documents.</p>
<p class="underline-heading" style="text-decoration:none;font-weight:700">TERMS AND CONDITIONS:</p>
<ul style="font-weight:400;list-style-type:disc">
  <li style="font-weight:400">All discussions, clarifications, and agreements regarding the scope of work, project deliverables, and any related specifications shall be directly between GOAT and the Digital Content Creator.</li>
  <li style="font-weight:400">YOYO's main liability and responsibility under this Memorandum of Agreement shall be limited to the timely payment for the specific Deliverables as explicitly defined herein. No other financial or non-financial obligation, commitment, or responsibility shall be implied or binding upon YOYO.</li>
  <li style="font-weight:400">Deliverables are deemed complete solely upon official approval from GOAT to YOYO. Payment processing will only commence following the receipt of this approval.</li>
</ul>
<p>Signed by:</p>
<div class="sig-grid">
${allSigs.map(s=>`<div><div class="sig-line"></div><div class="sig-name">${s.name}</div>${s.company?`<div class="sig-co">${s.company}</div>`:""}<div class="sig-role">${s.role}</div></div>`).join("")}
</div>
</div>
</body></html>`;

  // Encode as base64 data URI so it works in sandboxed environments
  const b64html = btoa(unescape(encodeURIComponent(html)));
  const a = document.createElement("a");
  a.href = "data:text/html;base64," + b64html;
  a.download = `MOA_${(rec.kol||"document").replace(/\s+/g,"_")}_print.html`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
}

// ── Sample data ───────────────────────────────────────────────────────────────
const SAMPLES=[
  {id:1,kol:"Angela Reyes",brand:"L'Oréal PH",campaign:"Summer Glow 2025",date:"2025-06-01",status:"Generated",rate:45000,whtPct:10,vatRegistered:false,deliverables:["2 Instagram Reels","3 Stories","1 TikTok video"],address:"123 Makati Ave, Makati City",sigBrand:"",sigKol:"Angela Reyes",paymentDays:60},
  {id:2,kol:"Marco Santos",brand:"Unilever PH",campaign:"Fresh Start Q3",date:"2025-05-15",status:"Pending Review",rate:30000,whtPct:15,vatRegistered:true,deliverables:["3 YouTube videos","2 Instagram posts"],address:"456 BGC, Taguig City",sigBrand:"Jose Dela Cruz, Brand Director",sigKol:"Marco Santos",paymentDays:60},
];
const STATUS_C={
  "Generated":{bg:"#e8f5f0",text:"#1a6b4a",dot:"#2ecc71"},
  "Pending Review":{bg:"#fff8e6",text:"#7a5a00",dot:"#f39c12"},
  "Draft":{bg:"#f0f2f5",text:"#5a6272",dot:"#aab2c0"},
};

// ── App ───────────────────────────────────────────────────────────────────────
const SITE_PASSWORD = "2026YOYOBD";

export default function App(){
  // ── All hooks at top (React rules of hooks) ───────────────────────────────
  const [authed,   setAuthed]   = useState(sessionStorage.getItem("moa_auth")==="1");
  const [pwInput,  setPwInput]  = useState("");
  const [pwError,  setPwError]  = useState(false);
  const [page,     setPage]     = useState("landing");
  const [records,  setRecords]  = useState(SAMPLES);
  const [preview,  setPreview]  = useState(null);
  const [printMode,setPrintMode]= useState(false);
  const [form,     setForm]     = useState({kol:"",address:"",effectiveDate:"",brand:"",campaign:"",deliverables:["","",""],rate:"",whtPct:"10",vatRegistered:false,sigBrand:"",sigKol:"",paymentDays:"60"});
  const [submitted,setSubmitted]= useState(false);

  const fin = calcFin(form.rate, form.whtPct, form.vatRegistered);

  function handleLogin() {
    if (pwInput === SITE_PASSWORD) {
      sessionStorage.setItem("moa_auth","1");
      setAuthed(true); setPwError(false);
    } else {
      setPwError(true); setPwInput("");
    }
  }

  function logout() {
    sessionStorage.removeItem("moa_auth");
    setAuthed(false); setPwInput(""); setPwError(false);
  }

  function submit(){
    if(!form.kol||!form.rate)return;
    const f=calcFin(form.rate,form.whtPct,form.vatRegistered);
    const rec={id:records.length+1,...form,date:form.effectiveDate||new Date().toISOString().slice(0,10),status:"Pending Review",rate:parseFloat(form.rate),whtPct:parseFloat(form.whtPct),deliverables:form.deliverables.filter(d=>d.trim()),sigKol:form.sigKol||form.kol,...f};
    setRecords([rec,...records]);
    setSubmitted(true);
    setTimeout(()=>{setSubmitted(false);setPreview(rec);setPage("dashboard");setForm({kol:"",address:"",effectiveDate:"",brand:"",campaign:"",deliverables:["","",""],rate:"",whtPct:"10",vatRegistered:false,sigBrand:"",sigKol:"",paymentDays:"60"});},1400);
  }
  const nav=p=>{setPage(p);if(p!=="dashboard")setPreview(null);};

  // ── Login gate ────────────────────────────────────────────────────────────
  if (!authed) return (
    <div style={{minHeight:"100vh",background:"#f7f8fa",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans','Segoe UI',sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet"/>
      <div style={{background:"#fff",borderRadius:16,padding:"48px 40px",width:340,boxShadow:"0 8px 40px rgba(0,0,0,.10)",textAlign:"center",border:"1px solid #e8eaed"}}>
        <img src={YOYO_LOGO} alt="YOYO" style={{height:36,marginBottom:24}}/>
        <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:24,fontWeight:400,margin:"0 0 6px",letterSpacing:"-0.5px"}}>MOA Studio</h2>
        <p style={{fontSize:13,color:"#8a92a6",margin:"0 0 28px"}}>YOYO Philippines · Internal Tool</p>
        <input
          type="password" value={pwInput} placeholder="Enter password"
          onChange={e=>{setPwInput(e.target.value);setPwError(false);}}
          onKeyDown={e=>e.key==="Enter"&&handleLogin()}
          style={{width:"100%",padding:"11px 14px",border:`1px solid ${pwError?"#fca5a5":"#e2e5ea"}`,borderRadius:8,fontSize:15,textAlign:"center",letterSpacing:4,boxSizing:"border-box",marginBottom:12,outline:"none",fontFamily:"inherit"}}
        />
        {pwError && <p style={{fontSize:12,color:"#dc2626",margin:"0 0 12px"}}>Incorrect password. Try again.</p>}
        <button onClick={handleLogin} style={{width:"100%",padding:"11px",background:"#1a1d23",color:"#fff",border:"none",borderRadius:8,fontWeight:600,fontSize:14,cursor:"pointer"}}>
          Sign In
        </button>
        <p style={{fontSize:11,color:"#c0c6d0",marginTop:20}}>Access restricted to YOYO Holdings team</p>
      </div>
    </div>
  );



  // ── Preview document content (shared between preview pane and print modal) ──
  const DocContent=({rec,compact=false})=>{
    const f=calcFin(rec.rate,rec.whtPct,rec.vatRegistered);
    const pct=parseFloat(rec.whtPct)||0;
    const finRows=[
      ["DIGITAL CONTENT CREATOR RATE",fmt(rec.rate),false],
      [`GROSS OF WHT (${pct}%)`,fmt(f.gross),false],
      ["LESS WHT",`(${fmt(f.wht)})`,false],
      ...(rec.vatRegistered?[["ADD VAT (12%)",fmt(f.vat),false]]:[]),
      ["NET AMOUNT DUE",fmt(f.net),true],
    ];
    const allSigs=[
      {name:rec.sigKol||rec.kol,role:"Digital Content Creator",company:""},
      ...(rec.sigBrand?[{name:rec.sigBrand,role:"Authorized Representative",company:rec.brand}]:[]),
      ...YOYO_SIGS.map(s=>({name:s.name,role:s.title,company:s.company})),
    ];
    const fs=compact?11:13;
    const lh=1.8;
    const mb=compact?8:12;
    const T=({children,style:extraStyle,...p})=><p style={{fontSize:fs,lineHeight:lh,marginBottom:mb,textAlign:"justify",fontFamily:"'Cambria','Georgia',serif",...extraStyle}} {...p}>{children}</p>;
    return(
      <div style={{fontFamily:"'Cambria','Georgia',serif",color:"#000"}}>
        {/* Letterhead */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:compact?16:24,paddingBottom:compact?10:14,borderBottom:`${compact?"1.5px":"2px"} solid #000`}}>
          <img src={YOYO_LOGO} alt="YOYO" style={{height:compact?32:44,width:"auto"}}/>
          <div style={{textAlign:"right",fontFamily:"Arial,sans-serif",fontSize:compact?9:11,lineHeight:1.7}}>
            <div style={{fontWeight:700,fontSize:compact?10:12}}>YOYO Philippines, Inc.</div>
            <div>11th Floor, SM Aura Premier Office Tower,</div>
            <div>26th Street corner McKinley Parkway,</div>
            <div>Fort Bonifacio, BGC, Taguig City</div>
            <div>Telephone No. (02) 809-7492</div>
          </div>
        </div>
        <div style={{textAlign:"center",fontWeight:700,fontSize:compact?13:15,letterSpacing:".5px",marginBottom:compact?16:20}}>MEMORANDUM OF AGREEMENT</div>
        <T>This Memorandum of Agreement is made and entered into this <strong>{fmtDate(rec.date)}</strong> (the "Effective Date") by and among:</T>
        <T><strong>{rec.kol}</strong>, with residential address at {rec.address||"[address]"}, hereinafter referred to as "<strong>Digital Content Creator</strong>".</T>
        <T><strong>mWorks Philippines Inc.</strong>, with office address at 21/F Picadilly Star Bldg., 4th St. Fort Bonifacio, Taguig City, referred to as <strong>"GOAT"</strong>; and</T>
        <T style={{marginBottom:compact?16:20}}><strong>YOYO Philippines Inc.</strong>, with office address at 11th Floor, SM Aura Office Tower, 26th Street corner McKinley Parkway, Fort Bonifacio, BGC, Taguig City, Metro Manila, hereinafter referred to as <strong>"YOYO"</strong>, the owner of the influencer marketing platform "PopStar" and the Digital Marketing agency, representing YOYO Philippines Inc.</T>
        <T style={{textAlign:"center",fontWeight:700,margin:`${compact?12:16}px 0`}}><strong>WITNESSETH: That</strong></T>
        <T>Whereas the following agreement has been confirmed between the three Parties for the <strong>{rec.campaign||"[Campaign]"}</strong>.</T>
        <T style={{marginBottom:compact?16:20}}>NOW THEREFORE, for and in consideration of the foregoing premises and terms and conditions hereinafter set forth, the Parties hereto agree as follows:</T>
        <div style={{fontWeight:700,textDecoration:"underline",fontSize:fs,marginBottom:6}}>From DIGITAL CONTENT CREATOR</div>
        <T style={{paddingLeft:28}}>GOAT's coordinated Scope of Work and deliverables for the {rec.campaign}:</T>
        <ul style={{margin:`0 0 ${mb}px`,paddingLeft:56,listStyleType:"disc",fontSize:fs}}>
          {(rec.deliverables||[]).filter(d=>d).map((d,i)=><li key={i} style={{fontWeight:700,marginBottom:3,lineHeight:1.7}}>{d}</li>)}
        </ul>
        <T style={{paddingLeft:28}}>The evaluation and acceptance of deliverables are a direct matter between GOAT and Digital Content Creator.</T>
        <div style={{fontWeight:700,textDecoration:"underline",fontSize:fs,marginBottom:6,marginTop:compact?12:16}}>From YOYO PHILIPPINES INC/POPSTAR PHILIPPINES</div>
        <T style={{paddingLeft:28}}>YOYO to provide the total fee to Digital Content Creator as follows:</T>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:compact?10:12,marginBottom:compact?10:14}}>
          <thead><tr style={{background:"#d9d9d9"}}><th style={{padding:"5px 10px",textAlign:"left",border:"1px solid #999",fontWeight:700}}> </th><th style={{padding:"5px 10px",textAlign:"right",border:"1px solid #999",fontWeight:700}}>TOTAL</th></tr></thead>
          <tbody>{finRows.map(([l,v,b])=><tr key={l} style={{background:b?"#d9d9d9":"#fff"}}><td style={{padding:"5px 10px",border:"1px solid #999",fontWeight:b?700:400}}>{l}</td><td style={{padding:"5px 10px",border:"1px solid #999",textAlign:"right",fontWeight:b?700:400}}>{v}</td></tr>)}</tbody>
        </table>
        <T style={{paddingLeft:28}}>Payment will be given <strong>{rec.paymentDays||60} days</strong> after completion of content deliverables, upon receipt of a signed PopStar Memorandum of Agreement, and upon receipt of a Service Invoice from the Digital Content Creator.</T>
        <T style={{paddingLeft:28,marginBottom:compact?16:20}}>Final Withholding Tax (WHT) and Value-Added Tax (VAT) shall be determined upon verification of the submitted BIR Form 2303 (Certificate of Registration) and official Service Invoice or any valid documents.</T>
        <div style={{fontWeight:700,fontSize:fs,marginBottom:6}}>TERMS AND CONDITIONS:</div>
        <ul style={{margin:`0 0 ${compact?14:20}px`,paddingLeft:56,listStyleType:"disc",fontSize:fs}}>
          <li style={{marginBottom:4,lineHeight:1.7}}>All discussions, clarifications, and agreements regarding the scope of work, project deliverables, and any related specifications shall be directly between GOAT and the Digital Content Creator.</li>
          <li style={{marginBottom:4,lineHeight:1.7}}>YOYO's main liability and responsibility under this Memorandum of Agreement shall be limited to the timely payment for the specific Deliverables as explicitly defined herein. No other financial or non-financial obligation, commitment, or responsibility shall be implied or binding upon YOYO.</li>
          <li style={{marginBottom:4,lineHeight:1.7}}>Deliverables are deemed complete solely upon official approval from GOAT to YOYO. Payment processing will only commence following the receipt of this approval.</li>
        </ul>
        <T>Signed by:</T>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:compact?"24px 40px":"32px 48px",marginTop:compact?16:24}}>
          {allSigs.map((s,i)=>(
            <div key={i}>
              <div style={{borderBottom:"1px solid #000",paddingTop:compact?32:44,marginBottom:6}}/>
              <div style={{fontSize:compact?11:13,fontWeight:700}}>{s.name}</div>
              {s.company&&<div style={{fontSize:compact?10:11,fontWeight:700}}>{s.company}</div>}
              {s.role&&<div style={{fontSize:compact?9:11,color:"#333"}}>{s.role}</div>}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return(
    <div style={{fontFamily:"'DM Sans','Segoe UI',sans-serif",background:"#f7f8fa",minHeight:"100vh",color:"#1a1d23"}}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet"/>

      {/* NAV */}
      <nav style={{background:"#fff",borderBottom:"1px solid #e8eaed",padding:"0 40px",height:56,display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:100}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <img src={YOYO_LOGO} alt="YOYO" style={{height:24,width:"auto"}}/>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{display:"flex",gap:4}}>
            {[["landing","Overview"],["form","New MOA"],["dashboard","Records"]].map(([p,l])=>(
              <button key={p} onClick={()=>nav(p)} style={{padding:"6px 14px",borderRadius:6,border:"none",cursor:"pointer",fontSize:13,fontWeight:500,background:page===p?"#1a1d23":"transparent",color:page===p?"#fff":"#5a6272"}}>{l}</button>
            ))}
          </div>
          <div style={{width:1,height:20,background:"#e8eaed",margin:"0 4px"}}/>
          <button onClick={logout} style={{fontSize:12,color:"#5a6272",background:"none",border:"1px solid #e2e5ea",borderRadius:6,padding:"4px 10px",cursor:"pointer"}}>Sign out</button>
        </div>
      </nav>

      {/* LANDING */}
      {page==="landing"&&(
        <div>
          <div style={{background:"#1a1d23",color:"#fff",padding:"80px 40px 72px",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(circle at 70% 50%, #2a2f3e 0%, transparent 60%)",pointerEvents:"none"}}/>
            <div style={{maxWidth:680,position:"relative"}}>
              <div style={{display:"inline-block",background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.12)",borderRadius:20,padding:"4px 12px",fontSize:12,fontWeight:500,marginBottom:24,color:"#aab2c0",letterSpacing:".5px"}}>INTERNAL TOOL · YOYO PHILIPPINES</div>
              <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(36px,5vw,52px)",lineHeight:1.1,fontWeight:400,margin:"0 0 20px",letterSpacing:"-1px"}}>PopStar<br/><em style={{color:"#c8d0e0"}}>MOA Studio</em></h1>
              <p style={{fontSize:16,lineHeight:1.65,color:"#8a92a6",margin:"0 0 36px",maxWidth:520}}>Generate, store, and download KOL contracts in minutes. Matches the official YOYO Philippines MOA format exactly.</p>
              <div style={{display:"flex",gap:12}}>
                <button onClick={()=>nav("form")} style={{padding:"12px 24px",background:"#fff",color:"#1a1d23",border:"none",borderRadius:8,fontWeight:600,fontSize:14,cursor:"pointer"}}>Create New MOA</button>
                <button onClick={()=>nav("dashboard")} style={{padding:"12px 24px",background:"transparent",color:"#fff",border:"1px solid rgba(255,255,255,.2)",borderRadius:8,fontWeight:500,fontSize:14,cursor:"pointer"}}>View Records</button>
              </div>
            </div>
          </div>
          <div style={{maxWidth:900,margin:"0 auto",padding:"48px 40px"}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20,marginBottom:40}}>
              {[["Total MOAs",records.length,"all time"],["Generated",records.filter(r=>r.status==="Generated").length,"completed"],["Pending",records.filter(r=>r.status==="Pending Review").length,"awaiting review"]].map(([l,v,s])=>(
                <div key={l} style={{background:"#fff",borderRadius:12,padding:"24px 28px",border:"1px solid #e8eaed"}}>
                  <div style={{fontSize:32,fontWeight:300,fontFamily:"'DM Serif Display',serif",marginBottom:4}}>{v}</div>
                  <div style={{fontSize:14,fontWeight:500}}>{l}</div>
                  <div style={{fontSize:12,color:"#aab2c0",marginTop:2}}>{s}</div>
                </div>
              ))}
            </div>
            <div style={{background:"#fff",borderRadius:12,border:"1px solid #e8eaed",padding:28}}>
              <div style={{fontSize:11,fontWeight:700,color:"#aab2c0",letterSpacing:".8px",marginBottom:16}}>PRE-FILLED YOYO SIGNATORIES</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                {YOYO_SIGS.map(s=>(
                  <div key={s.name} style={{background:"#f7f8fa",borderRadius:8,padding:"14px 16px",borderLeft:"3px solid #1a1d23"}}>
                    <div style={{fontWeight:600,fontSize:14}}>{s.name}</div>
                    <div style={{fontSize:12,color:"#5a6272",marginTop:2}}>{s.title}</div>
                    <div style={{fontSize:12,color:"#aab2c0"}}>{s.company}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FORM */}
      {page==="form"&&(
        <div style={{maxWidth:760,margin:"0 auto",padding:"48px 40px"}}>
          <div style={{marginBottom:32}}>
            <div style={{fontSize:12,fontWeight:600,color:"#aab2c0",letterSpacing:".8px",marginBottom:8}}>NEW DOCUMENT</div>
            <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:32,fontWeight:400,margin:0,letterSpacing:"-0.5px"}}>MOA Intake Form</h2>
          </div>
          {submitted?(
            <div style={{background:"#e8f5f0",border:"1px solid #b8ddd0",borderRadius:12,padding:32,textAlign:"center"}}>
              <div style={{fontSize:32,marginBottom:12}}>✓</div>
              <div style={{fontWeight:600,fontSize:16,color:"#1a6b4a"}}>MOA submitted — opening document…</div>
            </div>
          ):(
            <div style={{display:"flex",flexDirection:"column",gap:20}}>
              <Sec title="KOL Information">
                <Row2><F label="KOL Full Name *" v={form.kol} set={v=>setForm({...form,kol:v})} ph="e.g. Angela Marie Reyes"/><F label="Effective Date" type="date" v={form.effectiveDate} set={v=>setForm({...form,effectiveDate:v})}/></Row2>
                <F label="Complete Address" v={form.address} set={v=>setForm({...form,address:v})} ph="Residential address of the KOL" full/>
              </Sec>
              <Sec title="Campaign Details">
                <Row2><F label="Brand Name" v={form.brand} set={v=>setForm({...form,brand:v})} ph="e.g. Globe Telecom"/><F label="Campaign Name" v={form.campaign} set={v=>setForm({...form,campaign:v})} ph="e.g. Project Dino"/></Row2>
                <div>
                  <label style={{fontSize:12,fontWeight:600,color:"#5a6272",letterSpacing:".4px",display:"block",marginBottom:8}}>DELIVERABLES</label>
                  {form.deliverables.map((d,i)=>(
                    <div key={i} style={{display:"flex",gap:8,marginBottom:8}}>
                      <input value={d} onChange={e=>{const a=[...form.deliverables];a[i]=e.target.value;setForm({...form,deliverables:a});}} placeholder={`Deliverable ${i+1} — e.g. 1 Instagram Reel`} style={{flex:1,padding:"9px 12px",border:"1px solid #e2e5ea",borderRadius:8,fontSize:14,fontFamily:"inherit"}}/>
                      {form.deliverables.length>1&&<button onClick={()=>setForm({...form,deliverables:form.deliverables.filter((_,j)=>j!==i)})} style={{padding:"0 12px",background:"none",border:"1px solid #e2e5ea",borderRadius:8,cursor:"pointer",color:"#aab2c0",fontSize:18}}>×</button>}
                    </div>
                  ))}
                  <button onClick={()=>setForm({...form,deliverables:[...form.deliverables,""]})} style={{fontSize:13,color:"#1a1d23",background:"none",border:"1px dashed #d0d4da",borderRadius:8,padding:"7px 14px",cursor:"pointer",fontWeight:500}}>+ Add deliverable</button>
                </div>
              </Sec>
              <Sec title="Financial Terms">
                <div style={{background:"#f0f4ff",border:"1px solid #d0d8f0",borderRadius:8,padding:"12px 16px",fontSize:13,color:"#3a4a7a",lineHeight:1.6}}>
                  <strong>Gross-up logic:</strong> The rate you enter is the net amount the KOL receives. We gross it up so after WHT is deducted, they get exactly the agreed amount.
                </div>
                <Row2>
                  <F label="Contract Rate — Net to KOL (PHP) *" type="number" v={form.rate} set={v=>setForm({...form,rate:v})} ph="e.g. 50000"/>
                  <div style={{flex:1}}>
                    <label style={{fontSize:12,fontWeight:600,color:"#5a6272",letterSpacing:".4px",display:"block",marginBottom:6}}>WHT RATE</label>
                    <select value={form.whtPct} onChange={e=>setForm({...form,whtPct:e.target.value})} style={{width:"100%",padding:"10px 12px",border:"1px solid #e2e5ea",borderRadius:8,fontSize:14,background:"#fff",fontFamily:"inherit"}}>
                      <option value="2">2% — Corporation (Consultation/Advertising)</option>
                      <option value="5">5% — Individual (gross &lt;₱3M)</option>
                      <option value="10">10% — Individual KOL</option>
                      <option value="15">15% — Corporation / Other</option>
                    </select>
                  </div>
                </Row2>
                <div style={{display:"flex",alignItems:"center",gap:12,padding:"14px 16px",background:"#fff",border:"1px solid #e2e5ea",borderRadius:8}}>
                  <div onClick={()=>setForm({...form,vatRegistered:!form.vatRegistered})} style={{width:40,height:22,borderRadius:11,background:form.vatRegistered?"#1a1d23":"#d0d4da",position:"relative",cursor:"pointer",transition:"background .2s",flexShrink:0}}>
                    <div style={{width:18,height:18,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:form.vatRegistered?20:2,transition:"left .2s"}}/>
                  </div>
                  <div>
                    <div style={{fontSize:14,fontWeight:500}}>KOL is VAT-registered</div>
                    <div style={{fontSize:12,color:"#aab2c0",marginTop:1}}>Adds 12% VAT on top of gross — KOL must issue official receipt</div>
                  </div>
                </div>
                {form.rate&&(
                  <div style={{display:"grid",gridTemplateColumns:`repeat(${form.vatRegistered?5:3},1fr)`,gap:10}}>
                    {[["Gross Amount",fmt(fin.gross),false,"Before WHT"],[`Less WHT (${form.whtPct}%)`,`(${fmt(fin.wht)})`,false,"Remitted to BIR"],...(form.vatRegistered?[["Add VAT (12%)",fmt(fin.vat),false,"Charged by KOL"]]:[]),(["Net to KOL",fmt(fin.net),true,"= contract rate ✓"])].map(([l,v,hi,note])=>(
                      <div key={l} style={{background:hi?"#1a1d23":"#f7f8fa",borderRadius:8,padding:"12px 14px",border:hi?"none":"1px solid #e8eaed"}}>
                        <div style={{fontSize:10,fontWeight:600,color:"#aab2c0",letterSpacing:".4px",marginBottom:4}}>{l}</div>
                        <div style={{fontSize:15,fontWeight:600,color:hi?"#fff":"#1a1d23",marginBottom:3}}>{v}</div>
                        <div style={{fontSize:11,color:hi?"#6a7a9a":"#aab2c0",lineHeight:1.35}}>{note}</div>
                      </div>
                    ))}
                  </div>
                )}
                <F label="Payment Terms (days)" type="number" v={form.paymentDays} set={v=>setForm({...form,paymentDays:v})} ph="60"/>
              </Sec>
              <Sec title="Signatories">
                <div style={{background:"#f7f8fa",border:"1px solid #e8eaed",borderRadius:8,padding:"14px 16px",fontSize:13,color:"#5a6272",lineHeight:1.65}}>
                  <strong>Pre-filled YOYO signatories</strong> (always included):<br/>
                  {YOYO_SIGS.map(s=><div key={s.name} style={{fontSize:12,marginTop:4}}>✓ <strong>{s.name}</strong> — {s.title}</div>)}
                </div>
                <F label="KOL Signatory — Full Legal Name" v={form.sigKol} set={v=>setForm({...form,sigKol:v})} ph="Leave blank to use KOL name above"/>
                <div>
                  <label style={{fontSize:12,fontWeight:600,color:"#5a6272",letterSpacing:".4px",display:"block",marginBottom:6}}>BRAND SIGNATORY <span style={{background:"#f0f2f5",color:"#aab2c0",fontSize:10,fontWeight:500,padding:"2px 7px",borderRadius:10,marginLeft:6}}>OPTIONAL</span></label>
                  <input value={form.sigBrand} onChange={e=>setForm({...form,sigBrand:e.target.value})} placeholder="e.g. Maria Cruz, Marketing Manager — leave blank if not needed" style={{width:"100%",padding:"10px 12px",border:"1px solid #e2e5ea",borderRadius:8,fontSize:14,fontFamily:"inherit",boxSizing:"border-box"}}/>
                </div>
              </Sec>
              <button onClick={submit} disabled={!form.kol||!form.rate} style={{padding:"13px 28px",background:form.kol&&form.rate?"#1a1d23":"#e2e5ea",color:form.kol&&form.rate?"#fff":"#aab2c0",border:"none",borderRadius:8,fontWeight:600,fontSize:14,cursor:form.kol&&form.rate?"pointer":"not-allowed",alignSelf:"flex-start"}}>Generate MOA Document →</button>
            </div>
          )}
        </div>
      )}

      {/* RECORDS */}
      {page==="dashboard"&&!preview&&(
        <div style={{maxWidth:1040,margin:"0 auto",padding:"48px 40px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:32}}>
            <div>
              <div style={{fontSize:12,fontWeight:600,color:"#aab2c0",letterSpacing:".8px",marginBottom:8}}>RECORDS</div>
              <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:32,fontWeight:400,margin:0,letterSpacing:"-0.5px"}}>All MOA Documents</h2>
            </div>
            <button onClick={()=>nav("form")} style={{padding:"10px 20px",background:"#1a1d23",color:"#fff",border:"none",borderRadius:8,fontWeight:600,fontSize:13,cursor:"pointer"}}>+ New MOA</button>
          </div>
          <div style={{background:"#fff",borderRadius:12,border:"1px solid #e8eaed",overflow:"hidden"}}>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead><tr style={{borderBottom:"1px solid #e8eaed"}}>
                {["KOL Name","Campaign","Date","Net to KOL","WHT","VAT","Status",""].map(h=><th key={h} style={{padding:"12px 18px",textAlign:"left",fontSize:11,fontWeight:600,color:"#aab2c0",letterSpacing:".5px"}}>{h}</th>)}
              </tr></thead>
              <tbody>
                {records.map((r,i)=>{
                  const sc=STATUS_C[r.status]||STATUS_C["Draft"];
                  return(
                    <tr key={r.id} style={{borderBottom:i<records.length-1?"1px solid #f0f2f5":"none"}} onMouseEnter={e=>e.currentTarget.style.background="#f7f8fa"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      <td style={{padding:"13px 18px",fontSize:14,fontWeight:500}}>{r.kol}</td>
                      <td style={{padding:"13px 18px",fontSize:13,color:"#5a6272"}}>{r.campaign||"—"}</td>
                      <td style={{padding:"13px 18px",fontSize:13,color:"#5a6272"}}>{r.date}</td>
                      <td style={{padding:"13px 18px",fontSize:14,fontWeight:500}}>{fmt(r.rate)}</td>
                      <td style={{padding:"13px 18px",fontSize:13,color:"#5a6272"}}>{r.whtPct}%</td>
                      <td style={{padding:"13px 18px"}}>{r.vatRegistered?<span style={{background:"#e8f5f0",color:"#1a6b4a",padding:"2px 8px",borderRadius:10,fontSize:11,fontWeight:600}}>VAT</span>:<span style={{color:"#d0d4da",fontSize:12}}>—</span>}</td>
                      <td style={{padding:"13px 18px"}}><span style={{background:sc.bg,color:sc.text,padding:"3px 10px",borderRadius:20,fontSize:12,fontWeight:500,display:"inline-flex",alignItems:"center",gap:5}}><span style={{width:5,height:5,borderRadius:"50%",background:sc.dot,display:"inline-block"}}/>{r.status}</span></td>
                      <td style={{padding:"13px 18px"}}><button onClick={()=>setPreview(r)} style={{fontSize:12,fontWeight:600,color:"#1a1d23",background:"none",border:"1px solid #e2e5ea",borderRadius:6,padding:"5px 12px",cursor:"pointer"}}>View MOA</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DOCUMENT PREVIEW */}
      {page==="dashboard"&&preview&&!printMode&&(
        <div style={{maxWidth:860,margin:"0 auto",padding:"40px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:28}}>
            <button onClick={()=>setPreview(null)} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",color:"#5a6272",fontSize:13,fontWeight:500,padding:0}}>← Back to Records</button>
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <span style={{background:(STATUS_C[preview.status]||STATUS_C["Draft"]).bg,color:(STATUS_C[preview.status]||STATUS_C["Draft"]).text,padding:"4px 12px",borderRadius:20,fontSize:12,fontWeight:500}}>{preview.status}</span>
              <button onClick={()=>downloadDocx(preview)} style={{padding:"9px 18px",background:"#1a1d23",color:"#fff",border:"none",borderRadius:8,fontWeight:600,fontSize:13,cursor:"pointer"}}>⬇ Download .docx</button>
              <button onClick={()=>openPdfTab(preview)} style={{padding:"9px 18px",background:"#e8501a",color:"#fff",border:"none",borderRadius:8,fontWeight:600,fontSize:13,cursor:"pointer"}}>📄 Save as PDF</button>
              <button onClick={()=>setPrintMode(true)} style={{padding:"9px 18px",background:"transparent",color:"#1a1d23",border:"1px solid #e2e5ea",borderRadius:8,fontWeight:500,fontSize:13,cursor:"pointer"}}>🖨 Print Preview</button>
            </div>
          </div>
          <div style={{background:"#fff",border:"1px solid #e8eaed",borderRadius:12,padding:"56px 64px",boxShadow:"0 4px 24px rgba(0,0,0,.06)",maxWidth:720,margin:"0 auto"}}>
            <DocContent rec={preview}/>
          </div>
          <div style={{textAlign:"center",marginTop:14,fontSize:12,color:"#c0c6d0"}}>"Download .docx" for Word · "Download PDF" opens print-ready tab · "Print Preview" for full-screen view</div>
        </div>
      )}

      {/* PRINT PREVIEW MODAL */}
      {printMode&&preview&&(
        <div style={{position:"fixed",inset:0,background:"#f0f0f0",zIndex:9999,overflowY:"auto",display:"flex",flexDirection:"column"}}>
          <div style={{background:"#2c2c2c",color:"#fff",padding:"12px 32px",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,position:"sticky",top:0}}>
            <div style={{display:"flex",alignItems:"center",gap:16}}>
              <button onClick={()=>setPrintMode(false)} style={{background:"none",border:"1px solid rgba(255,255,255,.3)",color:"#fff",padding:"6px 14px",borderRadius:6,cursor:"pointer",fontSize:13}}>← Back</button>
              <span style={{fontSize:13,color:"#ccc"}}>Print Preview — {preview.kol}</span>
            </div>
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <span style={{fontSize:12,color:"#aaa"}}>Ctrl/Cmd+P → Save as PDF</span>
              <button onClick={()=>openPdfTab(preview)} style={{background:"#e8501a",color:"#fff",border:"none",padding:"7px 16px",borderRadius:6,cursor:"pointer",fontSize:13,fontWeight:600}}>📄 Save as PDF</button>
              <button onClick={()=>downloadDocx(preview)} style={{background:"#fff",color:"#1a1d23",border:"none",padding:"7px 16px",borderRadius:6,cursor:"pointer",fontSize:13,fontWeight:600}}>⬇ .docx</button>
            </div>
          </div>
          <div style={{flex:1,display:"flex",justifyContent:"center",padding:"40px 20px"}}>
            <div style={{background:"#fff",width:794,minHeight:1123,padding:"72px 80px",boxShadow:"0 4px 32px rgba(0,0,0,.18)",boxSizing:"border-box"}}>
              <DocContent rec={preview} compact={true}/>
            </div>
          </div>
        </div>
      )}

      <div style={{textAlign:"center",padding:"40px 20px",fontSize:12,color:"#c0c6d0"}}>MOA Studio · YOYO Philippines · {new Date().getFullYear()}</div>
    </div>
  );
}

function Sec({title,children}){return <div style={{background:"#fff",borderRadius:12,border:"1px solid #e8eaed",padding:"24px 24px 20px"}}><div style={{fontSize:11,fontWeight:700,color:"#aab2c0",letterSpacing:".8px",marginBottom:18}}>{title.toUpperCase()}</div><div style={{display:"flex",flexDirection:"column",gap:14}}>{children}</div></div>;}
function Row2({children}){return <div style={{display:"flex",gap:14}}>{children}</div>;}
function F({label,v,set,ph,type="text",full}){return <div style={{flex:full?"1 1 100%":1}}><label style={{fontSize:12,fontWeight:600,color:"#5a6272",letterSpacing:".4px",display:"block",marginBottom:6}}>{label}</label><input type={type} value={v} onChange={e=>set(e.target.value)} placeholder={ph} style={{width:"100%",padding:"10px 12px",border:"1px solid #e2e5ea",borderRadius:8,fontSize:14,fontFamily:"inherit",boxSizing:"border-box"}}/></div>;}
