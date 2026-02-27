import { UserPlus } from "lucide-react";

const DUMMY_CONTACTS = [
	{ id: 1, name: "Andi Budiman", status: "Available", color: "bg-blue-500" },
	{ id: 2, name: "Budi Santoso", status: "Busy", color: "bg-green-500" },
	{ id: 3, name: "Citra Lestari", status: "At school", color: "bg-purple-500" },
	{ id: 4, name: "Dewi Sartika", status: "Sleeping", color: "bg-pink-500" },
	{ id: 5, name: "Eko Prasetyo", status: "Available", color: "bg-orange-500" },
];

function ContactPage() {
	return (
		<div className="flex flex-col h-full bg-white md:bg-transparent">
			{/* Header Kontak Khusus Desktop jika diperlukan */}
			<div className="p-4 flex justify-between items-center md:hidden">
				<h1 className="text-xl font-bold">Kontak</h1>
				<UserPlus size={24} className="text-blue-600" />
			</div>

			<div className="flex flex-col gap-1 p-2">
				{DUMMY_CONTACTS.map((contact) => (
					<div
						key={contact.id}
						className="flex items-center gap-4 p-3 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors"
					>
						{/* Avatar Bulat dengan Inisial */}
						<div
							className={`w-12 h-12 ${contact.color} rounded-full flex items-center justify-center text-white font-bold shadow-sm`}
						>
							{contact.name.charAt(0)}
						</div>

						<div className="flex-1 border-b border-slate-50 pb-2">
							<h3 className="font-semibold text-slate-800">{contact.name}</h3>
							<p className="text-xs text-slate-500">{contact.status}</p>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

export default ContactPage;
