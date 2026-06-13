import React, { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronRight, Hash, Tag, Globe, Plus, Pencil, Trash2, X, Save } from 'lucide-react';
import { CATEGORY_CONFIG, ChannelInfo } from '../channelData';

interface ChannelTabProps {
  onCopy: (text: string, id: string) => void;
  copiedSection: string | null;
  channels: ChannelInfo[];
  onChannelsChange?: (channels: ChannelInfo[]) => void;
  onDeleteChannel?: (id: string, name: string) => void;
}

const COLOR_MAP: Record<string, string> = {
  red:    'bg-red-500/10 border-red-500/30 text-red-400',
  orange: 'bg-orange-500/10 border-orange-500/30 text-orange-400',
  amber:  'bg-amber-500/10 border-amber-500/30 text-amber-400',
  blue:   'bg-blue-500/10 border-blue-500/30 text-blue-400',
  emerald:'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
  purple: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
  rose:   'bg-rose-500/10 border-rose-500/30 text-rose-400',
  pink:   'bg-pink-500/10 border-pink-500/30 text-pink-400',
  cyan:   'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
  teal:   'bg-teal-500/10 border-teal-500/30 text-teal-400',
  violet: 'bg-violet-500/10 border-violet-500/30 text-violet-400',
  lime:   'bg-lime-500/10 border-lime-500/30 text-lime-400',
  indigo: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
};

const ACCENT_MAP: Record<string, string> = {
  red: 'text-red-400', orange: 'text-orange-400', amber: 'text-amber-400',
  blue: 'text-blue-400', emerald: 'text-emerald-400', purple: 'text-purple-400',
  rose: 'text-rose-400', pink: 'text-pink-400', cyan: 'text-cyan-400',
  teal: 'text-teal-400', violet: 'text-violet-400', lime: 'text-lime-400', indigo: 'text-indigo-400',
};

const COLOR_OPTIONS = ['red','orange','amber','blue','emerald','purple','rose','pink','cyan','teal','violet','lime','indigo'];
const COLOR_DOT_MAP: Record<string, string> = {
  red: 'bg-red-500', orange: 'bg-orange-500', amber: 'bg-amber-500',
  blue: 'bg-blue-500', emerald: 'bg-emerald-500', purple: 'bg-purple-500',
  rose: 'bg-rose-500', pink: 'bg-pink-500', cyan: 'bg-cyan-500',
  teal: 'bg-teal-500', violet: 'bg-violet-500', lime: 'bg-lime-500', indigo: 'bg-indigo-500',
};
type TabType = 'all' | 'hero' | 'new' | 'combo';

// ── Blank channel template ──────────────────────────────────────────────────
function blankChannel(category: 'hero' | 'new' | 'combo'): Omit<ChannelInfo, 'id'> {
  const catLabel = category === 'hero' ? 'Gốc Hero' : category === 'new' ? 'Tuyến Mới' : 'Kết hợp';
  const CATEGORY_COLOR: Record<string, string> = { hero: 'red', new: 'blue', combo: 'purple' };
  return {
    name: '', nameVi: '', category,
    categoryLabel: catLabel,
    mainKeyword: '', subKeywords: [],
    descriptionEn: '', descriptionVi: '',
    tags: [], hashtags: [],
    promptBanner: '', promptAvatar: '',
    color: CATEGORY_COLOR[category] ?? 'blue',
  };
}

// ── Channel Form Modal ──────────────────────────────────────────────────────
function ChannelFormModal({
  initial, category, channels, onSave, onClose,
}: {
  initial?: ChannelInfo;
  category: 'hero' | 'new' | 'combo';
  channels: ChannelInfo[];
  onSave: (ch: ChannelInfo) => void;
  onClose: () => void;
}) {
  const GROUP_LABEL: Record<string, string> = { hero: 'Gốc Hero', new: 'Tuyến Mới', combo: 'Kết hợp' };
  const nextIndex = channels.filter(c => c.category === category).length + 1;
  const autoLabel = `${GROUP_LABEL[category]} ${nextIndex}`;

  const base = initial ?? { id: '', ...blankChannel(category) };
  // For add mode, override categoryLabel with the auto-computed one
  const AVATAR_TEMPLATE = '';
  const initForm = initial
    ? { ...base, promptBanner: base.promptBanner ?? '', promptAvatar: base.promptAvatar ?? '' }
    : { ...base, categoryLabel: autoLabel, promptBanner: base.promptBanner ?? '', promptAvatar: base.promptAvatar ?? '' };
  const [form, setForm] = useState<ChannelInfo>(initForm);
  const set = (field: keyof ChannelInfo, val: string) => setForm(p => ({ ...p, [field]: val }));
  const setTags = (val: string) =>
    setForm(p => ({ ...p, tags: val.split(',').map(s => s.trim()).filter(Boolean) }));
  const setHashtags = (val: string) =>
    setForm(p => ({
      ...p,
      hashtags: val.split(/[\s,]+/).map(s => s.trim()).filter(Boolean)
        .map(s => s.startsWith('#') ? s : `#${s}`),
    }));
  const setSubKeywords = (val: string) =>
    setForm(p => ({ ...p, subKeywords: val.split(',').map(s => s.trim()).filter(Boolean) }));

  const handleSave = () => {
    if (!form.name.trim()) return;
    const id = initial?.id || `${category}-${Date.now()}`;
    onSave({ ...form, id });
    onClose();
  };

  const labelCls = 'text-[9px] font-bold uppercase tracking-widest text-slate-500 block mb-1';
  const inputCls = 'w-full bg-navy-900 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:border-accent-yellow/50 outline-none transition-all';
  const textCls = `${inputCls} resize-none custom-scrollbar-mini`;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div onClick={onClose} className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" />
      <div className="relative w-full max-w-lg bg-navy-800 border border-white/10 rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${category === 'hero' ? 'bg-red-400' : category === 'new' ? 'bg-blue-400' : 'bg-purple-400'}`} />
            <h3 className="text-sm font-bold text-white">
              {initial ? 'Hiệu chỉnh kênh' : 'Thêm kênh mới'} — <span className="text-accent-yellow">{category === 'hero' ? 'Hero' : category === 'new' ? 'Mới' : 'Kết hợp'}</span>
            </h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-lg text-slate-500"><X className="w-4 h-4" /></button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-5 py-4 space-y-3 custom-scrollbar">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Tên kênh (EN) *</label>
              <input className={inputCls} value={form.name} onChange={e => set('name', e.target.value)} placeholder="Expat Home Truths" />
            </div>
            <div>
              <label className={labelCls}>Tên kênh (VI)</label>
              <input className={inputCls} value={form.nameVi} onChange={e => set('nameVi', e.target.value)} placeholder="Sự thật hồi hương" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Nhãn danh mục</label>
              <input className={inputCls} value={form.categoryLabel} onChange={e => set('categoryLabel', e.target.value)} placeholder="Gốc Hero 1" />
            </div>
            <div>
              <label className={labelCls}>Màu sắc</label>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {COLOR_OPTIONS.map(c => (
                  <button key={c} onClick={() => setForm(p => ({ ...p, color: c }))}
                    className={`w-5 h-5 rounded-full border-2 transition-all ${COLOR_DOT_MAP[c] ?? ''} ${form.color === c ? 'border-white scale-125 shadow-lg' : 'border-transparent opacity-70 hover:opacity-100 hover:scale-110'}`} />
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className={labelCls}>Từ khoá chính</label>
            <input className={inputCls} value={form.mainKeyword} onChange={e => set('mainKeyword', e.target.value)} placeholder="Vietnamese Repatriation" />
          </div>

          <div>
            <label className={labelCls}>Từ khoá phụ <span className="normal-case text-slate-600 font-normal">(cách nhau bởi dấu phẩy)</span></label>
            <textarea className={textCls} rows={3}
              value={form.subKeywords.join(', ')}
              onChange={e => setSubKeywords(e.target.value)}
              placeholder="Returning to Vietnam, Viet Kieu stories, Vietnam retirement" />
          </div>
          <div>
            <label className={labelCls}>Mô tả (EN)</label>
            <textarea className={textCls} rows={3} value={form.descriptionEn} onChange={e => set('descriptionEn', e.target.value)} />
          </div>

          <div>
            <label className={labelCls}>Mô tả (VI)</label>
            <textarea className={textCls} rows={3} value={form.descriptionVi} onChange={e => set('descriptionVi', e.target.value)} />
          </div>

          <div>
            <label className={labelCls}>Prompt Banner</label>
            <textarea className={textCls} rows={3} value={form.promptBanner} onChange={e => set('promptBanner', e.target.value)} placeholder="Mô tả hình ảnh banner cho AI tạo ảnh..." />
          </div>

          <div>
            <label className={labelCls}>Prompt Avatar <span className="normal-case text-slate-600 font-normal">(2 prompt, bắt đầu bằng “Avatar Prompt 1:” và “Avatar Prompt 2:”)</span></label>
            <textarea className={textCls} rows={8} value={form.promptAvatar} onChange={e => set('promptAvatar', e.target.value)}
              placeholder={`Avatar Prompt 1: Mô tả hình ảnh avatar phong cách 1...\n\nAvatar Prompt 2: Mô tả hình ảnh avatar phong cách 2...`} />
          </div>

          <div>
            <label className={labelCls}>Tags <span className="normal-case text-slate-600 font-normal">(cách nhau bởi dấu phẩy)</span></label>
            <textarea className={textCls} rows={3}
              value={form.tags.join(', ')}
              onChange={e => setTags(e.target.value)}
              placeholder="Vietnamese Repatriation, Việt kiều hồi hương, Returning to Vietnam" />
          </div>

          <div>
            <label className={labelCls}>Hashtags <span className="normal-case text-slate-600 font-normal">(mỗi hashtag bắt đầu bằng #, cách nhau bởi khoảng trắng)</span></label>
            <textarea className={textCls} rows={3}
              value={form.hashtags.join(' ')}
              onChange={e => setHashtags(e.target.value)}
              placeholder="#VietnameseRepatriation #VietKieuHoiHuong #VietKieu" />
          </div>


        </div>

        {/* Footer */}
        <div className="flex gap-2 px-5 py-4 border-t border-white/5 shrink-0">
          <button onClick={onClose} className="flex-1 py-2 rounded-xl text-[11px] font-bold text-slate-400 border border-white/10 hover:bg-white/5 transition-colors">Hủy</button>
          <button onClick={handleSave} disabled={!form.name.trim()}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[11px] font-bold bg-accent-yellow text-navy-950 hover:bg-accent-yellow/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            <Save className="w-3.5 h-3.5" />
            {initial ? 'Lưu thay đổi' : 'Thêm kênh'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Channel Card ────────────────────────────────────────────────────────────
function ChannelCard({
  channel, index, onCopy, copiedSection, onEdit, onDelete,
}: {
  channel: ChannelInfo;
  index: number;
  onCopy: (text: string, id: string) => void;
  copiedSection: string | null;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState<'desc' | 'tags-hashtags'>('desc');
  const colorClass = COLOR_MAP[channel.color] || COLOR_MAP.blue;
  const accentClass = ACCENT_MAP[channel.color] || ACCENT_MAP.blue;
  const catCfg = CATEGORY_CONFIG[channel.category];

  return (
    <div className={`group/card border rounded-xl overflow-hidden transition-all duration-300 ${expanded ? 'bg-navy-800/60' : 'bg-navy-800/30 hover:bg-navy-800/50'} border-white/5`}>
      {/* Header */}
      <div className="flex items-center gap-2 pr-2">
        <button onClick={() => setExpanded(!expanded)} className="flex-1 flex items-center gap-3 p-3 text-left">
          <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 text-[10px] font-black ${colorClass}`}>
            {index}
          </div>
          <div className="flex-1 min-w-0">
            <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2 min-w-0">
              <span className="text-sm font-bold text-slate-100 truncate">
                {channel.name}{channel.nameVi ? <span className="text-slate-400 font-normal"> | {channel.nameVi}</span> : ''}
              </span>
              <button
                onClick={e => {
                  e.stopPropagation();
                  const text = channel.nameVi ? `${channel.name} | ${channel.nameVi}` : channel.name;
                  onCopy(text, `ch-name-${channel.id}`);
                }}
                className="flex items-center gap-1 px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-[9px] font-bold text-slate-400 hover:text-slate-200 hover:bg-white/10 transition-all shrink-0"
                title="Sao chép tên kênh"
              >
                {copiedSection === `ch-name-${channel.id}`
                  ? <><Check className="w-2.5 h-2.5 text-emerald-400" /><span className="text-emerald-400">Copied!</span></>
                  : <><Copy className="w-2.5 h-2.5" />Copy tên Kênh</>}
              </button>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border shrink-0 ${colorClass}`}>{channel.categoryLabel}</span>
            </div>
          </div>
          {expanded ? <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
        </button>

        {/* Edit / Delete buttons */}
        {(onEdit || onDelete) && (
          <div className="flex gap-0.5 shrink-0">
            {onEdit && (
              <button onClick={e => { e.stopPropagation(); onEdit(); }}
                className="p-1.5 hover:bg-blue-500/10 rounded-lg transition-colors" title="Hiệu chỉnh">
                <Pencil className="w-3 h-3 text-slate-500 hover:text-blue-400" />
              </button>
            )}
            {onDelete && (
              <button onClick={e => { e.stopPropagation(); onDelete(); }}
                className="p-1.5 hover:bg-red-500/10 rounded-lg transition-colors" title="Xóa kênh">
                <Trash2 className="w-3 h-3 text-slate-500 hover:text-red-400" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="px-3 pb-3 space-y-3">


          <div className="flex gap-1">
            {(['desc', 'tags-hashtags'] as const).map(s => (
              <button key={s} onClick={() => setActiveSection(s)}
                className={`flex-1 py-1 text-[8px] font-bold uppercase tracking-wider rounded-lg transition-all ${activeSection === s ? 'bg-accent-yellow/10 text-accent-yellow border border-accent-yellow/30' : 'text-slate-500 hover:text-slate-300'}`}>
                {s === 'desc'
                  ? <><Globe className="w-2.5 h-2.5 inline mr-1" />Mô tả</>
                  : <><Tag className="w-2.5 h-2.5 inline mr-1" />Tags · <Hash className="w-2.5 h-2.5 inline mr-0.5" />Hashtags</>}
              </button>
            ))}
          </div>

          {activeSection === 'desc' && (
            <div className="grid grid-cols-2 grid-rows-2 gap-2 items-stretch">
              {/* [0,0] English */}
              <div className="bg-navy-900/40 rounded-lg p-2 border border-white/5 flex flex-col">
                <p className="text-[8px] font-bold uppercase tracking-widest text-slate-500 mb-1">English</p>
                <p className="text-[11px] text-slate-400 leading-relaxed flex-1">{channel.descriptionEn}</p>
                <button onClick={() => onCopy(channel.descriptionEn, `desc-en-${channel.id}`)} className="mt-1.5 flex items-center gap-1 text-[8px] text-slate-500 hover:text-accent-yellow transition-colors">
                  {copiedSection === `desc-en-${channel.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedSection === `desc-en-${channel.id}` ? 'Đã chép' : 'Sao chép'}
                </button>
              </div>

              {/* [0,1] Tiếng Việt */}
              <div className="bg-navy-900/40 rounded-lg p-2 border border-white/5 flex flex-col">
                <p className="text-[8px] font-bold uppercase tracking-widest text-slate-500 mb-1">Tiếng Việt</p>
                <p className="text-[11px] text-slate-400 leading-relaxed flex-1">{channel.descriptionVi}</p>
                <button onClick={() => onCopy(channel.descriptionVi, `desc-vi-${channel.id}`)} className="mt-1.5 flex items-center gap-1 text-[8px] text-slate-500 hover:text-accent-yellow transition-colors">
                  {copiedSection === `desc-vi-${channel.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedSection === `desc-vi-${channel.id}` ? 'Đã chép' : 'Sao chép'}
                </button>
              </div>

              {/* [1,0] Prompt Banner */}
              <div className="bg-navy-900/40 rounded-lg p-2 border border-amber-500/10 flex flex-col">
                <p className="text-[8px] font-bold uppercase tracking-widest text-amber-500/70 mb-1">Prompt Banner</p>
                <p className="text-[11px] text-slate-400 leading-relaxed font-mono flex-1 whitespace-pre-wrap">{channel.promptBanner || <span className="text-slate-600 italic">Chưa có prompt</span>}</p>
                {channel.promptBanner && (
                  <button onClick={() => onCopy(channel.promptBanner, `banner-${channel.id}`)} className="mt-1.5 flex items-center gap-1 text-[8px] text-slate-500 hover:text-accent-yellow transition-colors">
                    {copiedSection === `banner-${channel.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedSection === `banner-${channel.id}` ? 'Đã chép' : 'Sao chép'}
                  </button>
                )}
              </div>

              {/* [1,1] Prompt Avatar */}
              <div className="bg-navy-900/40 rounded-lg p-2 border border-cyan-500/10 flex flex-col">
                <p className="text-[8px] font-bold uppercase tracking-widest text-cyan-500/70 mb-1">Prompt Avatar</p>
                <p className="text-[11px] text-slate-400 leading-relaxed font-mono flex-1 whitespace-pre-wrap">{channel.promptAvatar || <span className="text-slate-600 italic">Chưa có prompt</span>}</p>
                {channel.promptAvatar && (() => {
                  const p1match = channel.promptAvatar.match(/Avatar Prompt 1:\s*([\s\S]*?)(?=\n\s*\n\s*Avatar Prompt 2:|$)/i);
                  const p1text = p1match ? p1match[1].trim() : '';
                  const p2match = channel.promptAvatar.match(/Avatar Prompt 2:\s*([\s\S]*)/i);
                  const p2text = p2match ? p2match[1].trim() : '';
                  return (
                    <div className="mt-1.5 flex items-center gap-2">
                      {p1text && (
                        <button onClick={() => onCopy(p1text, `avatar1-${channel.id}`)} className="flex items-center gap-1 text-[8px] text-slate-500 hover:text-accent-yellow transition-colors">
                          {copiedSection === `avatar1-${channel.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedSection === `avatar1-${channel.id}` ? 'Đã chép 1' : 'Sao chép 1'}
                        </button>
                      )}
                      {p2text && (
                        <button onClick={() => onCopy(p2text, `avatar2-${channel.id}`)} className="flex items-center gap-1 text-[8px] text-slate-500 hover:text-cyan-400 transition-colors border-l border-white/10 pl-2">
                          {copiedSection === `avatar2-${channel.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedSection === `avatar2-${channel.id}` ? 'Đã chép 2' : 'Sao chép 2'}
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          )}



          {activeSection === 'tags-hashtags' && (
            <div className="grid grid-cols-2 gap-2">
              {/* LEFT: Tags */}
              <div className="bg-navy-900/40 rounded-lg p-2 border border-white/5">
                <p className="text-[8px] font-bold uppercase tracking-widest text-slate-500 mb-2">Tags</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {channel.tags.map((tag, i) => <span key={i} className="px-1.5 py-0.5 bg-navy-900 border border-white/5 rounded text-[10px] text-slate-400">{tag}</span>)}
                </div>
                <button onClick={() => onCopy(channel.tags.join(','), `tags-${channel.id}`)} className="flex items-center gap-1 text-[8px] text-slate-500 hover:text-accent-yellow transition-colors">
                  {copiedSection === `tags-${channel.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedSection === `tags-${channel.id}` ? 'Đã chép' : 'Sao chép tất cả'}
                </button>
              </div>
              {/* RIGHT: Hashtags */}
              <div className="bg-navy-900/40 rounded-lg p-2 border border-white/5">
                <p className="text-[8px] font-bold uppercase tracking-widest text-slate-500 mb-2">Hashtags</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {channel.hashtags.map((tag, i) => <span key={i} className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-medium ${colorClass} border`}>{tag}</span>)}
                </div>
                <button onClick={() => onCopy(channel.hashtags.join(' '), `hashtags-${channel.id}`)} className="flex items-center gap-1 text-[8px] text-slate-500 hover:text-accent-yellow transition-colors">
                  {copiedSection === `hashtags-${channel.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedSection === `hashtags-${channel.id}` ? 'Đã chép' : 'Sao chép tất cả'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Main ChannelTab ─────────────────────────────────────────────────────────
export function ChannelTab({ onCopy, copiedSection, channels, onChannelsChange, onDeleteChannel }: ChannelTabProps) {
  const [activeFilter, setActiveFilter] = useState<TabType>('all');
  const [formState, setFormState] = useState<{ open: boolean; mode: 'add' | 'edit'; category: 'hero' | 'new' | 'combo'; channel?: ChannelInfo }>({ open: false, mode: 'add', category: 'hero' });

  const canEdit = !!onChannelsChange;

  const openAdd = (category: 'hero' | 'new' | 'combo') =>
    setFormState({ open: true, mode: 'add', category });

  const openEdit = (channel: ChannelInfo) =>
    setFormState({ open: true, mode: 'edit', category: channel.category, channel });

  const handleSave = (ch: ChannelInfo) => {
    if (!onChannelsChange) return;
    if (formState.mode === 'add') {
      onChannelsChange([...channels, ch]);
    } else {
      onChannelsChange(channels.map(c => c.id === ch.id ? ch : c));
    }
  };

  const handleDelete = (id: string) => {
    if (!onChannelsChange) return;
    const ch = channels.find(c => c.id === id);
    if (onDeleteChannel && ch) {
      onDeleteChannel(id, ch.name || ch.nameVi || id);
    } else {
      if (!window.confirm('Xóa kênh này?')) return;
      onChannelsChange(channels.filter(c => c.id !== id));
    }
  };

  const filtered = activeFilter === 'all' ? channels : channels.filter(c => c.category === activeFilter);

  const counts = {
    all:   channels.length,
    hero:  channels.filter(c => c.category === 'hero').length,
    new:   channels.filter(c => c.category === 'new').length,
    combo: channels.filter(c => c.category === 'combo').length,
  };

  const GROUP_CATS: { key: 'hero' | 'new' | 'combo'; label: string }[] = [
    { key: 'hero', label: 'Hero' },
    { key: 'new', label: 'Mới' },
    { key: 'combo', label: 'Kết hợp' },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="px-1 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-100">Hệ sinh thái kênh</h3>
          <p className="text-[10px] text-slate-500 mt-0.5">{channels.length} kênh</p>
        </div>
        {!canEdit && (
          <span className="text-[9px] text-amber-400/70 bg-amber-500/10 border border-amber-500/20 px-2 py-1 rounded-lg">
            Chọn dự án để chỉnh sửa
          </span>
        )}
      </div>

      {/* Filter tabs */}
      <div className="grid grid-cols-4 gap-1 bg-navy-900/50 p-1 rounded-xl border border-white/5">
        {([{ key: 'all', label: 'Tất cả' }, { key: 'hero', label: 'Hero' }, { key: 'new', label: 'Mới' }, { key: 'combo', label: 'Kết hợp' }] as { key: TabType; label: string }[]).map(({ key, label }) => (
          <button key={key} onClick={() => setActiveFilter(key)}
            className={`py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all ${activeFilter === key ? 'bg-accent-yellow text-navy-950 shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}>
            {label}
            <span className={`ml-1 text-[7px] font-normal ${activeFilter === key ? 'text-navy-950/70' : 'text-slate-600'}`}>({counts[key]})</span>
          </button>
        ))}
      </div>



      {/* Channel list — grouped when showing all, flat when filtered */}
      {activeFilter === 'all' ? (
        <div className="space-y-5">
          {GROUP_CATS.map(({ key, label }) => {
            const groupChannels = channels.filter(c => c.category === key);
            const catCfg = CATEGORY_CONFIG[key];
            return (
              <div key={key} className="space-y-2">
                {canEdit && (
                  <div className="flex items-center justify-end px-1">
                    <button onClick={() => openAdd(key)}
                      className="flex items-center gap-1 text-[10px] font-bold text-accent-yellow hover:text-accent-yellow/80 border border-accent-yellow/30 hover:border-accent-yellow/60 bg-accent-yellow/5 hover:bg-accent-yellow/10 px-2 py-0.5 rounded-lg transition-all">
                      <Plus className="w-2.5 h-2.5" /> Thêm
                    </button>
                  </div>
                )}
                {groupChannels.map((ch, i) => (
                  <ChannelCard key={ch.id} channel={ch} index={i + 1} onCopy={onCopy} copiedSection={copiedSection}
                    onEdit={canEdit ? () => openEdit(ch) : undefined}
                    onDelete={canEdit ? () => handleDelete(ch.id) : undefined} />
                ))}
                {groupChannels.length === 0 && (
                  <p className="text-[9px] text-slate-600 px-3 py-2 italic">Chưa có kênh. Nhấn "+ Thêm" để tạo.</p>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2">
          {/* Add button for filtered view */}
          {canEdit && activeFilter !== 'all' && (
            <button onClick={() => openAdd(activeFilter as 'hero' | 'new' | 'combo')}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-dashed border-accent-yellow/30 bg-accent-yellow/5 text-accent-yellow text-[10px] font-bold uppercase tracking-wider hover:bg-accent-yellow/10 transition-colors">
              <Plus className="w-3.5 h-3.5" /> Thêm kênh {activeFilter === 'hero' ? 'Hero' : activeFilter === 'new' ? 'Mới' : 'Kết hợp'}
            </button>
          )}
          {filtered.map((ch, i) => {
            const groupIndex = channels.filter(c => c.category === ch.category).indexOf(ch);
            return (
              <ChannelCard key={ch.id} channel={ch} index={groupIndex + 1} onCopy={onCopy} copiedSection={copiedSection}
                onEdit={canEdit ? () => openEdit(ch) : undefined}
                onDelete={canEdit ? () => handleDelete(ch.id) : undefined} />
            );
          })}
          {filtered.length === 0 && (
            <p className="text-[9px] text-slate-600 text-center py-6 italic">Chưa có kênh trong nhóm này.</p>
          )}
        </div>
      )}

      <p className="text-[8px] text-slate-600 text-center pb-2">
        Nhấn vào kênh để xem chi tiết · Sao chép mô tả và tags trực tiếp
      </p>

      {/* Form Modal */}
      {formState.open && (
        <ChannelFormModal
          initial={formState.mode === 'edit' ? formState.channel : undefined}
          category={formState.category}
          channels={channels}
          onSave={handleSave}
          onClose={() => setFormState(s => ({ ...s, open: false }))}
        />
      )}
    </div>
  );
}
