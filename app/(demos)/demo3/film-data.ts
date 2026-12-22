// Frames live in public/demos/lavender/film. Cues are the frames where the
// door, lounge, treatment room and mirror are in view. The browser keeps these
// files without checking for changes, so new renders need a new folder name.
export const film = {
  wide: { folder: "wide-478", count: 478, cues: [0, 159, 318, 477] },
  tall: { folder: "tall-319", count: 319, cues: [0, 106, 212, 318] },
};
