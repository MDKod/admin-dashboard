import { FC } from 'react';
import { GoSearch } from 'react-icons/go';
import { BiSolidBellRing } from 'react-icons/bi';
import Image from 'next/image';
import avatar from '../../assets/images/avatar.webp';

const Header: FC = () => {
	return (
		<header className="border-b  border-zinc-200 bg-white flex justify-between items-center px-5 md:px-8 h-16 sticky top-0 z-10 gap-5">
			<form className="flex items-center gap-2 text-zinc-500 bg-zinc-100 rounded-lg px-3 py-2 w-full max-w-xs focus-within:ring-2 focus-within:ring-blue-100 focus-within:bg-white focus-within:border focus-within:border-blue-300 transition">
				<GoSearch className="shrink-0" />
				<input
					type="text"
					placeholder="Ara..."
					className="bg-transparent outline-none text-sm w-full text-zinc-800 placeholder:text-zinc-400"
				/>
			</form>
			<div className="flex gap-4 items-center">
				<button className="relative size-9 grid place-items-center rounded-lg hover:bg-zinc-100 text-zinc-600 transition">
					<BiSolidBellRing className="text-lg" />
					<span className="absolute top-3 right-2.5 translate-x-1/2 -translate-y-1/2 size-2 rounded-full ring-2 ring-white bg-red-500" />
				</button>

				<div className="h-8 w-px bg-zinc-200 " />
				<div className="flex gap-3 items-center">
					<Image
						src={avatar}
						alt="avatar"
						width={40}
						height={40}
						className="rounded-full ring-2 ring-zinc-100 hover:ring-zinc-300  hover:scale-105 transition shrink-0"
					/>

					<div className="hidden sm:block">
						<p className="font-semibold text-zinc-900 text-sm line-clamp-1">
							Meryem D.Kurt
						</p>
						<p className="text-xs text-zinc-500">Admin</p>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;
