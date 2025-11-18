function cekKelulusan(){
  let nilaiInput = document
  .getElementById("nilai").value;
  let hadirInput = document
  .getElementById("hadir").value;
  let hasil = "";
  if(nilaiInput || !hadirInput) {
    hasil ="⚠️ Nilai dan kehadiran harus diisi";
    document.getElementById("hasil").innerHTML = hasil;
    return;
  }
  
}
  

