/** Full screen + landscape lock. Android Chrome only allows the lock while full screen or installed. */
export async function enterLandscape(): Promise<string | null> {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
  } catch {
    // An installed app is already full screen; the lock below may still work.
  }
  try {
    const orientation = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
    if (!orientation.lock) throw new Error("unsupported");
    await orientation.lock("landscape"); // both landscape-left and landscape-right
    return null;
  } catch {
    return "This browser cannot lock rotation. Turn auto-rotate on and hold the phone sideways.";
  }
}
