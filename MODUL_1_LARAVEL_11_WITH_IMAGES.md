**Identitas Job Sheet**

**IDENTITAS JOB SHEET**

Perguruan Tinggi | : Politeknik Negeri Bengkalis | Pertemuan Ke | :

Jurusan/Program Studi | : Teknik Informatika | Job Ke | : 1

Kode Mata Kuliah | : | Halaman | :

Nama Mata Kuliah | : MPPL | Mulai Berlaku | :

**Komponen Job Sheet**

**Judul Job**

**JOB I**

**Pengenalan ****Framework Laravel,**

**Tujuan**

Mahasiswa mampu mengenal lingkungan kerja pemrograman web dengan menggunakan framework laravel.

Mahasiswa mampu menerapkan penggunaan framework laravel dalam pemrograman website.

Mahasiswa mampu menjalankan website yang dibuat dengan menggunakan framework Laravel.

Mahasiswa mampu membuat middleware, membuat controller, konfigurasi route, konfigurasi database, serta memahami blade templating engine laravel.

**Dasar Teori**

Laravel adalah sebuah framework yang digunakan dalam pengembangan website yang berbasis bahasa pemrograman PHP untuk memudahkan pembuatan sebuah website sehingga menjadi lebih dinamis. Dengan adanya framework laravel ini, dapat membuat bahasa pemrograman PHP menjadi lebih powerfull, apalagi framework ini akan selalu diupdate sehingga akan ada fitur-fitur baru di setiap update nya. Framework laravel menggunakan struktur MVC (Model View Controller), yang merupakan model aplikasi yang memisahkan antara data dan tampilan yang berdasarkan kepada komponen dari aplikasi. Dengan model ini, pengguna laravel dapat dengan mudah mempelajari framework ini serta menjadikan pembuatan aplikasi berbasis website lebih cepat.

Framework laravel juga menyediakan fitur bawaan yang lengkap, salah satunya adalah fitur autentikasi sehingga membuat framework ini lebih cenderung berfokus kepada level end-user. Framework laravel memiliki keunggulan dari segi penulisan kode yang sederhana atau dari segi tampilan yang membuat web developer untuk membangun sebuah website dengan fitur yang lengkap secara efektif dan efisien.

Dalam bagian ini, anda akan membuat sebuah login dan tampilan blade dalam laravel serta bagaimana caranya untuk melakukan beberapa konfigurasi lainnya seperti mengubah environment variable, menambahkan custom middleware, mengkonfigurasi database, membuat sebuah controller, dan melakukan konfigurasi terhadap route dalam aplikasi laravel.

**Alat dan Bahan**

Alat dan baha yang diperlukan dalam praktikum ini adalah sebagai berikut:

computer/laptop dengan windows versi 7 keatas.

Code editor visual studio code.

XAMPP.

Browser.

PHP versi 8.2 Keatas.

**Persiapan/Instalasi Composer**

Sebelum menggunakan framework Laravel, terlebih dahulu anda harus menginstall composer. Ikuti langkah berikut dengan teliti agar tidak terjadi kesalahan saat melakukan proses instalasi:

Kunjungi halaman berikut , lalu halaman seperti pada gambar dibawah ini akan muncul. Kemudian klik bagian “Download”.

![image1.jpeg](extracted_media/image1.jpeg)

Setelah itu akan muncul halaman seperti gambar berikut. Kemudian klik bagian yang didalam kotak merah.

![image3.jpeg](extracted_media/image3.jpeg)

Setelah itu file composer akan di download. Setelah file selesai di download, double click pada file tersebut.

Jika muncul pesan berikut, klik bagian “Install for all users (recommended)”.

Maka akan muncul gambar seperti dibawah ini, kemudian klik bagian “Next”.

![image5.jpeg](extracted_media/image5.jpeg)

Setelah itu akan muncul tampilan berikut, jika pada perangkat sudah terdapat bahasa pemrograman PHP, maka akan otomatis terisi dengan direktoru folder PHP yang ada di perangkat. Selanjutnya klik bagian “Next”.

![image6.jpeg](extracted_media/image6.jpeg)

Setelah itu akan muncul tampilan berikut, klik bagian “Next”.

![image7.jpeg](extracted_media/image7.jpeg)

Setelah itu akan muncul tampilan berikut, klik bagian “Install” maka proses instalasi composer akan dilakukan. Tunggu sampai proses instalasi selesai.

![image8.png](extracted_media/image8.png)

Jika proses instalasi composer selesai, maka akan muncul tampilan berikut lalu klik bagian “Next”.

![image9.png](extracted_media/image9.png)

Setelah itu akan muncul tampilan berikut, kemudian klik bagian “Finish”. Proses instalasi composer sudah selesai.

![image10.jpeg](extracted_media/image10.jpeg)

Untuk mengetahui apakah composer sudah terinstall kedalam perangkat atau tidak, buka cmd lalu ketikkan perintah berikut “**composer -v**”. Jika composer sudah terinstall kedalam perangkat, maka tampilan berikut akan muncul setelah menjalankan perintah diatas.

![image11.png](extracted_media/image11.png)

**Membuat Project Laravel**

Setelah berhasil melakukan proses instalasi composer pada perangkat anda, selanjutnya anda akan membuat aplikasi Laravel dengan menggunakan perintah via terminal dari perangkat anda. Pertama-tama, persiapkan folder yang nantinya akan anda gunakan untuk menyimpan aplikasi Laravel anda, jika sudah maka dalam folder tempat anda akan menyimpan aplikasi Laravel anda, buka terminal dalam direktori tersebut kemudian ketikkan perintah dibawah ini:

![image12.png](extracted_media/image12.png)

Jika aplikasi Laravel berhasil dibuat, maka akan muncul pesan seperti gambar dibawah ini pada terminal anda:

![image13.png](extracted_media/image13.png)

Setelah itu, anda dapat membuka visual studio code lalu buka folder atau aplikasi Laravel yang sudah anda buat sebelumnya. Jika anda perhatikan, maka akan terdapat banyak folder yang memiliki fungsinya masing-masing dengan penjelasan sebagai berikut ini:

Folder app: Folder ini berisi inti dari aplikasi Anda, termasuk model-model, controller-controller, dan kode bisnis utama. Model-model digunakan untuk berinteraksi dengan database menggunakan Eloquent ORM. Controller-controller digunakan untuk menangani permintaan HTTP dan menghubungkan model dengan tampilan.

Folder bootstrap: Folder ini berisi file yang digunakan untuk memuat framework Laravel dan melakukan konfigurasi awal sebelum aplikasi dimulai. Ini termasuk file app.php yang memuat komponen-komponen penting.

Folder config: Konfigurasi aplikasi disimpan di sini. Anda dapat mengatur berbagai pengaturan seperti database, layanan pihak ketiga, dan banyak lagi.

Folder database: Berisi file-file migrasi dan pengaturan penyemaian data awal (seeder) untuk mengelola skema database dan data awal.

Folder public: Inilah titik masuk bagi permintaan HTTP dari pengguna. File index.php di sini menjadi titik awal eksekusi aplikasi Anda. Selain itu, Anda akan menemukan aset-aset publik seperti gambar, file CSS, dan JavaScript yang dapat diakses oleh publik.

Folder resources: Ini berisi tampilan (views), file aset yang belum diolah (seperti file CSS, JavaScript, atau template), dan terjemahan (translations).

Folder routes: Berisi file web.php yang mendefinisikan rute-rute aplikasi berbasis HTTP. Anda juga dapat memiliki file lain di sini untuk mengatur rute-rute lain seperti API.

Folder storage: Menyimpan file-file cache, sesi, dan lainnya yang dihasilkan oleh aplikasi. Ini juga termasuk folder app, framework, dan logs.

Folder tests: Berisi pengujian aplikasi dengan menggunakan PHPUnit. Anda dapat melakukan pengujian unit, pengujian fitur, dan pengujian integrasi di sini.

Folder vendor: Berisi dependensi-dependensi yang dimuat oleh Composer, manajer dependensi PHP. Folder ini dihasilkan oleh Composer dan tidak perlu dimodifikasi secara manual.

File .env: File lingkungan (environment) yang berisi pengaturan spesifik proyek seperti kredensial database, konfigurasi email, dan variabel lingkungan lainnya.

File composer.json dan composer.lock: File ini berisi konfigurasi dependensi proyek dan dihasilkan oleh Composer.

Selanjutnya, anda akan menjalankan aplikasi Laravel yang sudah anda buat dengan menggunakan terminal yang ada dalam visual studio code. Untuk dapat menjalankan aplikasi Laravel, anda perlu mengetikkan perintah dibawah ini pada terminal tersebut:

![image14.png](extracted_media/image14.png)

Jika sudah, anda dapat mengakses url dari hasil perintah yang anda jalankan tersebut dengan menggunakan browser. Berikut ini adalah tampilan awal dari aplikasi Laravel 11:

![image15.png](extracted_media/image15.png)

Untuk melanjutkan ke langkah berikutnya, Anda perlu mendownload aset yang dibutuhkan dalam project laravel 11 ini dengan mengunjungi link google drive dibawah ini. https://drive.google.com/file/d/1SsscweS2nkbDLpNxRRa5HUwxl2kVbkQC/view?usp=sharing

Setelah Anda mendownload file aset dari google drive diatas, selantjutnya Anda perlu meng ekstrak file zip tersebut lalu copy folder assets beserta isi yang ada didalam folder tersebut, kemudian paste kan kedalam folder public dalam project laravel 11 Anda.

Untuk langkah selanjutnya, Anda akan membuat fungsi login dengan menggunakan middleware yang terdapat dalam laravel. Anda juga akan mempelajari bagaimana caranya untuk mengimplementasikan multi-authentication pada laravel 11. Simak langkah-langkah nya dengan cermat agar tidak terjadi kesalahan.

Sebelum Anda melanjutkan ke langkah selanjutnya, anda akan menginstall sebuah library alert dengan nama sweetalert. Untuk melakukan proses instalasi library tersebut, ketikkan perintah berikut dalam terminal direktori project laravel Anda menggunakan terminal vscode seperti berikut ini:

![image16.png](extracted_media/image16.png)

Jika proses instalasi sudah berhasil, maka akan muncul pesan seperti gambar dibawah ini pada terminal Anda:

![image17.png](extracted_media/image17.png)

Sebelum dapat menggunakan library sweetalert tersebut, Anda perlu mempublikasikan library tersebut yang terdapat dalam folder vendor agar dapat digunakan. Untuk melakukan proses publikasi folder vendor tersebut, ketikkan perintah dibawah ini dalam terminal direktori project laravel Anda menggunakan terminal vscode seperti berikut ini:

![image18.png](extracted_media/image18.png)

Jika proses publikasi folder vendor berhasil, maka akan akan muncul pesan seperti gambar dibawah ini pada terminal Anda:

![image19.png](extracted_media/image19.png)

Setelah itu, jangan lupa untuk menambahkan kode dibawah ini pada file **.env**:

![image20.png](extracted_media/image20.png)

Setelah berhasil melakukan instalasi library sweetalert, maka langkah selanjutnya adalah membuat controller. Controller yang akan Anda buat adalah AuthController, yang berfungsi untuk mengatasi logika autentikasi seperti register, login, dan logout, namun Anda hanya akan membuat fungsi untuk login dan logout. Untuk membuat AuthController tersebut, ketikkan perintah berikut dalam terminal direktori project laravel Anda menggunakan terminal vscode seperti berikut ini:

![image21.png](extracted_media/image21.png)

Setelah berhasil membuat AuthController, tulislah kode dibawah ini pada controller tersebut yang berlokasi dalam **app/Http/Controllers/Auth/AuthController.php **dan usahakan jangan sampai ada yang typo:

![image22.png](extracted_media/image22.png)

Setelah berhasil membuat dan menulis kode dalam AuthController tersebut, langkah selanjutnya adalah membuat custom middleware dengan nama AdminMiddleware, yang nantinya akan digunakan untuk menghandle admin yang akan login. Untuk membuat AdminMiddleware tersebut, ketikkan perintah dibawah ini pada terminal vscode Anda:

![image23.png](extracted_media/image23.png)

Setelah berhasil menambahkan middleware baru dengan nama AdminMiddleware, Anda perlu menuliskan kode berikut ini dan pastikan tidak ada typo sama sekali agar dapat berjalan dengan benar. File AdminMiddleware tersebut terletak dalam **app/Http/Middleware/AdminMiddleware.php**.

![image24.png](extracted_media/image24.png)

Setelah menuliskan kode diatas pada AdminMiddleware yang sudah Anda buat, selanjutnya Anda perlu mendaftarkan middleware tersebut agar dikenali oleh laravel. Untuk mendaftarkan middleware tersebut, masuk kedalam file app.php yang terdapat dalam path **bootstrap/app.php** kemudian tulislah kode dibawah ini:

![image25.png](extracted_media/image25.png)

Untuk langkah selanjutnya, Anda perlu membuat sebuah model dengan nama Admin dan migration dari model tersebut. Fungsi daripada model tersebut adalah memungkinkan Anda untuk berinteraksi dengan tabel tertentu dalam database tanpa perlu menuliskan langsung raw query, sedangkan migrations berfungsi mengelola skema database yang memungkinkan Anda untuk membuat, memodifikasi, atau menghapus tabel dalam database. Untuk membuat model beserta migration nya, Anda perlu mengetikkan perintah berikut ini dalam terminal vscode Anda:

![image26.png](extracted_media/image26.png)

Setelah berhasil membuat model serta migration dari Admin, tuliskan kode dibawah ini dalam file Admin.php yang berada dalam **app/Models/Admin.php** dan pastikan tidak ada kesalahan dalam penulisan kode.

![image27.png](extracted_media/image27.png)

Selanjutnya, masuk kedalam file migrations admin (sesuaikan nama file nya dengan yang ada dalam project laravel Anda) yang berlokasi dalam **database/migrations/2024_09_10_050343_create_admins_table.php** kemudian tulislah kode dibawah ini:

![image28.png](extracted_media/image28.png)

Selanjutnya, masuk kedalam file migrations user (sesuaikan nama file nya dengan yang ada dalam project laravel Anda) **database/migrations/** **0001_01_01_000000_create_users_table.php**, kemudian tambahkan kode yang diberikan tanda warna kuning berikut ini:

![image29.png](extracted_media/image29.png)

Kemudian, masuk kedalam file models user yang berlokasi dalam **app/models/User.php** lalu tambahkan kode yang diberi tanda wara kuning dibawah ini:

![image30.png](extracted_media/image30.png)

Setelah itu, masuk kedalam file DatabaseSeeder.php yang berlokasi dalam **database/seeders/DatabaseSeeder.php** lalu tulislah kode dibawah ini:

![image31.png](extracted_media/image31.png)

Langkah selanjutnya adalah menjalankan perintah migration dalam laravel. Namun sebelum menjalankan perintah tersebut, Anda perlu membuat database baru dengan nama ecommerce_laravel. Setelah itu, masuk kedalam file **.env** lalu ubah kodenya menjadi seperti berikut ini:

![image32.png](extracted_media/image32.png)

Setelah itu, Anda dapat menjalankan perintah migration untuk menambahkan tabel dalam database yang sudah Anda buat tersebut. Untuk menambahkannya, ketikkan perintah dibawah ini pada terminal Anda:

![image33.png](extracted_media/image33.png)

Jika sudah berhasil, maka tabel akan otomatis terbuat dalam database ecommerce_laravel. Selanjtunya Anda akan memasukkan data dalam tabel users dan admins yang terdapat dalam file DatabaseSeeder.php yang baru saja Anda modifikasi. Untuk mengisi data otomatis kedalam kedua tabel tersebut, ketikkan perintah dibawah ini dalam terminal Anda:

![image34.png](extracted_media/image34.png)

Jika berhasil, maka tabel admins dan users akan berisi sebuah data yang akan Anda gunakan untuk login.

**Menampilkan Data Pada Tabel User dan Tabel Admin**

Untuk pengaturan pemanggilan data pada Tabel User dan Admin maka buatlah controller baru dengan nama **ListController**

php artisan controller:model ListController

Selanjutnya tambahkan sintak berikut pada ListController.php

 ![image35.png](extracted_media/image35.png)

Agar fungsi index yang sudah di buat pada ListControler di eksekusi ketika menjalankan server web maka ubahlah sintak yang terdapat pada **routes/web.php**** seperti berikut**

 ![image36.png](extracted_media/image36.png)

Langkah terkahir pada View kita lakukan perubahan pada file **welcome.blade.php**

<!DOCTYPE html> <html lang="zxx" class="no-js">  <head> <!-- Mobile Specific Meta --> <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"> <!-- Favicon--> <link rel="shortcut icon" href="{{ asset('assets/templates/user/img/fav.png') }}"> <!-- Author Meta --> <meta name="author" content="CodePixar"> <!-- Meta Description --> <meta name="description" content=""> <!-- Meta Keyword --> <meta name="keywords" content=""> <!-- meta character set --> <meta charset="UTF-8"> <!-- Site Title --> <title>Merch Store</title>  <!-- CSS ============================================= --> <link rel="stylesheet" href="{{ asset('assets/templates/user/css/linearicons.css') }}"> <link rel="stylesheet" href="{{ asset('assets/templates/user/css/owl.carousel.css') }}"> <link rel="stylesheet" href="{{ asset('assets/templates/user/css/themify-icons.css') }}"> <link rel="stylesheet" href="{{ asset('assets/templates/user/css/font-awesome.min.css') }}"> <link rel="stylesheet" href="{{ asset('assets/templates/user/css/nice-select.css') }}"> <link rel="stylesheet" href="{{ asset('assets/templates/user/css/nouislider.min.css') }}"> <link rel="stylesheet" href="{{ asset('assets/templates/user/css/bootstrap.css') }}"> <link rel="stylesheet" href="{{ asset('assets/templates/user/css/main.css') }}"> </head>  <body>   <!--================Login Box Area =================--> <section class="login_box_area section_gap"> <div class="container"> <h3 class="text-center mb-5">Selamat Datang Di Halaman Utama</h3> <div class="row"> <div class="col-lg-6"> <h5>Data Admin</h5> <table> <tr> <th>Nama</th> <th>Username</th> <th>Email</th> </tr> @forelse ($admins as $item) <tr> <td>{{ $item->name }}</td> <td>{{ $item->username }}</td> <td>{{ $item->email }}</td> </tr> @empty <tr> <td class="text-center">Data Kosong</td> </tr> @endforelse </table> </div> <div class="col-lg-6"> <h5>Data User</h5> <table> <tr> <th>Name</th> <th>Email</th> <th>Points</th> </tr> @forelse ($users as $item) <tr> <td>{{ $item->name }}</td> <td>{{ $item->email }}</td> <td>{{ $item->point }}</td> </tr> @empty <tr> <td class="text-center">Data Kosong</td> </tr> @endforelse </table> </div> </div> </div> </section> <!--================End Login Box Area =================-->  <script src="{{ asset('assets/templates/user/js/vendor/jquery-2.2.4.min.js') }}"></script> <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.11.0/umd/popper.min.js" integrity="sha384-b/U6ypiBEHpOf/4+1nzFpr53nxSS+GLCkfwBdFNTxtclqqenISfwAzpKaMNFNmj4" crossorigin="anonymous"></script> <script src="{{ asset('assets/templates/user/js/vendor/bootstrap.min.js') }}"></script> <script src="{{ asset('assets/templates/user/js/jquery.ajaxchimp.min.js') }}"></script> <script src="{{ asset('assets/templates/user/js/jquery.nice-select.min.js') }}"></script> <script src="{{ asset('assets/templates/user/js/jquery.sticky.js') }}"></script> <script src="{{ asset('assets/templates/user/js/nouislider.min.js') }}"></script> <script src="{{ asset('assets/templates/user/js/jquery.magnific-popup.min.js') }}"></script> <script src="{{ asset('assets/templates/user/js/owl.carousel.min.js') }}"></script> <!--gmaps Js--> <script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyCjCGmQ0Uq4exrzdcL6rvxywDDOvfAu6eE"></script> <script src="{{ asset('assets/templates/user/js/gmaps.min.js') }}"></script> <script src="{{ asset('assets/templates/user/js/main.js') }}"></script> </body>  </html>

Buatlah perubahan pada **ListController** dan **welcome.blade.php** untuk menampilkan data pada tabel **Distributor**

**Halaman Login**

Selanjtnya kita membuat halaman login menggunakan data pada tabel admins dan users Namun sebelum itu, Anda terlebih dahulu perlu membuat sebuah file blade yang nantinya akan ditampilkan sebagai halaman website project laravel 11 Anda. Dalam membuat tampilan tersebut, Anda akan menggunakan blade templating engine untuk membantu Anda agar tidak perlu menuliskan kode yang sama secara berulang. Untuk menerapkan hal tersebut, Anda perlu membuat sebuah template yang nantinya dapat digunakan untuk banyak tampilan blade. Sebelum itu, Pada **views** buatlah dua folder baru dengan nama **pages**** dan layout. Folder pages** untuk menyimpan halaman blade dan **folder ****layouts** yang digunakan untuk menyimpan halaman template.

Didalam masing-masing folder **layouts** dan **pages**, buatlah 2 folder baru lagi dengan nama admin dan user, karena dalam project laravel 11 ini hanya akan ada 2 tipe pengguna.

Dalam folder **layouts/user**, tambahkan 5 file (menambahkan file seperti biasa tanpa perintah) dengan nama **footer.blade.php, main.blade.php, navbar.blade.php, script.blade.php,**** **dan** style.blade.php**. Dari kelima file blade tersebut, tulislah kode berikut ini dan jangan sampai ada yang salah:

**footer.blade.php**

![image37.png](extracted_media/image37.png)

**main.blade.php**

![image38.png](extracted_media/image38.png)

**navbar.blade.php**

![image39.png](extracted_media/image39.png)

**script.blade.php**

<script src="{{ **asset**('assets/templates/user/js/vendor/jquery-2.2.4.min.js') }}"></script> <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.11.0/umd/popper.min.js" integrity="sha384-b/U6ypiBEHpOf/4+1nzFpr53nxSS+GLCkfwBdFNTxtclqqenISfwAzpKaMNFNmj4" crossorigin="anonymous"></script> <script src="{{ **asset**('assets/templates/user/js/vendor/bootstrap.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/jquery.ajaxchimp.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/jquery.nice-select.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/jquery.sticky.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/nouislider.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/jquery.magnific-popup.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/owl.carousel.min.js') }}"></script> <!--gmaps Js--> <script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyCjCGmQ0Uq4exrzdcL6rvxywDDOvfAu6eE"></script> <script src="{{ **asset**('assets/templates/user/js/gmaps.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/main.js') }}"></script>

**style.blade.php**

![image40.png](extracted_media/image40.png)

Setelah menuliskan kode untuk masing-masing file diatas, kemudian dalam folder **layouts/admin**, tambahkan 5 file lagi dengan nama **footer.blade.php, main.blade.php, navbar.blade.php, script.blade.php, **dan **sidebar.blade.php**. Dari kelima file blade tersebut, tulislah kode berikut ini dan jangan sampai ada yang salah:

**footer.blade.php**

![image41.png](extracted_media/image41.png)

**main.blade.php**

![image42.png](extracted_media/image42.png)

**navbar.blade.php**

![image43.png](extracted_media/image43.png)

**script.blade.php**

<!-- General JS Scripts --> <script src="{{ **asset**('assets/templates/admin/modules/jquery.min.js') }}"></script> <script src="{{ **asset**('assets/templates/admin/modules/popper.js') }}"></script> <script src="{{ **asset**('assets/templates/admin/modules/tooltip.js') }}"></script> <script src="{{ **asset**('assets/templates/admin/modules/bootstrap/js/bootstrap.min.js') }}"></script> <script src="{{ **asset**('assets/templates/admin/modules/nicescroll/jquery.nicescroll.min.js') }}"></script> <script src="{{ **asset**('assets/templates/admin/modules/moment.min.js') }}"></script> <script src="{{ **asset**('assets/templates/admin/js/stisla.js') }}"></script>  <!-- JS Libraies -->  <!-- Page Specific JS File -->  <!-- Template JS File --> <script src="{{ **asset**('assets/templates/admin/js/scripts.js') }}"></script> <script src="{{ **asset**('assets/templates/admin/js/custom.js') }}"></script>

**sidebar.blade.php**

![image44.png](extracted_media/image44.png)

Setelah berhasil menambahkan kode diatas, selanjtunya Anda akan membuat sebuah file blade yang digunakan sebagai halaman utama dari tiap role (admin & user). Untuk membuat kedua file tersebut, tambahkan file baru dengan nama yang sama yakni **index.blade.php** kedalam folder **pages/admin** dan **pages/user**, lalu tulislah kode dibawah ini:

**index.blade.php Admin**

@extends('layouts.admin.main') @section('title', 'Admin Dashboard') @section('content') <div class="main-content"> <section class="section"> <div class="section-header"> <h1>Dashboard</h1> <div class="section-header-breadcrumb"> <div class="breadcrumb-item active"><a href="#">Dashboard</a></div> </div> </div>  <div class="row"> <div class="col-lg-3 col-md-6 col-sm-6 col-12"> <div class="card card-statistic-1"> <div class="card-icon bg-primary"> <i class="far fa-user"></i> </div> <div class="card-wrap"> <div class="card-header"> <h4>Total Pengguna</h4> </div> <div class="card-body"> 200 </div> </div> </div> </div> <div class="col-lg-3 col-md-6 col-sm-6 col-12"> <div class="card card-statistic-1"> <div class="card-icon bg-danger"> <i class="far fa-newspaper"></i> </div> <div class="card-wrap"> <div class="card-header"> <h4>Total Produk</h4> </div> <div class="card-body"> 200 </div> </div> </div> </div> </div> </section> </div> @endsection

**index.blade.php User**

@extends('layouts.user.main') @section('content') <!-- start banner Area --> <section class="banner-area"> <div class="container"> <div class="row fullscreen align-items-center justify-content-start"> <div class="col-lg-12"> <div class=""> <!-- single-slide --> <div class="row"> <div class="col-lg-5 col-md-6"> <div class="banner-content"> <h1>Nike New <br>Collection!</h1> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.</p> </div> </div> <div class="col-lg-7"> <div class="banner-img"> <img class="img-fluid" src="{{ **asset**('assets/templates/user/img/banner/banner-img.png') }}" alt=""> </div> </div> </div> </div> </div> </div> </div> </section> <!-- End banner Area -->  <!-- start product Area --> <section class="section_gap"> <!-- single product slide -->> <div class="container"> <div class="row justify-content-center"> <div class="col-lg-6 text-center"> <div class="section-title"> <h1>Latest Products</h1> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p> </div> </div> </div> <div class="row"> <!-- single product --> <div class="col-lg-3 col-md-6"> <div class="single-product"> <img class="img-fluid" src="{{ **asset**('assets/templates/user/img/product/p1.jpg') }}" alt=""> <div class="product-details"> <h6>addidas New Hammer sole for Sports person</h6> <div class="price"> <h6>$150.00</h6> <h6 class="l-through">$210.00</h6> </div> <div class="prd-bottom"> <a href="" class="social-info"> <span class="ti-bag"></span> <p class="hover-text">add to bag</p> </a> </div> </div> </div> </div> </div> </div> </section> <!-- end product Area --> @endsection

Selanjutnya, Anda akan mengubah kode dari file **welcome.blade.php** menjadi tampilan login yang akan digunakan oleh pengguna (admin & user) untuk melakukan proses login untuk masuk ke dalam halaman sesuai dengan role nya masing-masing. Dalam file **welcome.blade.php**, tulislah kode dibawah ini:

**welcome.blade.php**

<!DOCTYPE html> <html lang="zxx" class="no-js">  <head> <!-- Mobile Specific Meta --> <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"> <!-- Favicon--> <link rel="shortcut icon" href="{{ **asset**('assets/templates/user/img/fav.png') }}"> <!-- Author Meta --> <meta name="author" content="CodePixar"> <!-- Meta Description --> <meta name="description" content=""> <!-- Meta Keyword --> <meta name="keywords" content=""> <!-- meta character set --> <meta charset="UTF-8"> <!-- Site Title --> <title>Merch Store</title>  <!-- CSS ============================================= --> <link rel="stylesheet" href="{{ **asset**('assets/templates/user/css/linearicons.css') }}"> <link rel="stylesheet" href="{{ **asset**('assets/templates/user/css/owl.carousel.css') }}"> <link rel="stylesheet" href="{{ **asset**('assets/templates/user/css/themify-icons.css') }}"> <link rel="stylesheet" href="{{ **asset**('assets/templates/user/css/font-awesome.min.css') }}"> <link rel="stylesheet" href="{{ **asset**('assets/templates/user/css/nice-select.css') }}"> <link rel="stylesheet" href="{{ **asset**('assets/templates/user/css/nouislider.min.css') }}"> <link rel="stylesheet" href="{{ **asset**('assets/templates/user/css/bootstrap.css') }}"> <link rel="stylesheet" href="{{ **asset**('assets/templates/user/css/main.css') }}"> </head>  <body> @include('sweetalert::alert')   <!--================Login Box Area =================--> <section class="login_box_area section_gap"> <div class="container"> <div class="row"> <div class="col-lg-6"> <div class="login_box_img"> <img class="img-fluid" src="{{ **asset**('assets/templates/user/img/login.jpg') }}" alt=""> <div class="hover"> <h4>New to our website?</h4> <p>There are advances being made in science and technology everyday, and a good example of this is the</p> <a class="primary-btn" href="registration.html">Create an Account</a> </div> </div> </div> <div class="col-lg-6"> <div class="login_form_inner"> <h3>Log in to enter</h3> <form class="row login_form" action="/post-login" method="POST" id="contactForm" novalidate="novalidate"> @csrf <div class="col-md-12 form-group"> <input type="email" class="form-control" id="email" name="email" placeholder="Email" onfocus="this.placeholder = ''" onblur="this.placeholder = 'Email'"> </div> <div class="col-md-12 form-group"> <input type="password" class="form-control" id="password" name="password" placeholder="Password" onfocus="this.placeholder = ''" onblur="this.placeholder = 'Password'"> </div> <div class="col-md-12 form-group"> <button type="submit" value="submit" class="primary-btn">Log In</button> </div> </form> </div> </div> </div> </div> </section> <!--================End Login Box Area =================-->  <script src="{{ **asset**('assets/templates/user/js/vendor/jquery-2.2.4.min.js') }}"></script> <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.11.0/umd/popper.min.js" integrity="sha384-b/U6ypiBEHpOf/4+1nzFpr53nxSS+GLCkfwBdFNTxtclqqenISfwAzpKaMNFNmj4" crossorigin="anonymous"></script> <script src="{{ **asset**('assets/templates/user/js/vendor/bootstrap.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/jquery.ajaxchimp.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/jquery.nice-select.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/jquery.sticky.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/nouislider.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/jquery.magnific-popup.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/owl.carousel.min.js') }}"></script> <!--gmaps Js--> <script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyCjCGmQ0Uq4exrzdcL6rvxywDDOvfAu6eE"></script> <script src="{{ **asset**('assets/templates/user/js/gmaps.min.js') }}"></script> <script src="{{ **asset**('assets/templates/user/js/main.js') }}"></script> </body> </html>

Langkah terakhir adalah mengatur route dalam file **web.php**. File **web.php** tersebut merupakan sebuah file dimana anda dapat mendefinisikan routes atau jalur aplikasi laravel anda. Routes tersebut biasa digunakan untuk menentukan URL mana yang akan menjalankan kode tertentu dalam aplikasi laravel anda, atau dengan kata lain file tersebut mengatur bagaimana aplikasi merespons permintaan (request) dari pengguna seperti membuka halaman web, memproses form, menampilkan data, dan lain sebagainya. Agar logika login yang sudah Anda buat dapat dijalankan, tulislah kode dibawah ini dan jangan sampai terjadi kesalahan:

![image45.png](extracted_media/image45.png)

Setelah itu, Anda dapat melakukan refresh pada browser yang Anda gunakan untuk menjalankan project laravel Anda. Jika sudah, coba lakukan login dengan email dan password yang dapat Anda lihat pada **DatabaseSeeder.php**. Jika yang melakukan adalah admin maka akan diarahkan kedalam halaman admin, sebaliknya jika yang melakukan login adalah user maka akan diarahkan kedalam halaman user.