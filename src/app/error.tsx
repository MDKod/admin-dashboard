"use client";

import { FC } from "react";
import { FiAlertTriangle, FiRefreshCw, FiHome } from "react-icons/fi";
import Link from "next/link";

/**
 * Next.js App Router Error Page Props
 * error: oluşan hata objesi (debug için)
 * reset: sayfayı yeniden denemek için Next.js tarafından verilen fonksiyon
 */
interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * ErrorPage (Production E-commerce Style)
 * - Kullanıcı dostu hata ekranı
 * - Retry + Home navigation içerir
 * - Next.js App Router error boundary olarak kullanılır
 */
const ErrorPage: FC<Props> = ({ error, reset }) => {
  return (
    // FULL PAGE WRAPPER
    // min-h-screen: tüm ekranı kaplar
    // bg-zinc-50: soft e-commerce background
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 px-4">

      {/* ERROR CARD */}
      {/* center card layout (Shopify / SaaS style) */}
      <div className="w-full max-w-md bg-white border border-zinc-200 rounded-2xl shadow-sm p-8 text-center">

        {/* ERROR ICON */}
        {/* visual feedback - red warning state */}
        <div className="flex justify-center mb-5">
          <div className="p-4 rounded-full bg-red-50">
            <FiAlertTriangle className="text-red-500 text-3xl" />
          </div>
        </div>

        {/* TITLE */}
        {/* short, human-readable message */}
        <h1 className="text-xl font-semibold text-zinc-900 mb-2">
          Bir şeyler yanlış gitti
        </h1>

        {/* DESCRIPTION */}
        {/* user reassurance + guidance */}
        <p className="text-sm text-zinc-500 mb-6">
          Sayfa yüklenirken bir hata oluştu. Lütfen tekrar deneyin veya ana sayfaya dönün.
        </p>

        {/* DEV ERROR MESSAGE (optional) */}
        {/* sadece development/debug için */}
        {error?.message && (
          <div className="mb-5 p-3 bg-red-50 border border-red-100 rounded-lg">
            <p className="text-xs text-red-500 break-all">
              {error.message}
            </p>
          </div>
        )}

        {/* ACTION BUTTONS */}
        <div className="flex flex-col gap-3">

          {/* RETRY BUTTON */}
          {/* reset(): Next.js error boundary yeniden render tetikler */}
          <button
            onClick={reset}
            className="flex items-center justify-center gap-2 bg-zinc-900 text-white py-2.5 rounded-lg hover:bg-zinc-800 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-zinc-400"
          >
            <FiRefreshCw />
            Tekrar Dene
          </button>

          {/* HOME BUTTON */}
          {/* kullanıcıyı güvenli başlangıç noktasına yönlendirir */}
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-zinc-100 text-zinc-800 py-2.5 rounded-lg hover:bg-zinc-200 active:scale-[0.98] transition-all duration-200"
          >
            <FiHome />
            Ana Sayfaya Dön
          </Link>

        </div>

        {/* FOOTER */}
        {/* küçük yardım mesajı */}
        <p className="text-[11px] text-zinc-400 mt-6">
          Sorun devam ederse destek ekibiyle iletişime geçin
        </p>

      </div>
    </div>
  );
};

export default ErrorPage;