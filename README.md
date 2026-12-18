# ต้นไม้แห่งการเกิดใหม่ · Tree of Rebirth

## ไฟล์
- `index.html`: หน้าเว็บ
- `tree.jpg`: รูปต้นไม้จริง (ต้องใส่เอง)
- `apps-script/Code.gs`: ตัวเก็บคำอวยพรลง Google Sheet

## 1) ตั้งค่า Google Sheet
1. ไปที่ https://script.google.com → **New project** แล้ววางโค้ดจาก `apps-script/Code.gs`
2. ถ้ามีชีตอยู่แล้ว ให้ใส่ ID ของชีตใน `SHEET_ID` (คือข้อความระหว่าง `/d/` กับ `/edit` ในลิงก์) ถ้าเว้นว่าง สคริปต์จะสร้างชีตใหม่ให้
3. **Deploy → New deployment → Web app**: ตั้ง Execute as: **Me** และ Who has access: **Anyone**
4. คัดลอก URL ที่ลงท้ายด้วย `/exec` ไปใส่ใน `SCRIPT_URL` ในไฟล์ `index.html`

## 2) ขึ้นเว็บด้วย GitHub Pages
push ไฟล์ทั้งหมดขึ้น repo แล้วไปที่ Settings → Pages → Deploy from branch → `main` / root
