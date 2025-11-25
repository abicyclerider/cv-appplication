import { useState } from 'react'

function FormView({formData, setFormData, setIsEditing}) {
    return (
        <form onSubmit={(e) => { e.preventDefault(); setIsEditing(false); }}>
            <label>Name:
                <input
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}/>
            </label>
            <label>Email:
            <input
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
            </label>
            <label>Phone:
                <input
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
            </label>
            <button type="submit">Submit</button>
        </form>
    )
}

function DisplayView({formData, setIsEditing}) {
    return (
        <div>
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Phone:</strong> {formData.phone}</p>
            <button onClick={()=> {setIsEditing(true)}}>Edit</button>
        </div>
    )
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


