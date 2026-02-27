import { useState } from "react";
import { EllipsisVertical, Trash2, Info, BellOff } from "lucide-react";

const ChatOptions = () => {
	const [showMenu, setShowMenu] = useState(false);

	return (
		<div className="relative">
			<button
				onClick={() => setShowMenu(!showMenu)}
				className="p-2 hover:bg-slate-100 rounded-full transition-colors outline-none"
			>
				<EllipsisVertical size={20} className="text-slate-600" />
			</button>

			{/* Dropdown Menu */}
			{showMenu && (
				<>
					<div
						className="fixed inset-0 z-20"
						onClick={() => setShowMenu(false)}
					/>

					<div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-xl z-30 py-2 animate-in fade-in zoom-in duration-200">
						<button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
							<Info size={16} className="text-slate-400" />
							<span>Chat Info</span>
						</button>
						<button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
							<BellOff size={16} className="text-slate-400" />
							<span>Mute</span>
						</button>
						<div className="border-t border-slate-50 my-1" />
						<button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
							<Trash2 size={16} />
							<span>Delete Chat</span>
						</button>
					</div>
				</>
			)}
		</div>
	);
};

export default ChatOptions;
