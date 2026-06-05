import { getOneUser } from '@/utils/service';
import Link from 'next/link';
import { CgClose } from 'react-icons/cg';

interface Props {
	userId?: string;
}

// safe initials (inline helper)
function getInitials(name?: string) {
	if (!name) return '?';

	return name
		.split(' ')
		.slice(0, 2)
		.map((n) => n?.[0]?.toUpperCase() ?? '')
		.join('');
}

const UserModal = async ({ userId }: Props) => {
	if (!userId) return null;

	const user = await getOneUser(userId);
	if (!user) return null;

	const fields = [
		{ label: 'E-posta', value: user.email },
		{ label: 'Telefon', value: user.phone ?? '-' },
		{ label: 'Ülke', value: user.address?.country ?? '-' },
		{ label: 'Şehir', value: user.address?.city ?? '-' },
		{ label: 'Adres', value: user.address?.street ?? '-' },
		{ label: 'Posta Kodu', value: user.address?.postal_code ?? '-' },
		{ label: 'Sipariş Sayısı', value: user.orders?.length ?? 0 },
	];

	return (
		<div
			role="dialog"
			aria-modal="true"
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
		>
			{/* MODAL */}
			<div className="w-full max-w-lg max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl flex flex-col">

				{/* HEADER */}
				<div className="flex items-center justify-between border-b px-5 py-4">
					<h2 className="text-base font-semibold text-zinc-800">
						Kullanıcı Detayı
					</h2>

					<Link
						href="/users"
						aria-label="Close modal"
						className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 transition"
					>
						<CgClose className="text-lg" />
					</Link>
				</div>

				{/* CONTENT */}
				<div className="overflow-y-auto px-6 py-5 space-y-8">

					{/* USER HEADER */}
					<div className="text-center">
						<div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xl font-bold">
							{getInitials(user.name)}
						</div>

						<h1 className="text-xl font-semibold text-zinc-900">
							{user.name}
						</h1>
					</div>

					{/* USER INFO */}
					<div className="space-y-3">
						{fields.map((item) => (
							<div
								key={item.label}
								className="flex items-center justify-between border-b border-zinc-100 pb-2"
							>
								<span className="text-sm text-zinc-500">
									{item.label}
								</span>
								<span className="text-sm font-medium text-zinc-800">
									{item.value}
								</span>
							</div>
						))}
					</div>

					{/* ORDERS */}
					<div>
						<h3 className="mb-3 text-sm font-semibold text-zinc-800">
							Siparişler
						</h3>

						{/* HEADER ROW */}
						<div className="grid grid-cols-3 text-xs text-zinc-500 border-t pt-2">
							<span>Ürün ID</span>
							<span className="text-center">Adet</span>
							<span className="text-right">Toplam</span>
						</div>

						{/* DATA */}
						<div className="mt-2 space-y-2">
							{user.orders?.length ? (
								user.orders.map((order, idx) => (
									<div
										key={idx}
										className="grid grid-cols-3 text-lg text-zinc-800 border-b py-2 font-semibold"
									>
										<span className="truncate">
											{order.product_id}
										</span>
										<span className="text-center">
											{order.quantity}
										</span>
										<span className="text-right ">
											₺{Number(order.total_price).toFixed(2)}
										</span>
									</div>
								))
							) : (
								<div className="py-4 text-center text-xs text-zinc-400">
									Sipariş bulunamadı
								</div>
							)}
						</div>
					</div>

				</div>
			</div>
		</div>
	);
};

export default UserModal;