import { Link, useParams } from "react-router";
import { getChatList } from "../services/chatService";
import { ArrowLeftIcon, Send } from "lucide-react";
import ChatListItem from "../components/ChatListItem";
import AttachFileMenu from "../components/AttachFIleMenu";
import ChatOptions from "../components/ChatOptions";
import ChatListPage from "./ChatListPage";

function RoomChatPage() {
	const { roomId } = useParams<{ roomId: string }>();

	// Ambil data spesifik berdasarkan ID dari URL
	const allChats = getChatList();
	const currentChat = allChats.find((c) => c.room.id === Number(roomId));

	if (!currentChat)
		return <div className="p-4 text-center">Chat tidak ditemukan</div>;

	return (
		<>
			<div className="flex">
				<div className="md:block hidden w-1/3">
					<ChatListPage />
				</div>
				<div className="flex flex-col min-h-screen bg-slate-50 pb-20 w-full md:w-2/3">
					{/* header chat */}
					<div className="sticky top-0 bg-white p-4 border-b border-slate-400 flex justify-between items-center gap-3">
						<div className="flex gap-2 items-center">
							<Link to="/" className="text-slate-600">
								<ArrowLeftIcon />
							</Link>
							<div className="flex gap-4 items-center">
								<img
									src={currentChat.room.image_url}
									className="w-10 h-10 rounded-full"
								/>
								<h2 className="font-bold">{currentChat.room.name}</h2>
							</div>
						</div>
						<button>
							<ChatOptions />
						</button>
					</div>

					{/* area pesan */}
					<div className="flex flex-col p-4 gap-4">
						{currentChat.comments.map((comment) => (
							<ChatListItem
								key={comment.id}
								comment={comment}
								isMe={comment.sender === "agent@mail.com"}
							/>
						))}
					</div>

					{/* area input */}
					<div className="fixed bottom-0 right-0 w-full md:w-2/3 p-4 bg-white border-t border-slate-400">
						<div className="flex gap-2 bg-slate-100 p-2 rounded-full px-4">
							<button className="text-blue-600">
								<AttachFileMenu />
							</button>
							<input
								type="text"
								placeholder="Type a message..."
								className="bg-transparent w-full outline-none text-sm"
							/>
							<button className="text-blue-600">
								<Send />
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
export default RoomChatPage;
