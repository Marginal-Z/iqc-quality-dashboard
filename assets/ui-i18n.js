// Display translations only. QMS records, identifiers and filter values stay unchanged.
const UI_TEXT = {
  '云端同步受限 · 已切换实时查询': ['Cloud sync limited · using live QMS queries', 'คลาวด์ซิงค์ถูกจำกัด · ใช้การดึงข้อมูล QMS สด'],
  '云端持续同步 · 任务约 {live} 秒 · 统计约 {statistics} 秒': ['Cloud sync continues · tasks ~{live} sec · statistics ~{statistics} sec', 'คลาวด์ซิงค์ต่อเนื่อง · งานประมาณ {live} วินาที · สถิติประมาณ {statistics} วินาที'],
  '云端同步延迟 · 保留最近成功数据': ['Cloud sync delayed · showing the last successful data', 'คลาวด์ซิงค์ล่าช้า · แสดงข้อมูลล่าสุดที่ซิงค์สำเร็จ'],
  'Cpk 分析': ['Cpk analysis', 'การวิเคราะห์ Cpk'],
  '急料通知': ['Urgent inspection notice', 'แจ้งตรวจวัสดุเร่งด่วน'],
  '左右滑动查看完整列': ['Swipe horizontally to see all columns', 'เลื่อนซ้ายหรือขวาเพื่อดูทุกคอลัมน์'],
  '来料检验任务': ['Incoming inspection tasks', 'งานตรวจรับเข้าวัตถุดิบ'],
  '设置': ['Settings', 'ตั้งค่า'], '显示设置': ['Display settings', 'ตั้งค่าการแสดงผล'],
  '已连接 QMS 数据源 · 任务每 10 秒自动刷新，统计每 30 秒同步': ['QMS connected · tasks refresh every 10 sec; statistics sync every 30 sec.', 'เชื่อมต่อ QMS แล้ว · งานรีเฟรชทุก 10 วินาที สถิติซิงค์ทุก 30 วินาที'],
  'IQC来料检验看板': ['IQC incoming inspection dashboard', 'แดชบอร์ดตรวจสอบขาเข้า IQC'],
  '来料检验看板': ['Incoming inspection dashboard', 'แดชบอร์ดตรวจสอบขาเข้า'],
  '检验状态 · 当日': ['Inspection status · today', 'สถานะการตรวจ · วันนี้'],
  '检验状态分布': ['Inspection status distribution', 'การกระจายสถานะการตรวจ'],
  '当日检验任务': ['Inspections today', 'งานตรวจวันนี้'],
  '批': ['lots', 'ล็อต'],
  '来料质量控制': ['INCOMING QUALITY CONTROL', 'การควบคุมคุณภาพขาเข้า'],
  '实时': ['LIVE', 'สด'],
  '中泰': ['Chinese + Thai', 'จีน + ไทย'],
  '通知': ['Notifications', 'การแจ้งเตือน'],
  '搜索任务': ['Search inspection tasks', 'ค้นหางานตรวจสอบ'],
  '日期范围': ['Date range', 'ช่วงวันที่'],
  '状态': ['Status', 'สถานะ'],
  '合格率趋势': ['Pass rate trend', 'แนวโน้มอัตราผ่าน'],
  '关闭': ['Close', 'ปิด'],
  '东莞协创': ['SHARETRONIC Dongguan', 'SHARETRONIC ตงก่วน'],
  '结构件': ['Structural parts', 'ชิ้นส่วนโครงสร้าง'],
  '非五金件类': ['Non-hardware parts', 'ชิ้นส่วนที่ไม่ใช่โลหะ'],
  '包装材料': ['Packaging materials', 'วัสดุบรรจุภัณฑ์'],
  '线缆': ['Cables', 'สายเคเบิล'],
  '电子件': ['Electronic parts', 'ชิ้นส่วนอิเล็กทรอนิกส์'],
  '五金件': ['Metal parts', 'ชิ้นส่วนโลหะ'],
  '塑胶件': ['Plastic parts', 'ชิ้นส่วนพลาสติก'],
  '注塑件': ['Injection-molded parts', 'ชิ้นส่วนฉีดพลาสติก'],
  '成品': ['Finished products', 'ผลิตภัณฑ์สำเร็จรูป'],
  'Test阶半成品': ['Test-stage semi-finished products', 'ผลิตภัณฑ์กึ่งสำเร็จรูปขั้นทดสอบ'],
  '五金件类': ['Metal parts', 'ชิ้นส่วนโลหะ'],
  '变压器': ['Transformers', 'หม้อแปลงไฟฟ้า'],
  '处理器芯片': ['Processor ICs', 'ไอซีประมวลผล'],
  '天线及馈线': ['Antennas and feed lines', 'เสาอากาศและสายป้อนสัญญาณ'],
  '射频器件': ['RF components', 'อุปกรณ์ความถี่วิทยุ'],
  '开关': ['Switches', 'สวิตช์'],
  '振荡器': ['Oscillators', 'ออสซิลเลเตอร์'],
  '接插件': ['Connectors', 'ขั้วต่อ'],
  '晶体管': ['Transistors', 'ทรานซิสเตอร์'],
  '模拟/混合/保护芯片': ['Analog / mixed-signal / protection ICs', 'ไอซีแอนะล็อก / สัญญาณผสม / ป้องกัน'],
  '电声器件': ['Electroacoustic components', 'อุปกรณ์อิเล็กโทรอะคูสติก'],
  '电容器': ['Capacitors', 'ตัวเก็บประจุ'],
  '电感器': ['Inductors', 'ตัวเหนี่ยวนำ'],
  '电池': ['Batteries', 'แบตเตอรี่'],
  '电源模组和适配器': ['Power modules and adapters', 'โมดูลจ่ายไฟและอะแดปเตอร์'],
  '电源管理芯片': ['Power management ICs', 'ไอซีจัดการพลังงาน'],
  '电阻器': ['Resistors', 'ตัวต้านทาน'],
  '辅料类': ['Auxiliary materials', 'วัสดุเสริม'],
  '通信电路芯片': ['Communication ICs', 'ไอซีสื่อสาร'],
  '配件类': ['Accessories', 'อุปกรณ์เสริม'],
  'IQC检验': ['IQC inspection', 'ตรวจรับเข้า IQC'],
  'IQC检查': ['IQC inspection', 'ตรวจรับเข้า IQC'],
  '已同步': ['Synced', 'ซิงค์แล้ว'],
  '已关闭': ['Closed', 'ปิดแล้ว'],
  '组长确认': ['Team lead approval', 'การยืนยันจากหัวหน้าทีม'],
  '配置模板': ['Configure template', 'ตั้งค่าเทมเพลต'],
  '待检': ['Pending', 'รอตรวจ'],
  '待检验': ['Awaiting inspection', 'รอการตรวจสอบ'],
  '检验完成': ['Inspection completed', 'ตรวจสอบเสร็จแล้ว'],
  '天': ['d', 'วัน'], '时': ['h', 'ชม.'], '小时': ['h', 'ชม.'],
  '分': ['min', 'นาที'], '分钟': ['min', 'นาที'], '秒': ['sec', 'วินาที'],
  '检验中': ['In progress', 'กำลังตรวจ'],
  '超时未完成': ['Overdue', 'เกินกำหนด'],
  '已检验完成': ['Completed', 'ตรวจเสร็จแล้ว'],
  '今日任务进度': ['Today’s task progress', 'ความคืบหน้างานวันนี้'],
  '按待检批次排序': ['Sorted by pending lots', 'เรียงตามล็อตที่รอตรวจ'],
  '当前待检任务总量': ['Pending inspection tasks', 'งานตรวจที่รออยู่'],
  '当月累计检验批次': ['Inspections this month', 'ล็อตตรวจสะสมเดือนนี้'],
  '排序依据：不合格批次从高到低': ['Sorted by nonconforming lots, high to low', 'เรียงตามล็อตไม่ผ่านจากมากไปน้อย'],
  '排序依据：合格率从高到低': ['Sorted by pass rate, high to low', 'เรียงตามอัตราผ่านจากมากไปน้อย'],
  '前 {count} 家': ['Top {count}', '{count} อันดับ'],
  '总任务循环滚动': ['All tasks cycling', 'เลื่อนวนงานทั้งหมด'],
  'QMS实时数据': ['QMS live data', 'ข้อมูลสด QMS'],
  '{count} 位检验员': ['{count} inspectors', '{count} ผู้ตรวจ'],
  '检验员待检批次排行': ['Pending lots by inspector', 'ล็อตรอตรวจแยกตามผู้ตรวจ'],
  '检验结果统计图': ['Inspection results chart', 'กราฟผลการตรวจ'],
  '切换全屏': ['Toggle full screen', 'สลับเต็มหน้าจอ'],
  '退出看板': ['Exit wallboard', 'ออกจากแดชบอร์ด'],
  '检验状态-当日': ['Inspection status - today', 'สถานะการตรวจ - วันนี้'],
  '倒数前10名供应商': ['Bottom 10 suppliers', 'ซัพพลายเออร์ 10 อันดับท้าย'],
  '正向前10名供应商': ['Top 10 suppliers', 'ซัพพลายเออร์ 10 อันดับแรก'],
  '退货': ['Return', 'ส่งคืน'],
  '关闭设置': ['Close settings', 'ปิดการตั้งค่า'], '语言': ['Language', 'ภาษา'],
  '更改即时生效，自动保存': ['Changes apply instantly and save automatically', 'ใช้การเปลี่ยนแปลงทันทีและบันทึกอัตโนมัติ'],
  '全部任务循环滚动': ['Cycling through all tasks', 'เลื่อนวนงานทั้งหมด'],
  '供应商质量看板': ['Supplier quality dashboard', 'แดชบอร์ดคุณภาพซัพพลายเออร์'],
  '来料质量 / 供应商绩效 / 风险预警': ['Incoming quality / Supplier performance / Risk alerts', 'คุณภาพขาเข้า / ผลงานซัพพลายเออร์ / การแจ้งเตือนความเสี่ยง'],
  '月': ['Month', 'เดือน'], '季': ['Quarter', 'ไตรมาส'], '年': ['Year', 'ปี'],
  '物料类别': ['Material category', 'ประเภทวัสดุ'], '供应商': ['Supplier', 'ซัพพลายเออร์'], '工厂': ['Factory', 'โรงงาน'],
  '刷新': ['Refresh', 'รีเฟรช'], '看板模式': ['Wallboard', 'โหมดแดชบอร์ด'], '更新于': ['Updated', 'อัปเดตเมื่อ'],
  '检验供应商数': ['Inspected suppliers', 'ซัพพลายเออร์ที่ตรวจแล้ว'], '来料检验批次': ['Incoming lots', 'ล็อตตรวจรับเข้า'],
  '批次合格率': ['Batch pass rate', 'อัตราผ่านรายล็อต'], '不合格批次率': ['Rejected lot rate', 'อัตราล็อตไม่ผ่าน'],
  '特采批次': ['Special acceptance lots', 'ล็อตยอมรับพิเศษ'], '风险供应商': ['At-risk suppliers', 'ซัพพลายเออร์เสี่ยง'],
  '最近12个月供应商质量趋势': ['Supplier quality · Last 12 months', 'แนวโน้มคุณภาพซัพพลายเออร์ 12 เดือน'],
  '目标 98.5%': ['Target 98.5%', 'เป้าหมาย 98.5%'], '供应商质量风险矩阵': ['Supplier risk matrix', 'เมทริกซ์ความเสี่ยงซัพพลายเออร์'],
  '倒数供应商 TOP10': ['Bottom 10 suppliers', 'ซัพพลายเออร์ 10 อันดับท้าย'], '不良项目 Pareto': ['Defect Pareto', 'พาเรโตข้อบกพร่อง'],
  '按不良项目': ['By defect', 'ตามข้อบกพร่อง'], '按物料类别': ['By category', 'ตามประเภทวัสดุ'],
  '重点风险供应商': ['Priority risk suppliers', 'ซัพพลายเออร์เสี่ยงที่ต้องติดตาม'], '质量预警': ['Quality alerts', 'การแจ้งเตือนคุณภาพ'],
  '合格率': ['Pass rate', 'อัตราผ่าน'], '检验批次': ['Inspection lots', 'ล็อตตรวจสอบ'], '环比': ['vs prior period', 'เทียบช่วงก่อน'],
  '风险原因': ['Risk reason', 'สาเหตุความเสี่ยง'], '风险等级': ['Risk level', 'ระดับความเสี่ยง'],
  '工厂选择': ['Select factory', 'เลือกโรงงาน'],
  '选择要查看的收料工厂，切换后看板数据将重新加载。': ['Select a receiving factory. The dashboard will reload its data.', 'เลือกโรงงานรับสินค้า ระบบจะโหลดข้อมูลแดชบอร์ดใหม่'],
  '供应商质量分析': ['Supplier quality analysis', 'วิเคราะห์คุณภาพซัพพลายเออร์'], '最近 6 个月趋势': ['Last 6 months', 'แนวโน้ม 6 เดือนล่าสุด'],
  '主要不良 TOP5': ['Top 5 defects', 'ข้อบกพร่อง 5 อันดับแรก'], '最近检验记录': ['Recent inspections', 'การตรวจล่าสุด'],
  '自定义日期': ['Custom dates', 'กำหนดวันที่'], '开始日期': ['Start date', 'วันที่เริ่ม'], '结束日期': ['End date', 'วันที่สิ้นสุด'],
  '上个月': ['Previous month', 'เดือนก่อน'], '下个月': ['Next month', 'เดือนถัดไป'], '上一页': ['Previous page', 'หน้าก่อน'], '下一页': ['Next page', 'หน้าถัดไป'],
  '切换工厂': ['Switch factory', 'เปลี่ยนโรงงาน'], '取消': ['Clear', 'ล้าง'], '操作完成': ['Done', 'เสร็จแล้ว'],
  '柱 = 不合格批次数 · 折线 = 批次合格率（与 QMS 看板同口径）': ['Bars: nonconforming lots · Line: batch pass rate (QMS definition)', 'แท่ง: ล็อตไม่ผ่าน · เส้น: อัตราผ่านรายล็อต (ตาม QMS)'],
  'SHARETRONIC.IQC · IQC 来料检验看板': ['SHARETRONIC.IQC · Incoming quality dashboard', 'SHARETRONIC.IQC · แดชบอร์ดคุณภาพขาเข้า'],
  '共': ['Total', 'รวม'], '家': ['suppliers', 'ราย'], '批': ['lots', 'ล็อต'], '批次': ['Lots', 'ล็อต'],
  '本月检验供应商': ['Suppliers inspected this month', 'ซัพพลายเออร์ที่ตรวจเดือนนี้'], '本月来料检验批次': ['Incoming lots this month', 'ล็อตขาเข้าเดือนนี้'],
  '本月特采批次': ['Special acceptance this month', 'ล็อตยอมรับพิเศษเดือนนี้'], '重点关注': ['Needs attention', 'ต้องติดตาม'],
  '不合格批次 / 总批次': ['Rejected lots / All lots', 'ล็อตไม่ผ่าน / ล็อตทั้งหมด'],
  '无数据': ['No data', 'ไม่มีข้อมูล'], '图表库未加载': ['Charts unavailable', 'โหลดกราฟไม่ได้'], '请检查网络后重试': ['Check the connection and retry', 'ตรวจสอบเครือข่ายแล้วลองใหม่'],
  '暂无供应商质量数据': ['No supplier quality data', 'ไม่มีข้อมูลคุณภาพซัพพลายเออร์'], '请调整时间范围或筛选条件': ['Adjust the period or filters', 'เปลี่ยนช่วงเวลาหรือตัวกรอง'],
  '暂无不合格批次': ['No nonconforming lots', 'ไม่มีล็อตไม่ผ่าน'], '当前范围内没有退货或特采批次': ['No returns or special acceptance in this period', 'ไม่มีการคืนหรือยอมรับพิเศษในช่วงนี้'],
  '暂无不良项目数据': ['No defect data', 'ไม่มีข้อมูลข้อบกพร่อง'], 'QMS 接口未提供不良类型字段': ['QMS does not provide defect categories', 'QMS ไม่ได้ส่งข้อมูลประเภทข้อบกพร่อง'],
  '暂无不良类型数据（QMS 接口未提供不良类型字段）': ['No defect categories available from QMS', 'ไม่มีข้อมูลประเภทข้อบกพร่องจาก QMS'],
  '暂无风险供应商': ['No at-risk suppliers', 'ไม่มีซัพพลายเออร์เสี่ยง'], '暂无质量预警': ['No quality alerts', 'ไม่มีการแจ้งเตือนคุณภาพ'],
  '暂无异常': ['No exceptions', 'ไม่มีความผิดปกติ'], '暂无待检任务': ['No pending inspections', 'ไม่มีงานรอตรวจ'], '工厂列表加载中…': ['Loading factories…', 'กำลังโหลดโรงงาน…'],
  '趋势加载中…': ['Loading trend…', 'กำลังโหลดแนวโน้ม…'], '趋势加载失败': ['Trend could not be loaded', 'โหลดแนวโน้มไม่สำเร็จ'],
  '当前筛选范围内暂无该供应商的检验记录': ['No inspections for this supplier in the selected period', 'ไม่มีรายการตรวจของซัพพลายเออร์นี้ในช่วงที่เลือก'],
  '高风险': ['High risk', 'เสี่ยงสูง'], '中风险': ['Medium risk', 'เสี่ยงปานกลาง'], '低风险': ['Low risk', 'เสี่ยงต่ำ'], '正常': ['Normal', 'ปกติ'],
  '样本不足': ['Insufficient sample', 'ตัวอย่างไม่เพียงพอ'], '重点观察': ['Watch closely', 'เฝ้าระวัง'], '稳定供应商': ['Stable supplier', 'ซัพพลายเออร์เสถียร'],
  '检验批次不足 5 批，暂不参与正式排名': ['Fewer than 5 lots; excluded from formal ranking', 'น้อยกว่า 5 ล็อต ไม่ร่วมการจัดอันดับ'],
  '无检验结果': ['No inspection results', 'ไม่มีผลการตรวจ'], '单批严重异常': ['Single-lot critical issue', 'ปัญหารุนแรงในล็อตเดียว'],
  '新增': ['New', 'รายใหม่'], '存在风险': ['Risk detected', 'พบความเสี่ยง'], '风险提示': ['Risk notes', 'ข้อควรระวัง'], '最近批次': ['Latest lot', 'ล็อตล่าสุด'],
  '合格': ['Pass', 'ผ่าน'], '不合格': ['Fail', 'ไม่ผ่าน'], '特采': ['Special acceptance', 'ยอมรับพิเศษ'], '合格批次': ['Passed lots', 'ล็อตผ่าน'],
  '不合格批次': ['Nonconforming lots', 'ล็อตไม่ผ่าน'], '合格率%': ['Pass rate %', 'อัตราผ่าน %'], '参考线': ['Reference', 'เส้นอ้างอิง'],
  '目标 ': ['Target ', 'เป้าหมาย '], '样本 ': ['Sample ', 'ตัวอย่าง '], ' 批': [' lots', ' ล็อต'],
  '单号': ['Inspection no.', 'เลขที่ใบตรวจ'], '料号': ['Material no.', 'รหัสวัสดุ'], '物料': ['Material', 'วัสดุ'],
  '物料名称': ['Material name', 'ชื่อวัสดุ'], '收料工厂': ['Receiving factory', 'โรงงานรับสินค้า'], '供应商编码': ['Supplier code', 'รหัสซัพพลายเออร์'],
  '来料数量': ['Received quantity', 'จำนวนรับเข้า'], '是否加急': ['Urgent', 'เร่งด่วน'], '送检日期': ['Submitted at', 'วันที่ส่งตรวจ'],
  '检验员': ['Inspector', 'ผู้ตรวจ'], '流程节点': ['Process stage', 'ขั้นตอน'], '时效状态': ['SLA status', 'สถานะ SLA'], '检验结果': ['Result', 'ผลตรวจ'],
  '已超时': ['Overdue', 'เกินเวลา'], 'SLA 内': ['Within SLA', 'ภายใน SLA'], '未分配': ['Unassigned', 'ยังไม่มอบหมาย'],
  '正在刷新数据…': ['Refreshing…', 'กำลังรีเฟรช…'], '数据已更新': ['Data updated', 'อัปเดตข้อมูลแล้ว'],
  '刷新未完成，请检查同步状态': ['Refresh incomplete; check sync status', 'รีเฟรชไม่ครบ โปรดตรวจสอบสถานะซิงค์'], '刷新失败，请重试': ['Refresh failed; retry', 'รีเฟรชไม่สำเร็จ โปรดลองใหม่'],
  '正在加载季度数据…': ['Loading quarterly data…', 'กำลังโหลดข้อมูลไตรมาส…'], '正在加载年度数据…': ['Loading yearly data…', 'กำลังโหลดข้อมูลรายปี…'],
  '周期数据加载失败，请重试': ['Period data failed; retry', 'โหลดข้อมูลช่วงเวลาไม่สำเร็จ โปรดลองใหม่'], '月份数据加载失败，请重试': ['Month data failed; retry', 'โหลดข้อมูลรายเดือนไม่สำเร็จ โปรดลองใหม่'],
  '正在同步 QMS 数据…': ['Syncing QMS data…', 'กำลังซิงค์ข้อมูล QMS…'], 'QMS 连接异常，请检查账号或网络。': ['QMS connection failed; check account or network.', 'เชื่อมต่อ QMS ไม่สำเร็จ ตรวจสอบบัญชีหรือเครือข่าย'],
  '显示上次缓存数据 · 实时接口暂不可用': ['Showing cached data · Live connection unavailable', 'แสดงข้อมูลแคช · การเชื่อมต่อสดไม่พร้อม'],
  '倒数前10名供应商': ['Bottom 10 suppliers', 'ซัพพลายเออร์ 10 อันดับท้าย'], '正向前10名供应商': ['Top 10 suppliers', 'ซัพพลายเออร์ 10 อันดับแรก'],
  '正在显示 {start}-{end} / {total}': ['Showing {start}-{end} / {total}', 'แสดง {start}-{end} / {total}'],
  '已切换到 {name}': ['Switched to {name}', 'เปลี่ยนเป็น {name}'], '环比 {value}': ['vs prior period {value}', 'เทียบช่วงก่อน {value}'],
  '目标：{value}%': ['Target: {value}%', 'เป้าหมาย: {value}%'],
  '合格率 {value}% 低于目标 {target}%': ['Pass rate {value}% below target {target}%', 'อัตราผ่าน {value}% ต่ำกว่าเป้าหมาย {target}%'],
  '{value} 批不合格': ['{value} nonconforming lots', 'ล็อตไม่ผ่าน {value} ล็อต'],
  '环比下降 {value}pp': ['Down {value}pp vs prior period', 'ลดลง {value}pp จากช่วงก่อน'], '特采率 {value}% 偏高': ['Special acceptance rate {value}% is high', 'อัตรายอมรับพิเศษ {value}% สูง'],
  '{value} 条需关注': ['{value} items need attention', 'ต้องติดตาม {value} รายการ'], '{value} 批等待检验员接单': ['{value} lots awaiting an inspector', '{value} ล็อตรอผู้ตรวจรับงาน'],
  '累计送检 · 截止 {time}': ['Cumulative intake · as of {time}', 'ส่งตรวจสะสม · ถึง {time}'],
  '近 7 日 {days} 天有数据 · 均值 {rate}%': ['{days} days with data · average {rate}%', 'มีข้อมูล {days} วัน · เฉลี่ย {rate}%'],
  '仅 {date} 有数据 · {rate}%': ['Only {date} has data · {rate}%', 'มีข้อมูลเฉพาะ {date} · {rate}%'],
  '近 7 日暂无送检数据': ['No inspections in the last 7 days', 'ไม่มีข้อมูลการตรวจใน 7 วันล่าสุด'],
  '数据加载失败': ['Data loading failed', 'โหลดข้อมูลไม่สำเร็จ'], 'View': ['View', 'ดูรายละเอียด']
};

function ui(source, params = {}) {
  const pair = UI_TEXT[source];
  const text = !pair ? source : locale === 'en' ? pair[0] : locale === 'th' ? pair[1] : locale === 'en-th' ? `${pair[0]} · ${pair[1]}` : locale === 'mix' ? `${source} · ${pair[1]}` : source;
  return text.replace(/\{(\w+)\}/g, (match, key) => params[key] ?? match);
}

function translateStaticUi(root = document) {
  root.querySelectorAll('[data-ui]').forEach(node => { node.textContent = ui(node.dataset.ui); });
  for (const attr of ['title', 'aria-label']) {
    root.querySelectorAll(`[data-ui-${attr}]`).forEach(node => node.setAttribute(attr, ui(node.getAttribute(`data-ui-${attr}`))));
  }
}

function chartLabel(value) {
  return locale === 'en-th' ? value.replace(' · ', '\n') : value;
}

function supplierMonthLabel(offset) {
  const date = new Date(); date.setDate(1); date.setMonth(date.getMonth() + offset);
  return formatUiDate(date, { year: 'numeric', month: 'long' });
}

function formatUiDate(date, options) {
  const format = lang => new Intl.DateTimeFormat(lang, { ...options, calendar: 'gregory' }).format(date);
  if (locale === 'en-th') return `${format('en')} · ${format('th')}`;
  return locale === 'mix' ? `${format('zh-CN')} · ${format('th')}` : format(locale === 'zh' ? 'zh-CN' : locale);
}

function factoryDisplayName(code, sourceName) {
  return IQCFactoryBrand.displayName(code, sourceName);
}

function durationDisplay(value) {
  if (locale === 'zh') return String(value || '');
  return String(value || '').replace(/(\d+(?:\.\d+)?)\s*(小时|分钟|天|时|分|秒)/g, (_, number, unit) => `${number} ${ui(unit)} `).trim();
}
