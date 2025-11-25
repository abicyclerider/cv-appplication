import { useState } from 'react'

function FormView({formData, setFormData, setIsEditing}) {
    return <div>FORM PLACEHOLDER</div>
}

function DisplayView({formData, setIsEditing}) {
    return <div>FORM PLACEHOLDER</div>
}

export default function GeneralInfo() {
    const [ formData, setFormData ] = useState({ name: '', email: '', phone: '' })
    const [ isEditing, setIsEditing ] = useState(true)

    return (
        <div>
        <h2>General Information</h2>
        {isEditing ? <FormView formData={formData} setFormData={setFormData} setIsEditing={setIsEditing} /> : <DisplayView formData={formData} setIsEditing={setIsEditing} />}
        </div>
    )
}


