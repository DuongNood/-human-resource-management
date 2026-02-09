'use client';

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="size-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
      <p className="text-sm font-medium text-gray-600">Đang tải dữ liệu...</p>
    </div>
  );
}
