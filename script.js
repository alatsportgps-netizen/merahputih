var ba=document.getElementById('ba'),r=document.getElementById('rng');
if(ba&&r){r.addEventListener('input',function(){ba.style.setProperty('--p',r.value)});}

var f=document.getElementById('f');
if(f){f.addEventListener('submit',function(e){
  e.preventDefault();
  var t='Halo SolBersih, saya mau pesan cuci sepatu.\nNama: '+document.getElementById('n').value+
  '\nPaket: '+document.getElementById('p').value+
  '\nJumlah: '+document.getElementById('j').value+' pasang'+
  '\nAlamat jemput: '+document.getElementById('a').value;
  window.open('https://wa.me/6281234567890?text='+encodeURIComponent(t),'_blank');
});}

var kf=document.getElementById('kf');
if(kf){kf.addEventListener('submit',function(e){
  e.preventDefault();
  var t='Halo SolBersih, saya '+document.getElementById('kn').value+'.\n'+document.getElementById('kp').value;
  window.open('https://wa.me/6281234567890?text='+encodeURIComponent(t),'_blank');
});}
