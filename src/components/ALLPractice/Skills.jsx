import React, {  useState } from 'react'

const Skills = () => {
  const [skills, setSkills] = useState(
    [
      "python","javascript"
    ]
  )

  const handleSkills = () => {
    //add skills
    // setSkills([...skills, "React"])
    
    //remove skills
    // setSkills(skills.filter(item=>item!=="python"))

    //update skills
    setSkills(skills.map((item)=>item==="javascript"?"React":item))
  }

  return (
    <div className='m-12'>
      <h1>List of Language</h1>
      <ul className=' list-disc'>
        {skills.map((skill) => {
         return <li key={skill}> {skill}</li>
        })}
      </ul>

      <button className='btn btn-success' onClick={handleSkills}>Update Skillls</button>
    </div>
  )
}

export default Skills