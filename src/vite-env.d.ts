/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly GEMINI_API_KEY: string;
  readonly VITE_GUEST_ADMIN_CODE?: string; // 🔑 code conseiller pour études périmées
  // ajoute ici tes autres variables si besoin
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
