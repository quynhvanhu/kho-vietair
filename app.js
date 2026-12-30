/* Kho linh kiện VietAir - Lucia VA Tech */
var D=null, THE='', TEN='', AD=false, chon=null, cu=null, $=function(i){return document.getElementById(i)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function tien(n){return n?Math.round(n).toLocaleString('vi-VN'):'—'}
function ngay(s){return s?s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'—'}
function bo(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')}
function soNhap(s){return Number(String(s).replace(/[^\d]/g,''))||0}
function bao(loai,chu,nut,fn){var t=$('tb');t.textContent='';if(!chu)return;var b=el('div','tb '+loai,chu);if(nut){b.appendChild(el('br'));var n=el('button','nut phu',nut);n.type='button';n.onclick=function(){n.disabled=true;fn()};b.appendChild(n)}t.appendChild(b);window.scrollTo(0,0)}
function loiGi(e){return(e&&e.message||'Có lỗi, bạn thử lại.').replace(/^(Exception|Error): /,'')}
var MAY_CHU='https://script.google.com/macros/s/AKfycbxr7_0mEsx-AC3CKNIN4mYJA6IaTa2V0Ay92xs1YACGoL6ZrtFrk32QVrPpv7VTV0qssg/exec',GHI=['luuXuat','luuNhap','suaPhieu','xoaPhieu','napExcel','danhMuc'];
function gui(ten,ts){return fetch(MAY_CHU,{method:'POST',body:JSON.stringify({ham:ten,ts:ts}),credentials:'omit',redirect:'follow'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(null,function(){throw new Error(GHI.indexOf(ten)>=0?'Mất kết nối khi đang lưu nên chưa rõ đã lưu hay chưa. Bạn bấm Tải lại và xem lại phiếu trước khi lưu lần nữa.':'Không kết nối được. Bạn kiểm tra mạng rồi thử lại.')}).then(function(k){if(!k.ok)throw new Error(k.loi);return k.kq})}
function goi(ten,ts,ok,xong){gui(ten,ts).then(function(k){if(xong)xong();ok(k)},function(e){if(xong)xong();var m=loiGi(e);if(m.indexOf('HET_PHIEN')>=0){thoat();m='Phiên đăng nhập đã hết. Bạn đăng nhập lại.'}bao('loi',m)})}
function nho(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';if(v)localStorage.setItem(k,v);else localStorage.removeItem(k)}catch(e){}return''}
function thoat(){THE='';D=null;chon=null;cu=null;nho('the',null);$('nav').hidden=$('nutDau').hidden=true;['mTon','mXuat','mNhap','mPhieu','mNap','mBao','mDm'].forEach(function(i){$(i).hidden=true});$('ct').hidden=true;$('ct').textContent='';$('pSua').textContent='';$('pDs').textContent='';['kqNap','kpi','kpi2','bTuoi','bTop','dmBox'].forEach(function(i){$(i).textContent=''});$('ds').textContent='';$('tim').hidden=false;$('mVao').hidden=false;$('luc').textContent='Đăng nhập để sử dụng'}
function vao(){$('mVao').hidden=true;$('nutDau').hidden=false;the('ton');$('ds').textContent='';$('ds').appendChild(el('div','trong','Đang tải dữ liệu…'));tai()}
$('fv').onsubmit=function(e){e.preventDefault();if(!$('vTen').value.trim()||!$('vPin').value)return bao('loi','Bạn nhập họ tên và mã PIN.');bao();$('vNut').disabled=true;$('vNut').textContent='Đang đăng nhập…';
  goi('dangNhap',[$('vTen').value,$('vPin').value],function(k){THE=k.the;nho('the',THE);nho('ten',k.ten);vao()},function(){$('vPin').value='';$('vNut').disabled=false;$('vNut').textContent='Đăng nhập'})};
$('ra').onclick=function(){var t=THE;thoat();bao();gui('dangXuat',[t]).catch(function(){})};

function tai(sau,het){$('taiLai').disabled=true;$('luc').textContent='Đang tải dữ liệu…';
  goi('layDuLieu',[THE],function(d){D=d;TEN=d.ten;AD=d.vai==='Admin';if(d.linkFile)$('linkFile').href=d.linkFile;$('nav').hidden=!AD;$('q').placeholder=AD?'Tìm Part No, tên hàng số PO hoặc số DO':'Tìm Part No hoặc tên hàng';$('kpi').hidden=!AD;
    D.ma.forEach(function(m){m.k=bo(m.pn+' '+m.ten+' '+m.dot.map(function(x){return (x.po||'')+' '+(x.soDo||'')}).join(' '));m.kt=bo(m.pn+' '+m.ten)});
    D.ma.sort(function(a,b){return a.pn<b.pn?-1:1});$('luc').textContent=d.ten+' ('+d.vai+') · Số liệu lúc '+d.luc;
    if(AD){doChon('xLoai',d.loaiXuat,'Chọn loại xuất');doChon('xAdmin',d.admin,'Chọn admin');doChon('xKtv',d.ktv,'Không có');doChon('xTt',d.thanhToan,'Chưa ghi');doChon('nTt',d.tinhTrang,'Chọn tình trạng');doChon('nKho',d.kho,'Chọn kho');
      if(!$('xAdmin').value&&d.admin.indexOf(d.ten)>=0)$('xAdmin').value=d.ten;if(!$('nTt').value)$('nTt').value=d.tinhTrang[0]||'';if(!$('nKho').value)$('nKho').value=d.kho[0]||''}
    if(AD)veBaoCao();veDs();if(chon)moMa(chon,true);if(cu){var m=D.ma.filter(function(x){return x.pn===cu.pn})[0];if(m)chonMa(m)}if(sau)sau()},
    function(){$('taiLai').disabled=false;if(het)het();if(!D)$('luc').textContent='Chưa tải được dữ liệu'})}
function doChon(id,ds,dau){var s=$(id),v=s.value;s.textContent='';var o=el('option','',dau);o.value='';s.appendChild(o);ds.forEach(function(x){s.appendChild(el('option','',x))});if(ds.indexOf(v)>=0)s.value=v}

function veDs(){if(!D)return;var tu=bo($('q').value).split(/\s+/).filter(Boolean),con=$('conHang').checked,box=$('ds');box.textContent='';
  var kq=D.ma.filter(function(m){return(!con||m.ton>0)&&tu.every(function(t){return m.k.indexOf(t)>=0})});
  if(!kq.length){box.appendChild(el('div','trong',con?'Không thấy mã còn hàng. Bỏ chọn "Chỉ hiện mã còn hàng" để tìm cả mã đã hết.':'Không thấy mã nào.'));return}
  kq.slice(0,60).forEach(function(m){var b=el('button');b.type='button';b.appendChild(el('b','',m.pn));b.appendChild(el('div','ton'+(m.ton>0?'':' het'),m.ton));b.appendChild(el('span','',m.ten||'Chưa có tên'));if(AD){var gm=giaMoi(m),gd=el('div','giaDs',gm?tien(gm)+' đ':'Chưa có giá');if(gm)gd.appendChild(el('small','','giá nhập gần nhất'));b.appendChild(gd)}b.onclick=function(){moMa(m.pn)};box.appendChild(b)});
  if(kq.length>60)box.appendChild(el('div','trong','Còn '+(kq.length-60)+' mã nữa, gõ thêm để thu hẹp.'))}

function moMa(pn,giu){var m=D.ma.filter(function(x){return x.pn===pn})[0];if(!m)return;chon=pn;var c=$('ct');c.textContent='';$('tim').hidden=true;c.hidden=false;
  var l=el('button','lui','← Danh sách');l.type='button';l.onclick=function(){chon=null;c.hidden=true;$('tim').hidden=false};c.appendChild(l);
  var k=el('div','card'),h=el('div','dau'),t=el('div');t.appendChild(el('h2','',m.pn));t.appendChild(el('p','',m.ten||'Chưa có tên'));h.appendChild(t);
  var s=el('div','so',m.ton);s.appendChild(el('small','',m.dvt+' còn tồn'));h.appendChild(s);k.appendChild(h);
  if(!AD){veKtv(m,k,c);if(!giu)window.scrollTo(0,0);return}
  var cg=m.dot.filter(function(d){return d.gia>0}),conG=cg.filter(function(d){return d.con>0});
  var tg=conG.reduce(function(a,d){return a+d.con*d.gia},0),tc=conG.reduce(function(a,d){return a+d.con},0);
  var ds=conG.length?conG:cg,cao=ds.reduce(function(a,d){return Math.max(a,d.gia)},0),bq=tc?tg/tc:0;
  var g=el('div','gia');[['Giá nhập gần nhất (chưa VAT)',cg.length?cg[0].gia:0],[conG.length?'Cao nhất (hàng còn tồn)':'Cao nhất (các đợt)',cao],['Bình quân hàng còn tồn',bq]].forEach(function(x){var d=el('div');d.appendChild(el('span','',x[0]));d.appendChild(el('b','',tien(x[1])));g.appendChild(d)});k.appendChild(g);c.appendChild(k);

  var ti=el('div','tinh');ti.appendChild(el('h3','','Tính giá bán (chưa VAT)'));var hai=el('div','hai');
  function o(nhan,id){var d=el('div'),a=el('label','',nhan),i=el('input');a.htmlFor=id;i.id=id;i.inputMode='numeric';i.autocomplete='off';d.appendChild(a);d.appendChild(i);hai.appendChild(d);return i}
  var iL=o('Muốn lãi (%)','iLai'),iB=o('Giá bán dự kiến (đ)','iBan');ti.appendChild(hai);var gc=el('p','',''),gv=el('p','','');ti.appendChild(gc);ti.appendChild(gv);c.appendChild(ti);

  var kh=el('div','card kh');kh.appendChild(el('h3','','Giá nhập từng đợt (chưa VAT)'));var o2=el('label','o');var cb=el('input');cb.type='checkbox';cb.checked=conG.length>0;o2.appendChild(cb);o2.appendChild(document.createTextNode('Chỉ hiện đợt còn hàng'));kh.appendChild(o2);
  var bg=el('div','bang');kh.appendChild(bg);c.appendChild(kh);
  function ve(){var ban=soNhap(iB.value);bg.textContent='';var tb=el('table'),r=el('tr');['Đợt nhập','Còn / Nhập','Giá nhập'].concat(ban?['Lãi / cái']:[]).forEach(function(x,i){r.appendChild(el('th',i?'r':'',x))});tb.appendChild(r);
    var hien=m.dot.filter(function(d){return !cb.checked||d.con>0});
    hien.forEach(function(d){var r=el('tr',d.con>0?'':'het');var p=el('td','po');p.appendChild(el('b','',ngay(d.ngay)));p.appendChild(el('br'));p.appendChild(document.createTextNode(d.po?'PO: '+d.po:'Không có PO'));if(d.soDo){p.appendChild(el('br'));p.appendChild(document.createTextNode('DO: '+d.soDo))}var phu=[d.kho,d.tt==='Like new'?'Like new':''].filter(Boolean).join(' · ');if(phu){p.appendChild(el('br'));p.appendChild(el('small','',phu))}if(d.luuY){p.appendChild(el('br'));p.appendChild(el('span','luuy',d.luuY))}r.appendChild(p);var co=el('td','r');co.appendChild(el(d.con>0?'b':'span','',d.con));co.appendChild(document.createTextNode(' / '+d.sl));r.appendChild(co);r.appendChild(el('td','r',d.gia?tien(d.gia):'Chưa có giá'));
      if(ban){var la=d.gia?ban-d.gia:null;r.appendChild(el('td','r '+(la===null?'':la>=0?'lai':'lo'),la===null?'—':(la>=0?'+':'−')+Math.abs(Math.round(la)).toLocaleString('vi-VN')+'\n('+Math.round(la/d.gia*100)+'%)'))}tb.appendChild(r)});
    if(!hien.length)bg.appendChild(el('div','trong',m.dot.length?'Mã này đã hết hàng. Bỏ chọn ô trên để xem các đợt cũ.':'Mã này chưa có đợt nhập nào.'));else bg.appendChild(tb);
    gc.textContent=!cao?'Mã này chưa có giá nhập nên chưa tính được.':ban?'So với giá nhập cao nhất '+tien(cao)+': '+(ban>=cao?'lãi ':'lỗ ')+Math.abs(Math.round(ban-cao)).toLocaleString('vi-VN')+' đ mỗi cái.':'Tính theo giá nhập cao nhất ('+tien(cao)+') để không đợt nào bị lỗ.';gv.textContent=ban?'Giá bán gồm VAT 8%: '+tien(ban*1.08)+' đ. Gồm VAT 10%: '+tien(ban*1.1)+' đ.':''}
  iL.oninput=function(){var p=parseFloat(iL.value.replace(',','.'));iB.value=cao&&p>=0?Math.ceil(cao*(1+p/100)/1000)*1000:'';if(iB.value)iB.value=Number(iB.value).toLocaleString('vi-VN');ve()};
  iB.oninput=function(){var v=soNhap(iB.value);iB.value=v?v.toLocaleString('vi-VN'):'';iL.value=v&&cao?String(Math.round((v/cao-1)*1000)/10).replace('.',','):'';ve()};
  cb.onchange=ve;ve();
  if(m.ton>0){var x=el('button','nut','Xuất mã này');x.type='button';x.style.cssText='width:100%;margin-top:16px';x.onclick=function(){the('xuat');chonMa(m)};c.appendChild(x)}
  if(!giu)window.scrollTo(0,0)}

function veKtv(m,k,c){c.appendChild(k);var h=el('div','card kh');h.style.marginTop='16px';h.appendChild(el('h3','','Hàng còn ở đâu'));if(!m.dot.length)h.appendChild(el('div','trong','Mã này đã hết hàng.'));else{var b=el('div','bang'),tb=el('table'),r=el('tr');b.style.marginTop='10px';['Kho','Ngày nhập','Còn'].forEach(function(x,i){r.appendChild(el('th',i===2?'r':'',x))});tb.appendChild(r);
  m.dot.forEach(function(d){var r=el('tr'),p=el('td','',d.kho||'Chưa ghi kho');[d.tt==='Like new'?'Like new':'',d.luuY].filter(Boolean).forEach(function(x){p.appendChild(el('br'));p.appendChild(el('span','luuy',x))});r.appendChild(p);r.appendChild(el('td','',ngay(d.ngay)));var n=el('td','r');n.appendChild(el('b','',d.con));r.appendChild(n);tb.appendChild(r)});b.appendChild(tb);h.appendChild(b)}c.appendChild(h)}
function the(t){[['ton','Ton'],['xuat','Xuat'],['nhap','Nhap'],['phieu','Phieu'],['bao','Bao'],['dm','Dm'],['nap','Nap']].forEach(function(x){$('m'+x[1]).hidden=x[0]!==t;$('t'+x[1]).setAttribute('aria-selected',x[0]===t)});bao()}
function goiY(o,hop,loc,ve,chonF){o.addEventListener('input',function(){hien()});o.addEventListener('focus',function(){hien()});
  function hien(){hop.textContent='';if(!D||!AD||!o.value.trim()){hop.hidden=true;return}var tu=bo(o.value).split(/\s+/).filter(Boolean),kq=loc(tu);hop.hidden=!kq.length;kq.slice(0,20).forEach(function(k){var b=el('button');b.type='button';ve(b,k);b.onclick=function(){hop.hidden=true;chonF(k)};hop.appendChild(b)})}}
goiY($('xMa'),$('gMa'),function(tu){return D.ma.filter(function(m){return m.ton>0&&m.pn!=='CHUA-CO-MA'&&tu.every(function(t){return m.kt.indexOf(t)>=0})})},function(b,m){b.appendChild(el('b','',m.pn));b.appendChild(document.createTextNode(' '+m.ten+' '));b.appendChild(el('small','','còn '+m.ton))},function(m){chonMa(m)});
goiY($('xKhach'),$('gKhach'),function(tu){return D.khach.filter(function(k){var x=bo(k);return tu.every(function(t){return x.indexOf(t)>=0})})},function(b,k){b.textContent=k},function(k){$('xKhach').value=k;xemKhach()});
$('xMa').addEventListener('input',function(){cu=null;veDot()});
$('xKhach').addEventListener('input',xemKhach);
function coKhach(){var v=$('xKhach').value.trim().replace(/\s+/g,' ').toLowerCase();return D&&D.khach.some(function(k){return k.toLowerCase()===v})}
function xemKhach(){var m=$('xKhach').value.trim()&&!coKhach();$('oMoi').hidden=!m;if(!m)$('xMoi').checked=false}
var dotX=[];
function chonMa(m){cu=m;$('xMa').value=m.pn+(m.ten?' - '+m.ten:'');$('gMa').hidden=true;veDot()}
function veDot(){var s=$('xDot'),v=s.value;s.textContent='';dotX=[];if(!cu){var o=el('option','','Chọn mã linh kiện trước');o.value='';s.appendChild(o);return}
  var gom={};cu.dot.forEach(function(d){if(d.con>0){var k=d.po+'|'+d.gia;if(!gom[k]){gom[k]={po:d.po,gia:d.gia,con:0,ngay:d.ngay,luuY:d.luuY,dsDo:[]};dotX.push(gom[k])}if(d.soDo&&gom[k].dsDo.indexOf(d.soDo)<0)gom[k].dsDo.push(d.soDo);gom[k].con+=d.con;gom[k].ngay=d.ngay}});
  dotX.sort(function(a,b){var x=/Thất lạc|Không thấy/.test(a.luuY),y=/Thất lạc|Không thấy/.test(b.luuY);return x!==y?(x?1:-1):a.ngay<b.ngay?-1:1}); // đợt nhập trước gợi ý trước, đợt thất lạc để cuối
  if(!dotX.length){var h=el('option','','Mã này đã hết hàng');h.value='';s.appendChild(h);return}
  dotX.forEach(function(d,i){var o=el('option','',(d.po||'Không có PO')+(d.dsDo.length?' | DO '+d.dsDo.join(', '):'')+' | '+(d.gia?tien(d.gia)+' đ':'chưa có giá')+' | còn '+d.con+' | '+ngay(d.ngay)+(d.luuY?' | '+d.luuY:''));o.value=i;s.appendChild(o)});if(v&&dotX[v])s.value=v}

$('f').onsubmit=function(e){e.preventDefault();var d=dotX[$('xDot').value],sl=Number($('xSl').value);
  if(!cu)return bao('loi','Bạn chọn mã linh kiện trong danh sách gợi ý.');if(!d)return bao('loi','Bạn chọn đợt nhập.');
  if(!(sl>0)||sl%1)return bao('loi','Số lượng phải là số nguyên lớn hơn 0.');if(sl>d.con)return bao('loi','Đợt này chỉ còn '+d.con+'. Bạn giảm số lượng hoặc chọn đợt khác.');
  if(!$('xNgay').value)return bao('loi','Bạn chọn ngày xuất.');if(!$('xLoai').value)return bao('loi','Bạn chọn loại xuất.');if(!$('xKhach').value.trim())return bao('loi','Bạn nhập khách hàng.');
  if(!coKhach()&&!$('xMoi').checked)return bao('loi','Khách này chưa có trong danh sách. Bạn chọn tên gợi ý, hoặc đánh dấu "Đây là khách mới".');if(!$('xAdmin').value)return bao('loi','Bạn chọn admin.');
  bao();$('luu').disabled=true;$('luu').textContent='Đang lưu…';
  goi('luuXuat',[THE,{pn:cu.pn,po:d.po,gia:d.gia,sl:sl,ngay:$('xNgay').value,loai:$('xLoai').value,khach:$('xKhach').value,khachMoi:$('xMoi').checked,ktv:$('xKtv').value,admin:$('xAdmin').value,tt:$('xTt').value,ghiChu:$('xGhi').value}],function(k){
    cu=null;$('xMa').value='';$('xSl').value=1;$('xGhi').value='';veDot();daLuu(k,'xuất '+k.sl+' × '+k.pn+' cho '+k.khach)},
    function(){$('luu').disabled=false;$('luu').textContent='Lưu phiếu xuất'})};
function daLuu(k,chu){bao('tot','Đã lưu: '+chu+'. Còn tồn '+k.ton+'. ('+(k.loai==='N'?'NhapKho':'XuatKho')+', dòng '+k.dong+')','Hoàn tác',function(){goi('xoaPhieu',[THE,k],function(){bao('tot','Đã hoàn tác phiếu '+(k.loai==='N'?'nhập ':'xuất ')+k.pn+'.');tai()})});tai()}

function maNhap(){var v=bo($('nMa').value).replace(/\s+/g,'');return D&&D.ma.filter(function(m){return bo(m.pn).replace(/\s+/g,'')===v})[0]}
function xemMa(){var v=$('nMa').value.trim(),m=v&&maNhap();$('nMoi').hidden=!v||!!m;$('nBao').textContent='';if(m){var g=m.dot.filter(function(d){return d.gia>0})[0];$('nBao').textContent=m.ten+', đang tồn '+m.ton+(g?'. Giá nhập gần nhất '+tien(g.gia)+' đ ('+ngay(g.ngay)+').':'.')}else if(v)$('nBao').textContent='Mã này chưa có trong danh mục. Kiểm tra lại Part No, hoặc điền tên hàng để tạo mã mới.'}
goiY($('nMa'),$('gnMa'),function(tu){return D.ma.filter(function(m){return m.pn!=='CHUA-CO-MA'&&tu.every(function(t){return m.kt.indexOf(t)>=0})})},function(b,m){b.appendChild(el('b','',m.pn));b.appendChild(document.createTextNode(' '+m.ten))},function(m){$('nMa').value=m.pn;xemMa()});
$('nMa').addEventListener('input',xemMa);
function oTien(i){i.addEventListener('input',function(){var v=i.value.replace(/[^\d]/g,'');i.value=v?Number(v).toLocaleString('vi-VN'):''})}
function giaTri(i){var v=i.value.replace(/[^\d]/g,'');return v===''?'':Number(v)}
oTien($('nGia'));
$('fn').onsubmit=function(e){e.preventDefault();var sl=Number($('nSl').value),m=maNhap();
  if(!$('nNgay').value)return bao('loi','Bạn chọn ngày nhập.');if(!$('nPo').value.trim())return bao('loi','Bạn nhập số PO.');if(!$('nMa').value.trim())return bao('loi','Bạn nhập Part No.');
  if(!m&&!$('nTen').value.trim())return bao('loi','Mã này chưa có trong danh mục. Bạn điền tên hàng để tạo mã mới.');if(!(sl>0)||sl%1)return bao('loi','Số lượng phải là số nguyên lớn hơn 0.');
  if(!$('nTt').value||!$('nKho').value)return bao('loi','Bạn chọn tình trạng hàng và kho.');
  bao();$('nLuu').disabled=true;$('nLuu').textContent='Đang lưu…';
  goi('luuNhap',[THE,{ngay:$('nNgay').value,po:$('nPo').value,soDo:$('nDo').value,pn:$('nMa').value,ten:$('nTen').value,dvt:$('nDvt').value,sl:sl,gia:giaTri($('nGia')),tt:$('nTt').value,kho:$('nKho').value,ghiChu:$('nGhi').value}],function(k){
    ['nMa','nTen','nGia','nGhi'].forEach(function(i){$(i).value=''});$('nSl').value=1;xemMa();daLuu(k,'nhập '+k.sl+' × '+k.pn+', PO '+k.po+($('nDo').value.trim()?', DO '+$('nDo').value.trim():''))},function(){$('nLuu').disabled=false;$('nLuu').textContent='Lưu phiếu nhập'})};

var kt=null;
function veNap(k,xong){var b=$('kqNap'),d=k.dem,c=el('div','card'),g=el('div','gia');b.textContent='';g.style.borderTop='0';
  [[xong?'Đã nạp phiếu nhập':'Sẽ nạp phiếu nhập',d.nhap],[xong?'Đã nạp phiếu xuất':'Sẽ nạp phiếu xuất',d.xuat],['Bỏ qua vì đã có',d.trung]].forEach(function(x){var o=el('div');o.appendChild(el('span','',x[0]));o.appendChild(el('b','',x[1]));g.appendChild(o)});c.appendChild(g);b.appendChild(c);
  [['Mã mới sẽ thêm vào DanhMuc',k.maMoi],['Khách mới sẽ thêm vào DanhMuc. Kiểm tra xem có khách nào đã có tên khác không',k.khachMoi]].forEach(function(x){if(x[1].length&&!xong){var o=el('div','tb');o.style.cssText='background:var(--warnbg);color:var(--warn);margin-top:14px';o.textContent=x[0]+' ('+x[1].length+'): '+x[1].slice(0,40).join('; ')+(x[1].length>40?'…':'');b.appendChild(o)}});
  if(d.loi){var h=el('div','card kh');h.style.marginTop='14px';h.appendChild(el('h3','','Cần sửa '+d.loi+' dòng (chưa nạp)'));var w=el('div','bang'),t=el('table'),r=el('tr');w.style.marginTop='10px';['Dòng','Part No','Cần sửa'].forEach(function(x){r.appendChild(el('th','',x))});t.appendChild(r);k.loi.forEach(function(x){var r=el('tr');[x.dong,x.pn,x.loi].forEach(function(y){r.appendChild(el('td','',y))});t.appendChild(r)});w.appendChild(t);h.appendChild(w);if(d.loi>k.loi.length)h.appendChild(el('div','trong','Các dòng còn lại xem ở cột U của sheet NapExcel.'));b.appendChild(h)}}
$('kNap').onclick=function(){var n=this;bao();$('gNap').hidden=true;$('kqNap').textContent='';n.disabled=true;n.textContent='Đang kiểm tra…';goi('kiemTraNap',[THE],function(k){kt=k;if(!k.dem.tong)return bao('loi','Sheet NapExcel chưa có dữ liệu.');veNap(k,false);$('gNap').hidden=!(k.dem.nhap||k.dem.xuat)},function(){n.disabled=false;n.textContent='Kiểm tra'})};
$('gNap').onclick=function(){var n=this;bao();n.disabled=$('kNap').disabled=true;n.textContent='Đang nạp, đừng đóng trang…';goi('napExcel',[THE,kt.dem],function(k){n.hidden=true;veNap(k,true);bao('tot','Đã nạp '+k.dem.nhap+' phiếu nhập và '+k.dem.xuat+' phiếu xuất.'+(k.dem.loi?' Còn '+k.dem.loi+' dòng cần sửa.':''));tai()},function(){n.disabled=$('kNap').disabled=false;n.textContent='Nạp vào kho'})};

function timP(){$('pNut').disabled=true;$('pNut').textContent='Đang tìm…';goi('timPhieu',[THE,{loai:$('pLoai').value,q:$('pQ').value}],function(ds){var b=$('pDs');b.textContent='';if(!ds.length)b.appendChild(el('div','trong','Không thấy phiếu nào.'));
  ds.forEach(function(p){var n=el('button');n.type='button';n.appendChild(el('b','',ngay(p.ngay)+' · '+p.pn));n.appendChild(el('div','ton',p.sl));n.appendChild(el('span','',p.po+(p.soDo?' · DO '+p.soDo:'')+(p.khach?' · '+p.khach:p.kho?' · '+p.kho:'')));n.onclick=function(){moP(p)};b.appendChild(n)})},function(){$('pNut').disabled=false;$('pNut').textContent='Tìm phiếu'})}
$('fp').onsubmit=function(e){e.preventDefault();bao();timP()};
function dongP(){$('pSua').hidden=true;$('pSua').textContent='';$('pTim').hidden=false}
function moP(p){bao();var s=$('pSua'),N=p.loai==='N';s.textContent='';s.hidden=false;$('pTim').hidden=true;var l=el('button','lui','← Danh sách phiếu');l.type='button';l.onclick=dongP;s.appendChild(l);
  var f=el('form','card hep');f.noValidate=true;f.appendChild(el('h3','',(N?'Phiếu nhập ':'Phiếu xuất ')+p.pn+' ('+(N?'NhapKho':'XuatKho')+', dòng '+p.dong+')')).style.margin='0';f.appendChild(el('div','phu',p.ten));
  function o(nhan,id,v,ds,kieu){var d=el('div'),a=el('label','',nhan),i=el(ds?'select':'input');i.id='s_'+id;a.htmlFor=i.id;if(ds){[''].concat(ds.indexOf(v)<0&&v?[v].concat(ds):ds).forEach(function(x){var q=el('option','',x||'Không ghi');q.value=x;i.appendChild(q)})}else i.type=kieu||'text';i.value=v;d.appendChild(a);d.appendChild(i);f.appendChild(d);return i}
  var I={ngay:o('Ngày','ngay',p.ngay,null,'date'),po:o('Số PO','po',p.po),sl:o('Số lượng','sl',p.sl,null,'number'),gia:o('Đơn giá chưa VAT (đ)','gia',p.gia===''?'':Number(p.gia).toLocaleString('vi-VN'))};var gg=I.gia.value;I.gia.inputMode='numeric';oTien(I.gia);I.gia.dataset.g='1';
  if(N){I.soDo=o('Số DO','do',p.soDo);I.tt=o('Tình trạng hàng','tt',p.tt,D.tinhTrang);I.kho=o('Kho','kho',p.kho,D.kho)}else{I.loaiXuat=o('Loại xuất','lx',p.loaiXuat,D.loaiXuat);I.khach=o('Khách hàng / Công trình','kh',p.khach);I.khach.setAttribute('list','dsK');var dl=el('datalist');dl.id='dsK';D.khach.forEach(function(k){var q=el('option');q.value=k;dl.appendChild(q)});f.appendChild(dl);
    var lm=el('label','o'),cm=el('input');cm.type='checkbox';lm.appendChild(cm);lm.appendChild(document.createTextNode('Nếu là tên khách mới, thêm vào danh sách'));f.appendChild(lm);I.ktv=o('KTV','ktv',p.ktv,D.ktv);I.admin=o('Admin','ad',p.admin,D.admin);I.tt=o('Thanh toán','tt',p.tt,D.thanhToan)}
  I.ghiChu=o('Ghi chú','gc',p.ghiChu);
  var ln=el('button','nut','Lưu thay đổi');ln.type='submit';f.appendChild(ln);var x=el('button','nut phu xoa','Xóa phiếu này');x.type='button';f.appendChild(x);s.appendChild(f);
  function bat(k){ln.disabled=x.disabled=!k}
  f.onsubmit=function(e){e.preventDefault();var m={};Object.keys(I).forEach(function(k){m[k]=I[k].value});m.gia=I.gia.value===gg?p.gia:giaTri(I.gia);m.khachMoi=!N&&cm.checked;bao();bat(false);ln.textContent='Đang lưu…';goi('suaPhieu',[THE,p,m],function(){dongP();bao('tot','Đã lưu thay đổi phiếu '+p.pn+'.');timP();tai()},function(){bat(true);ln.textContent='Lưu thay đổi'})};
  var hoi=false;x.onclick=function(){if(!hoi){hoi=true;x.textContent='Bấm lần nữa để xóa hẳn phiếu này';return}bao();bat(false);x.textContent='Đang xóa…';goi('xoaPhieu',[THE,p],function(){dongP();bao('tot','Đã xóa phiếu '+p.pn+'.');timP();tai()},function(){bat(true);hoi=false;x.textContent='Xóa phiếu này'})};window.scrollTo(0,0)}
$('tTon').onclick=function(){the('ton')};$('tXuat').onclick=function(){the('xuat')};$('tNhap').onclick=function(){the('nhap')};$('tPhieu').onclick=function(){the('phieu')};$('tDm').onclick=function(){the('dm');dmBo();moDm()};$('tBao').onclick=function(){the('bao')};$('xTon').onclick=function(){xuatTon(this,false)};$('xHet').onclick=function(){xuatTon(this,true)};$('tNap').onclick=function(){the('nap')};$('q').oninput=veDs;$('conHang').onchange=veDs;$('taiLai').onclick=function(){tai()};
(function(){var n=new Date(),p=function(x){return(x<10?'0':'')+x},s=n.getFullYear()+'-'+p(n.getMonth()+1)+'-'+p(n.getDate());['xNgay','nNgay'].forEach(function(i){$(i).value=s;$(i).max=s})})();
$('vTen').value=nho('ten');THE=nho('the');if(THE)vao();
