import { User, Bell, Lock, Eye, LogOut, ChevronRight } from "lucide-react";

function SettingPage() {
	const menuItems = [
		{ icon: User, label: "Account", desc: "Privacy, security, change number" },
		{
			icon: Bell,
			label: "Notifications",
			desc: "Messages, group & call tones",
		},
		{ icon: Eye, label: "Appearance", desc: "Theme, wallpapers, chat history" },
		{
			icon: Lock,
			label: "Privacy",
			desc: "Block contacts, disappearing messages",
		},
	];

	return (
		<div className="flex flex-col bg-slate-50 min-h-full">
			<div className="bg-white p-6 flex items-center gap-4 border-b border-slate-100">
				<div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xl">
					JD
				</div>
				<div>
					<h2 className="font-bold text-lg text-slate-800">John Doe</h2>
					<p className="text-sm text-slate-500">Available</p>
				</div>
			</div>

			<div className="mt-4 bg-white border-y border-slate-100">
				{menuItems.map((item, index) => (
					<button
						key={index}
						className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0"
					>
						<div className="flex items-center gap-4">
							<div className="text-slate-400">
								<item.icon size={22} />
							</div>
							<div className="text-left">
								<p className="text-sm font-semibold text-slate-800">
									{item.label}
								</p>
								<p className="text-xs text-slate-500">{item.desc}</p>
							</div>
						</div>
						<ChevronRight size={18} className="text-slate-300" />
					</button>
				))}
			</div>

			<div className="mt-4 bg-white border-y border-slate-100">
				<button className="w-full flex items-center gap-4 p-4 text-red-500 hover:bg-red-50 transition-colors">
					<LogOut size={22} />
					<span className="text-sm font-semibold">Log Out</span>
				</button>
			</div>
		</div>
	);
}

export default SettingPage;
