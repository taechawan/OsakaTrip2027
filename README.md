# Osaka Trip 2027 — แผนจัดการทริปโอซาก้า

เว็บแอปพลิเคชันแบบ Standalone (Single-File HTML + PWA) สำหรับวางแผนทริป **โอซาก้า · เกียวโต · ชิงะ 5 วัน 4 คืน (26–30 มกราคม 2027)** พร้อมฟอนต์ Google Sans, ดีไซน์โค้งมน Modern Soft, รองรับการใช้งานบนมือถือ และทำงานแบบ Offline ได้หลังเปิดใช้งานครั้งแรก

## ฟีเจอร์หลัก

- **แผนเที่ยว 5 วัน (Drag & Drop):**
  - ลากวางสลับลำดับกิจกรรมในวันเดียวกัน ย้ายข้ามวัน หรือลากไปวางบนปุ่ม Day 1–5
  - ปุ่มลูกศรขึ้น/ลงสำหรับมือถือและคีย์บอร์ด
  - ค้นหาและกรองตามวัน หมวดหมู่ และสถานะ (`ยืนยันแล้ว` / `วางแผนแล้ว`)
  - เพิ่ม / แก้ไข / ลบกิจกรรมผ่าน Modal พร้อมแถบรายละเอียดเที่ยวบิน–ที่พัก–ประกันที่พับเก็บได้
- **คลังร้านอาหาร & ห้างสรรพสินค้า:**
  - ร้านอาหารและคาเฟ่ **27 ร้าน** (คัดกรองแนว Non-Beef / ไม่เน้นปลาดิบ)
  - ห้างสรรพสินค้าและแหล่งช้อป **18 แห่ง** พร้อมคำแนะนำ Tax Refund ระบบใหม่ (พ.ย. 2026)
  - สลับมุมมอง **Grid / List**, พับเก็บกล่องเกณฑ์/กลยุทธ์ได้ และกด **+ เพิ่มเข้าแผน** ได้ทันที
- **สรุปงบประมาณอัตโนมัติ (Chart.js):**
  - เชื่อมโยงยอดจากแผนเที่ยว 5 วันแบบเรียลไทม์ พร้อมปรับเรทเงินเยน JPY → THB
  - Budget Presets 3 แบบ (มาตรฐาน / สายประหยัด / รีเซ็ตเป็น `¥0`)
  - คำนวณค่าใช้จ่ายก่อนเดินทาง (ตั๋วเครื่องบิน, ประกัน, อุปกรณ์กันหนาว ฯลฯ) และติ๊กสถานะ "จ่ายแล้ว"
- **การจัดเก็บและสำรองข้อมูล (`localStorage` + JSON/CSV):**
  - บันทึกข้อมูลและสถานะ UI (`uiPrefs`) อัตโนมัติลง `localStorage` ในเบราว์เซอร์
  - ปุ่ม **สำรอง JSON** / **นำเข้า JSON** สำหรับสำรองหรือย้ายข้อมูลระหว่างคอมพิวเตอร์กับมือถือ
  - ปุ่ม **ส่งออก CSV** (รองรับ UTF-8 BOM เปิดภาษาไทยใน Excel ได้ถูกต้อง)
- **Mobile UX & Offline PWA:**
  - ไฟล์ `manifest.webmanifest`, `sw.js`, `icon.svg` พร้อมติดตั้งลงหน้าจอโฮม (Add to Home Screen)
  - แคช app shell และ CDN (`Google Sans`, `Lucide`, `Chart.js`) เพื่อใช้งานแบบ Offline

## โครงสร้างไฟล์

```text
.
├── index.html             # เว็บแอปหลัก (HTML/CSS/JS)
├── sw.js                  # Service Worker สำหรับแคชใช้งาน Offline
├── manifest.webmanifest   # ข้อมูล PWA
├── icon.svg               # ไอคอนแอป
├── .nojekyll              # ปิด Jekyll บน GitHub Pages
├── .gitignore
└── README.md
```

## วิธีเปิดใช้งานในเครื่อง (Local)

แนะนำให้รันผ่าน HTTP server แทนการเปิด `file://` เพื่อให้ `localStorage` และ Service Worker ทำงานเต็มประสิทธิภาพ:

```bash
# ตัวอย่างด้วย npx serve
npx serve .

# หรือด้วย Node.js (ในโฟลเดอร์นี้)
node -e "const http=require('http'),fs=require('fs'),path=require('path');const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.svg':'image/svg+xml'};http.createServer((req,res)=>{const f=path.join(process.cwd(),req.url==='/'?'index.html':req.url.split('?')[0]);fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(d);});}).listen(3000,'0.0.0.0',()=>console.log('http://localhost:3000'));"
```

จากนั้นเปิดเบราว์เซอร์ที่ `http://localhost:3000`

## วิธีเปิด GitHub Pages (ใช้งานบนมือถือแบบ HTTPS + Offline)

1. ไปที่แท็บ **Settings → Pages** ใน repository บน GitHub
2. ใต้หัวข้อ **Build and deployment** เลือก Source: **Deploy from a branch**
3. เลือก Branch: **`main`** และโฟลเดอร์ **`/ (root)`** แล้วกด **Save**
4. รอสักครู่จะได้ลิงก์:
   - `https://taechawan.github.io/OsakaTrip2027/`
5. เปิดลิงก์บนมือถือตอนมีอินเทอร์เน็ตครั้งแรก เพื่อให้ Service Worker แคชไฟล์ไว้ใช้งาน Offline จากนั้นกด:
   - **iOS (Safari):** ปุ่มแชร์ → **เพิ่มไปยังหน้าจอโฮม (Add to Home Screen)**
   - **Android (Chrome):** เมนู `⋮` → **ติดตั้งแอป (Install app)**

> **หมายเหตุ:** ข้อมูลที่แก้ไขจะถูกเก็บแยกตามเบราว์เซอร์ของแต่ละเครื่อง สามารถย้ายข้อมูลระหว่างคอมกับมือถือได้ด้วยปุ่ม **สำรอง JSON** และ **นำเข้า JSON**
