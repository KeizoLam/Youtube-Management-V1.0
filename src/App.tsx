import React, { useState } from 'react';
import {
  Youtube, Settings, X, Key, Sparkles, BookOpen,
  History, Pin, PinOff, Trash2, Plus, FolderOpen,
  Calendar, FileText, Pencil, Save, Download, Upload,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChannelTab } from './components/ChannelTab';
import { TitleTab } from './components/TitleTab';
import { ChannelTitles } from './titleData';
import { TITLE_DATABASE } from './titleData';
import { CHANNEL_ECOSYSTEM, ChannelInfo } from './channelData';

type ActiveTab = 'kenh' | 'tieude';

export interface EcosystemProject {
  id: string;
  name: string;
  note: string;
  timestamp: number;
  activeTab: ActiveTab;
  titleDatabase: ChannelTitles[];
  channelEcosystem: ChannelInfo[];
}

function deepCopyTitleDB(): ChannelTitles[] {
  return JSON.parse(JSON.stringify(TITLE_DATABASE));
}

function deepCopyChannels(): ChannelInfo[] {
  return JSON.parse(JSON.stringify(CHANNEL_ECOSYSTEM));
}

function deepCopyChannelsWithGroupColor(): ChannelInfo[] {
  const channels: ChannelInfo[] = JSON.parse(JSON.stringify(CHANNEL_ECOSYSTEM));
  const CATEGORY_COLOR: Record<string, string> = {
    hero:  'red',
    new:   'blue',
    combo: 'purple',
  };
  return channels.map(c => ({
    ...c,
    color: CATEGORY_COLOR[c.category] ?? c.color,
  }));
}

// ── Sync titleDatabase ⇒ channelEcosystem ────────────────────────────────────
const CATEGORY_COLOR: Record<string, string> = { hero: 'red', new: 'blue', combo: 'purple' };

function syncProjectData(project: EcosystemProject): EcosystemProject {
  const { channelEcosystem, titleDatabase } = project;

  const channelIds = new Set(channelEcosystem.map(c => c.id));
  const titleIds   = new Set(titleDatabase.map(t => t.channelId));

  // Keep only entries whose channel still exists
  const filtered = titleDatabase.filter(t => channelIds.has(t.channelId));

  // Sync names for existing entries
  const synced = filtered.map(td => {
    const ch = channelEcosystem.find(c => c.id === td.channelId);
    return ch ? { ...td, channelName: ch.name, channelNameVi: ch.nameVi } : td;
  });

  // Add empty entries for channels missing in titleDatabase
  const missing: ChannelTitles[] = channelEcosystem
    .filter(c => !titleIds.has(c.id))
    .map(c => ({ channelId: c.id, channelName: c.name, channelNameVi: c.nameVi, entries: [] }));

  return { ...project, titleDatabase: [...synced, ...missing] };
}

// ── New Project Modal ──────────────────────────────────────────────────────────
function NewProjectModal({ onSave, onClose }: { onSave: (name: string, note: string) => void; onClose: () => void }) {
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const handleSave = () => { if (!name.trim()) return; onSave(name.trim(), note.trim()); onClose(); };
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose} className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-sm glass-card p-6 shadow-2xl border-white/10">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-accent-yellow" />
            <h3 className="text-sm font-bold text-white">Dự án mới</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-lg transition-colors text-slate-500"><X className="w-4 h-4" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1.5 ml-1">Tên dự án *</label>
            <input autoFocus type="text" value={name} onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
              placeholder="Ví dụ: Q4-2024 Kế hoạch nội dung..."
              className="w-full bg-navy-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-accent-yellow/50 outline-none transition-all" />
          </div>
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1.5 ml-1">Ghi chú</label>
            <textarea value={note} onChange={e => setNote(e.target.value)}
              placeholder="Mục tiêu, chiến lược, ghi chú..." rows={3}
              className="w-full bg-navy-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-accent-yellow/50 outline-none transition-all resize-none custom-scrollbar-mini" />
          </div>
          <div className="flex gap-2 pt-1">
            <button onClick={onClose} className="flex-1 py-2.5 rounded-xl text-[11px] font-bold text-slate-400 border border-white/10 hover:bg-white/5 transition-colors">Hủy</button>
            <button onClick={handleSave} disabled={!name.trim()} className="flex-1 accent-button py-2.5 text-[11px] disabled:opacity-40 disabled:cursor-not-allowed">Tạo dự án</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ── Project Card (in history panel) ───────────────────────────────────────────
function ProjectCard({
  project, isActive, onLoad, onDelete, onRename,
}: {
  project: EcosystemProject;
  isActive: boolean;
  onLoad: () => void;
  onDelete: (e: React.MouseEvent) => void;
  onRename: (newName: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(project.name);

  const saveRename = () => {
    if (editVal.trim()) onRename(editVal.trim());
    setEditing(false);
  };

  return (
    <div onClick={() => { if (!editing) onLoad(); }}
      className={`group relative p-3 rounded-xl border cursor-pointer transition-all ${isActive
        ? 'bg-accent-yellow/10 border-accent-yellow/40 shadow-sm shadow-accent-yellow/10'
        : 'bg-navy-800/40 border-white/5 hover:border-white/15 hover:bg-navy-800/60'}`}>

      {/* Name row */}
      <div className="flex items-start gap-1.5 pr-14">
        <FolderOpen className={`w-3 h-3 mt-0.5 shrink-0 ${isActive ? 'text-accent-yellow' : 'text-slate-500'}`} />
        {editing ? (
          <input
            autoFocus
            value={editVal}
            onChange={e => setEditVal(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') saveRename(); if (e.key === 'Escape') setEditing(false); }}
            onClick={e => e.stopPropagation()}
            className="flex-1 bg-navy-900 border border-accent-yellow/40 rounded-lg px-2 py-0.5 text-[11px] text-slate-200 outline-none"
          />
        ) : (
          <p className={`text-[11px] font-bold leading-tight ${isActive ? 'text-accent-yellow' : 'text-slate-200'}`}>{project.name}</p>
        )}
      </div>

      {/* Meta */}
      <div className="flex items-center gap-1 mt-1.5 pl-4 text-slate-600">
        <Calendar className="w-2.5 h-2.5" />
        <span className="text-[8px]">{new Date(project.timestamp).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: '2-digit' })}</span>
      </div>

      {/* Note */}
      {project.note && !editing && (
        <div className="mt-1.5 flex items-start gap-1 pl-4">
          <FileText className="w-2.5 h-2.5 text-slate-600 shrink-0 mt-0.5" />
          <p className="text-[8px] text-slate-600 line-clamp-2 leading-relaxed">{project.note}</p>
        </div>
      )}

      {/* Action buttons */}
      <div className="absolute top-2.5 right-2 flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
        {editing ? (
          <button onClick={e => { e.stopPropagation(); saveRename(); }}
            className="p-1 bg-accent-yellow/10 border border-accent-yellow/30 rounded-lg hover:bg-accent-yellow/20 transition-colors" title="Lưu tên">
            <Save className="w-3 h-3 text-accent-yellow" />
          </button>
        ) : (
          <button onClick={e => { e.stopPropagation(); setEditVal(project.name); setEditing(true); }}
            className="p-1 hover:bg-white/5 rounded-lg transition-colors" title="Đổi tên">
            <Pencil className="w-3 h-3 text-slate-500 hover:text-blue-400" />
          </button>
        )}
        <button onClick={onDelete} className="p-1 hover:bg-red-500/10 rounded-lg transition-colors" title="Xóa dự án">
          <Trash2 className="w-3 h-3 text-slate-500 hover:text-red-400" />
        </button>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('kenh');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
  const [isHistoryPinned, setIsHistoryPinned] = useState(true);
  // ── Save folder (File System Access API) ───────────────────────────────────
  const [saveFolderHandle, setSaveFolderHandle] = useState<FileSystemDirectoryHandle | null>(null);
  const [saveFolderPath, setSaveFolderPath] = useState<string>(
    () => localStorage.getItem('yt_save_folder_path') || ''
  );
  const browseSaveFolder = async () => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const handle: FileSystemDirectoryHandle = await (window as any).showDirectoryPicker({ mode: 'readwrite' });
      setSaveFolderHandle(handle);
      setSaveFolderPath(handle.name);
      try { localStorage.setItem('yt_save_folder_path', handle.name); } catch { }
    } catch { /* user cancelled */ }
  };
  const [youtubeApiKey, setYoutubeApiKey] = useState(() => localStorage.getItem('yt_api_key') || '');
  React.useEffect(() => {
    try { localStorage.setItem('yt_api_key', youtubeApiKey); } catch { }
  }, [youtubeApiKey]);

  const FORMULA_PROMPT_DEFAULT = 'Viết 25 tiêu đề dựa trên công thức tiêu đề của Kênh [TenKenhVI] ([TenKenhUS]). Liệt kê có ghi số thứ tự, tên tiêu đề viết hoa phần tính từ nhấn mạnh, Viết hoa chữ cái đầu cho các chữ còn lại';
  const [formulaPromptTemplate, setFormulaPromptTemplate] = useState(
    () => localStorage.getItem('yt_formula_prompt_template') || FORMULA_PROMPT_DEFAULT
  );
  React.useEffect(() => {
    try { localStorage.setItem('yt_formula_prompt_template', formulaPromptTemplate); } catch { }
  }, [formulaPromptTemplate]);

  const [projects, setProjects] = useState<EcosystemProject[]>(() => {
    try { const s = localStorage.getItem('yt_ecosystem_projects'); return s ? JSON.parse(s) : []; }
    catch { return []; }
  });
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  React.useEffect(() => {
    try { localStorage.setItem('yt_ecosystem_projects', JSON.stringify(projects)); } catch { }
  }, [projects]);
  // Auto-sync titleDatabase ⇔ channelEcosystem whenever active project changes
  React.useEffect(() => {
    if (!activeProjectId) return;
    setProjects(prev => prev.map(p => p.id === activeProjectId ? syncProjectData(p) : p));
  }, [activeProjectId]);

  // ── Project helpers ──────────────────────────────────────────────────────
  const activeProject = projects.find(p => p.id === activeProjectId) ?? null;

  const createProject = (name: string, note: string) => {
    const p: EcosystemProject = {
      id: Date.now().toString(), name, note,
      timestamp: Date.now(), activeTab,
      titleDatabase: deepCopyTitleDB(),
      channelEcosystem: deepCopyChannelsWithGroupColor(),
    };
    setProjects(prev => [p, ...prev]);
    setActiveProjectId(p.id);
  };

  const loadProject = (project: EcosystemProject) => {
    // Sync titleDatabase ⇔ channelEcosystem before activating
    const synced = syncProjectData(project);
    setProjects(prev => prev.map(p => p.id === synced.id ? synced : p));
    setActiveProjectId(synced.id);
    setActiveTab(synced.activeTab);
  };

  const renameProject = (id: string, newName: string) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, name: newName } : p));
  };

  const deleteProject = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!window.confirm('Xóa dự án này?')) return;
    setProjects(prev => prev.filter(p => p.id !== id));
    if (activeProjectId === id) setActiveProjectId(null);
  };

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (activeProjectId) {
      setProjects(prev => prev.map(p => p.id === activeProjectId ? { ...p, activeTab: tab } : p));
    }
  };

  // Update active project's titleDatabase
  const handleTitleDatabaseChange = (db: ChannelTitles[]) => {
    if (!activeProjectId) return;
    setProjects(prev => prev.map(p => p.id === activeProjectId ? { ...p, titleDatabase: db } : p));
  };

  // Update active project's channelEcosystem + sync titleDatabase
  const handleChannelEcosystemChange = (channels: ChannelInfo[]) => {
    if (!activeProjectId) return;
    setProjects(prev => prev.map(p => {
      if (p.id !== activeProjectId) return p;

      const oldChannelIds = new Set(p.channelEcosystem.map(c => c.id));
      const oldColorMap   = new Map(p.channelEcosystem.map(c => [c.id, c.color]));

      // Detect color change: find first channel whose color changed vs old state
      const colorChangedCh = channels.find(
        c => oldColorMap.has(c.id) && oldColorMap.get(c.id) !== c.color
      );

      // Propagate new color to ALL channels in same category
      const finalChannels = colorChangedCh
        ? channels.map(c =>
            c.category === colorChangedCh.category
              ? { ...c, color: colorChangedCh.color }
              : c
          )
        : channels;

      // Add ChannelTitles entries for brand-new channels
      const addedChannels = finalChannels.filter(c => !oldChannelIds.has(c.id));
      const newTitleEntries: ChannelTitles[] = addedChannels.map(c => ({
        channelId: c.id,
        channelName: c.name,
        channelNameVi: c.nameVi,
        entries: [],
      }));

      // Sync channelName/channelNameVi for all existing entries (in case of rename)
      const syncedTitleDatabase = [
        ...p.titleDatabase.map(td => {
          const ch = finalChannels.find(c => c.id === td.channelId);
          if (!ch) return td;
          return { ...td, channelName: ch.name, channelNameVi: ch.nameVi };
        }),
        ...newTitleEntries,
      ];

      return { ...p, channelEcosystem: finalChannels, titleDatabase: syncedTitleDatabase };
    }));
  };

  // Delete channel + its titleDatabase entry atomically
  const handleDeleteChannel = (channelId: string, channelName: string) => {
    if (!activeProjectId) return;
    if (!window.confirm(`Xóa kênh “${channelName}” và toàn bộ tiêu đề liên quan?`)) return;
    setProjects(prev => prev.map(p => {
      if (p.id !== activeProjectId) return p;
      return {
        ...p,
        channelEcosystem: p.channelEcosystem.filter(c => c.id !== channelId),
        titleDatabase: p.titleDatabase.filter(d => d.channelId !== channelId),
      };
    }));
  };

  // ── Export project as JSON file ──────────────────────────────────────────────
  const exportProject = async (project: EcosystemProject) => {
    const filename = `${project.name.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.json`;
    const json = JSON.stringify(project, null, 2);

    // If folder selected via File System Access API → write directly
    if (saveFolderHandle) {
      try {
        const fileHandle = await saveFolderHandle.getFileHandle(filename, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(json);
        await writable.close();
        alert(`✅ Đã lưu "${filename}"\nvào thư mục "${saveFolderHandle.name}"`);
        return;
      } catch {
        // Handle expired (user moved/deleted folder) — fall through to download
        setSaveFolderHandle(null);
      }
    }

    // Fallback: browser download dialog
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ── Import project from JSON file ────────────────────────────────────────────
  const importProject = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text) as Partial<EcosystemProject>;
        // Validate minimal fields
        if (!data.name || !Array.isArray(data.channelEcosystem) || !Array.isArray(data.titleDatabase)) {
          alert('File không hợp lệ — thiếu thông tin cần thiết.');
          return;
        }
        const newProject: EcosystemProject = {
          id: data.id ?? `proj_${Date.now()}`,
          name: data.name,
          note: data.note ?? '',
          timestamp: Date.now(),
          activeTab: data.activeTab ?? 'kenh',
          channelEcosystem: data.channelEcosystem,
          titleDatabase: data.titleDatabase,
        };
        // If same id already exists, replace it; otherwise add new
        setProjects(prev => {
          const exists = prev.some(p => p.id === newProject.id);
          return exists
            ? prev.map(p => p.id === newProject.id ? newProject : p)
            : [newProject, ...prev];
        });
        setActiveProjectId(newProject.id);
        setActiveTab(newProject.activeTab);
        alert(`Đã tải dự án "${newProject.name}" thành công!`);
      } catch {
        alert('Không thể đọc file — file bị lỗi hoặc không đúng định dạng JSON.');
      }
    };
    input.click();
  };

  // Determine which data to show
  const currentTitleDatabase = activeProject?.titleDatabase ?? deepCopyTitleDB();
  const currentChannels = activeProject?.channelEcosystem ?? deepCopyChannels();

  const copyToClipboard = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedSection(sectionId);
      setTimeout(() => setCopiedSection(null), 2000);
    }).catch(console.error);
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-200 font-sans selection:bg-accent-yellow/30 selection:text-accent-yellow flex flex-col">

      {/* Header */}
      <header className="border-b border-white/5 bg-navy-900/80 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-[1800px] mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent-yellow rounded-xl flex items-center justify-center shadow-lg shadow-accent-yellow/20">
              <Youtube className="text-navy-950 w-6 h-6" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-tight">YouTube <span className="text-accent-yellow">Ecosystem</span></span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-1 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/20">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Hệ thống Sẵn sàng
            </div>
            <button onClick={() => setIsSettingsOpen(true)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
              <Settings className="w-5 h-5 text-slate-500" />
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 py-6 flex gap-5 overflow-hidden">

        {/* History Panel */}
        <motion.aside initial={false}
          animate={{ width: isHistoryPinned ? 260 : 48 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="glass-card flex flex-col h-[calc(100vh-120px)] shrink-0 overflow-hidden">

          <div className="flex items-center justify-between px-3 py-3 border-b border-white/5 bg-navy-900/50 shrink-0">
            {isHistoryPinned && <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Lịch sử</span>}
            <button onClick={() => setIsHistoryPinned(v => !v)}
              className={`p-1.5 rounded-lg hover:bg-white/5 transition-colors ${!isHistoryPinned ? 'mx-auto' : ''}`}>
              {isHistoryPinned ? <PinOff className="w-4 h-4 text-slate-500" /> : <Pin className="w-4 h-4 text-slate-500" />}
            </button>
          </div>

          {isHistoryPinned ? (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="px-3 pt-3">
                <button onClick={() => setIsNewProjectOpen(true)}
                  className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-dashed border-accent-yellow/30 bg-accent-yellow/5 text-accent-yellow text-[10px] font-bold uppercase tracking-wider hover:bg-accent-yellow/10 transition-colors">
                  <Plus className="w-3.5 h-3.5" /> Dự án mới
                </button>
              </div>
              <p className="text-[8px] font-bold uppercase tracking-widest text-slate-600 px-4 pt-3 pb-1">Dự án ({projects.length})</p>
              {/* Save folder path selector */}
              <div className="flex gap-1.5 px-3 pb-1">
                <div className={`flex-1 flex items-center gap-1.5 rounded-lg px-2 py-1.5 border min-w-0 ${
                  saveFolderHandle
                    ? 'bg-emerald-500/5 border-emerald-500/20'
                    : 'bg-navy-900/60 border-white/8'
                }`}>
                  <FolderOpen className={`w-3 h-3 shrink-0 ${saveFolderHandle ? 'text-emerald-400' : 'text-slate-600'}`} />
                  <span className={`text-[8px] truncate flex-1 font-mono ${
                    saveFolderHandle ? 'text-emerald-300' : 'text-slate-600'
                  }`}>
                    {saveFolderPath || 'Chưa chọn thư mục...'}
                  </span>
                </div>
                <button
                  onClick={browseSaveFolder}
                  title="Chọn thư mục lưu file"
                  className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-accent-yellow hover:border-accent-yellow/30 hover:bg-accent-yellow/5 transition-all shrink-0"
                >
                  <FolderOpen className="w-3 h-3" />
                </button>
              </div>
              {/* Save / Load file buttons */}
              <div className="flex gap-1.5 px-3 pb-2">
                <button
                  disabled={!activeProject}
                  onClick={() => activeProject && exportProject(activeProject)}
                  title={activeProject ? `Lưu file "${activeProject.name}"` : 'Chọn dự án để lưu file'}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg border border-white/10 bg-white/5 text-[9px] font-bold text-slate-400 hover:text-accent-yellow hover:border-accent-yellow/30 hover:bg-accent-yellow/5 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Download className="w-3 h-3" /> Lưu file
                </button>
                <button
                  onClick={importProject}
                  title="Đọc file dự án (.json)"
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg border border-white/10 bg-white/5 text-[9px] font-bold text-slate-400 hover:text-emerald-400 hover:border-emerald-400/30 hover:bg-emerald-400/5 transition-all"
                >
                  <Upload className="w-3 h-3" /> Đọc file
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar px-3 pb-3 space-y-1.5">
                {projects.length === 0 ? (
                  <div className="text-center py-8">
                    <History className="w-6 h-6 text-slate-700 mx-auto mb-2 opacity-30" />
                    <p className="text-[10px] text-slate-600">Chưa có dự án</p>
                    <p className="text-[9px] text-slate-700 mt-1">Nhấn "Dự án mới" để bắt đầu</p>
                  </div>
                ) : projects.map(project => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isActive={activeProjectId === project.id}
                    onLoad={() => loadProject(project)}
                    onDelete={e => deleteProject(e, project.id)}
                    onRename={newName => renameProject(project.id, newName)}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 pt-4">
              <History className="w-4 h-4 text-slate-600 opacity-50" />
              <div className="w-px h-20 bg-white/5" />
              <span className="text-[7px] font-bold uppercase tracking-widest text-slate-700 [writing-mode:vertical-rl] pb-2">
                {projects.length} dự án
              </span>
            </div>
          )}
        </motion.aside>

        {/* Main Content Card */}
        <div className="flex-1 glass-card overflow-hidden flex flex-col h-[calc(100vh-120px)] min-w-0">

          {/* Tab bar */}
          <div className="flex border-b border-white/5 shrink-0 bg-navy-900/50 backdrop-blur-sm">
            {([
              { key: 'kenh' as ActiveTab, label: 'Kênh', icon: <Youtube className="w-4 h-4" /> },
              { key: 'tieude' as ActiveTab, label: 'Tiêu đề', icon: <BookOpen className="w-4 h-4" /> },
            ]).map(({ key, label, icon }) => (
              <button key={key} onClick={() => handleTabChange(key)}
                className={`flex-1 py-4 text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${activeTab === key
                  ? 'text-accent-yellow border-b-2 border-accent-yellow bg-accent-yellow/5'
                  : 'text-slate-500 hover:text-slate-300'}`}>
                {icon}{label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-6 pb-24 overflow-y-auto flex-1 custom-scrollbar">
            {!activeProject ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] gap-5 text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent-yellow/10 border border-accent-yellow/20 flex items-center justify-center">
                  <FolderOpen className="w-8 h-8 text-accent-yellow/60" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-300">Xin chọn Dự án để xem</p>
                  <p className="text-[11px] text-slate-600 mt-1">Chọn dự án từ panel bên trái hoặc tạo dự án mới</p>
                </div>
                <button
                  onClick={() => setIsNewProjectOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-yellow/10 border border-accent-yellow/30 text-accent-yellow text-[11px] font-bold hover:bg-accent-yellow/20 transition-colors">
                  <Plus className="w-3.5 h-3.5" /> Tạo dự án mới
                </button>
              </div>
            ) : (
            <AnimatePresence mode="wait">
              {activeTab === 'kenh' ? (
                <motion.div key={`kenh-${activeProjectId}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
                  <ChannelTab
                    onCopy={copyToClipboard}
                    copiedSection={copiedSection}
                    channels={currentChannels}
                    onChannelsChange={activeProject ? handleChannelEcosystemChange : undefined}
                    onDeleteChannel={activeProject ? handleDeleteChannel : undefined}
                  />
                </motion.div>
              ) : (
                <motion.div key={`tieude-${activeProjectId}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
                  <TitleTab
                    onCopy={copyToClipboard}
                    copiedSection={copiedSection}
                    database={currentTitleDatabase}
                    onDatabaseChange={handleTitleDatabaseChange}
                    channels={currentChannels}
                    formulaPromptTemplate={formulaPromptTemplate}
                  />
                </motion.div>
              )}
            </AnimatePresence>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-4 bg-navy-950">
        <div className="max-w-[1800px] mx-auto px-4 flex items-center justify-between text-[10px] text-slate-500 font-medium">
          <p>© 2024 YouTube Ecosystem Pro. Phiên bản 3.0 - Channel Intelligence.</p>
          <div className="flex gap-4">
            <span className="hover:text-accent-yellow cursor-pointer transition-colors">Điều khoản</span>
            <span className="hover:text-accent-yellow cursor-pointer transition-colors">Bảo mật</span>
            <span className="hover:text-accent-yellow cursor-pointer transition-colors">Hỗ trợ</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AnimatePresence>
        {isNewProjectOpen && <NewProjectModal onSave={createProject} onClose={() => setIsNewProjectOpen(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {isSettingsOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)} className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-md glass-card p-6 shadow-2xl border-white/10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-accent-yellow" />
                  <h3 className="text-lg font-bold text-white">Cài đặt hệ thống</h3>
                </div>
                <button onClick={() => setIsSettingsOpen(false)} className="p-1 hover:bg-white/5 rounded-lg transition-colors text-slate-500"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">YouTube Data API V3 Key</label>
                  <div className="relative">
                    <input type="password" value={youtubeApiKey} onChange={e => setYoutubeApiKey(e.target.value)}
                      placeholder="Nhập YouTube Data API V3 Key..."
                      className="w-full bg-navy-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-slate-200 focus:border-accent-yellow/50 outline-none transition-all" />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"><Key className="w-4 h-4" /></div>
                  </div>
                  <p className="text-[9px] text-slate-500 px-1">Dùng để lấy dữ liệu phân tích kênh và video trực tiếp từ YouTube.</p>
                </div>
                {/* Formula Prompt Template */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Prompt tạo tiêu đề (mẫu)</label>
                  <textarea
                    value={formulaPromptTemplate}
                    onChange={e => setFormulaPromptTemplate(e.target.value)}
                    rows={4}
                    placeholder="Viết 25 tiêu đề dựa trên công thức..."
                    className="w-full bg-navy-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-slate-200 focus:border-accent-yellow/50 outline-none transition-all resize-none custom-scrollbar-mini leading-relaxed"
                  />
                  <p className="text-[9px] text-slate-500 px-1">Dùng <span className="text-accent-yellow font-mono">[TenKenhVI]</span> và <span className="text-accent-yellow font-mono">[TenKenhUS]</span> làm placeholder tên kênh.</p>
                  <button
                    onClick={() => setFormulaPromptTemplate(FORMULA_PROMPT_DEFAULT)}
                    className="text-[9px] text-slate-500 hover:text-slate-300 underline transition-colors"
                  >
                    ↺ Khôi phục mẬu gốc
                  </button>
                </div>
                <button onClick={() => { setIsSettingsOpen(false); window.alert('Đã lưu!'); }}
                  className="accent-button w-full py-3 shadow-lg shadow-accent-yellow/10">
                  <Sparkles className="w-4 h-4" /> Lưu cấu hình
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
