// JavaScript Document
document.addEventListener("DOMContentLoaded", function() {
    
    // ==========================================
    // 1. XỬ LÝ THANH TÌM KIẾM (MÃ CŨ CỦA BẠN)
    // ==========================================
//  document.addEventListener("DOMContentLoaded", () => {
//    const nutKinhLup = document.getElementById("nut-kinh-lup");
//    const thanhTimKiem = document.getElementById("o-nhap-tim-kiem");
//
//    if (nutKinhLup && thanhTimKiem) {
//        // Sự kiện click vào icon kính lúp
//        nutKinhLup.addEventListener("click", function(event) {
//            // Ngăn sự kiện click "nổi bọt" lên document
//            event.stopPropagation(); 
//            
//            thanhTimKiem.classList.toggle("mo-rong");
//            
//            if (thanhTimKiem.classList.contains("mo-rong")) {
//                thanhTimKiem.focus();
//            }
//        });
//
//        // Sự kiện đóng khi click ra ngoài (click bất cứ đâu trên trang)
//        document.addEventListener("click", function(event) {
//            // Nếu thanh tìm kiếm đang mở, đóng nó lại
//            if (thanhTimKiem.classList.contains("mo-rong")) {
//                thanhTimKiem.classList.remove("mo-rong");
//            }
//        });
//
//        // Tùy chọn: Ngăn việc đóng thanh tìm kiếm khi click vào chính nó (để người dùng không bị mất nội dung khi đang gõ)
//        thanhTimKiem.addEventListener("click", function(event) {
//            event.stopPropagation();
//        });
//    }
});
/*sản phẩm trượt qua lại*/
function thietLapSlider(idNutTrai, idNutPhai, idVungCuon) {
    const nutTrai = document.getElementById(idNutTrai);
    const nutPhai = document.getElementById(idNutPhai);
    const vungCuon = document.getElementById(idVungCuon);

    if (nutTrai && nutPhai && vungCuon) {
        // Lấy chiều rộng của 1 thẻ sản phẩm + khoảng cách (gap)
        const card = vungCuon.querySelector('.duong-dan-the');
        const cardWidth = card.offsetWidth + 10; // 10 là giá trị gap trong CSS

        nutPhai.addEventListener("click", function() {
            // Kiểm tra nếu đã trượt tới cuối thì quay lại đầu
            if (vungCuon.scrollLeft + vungCuon.offsetWidth >= vungCuon.scrollWidth) {
                vungCuon.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                vungCuon.scrollBy({ left: cardWidth, behavior: 'smooth' });
            }
        });

        nutTrai.addEventListener("click", function() {
            // Nếu đang ở đầu (0) thì trượt về cuối
            if (vungCuon.scrollLeft <= 0) {
                vungCuon.scrollTo({ left: vungCuon.scrollWidth, behavior: 'smooth' });
            } else {
                vungCuon.scrollBy({ left: -cardWidth, behavior: 'smooth' });
            }
        });
    }
}

	
	const sanPhamBoSung = [
  { 
        ten: "Cold Brew", 
        gia: "65.000 đ", 
        img: "images/coldbrew.jpg", 
        link: "cold-brew.html",
        moTa: "Cà phê ủ lạnh hơn 12 tiếng, vị thanh mát và ít đắng."
    },
    { 
        ten: "Cappuccino", 
        gia: "55.000 đ", 
        img: "images/cappuccino.jpg", 
        link: "cappuccino.html",
        moTa: "Sự hòa quyện giữa Espresso, sữa nóng và lớp bọt mịn."
    },
    { 
        ten: "Mocha Coffee", 
        gia: "60.000 đ", 
        img: "images/mocha.jpg", 
        link: "mocha.html",
        moTa: "Hương vị cà phê kết hợp tinh tế với sốt chocolate ngọt ngào."
    },
    { 
        ten: "Americano", 
        gia: "45.000 đ", 
        img: "images/americano.jpg", 
        link: "americano.html",
        moTa: "Espresso pha loãng với nước sôi, giữ trọn hương vị nguyên bản."
    },
    { 
        ten: "Flat White", 
        gia: "55.000 đ", 
        img: "images/flatwhite.jpg", 
        link: "flat-white.html",
        moTa: "Cà phê đậm đà với lớp sữa mịn màng, dành cho người yêu vị sữa."
    }
];
	
	sanPhamBoSung.forEach(sp => {
    const htmlMoi = `
        <a href="${sp.link}" class="duong-dan-the">
            <div class="the-san-pham">
                <div class="khung-anh-san-pham">
                    <img src="${sp.img}" alt="${sp.ten}" class="hinh-anh-san-pham">
                </div>
                <div class="thong-tin-san-pham">
                    <h3>${sp.ten}</h3>
                    <p class="mo-ta-ngan">${sp.moTa}</p> <div class="chan-the-san-pham">
                        <span class="gia-tien">${sp.gia}</span>
                        <span class="nut-mua">Đặt mua</span>
                    </div>
                </div>
            </div>
        </a>
    `;
    container.insertAdjacentHTML('beforeend', htmlMoi);
});
