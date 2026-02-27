import type { Comment } from "../types/chat";

interface ChatListProps {
	comment: Comment;
	isMe: boolean;
}

const ChatListItem = ({ comment, isMe }: ChatListProps) => {
	const renderContent = () => {
		switch (comment.type) {
			case "image":
				return (
					<div className="space-y-2">
						<img
							src={comment.url}
							alt="att"
							className="rounded-lg max-w-full "
						/>
						<p>{comment.message}</p>
					</div>
				);
			case "video":
				return (
					<video controls className="rounded-lg w-full ">
						<source src={comment.url} type="video/mp4" />
					</video>
				);
			case "pdf":
				return (
					<div className="space-y-2 w-full">
						<div className="rounded-lg overflow-hidden  ">
							<embed
								src={`${comment.url}#toolbar=0`}
								type="application/pdf"
								width="100%"
								height="200px"
							/>
						</div>
						<div className="flex items-center justify-between bg-slate-100 p-2 rounded-lg">
							<span className="text-[10px] font-bold text-red-600">PDF</span>
							<a
								href={comment.url}
								target="_blank"
								className="text-blue-600 text-[11px] font-bold"
							>
								OPEN
							</a>
						</div>
					</div>
				);
			default:
				return <p>{comment.message}</p>;
		}
	};

	return (
		<div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
			<div
				className={`max-w-[75%] p-3 rounded-2xl text-sm shadow-sm ${
					isMe
						? "bg-blue-600 text-white rounded-tr-none"
						: "bg-white text-slate-800 rounded-tl-none "
				}`}
			>
				{renderContent()}
				<span
					className={`text-[10px] block mt-1 ${isMe ? "text-blue-100" : "text-slate-400"}`}
				>
					12:00 PM
				</span>
			</div>
		</div>
	);
};

export default ChatListItem;
