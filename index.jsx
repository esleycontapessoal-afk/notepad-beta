import React, { useState, useEffect } from 'react';
import { 
  Plus, Trash2, StickyNote, X, Search, Edit2, Pin, Palette, 
  RotateCcw, LogOut, User, Lock, ArrowRight, UserPlus, 
  CheckCircle2, AlertCircle, Info, Heart, MessageSquare, Send,
  LayoutGrid, List, Download, Tag, Calendar, Filter, Star,
  AlertTriangle, Lightbulb
} from 'lucide-react';

// Simulação de banco de dados em memória
const registeredUsers = [
  { username: 'admin', password: '123456', email: 'admin@notepad.com' }
];

// Armazenamento local simulado para sugestões
const globalSuggestions = [];

// --- Componente de Notificação (Toast) ---
function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[200] animate-in slide-in-from-top duration-300">
      <div className="bg-amber-500 text-slate-950 px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border-2 border-amber-400">
        <AlertTriangle size={20} className="shrink-0" />
        <p className="text-xs font-black uppercase tracking-tight leading-tight">
          {message}
        </p>
        <button onClick={onClose} className="hover:opacity-70 transition-opacity ml-2">
          <X size={18} />
        </button>
      </div>
    </div>
  );
}

// --- Componente de Autenticação ---
function AuthScreen({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const { username, password, confirmPassword } = formData;
    if (!username || !password || (!isLogin && !confirmPassword)) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (isLogin) {
        const user = registeredUsers.find(u => u.username === username && u.password === password);
        if (user) onAuth({ name: user.username, email: user.email, showDevNotice: true });
        else setError('Credenciais inválidas.');
      } else {
        if (password !== confirmPassword) {
          setError('As palavras-passe não coincidem.');
          return;
        }
        registeredUsers.push({ ...formData });
        setSuccessMsg('Registo concluído!');
        setIsLogin(true);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans text-slate-100">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Zen+Dots&display=swap');
        .font-zen-dots { font-family: 'Zen Dots', cursive; }
      `}</style>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl mb-3 tracking-tighter font-zen-dots">
            Note <span className="text-cyan-400 drop-shadow-2xl">Pad</span>
          </h1>
          <div className="inline-flex flex-col items-center gap-2">
            <div className="inline-flex items-center gap-2 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Version Beta v.1</span>
            </div>
            <p className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-medium mt-2">Criado por <span className="text-slate-300">Esley Augusto</span></p>
          </div>
        </div>

        <div className="bg-slate-800/40 border border-slate-700/50 p-6 sm:p-10 rounded-[2rem] shadow-2xl backdrop-blur-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
          <h2 className="text-2xl font-black mb-8 text-center uppercase tracking-tight">
            {isLogin ? 'Bem-vindo de volta' : 'Crie a sua conta'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <input name="username" placeholder="Utilizador" className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-4 px-5 outline-none focus:border-cyan-400" onChange={e => setFormData({...formData, username: e.target.value})} />
            <input name="password" type="password" placeholder="Palavra-passe" className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-4 px-5 outline-none focus:border-cyan-400" onChange={e => setFormData({...formData, password: e.target.value})} />
            {!isLogin && <input name="confirmPassword" type="password" placeholder="Confirmar Palavra-passe" className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-4 px-5 outline-none focus:border-cyan-400" onChange={e => setFormData({...formData, confirmPassword: e.target.value})} />}
            {error && <p className="text-red-400 text-xs font-bold">{error}</p>}
            {successMsg && <p className="text-emerald-400 text-xs font-bold">{successMsg}</p>}
            <button className="w-full bg-cyan-500 text-slate-950 font-black py-4 rounded-xl hover:bg-cyan-400 transition-all uppercase tracking-widest text-sm flex justify-center items-center gap-2">
              {isLoading ? '...' : isLogin ? 'Aceder Agora' : 'Finalizar Registo'} <ArrowRight size={18}/>
            </button>
          </form>
          <button onClick={() => setIsLogin(!isLogin)} className="w-full text-center mt-6 text-xs font-bold text-slate-400 uppercase tracking-widest hover:text-cyan-400">
            {isLogin ? 'Criar Nova Conta' : 'Voltar ao Login'}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Componente Principal ---
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notepad_v1_notes');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Bem-vindo ao NotePad', content: 'Este é o seu novo espaço de notas.', date: new Date().toLocaleDateString('pt-PT'), color: 'cyan', isPinned: true, tag: 'Geral' }
    ];
  });

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedColor, setSelectedColor] = useState('cyan');
  const [selectedTag, setSelectedTag] = useState('Geral');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [editingId, setEditingId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('Todas');
  const [showSuggestionModal, setShowSuggestionModal] = useState(false);
  const [suggestionInput, setSuggestionInput] = useState("");

  const tags = ['Geral', 'Trabalho', 'Pessoal', 'Ideias', 'Urgente'];
  const colors = [
    { name: 'cyan', bg: 'bg-cyan-500', text: 'text-cyan-400', border: 'border-cyan-500/50', shadow: 'shadow-cyan-500/10' },
    { name: 'purple', bg: 'bg-purple-500', text: 'text-purple-400', border: 'border-purple-500/50', shadow: 'shadow-purple-500/10' },
    { name: 'rose', bg: 'bg-rose-500', text: 'text-rose-400', border: 'border-rose-500/50', shadow: 'shadow-rose-500/10' },
    { name: 'amber', bg: 'bg-amber-500', text: 'text-amber-400', border: 'border-amber-500/50', shadow: 'shadow-amber-500/10' },
    { name: 'emerald', bg: 'bg-emerald-500', text: 'text-emerald-400', border: 'border-emerald-500/50', shadow: 'shadow-emerald-500/10' }
  ];

  useEffect(() => {
    localStorage.setItem('notepad_v1_notes', JSON.stringify(notes));
  }, [notes]);

  // Mostrar aviso no Login
  const handleAuth = (user) => {
    setCurrentUser(user);
    if (user.showDevNotice) {
      setToastMessage("Ainda está em desenvolvimento e passando por vários testes.");
    }
  };

  const handleSaveNote = () => {
    if (!title.trim() && !content.trim()) return;
    if (editingId) {
      setNotes(notes.map(n => n.id === editingId ? { ...n, title, content, color: selectedColor, tag: selectedTag } : n));
      setEditingId(null);
    } else {
      const newNote = { id: Date.now(), title: title || 'Sem título', content, date: new Date().toLocaleDateString('pt-PT'), color: selectedColor, tag: selectedTag, isPinned: false };
      setNotes([newNote, ...notes]);
      setToastMessage("Ainda está em desenvolvimento e passando por vários testes.");
    }
    resetForm();
  };

  const handleSendSuggestion = () => {
    if (!suggestionInput.trim()) return;
    globalSuggestions.push({
      user: currentUser.name,
      text: suggestionInput,
      date: new Date().toLocaleString()
    });
    setSuggestionInput("");
    setShowSuggestionModal(false);
    setToastMessage("Obrigado pela sua sugestão! Esley Augusto irá analisar em breve.");
  };

  const resetForm = () => {
    setTitle(''); setContent(''); setEditingId(null); setSelectedColor('cyan'); setSelectedTag('Geral');
  };

  const handleDownload = (note) => {
    const element = document.createElement("a");
    const file = new Blob([`${note.title}\n\n${note.content}\n\nData: ${note.date}`], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${note.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
  };

  const filteredNotes = notes
    .filter(n => {
      const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) || n.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = activeFilter === 'Todas' || n.tag === activeFilter || (activeFilter === 'Fixadas' && n.isPinned);
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => (b.isPinned - a.isPinned));

  if (!currentUser) return <AuthScreen onAuth={handleAuth} />;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans pb-20 selection:bg-cyan-500">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Zen+Dots&display=swap');
        .font-zen-dots { font-family: 'Zen Dots', cursive; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Notificação Global */}
      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage("")} />}

      {/* Header Original com Botão de Sugestão */}
      <header className="p-4 sm:p-6 md:p-8 border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2 font-zen-dots">
                Note <span className="text-cyan-400">Pad</span>
                <span className="text-[10px] bg-slate-800 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/30 font-sans tracking-normal">Beta</span>
              </h1>
              <p className="text-slate-400 text-[10px] mt-1 uppercase tracking-widest">Utilizador: {currentUser.name}</p>
            </div>
            <div className="flex gap-2 items-center">
               <button 
                 onClick={() => setShowSuggestionModal(true)} 
                 className="flex items-center gap-2 bg-slate-800/50 hover:bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-xl border border-cyan-500/20 transition-all group"
               >
                 <Lightbulb size={16} className="group-hover:animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">Dar Ideia</span>
               </button>
               <div className="w-[1px] h-6 bg-slate-800 mx-1 hidden sm:block"></div>
               <button onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')} title="Alternar Vista" className="p-2 text-slate-500 hover:text-cyan-400 transition-colors">
                  {viewMode === 'grid' ? <List size={20}/> : <LayoutGrid size={20}/>}
               </button>
               <button onClick={() => setCurrentUser(null)} className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-red-400 transition-colors px-3 py-2 rounded-lg hover:bg-slate-800">
                <LogOut size={16} />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          </div>

          <div className="relative group w-full">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input type="text" placeholder="Pesquisar nas suas notas..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-200 outline-none focus:border-cyan-400 transition-all" />
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            {['Todas', 'Fixadas', ...tags].map(f => (
              <button key={f} onClick={() => setActiveFilter(f)} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all border shrink-0 ${activeFilter === f ? 'bg-cyan-500 text-slate-950 border-cyan-500 shadow-lg shadow-cyan-500/20' : 'bg-slate-800 text-slate-500 border-slate-700 hover:border-slate-600'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 mt-6 w-full">
        {/* Editor Original */}
        <div className={`bg-slate-800/40 backdrop-blur-sm border rounded-2xl p-4 sm:p-6 mb-10 transition-all ${editingId ? 'border-cyan-500/50 ring-2 ring-cyan-500/10' : 'border-slate-800'}`}>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{editingId ? 'Modo de Edição' : 'Criar Nova Nota'}</span>
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{content.length} caracteres</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Título da nota..." value={title} onChange={(e) => setTitle(e.target.value)} className="bg-transparent border-b border-slate-700/50 focus:border-cyan-400 outline-none text-xl font-bold py-2 transition-colors" />
              <select value={selectedTag} onChange={e => setSelectedTag(e.target.value)} className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-2 text-xs font-bold text-slate-400 outline-none focus:border-cyan-400 uppercase tracking-widest appearance-none">
                {tags.map(t => <option key={t} value={t} className="bg-slate-900">{t}</option>)}
              </select>
            </div>

            <textarea placeholder="Comece a escrever aqui..." value={content} onChange={(e) => setContent(e.target.value)} className="bg-slate-900/40 rounded-xl border border-slate-700/30 p-4 min-h-[140px] outline-none focus:border-cyan-400 text-slate-300 transition-all resize-none" />
            
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-2">
              <div className="flex gap-2">
                {colors.map((c) => (
                  <button key={c.name} onClick={() => setSelectedColor(c.name)} title={`Cor: ${c.name}`} className={`w-6 h-6 rounded-full border-2 ${c.bg} ${selectedColor === c.name ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100 transition-all'}`} />
                ))}
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                {editingId && <button onClick={resetForm} className="px-6 py-3 text-xs font-bold uppercase text-red-400 hover:text-red-300 transition-colors">Cancelar</button>}
                <button onClick={handleSaveNote} className={`flex-1 sm:flex-none flex items-center justify-center gap-3 font-black py-3 px-8 rounded-xl transition-all shadow-xl active:scale-95 ${editingId ? 'bg-purple-600 text-white' : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'}`}>
                  {editingId ? 'Guardar' : 'Adicionar'} <Plus size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Listagem Original */}
        <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "flex flex-col gap-3"}>
          {filteredNotes.length > 0 ? filteredNotes.map((note) => {
            const theme = colors.find(c => c.name === note.color) || colors[0];
            return (
              <div key={note.id} className={`bg-slate-800/60 border rounded-2xl p-6 relative transition-all group ${theme.border} ${theme.shadow} ${viewMode === 'list' ? 'flex items-center gap-4 py-3' : 'hover:-translate-y-1'}`}>
                {note.isPinned && <Pin size={12} className="absolute top-4 right-4 text-cyan-400 fill-cyan-400" />}
                
                <div className={viewMode === 'list' ? 'flex-grow flex items-center gap-4' : 'flex-grow'}>
                  <div className="flex justify-between items-center mb-3">
                    <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded border ${theme.text} ${theme.border} bg-slate-900/50`}>{note.tag}</span>
                    <span className="text-[9px] font-bold text-slate-600">{note.date}</span>
                  </div>
                  <h3 className={`text-lg font-black mb-2 ${theme.text} uppercase leading-tight ${viewMode === 'list' ? 'mb-0 min-w-[120px]' : ''}`}>{note.title}</h3>
                  <p className={`text-slate-300 text-sm whitespace-pre-wrap ${viewMode === 'list' ? 'line-clamp-1' : 'line-clamp-6 mb-12'}`}>{note.content}</p>
                </div>

                <div className={`flex gap-1 ${viewMode === 'list' ? '' : 'absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-all'}`}>
                  <button onClick={() => handleDownload(note)} title="Exportar para .txt" className="p-2 text-slate-500 hover:text-cyan-400 transition-colors"><Download size={15}/></button>
                  <button onClick={() => setNotes(notes.map(n => n.id === note.id ? {...n, isPinned: !n.isPinned} : n))} title={note.isPinned ? "Desafixar" : "Fixar nota"} className={`p-2 ${note.isPinned ? 'text-cyan-400' : 'text-slate-500 hover:text-cyan-400'} transition-colors`}><Star size={15} fill={note.isPinned ? 'currentColor' : 'none'}/></button>
                  <button onClick={() => {
                    setEditingId(note.id); setTitle(note.title); setContent(note.content); setSelectedColor(note.color); setSelectedTag(note.tag);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }} title="Editar" className="p-2 text-slate-500 hover:text-purple-400 transition-colors"><Edit2 size={15}/></button>
                  <button onClick={() => setNotes(notes.filter(n => n.id !== note.id))} title="Eliminar" className="p-2 text-slate-500 hover:text-red-400 transition-colors"><Trash2 size={15}/></button>
                </div>
              </div>
            );
          }) : (
            <div className="col-span-full py-20 text-center text-slate-600 uppercase text-[10px] tracking-[0.3em] font-bold">Nenhuma nota encontrada no sistema</div>
          )}
        </div>
      </main>

      {/* Footer com Assinatura */}
      <footer className="mt-auto py-10 text-center border-t border-slate-800/50">
        <div className="flex flex-col items-center gap-4">
          <p className="text-slate-500 text-[9px] uppercase tracking-[0.4em]">
            © 2024 <span className="text-cyan-500 font-black font-zen-dots tracking-normal">Note Pad</span> Cloud
          </p>
          <div className="h-[1px] w-12 bg-slate-800"></div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            Desenvolvido por <span className="text-cyan-400 font-black">Esley Augusto</span>
          </p>
        </div>
      </footer>

      {/* NOVO CAMPO: Modal de Sugestões e Ideias */}
      {showSuggestionModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-slate-800 border border-slate-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            {/* Banner de Status */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-500"></div>
            
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                   <Lightbulb size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight">Ideias & Sugestões</h3>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Canal Direto com o Desenvolvedor</p>
                </div>
              </div>
              <button onClick={() => setShowSuggestionModal(false)} className="p-2 text-slate-500 hover:text-white transition-colors bg-slate-900/50 rounded-full"><X size={20} /></button>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                <p className="text-xs text-slate-400 leading-relaxed">
                  Tens alguma ideia para melhorar o <span className="text-cyan-400 font-bold">NotePad Beta</span>? 
                  Envia a tua sugestão abaixo. O <span className="text-slate-200">Esley Augusto</span> irá ler cada uma delas!
                </p>
              </div>

              <textarea 
                placeholder="Ex: 'Adicionar modo noturno automático', 'Criar pastas para notas'..." 
                value={suggestionInput}
                onChange={(e) => setSuggestionInput(e.target.value)}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl p-4 text-slate-200 h-40 resize-none outline-none focus:border-cyan-400 transition-all placeholder:text-slate-600 text-sm" 
              />
              
              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleSendSuggestion}
                  disabled={!suggestionInput.trim()}
                  className="w-full bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 text-slate-950 font-black py-4 rounded-xl uppercase tracking-widest text-sm hover:bg-cyan-400 transition-all flex items-center justify-center gap-2"
                >
                  Enviar para Análise <Send size={16} />
                </button>
                <p className="text-[8px] text-center text-slate-600 uppercase font-bold tracking-widest">
                  A sua mensagem será identificada como: <span className="text-slate-400">{currentUser.name}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}