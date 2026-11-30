document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const orderButtons = document.querySelectorAll('.order-btn');
    const claimPromoBtn = document.getElementById('claimPromoBtn');
    const actionModal = document.getElementById('actionModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalOkBtn = document.getElementById('modalOkBtn');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');

    // 1. เพิ่มเงาให้ Sticky Navbar เมื่อเลื่อนหน้าจอลง
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. เปิด-ปิดเมนูบนมือถือ (Mobile Hamburger Menu)
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อกดเลือกลิงก์
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // ฟังก์ชันเปิด Modal แจ้งเตือน
    function openModal(title, message) {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        actionModal.classList.add('active');
    }

    // ฟังก์ชันปิด Modal
    function closeModal() {
        actionModal.classList.remove('active');
    }

    // 3. จัดการการกดปุ่ม "สั่งเมนูนี้" ในแต่ละการ์ดสินค้า
    orderButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedMenu = button.getAttribute('data-menu');
            openModal(
                'สั่งเมนูโปรดล่วงหน้า',
                `คุณเลือก "${selectedMenu}" สามารถแจ้งรับออเดอร์กับบาริสต้าผ่าน LINE ของร้านได้ทันทีครับ`
            );
        });
    });

    // 4. จัดการการกดปุ่ม "รับสิทธิ์โปรโมชั่นเลย"
    if (claimPromoBtn) {
        claimPromoBtn.addEventListener('click', () => {
            openModal(
                'รับสิทธิ์โปรโมชั่น ละมุนคาเฟ่',
                'แคปหน้าจอนี้แสดงให้พนักงานหน้าร้าน หรือแจ้งโค้ด "LAMOONSPECIAL" ทาง LINE เพื่อรับสิทธิ์โปรโมชั่นได้เลยครับ'
            );
        });
    }

    // ปิด Modal เมื่อกดปุ่มปิดหรือคลิกพื้นที่ว่างด้านนอก
    closeModalBtn.addEventListener('click', closeModal);
    modalOkBtn.addEventListener('click', closeModal);
    actionModal.addEventListener('click', (e) => {
        if (e.target === actionModal) {
            closeModal();
        }
    });
});