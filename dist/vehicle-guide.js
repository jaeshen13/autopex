// Each entry is a lookup range, not a blanket approval for every trim.
// [model, first model year, last model year, engine choices, guidance, optional source]
const groups = [
  ['BMW', 'https://baonline.bmw.com/?brand=bmw&locale=en-gb', [
    ['1 Series',2016,2019,['118i 1.5 turbo'],'bmw'],
    ['2 Series',2021,2024,['218i Gran Coupé 1.5 turbo'],'bmw'],
    ['3 Series',2013,2018,['320i 2.0 turbo','328i 2.0 turbo'],'bmw'],
    ['3 Series',2013,2015,['320d 2.0 diesel'],'bmwD'],
    ['3 Series',2016,2018,['330e 2.0 plug-in hybrid'],'bmw'],
    ['3 Series',2020,2025,['320i 2.0 turbo','330i 2.0 turbo','330e 2.0 plug-in hybrid'],'bmw'],
    ['5 Series',2012,2016,['520i 2.0 turbo','528i 2.0 turbo'],'bmw'],
    ['5 Series',2012,2016,['520d 2.0 diesel'],'bmwD'],
    ['5 Series',2018,2023,['520i 2.0 turbo','530i 2.0 turbo','530e 2.0 plug-in hybrid'],'bmw'],
    ['5 Series',2024,2025,['520i 2.0 mild hybrid'],'bmw'],
    ['7 Series',2017,2019,['740Le 2.0 plug-in hybrid'],'bmw'],
    ['X1',2017,2022,['sDrive20i 2.0 turbo'],'bmw'],
    ['X1',2020,2022,['sDrive18i 1.5 turbo'],'bmw'],
    ['X1',2023,2025,['sDrive20i 2.0 turbo'],'bmw'],
    ['X3',2018,2024,['xDrive30i 2.0 turbo'],'bmw'],
    ['X3',2020,2024,['sDrive20i 2.0 turbo'],'bmw'],
    ['X4',2019,2024,['xDrive30i 2.0 turbo'],'bmw'],
    ['X5',2016,2018,['xDrive40e 2.0 plug-in hybrid'],'bmw'],
    ['X5',2020,2023,['xDrive45e 3.0 plug-in hybrid'],'bmw']
  ]],
  ['Mercedes-Benz','https://www.mercedes-benz.com.my/passengercars/services/manuals.html',[
    ['A-Class',2014,2017,['A 200 1.6 M270','A 250 2.0 M270'],'mbOld'],
    ['A-Class',2019,2022,['A 200 1.33 M282.9','A 250 2.0 M260'],'mbNew'],
    ['B-Class',2013,2018,['B 200 1.6 M270'],'mbOld'],
    ['C-Class',2015,2018,['C 200 2.0 M274','C 250 2.0 M274'],'mbOld'],
    ['C-Class',2017,2018,['C 350 e 2.0 M274 PHEV'],'mbHybrid'],
    ['C-Class',2019,2020,['C 200 1.5 M264'],'mbNew'],
    ['C-Class',2019,2021,['C 300 2.0 M264'],'mbNew'],
    ['C-Class',2022,2025,['C 200 1.5 M254','C 300 2.0 M254'],'mb254'],
    ['CLA',2014,2018,['CLA 200 1.6 M270','CLA 250 2.0 M270'],'mbOld'],
    ['E-Class',2016,2019,['E 200 2.0 M274','E 250 2.0 M274'],'mbOld'],
    ['E-Class',2021,2023,['E 200 2.0 M264','E 300 2.0 M264'],'mbNew'],
    ['GLA',2015,2019,['GLA 200 1.6 M270','GLA 250 2.0 M270'],'mbOld'],
    ['GLA',2021,2023,['GLA 200 1.33 M282.9','GLA 250 2.0 M260'],'mbNew'],
    ['GLB',2021,2023,['GLB 200 1.33 M282.9','GLB 250 2.0 M260'],'mbNew'],
    ['GLC',2016,2019,['GLC 250 2.0 M274'],'mbOld'],
    ['GLC',2020,2022,['GLC 200 2.0 M264','GLC 300 2.0 M264'],'mbNew'],
    ['GLC',2023,2025,['GLC 300 2.0 M254'],'mb254']
  ]],
  ['Audi','https://ownersmanual.audi.com/home/en_GB',[
    ['A3',2015,2017,['1.4 TFSI','1.8 TFSI quattro'],'vag'],
    ['A3',2023,2025,['2.0 TFSI'],'vag'],
    ['A4',2016,2019,['2.0 TFSI'],'vag'],
    ['A4',2020,2023,['2.0 TFSI quattro'],'vag'],
    ['A5 Sportback',2018,2024,['2.0 TFSI quattro'],'vag'],
    ['A6',2019,2023,['3.0 TFSI quattro'],'vag'],
    ['Q2',2019,2023,['1.4 TFSI'],'vag'],
    ['Q3',2019,2024,['1.4 TFSI'],'vag'],
    ['Q3 Sportback',2021,2024,['2.0 TFSI quattro'],'vag'],
    ['Q5',2018,2024,['2.0 TFSI quattro'],'vag'],
    ['Q7',2016,2019,['3.0 TFSI quattro'],'vag'],
    ['Q8',2020,2024,['3.0 TFSI quattro'],'vag'],
    ['TT',2015,2018,['2.0 TFSI'],'vag']
  ]],
  ['Volkswagen','https://www.volkswagen.com.my/volkswagen-service/parts-and-accessories/engine-oil-and-fluids/engine-oil',[
    ['Arteon',2021,2024,['2.0 TSI 4Motion'],'vag'],
    ['Beetle',2013,2018,['1.2 TSI'],'vag'],
    ['Golf',2013,2020,['Mk7 / 7.5 1.4 TSI','Mk7 / 7.5 GTI 2.0 TSI'],'vag'],
    ['Golf',2022,2025,['Mk8 GTI 2.0 TSI','Mk8 R 2.0 TSI'],'vag'],
    ['Golf',2022,2023,['Mk8 R-Line 1.4 TSI'],'vag'],
    ['Jetta',2014,2018,['1.4 TSI'],'vag'],
    ['Passat',2012,2015,['B7 1.8 TSI'],'vag'],
    ['Passat',2017,2019,['B8 1.8 TSI','B8 2.0 TSI'],'vag'],
    ['Passat',2020,2022,['B8 2.0 TSI'],'vag'],
    ['Polo',2014,2020,['1.6 MPI'],'vag'],
    ['Tiguan',2017,2020,['1.4 TSI'],'vag'],
    ['Tiguan Allspace',2020,2024,['1.4 TSI','2.0 TSI 4Motion'],'vag'],
    ['Vento',2016,2020,['1.6 MPI','1.2 TSI'],'vag']
  ]],
  ['Nissan','https://nissan.com.my/owners-manuals/',[
    ['Almera',2013,2019,['1.5 HR15DE'],'petrolCheck'],
    ['Almera',2021,2026,['1.0 turbo N18'],'nissan20','https://nissan.com.my/wp-content/uploads/2026/09/NISSAN-ALMERA-OWNERS-MANUAL-OM_R1.pdf#page=228'],
    ['Grand Livina',2008,2017,['1.6 HR16DE','1.8 MR18DE'],'petrolCheck'],
    ['Kicks',2025,2026,['1.2 e-POWER'],'nissan20','https://nissan.com.my/wp-content/uploads/2024/11/Kicks-HP15-A_OM24E0HP15G0_TC_OM_P15.pdf#page=299'],
    ['Navara',2016,2026,['2.5 YD25DDTi diesel'],'navara','https://nissan.com.my/wp-content/uploads/2026/08/New-Navara-26.5MY_OM.pdf#page=349'],
    ['Serena',2014,2017,['2.0 S-Hybrid C26'],'petrolCheck'],
    ['Serena',2018,2025,['2.0 S-Hybrid C27'],'petrolCheck'],
    ['Serena',2026,2026,['1.4 e-POWER C28'],'petrolCheck'],
    ['Sylphy',2009,2013,['2.0 MR20DE'],'petrolCheck'],
    ['Sylphy',2014,2018,['1.8 MRA8DE'],'petrolCheck'],
    ['Teana',2011,2013,['2.0 MR20DE','2.5 V6'],'petrolCheck'],
    ['Teana',2015,2018,['2.0 petrol','2.5 petrol'],'petrolCheck'],
    ['X-Trail',2015,2023,['2.0 T32 petrol','2.5 T32 petrol'],'petrolCheck'],
    ['X-Trail',2019,2022,['2.0 T32 hybrid'],'petrolCheck'],
    ['X-Trail',2026,2026,['1.5 e-POWER T33'],'petrolCheck']
  ]],
  ['Perodua','https://eownersmanual.perodua.com.my/',[
    ['Myvi',2023,2026,['1.3 1NR-VE','1.5 2NR-VE'],'petrolCheck'],
    ['Alza',2023,2026,['1.5 2NR-VE'],'petrolCheck'],
    ['Axia',2023,2026,['1.0 1KR-VE D-CVT'],'petrolCheck'],
    ['Axia',2023,2025,['1.0 E manual 1KR-DE2'],'axia','https://eownersmanual.perodua.com.my/engine/uploads/28856e3545a28643d1b10a0dae64ec989.pdf#page=181'],
    ['Ativa',2021,2026,['1.0 1KR-VET turbo'],'petrolCheck'],
    ['Bezza',2023,2026,['1.0 1KR-VE','1.3 1NR-VE'],'petrolCheck'],
    ['Aruz',2023,2025,['1.5 2NR-VE'],'petrolCheck'],
    ['Viva',2008,2013,['850 cc ED-VE','1.0 EJ-VE'],'petrolCheck']
  ]],
  ['Proton','https://www.proton.com/after-sales/owners-manual/',[
    ['S70',2024,2025,['1.5 turbo'],'gf','https://cms-assets.proton.com/proton-cms-blob/media/qbdgxwsz/s70_owners_manual_dec2023_compressed.pdf#page=174'],
    ['X90',2024,2025,['1.5 TGDi mild hybrid'],'gf','https://cms-assets.proton.com/proton-cms-blob/media/lxkjkdpx/x90_owners_manual_sept2024_compressed.pdf#page=197'],
    ['X90',2026,2026,['1.5 i-GT turbo'],'gf','https://cms-assets.proton.com/proton-cms-blob/media/i4eiktlb/2026-x90-owners-manual.pdf#page=163'],
    ['X70',2019,2021,['1.8 TGDi'],'petrolCheck'],
    ['X70',2022,2024,['1.5 TGDi'],'petrolCheck'],
    ['Saga',2017,2022,['1.3 VVT'],'petrolCheck'],
    ['Iriz',2015,2021,['1.3 VVT','1.6 VVT'],'petrolCheck'],
    ['Persona',2017,2021,['1.6 VVT'],'petrolCheck'],
    ['Exora',2012,2023,['1.6 CFE turbo'],'petrolCheck'],
    ['Prevé',2013,2018,['1.6 CFE turbo','1.6 IAFM+'],'petrolCheck'],
    ['Suprima S',2014,2018,['1.6 CFE turbo'],'petrolCheck'],
    ['e.MAS 5',2025,2026,['Battery electric'],'ev','https://emas.proton.com/'],
    ['e.MAS 7',2025,2026,['Battery electric'],'ev','https://emas.proton.com/']
  ]],
  ['Honda','https://www.honda.com.my/manuals',[
    ['Accord',2014,2019,['2.0 i-VTEC','2.4 i-VTEC'],'petrolCheck'],
    ['Accord',2020,2023,['1.5 VTEC turbo'],'petrolCheck'],
    ['City',2014,2020,['1.5 i-VTEC petrol'],'petrolCheck'],
    ['City',2021,2021,['1.5 i-VTEC petrol'],'city','https://www.honda.com.my/manuals/CITY%202021-2022.pdf#page=389'],
    ['City',2025,2026,['1.5 i-VTEC petrol'],'petrolCheck'],
    ['City',2021,2026,['1.5 e:HEV hybrid'],'petrolCheck'],
    ['City Hatchback',2022,2026,['1.5 i-VTEC petrol','1.5 e:HEV hybrid'],'petrolCheck'],
    ['Civic',2012,2015,['1.8 i-VTEC','2.0 i-VTEC'],'petrolCheck'],
    ['Civic',2016,2021,['1.8 i-VTEC','1.5 VTEC turbo'],'petrolCheck'],
    ['Civic',2022,2026,['1.5 VTEC turbo'],'petrolCheck'],
    ['Civic',2023,2026,['2.0 e:HEV hybrid'],'petrolCheck'],
    ['CR-V',2017,2022,['1.5 VTEC turbo','2.0 i-VTEC'],'crv','https://www.honda.com.my/asset/pdf/CR-V%202017-Current.pdf#page=662'],
    ['CR-V',2024,2026,['1.5 VTEC turbo','2.0 e:HEV hybrid'],'petrolCheck'],
    ['HR-V',2015,2021,['1.8 i-VTEC'],'petrolCheck'],
    ['HR-V',2022,2025,['1.5 i-VTEC petrol','1.5 VTEC turbo'],'petrolCheck'],
    ['Jazz',2015,2020,['1.5 i-VTEC'],'petrolCheck'],
    ['BR-V',2017,2022,['1.5 i-VTEC'],'petrolCheck'],
    ['WR-V',2023,2026,['1.5 i-VTEC'],'petrolCheck']
  ]],
  ['Toyota','https://www.toyota.com.my/en/servicing-and-support/owners-manuals.html',[
    ['Hilux',2017,2025,['2.4 2GD-FTV diesel','2.8 1GD-FTV diesel'],'dieselCheck'],
    ['Fortuner',2017,2025,['2.4 2GD-FTV diesel'],'dieselCheck'],
    ['Fortuner',2021,2025,['2.8 1GD-FTV diesel'],'dieselCheck'],
    ['Vios',2014,2018,['1.5 petrol'],'petrolCheck'],
    ['Vios',2023,2026,['1.5 petrol D-CVT'],'petrolCheck'],
    ['Yaris',2023,2025,['1.5 petrol CVT'],'petrolCheck'],
    ['Corolla Cross',2022,2025,['1.8 hybrid'],'petrolCheck'],
    ['Corolla Altis',2014,2018,['1.8 petrol','2.0 petrol'],'petrolCheck'],
    ['Corolla Altis',2020,2025,['1.8 petrol'],'petrolCheck'],
    ['Camry',2019,2024,['2.5 petrol'],'petrolCheck'],
    ['Camry',2025,2026,['2.5 hybrid'],'petrolCheck'],
    ['Alphard',2016,2022,['3.5 V6 petrol'],'petrolCheck'],
    ['Vellfire',2016,2025,['2.5 petrol'],'petrolCheck'],
    ['Harrier',2021,2025,['2.0 petrol'],'petrolCheck'],
    ['Innova',2017,2022,['2.0 petrol'],'petrolCheck'],
    ['Veloz',2023,2026,['1.5 petrol'],'petrolCheck'],
    ['Avanza',2012,2021,['1.5 petrol'],'petrolCheck']
  ]],
  ['Chery','https://www.chery.my/wp-content/uploads/2025/08/Chery_Service_Maintenance_Schedule_OMODA_5_2025.pdf#page=1',[
    ['Omoda 5',2024,2025,['1.5 turbo petrol'],'cherySP'],
    ['Tiggo 7 Pro',2024,2025,['1.6 turbo petrol'],'cherySP','https://www.chery.my/wp-content/uploads/2025/07/Chery-Service-Pricing-Guide_TIGGO-7-PRO_2025-2.pdf#page=1'],
    ['Tiggo 8 Pro',2024,2025,['2.0 turbo petrol'],'cheryC5','https://www.chery.my/wp-content/uploads/2025/08/Chery-Service-Maintenance-Schedule_TIGGO-8-PRO_2025.pdf#page=1'],
    ['Tiggo 7 PHEV',2025,2025,['1.5 plug-in hybrid'],'cheryC5','https://www.chery.my/wp-content/uploads/2025/10/Chery-Service-Maintenance-Schedule_TIGGO-7-PHEV_2025.pdf#page=1']
  ]],
  ['Mitsubishi','https://www.mitsubishi-motors.com.my/maintenance-schedule/',[
    ['Xpander',2021,2025,['1.5 MIVEC petrol'],'petrolCheck'],
    ['Triton',2017,2023,['2.4 4N15 diesel'],'dieselCheck'],
    ['Triton',2025,2026,['2.4 4N16 diesel'],'dieselCheck'],
    ['ASX',2014,2019,['2.0 petrol'],'petrolCheck'],
    ['Outlander',2017,2021,['2.0 petrol','2.4 petrol'],'petrolCheck']
  ]],
  ['Isuzu','https://pickuptruck.isuzu.net.my/wp-content/uploads/2023/02/Service-Maintenance-Package-RG-updated-10-01-23.pdf#page=2',[
    ['D-Max',2021,2025,['3.0 diesel'],'dieselCheck'],
    ['D-Max',2021,2025,['1.9 diesel'],'dieselCheck','https://pickuptruck.isuzu.net.my/wp-content/uploads/2023/04/Service-Maintenance-Package-D-Max-Standard-1.9L-4x4-MT.pdf#page=1']
  ]],
  ['Mazda','https://owners-manual.mazda.com/gen/en/cx-8/cx-8_8ja2eo20a.pdf#page=523',[
    ['CX-8',2020,2023,['2.2 Skyactiv-D diesel'],'cx8D'],
    ['CX-8',2020,2023,['2.5 Skyactiv-G (non-turbo)'],'cx8G'],
    ['CX-3',2019,2022,['2.0 Skyactiv-G'],'petrolCheck','https://owners-manual.mazda.com/gen/en/cx-3/cx-3_8gt4ee18f.pdf#page=567']
  ]],
  ['Ford','https://www.sdacford.com.my/clients/asset_DEA018E2-F866-475F-A215-AF7863EB8289/contentms/img/221227%20-%20ESP/230307-ESP-Leaflet.pdf#page=2',[
    ['Ranger',2016,2021,['2.2 TDCi diesel','3.2 TDCi diesel'],'ford'],
    ['Ranger',2019,2025,['2.0 Bi-Turbo diesel'],'ford'],
    ['Ranger',2023,2025,['2.0 single turbo diesel'],'ford'],
    ['Everest',2023,2025,['2.0 Bi-Turbo diesel'],'ford']
  ]],
  ['Kia','https://ownersmanual.kia.com/full_webhelp/KA4/2026/en_RG/topics/chapter9_9.html',[
    ['Carnival',2026,2026,['2.2 Smartstream diesel with DPF'],'kiaD'],
    ['Carnival',2026,2026,['2.2 Smartstream diesel without DPF'],'kiaNoD']
  ]]
];

export const ranges = groups.flatMap(([make, source, models]) =>
  models.map(([model,from,to,engines,rule,link = source]) => ({make,model,from,to,engines,rule,link}))
);

// These are comparisons to specifications printed in our Malaysian catalogue.
// A listed standard alone is not proof of formal OEM approval.
const apiSP = ['5W-30 · API SP', [2,21]];
const c3 = ['5W-30 · ACEA C3', [2,21]];
const c2 = ['5W-30 · ACEA C2', [21]];
const b4 = ['10W-40 · ACEA A3/B4', [1]];
const ll04 = ['5W-30 · BMW Longlife-04', [2,21]];
const mb51 = ['5W-30 · MB 229.51', [2]];
const mb52 = ['5W-30 · MB 229.52', [2]];
const noFit = label => [label, []];
const mbRules = 'https://operatingfluids.mercedes-benz.com/api/v1/categories/Motor%C3%B6l/sheets/223.2?lang=de#page=1';

export const profiles = {
  plan: ['Check your handbook for 5W-30', 'Perodua’s Fleksi Bijak plan includes 5W-30 API SM for eligible cars aged four years and over. A service plan does not establish fit. Compare only if your manual allows 5W-30 API SP without additional requirements.', [apiSP,noFit('0W-20')]],
  chart: ['10W-30 · API SL or higher', 'Proton specifies 10W-30 or equivalent. We don’t stock that grade. Only compare 10W-40 if Proton confirms it is equivalent for this engine and temperature range.', [noFit('10W-30'),['10W-40 · API SL confirmed by Proton',[1]]]],
  toyota: ['Check the oil grade and standard', 'Toyota Malaysia lists a 5W-40 service option. Confirm your exact engine allows the following combination without extra fuel economy or ILSAC requirements. Check the API rating on the can.', [['5W-40 · ACEA C3',[3,22]],noFit('0W-20')]],
  bmw: ['Check the BMW Longlife code', 'Use your VIN in BMW Driver’s Guide. Check the full Longlife code for petrol engines in Malaysia. Longlife-04 is not a substitute for Longlife-01 or a fuel economy specification.', [noFit('Longlife-01 / 01 FE'),noFit('Longlife-14 FE+ / 17 FE+'),ll04]],
  bmwD: ['Check the diesel Longlife code', 'Check the diesel engine and particulate filter requirements in BMW Driver’s Guide. Select Longlife-04 only if BMW allows it with 5W-30 for your vehicle.', [ll04,noFit('Longlife-12 FE')]],
  mbOld: ['Check MB 229.5 or 229.6', 'For these non-hybrid M270 and M274 engines, Mercedes lists 229.5 and 229.6 worldwide. The extra Western European options do not apply in Malaysia. Our range does not list either worldwide code.', [], mbRules],
  mbHybrid: ['MB 229.5', 'Mercedes lists MB 229.5 for the M274 plug-in hybrid. None of our listed oils carries this exact specification. MB 229.51 and 229.52 are different standards.', [], mbRules],
  mb254: ['Check MB 229.71 or 229.72', 'Mercedes lists these specifications for the non-plug-in M254. Neither is listed in our range. Follow your engine-specific handbook.', [], mbRules],
  mbNew: ['Check the full MB-Approval number', 'Match the engine suffix and viscosity in your handbook. The options below exclude M282.8 and M260 A. Use only a product with the required formal MB-Approval.', [noFit('MB 229.71 / 229.72'),mb51,mb52], mbRules],
  vag: ['Check the VW oil standard', 'Read the VW number and SAE grade in the handbook or on the engine bay oil label. Confirm the service interval too. VW 502 00, 504 00 and 508 00 are different standards. Never substitute one based on viscosity.', [['5W-40 · VW 502 00',[3,22]],['5W-50 · VW 502 00',[5]],noFit('VW 504 00'),noFit('VW 508 00')]],
  nissan20: ['0W-20 preferred · API SN and ILSAC GF-5', 'Nissan specifies both standards for an equivalent oil. We don’t list 0W-20 or a confirmed GF-5 alternative. Consult the viscosity chart if the preferred grade is unavailable.'],
  navara: ['Check the YD25DDTi diesel specification', 'Nissan lists genuine 10W-30 CF-4 or 5W-30 C3. For other brands, use the YD25DDTi equivalent-oil table and viscosity chart. API CF is different from CF-4. Do not use the 2.3-litre engine table.'],
  petrolCheck: ['Check the petrol oil standard', 'We need your handbook to confirm fit. Find the engine oil section. Compare only if it allows the exact combination below without any additional ILSAC, fuel economy or manufacturer requirements.', [apiSP,noFit('0W-20 or 0W-16'),noFit('ILSAC GF-5 / GF-6A / GF-7A')]],
  dieselCheck: ['Check your diesel engine and filter', 'Your diesel particulate filter (DPF) can change which oil you need. Check the engine code, DPF and handbook. Only compare if the listed pair satisfies every requirement.', [c3,b4,noFit('ACEA C4 / C5 or API CF-4 / CI-4')]],
  ford: ['Check the Ford WSS code', 'Look for the full WSS number under capacities and specifications. None of our current listings confirms a Ford diesel service fill for this engine. Send us the handbook page.'],
  axia: ['0W-20 · API SN or higher', 'Perodua specifies this grade in the 1KR-DE2 service schedule. Our current Malaysian range does not include 0W-20.'],
  ev: ['No engine oil needed', 'This battery-electric model has no combustion engine. Follow the EV maintenance schedule for other fluids.'],
  crv: ['Does your car have a petrol particulate filter?', 'Honda’s recommendations depend on the filter. Only select C2 or C3 if the oil cap and handbook confirm your car has a gasoline particulate filter and allows that grade.', [c2,c3,noFit('No filter / not sure')]],
  cherySP: ['5W-30 · API SP', 'Chery Malaysia lists 5W-30 SP for this petrol model. Both products below list those specifications. Confirm the pack and any additional warranty requirements.', [],null,[2,21]],
  cheryC5: ['0W-20 · ACEA C5', 'Chery Malaysia lists 0W-20 C5 in the maintenance schedule. We don’t stock this specification.'],
  cx8D: ['ACEA C3 · Check viscosity', 'Mazda specifies ACEA C3 for this diesel. Check the viscosity chart for your climate before comparing products.',[c3]],
  cx8G: ['API SL or higher · Check viscosity', 'Mazda allows API SL or higher for this petrol engine. Check that the viscosity chart allows 5W-30 for your climate.',[apiSP]],
  kiaD: ['Check the DPF oil specification', 'Kia lists ACEA C2, C3 or C5 for this diesel with a particulate filter. Check the viscosity table for your market before selecting.',[c2,c3,noFit('ACEA C5')]],
  kiaNoD: ['Check the non-DPF oil specification', 'Kia lists ACEA A3 or B4 for the engine without a particulate filter. Confirm the permitted viscosity in your handbook.',[b4]]
};

