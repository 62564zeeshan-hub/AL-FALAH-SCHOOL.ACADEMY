import { useState, FormEvent } from 'react';
import { ArrowRight, GraduationCap, Plus, School, Trash2 } from 'lucide-react';
import { AcademyFeeRow, SchoolFeeRow } from '../../types';

interface AdminFeesTabProps {
  mode: 'school' | 'academy';
  schoolFees: SchoolFeeRow[];
  academyFees: AcademyFeeRow[];
  onUpdateSchoolFees: (rows: SchoolFeeRow[]) => void;
  onUpdateAcademyFees: (rows: AcademyFeeRow[]) => void;
  onSwitchMode: (mode: 'school' | 'academy') => void;
  onFeedback: (msg: string, isError?: boolean) => void;
}

export function AdminFeesTab({
  mode,
  schoolFees,
  academyFees,
  onUpdateSchoolFees,
  onUpdateAcademyFees,
  onSwitchMode,
  onFeedback,
}: AdminFeesTabProps) {
  const [newSchool, setNewSchool] = useState({
    className: '',
    monthlyFee: '',
    admissionFee: '',
    notes: '',
  });

  const [newAcademy, setNewAcademy] = useState({
    programName: '',
    subjectFee: '',
    batchDetails: '',
  });

  const handleSchoolCellChange = (
    id: string,
    field: keyof Omit<SchoolFeeRow, 'id'>,
    value: string
  ) => {
    onUpdateSchoolFees(
      schoolFees.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const handleAddSchool = (e: FormEvent) => {
    e.preventDefault();
    if (!newSchool.className.trim() || !newSchool.monthlyFee.trim()) {
      onFeedback('Enter at least a class name and monthly fee.', true);
      return;
    }
    onUpdateSchoolFees([
      ...schoolFees,
      {
        id: `sf-${Date.now()}`,
        className: newSchool.className.trim(),
        monthlyFee: newSchool.monthlyFee.trim(),
        admissionFee: newSchool.admissionFee.trim() || 'Rs. 0',
        notes: newSchool.notes.trim(),
      },
    ]);
    setNewSchool({ className: '', monthlyFee: '', admissionFee: '', notes: '' });
    onFeedback('New class added to School Fee Structure.');
  };

  const handleAcademyCellChange = (
    id: string,
    field: keyof Omit<AcademyFeeRow, 'id'>,
    value: string
  ) => {
    onUpdateAcademyFees(
      academyFees.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const handleAddAcademy = (e: FormEvent) => {
    e.preventDefault();
    if (!newAcademy.programName.trim() || !newAcademy.subjectFee.trim()) {
      onFeedback('Enter at least a program name and fee amount.', true);
      return;
    }
    onUpdateAcademyFees([
      ...academyFees,
      {
        id: `af-${Date.now()}`,
        programName: newAcademy.programName.trim(),
        subjectFee: newAcademy.subjectFee.trim(),
        batchDetails: newAcademy.batchDetails.trim(),
      },
    ]);
    setNewAcademy({ programName: '', subjectFee: '', batchDetails: '' });
    onFeedback('New program added to Academy Fee Structure.');
  };

  if (mode === 'school') {
    return (
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="bg-[#0F2942]/5 border-b border-slate-200 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-lg bg-[#0F2942] text-[#D4AF37] flex items-center justify-center shrink-0">
              <School className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#0F2942]">
                AL-FALAH School Fee Structure (Only School)
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Playgroup to Matric morning classes. Completely separate from Academy fees — updates appear only inside the School Portal.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSwitchMode('academy')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0D7A5F]/40 text-xs font-semibold text-[#0D7A5F] hover:bg-emerald-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Academy Fees
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#0F2942] text-white text-xs font-semibold">
                  <th className="py-3 px-3">School Class / Wing</th>
                  <th className="py-3 px-3">Monthly Tuition Fee</th>
                  <th className="py-3 px-3">Admission Fee</th>
                  <th className="py-3 px-3">Notes / Curriculum</th>
                  <th className="py-3 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {schoolFees.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500">
                      No school classes added yet. Use the form below to add a class.
                    </td>
                  </tr>
                ) : (
                  schoolFees.map((row) => (
                    <tr key={row.id}>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.className}
                          onChange={(e) =>
                            handleSchoolCellChange(row.id, 'className', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.monthlyFee}
                          onChange={(e) =>
                            handleSchoolCellChange(row.id, 'monthlyFee', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-sm tabular-nums text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.admissionFee}
                          onChange={(e) =>
                            handleSchoolCellChange(row.id, 'admissionFee', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-sm tabular-nums text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.notes}
                          onChange={(e) =>
                            handleSchoolCellChange(row.id, 'notes', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
                        />
                      </td>
                      <td className="p-2 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateSchoolFees(schoolFees.filter((r) => r.id !== row.id));
                            onFeedback('School fee row removed.');
                          }}
                          className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                          aria-label={`Delete ${row.className}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <p className="text-xs font-semibold text-[#0F2942] mb-3">
              Add New School Class
            </p>
            <form
              onSubmit={handleAddSchool}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
            >
              <input
                type="text"
                value={newSchool.className}
                onChange={(e) =>
                  setNewSchool((prev) => ({ ...prev, className: e.target.value }))
                }
                placeholder="Class (e.g. Nursery)"
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                value={newSchool.monthlyFee}
                onChange={(e) =>
                  setNewSchool((prev) => ({ ...prev, monthlyFee: e.target.value }))
                }
                placeholder="Monthly (e.g. Rs. 3,200)"
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                value={newSchool.admissionFee}
                onChange={(e) =>
                  setNewSchool((prev) => ({ ...prev, admissionFee: e.target.value }))
                }
                placeholder="Admission (e.g. Rs. 5,000)"
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                value={newSchool.notes}
                onChange={(e) =>
                  setNewSchool((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder="Notes / subjects"
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F2942] hover:bg-[#193C5F] text-white text-sm font-semibold cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add School Class
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
      <div className="bg-[#0D7A5F]/5 border-b border-slate-200 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-lg bg-[#0D7A5F] text-white flex items-center justify-center shrink-0">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-[#0F2942]">
              AL-FALAH Academy Fee Structure (Only Academy)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Evening coaching, Matric/FSc/ICS batches &amp; Entry Test preparation. Completely separate from School fees — updates appear only inside the Academy Portal.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onSwitchMode('school')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0F2942]/30 text-xs font-semibold text-[#0F2942] hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Open School Fees
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="p-6 space-y-5">
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#0D7A5F] text-white text-xs font-semibold">
                <th className="py-3 px-3">Academy Program / Class</th>
                <th className="py-3 px-3">Subject / Monthly Fee</th>
                <th className="py-3 px-3">Batch Timing &amp; Details</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {academyFees.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-500">
                    No academy programs added yet. Use the form below to add a batch.
                  </td>
                </tr>
              ) : (
                academyFees.map((row) => (
                  <tr key={row.id}>
                    <td className="p-2">
                      <input
                        type="text"
                        value={row.programName}
                        onChange={(e) =>
                          handleAcademyCellChange(row.id, 'programName', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="text"
                        value={row.subjectFee}
                        onChange={(e) =>
                          handleAcademyCellChange(row.id, 'subjectFee', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-sm tabular-nums text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="text"
                        value={row.batchDetails}
                        onChange={(e) =>
                          handleAcademyCellChange(row.id, 'batchDetails', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0D7A5F]"
                      />
                    </td>
                    <td className="p-2 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateAcademyFees(
                            academyFees.filter((r) => r.id !== row.id)
                          );
                          onFeedback('Academy program row removed.');
                        }}
                        className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        aria-label={`Delete ${row.programName}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <p className="text-xs font-semibold text-[#0D7A5F] mb-3">
            Add New Academy Program / Batch
          </p>
          <form
            onSubmit={handleAddAcademy}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            <input
              type="text"
              value={newAcademy.programName}
              onChange={(e) =>
                setNewAcademy((prev) => ({ ...prev, programName: e.target.value }))
              }
              placeholder="Program (e.g. 9th Science)"
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <input
              type="text"
              value={newAcademy.subjectFee}
              onChange={(e) =>
                setNewAcademy((prev) => ({ ...prev, subjectFee: e.target.value }))
              }
              placeholder="Fee (e.g. Rs. 4,500 / month)"
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <input
              type="text"
              value={newAcademy.batchDetails}
              onChange={(e) =>
                setNewAcademy((prev) => ({ ...prev, batchDetails: e.target.value }))
              }
              placeholder="Batch shift & schedule"
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0D7A5F] hover:bg-[#095E49] text-white text-sm font-semibold cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Academy Program
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
