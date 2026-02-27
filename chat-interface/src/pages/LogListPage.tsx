import { PhoneOff, Video } from "lucide-react";

function LogListPage() {
	return (
		<div className="flex flex-col items-center justify-center h-[75vh] p-6 text-center">
			{/* Icon Container */}
			<div className="relative mb-6">
				<div className="bg-slate-100 p-8 rounded-full">
					<PhoneOff size={48} className="text-slate-300" />
				</div>
				{/* Aksesori ikon kecil untuk mempercantik visual */}
				<div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-sm border border-slate-50">
					<Video size={16} className="text-slate-400" />
				</div>
			</div>

			{/* English Text Content */}
			<h2 className="text-xl font-bold text-slate-800">No Call Logs</h2>
			<p className="text-sm text-slate-500 max-w-[260px] mt-2 leading-relaxed">
				Your recent voice and video calls will be listed here. Start a
				conversation to make a call.
			</p>

			{/* Optional Action Button */}
			<button className="mt-6 px-6 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full hover:bg-blue-700 transition-colors shadow-md shadow-blue-100">
				Start Calling
			</button>
		</div>
	);
}

export default LogListPage;
