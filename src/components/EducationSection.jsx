import { useState } from "react";

function FormSection({label, fieldName, educationData, setEducationData}) {
    return (
        <label>{label}:
            <input 
            value={educationData[fieldName]}
            onChange={(e) => setEducationData({...educationData, [fieldName]: e.target.value})} />
        </label>
    )
} 

function FormView({educationData, setEducationData, setIsEditing}) {
    return ( 
        <form onSubmit={(e) => { e.preventDefault(); setIsEditing(false) }}>
            <FormSection label="School" fieldName="schoolName" educationData={educationData} setEducationData={setEducationData}/>
            <FormSection label="Field of Study" fieldName="fieldOfStudy" educationData={educationData} setEducationData={setEducationData}/>
            <FormSection label="Start Date" fieldName="startDate" educationData={educationData} setEducationData={setEducationData}/>
            <FormSection label="End Date" fieldName="endDate" educationData={educationData} setEducationData={setEducationData}/>
            <button type="submit">Submit</button>
        </form>
    )
}

function DisplayView({educationData, setIsEditing}) {
    return (
        <div>
            <p><strong>School:</strong> {educationData.schoolName}</p>
            <p><strong>Field of Study:</strong> {educationData.fieldOfStudy}</p>
            <p><strong>Start Date:</strong> {educationData.startDate}</p>
            <p><strong>End Date:</strong> {educationData.endDate}</p>
            <button onClick={()=> {setIsEditing(true)}}>Edit</button>
        </div>
    )
}

export default function EducationSection() {
    const [ educationData, setEducationData ] = useState({schoolName: '', fieldOfStudy: '', startDate: '', endDate: ''})
    const [ isEditing, setIsEditing ] = useState(true)

    return (
        <div>
        <h2>Education Section</h2>
        {isEditing ? <FormView educationData={educationData} setEducationData={setEducationData} setIsEditing={setIsEditing} /> : <DisplayView educationData={educationData} setIsEditing={setIsEditing} />}
        </div>
    
    )
}
