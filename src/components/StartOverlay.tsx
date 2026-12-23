interface StartOverlayProps {
  visible: boolean;
  needsRetry: boolean;
  onStart: () => void;
}

export function StartOverlay({
  visible,
  needsRetry,
  onStart,
}: StartOverlayProps) {
  if (!visible) return null;

  return (
    <div className="start-overlay">
      <button
        type="button"
        className="start-button"
        onClick={onStart}
        aria-label="Tap to start"
      >
        <span>TAP TO START</span>
      </button>
      {needsRetry && (
        <span className="start-retry">tap again to start</span>
      )}
    </div>
  );
}
