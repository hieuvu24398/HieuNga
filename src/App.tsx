import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Plus, Calendar, Music, Image as ImageIcon, Type, AlignLeft, Play, Pause, Clock, Edit2, X, Check, Lock, ShieldAlert } from 'lucide-react';

interface Memory {
  id: string;
  date: string;
  title: string;
  desc: string;
  image?: string;
  music?: string;
}

const MemoryAudio = ({ src }: { src: string }) => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  return (
    <div 
      onClick={togglePlay}
      className="bg-[#fdfaf5] hover:bg-white border border-[#e5e0d8] p-1.5 pr-4 rounded-full flex items-center space-x-3 cursor-pointer transition-all shadow-sm w-fit group"
    >
      <div className="w-8 h-8 rounded-full bg-[#b87a7a] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
        {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 translate-x-[1px]" />}
      </div>
      <span className="text-[12px] font-medium text-[#5a5a40]">
        {playing ? 'Đang phát...' : 'Phát nhạc'}
      </span>
      <audio ref={audioRef} src={src} onEnded={() => setPlaying(false)} className="hidden" />
    </div>
  );
};

const DEFAULT_MEMORIES: Memory[] = [
  { 
    id: '1', date: "2026-03-30", title: "Sinh nhật chung lần đầu", desc: "Cùng tháng 3 Bạch Dương",
    image: 'https://pub-13af52df64c14e8eb0393d91eb70fe34.r2.dev/anh%20HieuNga/anh%20HieuNga/z7737858434427_61140d906b029231f71db1d5f4b43bd3.jpg',
    music: 'https://pub-13af52df64c14e8eb0393d91eb70fe34.r2.dev/anh%20HieuNga/HieuNga%20nh%E1%BA%A1c/Happy%20Birthday%20Remix%202020%20-%20B%E1%BA%A3n%20Nh%E1%BA%A1c%20C%E1%BB%A7a%20HeineKen%20%C4%90ang%20%C4%90%C6%B0%E1%BB%A3c%20S%E1%BB%AD%20D%E1%BB%A5ng%20Nhi%E1%BB%81u%20Tr%C3%AAn%20TikTok%20-%20YouTube.mp3'
  },
  { 
    id: '2', date: "2026-03-20", title: "Lần đầu date", desc: "Ngày hai ta chính thức đi chơi riêng",
    image: 'https://pub-13af52df64c14e8eb0393d91eb70fe34.r2.dev/anh%20HieuNga/anh%20HieuNga/z7737858423807_2f6b25bdfd0e09cee50b90a25ea214b9.jpg',
    music: 'https://pub-13af52df64c14e8eb0393d91eb70fe34.r2.dev/anh%20HieuNga/HieuNga%20nh%E1%BA%A1c/Low%20G%20-%20In%20Love%20(ft.%20JustaTee)%20-%20L2K%20The%20Album.mp3'
  },
  { 
    id: '3', date: "2026-03-08", title: "Tặng hoa Quốc tế Phụ nữ", desc: "Anh đến nhà em lần đầu",
    image: 'https://pub-13af52df64c14e8eb0393d91eb70fe34.r2.dev/anh%20HieuNga/anh%20HieuNga/z7737858432384_642b4e94f4082172400a81a4d4f411eb.jpg',
    music: 'https://pub-13af52df64c14e8eb0393d91eb70fe34.r2.dev/anh%20HieuNga/HieuNga%20nh%E1%BA%A1c/T%E1%BA%B7ng%20em%20%C4%91o%C3%A1%20hoa%20h%E1%BB%93ng%20-%20Dacol%20ft.%20Wang%20An%20Nan%20(Lyrics%20Video)%20-%20YouTube.mp3'
  },
  { 
    id: '4', date: "2026-03-07", title: "Gặp nhau lần đầu", desc: "Tại đám cưới em gái anh",
    image: 'https://pub-13af52df64c14e8eb0393d91eb70fe34.r2.dev/anh%20HieuNga/anh%20HieuNga/HAN_1626_1.JPG',
    music: 'https://pub-13af52df64c14e8eb0393d91eb70fe34.r2.dev/anh%20HieuNga/HieuNga%20nh%E1%BA%A1c/HIEUTHUHAI%20-%20Nghe%20Nh%C6%B0%20T%C3%ACnh%20Y%C3%AAu%20(prod.%20by%20Kewtiie)%20%5BOfficial%20Lyric%20Video%5D%20-%20YouTube.mp3'
  }
];

const FallingHeartsBackground = () => {
  const [hearts, setHearts] = useState<{ id: number; left: number; delay: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    // Generate static hearts on mount to avoid hydration mismatch and weird flashes
    const generatedHearts = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: Math.random() * 10 + 15,
      size: Math.random() * 10 + 12
    }));
    setHearts(generatedHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map(h => (
        <div
          key={h.id}
          className="absolute animate-fall opacity-20"
          style={{
            color: 'var(--color-natural-rose)',
            left: `${h.left}vw`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            fontSize: `${h.size}px`,
            top: '-20px' // start slight above viewport
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [explosions, setExplosions] = useState<{ id: string; x: number; y: number }[]>([]);

  const [date, setDate] = useState('');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [image, setImage] = useState('');
  const [music, setMusic] = useState('');
  const [editingMemory, setEditingMemory] = useState<Memory | null>(null);

  const [passwordPrompt, setPasswordPrompt] = useState<{ isOpen: boolean; action: 'add' | 'edit' | null }>({ isOpen: false, action: null });
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('love_memories');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Patch missing images / music from DEFAULT_MEMORIES
        const patched = parsed.map((m: Memory) => {
          const def = DEFAULT_MEMORIES.find(d => d.id === m.id);
          if (def && !m.image) {
            return { ...m, image: def.image, music: def.music };
          }
          return m;
        });
        setMemories(patched);
      } catch (e) {
        setMemories(DEFAULT_MEMORIES);
      }
    } else {
      setMemories(DEFAULT_MEMORIES);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      // Sort memories by date descending
      const sorted = [...memories].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      localStorage.setItem('love_memories', JSON.stringify(sorted));
    }
  }, [memories, isLoaded]);

  const triggerExplosion = () => {
    const explosionId = Math.random().toString(36).substr(2, 9);
    const newExplosion = {
      id: explosionId,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    };
    
    setExplosions(prev => [...prev, newExplosion]);

    // Cleanup after animation
    setTimeout(() => {
      setExplosions(prev => prev.filter(e => e.id !== explosionId));
    }, 1500);
  };

  const finalizeAddMemory = () => {
    const newMemory: Memory = {
      id: Date.now().toString(),
      date,
      title,
      desc,
      image,
      music
    };

    setMemories(prev => [newMemory, ...prev]);
    triggerExplosion();

    // Reset form
    setDate('');
    setTitle('');
    setDesc('');
    setImage('');
    setMusic('');
  };

  const finalizeEditMemory = () => {
    if (!editingMemory) return;
    setMemories(prev => prev.map(m => m.id === editingMemory.id ? editingMemory : m));
    setEditingMemory(null);
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !title) {
      alert("Hãy nhập ngày và tiêu đề kỷ niệm nhé!");
      return;
    }
    setPasswordPrompt({ isOpen: true, action: 'add' });
  };

  const handleEditMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMemory || !editingMemory.date || !editingMemory.title) {
      alert("Hãy nhập ngày và tiêu đề kỷ niệm nhé!");
      return;
    }
    setPasswordPrompt({ isOpen: true, action: 'edit' });
  };

  const handlePasswordConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "HieuNga243273") {
      if (passwordPrompt.action === 'add') {
        finalizeAddMemory();
      } else if (passwordPrompt.action === 'edit') {
        finalizeEditMemory();
      }
      closePasswordPrompt();
    } else {
      setPasswordError("Mật khẩu không chính xác!");
    }
  };

  const closePasswordPrompt = () => {
    setPasswordPrompt({ isOpen: false, action: null });
    setPasswordInput('');
    setPasswordError('');
  };

  // Ensure SSR matching
  if (!isLoaded) return null;

  // Re-sort for rendering
  const sortedMemories = [...memories].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="min-h-screen relative font-sans text-[var(--color-natural-ink)] bg-[var(--color-natural-bg)] selection:bg-[#e5e0d8]">
      <FallingHeartsBackground />

      {/* Explosion Layer */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <AnimatePresence>
          {explosions.map(exp => (
            <React.Fragment key={exp.id}>
              {Array.from({ length: 40 }).map((_, i) => {
                const angle = (i / 40) * Math.PI * 2;
                const velocity = 150 + Math.random() * 250;
                const tx = Math.cos(angle) * velocity;
                const ty = Math.sin(angle) * velocity;
                return (
                  <motion.div
                    key={`${exp.id}-${i}`}
                    initial={{ x: exp.x, y: exp.y, scale: 0.5, opacity: 1 }}
                    animate={{ 
                      x: exp.x + tx, 
                      y: exp.y + ty, 
                      scale: Math.random() * 1.5 + 0.5, 
                      opacity: 0,
                      rotate: Math.random() * 360
                    }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="absolute text-xl"
                    style={{ color: 'var(--color-natural-rose)' }}
                  >
                    ❤️
                  </motion.div>
                );
              })}
            </React.Fragment>
          ))}
        </AnimatePresence>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        
        {/* HERO SECTION */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center space-x-4 mb-2">
            <div className="h-[1px] w-12 bg-[var(--color-natural-border)]"></div>
            <Heart className="w-5 h-5 heart-pulse" style={{ color: 'var(--color-natural-rose)' }} fill="currentColor" />
            <div className="h-[1px] w-12 bg-[var(--color-natural-border)]"></div>
          </div>
          
          <div className="text-[11px] uppercase tracking-[3px] text-[var(--color-natural-rose)] font-semibold mb-6 mt-4">SINCE MARCH 2026</div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-[var(--color-natural-accent)] mb-6 drop-shadow-sm italic leading-[1.1]">
            Hiệu Vũ <span className="text-[var(--color-natural-rose)] mx-2 text-4xl md:text-6xl not-italic">&amp;</span> Nga Phan
          </h1>
          <p className="text-[12px] md:text-sm text-[var(--color-natural-muted)] font-semibold uppercase tracking-[1px] mb-6">
            Ngày gặp nhau: 07/03/2026
          </p>
          
          <div className="flex justify-center mt-2 mb-8">
            <div className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full border border-[var(--color-natural-border)] shadow-sm flex items-center space-x-3">
              <Clock className="w-4 h-4 text-[var(--color-natural-rose)]" />
              <span className="text-[14px] font-medium text-[var(--color-natural-accent)] uppercase tracking-wide">
                Đã bên nhau <strong className="text-[var(--color-natural-rose)] ml-1 mr-1">{Math.floor(Math.abs(new Date().getTime() - new Date('2026-03-07T00:00:00').getTime()) / (1000 * 60 * 60 * 24))}</strong> ngày
              </span>
            </div>
          </div>
        </motion.div>

        {/* TIMELINE */}
        <div className="mb-24">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl text-center text-[var(--color-natural-accent)] mb-16"
          >
            Kỷ niệm của chúng ta
          </motion.h2>

          <div className="relative">
            {/* Center Line for Desktop, Left Line for Mobile */}
            <div className="absolute left-[28px] md:left-1/2 top-4 bottom-4 w-[2px] bg-[var(--color-natural-border)] transform md:-translate-x-1/2 rounded-full hidden sm:block"></div>

            <div className="space-y-12 md:space-y-24">
              <AnimatePresence>
                {sortedMemories.map((mem, index) => {
                  const isEven = index % 2 === 0;
                  return (
                    <motion.div 
                      key={mem.id}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                    >
                      {/* Center Dot (hidden on tiny screens) */}
                      <div className="absolute left-[24px] md:left-1/2 w-3 h-3 rounded-full bg-[var(--color-natural-rose)] transform md:-translate-x-1/2 shadow-sm z-10 hidden sm:block"></div>

                      {/* Content Card container */}
                      <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-16 lg:pr-24' : 'md:pl-16 lg:pl-24'}`}>
                        <div className={`${isEven ? 'natural-card' : 'natural-card-alt'} p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300 relative group overflow-hidden`}>
                          
                          {/* Subtle glare effect */}
                          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                          <div className="flex justify-between items-start mb-4 relative">
                            <h3 className="font-serif text-2xl md:text-[20px] font-normal text-[var(--color-natural-accent)] leading-tight pr-8">
                              {mem.title}
                            </h3>
                            <button
                              onClick={() => setEditingMemory(mem)}
                              className="absolute top-0 right-0 p-1.5 text-[var(--color-natural-muted)] hover:text-[var(--color-natural-rose)] bg-black/5 hover:bg-[var(--color-natural-rose)]/10 rounded-full transition-colors z-20"
                              title="Chỉnh sửa kỷ niệm"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                          </div>
                          
                          <div className="mb-6 flex flex-wrap items-center gap-3">
                            <span className="text-[12px] font-semibold text-[var(--color-natural-rose)] uppercase tracking-[1px] bg-[var(--color-natural-rose)]/10 px-3 py-1.5 rounded-full inline-block">
                              {mem.date}
                            </span>
                            {mem.music && (
                              <MemoryAudio src={mem.music} />
                            )}
                          </div>

                          <p className="text-[#666] leading-[1.5] mb-6 text-[14px]">
                            {mem.desc}
                          </p>

                          {mem.image && (
                            <div className="mt-4">
                              <div className="overflow-hidden rounded-2xl border border-[var(--color-natural-border)] shadow-sm">
                                <img src={mem.image} alt={mem.title} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* CONFESSION */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="my-32 text-center"
        >
          <div className="natural-card inline-block px-8 py-10 md:px-16 md:py-14 text-center">
            <div className="oval-frame-decorative right-[-20px] top-[-30px]"></div>
            <div className="oval-frame-decorative left-[-30px] bottom-[-20px]"></div>
            <Heart className="w-12 h-12 text-[var(--color-natural-rose)] mx-auto mb-6 heart-pulse drop-shadow-md" fill="currentColor" />
            <h2 className="font-serif text-[24px] md:text-[28px] text-[var(--color-natural-ink)] font-normal leading-[1.4] mb-8 max-w-lg mx-auto">
              Mọi kỷ niệm đều bắt đầu từ một khoảnh khắc nhỏ bé. Nga đồng ý cùng anh viết tiếp chương mới nhé?
            </h2>
            <button className="bg-[var(--color-natural-rose)] text-white border-none py-3 px-8 rounded-full font-medium text-[14px] tracking-[1px] hover:shadow-lg transition-shadow">ĐỒNG Ý LÀM NGƯỜI YÊU ANH ❤️</button>
            <p className="text-[var(--color-natural-muted)] mt-6 text-sm italic">Từ Hiệu Vũ với tất cả sự chân thành.</p>
          </div>
        </motion.div>

        {/* ADD MEMORY FORM */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="natural-card p-8 md:p-10">
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-[var(--color-natural-bg)] p-3 rounded-2xl text-[var(--color-natural-rose)] border border-[var(--color-natural-border)]">
                <Plus className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-3xl text-[var(--color-natural-accent)]">Tạo thêm kỷ niệm</h3>
            </div>

            <form onSubmit={handleAddMemory} className="space-y-5 flex flex-col">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="natural-input rounded-2xl relative group flex items-center">
                  <Calendar className="w-5 h-5 text-[var(--color-natural-muted)] absolute left-4 group-focus-within:text-[var(--color-natural-rose)] transition-colors" />
                  <input 
                    type="date" 
                    required
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full bg-transparent pl-12 pr-4 py-4 rounded-2xl outline-none text-[var(--color-natural-ink)] font-medium"
                  />
                </div>

                <div className="natural-input rounded-2xl relative group flex items-center">
                  <Type className="w-5 h-5 text-[var(--color-natural-muted)] absolute left-4 group-focus-within:text-[var(--color-natural-rose)] transition-colors" />
                  <input 
                    type="text" 
                    required
                    placeholder="Tiêu đề"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full bg-transparent pl-12 pr-4 py-4 rounded-2xl outline-none text-[var(--color-natural-ink)] font-medium placeholder:text-[var(--color-natural-muted)]"
                  />
                </div>
              </div>

              <div className="natural-input rounded-2xl relative group flex items-start pt-4">
                <AlignLeft className="w-5 h-5 text-[var(--color-natural-muted)] absolute left-4 group-focus-within:text-[var(--color-natural-rose)] transition-colors" />
                <textarea 
                  placeholder="Mô tả khoảnh khắc này..."
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  className="w-full bg-transparent pl-12 pr-4 pb-4 rounded-2xl outline-none text-[var(--color-natural-ink)] min-h-[100px] resize-y placeholder:text-[var(--color-natural-muted)] font-medium"
                ></textarea>
              </div>

              <div className="natural-input rounded-2xl relative group flex items-center">
                <ImageIcon className="w-5 h-5 text-[var(--color-natural-muted)] absolute left-4 group-focus-within:text-[var(--color-natural-rose)] transition-colors" />
                <input 
                  type="text" 
                  placeholder="Link ảnh (Tùy chọn)"
                  value={image}
                  onChange={e => setImage(e.target.value)}
                  className="w-full bg-transparent pl-12 pr-4 py-4 rounded-2xl outline-none text-[var(--color-natural-ink)] font-medium placeholder:text-[var(--color-natural-muted)]"
                />
              </div>

              <div className="natural-input rounded-2xl relative group flex items-center">
                <Music className="w-5 h-5 text-[var(--color-natural-muted)] absolute left-4 group-focus-within:text-[var(--color-natural-rose)] transition-colors" />
                <input 
                  type="text" 
                  placeholder="Link nhạc mp3 (Tùy chọn)"
                  value={music}
                  onChange={e => setMusic(e.target.value)}
                  className="w-full bg-transparent pl-12 pr-4 py-4 rounded-2xl outline-none text-[var(--color-natural-ink)] font-medium placeholder:text-[var(--color-natural-muted)]"
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-[var(--color-natural-rose)] text-white py-4 rounded-2xl font-sans text-[14px] uppercase tracking-[1px] font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all mt-4"
              >
                Lưu giữ Kỷ niệm ❤️
              </button>

            </form>
          </div>
        </motion.div>

        {/* EDIT MEMORY MODAL */}
        <AnimatePresence>
          {editingMemory && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 px-6 overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative my-8"
              >
                <div className="p-6 md:p-8">
                  <button 
                    onClick={() => setEditingMemory(null)}
                    className="absolute top-5 right-5 p-2 bg-[#fdfaf5] text-[var(--color-natural-muted)] hover:text-rose-500 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="bg-[#fdfaf5] p-2 rounded-xl text-[var(--color-natural-rose)] border border-[var(--color-natural-border)]">
                      <Edit2 className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-2xl text-[var(--color-natural-accent)]">Sửa đổi kỷ niệm</h3>
                  </div>

                  <form onSubmit={handleEditMemory} className="space-y-4 flex flex-col">
                    <div className="grid grid-cols-1 gap-4">
                      <div className="natural-input rounded-xl relative group flex items-center">
                        <Calendar className="w-4 h-4 text-[var(--color-natural-muted)] absolute left-4" />
                        <input 
                          type="date" 
                          required
                          value={editingMemory.date}
                          onChange={e => setEditingMemory({...editingMemory, date: e.target.value})}
                          className="w-full bg-transparent pl-12 pr-4 py-3 rounded-xl outline-none text-[var(--color-natural-ink)] font-medium text-sm"
                        />
                      </div>

                      <div className="natural-input rounded-xl relative group flex items-center">
                        <Type className="w-4 h-4 text-[var(--color-natural-muted)] absolute left-4" />
                        <input 
                          type="text" 
                          required
                          placeholder="Tiêu đề"
                          value={editingMemory.title}
                          onChange={e => setEditingMemory({...editingMemory, title: e.target.value})}
                          className="w-full bg-transparent pl-12 pr-4 py-3 rounded-xl outline-none text-[var(--color-natural-ink)] font-medium text-sm"
                        />
                      </div>
                    </div>

                    <div className="natural-input rounded-xl relative group flex items-start pt-3">
                      <AlignLeft className="w-4 h-4 text-[var(--color-natural-muted)] absolute left-4" />
                      <textarea 
                        placeholder="Mô tả khoảnh khắc này..."
                        value={editingMemory.desc}
                        onChange={e => setEditingMemory({...editingMemory, desc: e.target.value})}
                        className="w-full bg-transparent pl-12 pr-4 pb-3 rounded-xl outline-none text-[var(--color-natural-ink)] min-h-[80px] resize-y text-sm font-medium"
                      ></textarea>
                    </div>

                    <div className="natural-input rounded-xl relative group flex items-center">
                      <ImageIcon className="w-4 h-4 text-[var(--color-natural-muted)] absolute left-4" />
                      <input 
                        type="text" 
                        placeholder="Link ảnh (Tùy chọn)"
                        value={editingMemory.image || ''}
                        onChange={e => setEditingMemory({...editingMemory, image: e.target.value})}
                        className="w-full bg-transparent pl-12 pr-4 py-3 rounded-xl outline-none text-[var(--color-natural-ink)] font-medium text-sm"
                      />
                    </div>

                    <div className="natural-input rounded-xl relative group flex items-center">
                      <Music className="w-4 h-4 text-[var(--color-natural-muted)] absolute left-4" />
                      <input 
                        type="text" 
                        placeholder="Link nhạc mp3 (Tùy chọn)"
                        value={editingMemory.music || ''}
                        onChange={e => setEditingMemory({...editingMemory, music: e.target.value})}
                        className="w-full bg-transparent pl-12 pr-4 py-3 rounded-xl outline-none text-[var(--color-natural-ink)] font-medium text-sm"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-[var(--color-natural-rose)] hover:bg-[#a66a6a] text-white py-3 rounded-xl font-sans text-sm uppercase tracking-wide font-medium shadow-md transition-all mt-4 flex items-center justify-center space-x-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Cập nhật</span>
                    </button>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PASSWORD VERIFICATION MODAL */}
        <AnimatePresence>
          {passwordPrompt.isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150] flex items-center justify-center p-4 px-6 overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                className="bg-[#fdfaf5] rounded-3xl w-full max-w-sm shadow-2xl relative"
              >
                <div className="p-6 md:p-8 text-center">
                  <button 
                    onClick={closePasswordPrompt}
                    className="absolute top-4 right-4 p-2 text-[var(--color-natural-muted)] hover:text-rose-500 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  
                  <div className="flex justify-center mb-4">
                    <div className="bg-white p-3 rounded-full text-[var(--color-natural-rose)] border border-[var(--color-natural-border)] shadow-sm">
                      <ShieldAlert className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <h3 className="font-serif text-2xl text-[var(--color-natural-accent)] mb-2">Xác nhận thao tác</h3>
                  <p className="text-sm text-[var(--color-natural-muted)] mb-6">
                    Vui lòng nhập mật khẩu để lưu thay đổi kỷ niệm
                  </p>

                  <form onSubmit={handlePasswordConfirm} className="space-y-4 flex flex-col items-center">
                    <div className="natural-input rounded-xl relative group flex items-center w-full bg-white">
                      <Lock className="w-4 h-4 text-[var(--color-natural-muted)] absolute left-4 group-focus-within:text-[var(--color-natural-rose)] transition-colors" />
                      <input 
                        type="password" 
                        required
                        autoFocus
                        placeholder="Nhập mật khẩu..."
                        value={passwordInput}
                        onChange={e => {
                          setPasswordInput(e.target.value);
                          if (passwordError) setPasswordError('');
                        }}
                        className="w-full bg-transparent pl-11 pr-4 py-3 rounded-xl outline-none text-[var(--color-natural-ink)] font-medium text-sm"
                      />
                    </div>

                    {passwordError && (
                      <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-red-500 text-xs font-medium bg-red-50 py-1.5 px-3 rounded-md w-full"
                      >
                        {passwordError}
                      </motion.p>
                    )}

                    <button 
                      type="submit" 
                      className="w-full bg-[var(--color-natural-rose)] hover:bg-[#a66a6a] text-white py-3 rounded-xl font-sans text-sm uppercase tracking-wide font-medium shadow-md transition-all mt-4 flex items-center justify-center space-x-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Xác nhận</span>
                    </button>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
