// membuat sistem pencatatan santri,mengetahui jumlah santri,mencari absen di daftar santri,mengecek data santri apakah udah terdata atau belum,dan menambahkan nama santri baru

let santri = [`tsaqif`, `farid`, `xena`, `arman`];
console.log(santri.length);

santri.push(`yusuf`);
console.log(santri);

console.log(santri.indexOf(`xena`));

console.log(santri.includes(`xena`));
console.log(santri.includes(`yusuf`));

