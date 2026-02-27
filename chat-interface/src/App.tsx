import { BrowserRouter, Routes, Route } from "react-router";
import AppLayout from "./components/AppLayout";
import ChatListPage from "./pages/ChatListPage";
import LogListPage from "./pages/LogListPage";
import ContactPage from "./pages/ContactPage";
import SettingPage from "./pages/SettingPage";
import RoomChatPage from "./pages/RoomChatPage";

function App() {
	return (
		<div className="bg-slate-200 min-h-screen flex justify-center">
			<div className="w-full bg-white min-h-screen shadow-2xl relative">
				<BrowserRouter>
					<Routes>
						<Route element={<AppLayout />}>
							<Route index element={<ChatListPage />} />
							<Route path="/log" element={<LogListPage />} />
							<Route path="/contact" element={<ContactPage />} />
							<Route path="/setting" element={<SettingPage />} />
							<Route path="/chat/:roomId" element={<RoomChatPage />} />
						</Route>
					</Routes>
				</BrowserRouter>
			</div>
		</div>
	);
}

export default App;
