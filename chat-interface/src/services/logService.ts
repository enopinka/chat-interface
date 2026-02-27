import rawData from "./payload.json";
import type { ChatResponse } from "../types/chat";

export const getChatList = () => {
	// Casting data dari JSON ke Interface TypeScript
	const data = rawData as ChatResponse;
	return data.results;
};
