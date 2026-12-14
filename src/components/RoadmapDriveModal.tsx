import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { User } from 'firebase/auth';
import {
  CheckCircle2,
  CloudUpload,
  Download,
  ExternalLink,
  FileText,
  LogOut,
  RefreshCw,
  X,
} from 'lucide-react';
import roadmapMarkdown from '../../roadmap.md?raw';
import {
  createRoadmapInDrive,
  DriveAuthError,
  DriveRoadmapFile,
  initDriveAuth,
  listAppRoadmapFiles,
  signInWithGoogleDrive,
  signOutGoogleDrive,
  updateRoadmapInDrive,
} from '../services/googleDrive';

interface RoadmapDriveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PendingOverwrite {
  file: DriveRoadmapFile;
}

function formatModifiedDate(iso?: string): string {
  if (!iso) return 'Just now';
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export const RoadmapDriveModal: React.FC<RoadmapDriveModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [driveFiles, setDriveFiles] = useState<DriveRoadmapFile[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [lastSavedFile, setLastSavedFile] = useState<DriveRoadmapFile | null>(null);
  const [pendingOverwrite, setPendingOverwrite] = useState<PendingOverwrite | null>(null);

  const fetchSavedRoadmaps = useCallback(async (accessToken: string) => {
    setIsLoadingFiles(true);
    setErrorNotice(null);
    try {
      const files = await listAppRoadmapFiles(accessToken);
      setDriveFiles(files);
    } catch (err) {
      if (err instanceof DriveAuthError) {
        setToken(null);
        setNeedsAuth(true);
        setErrorNotice(err.message);
      } else {
        setErrorNotice(
          err instanceof Error ? err.message : 'Unable to read Google Drive files.'
        );
      }
    } finally {
      setIsLoadingFiles(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = initDriveAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
        setDriveFiles([]);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (isOpen && token && !needsAuth) {
      void fetchSavedRoadmaps(token);
    }
  }, [fetchSavedRoadmaps, isOpen, needsAuth, token]);

  const handleSignIn = async () => {
    setIsLoggingIn(true);
    setErrorNotice(null);
    setStatusMessage(null);
    try {
      const result = await signInWithGoogleDrive();
      setUser(result.user);
      setToken(result.accessToken);
      setNeedsAuth(false);
      await fetchSavedRoadmaps(result.accessToken);
    } catch (err) {
      console.error('Google Drive sign-in failed:', err);
      setErrorNotice(
        'Sign-in was cancelled or blocked. Please allow pop-ups and try again.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOutGoogleDrive();
    setUser(null);
    setToken(null);
    setNeedsAuth(true);
    setDriveFiles([]);
    setLastSavedFile(null);
    setStatusMessage(null);
    setErrorNotice(null);
  };

  const handleCreateNewRoadmap = async () => {
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    setIsSaving(true);
    setErrorNotice(null);
    setStatusMessage(null);
    try {
      const created = await createRoadmapInDrive(token, roadmapMarkdown, 'roadmap.md');
      setLastSavedFile(created);
      setStatusMessage('Saved roadmap.md to your Google Drive.');
      await fetchSavedRoadmaps(token);
    } catch (err) {
      if (err instanceof DriveAuthError) {
        setToken(null);
        setNeedsAuth(true);
        setErrorNotice(err.message);
      } else {
        setErrorNotice(
          err instanceof Error ? err.message : 'Could not save roadmap.md to Google Drive.'
        );
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmOverwrite = async () => {
    if (!pendingOverwrite || !token) return;
    const targetFile = pendingOverwrite.file;
    setPendingOverwrite(null);
    setIsSaving(true);
    setErrorNotice(null);
    setStatusMessage(null);
    try {
      const updated = await updateRoadmapInDrive(token, targetFile.id, roadmapMarkdown);
      setLastSavedFile(updated);
      setStatusMessage(`Updated "${updated.name}" in your Google Drive.`);
      await fetchSavedRoadmaps(token);
    } catch (err) {
      if (err instanceof DriveAuthError) {
        setToken(null);
        setNeedsAuth(true);
        setErrorNotice(err.message);
      } else {
        setErrorNotice(
          err instanceof Error ? err.message : 'Could not update roadmap.md in Google Drive.'
        );
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownloadLocal = () => {
    const blob = new Blob([roadmapMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'roadmap.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const latestExistingFile = driveFiles[0] ?? null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1D14]/48 px-3 py-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="roadmap-drive-title"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90dvh] w-full max-w-[540px] flex-col overflow-hidden rounded-[22px] border-2 border-[#2B1D14] bg-[#FDF6EC] shadow-[0_18px_44px_rgba(43,29,20,0.34),0_4px_0_#2B1D14]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2B1D14]/15 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border-[1.5px] border-[#2B1D14] bg-[#E8A838] text-[#2B1D14]">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="roadmap-drive-title"
                    className="font-storybook text-[20px] font-bold leading-tight text-[#2B1D14]"
                  >
                    Game Roadmap &amp; Drive
                  </h2>
                  <p className="text-[12px] font-semibold text-[#2B1D14]/70">
                    8 staged build phases across all 15 dioramas
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close roadmap dialog"
                className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] text-[#2B1D14] hover:bg-[#EFE5D6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-5">
              {/* Google Drive Section */}
              <div className="rounded-[16px] border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] p-4 shadow-[0_2px_0_rgba(43,29,20,0.12)]">
                {isCheckingAuth ? (
                  <div className="flex items-center justify-center gap-2.5 py-5 text-[13px] font-semibold text-[#2B1D14]/75">
                    <RefreshCw className="h-4 w-4 animate-spin text-[#D96B27]" />
                    <span>Checking Google Drive connection…</span>
                  </div>
                ) : needsAuth ? (
                  <div className="space-y-3 text-center">
                    <p className="text-[14px] font-extrabold text-[#2B1D14]">
                      Save <code className="rounded bg-[#EFE5D6] px-1.5 py-0.5 text-[12.5px]">roadmap.md</code> to Google Drive
                    </p>
                    <p className="mx-auto max-w-[380px] text-[12.5px] font-medium leading-relaxed text-[#2B1D14]/75">
                      Sign in with Google to save this phased roadmap file directly to your
                      Google Drive and view or update roadmap files created by this app.
                    </p>

                    {errorNotice && (
                      <div
                        role="alert"
                        className="rounded-[10px] border border-[#B84A27]/40 bg-[#B84A27]/10 px-3 py-2 text-[12px] font-semibold text-[#8A2F14]"
                      >
                        {errorNotice}
                      </div>
                    )}

                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        disabled={isLoggingIn}
                        onClick={handleSignIn}
                        className="inline-flex h-11 items-center gap-3 rounded-full border border-[#747775] bg-white px-5 text-[14px] font-semibold text-[#1F1F1F] shadow-sm transition-colors hover:bg-[#F7F8F8] active:bg-[#EFEFEF] disabled:opacity-60"
                      >
                        <svg
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 48 48"
                          className="h-[18px] w-[18px] shrink-0"
                          aria-hidden="true"
                        >
                          <path
                            fill="#EA4335"
                            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                          />
                          <path
                            fill="#4285F4"
                            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                          />
                          <path
                            fill="#34A853"
                            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                          />
                          <path fill="none" d="M0 0h48v48H0z" />
                        </svg>
                        <span>{isLoggingIn ? 'Signing in…' : 'Sign in with Google'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Signed-in account bar */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#2B1D14]/12 pb-2.5">
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-extrabold text-[#2B1D14]">
                          {user?.displayName || 'Google Drive Connected'}
                        </p>
                        {user?.email && (
                          <p className="truncate text-[11.5px] font-medium text-[#2B1D14]/65">
                            {user.email}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] border border-[#2B1D14]/30 bg-[#FDF6EC] px-2.5 py-1.5 text-[11.5px] font-bold text-[#2B1D14] hover:bg-[#EFE5D6]"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        Sign out
                      </button>
                    </div>

                    {errorNotice && (
                      <div
                        role="alert"
                        className="flex items-center justify-between gap-2 rounded-[10px] border border-[#B84A27]/40 bg-[#B84A27]/10 px-3 py-2 text-[12px] font-semibold text-[#8A2F14]"
                      >
                        <span>{errorNotice}</span>
                        {token && (
                          <button
                            type="button"
                            onClick={() => void fetchSavedRoadmaps(token)}
                            className="shrink-0 underline"
                          >
                            Retry
                          </button>
                        )}
                      </div>
                    )}

                    {statusMessage && (
                      <div
                        role="status"
                        className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#3E7B8C]/40 bg-[#3E7B8C]/12 px-3 py-2 text-[12.5px] font-bold text-[#20515F]"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          {statusMessage}
                        </span>
                        {lastSavedFile?.webViewLink && (
                          <a
                            href={lastSavedFile.webViewLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 underline hover:opacity-80"
                          >
                            Open in Drive
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    )}

                    {/* Primary Save Actions */}
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={handleCreateNewRoadmap}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-[12px] border-[1.5px] border-[#2B1D14] bg-[#D96B27] px-4 py-2.5 text-[13.5px] font-extrabold text-[#FDF6EC] shadow-[0_2px_0_#2B1D14] transition-colors hover:bg-[#C65B1C] active:translate-y-[1px] disabled:opacity-60"
                      >
                        <CloudUpload className="h-4 w-4" />
                        {isSaving
                          ? 'Saving to Drive…'
                          : latestExistingFile
                          ? 'Save New Copy (roadmap.md)'
                          : 'Save roadmap.md to Google Drive'}
                      </button>

                      {latestExistingFile && (
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => setPendingOverwrite({ file: latestExistingFile })}
                          className="inline-flex items-center justify-center gap-1.5 rounded-[12px] border-[1.5px] border-[#2B1D14] bg-[#E8A838] px-3.5 py-2.5 text-[13px] font-extrabold text-[#2B1D14] shadow-[0_2px_0_#2B1D14] hover:bg-[#DBA032] active:translate-y-[1px] disabled:opacity-60"
                        >
                          Update Existing
                        </button>
                      )}
                    </div>

                    {/* Saved files list (created by this app) */}
                    <div className="pt-1">
                      <p className="mb-1.5 text-[11.5px] font-bold uppercase tracking-wide text-[#2B1D14]/60">
                        Saved in Google Drive
                      </p>
                      {isLoadingFiles ? (
                        <div className="space-y-1.5">
                          <div className="h-9 animate-pulse rounded-[10px] bg-[#EFE5D6]" />
                        </div>
                      ) : driveFiles.length === 0 ? (
                        <p className="rounded-[10px] border border-dashed border-[#2B1D14]/20 bg-[#FDF6EC] px-3 py-2.5 text-[12px] font-medium text-[#2B1D14]/65">
                          No <code className="font-bold">roadmap.md</code> saved to your Google Drive yet.
                          Click the button above to create it.
                        </p>
                      ) : (
                        <ul className="space-y-1.5">
                          {driveFiles.map((file) => (
                            <li
                              key={file.id}
                              className="flex items-center justify-between gap-2 rounded-[10px] border border-[#2B1D14]/20 bg-[#FDF6EC] px-3 py-2 text-[12.5px]"
                            >
                              <div className="min-w-0">
                                <p className="truncate font-bold text-[#2B1D14]">{file.name}</p>
                                <p className="text-[11px] font-medium text-[#2B1D14]/60">
                                  Updated {formatModifiedDate(file.modifiedTime)}
                                </p>
                              </div>
                              <div className="flex shrink-0 items-center gap-2">
                                <button
                                  type="button"
                                  disabled={isSaving}
                                  onClick={() => setPendingOverwrite({ file })}
                                  className="rounded-[8px] border border-[#2B1D14]/30 bg-[#FFFBF5] px-2 py-1 text-[11px] font-bold text-[#2B1D14] hover:bg-[#EFE5D6]"
                                >
                                  Update
                                </button>
                                {file.webViewLink && (
                                  <a
                                    href={file.webViewLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 rounded-[8px] border border-[#2B1D14]/30 bg-[#E8A838]/40 px-2 py-1 text-[11px] font-bold text-[#2B1D14] hover:bg-[#E8A838]"
                                  >
                                    Open
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Phased Roadmap Document Preview */}
              <div className="rounded-[16px] border-[1.5px] border-[#2B1D14]/25 bg-[#FFFBF5] p-4">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="text-[12.5px] font-extrabold text-[#2B1D14]">
                    roadmap.md Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleDownloadLocal}
                    className="inline-flex items-center gap-1.5 rounded-[9px] border border-[#2B1D14]/30 bg-[#FDF6EC] px-2.5 py-1 text-[11.5px] font-bold text-[#2B1D14] hover:bg-[#EFE5D6]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download .md
                  </button>
                </div>
                <pre className="max-h-[260px] overflow-auto whitespace-pre-wrap rounded-[11px] border border-[#2B1D14]/15 bg-[#FDF6EC] p-3 font-mono text-[11.5px] leading-relaxed text-[#2B1D14]/90 select-text">
                  {roadmapMarkdown}
                </pre>
              </div>
            </div>
          </motion.div>

          {/* Explicit Confirmation Dialog before overwriting an existing Drive file */}
          <AnimatePresence>
            {pendingOverwrite && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPendingOverwrite(null)}
                className="fixed inset-0 z-60 flex items-center justify-center bg-[#2B1D14]/55 px-4"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="overwrite-confirm-title"
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-[360px] rounded-[18px] border-2 border-[#2B1D14] bg-[#FDF6EC] p-5 shadow-[0_14px_34px_rgba(43,29,20,0.35),0_3px_0_#2B1D14]"
                >
                  <h3
                    id="overwrite-confirm-title"
                    className="font-storybook text-[19px] font-bold text-[#2B1D14]"
                  >
                    Overwrite existing file?
                  </h3>
                  <p className="mt-2 text-[13px] font-medium leading-relaxed text-[#2B1D14]/80">
                    Replace the contents of{' '}
                    <strong className="text-[#2B1D14]">{pendingOverwrite.file.name}</strong> in
                    your Google Drive with the latest phased roadmap?
                  </p>
                  <div className="mt-4 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPendingOverwrite(null)}
                      className="flex-1 rounded-[11px] border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] px-3 py-2 text-[13px] font-bold text-[#2B1D14] hover:bg-[#EFE5D6]"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmOverwrite}
                      className="flex-1 rounded-[11px] border-[1.5px] border-[#2B1D14] bg-[#D96B27] px-3 py-2 text-[13px] font-extrabold text-[#FDF6EC] shadow-[0_2px_0_#2B1D14] hover:bg-[#C65B1C]"
                    >
                      Confirm Update
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
