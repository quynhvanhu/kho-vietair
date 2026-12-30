/* Nhập kho: một PO nhiều mã, tối đa 5 dòng - Lucia VA Tech */
var ND=[];
function maNhap(v){v=bo(v).replace(/\s+/g,'');return v&&D&&D.ma.filter(function(m){return bo(m.pn).replace(/\s+/g,'')===v})[0]}
function themDong(){if(ND.length>=5)return;var x={},g=el('div','ndNhom'),r=el('div','nd');
  function o(nhan,c){var d=el('div',c||''),i=el('input');i.autocomplete='off';i.setAttribute('aria-label',nhan);d.appendChild(i);r.appendChild(d);return i}
  x.pn=o('Part No','ndPn');x.pn.placeholder='Gõ Part No hoặc tên hàng';x.sl=o('Số lượng');x.sl.type='number';x.sl.inputMode='numeric';x.sl.min=1;x.sl.step=1;x.sl.placeholder='SL';x.gia=o('Đơn giá chưa VAT');x.gia.inputMode='numeric';x.gia.placeholder='Đơn giá';oTien(x.gia);
  var b=el('button','ndXoa','×');b.type='button';b.title='Bỏ dòng này';b.setAttribute('aria-label','Bỏ dòng này');b.onclick=function(){ND.splice(ND.indexOf(x),1);g.remove();if(!ND.length)themDong();veTong()};r.appendChild(b);g.appendChild(r);
  var hop=el('div','goiy');hop.hidden=true;g.appendChild(hop);x.bao=el('div','phu');g.appendChild(x.bao);
  x.moi=el('div','hai ndMoi');x.moi.hidden=true;[['ten','Tên hàng (mã mới)',''],['dvt','Đơn vị tính','Cái']].forEach(function(y){var d=el('div'),l=el('label','',y[1]),i=el('input');i.value=y[2];i.autocomplete='off';l.appendChild(i);d.appendChild(l);x.moi.appendChild(d);x[y[0]]=i});g.appendChild(x.moi);
  x.xem=function(){var v=x.pn.value.trim(),m=v&&maNhap(v);x.moi.hidden=!v||!!m;x.bao.textContent='';if(m){var q=m.dot.filter(function(d){return d.gia>0})[0];x.bao.textContent=m.ten+', đang tồn '+m.ton+(q?'. Giá nhập gần nhất '+tien(q.gia)+' đ ('+ngay(q.ngay)+').':'.')}else if(v)x.bao.textContent='Mã này chưa có trong danh mục. Kiểm tra lại Part No, hoặc điền tên hàng để tạo mã mới.'};
  goiY(x.pn,hop,function(tu){return D.ma.filter(function(m){return m.pn!=='CHUA-CO-MA'&&tu.every(function(t){return m.kt.indexOf(t)>=0})})},function(b,m){b.appendChild(el('b','',m.pn));b.appendChild(document.createTextNode(' '+m.ten))},function(m){x.pn.value=m.pn;x.xem();x.sl.focus()});
  x.pn.addEventListener('input',x.xem);[x.sl,x.gia].forEach(function(i){i.addEventListener('input',veTong);i.addEventListener('focus',function(){hop.hidden=true})});
  /* Enter chuyển ô, không lưu nhầm phiếu */
  [x.pn,x.sl,x.gia].forEach(function(i,k,a){i.addEventListener('keydown',function(e){if(e.key!=='Enter')return;e.preventDefault();hop.hidden=true;if(k<2)return a[k+1].focus();var n=ND[ND.indexOf(x)+1];if(!n&&x.pn.value.trim()&&ND.length<5){themDong();n=ND[ND.length-1]}if(n)n.pn.focus();else $('nLuu').focus()})});
  ND.push(x);$('nDs').appendChild(g);veTong()}
function coDong(x){return!!(x.pn.value.trim()||x.sl.value||x.gia.value.trim())}
function veTong(){var sl=0,t=0,n=0;ND.forEach(function(x){if(!coDong(x))return;var s=Number(x.sl.value)||0;n++;sl+=s;t+=s*(giaTri(x.gia)||0)});$('nTong').textContent=n?n+' mã, '+sl+' cái, thành tiền '+(t?tien(t)+' đ':'chưa có'):'';$('nThem').hidden=ND.length>=5;$('nHet').hidden=ND.length<5}
$('nThem').onclick=function(){themDong();ND[ND.length-1].pn.focus()};$('nSang').onclick=function(){the('nap')};
themDong();
$('fn').onsubmit=function(e){e.preventDefault();var ds=ND.filter(coDong),loi='';
  if(!$('nNgay').value)return bao('loi','Bạn chọn ngày nhập.');if(!$('nPo').value.trim())return bao('loi','Bạn nhập số PO.');if(!$('nKho').value||!$('nTt').value)return bao('loi','Bạn chọn kho và tình trạng hàng.');
  if(!ds.length)return bao('loi','Bạn nhập ít nhất một Part No.');
  ds.some(function(x){var sl=Number(x.sl.value),d='Dòng '+(ND.indexOf(x)+1)+': ';if(!x.pn.value.trim())loi=d+'thiếu Part No.';else if(!maNhap(x.pn.value)&&!x.ten.value.trim())loi=d+'mã '+x.pn.value.trim()+' chưa có trong danh mục. Bạn điền tên hàng để tạo mã mới.';else if(!(sl>0)||sl%1)loi=d+'số lượng phải là số nguyên lớn hơn 0.';return loi});
  if(loi)return bao('loi',loi);
  bao();$('nLuu').disabled=true;$('nLuu').textContent='Đang lưu…';
  goi('luuNhap',[THE,{ngay:$('nNgay').value,po:$('nPo').value,soDo:$('nDo').value,tt:$('nTt').value,kho:$('nKho').value,ghiChu:$('nGhi').value,dong:ds.map(function(x){return{pn:x.pn.value,ten:x.ten.value,dvt:x.dvt.value,sl:Number(x.sl.value),gia:giaTri(x.gia)}})}],function(k){
    var q=k.ds,DO=$('nDo').value.trim();['nPo','nDo','nGhi'].forEach(function(i){$(i).value=''});ND=[];$('nDs').textContent='';themDong();
    bao('tot','Đã lưu PO '+q[0].po+(DO?', DO '+DO:'')+': '+q.map(function(x){return x.sl+' × '+x.pn+' (còn tồn '+x.ton+')'}).join('; ')+'. NhapKho, dòng '+q[0].dong+(q.length>1?' đến '+q[q.length-1].dong:'')+'.','Hoàn tác',function(){goi('xoaNhieu',[THE,q],function(){bao('tot','Đã hoàn tác '+q.length+' dòng nhập của PO '+q[0].po+'.');tai()})});tai()},function(){$('nLuu').disabled=false;$('nLuu').textContent='Lưu phiếu nhập'})};

