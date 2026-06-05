import DoughnutGraph from '@/components/graphs/doughnut-graph';
import { GraphData } from '@/types';
import { getProducts } from '@/utils/service';
import { FC } from 'react';

const CategoryChart: FC = async () => {
	//Api.den ürün verilerini çekelim

	const products = await getProducts();
 
  //Kategori başına ürün sayısı
  const productCountByCategory: Record <string,number>={};

  //Kategori başına ürün sayısını hesaplayalım
  products.forEach((product)=>{
    productCountByCategory[product.category]=(productCountByCategory[product.category] || 0)+1;
  });
  console.log(productCountByCategory);

	//Grafik verisini hazırlayalım
	const data: GraphData = {
		labels: Object.keys(productCountByCategory),
		datasets: [
			{
				label: 'Ürün sayısı',
				data: Object.values(productCountByCategory),

			backgroundColor: [
  'rgba(37, 99, 235, 0.25)',   // blue
  'rgba(16, 185, 129, 0.25)',  // emerald
  'rgba(234, 179, 8, 0.25)',   // amber
  'rgba(239, 68, 68, 0.25)',   // red
  'rgba(14, 165, 233, 0.25)',  // sky
  'rgba(168, 85, 247, 0.25)',  // violet
],

borderColor: [
  'rgba(37, 99, 235, 1)',
  'rgba(16, 185, 129, 1)',
  'rgba(234, 179, 8, 1)',
  'rgba(239, 68, 68, 1)',
  'rgba(14, 165, 233, 1)',
  'rgba(168, 85, 247, 1)',
],

				borderWidth: 2,
				hoverOffset: 8,
			},
		],
	};

	return (
		<div className="card size-full p-5 lg:pb-16">
			<div>
				<h2 className="subtitle">Kategori Grafiği</h2>
				<p className="text-sm text-zinc-500 mt-0.5">
					Kategori başına ürün sayısı
				</p>
			</div>

			<div className='size-full p-5'>
				<DoughnutGraph data={data} />
			</div>
		</div>
	);
};

export default CategoryChart;
