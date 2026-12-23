export const IMG: Record<string, HTMLImageElement> = {};
const NAMES = ['mint', 'mintSwirl', 'lime', 'limeWink', 'green', 'avatars'];

export const loadAssets = (): Promise<void> =>
  Promise.all(
    NAMES.map(
      (n) =>
        new Promise<void>((r) => {
          const i = (IMG[n] = new Image());
          i.onload = i.onerror = () => r();
          i.src = `${import.meta.env.BASE_URL}${n}.webp`;
        }),
    ),
  ).then(() => undefined);
