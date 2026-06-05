'use client';

import { deleteUser } from '@/utils/service';
import { useRouter } from 'next/navigation';
import { FC, useState } from 'react';
import { BsTrash } from 'react-icons/bs';
import { toast } from 'react-toastify';

interface Props {
	id: string;
}
const DeleteButton: FC<Props> = ({ id }) => {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const router = useRouter();
	const handleClick = () => {
		if (!confirm('Bu kullanıcıyı silmek istediğinize emin misiniz?')) {
			return;
		}
		setIsLoading(true);

		deleteUser(id)
			.then(() => {
				toast.success('Kullanıcı silindi');
				router.refresh();
			})

			.catch((err) => toast.error('Kullanıcı silinirken bir hata oluştu'))
			.finally(() => setIsLoading(false));
	};
	return (
		<button
			disabled={isLoading}
			className="button border-red-200 hover:border-red-300 hover:bg-red-50 "
			title="Bu kullanıcıyı sil"
			onClick={handleClick}>
			<BsTrash className="text-red-600" />
		</button>
	);
};

export default DeleteButton;
