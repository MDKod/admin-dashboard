'use server';

import { createProduct, updateProduct } from '@/utils/service';
import { redirect } from 'next/navigation';

export const handleProductForm = async (formData: FormData) => {
	//Formdan gelen bilgileri al
	const id = formData.get('id') as string;
	const name = formData.get('name') as string;
	const brand = formData.get('brand') as string;
	const price = Number(formData.get('price'));
	const stock = Number(formData.get('stock'));
	const rating = Number(formData.get('rating'));
	const reviews_count = Number(formData.get('reviews_count'));
	const category = formData.get('category') as string;
	const image_url = formData.get('image_url') as string;
	const description = formData.get('description') as string;

	//Ürün bilgilerini nesne formatına getir
	const productData = {
		name,
		brand,
		price,
		stock,
		rating,
		reviews_count,
		category,
		image_url,
		description,
	};

	//Ürün oluşturmak için api çağrısı yap

	if (id) {
		await updateProduct(id, productData);
		//Düzenleme işlemi için id'ye sahip ürünün bilgilerini güncellemek adına updateProduct fonksiyonunu çağırıyoruz. Bu fonksiyonun içinde id'ye sahip ürünü bulup bilgilerini güncelleyeceğiz.
	} else {
		await createProduct(productData);
	}

	redirect('/products');
};
