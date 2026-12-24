// Bài thi CSE122: viết JavaScript tại đây.
var gym = 0;
var yoga = 0;
var pt = 0;

    function capNhat() {
      document.getElementById("slGym").innerHTML = gym;
      document.getElementById("slYoga").innerHTML = yoga;
      document.getElementById("slPT").innerHTML = pt;

      document.getElementById("ttGym").innerHTML = (gym * 699000).toLocaleString("vi-VN") + " đ";
      document.getElementById("ttYoga").innerHTML = (yoga * 799000).toLocaleString("vi-VN") + " đ";
      document.getElementById("ttPT").innerHTML = (pt * 1990000).toLocaleString("vi-VN") + " đ";

      // an dong neu so thang = 0
      document.getElementById("dongGym").style.display = gym > 0 ? "" : "none";
      document.getElementById("dongYoga").style.display = yoga > 0 ? "" : "none";
      document.getElementById("dongPT").style.display = pt > 0 ? "" : "none";

      var tong = gym * 699000 + yoga * 799000 + pt * 1990000;
      document.getElementById("tong").innerHTML = tong.toLocaleString("vi-VN") + " đ";
      document.getElementById("soluong").innerHTML = gym + yoga + pt;
    }

    function themGym() { gym++; capNhat(); }
    function themYoga() { yoga++; capNhat(); }
    function themPT() { pt++; capNhat(); }

    function giamGym() { if (gym > 1) gym--; capNhat(); }
    function giamYoga() { if (yoga > 1) yoga--; capNhat(); }
    function giamPT() { if (pt > 1) pt--; capNhat(); }

    function xoaGym() { gym = 0; capNhat(); }
    function xoaYoga() { yoga = 0; capNhat(); }
    function xoaPT() { pt = 0; capNhat(); }

    function xoaHet() {
      gym = 0;
      yoga = 0;
      pt = 0;
      capNhat();
    }

    function dangKy() {
      var ten = document.getElementById("ten").value.trim();
      var email = document.getElementById("email").value.trim();
      var sdt = document.getElementById("sdt").value.trim();

      if (ten == "" || email == "" || sdt == "") {
        alert("Vui lòng nhập đầy đủ thông tin!");
      } else if (email.indexOf("@") == -1) {
        alert("Email không hợp lệ!");
      } else if (sdt.length != 10 || isNaN(sdt)) {
        alert("Số điện thoại phải có 10 chữ số!");
      } else if (gym + yoga + pt == 0) {
        alert("Giỏ hàng đang trống!");
      } else {
        alert("Đăng ký thành công!");
      }
    }
    capnhat();