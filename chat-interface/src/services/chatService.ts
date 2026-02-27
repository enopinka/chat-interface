import rawData from "./payload.json";
import type { ChatResponse } from "../types/chat";

export const getChatList = () => {
	const data = rawData as ChatResponse;
	return data.results;
};
