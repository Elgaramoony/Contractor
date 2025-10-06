// إعدادات التطبيق المتقدمة
const AppConfig = {
    version: '1.0.0',
    features: {
        offline: true,
        export: true,
        backup: true
    },
    storage: {
        autoSave: true,
        backupInterval: 24 * 60 * 60 * 1000 // 24 ساعة
    }
};

// تسجيل Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
        .then(registration => console.log('SW registered'))
        .catch(error => console.log('SW registration failed'));
}