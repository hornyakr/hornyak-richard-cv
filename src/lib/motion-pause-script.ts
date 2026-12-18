/** Az animáció-szüneteltetés tárolási kulcsa (lásd motion-pause.ts). */
export const MOTION_STORAGE_KEY = "motion";

/** Az első festés előtt visszaállítja az elmentett választást (a téma-szkript része). */
export const motionPauseScript = `try{if(localStorage.getItem("${MOTION_STORAGE_KEY}")==="paused")document.documentElement.dataset.motion="paused"}catch{}`;
