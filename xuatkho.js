/* Xuất kho: một khách nhiều mã, tối đa 5 dòng - Lucia VA Tech */
var XD=[];
function lech(d){return/Thất lạc|Không thấy/.test(d.luuY)}
/* gộp các đợt cùng PO và giá, tách riêng hàng thất lạc; đợt nhập trước gợi ý trước, hàng thất lạc để cuối */
function dotXuat(m){var gom={},ds=[];m.dot.forEach(function(d){if(d.con>0){var l=lech(d),k=d.po+'|'+d.gia+'|'+l;if(!gom[k]){gom[k]={khoa:m.pn+'|'+k,po:d.po,gia:d.gia,lac:l,con:0,ngay:d.ngay,luuY:'',dsDo:[]};ds.push(gom[k])}(d.luuY||'').split('; ').forEach(function(y){if(y&&gom[k].luuY.split('; ').indexOf(y)<0)gom[k].luuY+=(gom[k].luuY?'; ':'')+y});if(d.soDo&&gom[k].dsDo.indexOf(d.soDo)<0)gom[k].dsDo.push(d.soDo);gom[k].con+=d.con;gom[k].ngay=d.ngay}});
  return ds.sort(function(a,b){return a.lac!==b.lac?(a.lac?1:-1):a.ngay<b.ngay?-1:1})}
function soLac(m){return m.dot.reduce(function(t,d){return t+(lech(d)?d.con:0)},0)}
function maXuat(v){v=bo(v).replace(/\s+/g,'');return v&&D&&AD&&D.ma.filter(function(m){return m.ton>0&&m.pn!=='CHUA-CO-MA'&&bo(m.pn).replace(/\s+/g,'')===v})[0]||null}
function themXuat(){if(XD.length>=5)return null;var x={m:null,ds:[]},g=el('div','ndNhom'),r=el('div','nd xd');
  x.pn=el('input');x.pn.autocomplete='off';x.pn.placeholder='Gõ Part No hoặc tên hàng';x.pn.setAttribute('aria-label','Part No');
  x.dot=el('select');x.dot.setAttribute('aria-label','Đợt nhập');
  x.sl=el('input');x.sl.type='number';x.sl.inputMode='numeric';x.sl.min=1;x.sl.step=1;x.sl.placeholder='SL';x.sl.setAttribute('aria-label','Số lượng xuất');
  x.ban=el('input');x.ban.inputMode='numeric';x.ban.autocomplete='off';x.ban.placeholder='Giá bán';x.ban.setAttribute('aria-label','Giá bán chưa VAT');oTien(x.ban);
  [[x.pn,'ndPn'],[x.dot,'ndDot'],[x.sl,''],[x.ban,'']].forEach(function(y){var d=el('div',y[1]);d.appendChild(y[0]);r.appendChild(d)});
  var b=el('button','ndXoa','×');b.type='button';b.title='Bỏ dòng này';b.setAttribute('aria-label','Bỏ dòng này');b.onclick=function(){XD.splice(XD.indexOf(x),1);g.remove();if(!XD.length)themXuat();tongXuat()};r.appendChild(b);g.appendChild(r);
  x.hop=el('div','goiy');x.hop.hidden=true;g.appendChild(x.hop);x.bao=el('div','phu');g.appendChild(x.bao);x.lai=el('div','phu');g.appendChild(x.lai);x.luu=el('div');g.appendChild(x.luu);
  x.chon=function(m){x.m=m;x.pn.value=m.pn;x.hop.hidden=true;x.ve();if(!x.sl.value)x.sl.value=1;tongXuat()};
  /* giu: khóa của đợt đang chọn, để tải lại số liệu không mất lựa chọn */
  x.ve=function(giu){x.dot.textContent='';x.ds=x.m?dotXuat(x.m):[];x.bao.textContent=x.m?x.m.ten+', còn tồn '+x.m.ton+(soLac(x.m)?', trong đó '+soLac(x.m)+' thất lạc':''):x.pn.value.trim()?'Chọn mã trong danh sách gợi ý. Mã đã hết hàng thì không hiện.':'';
    if(!x.ds.length){var o=el('option','',x.m?'Mã này đã hết hàng':'Chọn mã trước');o.value='';x.dot.appendChild(o);return}
    x.ds.forEach(function(d,i){var o=el('option','',(d.po||'Không có PO')+(d.dsDo.length?' | DO '+d.dsDo.join(', '):'')+' | '+(d.gia?tien(d.gia)+' đ':'chưa có giá')+' | còn '+d.con+' | '+ngay(d.ngay)+(d.luuY?' | '+d.luuY:''));o.value=i;x.dot.appendChild(o)});
    var khac=XD.filter(function(y){return y!==x}).map(function(y){var d=y.ds[y.dot.value];return d&&d.khoa}),k=-1;
    x.ds.forEach(function(d,i){if(giu&&d.khoa===giu)k=i});if(k<0)x.ds.some(function(d,i){if(khac.indexOf(d.khoa)<0){k=i;return true}});x.dot.value=k<0?0:k};
  goiY(x.pn,x.hop,function(tu){return D.ma.filter(function(m){return m.ton>0&&m.pn!=='CHUA-CO-MA'&&tu.every(function(t){return m.kt.indexOf(t)>=0})})},function(b,m){b.appendChild(el('b','',m.pn));b.appendChild(document.createTextNode(' '+m.ten+' '));b.appendChild(el('small','','còn '+m.ton))},function(m){x.chon(m);x.sl.focus()});
  x.pn.addEventListener('input',function(){x.m=maXuat(x.pn.value);x.ve();if(x.m&&!x.sl.value)x.sl.value=1;tongXuat()});
  x.pn.addEventListener('blur',function(){if(x.m)x.pn.value=x.m.pn});
  [x.dot,x.sl,x.ban].forEach(function(i){i.addEventListener('input',tongXuat);i.addEventListener('focus',function(){x.hop.hidden=true})});
  /* Enter chuyển ô, không lưu nhầm phiếu */
  x.pn.addEventListener('keydown',function(e){if(e.key!=='Enter')return;e.preventDefault();var n=x.hop.querySelector('button');if(!x.m&&!x.hop.hidden&&n)n.click();x.hop.hidden=true;if(x.m)x.sl.focus()});
  x.sl.addEventListener('keydown',function(e){if(e.key!=='Enter')return;e.preventDefault();x.ban.focus()});
  x.ban.addEventListener('keydown',function(e){if(e.key!=='Enter')return;e.preventDefault();var n=XD[XD.indexOf(x)+1];if(!n&&x.m)n=themXuat();if(n)n.pn.focus();else $('luu').focus()});
  XD.push(x);$('xDs').appendChild(g);x.ve();tongXuat();return x}
function coXuat(x){return!!(x.m||x.pn.value.trim())}
function tongXuat(){var n=0,sl=0,t=0,tb=0,lai=0,thieu=0;XD.forEach(function(x){var w=x.ds[x.dot.value];x.luu.textContent='';if(w&&w.luuY)x.luu.appendChild(el('span','luuy','Đợt này: '+w.luuY));if(!coXuat(x))return;var s=Number(x.sl.value)||0,d=x.ds[x.dot.value];n++;sl+=s;if(d)t+=s*d.gia;var b=giaTri(x.ban)||0;if(!b)thieu++;tb+=s*b;x.lai.textContent='';if(b&&d&&d.gia){var h=Math.round(b-d.gia);lai+=s*(b-d.gia);x.lai.appendChild(el('span',h<0?'lo':'lai',(h<0?'Lỗ ':'Lãi ')+Math.abs(h).toLocaleString('vi-VN')+' đ mỗi cái ('+Math.round(h/d.gia*100)+'%)'))}});
  var o=$('xTong');o.textContent='';if(n){o.appendChild(el('div','',n+' dòng, '+sl+' cái, giá nhập '+(t?tien(t)+' đ':'chưa có')));if(tb){var r=el('div','','Tiền bán chưa VAT '+tien(tb)+' đ, ');r.appendChild(el('span',lai<0?'lo':'lai',(lai<0?'lỗ ':'lãi ')+Math.abs(Math.round(lai)).toLocaleString('vi-VN')+' đ'));if(thieu)r.appendChild(document.createTextNode(' ('+thieu+' dòng chưa có giá bán)'));o.appendChild(r)}}$('xThem').hidden=XD.length>=5;$('xHetDong').hidden=XD.length<5}
function xoaXuat(){XD=[];$('xDs').textContent='';themXuat()}
/* gọi sau mỗi lần tải lại số liệu */
function napLaiXuat(){XD.forEach(function(x){if(!coXuat(x))return;var d=x.ds[x.dot.value];x.m=maXuat(x.pn.value);x.ve(d&&d.khoa)});tongXuat()}
/* nút "Xuất mã này" ở Tra tồn: thêm vào dòng trống, giữ các dòng đã chọn */
function chonMa(m,ban){var x=XD.filter(function(y){return!coXuat(y)})[0]||themXuat();if(!x)return bao('loi','Đã đủ 5 dòng. Bạn lưu phiếu này trước rồi thêm '+m.pn+'.');x.ban.value=ban?ban.toLocaleString('vi-VN'):'';x.chon(m)}
$('xThem').onclick=function(){themXuat().pn.focus()};$('xSang').onclick=function(){the('nap')};
themXuat();
$('f').onsubmit=function(e){e.preventDefault();var ds=XD.filter(coXuat),loi='',dung={};
  if(!$('xNgay').value)return bao('loi','Bạn chọn ngày xuất.');if(!$('xLoai').value)return bao('loi','Bạn chọn loại xuất.');if(!$('xKhach').value.trim())return bao('loi','Bạn nhập khách hàng.');
  if(!coKhach()&&!$('xMoi').checked)return bao('loi','Khách này chưa có trong danh sách. Bạn chọn tên gợi ý, hoặc đánh dấu "Đây là khách mới".');if(!$('xAdmin').value)return bao('loi','Bạn chọn admin.');
  if(!ds.length)return bao('loi','Bạn chọn ít nhất một mã linh kiện.');
  ds.some(function(x){var n='Dòng '+(XD.indexOf(x)+1)+': ',d=x.ds[x.dot.value],s=Number(x.sl.value);
    if(!x.m)loi=n+'bạn chọn mã linh kiện trong danh sách gợi ý.';else if(!d)loi=n+'mã này đã hết hàng.';else if(!(s>0)||s%1)loi=n+'số lượng phải là số nguyên lớn hơn 0.';
    else if(d.lac&&$('xLoai').value!=='Thất lạc / hư hỏng')loi=n+'đợt này đang ghi thất lạc nên chỉ xuất được với loại "Thất lạc / hư hỏng". Nếu đã tìm thấy hàng thì nhờ Ly bỏ nhãn trước.';
    else{dung[d.khoa]=(dung[d.khoa]||0)+s;if(dung[d.khoa]>d.con)loi=n+'đợt '+(d.po||'không có PO')+' của mã '+x.m.pn+' chỉ còn '+d.con+(dung[d.khoa]>s?', tính cả các dòng trên là '+dung[d.khoa]:'')+'. Bạn giảm số lượng hoặc thêm dòng lấy từ đợt khác.'}return loi});
  if(loi)return bao('loi',loi);
  bao();$('luu').disabled=true;$('luu').textContent='Đang lưu…';
  goi('luuXuat',[THE,{ngay:$('xNgay').value,loai:$('xLoai').value,khach:$('xKhach').value,khachMoi:$('xMoi').checked,ktv:$('xKtv').value,admin:$('xAdmin').value,tt:$('xTt').value,ghiChu:$('xGhi').value,dong:ds.map(function(x){var d=x.ds[x.dot.value];return{pn:x.m.pn,po:d.po,gia:d.gia,lac:d.lac,sl:Number(x.sl.value),giaBan:giaTri(x.ban)}})}],function(k){
    var q=k.ds;['xKhach','xGhi','xKtv','xTt'].forEach(function(i){$(i).value=''});xemKhach();xoaXuat();
    bao('tot','Đã lưu phiếu xuất cho '+q[0].khach+': '+q.map(function(x){return x.sl+' × '+x.pn+' (còn tồn '+x.ton+')'}).join('; ')+'. XuatKho, dòng '+q[0].dong+(q.length>1?' đến '+q[q.length-1].dong:'')+'.','Hoàn tác',function(){goi('xoaNhieu',[THE,q],function(){bao('tot','Đã hoàn tác '+q.length+' dòng xuất cho '+q[0].khach+'.');tai()})});tai()},function(){$('luu').disabled=false;$('luu').textContent='Lưu phiếu xuất'})};

