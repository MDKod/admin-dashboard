import type { Order, Product, User } from '@/types';

//Api url
const BASE_URL = 'http://localhost:4500';

//Bütün siparişleri getirmek için
export const getOrders = async (): Promise<Order[]> => {
	const res = await fetch(`${BASE_URL}/orders`);
	return res.json();
};

//Bütün ürünleri getirmek için
export const getProducts = async (): Promise<Product[]> => {
	const res = await fetch(`${BASE_URL}/products`);
	return res.json();
};
//Bir ürünü getirmek için
export const getOneProduct = async (id: string): Promise<Product> => {
	const res = await fetch(`${BASE_URL}/products/${id}`);
	return res.json();
};

//Bir ürünü kaldır
export const deleteProduct = async (id: string): Promise<void> => {
	const res = await fetch(`${BASE_URL}/products/${id}`, { method: 'DELETE' });
	return res.json();
};

//Yeni bir ürün ekle
export const createProduct = async (
	productData: Omit<Product, 'id'>,
): Promise<void> => {
	const res = await fetch(`${BASE_URL}/products`, {
		method: 'POST',
		body: JSON.stringify(productData),
		headers: { 'Content-Type': 'application/json' },
	});
	return res.json();
};
//Bir ürünü güncelle/düzenle
export const updateProduct = async (
	id: string,
	productData: Omit<Product, 'id'>,
): Promise<void> => {
	const res = await fetch(`${BASE_URL}/products/${id}`, {
		method: 'PUT',
		body: JSON.stringify(productData),
		headers: { 'Content-Type': 'application/json' },
	});
	return res.json();
};
//Bütün kullanıcıları getirmek için
export const getUsers = async (): Promise<User[]> => {
	const res = await fetch(`${BASE_URL}/users`);
	return res.json();
};
//Bir kullanıcıyı getirmek için
export const getOneUser = async (id: string): Promise<User> => {
	const res = await fetch(`${BASE_URL}/users/${id}`);
	return res.json();
};
//Kullanıcıyı silmek için
export const deleteUser = async (id: string): Promise<void> => {
	const res = await fetch(`${BASE_URL}/users/${id}`, { method: 'DELETE' });
	return res.json();
};
