import { useState, useRef } from "react";
import { Plus, Image, Video, FileText } from "lucide-react";

const AttachFileMenu = () => {
	const [isOpen, setIsOpen] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);

	const handleFileClick = (accept: string) => {
		if (fileInputRef.current) {
			fileInputRef.current.accept = accept;
			fileInputRef.current.click();
			setIsOpen(false);
		}
	};

	return (
		<div className="relative">
			{isOpen && (
				<div className="fixed inset-0 z-20" onClick={() => setIsOpen(false)} />
			)}

			<div
				className={`absolute bottom-16 left-0 flex flex-col gap-3 transition-all duration-300 z-30 ${
					isOpen
						? "scale-100 opacity-100"
						: "scale-0 opacity-0 pointer-events-none"
				}`}
			>
				<button
					onClick={() => handleFileClick("image/*")}
					className="flex items-center gap-3 bg-white p-3 rounded-full shadow-lg border border-slate-100 hover:bg-slate-50"
				>
					<div className="bg-orange-100 p-2 rounded-full text-orange-600">
						<Image size={20} />
					</div>
					<span className="text-xs font-bold text-slate-600 pr-2">Image</span>
				</button>
				<button
					onClick={() => handleFileClick("video/*")}
					className="flex items-center gap-3 bg-white p-3 rounded-full shadow-lg border border-slate-100 hover:bg-slate-50"
				>
					<div className="bg-purple-100 p-2 rounded-full text-purple-600">
						<Video size={20} />
					</div>
					<span className="text-xs font-bold text-slate-600 pr-2">Video</span>
				</button>
				<button
					onClick={() => handleFileClick("application/pdf")}
					className="flex items-center gap-3 bg-white p-3 rounded-full shadow-lg border border-slate-100 hover:bg-slate-50"
				>
					<div className="bg-blue-100 p-2 rounded-full text-blue-600">
						<FileText size={20} />
					</div>
					<span className="text-xs font-bold text-slate-600 pr-2">
						Document
					</span>
				</button>
			</div>

			<button
				onClick={() => setIsOpen(!isOpen)}
				className={`p-2 rounded-full transition-all duration-300 ${
					isOpen ? "bg-slate-400 rotate-45" : "bg-blue-600 hover:bg-blue-700"
				} text-white shadow-md`}
			>
				<Plus size={24} />
			</button>

			{/* Hidden Input */}
			<input
				type="file"
				ref={fileInputRef}
				className="hidden"
				onChange={(e) => console.log(e.target.files?.[0])}
			/>
		</div>
	);
};

export default AttachFileMenu;
