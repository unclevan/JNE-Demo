import {esc,renderValue} from './components.js';
import {iconMap} from './icons.js';

export function drawer(adminDrawer,meta,activeAdminPage){
  if(!adminDrawer) return '';
  const rows=meta.rows||[], row=rows[adminDrawer.row]||[];
  return `<div class="admin-overlay" data-admin-action="close-drawer"></div><aside class="admin-drawer"><header><div><span>${esc(meta.section||'')}</span><b>${esc(adminDrawer.label||'查看详情')}</b><small>${esc(meta.title)}</small></div><button data-admin-action="close-drawer">×</button></header><div class="admin-drawer-body"><section class="drawer-summary"><i>${iconMap[activeAdminPage]||'◇'}</i><div><b>${renderValue(row[1]||row[0]||meta.title)}</b><p>请核对基础信息与处理记录后再执行操作。</p></div></section><h3>基础信息</h3><dl>${(meta.columns||[]).map((c,i)=>`<div><dt>${esc(c)}</dt><dd>${renderValue(row[i]||'暂未提供')}</dd></div>`).join('')}</dl><h3>处理记录</h3><div class="drawer-timeline"><div><i></i><p><b>系统创建记录</b><small>2026-10-12 09:18 · 自动同步</small></p></div><div><i></i><p><b>AI 完成辅助分析</b><small>2026-10-12 09:20 · 版本 V2.1</small></p></div><div><i></i><p><b>等待人工操作</b><small>当前节点 · ${esc(adminDrawer.label||'查看详情')}</small></p></div></div><aside>关键操作应保留处理人、时间和结果。</aside></div><footer><button data-admin-action="close-drawer">关闭</button><button class="primary" data-admin-action="drawer-confirm">确认操作</button></footer></aside>`;
}

export function modal(adminModal,meta){
  if(!adminModal) return '';
  return `<div class="admin-modal-backdrop" data-admin-action="close-modal"><section class="admin-modal" role="dialog" aria-modal="true"><header><div><b>${esc(adminModal.title)}</b><small>${esc(meta.title)}</small></div><button data-admin-action="close-modal">×</button></header><div><label>名称<input placeholder="请输入名称" value="${esc(meta.title)}-${new Date().getMonth()+1}月任务"/></label><label>负责人<select><option>张敏</option><option>赵倩</option><option>孙莉</option></select></label><label>优先级<select><option>普通</option><option>高</option><option>紧急</option></select></label><label class="wide">说明<textarea placeholder="请填写业务目标、适用范围或处理说明"></textarea></label><aside>请填写必要信息并核对业务规则。</aside></div><footer><button data-admin-action="close-modal">取消</button><button class="primary" data-admin-action="modal-confirm">确认创建</button></footer></section></div>`;
}
