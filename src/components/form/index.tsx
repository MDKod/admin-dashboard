import Field from '@/components/form/field';
import ImagePreview from '@/components/form/image-preview';
import { Product } from '@/types';
import { handleProductForm } from '@/utils/action';
import { categories, inputs } from '@/utils/constants';
import Link from 'next/link';
import { FC } from 'react';

interface Props {
	product?: Product
}

const ProductForm:FC<Props> = ({product}) => {
	return (
		<form action={handleProductForm}>
			<div className="grid md:grid-cols-2 gap-6">
				{/* Sol */}
				<div className="space-y-6">
					{/* Server action içerisinde id.ye erişmek için gizli input koy */}
					{product && (<input type="hidden" name="id" value={product.id} />)}
					{inputs.map((input, key) => (
						<Field key={key} htmlFor={input.name} label={input.label}>
							<input
								id={input.name}
								type={input.type}
								name={input.name}
								min={input.min}
								max={input.max}
								step={input.step}
								className="input"
								required
								defaultValue={product?.[input.name as keyof Product]}
							/>
						</Field>
					))}
					{/* Kategori */}
					<Field htmlFor="category" label="Kategori">
						<select name="category" id="category" className="input" defaultValue={product?.category}>
							{categories.map((item) => (
								<option value={item.value}>{item.label}</option>
							))}
						</select>
					</Field>
				</div>

				{/* Sağ */}
				<div className="space-y-6">
					<Field htmlFor="image_url" label="Resim URL">
						<input
							id="image_url"
							type="text"
							name="image_url"
							className="input"
							defaultValue={product?.image_url}></input>
					</Field>
					<ImagePreview />
					<Field htmlFor="description" label="Açıklama">
						<textarea
							id="description"
							name="description"
							className="input sm:text-sm md:min-h-55"
							defaultValue={product?.description}/>
					</Field>
				</div>
			</div>

			<div className="flex justify-end pt-6 mt-6 gap-3">
				<Link
					href="/products"
					className="px-4 py-2 mb-2 mt-2 rounded-lg border bg-zinc-200 border-zinc-300 text-zinc-700 hover:bg-zinc-300 transition">
					İptal
				</Link>
				<button type='submit' className="px-4 py-2 mb-2 mt-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-sm">
					Kaydet
				</button>
			</div>
		</form>
	);
};

export default ProductForm;
