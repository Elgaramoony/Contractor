def generate_description():
    print("🏗️ **وصف تطبيق المقاول المتكامل**")
    print("=" * 50)
    
    description_ar = """
**التطبيق:** تطبيق المقاول المتكامل
**الفئة:** أدوات إنتاجية للأعمال
**الوصف:** 
تطبيق متكامل مصمم خصيصاً للمقاولين لإدارة أعمالهم اليومية. 
يساعد في تنظيم العمل، متابعة المصروفات، وإدارة العلاقات مع العملاء.

**المميزات الرئيسية:**
📝 نظام يوميات العمل اليومية
💰 متابعة المصروفات والتكاليف
👥 إدارة قاعدة بيانات العملاء
📊 تقارير أداء مالية
💾 حفظ بيانات محلي بدون إنترنت
📱 واجهة عربية متجاوبة

**الجمهور المستهدف:**
- مقاولي البناء والتشييد
- أصحاب الورش والحرفيين
- مديري المشاريع الصغيرة
- المستقلين في مجال المقاولات

**مزايا التنافسية:**
⚡ سريع وسهل الاستخدام
🎯 مصمم خصيصاً للسوق العربي
🔒 خصوصية البيانات
🆓 مجاني بالكامل
"""
    
    description_en = """
**App:** Contractor Pro App
**Category:** Business Productivity Tools
**Description:**
A comprehensive mobile application designed specifically for contractors 
to manage their daily operations, track expenses, and maintain client relationships.

**Key Features:**
📝 Daily work journal system
💰 Expense and cost tracking
👥 Client database management
📊 Financial performance reports
💾 Offline local data storage
📱 Arabic RTL responsive interface

**Target Audience:**
- Construction contractors
- Workshop owners and craftsmen
- Small project managers
- Freelance contractors

**Competitive Advantages:**
⚡ Fast and easy to use
🎯 Tailored for Arab market
🔒 Data privacy focused
🆓 100% Free
"""
    
    print("📝 **الوصف العربي:**")
    print(description_ar)
    print("\n" + "=" * 50)
    print("🌍 **English Description:**")
    print(description_en)

def keywords_suggestions():
    print("\n🔍 **كلمات مفتاحية مقترحة:**")
    
    keywords_ar = [
        "مقاول", "بناء", "مقاولات", "إدارة مشاريع", 
        "مصروفات", "يوميات عمل", "عملاء", "تقارير",
        "تطبيق مقاول", "إدارة أعمال", "مقاول مباني"
    ]
    
    keywords_en = [
        "contractor", "construction", "building", "project management",
        "expenses", "work diary", "clients", "reports", 
        "contractor app", "business management", "construction manager"
    ]
    
    print("**عربي:**", "، ".join(keywords_ar))
    print("**إنجليزي:**", ", ".join(keywords_en))

# تشغيل
generate_description()
keywords_suggestions()