import { useEffect, useState } from "react";
import { getChatList } from "../services/chatService";
import type { ChatResult } from "../types/chat";
import { Link } from "react-router";

function ChatListPage() {
	const [rooms, setRooms] = useState<ChatResult[]>([]);

	useEffect(() => {
		const data = getChatList();

		// eslint-disable-next-line react-hooks/set-state-in-effect
		setRooms(data);
	}, []);

	return (
		<div className="flex flex-col gap-2">
			{rooms.map((item) => (
				<Link to={`/chat/${item.room.id}`}>
					<div
						key={item.room.id}
						className="py-2 bg-white border-b border-slate-400 flex items-center gap-4"
					>
						<img
							src={item.room.image_url}
							alt="room"
							className="w-12 h-12 rounded-full border"
						/>
						<div className="flex-1">
							<h3 className="font-bold text-slate-800">{item.room.name}</h3>
							<p className="text-sm text-slate-500 truncate">
								{item.comments[item.comments.length - 1]?.message}
							</p>
						</div>
					</div>
				</Link>
			))}
			<p className="text-md text-slate-500 text-center p-4">
				Click + Button to Create New Chat
			</p>
		</div>
	);
}

export default ChatListPage;
