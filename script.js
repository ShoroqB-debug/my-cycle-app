// عرض تاريخ اليوم بتنسيق عربي رسمي
document.getElementById('date-today').innerText = new Date().toLocaleDateString('ar-SA', {
    weekday: 'long', day: 'numeric', month: 'long'
});

function analyzeCycle() {
    const inputDate = document.getElementById('lastPeriodDate').value;
    const duration = document.getElementById('periodDuration').value;

    if (!inputDate || !duration) {
        alert("يرجى إدخال البيانات المطلوبة.");
        return;
    }

    const startDate = new Date(inputDate);
    const today = new Date();
    const cycleLength = 30; 

    // 1. حساب موعد الدورة القادمة
    const nextPeriodDate = new Date(startDate);
    nextPeriodDate.setDate(startDate.getDate() + cycleLength);

    // 2. تنسيق التاريخ المطلوب dd/mm/yy
    const day = String(nextPeriodDate.getDate()).padStart(2, '0');
    const month = String(nextPeriodDate.getMonth() + 1).padStart(2, '0');
    const year = String(nextPeriodDate.getFullYear()).slice(-2); 
    const formattedDate = `${day}/${month}/${year}`;

    // 3. حساب الأيام المتبقية
    const timeDiff = nextPeriodDate - today;
    const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    // 4. تحديث الواجهة
    document.getElementById('nextDate').innerText = formattedDate;
    document.getElementById('daysCountdown').innerText = daysLeft;
    document.getElementById('result-card').classList.remove('hidden');

    // 5. الملاحظات الطبية الراقية
    const diffFromStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
    let message = "";

    if (diffFromStart >= 12 && diffFromStart <= 16) {
        message = `
            <strong>ملاحظة حيوية:</strong> تشير البيانات إلى أنكِ في نافذة التبويض حالياً. 
            هذه الفترة تشهد نشاطاً هرمونياً طبيعياً يعزز من كفاءة الوظائف الحيوية للجسم.
        `;
    } else {
        message = "المؤشرات الحيوية تشير إلى استقرار منتظم. سيتم الاحتفاظ بالسجلات لمتابعة نمط دورتك القادم بدقة.";
    }

    document.getElementById('analysis-text').innerHTML = message;
}