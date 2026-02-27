import {
	MessageCircle,
	MessageSquarePlus,
	Phone,
	Search,
	Settings,
	User,
	type LucideIcon,
} from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router";

type TabId = "chat" | "log" | "contact" | "setting";

interface TabItem {
	id: TabId;
	label: string;
	Icon: LucideIcon;
}

function AppLayout() {
	const location = useLocation();
	const navigate = useNavigate();

	const isSettingPage = location.pathname === "/setting";
	const isChatRoom = location.pathname.startsWith("/chat/");

	// Sinkronisasi active tab
	const activeTab =
		location.pathname === "/"
			? "chat"
			: location.pathname.substring(1).split("/")[0];

	const tabs: TabItem[] = [
		{ id: "chat", label: "Chat", Icon: MessageCircle },
		{ id: "log", label: "Log", Icon: Phone },
		{ id: "contact", label: "Contact", Icon: User },
		{ id: "setting", label: "Setting", Icon: Settings },
	];

	return (
		<div className="flex flex-col md:flex-row min-h-screen bg-white">
			<nav
				className={`
            ${isChatRoom ? "hidden" : "flex"} 
            md:flex fixed bottom-0 left-0 right-0 bg-white border-t 
            md:relative md:flex-col md:w-20 md:h-full md:border-t-0 md:border-r 
            border-slate-100 p-4 justify-around md:justify-start md:gap-8 items-center z-20
        `}
			>
				<div className="hidden md:flex mb-4 p-2 bg-blue-600 rounded-xl text-white">
					<MessageSquarePlus size={24} />
				</div>

				{tabs.map(({ id, label, Icon }) => {
					const isActive = activeTab === id;
					return (
						<button
							key={id}
							onClick={() => navigate(id === "chat" ? "/" : `/${id}`)}
							className={`flex flex-col items-center gap-1 transition-all ${
								isActive
									? "text-blue-600"
									: "text-slate-400 hover:text-slate-600"
							}`}
						>
							<Icon size={26} strokeWidth={isActive ? 2.5 : 2} />
							<span className="text-[10px] font-bold md:hidden">{label}</span>
						</button>
					);
				})}
			</nav>

			{/* 2. AREA KONTEN UTAMA */}
			<div className="flex-1 flex flex-col min-w-0 bg-slate-50">
				{/* Header Kondisional */}
				{(!isChatRoom || !isSettingPage) && (
					<div
						className={`p-4 bg-white border-b border-slate-100 space-y-3 md:hidden ${isChatRoom ? "hidden" : "block"}`}
					>
						<div className="flex justify-between items-center">
							<h1 className="text-2xl font-bold text-slate-800">
								{isSettingPage ? "Settings" : "Chat Interface"}
							</h1>
							{!isSettingPage && (
								<MessageSquarePlus className="text-slate-600 cursor-pointer" />
							)}
						</div>

						{!isSettingPage && (
							<div className="bg-slate-50 rounded-2xl p-2 flex gap-2 border border-slate-100 focus-within:border-blue-400 transition-all">
								<Search className="text-slate-400" size={20} />
								<input
									className="bg-transparent w-full outline-none text-sm"
									placeholder="Search chats..."
								/>
							</div>
						)}
					</div>
				)}

				{/* Main Outlet (HANYA SATU SAJA DI SINI) */}
				<div className="flex-1 flex flex-col min-w-0 bg-slate-50 overflow-hidden">
					<main className="flex-1 overflow-hidden">
						<Outlet />
					</main>
				</div>
			</div>
		</div>
	);
}

export default AppLayout;
