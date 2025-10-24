// ==============================
// كود خاص بصفحة الفعاليات (events.html)
// ==============================
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.querySelector('input[type="text"]');
    const categorySelect = document.querySelector('select');
    const eventCards = document.querySelectorAll('.card');

    // ننفذ فقط إذا كانت عناصر البحث موجودة فعلاً (أي الصفحة هي الفعاليات)
    if (searchInput && categorySelect && eventCards.length > 0) {

        function filterEvents() {
            const searchText = searchInput.value.toLowerCase().trim();
            const selectedCategory = categorySelect.value;
            eventCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                const matchesSearch = text.includes(searchText);
                const matchesCategory =
                    selectedCategory === "كل التصنيفات" ||
                    text.includes(selectedCategory.toLowerCase());
                card.parentElement.style.display =
                    matchesSearch && matchesCategory ? "block" : "none";
            });
        }

        const urlParams = new URLSearchParams(window.location.search);
        const urlCategory = urlParams.get("cat");
        if (urlCategory) {
            const catMap = {
                culture: "ثقافة",
                sports: "رياضة",
                family: "عائلي",
                education: "تعليمي",
                entertainment: "ترفيهي",
                tech: "تكنولوجيا"
            };
            const arabicCategory = catMap[urlCategory];
            if (arabicCategory) {
                categorySelect.value = arabicCategory;
                filterEvents();
            }
        }

        searchInput.addEventListener("input", filterEvents);
        categorySelect.addEventListener("change", filterEvents);

        const searchButton = document.querySelector('button.btn-primary');
        if (searchButton) {
            searchButton.addEventListener("click", function (e) {
                e.preventDefault();
                filterEvents();
            });
        }
    }
});

// ==============================
// كود خاص بصفحة الاتصال (contact.html)
// ==============================
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const alertsContainer = document.getElementById("contactAlerts");

    // نتحقق أن النموذج موجود قبل تشغيل الكود
    if (!form || !alertsContainer) return;

    function showAlert(type, message) {
        // type: success / danger / warning
        const wrapper = document.createElement("div");
        wrapper.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
          ${message}
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="إغلاق"></button>
        </div>`;
        alertsContainer.appendChild(wrapper);

        // إزالة التنبيه بعد 5 ثواني تلقائيًا
        setTimeout(() => {
            const bsAlert = bootstrap.Alert.getOrCreateInstance(wrapper.querySelector(".alert"));
            try { bsAlert.close(); } catch (e) { }
        }, 5000);
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        alertsContainer.innerHTML = "";

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subject = form.subject.value.trim();
        const message = form.message.value.trim();

        let valid = true;

        if (name.length < 2) {
            valid = false;
            form.name.classList.add("is-invalid");
        } else {
            form.name.classList.remove("is-invalid");
            form.name.classList.add("is-valid");
        }

        if (!isValidEmail(email)) {
            valid = false;
            form.email.classList.add("is-invalid");
        } else {
            form.email.classList.remove("is-invalid");
            form.email.classList.add("is-valid");
        }

        if (message.length < 10) {
            valid = false;
            form.message.classList.add("is-invalid");
        } else {
            form.message.classList.remove("is-invalid");
            form.message.classList.add("is-valid");
        }

        if (!valid) {
            showAlert("danger", "الرجاء تصحيح الحقول المظللة ثم المحاولة مرة أخرى.");
            return;
        }

        showAlert("success", "تم إرسال رسالتك بنجاح! سنرد خلال 48 ساعة.");

        form.reset();
        form.querySelectorAll(".is-valid").forEach(el => el.classList.remove("is-valid"));
    });
});
