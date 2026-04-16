// Build gallery from product images directly
  const gallery = document.getElementById('galleryGrid');

  const REAL_IMGS = [
    { src: "./photos/pp5.png", span: true },
    { src: "./photos/pp2.png" },
    { src: "./photos/pp3.png" },
    { src: "./photos/pp4.png" },
    { src: "./photos/pp1.png" },
  ];

  REAL_IMGS.forEach((d) => {
    const div = document.createElement('div');
    div.className = 'gallery-item';
    if (d.span) div.style.gridColumn = 'span 2';
    const img = document.createElement('img');
    img.src = d.src;
    img.alt = '';
    div.appendChild(img);
    gallery.appendChild(div);
  });

  // Qty
  let qty = 1;
  const price = 125000;

  function changeQty(delta) {
    qty = Math.max(1, qty + delta);
    document.getElementById('qtyNum').textContent = qty;
    const total = (qty * price).toLocaleString('ar-IQ', { numberingSystem: 'latn' });
    document.getElementById('totalAmt').textContent = total + ' د.ع';
  }

  // Submit
  async function submitOrder() {
    const name     = document.getElementById('fname').value.trim();
    const phone    = document.getElementById('fphone').value.trim();
    const province = document.getElementById('fprov').value;
    const address  = document.getElementById('faddress').value.trim();
    const notes    = document.getElementById('fnotes').value.trim();

    if (!name || !phone || !province || !address) {
      alert('يرجى ملء جميع الحقول المطلوبة (*)');
      return;
    }

    const btn = document.getElementById('submitBtn');
    btn.disabled = true;
    btn.textContent = '⏳ جاري الإرسال...';

    const orderDetails =
`🛒 طلب جديد - محضرة إمبيليوم 11 في 1

👤 الاسم: ${name}
📞 الهاتف: ${phone}
🏙️ المحافظة: ${province}
📍 العنوان: ${address}
📦 عدد القطع: ${qty}
💰 المجموع: ${(qty * price).toLocaleString('ar-IQ', { numberingSystem: 'latn' })} د.ع
📝 ملاحظات: ${notes || 'لا يوجد'}

⏰ وقت الطلب: ${new Date().toLocaleString('ar-IQ')}`;

    const waNumber = '9647814206830';
    const waLink = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(orderDetails);

    setTimeout(() => {
      btn.style.display = 'none';
      document.getElementById('successMsg').style.display = 'block';
      window.open(waLink, '_blank');
    }, 1000);
  }

  // Intersection Observer for animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feat-card, .func-item, .w-badge, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease';
    observer.observe(el);
  });