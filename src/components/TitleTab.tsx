import React, { useState, useRef } from 'react';
import { Copy, Check, ChevronDown, ChevronRight, Plus, Pencil, Trash2, X, Save, BookOpen, Hash, Send, Tag, Wand2 } from 'lucide-react';
import { TITLE_DATABASE, ChannelTitles, TitleEntry } from '../titleData';
import { CHANNEL_ECOSYSTEM, CATEGORY_CONFIG, ChannelInfo } from '../channelData';

interface TitleTabProps {
  onCopy: (text: string, id: string) => void;
  copiedSection: string | null;
  database: ChannelTitles[];
  onDatabaseChange: (db: ChannelTitles[]) => void;
  channels: ChannelInfo[];
  formulaPromptTemplate: string;
}

const COLOR_MAP: Record<string, { badge: string; accent: string; glow: string }> = {
  red:    { badge: 'bg-red-500/10 border-red-500/30 text-red-400',      accent: 'text-red-400',      glow: 'shadow-red-500/10' },
  orange: { badge: 'bg-orange-500/10 border-orange-500/30 text-orange-400', accent: 'text-orange-400', glow: 'shadow-orange-500/10' },
  amber:  { badge: 'bg-amber-500/10 border-amber-500/30 text-amber-400',  accent: 'text-amber-400',   glow: 'shadow-amber-500/10' },
  blue:   { badge: 'bg-blue-500/10 border-blue-500/30 text-blue-400',    accent: 'text-blue-400',     glow: 'shadow-blue-500/10' },
  emerald:{ badge: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400', accent: 'text-emerald-400', glow: 'shadow-emerald-500/10' },
  purple: { badge: 'bg-purple-500/10 border-purple-500/30 text-purple-400', accent: 'text-purple-400', glow: 'shadow-purple-500/10' },
  rose:   { badge: 'bg-rose-500/10 border-rose-500/30 text-rose-400',    accent: 'text-rose-400',     glow: 'shadow-rose-500/10' },
  pink:   { badge: 'bg-pink-500/10 border-pink-500/30 text-pink-400',    accent: 'text-pink-400',     glow: 'shadow-pink-500/10' },
  cyan:   { badge: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',    accent: 'text-cyan-400',     glow: 'shadow-cyan-500/10' },
  teal:   { badge: 'bg-teal-500/10 border-teal-500/30 text-teal-400',    accent: 'text-teal-400',     glow: 'shadow-teal-500/10' },
  violet: { badge: 'bg-violet-500/10 border-violet-500/30 text-violet-400', accent: 'text-violet-400', glow: 'shadow-violet-500/10' },
  lime:   { badge: 'bg-lime-500/10 border-lime-500/30 text-lime-400',    accent: 'text-lime-400',     glow: 'shadow-lime-500/10' },
  indigo: { badge: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400', accent: 'text-indigo-400', glow: 'shadow-indigo-500/10' },
};

// ─── Prompt Dialog ──────────────────────────────────────────────────────────
const PROMPT_TEMPLATE_KEY = 'yt_prompt_templates';

const DEFAULT_TEMPLATE = [
  '[Prompt 1] Viết script YouTube dựa trên tiêu đề sau: "[TIEUDE]" cho kênh [TENKENH]',
  '',
  '[Prompt 2] Tạo nội dung mô tả video (description) cho tiêu đề: "[TIEUDE]" - kênh [TENKENH]',
  '',
  '[Prompt 3] Gợi ý thumbnail concept cho video: "[TIEUDE]"',
  '',
  '[Prompt 4] Viết 10 biến thể tiêu đề khác nhau dựa trên: "[TIEUDE]"',
  '',
  '[Prompt 5] Phân tích đối tượng khán giả phù hợp cho video: "[TIEUDE]" - kênh [TENKENH]',
].join('\n');

function buildContent(title: string, channelLine: string, template: string): string {
  return template
    .replace(/\[TIEUDE\]/g, title)
    .replace(/\[TENKENH\]/g, channelLine);
}

function PromptDialog({
  title, channelName, channelNameVi, onClose,
}: {
  title: string;
  channelName: string;
  channelNameVi: string;
  onClose: () => void;
}) {
  const channelLine = [channelName, channelNameVi].filter(Boolean).join(' / ');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load saved template from localStorage, fallback to DEFAULT_TEMPLATE
  const [content, setContent] = useState(() => {
    const saved = localStorage.getItem(PROMPT_TEMPLATE_KEY);
    return buildContent(title, channelLine, saved ?? DEFAULT_TEMPLATE);
  });

  const [copied, setCopied] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  // ─ Copy to clipboard
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  // ─ Save template to localStorage
  const handleSaveTemplate = () => {
    localStorage.setItem(PROMPT_TEMPLATE_KEY, content);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2000);
  };

  // ─ Load template from .txt file
  const handleLoadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const text = (ev.target?.result as string) ?? '';
      const newContent = buildContent(title, channelLine, text);
      setContent(newContent);
      localStorage.setItem(PROMPT_TEMPLATE_KEY, text);
      setSavedMsg(true);
      setTimeout(() => setSavedMsg(false), 2000);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = ''; // reset so same file can be re-loaded
  };

  // ─ Export current content as .txt
  const handleExport = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prompts-${title.slice(0, 30).replace(/\s+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy-950/85 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl glass-card border border-white/10 shadow-2xl flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="flex items-start justify-between px-5 py-4 border-b border-white/5 shrink-0">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-accent-yellow/10 border border-accent-yellow/20 flex items-center justify-center shrink-0 mt-0.5">
              <Send className="w-4 h-4 text-accent-yellow" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Soạn Prompt cho Trợ lý Content</h3>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-slate-500 hover:text-slate-300 shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-1.5 px-5 py-2.5 bg-navy-900/60 border-b border-white/5 shrink-0">
          {/* Load file */}
          <input ref={fileInputRef} type="file" accept=".txt" className="hidden" onChange={handleLoadFile} />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[9px] font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
            title="Nạp danh sách Prompt từ file .txt"
          >
            <BookOpen className="w-3 h-3" />
            Đọc File .TXT
          </button>

          {/* Export .txt */}
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[9px] font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 transition-colors"
            title="Xuất ra file .txt để chia sẻ"
          >
            <Hash className="w-3 h-3" />
            Lưu File .TXT
          </button>

          {/* Save to localStorage */}
          <button
            onClick={handleSaveTemplate}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[9px] font-bold transition-colors ${
              savedMsg
                ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
                : 'text-slate-400 bg-white/5 border border-white/10 hover:bg-white/10'
            }`}
            title="Lưu Prompt mẫu vào bộ nhớ (LocalStorage)"
          >
            <Save className="w-3 h-3" />
            {savedMsg ? 'Đã lưu!' : 'Lưu mẫu'}
          </button>

          <span className="flex-1" />
          <span className="text-[8px] text-slate-600">
            {savedMsg ? '✓ Đã lưu vào bộ nhớ' : 'Mẫu được gọi lại mỗi lần mở'}
          </span>
        </div>

        {/* Textarea */}
        <div className="flex-1 px-5 py-4 min-h-0">
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            className="w-full h-full min-h-[360px] bg-navy-900/60 border border-white/8 rounded-xl px-4 py-3 text-[11px] text-slate-200 leading-relaxed font-mono outline-none resize-none focus:border-accent-yellow/40 transition-colors custom-scrollbar-mini"
            placeholder="Soạn nội dung Prompt..."
            spellCheck={false}
          />
        </div>

        {/* Footer */}
        <div className="flex gap-2 px-5 py-4 border-t border-white/5 shrink-0">
          <button
            onClick={onClose}
            className="flex-none py-2 px-4 rounded-xl text-[11px] font-bold text-slate-400 border border-white/10 hover:bg-white/5 transition-colors"
          >
            Đóng
          </button>
          <button
            onClick={handleCopy}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-[11px] font-bold transition-all ${
              copied
                ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                : 'bg-accent-yellow text-navy-950 hover:bg-accent-yellow/90'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Đã sao chép!' : 'Sao chép tất cả Prompt'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Formula Form Modal ──────────────────────────────────────────────────────
function FormulaFormModal({
  initial, onSave, onClose,
}: {
  initial?: { formula: string; formulaPattern: string };
  onSave: (formula: string, pattern: string) => void;
  onClose: () => void;
}) {
  const [formula, setFormula] = useState(initial?.formula ?? '');
  const [pattern, setPattern] = useState(initial?.formulaPattern ?? '');
  const handleSave = () => { if (!formula.trim()) return; onSave(formula.trim(), pattern.trim()); onClose(); };
  const inputCls = 'w-full bg-navy-900 border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-200 focus:border-accent-yellow/50 outline-none transition-all';
  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div onClick={onClose} className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" />
      <div className="relative w-full max-w-md bg-navy-800 border border-white/10 rounded-2xl shadow-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">{initial ? 'Hiệu chỉnh công thức' : 'Thêm công thức mới'}</h3>
          <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-lg text-slate-500"><X className="w-4 h-4" /></button>
        </div>
        <div>
          <label className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block mb-1">Tên công thức *</label>
          <input autoFocus className={inputCls} value={formula} onChange={e => setFormula(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
            placeholder="Công thức A — Cảnh báo bi kịch" />
        </div>
        <div>
          <label className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block mb-1">Pattern cú pháp</label>
          <input className={inputCls} value={pattern} onChange={e => setPattern(e.target.value)}
            placeholder="[Cảm xúc] + [Đối tượng] + [Kết cục]" />
        </div>
        <div className="flex gap-2 pt-1">
          <button onClick={onClose} className="flex-1 py-2 rounded-xl text-[11px] font-bold text-slate-400 border border-white/10 hover:bg-white/5 transition-colors">Hủy</button>
          <button onClick={handleSave} disabled={!formula.trim()}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[11px] font-bold bg-accent-yellow text-navy-950 hover:bg-accent-yellow/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            <Save className="w-3.5 h-3.5" />{initial ? 'Lưu thay đổi' : 'Thêm công thức'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Formula Group Component ────────────────────────────────────────────────
function FormulaGroup({
  entry,
  channelId,
  channelName,
  channelNameVi,
  color,
  onCopy,
  copiedSection,
  onAddTitles,
  onEditTitle,
  onDeleteTitle,
  onDeleteSelectedTitles,
  onEditFormula,
  onDeleteFormula,
  onCheckedChange,
  formulaPromptTemplate,
}: {
  entry: TitleEntry;
  channelId: string;
  channelName: string;
  channelNameVi: string;
  color: string;
  onCopy: (text: string, id: string) => void;
  copiedSection: string | null;
  onAddTitles: (entryId: string, titles: string[]) => void;
  onEditTitle: (entryId: string, titleIdx: number, newTitle: string) => void;
  onDeleteTitle: (entryId: string, titleIdx: number) => void;
  onDeleteSelectedTitles: (entryId: string, indices: number[]) => void;
  onEditFormula: (entryId: string, formula: string, pattern: string) => void;
  onDeleteFormula: (entryId: string) => void;
  onCheckedChange: (entryId: string, indices: number[]) => void;
  formulaPromptTemplate: string;
}) {
  const [expanded, setExpanded] = useState(true);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const [addingNew, setAddingNew] = useState(false);
  const [newTitleValue, setNewTitleValue] = useState('');
  // Khởi tạo checkedTitles từ dữ liệu đã lưu
  const [checkedTitles, setCheckedTitles] = useState<Set<number>>(
    () => new Set(entry.checkedIndices ?? [])
  );
  const colors = COLOR_MAP[color] || COLOR_MAP.blue;
  const [promptModal, setPromptModal] = useState<{ title: string } | null>(null);

  const toggleCheck = (idx: number) => {
    setCheckedTitles(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx); else next.add(idx);
      // Lưu trạng thái vào dữ liệu dự án
      onCheckedChange(entry.id, Array.from(next));
      return next;
    });
  };

  const toggleAll = () => {
    if (checkedTitles.size === entry.titles.length) {
      setCheckedTitles(new Set());
      onCheckedChange(entry.id, []);
    } else {
      const all = entry.titles.map((_, i) => i);
      setCheckedTitles(new Set(all));
      onCheckedChange(entry.id, all);
    }
  };

  const selectedTitles = entry.titles.filter((_, i) => checkedTitles.has(i));

  const startEdit = (idx: number, current: string) => {
    setEditingIdx(idx);
    setEditValue(current);
    setAddingNew(false);
  };

  const saveEdit = () => {
    if (editingIdx !== null && editValue.trim()) {
      onEditTitle(entry.id, editingIdx, editValue.trim());
    }
    setEditingIdx(null);
    setEditValue('');
  };

  // Strip leading numbering: "1. ", "1) ", "1 - ", etc.
  const stripNumbering = (line: string) =>
    line.replace(/^\s*\d+[\.\)\-・]\s*/, '').trim();

  const saveNew = () => {
    const lines = newTitleValue
      .split('\n')
      .map(l => stripNumbering(l))
      .filter(Boolean);
    if (lines.length === 0) return;
    onAddTitles(entry.id, lines);
    setNewTitleValue('');
    setAddingNew(false);
  };

  const [formulaModalOpen, setFormulaModalOpen] = useState(false);

  return (
    <div className="border border-white/5 rounded-xl overflow-hidden bg-navy-900/30">
      {/* Formula header */}
      <div className="flex items-center gap-1 pr-2">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex-1 flex items-center gap-3 p-3 text-left hover:bg-navy-800/40 transition-colors"
        >
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">{entry.formula}</p>
            <p className="text-xs text-slate-500 mt-0.5 truncate font-mono">{entry.formulaPattern}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[8px] font-bold text-slate-500 bg-navy-800 px-1.5 py-0.5 rounded-full border border-white/5">
              {entry.titles.length} tiêu đề
            </span>
            {expanded ? <ChevronDown className="w-3.5 h-3.5 text-slate-500" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-500" />}
          </div>
        </button>
        {/* Formula action buttons */}
        <button
          onClick={() => {
            const prompt = formulaPromptTemplate
              .replace('[TenKenhVI]', channelNameVi || channelName)
              .replace('[TenKenhUS]', channelName);
            onCopy(prompt, `formula-prompt-${entry.id}`);
          }}
          className="p-1.5 hover:bg-purple-500/10 rounded-lg transition-colors shrink-0"
          title="Prompt tạo tiêu đề"
        >
          {copiedSection === `formula-prompt-${entry.id}`
            ? <Check className="w-3 h-3 text-emerald-400" />
            : <Wand2 className="w-3 h-3 text-slate-500 hover:text-purple-400" />}
        </button>
        <button onClick={() => setFormulaModalOpen(true)}
          className="p-1.5 hover:bg-blue-500/10 rounded-lg transition-colors shrink-0" title="Hiệu chỉnh công thức">
          <Pencil className="w-3 h-3 text-slate-500 hover:text-blue-400" />
        </button>
        <button onClick={() => onDeleteFormula(entry.id)}
          className="p-1.5 hover:bg-red-500/10 rounded-lg transition-colors shrink-0" title="Xóa công thức">
          <Trash2 className="w-3 h-3 text-slate-500 hover:text-red-400" />
        </button>
      </div>
      {/* Edit formula modal */}
      {formulaModalOpen && (
        <FormulaFormModal
          initial={{ formula: entry.formula, formulaPattern: entry.formulaPattern }}
          onSave={(f, p) => onEditFormula(entry.id, f, p)}
          onClose={() => setFormulaModalOpen(false)}
        />
      )}


      {/* Title list */}
      {expanded && (
        <div className="px-3 pb-3 space-y-1.5">
          {/* Select-all row */}
          {entry.titles.length > 0 && (
            <div className="flex items-center justify-between px-2.5 pb-1">
              <label className="flex items-center gap-1.5 cursor-pointer group/all">
                <input
                  type="checkbox"
                  checked={checkedTitles.size === entry.titles.length && entry.titles.length > 0}
                  ref={el => { if (el) el.indeterminate = checkedTitles.size > 0 && checkedTitles.size < entry.titles.length; }}
                  onChange={toggleAll}
                  className="w-3 h-3 rounded accent-yellow-400 cursor-pointer"
                />
                <span className="text-[8px] font-bold text-slate-500 group-hover/all:text-slate-300 transition-colors uppercase tracking-wider">
                  {checkedTitles.size > 0 ? `Đã chọn ${checkedTitles.size}/${entry.titles.length}` : 'Chọn tất cả'}
                </span>
              </label>
              <div className="flex items-center gap-1">
                <button
                  disabled={checkedTitles.size === 0}
                  onClick={() => onCopy(selectedTitles.join('\n'), `selected-${entry.id}`)}
                  className="flex items-center gap-1 text-[8px] font-bold border px-2 py-0.5 rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed text-accent-yellow border-accent-yellow/30 bg-accent-yellow/5 hover:bg-accent-yellow/10 enabled:hover:text-accent-yellow/80"
                >
                  {copiedSection === `selected-${entry.id}` ? <Check className="w-2.5 h-2.5" /> : <Copy className="w-2.5 h-2.5" />}
                  {copiedSection === `selected-${entry.id}` ? 'Đã chép' : checkedTitles.size > 0 ? `Sao chép ${checkedTitles.size}` : 'Sao chép'}
                </button>
                <button
                  disabled={checkedTitles.size === 0}
                  onClick={() => {
                    if (!window.confirm(`Xóa ${checkedTitles.size} tiêu đề đã chọn?`)) return;
                    onDeleteSelectedTitles(entry.id, Array.from(checkedTitles));
                    setCheckedTitles(new Set());
                    // NOTE: checkedIndices cleared inside onDeleteSelectedTitles — no separate call needed
                  }}
                  className="p-1 border border-transparent rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:bg-red-500/10 enabled:hover:border-red-500/20"
                  title={checkedTitles.size > 0 ? `Xóa ${checkedTitles.size} tiêu đề đã chọn` : 'Chọn tiêu đề để xóa'}
                >
                  <Trash2 className="w-2.5 h-2.5 text-slate-500 hover:text-red-400" />
                </button>
              </div>
            </div>
          )}

          {entry.titles.map((title, idx) => (
            <div
              key={idx}
              className={`group flex items-start gap-2 p-2.5 rounded-lg border transition-all ${
                checkedTitles.has(idx)
                  ? 'bg-accent-yellow/5 border-accent-yellow/20'
                  : 'bg-navy-800/40 border-white/5 hover:border-white/10'
              }`}
            >
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={checkedTitles.has(idx)}
                onChange={() => toggleCheck(idx)}
                onClick={e => e.stopPropagation()}
                className="mt-0.5 w-3 h-3 rounded cursor-pointer shrink-0 accent-yellow-400"
              />
              <span className="text-[9px] font-black mt-0.5 shrink-0 w-4 text-center text-amber-400 opacity-60">{idx + 1}</span>

              {editingIdx === idx ? (
                <div className="flex-1 flex gap-1.5">
                  <textarea
                    autoFocus
                    value={editValue}
                    onChange={e => setEditValue(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); saveEdit(); } if (e.key === 'Escape') { setEditingIdx(null); } }}
                    rows={2}
                    className="flex-1 bg-navy-900 border border-accent-yellow/40 rounded-lg px-2 py-1.5 text-[10px] text-slate-200 outline-none resize-none focus:border-accent-yellow transition-colors custom-scrollbar-mini"
                  />
                  <div className="flex flex-col gap-1">
                    <button onClick={saveEdit} className="p-1 bg-accent-yellow/10 border border-accent-yellow/30 rounded-lg hover:bg-accent-yellow/20 transition-colors" title="Lưu">
                      <Save className="w-3 h-3 text-accent-yellow" />
                    </button>
                    <button onClick={() => setEditingIdx(null)} className="p-1 bg-red-500/10 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors" title="Hủy">
                      <X className="w-3 h-3 text-red-400" />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="flex-1 text-[10px] text-slate-300 leading-relaxed font-medium">{title}</p>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <button
                      onClick={() => {
                        const suffix = channelName
                          ? ` @${channelName}${channelNameVi ? '/' + channelNameVi : ''}`
                          : '';
                        onCopy(title + suffix, `title-${channelId}-${entry.id}-${idx}`);
                      }}
                      className="p-1 hover:bg-white/5 rounded-lg transition-colors"
                      title={`Sao chép + tên kênh`}
                    >
                      {copiedSection === `title-${channelId}-${entry.id}-${idx}`
                        ? <Check className="w-3 h-3 text-emerald-400" />
                        : <Copy className="w-3 h-3 text-slate-500 hover:text-accent-yellow" />}
                    </button>
                    <button
                      onClick={() => setPromptModal({ title })}
                      className="p-1 hover:bg-accent-yellow/10 rounded-lg transition-colors"
                      title="Gửi Prompt AI"
                    >
                      <Send className="w-3 h-3 text-slate-500 hover:text-accent-yellow" />
                    </button>
                    <button
                      onClick={() => startEdit(idx, title)}
                      className="p-1 hover:bg-white/5 rounded-lg transition-colors"
                      title="Chỉnh sửa"
                    >
                      <Pencil className="w-3 h-3 text-slate-500 hover:text-blue-400" />
                    </button>
                    <button
                      onClick={() => onDeleteTitle(entry.id, idx)}
                      className="p-1 hover:bg-red-500/10 rounded-lg transition-colors"
                      title="Xóa"
                    >
                      <Trash2 className="w-3 h-3 text-slate-500 hover:text-red-400" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}

          {/* Prompt Dialog */}
          {promptModal && (
            <PromptDialog
              title={promptModal.title}
              channelName={channelName}
              channelNameVi={channelNameVi}
              onClose={() => setPromptModal(null)}
            />
          )}

          {/* Add new title */}
          {addingNew ? (
            <div className="flex flex-col gap-1.5 pt-1">
              <div className="relative">
                <textarea
                  autoFocus
                  value={newTitleValue}
                  onChange={e => setNewTitleValue(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Escape') { setAddingNew(false); setNewTitleValue(''); } }}
                  placeholder={`Nhập nhiều tiêu đề, mỗi tiêu đề 1 dòng\n\nVí dụ:\n1. Tiêu đề thứ nhất\n2. Tiêu đề thứ hai\n\nHoặc chỉ gõ từng dòng không có số`}
                  rows={6}
                  className="w-full bg-navy-900 border border-accent-yellow/40 rounded-lg px-3 py-2 text-[10px] text-slate-200 outline-none resize-none focus:border-accent-yellow transition-colors custom-scrollbar-mini placeholder-slate-600"
                />
                {newTitleValue && (
                  <span className="absolute bottom-2 right-2 text-[8px] text-slate-600">
                    {newTitleValue.split('\n').filter(l => l.trim()).length} dòng
                  </span>
                )}
              </div>
              <div className="flex gap-1.5">
                <button onClick={() => { setAddingNew(false); setNewTitleValue(''); }}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors text-[9px] font-bold text-red-400">
                  <X className="w-3 h-3" /> Hủy
                </button>
                <button onClick={saveNew}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-accent-yellow/10 border border-accent-yellow/30 rounded-lg hover:bg-accent-yellow/20 transition-colors text-[9px] font-bold text-accent-yellow">
                  <Save className="w-3 h-3" /> Thêm {newTitleValue.split('\n').filter(l => l.trim()).length > 1 ? `${newTitleValue.split('\n').filter(l => l.trim()).length} tiêu đề` : 'tiêu đề'}
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => { setAddingNew(true); setEditingIdx(null); }}
              className={`w-full flex items-center justify-center gap-1.5 py-2 mt-1 rounded-lg border border-dashed text-[9px] font-bold uppercase tracking-wider transition-all ${colors.badge} hover:opacity-80`}
            >
              <Plus className="w-3 h-3" />
              Thêm tiêu đề
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Channel Card Component ──────────────────────────────────────────────────
function ChannelTitleCard({
  data,
  onCopy,
  copiedSection,
  onUpdate,
  channels,
  formulaPromptTemplate,
}: {
  data: ChannelTitles;
  onCopy: (text: string, id: string) => void;
  copiedSection: string | null;
  onUpdate: (updated: ChannelTitles) => void;
  channels: ChannelInfo[];
  formulaPromptTemplate: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const channelInfo = channels.find(c => c.id === data.channelId) ?? CHANNEL_ECOSYSTEM.find(c => c.id === data.channelId);
  const color = channelInfo?.color || 'blue';
  const colors = COLOR_MAP[color] || COLOR_MAP.blue;
  const catCfg = channelInfo ? CATEGORY_CONFIG[channelInfo.category] : null;
  const totalTitles = data.entries.reduce((acc, e) => acc + e.titles.length, 0);

  // Số thứ tự trong nhóm category
  const groupChannels = channelInfo
    ? channels.filter(c => c.category === channelInfo.category)
    : [];
  const groupIndex = groupChannels.findIndex(c => c.id === data.channelId) + 1 || null;

  const handleAddTitles = (entryId: string, titles: string[]) => {
    onUpdate({
      ...data,
      entries: data.entries.map(e =>
        e.id === entryId ? { ...e, titles: [...e.titles, ...titles] } : e
      ),
    });
  };

  const handleEditTitle = (entryId: string, titleIdx: number, newTitle: string) => {
    onUpdate({
      ...data,
      entries: data.entries.map(e =>
        e.id === entryId
          ? { ...e, titles: e.titles.map((t, i) => (i === titleIdx ? newTitle : t)) }
          : e
      ),
    });
  };

  const handleDeleteTitle = (entryId: string, titleIdx: number) => {
    if (!window.confirm('Xóa tiêu đề này?')) return;
    onUpdate({
      ...data,
      entries: data.entries.map(e =>
        e.id === entryId ? { ...e, titles: e.titles.filter((_, i) => i !== titleIdx) } : e
      ),
    });
  };

  const handleDeleteSelectedTitles = (entryId: string, indices: number[]) => {
    const idxSet = new Set(indices);
    onUpdate({
      ...data,
      entries: data.entries.map(e =>
        e.id === entryId
          ? { ...e, titles: e.titles.filter((_, i) => !idxSet.has(i)), checkedIndices: [] }
          : e
      ),
    });
  };

  const [addFormulaOpen, setAddFormulaOpen] = useState(false);

  const handleAddFormula = (formula: string, pattern: string) => {
    const newEntry: TitleEntry = {
      id: `${data.channelId}-f${Date.now()}`,
      formula,
      formulaPattern: pattern,
      titles: [],
      checkedIndices: [],
    };
    onUpdate({ ...data, entries: [...data.entries, newEntry] });
  };

  const handleEditFormula = (entryId: string, formula: string, pattern: string) => {
    onUpdate({
      ...data,
      entries: data.entries.map(e =>
        e.id === entryId ? { ...e, formula, formulaPattern: pattern } : e
      ),
    });
  };

  const handleDeleteFormula = (entryId: string) => {
    if (!window.confirm('Xóa công thức này và tất cả tiêu đề bên trong?')) return;
    onUpdate({ ...data, entries: data.entries.filter(e => e.id !== entryId) });
  };

  const handleCheckedChange = (entryId: string, indices: number[]) => {
    onUpdate({
      ...data,
      entries: data.entries.map(e =>
        e.id === entryId ? { ...e, checkedIndices: indices } : e
      ),
    });
  };

  return (
    <div className={`group/card border rounded-2xl overflow-hidden transition-all duration-300 ${expanded ? 'bg-navy-800/60 border-white/10' : 'bg-navy-800/30 border-white/5 hover:border-white/10'}`}>
      {/* Card Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 p-4 text-left"
      >
        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 text-[11px] font-black ${colors.badge}`}>
          {groupIndex ?? '?'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2 min-w-0">
            <span className="text-sm font-bold text-slate-100 truncate">
              {data.channelName}{data.channelNameVi ? <span className="text-slate-400 font-normal"> | {data.channelNameVi}</span> : ''}
            </span>
            <button
              onClick={e => {
                e.stopPropagation();
                const text = data.channelNameVi ? `${data.channelName} | ${data.channelNameVi}` : data.channelName;
                onCopy(text, `ch-name-${data.channelId}`);
              }}
              className="flex items-center gap-1 px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-[9px] font-bold text-slate-400 hover:text-slate-200 hover:bg-white/10 transition-all shrink-0"
              title="Sao chép tên kênh"
            >
              {copiedSection === `ch-name-${data.channelId}`
                ? <><Check className="w-2.5 h-2.5 text-emerald-400" /><span className="text-emerald-400">Copied!</span></>
                : <><Copy className="w-2.5 h-2.5" />Copy tên Kênh</>}
            </button>
            {catCfg && (
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border shrink-0 ${colors.badge}`}>
                {channelInfo?.categoryLabel}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="text-right">
            <p className={`text-sm font-black ${colors.accent}`}>{totalTitles}</p>
            <p className="text-[7px] text-slate-600 font-bold uppercase">tiêu đề</p>
          </div>
          {expanded ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
        </div>
      </button>

      {/* Content Formulas */}
      {expanded && (
        <div className="px-4 pb-4 space-y-3">
          {data.entries.map(entry => (
            <FormulaGroup
              key={entry.id}
              entry={entry}
              channelId={data.channelId}
              channelName={data.channelName}
              channelNameVi={data.channelNameVi}
              color={color}
              onCopy={onCopy}
              copiedSection={copiedSection}
              onAddTitles={handleAddTitles}
              onEditTitle={handleEditTitle}
              onDeleteTitle={handleDeleteTitle}
              onDeleteSelectedTitles={handleDeleteSelectedTitles}
              onEditFormula={handleEditFormula}
              onDeleteFormula={handleDeleteFormula}
              onCheckedChange={handleCheckedChange}
              formulaPromptTemplate={formulaPromptTemplate}
            />
          ))}
          {/* Add formula button */}
          <button
            onClick={() => setAddFormulaOpen(true)}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-dashed border-accent-yellow/30 bg-accent-yellow/5 text-accent-yellow text-[9px] font-bold uppercase tracking-wider hover:bg-accent-yellow/10 transition-colors mt-1">
            <Plus className="w-3.5 h-3.5" /> Thêm công thức
          </button>
        </div>
      )}

      {addFormulaOpen && (
        <FormulaFormModal onSave={handleAddFormula} onClose={() => setAddFormulaOpen(false)} />
      )}
    </div>
  );
}

// ─── Main TitleTab Component ─────────────────────────────────────────────────
type FilterType = 'all' | 'hero' | 'new' | 'combo';

export function TitleTab({ onCopy, copiedSection, database, onDatabaseChange, channels, formulaPromptTemplate }: TitleTabProps) {
  const [filter, setFilter] = useState<FilterType>('all');
  const [search, setSearch] = useState('');

  const handleUpdate = (updated: ChannelTitles) => {
    onDatabaseChange(database.map(d => d.channelId === updated.channelId ? updated : d));
  };

  // Join channel info for filtering — prefer dynamic channels, fallback to static
  const enriched = database.map(d => {
    const ch = channels.find(c => c.id === d.channelId) ?? CHANNEL_ECOSYSTEM.find(c => c.id === d.channelId);
    return { ...d, category: ch?.category || 'hero' };
  });

  const filtered = enriched.filter(d => {
    const matchCat = filter === 'all' || d.category === filter;
    const q = search.toLowerCase();
    const matchSearch = !q || d.channelName.toLowerCase().includes(q) || d.channelNameVi.toLowerCase().includes(q)
      || d.entries.some(e => e.titles.some(t => t.toLowerCase().includes(q)));
    return matchCat && matchSearch;
  });

  // Sort: category group first (hero→new→combo), then by position within group
  const CATEGORY_ORDER: Record<string, number> = { hero: 0, new: 1, combo: 2 };
  const groupChannels = (cat: string) => channels.filter(c => c.category === cat);
  const groupOrder = new Map<string, number>();
  channels.forEach(c => {
    const idx = groupChannels(c.category).findIndex(gc => gc.id === c.id);
    groupOrder.set(c.id, idx);
  });
  const sorted = [...filtered].sort((a, b) => {
    const catA = CATEGORY_ORDER[a.category] ?? 99;
    const catB = CATEGORY_ORDER[b.category] ?? 99;
    if (catA !== catB) return catA - catB;
    const ai = groupOrder.has(a.channelId) ? groupOrder.get(a.channelId)! : Infinity;
    const bi = groupOrder.has(b.channelId) ? groupOrder.get(b.channelId)! : Infinity;
    return ai - bi;
  });

  const counts = {
    all:   enriched.length,
    hero:  enriched.filter(d => d.category === 'hero').length,
    new:   enriched.filter(d => d.category === 'new').length,
    combo: enriched.filter(d => d.category === 'combo').length,
  };

  const totalTitles = database.reduce((acc, d) => acc + d.entries.reduce((a, e) => a + e.titles.length, 0), 0);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="px-1 flex items-start justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-accent-yellow" />
            Kho tiêu đề
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5">{database.length} kênh · <span className="text-accent-yellow font-bold">{totalTitles}</span> tiêu đề</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Tìm kiếm tiêu đề hoặc tên kênh..."
          className="w-full bg-navy-800/60 border border-white/5 rounded-xl px-4 py-2.5 text-[11px] text-slate-200 outline-none focus:border-accent-yellow/30 transition-colors placeholder-slate-600"
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="grid grid-cols-4 gap-1 bg-navy-900/50 p-1 rounded-xl border border-white/5">
        {([
          { key: 'all',   label: 'Tất cả' },
          { key: 'hero',  label: 'Hero' },
          { key: 'new',   label: 'Mới' },
          { key: 'combo', label: 'Kết hợp' },
        ] as { key: FilterType; label: string }[]).map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all ${filter === key ? 'bg-accent-yellow text-navy-950 shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {label}
            <span className={`ml-1 text-[7px] font-normal ${filter === key ? 'text-navy-950/70' : 'text-slate-600'}`}>({counts[key]})</span>
          </button>
        ))}
      </div>

      {/* Channel list */}
      {sorted.length === 0 ? (
        <div className="text-center py-12 text-slate-600">
          <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-30" />
          <p className="text-[11px]">Không tìm thấy kết quả</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map(d => (
            <ChannelTitleCard
              key={d.channelId}
              data={d}
              onCopy={onCopy}
              copiedSection={copiedSection}
              onUpdate={handleUpdate}
              channels={channels}
              formulaPromptTemplate={formulaPromptTemplate}
            />
          ))}
        </div>
      )}

      <p className="text-[8px] text-slate-600 text-center pb-2">
        Nhấn vào kênh để xem · Hover tiêu đề để chỉnh sửa hoặc sao chép
      </p>
    </div>
  );
}
