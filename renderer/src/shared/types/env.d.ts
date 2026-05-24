/// <reference types="vite/client" />

declare module "*.vue" {
  import type { DefineComponent } from "vue";

  const component: DefineComponent<Record<string, never>, Record<string, never>, unknown>;
  export default component;
}

declare global {
  interface ModelAsset {
    id: string;
    name: string;
    path: string;
    url: string;
    ext: string;
  }

  interface ReferenceImageAsset {
    id: string;
    name: string;
    path: string;
    url: string;
    ext: string;
  }

  interface StudioPromptPackage {
    title: string;
    characterSummary: string;
    visualKeywords: string[];
    modelingPromptZh: string;
    modelingPromptEn: string;
    negativePrompt: string;
    materialNotes: string[];
    actionNotes: string[];
    checklist: string[];
  }

  interface SpeechMessagePayload {
    text: string;
    type: "pet" | "user";
    transient?: boolean;
    duration?: number;
  }

  interface PetSettings {
    petName: string;
    petPersonality: string;
    aiProvider: "qwen" | "gpt" | "deepseek";
    apiKey: string;
    model: string;
    alwaysOnTop: boolean;
    idleAnimations: boolean;
    windowOpacity: number;
    currentModel?: ModelAsset | null;
    clickActions?: string[];
    speechBubbleDuration?: number;
    startMinimized?: boolean;
    autoStart?: boolean;
    soundEnabled?: boolean;
  }

  interface StudioState {
    models: ModelAsset[];
    selectedModelId: string | null;
    referenceImage: ReferenceImageAsset | null;
    promptDraft: string;
    conceptDraft: string;
    promptPackage: StudioPromptPackage;
    actionProfile: {
      clickActions: string[];
      speechBubbleDuration: number;
      idleAnimations: boolean;
    };
  }

  interface ChooseModelResult {
    canceled: boolean;
    file?: ModelAsset;
  }

  interface ChooseReferenceImageResult {
    canceled: boolean;
    file?: ReferenceImageAsset;
  }

  interface ElectronApi {
    minimize: () => void;
    maximize: () => void;
    close: () => void;
    toggleAlwaysOnTop: () => void;
    openSettingsWindow: () => void;
    openStudioWindow: (sectionId?: string) => void;
    previewPetAction: (actionId: string) => void;
    setMousePassThrough: (enabled: boolean) => void;
    setSpeechMousePassThrough: (enabled: boolean) => void;
    moveWindowBy: (deltaX: number, deltaY: number) => void;
    pushSpeechMessage: (message: SpeechMessagePayload) => void;
    showSpeechComposer: (focusInput?: boolean) => void;
    hideSpeechComposer: () => void;
    getSettings: () => Promise<Partial<PetSettings> | undefined>;
    setSettings: (settings: Partial<PetSettings>) => Promise<boolean>;
    getStudioState: () => Promise<StudioState | undefined>;
    setStudioState: (studioState: StudioState) => Promise<StudioState>;
    chooseModelFile: () => Promise<ChooseModelResult | undefined>;
    chooseReferenceImage: () => Promise<ChooseReferenceImageResult | undefined>;
    storageGet: (key: string) => Promise<unknown>;
    storageSet: (key: string, value: unknown) => Promise<boolean>;
    getAppInfo: () => Promise<{ version: string; platform: string; arch: string }>;
    showWindow: () => void;
    onInitSettings: (callback: (settings: Partial<PetSettings>) => void) => void;
    onPetAction: (callback: (action: string) => void) => void;
    onSpeechMessage: (callback: (message: SpeechMessagePayload) => void) => void;
    onSpeechShowComposer: (callback: (focusInput: boolean) => void) => void;
    onSpeechHideComposer: (callback: () => void) => void;
    onShowChat: (callback: () => void) => void;
    onOpenSettingsFromTray: (callback: () => void) => void;
    onOpenStudioFromTray: (callback: () => void) => void;
    onSettingsUpdated: (callback: (settings: Partial<PetSettings>) => void) => void;
    onStudioStateUpdated: (callback: (studioState: StudioState) => void) => void;
    onStudioFocusSection: (callback: (sectionId: string) => void) => void;
  }

  interface Window {
    electronAPI?: ElectronApi;
  }
}

export {};
