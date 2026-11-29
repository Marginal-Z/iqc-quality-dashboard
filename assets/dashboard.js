/*
     * QMS integration contract (replace demo data with API responses):
     * const QMS_CONFIG = {
     *   enabled: true,
     *   baseUrl: '/api/qms',
     *   endpoints: {
     *     dashboard: '/iqc/dashboard/summary',
     *     inspections: '/iqc/incoming-inspections',
     *     inspectors: '/iqc/inspectors/pending',
     *     suppliers: '/iqc/suppliers/ranking'
     *   }
     * };
     * Expected inspection fields: inspectionNo, materialNo, materialName,
     * category, factory, supplierName, supplierCode, quantity, urgent,
     * submitTime, inspector, processNode, slaStatus, result.
     */
    const FACTORY_NAME = 'SHARETRONIC DATA TECHNOLOGY (THAILAND)CO.,LTD.';
    const WALLBOARD_COLORS = Object.freeze({
      blue: '#1677ff', orange: '#fa8c16', gold: '#faad14', green: '#52c41a', red: '#ff4d4f', secondary: '#595959'
    });
    const QMS_CONFIG = window.QMS_CONFIG || {
      enabled: true,
      baseUrl: 'https://qms.sharetronic.com',
      ssoUrl: 'https://qms.sharetronic.com/qmsSso/oauth/login',
      supplierQualityUrl: 'https://qms.sharetronic.com/qmsSupplierQuality',
      dataUrl: 'https://qms.sharetronic.com/qmsData',
      proxyUrl: window.IQC_RUNTIME?.qmsProxyUrl ?? '',
      factoryCode: 'STTH',
      factoryName: 'SHARETRONIC DATA TECHNOLOGY (THAILAND)CO.,LTD.'
    };
    window.QMS_CONFIG = QMS_CONFIG;

    const I18N = {
      zh: {
        current_plant: '当前工厂', navigation: '导航菜单', menu_overview: '质量总览', menu_tasks: '检验任务', menu_supplier: '供应商质量', menu_reports: '报表中心', menu_settings: '系统设置', sync_copy: '已连接 QMS 数据源 · 任务每 10 秒刷新，统计每 30 秒同步。', role_label: '质量管理员', breadcrumb_parent: '质量运营', breadcrumb_current: 'IQC 来料检验', hero_kicker: '来料质量运营', hero_title: 'SHARETRONIC.IQC 来料检验看板', hero_subtitle: '连接 QMS 的实时质量看板，快速识别待检、超时与供应商风险。', date_today: '—', refresh: '刷新数据', export: '导出看板', kpi_incoming: '今日送检批次', kpi_pending: '待检总批次', kpi_overdue: '超时未完成', kpi_passrate: '本月一次合格率', kpi_urgent: '加急批次', unit_lot: '批', unit_urgent: '加急', vs_yesterday: '较昨日', need_assignment: '需及时分配', vs_last_week: '较上周', vs_last_month: '较上月', of_today_incoming: '占今日送检', flow_title: '检验流转总览', flow_subtitle: '按检验状态实时分布', range_today_short: '今日', range_week_short: '本周', range_month_short: '本月', unit_lot_full: '检验批次', flow_caption: '今日累计送检', status_pending: '待检', status_processing: '检验中', status_done: '已完成', status_overdue: '超时未完成', trend_title: '一次合格率趋势', trend_subtitle: '近 7 日来料质量变化', legend_passrate: '一次合格率', legend_lots: '送检批次', trend_note: '根据近 7 日检验数据动态计算', alert_title: '异常与预警', alert_subtitle: '需要质量团队及时关注', alert_count: '3 条需关注', alert_overdue: '时效已超 SLA', alert_urgent: '加急任务待分配', alert_fail: '供应商批次不合格', view_all_alerts: '查看全部预警', table_title: '来料检验任务', table_subtitle: '接入 QMS 的最新检验任务 · 支持按状态、加急与关键字快速定位', search_placeholder: '搜索单号 / 料号 / 供应商', range_today: '今日', range_week: '本周', range_month: '本月', all_status: '全部状态', urgent_only: '仅看加急', live_data: 'QMS 实时同步', refresh_every: '任务 10 秒 · 统计 30 秒', unit_task: '条任务', col_id: '单号', col_part: '料号', col_name: '物料名称', col_category: '物料类别', col_factory: '收料工厂', col_supplier: '供应商 / 编码', col_qty: '来料数量', col_urgent: '加急', col_date: '送检日期', col_inspector: '检验员', col_node: '流程节点', col_sla: '时效状态', col_result: '检验结果', col_action: '操作', yes: '是', no: '否', result_processing: '进行中', result_pending: '未开始', result_pass: '合格', empty_state: '没有符合当前筛选条件的任务', inspector_title: '检验员待检统计', inspector_subtitle: '当前待检任务 · 按数量排序', unit_waiting_lot: '个待检批次', capacity_label: '团队产能使用率', result_title: '检验结果统计', result_subtitle: '本月累计', total_inspections: '总检验批次', result_special: '特采', result_fail: '不合格', result_note: '一次合格率', supplier_title: '供应商质量排名', supplier_subtitle: '按本月一次合格率', top_rank: '正向排名', bottom_rank: '倒数排名', bottom_risk: '倒数第一供应商', supplier_batches: '批', close: '关闭', detail_kicker: 'QMS 检验记录', detail_part: '料号', detail_material: '物料名称', detail_category: '物料类别', detail_supplier: '供应商', detail_quantity: '来料数量', detail_inspector: '检验员', detail_date: '送检日期', detail_status: '当前状态', detail_sla: 'SLA 时限', detail_timeline: '流程轨迹', timeline_received: '收料登记', timeline_submitted: '送检申请', timeline_inspecting: 'IQC 检验', timeline_closed: '结果关闭', open_qms: '打开 QMS 检验单', last_refresh: '上次更新', refresh_done: '数据已刷新', export_done: '已导出当前筛选任务', alert_done: '暂无更多预警', qms_demo: '演示模式：请在 QMS_CONFIG 中开启真实接口。'
      },
      th: {
        current_plant: 'โรงงานปัจจุบัน', navigation: 'เมนูนำทาง', menu_overview: 'ภาพรวมคุณภาพ', menu_tasks: 'งานตรวจรับเข้า', menu_supplier: 'คุณภาพซัพพลายเออร์', menu_reports: 'ศูนย์รายงาน', menu_settings: 'ตั้งค่าระบบ', sync_copy: 'เชื่อมต่อ QMS แล้ว · งานรีเฟรชทุก 10 วินาที สถิติซิงค์ทุก 30 วินาที', role_label: 'ผู้ดูแลคุณภาพ', breadcrumb_parent: 'การดำเนินงานคุณภาพ', breadcrumb_current: 'ตรวจรับเข้า IQC', hero_kicker: 'การดำเนินงานคุณภาพขาเข้า', hero_title: 'SHARETRONIC.IQC แดชบอร์ดตรวจรับเข้า IQC', hero_subtitle: 'แดชบอร์ดคุณภาพแบบเรียลไทม์จาก QMS เพื่อค้นหางานรอตรวจ งานเกินเวลา และความเสี่ยงซัพพลายเออร์', date_today: '—', refresh: 'รีเฟรชข้อมูล', export: 'ส่งออกแดชบอร์ด', kpi_incoming: 'ล็อตส่งตรวจวันนี้', kpi_pending: 'ล็อตรอตรวจ', kpi_overdue: 'เกินกำหนด', kpi_passrate: 'อัตราผ่านครั้งแรกเดือนนี้', kpi_urgent: 'ล็อตเร่งด่วน', unit_lot: 'ล็อต', unit_urgent: 'เร่งด่วน', vs_yesterday: 'เทียบเมื่อวาน', need_assignment: 'ต้องจัดสรรทันที', vs_last_week: 'เทียบสัปดาห์ก่อน', vs_last_month: 'เทียบเดือนก่อน', of_today_incoming: 'ของงานส่งตรวจวันนี้', flow_title: 'ภาพรวมการไหลของการตรวจสอบ', flow_subtitle: 'กระจายตามสถานะการตรวจแบบเรียลไทม์', range_today_short: 'วันนี้', range_week_short: 'สัปดาห์นี้', range_month_short: 'เดือนนี้', unit_lot_full: 'ล็อตตรวจสอบ', flow_caption: 'ส่งตรวจสะสมวันนี้', status_pending: 'รอตรวจ', status_processing: 'กำลังตรวจ', status_done: 'เสร็จสิ้น', status_overdue: 'เกินกำหนด', trend_title: 'แนวโน้มอัตราผ่านครั้งแรก', trend_subtitle: 'การเปลี่ยนแปลงคุณภาพขาเข้า 7 วันล่าสุด', legend_passrate: 'อัตราผ่านครั้งแรก', legend_lots: 'ล็อตส่งตรวจ', trend_note: 'คำนวณจากข้อมูลตรวจ 7 วันล่าสุด', alert_title: 'ความผิดปกติและการแจ้งเตือน', alert_subtitle: 'ประเด็นที่ทีมคุณภาพควรติดตาม', alert_count: '3 รายการต้องติดตาม', alert_overdue: 'เกิน SLA แล้ว', alert_urgent: 'งานเร่งด่วนรอจัดสรร', alert_fail: 'ล็อตซัพพลายเออร์ไม่ผ่าน', view_all_alerts: 'ดูการแจ้งเตือนทั้งหมด', table_title: 'งานตรวจรับเข้าวัตถุดิบ', table_subtitle: 'งานตรวจล่าสุดจาก QMS · ค้นหาตามสถานะ งานเร่งด่วน และคำสำคัญได้', search_placeholder: 'ค้นหาเลขที่ / รหัสวัสดุ / ซัพพลายเออร์', range_today: 'วันนี้', range_week: 'สัปดาห์นี้', range_month: 'เดือนนี้', all_status: 'ทุกสถานะ', urgent_only: 'เฉพาะเร่งด่วน', live_data: 'ซิงค์ QMS แบบเรียลไทม์', refresh_every: 'งาน 10 วินาที · สถิติ 30 วินาที', unit_task: 'งาน', col_id: 'เลขที่', col_part: 'รหัสวัสดุ', col_name: 'ชื่อวัสดุ', col_category: 'ประเภทวัสดุ', col_factory: 'โรงงานรับของ', col_supplier: 'ซัพพลายเออร์ / รหัส', col_qty: 'จำนวนรับเข้า', col_urgent: 'เร่งด่วน', col_date: 'วันที่ส่งตรวจ', col_inspector: 'ผู้ตรวจสอบ', col_node: 'ขั้นตอน', col_sla: 'สถานะเวลา', col_result: 'ผลตรวจ', col_action: 'ดำเนินการ', yes: 'ใช่', no: 'ไม่ใช่', result_processing: 'กำลังดำเนินการ', result_pending: 'ยังไม่เริ่ม', result_pass: 'ผ่าน', empty_state: 'ไม่พบงานตามเงื่อนไขที่เลือก', inspector_title: 'สถิติงานรอตรวจตามผู้ตรวจ', inspector_subtitle: 'งานรอตรวจปัจจุบัน · เรียงตามจำนวน', unit_waiting_lot: 'ล็อตรอตรวจ', capacity_label: 'อัตราใช้กำลังการตรวจของทีม', result_title: 'สถิติผลการตรวจ', result_subtitle: 'สะสมเดือนนี้', total_inspections: 'ล็อตตรวจทั้งหมด', result_special: 'ยอมรับพิเศษ', result_fail: 'ไม่ผ่าน', result_note: 'อัตราผ่านครั้งแรก', supplier_title: 'อันดับคุณภาพซัพพลายเออร์', supplier_subtitle: 'ตามอัตราผ่านครั้งแรกเดือนนี้', top_rank: 'อันดับสูงสุด', bottom_rank: 'อันดับท้าย', bottom_risk: 'ซัพพลายเออร์อันดับสุดท้าย', supplier_batches: 'ล็อต', close: 'ปิด', detail_kicker: 'บันทึกการตรวจ QMS', detail_part: 'รหัสวัสดุ', detail_material: 'ชื่อวัสดุ', detail_category: 'ประเภทวัสดุ', detail_supplier: 'ซัพพลายเออร์', detail_quantity: 'จำนวนรับเข้า', detail_inspector: 'ผู้ตรวจสอบ', detail_date: 'วันที่ส่งตรวจ', detail_status: 'สถานะปัจจุบัน', detail_sla: 'เวลา SLA', detail_timeline: 'เส้นทางกระบวนการ', timeline_received: 'ลงทะเบียนรับของ', timeline_submitted: 'ยื่นคำขอตรวจ', timeline_inspecting: 'ตรวจ IQC', timeline_closed: 'ปิดผลตรวจ', open_qms: 'เปิดใบตรวจใน QMS', last_refresh: 'อัปเดตล่าสุด', refresh_done: 'รีเฟรชข้อมูลแล้ว', export_done: 'ส่งออกงานตามตัวกรองแล้ว', alert_done: 'ไม่มีการแจ้งเตือนเพิ่มเติม', qms_demo: 'โหมดสาธิต: เปิดใช้อินเทอร์เฟซจริงได้ใน QMS_CONFIG'
      }
    };

    Object.assign(I18N.zh, {
      factory_label: '当前工厂', factory_sub: '泰国 · 工厂 01 · IQC', supplier_board_subtitle: '独立供应商质量看板 · 柱状图可横向滚动，排名列表可纵向滚动', supplier_chart_hint: '批次合格率 · 供应商 Top 10', score: '合格率', enter_wallboard: '来料检验看板', exit_wallboard: '退出看板', wallboard_live: '来料检验看板 · 实时', sidebar_hide: '收起导航', sidebar_show: '展开导航', top_risk: '正向第一供应商'
    });
    Object.assign(I18N.th, {
      factory_label: 'โรงงานปัจจุบัน', factory_sub: 'ประเทศไทย · โรงงาน 01 · IQC', supplier_board_subtitle: 'แดชบอร์ดคุณภาพซัพพลายเออร์แยกต่างหาก · เลื่อนกราฟแนวนอนและรายการแนวตั้งได้', supplier_chart_hint: 'อัตราผ่านรายล็อต · ซัพพลายเออร์ Top 10', score: 'อัตราผ่าน', enter_wallboard: 'โหมดแดชบอร์ด', exit_wallboard: 'ออกจากโหมดแดชบอร์ด', wallboard_live: 'โหมดแดชบอร์ด · เรียลไทม์', sidebar_hide: 'ซ่อนเมนูนำทาง', sidebar_show: 'แสดงเมนูนำทาง', top_risk: 'ซัพพลายเออร์อันดับหนึ่ง'
    });
    I18N.en = {
      current_plant: 'Current plant', factory_sub: 'Thailand · Plant 01 · IQC', navigation: 'Navigation', menu_overview: 'Quality overview', menu_tasks: 'Inspection tasks', menu_supplier: 'Supplier quality', menu_reports: 'Reports center', menu_settings: 'System settings', sync_copy: 'QMS connected · tasks refresh every 10 sec; statistics sync every 30 sec.', role_label: 'Quality administrator', breadcrumb_parent: 'Quality operations', breadcrumb_current: 'IQC incoming inspection', hero_kicker: 'Incoming quality operations', hero_title: 'SHARETRONIC.IQC IQC Incoming Inspection', hero_subtitle: 'A real-time quality cockpit connected to QMS for quickly identifying pending, overdue, and supplier risks.', date_today: '—', refresh: 'Refresh data', export: 'Export dashboard', kpi_incoming: 'Today’s inspection lots', kpi_pending: 'Pending lots', kpi_overdue: 'Overdue / incomplete', kpi_passrate: 'Monthly first-pass yield', kpi_urgent: 'Urgent lots', unit_lot: 'lots', unit_urgent: 'urgent', vs_yesterday: 'vs yesterday', need_assignment: 'Needs assignment', vs_last_week: 'vs last week', vs_last_month: 'vs last month', of_today_incoming: 'of today’s intake', flow_title: 'Inspection flow overview', flow_subtitle: 'Real-time distribution by inspection status', range_today_short: 'Today', range_week_short: 'This week', range_month_short: 'This month', unit_lot_full: 'inspection lots', flow_caption: 'Today’s cumulative intake', status_pending: 'Pending', status_processing: 'In inspection', status_done: 'Completed', status_overdue: 'Overdue / incomplete', trend_title: 'First-pass yield trend', trend_subtitle: 'Incoming quality change over the last 7 days', legend_passrate: 'First-pass yield', legend_lots: 'Inspection lots', trend_note: 'Computed from the last 7 days of inspection data', alert_title: 'Exceptions & alerts', alert_subtitle: 'Items requiring quality team attention', alert_count: '3 need attention', alert_overdue: 'SLA exceeded', alert_urgent: 'Urgent task awaiting assignment', alert_fail: 'Supplier lot failed', view_all_alerts: 'View all alerts', table_title: 'Incoming inspection tasks', table_subtitle: 'Latest QMS inspection tasks · filter quickly by status, urgency, or keyword', search_placeholder: 'Search no. / material / supplier', range_today: 'Today', range_week: 'This week', range_month: 'This month', all_status: 'All statuses', urgent_only: 'Urgent only', live_data: 'QMS live sync', refresh_every: 'Tasks 10 sec · Stats 30 sec', unit_task: 'tasks', col_id: 'Inspection no.', col_part: 'Material no.', col_name: 'Material name', col_category: 'Category', col_factory: 'Receiving factory', col_supplier: 'Supplier / code', col_qty: 'Received qty.', col_urgent: 'Urgent', col_date: 'Submitted at', col_inspector: 'Inspector', col_node: 'Process node', col_sla: 'SLA status', col_result: 'Inspection result', col_action: 'Action', yes: 'Yes', no: 'No', result_processing: 'In progress', result_pending: 'Not started', result_pass: 'Pass', empty_state: 'No tasks match the current filters', inspector_title: 'Pending lots by inspector', inspector_subtitle: 'Current pending tasks · sorted by count', unit_waiting_lot: 'pending lots', capacity_label: 'Team capacity utilization', result_title: 'Inspection result statistics', result_subtitle: 'Month to date', total_inspections: 'Total inspected lots', result_special: 'Special acceptance', result_fail: 'Fail', result_note: 'First-pass yield', supplier_title: 'Supplier quality ranking', supplier_subtitle: 'By monthly first-pass yield', supplier_board_subtitle: 'Standalone supplier quality board · horizontal chart and vertical list scrolling', supplier_chart_hint: 'Batch pass rate · Supplier Top 10', score: 'Pass rate', top_rank: 'Top ranking', bottom_rank: 'Bottom ranking', bottom_risk: 'Lowest-ranked supplier', supplier_batches: 'lots', close: 'Close', detail_kicker: 'QMS INSPECTION RECORD', detail_part: 'Material no.', detail_material: 'Material name', detail_category: 'Category', detail_supplier: 'Supplier', detail_quantity: 'Received quantity', detail_inspector: 'Inspector', detail_date: 'Submitted at', detail_status: 'Current status', detail_sla: 'SLA limit', detail_timeline: 'Process timeline', timeline_received: 'Goods received', timeline_submitted: 'Inspection request', timeline_inspecting: 'IQC inspection', timeline_closed: 'Result closed', open_qms: 'Open QMS inspection', last_refresh: 'Last updated', refresh_done: 'Data refreshed', export_done: 'Current filtered tasks exported', alert_done: 'No more alerts', qms_demo: 'Demo mode: enable the real API in QMS_CONFIG.', flow_week_caption: 'Week-to-date intake', flow_month_caption: 'Month-to-date intake', factory_label: 'Current factory', enter_wallboard: 'Wallboard mode', exit_wallboard: 'Exit wallboard', wallboard_live: 'Wallboard live', sidebar_hide: 'Hide navigation', sidebar_show: 'Show navigation', top_risk: 'Top-ranked supplier'
    };
    Object.assign(I18N.zh, { supplier_wallboard_entry: '供应商看板', supplier_wallboard_live: '供应商质量看板 · 实时', exit_supplier_wallboard: '退出供应商看板' });
    Object.assign(I18N.th, { supplier_wallboard_entry: 'แดชบอร์ดซัพพลายเออร์', supplier_wallboard_live: 'แดชบอร์ดคุณภาพซัพพลายเออร์ · เรียลไทม์', exit_supplier_wallboard: 'ออกจากแดชบอร์ดซัพพลายเออร์' });
    Object.assign(I18N.en, { supplier_wallboard_entry: 'Supplier board', supplier_wallboard_live: 'Supplier quality board · Live', exit_supplier_wallboard: 'Exit supplier board' });
    Object.assign(I18N.zh, { range_todo: '待办任务' });
    Object.assign(I18N.th, { range_todo: 'งานที่ต้องทำ' });
    Object.assign(I18N.en, { range_todo: 'To-do tasks' });
    Object.assign(I18N.zh, { sync_copy: '已连接 QMS 数据源 · 任务每 10 秒刷新，统计每 30 秒同步。', refresh_every: '任务 10 秒 · 统计 30 秒' });
    Object.assign(I18N.th, { sync_copy: 'เชื่อมต่อ QMS แล้ว · งานรีเฟรชทุก 10 วินาที สถิติซิงค์ทุก 30 วินาที', refresh_every: 'งาน 10 วินาที · สถิติ 30 วินาที' });
    Object.assign(I18N.en, { sync_copy: 'QMS connected · tasks refresh every 10 sec; statistics sync every 30 sec.', refresh_every: 'Tasks 10 sec · Stats 30 sec' });
    Object.assign(I18N.zh, {
      breadcrumb_overview: 'IQC 来料检验', breadcrumb_tasks: '检验任务', breadcrumb_suppliers: '供应商质量', supplier_page_kicker: '供应商质量运营', supplier_page_title: '供应商质量分析', supplier_page_subtitle: '按工厂、月份与 QMS 检验结果全面追踪供应商质量表现。', supplier_kpi_total: '供应商总数', supplier_unit_company: '家', supplier_kpi_total_note: '已纳入本月质量评价', supplier_kpi_average: '平均批次合格率', supplier_kpi_average_note: '按供应商加权计算 · 较上月提升', supplier_kpi_risk: '风险供应商', supplier_kpi_risk_note: '需要重点跟进与改善', supplier_kpi_lots: '本月检验批次', supplier_kpi_lots_note: 'QMS 已完成及在检批次', supplier_detail_title: '供应商质量明细', supplier_detail_subtitle: '按供应商汇总本月来料质量、缺陷率、批次与改进状态', supplier_col_name: '供应商', supplier_col_code: '供应商编码', supplier_col_lots: '检验批次', supplier_col_passrate: '批次合格率', supplier_col_defect: '缺陷率', supplier_col_trend: '月度趋势', supplier_col_status: '质量状态', supplier_status_stable: '稳定', supplier_status_watch: '关注', supplier_status_risk: '高风险', supplier_board_subtitle: '供应商质量排名 · 柱状图可横向滚动，排名列表可纵向滚动'
    });
    Object.assign(I18N.th, {
      breadcrumb_overview: 'ตรวจรับเข้า IQC', breadcrumb_tasks: 'งานตรวจรับเข้า', breadcrumb_suppliers: 'คุณภาพซัพพลายเออร์', supplier_page_kicker: 'การดำเนินงานคุณภาพซัพพลายเออร์', supplier_page_title: 'การวิเคราะห์คุณภาพซัพพลายเออร์', supplier_page_subtitle: 'ติดตามผลคุณภาพซัพพลายเออร์อย่างครบถ้วนตามโรงงาน เดือน และผลการตรวจจาก QMS', supplier_kpi_total: 'จำนวนซัพพลายเออร์', supplier_unit_company: 'ราย', supplier_kpi_total_note: 'รวมในการประเมินคุณภาพเดือนนี้', supplier_kpi_average: 'อัตราผ่านรายล็อตเฉลี่ย', supplier_kpi_average_note: 'คำนวณแบบถ่วงน้ำหนัก · ดีขึ้นจากเดือนก่อน', supplier_kpi_risk: 'ซัพพลายเออร์ความเสี่ยง', supplier_kpi_risk_note: 'ต้องติดตามและปรับปรุงเป็นพิเศษ', supplier_kpi_lots: 'ล็อตตรวจเดือนนี้', supplier_kpi_lots_note: 'ล็อตที่เสร็จแล้วและกำลังตรวจจาก QMS', supplier_detail_title: 'รายละเอียดคุณภาพซัพพลายเออร์', supplier_detail_subtitle: 'สรุปคุณภาพขาเข้า อัตราข้อบกพร่อง จำนวนล็อต และสถานะการปรับปรุงรายซัพพลายเออร์', supplier_col_name: 'ซัพพลายเออร์', supplier_col_code: 'รหัสซัพพลายเออร์', supplier_col_lots: 'ล็อตตรวจ', supplier_col_passrate: 'อัตราผ่านรายล็อต', supplier_col_defect: 'อัตราข้อบกพร่อง', supplier_col_trend: 'แนวโน้มรายเดือน', supplier_col_status: 'สถานะคุณภาพ', supplier_status_stable: 'คงที่', supplier_status_watch: 'ต้องติดตาม', supplier_status_risk: 'ความเสี่ยงสูง', supplier_board_subtitle: 'อันดับคุณภาพซัพพลายเออร์ · เลื่อนกราฟแนวนอนและรายการแนวตั้งได้'
    });
    Object.assign(I18N.en, {
      breadcrumb_overview: 'IQC incoming inspection', breadcrumb_tasks: 'Inspection tasks', breadcrumb_suppliers: 'Supplier quality', supplier_page_kicker: 'Supplier quality operations', supplier_page_title: 'Supplier quality analysis', supplier_page_subtitle: 'Track supplier quality performance comprehensively by plant, month, and QMS inspection results.', supplier_kpi_total: 'Total suppliers', supplier_unit_company: 'suppliers', supplier_kpi_total_note: 'Included in this month’s evaluation', supplier_kpi_average: 'Average batch pass rate', supplier_kpi_average_note: 'Weighted by supplier · improved vs last month', supplier_kpi_risk: 'Risk suppliers', supplier_kpi_risk_note: 'Require focused follow-up and improvement', supplier_kpi_lots: 'Inspection lots this month', supplier_kpi_lots_note: 'Completed and in-progress lots from QMS', supplier_detail_title: 'Supplier quality details', supplier_detail_subtitle: 'Monthly incoming quality, defect rate, lots, and improvement status by supplier', supplier_col_name: 'Supplier', supplier_col_code: 'Supplier code', supplier_col_lots: 'Inspection lots', supplier_col_passrate: 'Batch pass rate', supplier_col_defect: 'Defect rate', supplier_col_trend: 'Monthly trend', supplier_col_status: 'Quality status', supplier_status_stable: 'Stable', supplier_status_watch: 'Watch', supplier_status_risk: 'High risk', supplier_board_subtitle: 'Supplier quality ranking · horizontal chart and vertical list scrolling'
    });

    let locale = 'zh';
    try { const saved = localStorage.getItem('iqc_locale'); if (['zh', 'en', 'th', 'mix', 'en-th'].includes(saved)) locale = saved; } catch {}
    let currentFlowRange = 'today';
    let wallboardPreviousFlowRange = null;
    let sidebarHidden = false;
    let wallboardMode = false;
    let supplierWallboardMode = false;
    const validPages = ['overview', 'suppliers'];
    let currentPage = validPages.includes(window.location.hash.slice(1)) ? window.location.hash.slice(1) : 'overview';
    const nf = new Intl.NumberFormat('en-US');
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
    const getTableRows = () => $$('#iqcTableBody tr[data-status]');

    /* ===================== QMS 数据层 ===================== */
    let qmsLoading = false;
    let loadSeq = 0;
    let factoryRequests = new AbortController();
    let statisticsSnapshot = null, liveSnapshot = null;
    let cloudLiveAt=0,cloudStatisticsAt=0;
    let cloudIntervals={live:10,statistics:30};
    let cloudSourceFailed=false;
    const cloudEnabled=()=>Boolean(window.IQC_RUNTIME?.cloudSync&&!cloudSourceFailed);
    function useDirectQms(error){if(!error?.cloudUnavailable)return false;cloudSourceFailed=true;return true;}
    const cancelledQuery = () => Object.assign(new Error('Query superseded'), {name:'AbortError'});
    function sameRecords(left, right) {
      if (!left || !right || left.length !== right.length) return false;
      const keys = Object.keys(slimRecord({}));
      return left.every((row,index) => keys.every(key => row[key] === right[index][key]));
    }
    let FACTORIES = [];
    let currentFactory = { code: 'STTH', name: '泰国协创' };
    const DASH = {
      records: [], liveTasks: [], today: [], week: [], month: [], prevMonth: [],
      byDate: {}, suppliers: [], inspectors: [], alerts: [],
      flow: { today: { pending: 0, processing: 0, done: 0, overdue: 0 }, week: { pending: 0, processing: 0, done: 0, overdue: 0 }, month: { pending: 0, processing: 0, done: 0, overdue: 0 } },
      pendingTotal: 0, overdueTotal: 0,
      resultStats: { pass: 0, special: 0, fail: 0, total: 0, passRate: 0 }, prevPassRate: null,
      prevResultStats: { pass: 0, special: 0, fail: 0, total: 0, passRate: 0 }, prevSupplierCount: 0
    };

    function pad2(n) { return String(n).padStart(2, '0'); }
    function fmtDate(d) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
    function todayStr() { return fmtDate(new Date()); }
    function daysAgoStr(n) { const d = new Date(); d.setDate(d.getDate() - n); return fmtDate(d); }
    function monthPrefix(offset = 0) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + offset); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`; }

    function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
    async function qmsRequest(url, retry = true, signal = factoryRequests.signal) {
      // 走 Cloudflare Worker 代理：前端只传路径 + 查询参数，凭证保存在服务端 Secrets
      let u;
      try { u = new URL(url); } catch (e) { throw new Error('QMS 请求地址无效'); }
      const path = u.pathname;
      const query = {};
      u.searchParams.forEach((v, k) => { query[k] = v; });
      let lastErr = null;
      const MAX = retry ? 3 : 1;
      for (let attempt = 0; attempt < MAX; attempt++) {
        if (signal.aborted) throw cancelledQuery();
        const controller = new AbortController();
        const cancel = () => controller.abort(); signal.addEventListener('abort',cancel,{once:true});
        const timeout = setTimeout(() => controller.abort(), 30000);
        try {
          const res = await fetch(QMS_CONFIG.proxyUrl + '/api/qms', {
            method: 'POST',
            signal: controller.signal,
            headers: { 'Content-Type': 'application/json', ...(window.IQC_RUNTIME?.authentication ? { 'X-CSRF-Token': window.IQC_RUNTIME.csrfToken } : {}) },
            body: JSON.stringify({ path, query })
          });
          if (res.status === 401 && window.IQC_RUNTIME?.authentication) {
            const failure = await res.clone().json().catch(() => ({}));
            if (failure.error === 'UNAUTHENTICATED') { window.IQCAccount?.expire(); throw new Error('QMS 登录已失效'); }
          }
          // 5xx / 429：代理或服务端繁忙，退避重试
          if (res.status >= 500 || res.status === 429) {
            lastErr = new Error('代理服务繁忙 (' + res.status + ')');
            await sleep(300 * (attempt + 1));
            continue;
          }
          if (!res.ok) throw new Error('QMS HTTP 请求失败 ' + res.status);
          const data = await res.json();
          if (signal.aborted) throw cancelledQuery();
          if (!data || typeof data !== 'object') throw new Error('QMS 响应格式无效');
          if (data.error) throw new Error('QMS 代理请求失败');
          if (data.status != null && String(data.status) !== '200') throw new Error('QMS 请求失败 ' + data.status);
          return data;
        } catch (e) {
          if (signal.aborted) throw cancelledQuery();
          // 业务错误（QMS 返回非 200）不重试，直接抛
          if (e && e.message && String(e.message).indexOf('QMS') === 0) throw e;
          lastErr = e;
          if (attempt < MAX - 1) await sleep(300 * (attempt + 1));
        } finally { clearTimeout(timeout); signal.removeEventListener('abort',cancel); }
      }
      throw lastErr || new Error('QMS 请求失败');
    }

    /* ===================== 工厂管理 ===================== */
    function loadSavedFactory() {
      try {
        const saved = localStorage.getItem('qms_factory');
        if (saved) { const f = JSON.parse(saved); if (f && f.code) currentFactory = { code: f.code, name: f.name || f.code }; }
      } catch (e) {}
    }
    async function loadFactories() {
      try {
        const cached = window.IQC_RUNTIME?.authentication ? null : localStorage.getItem('qms_factories_cache');
        if (cached) { const arr = JSON.parse(cached); if (Array.isArray(arr) && arr.length) { FACTORIES = arr; return; } }
      } catch (e) {}
      try {
        const res = cloudEnabled() ? {data:(await cloudRead('factories')).factories} : await qmsRequest(QMS_CONFIG.dataUrl + '/sys/dict/type/factory');
        if (res && res.data && Array.isArray(res.data)) {
          FACTORIES = res.data.map((f) => ({ code: f.code, name: f.name || f.code }));
          try { if (!window.IQC_RUNTIME?.authentication) localStorage.setItem('qms_factories_cache', JSON.stringify(FACTORIES)); } catch (e) {}
        }
      } catch (e) { if(useDirectQms(e))return loadFactories();console.error('loadFactories', e); }
    }
    function applyFactory() {
      QMS_CONFIG.factoryCode = currentFactory.code;
      QMS_CONFIG.factoryName = currentFactory.name;
      const name = factoryDisplayName(currentFactory.code, currentFactory.name);
      for (const el of [$('#plantName'), $('#plantSub'), $('#wallboardFactory'), $('#wallboardFlowPlant'), ...$$('.factory-name')]) {
        if (!el) continue;
        el.textContent = el.id === 'plantSub' ? `${currentFactory.code} · ${name}` : name;
        el.classList.toggle('factory-brand', true);
      }
    }
    function renderFactoryList() {
      const el = $('#factoryList'); if (!el) return;
      if (!FACTORIES.length) { el.innerHTML = `<div class="settings-hint">${ui('工厂列表加载中…')}</div>`; return; }
      el.innerHTML = FACTORIES.map((f) => {
        const active = f.code === currentFactory.code;
        return `<div class="factory-item ${active ? 'active' : ''}" data-code="${escHtml(f.code)}" role="button" tabindex="0">
          <span class="factory-item-name factory-brand">${escHtml(factoryDisplayName(f.code, f.name))}</span>
          <span class="factory-item-code">${escHtml(f.code)}</span>
          <svg class="factory-item-check" width="16" height="16"><use href="#icon-check"/></svg>
        </div>`;
      }).join('');
    }
    function openSettingsModal() {
      renderFactoryList();
      if (!FACTORIES.length) loadFactories().then(() => renderFactoryList());
      $('#settingsModalBackdrop').classList.add('open');
    }
    function closeSettingsModal() { $('#settingsModalBackdrop').classList.remove('open'); }
    function clearDash() {
      statisticsSnapshot = null; liveSnapshot = null;
      cloudLiveAt=0;cloudStatisticsAt=0;
      DASH.records = []; DASH.liveTasks = []; DASH.today = []; DASH.week = []; DASH.month = []; DASH.prevMonth = [];
      DASH.byDate = {}; DASH.suppliers = []; DASH.inspectors = []; DASH.alerts = [];
      DASH.flow = { today: { pending: 0, processing: 0, done: 0, overdue: 0 }, week: { pending: 0, processing: 0, done: 0, overdue: 0 }, month: { pending: 0, processing: 0, done: 0, overdue: 0 } };
      DASH.pendingTotal = 0; DASH.overdueTotal = 0;
      DASH.resultStats = { pass: 0, special: 0, fail: 0, total: 0, passRate: 0 }; DASH.prevPassRate = null;
    }
    function selectFactory(code) {
      const f = FACTORIES.find((x) => x.code === code);
      if (!f) return;
      if (f.code === currentFactory.code) { closeSettingsModal(); return; }
      factoryRequests.abort(); factoryRequests = new AbortController();
      currentFactory = { code: f.code, name: f.name };
      try { localStorage.setItem('qms_factory', JSON.stringify(currentFactory)); } catch (e) {}
      applyFactory();
      renderFactoryList();
      supplierMonthOffset = 0;
      sbRequestSeq += 1;
      sbTrendSeq += 1;
      sbTrendLoading = false;
      detailTrendSeq += 1;
      sbSuppliersData = []; sbTrend12 = []; sbPrevMap = new Map();
      closeSupplierDetail();
      try { localStorage.removeItem('qms_dash_cache'); } catch (e) {}
      clearDash();
      renderAll();
      closeSettingsModal();
      showToast(ui('已切换到 {name}', {name:factoryDisplayName(f.code,f.name)}));
      loadDashboardData();
    }

    function qmsSelectPageUrl(searchParams, pageSize = 2000, pageNum = 1, sort = 'create_date', order = 'desc') {
      const sp = new URLSearchParams();
      sp.set('pageSize', String(pageSize)); sp.set('pageNum', String(pageNum));
      if (sort) sp.set('sort', sort);
      if (order) sp.set('order', order);
      Object.entries(searchParams || {}).forEach(([k, v]) => { if (v !== null && v !== undefined && v !== '') sp.set('searchParams[' + k + ']', v); });
      return QMS_CONFIG.supplierQualityUrl + '/iqc/documents/selectPage?' + sp.toString();
    }
    async function qmsSelectAll(searchParams, pageSize = 2000) {
      const signal = factoryRequests.signal;
      const all = [];
      let pageNum = 1;
      let previousPage = null;
      while (true) {
        const res = await qmsRequest(qmsSelectPageUrl(searchParams, pageSize, pageNum), true, signal);
        if (signal.aborted) throw cancelledQuery();
        const d = res.data || {};
        const rows = d.resultData;
        const total = Number(d.total);
        if (!Array.isArray(rows) || d.total == null || !Number.isSafeInteger(total) || total < 0) {
          throw new Error('QMS 分页响应格式无效');
        }
        const fingerprint = JSON.stringify(rows);
        if ((!rows.length && all.length < total) || (rows.length && fingerprint === previousPage)) {
          throw new Error('QMS 分页数据不完整，请重试');
        }
        previousPage = fingerprint;
        all.push(...rows);
        if (all.length >= total) break;
        if (pageNum >= 1000) throw new Error('QMS 分页超过安全上限');
        pageNum += 1;
      }
      return all;
    }
    async function qmsCount(searchParams) {
      const res = await qmsRequest(qmsSelectPageUrl(searchParams, 1, 1));
      const total = res.data && res.data.total;
      if (total == null || !Number.isSafeInteger(Number(total)) || Number(total) < 0) throw new Error('QMS 计数响应格式无效');
      return Number(total);
    }

    function cleanSupplierName(name) {
      const s = String(name || '').trim();
      const i = s.indexOf('_');
      return i > 0 ? s.slice(0, i) : s;
    }
    function escHtml(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function fmtQty(n) { return nf.format(Math.round(Number(n) || 0)); }
    function parseTotalHours(tt) {
      if (!tt) return null;
      const m = String(tt).match(/(\d+)天(?:(\d+)时)?(?:(\d+)分)?/);
      if (!m) return null;
      return (parseInt(m[1]) || 0) * 24 + (parseInt(m[2]) || 0) + (parseInt(m[3]) || 0) / 60;
    }
    function mapStatus(r) {
      const s = r.inspectionStatus;
      if (s === '2') return { key: 'overdue', i18n: 'status_overdue', label: t('status_overdue') };
      if (s === '0') {
        // 24 小时时效：进行中但已超 24 小时 -> 超时未完成
        const h = parseTotalHours(r.totalTime);
        if ((h !== null && h >= 24) || (r.createDate && r.createDate < daysAgoStr(1))) {
          return { key: 'overdue', i18n: 'status_overdue', label: t('status_overdue') };
        }
        if (['组长确认', '配置模板'].includes(r.taskName)) return { key: 'pending', i18n: 'status_pending', label: t('status_pending') };
        return { key: 'processing', i18n: 'status_processing', label: t('status_processing') };
      }
      return { key: 'done', i18n: 'status_done', label: t('status_done') };
    }
    function mapResult(r) {
      if (r.inspectionStatus === '0') return { key: 'processing', i18n: 'result_processing', label: t('result_processing') };
      const res = r.syncInspectionResultName;
      if (res === '合格') return { key: 'pass', i18n: 'result_pass', label: t('result_pass') };
      if (res === '退货') return { key: 'fail', i18n: 'result_fail', label: t('result_fail') };
      if (res === '特采') return { key: 'special', i18n: 'result_special', label: t('result_special') };
      return { key: 'pending', i18n: 'result_pending', label: t('result_pending') };
    }

    /* ===================== 聚合 ===================== */
    function computeFlow(records) {
      const f = { pending: 0, processing: 0, done: 0, overdue: 0 };
      records.forEach((r) => {
        const s = mapStatus(r).key;
        if (s === 'pending') f.pending += 1;
        else if (s === 'processing') f.processing += 1;
        else if (s === 'overdue') f.overdue += 1;
        else f.done += 1;
      });
      return f;
    }
    function computeResultStats(records) {
      const s = { pass: 0, special: 0, fail: 0, total: 0, passRate: 0 };
      records.forEach((r) => {
        const res = r.syncInspectionResultName;
        if (res === '合格') s.pass += 1; else if (res === '退货') s.fail += 1; else if (res === '特采') s.special += 1;
      });
      s.total = s.pass + s.special + s.fail;
      s.passRate = s.total > 0 ? (s.pass / s.total * 100) : 0;
      return s;
    }
    function computeSuppliers(records) {
      const map = new Map();
      records.forEach((r) => {
        // 分组键对齐 QMS 官方口径：supplierName（供应商_料号，如"路菲电子_RMBM60"）
        const rawName = r.supplierName || '';
        const key = rawName || r.supplierCode || '未知';
        if (!map.has(key)) {
          map.set(key, { code: key, supplierCode: r.supplierCode || '', name: cleanSupplierName(rawName) || key, rawName: key, batches: 0, pass: 0, fail: 0, special: 0 });
        }
        const e = map.get(key);
        e.batches += 1;
        const res = r.syncInspectionResultName;
        if (res === '合格') e.pass += 1; else if (res === '退货') e.fail += 1; else if (res === '特采') e.special += 1;
      });
      return Array.from(map.values()).map((e) => {
        const total = e.pass + e.fail + e.special;
        // 批次合格率 = 合格 / 总批次（特采、退货均不计合格），对齐 QMS batchPassRates
        const rate = total > 0 ? (e.pass / total * 100) : 0;
        // 不合格批次数 = 退货 + 特采，用于倒数排名
        const nonconforming = e.fail + e.special;
        return { ...e, total, nonconforming, rate, score: rate.toFixed(1) + '%', raw: rate };
      }).sort((a, b) => (b.nonconforming - a.nonconforming) || (b.rate - a.rate));
    }
    function computeInspectors(records) {
      const map = new Map();
      records.forEach((r) => { const n = r.inspectorName || '未分配'; map.set(n, (map.get(n) || 0) + 1); });
      return Array.from(map.entries()).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
    }
    function computeAlerts() {
      const alerts = [];
      DASH.liveTasks.filter((r) => mapStatus(r).key === 'overdue').forEach((r) => {
        alerts.push({ type: 'danger', titleKey: 'alert_overdue', copy: `${r.orderNumber} · ${cleanSupplierName(r.supplierName)} · ${r.totalTime || '超时'}` });
      });
      const urgentPending = DASH.liveTasks.filter((r) => r.expeditedFlagName === '是' && r.inspectionStatus === '0' && ['组长确认', '配置模板'].includes(r.taskName));
      if (urgentPending.length) alerts.push({ type: 'warn', titleKey: 'alert_urgent', copy: ui('{value} 批等待检验员接单', {value:urgentPending.length}) });
      DASH.month.filter((r) => r.syncInspectionResultName === '退货').forEach((r) => {
        alerts.push({ type: 'info', titleKey: 'alert_fail', copy: `${cleanSupplierName(r.supplierName)} · ${r.materialNumber} · ${t('result_fail')}` });
      });
      return alerts;
    }

    /* ===================== 渲染 ===================== */
    function computeTableRows() {
      const range = $('#rangeFilter').value;
      const status = $('#statusFilter').value;
      const query = $('#globalSearch').value.trim().toLowerCase();
      // Standard task view shows unfinished work; the wallboard intentionally cycles the full QMS task set.
      let rows = wallboardMode
        ? [...DASH.records]
        : applyRangeFilter(DASH.liveTasks, range).filter((r) => r.inspectionStatus === '0' || r.inspectionStatus === '2');
      // A wallboard always cycles the complete QMS task set; hidden page filters must not truncate it.
      if (!wallboardMode && status !== 'all') rows = rows.filter((r) => mapStatus(r).key === status);
      if (!wallboardMode && urgentOnly) rows = rows.filter((r) => r.expeditedFlagName === '是');
      if (!wallboardMode && query) {
        rows = rows.filter((r) => {
          const name = r.materialName || '';
          const s = [r.orderNumber, r.materialNumber, name, r.materialCategory, ui(r.materialCategory || ''), QMS_CONFIG.factoryName, factoryDisplayName(QMS_CONFIG.factoryCode, QMS_CONFIG.factoryName), r.supplierName, r.supplierCode, r.taskName, ui(r.taskName || '')].join(' ').toLowerCase();
          return s.includes(query);
        });
      }
      if (tableSort) {
        const { type, direction } = tableSort;
        rows.sort((a, b) => {
          let av = '', bv = '';
          if (type === 'id') { av = a.orderNumber || ''; bv = b.orderNumber || ''; }
          if (type === 'part') { av = a.materialNumber || ''; bv = b.materialNumber || ''; }
          if (type === 'qty') { av = Number(a.qty) || 0; bv = Number(b.qty) || 0; }
          if (type === 'date') { av = a.createDate || ''; bv = b.createDate || ''; }
          return (av > bv ? 1 : av < bv ? -1 : 0) * direction;
        });
      }
      return rows;
    }
    function rowHtml(r) {
      const st = mapStatus(r), res = mapResult(r);
      const urgent = r.expeditedFlagName === '是' ? '1' : '0';
      const name = r.materialName || '';
      const supplier = cleanSupplierName(r.supplierName), code = r.supplierCode || '';
      const factory = factoryDisplayName(QMS_CONFIG.factoryCode, QMS_CONFIG.factoryName);
      const search = [r.orderNumber, r.materialNumber, name, r.materialCategory, ui(r.materialCategory || ''), QMS_CONFIG.factoryName, factory, r.supplierName, code].join(' ');
      return `<tr data-status="${st.key}" data-urgent="${urgent}" data-id="${escHtml(r.orderNumber)}" data-search="${escHtml(search)}">
        <td><span class="id-link mono">${escHtml(r.orderNumber)}</span></td>
        <td class="mono">${escHtml(r.materialNumber)}</td>
        <td title="${escHtml(name)}"><span class="material-name">${escHtml(name)}</span></td>
        <td>${escHtml(ui(r.materialCategory || ''))}</td>
        <td><span class="factory-cell factory-brand" title="${escHtml(factory)}">${escHtml(factory)}</span></td>
        <td class="supplier-cell"><strong>${escHtml(supplier)}</strong><small>${escHtml(code)}</small></td>
        <td class="wallboard-only-col">${escHtml(code)}</td>
        <td class="qty">${fmtQty(r.qty)}</td>
        <td><span class="tag ${urgent === '1' ? 'yes' : 'no'}" data-i18n="${urgent === '1' ? 'yes' : 'no'}">${urgent === '1' ? t('yes') : t('no')}</span></td>
        <td class="mono">${escHtml(r.createDate || '')}</td>
        <td>${escHtml(r.inspectorName || '—')}</td>
        <td>${escHtml(ui(r.taskName || ''))}</td>
        <td><span class="status-pill ${st.key}" data-i18n="${st.i18n}">${st.label}</span></td>
        <td><span class="status-pill ${res.key}" data-i18n="${res.i18n}">${res.label}</span></td>
        <td><button class="action-btn detail-btn" title="${ui('View')}"><svg width="13" height="13"><use href="#icon-external"/></svg></button></td>
      </tr>`;
    }
    function renderTableRows(resetScroll = false) {
      const previous = !resetScroll && tableScroller?.position?.();
      const anchor = previous ? tableRows[previous.index]?.orderNumber : null;
      stopTableAutoScroll();
      tableRows = computeTableRows();
      const total = tableRows.length;
      const totalPages = Math.max(1, Math.ceil(total / TABLE_PAGE_SIZE));
      // The standard overview is paginated; the wallboard recycles all filtered tasks.
      if (tablePage > totalPages) tablePage = totalPages; if (tablePage < 1) tablePage = 1;
      const rows = wallboardMode ? tableRows.slice(0, 1) : tableRows.slice((tablePage - 1) * TABLE_PAGE_SIZE, tablePage * TABLE_PAGE_SIZE);
      const body = $('#iqcTableBody');
      body.innerHTML = rows.map(rowHtml).join('') + `<tr class="empty-row" id="emptyRow"><td colspan="15"><span data-i18n="empty_state">${t('empty_state')}</span></td></tr>`;
      $('#visibleCount').textContent = total;
      $('#wallboardTaskCount').textContent = nf.format(total);
      const pageRange = $('#pageRange');
      if (pageRange) {
        if (wallboardMode && total > 0) {
          pageRange.textContent = ' · ' + ui('全部任务循环滚动');
        } else if (total > 0) {
          const start = (tablePage - 1) * TABLE_PAGE_SIZE + 1;
          const end = Math.min(tablePage * TABLE_PAGE_SIZE, total);
          pageRange.textContent = ' · ' + ui('正在显示 {start}-{end} / {total}', {start, end, total});
        } else {
          pageRange.textContent = '';
        }
      }
      $('#emptyRow').style.display = rows.length ? 'none' : 'table-row';
      const pag = $('#tablePagination');
      if (pag) {
        {
          pag.style.display = wallboardMode ? 'none' : 'flex';
          $('#pageInfo').textContent = `${tablePage} / ${totalPages}`;
          $('#prevPageBtn').disabled = tablePage <= 1;
          $('#nextPageBtn').disabled = tablePage >= totalPages;
        }
      }
      if (wallboardMode) {
        const index = anchor ? tableRows.findIndex(row => row.orderNumber === anchor) : -1;
        startTableAutoScroll(index >= 0 ? { initialIndex: index, initialOffset: previous.offset } : {});
      }
    }
    function gotoPage(p) {
      tablePage = p;
      renderTableRows();
    }
    function applyRangeFilter(records, range) {
      const today = todayStr();
      if (range === 'todo') return records.filter((r) => r.inspectionStatus === '0' || r.inspectionStatus === '2');
      if (range === 'week') return records.filter((r) => (r.createDate || '') >= daysAgoStr(6));
      if (range === 'month') return records.filter((r) => (r.createDate || '').startsWith(monthPrefix(0)));
      if (range === 'custom') {
        const s = $('#dateStart').value, e = $('#dateEnd').value;
        return records.filter((r) => {
          const d = r.createDate || '';
          if (s && d < s) return false;
          if (e && d > e) return false;
          return true;
        });
      }
      return records.filter((r) => r.createDate === today);
    }
    async function loadDateRange(start, end) {
      if (!start && !end) return;
      const sp = { factoryCode: QMS_CONFIG.factoryCode };
      if (start) sp.createDateStart = start;
      if (end) sp.createDateEnd = end;
      const fetched = await qmsSelectAll(sp);
      const map = new Map(DASH.records.map((r) => [r.orderNumber, r]));
      fetched.forEach((r) => { if (r.orderNumber) map.set(r.orderNumber, r); });
      DASH.records = Array.from(map.values()).sort((a, b) => (b.createDate || '').localeCompare(a.createDate || ''));
    }

    function renderPendingKpis() {
      $('#kpiPending').innerHTML = `${DASH.pendingTotal}<small data-i18n="unit_lot">${t('unit_lot')}</small>`;
      const urgent = DASH.liveTasks.filter(row => row.expeditedFlagName === '是' && row.inspectionStatus === '0').length;
      $('#kpiPendingFoot').innerHTML = `${urgent} <span data-i18n="unit_urgent">${t('unit_urgent')}</span>`;
      $('#kpiOverdue').innerHTML = `${DASH.overdueTotal}<small data-i18n="unit_lot">${t('unit_lot')}</small>`;
      $('#kpiOverdueFoot').textContent = '—';
    }
    function renderKpis() {
      const today = DASH.today;
      const urgentToday = today.filter((r) => r.expeditedFlagName === '是').length;
      const prevToday = DASH.byDate[daysAgoStr(1)] || [];
      const rs = DASH.resultStats, pr = DASH.prevPassRate;
      $('#kpiIncoming').innerHTML = `${today.length}<small data-i18n="unit_lot">${t('unit_lot')}</small>`;
      if (prevToday.length) {
        const d = (today.length - prevToday.length) / prevToday.length * 100;
        $('#kpiIncomingFoot').textContent = (d >= 0 ? '↗ ' : '↘ ') + Math.abs(d).toFixed(1) + '%';
        $('#kpiIncomingFoot').className = d >= 0 ? 'trend-up' : 'trend-down';
      } else {
        $('#kpiIncomingFoot').textContent = '—';
        $('#kpiIncomingFoot').className = 'trend-flat';
      }
      $('#kpiPending').innerHTML = `${DASH.pendingTotal}<small data-i18n="unit_lot">${t('unit_lot')}</small>`;
      const urgentPending = DASH.liveTasks.filter((r) => r.expeditedFlagName === '是' && r.inspectionStatus === '0').length;
      $('#kpiPendingFoot').innerHTML = `${urgentPending} <span data-i18n="unit_urgent">${t('unit_urgent')}</span>`;
      $('#kpiOverdue').innerHTML = `${DASH.overdueTotal}<small data-i18n="unit_lot">${t('unit_lot')}</small>`;
      $('#kpiOverdueFoot').textContent = '—';
      $('#kpiPassrate').innerHTML = `${rs.total ? rs.passRate.toFixed(1) : '—'}<small>%</small>`;
      if (pr !== null) { const d = rs.passRate - pr; $('#kpiPassrateFoot').textContent = (d >= 0 ? '↗ ' : '↘ ') + Math.abs(d).toFixed(1) + '%'; $('#kpiPassrateFoot').className = d >= 0 ? 'trend-up' : 'trend-down'; }
      else { $('#kpiPassrateFoot').textContent = '—'; }
      $('#kpiUrgent').innerHTML = `${urgentToday}<small data-i18n="unit_lot">${t('unit_lot')}</small>`;
      $('#kpiUrgentFoot').textContent = today.length ? (urgentToday / today.length * 100).toFixed(1) + '%' : '0%';
    }

    function donutSegments(values, colors) {
      const total = values.reduce((sum, value) => sum + value, 0);
      if (!total) return '<circle cx="50" cy="50" r="43.5" fill="none" stroke="#e4eaf2" stroke-width="13"/>';
      let offset = 0;
      return values.map((value, index) => {
        if (!value) return '';
        const size = value / total * 100;
        const circle = `<circle cx="50" cy="50" r="43.5" fill="none" stroke="${colors[index]}" stroke-width="13" pathLength="100" stroke-dasharray="${size} ${100 - size}" stroke-dashoffset="${-offset}"/>`;
        offset += size;
        return circle;
      }).join('');
    }
    function setFlowRange(range) {
      currentFlowRange = range;
      // The incoming wallboard cycles every QMS task, so its status summary must
      // use the same complete record set instead of the dashboard date range.
      const data = wallboardMode
        ? computeFlow(DASH.records)
        : (DASH.flow[range] || { pending: 0, processing: 0, done: 0, overdue: 0 });
      const total = data.pending + data.processing + data.done + data.overdue;
      $('#flowTotal').textContent = nf.format(total);
      $('#flowPending').textContent = nf.format(data.pending);
      $('#flowProcessing').textContent = nf.format(wallboardMode ? data.pending + data.processing : data.processing);
      $('#flowDone').textContent = nf.format(data.done);
      $('#flowOverdue').textContent = nf.format(data.overdue);
      $('#wallboardProcessing').textContent = nf.format(data.pending + data.processing);
      $('#wallboardOverdue').textContent = nf.format(data.overdue);
      $('#wallboardCompleted').textContent = nf.format(data.done);
      $('#wallboardProgress').textContent = `${nf.format(data.pending + data.processing)} / ${nf.format(total)} ${t('批')}`;
      $('.donut-core span').textContent = wallboardMode ? t('当日检验任务') : t('unit_lot_full');
      const statusValues = wallboardMode
        ? [data.pending + data.processing, data.overdue, data.done]
        : [data.pending, data.processing, data.done, data.overdue];
      const statusColors = wallboardMode
        ? [WALLBOARD_COLORS.blue, WALLBOARD_COLORS.red, WALLBOARD_COLORS.green]
        : [WALLBOARD_COLORS.blue, WALLBOARD_COLORS.orange, WALLBOARD_COLORS.green, WALLBOARD_COLORS.red];
      $('#flowDonut .donut-segments').innerHTML = donutSegments(statusValues, statusColors);
      const now = new Date(); const p = (n) => String(n).padStart(2, '0');
      const timeStr = `${p(now.getHours())}:${p(now.getMinutes())}`;
      $('.donut-caption').textContent = wallboardMode
        ? ''
        : ui('累计送检 · 截止 {time}', {time:timeStr});
      $$('[data-range]').forEach((b) => b.classList.toggle('active', b.dataset.range === range));
    }

    function renderTrend() {
      const days = []; for (let i = 6; i >= 0; i--) days.push(daysAgoStr(i));
      const pts = days.map((d) => {
        const recs = DASH.byDate[d] || [];
        const rs = computeResultStats(recs);
        return { d, passRate: rs.total ? rs.passRate : null, lots: recs.length };
      });
      const valid = pts.filter((p) => p.passRate !== null);
      const avg = valid.length ? valid.reduce((a, b) => a + b.passRate, 0) / valid.length : 0;
      $('#trendNumber').textContent = (avg ? avg.toFixed(1) : '—') + '%';
      const L = 30, R = 685, T = 20, B = 125;
      const max = 100;
      let min = valid.length ? Math.floor(Math.min(...valid.map((p) => p.passRate)) - 2) : 88;
      if (max - min < 4) min = max - 4;
      if (min < 0) min = 0;
      const xFor = (i) => L + (i / 6) * (R - L);
      const yFor = (v) => T + (1 - (v - min) / (max - min)) * (B - T);
      const linePts = pts.map((p, i) => ({ x: xFor(i), y: p.passRate !== null ? yFor(p.passRate) : null }));
      const pts2 = linePts.filter((c) => c.y !== null);
      let lineD = '', areaD = '';
      if (pts2.length) {
        lineD = pts2.map((c, i) => `${i ? 'L' : 'M'}${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
        areaD = `M${pts2[0].x.toFixed(1)} ${B} L` + pts2.map((c) => `${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' L ') + ` L${pts2[pts2.length - 1].x.toFixed(1)} ${B} Z`;
      }
      const circles = pts2.map((c) => `<circle class="point" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3.5"/>`).join('');
      const gridVals = [max, max - (max - min) / 3, max - 2 * (max - min) / 3, min];
      const grid = gridVals.map((v) => `<line class="grid" x1="${L}" y1="${yFor(v).toFixed(1)}" x2="${R}" y2="${yFor(v).toFixed(1)}"/>`).join('');
      const labels = gridVals.map((v) => `<text class="axis-label" x="0" y="${(yFor(v) + 3).toFixed(1)}">${v.toFixed(0)}%</text>`).join('');
      $('#iqcTrendChart').innerHTML = `${grid}${labels}<path class="area" d="${areaD}"/><path class="line" d="${lineD}"/>${circles}`;
      $('#iqcTrendFoot').innerHTML = days.map((d) => `<span>${d.slice(5)}</span>`).join('');
      const note = $('#trendNote span');
      if (note) {
        if (valid.length >= 2) note.textContent = ui('近 7 日 {days} 天有数据 · 均值 {rate}%', {days:valid.length,rate:avg.toFixed(1)});
        else if (valid.length === 1) note.textContent = ui('仅 {date} 有数据 · {rate}%', {date:valid[0].d.slice(5),rate:valid[0].passRate.toFixed(1)});
        else note.textContent = ui('近 7 日暂无送检数据');
      }
    }

    function renderResultStats() {
      const rs = DASH.resultStats;
      $('#resultTotal').textContent = nf.format(rs.total);
      const total = rs.total || 1;
      const p = rs.pass / total * 100, s = rs.special / total * 100, f = rs.fail / total * 100;
      const wallboardTitle = $('#wallboardResultTitle');
      if (wallboardTitle) wallboardTitle.textContent = t('result_title');
      const wallboardMonth = $('#wallboardResultMonth');
      if (wallboardMonth) {
        wallboardMonth.textContent = supplierMonthLabel(0);
      }
      $('#wallboardResultBatchTotal').textContent = `${nf.format(rs.total)} ${t('批')}`;
      const wallboardBars = $('#wallboardResultBars');
      if (wallboardBars) {
        const maxCount = Math.max(rs.pass, rs.special, rs.fail, 0);
        const rawStep = Math.max(1, maxCount / 3);
        const magnitude = 10 ** Math.floor(Math.log10(rawStep));
        const normalized = rawStep / magnitude;
        const step = (normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10) * magnitude;
        const axisMax = step * 3;
        const baseline = 250, plotHeight = 180;
        const ticks = Array.from({ length: 4 }, (_, index) => index * step);
        const entries = [
          { label: t('result_pass'), count: rs.pass, x: 125, color: 'pass' },
          { label: t('result_special'), count: rs.special, x: 264, color: 'special' },
          { label: ui('退货'), count: rs.fail, x: 403, color: 'fail' }
        ];
        const grids = ticks.map((value, index) => {
          const y = baseline - index * plotHeight / 3;
          return `<line class="wallboard-result-grid" x1="54" y1="${y}" x2="510" y2="${y}"/><text class="wallboard-result-axis" x="49" y="${y + 4}" text-anchor="end">${nf.format(value)}</text>`;
        }).join('');
        const svgLabel = (label, x, y, className, anchor = '') => {
          const lines = locale === 'en-th' ? label.split(' · ') : [label];
          return `<text class="${className}" x="${x}" y="${y}"${anchor ? ` text-anchor="${anchor}"` : ''}>${lines.map((line, index) => `<tspan x="${x}" dy="${index ? 14 : 0}">${escHtml(line)}</tspan>`).join('')}</text>`;
        };
        const bars = entries.map((entry) => {
          const height = axisMax ? entry.count / axisMax * plotHeight : 0;
          const top = baseline - height;
          const labelY = height > 32 ? top + 22 : Math.max(66, top - 7);
          const label = entry.color === 'pass' && height > 40
            ? `<text class="wallboard-result-pass-label" x="171" y="${labelY}" text-anchor="middle">${nf.format(entry.count)}</text>`
            : `<text class="wallboard-result-value" x="${entry.x + 46}" y="${labelY}" text-anchor="middle">${nf.format(entry.count)}</text>`;
          return `<rect class="wallboard-result-bar-${entry.color}" x="${entry.x}" y="${top}" width="92" height="${Math.max(entry.count ? 6 : 0, height)}" rx="${height > 9 ? 4 : 3}"/>${label}${svgLabel(entry.label, entry.x + 46, 277, 'wallboard-result-name', 'middle')}`;
        }).join('');
        const key = [
          { y: 82, name: t('result_pass'), color: 'pass' },
          { y: 102, name: t('result_special'), color: 'special' },
          { y: 122, name: ui('退货'), color: 'fail' }
        ].map((entry, index) => {
          const y = entry.y + (locale === 'en-th' ? index * 12 : 0);
          return `<circle class="wallboard-result-key-dot ${entry.color}" cx="500" cy="${y - 3}" r="4"/>${svgLabel(entry.name, 510, y, 'wallboard-result-axis')}`;
        }).join('');
        wallboardBars.innerHTML = `<svg class="wallboard-result-chart" viewBox="0 0 620 300" preserveAspectRatio="none" role="img" aria-label="${escHtml(ui('检验结果统计图'))}">${grids}${bars}${key}</svg>`;
      }
      $('#resultDonut .donut-segments').innerHTML = donutSegments([rs.pass, rs.special, rs.fail], ['var(--green)', 'var(--amber)', 'var(--red)']);
      $('#resultLegend').innerHTML = `
        <div class="result-row"><i class="result-mark green"></i><span data-i18n="result_pass">${t('result_pass')}</span><strong>${nf.format(rs.pass)}</strong><small>${(p).toFixed(1)}%</small></div>
        <div class="result-row"><i class="result-mark amber"></i><span data-i18n="result_special">${t('result_special')}</span><strong>${nf.format(rs.special)}</strong><small>${(s).toFixed(1)}%</small></div>
        <div class="result-row"><i class="result-mark red"></i><span data-i18n="result_fail">${t('result_fail')}</span><strong>${nf.format(rs.fail)}</strong><small>${(f).toFixed(1)}%</small></div>`;
      $('#resultPassRate').textContent = (rs.total ? rs.passRate.toFixed(1) : '—') + '%';
    }

    function renderInspectors() {
      const list = DASH.inspectors;
      const columns = list.length <= 6 ? 1 : list.length <= 16 ? 2 : 3;
      $('#inspectorColumns').style.setProperty('--inspector-columns', columns);
      $('#inspectorColumns').style.setProperty('--inspector-rows', Math.max(1, Math.ceil(list.length / columns)));
      $('#inspectorTotal').textContent = nf.format(list.reduce((a, b) => a + b.count, 0));
      const wallboardBars = $('#wallboardInspectorBars');
      const visibleInspectors = list.slice(0, 7);
      const inspectorTotal = list.reduce((total, entry) => total + entry.count, 0);
      $('#wallboardInspectorTotal').textContent = `${nf.format(inspectorTotal)} ${t('批')}`;
      $('#wallboardInspectorCount').textContent = ui('{count} 位检验员', { count: visibleInspectors.length });
      if (wallboardBars) {
        if (!visibleInspectors.length) {
          wallboardBars.innerHTML = `<div class="wallboard-inspector-empty">${ui('暂无待检任务')}</div>`;
        } else {
          const maxCount = visibleInspectors[0].count || 1;
          const axisMax = Math.max(120, Math.ceil(maxCount * 1.2 / 30) * 30);
          const axisLeft = 125, plotWidth = 450, axisBottom = 262;
          const ticks = Array.from({ length: 5 }, (_, index) => index * axisMax / 4);
          const grid = ticks.map((value, index) => {
            const x = axisLeft + index * plotWidth / 4;
            return `<line class="wallboard-inspector-grid" x1="${x}" y1="18" x2="${x}" y2="${axisBottom}"/><text class="wallboard-inspector-axis" x="${x}" y="286" text-anchor="middle">${nf.format(value)}</text>`;
          }).join('');
          const rows = visibleInspectors.map((entry, index) => {
            const name = entry.name === '未分配' ? ui('未分配') : entry.name;
            const centerY = visibleInspectors.length === 1 ? 140 : 30 + index * (220 / (visibleInspectors.length - 1));
            const barWidth = Math.max(0, entry.count / axisMax * plotWidth);
            return `<text class="wallboard-inspector-name" x="4" y="${centerY + 4}" title="${escHtml(name)}">${escHtml(name)}</text><rect class="wallboard-inspector-bar" x="${axisLeft}" y="${centerY - 12}" width="${barWidth.toFixed(2)}" height="24" rx="4"/><text class="wallboard-inspector-value" x="${Math.min(609, axisLeft + barWidth + 8)}" y="${centerY + 4}">${nf.format(entry.count)}</text>`;
          }).join('');
          wallboardBars.innerHTML = `<svg class="wallboard-inspector-chart" viewBox="0 0 620 300" preserveAspectRatio="none" role="img" aria-label="${escHtml(ui('检验员待检批次排行'))}">${grid}${rows}</svg>`;
        }
      }
      if (!list.length) { $('#inspectorColumns').innerHTML = `<div style="color:var(--muted);font-size: 12px;align-self:center">${ui('暂无待检任务')}</div>`; $('#capacityValue').textContent = '0%'; return; }
      const max = list[0].count || 1;
      $('#inspectorColumns').innerHTML = list.map(e => `<div class="inspector-column"><strong>${e.count}</strong><i style="--share:${e.count / max * 100}%" aria-hidden="true"></i><span title="${escHtml(e.name === '未分配' ? ui('未分配') : e.name)}">${escHtml(e.name === '未分配' ? ui('未分配') : e.name)}</span></div>`).join('');
      $('#capacityValue').textContent = (list.reduce((a, b) => a + b.count, 0) / (list.length * max) * 100).toFixed(1) + '%';
    }

    /* ===================== 供应商质量看板 ===================== */
    const SB_TARGET = 98.5;
    const SB_MIN_SAMPLE = 5;
    let sbPeriod = 'month';
    let sbSelectedSupplier = null;
    let sbTrend12 = [];
    let sbSuppliersData = [];
    let sbPrevMap = new Map();
    let sbCategories = [];
    const sbCharts = {};
    const sbChartRoots = new WeakMap();
    const sbChartSizeTargets = new WeakSet();
    let sbChartSizeObserver = null;

    function setChartOption(chart, option) {
      chart.setOption({ ...option, animation: !(wallboardMode || supplierWallboardMode), animationDuration: 200 }, { notMerge: true, lazyUpdate: true });
    }

    function releaseSbChart(key) {
      const chart = sbCharts[key];
      delete sbCharts[key];
      if (chart && !chart.isDisposed?.()) chart.dispose();
    }
    function setSbChartMessage(key, el, title, subtitle = '') {
      // Dispose before replacing the renderer's DOM, including the wallboard ranking.
      releaseSbChart(key);
      el.innerHTML = sbEmptyHtml(title, subtitle);
    }
    function ensureSbChart(key, el) {
      const chart = sbCharts[key], root = chart && sbChartRoots.get(chart);
      const hasMessage = el.querySelector('.sb-empty, .wallboard-rank-empty');
      if (chart && (chart.isDisposed?.() || (chart.getDom && chart.getDom() !== el) || (root && !el.contains(root)) || hasMessage)) releaseSbChart(key);
      if (hasMessage) el.replaceChildren();
      if (!sbCharts[key]) {
        sbCharts[key] = echarts.init(el);
        sbChartRoots.set(sbCharts[key], el.firstElementChild || null);
      }
      if (typeof ResizeObserver !== 'undefined' && !sbChartSizeTargets.has(el)) {
        if (!sbChartSizeObserver) sbChartSizeObserver = new ResizeObserver(scheduleChartResize);
        sbChartSizeObserver.observe(el);
        sbChartSizeTargets.add(el);
      }
      return sbCharts[key];
    }

    function monthRange(offset) {
      const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + offset);
      const start = fmtDate(d);
      const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
      return { start, end: fmtDate(end) };
    }
    function sbEmptyHtml(title, sub) {
      return `<div class="sb-empty"><strong>${escHtml(title)}</strong><span>${escHtml(sub)}</span></div>`;
    }

    // 供应商聚合（含环比、风险、物料类别、最近批次日期）
    function computeSbSuppliers(records) {
      const map = new Map();
      records.forEach((r) => {
        const rawName = r.supplierName || '';
        const key = rawName || r.supplierCode || '未知';
        if (!map.has(key)) map.set(key, { code: key, supplierCode: r.supplierCode || '', name: cleanSupplierName(rawName) || key, rawName: key, batches: 0, pass: 0, fail: 0, special: 0, _cats: new Set(), recent: '' });
        const e = map.get(key);
        e.batches += 1;
        const res = r.syncInspectionResultName;
        if (res === '合格') e.pass += 1; else if (res === '退货') e.fail += 1; else if (res === '特采') e.special += 1;
        if (r.materialCategory) e._cats.add(r.materialCategory);
        if ((r.createDate || '') > (e.recent || '')) e.recent = r.createDate || '';
      });
      return Array.from(map.values()).map((e) => {
        const total = e.pass + e.fail + e.special;
        const rate = total > 0 ? (e.pass / total * 100) : null;
        const nonconforming = e.fail + e.special;
        const insufficient = e.batches < SB_MIN_SAMPLE;
        const prevRate = sbPrevMap.has(e.code) ? sbPrevMap.get(e.code) : null;
        const delta = (rate !== null && prevRate !== null) ? (rate - prevRate) : null;
        const categories = Array.from(e._cats || []);
        const obj = { ...e, categories, total, nonconforming, rate, raw: rate === null ? 0 : rate, score: rate === null ? ui('无数据') : rate.toFixed(1) + '%', insufficient, delta };
        delete obj._cats;
        obj.risk = sbRiskInfo(obj); obj.riskLocale = locale; // 预计算风险，避免渲染时对 200+ 供应商重复计算
        return obj;
      }).sort((a, b) => (b.nonconforming - a.nonconforming) || (a.rate - b.rate) || (b.batches - a.batches));
    }

    function sbRiskInfo(s) {
      if (s && s.risk && s.riskLocale === locale) return s.risk; // 预计算缓存命中
      const reasons = [];
      let level = 'normal';
      if (s.insufficient) {
        level = 'insufficient';
        reasons.push(ui('检验批次不足 5 批，暂不参与正式排名'));
      } else {
        if (s.rate === null) { level = 'insufficient'; reasons.push(ui('无检验结果')); }
        else {
          if (s.rate < 90 || s.fail >= 2 || (s.fail === 1 && s.batches <= 2)) level = 'high';
          else if (s.rate < SB_TARGET || (s.delta !== null && s.delta < -2) || (s.total > 0 && s.special / s.total > 0.15)) level = 'mid';
          if (s.rate < SB_TARGET) reasons.push(ui('合格率 {value}% 低于目标 {target}%', {value:s.rate.toFixed(1),target:SB_TARGET}));
          if (s.fail >= 2) reasons.push(ui('{value} 批不合格', {value:s.fail}));
          if (s.fail === 1 && s.batches === 1) reasons.push(ui('单批严重异常'));
          if (s.delta !== null && s.delta < -2) reasons.push(ui('环比下降 {value}pp', {value:Math.abs(s.delta).toFixed(1)}));
          if (s.total > 0 && s.special / s.total > 0.15) reasons.push(ui('特采率 {value}% 偏高', {value:(s.special / s.total * 100).toFixed(0)}));
        }
      }
      const result = { level, reasons }; s.risk = result; s.riskLocale = locale; return result;
    }

    // 12 个月趋势：按月查 total，分批并发（每批 3 个月=12 请求），防 QMS 限流 + 防工厂切换竞态
    let sbTrendLoading = false;
    let sbTrendSeq = 0;
    let sbTrendFetchedAt = 0;
    let sbTrendSnapshotKey = '';
    let sbRequestSeq = 0;
    let detailTrendSeq = 0;
    function syncRecentSbTrend() {
      // 当前及上月数据随统计刷新；更早月份沿用低频查询的历史快照。
      for (const [offset, records, stats] of [[0, DASH.month, DASH.resultStats], [-1, DASH.prevMonth, DASH.prevResultStats]]) {
        const row = sbTrend12.find((item) => item.month === monthPrefix(offset));
        if (!row || !stats) continue;
        Object.assign(row, { batches: (records || []).length, pass: stats.pass, fail: stats.fail,
          special: stats.special, passRate: stats.total ? stats.passRate : null, nonconforming: stats.fail + stats.special });
      }
    }
    async function fetchSbTrend() {
      const fc = QMS_CONFIG.factoryCode;
      const snapshotKey = `${fc}:${monthPrefix(0)}`;
      if (sbTrend12.length && sbTrendSnapshotKey === snapshotKey && Date.now() - sbTrendFetchedAt < 5 * 60 * 1000) return true;
      const seq = ++sbTrendSeq;
      sbTrendLoading = true;
      const host = $('#sbTrendChart'); host?.setAttribute('aria-busy','true'); if(host)host.dataset.loadingLabel=ui('正在同步 QMS 数据…');
      try {
        if(cloudEnabled()){
          const snapshot=await cloudRead('trend');
          if(seq!==sbTrendSeq||fc!==QMS_CONFIG.factoryCode)return false;
          if(!Array.isArray(snapshot.rows)||snapshot.rows.length!==12)throw new Error('云端趋势数据无效');
          sbTrend12=snapshot.rows;sbTrendFetchedAt=Date.now();sbTrendSnapshotKey=snapshotKey;renderSbTrendChart();return true;
        }
        const months = [];
        for (let i = 11; i >= 0; i--) months.push(monthRange(-i));
        const results = [];
        for (let b = 0; b < months.length; b += 3) {
          if (seq !== sbTrendSeq || QMS_CONFIG.factoryCode !== fc) return;
          const batch = months.slice(b, b + 3);
          const batchResults = await Promise.all(batch.flatMap((m) => {
            const base = { factoryCode: fc, createDateStart: m.start, createDateEnd: m.end };
            return [
              qmsCount({ ...base }).then((v) => ({ m: m.start, key: 'total', v })),
              qmsCount({ ...base, syncInspectionResult: 1 }).then((v) => ({ m: m.start, key: 'pass', v })),
              qmsCount({ ...base, syncInspectionResult: 2 }).then((v) => ({ m: m.start, key: 'fail', v })),
              qmsCount({ ...base, syncInspectionResult: 3 }).then((v) => ({ m: m.start, key: 'special', v }))
            ];
          }));
          results.push(...batchResults);
        }
        if (seq !== sbTrendSeq || QMS_CONFIG.factoryCode !== fc) return;
        const agg = {};
        results.forEach((r) => { if (!agg[r.m]) agg[r.m] = {}; agg[r.m][r.key] = r.v; });
        sbTrend12 = months.map((m) => {
          const d = agg[m.start] || {};
          const decided = (d.pass || 0) + (d.fail || 0) + (d.special || 0);
          return { month: m.start.slice(0, 7), batches: d.total || 0, pass: d.pass || 0, fail: d.fail || 0, special: d.special || 0, passRate: decided > 0 ? ((d.pass || 0) / decided * 100) : null, nonconforming: (d.fail || 0) + (d.special || 0) };
        });
        sbTrendFetchedAt = Date.now();
        sbTrendSnapshotKey = snapshotKey;
        renderSbTrendChart();
        return true;
      } catch (e) { console.error('fetchSbTrend', e); return false; }
      finally { if (seq === sbTrendSeq) { sbTrendLoading = false; host?.setAttribute('aria-busy','false'); } }
    }

    function renderSbKpis() {
      const list = sbSuppliersData;
      const totalLots = list.reduce((a, b) => a + b.batches, 0);
      const totalPass = list.reduce((a, b) => a + b.pass, 0);
      const totalFail = list.reduce((a, b) => a + b.fail, 0);
      const totalSpecial = list.reduce((a, b) => a + b.special, 0);
      const decided = totalPass + totalFail + totalSpecial;
      const passRate = decided > 0 ? (totalPass / decided * 100) : null;
      const failRate = decided > 0 ? (totalFail / decided * 100) : null;
      const risks = list.filter((s) => { const r = sbRiskInfo(s); return r.level === 'high' || r.level === 'mid'; });
      const prev = DASH.prevResultStats || { pass: 0, special: 0, fail: 0, total: 0, passRate: 0 };
      const prevCount = DASH.prevSupplierCount || 0;
      const set = (id, val, subEl, subText, subCls) => {
        const el = $('#' + id); if (el) el.innerHTML = val;
        const sub = $('#' + subEl); if (sub) { sub.textContent = subText || '—'; sub.className = 'sb-kpi-sub' + (subCls ? ' ' + subCls : ''); }
      };
      const sign = (v) => (v >= 0 ? '+' : '') + v;
      // 供应商数环比
      const supDelta = prevCount ? (list.length - prevCount) : null;
      set('sbKpiSuppliers', `${nf.format(list.length)}<small>${ui('家')}</small>`, 'sbKpiSuppliersSub', supDelta === null ? ui('本月检验供应商') : `${ui('环比')} ${sign(supDelta)} ${ui('家')}`, supDelta === null ? '' : (supDelta >= 0 ? 'up' : 'down'));
      // 批次环比
      const lotDelta = prev.total ? ((totalLots - prev.total) / prev.total * 100) : null;
      set('sbKpiLots', `${nf.format(totalLots)}<small>${ui('批')}</small>`, 'sbKpiLotsSub', lotDelta === null ? ui('本月来料检验批次') : `${ui('环比')} ${sign(lotDelta.toFixed(1))}%`, lotDelta === null ? '' : (lotDelta >= 0 ? 'up' : 'down'));
      // 合格率（环比用 pp）
      const passDelta = (passRate !== null && prev.total > 0) ? (passRate - prev.passRate) : null;
      set('sbKpiPassrate', passRate === null ? ui('无数据') : `${passRate.toFixed(1)}<small>%</small>`, 'sbKpiPassrateSub', passDelta === null ? `${ui('目标：{value}%', {value:SB_TARGET})}` : `${ui('目标：{value}%', {value:SB_TARGET})} · ${ui('环比')} ${sign(passDelta.toFixed(1))}pp`, passDelta !== null && passDelta >= 0 ? 'up' : 'down');
      // 不合格批次率（越低越好，环比用 pp）
      const prevFailRate = prev.total > 0 ? (prev.fail / prev.total * 100) : null;
      const failDelta = (failRate !== null && prevFailRate !== null) ? (failRate - prevFailRate) : null;
      set('sbKpiFailrate', failRate === null ? ui('无数据') : `${failRate.toFixed(1)}<small>%</small>`, 'sbKpiFailrateSub', failDelta === null ? ui('不合格批次 / 总批次') : `${ui('环比')} ${sign(failDelta.toFixed(1))}pp`, failDelta !== null && failDelta <= 0 ? 'up' : 'down');
      // 特采批次（越多越需关注）
      const spDelta = prev.total ? (totalSpecial - prev.special) : null;
      set('sbKpiSpecial', `${nf.format(totalSpecial)}<small>${ui('批')}</small>`, 'sbKpiSpecialSub', spDelta === null ? ui('本月特采批次') : `${ui('环比')} ${sign(spDelta)} ${ui('批')}`, spDelta === null ? '' : (spDelta <= 0 ? 'up' : 'down'));
      set('sbKpiRisk', `${nf.format(risks.length)}<small>${ui('家')}</small>`, 'sbKpiRiskSub', ui('重点关注'));
    }

    function sbLevelTag(level) {
      const map = { high: [ui('高风险'), 'high'], mid: [ui('中风险'), 'mid'], low: [ui('低风险'), 'low'], normal: [ui('正常'), 'normal'], insufficient: [ui('样本不足'), 'insufficient'] };
      const [label, cls] = map[level] || map.normal;
      return `<span class="sb-tag ${cls}">${label}</span>`;
    }

    function renderSbTrendChart() {
      const el = $('#sbTrendChart'); if (!el) return;
      if (!window.echarts) { setSbChartMessage('trend', el, ui('图表库未加载'), ui('请检查网络后重试')); return; }
      ensureSbChart('trend', el);
      const c = sbCharts.trend;
      const months = sbTrend12.map((d) => d.month);
      const batches = sbTrend12.map((d) => d.batches);
      const rates = sbTrend12.map((d) => d.passRate === null ? null : Number(d.passRate.toFixed(1)));
      setChartOption(c, {
        tooltip: { trigger: 'axis', axisPointer: { type: 'cross' }, formatter: (params) => { const i = params && params[0] ? params[0].dataIndex : -1; const d = sbTrend12[i]; if (!d) return ''; const prevD = sbTrend12[i - 1]; const momTxt = (d.passRate !== null && prevD && prevD.passRate !== null) ? ((d.passRate - prevD.passRate >= 0 ? '+' : '') + (d.passRate - prevD.passRate).toFixed(1) + 'pp') : '—'; const rateTxt = d.passRate === null ? ui('无数据') : d.passRate.toFixed(1) + '%'; return `<strong>${d.month}</strong><br/>${ui('合格率')}: ${rateTxt}<br/>${ui('检验批次')}: ${nf.format(d.batches)}<br/>${ui('不合格批次')}: ${nf.format(d.nonconforming)}<br/>${ui('环比')}: ${momTxt}`; } },
        legend: { data: [ui('检验批次'), ui('批次合格率')], top: 0, formatter: chartLabel, textStyle: { color: '#64748B', fontSize: 12 } },
        grid: { left: locale === 'en-th' ? 65 : 50, right: locale === 'en-th' ? 65 : 50, top: locale === 'en-th' ? 45 : 34, bottom: 28 },
        xAxis: { type: 'category', data: months, axisLabel: { color: '#64748B', fontSize: 11 }, axisLine: { lineStyle: { color: '#E5E7EB' } } },
        yAxis: [
          { type: 'value', name: chartLabel(ui('合格率%')), ...(locale === 'en-th' ? { nameLocation: 'middle', nameGap: 42, nameTextStyle: { fontSize: 10, lineHeight: 13 } } : {}), min: 0, max: 100, splitLine: { lineStyle: { color: '#F1F5F9' } }, axisLabel: { color: '#64748B', fontSize: 11 } },
          { type: 'value', name: chartLabel(ui('批次')), ...(locale === 'en-th' ? { nameLocation: 'middle', nameGap: 42, nameTextStyle: { fontSize: 10, lineHeight: 13 } } : {}), splitLine: { show: false }, axisLabel: { color: '#64748B', fontSize: 11 } }
        ],
        series: [
          { name: ui('检验批次'), type: 'bar', yAxisIndex: 1, data: batches, barMaxWidth: 22, itemStyle: { color: '#BFDBFE' } },
          { name: ui('批次合格率'), type: 'line', data: rates, connectNulls: false, symbol: 'circle', symbolSize: 6, itemStyle: { color: '#2563EB' }, lineStyle: { width: 2.5 }, markLine: { silent: true, symbol: 'none', label: { show: true, formatter: ui('目标 ') + SB_TARGET + '%', color: '#F59E0B', fontSize: 11, position: 'insideEndTop' }, lineStyle: { color: '#F59E0B', type: 'dashed', width: 1.5 }, data: [{ yAxis: SB_TARGET }] } }
        ]
      });
    }

    function renderSbMatrixChart() {
      const el = $('#sbMatrixChart'); if (!el) return;
      if (!window.echarts) { setSbChartMessage('matrix', el, ui('图表库未加载'), ui('请检查网络后重试')); return; }
      const list = sbSuppliersData.filter((s) => s.batches > 0);
      if (!list.length) { setSbChartMessage('matrix', el, ui('暂无供应商质量数据'), ui('请调整时间范围或筛选条件')); return; }
      ensureSbChart('matrix', el);
      const c = sbCharts.matrix;
      // 4 象限：X=检验批次，Y=合格率，气泡大小=不合格批次；颜色按风险等级
      const col = { high: '#EF4444', mid: '#F59E0B', normal: '#16A34A', insufficient: '#94A3B8' };
      const groups = { high: [], mid: [], normal: [], insufficient: [] };
      list.forEach((s) => { const r = sbRiskInfo(s); (groups[r.level] || groups.normal).push([s.batches, s.rate === null ? 0 : Number(s.rate.toFixed(1)), Math.max(s.nonconforming, 1), s.code, s.nonconforming, s.name]); });
      const series = Object.keys(groups).filter((k) => groups[k].length).map((k) => ({
        name: { high: ui('高风险'), mid: ui('重点观察'), normal: ui('稳定供应商'), insufficient: ui('样本不足') }[k],
        type: 'scatter', data: groups[k].map((d) => ({ value: [d[0], d[1], d[2]], name: d[5], code: d[3], nc: d[4] })),
        symbolSize: (v) => Math.min(40, 10 + v[2] * 3), itemStyle: { color: col[k], opacity: .72 },
        label: { show: false }
      }));
      setChartOption(c, {
        tooltip: { formatter: (p) => { const d = p.data; return `${escHtml(d.name)}<br/>${ui('合格率')}: ${d.value[1]}%<br/>${ui('检验批次')}: ${d.value[0]}<br/>${ui('不合格批次')}: ${d.nc}<br/>${ui('风险等级')}: ${p.seriesName}`; } },
        legend: { top: 0, formatter: chartLabel, textStyle: { color: '#64748B', fontSize: 11 } },
        grid: { left: locale === 'en-th' ? 65 : 50, right: 20, top: locale === 'en-th' ? 45 : 34, bottom: locale === 'en-th' ? 48 : 32 },
        xAxis: { type: 'value', name: chartLabel(ui('检验批次')), ...(locale === 'en-th' ? { nameLocation: 'middle', nameGap: 25, nameTextStyle: { fontSize: 10, lineHeight: 13 } } : {}), splitLine: { lineStyle: { color: '#F1F5F9' } }, axisLabel: { color: '#64748B', fontSize: 11 } },
        yAxis: { type: 'value', name: chartLabel(ui('合格率%')), ...(locale === 'en-th' ? { nameLocation: 'middle', nameGap: 42, nameTextStyle: { fontSize: 10, lineHeight: 13 } } : {}), min: 0, max: 100, splitLine: { lineStyle: { color: '#F1F5F9' } }, axisLabel: { color: '#64748B', fontSize: 11 } },
        series: series.concat([{ name: ui('参考线'), type: 'line', data: [], markLine: { silent: true, symbol: 'none', label: { show: true, fontSize: 11, color: '#94A3B8' }, lineStyle: { color: '#94A3B8', type: 'dashed' }, data: [{ yAxis: SB_TARGET, label: { formatter: ui('目标 ') + SB_TARGET + '%', color: '#F59E0B', position: 'insideEndTop' } }, { xAxis: SB_MIN_SAMPLE, label: { formatter: ui('样本 ') + SB_MIN_SAMPLE + ui(' 批'), color: '#94A3B8', position: 'insideEndBottom' } }] } }])
      });
      c.off('click'); c.on('click', (p) => { if (p.data && p.data.code) selectSbSupplier(p.data.code); });
    }

    function renderSbTop10Chart() {
      const el = $('#sbTop10Chart'); if (!el) return;
      if (!window.echarts) { setSbChartMessage('top10', el, ui('图表库未加载'), ui('请检查网络后重试')); return; }
      // 与来料检验看板右下角 supplierRankBoard 同口径：不合格批次(退货+特采)降序 + 合格率=(总批次-不合格)/总批次
      const refRate = (s) => (s.batches > 0 ? (s.batches - s.nonconforming) / s.batches * 100 : 0);
      const list = [...sbSuppliersData].filter((s) => s.nonconforming > 0).sort((a, b) => (b.nonconforming - a.nonconforming) || (refRate(a) - refRate(b))).slice(0, 10);
      if (!list.length) { setSbChartMessage('top10', el, ui(sbSuppliersData.length ? '暂无不合格批次' : '暂无供应商质量数据'), ui(sbSuppliersData.length ? '当前范围内没有退货或特采批次' : '请调整时间范围或筛选条件')); return; }
      const c = ensureSbChart('top10', el);
      const names = list.map((s) => s.name);
      const barData = list.map((s) => s.nonconforming);
      const rateData = list.map((s) => (Math.floor(refRate(s)) / 100));
      setChartOption(c, {
        tooltip: {
          trigger: 'axis',
          formatter: (ps) => {
            const s = list[ps[0].dataIndex];
            return `<b>${escHtml(s.name)}</b><br/>${ui('批次合格率')}: ${Math.floor(refRate(s))}%<br/>${ui('不合格批次')}: ${s.nonconforming}<br/>${ui('检验批次')}: ${s.batches}`;
          }
        },
        legend: { top: 0, right: 0, formatter: chartLabel, textStyle: { color: '#64748B', fontSize: 11 } },
        grid: { left: 6, right: 6, top: locale === 'en-th' ? 48 : 34, bottom: 2, containLabel: true },
        xAxis: { type: 'category', data: names, axisTick: { show: false }, axisLine: { lineStyle: { color: '#E5E7EB' } }, axisLabel: { color: '#475569', fontSize: 11, interval: 0, rotate: 40, width: 64, overflow: 'truncate' } },
        yAxis: [
          { type: 'value', name: '', minInterval: 1, axisLabel: { color: '#64748B', fontSize: 11 }, splitLine: { lineStyle: { color: '#F1F5F9' } } },
          { type: 'value', name: '', min: 0, max: 1, axisLabel: { color: '#64748B', fontSize: 11, formatter: (v) => (v * 100).toFixed(0) + '%' }, splitLine: { show: false } }
        ],
        series: [
          { name: ui('不合格批次'), type: 'bar', data: barData, barMaxWidth: 22, itemStyle: { color: '#EF4444', borderRadius: [3, 3, 0, 0] }, label: { show: true, position: 'top', color: '#334155', fontSize: 11 } },
          { name: ui('合格率'), type: 'line', yAxisIndex: 1, data: rateData, symbolSize: 6, lineStyle: { color: WALLBOARD_COLORS.orange, width: 2.5 }, itemStyle: { color: WALLBOARD_COLORS.orange }, label: { show: true, position: 'top', formatter: (p) => (p.value * 100).toFixed(0) + '%', color: WALLBOARD_COLORS.orange, fontSize: 11 } }
        ]
      });
      c.off('click'); c.on('click', (p) => { if (list[p.dataIndex]) selectSbSupplier(list[p.dataIndex].code); });
    }

    function renderSbPareto() {
      const el = $('#sbParetoChart'); if (!el) return;
      setSbChartMessage('pareto', el, ui('暂无不良项目数据'), ui('QMS 接口未提供不良类型字段'));
    }

    function renderSbRiskList() {
      stopSbAutoScroll();
      const el = $('#sbRiskBody'); if (!el) return;
      const risks = sbApplyFilters().filter((s) => { const r = sbRiskInfo(s); return r.level === 'high' || r.level === 'mid'; });
      if (!risks.length) { el.innerHTML = `<tr><td colspan="6" class="empty">${ui('暂无风险供应商')}</td></tr>`; return; }
      el.innerHTML = risks.map((s) => {
        const r = sbRiskInfo(s);
        const deltaTxt = s.delta === null ? (sbPrevMap.has(s.code) ? '0.0pp' : ui('新增')) : (s.delta >= 0 ? '+' : '') + s.delta.toFixed(1) + 'pp';
        const deltaCls = s.delta === null ? '' : (s.delta < 0 ? 'down' : 'up');
        return `<tr data-code="${escHtml(s.code)}" data-name="${escHtml(s.name)}" role="button" tabindex="0"><td>${escHtml(s.name)}</td><td>${(s.rate === null ? ui('无数据') : s.score)}</td><td>${nf.format(s.batches)} ${ui('批')}</td><td class="sb-kpi-sub ${deltaCls}" style="margin:0">${deltaTxt}</td><td>${escHtml(r.reasons[0] || '—')}</td><td>${sbLevelTag(r.level)}</td></tr>`;
      }).join('');
      $$('#sbRiskBody tr[data-code]').forEach((tr) => { tr.addEventListener('click', () => selectSbSupplier(tr.dataset.code)); });
    }

    function renderSbAlerts() {
      const el = $('#sbAlertCards'); if (!el) return;
      const alerts = [];
      sbApplyFilters().forEach((s) => {
        const r = sbRiskInfo(s);
        if (r.level === 'high' || r.level === 'mid') {
          const recent = s.recent;
          alerts.push({ s, r, recent, type: r.level === 'high' ? 'danger' : 'warn' });
        }
      });
      alerts.sort((a, b) => (a.r.level === 'high' ? 0 : 1) - (b.r.level === 'high' ? 0 : 1));
      const top = alerts.slice(0, 5);
      if (!top.length) { el.innerHTML = `<div class="sb-empty" style="grid-column:1/-1;min-height:80px"><strong>${ui('暂无质量预警')}</strong></div>`; return; }
      el.innerHTML = top.map((a) => `<div class="sb-alert-card ${a.type === 'danger' ? '' : 'warn'}" data-code="${escHtml(a.s.code)}">
        <span class="sb-alert-dot"></span>
        <div><div class="sb-alert-main">${escHtml(a.s.name)}：${escHtml(a.r.reasons[0] || ui('存在风险'))}</div><div class="sb-alert-sub">${ui('最近批次')}: ${escHtml(a.recent || '—')}</div></div>
      </div>`).join('');
      $$('#sbAlertCards .sb-alert-card').forEach((card) => { card.addEventListener('click', () => selectSbSupplier(card.dataset.code)); });
    }

    function renderSbFilters() {
      const catEl = $('#sbCategoryFilter'), supEl = $('#sbSupplierFilter'), facEl = $('#sbFactoryFilter');
      sbCategories = Array.from(new Set(sbSuppliersData.flatMap((s) => s.categories || []))).sort();
      if (catEl) { const cur = catEl.value; catEl.innerHTML = `<option value="">${ui('物料类别')}</option>` + sbCategories.map((c) => `<option value="${escHtml(c)}">${escHtml(ui(c))}</option>`).join(''); catEl.value = cur; }
      if (supEl) { const cur = supEl.value; const names = sbSuppliersData.map((s) => s.name).sort(); supEl.innerHTML = `<option value="">${ui('供应商')}</option>` + names.map((n) => `<option value="${escHtml(n)}">${escHtml(n)}</option>`).join(''); supEl.value = cur; }
      if (facEl) { const cur = facEl.value; facEl.innerHTML = `<option value="">${ui('工厂')}</option>` + FACTORIES.map((f) => `<option class="factory-brand" value="${escHtml(f.code)}">${escHtml(factoryDisplayName(f.code, f.name))}</option>`).join(''); facEl.value = cur; facEl.classList.toggle('factory-brand',Boolean(cur)); }
    }

    function sbApplyFilters() {
      const cat = $('#sbCategoryFilter') ? $('#sbCategoryFilter').value : '';
      const sup = $('#sbSupplierFilter') ? $('#sbSupplierFilter').value : '';
      let list = sbSuppliersData;
      if (sbSelectedSupplier) list = list.filter((s) => s.code === sbSelectedSupplier);
      if (cat) list = list.filter((s) => (s.categories || []).includes(cat));
      if (sup) list = list.filter((s) => s.code === sup || s.name === sup);
      return list;
    }

    function supplierViewVisible() { return supplierWallboardMode || currentPage === 'suppliers' && !wallboardMode; }
    function renderSbBoard() {
      if (!supplierViewVisible()) return;
      // 趋势懒加载兜底：若为空且未在加载，后台拉取
      if (!sbTrend12.length && !sbTrendLoading) fetchSbTrend();
      renderSbKpis();
      renderSbTrendChart();
      renderSbMatrixChart();
      renderSbTop10Chart();
      renderSbPareto();
      renderSbRiskList();
      renderSbAlerts();
      renderSbFilters();
      renderSbFilterTags();
      if (supplierWallboardMode) startSbAutoScroll();
      const upd = $('#sbUpdated'); if (upd) { const now = new Date(); const pad = (v) => String(v).padStart(2, '0'); upd.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}`; }
    }

    function renderSbFilterTags() {
      const el = $('#sbFilterTags'); if (!el) return;
      const tags = [];
      if (sbSelectedSupplier) { const s = sbSuppliersData.find((x) => x.code === sbSelectedSupplier); tags.push(`<span class="sb-filter-tag">${ui('供应商')}: ${escHtml(s ? s.name : sbSelectedSupplier)}<button data-clear-supplier="1" title="${ui('取消')}">×</button></span>`); }
      const cat = $('#sbCategoryFilter') ? $('#sbCategoryFilter').value : '';
      if (cat) tags.push(`<span class="sb-filter-tag">${ui('物料类别')}: ${escHtml(ui(cat))}</span>`);
      el.innerHTML = tags.join('');
      const clearBtn = el.querySelector('[data-clear-supplier]');
      if (clearBtn) clearBtn.addEventListener('click', () => { sbSelectedSupplier = null; $('#sbCategoryFilter').value = ''; $('#sbSupplierFilter').value = ''; renderSbBoard(); });
    }

    function selectSbSupplier(code) {
      if (sbSelectedSupplier === code) { sbSelectedSupplier = null; } else { sbSelectedSupplier = code; }
      renderSbBoard();
      openSupplierDetail(code);
    }

    function initSupplierBoard() {
      // 初始化月份标签 + 下月按钮禁用（当前月为最新）
      const lbl = $('#sbMonthLabel'); if (lbl) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + supplierMonthOffset); lbl.textContent = supplierMonthLabel(supplierMonthOffset); }
      const nextBtn = $('#sbNextMonth'); if (nextBtn) nextBtn.disabled = supplierMonthOffset >= 0;
      // 周期切换
      $$('#sbPeriodSeg button').forEach((b) => b.addEventListener('click', () => {
        sbPeriod = b.dataset.period;
        $$('#sbPeriodSeg button').forEach((x) => x.classList.toggle('active', x === b));
        rebuildSbSuppliers();
      }));
      $$('#sbParetoSeg button').forEach((b) => b.addEventListener('click', () => { $$('#sbParetoSeg button').forEach((x) => x.classList.toggle('active', x === b)); renderSbPareto(); }));
      $('#sbPrevMonth').addEventListener('click', () => setSbMonth(supplierMonthOffset - 1));
      $('#sbNextMonth').addEventListener('click', () => setSbMonth(supplierMonthOffset + 1));
      $('#sbRefreshBtn').addEventListener('click', () => {
        const b = $('#sbRefreshBtn');
        if (b.classList.contains('is-loading')) return;
        b.classList.add('is-loading');
        sbTrendFetchedAt = 0;
        showToast(ui('正在刷新数据…'));
        const done = () => { b.classList.remove('is-loading'); };
        loadDashboardData().then((ok) => {
          done();
          showToast(ok ? ui('数据已更新') : ui('刷新未完成，请检查同步状态'));
        }).catch(() => { done(); showToast(ui('刷新失败，请重试')); });
      });
      $('#sbWallboardBtn').addEventListener('click', () => setSupplierWallboardMode(!supplierWallboardMode));
      $('#sbCategoryFilter').addEventListener('change', () => renderSbBoard());
      $('#sbSupplierFilter').addEventListener('change', () => renderSbBoard());
      $('#sbFactoryFilter').addEventListener('change', (e) => { if (e.target.value) { const f = FACTORIES.find((x) => x.code === e.target.value); if (f) selectFactory(f.code); } });
      window.addEventListener('resize', scheduleChartResize);
    }

    async function rebuildSbSuppliers() {
      const seq = ++sbRequestSeq;
      const factory = QMS_CONFIG.factoryCode;
      let records;
      if (sbPeriod === 'month') {
        return setSbMonth(supplierMonthOffset);
      } else {
        // 季/年需拉取对应范围明细（异步），大分页减少请求次数
        const months = sbPeriod === 'quarter' ? 3 : 12;
        const from = monthRange(-(months - 1)).start;
        showToast(sbPeriod === 'quarter' ? ui('正在加载季度数据…') : ui('正在加载年度数据…'));
        try { records = await qmsSelectAll({ factoryCode: factory, createDateStart: from, createDateEnd: todayStr() }, 2000); }
        catch (e) { if (seq === sbRequestSeq) showToast(ui('周期数据加载失败，请重试')); return false; }
      }
      if (seq !== sbRequestSeq || factory !== QMS_CONFIG.factoryCode) return false;
      sbPrevMap = new Map();
      sbSuppliersData = computeSbSuppliers(records);
      renderSbBoard();
      return true;
    }

    async function setSbMonth(offset) {
      if (offset > 0) return;
      const seq = ++sbRequestSeq;
      const factory = QMS_CONFIG.factoryCode;
      sbPeriod = 'month';
      $$('#sbPeriodSeg button').forEach((b) => b.classList.toggle('active', b.dataset.period === 'month'));
      supplierMonthOffset = offset;
      // 立即更新月份标签与下月按钮，避免等待数据时显示旧状态
      const lbl = $('#sbMonthLabel'); if (lbl) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + offset); lbl.textContent = supplierMonthLabel(supplierMonthOffset); }
      const next = $('#sbNextMonth'); if (next) next.disabled = offset >= 0;
      let records;
      if (offset === 0) records = DASH.month;
      else {
        // 切历史月份时环比无对应上月数据，清空避免显示错误的 0.0pp
        sbPrevMap = new Map();
        const r = monthRange(offset);
        try { records = await qmsSelectAll({ factoryCode: factory, createDateStart: r.start, createDateEnd: r.end }, 2000); }
        catch (e) { if (seq === sbRequestSeq) showToast(ui('月份数据加载失败，请重试')); return false; }
      }
      if (seq !== sbRequestSeq || factory !== QMS_CONFIG.factoryCode) return false;
      sbPrevMap = new Map();
      if (offset === 0) computeSuppliers(DASH.prevMonth).forEach((s) => sbPrevMap.set(s.code, s.raw));
      sbSuppliersData = computeSbSuppliers(records);
      renderSbBoard();
      return true;
    }

    let openSupplierCode = null;
    function openSupplierDetail(code) {
      openSupplierCode = code;
      const s = sbSuppliersData.find((x) => x.code === code) || supplierRankings.find((x) => x.code === code);
      if (!s) return;
      $('#supplierDetailModalName').textContent = `${s.name} · ${s.code}`;
      const r = sbRiskInfo(s);
      $('#supplierDetailModalStats').innerHTML = `
        <div class="sms-item"><label>${ui('检验批次')}</label><strong>${nf.format(s.batches)}</strong></div>
        <div class="sms-item"><label>${ui('合格')}</label><strong>${nf.format(s.pass)}</strong></div>
        <div class="sms-item"><label>${ui('特采')}</label><strong>${nf.format(s.special)}</strong></div>
        <div class="sms-item bad"><label>${ui('不合格')}</label><strong>${nf.format(s.fail)}</strong></div>
        <div class="sms-item good"><label>${ui('批次合格率')}</label><strong>${s.score}</strong></div>`;
      // 风险等级 + 环比 + 物料类别
      const deltaTxt = s.delta === null ? (sbPrevMap.has(s.code) ? '0.0pp' : ui('新增')) : (s.delta >= 0 ? '+' : '') + s.delta.toFixed(1) + 'pp';
      const cats = (s.categories && s.categories.length) ? s.categories : Array.from(new Set(DASH.month.filter((x) => (x.supplierName || '') === code).map((x) => x.materialCategory).filter(Boolean)));
      $('#supplierDetailModalMeta').innerHTML = `<span class="m-label">${ui('风险等级')}</span><span>${sbLevelTag(r.level)}</span><span class="m-label">${ui('环比')}</span><strong>${deltaTxt}</strong><span class="m-label">${ui('物料类别')}</span><strong>${escHtml(cats.map(c => ui(c)).join(' / ') || '—')}</strong>`;
      // 风险提示
      const reasons = r.reasons;
      const riskBox = $('#supplierDetailModalStats');
      if (reasons.length) {
        const el = document.createElement('div');
        el.className = 'supplier-risk-box';
        el.style.gridColumn = '1 / -1';
        el.innerHTML = `<strong>${ui('风险提示')}</strong><ul>${reasons.map((x) => `<li>${escHtml(x)}</li>`).join('')}</ul>`;
        riskBox.appendChild(el);
      }
      // 主要不良 TOP5（数据缺失）
      $('#supplierDetailModalDefects').innerHTML = ui('暂无不良类型数据（QMS 接口未提供不良类型字段）');
      // 最近检验记录（按 supplierName 匹配）
      const recs = DASH.records
        .filter((x) => (x.supplierName || '') === code)
        .sort((a, b) => (b.createDate || '').localeCompare(a.createDate || ''))
        .slice(0, 10);
      if (!recs.length) {
        $('#supplierDetailModalRecords').innerHTML = `<div class="empty">${ui('当前筛选范围内暂无该供应商的检验记录')}</div>`;
      } else {
        $('#supplierDetailModalRecords').innerHTML = `<table><thead><tr><th>${ui('单号')}</th><th>${ui('料号')}</th><th>${ui('物料')}</th><th>${ui('送检日期')}</th><th>${ui('检验结果')}</th></tr></thead><tbody>${recs.map((x) => {
          const res = mapResult(x);
          return `<tr><td class="mono">${escHtml(x.orderNumber)}</td><td class="mono">${escHtml(x.materialNumber)}</td><td title="${escHtml(x.materialName || '')}">${escHtml(x.materialName || '—')}</td><td class="mono">${escHtml(x.createDate || '')}</td><td><span class="status-pill ${res.key}">${res.label}</span></td></tr>`;
        }).join('')}</tbody></table>`;
      }
      // 最近 6 个月趋势（异步）
      $('#supplierDetailModalTrend').innerHTML = `<div class="sb-empty" style="min-height:120px"><span>${ui('趋势加载中…')}</span></div>`;
      loadSupplierTrend6(code);
      $('#supplierDetailModalBackdrop').classList.add('open');
    }
    function closeSupplierDetail() { detailTrendSeq += 1; $('#supplierDetailModalBackdrop').classList.remove('open'); }

    async function loadSupplierTrend6(code) {
      const seq = ++detailTrendSeq;
      const factory = QMS_CONFIG.factoryCode;
      const el = $('#supplierDetailModalTrend');
      if (!el) return;
      try {
        const from = monthRange(-5).start;
        const recs = await qmsSelectAll({ factoryCode: QMS_CONFIG.factoryCode, supplierName: code, createDateStart: from, createDateEnd: todayStr() }, 2000);
        if (seq !== detailTrendSeq || factory !== QMS_CONFIG.factoryCode) return;
        const byMonth = {};
        recs.forEach((x) => {
          const m = (x.createDate || '').slice(0, 7);
          if (!byMonth[m]) byMonth[m] = { pass: 0, fail: 0, special: 0 };
          const res = x.syncInspectionResultName;
          if (res === '合格') byMonth[m].pass += 1; else if (res === '退货') byMonth[m].fail += 1; else if (res === '特采') byMonth[m].special += 1;
        });
        const months = [];
        for (let i = 5; i >= 0; i--) months.push(monthRange(-i).start.slice(0, 7));
        const data = months.map((m) => { const d = byMonth[m]; const decided = d ? (d.pass + d.fail + d.special) : 0; return { m, batches: decided, passRate: decided > 0 ? (d.pass / decided * 100) : null }; });
        if (!window.echarts) { el.innerHTML = ''; return; }
        ensureSbChart('detailTrend', el);
        const c = sbCharts.detailTrend;
        setChartOption(c, {
          tooltip: { trigger: 'axis' },
          legend: { data: [ui('检验批次'), ui('合格率')], top: 0, textStyle: { color: '#64748B', fontSize: 11 } },
          grid: { left: 46, right: 42, top: 32, bottom: 22 },
          xAxis: { type: 'category', data: data.map((d) => d.m), axisLabel: { color: '#64748B', fontSize: 11 } },
          yAxis: [
            { type: 'value', name: ui('合格率%'), min: 0, max: 100, splitLine: { lineStyle: { color: '#F1F5F9' } }, axisLabel: { color: '#64748B', fontSize: 11 } },
            { type: 'value', name: ui('批次'), splitLine: { show: false }, axisLabel: { color: '#64748B', fontSize: 11 } }
          ],
          series: [
            { name: ui('检验批次'), type: 'bar', yAxisIndex: 1, data: data.map((d) => d.batches), barMaxWidth: 18, itemStyle: { color: '#BFDBFE' } },
            { name: ui('合格率'), type: 'line', data: data.map((d) => d.passRate), symbol: 'circle', symbolSize: 6, itemStyle: { color: '#2563EB' }, lineStyle: { width: 2 }, markLine: { silent: true, symbol: 'none', label: { show: false }, lineStyle: { color: '#F59E0B', type: 'dashed' }, data: [{ yAxis: SB_TARGET }] } }
          ]
        });
      } catch (e) { if (seq === detailTrendSeq) el.innerHTML = `<div class="sb-empty" style="min-height:120px"><span>${ui('趋势加载失败')}</span></div>`; }
    }

    function renderAlerts() {
      const all = DASH.alerts;
      if (!all.length) { $('#alertList').innerHTML = `<div class="alert-item"><span class="alert-icon"><svg width="14" height="14"><use href="#icon-check"/></svg></span><div><div class="alert-main"><span class="alert-title">${ui('暂无异常')}</span></div></div></div>`; $('#alertCount').textContent = ui('{value} 条需关注', {value:0}); return; }
      const list = all.slice(0, 3);
      $('#alertList').innerHTML = list.map((a) => {
        const icon = a.type === 'danger' ? 'icon-alert' : a.type === 'info' ? 'icon-info' : 'icon-clock';
        return `<div class="alert-item ${a.type === 'danger' ? 'danger' : a.type === 'info' ? 'info' : ''}"><span class="alert-icon"><svg width="14" height="14"><use href="#${icon}"/></svg></span><div><div class="alert-main"><span class="alert-title" data-i18n="${a.titleKey}">${t(a.titleKey)}</span><span class="alert-time"></span></div><div class="alert-copy">${escHtml(a.copy)}</div></div></div>`;
      }).join('');
      $('#alertCount').textContent = ui('{value} 条需关注', {value:all.length});
    }
    function openAlertsModal() {
      const all = DASH.alerts;
      const body = $('#alertsModalList');
      if (!body) return;
      if (!all.length) { body.innerHTML = `<div class="alert-item"><span class="alert-icon"><svg width="14" height="14"><use href="#icon-check"/></svg></span><div><div class="alert-main"><span class="alert-title">${ui('暂无异常')}</span></div></div></div>`; }
      else {
        body.innerHTML = all.map((a) => {
          const icon = a.type === 'danger' ? 'icon-alert' : a.type === 'info' ? 'icon-info' : 'icon-clock';
          return `<div class="alert-item ${a.type === 'danger' ? 'danger' : a.type === 'info' ? 'info' : ''}"><span class="alert-icon"><svg width="14" height="14"><use href="#${icon}"/></svg></span><div><div class="alert-main"><span class="alert-title" data-i18n="${a.titleKey}">${t(a.titleKey)}</span></div><div class="alert-copy">${escHtml(a.copy)}</div></div></div>`;
        }).join('');
      }
      $('#alertsModalBackdrop').classList.add('open');
    }
    function closeAlertsModal() { $('#alertsModalBackdrop').classList.remove('open'); }
    function updateDatePill() {
      const now = new Date();
      const date = formatUiDate(now, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' });
      $$('.date-pill span[data-i18n="date_today"]').forEach((el) => { el.textContent = date; });
      const rs = $('#resultSubtitle');
      if (rs) rs.textContent = t('result_subtitle') + ' · ' + monthPrefix(0).replace('-', '.');
    }

    let syncState = { loading: true, error: null, mode: null };
    function setSyncState(loading, error, mode) {
      if(!loading&&!error&&!mode&&cloudSourceFailed)mode='direct';
      syncState = { loading, error, mode };
      document.body.dataset.syncState = loading ? 'loading' : error ? 'error' : 'ready';
      const dot = $('.sync-head .live-dot'), live = $('.sync-live'), copy = $('.sync-copy');
      if (loading) {
        dot.style.background = '#e5a43b'; live.textContent = 'SYNC'; live.style.color = '#b27b1d'; live.style.background = '#fff5de';
        copy.textContent = ui('正在同步 QMS 数据…');
      } else if (error) {
        dot.style.background = '#e55d68'; live.textContent = 'ERR'; live.style.color = '#cf3f50'; live.style.background = '#ffedef';
        copy.textContent = ui('QMS 连接异常，请检查账号或网络。');
      } else if (mode === 'cached') {
        dot.style.background = '#e5a43b'; live.textContent = 'CACHE'; live.style.color = '#b27b1d'; live.style.background = '#fff5de';
        copy.textContent = ui('显示上次缓存数据 · 实时接口暂不可用');
      } else if(mode==='direct'){
        dot.style.background='#faad14';live.textContent='QMS';live.style.color='#ad6800';live.style.background='#fffbe6';copy.textContent=ui('云端同步受限 · 已切换实时查询');
      } else if(mode==='cloud'||mode==='cloud-stale'){
        const stale=mode==='cloud-stale';dot.style.background=stale?'#faad14':'#52c41a';live.textContent=stale?'DELAY':'LIVE';live.style.color=stale?'#ad6800':'#389e0d';live.style.background=stale?'#fffbe6':'#f6ffed';copy.textContent=ui(stale?'云端同步延迟 · 保留最近成功数据':'云端持续同步 · 任务约 {live} 秒 · 统计约 {statistics} 秒',cloudIntervals);
      } else {
        dot.style.background = '#46d7ad'; live.textContent = 'LIVE'; live.style.color = '#238e70'; live.style.background = '#e8f7f1';
        copy.textContent = ui('已连接 QMS 数据源 · 任务每 10 秒自动刷新，统计每 30 秒同步');
      }
    }

    function slimRecord(r) {
      return {
        orderNumber: r.orderNumber, materialNumber: r.materialNumber, materialName: r.materialName,
        materialCategory: r.materialCategory, supplierName: r.supplierName, supplierCode: r.supplierCode,
        qty: r.qty, expeditedFlagName: r.expeditedFlagName, createDate: r.createDate,
        inspectorName: r.inspectorName, taskName: r.taskName, inspectionStatus: r.inspectionStatus,
        inspectionStatusName: r.inspectionStatusName, syncInspectionResultName: r.syncInspectionResultName,
        totalTime: r.totalTime
      };
    }
    function renderSupplierRankings() {
      const board = $('#supplierRankBoard');
      const el = $('#supplierRankChart');
      if (!board || !el) return;
      const isBottom = supplierMode === 'bottom';
      const barName = isBottom ? ui('不合格批次') : ui('合格批次');
      board.dataset.rankMode = supplierMode;
      // 与 QMS 看板同口径：合格率 = (总批次 - 不合格批次) / 总批次，不合格批次 = 退货 + 特采（进行中批次默认算合格）
      const refRate = (s) => (s.batches > 0 ? (s.batches - s.nonconforming) / s.batches * 100 : 0);
      // 倒数=按不合格批次数降序取前10；正向=按合格率降序取前10
      const list = isBottom
        ? [...DASH.suppliers].filter((s) => s.nonconforming > 0).sort((a, b) => (b.nonconforming - a.nonconforming) || (refRate(a) - refRate(b))).slice(0, 10)
        : [...DASH.suppliers].sort((a, b) => (refRate(b) - refRate(a)) || (b.batches - a.batches)).slice(0, 10);
      const titleEl = $('#supplierRankTitle');
      if (titleEl) titleEl.textContent = ui(isBottom ? '倒数前10名供应商' : '正向前10名供应商');
      const subtitleEl = $('#supplierRankSubtitle');
      if (subtitleEl) subtitleEl.textContent = supplierMonthLabel(0);
      $('#supplierRankFoot').textContent = ui(isBottom ? '排序依据：不合格批次从高到低' : '排序依据：合格率从高到低');
      $('#supplierRankCount').textContent = ui('前 {count} 家', { count: list.length });
      const barLegend = $('#supplierBarLegend');
      if (barLegend) barLegend.textContent = barName;
      if (!window.echarts) { setSbChartMessage('supplierRank', el, ui('图表库未加载'), ui('请检查网络后重试')); return; }
      if (!list.length) {
        const hasSuppliers = DASH.suppliers.length > 0;
        setSbChartMessage('supplierRank', el, ui(isBottom && hasSuppliers ? '暂无不合格批次' : '暂无供应商质量数据'), ui(isBottom && hasSuppliers ? '当前范围内没有退货或特采批次' : '请调整时间范围或筛选条件'));
        return;
      }
      ensureSbChart('supplierRank', el);
      const c = sbCharts.supplierRank;
      const names = list.map((s) => s.name);
      // 柱：倒数=不合格批次数，正向=合格批次数；线：合格率(0~1)，与 QMS 同口径截断到整数百分比
      const barData = list.map((s) => (isBottom ? s.nonconforming : s.pass));
      const rateData = list.map((s) => Math.floor(refRate(s)));
      setChartOption(c, {
        tooltip: {
          trigger: 'axis',
          formatter: (ps) => {
            const s = list[ps[0].dataIndex];
            return `<b>${escHtml(s.name)}</b><br/>${ui('批次合格率')}: ${Math.floor(refRate(s))}%<br/>${barName}：${isBottom ? s.nonconforming : s.pass}<br/>${ui('检验批次')}: ${s.batches}`;
          }
        },
        legend: { show: false },
        // Leave enough headroom for percentage labels at the 100% line.
        grid: { left: 8, right: 28, top: 26, bottom: 43, containLabel: true },
        xAxis: { type: 'category', data: names, axisTick: { show: false }, axisLine: { lineStyle: { color: '#d9d9d9' } }, axisLabel: { color: '#595959', fontSize: 11, interval: 0, rotate: 28, width: 64, overflow: 'truncate' } },
        yAxis: [
          { type: 'value', name: '', minInterval: 1, axisLabel: { color: '#595959', fontSize: 11 }, splitLine: { lineStyle: { color: '#f0f0f0' } } },
          { type: 'value', name: '', min: 0, max: 100, interval: 25, axisLabel: { color: '#595959', fontSize: 11, formatter: (v) => `${v}%` }, splitLine: { show: false } }
        ],
        series: [
          { name: barName, type: 'bar', data: barData, barMaxWidth: 22, itemStyle: { color: isBottom ? WALLBOARD_COLORS.red : WALLBOARD_COLORS.green, borderRadius: [3, 3, 0, 0] }, label: { show: true, position: 'top', color: WALLBOARD_COLORS.secondary, fontSize: 11 } },
          { name: ui('合格率'), type: 'line', yAxisIndex: 1, data: rateData, symbolSize: 6, lineStyle: { color: WALLBOARD_COLORS.orange, width: 3 }, itemStyle: { color: WALLBOARD_COLORS.orange }, label: { show: true, position: 'top', formatter: (p) => `${p.value}%`, color: WALLBOARD_COLORS.orange, fontSize: 11 } }
        ]
      });
      scheduleChartResize();
    }
    function renderAll() {
      renderKpis();
      setFlowRange(currentFlowRange);
      renderTrend();
      renderResultStats();
      renderInspectors();
      renderAlerts();
      renderTableRows();
      updateDatePill();
      $('#lastRefresh').textContent = currentTimeString();
      renderSbBoard();
      if (wallboardMode) renderSupplierRankings();
    }
    function uniqueRecords(records) {
      const map = new Map();
      records.forEach((record, index) => {
        if (!record) return;
        const key = record.orderNumber || `__row_${index}_${record.createDate || ''}`;
        map.set(key, record);
      });
      return Array.from(map.values());
    }
    function computeDerived(records, active, overdueTotal, overdueRecords) {
      const today = todayStr();
      const mp = monthPrefix(0), pmp = monthPrefix(-1);
      DASH.records = records;
      DASH.liveTasks = uniqueRecords([...(active || records.filter((r) => r.inspectionStatus === '0')), ...(overdueRecords || records.filter((r) => r.inspectionStatus === '2'))]);
      DASH.today = records.filter((r) => r.createDate === today);
      DASH.week = records.filter((r) => (r.createDate || '') >= daysAgoStr(6));
      DASH.month = records.filter((r) => (r.createDate || '').startsWith(mp));
      DASH.prevMonth = records.filter((r) => (r.createDate || '').startsWith(pmp));
      DASH.byDate = {};
      records.forEach((r) => { const k = r.createDate; (DASH.byDate[k] = DASH.byDate[k] || []).push(r); });
      DASH.flow.today = computeFlow(DASH.today);
      DASH.flow.week = computeFlow(DASH.week);
      DASH.flow.month = computeFlow(DASH.month);
      DASH.resultStats = computeResultStats(DASH.month);
      const prevRs = computeResultStats(DASH.prevMonth);
      DASH.prevPassRate = prevRs.total > 0 ? prevRs.passRate : null;
      DASH.suppliers = computeSuppliers(DASH.month);
      if (supplierMonthOffset === 0) supplierRankings = DASH.suppliers;
      const act = active || records.filter((r) => r.inspectionStatus === '0');
      DASH.inspectors = computeInspectors(act);
      DASH.alerts = computeAlerts();
      DASH.pendingTotal = act.length;
      if (overdueTotal != null) DASH.overdueTotal = overdueTotal;
    }
    function loadCachedDash() {
      if (window.IQC_RUNTIME?.authentication) return false;
      try {
        const raw = localStorage.getItem('qms_dash_cache');
        if (!raw) return false;
        const data = JSON.parse(raw);
        if (data && data.version === 2 && data.factoryCode === QMS_CONFIG.factoryCode &&
            Number.isFinite(data.ts) && Date.now() >= data.ts && Date.now() - data.ts < 30 * 60 * 1000 &&
            Array.isArray(data.records) && Array.isArray(data.active) && Array.isArray(data.prevMonth)) {
          computeDerived(data.records, data.active, data.overdueTotal);
          DASH.prevMonth = data.prevMonth;
          DASH.prevResultStats = computeResultStats(data.prevMonth);
          DASH.prevPassRate = DASH.prevResultStats.total ? DASH.prevResultStats.passRate : null;
          DASH.prevSupplierCount = new Set(data.prevMonth.map((r) => r.supplierName || r.supplierCode || '')).size;
          // 补齐供应商看板数据（缓存路径原先漏算，导致 sb-page 图表空白）
          sbPrevMap = new Map();
          computeSuppliers(DASH.prevMonth).forEach((s) => sbPrevMap.set(s.code, s.raw));
          if (sbPeriod === 'month' && supplierMonthOffset === 0) sbSuppliersData = computeSbSuppliers(DASH.month);
          renderAll();
          setSyncState(false, null, 'cached');
          return true;
        }
      } catch (e) {}
      return false;
    }
    function saveDashCache(active, prevMonth) {
      if (window.IQC_RUNTIME?.authentication) return;
      try {
        localStorage.setItem('qms_dash_cache', JSON.stringify({ version: 2, factoryCode: QMS_CONFIG.factoryCode, ts: Date.now(), records: DASH.records.map(slimRecord), active: active.map(slimRecord), prevMonth: prevMonth.map(slimRecord), overdueTotal: DASH.overdueTotal }));
      } catch (e) {}
    }
    let liveTaskLoading = false;
    let nextStatisticsRefreshAt = 0;
    let lastLiveTaskRefreshAt = 0;
    let nextAutoRefreshAt = 0;
    const DASHBOARD_REFRESH_MS = { tasks: 10 * 1000, statistics: 30 * 1000, retry: 10 * 1000 };
    async function cloudRead(kind){
      const factory=QMS_CONFIG.factoryCode,signal=factoryRequests.signal,controller=new AbortController(),cancel=()=>controller.abort();
      if(signal.aborted)throw cancelledQuery();signal.addEventListener('abort',cancel,{once:true});const timeout=setTimeout(cancel,15000);
      try{
        const endpoint=kind==='full'?'snapshot':kind;
        const response=await fetch('/api/dashboard/'+endpoint+(kind==='factories'?'':'?factory='+encodeURIComponent(factory)),{credentials:'same-origin',cache:'no-store',signal:controller.signal});
        if(response.status===401){window.location.replace('/login');throw cancelledQuery();}
        let data;try{data=await response.json();}catch(error){if(response.status>=500)error.cloudUnavailable=true;throw error;}
        if(!response.ok)throw Object.assign(new Error('云端数据暂不可用'),{code:data.error,cloudUnavailable:response.status>=500&&data.error!=='SNAPSHOT_WARMING'});
        if(data.quotaLimited)throw Object.assign(new Error('云端同步额度受限'),{cloudUnavailable:true});
        if(kind!=='factories'&&data.factoryCode!==factory)throw new Error('云端工厂数据不匹配');
        return data;
      }catch(error){if(!signal.aborted&&(error instanceof TypeError||controller.signal.aborted))error.cloudUnavailable=true;throw error;}
      finally{clearTimeout(timeout);signal.removeEventListener('abort',cancel);}
    }
    function cloudSyncStamp(data){
      cloudIntervals={live:Math.ceil((data.liveIntervalMs||10000)/1000),statistics:Math.ceil((data.statisticsIntervalMs||30000)/1000)};
      cloudLiveAt=Math.max(cloudLiveAt,Number(data.liveAt)||0);cloudStatisticsAt=Math.max(cloudStatisticsAt,Number(data.statisticsAt)||0);
      const time=Math.min(cloudLiveAt||Infinity,cloudStatisticsAt||Infinity),date=new Date(time);
      if(Number.isFinite(time))$('#lastRefresh').textContent=fmtDate(date)+' '+[date.getHours(),date.getMinutes(),date.getSeconds()].map(pad2).join(':');
      const stale=!cloudStatisticsAt||Date.now()-cloudLiveAt>Math.max(60000,(data.liveIntervalMs||10000)*3)||Date.now()-cloudStatisticsAt>Math.max(120000,(data.statisticsIntervalMs||30000)*3)||Boolean(data.errors?.live||data.errors?.statistics);
      setSyncState(false,null,stale?'cloud-stale':'cloud');
    }
    function applyCompleteSnapshot(active,overdue,month,prevMonth){
      const factoryCode=QMS_CONFIG.factoryCode,today=todayStr();
      const unchanged=statisticsSnapshot?.factory===factoryCode&&statisticsSnapshot.day===today&&[active,overdue,month,prevMonth].every((rows,index)=>sameRecords(statisticsSnapshot.rows[index],rows));
      if(unchanged)return false;
      const map=new Map();[...month,...overdue,...active].forEach(row=>{if(row.orderNumber)map.set(row.orderNumber,row);});
      const records=Array.from(map.values()).sort((a,b)=>(b.createDate||'').localeCompare(a.createDate||''));
      computeDerived(records,active,overdue.length,overdue);
      DASH.prevResultStats=computeResultStats(prevMonth);DASH.prevMonth=prevMonth;DASH.prevPassRate=DASH.prevResultStats.total?DASH.prevResultStats.passRate:null;
      DASH.prevSupplierCount=new Set(prevMonth.map(row=>row.supplierName||row.supplierCode||'')).size;
      sbPrevMap=new Map();computeSuppliers(prevMonth).forEach(row=>sbPrevMap.set(row.code,row.raw));
      if(sbPeriod==='month'&&supplierMonthOffset===0)sbSuppliersData=computeSbSuppliers(DASH.month);
      syncRecentSbTrend();renderAll();statisticsSnapshot={factory:factoryCode,day:today,rows:[active,overdue,month,prevMonth]};liveSnapshot={factory:factoryCode,day:today,active,overdue};
      return true;
    }
    async function loadCloudDashboard(mySeq){
      let snapshot;
      try{snapshot=await cloudRead('full');}
      catch(error){
        if(error.code!=='SNAPSHOT_WARMING')throw error;
        const live=await cloudRead('live');if(mySeq!==loadSeq)return false;
        if(!Array.isArray(live.active)||!Array.isArray(live.overdue)||!Number.isFinite(live.liveAt))throw error;
        applyLiveSnapshot(live.active,live.overdue);cloudSyncStamp(live);lastLiveTaskRefreshAt=Date.now();return false;
      }
      if(mySeq!==loadSeq)return false;
      if(!['active','overdue','month','prevMonth'].every(key=>Array.isArray(snapshot[key]))||!Number.isFinite(snapshot.liveAt)||!Number.isFinite(snapshot.statisticsAt))throw new Error('云端数据不完整');
      if(snapshot.statisticsAt>=cloudStatisticsAt){
        const active=snapshot.liveAt<cloudLiveAt?liveSnapshot?.active||snapshot.active:snapshot.active,overdue=snapshot.liveAt<cloudLiveAt?liveSnapshot?.overdue||snapshot.overdue:snapshot.overdue;
        applyCompleteSnapshot(active,overdue,snapshot.month,snapshot.prevMonth);
      }
      cloudSyncStamp(snapshot);lastLiveTaskRefreshAt=Date.now();
      if(supplierViewVisible()&&!sbTrendLoading)fetchSbTrend();return true;
    }
    function refreshVisibleDashboard() {
      const now = Date.now();
      if (document.visibilityState === 'hidden' || qmsLoading || liveTaskLoading || now < nextAutoRefreshAt) return;
      const statisticsDue = now >= nextStatisticsRefreshAt;
      if (!statisticsDue && now - lastLiveTaskRefreshAt < DASHBOARD_REFRESH_MS.tasks) return;
      // A single scheduler gives the complete snapshot priority and prevents
      // overlapping live/monthly requests or one-second retries after failure.
      nextAutoRefreshAt = now + DASHBOARD_REFRESH_MS.retry;
      return statisticsDue ? loadDashboardData(true) : refreshLiveTaskData();
    }
    function applyLiveSnapshot(active, overdue) {
      const day = todayStr();
      if (liveSnapshot?.factory === QMS_CONFIG.factoryCode && liveSnapshot.day === day && sameRecords(liveSnapshot.active,active) && sameRecords(liveSnapshot.overdue,overdue)) return false;
      liveSnapshot = {factory:QMS_CONFIG.factoryCode,day,active,overdue};
      DASH.liveTasks = uniqueRecords([...active, ...overdue]);
      DASH.pendingTotal = active.length;
      DASH.overdueTotal = overdue.length;
      DASH.inspectors = computeInspectors(active);
      const currentById = new Map(DASH.liveTasks.filter((r) => r.orderNumber).map((r) => [r.orderNumber, r]));
      const knownIds = new Set();
      const records = DASH.records.map((record) => {
        if (!record.orderNumber) return record;
        knownIds.add(record.orderNumber);
        const current = currentById.get(record.orderNumber);
        if (current) return current;
        if (String(record.inspectionStatus) === '0' || String(record.inspectionStatus) === '2') {
          return { ...record, inspectionStatus: '1', inspectionStatusName: '已完成' };
        }
        return record;
      });
      DASH.liveTasks.forEach((record) => {
        if (record.orderNumber && !knownIds.has(record.orderNumber)) records.push(record);
      });
      DASH.records = uniqueRecords(records).sort((a, b) => (b.createDate || '').localeCompare(a.createDate || ''));
      DASH.alerts = computeAlerts();
      if (statisticsSnapshot) renderKpis(); else renderPendingKpis();
      renderInspectors();
      renderAlerts();
      renderTableRows();
      return true;
    }
    async function refreshLiveTaskData() {
      if (liveTaskLoading || qmsLoading || document.visibilityState === 'hidden') return false;
      const factoryCode = QMS_CONFIG.factoryCode;
      const startedAtLoadSeq = loadSeq;
      liveTaskLoading = true;
      try {
        if(cloudEnabled()){
          const snapshot=await cloudRead('live');if(startedAtLoadSeq!==loadSeq||factoryCode!==QMS_CONFIG.factoryCode)return false;
          if(!Array.isArray(snapshot.active)||!Array.isArray(snapshot.overdue)||!Number.isFinite(snapshot.liveAt))throw new Error('云端任务不完整');
          if(snapshot.liveAt>=cloudLiveAt)applyLiveSnapshot(snapshot.active,snapshot.overdue);
          cloudSyncStamp(snapshot);lastLiveTaskRefreshAt=Date.now();return true;
        }
        const [active, overdue] = await Promise.all([
          qmsSelectAll({ factoryCode, inspectionStatus: '0' }),
          qmsSelectAll({ factoryCode, inspectionStatus: '2' })
        ]);
        if (startedAtLoadSeq !== loadSeq || factoryCode !== QMS_CONFIG.factoryCode) return false;
        applyLiveSnapshot(active,overdue);
        $('#lastRefresh').textContent = currentTimeString();
        lastLiveTaskRefreshAt = Date.now();
        return true;
      } catch (error) {
        console.error('Live task refresh failed', error);
        if(cloudEnabled()&&statisticsSnapshot)setSyncState(false,null,'cloud-stale');
        return false;
      } finally {
        liveTaskLoading = false;
      }
    }
    async function loadDashboardData(silent = false) {
      const mySeq = ++loadSeq;
      qmsLoading = true;
      // 先用本地缓存立即渲染，打开即见上次数据
      const fromCache = !statisticsSnapshot && loadCachedDash();
      if (!fromCache && (!silent || !statisticsSnapshot)) setSyncState(true);
      try {
        if (mySeq !== loadSeq) return;
        if(cloudEnabled()){
          try{return await loadCloudDashboard(mySeq);}
          catch(error){if(mySeq!==loadSeq||!useDirectQms(error))throw error;loadFactories();}
        }
        const today = todayStr();
        const monthStart = monthPrefix(0) + '-01';
        const prevRange = monthRange(-1);
        // 待办 = 进行中(0) + 超时未完成(2)；本月 = 合格率/结果/供应商统计；上月 = 环比
        // 四个数据集必须完整，避免把接口失败当作零数据并覆盖有效缓存。
        const factoryCode = QMS_CONFIG.factoryCode;
        let statisticsReady = false;
        const live = Promise.all([
          qmsSelectAll({ factoryCode, inspectionStatus: '0' }),
          qmsSelectAll({ factoryCode, inspectionStatus: '2' })
        ]).then(async value => {
          // Let an already-complete statistics batch settle before painting twice.
          await Promise.resolve();
          if (mySeq === loadSeq && !statisticsReady && !statisticsSnapshot && !wallboardMode && !supplierWallboardMode) {
            applyLiveSnapshot(...value); lastLiveTaskRefreshAt = Date.now();
          }
          return value;
        });
        const statistics = Promise.all([
          qmsSelectAll({ factoryCode, createDateStart: monthStart, createDateEnd: today }, 5000),
          qmsSelectAll({ factoryCode, createDateStart: prevRange.start, createDateEnd: prevRange.end }, 5000)
        ]).then(value => { statisticsReady = true; return value; });
        const settled = await Promise.allSettled([live, statistics]);
        if (mySeq !== loadSeq) return;
        const failed = settled.find(result => result.status === 'rejected');
        if (failed) throw failed.reason;
        const [active,overdue] = settled[0].value, [month,prevMonth] = settled[1].value;
        const unchanged = statisticsSnapshot?.factory === factoryCode && statisticsSnapshot.day === today &&
          [active,overdue,month,prevMonth].every((rows,index) => sameRecords(statisticsSnapshot.rows[index],rows));
        if (unchanged) { setSyncState(false); lastLiveTaskRefreshAt=Date.now(); $('#lastRefresh').textContent=currentTimeString(); return true; }
        applyCompleteSnapshot(active,overdue,month,prevMonth);
        saveDashCache(active, prevMonth);
        setSyncState(false);
        lastLiveTaskRefreshAt = Date.now();
        if (supplierViewVisible() && !sbTrendLoading) fetchSbTrend();
        return true;
      } catch (err) {
        if (mySeq !== loadSeq) return;
        console.error(err);
        if(cloudEnabled()&&statisticsSnapshot)setSyncState(false,null,'cloud-stale');
        else if (fromCache) { setSyncState(false, null, 'cached'); }
        else { setSyncState(false, err); if (!silent) showToast(ui('数据加载失败')); }
        return false;
      } finally {
        if (mySeq === loadSeq) {
          qmsLoading = false;
          nextStatisticsRefreshAt = Date.now() + (cloudEnabled()&&!statisticsSnapshot?DASHBOARD_REFRESH_MS.tasks:DASHBOARD_REFRESH_MS.statistics);
        }
      }
    }

    /* ===================== 原有 UI 逻辑 ===================== */
    function t(key) {
      if (locale === 'en-th' && I18N.en[key] && I18N.th[key]) return `${I18N.en[key]} · ${I18N.th[key]}`;
      if (locale === 'mix' && I18N.zh[key]) return `${I18N.zh[key]} · ${I18N.th[key] || I18N.zh[key]}`;
      return I18N[locale]?.[key] || ui(I18N.zh[key] || key);
    }
    function updatePageUi() {
      document.body.dataset.page = currentPage;
      document.title = t(currentPage === 'suppliers' ? 'supplier_page_title' : 'hero_title');
      const breadcrumbKey = currentPage === 'suppliers' ? 'breadcrumb_suppliers' : 'breadcrumb_overview';
      const breadcrumb = $('#breadcrumbCurrent');
      if (breadcrumb) breadcrumb.textContent = t(breadcrumbKey);
      $$('.nav-item[data-page]').forEach((item) => {
        const active = item.dataset.page === currentPage;
        item.classList.toggle('active', active);
        if (active) item.setAttribute('aria-current', 'page'); else item.removeAttribute('aria-current');
      });
    }
    function setPage(page, updateHash = true) {
      currentPage = validPages.includes(page) ? page : 'overview';
      if (page === 'tasks') history.replaceState(null, '', '#overview');
      updatePageUi();
      if (updateHash && window.location.hash !== `#${currentPage}`) history.pushState(null, '', `#${currentPage}`);
      if (currentPage === 'suppliers') renderSbBoard();
      // 切换到供应商页时，ECharts 图表从 display:none 变为可见，需重新 resize
      scheduleChartResize();
    }
    function updateSidebarUi() {
      const shell = $('.app-shell'), button = $('#sidebarToggle');
      shell.classList.toggle('sidebar-hidden', sidebarHidden);
      button.setAttribute('aria-pressed', sidebarHidden ? 'true' : 'false');
      button.setAttribute('aria-label', t(sidebarHidden ? 'sidebar_show' : 'sidebar_hide'));
      button.title = t(sidebarHidden ? 'sidebar_show' : 'sidebar_hide');
    }
    function updateWallboardUi() {
      const button = $('#wallboardToggle'), label = $('#wallboardToggleText');
      const supplierButton = $('#supplierWallboardToggle');
      const actionKey = wallboardMode ? 'exit_wallboard' : 'enter_wallboard';
      button.setAttribute('aria-pressed', wallboardMode ? 'true' : 'false');
      button.title = t(actionKey); label.textContent = t(actionKey);
      supplierButton.setAttribute('aria-pressed', supplierWallboardMode ? 'true' : 'false');
      supplierButton.title = t(supplierWallboardMode ? 'exit_supplier_wallboard' : 'supplier_wallboard_entry');
      $('#supplierWallboardToggleText').textContent = t(supplierWallboardMode ? 'exit_supplier_wallboard' : 'supplier_wallboard_entry');
      $('#wallboardExitText').textContent = t(supplierWallboardMode ? 'exit_supplier_wallboard' : 'exit_wallboard');
      const brand = $('#wallboardBrandTitle');
      if (brand) { brand.dataset.ui = supplierWallboardMode ? '供应商质量看板' : '来料检验看板'; brand.textContent = ui(brand.dataset.ui); }
      applyFactory();
    }
    let tableScroller = null, riskScroller = null;
    function stopTableAutoScroll() { tableScroller?.stop(); tableScroller = null; }
    function startTableAutoScroll(position = {}) {
      stopTableAutoScroll();
      if (!wallboardMode) return;
      if (!tableRows.length) return;
      tableScroller = createLoopingTableScroller($('.table-card .table-wrap'), {
        speed: 48, count: tableRows.length, ...position,
        renderWindow: (start, count) => {
          $('#iqcTableBody').innerHTML = Array.from({ length: count }, (_, i) => rowHtml(tableRows[(start + i) % tableRows.length])).join('');
        }
      });
    }
    function stopSbAutoScroll() { riskScroller?.stop(); riskScroller = null; }
    function startSbAutoScroll() {
      stopSbAutoScroll();
      if (supplierWallboardMode) riskScroller = createTableScroller($('.sb-risk-table-wrap'), { speed: 9 });
    }
    function syncWallboardClasses() {
      document.body.classList.toggle('wallboard-mode', wallboardMode);
      document.body.classList.toggle('supplier-wallboard-mode', supplierWallboardMode);
      const supplierBoard = $('#suppliers');
      if (supplierBoard) {
        if (supplierWallboardMode) supplierBoard.style.removeProperty('display');
        else supplierBoard.style.removeProperty('display');
      }
      if (!wallboardMode) stopTableAutoScroll();
      if (supplierWallboardMode) startSbAutoScroll();
      else stopSbAutoScroll();
      scheduleChartResize();
    }
    function setWallboardMode(enabled, useFullscreen = true) {
      if (enabled && !wallboardMode) {
        wallboardPreviousFlowRange = currentFlowRange;
        currentFlowRange = 'today';
      } else if (!enabled && wallboardMode && wallboardPreviousFlowRange) {
        currentFlowRange = wallboardPreviousFlowRange;
        wallboardPreviousFlowRange = null;
      }
      if (enabled) supplierWallboardMode = false;
      wallboardMode = Boolean(enabled);
      syncWallboardClasses(); updateWallboardUi();
      setFlowRange(currentFlowRange);
      renderTableRows();
      if (wallboardMode) renderSupplierRankings();
      if (wallboardMode && useFullscreen && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
      if (!wallboardMode && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    }
    function setSupplierWallboardMode(enabled, useFullscreen = true) {
      if (enabled && wallboardMode && wallboardPreviousFlowRange) {
        currentFlowRange = wallboardPreviousFlowRange;
        wallboardPreviousFlowRange = null;
      }
      if (enabled) wallboardMode = false;
      supplierWallboardMode = Boolean(enabled);
      syncWallboardClasses(); updateWallboardUi();
      renderTableRows();
      if (supplierWallboardMode) renderSbBoard();
      if (supplierWallboardMode && useFullscreen && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
      if (!supplierWallboardMode && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    }
    function updateWallboardClock() {
      if (document.hidden || (!wallboardMode && !supplierWallboardMode)) return;
      const now = new Date(); const pad = (v) => String(v).padStart(2, '0');
      $('#wallboardClock').textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    }
    function applyLocale() {
      try { localStorage.setItem('iqc_locale', locale); } catch {}
      translateStaticUi();
      $('#sbMonthLabel').textContent = supplierMonthLabel(supplierMonthOffset);
      setSyncState(syncState.loading, syncState.error, syncState.mode);
      document.documentElement.lang = locale === 'th' ? 'th' : ['en', 'en-th'].includes(locale) ? 'en' : 'zh-CN';
      document.documentElement.dataset.uiLocale = locale;
      $$('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
      $$('[data-i18n-placeholder]').forEach((node) => { node.placeholder = t(node.dataset.i18nPlaceholder); });
      $$('[data-locale]').forEach((button) => { button.classList.toggle('active', button.dataset.locale === locale); button.setAttribute('aria-pressed', button.dataset.locale === locale ? 'true' : 'false'); });
      if ($('#currentLanguageLabel')) $('#currentLanguageLabel').textContent = ({ zh: '中文', th: 'ไทย', en: 'English', mix: ui('中泰'), 'en-th': 'English + ไทย' })[locale];
      setFlowRange(currentFlowRange);
      updateSidebarUi(); updatePageUi(); updateWallboardUi();
      if (uiReady) {
        DASH.alerts = computeAlerts();
      renderKpis(); renderTrend(); renderResultStats(); renderInspectors(); renderAlerts(); renderTableRows(); renderSbBoard(); renderSupplierRankings();
      if ($('#alertsModalBackdrop').classList.contains('open')) openAlertsModal();
      if (openSupplierCode && $('#supplierDetailModalBackdrop').classList.contains('open')) openSupplierDetail(openSupplierCode);
      }
      setSyncState(syncState.loading, syncState.error, syncState.mode);
      updateDatePill();
    }
    function showToast(message) {
      $('#toastText').textContent = message;
      $('#toast').classList.add('show');
      clearTimeout(showToast.timer);
      showToast.timer = setTimeout(() => $('#toast').classList.remove('show'), 2600);
    }
    function currentTimeString() {
      const now = new Date(); const pad = (v) => String(v).padStart(2, '0');
      return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    }
    function openDetail(row) {
      const id = row.dataset.id;
      const rec = DASH.records.find((r) => r.orderNumber === id) || {};
      const c = row.cells;
      $('#detailTitle').textContent = id;
      $('#detailPart').textContent = rec.materialNumber != null ? rec.materialNumber : c[1].textContent.trim();
      $('#detailMaterial').textContent = rec.materialName != null ? rec.materialName : c[2].textContent.trim();
      $('#detailCategory').textContent = rec.materialCategory != null ? ui(rec.materialCategory) : c[3].textContent.trim();
      $('#detailSupplier').textContent = `${cleanSupplierName(rec.supplierName || '')} / ${rec.supplierCode || ''}`;
      $('#detailQuantity').textContent = rec.qty != null ? fmtQty(rec.qty) : c[6].textContent.trim();
      $('#detailInspector').textContent = rec.inspectorName || c[9].textContent.trim();
      $('#detailDate').textContent = rec.createDate || c[8].textContent.trim();
      $('#detailStatus').innerHTML = c[11].innerHTML;
      $('#detailSla').textContent = rec.totalTime ? durationDisplay(rec.totalTime) : ui(row.dataset.status === 'overdue' ? '已超时' : 'SLA 内');
      const done = (rec.inspectionStatus === '1' || rec.inspectionStatus === '3');
      $$('.timeline-step').forEach((step, i) => { step.classList.toggle('current', done ? i === 3 : i === 2); step.classList.toggle('done', done ? i < 4 : i < 2); });
      $('#detailBackdrop').classList.add('open');
    }
    function closeDetail() { $('#detailBackdrop').classList.remove('open'); }
    function downloadCsv() {
      const headers = [ui('单号'), ui('料号'), ui('物料名称'), ui('物料类别'), ui('收料工厂'), ui('供应商'), ui('供应商编码'), ui('来料数量'), ui('是否加急'), ui('送检日期'), ui('检验员'), ui('流程节点'), ui('时效状态'), ui('检验结果')];
      const values = tableRows.map((r) => {
        const st = mapStatus(r), res = mapResult(r);
        return [r.orderNumber, r.materialNumber, r.materialName || '', ui(r.materialCategory || ''), factoryDisplayName(QMS_CONFIG.factoryCode, QMS_CONFIG.factoryName), cleanSupplierName(r.supplierName), r.supplierCode || '', r.qty != null ? r.qty : '', r.expeditedFlagName === '是' ? t('yes') : t('no'), r.createDate || '', r.inspectorName || '', ui(r.taskName || ''), st.label, res.label];
      });
      const csv = [headers, ...values].map((line) => line.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
      const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url; link.download = `iqc-inspection-${todayStr()}.csv`; link.click();
      URL.revokeObjectURL(url);
      showToast(t('export_done'));
    }
    function applyFilters() {
      tablePage = 1;
      renderTableRows(true);
    }
    function enableSorting() {
      $$('th[data-sort]').forEach((header) => {
        header.addEventListener('click', () => {
          const type = header.dataset.sort;
          if (tableSort && tableSort.type === type) tableSort.direction *= -1;
          else tableSort = { type, direction: -1 };
          tablePage = 1;
          renderTableRows(true);
        });
      });
    }
    function bindEvents() {
      $('#displaySettings').addEventListener('toggle', event => {
        $('#displaySettingsToggle').setAttribute('aria-expanded', String(event.newState === 'open'));
      });
      $$('[data-locale]').forEach((button) => button.addEventListener('click', () => {
        locale = button.dataset.locale; applyLocale();
        $('#languageSettings').open = false;
      }));
      $$('.nav-item[data-page]').forEach((item) => item.addEventListener('click', (event) => { event.preventDefault(); setPage(item.dataset.page); }));
      window.addEventListener('hashchange', () => setPage(window.location.hash.slice(1), false));
      window.addEventListener('popstate', () => setPage(window.location.hash.slice(1), false));
      $('#sidebarToggle').addEventListener('click', () => { sidebarHidden = !sidebarHidden; updateSidebarUi(); });
      $('#wallboardToggle').addEventListener('click', () => setWallboardMode(!wallboardMode));
      $('#supplierWallboardToggle').addEventListener('click', () => setSupplierWallboardMode(!supplierWallboardMode));
      $('#urgentNotifyButton').addEventListener('click', () => window.IQCUrgent?.open(QMS_CONFIG.factoryCode));
      $('#wallboardExit').addEventListener('click', () => supplierWallboardMode ? setSupplierWallboardMode(false) : setWallboardMode(false));
      $('#wallboardFullscreen').addEventListener('click', async () => {
        try {
          if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
          else await document.exitFullscreen();
        } catch {}
      });
      document.addEventListener('fullscreenchange', () => {
        if (document.fullscreenElement) {
          // 进入全屏后，等布局稳定再统一重绘所有图表，消除"先错后对"的缩放跳变
          scheduleChartResize();
        }
        if (!document.fullscreenElement && wallboardMode) setWallboardMode(false, false);
        if (!document.fullscreenElement && supplierWallboardMode) setSupplierWallboardMode(false, false);
      });
      updateWallboardClock(); setInterval(updateWallboardClock, 1000);
      $$('[data-range]').forEach((button) => button.addEventListener('click', () => setFlowRange(button.dataset.range)));
      const searchInput = $('#globalSearch'), statusFilter = $('#statusFilter'), rangeFilter = $('#rangeFilter');
      let searchTimer;
      searchInput.addEventListener('input', () => { clearTimeout(searchTimer); searchTimer=setTimeout(applyFilters,120); });
      statusFilter.addEventListener('input',applyFilters);
      rangeFilter.addEventListener('change', () => {
        const isCustom = rangeFilter.value === 'custom';
        $('#dateStart').hidden = !isCustom;
        $('#dateEnd').hidden = !isCustom;
        $('#dateSep').hidden = !isCustom;
        if (DASH.records.length) { tablePage = 1; renderTableRows(true); }
      });
      const onCustomDate = async () => {
        await loadDateRange($('#dateStart').value, $('#dateEnd').value);
        tablePage = 1; renderTableRows(true);
      };
      $('#dateStart').addEventListener('change', onCustomDate);
      $('#dateEnd').addEventListener('change', onCustomDate);
      urgentFilter = $('#urgentFilter');
      urgentFilter.addEventListener('click', () => { urgentOnly = !urgentOnly; urgentFilter.classList.toggle('active', urgentOnly); applyFilters(); });
      $('#refreshBtn').addEventListener('click', () => {
        const button = $('#refreshBtn'); button.classList.add('is-loading');
        sbTrendFetchedAt = 0;
        loadDashboardData().then(() => { button.classList.remove('is-loading'); });
      });
      $('#exportBtn').addEventListener('click', downloadCsv);
      $('#prevPageBtn').addEventListener('click', () => { if (tablePage > 1) gotoPage(tablePage - 1); });
      $('#nextPageBtn').addEventListener('click', () => { if (tablePage < Math.ceil(tableRows.length / TABLE_PAGE_SIZE)) gotoPage(tablePage + 1); });
      $('#notificationBtn').addEventListener('click', openAlertsModal);
      $('#alertLink').addEventListener('click', openAlertsModal);
      $('#alertsModalClose').addEventListener('click', closeAlertsModal);
      $('#alertsModalBackdrop').addEventListener('click', (event) => { if (event.target === $('#alertsModalBackdrop')) closeAlertsModal(); });
      $('#plantSwitch').addEventListener('click', () => openSettingsModal());
      $('#plantSwitch').addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openSettingsModal(); } });
      $('#settingsModalClose').addEventListener('click', closeSettingsModal);
      $('#settingsModalBackdrop').addEventListener('click', (event) => { if (event.target === $('#settingsModalBackdrop')) closeSettingsModal(); });
      $('#factoryList').addEventListener('click', (event) => {
        const item = event.target.closest('.factory-item');
        if (item) selectFactory(item.dataset.code);
      });
      $('#supplierDetailModalClose').addEventListener('click', closeSupplierDetail);
      $('#supplierDetailModalBackdrop').addEventListener('click', (event) => { if (event.target === $('#supplierDetailModalBackdrop')) closeSupplierDetail(); });
      $$('#supplierRankBoard [data-supplier-mode]').forEach((button) => button.addEventListener('click', () => {
        supplierMode = button.dataset.supplierMode;
        $$('#supplierRankBoard [data-supplier-mode]').forEach((x) => x.classList.toggle('active', x === button));
        renderSupplierRankings();
      }));
      document.addEventListener('click', (event) => {
        const btn = event.target.closest('.detail-btn');
        if (btn) { event.stopPropagation(); openDetail(btn.closest('tr')); }
      });
      document.addEventListener('dblclick', (event) => {
        const row = event.target.closest('tr[data-status]');
        if (row) openDetail(row);
      });
      $('#modalClose').addEventListener('click', closeDetail);
      $('#modalCloseSecondary').addEventListener('click', closeDetail);
      $('#detailBackdrop').addEventListener('click', (event) => { if (event.target === $('#detailBackdrop')) closeDetail(); });
      $('#openQms').addEventListener('click', () => window.open('https://qms.sharetronic.com/qms-front/iqc/iqcDocuments', '_blank'));
      document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeDetail(); closeAlertsModal(); closeSupplierDetail(); } });
      enableSorting();
    }

    let supplierMode = 'bottom';
    let supplierMonthOffset = 0;
    let supplierRankings = [];
    let urgentOnly = false;
    let urgentFilter = null;
    let tablePage = 1;
    let tableRows = [];
    let tableSort = null;
    const TABLE_PAGE_SIZE = 20;
    let uiReady = false;

    applyLocale();
    if (window.location.hash === '#tasks') setPage('tasks', false);
    loadSavedFactory();
    applyFactory();
    loadFactories();
    bindEvents();
    initSupplierBoard();
    uiReady = true;
    applyFilters();
    loadDashboardData();
    setInterval(refreshVisibleDashboard, 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'hidden') {
        scheduleChartResize();
        refreshVisibleDashboard();
      }
    });
