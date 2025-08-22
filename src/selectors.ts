import type { State } from "./Store";

export const selectHappyCount = (state: State) => state.happyCount;
export const selectSadCount = (state: State) => state.sadCount;
