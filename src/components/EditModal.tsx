import React, { useState, useEffect } from "react";
import { TaxData, Country, EditPayload } from "../types";

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  taxData: TaxData | null;
  countries: Country[];
  onSave: (id: string, payload: EditPayload) => void;
}

const EditModal: React.FC<EditModalProps> = ({
  isOpen,
  onClose,
  taxData,
  countries,
  onSave,
}) => {
  const [form, setForm] = useState<EditPayload>({
    name: "",
    country: "",
  });

  // Sync form values when modal opens
  useEffect(() => {
    if (taxData) {
      setForm({
        name: taxData.name,
        country: taxData.country,
      });
    }
  }, [taxData]);

  const handleChange = (key: keyof EditPayload, value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = () => {
    if (!taxData) return;
    onSave(taxData.id, form);
    onClose();
  };

  if (!isOpen || !taxData) return null;

  return (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-2xl w-96">
              <h3 className="text-xl font-bold mb-4 text-gray-800">
                Edit Tax Record: {taxData.id}
              </h3>

              {/* NAME */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm"
                  placeholder="Name"
                />
              </div>

              {/* COUNTRY */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700">
                  Country
                </label>
                <select
                  value={form.country}
                  onChange={(e) => handleChange("country", e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm"
                >
                  <option value="">Select a Country</option>

                  {countries.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* BUTTONS */}
              <div className="flex justify-end space-x-3">
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-md"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSubmit}
                  disabled={!form.name || !form.country}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md disabled:bg-indigo-400"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
  );
};

export default EditModal;
