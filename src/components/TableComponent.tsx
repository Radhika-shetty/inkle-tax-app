import React, { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  ColumnDef,
  flexRender,
} from '@tanstack/react-table';
import { TaxData, Country, EditPayload } from '../types';
import EditModal from './EditModal';
import { useApi } from '../hooks/useApi';

interface TableComponentProps {
  data: TaxData[];
  countries: Country[];
  isLoading: boolean;
  onDataUpdate: (updatedTax: TaxData) => void;
}

// Icon for the Edit action
const EditIcon = () => (
    // FORCING WIDTH/HEIGHT VIA INLINE STYLE TO BYPASS TAILWIND CLASS FAILURE
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 20 20" 
      fill="currentColor" 
      className="text-indigo-600 hover:text-indigo-800 cursor-pointer"
      style={{ width: '20px', height: '20px' }} // HARDCODED SIZE
    >
      <path d="M5.433 13.917V15a.75.75 0 0 0 .75.75h1.083c.272 0 .531-.106.722-.293l8.604-8.604a1.087 1.087 0 0 0 0-1.54L14.717 3.558a1.087 1.087 0 0 0-1.54 0L5.723 13.195c-.187.191-.293.45-.293.722Z" />
      <path d="M13.5 13.5A2.75 2.75 0 0 0 16.25 10.75V3.5a1.25 1.25 0 0 0-2.5 0V7.25h-6.75A2.75 2.75 0 0 0 3.5 10V17h6.75v-1.25H4.75v-5h8.75Z" />
    </svg>
);


const TableComponent: React.FC<TableComponentProps> = ({ data, countries, isLoading, onDataUpdate }) => {
  const { updateTax } = useApi();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTax, setSelectedTax] = useState<TaxData | null>(null);

  // Define columns for the TanStack Table
  const columns = useMemo<ColumnDef<TaxData>[]>(
    () => [
      { accessorKey: 'id', header: 'ID' },
      { accessorKey: 'name', header: 'Name' },
      { accessorKey: 'country', header: 'Country' },
      { accessorKey: 'taxPayerType', header: 'Tax Payer Type' },
      { accessorKey: 'taxId', header: 'Tax ID' },
      { accessorKey: 'createdAt', header: 'Created At', cell: info => new Date(info.getValue() as string).toLocaleDateString() },
      {
        accessorKey: 'status',
        header: 'Status',
        // --- Status Cell Definition ---
        cell: (info) => (
          <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium ${
            info.getValue() === 'Published' ? 'bg-green-100 text-green-800' :
            info.getValue() === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {info.getValue() as string}
          </span>
        ),
      },
      {
        id: 'actions',
        header: 'Actions',
        // --- Actions Cell Definition ---
        cell: (info) => (
          <button 
            onClick={() => handleEditClick(info.row.original)}
            aria-label={`Edit ${info.row.original.name}`}
            className='p-1'
          >
            <EditIcon /> 
          </button>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleEditClick = (taxData: TaxData) => {
    setSelectedTax(taxData);
    setIsModalOpen(true);
  };

  const handleSave = async (id: string, payload: EditPayload) => {
    try {
      const updatedTax = await updateTax(id, payload);
      onDataUpdate(updatedTax); 
    } catch (error) {
      console.error('Failed to update tax record:', error);
      alert('Failed to save changes. Please check the console for details.');
    }
  };

  if (isLoading) return <div className="text-center p-8 text-xl font-medium text-indigo-600">Loading tax data...</div>;

  return (
    <>
      <div className="overflow-x-auto border border-gray-200 shadow-md rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th
                    key={header.id}
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {table.getRowModel().rows.map(row => (
              <tr key={row.id} className="hover:bg-indigo-50 transition duration-150">
                {row.getVisibleCells().map(cell => (
                  <td
                    key={cell.id}
                    // Retain Tailwind widths for layout, but rely on inline style in SVG for size
                    className={`px-6 py-4 whitespace-nowrap text-sm text-gray-900 ${
                       (cell.column.id === 'status' || cell.column.id === 'actions') ? 'w-24 min-w-[6rem]' : ''
                    }`}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
            {/* Handle empty state */}
            {table.getRowModel().rows.length === 0 && (
                <tr>
                    <td colSpan={columns.length} className="text-center py-10 text-gray-500">
                        No tax records found.
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        taxData={selectedTax}
        countries={countries}
        onSave={handleSave}
      />
    </>
  );
};

export default TableComponent;