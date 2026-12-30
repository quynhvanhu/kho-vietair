/* Danh mục: linh kiện, khách hàng, người dùng, kho - Lucia VA Tech */
var DM=null,dmMuc='ma',dmTim='',DM_MUC=[['ma','Linh kiện'],['khach','Khách hàng'],['nguoi','Người dùng'],['kho','Kho']];
function dmGoi(viec,p,ok,nut){var cu=nut&&nut.textContent;bao();if(nut){nut.disabled=true;nut.textContent='Đang xử lý…'}
  goi('danhMuc',[THE,viec,p],ok,function(){if(nut){nut.disabled=false;nut.textContent=cu}})}
function dmBo(){$('dmBox').dataset.mo='';$('dmBox').textContent=''}
function moDm(tin){var s=$('dmSeg');s.textContent='';DM_MUC.forEach(function(x){var b=el('button',x[0]===dmMuc?'on':'',x[1]);b.type='button';b.onclick=function(){dmMuc=x[0];dmTim='';bao();dmBo();moDm()};s.appendChild(b)});
  if(dmMuc==='ma'){veDm();if(tin)bao('tot',tin);return}
  if(DM&&$('dmBox').dataset.mo!=='1')veDm();else if(!DM)$('dmBox').textContent='Đang tải…';
  goi('layDanhMuc',[THE],function(k){DM=k;if($('dmBox').dataset.mo!=='1')veDm();if(tin)bao('tot',tin)})}
/* sau khi lưu: về danh sách, lấy lại số liệu */
function dmXong(tin){dmBo();DM=null;tai(function(){moDm(tin)})}
function dmNguon(){return dmMuc==='ma'?D.ma.filter(function(m){return m.pn!=='CHUA-CO-MA'}).map(function(m){return{ten:m.pn,phu:m.ten||'Chưa có tên',nhan:m.dvt,mau:'',goc:m}}):
  DM[dmMuc].map(function(x){return dmMuc==='nguoi'?{ten:x.ten,phu:x.vai==='Admin'?'Admin, toàn quyền':'KTV, chỉ tra tồn',nhan:x.khoa?'Đã khóa':x.coPin?'Đang dùng':'Chưa có PIN',mau:x.khoa?'do':x.coPin?'xanh':'vang',goc:x}:{ten:x.ten,phu:x.phieu?x.phieu+(dmMuc==='kho'?' phiếu nhập':' phiếu xuất'):'Chưa có phiếu',nhan:x.an?'Đã ẩn':'',mau:'do',goc:x}})}
function veDm(){var b=$('dmBox');b.textContent='';b.dataset.mo='';if(!D||(dmMuc!=='ma'&&!DM))return;
  var c=el('div','card'),l=el('div','loc'),i=el('input'),ds=el('div','ds dm');i.type='search';i.autocomplete='off';i.value=dmTim;i.placeholder={ma:'Tìm Part No hoặc tên hàng',khach:'Tìm khách hàng, công trình',nguoi:'Tìm tên',kho:'Tìm kho'}[dmMuc];i.setAttribute('aria-label',i.placeholder);l.appendChild(i);
  if(dmMuc!=='ma'){var n=el('button','nut','+ Thêm '+{khach:'khách',nguoi:'người',kho:'kho'}[dmMuc]);n.type='button';n.onclick=dmThem;l.appendChild(n)}
  c.appendChild(l);c.appendChild(ds);b.appendChild(c);
  var goc=dmNguon();goc.forEach(function(x){x.k=bo(x.ten+' '+x.phu)});if(dmMuc==='khach')goc.sort(function(a,b){return a.ten.localeCompare(b.ten,'vi')});
  function hien(){dmTim=i.value;var tu=bo(i.value).split(/\s+/).filter(Boolean),kq=goc.filter(function(x){return tu.every(function(t){return x.k.indexOf(t)>=0})});ds.textContent='';
    if(!kq.length)ds.appendChild(el('div','trong','Không thấy kết quả nào.'));
    kq.slice(0,60).forEach(function(x){var r=el('button');r.type='button';r.appendChild(el('b','',x.ten));if(x.nhan)r.appendChild(el('div','nhan '+x.mau,x.nhan));r.appendChild(el('span','',x.phu));r.onclick=function(){dmSua(x.goc)};ds.appendChild(r)});
    if(kq.length>60)ds.appendChild(el('div','trong','Còn '+(kq.length-60)+' dòng nữa, gõ thêm để thu hẹp.'))}
  i.oninput=hien;hien()}
/* khung sửa */
function dmKhung(tua,phu){var b=$('dmBox');b.textContent='';b.dataset.mo='1';var l=el('button','lui','← Danh sách');l.type='button';l.onclick=function(){bao();veDm()};b.appendChild(l);var f=el('form','card hep');f.noValidate=true;var h=el('div');h.appendChild(el('h2','',tua));if(phu)h.appendChild(el('div','phu',phu));f.appendChild(h);b.appendChild(f);window.scrollTo(0,0);return f}
function dmO(f,nhan,v,ds){var d=el('div'),a=el('label','',nhan),i=el(ds?'select':'input');i.id='dm_'+bo(nhan).replace(/\W+/g,'_');a.htmlFor=i.id;if(ds)ds.forEach(function(x){var q=el('option','',x[1]);q.value=x[0];i.appendChild(q)});else{i.type='text';i.autocomplete='off'}i.value=v||'';d.appendChild(a);d.appendChild(i);f.appendChild(d);return i}
function dmNut(f,chu,lop,fn){var n=el('button','nut'+(lop?' '+lop:''),chu);n.type='button';if(fn)n.onclick=function(){fn(n)};f.appendChild(n);return n}
function dmHoi(f,chu,hoi,fn){var h=false;dmNut(f,chu,'phu xoa',function(n){if(!h){h=true;n.textContent=hoi;return}fn(n)})}
function dmDoiTen(f,loai,x,nhan){var i=dmO(f,nhan,x.ten),cho=el('div'),n=el('button','nut','Xem trước');n.type='submit';f.appendChild(cho);f.appendChild(n);cho.hidden=true;
  i.oninput=function(){cho.hidden=true;n.hidden=false};
  f.onsubmit=function(e){e.preventDefault();if(!n.hidden)dmGoi('xemDoiTen',{loai:loai,cu:x.ten,moi:i.value},function(k){cho.textContent='';cho.hidden=false;n.hidden=true;i.value=k.moi;
    var t=el('div','xem',(k.gop?'"'+k.moi+'" đã có trong danh mục. Hai tên sẽ gộp thành một và không tách lại tự động được. ':'Đổi "'+k.cu+'" thành "'+k.moi+'". ')+(k.phieu?k.phieu+' phiếu cũ sẽ đổi sang tên này.':'Chưa có phiếu nào dùng tên cũ.'));cho.appendChild(t);
    var m=el('button','nut',k.gop?'Gộp hai tên':'Đổi tên');m.type='button';m.style.cssText='width:100%;margin-top:12px';m.onclick=function(){dmGoi('doiTen',{loai:loai,cu:k.cu,moi:k.moi,mongPhieu:k.phieu,mongGop:k.gop},function(q){
      if(loai==='nguoi'&&DM.toi===q.cu){nho('ten',q.moi);thoat();$('vTen').value=q.moi;bao('tot','Đã đổi tên của bạn thành '+q.moi+'. Bạn đăng nhập lại bằng tên mới.');return}
      dmXong((q.gop?'Đã gộp "':'Đã đổi "')+q.cu+(q.gop?'" vào "':'" thành "')+q.moi+'"'+(q.phieu?', sửa '+q.phieu+' phiếu.':'.'))},m)};cho.appendChild(m)},n)}}
function dmSua(x){bao();var f;
  if(dmMuc==='ma'){f=dmKhung(x.pn,'Đang tồn '+x.ton+'. Tên sửa ở đây sẽ hiện trong mọi phiếu của mã này.');var t=dmO(f,'Tên hàng',x.ten),v=dmO(f,'Đơn vị tính',x.dvt),n=el('button','nut','Lưu');n.type='submit';f.appendChild(n);
    f.onsubmit=function(e){e.preventDefault();dmGoi('suaLinhKien',{pn:x.pn,ten:t.value,dvt:v.value},function(){dmXong('Đã lưu '+x.pn+'.')},n)};return}
  if(dmMuc==='khach'){f=dmKhung(x.ten,x.phieu?x.phieu+' phiếu xuất':'Chưa có phiếu');dmDoiTen(f,'khach',x,'Đổi tên (gõ tên đã có để gộp)');
    if(!x.phieu)dmHoi(f,'Xóa khỏi danh mục','Bấm lần nữa để xóa',function(n){dmGoi('xoa',{loai:'khach',ten:x.ten},function(){dmXong('Đã xóa "'+x.ten+'".')},n)});return}
  if(dmMuc==='kho'){f=dmKhung(x.ten,x.phieu?x.phieu+' phiếu nhập':'Chưa có phiếu');dmDoiTen(f,'kho',x,'Đổi tên kho');f.appendChild(el('hr'));
    f.appendChild(el('div','phu',x.an?'Kho này đang ẩn, không chọn được khi nhập kho.':'Ẩn kho thì không chọn được khi nhập kho nữa. Hàng và phiếu cũ giữ nguyên.'));
    dmNut(f,x.an?'Hiện lại kho này':'Ẩn kho này','phu',function(n){dmGoi('anKho',{ten:x.ten,an:!x.an},function(){dmXong((x.an?'Đã hiện lại kho ':'Đã ẩn kho ')+x.ten+'.')},n)});
    if(!x.phieu)dmHoi(f,'Xóa khỏi danh mục','Bấm lần nữa để xóa',function(n){dmGoi('xoa',{loai:'kho',ten:x.ten},function(){dmXong('Đã xóa kho "'+x.ten+'".')},n)});return}
  f=dmKhung(x.ten,(x.phieu?x.phieu+' phiếu xuất':'Chưa có phiếu')+(x.ten===DM.toi?'. Đây là tài khoản của bạn.':''));dmDoiTen(f,'nguoi',x,'Họ tên');
  f.appendChild(el('hr'));f.appendChild(el('h3','','Quyền'));var q=dmO(f,'Chức danh',x.vai,[['KTV','KTV (chỉ tra tồn, không thấy giá)'],['Admin','Admin (toàn quyền, thấy giá)']]),k=dmO(f,'Trạng thái',x.khoa?'1':'0',[['0','Đang dùng'],['1','Khóa (nghỉ việc)']]);
  dmNut(f,'Lưu quyền','phu',function(n){dmGoi('suaNguoi',{ten:x.ten,vai:q.value,khoa:k.value==='1'},function(){dmXong('Đã lưu quyền của '+x.ten+'.')},n)});
  f.appendChild(el('hr'));f.appendChild(el('h3','','Mã PIN'));f.appendChild(el('div','phu',(x.coPin?'Đã có mã PIN. ':'Chưa có mã PIN nên chưa đăng nhập được. ')+'Đặt mã mới thì người này phải đăng nhập lại.'));var p=dmO(f,'Mã PIN mới (6 đến 12 số)','');p.inputMode='numeric';p.maxLength=12;
  dmNut(f,'Đặt mã PIN','phu',function(n){dmGoi('datPin',{ten:x.ten,pin:p.value},function(){if(x.ten===DM.toi){thoat();bao('tot','Đã đổi mã PIN của bạn. Bạn đăng nhập lại bằng mã mới.')}else dmXong('Đã đặt mã PIN mới cho '+x.ten+'. Bạn báo mã cho người đó.')},n)})}
function dmThem(){bao();var f;if(dmMuc==='nguoi'){f=dmKhung('Thêm người dùng');var t=dmO(f,'Họ tên',''),q=dmO(f,'Chức danh','KTV',[['KTV','KTV (chỉ tra tồn, không thấy giá)'],['Admin','Admin (toàn quyền, thấy giá)']]),p=dmO(f,'Mã PIN (6 đến 12 số)','');p.inputMode='numeric';p.maxLength=12;
    var n=el('button','nut','Thêm người dùng');n.type='submit';f.appendChild(n);f.onsubmit=function(e){e.preventDefault();dmGoi('themNguoi',{ten:t.value,vai:q.value,pin:p.value},function(){dmXong('Đã thêm '+t.value.trim().toUpperCase()+'.')},n)};return}
  var kh=dmMuc==='khach';f=dmKhung(kh?'Thêm khách hàng':'Thêm kho');var i=dmO(f,kh?'Tên khách hàng / Công trình':'Tên kho',dmTim),m=el('button','nut','Thêm');m.type='submit';f.appendChild(m);f.onsubmit=function(e){e.preventDefault();dmGoi('them',{loai:dmMuc,ten:i.value},function(){var v=i.value.trim();dmTim='';dmXong('Đã thêm "'+v+'".')},m)}}

