import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const SCOPES = ['https://www.googleapis.com/auth/drive.file'] as const;

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of SCOPES) {
  provider.addScope(scope);
}

// Strict in-memory token cache (never stored in localStorage or sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export class DriveAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DriveAuthError';
  }
}

export interface DriveRoadmapFile {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

export const initDriveAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthFailure?.();
      }
    } else {
      cachedAccessToken = null;
      onAuthFailure?.();
    }
  });
};

export const signInWithGoogleDrive = async (): Promise<{
  user: User;
  accessToken: string;
}> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Could not obtain a Google Drive access token.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const signOutGoogleDrive = async (): Promise<void> => {
  await auth.signOut();
  cachedAccessToken = null;
};

export const getDriveAccessToken = (): string | null => cachedAccessToken;

function clearTokenIfUnauthorized(status: number): void {
  if (status === 401) {
    cachedAccessToken = null;
    throw new DriveAuthError('Your Google Drive session expired. Please sign in again.');
  }
}

export const listAppRoadmapFiles = async (
  accessToken: string
): Promise<DriveRoadmapFile[]> => {
  const params = new URLSearchParams({
    q: "name = 'roadmap.md' and trashed = false",
    fields: 'files(id,name,modifiedTime,webViewLink)',
    orderBy: 'modifiedTime desc',
    pageSize: '10',
  });

  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  clearTokenIfUnauthorized(res.status);
  if (!res.ok) {
    throw new Error(`Could not check Google Drive files (${res.status}).`);
  }

  const data = (await res.json()) as { files?: DriveRoadmapFile[] };
  return data.files ?? [];
};

export const createRoadmapInDrive = async (
  accessToken: string,
  markdownContent: string,
  fileName = 'roadmap.md'
): Promise<DriveRoadmapFile> => {
  const boundary = `diorama_roadmap_${Date.now()}`;
  const metadata = {
    name: fileName,
    mimeType: 'text/markdown',
    description: 'Phased game development roadmap for Autumn Haven Diorama Arcade',
  };

  const multipartBody = [
    `--${boundary}`,
    'Content-Type: application/json; charset=UTF-8',
    '',
    JSON.stringify(metadata),
    `--${boundary}`,
    'Content-Type: text/markdown; charset=UTF-8',
    '',
    markdownContent,
    `--${boundary}--`,
  ].join('\r\n');

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,modifiedTime,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body: multipartBody,
    }
  );

  clearTokenIfUnauthorized(res.status);
  if (!res.ok) {
    throw new Error(`Failed to save ${fileName} to Google Drive (${res.status}).`);
  }

  return (await res.json()) as DriveRoadmapFile;
};

export const updateRoadmapInDrive = async (
  accessToken: string,
  fileId: string,
  markdownContent: string
): Promise<DriveRoadmapFile> => {
  const res = await fetch(
    `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(fileId)}?uploadType=media&fields=id,name,modifiedTime,webViewLink`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'text/markdown; charset=UTF-8',
      },
      body: markdownContent,
    }
  );

  clearTokenIfUnauthorized(res.status);
  if (!res.ok) {
    throw new Error(`Failed to update roadmap.md in Google Drive (${res.status}).`);
  }

  return (await res.json()) as DriveRoadmapFile;
};
