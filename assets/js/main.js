document.addEventListener('DOMContentLoaded', () => {
    const btnCsv = document.getElementById('toggleCsv');
    const btnsingle = document.getElementById('togglesingle');
    const boxCsv = document.getElementById('uploadCsv');
    const boxsingle = document.getElementById('Singleupload');
    const dddiv = document.getElementById('drdodiv');
    const csvFileInput = document.getElementById('csvFileInput');
    const uploadLoading = document.getElementById('upload-loading');
    const tableSection = document.getElementById('table-section');

    boxCsv.addEventListener('click', () => {
        csvFileInput.click();
    })

    csvFileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            // نمایش صفحه لودینگ
            uploadLoading.classList.remove('hidden');
            boxCsv.classList.add('hidden');
            btnCsv.classList.add('hidden');
            btnsingle.classList.add('hidden');

            // بعد از ۳ ثانیه، لودینگ مخفی و جدول نمایش داده می‌شه
            setTimeout(() => {
                uploadLoading.classList.add('hidden');
                tableSection.classList.remove('hidden');
            }, 3000);
        }
    });

    btnCsv.addEventListener('click', () => {
        btnCsv.classList.add('btn-primary', 'active');
        btnCsv.classList.remove('btn-outline-primary')
        btnsingle.classList.add('btn-outline-primary');
        btnsingle.classList.remove('btn-primary', 'active');
        boxCsv.classList.remove('hidden');
        boxsingle.classList.add('hidden');
        dddiv.classList.add('hidden');
    });

    btnsingle.addEventListener('click', () => {
        btnsingle.classList.add('btn-primary', 'active');
        btnsingle.classList.remove('btn-outline-primary');
        btnCsv.classList.add('btn-outline-primary');
        btnCsv.classList.remove('btn-primary', 'active');
        boxsingle.classList.remove('hidden');
        boxCsv.classList.add('hidden');
        dddiv.classList.remove('hidden');
    });
});

// timings (ms)
const LOADING_DURATION = 3000;   // how long to show video before switching
const AFTER_VIDEO_TO_WELCOME = 500; // small gap before showing welcome
const WELCOME_DURATION = 2000;   // how long welcome stays
const FADE_OUT_DURATION = 1000;  // how long loading container fades out

window.addEventListener('load', () => {
    const loading = document.getElementById('loading');
    const video = loading.querySelector('video');
    const welcome = document.getElementById('welcome');
    const app = document.getElementById('app');
    const content = document.getElementById('content');

    // start sequence after LOADING_DURATION
    setTimeout(() => {
        // fade out the video smoothly
        video.style.opacity = '0';

        // after a tiny delay, show the welcome text (fade in)
        setTimeout(() => {
            welcome.classList.add('app-show');
        }, AFTER_VIDEO_TO_WELCOME);

        // after welcome shown for WELCOME_DURATION -> fade everything out & show app
        setTimeout(() => {
            // fade out whole loading container
            loading.classList.add('fade-out');

            // wait for fade out transition then hide and reveal app
            setTimeout(() => {
                loading.style.display = 'none';
                app.classList.remove('app-hidden');
                // load default page content (you can replace with fetch if you want)
                loadPage('home');
            }, FADE_OUT_DURATION);
        }, AFTER_VIDEO_TO_WELCOME + WELCOME_DURATION);

    }, LOADING_DURATION);

    // simple content loader (demo)
    function loadPage(page) {
        if (page === 'home') {
            content.innerHTML = ``;
        } else if (page === 'about') {
            content.innerHTML = ``;
        } else {
            content.innerHTML = ``;
        }
    }

    // optional: expose loadPage to console for testing
    window.appLoadPage = loadPage;
    // === Toggle upload sections ===
});
