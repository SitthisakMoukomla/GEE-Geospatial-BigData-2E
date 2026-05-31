# แบบฝึกหัดประกอบหนังสือ (Exercises)

แบบฝึกหัดท้ายบทและแบบฝึกหัดขั้นสูงของทุกบท ถูกย้ายมาที่นี่เพื่อให้เล่มกระชับ — อัปเดต/เพิ่มโจทย์ใหม่ได้เรื่อยๆ บน GitHub


## บทที่ 1: แพลตฟอร์ม GEE

### แบบฝึกหัดท้ายบท (Exercises)

### คำถามเชิงแนวคิด

**1. อธิบาย GEE กับผู้ไม่รู้เรื่อง**

อธิบายว่า Google Earth Engine คืออะไร เหมือนว่าอธิบายให้คนทั่วไป (ไม่ใช่นักวิทยาศาสตร์) ฟัง ขอให้อธิบายว่า:
- ทำอะไรได้บ้าง
- มีข้อมูลอะไรเก็บไว้
- ใครควรใช้และทำไม

**2. เปรียบเทียบ JavaScript กับ Python สำหรับ GEE**

เขียนการเปรียบเทียบที่ครอบคลุมด้านต่อไปนี้:
- สภาพแวดล้อมการทำงาน (environment)
- ข้อดี-ข้อจำกัด
- กรณีที่เหมาะสมต้องใช้ภาษาไหน

**3. ศึกษา Quota Tier และเลือกระดับที่ถูกต้อง**

คุณเป็นนักศึกษาปริญญาโท ต้องทำวิทยานิพนธ์เกี่ยวกับการเฝ้าติดตามความเปลี่ยนแปลงของป่าไม้นานั 3 ปี คุณควรลงทะเบียน Quota Tier ไหน? ให้เหตุผล

---


### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Cross-Platform Workflow:** เขียน script เดียวกันทั้งใน JavaScript Code Editor และ Python (geemap) เพื่อโหลดภาพ Landsat 9 ล่าสุดของจังหวัดเชียงใหม่ แล้วเปรียบเทียบ performance และข้อจำกัดของแต่ละ platform รวมถึงบันทึกเวลาที่ใช้ในการ render แผนที่

2. **Quota Optimization:** สมมติว่าคุณใช้ Noncommercial Community Tier ที่มี quota จำกัด ให้ออกแบบ workflow ที่วิเคราะห์ NDVI เฉลี่ยรายเดือนของภาคอีสานตลอดปี 2025 โดยใช้ compute resources ให้น้อยที่สุด อธิบายกลยุทธ์ที่ใช้ในการลด compute cost เช่น การเลือก scale, region, และ reducer ที่เหมาะสม




## บทที่ 2: Data Catalog

### แบบฝึกหัดท้ายบท (Exercises)

### คำถามเชิงแนวคิด

**1. อธิบายความหมาย Metadata และเหตุใด Metadata จึงสำคัญ**

เขียนอธิบายว่า:
- Metadata คืออะไร
- องค์ประกอบ 5 อย่างของ Metadata ที่ต้องตรวจสอบ
- จะเกิดอะไรถ้าเราไม่ดู Metadata ก่อนใช้ข้อมูล

**2. เปรียบเทียบ Collection 1 กับ Collection 2**

สร้างตารางเปรียบเทียบโดยแสดง:
- ความแตกต่าง 5 ประการหลักระหว่าง Collection 1 และ Collection 2
- เหตุผลที่ Google ทำการเปลี่ยนแปลงนี้
- ผลกระทบต่อ code ที่เขียนจากก่อนหน้า

**3. วิเคราะห์และเลือก Dataset สำหรับงานที่กำหนด**

สถานการณ์: คุณต้องศึกษาการบุกรุกป่าไม้ในแอมะซอน โดยต้องเฝ้าติดตามนาน 20 ปี (ตั้งแต่ 2005-2025) ด้วยความละเอียดอย่างน้อย 30 เมตร เลือก Dataset ไหมและให้เหตุผลโดยอ้างอิง:
- Temporal Coverage
- Spatial Resolution
- Temporal Resolution
- Availability ของข้อมูลช่วงที่ต้องการ

---


### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Dataset Detective:** ค้นหาชุดข้อมูลใน GEE Data Catalog ที่สามารถใช้ติดตามการเปลี่ยนแปลงพื้นที่ป่าชายเลนในอ่าวไทยได้ โดยต้องเปรียบเทียบอย่างน้อย 3 ชุดข้อมูล (เช่น Landsat, Sentinel-2, Global Mangrove Watch) วิเคราะห์ข้อดีข้อเสียจาก Metadata ของแต่ละชุด ทั้ง spatial resolution, temporal coverage, และ revisit time

2. **Collection Comparison:** เขียน script ที่โหลดภาพจุดเดียวกันจาก Landsat 8 C02, Sentinel-2 SR Harmonized, และ MODIS MCD43A4 ในวันที่ใกล้เคียงกัน แล้วเปรียบเทียบค่า Surface Reflectance ของ Band NIR และ Red พร้อมสร้าง chart แสดงความแตกต่าง อธิบายว่าทำไมค่าถึงไม่เท่ากัน




## บทที่ 3: Remote Sensing

### แบบฝึกหัดท้ายบท (Exercises)

### คำถามเชิงแนวคิด

**1. อธิบาย Passive vs Active Sensor พร้อมตัวอย่าง**

เขียนอธิบายว่า:
- Passive Sensor ทำงานอย่างไร และมีข้อจำกัดอะไร
- Active Sensor ทำงานอย่างไร และมีข้อดีกว่า Passive ในเรื่องใด
- ยกตัวอย่างแต่ละแบบจากดาวเทียมจริง

**2. เปรียบเทียบ Landsat 9 กับ Sentinel-2**

สร้างตารางเปรียบเทียบในด้านต่อไปนี้:
- Spatial Resolution และเหมาะสมกับงานไหน
- Temporal Resolution และวิธีเพิ่มความถี่การสำรวจ
- Spectral Bands จำนวนและความสามารถ
- Radiometric Resolution และการแยกแยะความต่างของพลังงาน

**3. วิเคราะห์เลือก Sensor สำหรับงานที่กำหนด**

คุณต้องศึกษา water stress ของพืชผ้าในประเทศไทยช่วง May-September ทุกปี เป็นเวลา 5 ปี และต้องเลือก Sensor ไหม? ให้เหตุผลที่พิจารณา:
- ลักษณะเมฆในช่วงฤดูฝน
- ความถี่การสำรวจที่ต้องการ
- ความละเอียดเชิงพื้นที่
- Bands ที่จำเป็นสำหรับการคำนวณ Water Stress Index

---


### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Multi-Sensor Fusion:** ออกแบบ workflow ที่รวมข้อมูลจาก Sentinel-2 (optical) และ Sentinel-1 (SAR) เพื่อจำแนกพื้นที่นาข้าวในจังหวัดสุพรรณบุรี โดยใช้ประโยชน์จาก SAR ในช่วงฤดูฝนที่เมฆปกคลุม อธิบายว่า band ใดจากแต่ละ sensor มีประโยชน์อย่างไร และการรวมข้อมูลช่วยเพิ่ม accuracy ได้อย่างไร

2. **SAR vs Optical Showdown:** เลือกพื้นที่ที่มีเมฆปกคลุมบ่อย (เช่น ภาคใต้ของไทย) แล้วเปรียบเทียบ Sentinel-1 SAR กับ Sentinel-2 optical ในการตรวจจับพื้นที่น้ำท่วม วิเคราะห์ว่าแต่ละ sensor ตรวจจับได้ดีในสถานการณ์ใด และมีข้อจำกัดอะไรบ้าง โดยเฉพาะปัญหา speckle noise ใน SAR และเมฆใน optical




## บทที่ 4: Image Collection

### แบบฝึกหัดท้ายบท (Exercises)

### คำถามเชิงแนวคิด

**1. อธิบาย Scale Factor และเหตุใดจึงสำคัญ**

- Scale Factor คืออะไร
- เหตุใด Landsat C02 ต้องใช้ Scale Factor ที่ต่างจาก C01
- จะเกิดอะไรถ้าลืม apply Scale Factor ก่อนคำนวณ NDVI

**2. เปรียบเทียบ Collection 1 vs Collection 2 สำหรับการ Migrate Code**

จงสร้างตารางเปรียบเทียบของ:
- Collection ID
- Band Names (5 ตัวอย่าง)
- Scale Factor (Optical)
- Cloud Mask Band และ Bits
- Spatial Resolution

**3. วิเคราะห์ QA_PIXEL Bit Flags**

เขียนอธิบายว่า:
- QA_PIXEL band มีกี่ bit และแต่ละ bit แทนอะไร
- ทำไมต้องใช้ `bitwiseAnd` และจะใช้ยังไง
- Bit 3 (Cloud) กับ Bit 4 (Cloud Shadow) ต่างกันอย่างไร

---


### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Legacy Code Migration:** หา script จาก GEE Community หรือ tutorial เก่าที่ยังใช้ Landsat Collection 1 (เช่น LANDSAT/LC08/C01/T1_SR) แล้ว migrate ให้เป็น Collection 2 ทั้งหมด รวมถึงเปลี่ยน Collection ID, Band Names (B4→SR_B4), Scale Factor, และ Cloud Masking (BQA→QA_PIXEL) ทดสอบว่าผลลัพธ์ก่อนและหลัง migration ให้ค่าที่สอดคล้องกัน

2. **Custom Scale Factor Validation:** เขียน script ที่โหลดภาพ Landsat 8 C02 Level 2 แบบไม่ apply Scale Factor แล้วเปรียบเทียบค่า DN ดิบกับค่า Surface Reflectance หลัง apply Scale Factor (`multiply(0.0000275).add(-0.2)`) สร้าง scatter plot เปรียบเทียบค่าทั้งสอง พร้อมตรวจสอบว่าค่า reflectance อยู่ในช่วง 0-1 หรือไม่ และจัดการค่าที่ผิดปกติอย่างไร




## บทที่ 5: จัดการข้อมูล

### แบบฝึกหัดท้ายบท (Exercises)

### คำถามเชิงแนวคิด

**1. อธิบาย ee.Filter ประเภทต่างๆ และเหตุผลที่ใช้**

เขียนเปรียบเทียบ:
- `filterDate()` vs `filterBounds()` vs `filter()` + ee.Filter
- ให้ตัวอย่างใช้งานแต่ละแบบ
- เหตุใด `filter()` ที่มี ee.Filter จึงสถ
ูนไม่ยืดหยุ่นกว่า

**2. อธิบาย Zonal Statistics และความหมายการใช้งาน**

- `reduceRegion` ใช้สำหรับอะไร
- `reduceRegions` ต่างจาก `reduceRegion` อย่างไร
- Grouped Reducer ใช้ทำไม (ตัวอย่าง: คำนวณพื้นที่แต่ละ class)

**3. เปรียบเทียบ Export Destination และเลือกที่เหมาะสม**

- Google Drive, Cloud Storage, และ GEE Asset ต่างกันอย่างไร
- สถานการณ์ไหนใช้ Destination ไหน
- ข้อดี-ข้อจำกัดของแต่ละแบบ

---


### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Batch Export Optimization:** ออกแบบ script ที่ export ภาพ NDVI รายเดือน (12 เดือน) ของ 77 จังหวัดในประเทศไทยไปยัง Google Drive โดยต้อง (1) ใช้ loop สร้าง export tasks อัตโนมัติ (2) ตั้งชื่อไฟล์อย่างเป็นระบบ (province_YYYY_MM) (3) เลือก scale และ format ที่เหมาะสมเพื่อลดขนาดไฟล์ (4) จัดการกรณีที่บางเดือนไม่มีภาพปลอดเมฆ

2. **Complex Multi-Filter Pipeline:** สร้าง pipeline การกรองข้อมูลที่ซับซ้อน โดยกรอง Sentinel-2 ด้วยเงื่อนไข: (1) เฉพาะฤดูแล้ง (พฤศจิกายน-เมษายน) ของ 3 ปีย้อนหลัง (2) เมฆน้อยกว่า 20% (3) อยู่ในขอบเขตลุ่มน้ำเจ้าพระยา (4) เฉพาะ orbit ที่ให้ค่า NDVI สูงสุด จากนั้นสร้าง composite และคำนวณ Zonal Statistics ของ NDVI แยกรายจังหวัด




## บทที่ 6: วิเคราะห์เชิงพื้นที่

### แบบฝึกหัดท้ายบท (Exercises)

### คำถามเชิงแนวคิด

**1. อธิบาย Cloud-free Composite และวิธีการสร้าง**

- วิธี Median ทำงานอย่างไร
- Median ต่างจาก Mean อย่างไร ทำไมถึงดีกว่าเมื่อมีเมฆ
- Quality Mosaic ใช้ทำไม และเหมาะกับเรื่องไหน

**2. อธิบาย Spectral Signature และการใช้งาน**

- Spectral Signature ของน้ำ พืช และดินเปลือย ต่างกันอย่างไร
- ทำไม NIR band จึงสำคัญสำหรับตรวจจับพืช
- การอ่าน Spectral Signature Chart เพื่อจำแนก Land Cover อย่างไร

**3. เปรียบเทียบ Dynamic World กับ ESA WorldCover**

- Data source ต่างกันอย่างไร (Sentinel-2 optical vs Sentinel-1+2 combined)
- Temporal Coverage ต่างกัน (near real-time vs static)
- Accuracy และ Number of Classes ต่างกัน
- เหตุใด Choice ของ Dataset อาจให้ผลลัพธ์ต่างกันได้

---


### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Multi-Temporal Urban Heat Island:** สร้าง workflow ที่วิเคราะห์ Urban Heat Island (UHI) ของกรุงเทพมหานครในช่วง 10 ปี (2015-2025) โดยใช้ LST จาก MODIS หรือ Landsat ร่วมกับ Dynamic World เพื่อแยกพื้นที่เมืองและชนบท วิเคราะห์ว่า UHI Intensity เปลี่ยนแปลงอย่างไรเมื่อเมืองขยายตัว พร้อมสร้าง time series chart แสดงแนวโน้ม

2. **Cross-Dataset Land Cover Validation:** เปรียบเทียบผลลัพธ์ Land Cover จาก 3 แหล่ง: Dynamic World, ESA WorldCover, และ MODIS Land Cover สำหรับพื้นที่จังหวัดเชียงใหม่ สร้าง Confusion Matrix ระหว่างแต่ละคู่ วิเคราะห์ว่า class ไหนที่แต่ละ dataset จำแนกต่างกันมากที่สุด พร้อมอธิบายสาเหตุจากความแตกต่างของ methodology และ resolution




## บทที่ 7: Applications

### แบบฝึกหัดท้ายบท (Exercises)

### แบบฝึกหัดตรวจสอบความเข้าใจ

**ข้อที่ 1: Atmospheric Windows**

เปรียบเทียบการใช้ Optical vs SAR สำหรับการเก็บข้อมูลในพื้นที่ที่มีเมฆฝนบ่อย อธิบายว่า:
- ช่วงคลื่นใดของ Optical ที่ถูกเมฆบังมากที่สุด
- ทำไม SAR (Microwave) จึงเหมาะสำหรับตรวจจับน้ำท่วมในช่วงฤดูฝน
- ในงานของคุณ ทั้งสองประเภทมีความจำเป็นหรือไม่

**ข้อที่ 2: Sentinel-5P ติดตามคุณภาพอากาศ**

สามารถเลือก NO₂, SO₂, CO, หรือ Aerosol Index แล้ว:
- บรรยายว่าก๊าซนี้มาจากแหล่งกำเนิดอะไรบ้าง
- ระดับนี้เป็นปัญหาสำหรับสุขภาพมนุษย์หรือไม่ (อ้างอิงค่าเกณฑ์ WHO/ประเทศไทย)
- วางแผนว่าจะใช้ GEE ติดตามอย่างไร (datasets, preprocessing, visualization)

**ข้อที่ 3: เปรียบเทียบระเบียบวิธี Flood Detection**

เปรียบเทียบข้อดี-ข้อเสีย ของการใช้:
1. Sentinel-2 Optical (NDWI, MNDWI)
2. Sentinel-1 SAR (VH backscatter)
3. Dynamic World land cover

สถานการณ์ไหนที่ควรใช้วิธีไหน? ให้เหตุผล



### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Integrated Disaster Dashboard:** สร้าง GEE script ที่รวมการติดตามภัยพิบัติ 3 ประเภทในพื้นที่เดียว: (1) น้ำท่วมจาก Sentinel-1 SAR (2) ไฟป่าจาก FIRMS + dNBR (3) มลพิษอากาศจาก Sentinel-5P ออกแบบให้ผู้ใช้เลือกจังหวัดและช่วงเวลา แล้วแสดงผลลัพธ์ทั้ง 3 ประเภทบนแผนที่เดียวกัน พร้อมสรุปสถิติ

2. **Agricultural Monitoring System:** ออกแบบระบบติดตามสุขภาพพืชอ้อยในภาคอีสาน ที่รวม NDVI time series จาก Sentinel-2, ข้อมูลความชื้นดินจาก SMAP, ปริมาณฝนจาก CHIRPS, และอุณหภูมิจาก ERA5-Land สร้าง alert system ที่แจ้งเตือนเมื่อ NDVI ต่ำกว่าค่าเฉลี่ย 5 ปี มากกว่า 1 standard deviation




## บทที่ 8: Machine Learning

### แบบฝึกหัดท้ายบท (Exercises)

### แบบฝึกหัดตรวจสอบความเข้าใจ

**ข้อที่ 1: เลือก Classifier ที่เหมาะสม**

มีข้อมูล Sentinel-2 สำหรับจังหวัดหนึ่ง และต้องการจำแนกดินแดน เป็น 5 class (ป่า, นา, เมือง, น้ำ, เปล่า) แต่:

กรณี a: มี training data มากมายและต้องการ accuracy สูงสุด → เลือก Classifier ไหน และเหตุผล
กรณี b: มี training data น้อย (~20 points/class) → เลือก Classifier ไหน
กรณี c: ไม่รู้จำนวน class ล่วงหน้า → เลือก Classifier ไหน

**ข้อที่ 2: Training Data Quality**

อธิบายว่า Training Data ที่ดีควร:
- มีจำนวนเท่าไหร่ (ต่อ class)
- กระจายตัวแบบไหน
- รวม variation อะไรของแต่ละ class
- ทำไมข้อมูลที่ไม่สมดุล (Imbalanced) จึงเป็นปัญหา

**ข้อที่ 3: Accuracy Metrics**

จากการจำแนก Land Cover ได้ Confusion Matrix ดังนี้:

```
            Actual: Forest  Crop   Water
Predicted:
Forest        150           20     5
Crop          30           120    10
Water         20           10    175
```

คำนวณและอธิบาย:
- Overall Accuracy
- Producer's Accuracy สำหรับแต่ละ class
- User's Accuracy สำหรับแต่ละ class
- คาสส์ไหนที่สับสนกับกัน



### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Ensemble Classification:** สร้างระบบ classification ที่รวมผลลัพธ์จาก classifier 3 ตัว (Random Forest, Gradient Tree Boost, SVM) ด้วยวิธี majority voting เพื่อจำแนก Land Cover ในพื้นที่กรุงเทพฯ และปริมณฑล เปรียบเทียบ accuracy ของ ensemble กับแต่ละ classifier ว่าการรวมผลช่วยเพิ่ม accuracy ได้จริงหรือไม่

2. **Feature Selection & Engineering:** เริ่มจาก feature set ที่ใหญ่มาก (Sentinel-2 ทุก band + NDVI + EVI + NDWI + NDBI + SAR VV/VH + DEM + Slope + Aspect + LST) แล้วใช้ Feature Importance จาก Random Forest เพื่อลดจำนวน features ทีละขั้น ทดสอบว่า accuracy เปลี่ยนแปลงอย่างไรเมื่อใช้ features น้อยลง สร้าง chart แสดงความสัมพันธ์ระหว่างจำนวน features กับ accuracy




## บทที่ 9: Trends

### แบบฝึกหัดท้ายบท (Exercises)

### แบบฝึกหัดตรวจสอบความเข้าใจ

**ข้อที่ 1: ARD vs ข้อมูลดิบ**

เปรียบเทียบข้อแตกต่างระหว่าง:
- Raw satellite data (TOA, DN values)
- ARD (Surface Reflectance, Corrected)

ในทุก aspect: ลักษณะข้อมูล, processing ที่ต้องทำ, เวลาสำเร็จการวิเคราะห์

**ข้อที่ 2: Cloud-Native Formats**

อธิบายทำไม COG, Zarr, GeoParquet จึงดีกว่า GeoTIFF, NetCDF, Shapefile แบบเดิม ด้วยตัวอย่างเหตุการณ์จริง

**ข้อที่ 3: Quota Tiers**

ก่อนเมษายน 2026 GEE ใช้ฟรีสำหรับทุกคน หลังจากนั้น จะแบ่ง 3 tier:
- Community, Research, Enterprise ต่างกันอย่างไร
- คุณควรสมัคร tier ไหน และเหตุผล
- วิธีประหยัด EECU-hours



### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **STAC Integration Prototype:** ใช้ STAC API (เช่น Microsoft Planetary Computer หรือ Element 84) เพื่อค้นหาภาพ Sentinel-2 ของพื้นที่ในประเทศไทย แล้วเปรียบเทียบกับการค้นหาชุดข้อมูลเดียวกันผ่าน GEE วิเคราะห์ข้อดีข้อเสียของ Cloud-Native Geospatial approach (STAC + COG) เทียบกับ GEE ในแง่ของ flexibility, speed, และ ease of use

2. **Commercial Use Case — Crop Insurance:** ออกแบบ prototype ระบบประกันภัยพืชผลด้วย GEE สำหรับนาข้าวในภาคกลาง โดยใช้ NDVI time series จาก Sentinel-2 เปรียบเทียบกับ baseline 5 ปี หากพื้นที่ใดมี NDVI ต่ำกว่า threshold ที่กำหนด ระบบจะ flag เป็น "potential crop loss" ออกแบบ workflow ที่สามารถ scale ไปทั้งภูมิภาคได้ พร้อมคำนวณต้นทุนการใช้ GEE compute




## บทที่ 10: AI & GEE

### แบบฝึกหัดท้ายบท (Exercises)

### แบบฝึกหัดตรวจสอบความเข้าใจ

**ข้อที่ 1: Foundation Models vs Traditional ML**

เปรียบเทียบข้อดี-ข้อเสีย:

| เกณฑ์ | Foundation Model | Traditional ML |
|---|---|---|
| Training Data | มากน้อยแค่ไหน | |
| เวลาเตรียม | | |
| Customization | | |
| Accuracy | | |
| Cost | | |

ในงานของคุณ ควรใช้วิธีไหน

**ข้อที่ 2: Dynamic World**

อธิบายความสำคัญของ Dynamic World:
- ระบบใหม่ class ไหนมากขึ้น เทียบกับ Legend แบบเดิม
- เหมาะกับงานอะไร (real-time monitoring vs baseline mapping)
- Accuracy compare กับ manual classification

**ข้อที่ 3: Prompt Engineering**

ให้ Prompt ไม่ดี และ Prompt ที่ดี สำหรับ GEE code generation แล้วอธิบาย:
- ทำไม Prompt ที่ไม่ดี จึงให้ผลลัพธ์ที่ไม่ดี
- ส่วนไหนของ Prompt ที่ดี ที่ทำให้ได้ผลลัพธ์ดี



### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Foundation Model Evaluation:** เปรียบเทียบผลลัพธ์ Land Cover Classification จาก Dynamic World กับ classification ที่คุณ train เองด้วย Random Forest ใน GEE สำหรับพื้นที่จังหวัดนครราชสีมา ใช้จุด validation เดียวกัน แล้ววิเคราะห์ว่า Foundation Model ทำได้ดีกว่าหรือแย่กว่าในแต่ละ class พร้อมอธิบายว่าทำไม Dynamic World อาจ struggle กับ class ที่เป็นลักษณะเฉพาะของไทย เช่น ไร่มันสำปะหลัง หรือ สวนยางพารา

2. **Advanced Prompt Engineering Challenge:** ออกแบบ prompt template ที่สร้าง GEE code สำหรับงานซับซ้อน เช่น "สร้าง NDVI anomaly map ของภาคอีสาน โดยเปรียบเทียบปี 2025 กับ baseline 2015-2024" ทดสอบ prompt เดียวกันกับ ChatGPT, Claude, และ Gemini เปรียบเทียบคุณภาพ code ที่ได้ วิเคราะห์จุดแข็งจุดอ่อนของแต่ละ LLM สำหรับงาน GEE โดยเฉพาะ




## บทที่ 11: Python/geemap

### แบบฝึกหัดท้ายบท (Exercises)

### แบบฝึกหัดตรวจสอบความเข้าใจ

**ข้อที่ 1: JavaScript vs Python**

เปรียบเทียบข้อดี-ข้อเสีย ของการใช้:
- GEE Code Editor (JavaScript)
- Python geemap ใน Google Colab
- Python geemap ติดตั้งเอง (local)

อะไรเหมาะสมสำหรับ: prototyping, production, research, teaching?

**ข้อที่ 2: geemap Features**

อธิบายความเหมาะสมของแต่ละ geemap feature:
- split_map() — ใช้งานไหน
- timelapse() — ใช้งานไหน
- time series chart — ใช้งานไหน
- draw and upload geometry — ใช้งานไหน

**ข้อที่ 3: Xee vs geemap**

เปรียบเทียบ:
- geemap.Map — visualize
- Xee + xarray — analysis

ตอนไหนควรใช้แบบไหน



### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Streamlit Web App Deployment:** สร้าง Streamlit app ที่ให้ผู้ใช้เลือกจังหวัดในประเทศไทยจาก dropdown แล้วแสดง (1) แผนที่ NDVI ล่าสุดจาก Sentinel-2 (2) NDVI time series chart ของ 12 เดือนย้อนหลัง (3) สถิติพื้นที่เกษตร vs พื้นที่เมืองจาก Dynamic World Deploy app ไปยัง Streamlit Cloud และแชร์ URL ให้คนอื่นใช้ได้จริง

2. **Xarray + GEE Large-Scale Analysis:** ใช้ Xee เพื่อเปิด ERA5-Land dataset ผ่าน Xarray แล้ววิเคราะห์แนวโน้มอุณหภูมิเฉลี่ยรายปีของประเทศไทยตลอด 30 ปี (1995-2025) สร้าง heatmap แสดงอุณหภูมิเฉลี่ยรายเดือน ใช้ scipy สำหรับ linear regression เพื่อหา warming trend พร้อมสร้างกราฟแสดง anomaly จาก baseline 1995-2010




## บทที่ 12: Case Study & Future

### แบบฝึกหัดท้ายบท (Exercises)

### แบบฝึกหัดตรวจสอบความเข้าใจ

**ข้อที่ 1: GEE vs Competition**

เปรียบเทียบ GEE, Planetary Computer, AWS Earth Search ในข้อด้วย:
- ราคา
- ข้อมูล
- ภาษา
- ความง่ายใช้งาน

คุณจะแนะนำให้เลือก GEE เมื่อไหร่

**ข้อที่ 2: Thailand Case Study Selection**

เลือก 1 case study จาก 4 ตัว (Fire, Flood, Farming, Urban) แล้ว:
- ระบุปัญหา
- เหตุผลที่ GEE เหมาะสม
- Datasets ที่ต้องใช้
- Expected accuracy
- Stakeholders ที่ประโยชน์

**ข้อที่ 3: Career Path Planning**

วางแผนการศึกษา-การทำงานสาย Geospatial สำหรับตัวเอง:
- ทักษะปัจจุบัน vs ต้องการ
- Steps ขั้นตอน (Learning → Portfolio → Job)
- Timeline
- Resources



### แบบฝึกหัดขั้นสูง (Challenge Exercises)

> แบบฝึกหัดเหล่านี้เป็นโจทย์ระดับยาก สำหรับผู้ที่ต้องการพัฒนาทักษะเพิ่มเติม

1. **Provincial Replication — Fire & Haze:** เลือกจังหวัดในภาคเหนือ (เช่น แม่ฮ่องสอน หรือ เชียงราย) แล้วจำลอง case study ไฟป่าและหมอกควันอย่างครบวงจร รวม (1) FIRMS hotspot analysis (2) dNBR burn severity mapping (3) Sentinel-5P NO2/Aerosol monitoring (4) MODIS AOD time series สร้างรายงานที่เปรียบเทียบสถานการณ์ปี 2023 vs 2025 พร้อมเสนอ policy recommendations

2. **Cross-Country Comparative Study:** นำ workflow การวิเคราะห์ที่เรียนมาตลอดหนังสือ ไป replicate สำหรับประเทศเพื่อนบ้าน (เช่น เมียนมาร์ ลาว หรือกัมพูชา) เลือกปัญหาที่เหมือนกัน เช่น deforestation หรือ urban expansion แล้วเปรียบเทียบผลลัพธ์ระหว่าง 2 ประเทศ วิเคราะห์ว่า training data จากไทยสามารถ transfer ไปใช้กับประเทศอื่นได้ดีแค่ไหน


