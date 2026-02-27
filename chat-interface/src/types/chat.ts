export interface Participant {
	id: string;
	name: string;
	role: number;
}

export interface Comment {
	id: number;
	type: "text" | "file" | "image" | "video" | "pdf";
	message: string;
	sender: string;
	url?: string;
	file_name?: string;
	file_size?: string;
}

export interface ChatRoom {
	name: string;
	id: number;
	image_url: string;
	participant: Participant[];
}

export interface ChatResult {
	room: ChatRoom;
	comments: Comment[];
}

export interface ChatResponse {
	results: ChatResult[];
}
