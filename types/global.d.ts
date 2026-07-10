export {};

declare global {
  interface Window {
    openChatWidget?: () => void;
  }
}
