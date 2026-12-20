import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Edit3, Trash2, Eye, Check, X,
  Search, ArrowLeft, Image as ImageIcon, Heading, Type, Quote,
  List as ListIcon, Code, Globe, Save, MessageSquare, Info, LogOut, LogIn, Lock
} from 'lucide-react';
import {
  getAdminSession, loadAdminPosts, savePost, deletePost, formatDate, slugify, AUTHORS
} from '../utils/blogStorage';
import { WHATSAPP_BOT_SYSTEM_PROMPT } from '../utils/aiPrompt';

// BLOG EDITOR
// Live site: founders sign in with GitHub (only the usernames in ADMIN_GITHUB_USERS are allowed).
// Every save commits src/content/posts.json to the repository and Vercel republishes the site.
// The login is checked on the server (api/), so nothing here can be bypassed from the browser.

const LOGIN_ERRORS = {
  not_allowed: 'That GitHub account is not on the list of Nexivo admins.',
  login_failed: 'Sign-in did not complete. Please try again.',
};

// Preset stock images for easy one-click select
const PRESET_IMAGES = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80'
];

export default function Admin() {
  const [isSaving, setIsSaving] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);

  // Session & posts state
  const [session, setSession] = useState(null); // null = checking
  const [sha, setSha] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Editor mode: 'list' | 'editor'
  const [viewMode, setViewMode] = useState('list');
  const [notification, setNotification] = useState(null);

  // Form Editor State
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState('Website Development');
  const [author, setAuthor] = useState('Saurav Vaghela');
  const [authorRole, setAuthorRole] = useState(AUTHORS['Saurav Vaghela'].role);
  const [featuredImage, setFeaturedImage] = useState('');
  const [featuredImageAlt, setFeaturedImageAlt] = useState('');
  const [status, setStatus] = useState('published');
  const [featured, setFeatured] = useState(false);
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [focusKeyword, setFocusKeyword] = useState('');
  const [blocks, setBlocks] = useState([
    { id: 'b-1', type: 'text', text: '' }
  ]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const current = await getAdminSession();
        if (cancelled) return;
        setSession(current);
        if (current.login) {
          const data = await loadAdminPosts();
          if (cancelled) return;
          setPosts(data.posts);
          setSha(data.sha);
        }
      } catch (err) {
        if (!cancelled) setLoadError(err.message);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const showToast = (type, text) => {
    setNotification({ type, text });
    setTimeout(() => setNotification(null), 3500);
  };

  const handleCopyAiPrompt = () => {
    navigator.clipboard.writeText(WHATSAPP_BOT_SYSTEM_PROMPT);
    setPromptCopied(true);
    showToast('success', 'WhatsApp bot prompt copied to clipboard.');
    setTimeout(() => setPromptCopied(false), 2000);
  };

  const handleNewPost = () => {
    setEditingId(null);
    setTitle('');
    setSlug('');
    setExcerpt('');
    setCategory('Website Development');
    setAuthor('Saurav Vaghela');
    setAuthorRole(AUTHORS['Saurav Vaghela'].role);
    setFeaturedImage(PRESET_IMAGES[0]);
    setFeaturedImageAlt('');
    setStatus('draft');
    setFeatured(false);
    setMetaTitle('');
    setMetaDescription('');
    setFocusKeyword('');
    setBlocks([{ id: `b-${Date.now()}`, type: 'text', text: '' }]);
    setViewMode('editor');
  };

  const handleEditPost = (post) => {
    setEditingId(post.id);
    setTitle(post.title || '');
    setSlug(post.slug || '');
    setExcerpt(post.excerpt || '');
    setCategory(post.category || 'Website Development');
    setAuthor(post.author || 'Saurav Vaghela');
    setAuthorRole(post.authorRole || (AUTHORS[post.author] || AUTHORS['Saurav Vaghela']).role);
    setFeaturedImage(post.featuredImage || PRESET_IMAGES[0]);
    setFeaturedImageAlt(post.featuredImageAlt || '');
    setStatus(post.status || 'published');
    setFeatured(Boolean(post.featured));
    setMetaTitle(post.metaTitle || '');
    setMetaDescription(post.metaDescription || '');
    setFocusKeyword(post.focusKeyword || '');
    setBlocks(post.blocks && post.blocks.length > 0 ? post.blocks : [{ id: `b-${Date.now()}`, type: 'text', text: post.excerpt || '' }]);
    setViewMode('editor');
  };

  const handleDeletePost = async (id, postTitle) => {
    if (!window.confirm(`Delete "${postTitle}"? This removes it from the blog.`)) return;
    try {
      const result = await deletePost(id, posts, sha);
      setPosts(result.posts);
      setSha(result.sha);
      showToast('success', publishNote('Article deleted.'));
    } catch (err) {
      showToast('error', err.message);
    }
  };

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    if (!editingId) {
      setSlug(slugify(val));
    }
  };

  // Block management
  const addBlock = (type) => {
    const newId = `b-${Date.now()}`;
    let newBlock = { id: newId, type, text: '' };
    if (type === 'heading') newBlock.level = 2;
    if (type === 'list') newBlock.items = ['Item 1', 'Item 2'];
    if (type === 'image') { newBlock.src = PRESET_IMAGES[0]; newBlock.alt = ''; }

    setBlocks([...blocks, newBlock]);
  };

  const updateBlock = (index, updatedFields) => {
    const copy = [...blocks];
    copy[index] = { ...copy[index], ...updatedFields };
    setBlocks(copy);
  };

  const removeBlock = (index) => {
    if (blocks.length <= 1) {
      showToast('error', 'Blog post must have at least one content block.');
      return;
    }
    setBlocks(blocks.filter((_, i) => i !== index));
  };

  const moveBlock = (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= blocks.length) return;
    const copy = [...blocks];
    const temp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = temp;
    setBlocks(copy);
  };

  const handleSavePost = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('error', 'Please enter a post title.');
      return;
    }
    if (isSaving) return;
    setIsSaving(true);

    const authorInfo = AUTHORS[author] || AUTHORS['Saurav Vaghela'];
    const postData = {
      id: editingId || `post-${Date.now()}`,
      title,
      slug: slugify(slug || title),
      excerpt,
      category,
      author,
      authorRole,
      authorAvatar: authorInfo.avatar,
      featuredImage: featuredImage || PRESET_IMAGES[0],
      featuredImageAlt: featuredImageAlt.trim() || title,
      status,
      featured,
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || excerpt,
      focusKeyword,
      blocks
    };

    try {
      const result = await savePost(postData, posts, sha);
      setPosts(result.posts);
      setSha(result.sha);
      showToast('success', publishNote('Saved.'));
      setViewMode('list');
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const isLocal = session && session.login === 'local';
  const publishNote = (prefix) => (isLocal
    ? `${prefix} Commit and push src/content/posts.json to publish.`
    : `${prefix} The live site updates in about a minute.`);

  const filteredPosts = posts.filter((p) => {
    const matchesFilter = filterStatus === 'all' || p.status === filterStatus;
    const q = searchQuery.toLowerCase();
    const matchesSearch = p.title.toLowerCase().includes(q) || (p.category || '').toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  // ----- Sign-in screens -----
  if (!session || !session.login) {
    const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const loginError = params && LOGIN_ERRORS[params.get('error')];
    return (
      <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8rem 1rem 4rem' }}>
        <div className="glass-card" style={{ maxWidth: '440px', width: '100%', padding: '2.5rem', textAlign: 'center', border: '1px solid var(--line-strong)' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(29,158,117,0.15)', border: '1px solid rgba(29,158,117,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.2rem', color: 'var(--teal-light)' }}>
            <Lock size={26} />
          </div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--offwhite)', marginBottom: '0.5rem' }}>Nexivo Blog Admin</h1>
          {!session ? (
            <p style={{ color: 'rgba(244,242,235,0.6)' }} aria-live="polite">Checking your sign-in...</p>
          ) : session.notConfigured ? (
            <p style={{ color: '#ffd166', fontSize: '0.9rem', lineHeight: 1.6 }}>
              Admin sign-in is not set up yet. Add these environment variables in Vercel and redeploy:{' '}
              <code>{session.notConfigured.join(', ')}</code>
            </p>
          ) : (
            <>
              <p style={{ color: 'rgba(244,242,235,0.65)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Sign in with the GitHub account that has access to the Nexivo repository.
              </p>
              {loginError && (
                <p role="alert" style={{ color: '#ff6b6b', fontSize: '0.85rem', marginBottom: '1rem' }}>{loginError}</p>
              )}
              <a href="/api/auth/login" className="btn-primary" style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}>
                <LogIn size={18} /> Sign in with GitHub
              </a>
            </>
          )}
          {loadError && <p role="alert" style={{ color: '#ff6b6b', fontSize: '0.85rem', marginTop: '1rem' }}>{loadError}</p>}
        </div>
      </main>
    );
  }

  return (
    <main style={{ minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* TOAST NOTIFICATION */}
      {notification && (
        <div role="status" style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000, padding: '0.9rem 1.4rem', borderRadius: '12px', background: notification.type === 'success' ? '#121615' : '#2c1517', border: `1px solid ${notification.type === 'success' ? 'var(--teal-light)' : '#ff6b6b'}`, color: notification.type === 'success' ? 'var(--teal-light)' : '#ff6b6b', boxShadow: 'var(--shadow)', fontSize: '0.88rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', maxWidth: '420px' }}>
          {notification.type === 'success' ? <Check size={16} /> : <X size={16} />} {notification.text}
        </div>
      )}

      {/* ADMIN HEADER NAV */}
      <section className="admin-top-section">
        <div className="admin-header-container">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.4rem', marginTop: '0.4rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', padding: '0.2rem 0.65rem', borderRadius: '999px', background: 'rgba(93,202,165,0.15)', color: 'var(--teal-light)' }}>
                Local editor
              </span>
            </div>
            <h1 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.8rem)', fontWeight: '800', color: 'var(--offwhite)', margin: 0 }}>Blog Editor</h1>
          </div>

          <div className="admin-header-actions">
            <Link to="/blog" style={{ textDecoration: 'none' }} className="btn-outline">
              <Globe size={16} /> View Blog
            </Link>
            {!isLocal && (
              <a href="/api/auth/logout" className="btn-outline" style={{ textDecoration: 'none' }} title={`Signed in as ${session.login}`}>
                <LogOut size={16} /> Sign out ({session.login})
              </a>
            )}
            {viewMode === 'list' ? (
              <button onClick={handleNewPost} className="btn-primary">
                <Plus size={16} /> Create New Article
              </button>
            ) : (
              <button onClick={() => setViewMode('list')} className="btn-outline">
                <ArrowLeft size={16} /> Back to Dashboard
              </button>
            )}
          </div>
        </div>
      </section>

      {/* VIEW 1: DASHBOARD POSTS LIST */}
      {viewMode === 'list' && (
        <section style={{ paddingTop: '2.5rem' }}>
          {/* HOW PUBLISHING WORKS */}
          <div className="glass-card" style={{ padding: '1.4rem 1.6rem', marginBottom: '2rem', border: '1px solid var(--teal-light)', display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
            <Info size={20} color="#5DCAA5" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '0.88rem', color: 'rgba(244,242,235,0.8)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--offwhite)' }}>How publishing works:</strong>{' '}
              {isLocal
                ? <>you are running the site locally, so saving updates <code>src/content/posts.json</code> on this computer. Commit and push it to publish.</>
                : <>each save is committed to GitHub under your name and the live site rebuilds in about a minute, with the post pre-rendered, in the sitemap and with its own meta tags.</>}
              {' '}Drafts stay hidden from the public blog.
            </div>
          </div>

          {/* STATS OVERVIEW CARDS */}
          <div className="admin-stats-grid">
            <div className="glass-card" style={{ padding: '1.4rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'rgba(244,242,235,0.5)', textTransform: 'uppercase', fontWeight: '700' }}>Total Articles</div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--offwhite)', marginTop: '0.4rem' }}>{posts.length}</div>
            </div>
            <div className="glass-card" style={{ padding: '1.4rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--teal-light)', textTransform: 'uppercase', fontWeight: '700' }}>Published</div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--teal-light)', marginTop: '0.4rem' }}>{posts.filter(p => p.status === 'published').length}</div>
            </div>
            <div className="glass-card" style={{ padding: '1.4rem' }}>
              <div style={{ fontSize: '0.78rem', color: '#ffd166', textTransform: 'uppercase', fontWeight: '700' }}>Drafts</div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#ffd166', marginTop: '0.4rem' }}>{posts.filter(p => p.status === 'draft').length}</div>
            </div>
            <div className="glass-card" style={{ padding: '1.4rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--sky)', textTransform: 'uppercase', fontWeight: '700' }}>WhatsApp Bot Prompt</div>
              <button type="button" onClick={handleCopyAiPrompt} className="btn-outline" style={{ marginTop: '0.6rem', padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}>
                <MessageSquare size={14} /> {promptCopied ? 'Copied' : 'Copy prompt'}
              </button>
            </div>
          </div>

          {/* SEARCH & FILTERS BAR */}
          <div className="admin-search-filter-bar">
            <div className="admin-search-input-wrap" style={{ position: 'relative', width: '320px' }}>
              <Search size={16} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(244,242,235,0.4)' }} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 1rem 0.65rem 2.6rem', borderRadius: '999px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.86rem', outline: 'none' }}
              />
            </div>

            <div className="admin-filter-buttons">
              {['all', 'published', 'draft'].map((st) => {
                const isActive = filterStatus === st;
                let activeBorder = 'var(--teal-light)';
                let activeBg = 'rgba(29,158,117,0.2)';
                let activeColor = 'var(--teal-light)';

                if (st === 'published') {
                  activeBorder = '#25D366';
                  activeBg = 'rgba(37,211,102,0.2)';
                  activeColor = '#25D366';
                } else if (st === 'draft') {
                  activeBorder = '#ffd166';
                  activeBg = 'rgba(255,209,102,0.2)';
                  activeColor = '#ffd166';
                }

                return (
                  <button
                    key={st}
                    onClick={() => setFilterStatus(st)}
                    style={{
                      padding: '0.45rem 1rem',
                      borderRadius: '999px',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      border: `1px solid ${isActive ? activeBorder : 'var(--line)'}`,
                      background: isActive ? activeBg : 'rgba(244,242,235,0.03)',
                      color: isActive ? activeColor : 'rgba(244,242,235,0.6)',
                      textTransform: 'capitalize',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>

          {/* POSTS TABLE LIST */}
          <div className="glass-card admin-table-scroll" style={{ padding: '0', overflowX: 'auto', border: '1px solid var(--line)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ background: 'rgba(244,242,235,0.04)', borderBottom: '1px solid var(--line)' }}>
                  <th style={{ padding: '1rem 1.2rem', color: 'rgba(244,242,235,0.6)', fontWeight: '700' }}>Article Title</th>
                  <th style={{ padding: '1rem 1.2rem', color: 'rgba(244,242,235,0.6)', fontWeight: '700' }}>Category</th>
                  <th style={{ padding: '1rem 1.2rem', color: 'rgba(244,242,235,0.6)', fontWeight: '700' }}>Status</th>
                  <th style={{ padding: '1rem 1.2rem', color: 'rgba(244,242,235,0.6)', fontWeight: '700' }}>Date</th>
                  <th style={{ padding: '1rem 1.2rem', color: 'rgba(244,242,235,0.6)', fontWeight: '700', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: 'rgba(244,242,235,0.5)' }}>No articles found. Click "Create New Article" to start.</td>
                  </tr>
                ) : (
                  filteredPosts.map((p) => (
                    <tr key={p.id} style={{ borderBottom: '1px solid var(--line)' }}>
                      <td style={{ padding: '1rem 1.2rem', fontWeight: '600', color: 'var(--offwhite)' }}>
                        <div>{p.title}</div>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(244,242,235,0.4)', fontFamily: 'monospace' }}>/blog/{p.slug}</div>
                      </td>
                      <td style={{ padding: '1rem 1.2rem', color: 'rgba(244,242,235,0.7)' }}>
                        <span style={{ fontSize: '0.78rem', padding: '0.2rem 0.6rem', borderRadius: '999px', background: 'rgba(244,242,235,0.06)', border: '1px solid var(--line)' }}>{p.category}</span>
                      </td>
                      <td style={{ padding: '1rem 1.2rem' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: '700', padding: '0.2rem 0.65rem', borderRadius: '999px', background: p.status === 'published' ? 'rgba(37,211,102,0.15)' : 'rgba(255,209,102,0.15)', color: p.status === 'published' ? '#25D366' : '#ffd166', textTransform: 'capitalize' }}>
                          {p.status} {p.featured && '★'}
                        </span>
                      </td>
                      <td style={{ padding: '1rem 1.2rem', color: 'rgba(244,242,235,0.5)', fontSize: '0.8rem' }}>{formatDate(p.publishedAt)}</td>
                      <td style={{ padding: '1rem 1.2rem', textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                          <Link to={`/blog/${p.slug}`} target="_blank" style={{ padding: '0.4rem 0.6rem', borderRadius: '6px', background: 'var(--glass)', border: '1px solid var(--line)', color: 'rgba(244,242,235,0.7)', textDecoration: 'none' }}>
                            <Eye size={14} />
                          </Link>
                          <button onClick={() => handleEditPost(p)} style={{ padding: '0.4rem 0.6rem', borderRadius: '6px', background: 'rgba(93,202,165,0.15)', border: '1px solid rgba(93,202,165,0.3)', color: 'var(--teal-light)', cursor: 'pointer' }}>
                            <Edit3 size={14} />
                          </button>
                          <button onClick={() => handleDeletePost(p.id, p.title)} style={{ padding: '0.4rem 0.6rem', borderRadius: '6px', background: 'rgba(220,53,69,0.15)', border: '1px solid rgba(220,53,69,0.3)', color: '#ff6b6b', cursor: 'pointer' }}>
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* VIEW 2: POST BLOCK EDITOR */}
      {viewMode === 'editor' && (
        <section style={{ paddingTop: '2.5rem' }}>
          <form onSubmit={handleSavePost}>
            <div className="admin-editor-layout">

              {/* LEFT COLUMN: MAIN EDITOR BLOCKS */}
              <div>
                <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', border: '1px solid var(--line-strong)' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--offwhite)', marginBottom: '1.5rem' }}>Article Details</h3>

                  {/* TITLE */}
                  <div style={{ marginBottom: '1.4rem' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(244,242,235,0.8)', fontWeight: '600', marginBottom: '0.4rem' }}>Article Title *</label>
                    <input
                      type="text"
                      placeholder="e.g. Why Fast React Websites Outperform WordPress in 2026"
                      value={title}
                      onChange={handleTitleChange}
                      style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '10px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line-strong)', color: 'var(--offwhite)', fontSize: '1.1rem', fontWeight: '700', outline: 'none' }}
                    />
                  </div>

                  {/* SLUG */}
                  <div style={{ marginBottom: '1.4rem' }}>
                    <label style={{ display: 'block', fontSize: '0.82rem', color: 'rgba(244,242,235,0.7)', fontWeight: '600', marginBottom: '0.4rem' }}>URL Slug</label>
                    <input
                      type="text"
                      placeholder="why-fast-react-websites-outperform-wordpress"
                      value={slug}
                      onChange={(e) => setSlug(slugify(e.target.value))}
                      style={{ width: '100%', padding: '0.65rem 1rem', borderRadius: '8px', background: 'rgba(244,242,235,0.04)', border: '1px solid var(--line)', color: 'var(--teal-light)', fontSize: '0.88rem', fontFamily: 'monospace' }}
                    />
                  </div>

                  {/* EXCERPT */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(244,242,235,0.8)', fontWeight: '600', marginBottom: '0.4rem' }}>Summary / Excerpt *</label>
                    <textarea
                      rows="3"
                      placeholder="Short engaging description for search engines and card preview..."
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.9rem', outline: 'none', resize: 'vertical' }}
                    />
                  </div>
                </div>

                {/* CONTENT BLOCK BUILDER */}
                <div className="glass-card" style={{ padding: '2rem', border: '1px solid var(--line-strong)', marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--offwhite)' }}>Content Blocks</h3>
                    <span style={{ fontSize: '0.8rem', color: 'rgba(244,242,235,0.5)' }}>{blocks.length} block(s)</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'rgba(244,242,235,0.6)', margin: '-0.8rem 0 1.2rem', lineHeight: 1.6 }}>
                    Links: <code>[our SEO packages](/services/seo)</code> for a page on this site, or <code>[source name](https://...)</code> for another website (opens in a new tab). Bold: <code>**important words**</code>.
                  </p>

                  {/* BLOCKS LIST */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {blocks.map((block, idx) => (
                      <div key={block.id} style={{ padding: '1.2rem', borderRadius: '12px', background: 'rgba(244,242,235,0.03)', border: '1px solid var(--line)', position: 'relative' }}>

                        {/* BLOCK HEADER CONTROLS */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.8rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--line)' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--teal-light)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            {block.type === 'heading' && <Heading size={13} />}
                            {block.type === 'text' && <Type size={13} />}
                            {block.type === 'quote' && <Quote size={13} />}
                            {block.type === 'list' && <ListIcon size={13} />}
                            {block.type === 'image' && <ImageIcon size={13} />}
                            {block.type === 'code' && <Code size={13} />}
                            Block {idx + 1}: {block.type}
                          </span>

                          <div style={{ display: 'flex', gap: '0.3rem' }}>
                            <button type="button" onClick={() => moveBlock(idx, -1)} disabled={idx === 0} style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'var(--glass)', border: '1px solid var(--line)', color: 'var(--offwhite)', cursor: 'pointer', opacity: idx === 0 ? 0.4 : 1 }}>↑</button>
                            <button type="button" onClick={() => moveBlock(idx, 1)} disabled={idx === blocks.length - 1} style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'var(--glass)', border: '1px solid var(--line)', color: 'var(--offwhite)', cursor: 'pointer', opacity: idx === blocks.length - 1 ? 0.4 : 1 }}>↓</button>
                            <button type="button" onClick={() => removeBlock(idx)} style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(220,53,69,0.15)', border: '1px solid rgba(220,53,69,0.3)', color: '#ff6b6b', cursor: 'pointer' }}><Trash2 size={13} /></button>
                          </div>
                        </div>

                        {/* BLOCK INPUT TYPES */}
                        {block.type === 'heading' && (
                          <div>
                            <select
                              value={block.level || 2}
                              onChange={(e) => updateBlock(idx, { level: Number(e.target.value) })}
                              style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', background: 'rgba(244,242,235,0.06)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.8rem', marginBottom: '0.6rem' }}
                            >
                              <option value={2} style={{ background: '#1a1a18' }}>H2 Heading</option>
                              <option value={3} style={{ background: '#1a1a18' }}>H3 Sub-heading</option>
                            </select>
                            <input
                              type="text"
                              placeholder="Enter section heading..."
                              value={block.text}
                              onChange={(e) => updateBlock(idx, { text: e.target.value })}
                              style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '1rem', fontWeight: '700' }}
                            />
                          </div>
                        )}

                        {block.type === 'text' && (
                          <textarea
                            rows="4"
                            placeholder="Write paragraph text..."
                            value={block.text}
                            onChange={(e) => updateBlock(idx, { text: e.target.value })}
                            style={{ width: '100%', padding: '0.75rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.92rem', lineHeight: '1.6', outline: 'none' }}
                          />
                        )}

                        {block.type === 'quote' && (
                          <textarea
                            rows="3"
                            placeholder="Enter callout quote text..."
                            value={block.text}
                            onChange={(e) => updateBlock(idx, { text: e.target.value })}
                            style={{ width: '100%', padding: '0.75rem 0.9rem', borderRadius: '8px', background: 'rgba(29,158,117,0.08)', border: '1px solid var(--teal-light)', color: 'var(--offwhite)', fontSize: '0.95rem', fontStyle: 'italic' }}
                          />
                        )}

                        {block.type === 'list' && (
                          <div>
                            <p style={{ fontSize: '0.8rem', color: 'rgba(244,242,235,0.6)', marginBottom: '0.4rem' }}>Enter bullet points separated by new line:</p>
                            <textarea
                              rows="4"
                              placeholder="Point 1&#10;Point 2&#10;Point 3"
                              value={block.items ? block.items.join('\n') : ''}
                              onChange={(e) => updateBlock(idx, { items: e.target.value.split('\n').filter(Boolean) })}
                              style={{ width: '100%', padding: '0.75rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.9rem' }}
                            />
                          </div>
                        )}

                        {block.type === 'image' && (
                          <div>
                            <input
                              type="text"
                              placeholder="Image URL (e.g. https://images.unsplash.com/...)"
                              value={block.src || ''}
                              onChange={(e) => updateBlock(idx, { src: e.target.value })}
                              style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.85rem', marginBottom: '0.6rem' }}
                            />
                            <input
                              type="text"
                              placeholder="Image Caption / Alt text..."
                              value={block.alt || ''}
                              onChange={(e) => updateBlock(idx, { alt: e.target.value })}
                              style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'rgba(244,242,235,0.7)', fontSize: '0.82rem' }}
                            />
                          </div>
                        )}

                        {block.type === 'code' && (
                          <textarea
                            rows="4"
                            placeholder="Paste code snippet..."
                            value={block.text}
                            onChange={(e) => updateBlock(idx, { text: e.target.value })}
                            style={{ width: '100%', padding: '0.75rem 0.9rem', borderRadius: '8px', background: '#121615', border: '1px solid var(--line)', color: '#5DCAA5', fontSize: '0.85rem', fontFamily: 'monospace' }}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* ADD BLOCK BUTTONS */}
                  <div className="admin-block-btn-group" style={{ marginTop: '1.8rem' }}>
                    <button type="button" onClick={() => addBlock('heading')} className="btn-outline" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}><Heading size={14} /> + Heading</button>
                    <button type="button" onClick={() => addBlock('text')} className="btn-outline" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}><Type size={14} /> + Text Paragraph</button>
                    <button type="button" onClick={() => addBlock('quote')} className="btn-outline" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}><Quote size={14} /> + Quote</button>
                    <button type="button" onClick={() => addBlock('list')} className="btn-outline" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}><ListIcon size={14} /> + Bullet List</button>
                    <button type="button" onClick={() => addBlock('image')} className="btn-outline" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}><ImageIcon size={14} /> + Image</button>
                    <button type="button" onClick={() => addBlock('code')} className="btn-outline" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}><Code size={14} /> + Code</button>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: PUBLISHING & METADATA SIDEBAR */}
              <div>
                {/* ACTION BUTTONS */}
                <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.8rem', border: '1px solid var(--teal-light)' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--offwhite)', marginBottom: '1rem' }}>Publish Settings</h4>

                  <div style={{ marginBottom: '1.2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(244,242,235,0.7)', fontWeight: '600', marginBottom: '0.4rem' }}>Post Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.06)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.88rem' }}
                    >
                      <option value="published" style={{ background: '#1a1a18' }}>Published (goes live after you push)</option>
                      <option value="draft" style={{ background: '#1a1a18' }}>Draft (Hidden)</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <input
                      type="checkbox"
                      id="featuredCheck"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      style={{ width: '16px', height: '16px', accentColor: 'var(--teal-light)' }}
                    />
                    <label htmlFor="featuredCheck" style={{ fontSize: '0.85rem', color: 'var(--offwhite)', cursor: 'pointer' }}>Pin to Featured Hero Banner</label>
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    <Save size={16} /> {isSaving ? 'Saving...' : (isLocal ? 'Save to posts.json' : 'Save & publish')}
                  </button>
                </div>

                {/* CATEGORY & AUTHOR */}
                <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.8rem', border: '1px solid var(--line)' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--offwhite)', marginBottom: '1rem' }}>Categorization & Author</h4>

                  <div style={{ marginBottom: '1.2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(244,242,235,0.7)', fontWeight: '600', marginBottom: '0.4rem' }}>Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.06)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.88rem' }}
                    >
                      <option value="Website Development" style={{ background: '#1a1a18' }}>Website Development</option>
                      <option value="Digital Marketing" style={{ background: '#1a1a18' }}>Digital Marketing</option>
                      <option value="SEO" style={{ background: '#1a1a18' }}>SEO</option>
                      <option value="Google & Meta Ads" style={{ background: '#1a1a18' }}>Google & Meta Ads</option>
                      <option value="Growth Strategy" style={{ background: '#1a1a18' }}>Growth Strategy</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: '1.2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(244,242,235,0.7)', fontWeight: '600', marginBottom: '0.4rem' }}>Author Name</label>
                    <select
                      value={author}
                      onChange={(e) => {
                        const nameVal = e.target.value;
                        setAuthor(nameVal);
                        if (nameVal === 'Jay Parmar') {
                          setAuthorRole('Founder & Creative Director');
                        } else {
                          setAuthorRole('Co-Founder & Technical Lead');
                        }
                      }}
                      style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.06)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.88rem' }}
                    >
                      <option value="Saurav Vaghela" style={{ background: '#1a1a18' }}>Saurav Vaghela</option>
                      <option value="Jay Parmar" style={{ background: '#1a1a18' }}>Jay Parmar</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(244,242,235,0.7)', fontWeight: '600', marginBottom: '0.4rem' }}>Author Title / Role</label>
                    <select
                      value={authorRole}
                      onChange={(e) => setAuthorRole(e.target.value)}
                      style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.06)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.88rem' }}
                    >
                      <option value="Co-Founder & Technical Lead" style={{ background: '#1a1a18' }}>Co-Founder & Technical Lead</option>
                      <option value="Founder & Creative Director" style={{ background: '#1a1a18' }}>Founder & Creative Director</option>
                      <option value="Growth & SEO Strategist" style={{ background: '#1a1a18' }}>Growth & SEO Strategist</option>
                    </select>
                  </div>
                </div>

                {/* FEATURED IMAGE */}
                <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.8rem', border: '1px solid var(--line)' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--offwhite)', marginBottom: '1rem' }}>Featured Cover Image</h4>
                  <input
                    type="text"
                    placeholder="Image URL..."
                    value={featuredImage}
                    onChange={(e) => setFeaturedImage(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.82rem', marginBottom: '0.8rem' }}
                  />
                  <label htmlFor="featuredImageAltInput" style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(244,242,235,0.7)', fontWeight: '600', margin: '0.6rem 0 0.3rem' }}>Image alt text (describe the image for Google and screen readers)</label>
                  <input
                    id="featuredImageAltInput"
                    type="text"
                    placeholder="e.g. Laptop showing a website speed report"
                    value={featuredImageAlt}
                    onChange={(e) => setFeaturedImageAlt(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.9rem', borderRadius: '8px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.84rem', marginBottom: '0.8rem' }}
                  />

                  {featuredImage && (
                    <div style={{ height: '130px', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--line)' }}>
                      <img src={featuredImage} alt="Cover preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                </div>

                {/* SEO OPTIMIZATION FIELDS */}
                <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid var(--line)' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--offwhite)', marginBottom: '1rem' }}>SEO Settings</h4>

                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(244,242,235,0.7)', fontWeight: '600', marginBottom: '0.3rem' }}>Meta Title</label>
                    <input
                      type="text"
                      placeholder="SEO Page Title"
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value)}
                      style={{ width: '100%', padding: '0.55rem 0.8rem', borderRadius: '6px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.82rem' }}
                    />
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="metaDescriptionInput" style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(244,242,235,0.7)', fontWeight: '600', marginBottom: '0.3rem' }}>Meta Description ({metaDescription.length}/160)</label>
                    <textarea
                      id="metaDescriptionInput"
                      rows="3"
                      placeholder="Shown in Google results. Leave blank to use the excerpt."
                      value={metaDescription}
                      onChange={(e) => setMetaDescription(e.target.value)}
                      style={{ width: '100%', padding: '0.55rem 0.8rem', borderRadius: '6px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.84rem', resize: 'vertical' }}
                    />
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(244,242,235,0.7)', fontWeight: '600', marginBottom: '0.3rem' }}>Focus Keyword</label>
                    <input
                      type="text"
                      placeholder="e.g. react website speed"
                      value={focusKeyword}
                      onChange={(e) => setFocusKeyword(e.target.value)}
                      style={{ width: '100%', padding: '0.55rem 0.8rem', borderRadius: '6px', background: 'rgba(244,242,235,0.05)', border: '1px solid var(--line)', color: 'var(--offwhite)', fontSize: '0.82rem' }}
                    />
                  </div>
                </div>

              </div>
            </div>
          </form>
        </section>
      )}
    </main>
  );
}
