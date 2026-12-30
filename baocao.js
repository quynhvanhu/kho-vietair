/* Báo cáo tồn kho và xuất Excel - Lucia VA Tech */
var CAN_XEM=/thất lạc|không thấy|thiếu \d|lỗi/i;
function trieu(n){return n>=1e6?(n/1e6).toLocaleString('vi-VN',{maximumFractionDigits:1})+' tr':n?Math.round(n).toLocaleString('vi-VN')+' đ':'0'}
function giaMoi(m){if(m.pn==='CHUA-CO-MA')return 0;var g=m.dot.filter(function(d){return d.gia>0})[0];return g?g.gia:0}
function dotCon(){var a=[];D.ma.forEach(function(m){m.dot.forEach(function(d){if(d.con>0)a.push({m:m,d:d,tien:d.con*d.gia})})});return a}
function tongTon(){var a=dotCon(),t={ma:D.ma.filter(function(m){return m.ton>0}).length,sl:0,tien:0,chuaGia:0,xem:0};
  a.forEach(function(x){t.sl+=x.d.con;t.tien+=x.tien;if(!x.d.gia)t.chuaGia+=x.d.con;if(CAN_XEM.test(x.d.luuY))t.xem++});return t}
function veSo(box){var t=tongTon();box.textContent='';
  [['📦 Mã còn hàng',t.ma.toLocaleString('vi-VN'),'trên '+D.ma.length.toLocaleString('vi-VN')+' mã trong danh mục',''],
   ['🔢 Tổng số lượng tồn',t.sl.toLocaleString('vi-VN'),'tính cả hàng chưa có mã',''],
   ['💰 Giá trị tồn (chưa VAT)',Math.round(t.tien).toLocaleString('vi-VN')+' đ',t.chuaGia?t.chuaGia+' cái chưa có giá nhập':'theo giá nhập từng đợt','xanh'],
   ['⚠️ Đợt cần kiểm tra',t.xem,'thất lạc, thiếu hoặc lỗi','hong']].forEach(function(x){var c=el('div','card so1');c.appendChild(el('div','n',x[0]));c.appendChild(el('div','v '+x[3],x[1]));c.appendChild(el('div','c',x[2]));box.appendChild(c)})}
function thanhNgang(box,ds){var cao=Math.max.apply(null,ds.map(function(x){return x.v}).concat(1));box.textContent='';
  ds.forEach(function(x){var h=el('div','thanh'),t=el('div','t',x.ten),b=el('div'),i=el('i'),r=el('div','r',trieu(x.v));if(x.phu)t.appendChild(el('small','',x.phu));if(x.phu2)r.appendChild(el('small','',x.phu2));i.style.width=(x.v/cao*100)+'%';h.title=x.ten+(x.phu?' - '+x.phu:'')+': '+Math.round(x.v).toLocaleString('vi-VN')+' đ'+(x.phu2?', '+x.phu2:'');b.appendChild(i);h.appendChild(t);h.appendChild(b);h.appendChild(r);box.appendChild(h)})}
var TUOI=[['Dưới 3 tháng',3],['3 đến 6 tháng',6],['6 đến 12 tháng',12],['1 đến 2 năm',24],['Trên 2 năm',1e9]];
function thangTuoi(s){var n=new Date(),y=+s.slice(0,4),m=+s.slice(5,7),d=+s.slice(8,10);return(n.getFullYear()-y)*12+n.getMonth()+1-m-(n.getDate()<d?1:0)}
function nhomTuoi(){var g=TUOI.map(function(t){return{ten:t[0],v:0,sl:0}}),k={ten:'Chưa rõ ngày nhập',v:0,sl:0};
  dotCon().forEach(function(x){var o=k;if(x.d.ngay){var t=thangTuoi(x.d.ngay);for(var i=0;i<TUOI.length;i++)if(t<TUOI[i][1]){o=g[i];break}}o.v+=x.tien;o.sl+=x.d.con});
  if(k.sl)g.push(k);g.forEach(function(x){x.phu2=x.sl+' cái'});return g}
function giaTriMa(m){return m.dot.reduce(function(a,d){return a+d.con*d.gia},0)}
function veBaoCao(){veSo($('kpi'));veSo($('kpi2'));thanhNgang($('bTuoi'),nhomTuoi());
  thanhNgang($('bTop'),D.ma.map(function(m){return{ten:m.pn,phu:m.ten,v:giaTriMa(m),phu2:'còn '+m.ton}}).sort(function(a,b){return b.v-a.v}).slice(0,8))}

/* ---- tạo file .xlsx ngay trên máy, không gửi số liệu đi đâu ---- */
var CRC=(function(){var t=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(b){var c=0xFFFFFFFF;for(var i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function nenZip(files){var en=new TextEncoder(),p=[],q=[],off=0,cd=0;
  function so(ds){var n=ds.reduce(function(a,x){return a+x[0]},0),v=new DataView(new ArrayBuffer(n)),i=0;ds.forEach(function(x){x[0]===2?v.setUint16(i,x[1],true):v.setUint32(i,x[1],true);i+=x[0]});return new Uint8Array(v.buffer)}
  files.forEach(function(f){var n=en.encode(f[0]),d=en.encode(f[1]),chung=[[2,20],[2,0x800],[2,0],[2,0],[2,0x21],[4,crc32(d)],[4,d.length],[4,d.length],[2,n.length],[2,0]];
    p.push(so([[4,0x04034b50]].concat(chung)),n,d);q.push(so([[4,0x02014b50],[2,20]].concat(chung,[[2,0],[2,0],[2,0],[4,0],[4,off]])),n);off+=30+n.length+d.length;cd+=46+n.length});
  return new Blob(p.concat(q,[so([[4,0x06054b50],[2,0],[2,0],[2,files.length],[2,files.length],[4,cd],[4,off],[2,0]])]),{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
var XH='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',NS='http://schemas.openxmlformats.org/';
/* kiểu ô: 0 chữ, 1 đầu cột, 2 số, 3 tên báo cáo, 4 chữ dòng tổng, 5 số dòng tổng, 6 ngày, 7 ghi chú, 8 lưu ý, 9 phần trăm, 10 STT */
function kieu(){var f=function(s){return'<font>'+s+'<name val="Calibri"/></font>'},v=function(c){return'<fill><patternFill patternType="solid"><fgColor rgb="FF'+c+'"/></patternFill></fill>'},
  x=function(n,fo,fi,bo,al){return'<xf numFmtId="'+n+'" fontId="'+fo+'" fillId="'+fi+'" borderId="'+bo+'" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"'+(al||'')+'/></xf>'},c=' horizontal="center"';
  return XH+'<styleSheet xmlns="'+NS+'spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0"/><numFmt numFmtId="165" formatCode="dd/mm/yyyy"/></numFmts><fonts count="6">'+f('<sz val="11"/>')+f('<b/><sz val="11"/><color rgb="FFFFFFFF"/>')+f('<b/><sz val="16"/><color rgb="FF1D5C96"/>')+f('<b/><sz val="11"/>')+f('<i/><sz val="10"/><color rgb="FF6B7280"/>')+f('<sz val="11"/><color rgb="FF8A5A00"/>')+'</fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+v('1D5C96')+v('FDE7EF')+'</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left/><right/><top/><bottom style="thin"><color rgb="FFE7E9EE"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="11">'+
  x(0,0,0,1)+x(0,1,2,0,c+' wrapText="1"')+x(164,0,0,1)+x(0,2,0,0)+x(0,3,3,0)+x(164,3,3,0)+x(165,0,0,1,c)+x(0,4,0,0)+x(0,5,0,1)+x(9,0,0,1)+x(0,0,0,1,c)+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'}
function xe(s){return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function cotX(i){return String.fromCharCode(65+i)}
function soNgay(s){return(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))-Date.UTC(1899,11,30))/864e5}
/* ô: [giá trị, kiểu, công thức] */
function trang(t,dau){var x=XH+'<worksheet xmlns="'+NS+'spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0"'+(dau?' tabSelected="1"':'')+' workbookViewId="0">'+(t.dong?'<pane ySplit="'+t.dong+'" topLeftCell="A'+(t.dong+1)+'" activePane="bottomLeft" state="frozen"/>':'')+'</sheetView></sheetViews><sheetFormatPr defaultRowHeight="18" customHeight="1"/><cols>'+t.rong.map(function(w,i){return'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>'}).join('')+'</cols><sheetData>';
  t.hang.forEach(function(h,r){if(!h.length)return;x+='<row r="'+(r+1)+'" ht="'+(h[0]&&h[0][1]===3?26:h[0]&&h[0][1]===1?32:18)+'" customHeight="1">';h.forEach(function(o,c){if(!o)return;var a='<c r="'+cotX(c)+(r+1)+'" s="'+(o[1]||0)+'"',v=o[0],ct=o[2]?'<f>'+xe(o[2])+'</f>':'';
      if(o[1]===6&&v)v=soNgay(v);if(v===''||v===null||v===undefined)x+=a+'/>';else if(typeof v==='number')x+=a+'>'+ct+'<v>'+v+'</v></c>';else x+=a+' t="inlineStr"><is><t xml:space="preserve">'+xe(v)+'</t></is></c>'});x+='</row>'});
  return x+'</sheetData>'+(t.loc?'<autoFilter ref="'+t.loc+'"/>':'')+'<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="'+(t.dong?'landscape':'portrait')+'" fitToWidth="1" fitToHeight="0"/></worksheet>'}
function taoXlsx(ds){var R=NS+'officeDocument/2006/relationships',P=NS+'package/2006/',ct='application/vnd.openxmlformats-officedocument.spreadsheetml.',luc=new Date().toISOString().slice(0,19)+'Z';
  return nenZip([['[Content_Types].xml',XH+'<Types xmlns="'+P+'content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+ct+'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="'+ct+'styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'+ds.map(function(_,i){return'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="'+ct+'worksheet+xml"/>'}).join('')+'</Types>'],
   ['_rels/.rels',XH+'<Relationships xmlns="'+P+'relationships"><Relationship Id="rId1" Type="'+R+'/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="'+P+'relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>'],
   ['docProps/core.xml',XH+'<cp:coreProperties xmlns:cp="'+P+'metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>Báo cáo tồn kho linh kiện VietAir</dc:title><dc:creator>Lucia VA Tech</dc:creator><cp:lastModifiedBy>Lucia VA Tech</cp:lastModifiedBy><dcterms:created xsi:type="dcterms:W3CDTF">'+luc+'</dcterms:created></cp:coreProperties>'],
   ['xl/workbook.xml',XH+'<workbook xmlns="'+NS+'spreadsheetml/2006/main" xmlns:r="'+R+'"><sheets>'+ds.map(function(s,i){return'<sheet name="'+xe(s.ten)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>'}).join('')+'</sheets><definedNames>'+ds.map(function(s,i){return s.loc?'<definedName name="_xlnm._FilterDatabase" localSheetId="'+i+'" hidden="1">\''+xe(s.ten)+"'!"+s.loc.replace(/([A-Z]+)(\d+)/g,'$$$1$$$2')+'</definedName>':''}).join('')+ds.map(function(s,i){return s.dong?'<definedName name="_xlnm.Print_Titles" localSheetId="'+i+'">\''+xe(s.ten)+"'!$"+s.dong+':$'+s.dong+'</definedName>':''}).join('')+'</definedNames><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>'],
   ['xl/_rels/workbook.xml.rels',XH+'<Relationships xmlns="'+P+'relationships">'+ds.map(function(_,i){return'<Relationship Id="rId'+(i+1)+'" Type="'+R+'/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>'}).join('')+'<Relationship Id="rId'+(ds.length+1)+'" Type="'+R+'/styles" Target="styles.xml"/></Relationships>'],
   ['xl/styles.xml',kieu()]].concat(ds.map(function(s,i){return['xl/worksheets/sheet'+(i+1)+'.xml',trang(s,!i)]})))}
function bangTon(ten,tua,cot,rong,hang,tong){var dau=4,cuoi=dau+hang.length,h=[[[tua,3]],[['Số liệu lúc '+D.luc+'. Giá nhập chưa gồm VAT.',7]],[],cot.map(function(c){return[c,1]})].concat(hang);
  h.push(cot.map(function(_,i){if(!i)return['Tổng',4];if(tong[i]===undefined)return['',4];var c=cotX(i);return[tong[i],5,'SUBTOTAL(109,'+c+(dau+1)+':'+c+cuoi+')']}));
  return{ten:ten,hang:h,rong:rong,dong:dau,loc:'A'+dau+':'+cotX(cot.length-1)+cuoi}}
function fileTon(caHet){var ma=D.ma.filter(function(m){return caHet||m.ton>0}),t=tongTon(),dot=dotCon(),r=5;
  dot.sort(function(a,b){return a.m.pn<b.m.pn?-1:a.m.pn>b.m.pn?1:a.d.ngay<b.d.ngay?-1:1});
  var s2=bangTon('Tồn theo mã',caHet?'TỒN KHO THEO MÃ (GỒM MÃ ĐÃ HẾT)':'TỒN KHO THEO MÃ',['STT','Part No','Tên hàng','ĐVT','Tồn','Giá nhập gần nhất','Giá nhập bình quân','Giá trị tồn','Kho','Nhập từ ngày','Lưu ý'],[6,20,38,8,9,15,15,17,14,13,44],ma.map(function(m,i){
    var c=m.dot.filter(function(d){return d.con>0}),g=c.filter(function(d){return d.gia>0}),q=g.reduce(function(a,d){return a+d.con},0),v=giaTriMa(m),rieng=function(k){return c.map(function(d){return d[k]}).filter(function(x,j,a){return x&&a.indexOf(x)===j})};
    return[[i+1,10],[m.pn,0],[m.ten,0],[m.dvt,0],[m.ton,2],[giaMoi(m)||'',2],[q?Math.round(v/q):'',2],[v,2],[rieng('kho').join(', '),10],[rieng('ngay').sort()[0]||'',6],[rieng('luuY').join('; '),8]]}),{4:t.sl,7:t.tien});
  var s3=bangTon('Tồn theo đợt','TỒN KHO THEO TỪNG ĐỢT NHẬP',['STT','Part No','Tên hàng','Ngày nhập','Số PO','Số DO','Kho','Tình trạng','SL nhập','Còn tồn','Giá nhập','Thành tiền','Lưu ý'],[6,20,38,13,26,18,12,12,9,9,15,17,40],dot.map(function(x,i){
    var d=x.d,n=r+i;return[[i+1,10],[x.m.pn,0],[x.m.ten,0],[d.ngay,6],[d.po,0],[d.soDo||'',0],[d.kho,10],[d.tt,10],[d.sl,2],[d.con,2],[d.gia||'',2],[x.tien,2,'J'+n+'*K'+n],[d.luuY,8]]}),{9:t.sl,11:t.tien});
  var k={};dot.forEach(function(x){var n=x.d.kho||'Chưa ghi kho';k[n]=k[n]||[0,0];k[n][0]+=x.d.con;k[n][1]+=x.tien});
  var h=[[['BÁO CÁO TỒN KHO LINH KIỆN VIETAIR',3]],[['Số liệu lúc '+D.luc+'. Giá nhập chưa gồm VAT.',7]],[],[['Chỉ tiêu',1],['Số lượng',1],['Giá trị (đ)',1],['Tỷ trọng',1]],[['Mã còn hàng',0],[t.ma,2],['',0],['',0]],[['Tổng tồn kho',0],[t.sl,2],[t.tien,2],['',0]],[['Hàng chưa có giá nhập (chưa tính vào giá trị)',0],[t.chuaGia,2],['',0],['',0]]];
  function khoi(tua,ds){h.push([]);h.push([[tua,1],['Số lượng',1],['Giá trị (đ)',1],['Tỷ trọng',1]]);var a=h.length+1,z=h.length+ds.length;ds.forEach(function(x){var n=h.length+1;h.push([[x[0],0],[x[1],2],[x[2],2],[t.tien?x[2]/t.tien:0,9,'IF(C'+(z+1)+'=0,0,C'+n+'/C'+(z+1)+')']])});h.push([['Tổng',4],[t.sl,5,'SUM(B'+a+':B'+z+')'],[t.tien,5,'SUM(C'+a+':C'+z+')'],['',4]])}
  khoi('Theo kho',Object.keys(k).map(function(n){return[n,k[n][0],k[n][1]]}).sort(function(a,b){return b[2]-a[2]}));khoi('Theo tuổi hàng',nhomTuoi().map(function(x){return[x.ten,x.sl,x.v]}));
  return taoXlsx([{ten:'Tổng quan',hang:h,rong:[46,14,20,12]},s2,s3])}
function xuatTon(nut,caHet){var cu=nut.textContent;bao();nut.disabled=true;nut.textContent='Đang lấy số liệu mới…';
  tai(function(){var a=el('a'),l=D.luc.match(/(\d+):(\d+) (\d+)\/(\d+)\/(\d+)/);a.href=URL.createObjectURL(fileTon(caHet));a.download='TonKho_VietAir_'+l[5]+'-'+l[4]+'-'+l[3]+'_'+l[1]+'h'+l[2]+'.xlsx';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4);bao('tot','Đã tải file '+a.download+' về máy.')},function(){nut.disabled=false;nut.textContent=cu})}

