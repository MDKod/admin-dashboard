'use client';

import Rating from '@/components/home/rating';
import DeleteButton from '@/components/products/delete-button';
import { Product } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';
import { FaEdit } from 'react-icons/fa';

interface Props {
	product: Product;
}

const Card: FC<Props> = ({ product }) => {
	const stockBadgeClass =
		product.stock > 25
			? 'bg-emerald-50 text-emerald-600 ring-emerald-600/20'
			: product.stock > 0
				? 'bg-amber-50 text-amber-600 ring-amber-600/20'
				: 'bg-red-50 text-red-600 ring-red-600/20';
	return (
		<div className="group card hover:shadow-lg transition duration-300 overflow-hidden hover:-translate-y-1">
			{/* Üst kısım */}
			<div className="h-56 relative overflow-hidden bg-zinc-50 ">
				<Image
					src={product.image_url}
					alt={product.name}
					fill
					unoptimized
					className="object-contain p-4 group-hover:scale-105 transition duration-500"
				/>
				<div className="absolute top-3 right-3">
					<span
						className={`${stockBadgeClass} px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ring-inset`}>
						{product.stock > 0 ? `${product.stock} adet` : 'Stokta yok'}
					</span>
				</div>
			</div>

			{/* Alt kısım */}
			<div className="p-5">
				<div className="mb-3">
					<p className="text-zinc-500 font-medium uppercase tracking-wider mb-1">
						{product.brand}
					</p>
					<h3 className="font-bold text-lg text-zinc-900 line-clamp-1 group-hover:text-blue-600 transition duration-300">
						{product.name}
					</h3>
				</div>
				<p className="text-zinc-600 text-sm mb-4 line-clamp-2 leading-relaxed h-10">
					{product.description}
				</p>
				<Rating product={product} />
				<p className="text-2xl font-bold text-zinc-900 mb-5 tracking-tight tabular-nums">
					{product.price.toLocaleString('tr-TR', {
						style: 'currency',
						currency: 'TRY',
					})}
				</p>
				<div className="flex gap-2">
					<Link
						href={`/products/edit/${product.id}`}
						className="flex-1 bg-slate-100 text-slate-700 hover:bg-slate-200 px-3 py-2.5 rounded-lg text-sm font-semibold transition text-center">
						{' '}
						<FaEdit />
						Düzenle
					</Link>
					<DeleteButton id={product.id} />
				</div>
			</div>
		</div>
	);
};

export default Card;
