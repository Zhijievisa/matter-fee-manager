/* Matter Fee Manager — interface strings (English + 简体中文).
 * {0} {1} … are placeholders. A key ending in _1 is the singular form used when the first argument is 1.
 */
(function (root) {
  'use strict';
  var STR = { en: {}, zh: {} };
  function add(key, en, zh) { STR.en[key] = en; STR.zh[key] = zh; }

  // statuses
  add('st0', 'Not started', '未开始');
  add('st1', 'Done · to invoice', '已完成 · 待开票');
  add('st2', 'Invoiced · unpaid', '已开票 · 待付款');
  add('st3', 'Paid', '已收款');

  // per-stage timing notes
  add('note_done_wait', 'Done {0}d ago, not invoiced', '完成 {0} 天未开票');
  add('note_done_today', 'Done today, to invoice', '今天完成，待开票');
  add('note_nodue', 'No due date set', '未设到期日');
  add('note_late', '{0} days overdue', '逾期 {0} 天');
  add('note_late_1', '1 day overdue', '逾期 1 天');
  add('note_today', 'Due today', '今天到期');
  add('note_in', 'Due in {0} days', '{0} 天后到期');
  add('note_in_1', 'Due in 1 day', '1 天后到期');
  add('note_paid_on', 'Paid {0}', '收款 {0}');
  add('note_paid', 'Paid', '已收款');
  add('note_part', 'Part paid {0}', '已收部分 {0}');

  // badges
  add('bd_over', 'Overdue {0} · {1}d', '逾期 {0} · {1}天');
  add('bd_unpaid', 'Unpaid {0}', '待付款 {0}');
  add('bd_toinv', 'To invoice {0}', '待开票 {0}');
  add('bd_full', 'Paid in full {0}', '费用已收清 {0}');
  add('bd_prog', 'Paid {0} / {1}', '已收 {0} / {1}');
  add('fee_progress', 'Fee progress', '收费进度');
  add('recv_now', 'Receivable now', '应收未收');

  // default template
  add('tpl_name', 'Three-stage example (fill in amounts)', '三阶段示例（金额自填）');
  add('tpl_s1', 'Deposit on engagement', '签约 / 首期');
  add('tpl_s2', 'Work delivered', '工作交付');
  add('tpl_s3', 'Completion', '结案');

  // connector: buttons, menus, dialogs
  add('btn_fee', 'Fee schedule', '收费表');
  add('sec_title', 'Staged fee schedule', '分阶段收费表');
  add('btn_recv', 'Receivables', '应收总览');
  add('ov_title', 'Matter Fee · Receivables', 'Matter Fee · 应收总览');
  add('set_title', 'Matter Fee settings', 'Matter Fee 设置');
  add('new_blank', 'New blank fee schedule', '新建空白收费表');
  add('use_tpl', 'Use template: {0}', '套用模板：{0}');
  add('append_tpl', 'Append template stages: {0}', '追加模板阶段：{0}');
  add('del_menu', 'Delete this card\'s fee schedule…', '删除本卡收费表…');
  add('open_ov', 'Open receivables overview', '打开应收总览');
  add('too_many', 'Too many stages: this would exceed Trello\'s per-card storage limit. Nothing was added.', '阶段太多，超出 Trello 单卡存储上限，未追加。');
  add('del_title', 'Delete fee schedule', '删除收费表');
  add('del_msg', 'This deletes every fee stage recorded on this card. It cannot be undone.', '将删除本卡片的全部收费阶段记录，无法恢复。');
  add('del_ok', 'Delete', '删除');
  add('cancel', 'Cancel', '取消');

  // card-back section
  add('err_amount', 'An amount is not valid (digits only, up to two decimals). Fix it, then save.', '有金额格式不对（只能是数字，最多两位小数），改正后再保存。');
  add('err_recv', 'Received cannot be more than the stage amount. Set the stage to Paid instead.', '已收金额不能超过阶段金额。全部收到请直接把状态改为「已收款」。');
  add('err_size', 'This exceeds Trello\'s per-card storage limit (about 4,000 characters). Shorten stage names or use fewer stages.', '内容超出 Trello 单卡存储上限（约 4000 字符）。请缩短阶段名称或减少阶段数。');
  add('err_save', 'Save failed: {0}. Your edits are still on the page; try again.', '保存失败：{0}。修改仍在页面上，可重试。');
  add('err_unknown', 'unknown error', '未知错误');
  add('err_conflict', 'Someone else changed this fee schedule while you were editing. Nothing has been overwritten yet.', '在你编辑期间，其他人修改了这张卡片的收费表。目前没有覆盖任何内容。');
  add('btn_reload', 'Load their version (discard mine)', '载入对方的版本（放弃我的修改）');
  add('btn_overwrite', 'Keep mine (overwrite theirs)', '保留我的（覆盖对方的）');
  add('k_total', 'Contract total', '合同总额');
  add('n_stages', '{0} stages', '{0} 个阶段');
  add('n_stages_1', '1 stage', '1 个阶段');
  add('k_recv', 'Received', '已收款');
  add('n_of_stages', '{0} / {1} stages paid', '{0} / {1} 阶段已收清');
  add('sub_toinv', 'To invoice {0}', '待开票 {0}');
  add('sub_unpaid', 'Unpaid {0}', '待付款 {0}');
  add('sub_over', '{0}d overdue', '逾期 {0} 天');
  add('k_now', 'Receivable now', '应收未收');
  add('sub_none', 'Nothing due right now', '目前没有该收的款');
  add('k_notdue', 'Not yet due', '未到阶段');
  add('sub_notdone', 'Work not done yet', '工作未完成，暂不收');
  add('lg_recv', 'Received', '已收款');
  add('lg_over', 'Overdue', '逾期未付');
  add('lg_inv', 'Invoiced, unpaid', '已开票待付款');
  add('lg_done', 'Done, to invoice', '已完成待开票');
  add('lg_notdue', 'Not yet due', '未到阶段');
  add('mismatch', 'Stages add up to {0} ≠ contract total {1} (difference {2}). Check the stage amounts or the contract total.', '阶段合计 {0} ≠ 合同总额 {1}（差 {2}）。请核对阶段金额或合同总额。');
  add('ro', 'Read-only (you cannot edit this card)', '只读（你对这张卡片没有编辑权限）');
  add('saving', 'Saving…', '保存中…');
  add('unsaved', 'Unsaved changes', '有未保存的修改');
  add('discard', 'Discard', '撤销');
  add('save', 'Save', '保存');
  add('saved', 'Saved', '已保存');
  add('ph_stage', 'Stage name (e.g. Work delivered)', '阶段名称（如：递交申请）');
  add('ph_inv', 'Invoice no.', '发票号');
  add('ti_paid', 'Date paid', '收款日');
  add('ti_due', 'Payment due date (applies once invoiced)', '付款到期日（开票后生效）');
  add('confirm_del', 'Confirm delete', '确认删除');
  add('ti_del', 'Delete this stage', '删除此阶段');
  add('d_done', 'Done {0}', '完成 {0}');
  add('d_inv', 'Invoiced {0}', '开票 {0}');
  add('l_paid', 'Paid', '收款日');
  add('l_due', 'Due', '到期日');
  add('l_recv', 'Received', '已收');
  add('ti_recv', 'Amount received so far on this invoice (part payment)', '这张账单目前已收到的金额（部分付款）');
  add('up', 'Move up', '上移');
  add('down', 'Move down', '下移');
  add('empty', 'No fee stages yet.', '还没有收费阶段。');
  add('h_stage', 'Stage', '阶段');
  add('h_amount', 'Amount', '金额');
  add('h_status', 'Status', '状态');
  add('optional', 'optional', '可不填');
  add('demo', 'Demo mode: not connected to Trello. The data is fictional and resets on refresh.', '演示模式：未连接 Trello，数据为虚构示例，刷新即还原。');
  add('add_stage', '+ Add stage', '+ 添加阶段');
  add('contract', 'Contract total (for cross-check)', '合同总额（用于核对）');
  add('no_access', 'Fee details are visible to board members with edit access only.', '收费明细仅对有编辑权限的看板成员显示。');

  // overview
  add('err_read', 'Could not read board data: {0}', '读取看板数据失败：{0}');
  add('open_card', 'Open card', '打开卡片');
  add('t_over', 'Overdue', '逾期未付');
  add('t_over_sub', 'Past the due date', '已过付款到期日');
  add('t_inv', 'Invoiced, unpaid', '已开票待付款');
  add('t_inv_sub', 'Not yet due', '未到期');
  add('t_done', 'Done, to invoice', '已完成待开票');
  add('t_done_sub', 'Time to bill', '该发账单了');
  add('t_bal', 'Contract balance', '合同剩余未收');
  add('t_bal_sub', 'Incl. stages not started', '含未到阶段');
  add('t_recv', 'Total received', '已收款合计');
  add('t_recv_sub', '{0} matters with a schedule', '{0} 个案件有收费表');
  add('t_recv_sub_1', '1 matter with a schedule', '1 个案件有收费表');
  add('none_todo', 'Nothing to invoice or chase right now.', '目前没有需要开票或催款的阶段。');
  add('c_matter', 'Matter (card)', '案件（卡片）');
  add('c_list', 'List', '列表');
  add('c_stage', 'Stage', '阶段');
  add('c_amount', 'Outstanding', '未收金额');
  add('c_status', 'Status', '状态');
  add('c_inv', 'Invoice no.', '发票号');
  add('c_timing', 'Timing', '时间');
  add('of_amount', 'of {0}', '共 {0}');
  add('unnamed', '(unnamed stage)', '（未命名阶段）');
  add('none_all', 'No card on this board has a fee schedule yet. Open a card, then use the "Fee schedule" Power-Up button to create one.', '这个看板上还没有卡片建立收费表。打开卡片，用 Power-Up 的「收费表」按钮新建。');
  add('c_total', 'Contract total', '合同总额');
  add('c_received', 'Received', '已收');
  add('c_now', 'Receivable now', '应收未收');
  add('c_notdue', 'Not yet due', '未到阶段');
  add('c_prog', 'Progress', '进度');
  add('mismatch_short', 'Stages ≠ contract total', '阶段合计 ≠ 合同总额');
  add('demo_short', 'Demo mode: fictional data.', '演示模式：虚构数据。');
  add('h_todo', 'Needs follow-up', '需要跟进');
  add('h_todo_sub', '{0} stages · overdue → to invoice → not yet due', '{0} 个阶段 · 逾期 → 待开票 → 未到期');
  add('h_todo_sub_1', '1 stage', '1 个阶段');
  add('h_all', 'All matters', '全部案件');
  add('h_all_sub', 'sorted by amount receivable now', '按应收未收金额排序');
  add('footnote', 'Figures come from each card\'s fee schedule (as at {0}; archived cards excluded). Amounts are entered by hand and are not accounting or trust records.', '数据来自各卡片的收费表（统计日期 {0}，不含已归档卡片）。金额为手工录入，不是会计/信托账记录。');
  add('export', 'Export CSV', '导出 CSV');
  add('export_hint', 'Copy this text and paste it into a spreadsheet, or save it as a .csv file.', '复制下面的文字粘贴到表格软件，或另存为 .csv 文件。');
  add('copy', 'Copy', '复制');
  add('copied', 'Copied', '已复制');
  add('close', 'Close', '关闭');
  add('csv_head', 'Card,List,Stage,Amount,Received,Outstanding,Status,Invoice no.,Due date,Date paid,Date done,Date invoiced', '卡片,列表,阶段,金额,已收,未收,状态,发票号,到期日,收款日,完成日,开票日');

  // settings
  add('s_lang', 'Language', '界面语言');
  add('s_lang_auto', 'Automatic (follow Trello / browser)', '自动（跟随 Trello / 浏览器）');
  add('s_cur', 'Currency symbol', '货币符号');
  add('s_terms', 'Default payment terms (days from invoice to due date)', '默认付款期限（开票后多少天到期）');
  add('s_days', ' days', ' 天');
  add('s_tpls', 'Stage templates (one per line: Stage name | amount | collector; amount 0 = fill in later, collector optional)', '阶段模板（每行：阶段名称 | 金额 | 收款人；金额可写 0 以后再填，收款人可不写）');
  add('ph_tpl_name', 'Template name', '模板名称');
  add('ph_tpl_lines', 'One stage per line: Stage name | amount | collector\ne.g. Work delivered | 2200 | Karen', '每行一个阶段：阶段名称 | 金额 | 收款人\n例：递交申请 | 2200 | 小金');
  add('del_tpl', 'Delete template', '删除模板');
  add('new_tpl', '+ New template', '+ 新模板');
  add('save_settings', 'Save settings', '保存设置');
  add('e_noname', 'Template {0} has no name', '第 {0} 个模板没有名称');
  add('e_badline', '"{0}": line {1} is not valid', '「{0}」第 {1} 行格式不对');
  add('e_tplname', 'Template {0}', '模板 {0}');
  add('e_size', 'The settings exceed Trello\'s board storage limit (about 4,000 characters). Please trim the templates.', '设置内容超出 Trello 看板存储上限（约 4000 字符），请删减模板。');
  add('about', 'Matter Fee Manager {0} · Fee data is stored only in your Trello board.', 'Matter Fee Manager {0} · 收费数据只保存在你的 Trello 看板里。');
  add('privacy', 'Privacy', '隐私政策');
  add('support', 'Help & support', '帮助与支持');

  // welcome (shown once when the Power-Up is enabled on a board)
  add('wel_title', 'Welcome to Matter Fee Manager', '欢迎使用 Matter Fee Manager');
  add('wel_intro', 'Track fixed-fee work in billing stages, and see what to invoice and what is overdue.', '把固定收费的工作拆成收费阶段，随时看到该开票和已逾期的款项。');
  add('wel_1', 'Open a card, click the Power-Ups (rocket) button below it, then "Fee schedule" to create a schedule.', '打开一张卡片，点卡片下方的 Power-Ups（火箭）按钮，再点「收费表」新建。');
  add('wel_2', 'Move each stage along: Not started → Done · to invoice → Invoiced · unpaid → Paid. Badges on the card front update as you go.', '逐步推进每个阶段：未开始 → 已完成·待开票 → 已开票·待付款 → 已收款。卡片正面的徽章会随之更新。');
  add('wel_3', 'Use "Receivables" at the top of the board for everything that needs invoicing or chasing.', '看板顶部的「应收总览」列出所有需要开票或催款的阶段。');
  add('wel_data', 'Your data stays on this Trello board. There is no external server and no account to create. Fee figures are shown only to board members with edit access; do not use this on public boards for confidential figures.', '数据只保存在这个 Trello 看板里，没有外部服务器，也不需要注册账号。收费数字仅对有编辑权限的看板成员显示；涉及保密数字时不要用在公开看板上。');
  add('wel_set', 'Language, currency symbol, payment terms and templates are under this Power-Up\'s Settings.', '语言、货币符号、付款期限和模板，都在本 Power-Up 的「设置」里。');
  add('wel_ok', 'Got it', '知道了');

  // 1.2: bookkeeping confirmation and disbursements
  add('bk_in', 'Recorded in {0}', '{0} 已记账');
  add('bk_generic', 'Recorded in books', '已记账');
  add('bk_books', 'the books', '账上');
  add('ti_bk_fee', 'Tick once you have checked this payment is recorded in your bookkeeping software', '确认这笔收款已经在记账软件里记录后打勾');
  add('bk_out', 'Outlay recorded', '垫付已记账');
  add('bk_out_in', 'Outlay recorded in {0}', '垫付已记账（{0}）');
  add('bk_rep', 'Repayment recorded', '还款已记账');
  add('bk_rep_in', 'Repayment recorded in {0}', '还款已记账（{0}）');
  add('ti_bk_out', 'Tick once the payment the firm made is recorded in your bookkeeping software', '本所付出的这笔垫付已在记账软件里记录后打勾');
  add('ti_bk_rep', 'Tick once the client\'s repayment is recorded in your bookkeeping software', '客户还回的这笔款已在记账软件里记录后打勾');
  add('i_owed', 'client has not reimbursed', '客户未还');
  add('i_out', 'outlay not recorded', '垫付未记账');
  add('i_rep', 'repayment not recorded', '还款未记账');
  add('sub_unbooked', '{0} not recorded', '{0} 笔未记账');
  add('bd_unbooked', 'Not recorded: {0}', '未记账 {0} 笔');
  add('bd_disb', 'Disb. owed {0}', '垫付未还 {0}');
  add('h_disb', 'Disbursements (paid on the client\'s behalf)', '垫付费用（替客户支付）');
  add('ph_disb', 'Disbursement (e.g. Visa application charge)', '垫付项目（如：签证申请费）');
  add('l_disb_out', 'Paid out', '垫付日');
  add('ti_disb_out', 'Date the firm paid this on the client\'s behalf', '本所替客户付款的日期');
  add('l_disb_back', 'Client reimbursed', '客户已还');
  add('ti_disb_back', 'Tick when the client has paid this back; the date can be changed', '客户还款后打勾，日期可修改');
  add('ti_del_disb', 'Delete this disbursement', '删除此垫付');
  add('add_disb', '+ Add disbursement', '+ 添加垫付');
  add('ds_out', 'Paid out {0}', '共垫付 {0}');
  add('ds_owed', 'Owed by client {0}', '客户未还 {0}');
  add('ds_unbooked', '{0} not recorded in {1}', '{0} 笔未记账');
  add('ds_unbooked_1', '1 not recorded in {1}', '1 笔未记账');
  add('ds_allbooked', 'All recorded', '全部已记账');
  add('ds_none', 'None yet', '暂无');
  add('disb_owed', 'Disbursements owed', '垫付未还');
  add('s_bk', 'Bookkeeping software name (shown on the "Recorded in …" tick box, e.g. Xero)', '记账软件名称（显示在「… 已记账」勾选框上，如 Xero）');
  add('ph_bk', 'e.g. Xero', '如 Xero');
  add('t_disb', 'Disbursements owed', '垫付未还');
  add('t_disb_sub', '{0} items not reimbursed', '{0} 笔客户未还');
  add('t_disb_sub_1', '1 item not reimbursed', '1 笔客户未还');
  add('t_unbooked', 'Not recorded', '未记账');
  add('t_unbooked_sub', 'Payments + disbursements', '收款 + 垫付');
  add('h_check', 'Disbursements and bookkeeping to check', '需要核对的垫付和记账');
  add('h_check_sub', '{0} items', '{0} 项');
  add('h_check_sub_1', '1 item', '1 项');
  add('none_check', 'Every payment received and every disbursement is recorded, and no disbursement is owed.', '所有收款和垫付都已记账，也没有客户未还的垫付。');
  add('c_item', 'Item', '项目');
  add('c_what', 'To check', '需处理');
  add('k_fee_unbooked', 'Payment received, not recorded', '已收款，未记账');
  add('k_disb_owed', 'Disbursement, client has not reimbursed', '垫付，客户未还');
  add('k_disb_unbooked', 'Disbursement, not recorded', '垫付，未记账');
  add('k_disb_both', 'Disbursement, not reimbursed and not recorded', '垫付，客户未还且未记账');
  add('disb_label', 'Disbursement', '垫付');
  add('ph_who', 'Collector', '收款负责人');
  add('l_who', 'Collector', '收款人');
  add('ti_who', 'Who is responsible for collecting this stage. Fees are settled with each collector only for their own stages.', '这一阶段的收款负责人。结算时每个人只按自己负责的阶段结算。');
  add('h_who_card', 'By collector:', '按收款人：');
  add('who_line', '{0}, received {1}', '{0}，已收 {1}');
  add('who_none', 'No collector set', '未指定收款人');
  add('who_none_hint', 'Set a collector on these stages before settling', '结算前请先给这些阶段指定收款人');
  add('h_who', 'Settlement by collector', '按收款人结算');
  add('h_who_sub', 'each person only for the stages they collect', '每人只算自己负责收款的阶段');
  add('none_who', 'No stage has a collector yet. Fill in “Collector” on each stage.', '还没有阶段填写收款人。请在每个阶段填「收款人」。');
  add('c_who', 'Collector', '收款人');
  add('c_who_n', 'Stages', '阶段数');
  add('who_n', '{0} stages · {1} cards', '{0} 个阶段 · {1} 张卡');
  add('c_bal', 'Balance to collect', '剩余未收');
  add('who_show', 'Details', '明细');
  add('who_hide', 'Hide', '收起');
  add('who_detail', 'Stages collected by {0} ({1})', '{0} 负责收款的阶段（{1} 个）');
  add('s_ppl', 'Collectors (one name per line; offered as suggestions on each stage)', '收款人名单（每行一个名字，填阶段时可直接选）');
  add('ph_ppl', 'e.g.\n小金\nKaren', '例：\n小金\nKaren');
  add('csv_head2', 'Card,List,Type,Item,Collector,Amount,Received/reimbursed,Outstanding,Status,Invoice no.,Due date,Date paid/reimbursed,Date done/paid out,Date invoiced,Recorded in books (payment/outlay),Repayment recorded', '卡片,列表,类型,项目,收款人,金额,已收/已还,未收,状态,发票号,到期日,收款日/还款日,完成日/垫付日,开票日,记账日/垫付记账日,还款记账日');
  add('type_fee', 'Fee stage', '收费阶段');
  add('st_d_back', 'Reimbursed', '客户已还');
  add('st_d_owed', 'Owed by client', '客户未还');

  root.MFM_STR = STR;
  if (typeof module !== 'undefined' && module.exports) module.exports = STR;
})(typeof window !== 'undefined' ? window : globalThis);
