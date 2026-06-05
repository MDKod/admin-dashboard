import Card from './card';
import { getProducts } from '@/utils/service';
import { FC } from 'react';

const List: FC = async () => {
	const products = await getProducts();


	  if (!products) {
    throw new Error("Ürünler yüklenemedi");
  }
	
	return (
		<div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 mt-6">
			{products.map((product) => (
				<Card key={product.id} product={product} />
			))}
		</div>
	);
};

export default List;
