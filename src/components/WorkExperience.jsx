import { useState } from "react";

function FormSection({label, fieldName, experienceData, setExperienceData}) {
    return (
        <label>{label}:
            <input 
            value={experienceData[fieldName]}
            onChange={(e) => setExperienceData({...experienceData, [fieldName]: e.target.value})} />
        </label>
    )
} 

function FormView({experienceData, setExperienceData, setIsEditing}) {
    return ( 
        <form onSubmit={(e) => { e.preventDefault(); setIsEditing(false) }}>
            <FormSection label="Company" fieldName="companyName" experienceData={experienceData} setExperienceData={setExperienceData}/>
            <FormSection label="Position" fieldName="positionTitle" experienceData={experienceData} setExperienceData={setExperienceData}/>
            <FormSection label="Main Responsibilities" fieldName="mainResponsibilities" experienceData={experienceData} setExperienceData={setExperienceData}/>
            <FormSection label="Start Date" fieldName="startDate" experienceData={experienceData} setExperienceData={setExperienceData}/>
            <FormSection label="End Date" fieldName="endDate" experienceData={experienceData} setExperienceData={setExperienceData}/>
            <button type="submit">Submit</button>
        </form>
    )
}

function DisplayView({experienceData, setIsEditing}) {
    return (
        <div>
            <p><strong>Company:</strong> {experienceData.companyName}</p>
            <p><strong>Position:</strong> {experienceData.positionTitle}</p>
            <p><strong>Main Responsibilities:</strong> {experienceData.mainResponsibilities}</p>
            <p><strong>Start Date:</strong> {experienceData.startDate}</p>
            <p><strong>End Date:</strong> {experienceData.endDate}</p>
            <button onClick={()=> {setIsEditing(true)}}>Edit</button>
        </div>
    )
}

export default function WorkExperience() {
    const [ experienceData, setExperienceData ] = useState({companyName: '', positionTitle: '', mainResponsibilities: '', startDate: '', endDate: ''})
    const [ isEditing, setIsEditing ] = useState(true)

    return (
        <div>
        <h2>Experience Section</h2>
        {isEditing ? <FormView experienceData={experienceData} setExperienceData={setExperienceData} setIsEditing={setIsEditing} /> : <DisplayView experienceData={experienceData} setIsEditing={setIsEditing} />}
        </div>
    
    )
}
