import React, { useState, useEffect, useRef } from 'react';
import { User } from 'firebase/auth';
import { googleSignIn, initAuth, logout } from '../services/firebaseAuth';
import {
  fetchDriveFiles,
  uploadFileToDrive,
  createDriveFolder,
  deleteDriveFile,
  saveTextFileToDrive,
  getDriveStorageQuota,
  DriveFile,
  DriveStorageQuota,
} from '../services/googleDrive';
import { Language } from '../types';
import { translations } from '../data/translations';
import {
  Folder,
  FileText,
  FileCode,
  Image as ImageIcon,
  FileSpreadsheet,
  Presentation,
  File as FileIcon,
  Upload,
  Plus,
  Trash2,
  ExternalLink,
  Search,
  RefreshCw,
  LogOut,
  HardDrive,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  FolderPlus,
  FilePlus,
  ChevronRight,
  ArrowUpRight,
  X,
} from 'lucide-react';

interface GoogleDriveManagerProps {
  language: Language;
}

interface BreadcrumbItem {
  id: string;
  name: string;
}

export const GoogleDriveManager: React.FC<GoogleDriveManagerProps> = ({ language }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [quota, setQuota] = useState<DriveStorageQuota>({});

  // Navigation history inside Drive
  const [currentFolderId, setCurrentFolderId] = useState<string | undefined>(undefined);
  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([
    { id: 'root', name: language === 'ar' ? 'الرئيسية' : language === 'fr' ? 'Racine' : 'My Drive' },
  ]);

  // Modals state
  const [newFolderModalOpen, setNewFolderModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);

  const [newDocModalOpen, setNewDocModalOpen] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [docContent, setDocContent] = useState('');
  const [isCreatingDoc, setIsCreatingDoc] = useState(false);

  // File Delete Confirmation State (Mandatory)
  const [fileToDelete, setFileToDelete] = useState<DriveFile | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // File Upload State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const t = translations[language];

  useEffect(() => {
    const unsubscribe = initAuth(
      (authenticatedUser, token) => {
        setUser(authenticatedUser);
        setAccessToken(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (accessToken) {
      loadFiles();
      loadQuota();
    }
  }, [accessToken, currentFolderId]);

  const loadFiles = async () => {
    if (!accessToken) return;
    setLoadingFiles(true);
    setErrorMsg(null);
    try {
      const driveFiles = await fetchDriveFiles(accessToken, currentFolderId, searchQuery);
      setFiles(driveFiles);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error loading Google Drive files');
    } finally {
      setLoadingFiles(false);
    }
  };

  const loadQuota = async () => {
    if (!accessToken) return;
    try {
      const q = await getDriveStorageQuota(accessToken);
      setQuota(q);
    } catch (e) {
      console.warn('Quota check failed', e);
    }
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMsg(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setAccessToken(result.accessToken);
        setSuccessMsg(
          language === 'ar'
            ? 'تم الاتصال بـ Google Drive بنجاح!'
            : language === 'fr'
            ? 'Connecté à Google Drive avec succès !'
            : 'Successfully connected to Google Drive!'
        );
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setAccessToken(null);
    setFiles([]);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0 || !accessToken) return;

    setIsUploading(true);
    setErrorMsg(null);
    try {
      for (let i = 0; i < selectedFiles.length; i++) {
        await uploadFileToDrive(accessToken, selectedFiles[i], currentFolderId);
      }
      setSuccessMsg(
        language === 'ar'
          ? 'تم رفع الملفات إلى Google Drive بنجاح!'
          : language === 'fr'
          ? 'Fichiers téléversés sur Google Drive !'
          : 'Files successfully uploaded to Google Drive!'
      );
      await loadFiles();
    } catch (err: any) {
      setErrorMsg(err.message || 'Upload failed');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim() || !accessToken) return;

    setIsCreatingFolder(true);
    setErrorMsg(null);
    try {
      await createDriveFolder(accessToken, newFolderName.trim(), currentFolderId);
      setNewFolderName('');
      setNewFolderModalOpen(false);
      setSuccessMsg(
        language === 'ar'
          ? 'تم إنشاء المجلد بنجاح!'
          : language === 'fr'
          ? 'Dossier créé avec succès !'
          : 'Folder created successfully!'
      );
      await loadFiles();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to create folder');
    } finally {
      setIsCreatingFolder(false);
    }
  };

  const handleCreateDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim() || !accessToken) return;

    setIsCreatingDoc(true);
    setErrorMsg(null);
    try {
      const fileName = docTitle.toLowerCase().endsWith('.txt') || docTitle.toLowerCase().endsWith('.md')
        ? docTitle
        : `${docTitle}.txt`;
      await saveTextFileToDrive(accessToken, fileName, docContent, 'text/plain', currentFolderId);
      setDocTitle('');
      setDocContent('');
      setNewDocModalOpen(false);
      setSuccessMsg(
        language === 'ar'
          ? 'تم حفظ المستند في Google Drive بنجاح!'
          : language === 'fr'
          ? 'Document enregistré sur Google Drive !'
          : 'Document saved to Google Drive!'
      );
      await loadFiles();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to create document');
    } finally {
      setIsCreatingDoc(false);
    }
  };

  // Quick action: Save startup pitch / Lean Canvas template
  const handleQuickSaveTemplate = async () => {
    if (!accessToken) return;
    setLoadingFiles(true);
    try {
      const content = `# IKI STARTUP - Lean Canvas & Plan
مشروع: ${user?.displayName || 'Startup Project'}
التاريخ: ${new Date().toLocaleDateString()}

1. المشكلة (Problem):
- احتياج واضح لدى الفئة المستهدفة في السوق.

2. الحل (Solution):
- منصة رقمية أو خدمة مبتكرة تلبي الاحتياج وسريعة التنفيذ.

3. الميزة التنافسية (Unique Value Proposition):
- مواكبة احترافية وتكلفة مناسبة مع سرعة الإطلاق.

4. قنوات التوزيع (Channels):
- تسويق بالمحتوى، إعلانات موجهة، وشراكات استراتيجية.

تم الإنشاء والتزامن تلقائياً عبر IKI STARTUP Platform.
`;
      await saveTextFileToDrive(
        accessToken,
        `IKI_Startup_Lean_Canvas_${Date.now()}.txt`,
        content,
        'text/plain',
        currentFolderId
      );
      setSuccessMsg(
        language === 'ar'
          ? 'تم إنشاء وحفظ نموذج Lean Canvas مباشرة في حسابك على Drive!'
          : language === 'fr'
          ? 'Modèle Lean Canvas enregistré directement sur votre Drive !'
          : 'Lean Canvas template saved directly to your Drive!'
      );
      await loadFiles();
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoadingFiles(false);
    }
  };

  // Confirm and Execute File Deletion
  const confirmDeleteFile = async () => {
    if (!fileToDelete || !accessToken) return;

    setIsDeleting(true);
    setErrorMsg(null);
    try {
      await deleteDriveFile(accessToken, fileToDelete.id);
      setSuccessMsg(
        language === 'ar'
          ? `تم حذف "${fileToDelete.name}" من Google Drive بنجاح.`
          : language === 'fr'
          ? `"${fileToDelete.name}" supprimé de Google Drive.`
          : `"${fileToDelete.name}" deleted from Google Drive.`
      );
      setFileToDelete(null);
      await loadFiles();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete file');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFolderClick = (folder: DriveFile) => {
    setCurrentFolderId(folder.id);
    setBreadcrumbs((prev) => [...prev, { id: folder.id, name: folder.name }]);
  };

  const handleBreadcrumbClick = (index: number) => {
    const target = breadcrumbs[index];
    setBreadcrumbs(breadcrumbs.slice(0, index + 1));
    setCurrentFolderId(target.id === 'root' ? undefined : target.id);
  };

  const formatBytes = (bytesStr?: string) => {
    if (!bytesStr) return '-';
    const bytes = parseInt(bytesStr, 10);
    if (isNaN(bytes) || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType === 'application/vnd.google-apps.folder') {
      return <Folder className="w-5 h-5 text-amber-400 shrink-0" />;
    }
    if (mimeType.includes('image/')) {
      return <ImageIcon className="w-5 h-5 text-purple-400 shrink-0" />;
    }
    if (mimeType.includes('pdf')) {
      return <FileText className="w-5 h-5 text-rose-400 shrink-0" />;
    }
    if (mimeType.includes('spreadsheet') || mimeType.includes('csv') || mimeType.includes('excel')) {
      return <FileSpreadsheet className="w-5 h-5 text-emerald-400 shrink-0" />;
    }
    if (mimeType.includes('presentation') || mimeType.includes('powerpoint')) {
      return <Presentation className="w-5 h-5 text-orange-400 shrink-0" />;
    }
    if (mimeType.includes('json') || mimeType.includes('javascript') || mimeType.includes('html')) {
      return <FileCode className="w-5 h-5 text-sky-400 shrink-0" />;
    }
    return <FileIcon className="w-5 h-5 text-slate-400 shrink-0" />;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900">
        <div className="absolute -left-10 -bottom-10 w-60 h-60 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-full w-fit">
              <HardDrive className="w-3.5 h-3.5" />
              <span>
                {language === 'ar'
                  ? 'تكامل Google Drive المباشر'
                  : language === 'fr'
                  ? 'Intégration Directe Google Drive'
                  : 'Direct Google Drive Integration'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-['Cairo']">
              {language === 'ar'
                ? 'إدارة وحفظ مستندات مشروعك على Google Drive'
                : language === 'fr'
                ? 'Gérez vos documents sur Google Drive'
                : 'Manage & Save Startup Documents on Google Drive'}
            </h1>

            <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
              {language === 'ar'
                ? 'ربط مباشر وآمن لحسابك لتخزين نماذج العمل، ملفات التأسيس، الهوية التجارية والتصاميم بسهولة وسرعة.'
                : language === 'fr'
                ? 'Stockez et synchronisez directement vos fichiers de startup sur votre espace Google Drive.'
                : 'Connect your Google Drive account safely to store Lean Canvas, pitch decks, and legal files.'}
            </p>
          </div>

          {/* User Status / Login Button */}
          {user ? (
            <div className="flex items-center gap-4 bg-slate-900/90 border border-slate-800 p-3 rounded-2xl">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || 'User'} className="w-10 h-10 rounded-full border border-sky-400/50" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400 font-bold">
                  {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                </div>
              )}
              <div className="text-right text-xs">
                <span className="block font-bold text-white">{user.displayName || 'رائد الأعمال'}</span>
                <span className="text-slate-400 dir-ltr block text-[11px] truncate max-w-[160px]">{user.email}</span>
              </div>

              <button
                onClick={handleLogout}
                title={language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 hover:text-rose-400 text-slate-400 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="shrink-0">
              {/* Official Standard Sign in with Google Button */}
              <button
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="gsi-material-button cursor-pointer transition-transform hover:scale-[1.02]"
              >
                <div className="gsi-material-button-state"></div>
                <div className="gsi-material-button-content-wrapper">
                  <div className="gsi-material-button-icon">
                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                      <path fill="none" d="M0 0h48v48H0z"></path>
                    </svg>
                  </div>
                  <span className="gsi-material-button-contents font-bold">
                    {isLoggingIn
                      ? language === 'ar'
                        ? 'جاري الربط...'
                        : 'Connecting...'
                      : language === 'ar'
                      ? 'ربط حساب Google Drive'
                      : 'Sign in with Google Drive'}
                  </span>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Notifications */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg(null)} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Workspace / Actions Area */}
      {user && accessToken ? (
        <div className="space-y-6">
          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-900/60 backdrop-blur-md p-4 rounded-2xl border border-slate-800">
            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                multiple
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer shadow-lg shadow-sky-600/20"
              >
                <Upload className="w-4 h-4" />
                <span>
                  {isUploading
                    ? language === 'ar'
                      ? 'جاري الرفع...'
                      : 'Uploading...'
                    : language === 'ar'
                    ? 'رفع ملف من جهازك'
                    : 'Upload File'}
                </span>
              </button>

              <button
                onClick={() => setNewFolderModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer border border-slate-700"
              >
                <FolderPlus className="w-4 h-4 text-amber-400" />
                <span>{language === 'ar' ? 'مجلد جديد' : 'New Folder'}</span>
              </button>

              <button
                onClick={() => setNewDocModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer border border-slate-700"
              >
                <FilePlus className="w-4 h-4 text-emerald-400" />
                <span>{language === 'ar' ? 'مستند جديد' : 'New Doc'}</span>
              </button>

              <button
                onClick={handleQuickSaveTemplate}
                className="px-4 py-2.5 rounded-xl bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 font-bold text-xs flex items-center gap-2 transition cursor-pointer border border-orange-500/30"
              >
                <Sparkles className="w-4 h-4" />
                <span>{language === 'ar' ? 'حفظ Lean Canvas' : 'Save Lean Canvas'}</span>
              </button>
            </div>

            {/* Refresh and Search */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute right-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && loadFiles()}
                  placeholder={
                    language === 'ar'
                      ? 'بحث في Google Drive...'
                      : 'Search files...'
                  }
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pr-9 pl-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-sky-500"
                />
              </div>

              <button
                onClick={loadFiles}
                disabled={loadingFiles}
                title="Refresh"
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${loadingFiles ? 'animate-spin text-sky-400' : ''}`} />
              </button>
            </div>
          </div>

          {/* Breadcrumbs Navigation */}
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950/40 p-3 rounded-xl border border-slate-800/80 overflow-x-auto">
            <HardDrive className="w-4 h-4 text-sky-400 shrink-0" />
            {breadcrumbs.map((item, index) => (
              <React.Fragment key={item.id}>
                {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />}
                <button
                  onClick={() => handleBreadcrumbClick(index)}
                  className={`hover:text-white transition font-medium cursor-pointer ${
                    index === breadcrumbs.length - 1 ? 'text-white font-bold' : ''
                  }`}
                >
                  {item.name}
                </button>
              </React.Fragment>
            ))}
          </div>

          {/* File Grid/List */}
          {loadingFiles ? (
            <div className="p-12 text-center text-slate-400 text-sm flex flex-col items-center gap-3">
              <RefreshCw className="w-8 h-8 text-sky-400 animate-spin" />
              <span>
                {language === 'ar' ? 'جاري جلب ملفاتك من Google Drive...' : 'Loading files from Google Drive...'}
              </span>
            </div>
          ) : files.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-600 mx-auto">
                <Folder className="w-8 h-8 text-amber-500/50" />
              </div>
              <h3 className="text-lg font-bold text-white">
                {language === 'ar' ? 'لا توجد ملفات في هذا المجلد' : 'No files found in this folder'}
              </h3>
              <p className="text-slate-400 text-xs max-w-sm mx-auto">
                {language === 'ar'
                  ? 'يمكنك رفع أول ملف لمشروعك الناشئ أو إنشاء مجلد جديد باستخدام الأزرار أعلاه.'
                  : 'Upload your startup documents or create a new folder to get started.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {files.map((file) => {
                const isFolder = file.mimeType === 'application/vnd.google-apps.folder';
                return (
                  <div
                    key={file.id}
                    className="glass-card rounded-2xl p-4 border border-slate-800 hover:border-slate-700 transition group flex flex-col justify-between gap-3 bg-slate-900/40 relative"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 shrink-0">
                          {getFileIcon(file.mimeType)}
                        </div>
                        <div className="overflow-hidden text-right">
                          <h4
                            onClick={() => isFolder && handleFolderClick(file)}
                            className={`text-sm font-bold truncate text-white ${
                              isFolder ? 'cursor-pointer hover:text-amber-400 transition' : ''
                            }`}
                            title={file.name}
                          >
                            {file.name}
                          </h4>
                          <span className="text-[10px] text-slate-500 block dir-ltr text-right">
                            {file.modifiedTime
                              ? new Date(file.modifiedTime).toLocaleDateString()
                              : ''}{' '}
                            {!isFolder && file.size ? `• ${formatBytes(file.size)}` : ''}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      {isFolder ? (
                        <button
                          onClick={() => handleFolderClick(file)}
                          className="text-amber-400 hover:underline text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <span>{language === 'ar' ? 'فتح المجلد' : 'Open Folder'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      ) : file.webViewLink ? (
                        <a
                          href={file.webViewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sky-400 hover:underline text-[11px] font-bold flex items-center gap-1"
                        >
                          <span>{language === 'ar' ? 'عرض على Drive' : 'View on Drive'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span />
                      )}

                      {/* Delete File Button (triggers mandatory user confirmation) */}
                      <button
                        onClick={() => setFileToDelete(file)}
                        title={language === 'ar' ? 'حذف الملف' : 'Delete File'}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Not logged in info cards */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">
              {language === 'ar' ? 'ربط آمن ومعتمد 100%' : '100% Safe OAuth Connection'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'ar'
                ? 'يستخدم التطبيق بروتوكولات Google OAuth الرسمية. تظل ملفاتك محمية وخاصة بك بالكامل.'
                : 'Your files remain private and encrypted under official Google OAuth protocols.'}
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">
              {language === 'ar' ? 'تخزين نماذج التأسيس' : 'Store Startup Artifacts'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'ar'
                ? 'احفظ نماذج Lean Canvas، دراسات الجدول المالي، وعقود التأسيس مباشرة في حسابك بضغطة زر.'
                : 'Save Lean Canvas templates, financial projections, and legal forms to your Drive.'}
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <HardDrive className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">
              {language === 'ar' ? 'وصول سريع من أي جهاز' : 'Access From Anywhere'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'ar'
                ? 'ملفاتك تكون متزامنة فورياً مع تطبيق Google Drive على هاتفك أو حاسوبك الشخصي.'
                : 'Instantly sync documents to your Google Drive app on mobile or desktop.'}
            </p>
          </div>
        </div>
      )}

      {/* Mandatory User Confirmation Modal for File Deletion */}
      {fileToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="glass-card rounded-3xl p-6 max-w-md w-full border border-rose-500/30 space-y-4 bg-slate-900 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-400">
              <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-['Cairo']">
                  {language === 'ar' ? 'تأكيد حذف الملف' : 'Confirm File Deletion'}
                </h3>
                <span className="text-xs text-slate-400">
                  {language === 'ar' ? 'إجراء غير قابل للتراجع' : 'Action cannot be undone'}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {language === 'ar' ? (
                <>
                  هل أنت تأكيد على حذف الملف <span className="text-white font-bold font-mono">"{fileToDelete.name}"</span> من حسابك على Google Drive؟
                </>
              ) : (
                <>
                  Are you sure you want to delete file <span className="text-white font-bold font-mono">"{fileToDelete.name}"</span> from your Google Drive?
                </>
              )}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={confirmDeleteFile}
                disabled={isDeleting}
                className="flex-1 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/20 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>
                  {isDeleting
                    ? language === 'ar'
                      ? 'جاري الحذف...'
                      : 'Deleting...'
                    : language === 'ar'
                    ? 'نعم، احذف الملف'
                    : 'Yes, Delete File'}
                </span>
              </button>

              <button
                onClick={() => setFileToDelete(null)}
                disabled={isDeleting}
                className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition cursor-pointer"
              >
                {language === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Folder Modal */}
      {newFolderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="glass-card rounded-3xl p-6 max-w-sm w-full border border-slate-800 space-y-4 bg-slate-900 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white font-['Cairo'] flex items-center gap-2">
                <FolderPlus className="w-4 h-4 text-amber-400" />
                <span>{language === 'ar' ? 'إنشاء مجلد جديد' : 'Create New Folder'}</span>
              </h3>
              <button onClick={() => setNewFolderModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateFolder} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {language === 'ar' ? 'اسم المجلد' : 'Folder Name'}
                </label>
                <input
                  type="text"
                  required
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="e.g. Startup Pitch Decks 2026"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={isCreatingFolder}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition cursor-pointer"
              >
                {isCreatingFolder
                  ? language === 'ar'
                    ? 'جاري الإنشاء...'
                    : 'Creating...'
                  : language === 'ar'
                  ? 'إنشاء المجلد'
                  : 'Create Folder'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* New Text Document Modal */}
      {newDocModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="glass-card rounded-3xl p-6 max-w-lg w-full border border-slate-800 space-y-4 bg-slate-900 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white font-['Cairo'] flex items-center gap-2">
                <FilePlus className="w-4 h-4 text-emerald-400" />
                <span>{language === 'ar' ? 'إنشاء مستند نصي جديد' : 'Create Text Document'}</span>
              </h3>
              <button onClick={() => setNewDocModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateDoc} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {language === 'ar' ? 'عنوان المستند' : 'Document Title'}
                </label>
                <input
                  type="text"
                  required
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="e.g. Meeting Notes or Strategy.txt"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {language === 'ar' ? 'محتوى المستند' : 'Document Content'}
                </label>
                <textarea
                  rows={5}
                  value={docContent}
                  onChange={(e) => setDocContent(e.target.value)}
                  placeholder={
                    language === 'ar'
                      ? 'أكتب ملاحظات أو خطة عمل مشروعك هنا...'
                      : 'Write notes or strategy details...'
                  }
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                disabled={isCreatingDoc}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition cursor-pointer"
              >
                {isCreatingDoc
                  ? language === 'ar'
                    ? 'جاري الحفظ على Drive...'
                    : 'Saving to Drive...'
                  : language === 'ar'
                  ? 'حفظ المستند على Google Drive'
                  : 'Save Document to Google Drive'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
