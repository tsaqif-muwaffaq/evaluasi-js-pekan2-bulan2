// 1. membuat dan mengakses array

let santri = [`tsaqif`, `farid`, `xena`, `arman`];
console.log(santri[0]); // ini output nya bakalan mengeluarkan data nama santri tsaqif,kenapa? karena yang di isi di array adalah index 0 karena jika menghitung dari awal menggunanakan index maka yang paling awal data nya adalah angka 0

// 2. mengetahui panjang array menggunakan length

console.log(santri.length); // ini output nya bakalan mengeluarkan jumlah data data santri 

// 3. menambahkan elemen ke array menggunakan push

santri.push(`yusuf`);
console.log(santri); // ini output nya bakalan menambah data santri baru di akhir

// 4. menghapus elemen dari array menggunakan pop

santri.pop();
console.log(santri); // ini output nya bakalan menghapus data santri yang di akhir

// 5. mengubah elemen array mengunakan index

santri[1] = `irgi`;
console.log(santri); // ini output nya bakalan mengganti data santri sesuai nomor index yang di tulis di array

// 6. menambahkan elemen di awal array menggunakan unshift

santri.unshift(`kahfi`);
console.log(santri); // ini output nya bakalan menambah nama santri di awal data santri

// 7. menghapus elemen di awal array menggunakan shift

santri.shift();
console.log(santri); // ini output nya bakalan menghapus nama santri di awal data santri

// 8. membalikkan urutan tertentu yang ada di array menggunakan reverse

santri.reverse();
console.log(santri); // ini output nya bakalan membalikkan data data santri yang awal nya di belakang menjadi di depan 

// 9. mencari posisi data di array

console.log(santri.indexOf(`xena`)); // ini output nya bakalan mengeluarkan nomor berapa nama santri tersebut yang ada di index

// 10. mengecek data apakah data tersebut ada di array atau tidak menggunakan includes

console.log(santri.includes(`xena`)); // ini output nya bakalan mengecek apakah nama xena ada di data santri
console.log(santri.includes(`yusuf`)); // ini output nya bakalan mengecek apakah nama yusuf ada di data santri