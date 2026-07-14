export type SceneKeyframe = {
  rotation: [number, number, number];
  position: [number, number];
  scale: number;
  color: string;
};

/**
 * One entry per section boundary. Index 0 is the Hero's resting state;
 * each subsequent entry is the state the mesh animates *into* as that
 * section pins and scrubs.
 */
// Text panels alternate left/right per section (see PinnedSection `align`
// prop in app/page.tsx); the mesh always targets the opposite side so it
// never sits behind the copy.
export const sceneKeyframes: SceneKeyframe[] = [
  { rotation: [0, 0, 0], position: [1.5, 0], scale: 1, color: "#ff5a3c" }, // Hero
  { rotation: [0.6, Math.PI, 0], position: [1.5, 0.2], scale: 1.35, color: "#5b8cff" }, // Design (text left)
  { rotation: [1.1, Math.PI * 2, 0.35], position: [-1.5, -0.2], scale: 0.85, color: "#38d996" }, // Performance (text right)
  { rotation: [-0.3, Math.PI * 3, -0.4], position: [1.5, 0.15], scale: 1.45, color: "#f5c451" }, // Craft (text left)
  { rotation: [0.25, Math.PI * 4, 0], position: [-1.3, 0], scale: 1.15, color: "#ff5a3c" }, // Ecosystem (text right)
];
