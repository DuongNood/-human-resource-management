'use client';

import {
  PencilSquareIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Card, CardContent } from '@/components/Common/Card/card';
import { Input } from '@/components/Common/Input/input';
import Loading from '@/components/Common/Loading/loading';
import Pagination from '@/components/Common/Pagination/Pagination';
import {
  Table,
  TableBody,
  TableHeader,
  TableRow,
} from '@/components/Common/Table/table';
import { apiDelete } from '../api';
import { tableEmployeeHeader } from './constants';
import { useEmployee } from './useEmployee';

export default function EmployeeList() {
  const router = useRouter();
  const { employees, isLoading, isError, mutate } = useEmployee();
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');

  const filterEmp = employees
    ? employees.filter((emp: { name?: string; email?: string; department?: string }) => {
        const keyword = search.toLowerCase();
        return (
          emp.name?.toLowerCase().includes(keyword) ||
          emp.email?.toLowerCase().includes(keyword) ||
          emp.department?.toLowerCase().includes(keyword)
        );
      })
    : [];

  const itemsPerPage = 10;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentEmployees = filterEmp.slice(startIndex, startIndex + itemsPerPage);

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc muốn xóa nhân viên này?')) return;
    try {
      await apiDelete(id);
      mutate();
    } catch (error) {
      console.error('Error deleting employee:', error);
    }
  };

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
        Lỗi tải dữ liệu nhân viên.
      </div>
    );
  }

  if (isLoading) {
    return <Loading />;
  }

  return (
    <main className="space-y-8 p-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-2xl font-bold text-transparent">
            Quản lý nhân viên
          </h1>
          <p className="mt-1 text-gray-600">
            Danh sách toàn bộ nhân viên trong công ty
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.push('/admin/createEmployee')}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40"
        >
          <PlusIcon className="h-5 w-5" />
          Thêm nhân viên
        </button>
      </div>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardContent className="p-6">
          <div className="relative mb-6">
            <SearchIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <Input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Tìm kiếm theo tên, email hoặc phòng ban..."
              className="max-w-md rounded-xl border-gray-300 pl-12 focus:border-emerald-500 focus:ring-emerald-500/20"
            />
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <Table>
              <TableHeader>
                <TableRow className="border-b bg-gray-50">
                  {tableEmployeeHeader.map((head) => (
                    <th
                      key={head.key}
                      className="px-4 py-4 text-left text-sm font-semibold text-gray-700"
                    >
                      {head.title}
                    </th>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentEmployees.map((emp: {
                  id: string;
                  name: string;
                  position: string;
                  department: string;
                  phone: string;
                  joinDate: string;
                  status: string;
                }) => (
                  <TableRow
                    key={emp.id}
                    className="transition-colors hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 font-medium">{emp.name}</td>
                    <td className="px-4 py-3">{emp.position}</td>
                    <td className="px-4 py-3">{emp.department}</td>
                    <td className="px-4 py-3">{emp.phone}</td>
                    <td className="px-4 py-3">{emp.joinDate}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          emp.status === 'true'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {emp.status === 'true' ? 'Hoạt động' : 'Tạm nghỉ'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            router.push(`/admin/editEmployee/${emp.id}`)
                          }
                          className="rounded-lg p-2 text-emerald-600 transition-colors hover:bg-emerald-50"
                        >
                          <PencilSquareIcon className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(emp.id)}
                          className="rounded-lg p-2 text-rose-600 transition-colors hover:bg-rose-50"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Pagination
            currentPage={currentPage}
            totalItems={filterEmp.length}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        </CardContent>
      </Card>
    </main>
  );
}
