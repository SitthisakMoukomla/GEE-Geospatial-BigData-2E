/*
 * =========================================
 * บทที่ 4: Observation กับ Reanalysis
 *          MODIS C061 และ ERA5-Land
 *          ขอบเขตวิเคราะห์: ประเทศไทย (FAO GAUL)
 * =========================================
 * ไฟล์: Ch04_04_modis_era5_thailand.js
 *
 * โครงสร้างบท: สองส่วนคู่ขนาน ส่วนละ 7 หัวข้อ
 *
 *   ส่วน A  MODIS (1-7)        ส่วน B  ERA5-Land (8-14)
 *   1 ภาพรวมและการโหลด          8  ภาพรวมและการโหลด
 *   2 Scale Factor              9  Unit Conversion
 *   3 Composite                 10 Climatology Composite
 *   4 สถิติเชิงพื้นที่           11 สถิติเชิงพื้นที่
 *   5 อนุกรมเวลารายเดือน        12 อนุกรมเวลารายเดือน
 *   6 คุณภาพข้อมูล              13 ความไม่แน่นอนของแบบจำลอง
 *   7 Anomaly                   14 Anomaly
 *
 *   ส่วน C  บูรณาการสองแหล่ง (15-20)
 *
 * ปรับปรุง: 2026
 * =========================================
 */

// ======== 0. ขอบเขตวิเคราะห์และค่าคงที่ร่วม ========

/*
 * ใช้ขอบเขตการปกครองจริงแทนวงกลม buffer เพราะ
 *   1. ผลลัพธ์อ้างอิงได้กับสถิติราชการ รายงาน และงบประมาณ ซึ่งผูกกับเขตปกครอง
 *   2. รองรับ zonal statistics รายจังหวัด ซึ่งวงกลมทำไม่ได้
 *   3. ครอบคลุมทุกเขตภูมิอากาศของไทย ไม่ใช่แค่ที่ราบภาคกลาง
 *
 * ทางเลือกชุดข้อมูลขอบเขต
 *   FAO/GAUL/2015/level0, level1   ระดับประเทศและจังหวัด รายละเอียดสูง
 *   FAO/GAUL_SIMPLIFIED_500m/...   ฉบับย่อ เร็วกว่าเมื่อไม่ต้องการขอบละเอียด
 *   USDOS/LSIB_SIMPLE/2017         ขอบประเทศแบบง่าย
 *   ขอบเขตกรมการปกครองที่ upload เอง เหมาะกับงานที่ต้องอ้างอิงราชการไทย
 */

var gaul0 = ee.FeatureCollection('FAO/GAUL/2015/level0');
var gaul1 = ee.FeatureCollection('FAO/GAUL/2015/level1');

var thailand = gaul0.filter(ee.Filter.eq('ADM0_NAME', 'Thailand'));
var provinces = gaul1.filter(ee.Filter.eq('ADM0_NAME', 'Thailand'));

// maxError = 1000 m ลดจำนวนจุดขอบเขต ทำให้ filterBounds และ clip เร็วขึ้นมาก
var roi = thailand.geometry(1000);

var YEAR = 2024;
var MODIS_SCALE = 250;      // ความละเอียดจริงของ MOD13Q1 ใช้ตอนทำแผนที่
var ERA5_SCALE = 11132;     // ความละเอียดจริงของ ERA5-Land
var STAT_SCALE = 1000;      // ใช้ตอนสรุปสถิติทั้งประเทศ ดูเหตุผลในหัวข้อ 4

// สี่จังหวัดตัวแทนสี่ภูมิภาค ใช้เปรียบเทียบอนุกรมเวลา
var SAMPLE_PROVINCES = ['Chiang Mai', 'Nakhon Ratchasima', 'Kanchanaburi', 'Songkhla'];
var sampleProv = provinces.filter(ee.Filter.inList('ADM1_NAME', SAMPLE_PROVINCES));

Map.centerObject(roi, 5);
Map.addLayer(thailand.style({color: '000000', fillColor: '00000000', width: 1}),
    {}, '0 ขอบเขตประเทศไทย');

print('=== 0. ขอบเขตวิเคราะห์ ===');
print('พื้นที่ประเทศไทย (ตร.กม.):', roi.area(1000).divide(1e6));
print('จำนวนจังหวัดใน GAUL:', provinces.size());
print('รายชื่อจังหวัด ตรวจสอบการสะกดก่อนใช้กรอง:', provinces.aggregate_array('ADM1_NAME').sort());


/*
 * =========================================
 * ส่วน A: MODIS Collection 061
 * ข้อมูลจากการตรวจวัดของเซนเซอร์
 * =========================================
 */

// ======== 1. ภาพรวมและการโหลด ========

print('\n=== A1. MODIS Overview ===');
print('เซนเซอร์บน Terra และ Aqua ถ่ายซ้ำทั้งโลกทุก 1-2 วัน');
print('MOD13Q1 เป็น composite ทุก 16 วัน ความละเอียด 250 m ตั้งแต่ปี 2000');
print('ธรรมชาติของข้อมูล: การตรวจวัดจริง มีช่องว่างจากเมฆ ต้องคูณ scale factor');
print('ประเทศไทยพาดผ่านหลาย MODIS tile แต่ GEE ต่อภาพให้อัตโนมัติ');

var modisCol = ee.ImageCollection('MODIS/061/MOD13Q1');

print('ชื่อแบนด์จริง:', modisCol.first().bandNames());
print('  NDVI, EVI                 ดัชนีพืชพรรณ scale 0.0001');
print('  sur_refl_b01/b02/b03/b07  Red, NIR, Blue, MIR scale 0.0001');
print('  SummaryQA                 0=Good 1=Marginal 2=Snow 3=Cloudy');

var modisFiltered = modisCol
    .filterDate('2024-01-01', '2025-04-01')
    .filterBounds(roi);

print('จำนวนภาพหลังกรอง:', modisFiltered.size());


// ======== 2. Scale Factor ========

function applyMODISScale(image) {
  var scaled = image
      .select(['NDVI', 'EVI', 'sur_refl_b01', 'sur_refl_b02',
               'sur_refl_b03', 'sur_refl_b07'])
      .multiply(0.0001);
  return image.addBands(scaled, null, true);
}

var modisScaled = modisFiltered.map(applyMODISScale);

var checkPoint = ee.Geometry.Point(101.93, 14.44);   // สะแกราช นครราชสีมา

print('\n=== A2. Scale Factor ===');
print('MODIS เก็บค่าเป็น integer ถ้าไม่คูณ 0.0001 ค่าจะผิดโดยสิ้นเชิง');
print('ก่อนคูณ (DN):', modisFiltered.first().select('NDVI')
    .reduceRegion({reducer: ee.Reducer.first(), geometry: checkPoint, scale: MODIS_SCALE}));
print('หลังคูณ (NDVI จริง):', modisScaled.first().select('NDVI')
    .reduceRegion({reducer: ee.Reducer.first(), geometry: checkPoint, scale: MODIS_SCALE}));


// ======== 3. Composite ========

var visNDVI = {
  min: 0,
  max: 1,
  palette: ['#0571b0', '#f7f7f7', '#a6611a', '#dfc27d', '#a6d96a', '#1a9641', '#00441b']
};

var ndviYear = modisScaled.filterDate('2024-01-01', '2025-01-01').select('NDVI').median();
var eviYear = modisScaled.filterDate('2024-01-01', '2025-01-01').select('EVI').median();
var ndviQ1_2025 = modisScaled.filterDate('2025-01-01', '2025-04-01').select('NDVI').median();

Map.addLayer(ndviYear.clip(roi), visNDVI, 'A3 MODIS NDVI 2024');
Map.addLayer(eviYear.clip(roi), visNDVI, 'A3 MODIS EVI 2024', false);
Map.addLayer(ndviQ1_2025.clip(roi), visNDVI, 'A3 MODIS NDVI Q1 2025', false);

print('\n=== A3. Composite ===');
print('เลือก median เพราะทนต่อค่าผิดปกติจากเมฆได้ดีกว่า mean');
print('บนแผนที่ทั้งประเทศจะเห็นความต่างชัด ป่าตะวันตกและภาคใต้ค่าสูง');
print('ที่ราบลุ่มเจ้าพระยาและอีสานตอนกลางค่าต่ำกว่าเพราะเป็นพื้นที่เกษตร');
print('NDVI อิ่มตัวในป่าหนาแน่น ส่วน EVI แยกความหนาแน่นได้ดีกว่าในเขตร้อน');


// ======== 4. สถิติเชิงพื้นที่ ========

/*
 * เมื่อ ROI เป็นทั้งประเทศ ค่าเฉลี่ยตัวเดียวสื่อความหมายน้อยลงมาก
 * เพราะรวมภาคใต้ที่ฝนชุกกับอีสานที่แล้งเข้าด้วยกัน
 * แนวทางที่ถูกต้องคือทำ zonal statistics รายจังหวัด
 *
 * เรื่องความเร็ว: การ reduce ทั้งประเทศที่ 250 m คือราว 8 ล้านพิกเซล
 * ในโหมด interactive มักหมดเวลา จึงสรุปสถิติที่ STAT_SCALE = 1000 m
 * ส่วนการทำแผนที่ยังใช้ 250 m ตามเดิม ถ้าต้องการสถิติที่ 250 m ให้ใช้ Export แทน
 */

var statReducer = ee.Reducer.mean()
    .combine({reducer2: ee.Reducer.minMax(), sharedInputs: true})
    .combine({reducer2: ee.Reducer.stdDev(), sharedInputs: true});

print('\n=== A4. สถิติเชิงพื้นที่ ===');
print('ทั้งประเทศ NDVI 2024:', ndviYear.reduceRegion({
  reducer: statReducer, geometry: roi, scale: STAT_SCALE,
  maxPixels: 1e10, tileScale: 4}));

// Zonal statistics รายจังหวัด
var ndviByProvince = ndviYear.reduceRegions({
  collection: provinces,
  reducer: ee.Reducer.mean(),
  scale: STAT_SCALE,
  tileScale: 4
}).select(['ADM1_NAME', 'mean'], ['province', 'ndvi'], false);

print('NDVI รายจังหวัด สูงสุด 10 อันดับ:',
    ndviByProvince.sort('ndvi', false).limit(10));
print('NDVI รายจังหวัด ต่ำสุด 10 อันดับ:',
    ndviByProvince.sort('ndvi').limit(10));

print(ui.Chart.feature.byFeature(ndviByProvince.sort('ndvi', false).limit(20),
    'province', ['ndvi'])
    .setChartType('ColumnChart')
    .setOptions({
      title: 'NDVI เฉลี่ยรายจังหวัด ปี 2024 (20 อันดับแรก)',
      hAxis: {title: 'จังหวัด', slantedText: true, slantedTextAngle: 60},
      vAxis: {title: 'NDVI'},
      colors: ['#2e7d32'],
      legend: {position: 'none'}
    }));

// พื้นที่พืชพรรณเบาบางทั้งประเทศ คิดเป็นตารางกิโลเมตร
var lowVeg = ndviYear.lt(0.3).selfMask();
Map.addLayer(lowVeg.clip(roi), {palette: ['#d73027']}, 'A4 NDVI < 0.3', false);

print('พื้นที่ NDVI < 0.3 (ตร.กม.):', lowVeg.multiply(ee.Image.pixelArea()).divide(1e6)
    .reduceRegion({reducer: ee.Reducer.sum(), geometry: roi,
                   scale: STAT_SCALE, maxPixels: 1e10, tileScale: 4}));


// ======== 5. อนุกรมเวลารายเดือน ========

/*
 * ใช้ seriesByRegion เทียบสี่จังหวัดตัวแทนสี่ภูมิภาค
 * จุดที่ต้องการให้ผู้เรียนเห็น: รูปแบบฤดูกาลของแต่ละภาคไม่เหมือนกัน
 * ถ้าใช้ค่าเฉลี่ยทั้งประเทศเส้นเดียว ความต่างนี้จะหายไปหมด
 */

var modisMonthlyCol = ee.ImageCollection(months_helper());

function months_helper() {
  return ee.List.sequence(1, 12).map(function(m) {
    m = ee.Number(m);
    var start = ee.Date.fromYMD(YEAR, m, 1);
    return modisScaled
        .filterDate(start, start.advance(1, 'month'))
        .select('NDVI').mean()
        .set('system:time_start', start.millis());
  });
}

print('\n=== A5. อนุกรมเวลารายเดือน ===');
print(ui.Chart.image.seriesByRegion({
  imageCollection: modisMonthlyCol,
  regions: sampleProv,
  reducer: ee.Reducer.mean(),
  band: 'NDVI',
  scale: STAT_SCALE,
  seriesProperty: 'ADM1_NAME'
}).setOptions({
  title: 'NDVI รายเดือน ปี 2024 เปรียบเทียบสี่ภูมิภาค',
  hAxis: {title: 'เดือน'},
  vAxis: {title: 'NDVI'},
  lineWidth: 3, pointSize: 5
}));
print('เชียงใหม่และกาญจนบุรีจะเห็นการฟื้นตัวหลังฤดูแล้งชัดกว่า');
print('สงขลาค่อนข้างคงที่ตลอดปีเพราะฝนกระจายตัวดีกว่า');


// ======== 6. คุณภาพข้อมูล ========

function maskQuality(image) {
  return image.updateMask(image.select('SummaryQA').lte(1));
}

var ndviYearMasked = modisFiltered
    .map(maskQuality)
    .map(applyMODISScale)
    .filterDate('2024-01-01', '2025-01-01')
    .select('NDVI').median();

Map.addLayer(ndviYearMasked.clip(roi), visNDVI, 'A6 NDVI Quality Filtered', false);

print('\n=== A6. คุณภาพข้อมูล ===');
print('ความไม่แน่นอนของ MODIS มาจากเมฆ มุมมอง และบรรยากาศ');
print('ข้อดีคือมีแบนด์คุณภาพมาให้ในตัว จัดการได้ตรงไปตรงมา');
print('ก่อนกรอง:', ndviYear.reduceRegion({reducer: ee.Reducer.mean(),
    geometry: roi, scale: STAT_SCALE, maxPixels: 1e10, tileScale: 4}));
print('หลังกรอง SummaryQA <= 1:', ndviYearMasked.reduceRegion({reducer: ee.Reducer.mean(),
    geometry: roi, scale: STAT_SCALE, maxPixels: 1e10, tileScale: 4}));
print('ภาคใต้จะได้ประโยชน์จากการกรองมากที่สุดเพราะเมฆหนาเกือบทั้งปี');


// ======== 7. Anomaly ========

/*
 * หลักการสำคัญสองข้อ
 *   1. baseline ต้องมาจากช่วงปีคนละชุดกับปีที่วิเคราะห์
 *   2. ต้องเทียบฤดูกาลเดียวกัน ไม่เช่นนั้นจะได้สัญญาณฤดูกาลไม่ใช่ anomaly
 */

var baselineQ1 = modisCol
    .filterBounds(roi)
    .filterDate('2019-01-01', '2024-01-01')
    .filter(ee.Filter.calendarRange(1, 3, 'month'))
    .map(applyMODISScale)
    .select('NDVI').mean();

var ndviAnomaly = ndviQ1_2025.subtract(baselineQ1);

Map.addLayer(ndviAnomaly.clip(roi),
    {min: -0.2, max: 0.2, palette: ['#b2182b', '#f7f7f7', '#1a9641']},
    'A7 NDVI Anomaly Q1 2025', false);

var anomalyByProvince = ndviAnomaly.reduceRegions({
  collection: provinces,
  reducer: ee.Reducer.mean(),
  scale: STAT_SCALE,
  tileScale: 4
}).select(['ADM1_NAME', 'mean'], ['province', 'anomaly'], false);

print('\n=== A7. Anomaly ===');
print('ทั้งประเทศ Q1 2025 เทียบ baseline Q1 ปี 2019-2023:', ndviAnomaly.reduceRegion({
  reducer: ee.Reducer.mean(), geometry: roi, scale: STAT_SCALE,
  maxPixels: 1e10, tileScale: 4}));
print('จังหวัดที่ค่าผิดปกติเป็นลบมากที่สุด:', anomalyByProvince.sort('anomaly').limit(10));
print('ค่าลบหมายถึงพืชพรรณเขียวน้อยกว่าปกติ ควรตรวจสอบร่วมกับฝนสะสมและไฟ');


/*
 * =========================================
 * ส่วน B: ERA5-Land Reanalysis
 * ข้อมูลจากแบบจำลองที่กลืนการตรวจวัดเข้าไป
 * =========================================
 */

// ======== 8. ภาพรวมและการโหลด ========

print('\n=== B8. ERA5-Land Overview ===');
print('Reanalysis ของ ECMWF ภายใต้ Copernicus Climate Change Service');
print('แบบจำลองบรรยากาศ + Data Assimilation จากสถานี ดาวเทียม เรือ วิทยุหยั่งอากาศ');
print('0.1 องศา ราว 11 กม. รายชั่วโมง ตั้งแต่ปี 1950 เฉพาะพื้นดิน latency ราว 5 วัน');
print('ทั้งประเทศไทยมีเพียงราว 5,000 กริดเซลล์ จึงประมวลผลเร็วกว่า MODIS มาก');

var era5Hourly = ee.ImageCollection('ECMWF/ERA5_LAND/HOURLY');
var era5Daily = ee.ImageCollection('ECMWF/ERA5_LAND/DAILY_AGGR');
var era5Monthly = ee.ImageCollection('ECMWF/ERA5_LAND/MONTHLY_AGGR');

print('HOURLY       เหมาะกับรอบวันและการเทียบกับหอวัดฟลักซ์');
print('DAILY_AGGR   เหมาะกับดัชนีความแห้งแล้งและเหตุการณ์ฝนตกหนัก');
print('MONTHLY_AGGR เหมาะกับ climatology และการวิเคราะห์แนวโน้ม');

var era5First = era5Monthly.filterDate('2024-01-01', '2024-02-01').first();
print('ชื่อแบนด์ MONTHLY_AGGR:', era5First.bandNames());


// ======== 9. Unit Conversion ========

function convertERA5(image) {
  var tempC = image.select('temperature_2m').subtract(273.15).rename('temp_c');
  var precipMm = image.select('total_precipitation_sum').multiply(1000).rename('precip_mm');
  var soilPct = image.select('volumetric_soil_water_layer_1').multiply(100).rename('soil_pct');
  // PET ใน ERA5 เป็นค่าลบเพราะนิยามฟลักซ์ลงสู่ผิวเป็นบวก จึงคูณ -1000
  var petMm = image.select('potential_evaporation_sum').multiply(-1000).rename('pet_mm');
  return image.addBands([tempC, precipMm, soilPct, petMm])
      .copyProperties(image, ['system:time_start']);
}

var era5Converted = era5Monthly
    .filterDate('2024-01-01', '2025-01-01')
    .filterBounds(roi)
    .map(convertERA5);

print('\n=== B9. Unit Conversion ===');
print('MODIS ถ้าไม่คูณ scale factor ค่าจะผิด');
print('ERA5 ค่าเป็นหน่วย SI ถูกต้องอยู่แล้ว แปลงหน่วยเพื่อความสะดวกในการสื่อสารเท่านั้น');
print('จำนวนภาพรายเดือน ปี 2024:', era5Converted.size());


// ======== 10. Climatology Composite ========

var tempMean = era5Converted.select('temp_c').mean();
var precipTotal = era5Converted.select('precip_mm').sum();
var soilMean = era5Converted.select('soil_pct').mean();

Map.addLayer(tempMean.clip(roi),
    {min: 22, max: 30,
     palette: ['#2166ac', '#67a9cf', '#d1e5f0', '#fddbc7', '#ef8a62', '#b2182b']},
    'B10 ERA5 Temp Mean 2024', false);
Map.addLayer(precipTotal.clip(roi),
    {min: 800, max: 3000,
     palette: ['#f7fbff', '#c6dbef', '#6baed6', '#2171b5', '#08306b']},
    'B10 ERA5 Rainfall 2024', false);
Map.addLayer(soilMean.clip(roi),
    {min: 20, max: 45,
     palette: ['#8c510a', '#dfc27d', '#f6e8c3', '#80cdc1', '#01665e']},
    'B10 ERA5 Soil Moisture 2024', false);

print('\n=== B10. Climatology Composite ===');
print('อุณหภูมิใช้ mean ฝนใช้ sum เพราะเป็นปริมาณสะสม ไม่ใช่สถานะขณะหนึ่ง');
print('การเลือก reducer ต้องดูว่าตัวแปรเป็น state หรือ flux');
print('ในระดับประเทศจะเห็นเกรเดียนต์ฝนชัด ชายฝั่งอันดามันและตะวันออกสูงสุด');
print('เขตเงาฝนอีสานตอนกลางและภาคเหนือตอนล่างต่ำสุด');


// ======== 11. สถิติเชิงพื้นที่ ========

print('\n=== B11. สถิติเชิงพื้นที่ ===');
print('ค่าเฉลี่ยทั้งประเทศ:', tempMean.addBands(precipTotal).addBands(soilMean)
    .reduceRegion({reducer: ee.Reducer.mean(), geometry: roi,
                   scale: ERA5_SCALE, maxPixels: 1e9}));

var climByProvince = precipTotal.addBands(tempMean).reduceRegions({
  collection: provinces,
  reducer: ee.Reducer.mean(),
  scale: ERA5_SCALE
}).select(['ADM1_NAME', 'precip_mm', 'temp_c'], ['province', 'precip_mm', 'temp_c'], false);

print('จังหวัดฝนมากสุด:', climByProvince.sort('precip_mm', false).limit(10));
print('จังหวัดฝนน้อยสุด:', climByProvince.sort('precip_mm').limit(10));

// ค่าสุดขั้ว ต้องใช้ข้อมูลรายวัน เพราะรายเดือนกลบไปหมด
var tmaxHot = era5Daily
    .filterDate('2024-03-01', '2024-05-01').filterBounds(roi)
    .select('temperature_2m_max').max().subtract(273.15);

var wetDays = era5Daily
    .filterDate('2024-01-01', '2025-01-01').filterBounds(roi)
    .select('total_precipitation_sum')
    .map(function(img) { return img.multiply(1000).gt(10).rename('wet_day'); })
    .sum();

Map.addLayer(tmaxHot.clip(roi),
    {min: 32, max: 44, palette: ['#ffffb2', '#fd8d3c', '#bd0026']},
    'B11 Tmax Mar-Apr 2024', false);
Map.addLayer(wetDays.clip(roi),
    {min: 0, max: 100, palette: ['#f7f7f7', '#4393c3', '#053061']},
    'B11 Wet Days > 10mm', false);


// ======== 12. อนุกรมเวลารายเดือน ========

print('\n=== B12. อนุกรมเวลารายเดือน ===');
print(ui.Chart.image.seriesByRegion({
  imageCollection: era5Converted,
  regions: sampleProv,
  reducer: ee.Reducer.mean(),
  band: 'precip_mm',
  scale: ERA5_SCALE,
  seriesProperty: 'ADM1_NAME'
}).setOptions({
  title: 'ฝนรายเดือน ปี 2024 เปรียบเทียบสี่ภูมิภาค',
  hAxis: {title: 'เดือน'},
  vAxis: {title: 'ฝน (mm/เดือน)'},
  lineWidth: 3, pointSize: 5
}));
print('สงขลาจะเห็นฝนสูงสุดปลายปีตามมรสุมตะวันออกเฉียงเหนือ');
print('อีกสามจังหวัดสูงสุดกลางปีตามมรสุมตะวันตกเฉียงใต้');
print('นี่คือเหตุผลว่าทำไมการเฉลี่ยทั้งประเทศเป็นเส้นเดียวจึงบิดเบือนภาพ');


// ======== 13. ความไม่แน่นอนของแบบจำลอง ========

/*
 * ERA5 ไม่มีแบนด์คุณภาพเหมือน MODIS เพราะไม่ใช่การตรวจวัด
 * การประเมินความไม่แน่นอนจึงต้องเทียบกับข้อมูลอิสระ
 * ที่นี่เทียบ skin_temperature ของ ERA5 กับ LST ของ MODIS
 *
 * ข้อควรระวังที่สำคัญที่สุด: ต้องจับคู่เวลาให้ตรงกัน
 * Terra ผ่านช่วงสายราว 10:30 น. เวลาท้องถิ่น ตรงกับ 03:30 UTC
 * ถ้าเอา LST กลางวันไปเทียบค่าเฉลี่ยรายเดือนของ ERA5 จะได้ผลผิดทันที
 */

var era5Morning = era5Hourly
    .filterDate('2024-01-01', '2025-01-01')
    .filterBounds(roi)
    .filter(ee.Filter.calendarRange(3, 3, 'hour'))    // 03 UTC = 10:00 น. เวลาไทย
    .select('skin_temperature')
    .mean().subtract(273.15).rename('era5_skin_c');

var modisLST = ee.ImageCollection('MODIS/061/MOD11A2')
    .filterDate('2024-01-01', '2025-01-01')
    .filterBounds(roi)
    .select('LST_Day_1km')
    .mean().multiply(0.02).subtract(273.15).rename('modis_lst_c');

var lstDiff = era5Morning.subtract(modisLST).rename('diff_c');

Map.addLayer(lstDiff.clip(roi),
    {min: -10, max: 10, palette: ['#2166ac', '#f7f7f7', '#b2182b']},
    'B13 ERA5 skin minus MODIS LST', false);

print('\n=== B13. ความไม่แน่นอนของแบบจำลอง ===');
print('ผลต่างทั้งประเทศ:', lstDiff.reduceRegion({
  reducer: statReducer, geometry: roi, scale: ERA5_SCALE, maxPixels: 1e9}));
print('ผลต่างมาจากหลายสาเหตุพร้อมกัน:');
print('  - ความละเอียดต่างกัน 11 กม. เทียบ 1 กม. เห็นชัดที่สุดในเขตเมือง');
print('  - MODIS ถ่ายได้เฉพาะวันฟ้าใส ERA5 มีทุกวันรวมวันมีเมฆ');
print('  - แบบจำลองพื้นผิว ERA5 ไม่ได้จำแนกเมืองละเอียดเท่าความจริง');
print('ในระดับประเทศจะเห็นว่าผลต่างไม่สม่ำเสมอ ขึ้นกับภูมิประเทศและการใช้ที่ดิน');


// ======== 14. Anomaly ========

/*
 * ข้อได้เปรียบของ reanalysis คือมี baseline ยาวพอทำ climate normal จริง
 * ที่นี่ใช้ WMO normal ช่วงปี 1991-2020 ซึ่ง MODIS ทำไม่ได้เพราะเริ่มปี 2000
 */

var tempAnomalyMonthly = ee.FeatureCollection(ee.List.sequence(1, 12).map(function(m) {
  m = ee.Number(m);
  var start = ee.Date.fromYMD(YEAR, m, 1);

  var normal = era5Monthly
      .filterDate('1991-01-01', '2021-01-01')
      .filter(ee.Filter.calendarRange(m, m, 'month'))
      .select('temperature_2m').mean();

  var current = era5Monthly
      .filterDate(start, start.advance(1, 'month'))
      .select('temperature_2m').mean();

  var anom = current.subtract(normal)
      .reduceRegion({reducer: ee.Reducer.mean(), geometry: roi,
                     scale: ERA5_SCALE, maxPixels: 1e9}).get('temperature_2m');

  return ee.Feature(null, {month: m, temp_anomaly: anom});
}));

print('\n=== B14. Anomaly ===');
print(ui.Chart.feature.byFeature(tempAnomalyMonthly, 'month', ['temp_anomaly'])
    .setChartType('ColumnChart')
    .setOptions({
      title: 'ค่าผิดปกติอุณหภูมิทั้งประเทศ ปี 2024 เทียบ normal 1991-2020',
      hAxis: {title: 'เดือน', format: '0'},
      vAxis: {title: 'ค่าผิดปกติ (C)'},
      colors: ['#d73027'], legend: {position: 'none'}
    }));
print('ปี 2024 ต้นปีอยู่ในช่วงเอลนีโญ คาดว่าค่าผิดปกติช่วงต้นปีจะเป็นบวกชัด');


/*
 * =========================================
 * ส่วน C: บูรณาการสองแหล่งข้อมูล
 * =========================================
 */

// ======== 15. ตารางร่วมรายจังหวัด ========

/*
 * เมื่อ ROI เป็นทั้งประเทศ หน่วยวิเคราะห์ที่เหมาะสมคือจังหวัด ไม่ใช่ค่าเฉลี่ยรวม
 * ตารางนี้ใช้ต่อยอดได้ทั้งการทำ scatter plot และการ export ไปวิเคราะห์ต่อ
 */

var joinProvince = ndviByProvince
    .map(function(f) {
      var name = f.get('province');
      var clim = ee.Feature(climByProvince.filter(ee.Filter.eq('province', name)).first());
      return f.set({
        precip_mm: clim.get('precip_mm'),
        temp_c: clim.get('temp_c')
      });
    });

print('\n=== C15. ตารางร่วมรายจังหวัด ===', joinProvince.limit(20));

print(ui.Chart.feature.byFeature(joinProvince, 'precip_mm', ['ndvi'])
    .setChartType('ScatterChart')
    .setOptions({
      title: 'ความสัมพันธ์ฝนรายปีกับ NDVI รายจังหวัด ปี 2024',
      hAxis: {title: 'ฝนรวมทั้งปี (mm)'},
      vAxis: {title: 'NDVI เฉลี่ย'},
      pointSize: 6, colors: ['#1565c0'],
      trendlines: {0: {showR2: true, visibleInLegend: true}}
    }));


// ======== 16. Correlation เชิงพื้นที่ ========

print('\n=== C16. Climate-Vegetation Coupling ===');
print('ฝนรายปีกับ NDVI ข้ามจังหวัด n = 77:', joinProvince.reduceColumns({
  reducer: ee.Reducer.pearsonsCorrelation(), selectors: ['precip_mm', 'ndvi']}));
print('อุณหภูมิกับ NDVI ข้ามจังหวัด:', joinProvince.reduceColumns({
  reducer: ee.Reducer.pearsonsCorrelation(), selectors: ['temp_c', 'ndvi']}));
print('');
print('ข้อควรระวังในการตีความ:');
print('  นี่คือความสัมพันธ์เชิงพื้นที่ ไม่ใช่เชิงเวลา ตอบคนละคำถามกัน');
print('  ความสัมพันธ์ระดับจังหวัดอาจไม่เป็นจริงในระดับแปลง ซึ่งคือ ecological fallacy');
print('  จังหวัดที่ฝนมากมักเป็นภูเขาและมีป่ามากอยู่แล้ว จึงมีตัวแปรแฝงร่วมด้วย');


// ======== 17. Water Balance ========

var waterBalance = era5Converted.map(function(img) {
  return img.select('precip_mm').subtract(img.select('pet_mm'))
      .rename('water_balance').copyProperties(img, ['system:time_start']);
});

Map.addLayer(waterBalance.sum().clip(roi),
    {min: -800, max: 1500,
     palette: ['#a50026', '#fee090', '#ffffff', '#abd9e9', '#313695']},
    'C17 Water Balance P-PET 2024', false);

print('\n=== C17. Water Balance ===');
print(ui.Chart.image.seriesByRegion({
  imageCollection: waterBalance,
  regions: sampleProv,
  reducer: ee.Reducer.mean(),
  band: 'water_balance',
  scale: ERA5_SCALE,
  seriesProperty: 'ADM1_NAME'
}).setOptions({
  title: 'สมดุลน้ำรายเดือน P - PET ปี 2024',
  hAxis: {title: 'เดือน'}, vAxis: {title: 'mm'},
  lineWidth: 3, pointSize: 5
}));
print('ค่าติดลบหมายถึงขาดน้ำ แนวคิดพื้นฐานเดียวกับดัชนี SPEI');
print('แผนที่ทั้งประเทศจะเห็นพื้นที่ขาดดุลน้ำต่อเนื่องในอีสานตอนกลางชัดเจน');


// ======== 18. ความละเอียดที่ต่างกัน ========

print('\n=== C18. Resolution Mismatch ===');
print('MODIS 250 m เทียบ ERA5 ราว 11,132 m ต่างกัน 45 เท่าในแต่ละด้าน');
print('ทางเลือก:');
print('  1. Aggregate ขึ้น    เฉลี่ย NDVI ให้เท่ากริด ERA5 ปลอดภัยที่สุด');
print('  2. Resample ลง       ใช้ได้เฉพาะตัวแปรที่แปรผันช้าเชิงพื้นที่ เช่น อุณหภูมิ');
print('  3. Zonal statistics  เฉลี่ยตามขอบเขตจังหวัดหรือลุ่มน้ำ ซึ่งใช้ในบทนี้');
print('การ resample ฝนลงเป็น 250 m ไม่ได้เพิ่มสารสนเทศ เป็นเพียงการ interpolate');

var ndviAggregated = ndviYear
    .setDefaultProjection(modisCol.first().select('NDVI').projection())
    .reduceResolution({reducer: ee.Reducer.mean(), maxPixels: 4096})
    .reproject({crs: era5First.select('temperature_2m').projection()});

Map.addLayer(ndviAggregated.clip(roi), visNDVI, 'C18 NDVI on ERA5 grid', false);


// ======== 19. Export ========

/*
 * งานระดับประเทศที่ 250 m ควรทำผ่าน Export เสมอ
 * โหมด interactive มีเพดานเวลาราว 5 นาที ส่วน Export ไม่มีข้อจำกัดนี้
 */

/*
Export.table.toDrive({
  collection: joinProvince,
  description: 'Thailand_NDVI_Climate_byProvince_2024',
  fileFormat: 'CSV',
  selectors: ['province', 'ndvi', 'precip_mm', 'temp_c']
});

Export.image.toDrive({
  image: ndviYear.clip(roi),
  description: 'Thailand_MODIS_NDVI_2024_250m',
  scale: 250,
  region: roi,
  crs: 'EPSG:32647',            // UTM zone 47N เหมาะกับประเทศไทย
  maxPixels: 1e10
});
*/


// ======== 20. สรุป ========

print('\n=== สรุปบทที่ 4 ===');
print('หัวข้อ            MODIS                    ERA5-Land');
print('การเตรียมข้อมูล    คูณ scale factor          แปลงหน่วยเพื่อสื่อสาร');
print('                   ไม่คูณแล้วค่าผิด           ไม่แปลงก็ยังถูก');
print('ช่องว่างข้อมูล     มี จากเมฆ                  ไม่มี แบบจำลองเติมเต็ม');
print('คุณภาพ            มีแบนด์ QA ให้ใช้          ต้องเทียบข้อมูลอิสระเอง');
print('Baseline          ตั้งแต่ปี 2000             ตั้งแต่ปี 1950 ทำ normal ได้');
print('ความละเอียด       250 m                     11 กม.');
print('');
print('บทเรียนเรื่องขอบเขตวิเคราะห์:');
print('  ขอบเขตการปกครองทำให้ผลลัพธ์เชื่อมกับสถิติราชการและการตัดสินใจได้');
print('  ค่าเฉลี่ยทั้งประเทศตัวเดียวมักบิดเบือนภาพ ควรทำ zonal statistics เสมอ');
print('  หน่วยวิเคราะห์ที่เลือกจะกำหนดคำถามที่ตอบได้ ไม่ใช่แค่เรื่องความสวยงาม');
print('\nลำดับถัดไป: Ch04_05 - Sentinel-2 SR Harmonized');
