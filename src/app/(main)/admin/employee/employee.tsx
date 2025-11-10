"use client"

import { useState } from "react";

import { UserAddOutlined, SearchOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons"
import { Card, CardHeader, CardContent, CardTitle } from "@/components/Common/Card/card";
import { Input } from "@/components/Common/Input/Input";
import { Table, TableHeader, TableBody, TableFooter, TableRow } from "@/components/Common/Table/table";
import { tableEmployeeHeader } from "@/app/(main)/admin/employee/constants";
import { useEmployee } from "./useEmployee";
import { useRouter } from "next/navigation";
import Pagination from "@/components/Common/Pagination/Pagination";
import { apiDelete } from "../api";
import Loading from "@/components/Common/Loading/loading";



export default function AdminPage() {
  const route = useRouter();
  const { employees, isLoading, isError, mutate } = useEmployee();
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  // lọc nhân viên
  const filterEmp = employees ? employees.filter((emp: any) => {
    const keyword = search.toLowerCase();
    return (
      emp.name?.toLowerCase().includes(keyword) ||
      emp.email?.toLowerCase().includes(keyword) ||
      emp.department?.toLowerCase().includes(keyword)
    );
  }):[];

  //Phân trang
  const itemsPerPage = 10;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentEmployees = filterEmp .slice(startIndex, startIndex + itemsPerPage);



  //Delete
  const handleDelete = async (id: string) => {
    try {
      await apiDelete(`${id}`);
      mutate();
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };
  // Error
  if (isError) {
    return <div>Error loading employees.</div>;
  }

  // Loading
  if (isLoading) {
    return <div><Loading /></div>;
  }

  return (
    <main className="p-6 space-y-8">
      <div className="gap-6 flex justify-between ">
        <div className="rounded-lg">
          <h2 className="text-2xl font-bold mb-2">Quản lý nhân viên</h2>
          <p className="text-gray-600">Danh sách toàn bộ nhân viên trong công ty</p>
        </div>
        <button onClick={() => route.push('/admin/createEmployee')} className="flex gap-1  bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all items-center px-4" >
          <UserAddOutlined className="h-6 w-6 text-black-600" />
          <div>
            Thêm nhân viên
          </div>
        </button>
      </div>
      <Card className="shadow-card">
        <CardContent>
          <div className="overflow-x-auto flex gap-3">
            <SearchOutlined h-6 w-6 text-black-600 />
            <Input
              type="text"
              value={search}
              onChange={(e)=>{
                 setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Tìm kiếm theo tên, email hoặc phòng ban..." className="max-w-md"></Input>
          </div>
        </CardContent>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                {tableEmployeeHeader.map((head) => (
                  <th key={head.key} className="text-left p-4">{head.title}</th>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentEmployees.map((employees: any) => (
                <TableRow key={employees.id}>
                  <td className="p-4">{employees.name}</td>
                  <td className="p-4">{employees.position}</td>
                  <td className="p-4">{employees.department}</td>
                  <td className="p-4">{employees.phone}</td>
                  <td className="p-4">{employees.joinDate}</td>
                  <td className={`rounded-full text-center font-medium  ${employees.status === "true" ? "bg-green-300 text-green-700" : "bg-red-300 text-red-700"}`}>{employees.status === "true" ? "active" : "inactive"}</td>
                  <td className="p-4 flex gap-7">
                    <EditOutlined onClick={() => route.push(`/admin/editEmployee/${employees.id}`)} className="text-blue-600 hover:text-blue-800 cursor-pointer text-lg" />
                    <DeleteOutlined onClick={() => handleDelete(employees.id)} className="text-red-600 hover:text-red-800 cursor-pointer text-lg" />
                  </td>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination
            currentPage={currentPage}
            totalItems={employees ? employees.length : 0}
            itemsPerPage={itemsPerPage}
            onPageChange={(page) => {
              setCurrentPage(page);
            }}
          />
        </CardContent>
      </Card>
    </main>
  );
}
