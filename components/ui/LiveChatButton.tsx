"use client";

type LiveChatButtonProps = {
  text: string;
  btnClass?: string;
};

export function LiveChatButton({ text, btnClass = "" }: LiveChatButtonProps) {
  const handleLiveChat = () => {
    if (typeof window !== "undefined" && window.openChatWidget) {
      window.openChatWidget();
    }
  };

  return (
    <button type="button" onClick={handleLiveChat} className={`btn ${btnClass}`}>
      {text}
    </button>
  );
}
