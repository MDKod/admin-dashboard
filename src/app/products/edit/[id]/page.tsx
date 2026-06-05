import ProductForm from '@/components/form';
import { Product } from '@/types';
import { getOneProduct } from '@/utils/service';
import { FC } from 'react';

interface Props {
	params: Promise<{ id: string }>;
}

const EditPage: FC<Props> = async ({ params }) => {
  //Düzenlenecek ürünün id'sini params ile alıyoruz ve getOneProduct fonksiyonu ile o ürünü çekiyoruz. Böylece formu doldururken mevcut bilgileri gösterebiliriz.
	const { id } = await params;

  //Mevcut ürün bilgilerini çekiyoruz. Eğer ürün bulunamazsa null dönecektir.
	const product: Product | null = await getOneProduct(id);

	return (
		<div className="page max-w-5xl mx-auto ">
			<div className="mb-6">
				<h1 className="title">Ürünü Düzenle</h1>
				<p className="text-zinc-500 mt-1">
					Mevcut ürün bilgilerini güncelleyin
				</p>
			</div>
			<div className="card p-6 md:p-8">
				<ProductForm product={product} />
			</div>
		</div>
	);
};

export default EditPage;
