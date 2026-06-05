import { getOrders } from '@/utils/service';
import LineGraph from '../graphs/line-graph';
import { FC } from 'react';
import { GraphData } from '@/types';

const SalesChart: FC = async () => {
	//Api.den sipariş verilerini çekelim
	const orders=await getOrders();


	//Grafik verisini hazırlayalım
	 const data:GraphData={
      labels: orders.map((i)=>i.order_date), //Sipariş tarihlerini etiket olarak kullanalım
      datasets: [
        {
          label: 'Satış Verileri',
          data: orders.map((i)=>i.total_price), //Siparişlerin toplam fiyatlarını veri olarak kullanalım
          borderColor: 'rgb(0, 150, 255)',
          backgroundColor: 'rgb(0, 150, 255,0.5)',
					fill:true,
					tension:0.3,
					borderWidth:2,
					hoverOffset:8,
					
        },
      ],
    };
	return (
		<div className="card p-5 size-full lg:pb-16">
			<div className="flex items-center justify-between">
				<div>
					<h2 className="subtitle">Satış Grafiği</h2>
					<p className="text-sm text-zinc-500 mt-0.5">
						Dönemsel satış verileri
					</p>
				</div>
			</div>
			<div className='size-full pt-5'>
				<LineGraph data={data} />
			</div>
		</div>
	);
};

export default SalesChart;
