import { MdAdd, MdReduceCapacity } from 'react-icons/md'
import Input from '../../../components/ui/Input'
import type { ProfessionalInfo, Experience } from '../types/auth.types'
import { BiMinus } from 'react-icons/bi'

interface ProfessionalInfoFormProps {
    data: ProfessionalInfo
    onChange: (data: ProfessionalInfo) => void
}

function ProfessionalInfoForm({ data, onChange }: ProfessionalInfoFormProps) {
    const updateField = <K extends keyof ProfessionalInfo,>(field: K, value: ProfessionalInfo[K]) => {
        onChange({ ...data, [field]: value })
    }

    const handleAddExperience = () => {
        updateField('experience', [
            ...data.experience,
            { id: crypto.randomUUID(), company: '', position: '', startDate: '', endDate: '' },
        ])
    }

    const updateExperience = (id: string, field: keyof Experience, value: string) => {
        updateField('experience', data.experience.map((item) =>
            item.id === id ? { ...item, [field]: value } : item
        ))
    }

    const removeExperience = (id: string) => {
        updateField('experience', data.experience.filter((item) => item.id !== id))
    }

    return (
        <div className="space-y-5">
            <h3 className="text-lg font-semibold text-white">Professional information</h3>

            <Input label="Education" required placeholder="Enter your education"
               
                />

            <Input label="Specializations" required placeholder="Enter your specializations "
                value={data.specializations.join(',')}
                onChange={(e) => updateField('specializations', e.target.value.split(','))} />

            <div className="flex justify-between items-center border-b border-slate-700 pb-2">
                <span className="text-base font-medium text-slate-300">Experience</span>
                <button type="button" onClick={handleAddExperience} aria-label="Add experience"
                    className="p-1 rounded-full bg-blue-500 text-white hover:bg-blue-600">
                    <MdAdd className="text-lg" />
                </button>
            </div>

            {data.experience.map((item) => (
                <div key={item.id} className="space-y-2">
                   
                    <div className="flex  items-baseline-last gap-3">
                        <Input label="Company Name" variant="secondary" value={item.company}
                            onChange={(e) => updateExperience(item.id, 'company', e.target.value)} />
                        <Input label="Position" variant="secondary" value={item.position}
                            onChange={(e) => updateExperience(item.id, 'position', e.target.value)} />
                        <Input type="date" label="Start Date" variant="secondary" value={item.startDate}
                            onChange={(e) => updateExperience(item.id, 'startDate', e.target.value)} />
                        <Input type="date" label="End Date" variant="secondary" value={item.endDate}
                            min={item.startDate}
                            onChange={(e) => updateExperience(item.id, 'endDate', e.target.value)} />
                       <button type="button"  onClick={() => removeExperience(item.id)} aria-label="Add experience"
                    className="text-red-500 hover:text-red-600 ">
                    <BiMinus className="text-lg font-semiold" />
                </button>
                      
                        </div>
                         
                    
                </div>
            ))}

            <Input label="GitHub Link" type="url" variant="primary" 
                 />

            <Input label="LinkedIn Link" type="url" variant="primary" 
              />
        </div>
    )
}

export default ProfessionalInfoForm