import os
import shutil
import json
from datetime import datetime

def create_app_package():
    # إنشاء مجلد الحزمة
    package_dir = "ContractorApp-Package"
    if os.path.exists(package_dir):
        shutil.rmtree(package_dir)
    
    os.makedirs(package_dir)
    
    # نسخ ملفات التطبيق
    files_to_copy = [
        'index.html',
        'style.css', 
        'app.js',
        'app-config.js',
        'service-worker.js',
        'manifest.json'
    ]
    
    for file in files_to_copy:
        if os.path.exists(file):
            shutil.copy2(file, os.path.join(package_dir, file))
            print(f"✅ تم نسخ: {file}")
    
    # إنشاء ملف التعليمات
    create_readme(package_dir)
    
    # إنشاء ملف الإعدادات
    create_build_config(package_dir)
    
    print(f"\n🎉 تم إنشاء حزمة التطبيق في: {package_dir}")
    print("📦 الملفات جاهزة للرفع إلى خدمات البناء السحابية")

def create_readme(package_dir):
    readme_content = """
# تطبيق المقاول المتكامل 🏗️

## 📋 وصف التطبيق
تطبيق ويب متكامل لإدارة أعمال المقاولين يتضمن:
- إدارة اليوميات اليومية
- تسجيل المصروفات
- إدارة العملاء
- تقارير متقدمة
- العمل بدون إنترنت

## 🛠️ كيفية البناء

### الطريقة 1: PWA Builder (موصى بها)
1. اذهب إلى: https://www.pwabuilder.com/
2. حمل ملفات ZIP أو ادخل الرابط
3. اتبع الخطوات لإنشاء APK

### الطريقة 2: Bubblewrap (من Google)
1. تثبيت Bubblewrap: npm install -g @bubblewrap/cli
2. bubblewrap init --manifest=./manifest.json
3. bubblewrap build

### الطريقة 3: GitHub Pages + TWA
1. انشر الملفات على GitHub Pages
2. استخدم Bubblewrap مع الرابط

## 📁 هيكل الملفات
- index.html - الصفحة الرئيسية
- style.css - التصميم
- app.js - الوظائف الرئيسية
- manifest.json - إعدادات PWA
- service-worker.js - العمل بدون إنترنت

## 🔧 المتطلبات
- متصفح حديث يدعم PWA
- تخزين محلي مفعل
"""
    
    with open(os.path.join(package_dir, "README.md"), "w", encoding="utf-8") as f:
        f.write(readme_content)

def create_build_config(package_dir):
    config = {
        "app_name": "تطبيق المقاول المتكامل",
        "version": "1.0.0",
        "build_date": datetime.now().isoformat(),
        "features": [
            "pwa",
            "offline",
            "responsive",
            "local_storage"
        ],
        "build_services": [
            "pwabuilder",
            "bubblewrap", 
            "github-pages"
        ]
    }
    
    with open(os.path.join(package_dir, "build-config.json"), "w", encoding="utf-8") as f:
        json.dump(config, f, ensure_ascii=False, indent=2)

if __name__ == "__main__":
    create_app_package()